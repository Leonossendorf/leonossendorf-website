/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var cg=0,Fp=1,ug=2;var Np=1,Jh=2,Yr=3,Er=0,Fi=1,Ei=2,Ar=0,wo=1,rr=2,Bp=3,zp=4,Qh=5,Wa=100,hg=101,fg=102,dg=103,pg=104,mg=200,jh=201,gg=202,vg=203,_h=204,Al=205,xg=206,_g=207,yg=208,Mg=209,bg=210,Sg=211,Eg=212,wg=213,Tg=214,ef=0,tf=1,nf=2,To=3,sf=4,rf=5,af=6,of=7,Op=0,Ag=1,Rg=2,Ma=0,lf=1,cf=2,uf=3,hf=4,Cg=5,ff=6,Ol=7;var kp=300,No=301,Bo=302,df=303,pf=304,ru=306,yh=1e3,Ga=1001,Mh=1002,vs=1003,Pg=1004;var au=1005;var Ws=1006,mf=1007;var Qa=1008;var Kr=1009,Hp=1010,Vp=1011,kl=1012,gf=1013,ja=1014,ar=1015,xs=1016,vf=1017,xf=1018,zo=1020,Gp=35902,Wp=1021,Xp=1022,Ns=1023,qp=1024,Zp=1025,Eo=1026,Ao=1027,Yp=1028,_f=1029,Kp=1030,yf=1031;var Mf=1033,ou=33776,lu=33777,cu=33778,uu=33779,bf=35840,Sf=35841,Ef=35842,wf=35843,Tf=36196,Af=37492,Rf=37496,Cf=37808,Pf=37809,If=37810,Lf=37811,Df=37812,Uf=37813,Ff=37814,Nf=37815,Bf=37816,zf=37817,Of=37818,kf=37819,Hf=37820,Vf=37821,hu=36492,Gf=36494,Wf=36495,$p=36283,Xf=36284,qf=36285,Zf=36286;var Rc=2300,bh=2301,xh=2302,Sp=2400,Ep=2401,wp=2402;var Ig=3200,Lg=3201;var Jp=0,Dg=1,ba="",hi="srgb",Ro="srgb-linear",Cc="linear",Hn="srgb";var So=7680;var Tp=519,Ug=512,Fg=513,Ng=514,Qp=515,Bg=516,zg=517,Og=518,kg=519,Sh=35044,or=35048;var jp="300 es",qr=2e3,Pc=2001,va=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ps=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kd=Math.PI/180,Eh=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ps[i&255]+ps[i>>8&255]+ps[i>>16&255]+ps[i>>24&255]+"-"+ps[e&255]+ps[e>>8&255]+"-"+ps[e>>16&15|64]+ps[e>>24&255]+"-"+ps[t&63|128]+ps[t>>8&255]+"-"+ps[t>>16&255]+ps[t>>24&255]+ps[n&255]+ps[n>>8&255]+ps[n>>16&255]+ps[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function vx(i,e){return(i%e+e)%e}function $d(i,e,t){return(1-t)*i+t*e}function Xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],p=n[7],d=n[2],f=n[5],_=n[8],M=s[0],v=s[3],g=s[6],U=s[1],T=s[4],E=s[7],N=s[2],D=s[5],B=s[8];return r[0]=a*M+o*U+l*N,r[3]=a*v+o*T+l*D,r[6]=a*g+o*E+l*B,r[1]=u*M+h*U+p*N,r[4]=u*v+h*T+p*D,r[7]=u*g+h*E+p*B,r[2]=d*M+f*U+_*N,r[5]=d*v+f*T+_*D,r[8]=d*g+f*E+_*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,f=u*r-a*l,_=t*p+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(s*u-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*l-u*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jd.makeScale(e,t)),this}rotate(e){return this.premultiply(Jd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jd=new ln;function em(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hg(){let i=Rl("canvas");return i.style.display="block",i}var C0={};function Oo(i){i in C0||(C0[i]=!0,console.warn(i))}function Vg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var P0=new ln().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new ln().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xx(){let i={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Hn&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Hn&&(s.r=wl(s.r),s.g=wl(s.g),s.b=wl(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ba?Cc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ro]:{primaries:e,whitePoint:n,transfer:Cc,toXYZ:P0,fromXYZ:I0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:n,transfer:Hn,toXYZ:P0,fromXYZ:I0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),i}var Tn=xx();function ga(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ll,wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ll===void 0&&(ll=Rl("canvas")),ll.width=e.width,ll.height=e.height;let n=ll.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ll}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ga(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ga(t[n]/255)*255):t[n]=ga(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_x=0,Ic=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qd(s[a].image)):r.push(Qd(s[a]))}else r=Qd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yx=0,Hi=class i extends va{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ga,s=Ga,r=Ws,a=Qa,o=Ns,l=Kr,u=i.DEFAULT_ANISOTROPY,h=ba){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=ma(),this.name="",this.source=new Ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ln,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yh:e.x=e.x-Math.floor(e.x);break;case Ga:e.x=e.x<0?0:1;break;case Mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yh:e.y=e.y-Math.floor(e.y);break;case Ga:e.y=e.y<0?0:1;break;case Mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hi.DEFAULT_IMAGE=null;Hi.DEFAULT_MAPPING=kp;Hi.DEFAULT_ANISOTROPY=1;var Vn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],f=l[5],_=l[9],M=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+v)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,E=(f+1)/2,N=(g+1)/2,D=(h+d)/4,B=(p+M)/4,O=(_+v)/4;return T>E&&T>N?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=D/n,r=B/n):E>N?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=D/s,r=O/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=B/r,s=O/r),this.set(n,s,r,t),this}let U=Math.sqrt((v-_)*(v-_)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(U)<.001&&(U=1),this.x=(v-_)/U,this.y=(p-M)/U,this.z=(d-h)/U,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this.w=pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this.w=pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends va{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vn(0,0,e,t),this.scissorTest=!1,this.viewport=new Vn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ws,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Hi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ic(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lc=class extends Hi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vs,this.minFilter=vs,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ah=class extends Hi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vs,this.minFilter=vs,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=M;return}if(p!==M||l!==d||u!==f||h!==_){let v=1-o,g=l*d+u*f+h*_+p*M,U=g>=0?1:-1,T=1-g*g;if(T>Number.EPSILON){let N=Math.sqrt(T),D=Math.atan2(N,g*U);v=Math.sin(v*D)/N,o=Math.sin(o*D)/N}let E=o*U;if(l=l*v+d*E,u=u*v+f*E,h=h*v+_*E,p=p*v+M*E,v===1-o){let N=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=N,u*=N,h*=N,p*=N}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*f-u*d,e[t+1]=l*_+h*d+u*p-o*f,e[t+2]=u*_+h*f+o*d-l*p,e[t+3]=h*_-o*p-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p-d*f*_;break;case"YXZ":this._x=d*h*p+u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p+d*f*_;break;case"ZXY":this._x=d*h*p-u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p-d*f*_;break;case"ZYX":this._x=d*h*p-u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p+d*f*_;break;case"YZX":this._x=d*h*p+u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p-d*f*_;break;case"XZY":this._x=d*h*p-u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),p=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(L0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(L0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*u+a*p-o*h,this.y=n+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jd.copy(this).projectOnVector(e),this.sub(jd)}reflect(e){return this.sub(jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jd=new F,L0=new fi,Xa=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mr):Mr.fromBufferAttribute(r,a),Mr.applyMatrix4(e.matrixWorld),this.expandByPoint(Mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wu.copy(n.boundingBox)),Wu.applyMatrix4(e.matrixWorld),this.union(Wu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mr),Mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xc),Xu.subVectors(this.max,xc),cl.subVectors(e.a,xc),ul.subVectors(e.b,xc),hl.subVectors(e.c,xc),Ba.subVectors(ul,cl),za.subVectors(hl,ul),_o.subVectors(cl,hl);let t=[0,-Ba.z,Ba.y,0,-za.z,za.y,0,-_o.z,_o.y,Ba.z,0,-Ba.x,za.z,0,-za.x,_o.z,0,-_o.x,-Ba.y,Ba.x,0,-za.y,za.x,0,-_o.y,_o.x,0];return!ep(t,cl,ul,hl,Xu)||(t=[1,0,0,0,1,0,0,0,1],!ep(t,cl,ul,hl,Xu))?!1:(qu.crossVectors(Ba,za),t=[qu.x,qu.y,qu.z],ep(t,cl,ul,hl,Xu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ca=[new F,new F,new F,new F,new F,new F,new F,new F],Mr=new F,Wu=new Xa,cl=new F,ul=new F,hl=new F,Ba=new F,za=new F,_o=new F,xc=new F,Xu=new F,qu=new F,yo=new F;function ep(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yo.fromArray(i,r);let o=s.x*Math.abs(yo.x)+s.y*Math.abs(yo.y)+s.z*Math.abs(yo.z),l=e.dot(yo),u=t.dot(yo),h=n.dot(yo);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Mx=new Xa,_c=new F,tp=new F,qa=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_c.subVectors(e,this.center);let t=_c.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_c,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_c.copy(e.center).add(tp)),this.expandByPoint(_c.copy(e.center).sub(tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ua=new F,np=new F,Zu=new F,Oa=new F,ip=new F,Yu=new F,sp=new F,Co=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ua)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ua.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ua.copy(this.origin).addScaledVector(this.direction,t),ua.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){np.copy(e).add(t).multiplyScalar(.5),Zu.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(np);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zu),o=Oa.dot(this.direction),l=-Oa.dot(Zu),u=Oa.lengthSq(),h=Math.abs(1-a*a),p,d,f,_;if(h>0)if(p=a*l-o,d=a*o-l,_=r*h,p>=0)if(d>=-_)if(d<=_){let M=1/h;p*=M,d*=M,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u):d<=_?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(np).addScaledVector(Zu,d),f}intersectSphere(e,t){ua.subVectors(e.center,this.origin);let n=ua.dot(this.direction),s=ua.dot(ua)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ua)!==null}intersectTriangle(e,t,n,s,r){ip.subVectors(t,e),Yu.subVectors(n,e),sp.crossVectors(ip,Yu);let a=this.direction.dot(sp),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oa.subVectors(this.origin,e);let l=o*this.direction.dot(Yu.crossVectors(Oa,Yu));if(l<0)return null;let u=o*this.direction.dot(ip.cross(Oa));if(u<0||l+u>a)return null;let h=-o*Oa.dot(sp);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class i{constructor(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v)}set(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=p,g[14]=d,g[3]=f,g[7]=_,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fl.setFromMatrixColumn(e,0).length(),r=1/fl.setFromMatrixColumn(e,1).length(),a=1/fl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,_=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=f+_*u,t[5]=d-M*u,t[9]=-o*l,t[2]=M-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,_=u*h,M=u*p;t[0]=d+M*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,_=u*h,M=u*p;t[0]=d-M*o,t[4]=-a*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,_=o*h,M=o*p;t[0]=l*h,t[4]=_*u-f,t[8]=d*u+M,t[1]=l*p,t[5]=M*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,_=o*l,M=o*u;t[0]=l*h,t[4]=M-d*p,t[8]=_*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*p+_,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,f=a*u,_=o*l,M=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+M,t[5]=a*h,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*h,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bx,e,Sx)}lookAt(e,t,n){let s=this.elements;return Vs.subVectors(e,t),Vs.lengthSq()===0&&(Vs.z=1),Vs.normalize(),ka.crossVectors(n,Vs),ka.lengthSq()===0&&(Math.abs(n.z)===1?Vs.x+=1e-4:Vs.z+=1e-4,Vs.normalize(),ka.crossVectors(n,Vs)),ka.normalize(),Ku.crossVectors(Vs,ka),s[0]=ka.x,s[4]=Ku.x,s[8]=Vs.x,s[1]=ka.y,s[5]=Ku.y,s[9]=Vs.y,s[2]=ka.z,s[6]=Ku.z,s[10]=Vs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],p=n[5],d=n[9],f=n[13],_=n[2],M=n[6],v=n[10],g=n[14],U=n[3],T=n[7],E=n[11],N=n[15],D=s[0],B=s[4],O=s[8],A=s[12],w=s[1],P=s[5],ue=s[9],te=s[13],ae=s[2],Me=s[6],re=s[10],ce=s[14],he=s[3],Ge=s[7],qe=s[11],nt=s[15];return r[0]=a*D+o*w+l*ae+u*he,r[4]=a*B+o*P+l*Me+u*Ge,r[8]=a*O+o*ue+l*re+u*qe,r[12]=a*A+o*te+l*ce+u*nt,r[1]=h*D+p*w+d*ae+f*he,r[5]=h*B+p*P+d*Me+f*Ge,r[9]=h*O+p*ue+d*re+f*qe,r[13]=h*A+p*te+d*ce+f*nt,r[2]=_*D+M*w+v*ae+g*he,r[6]=_*B+M*P+v*Me+g*Ge,r[10]=_*O+M*ue+v*re+g*qe,r[14]=_*A+M*te+v*ce+g*nt,r[3]=U*D+T*w+E*ae+N*he,r[7]=U*B+T*P+E*Me+N*Ge,r[11]=U*O+T*ue+E*re+N*qe,r[15]=U*A+T*te+E*ce+N*nt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],f=e[14],_=e[3],M=e[7],v=e[11],g=e[15];return _*(+r*l*p-s*u*p-r*o*d+n*u*d+s*o*f-n*l*f)+M*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*p-t*o*f-r*a*p+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*p+t*o*d+s*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],f=e[11],_=e[12],M=e[13],v=e[14],g=e[15],U=p*v*u-M*d*u+M*l*f-o*v*f-p*l*g+o*d*g,T=_*d*u-h*v*u-_*l*f+a*v*f+h*l*g-a*d*g,E=h*M*u-_*p*u+_*o*f-a*M*f-h*o*g+a*p*g,N=_*p*l-h*M*l-_*o*d+a*M*d+h*o*v-a*p*v,D=t*U+n*T+s*E+r*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=U*B,e[1]=(M*d*r-p*v*r-M*s*f+n*v*f+p*s*g-n*d*g)*B,e[2]=(o*v*r-M*l*r+M*s*u-n*v*u-o*s*g+n*l*g)*B,e[3]=(p*l*r-o*d*r-p*s*u+n*d*u+o*s*f-n*l*f)*B,e[4]=T*B,e[5]=(h*v*r-_*d*r+_*s*f-t*v*f-h*s*g+t*d*g)*B,e[6]=(_*l*r-a*v*r-_*s*u+t*v*u+a*s*g-t*l*g)*B,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*B,e[8]=E*B,e[9]=(_*p*r-h*M*r-_*n*f+t*M*f+h*n*g-t*p*g)*B,e[10]=(a*M*r-_*o*r+_*n*u-t*M*u-a*n*g+t*o*g)*B,e[11]=(h*o*r-a*p*r-h*n*u+t*p*u+a*n*f-t*o*f)*B,e[12]=N*B,e[13]=(h*M*s-_*p*s+_*n*d-t*M*d-h*n*v+t*p*v)*B,e[14]=(_*o*s-a*M*s-_*n*l+t*M*l+a*n*v-t*o*v)*B,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*d+t*o*d)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,f=r*h,_=r*p,M=a*h,v=a*p,g=o*p,U=l*u,T=l*h,E=l*p,N=n.x,D=n.y,B=n.z;return s[0]=(1-(M+g))*N,s[1]=(f+E)*N,s[2]=(_-T)*N,s[3]=0,s[4]=(f-E)*D,s[5]=(1-(d+g))*D,s[6]=(v+U)*D,s[7]=0,s[8]=(_+T)*B,s[9]=(v-U)*B,s[10]=(1-(d+M))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fl.set(s[0],s[1],s[2]).length(),a=fl.set(s[4],s[5],s[6]).length(),o=fl.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],br.copy(this);let u=1/r,h=1/a,p=1/o;return br.elements[0]*=u,br.elements[1]*=u,br.elements[2]*=u,br.elements[4]*=h,br.elements[5]*=h,br.elements[6]*=h,br.elements[8]*=p,br.elements[9]*=p,br.elements[10]*=p,t.setFromRotationMatrix(br),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=qr){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===qr)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Pc)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=qr){let l=this.elements,u=1/(t-e),h=1/(n-s),p=1/(a-r),d=(t+e)*u,f=(n+s)*h,_,M;if(o===qr)_=(a+r)*p,M=-2*p;else if(o===Pc)_=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fl=new F,br=new In,bx=new F(0,0,0),Sx=new F(1,1,1),ka=new F,Ku=new F,Vs=new F,D0=new In,U0=new fi,Rs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return D0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(D0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return U0.setFromEuler(this),this.setFromQuaternion(U0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var Cl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ex=0,F0=new F,dl=new fi,ha=new In,$u=new F,yc=new F,wx=new F,Tx=new fi,N0=new F(1,0,0),B0=new F(0,1,0),z0=new F(0,0,1),O0={type:"added"},Ax={type:"removed"},pl={type:"childadded",child:null},rp={type:"childremoved",child:null},Vi=class i extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Rs,n=new fi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new In},normalMatrix:{value:new ln}}),this.matrix=new In,this.matrixWorld=new In,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dl.setFromAxisAngle(e,t),this.quaternion.multiply(dl),this}rotateOnWorldAxis(e,t){return dl.setFromAxisAngle(e,t),this.quaternion.premultiply(dl),this}rotateX(e){return this.rotateOnAxis(N0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(N0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$u.copy(e):$u.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(yc,$u,this.up):ha.lookAt($u,yc,this.up),this.quaternion.setFromRotationMatrix(ha),s&&(ha.extractRotation(s.matrixWorld),dl.setFromRotationMatrix(ha),this.quaternion.premultiply(dl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O0),pl.child=e,this.dispatchEvent(pl),pl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),rp.child=e,this.dispatchEvent(rp),rp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O0),pl.child=e,this.dispatchEvent(pl),pl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,e,wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vi.DEFAULT_UP=new F(0,1,0);Vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sr=new F,fa=new F,ap=new F,da=new F,ml=new F,gl=new F,k0=new F,op=new F,lp=new F,cp=new F,up=new Vn,hp=new Vn,fp=new Vn,pa=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sr.subVectors(e,t),s.cross(Sr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sr.subVectors(s,t),fa.subVectors(n,t),ap.subVectors(e,t);let a=Sr.dot(Sr),o=Sr.dot(fa),l=Sr.dot(ap),u=fa.dot(fa),h=fa.dot(ap),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(u*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,da)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,da.x),l.addScaledVector(a,da.y),l.addScaledVector(o,da.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return up.setScalar(0),hp.setScalar(0),fp.setScalar(0),up.fromBufferAttribute(e,t),hp.fromBufferAttribute(e,n),fp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(up,r.x),a.addScaledVector(hp,r.y),a.addScaledVector(fp,r.z),a}static isFrontFacing(e,t,n,s){return Sr.subVectors(n,t),fa.subVectors(e,t),Sr.cross(fa).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sr.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),Sr.cross(fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ml.subVectors(s,n),gl.subVectors(r,n),op.subVectors(e,n);let l=ml.dot(op),u=gl.dot(op);if(l<=0&&u<=0)return t.copy(n);lp.subVectors(e,s);let h=ml.dot(lp),p=gl.dot(lp);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ml,a);cp.subVectors(e,r);let f=ml.dot(cp),_=gl.dot(cp);if(_>=0&&f<=_)return t.copy(r);let M=f*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(gl,o);let v=h*_-f*p;if(v<=0&&p-h>=0&&f-_>=0)return k0.subVectors(r,s),o=(p-h)/(p-h+(f-_)),t.copy(s).addScaledVector(k0,o);let g=1/(v+M+d);return a=M*g,o=d*g,t.copy(n).addScaledVector(ml,a).addScaledVector(gl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ha={h:0,s:0,l:0},Ju={h:0,s:0,l:0};function dp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Tn.workingColorSpace){if(e=vx(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dp(a,r,e+1/3),this.g=dp(a,r,e),this.b=dp(a,r,e-1/3)}return Tn.toWorkingColorSpace(this,s),this}setStyle(e,t=hi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){let n=Xg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}copyLinearToSRGB(e){return this.r=wl(e.r),this.g=wl(e.g),this.b=wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Tn.fromWorkingColorSpace(ms.copy(this),e),Math.round(pn(ms.r*255,0,255))*65536+Math.round(pn(ms.g*255,0,255))*256+Math.round(pn(ms.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.fromWorkingColorSpace(ms.copy(this),t);let n=ms.r,s=ms.g,r=ms.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Tn.workingColorSpace){return Tn.fromWorkingColorSpace(ms.copy(this),t),e.r=ms.r,e.g=ms.g,e.b=ms.b,e}getStyle(e=hi){Tn.fromWorkingColorSpace(ms.copy(this),e);let t=ms.r,n=ms.g,s=ms.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ha),this.setHSL(Ha.h+e,Ha.s+t,Ha.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ha),e.getHSL(Ju);let n=$d(Ha.h,Ju.h,t),s=$d(Ha.s,Ju.s,t),r=$d(Ha.l,Ju.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ms=new Nt;Nt.NAMES=Xg;var Rx=0,wr=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=wo,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=Al,this.blendEquation=Wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wo&&(n.blending=this.blending),this.side!==Er&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_h&&(n.blendSrc=this.blendSrc),this.blendDst!==Al&&(n.blendDst=this.blendDst),this.blendEquation!==Wa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==So&&(n.stencilFail=this.stencilFail),this.stencilZFail!==So&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==So&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xs=class extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=Op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Di=new F,Qu=new De,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qu.fromBufferAttribute(this,t),Qu.applyMatrix3(e),this.setXY(t,Qu.x,Qu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix3(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),s=$n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sh&&(e.usage=this.usage),e}};var Dc=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uc=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gn=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cx=0,nr=new In,pp=new Vi,vl=new F,Gs=new Xa,Mc=new Xa,ji=new F,vn=class i extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(em(e)?Uc:Dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ln().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nr.makeRotationFromQuaternion(e),this.applyMatrix4(nr),this}rotateX(e){return nr.makeRotationX(e),this.applyMatrix4(nr),this}rotateY(e){return nr.makeRotationY(e),this.applyMatrix4(nr),this}rotateZ(e){return nr.makeRotationZ(e),this.applyMatrix4(nr),this}translate(e,t,n){return nr.makeTranslation(e,t,n),this.applyMatrix4(nr),this}scale(e,t,n){return nr.makeScale(e,t,n),this.applyMatrix4(nr),this}lookAt(e){return pp.lookAt(e),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vl).negate(),this.translate(vl.x,vl.y,vl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gs.setFromBufferAttribute(r),this.morphTargetsRelative?(ji.addVectors(this.boundingBox.min,Gs.min),this.boundingBox.expandByPoint(ji),ji.addVectors(this.boundingBox.max,Gs.max),this.boundingBox.expandByPoint(ji)):(this.boundingBox.expandByPoint(Gs.min),this.boundingBox.expandByPoint(Gs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Gs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mc.setFromBufferAttribute(o),this.morphTargetsRelative?(ji.addVectors(Gs.min,Mc.min),Gs.expandByPoint(ji),ji.addVectors(Gs.max,Mc.max),Gs.expandByPoint(ji)):(Gs.expandByPoint(Mc.min),Gs.expandByPoint(Mc.max))}Gs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ji.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ji));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)ji.fromBufferAttribute(o,u),l&&(vl.fromBufferAttribute(e,u),ji.add(vl)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<n.count;O++)o[O]=new F,l[O]=new F;let u=new F,h=new F,p=new F,d=new De,f=new De,_=new De,M=new F,v=new F;function g(O,A,w){u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,A),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,O),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,w),h.sub(u),p.sub(u),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(P),v.copy(p).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[O].add(M),o[A].add(M),o[w].add(M),l[O].add(v),l[A].add(v),l[w].add(v))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let O=0,A=U.length;O<A;++O){let w=U[O],P=w.start,ue=w.count;for(let te=P,ae=P+ue;te<ae;te+=3)g(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let T=new F,E=new F,N=new F,D=new F;function B(O){N.fromBufferAttribute(s,O),D.copy(N);let A=o[O];T.copy(A),T.sub(N.multiplyScalar(N.dot(A))).normalize(),E.crossVectors(D,A);let P=E.dot(l[O])<0?-1:1;a.setXYZW(O,T.x,T.y,T.z,P)}for(let O=0,A=U.length;O<A;++O){let w=U[O],P=w.start,ue=w.count;for(let te=P,ae=P+ue;te<ae;te+=3)B(e.getX(te+0)),B(e.getX(te+1)),B(e.getX(te+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,u=new F,h=new F,p=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),f=0,_=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)d[_++]=u[f++]}return new It(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let f=u[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},H0=new In,Mo=new Co,ju=new qa,V0=new F,eh=new F,th=new F,nh=new F,mp=new F,ih=new F,G0=new F,sh=new F,cn=class extends Vi{constructor(e=new vn,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ih.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],p=r[l];h!==0&&(mp.fromBufferAttribute(p,e),a?ih.addScaledVector(mp,h):ih.addScaledVector(mp.sub(t),h))}t.add(ih)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ju.copy(n.boundingSphere),ju.applyMatrix4(r),Mo.copy(e.ray).recast(e.near),!(ju.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(ju,V0)===null||Mo.origin.distanceToSquared(V0)>(e.far-e.near)**2))&&(H0.copy(r).invert(),Mo.copy(e.ray).applyMatrix4(H0),!(n.boundingBox!==null&&Mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mo)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let v=d[_],g=a[v.materialIndex],U=Math.max(v.start,f.start),T=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=U,N=T;E<N;E+=3){let D=o.getX(E),B=o.getX(E+1),O=o.getX(E+2);s=rh(this,g,e,n,u,h,p,D,B,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let v=_,g=M;v<g;v+=3){let U=o.getX(v),T=o.getX(v+1),E=o.getX(v+2);s=rh(this,a,e,n,u,h,p,U,T,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let v=d[_],g=a[v.materialIndex],U=Math.max(v.start,f.start),T=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let E=U,N=T;E<N;E+=3){let D=E,B=E+1,O=E+2;s=rh(this,g,e,n,u,h,p,D,B,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let v=_,g=M;v<g;v+=3){let U=v,T=v+1,E=v+2;s=rh(this,a,e,n,u,h,p,U,T,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Px(i,e,t,n,s,r,a,o){let l;if(e.side===Fi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Er,o),l===null)return null;sh.copy(o),sh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(sh);return u<t.near||u>t.far?null:{distance:u,point:sh.clone(),object:i}}function rh(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,eh),i.getVertexPosition(l,th),i.getVertexPosition(u,nh);let h=Px(i,e,t,n,eh,th,nh,G0);if(h){let p=new F;pa.getBarycoord(G0,eh,th,nh,p),s&&(h.uv=pa.getInterpolatedAttribute(s,o,l,u,p,new De)),r&&(h.uv1=pa.getInterpolatedAttribute(r,o,l,u,p,new De)),a&&(h.normal=pa.getInterpolatedAttribute(a,o,l,u,p,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new F,materialIndex:0};pa.getNormal(eh,th,nh,d.normal),h.face=d,h.barycoord=p}return h}var Zr=class i extends vn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gn(u,3)),this.setAttribute("normal",new gn(h,3)),this.setAttribute("uv",new gn(p,2));function _(M,v,g,U,T,E,N,D,B,O,A){let w=E/B,P=N/O,ue=E/2,te=N/2,ae=D/2,Me=B+1,re=O+1,ce=0,he=0,Ge=new F;for(let qe=0;qe<re;qe++){let nt=qe*P-te;for(let rt=0;rt<Me;rt++){let yn=rt*w-ue;Ge[M]=yn*U,Ge[v]=nt*T,Ge[g]=ae,u.push(Ge.x,Ge.y,Ge.z),Ge[M]=0,Ge[v]=0,Ge[g]=D>0?1:-1,h.push(Ge.x,Ge.y,Ge.z),p.push(rt/B),p.push(1-qe/O),ce+=1}}for(let qe=0;qe<O;qe++)for(let nt=0;nt<B;nt++){let rt=d+nt+Me*qe,yn=d+nt+Me*(qe+1),xe=d+(nt+1)+Me*(qe+1),Re=d+(nt+1)+Me*qe;l.push(rt,yn,Re),l.push(yn,xe,Re),he+=6}o.addGroup(f,he,A),f+=he,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ko(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _s(i){let e={};for(let t=0;t<i.length;t++){let n=ko(i[t]);for(let s in n)e[s]=n[s]}return e}function Ix(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tn.workingColorSpace}var Sa={clone:ko,merge:_s},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=Ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fc=class extends Vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new In,this.projectionMatrix=new In,this.projectionMatrixInverse=new In,this.coordinateSystem=qr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Va=new F,W0=new De,X0=new De,gs=class extends Fc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eh*2*Math.atan(Math.tan(Kd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Va.x,Va.y).multiplyScalar(-e/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Va.x,Va.y).multiplyScalar(-e/Va.z)}getViewSize(e,t){return this.getViewBounds(e,W0,X0),t.subVectors(X0,W0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xl=-90,_l=1,Rh=class extends Vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gs(xl,_l,e,t);s.layers=this.layers,this.add(s);let r=new gs(xl,_l,e,t);r.layers=this.layers,this.add(r);let a=new gs(xl,_l,e,t);a.layers=this.layers,this.add(a);let o=new gs(xl,_l,e,t);o.layers=this.layers,this.add(o);let l=new gs(xl,_l,e,t);l.layers=this.layers,this.add(l);let u=new gs(xl,_l,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===qr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Nc=class extends Hi{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:No,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ch=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ws}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zr(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fi,blending:Ar});r.uniforms.tEquirect.value=t;let a=new cn(s,r),o=t.minFilter;return t.minFilter===Qa&&(t.minFilter=Ws),new Rh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Po=class extends Vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=ma()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ma()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ma()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},As=new F,Pl=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix4(e),this.setXYZ(t,As.x,As.y,As.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyNormalMatrix(e),this.setXYZ(t,As.x,As.y,As.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.transformDirection(e),this.setXYZ(t,As.x,As.y,As.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$n(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),s=$n(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Il=class extends wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yl,bc=new F,Ml=new F,bl=new F,Sl=new De,Sc=new De,qg=new In,ah=new F,Ec=new F,oh=new F,q0=new De,gp=new De,Z0=new De,zc=class extends Vi{constructor(e=new Il){if(super(),this.isSprite=!0,this.type="Sprite",yl===void 0){yl=new vn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bc(t,5);yl.setIndex([0,1,2,0,2,3]),yl.setAttribute("position",new Pl(n,3,0,!1)),yl.setAttribute("uv",new Pl(n,2,3,!1))}this.geometry=yl,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ml.setFromMatrixScale(this.matrixWorld),qg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ml.multiplyScalar(-bl.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lh(ah.set(-.5,-.5,0),bl,a,Ml,s,r),lh(Ec.set(.5,-.5,0),bl,a,Ml,s,r),lh(oh.set(.5,.5,0),bl,a,Ml,s,r),q0.set(0,0),gp.set(1,0),Z0.set(1,1);let o=e.ray.intersectTriangle(ah,Ec,oh,!1,bc);if(o===null&&(lh(Ec.set(-.5,.5,0),bl,a,Ml,s,r),gp.set(0,1),o=e.ray.intersectTriangle(ah,oh,Ec,!1,bc),o===null))return;let l=e.ray.origin.distanceTo(bc);l<e.near||l>e.far||t.push({distance:l,point:bc.clone(),uv:pa.getInterpolation(bc,ah,Ec,oh,q0,gp,Z0,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lh(i,e,t,n,s,r){Sl.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Sc.x=r*Sl.x-s*Sl.y,Sc.y=s*Sl.x+r*Sl.y):Sc.copy(Sl),i.copy(e),i.x+=Sc.x,i.y+=Sc.y,i.applyMatrix4(qg)}var Ll=class extends Hi{constructor(e=null,t=1,n=1,s,r,a,o,l,u=vs,h=vs,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vp=new F,Ux=new F,Fx=new ln,ir=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vp.subVectors(n,t).cross(Ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vp),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fx.getNormalMatrix(e),s=this.coplanarPoint(vp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bo=new qa,ch=new F,Dl=class{constructor(e=new ir,t=new ir,n=new ir,s=new ir,r=new ir,a=new ir){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],p=s[6],d=s[7],f=s[8],_=s[9],M=s[10],v=s[11],g=s[12],U=s[13],T=s[14],E=s[15];if(n[0].setComponents(l-r,d-u,v-f,E-g).normalize(),n[1].setComponents(l+r,d+u,v+f,E+g).normalize(),n[2].setComponents(l+a,d+h,v+_,E+U).normalize(),n[3].setComponents(l-a,d-h,v-_,E-U).normalize(),n[4].setComponents(l-o,d-p,v-M,E-T).normalize(),t===qr)n[5].setComponents(l+o,d+p,v+M,E+T).normalize();else if(t===Pc)n[5].setComponents(o,p,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bo)}intersectsSprite(e){return bo.center.set(0,0,0),bo.radius=.7071067811865476,bo.applyMatrix4(e.matrixWorld),this.intersectsSphere(bo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ch.x=s.normal.x>0?e.max.x:e.min.x,ch.y=s.normal.y>0?e.max.y:e.min.y,ch.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ch)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Io=class extends wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new F,Ih=new F,Y0=new In,wc=new Co,uh=new qa,xp=new F,K0=new F,Lh=class extends Vi{constructor(e=new vn,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ph.fromBufferAttribute(t,s-1),Ih.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ph.distanceTo(Ih);e.setAttribute("lineDistance",new gn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(s),uh.radius+=r,e.ray.intersectsSphere(uh)===!1)return;Y0.copy(s).invert(),wc.copy(e.ray).applyMatrix4(Y0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=f,v=_-1;M<v;M+=u){let g=h.getX(M),U=h.getX(M+1),T=hh(this,e,wc,l,g,U);T&&t.push(T)}if(this.isLineLoop){let M=h.getX(_-1),v=h.getX(f),g=hh(this,e,wc,l,M,v);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let M=f,v=_-1;M<v;M+=u){let g=hh(this,e,wc,l,M,M+1);g&&t.push(g)}if(this.isLineLoop){let M=hh(this,e,wc,l,_-1,f);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Ph.fromBufferAttribute(a,s),Ih.fromBufferAttribute(a,r),t.distanceSqToSegment(Ph,Ih,xp,K0)>n)return;xp.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xp);if(!(l<e.near||l>e.far))return{distance:l,point:K0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var $0=new F,J0=new F,qs=class extends Lh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$0.fromBufferAttribute(t,s),J0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$0.distanceTo(J0);e.setAttribute("lineDistance",new gn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dh=class extends wr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Q0=new In,Ap=new Co,fh=new qa,dh=new F,Za=class extends Vi{constructor(e=new vn,t=new Dh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fh.copy(n.boundingSphere),fh.applyMatrix4(s),fh.radius+=r,e.ray.intersectsSphere(fh)===!1)return;Q0.copy(s).invert(),Ap.copy(e.ray).applyMatrix4(Q0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,M=f;_<M;_++){let v=u.getX(_);dh.fromBufferAttribute(p,v),j0(dh,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let _=d,M=f;_<M;_++)dh.fromBufferAttribute(p,_),j0(dh,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function j0(i,e,t,n,s,r,a){let o=Ap.distanceSqToPoint(i);if(o<t){let l=new F;Ap.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zs=class extends Vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oc=class extends Hi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ws,this.magFilter=r!==void 0?r:Ws,this.generateMipmaps=!1;let h=this;function p(){h.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Ul=class extends Hi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},kc=class extends Hi{constructor(e,t,n,s,r,a,o,l,u,h=Eo){if(h!==Eo&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Eo&&(n=ja),n===void 0&&h===Ao&&(n=zo),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vs,this.minFilter=l!==void 0?l:vs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ys=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new De:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new In;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(pn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fl=class extends Ys{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*p+this.aX,u=d*p+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uh=class extends Fl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nm(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,p){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ph=new F,_p=new nm,yp=new nm,Mp=new nm,Nl=class extends Ys{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(ph.subVectors(s[0],s[1]).add(s[0]),u=ph);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),_<1e-4&&(_=M),v<1e-4&&(v=M),_p.initNonuniformCatmullRom(u.x,p.x,d.x,h.x,_,M,v),yp.initNonuniformCatmullRom(u.y,p.y,d.y,h.y,_,M,v),Mp.initNonuniformCatmullRom(u.z,p.z,d.z,h.z,_,M,v)}else this.curveType==="catmullrom"&&(_p.initCatmullRom(u.x,p.x,d.x,h.x,this.tension),yp.initCatmullRom(u.y,p.y,d.y,h.y,this.tension),Mp.initCatmullRom(u.z,p.z,d.z,h.z,this.tension));return n.set(_p.calc(l),yp.calc(l),Mp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Nx(i,e){let t=1-i;return t*t*e}function Bx(i,e){return 2*(1-i)*i*e}function zx(i,e){return i*i*e}function Tc(i,e,t,n){return Nx(i,e)+Bx(i,t)+zx(i,n)}function Ox(i,e){let t=1-i;return t*t*t*e}function kx(i,e){let t=1-i;return 3*t*t*i*e}function Hx(i,e){return 3*(1-i)*i*i*e}function Vx(i,e){return i*i*i*e}function Ac(i,e,t,n,s){return Ox(i,e)+kx(i,t)+Hx(i,n)+Vx(i,s)}var Hc=class extends Ys{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ac(e,s.x,r.x,a.x,o.x),Ac(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fh=class extends Ys{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ac(e,s.x,r.x,a.x,o.x),Ac(e,s.y,r.y,a.y,o.y),Ac(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends Ys{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nh=class extends Ys{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Ys{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tc(e,s.x,r.x,a.x),Tc(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends Ys{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tc(e,s.x,r.x,a.x),Tc(e,s.y,r.y,a.y),Tc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Ys{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(eg(o,l.x,u.x,h.x,p.x),eg(o,l.y,u.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Uh,CatmullRomCurve3:Nl,CubicBezierCurve:Hc,CubicBezierCurve3:Fh,EllipseCurve:Fl,LineCurve:Vc,LineCurve3:Nh,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:Wc,SplineCurve:Xc}),zh=class extends Ys{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}},qc=class extends zh{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vc(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Gc(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Hc(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Fl(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bl=class i extends vn{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],h=1/t,p=new F,d=new De,f=new F,_=new F,M=new F,v=0,g=0;for(let U=0;U<=e.length-1;U++)switch(U){case 0:v=e[U+1].x-e[U].x,g=e[U+1].y-e[U].y,f.x=g*1,f.y=-v,f.z=g*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:v=e[U+1].x-e[U].x,g=e[U+1].y-e[U].y,f.x=g*1,f.y=-v,f.z=g*0,_.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(_)}for(let U=0;U<=t;U++){let T=n+U*h*s,E=Math.sin(T),N=Math.cos(T);for(let D=0;D<=e.length-1;D++){p.x=e[D].x*E,p.y=e[D].y,p.z=e[D].x*N,a.push(p.x,p.y,p.z),d.x=U/t,d.y=D/(e.length-1),o.push(d.x,d.y);let B=l[3*D+0]*E,O=l[3*D+1],A=l[3*D+0]*N;u.push(B,O,A)}}for(let U=0;U<t;U++)for(let T=0;T<e.length-1;T++){let E=T+U*e.length,N=E,D=E+e.length,B=E+e.length+1,O=E+1;r.push(N,D,O),r.push(B,O,D)}this.setIndex(r),this.setAttribute("position",new gn(a,3)),this.setAttribute("uv",new gn(o,2)),this.setAttribute("normal",new gn(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ya=class i extends vn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],_=0,M=[],v=n/2,g=0;U(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(d,3)),this.setAttribute("uv",new gn(f,2));function U(){let E=new F,N=new F,D=0,B=(t-e)/n;for(let O=0;O<=r;O++){let A=[],w=O/r,P=w*(t-e)+e;for(let ue=0;ue<=s;ue++){let te=ue/s,ae=te*l+o,Me=Math.sin(ae),re=Math.cos(ae);N.x=P*Me,N.y=-w*n+v,N.z=P*re,p.push(N.x,N.y,N.z),E.set(Me,B,re).normalize(),d.push(E.x,E.y,E.z),f.push(te,1-w),A.push(_++)}M.push(A)}for(let O=0;O<s;O++)for(let A=0;A<r;A++){let w=M[A][O],P=M[A+1][O],ue=M[A+1][O+1],te=M[A][O+1];(e>0||A!==0)&&(h.push(w,P,te),D+=3),(t>0||A!==r-1)&&(h.push(P,ue,te),D+=3)}u.addGroup(g,D,0),g+=D}function T(E){let N=_,D=new De,B=new F,O=0,A=E===!0?e:t,w=E===!0?1:-1;for(let ue=1;ue<=s;ue++)p.push(0,v*w,0),d.push(0,w,0),f.push(.5,.5),_++;let P=_;for(let ue=0;ue<=s;ue++){let ae=ue/s*l+o,Me=Math.cos(ae),re=Math.sin(ae);B.x=A*re,B.y=v*w,B.z=A*Me,p.push(B.x,B.y,B.z),d.push(0,w,0),D.x=Me*.5+.5,D.y=re*.5*w+.5,f.push(D.x,D.y),_++}for(let ue=0;ue<s;ue++){let te=N+ue,ae=P+ue;E===!0?h.push(ae,ae+1,te):h.push(ae+1,ae,te),O+=3}u.addGroup(g,O,E===!0?1:2),g+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tr=class extends qc{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qc().fromJSON(s))}return this}},Gx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,p,d,f;if(n&&(r=Yx(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let _=t;_<s;_+=t)p=i[_],d=i[_+1],p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return Zc(r,a,t,o,l,f,0),a}};function Zg(i,e,t,n,s){let r,a;if(s===r1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=tg(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=tg(r,i[r],i[r+1],a);return a&&Yf(a,a.next)&&(Kc(a),a=a.next),a}function Lo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yf(t,t.next)||mi(t.prev,t,t.next)===0)){if(Kc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jx(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?Xx(i,n,s,r):Wx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),Kc(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=qx(Lo(i),e,t),Zc(i,e,t,n,s,r,2)):a===2&&Zx(i,e,t,n,s,r):Zc(Lo(i),e,t,n,s,r,1);break}}}function Wx(i){let e=i.prev,t=i,n=i.next;if(mi(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=p&&_.y<=f&&El(s,o,r,l,a,u,_.x,_.y)&&mi(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Xx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(mi(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,p=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,_=h<p?h<d?h:d:p<d?p:d,M=o>l?o>u?o:u:l>u?l:u,v=h>p?h>d?h:d:p>d?p:d,g=Rp(f,_,e,t,n),U=Rp(M,v,e,t,n),T=i.prevZ,E=i.nextZ;for(;T&&T.z>=g&&E&&E.z<=U;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=v&&T!==s&&T!==a&&El(o,h,l,p,u,d,T.x,T.y)&&mi(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=f&&E.x<=M&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&El(o,h,l,p,u,d,E.x,E.y)&&mi(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=v&&T!==s&&T!==a&&El(o,h,l,p,u,d,T.x,T.y)&&mi(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=U;){if(E.x>=f&&E.x<=M&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&El(o,h,l,p,u,d,E.x,E.y)&&mi(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function qx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Yf(s,r)&&Yg(s,n,n.next,r)&&Yc(s,r)&&Yc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Kc(n),Kc(n.next),n=i=r),n=n.next}while(n!==i);return Lo(n)}function Zx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n1(a,o)){let l=Kg(a,o);a=Lo(a,a.next),l=Lo(l,l.next),Zc(a,e,t,n,s,r,0),Zc(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yx(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=Zg(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(t1(u));for(s.sort(Kx),r=0;r<s.length;r++)t=$x(s[r],t);return t}function Kx(i,e){return i.x-e.x}function $x(i,e){let t=Jx(i,e);if(!t)return e;let n=Kg(t,i);return Lo(n,n.next),Lo(t,t.next)}function Jx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&El(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),Yc(t,i)&&(p<h||p===h&&(t.x>s.x||t.x===s.x&&Qx(s,t)))&&(s=t,h=p)),t=t.next;while(t!==o);return s}function Qx(i,e){return mi(i.prev,i,e.prev)<0&&mi(e.next,i,i.next)<0}function jx(i,e,t,n){let s=i;do s.z===0&&(s.z=Rp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,e1(s)}function e1(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Rp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function t1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function El(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function n1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!i1(i,e)&&(Yc(i,e)&&Yc(e,i)&&s1(i,e)&&(mi(i.prev,i,e.prev)||mi(i,e.prev,e))||Yf(i,e)&&mi(i.prev,i,i.next)>0&&mi(e.prev,e,e.next)>0)}function mi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yf(i,e){return i.x===e.x&&i.y===e.y}function Yg(i,e,t,n){let s=gh(mi(i,e,t)),r=gh(mi(i,e,n)),a=gh(mi(t,n,i)),o=gh(mi(t,n,e));return!!(s!==r&&a!==o||s===0&&mh(i,t,e)||r===0&&mh(i,n,e)||a===0&&mh(t,i,n)||o===0&&mh(t,e,n))}function mh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gh(i){return i>0?1:i<0?-1:0}function i1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yc(i,e){return mi(i.prev,i,i.next)<0?mi(i,e,i.next)>=0&&mi(i,i.prev,e)>=0:mi(i,e,i.prev)<0||mi(i,i.next,e)<0}function s1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kg(i,e){let t=new Cp(i.i,i.x,i.y),n=new Cp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tg(i,e,t,n){let s=new Cp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ng(e),ig(n,e);let a=e.length;t.forEach(ng);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ig(n,t[l]);let o=Gx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ng(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ig(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xa=class i extends vn{constructor(e=new Tr([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new gn(s,3)),this.setAttribute("uv",new gn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,U=t.UVGenerator!==void 0?t.UVGenerator:a1,T,E=!1,N,D,B,O;g&&(T=g.getSpacedPoints(h),E=!0,d=!1,N=g.computeFrenetFrames(h,!1),D=new F,B=new F,O=new F),d||(v=0,f=0,_=0,M=0);let A=o.extractPoints(u),w=A.shape,P=A.holes;if(!Tl.isClockWise(w)){w=w.reverse();for(let Ce=0,Xe=P.length;Ce<Xe;Ce++){let L=P[Ce];Tl.isClockWise(L)&&(P[Ce]=L.reverse())}}let te=Tl.triangulateShape(w,P),ae=w;for(let Ce=0,Xe=P.length;Ce<Xe;Ce++){let L=P[Ce];w=w.concat(L)}function Me(Ce,Xe,L){return Xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ce.clone().addScaledVector(Xe,L)}let re=w.length,ce=te.length;function he(Ce,Xe,L){let Lt,We,xt,Fe=Ce.x-Xe.x,bt=Ce.y-Xe.y,$e=L.x-Ce.x,C=L.y-Ce.y,b=Fe*Fe+bt*bt,ee=Fe*C-bt*$e;if(Math.abs(ee)>Number.EPSILON){let ve=Math.sqrt(b),Ue=Math.sqrt($e*$e+C*C),_e=Xe.x-bt/ve,$=Xe.y+Fe/ve,Je=L.x-C/Ue,ht=L.y+$e/Ue,Ze=((Je-_e)*C-(ht-$)*$e)/(Fe*C-bt*$e);Lt=_e+Fe*Ze-Ce.x,We=$+bt*Ze-Ce.y;let Pe=Lt*Lt+We*We;if(Pe<=2)return new De(Lt,We);xt=Math.sqrt(Pe/2)}else{let ve=!1;Fe>Number.EPSILON?$e>Number.EPSILON&&(ve=!0):Fe<-Number.EPSILON?$e<-Number.EPSILON&&(ve=!0):Math.sign(bt)===Math.sign(C)&&(ve=!0),ve?(Lt=-bt,We=Fe,xt=Math.sqrt(b)):(Lt=Fe,We=bt,xt=Math.sqrt(b/2))}return new De(Lt/xt,We/xt)}let Ge=[];for(let Ce=0,Xe=ae.length,L=Xe-1,Lt=Ce+1;Ce<Xe;Ce++,L++,Lt++)L===Xe&&(L=0),Lt===Xe&&(Lt=0),Ge[Ce]=he(ae[Ce],ae[L],ae[Lt]);let qe=[],nt,rt=Ge.concat();for(let Ce=0,Xe=P.length;Ce<Xe;Ce++){let L=P[Ce];nt=[];for(let Lt=0,We=L.length,xt=We-1,Fe=Lt+1;Lt<We;Lt++,xt++,Fe++)xt===We&&(xt=0),Fe===We&&(Fe=0),nt[Lt]=he(L[Lt],L[xt],L[Fe]);qe.push(nt),rt=rt.concat(nt)}for(let Ce=0;Ce<v;Ce++){let Xe=Ce/v,L=f*Math.cos(Xe*Math.PI/2),Lt=_*Math.sin(Xe*Math.PI/2)+M;for(let We=0,xt=ae.length;We<xt;We++){let Fe=Me(ae[We],Ge[We],Lt);Se(Fe.x,Fe.y,-L)}for(let We=0,xt=P.length;We<xt;We++){let Fe=P[We];nt=qe[We];for(let bt=0,$e=Fe.length;bt<$e;bt++){let C=Me(Fe[bt],nt[bt],Lt);Se(C.x,C.y,-L)}}}let yn=_+M;for(let Ce=0;Ce<re;Ce++){let Xe=d?Me(w[Ce],rt[Ce],yn):w[Ce];E?(B.copy(N.normals[0]).multiplyScalar(Xe.x),D.copy(N.binormals[0]).multiplyScalar(Xe.y),O.copy(T[0]).add(B).add(D),Se(O.x,O.y,O.z)):Se(Xe.x,Xe.y,0)}for(let Ce=1;Ce<=h;Ce++)for(let Xe=0;Xe<re;Xe++){let L=d?Me(w[Xe],rt[Xe],yn):w[Xe];E?(B.copy(N.normals[Ce]).multiplyScalar(L.x),D.copy(N.binormals[Ce]).multiplyScalar(L.y),O.copy(T[Ce]).add(B).add(D),Se(O.x,O.y,O.z)):Se(L.x,L.y,p/h*Ce)}for(let Ce=v-1;Ce>=0;Ce--){let Xe=Ce/v,L=f*Math.cos(Xe*Math.PI/2),Lt=_*Math.sin(Xe*Math.PI/2)+M;for(let We=0,xt=ae.length;We<xt;We++){let Fe=Me(ae[We],Ge[We],Lt);Se(Fe.x,Fe.y,p+L)}for(let We=0,xt=P.length;We<xt;We++){let Fe=P[We];nt=qe[We];for(let bt=0,$e=Fe.length;bt<$e;bt++){let C=Me(Fe[bt],nt[bt],Lt);E?Se(C.x,C.y+T[h-1].y,T[h-1].x+L):Se(C.x,C.y,p+L)}}}xe(),Re();function xe(){let Ce=s.length/3;if(d){let Xe=0,L=re*Xe;for(let Lt=0;Lt<ce;Lt++){let We=te[Lt];Tt(We[2]+L,We[1]+L,We[0]+L)}Xe=h+v*2,L=re*Xe;for(let Lt=0;Lt<ce;Lt++){let We=te[Lt];Tt(We[0]+L,We[1]+L,We[2]+L)}}else{for(let Xe=0;Xe<ce;Xe++){let L=te[Xe];Tt(L[2],L[1],L[0])}for(let Xe=0;Xe<ce;Xe++){let L=te[Xe];Tt(L[0]+re*h,L[1]+re*h,L[2]+re*h)}}n.addGroup(Ce,s.length/3-Ce,0)}function Re(){let Ce=s.length/3,Xe=0;_t(ae,Xe),Xe+=ae.length;for(let L=0,Lt=P.length;L<Lt;L++){let We=P[L];_t(We,Xe),Xe+=We.length}n.addGroup(Ce,s.length/3-Ce,1)}function _t(Ce,Xe){let L=Ce.length;for(;--L>=0;){let Lt=L,We=L-1;We<0&&(We=Ce.length-1);for(let xt=0,Fe=h+v*2;xt<Fe;xt++){let bt=re*xt,$e=re*(xt+1),C=Xe+Lt+bt,b=Xe+We+bt,ee=Xe+We+$e,ve=Xe+Lt+$e;Gt(C,b,ee,ve)}}}function Se(Ce,Xe,L){l.push(Ce),l.push(Xe),l.push(L)}function Tt(Ce,Xe,L){Ot(Ce),Ot(Xe),Ot(L);let Lt=s.length/3,We=U.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);Yt(We[0]),Yt(We[1]),Yt(We[2])}function Gt(Ce,Xe,L,Lt){Ot(Ce),Ot(Xe),Ot(Lt),Ot(Xe),Ot(L),Ot(Lt);let We=s.length/3,xt=U.generateSideWallUV(n,s,We-6,We-3,We-2,We-1);Yt(xt[0]),Yt(xt[1]),Yt(xt[3]),Yt(xt[1]),Yt(xt[2]),Yt(xt[3])}function Ot(Ce){s.push(l[Ce*3+0]),s.push(l[Ce*3+1]),s.push(l[Ce*3+2])}function Yt(Ce){r.push(Ce.x),r.push(Ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bh[s.type]().fromJSON(s)),new i(n,e.options)}},a1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new De(r,a),new De(o,l),new De(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],M=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new De(a,1-l),new De(u,1-p),new De(d,1-_),new De(M,1-g)]:[new De(o,1-l),new De(h,1-p),new De(f,1-_),new De(v,1-g)]}};function o1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class i extends vn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,f=[],_=[],M=[],v=[];for(let g=0;g<h;g++){let U=g*d-a;for(let T=0;T<u;T++){let E=T*p-r;_.push(E,-U,0),M.push(0,0,1),v.push(T/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let U=0;U<o;U++){let T=U+u*g,E=U+u*(g+1),N=U+1+u*(g+1),D=U+1+u*g;f.push(T,E,D),f.push(E,N,D)}this.setIndex(f),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _a=class i extends vn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new F,d=new F,f=[],_=[],M=[],v=[];for(let g=0;g<=n;g++){let U=[],T=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let N=0;N<=t;N++){let D=N/t;p.x=-e*Math.cos(s+D*r)*Math.sin(a+T*o),p.y=e*Math.cos(a+T*o),p.z=e*Math.sin(s+D*r)*Math.sin(a+T*o),_.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),v.push(D+E,1-T),U.push(u++)}h.push(U)}for(let g=0;g<n;g++)for(let U=0;U<t;U++){let T=h[g][U+1],E=h[g][U],N=h[g+1][U],D=h[g+1][U+1];(g!==0||a>0)&&f.push(T,E,D),(g!==n-1||l<Math.PI)&&f.push(E,N,D)}this.setIndex(f),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $c=class i extends vn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],u=[],h=new F,p=new F,d=new F;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let M=_/s*r,v=f/n*Math.PI*2;p.x=(e+t*Math.cos(v))*Math.cos(M),p.y=(e+t*Math.cos(v))*Math.sin(M),p.z=t*Math.sin(v),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),u.push(_/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let M=(s+1)*f+_-1,v=(s+1)*(f-1)+_-1,g=(s+1)*(f-1)+_,U=(s+1)*f+_;a.push(M,v,U),a.push(v,g,U)}this.setIndex(a),this.setAttribute("position",new gn(o,3)),this.setAttribute("normal",new gn(l,3)),this.setAttribute("uv",new gn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Jc=class i extends vn{constructor(e=new Wc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,u=new De,h=new F,p=[],d=[],f=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(d,3)),this.setAttribute("uv",new gn(f,2));function M(){for(let T=0;T<t;T++)v(T);v(r===!1?t:0),U(),g()}function v(T){h=e.getPointAt(T/t,h);let E=a.normals[T],N=a.binormals[T];for(let D=0;D<=s;D++){let B=D/s*Math.PI*2,O=Math.sin(B),A=-Math.cos(B);l.x=A*E.x+O*N.x,l.y=A*E.y+O*N.y,l.z=A*E.z+O*N.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let E=1;E<=s;E++){let N=(s+1)*(T-1)+(E-1),D=(s+1)*T+(E-1),B=(s+1)*T+E,O=(s+1)*(T-1)+E;_.push(N,D,O),_.push(D,B,O)}}function U(){for(let T=0;T<=t;T++)for(let E=0;E<=s;E++)u.x=T/t,u.y=E/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qc=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ka=class extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jp,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jc=class extends Ka{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oh=class extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kh=class extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Do=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hh=class extends Do{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sp,endingEnd:Sp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ep:r=e,o=2*t-n;break;case wp:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ep:a=e,l=2*n-t;break;case wp:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),M=_*_,v=M*_,g=-d*v+2*d*M-d*_,U=(1+d)*v+(-1.5-2*d)*M+(-.5+d)*_+1,T=(-1-f)*v+(1.5+f)*M+.5*_,E=f*v-f*M;for(let N=0;N!==o;++N)r[N]=g*a[h+N]+U*a[u+N]+T*a[l+N]+E*a[p+N];return r}},Vh=class extends Do{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},Gh=class extends Do{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sr=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vh(t,this.TimeBufferType),this.values=vh(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vh(e.times,Array),values:vh(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rc:t=this.InterpolantFactoryMethodDiscrete;break;case bh:t=this.InterpolantFactoryMethodLinear;break;case xh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rc;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&l1(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let _=0;_!==n;++_){let M=t[p+_];if(M!==t[d+_]||M!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sr.prototype.TimeBufferType=Float32Array;sr.prototype.ValueBufferType=Float32Array;sr.prototype.DefaultInterpolation=bh;var $a=class extends sr{constructor(e,t,n){super(e,t,n)}};$a.prototype.ValueTypeName="bool";$a.prototype.ValueBufferType=Array;$a.prototype.DefaultInterpolation=Rc;$a.prototype.InterpolantFactoryMethodLinear=void 0;$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends sr{};Wh.prototype.ValueTypeName="color";var Xh=class extends sr{};Xh.prototype.ValueTypeName="number";var qh=class extends Do{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)fi.slerpFlat(r,0,a,u-o,a,u,l);return r}},eu=class extends sr{InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}};eu.prototype.ValueTypeName="quaternion";eu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends sr{constructor(e,t,n){super(e,t,n)}};Ja.prototype.ValueTypeName="string";Ja.prototype.ValueBufferType=Array;Ja.prototype.DefaultInterpolation=Rc;Ja.prototype.InterpolantFactoryMethodLinear=void 0;Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends sr{};Zh.prototype.ValueTypeName="vector";var Pp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let f=u[p],_=u[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},$g=new Yh,zl=class{constructor(e){this.manager=e!==void 0?e:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kh=class extends zl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Rl("img");function l(){h(),Pp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var tu=class extends zl{constructor(e){super(e)}load(e,t,n,s){let r=new Hi,a=new Kh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nu=class extends Vi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},iu=class extends nu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bp=new In,sg=new F,rg=new F,Ip=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new In,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(sg),rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rg),t.updateMatrixWorld(),bp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uo=class extends Fc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lp=class extends Ip{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends nu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vi.DEFAULT_UP),this.updateMatrix(),this.target=new Vi,this.shadow=new Lp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $h=class extends gs{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ag(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ag();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ag(){return performance.now()}var im="\\[\\]\\.:\\/",c1=new RegExp("["+im+"]","g"),sm="[^"+im+"]",u1="[^"+im.replace("\\.","")+"]",h1=/((?:WC+[\/:])*)/.source.replace("WC",sm),f1=/(WCOD+)?/.source.replace("WCOD",u1),d1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sm),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sm),m1=new RegExp("^"+h1+f1+d1+p1+"$"),g1=["material","materials","bones","map"],Dp=class{constructor(e,t,n){let s=n||ri.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ri=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c1,"")}static parseTrackName(e){let t=m1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ri.Composite=Dp;ri.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ri.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ri.prototype.GetterByBindingType=[ri.prototype._getValue_direct,ri.prototype._getValue_array,ri.prototype._getValue_arrayElement,ri.prototype._getValue_toArray];ri.prototype.SetterByBindingTypeAndVersioning=[[ri.prototype._setValue_direct,ri.prototype._setValue_direct_setNeedsUpdate,ri.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_array,ri.prototype._setValue_array_setNeedsUpdate,ri.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_arrayElement,ri.prototype._setValue_arrayElement_setNeedsUpdate,ri.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_fromArray,ri.prototype._setValue_fromArray_setNeedsUpdate,ri.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var og=new In,su=class{constructor(e,t,n=0,s=1/0){this.ray=new Co(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,n=[]){return Up(e,this,n,t),n.sort(lg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Up(e[s],this,n,t);return n.sort(lg),n}};function lg(i,e){return i.distance-e.distance}function Up(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Up(r[a],e,t,!0)}}function rm(i,e,t,n){let s=v1(n);switch(t){case Wp:return i*e;case qp:return i*e;case Zp:return i*e*2;case Yp:return i*e/s.components*s.byteLength;case _f:return i*e/s.components*s.byteLength;case Kp:return i*e*2/s.components*s.byteLength;case yf:return i*e*2/s.components*s.byteLength;case Xp:return i*e*3/s.components*s.byteLength;case Ns:return i*e*4/s.components*s.byteLength;case Mf:return i*e*4/s.components*s.byteLength;case ou:case lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cu:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sf:case wf:return Math.max(i,16)*Math.max(e,8)/4;case bf:case Ef:return Math.max(i,8)*Math.max(e,8)/2;case Tf:case Af:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case If:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Df:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Of:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hu:case Gf:case Wf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $p:case Xf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qf:case Zf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v1(i){switch(i){case Kr:case Hp:return{byteLength:1,components:1};case kl:case Vp:case xs:return{byteLength:2,components:1};case vf:case xf:return{byteLength:2,components:4};case ja:case gf:case ar:return{byteLength:4,components:1};case Gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function yv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function S1(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let h=l.array,p=l.updateRanges;if(i.bindBuffer(u,o),p.length===0)i.bufferSubData(u,0,h);else{p.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<p.length;f++){let _=p[d],M=p[f];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,p[d]=M)}p.length=d+1;for(let f=0,_=p.length;f<_;f++){let M=p[f];i.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,f_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M_=`PhysicalMaterial material;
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
#endif`,b_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,zy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,Hy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,qy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,$y=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,eM=`uniform vec3 color;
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
}`,tM=`uniform float rotation;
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
}`,nM=`uniform vec3 diffuse;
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
}`,hn={alphahash_fragment:E1,alphahash_pars_fragment:w1,alphamap_fragment:T1,alphamap_pars_fragment:A1,alphatest_fragment:R1,alphatest_pars_fragment:C1,aomap_fragment:P1,aomap_pars_fragment:I1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:U1,beginnormal_vertex:F1,bsdfs:N1,iridescence_fragment:B1,bumpmap_pars_fragment:z1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:V1,color_fragment:G1,color_pars_fragment:W1,color_pars_vertex:X1,color_vertex:q1,common:Z1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:K1,displacementmap_pars_vertex:$1,displacementmap_vertex:J1,emissivemap_fragment:Q1,emissivemap_pars_fragment:j1,colorspace_fragment:e_,colorspace_pars_fragment:t_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:s_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:g_,envmap_vertex:a_,fog_vertex:o_,fog_pars_vertex:l_,fog_fragment:c_,fog_pars_fragment:u_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:f_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:v_,lights_toon_pars_fragment:x_,lights_phong_fragment:__,lights_phong_pars_fragment:y_,lights_physical_fragment:M_,lights_physical_pars_fragment:b_,lights_fragment_begin:S_,lights_fragment_maps:E_,lights_fragment_end:w_,logdepthbuf_fragment:T_,logdepthbuf_pars_fragment:A_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:C_,map_fragment:P_,map_pars_fragment:I_,map_particle_fragment:L_,map_particle_pars_fragment:D_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:F_,morphinstance_vertex:N_,morphcolor_vertex:B_,morphnormal_vertex:z_,morphtarget_pars_vertex:O_,morphtarget_vertex:k_,normal_fragment_begin:H_,normal_fragment_maps:V_,normal_pars_fragment:G_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:$_,opaque_fragment:J_,packing:Q_,premultiplied_alpha_fragment:j_,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:ay,shadowmap_vertex:oy,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:uy,skinning_vertex:hy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:vy,transmission_pars_fragment:xy,uv_pars_fragment:_y,uv_pars_vertex:yy,uv_vertex:My,worldpos_vertex:by,background_vert:Sy,background_frag:Ey,backgroundCube_vert:wy,backgroundCube_frag:Ty,cube_vert:Ay,cube_frag:Ry,depth_vert:Cy,depth_frag:Py,distanceRGBA_vert:Iy,distanceRGBA_frag:Ly,equirect_vert:Dy,equirect_frag:Uy,linedashed_vert:Fy,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:zy,meshlambert_vert:Oy,meshlambert_frag:ky,meshmatcap_vert:Hy,meshmatcap_frag:Vy,meshnormal_vert:Gy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Zy,meshphysical_frag:Yy,meshtoon_vert:Ky,meshtoon_frag:$y,points_vert:Jy,points_frag:Qy,shadow_vert:jy,shadow_frag:eM,sprite_vert:tM,sprite_frag:nM},pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ln}},envmap:{envMap:{value:null},envMapRotation:{value:new ln},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ln}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ln}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ln},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ln},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ln},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ln}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ln}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ln}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0},uvTransform:{value:new ln}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ln},alphaMap:{value:null},alphaMapTransform:{value:new ln},alphaTest:{value:0}}},$r={basic:{uniforms:_s([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:_s([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:_s([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:_s([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:_s([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:_s([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:_s([pt.points,pt.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:_s([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:_s([pt.common,pt.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:_s([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:_s([pt.sprite,pt.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new ln},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ln}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distanceRGBA:{uniforms:_s([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distanceRGBA_vert,fragmentShader:hn.distanceRGBA_frag},shadow:{uniforms:_s([pt.lights,pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};$r.physical={uniforms:_s([$r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ln},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ln},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ln},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ln},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ln},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ln},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ln},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ln},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ln},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ln},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ln},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ln}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var Kf={r:0,b:0,g:0},Ho=new Rs,iM=new In;function sM(i,e,t,n,s,r,a){let o=new Nt(0),l=r===!0?0:1,u,h,p=null,d=0,f=null;function _(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function M(T){let E=!1,N=_(T);N===null?g(o,l):N&&N.isColor&&(g(N,1),E=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,E){let N=_(E);N&&(N.isCubeTexture||N.mapping===ru)?(h===void 0&&(h=new cn(new Zr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ko($r.backgroundCube.uniforms),vertexShader:$r.backgroundCube.vertexShader,fragmentShader:$r.backgroundCube.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ho.copy(E.backgroundRotation),Ho.x*=-1,Ho.y*=-1,Ho.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ho.y*=-1,Ho.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(Ho)),h.material.toneMapped=Tn.getTransfer(N.colorSpace)!==Hn,(p!==N||d!==N.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=N,d=N.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(u===void 0&&(u=new cn(new es(2,2),new tn({name:"BackgroundMaterial",uniforms:ko($r.background.uniforms),vertexShader:$r.background.vertexShader,fragmentShader:$r.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=N,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Tn.getTransfer(N.colorSpace)!==Hn,N.matrixAutoUpdate===!0&&N.updateMatrix(),u.material.uniforms.uvTransform.value.copy(N.matrix),(p!==N||d!==N.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=N,d=N.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function g(T,E){T.getRGB(Kf,tm(i)),n.buffers.color.setClear(Kf.r,Kf.g,Kf.b,E,a)}function U(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,g(o,l)},render:M,addToRenderList:v,dispose:U}}function rM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,P,ue,te,ae){let Me=!1,re=p(te,ue,P);r!==re&&(r=re,u(r.object)),Me=f(w,te,ue,ae),Me&&_(w,te,ue,ae),ae!==null&&e.update(ae,i.ELEMENT_ARRAY_BUFFER),(Me||a)&&(a=!1,E(w,P,ue,te),ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function p(w,P,ue){let te=ue.wireframe===!0,ae=n[w.id];ae===void 0&&(ae={},n[w.id]=ae);let Me=ae[P.id];Me===void 0&&(Me={},ae[P.id]=Me);let re=Me[te];return re===void 0&&(re=d(l()),Me[te]=re),re}function d(w){let P=[],ue=[],te=[];for(let ae=0;ae<t;ae++)P[ae]=0,ue[ae]=0,te[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:ue,attributeDivisors:te,object:w,attributes:{},index:null}}function f(w,P,ue,te){let ae=r.attributes,Me=P.attributes,re=0,ce=ue.getAttributes();for(let he in ce)if(ce[he].location>=0){let qe=ae[he],nt=Me[he];if(nt===void 0&&(he==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),he==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),qe===void 0||qe.attribute!==nt||nt&&qe.data!==nt.data)return!0;re++}return r.attributesNum!==re||r.index!==te}function _(w,P,ue,te){let ae={},Me=P.attributes,re=0,ce=ue.getAttributes();for(let he in ce)if(ce[he].location>=0){let qe=Me[he];qe===void 0&&(he==="instanceMatrix"&&w.instanceMatrix&&(qe=w.instanceMatrix),he==="instanceColor"&&w.instanceColor&&(qe=w.instanceColor));let nt={};nt.attribute=qe,qe&&qe.data&&(nt.data=qe.data),ae[he]=nt,re++}r.attributes=ae,r.attributesNum=re,r.index=te}function M(){let w=r.newAttributes;for(let P=0,ue=w.length;P<ue;P++)w[P]=0}function v(w){g(w,0)}function g(w,P){let ue=r.newAttributes,te=r.enabledAttributes,ae=r.attributeDivisors;ue[w]=1,te[w]===0&&(i.enableVertexAttribArray(w),te[w]=1),ae[w]!==P&&(i.vertexAttribDivisor(w,P),ae[w]=P)}function U(){let w=r.newAttributes,P=r.enabledAttributes;for(let ue=0,te=P.length;ue<te;ue++)P[ue]!==w[ue]&&(i.disableVertexAttribArray(ue),P[ue]=0)}function T(w,P,ue,te,ae,Me,re){re===!0?i.vertexAttribIPointer(w,P,ue,ae,Me):i.vertexAttribPointer(w,P,ue,te,ae,Me)}function E(w,P,ue,te){M();let ae=te.attributes,Me=ue.getAttributes(),re=P.defaultAttributeValues;for(let ce in Me){let he=Me[ce];if(he.location>=0){let Ge=ae[ce];if(Ge===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(Ge=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(Ge=w.instanceColor)),Ge!==void 0){let qe=Ge.normalized,nt=Ge.itemSize,rt=e.get(Ge);if(rt===void 0)continue;let yn=rt.buffer,xe=rt.type,Re=rt.bytesPerElement,_t=xe===i.INT||xe===i.UNSIGNED_INT||Ge.gpuType===gf;if(Ge.isInterleavedBufferAttribute){let Se=Ge.data,Tt=Se.stride,Gt=Ge.offset;if(Se.isInstancedInterleavedBuffer){for(let Ot=0;Ot<he.locationSize;Ot++)g(he.location+Ot,Se.meshPerAttribute);w.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ot=0;Ot<he.locationSize;Ot++)v(he.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,yn);for(let Ot=0;Ot<he.locationSize;Ot++)T(he.location+Ot,nt/he.locationSize,xe,qe,Tt*Re,(Gt+nt/he.locationSize*Ot)*Re,_t)}else{if(Ge.isInstancedBufferAttribute){for(let Se=0;Se<he.locationSize;Se++)g(he.location+Se,Ge.meshPerAttribute);w.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let Se=0;Se<he.locationSize;Se++)v(he.location+Se);i.bindBuffer(i.ARRAY_BUFFER,yn);for(let Se=0;Se<he.locationSize;Se++)T(he.location+Se,nt/he.locationSize,xe,qe,nt*Re,nt/he.locationSize*Se*Re,_t)}}else if(re!==void 0){let qe=re[ce];if(qe!==void 0)switch(qe.length){case 2:i.vertexAttrib2fv(he.location,qe);break;case 3:i.vertexAttrib3fv(he.location,qe);break;case 4:i.vertexAttrib4fv(he.location,qe);break;default:i.vertexAttrib1fv(he.location,qe)}}}}U()}function N(){O();for(let w in n){let P=n[w];for(let ue in P){let te=P[ue];for(let ae in te)h(te[ae].object),delete te[ae];delete P[ue]}delete n[w]}}function D(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let ue in P){let te=P[ue];for(let ae in te)h(te[ae].object),delete te[ae];delete P[ue]}delete n[w.id]}function B(w){for(let P in n){let ue=n[P];if(ue[w.id]===void 0)continue;let te=ue[w.id];for(let ae in te)h(te[ae].object),delete te[ae];delete ue[w.id]}}function O(){A(),a=!0,r!==s&&(r=s,u(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:A,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:B,initAttributes:M,enableAttribute:v,disableUnusedAttributes:U}}function aM(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let f=0;for(let _=0;_<p;_++)f+=h[_];t.update(f,n,1)}function l(u,h,p,d){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<u.length;_++)a(u[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,p);let _=0;for(let M=0;M<p;M++)_+=h[M]*d[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function oM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Ns&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let O=B===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Kr&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ar&&!O)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:U,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:N,maxSamples:D}}function lM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ir,o=new ln,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let _=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!v)r?h(null):u();else{let U=r?0:n,T=U*4,E=g.clippingState||null;l.value=E,E=h(_,d,T,f);for(let N=0;N!==T;++N)E[N]=t[N];g.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=U}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,_){let M=p!==null?p.length:0,v=null;if(M!==0){if(v=l.value,_!==!0||v===null){let g=f+M*4,U=d.matrixWorldInverse;o.getNormalMatrix(U),(v===null||v.length<g)&&(v=new Float32Array(g));for(let T=0,E=f;T!==M;++T,E+=4)a.copy(p[T]).applyMatrix4(U,o),a.normal.toArray(v,E),v[E+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}function cM(i){let e=new WeakMap;function t(a,o){return o===df?a.mapping=No:o===pf&&(a.mapping=Bo),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===df||o===pf)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Ch(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vl=4,Jg=[.125,.215,.35,.446,.526,.582],Wo=20,am=new Uo,Qg=new Nt,om=null,lm=0,cm=0,um=!1,Go=(1+Math.sqrt(5))/2,Hl=1/Go,jg=[new F(-Go,Hl,0),new F(Go,Hl,0),new F(-Hl,0,Go),new F(Hl,0,Go),new F(0,Go,-Hl),new F(0,Go,Hl),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){om=this._renderer.getRenderTarget(),lm=this._renderer.getActiveCubeFace(),cm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(om,lm,cm),this._renderer.xr.enabled=um,e.scissorTest=!1,$f(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===No||e.mapping===Bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),om=this._renderer.getRenderTarget(),lm=this._renderer.getActiveCubeFace(),cm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ws,minFilter:Ws,generateMipmaps:!1,type:xs,format:Ns,colorSpace:Ro,depthBuffer:!1},s=ev(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ev(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uM(r)),this._blurMaterial=hM(r,e,t)}return s}_compileMaterial(e){let t=new cn(this._lodPlanes[0],e);this._renderer.compile(t,am)}_sceneToCubeUV(e,t,n,s){let o=new gs(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Qg),h.toneMapping=Ma,h.autoClear=!1;let f=new Xs({name:"PMREM.Background",side:Fi,depthWrite:!1,depthTest:!1}),_=new cn(new Zr,f),M=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,M=!0):(f.color.copy(Qg),M=!0);for(let g=0;g<6;g++){let U=g%3;U===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):U===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let T=this._cubeSize;$f(s,U*T,g>2?T:0,T,T),h.setRenderTarget(s),M&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===No||e.mapping===Bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new cn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$f(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,am)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jg[(s-r-1)%jg.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new cn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wo-1),M=r/_,v=isFinite(r)?1+Math.floor(h*M):Wo;v>Wo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Wo}`);let g=[],U=0;for(let B=0;B<Wo;++B){let O=B/M,A=Math.exp(-O*O/2);g.push(A),B===0?U+=A:B<v&&(U+=2*A)}for(let B=0;B<g.length;B++)g[B]=g[B]/U;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=_,d.mipInt.value=T-n;let E=this._sizeLods[s],N=3*E*(s>T-Vl?s-T+Vl:0),D=4*(this._cubeSize-E);$f(t,N,D,3*E,2*E),l.setRenderTarget(t),l.render(p,am)}};function uM(i){let e=[],t=[],n=[],s=i,r=i-Vl+1+Jg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Vl?l=Jg[a-i+Vl-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,p=1+u,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,_=6,M=3,v=2,g=1,U=new Float32Array(M*_*f),T=new Float32Array(v*_*f),E=new Float32Array(g*_*f);for(let D=0;D<f;D++){let B=D%3*2/3-1,O=D>2?0:-1,A=[B,O,0,B+2/3,O,0,B+2/3,O+1,0,B,O,0,B+2/3,O+1,0,B,O+1,0];U.set(A,M*_*D),T.set(d,v*_*D);let w=[D,D,D,D,D,D];E.set(w,g*_*D)}let N=new vn;N.setAttribute("position",new It(U,M)),N.setAttribute("uv",new It(T,v)),N.setAttribute("faceIndex",new It(E,g)),e.push(N),s>Vl&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ev(i,e,t){let n=new Ui(i,e,t);return n.texture.mapping=ru,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $f(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hM(i,e,t){let n=new Float32Array(Wo),s=new F(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Wo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ym(),fragmentShader:`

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
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function tv(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ym(),fragmentShader:`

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
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function nv(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ym(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function ym(){return`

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
	`}function fM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===df||l===pf,h=l===No||l===Bo;if(u||h){let p=e.get(o),d=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Wl(i)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Wl(i)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pM(i,e,t,n){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(p){let d=[],f=p.index,_=p.attributes.position,M=0;if(f!==null){let U=f.array;M=f.version;for(let T=0,E=U.length;T<E;T+=3){let N=U[T+0],D=U[T+1],B=U[T+2];d.push(N,D,D,B,B,N)}}else if(_!==void 0){let U=_.array;M=_.version;for(let T=0,E=U.length/3-1;T<E;T+=3){let N=T+0,D=T+1,B=T+2;d.push(N,D,D,B,B,N)}}else return;let v=new(em(d)?Uc:Dc)(d,1);v.version=M;let g=r.get(p);g&&e.remove(g),r.set(p,v)}function h(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function mM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let v=0;for(let g=0;g<_;g++)v+=f[g];t.update(v,n,1)}function p(d,f,_,M){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)u(d[g]/a,f[g],M[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,M,0,_);let g=0;for(let U=0;U<_;U++)g+=f[U]*M[U];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function gM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vM(i,e,t){let n=new WeakMap,s=new Vn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let A=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],U=o.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let E=o.attributes.position.count*T,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let D=new Float32Array(E*N*4*p),B=new Lc(D,E,N,p);B.type=ar,B.needsUpdate=!0;let O=T*4;for(let w=0;w<p;w++){let P=v[w],ue=g[w],te=U[w],ae=E*N*4*w;for(let Me=0;Me<P.count;Me++){let re=Me*O;f===!0&&(s.fromBufferAttribute(P,Me),D[ae+re+0]=s.x,D[ae+re+1]=s.y,D[ae+re+2]=s.z,D[ae+re+3]=0),_===!0&&(s.fromBufferAttribute(ue,Me),D[ae+re+4]=s.x,D[ae+re+5]=s.y,D[ae+re+6]=s.z,D[ae+re+7]=0),M===!0&&(s.fromBufferAttribute(te,Me),D[ae+re+8]=s.x,D[ae+re+9]=s.y,D[ae+re+10]=s.z,D[ae+re+11]=te.itemSize===4?s.w:1)}}d={count:p,texture:B,size:new De(E,N)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<u.length;M++)f+=u[M];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xM(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Mv=new Hi,iv=new kc(1,1),bv=new Lc,Sv=new Ah,Ev=new Nc,sv=[],rv=[],av=new Float32Array(16),ov=new Float32Array(9),lv=new Float32Array(4);function Xl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sv[s];if(r===void 0&&(r=new Float32Array(s),sv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jf(i,e){let t=rv[e];t===void 0&&(t=new Int32Array(e),rv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;i.uniform2fv(this.addr,e),Wi(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gi(t,e))return;i.uniform3fv(this.addr,e),Wi(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;i.uniform4fv(this.addr,e),Wi(t,e)}}function SM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wi(t,e)}else{if(Gi(t,n))return;lv.set(n),i.uniformMatrix2fv(this.addr,!1,lv),Wi(t,n)}}function EM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wi(t,e)}else{if(Gi(t,n))return;ov.set(n),i.uniformMatrix3fv(this.addr,!1,ov),Wi(t,n)}}function wM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wi(t,e)}else{if(Gi(t,n))return;av.set(n),i.uniformMatrix4fv(this.addr,!1,av),Wi(t,n)}}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;i.uniform2iv(this.addr,e),Wi(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;i.uniform3iv(this.addr,e),Wi(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;i.uniform4iv(this.addr,e),Wi(t,e)}}function PM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;i.uniform2uiv(this.addr,e),Wi(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;i.uniform3uiv(this.addr,e),Wi(t,e)}}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;i.uniform4uiv(this.addr,e),Wi(t,e)}}function UM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iv.compareFunction=Qp,r=iv):r=Mv,t.setTexture2D(e||r,s)}function FM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sv,s)}function NM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ev,s)}function BM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bv,s)}function zM(i){switch(i){case 5126:return _M;case 35664:return yM;case 35665:return MM;case 35666:return bM;case 35674:return SM;case 35675:return EM;case 35676:return wM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return IM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return BM}}function OM(i,e){i.uniform1fv(this.addr,e)}function kM(i,e){let t=Xl(e,this.size,2);i.uniform2fv(this.addr,t)}function HM(i,e){let t=Xl(e,this.size,3);i.uniform3fv(this.addr,t)}function VM(i,e){let t=Xl(e,this.size,4);i.uniform4fv(this.addr,t)}function GM(i,e){let t=Xl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function WM(i,e){let t=Xl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function XM(i,e){let t=Xl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qM(i,e){i.uniform1iv(this.addr,e)}function ZM(i,e){i.uniform2iv(this.addr,e)}function YM(i,e){i.uniform3iv(this.addr,e)}function KM(i,e){i.uniform4iv(this.addr,e)}function $M(i,e){i.uniform1uiv(this.addr,e)}function JM(i,e){i.uniform2uiv(this.addr,e)}function QM(i,e){i.uniform3uiv(this.addr,e)}function jM(i,e){i.uniform4uiv(this.addr,e)}function eb(i,e,t){let n=this.cache,s=e.length,r=jf(t,s);Gi(n,r)||(i.uniform1iv(this.addr,r),Wi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mv,r[a])}function tb(i,e,t){let n=this.cache,s=e.length,r=jf(t,s);Gi(n,r)||(i.uniform1iv(this.addr,r),Wi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sv,r[a])}function nb(i,e,t){let n=this.cache,s=e.length,r=jf(t,s);Gi(n,r)||(i.uniform1iv(this.addr,r),Wi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ev,r[a])}function ib(i,e,t){let n=this.cache,s=e.length,r=jf(t,s);Gi(n,r)||(i.uniform1iv(this.addr,r),Wi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bv,r[a])}function sb(i){switch(i){case 5126:return OM;case 35664:return kM;case 35665:return HM;case 35666:return VM;case 35674:return GM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return ZM;case 35668:case 35672:return YM;case 35669:case 35673:return KM;case 5125:return $M;case 36294:return JM;case 36295:return QM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}var fm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},dm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sb(t.type)}},pm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hm=/(\w+)(\])?(\[|\.)?/g;function cv(i,e){i.seq.push(e),i.map[e.id]=e}function rb(i,e,t){let n=i.name,s=n.length;for(hm.lastIndex=0;;){let r=hm.exec(n),a=hm.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){cv(t,u===void 0?new fm(o,i,e):new dm(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new pm(o),cv(t,p)),t=p}}}var Gl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ab=37297,ob=0;function lb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hv=new ln;function cb(i){Tn._getMatrix(hv,Tn.workingColorSpace,i);let e=`mat3( ${hv.elements.map(t=>t.toFixed(4))} )`;switch(Tn.getTransfer(i)){case Cc:return[e,"LinearTransferOETF"];case Hn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lb(i.getShaderSource(e),a)}else return s}function ub(i,e){let t=cb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hb(i,e){let t;switch(e){case lf:t="Linear";break;case cf:t="Reinhard";break;case uf:t="Cineon";break;case hf:t="ACESFilmic";break;case ff:t="AgX";break;case Ol:t="Neutral";break;case Cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jf=new F;function fb(){Tn.getLuminanceCoefficients(Jf);let i=Jf.x.toFixed(4),e=Jf.y.toFixed(4),t=Jf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fu).join(`
`)}function pb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fu(i){return i!==""}function dv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function mm(i){return i.replace(gb,xb)}var vb=new Map;function xb(i,e){let t=hn[e];if(t===void 0){let n=vb.get(e);if(n!==void 0)t=hn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mm(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mv(i){return i.replace(_b,yb)}function yb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Np?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yr&&(e="SHADOWMAP_TYPE_VSM"),e}function bb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case No:case Bo:e="ENVMAP_TYPE_CUBE";break;case ru:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bo&&(e="ENVMAP_MODE_REFRACTION"),e}function Eb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Op:e="ENVMAP_BLENDING_MULTIPLY";break;case Ag:e="ENVMAP_BLENDING_MIX";break;case Rg:e="ENVMAP_BLENDING_ADD";break}return e}function wb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mb(t),u=bb(t),h=Sb(t),p=Eb(t),d=wb(t),f=db(t),_=pb(r),M=s.createProgram(),v,g,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fu).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fu).join(`
`),g.length>0&&(g+=`
`)):(v=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fu).join(`
`),g=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ma?"#define TONE_MAPPING":"",t.toneMapping!==Ma?hn.tonemapping_pars_fragment:"",t.toneMapping!==Ma?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,ub("linearToOutputTexel",t.outputColorSpace),fb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fu).join(`
`)),a=mm(a),a=dv(a,t),a=pv(a,t),o=mm(o),o=dv(o,t),o=pv(o,t),a=mv(a),o=mv(o),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=U+v+a,E=U+g+o,N=uv(s,s.VERTEX_SHADER,T),D=uv(s,s.FRAGMENT_SHADER,E);s.attachShader(M,N),s.attachShader(M,D),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function B(P){if(i.debug.checkShaderErrors){let ue=s.getProgramInfoLog(M).trim(),te=s.getShaderInfoLog(N).trim(),ae=s.getShaderInfoLog(D).trim(),Me=!0,re=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Me=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,N,D);else{let ce=fv(s,N,"vertex"),he=fv(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ue+`
`+ce+`
`+he)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(te===""||ae==="")&&(re=!1);re&&(P.diagnostics={runnable:Me,programLog:ue,vertexShader:{log:te,prefix:v},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(N),s.deleteShader(D),O=new Gl(s,M),A=mb(s,M)}let O;this.getUniforms=function(){return O===void 0&&B(this),O};let A;this.getAttributes=function(){return A===void 0&&B(this),A};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,ab)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ob++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=D,this}var Ab=0,gm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vm(e),t.set(e,n)),n}},vm=class{constructor(e){this.id=Ab++,this.code=e,this.usedTimes=0}};function Rb(i,e,t,n,s,r,a){let o=new Cl,l=new gm,u=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return u.add(A),A===0?"uv":`uv${A}`}function v(A,w,P,ue,te){let ae=ue.fog,Me=te.geometry,re=A.isMeshStandardMaterial?ue.environment:null,ce=(A.isMeshStandardMaterial?t:e).get(A.envMap||re),he=ce&&ce.mapping===ru?ce.image.height:null,Ge=_[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let qe=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,nt=qe!==void 0?qe.length:0,rt=0;Me.morphAttributes.position!==void 0&&(rt=1),Me.morphAttributes.normal!==void 0&&(rt=2),Me.morphAttributes.color!==void 0&&(rt=3);let yn,xe,Re,_t;if(Ge){let sn=$r[Ge];yn=sn.vertexShader,xe=sn.fragmentShader}else yn=A.vertexShader,xe=A.fragmentShader,l.update(A),Re=l.getVertexShaderID(A),_t=l.getFragmentShaderID(A);let Se=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Gt=te.isInstancedMesh===!0,Ot=te.isBatchedMesh===!0,Yt=!!A.map,Ce=!!A.matcap,Xe=!!ce,L=!!A.aoMap,Lt=!!A.lightMap,We=!!A.bumpMap,xt=!!A.normalMap,Fe=!!A.displacementMap,bt=!!A.emissiveMap,$e=!!A.metalnessMap,C=!!A.roughnessMap,b=A.anisotropy>0,ee=A.clearcoat>0,ve=A.dispersion>0,Ue=A.iridescence>0,_e=A.sheen>0,$=A.transmission>0,Je=b&&!!A.anisotropyMap,ht=ee&&!!A.clearcoatMap,Ze=ee&&!!A.clearcoatNormalMap,Pe=ee&&!!A.clearcoatRoughnessMap,Qe=Ue&&!!A.iridescenceMap,Ct=Ue&&!!A.iridescenceThicknessMap,yt=_e&&!!A.sheenColorMap,Mt=_e&&!!A.sheenRoughnessMap,fn=!!A.specularMap,Kt=!!A.specularColorMap,Nn=!!A.specularIntensityMap,k=$&&!!A.transmissionMap,ot=$&&!!A.thicknessMap,de=!!A.gradientMap,be=!!A.alphaMap,je=A.alphaTest>0,Ne=!!A.alphaHash,Xt=!!A.extensions,En=Ma;A.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(En=i.toneMapping);let Qn={shaderID:Ge,shaderType:A.type,shaderName:A.name,vertexShader:yn,fragmentShader:xe,defines:A.defines,customVertexShaderID:Re,customFragmentShaderID:_t,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&te._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&te.instanceColor!==null,instancingMorph:Gt&&te.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ro,alphaToCoverage:!!A.alphaToCoverage,map:Yt,matcap:Ce,envMap:Xe,envMapMode:Xe&&ce.mapping,envMapCubeUVHeight:he,aoMap:L,lightMap:Lt,bumpMap:We,normalMap:xt,displacementMap:d&&Fe,emissiveMap:bt,normalMapObjectSpace:xt&&A.normalMapType===Dg,normalMapTangentSpace:xt&&A.normalMapType===Jp,metalnessMap:$e,roughnessMap:C,anisotropy:b,anisotropyMap:Je,clearcoat:ee,clearcoatMap:ht,clearcoatNormalMap:Ze,clearcoatRoughnessMap:Pe,dispersion:ve,iridescence:Ue,iridescenceMap:Qe,iridescenceThicknessMap:Ct,sheen:_e,sheenColorMap:yt,sheenRoughnessMap:Mt,specularMap:fn,specularColorMap:Kt,specularIntensityMap:Nn,transmission:$,transmissionMap:k,thicknessMap:ot,gradientMap:de,opaque:A.transparent===!1&&A.blending===wo&&A.alphaToCoverage===!1,alphaMap:be,alphaTest:je,alphaHash:Ne,combine:A.combine,mapUv:Yt&&M(A.map.channel),aoMapUv:L&&M(A.aoMap.channel),lightMapUv:Lt&&M(A.lightMap.channel),bumpMapUv:We&&M(A.bumpMap.channel),normalMapUv:xt&&M(A.normalMap.channel),displacementMapUv:Fe&&M(A.displacementMap.channel),emissiveMapUv:bt&&M(A.emissiveMap.channel),metalnessMapUv:$e&&M(A.metalnessMap.channel),roughnessMapUv:C&&M(A.roughnessMap.channel),anisotropyMapUv:Je&&M(A.anisotropyMap.channel),clearcoatMapUv:ht&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&M(A.sheenRoughnessMap.channel),specularMapUv:fn&&M(A.specularMap.channel),specularColorMapUv:Kt&&M(A.specularColorMap.channel),specularIntensityMapUv:Nn&&M(A.specularIntensityMap.channel),transmissionMapUv:k&&M(A.transmissionMap.channel),thicknessMapUv:ot&&M(A.thicknessMap.channel),alphaMapUv:be&&M(A.alphaMap.channel),vertexTangents:!!Me.attributes.tangent&&(xt||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!Me.attributes.uv&&(Yt||be),fog:!!ae,useFog:A.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Tt,skinning:te.isSkinnedMesh===!0,morphTargets:Me.morphAttributes.position!==void 0,morphNormals:Me.morphAttributes.normal!==void 0,morphColors:Me.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:En,decodeVideoTexture:Yt&&A.map.isVideoTexture===!0&&Tn.getTransfer(A.map.colorSpace)===Hn,decodeVideoTextureEmissive:bt&&A.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(A.emissiveMap.colorSpace)===Hn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ei,flipSided:A.side===Fi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Xt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&A.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Qn.vertexUv1s=u.has(1),Qn.vertexUv2s=u.has(2),Qn.vertexUv3s=u.has(3),u.clear(),Qn}function g(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let P in A.defines)w.push(P),w.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(U(w,A),T(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function U(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function T(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function E(A){let w=_[A.type],P;if(w){let ue=$r[w];P=Sa.clone(ue.uniforms)}else P=A.uniforms;return P}function N(A,w){let P;for(let ue=0,te=h.length;ue<te;ue++){let ae=h[ue];if(ae.cacheKey===w){P=ae,++P.usedTimes;break}}return P===void 0&&(P=new Tb(i,w,A,r),h.push(P)),P}function D(A){if(--A.usedTimes===0){let w=h.indexOf(A);h[w]=h[h.length-1],h.pop(),A.destroy()}}function B(A){l.remove(A)}function O(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:E,acquireProgram:N,releaseProgram:D,releaseShaderCache:B,programs:h,dispose:O}}function Cb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,d,f,_,M,v){let g=i[e];return g===void 0?(g={id:p.id,object:p,geometry:d,material:f,groupOrder:_,renderOrder:p.renderOrder,z:M,group:v},i[e]=g):(g.id=p.id,g.object=p,g.geometry=d,g.material=f,g.groupOrder=_,g.renderOrder=p.renderOrder,g.z=M,g.group=v),e++,g}function o(p,d,f,_,M,v){let g=a(p,d,f,_,M,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(p,d,f,_,M,v){let g=a(p,d,f,_,M,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(p,d){t.length>1&&t.sort(p||Pb),n.length>1&&n.sort(d||vv),s.length>1&&s.sort(d||vv)}function h(){for(let p=e,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function Ib(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xv,i.set(n,[a])):s>=r.length?(a=new xv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Nt};break;case"SpotLight":t={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Db(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ub=0;function Fb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nb(i){let e=new Lb,t=Db(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new F);let s=new F,r=new In,a=new In;function o(u){let h=0,p=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,_=0,M=0,v=0,g=0,U=0,T=0,E=0,N=0,D=0,B=0;u.sort(Fb);for(let A=0,w=u.length;A<w;A++){let P=u[A],ue=P.color,te=P.intensity,ae=P.distance,Me=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=ue.r*te,p+=ue.g*te,d+=ue.b*te;else if(P.isLightProbe){for(let re=0;re<9;re++)n.probe[re].addScaledVector(P.sh.coefficients[re],te);B++}else if(P.isDirectionalLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ce=P.shadow,he=t.get(P);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,n.directionalShadow[f]=he,n.directionalShadowMap[f]=Me,n.directionalShadowMatrix[f]=P.shadow.matrix,U++}n.directional[f]=re,f++}else if(P.isSpotLight){let re=e.get(P);re.position.setFromMatrixPosition(P.matrixWorld),re.color.copy(ue).multiplyScalar(te),re.distance=ae,re.coneCos=Math.cos(P.angle),re.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),re.decay=P.decay,n.spot[M]=re;let ce=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,ce.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[M]=ce.matrix,P.castShadow){let he=t.get(P);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,n.spotShadow[M]=he,n.spotShadowMap[M]=Me,E++}M++}else if(P.isRectAreaLight){let re=e.get(P);re.color.copy(ue).multiplyScalar(te),re.halfWidth.set(P.width*.5,0,0),re.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=re,v++}else if(P.isPointLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),re.distance=P.distance,re.decay=P.decay,P.castShadow){let ce=P.shadow,he=t.get(P);he.shadowIntensity=ce.intensity,he.shadowBias=ce.bias,he.shadowNormalBias=ce.normalBias,he.shadowRadius=ce.radius,he.shadowMapSize=ce.mapSize,he.shadowCameraNear=ce.camera.near,he.shadowCameraFar=ce.camera.far,n.pointShadow[_]=he,n.pointShadowMap[_]=Me,n.pointShadowMatrix[_]=P.shadow.matrix,T++}n.point[_]=re,_++}else if(P.isHemisphereLight){let re=e.get(P);re.skyColor.copy(P.color).multiplyScalar(te),re.groundColor.copy(P.groundColor).multiplyScalar(te),n.hemi[g]=re,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let O=n.hash;(O.directionalLength!==f||O.pointLength!==_||O.spotLength!==M||O.rectAreaLength!==v||O.hemiLength!==g||O.numDirectionalShadows!==U||O.numPointShadows!==T||O.numSpotShadows!==E||O.numSpotMaps!==N||O.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=v,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=B,O.directionalLength=f,O.pointLength=_,O.spotLength=M,O.rectAreaLength=v,O.hemiLength=g,O.numDirectionalShadows=U,O.numPointShadows=T,O.numSpotShadows=E,O.numSpotMaps=N,O.numLightProbes=B,n.version=Ub++)}function l(u,h){let p=0,d=0,f=0,_=0,M=0,v=h.matrixWorldInverse;for(let g=0,U=u.length;g<U;g++){let T=u[g];if(T.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),p++}else if(T.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(T.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(T.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(v),d++}else if(T.isHemisphereLight){let E=n.hemi[M];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(v),M++}}}return{setup:o,setupView:l,state:n}}function _v(i){let e=new Nb(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Bb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _v(i),e.set(s,[o])):r>=a.length?(o=new _v(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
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
}`;function kb(i,e,t){let n=new Dl,s=new De,r=new De,a=new Vn,o=new Oh({depthPacking:Lg}),l=new kh,u={},h=t.maxTextureSize,p={[Er]:Fi,[Fi]:Er,[Ei]:Ei},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:zb,fragmentShader:Ob}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new vn;_.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new cn(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let g=this.type;this.render=function(D,B,O){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),ue=i.state;ue.setBlending(Ar),ue.buffers.color.setClear(1,1,1,1),ue.buffers.depth.setTest(!0),ue.setScissorTest(!1);let te=g!==Yr&&this.type===Yr,ae=g===Yr&&this.type!==Yr;for(let Me=0,re=D.length;Me<re;Me++){let ce=D[Me],he=ce.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;s.copy(he.mapSize);let Ge=he.getFrameExtents();if(s.multiply(Ge),r.copy(he.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ge.x),s.x=r.x*Ge.x,he.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ge.y),s.y=r.y*Ge.y,he.mapSize.y=r.y)),he.map===null||te===!0||ae===!0){let nt=this.type!==Yr?{minFilter:vs,magFilter:vs}:{};he.map!==null&&he.map.dispose(),he.map=new Ui(s.x,s.y,nt),he.map.texture.name=ce.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let qe=he.getViewportCount();for(let nt=0;nt<qe;nt++){let rt=he.getViewport(nt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),ue.viewport(a),he.updateMatrices(ce,nt),n=he.getFrustum(),E(B,O,he.camera,ce,this.type)}he.isPointLightShadow!==!0&&this.type===Yr&&U(he,O),he.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(A,w,P)};function U(D,B){let O=e.update(M);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ui(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(B,null,O,d,M,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(B,null,O,f,M,null)}function T(D,B,O,A){let w=null,P=O.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(P!==void 0)w=P;else if(w=O.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let ue=w.uuid,te=B.uuid,ae=u[ue];ae===void 0&&(ae={},u[ue]=ae);let Me=ae[te];Me===void 0&&(Me=w.clone(),ae[te]=Me,B.addEventListener("dispose",N)),w=Me}if(w.visible=B.visible,w.wireframe=B.wireframe,A===Yr?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:p[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ue=i.properties.get(w);ue.light=O}return w}function E(D,B,O,A,w){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===Yr)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,D.matrixWorld);let te=e.update(D),ae=D.material;if(Array.isArray(ae)){let Me=te.groups;for(let re=0,ce=Me.length;re<ce;re++){let he=Me[re],Ge=ae[he.materialIndex];if(Ge&&Ge.visible){let qe=T(D,Ge,A,w);D.onBeforeShadow(i,D,B,O,te,qe,he),i.renderBufferDirect(O,null,te,qe,D,he),D.onAfterShadow(i,D,B,O,te,qe,he)}}}else if(ae.visible){let Me=T(D,ae,A,w);D.onBeforeShadow(i,D,B,O,te,Me,null),i.renderBufferDirect(O,null,te,Me,D,null),D.onAfterShadow(i,D,B,O,te,Me,null)}}let ue=D.children;for(let te=0,ae=ue.length;te<ae;te++)E(ue[te],B,O,A,w)}function N(D){D.target.removeEventListener("dispose",N);for(let O in u){let A=u[O],w=D.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var Hb={[ef]:tf,[nf]:af,[sf]:of,[To]:rf,[tf]:ef,[af]:nf,[of]:sf,[rf]:To};function Vb(i,e){function t(){let k=!1,ot=new Vn,de=null,be=new Vn(0,0,0,0);return{setMask:function(je){de!==je&&!k&&(i.colorMask(je,je,je,je),de=je)},setLocked:function(je){k=je},setClear:function(je,Ne,Xt,En,Qn){Qn===!0&&(je*=En,Ne*=En,Xt*=En),ot.set(je,Ne,Xt,En),be.equals(ot)===!1&&(i.clearColor(je,Ne,Xt,En),be.copy(ot))},reset:function(){k=!1,de=null,be.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,de=null,be=null,je=null;return{setReversed:function(Ne){if(ot!==Ne){let Xt=e.get("EXT_clip_control");ot?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let En=je;je=null,this.setClear(En)}ot=Ne},getReversed:function(){return ot},setTest:function(Ne){Ne?Se(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!k&&(i.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(ot&&(Ne=Hb[Ne]),be!==Ne){switch(Ne){case ef:i.depthFunc(i.NEVER);break;case tf:i.depthFunc(i.ALWAYS);break;case nf:i.depthFunc(i.LESS);break;case To:i.depthFunc(i.LEQUAL);break;case sf:i.depthFunc(i.EQUAL);break;case rf:i.depthFunc(i.GEQUAL);break;case af:i.depthFunc(i.GREATER);break;case of:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ne}},setLocked:function(Ne){k=Ne},setClear:function(Ne){je!==Ne&&(ot&&(Ne=1-Ne),i.clearDepth(Ne),je=Ne)},reset:function(){k=!1,de=null,be=null,je=null,ot=!1}}}function s(){let k=!1,ot=null,de=null,be=null,je=null,Ne=null,Xt=null,En=null,Qn=null;return{setTest:function(sn){k||(sn?Se(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(sn){ot!==sn&&!k&&(i.stencilMask(sn),ot=sn)},setFunc:function(sn,wi,as){(de!==sn||be!==wi||je!==as)&&(i.stencilFunc(sn,wi,as),de=sn,be=wi,je=as)},setOp:function(sn,wi,as){(Ne!==sn||Xt!==wi||En!==as)&&(i.stencilOp(sn,wi,as),Ne=sn,Xt=wi,En=as)},setLocked:function(sn){k=sn},setClear:function(sn){Qn!==sn&&(i.clearStencil(sn),Qn=sn)},reset:function(){k=!1,ot=null,de=null,be=null,je=null,Ne=null,Xt=null,En=null,Qn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},p={},d=new WeakMap,f=[],_=null,M=!1,v=null,g=null,U=null,T=null,E=null,N=null,D=null,B=new Nt(0,0,0),O=0,A=!1,w=null,P=null,ue=null,te=null,ae=null,Me=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ce=0,he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(he)[1]),re=ce>=1):he.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),re=ce>=2);let Ge=null,qe={},nt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),yn=new Vn().fromArray(nt),xe=new Vn().fromArray(rt);function Re(k,ot,de,be){let je=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(k,Ne),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<de;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,je):i.texImage2D(ot+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,je);return Ne}let _t={};_t[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(To),We(!1),xt(Fp),Se(i.CULL_FACE),L(Ar);function Se(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Tt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Gt(k,ot){return p[k]!==ot?(i.bindFramebuffer(k,ot),p[k]=ot,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ot(k,ot){let de=f,be=!1;if(k){de=d.get(ot),de===void 0&&(de=[],d.set(ot,de));let je=k.textures;if(de.length!==je.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Xt=je.length;Ne<Xt;Ne++)de[Ne]=i.COLOR_ATTACHMENT0+Ne;de.length=je.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function Yt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Ce={[Wa]:i.FUNC_ADD,[hg]:i.FUNC_SUBTRACT,[fg]:i.FUNC_REVERSE_SUBTRACT};Ce[dg]=i.MIN,Ce[pg]=i.MAX;let Xe={[mg]:i.ZERO,[jh]:i.ONE,[gg]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[bg]:i.SRC_ALPHA_SATURATE,[yg]:i.DST_COLOR,[xg]:i.DST_ALPHA,[vg]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[Mg]:i.ONE_MINUS_DST_COLOR,[_g]:i.ONE_MINUS_DST_ALPHA,[Sg]:i.CONSTANT_COLOR,[Eg]:i.ONE_MINUS_CONSTANT_COLOR,[wg]:i.CONSTANT_ALPHA,[Tg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,ot,de,be,je,Ne,Xt,En,Qn,sn){if(k===Ar){M===!0&&(Tt(i.BLEND),M=!1);return}if(M===!1&&(Se(i.BLEND),M=!0),k!==Qh){if(k!==v||sn!==A){if((g!==Wa||E!==Wa)&&(i.blendEquation(i.FUNC_ADD),g=Wa,E=Wa),sn)switch(k){case wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFunc(i.ONE,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,T=null,N=null,D=null,B.set(0,0,0),O=0,v=k,A=sn}return}je=je||ot,Ne=Ne||de,Xt=Xt||be,(ot!==g||je!==E)&&(i.blendEquationSeparate(Ce[ot],Ce[je]),g=ot,E=je),(de!==U||be!==T||Ne!==N||Xt!==D)&&(i.blendFuncSeparate(Xe[de],Xe[be],Xe[Ne],Xe[Xt]),U=de,T=be,N=Ne,D=Xt),(En.equals(B)===!1||Qn!==O)&&(i.blendColor(En.r,En.g,En.b,Qn),B.copy(En),O=Qn),v=k,A=!1}function Lt(k,ot){k.side===Ei?Tt(i.CULL_FACE):Se(i.CULL_FACE);let de=k.side===Fi;ot&&(de=!de),We(de),k.blending===wo&&k.transparent===!1?L(Ar):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function xt(k){k!==cg?(Se(i.CULL_FACE),k!==P&&(k===Fp?i.cullFace(i.BACK):k===ug?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),P=k}function Fe(k){k!==ue&&(re&&i.lineWidth(k),ue=k)}function bt(k,ot,de){k?(Se(i.POLYGON_OFFSET_FILL),(te!==ot||ae!==de)&&(i.polygonOffset(ot,de),te=ot,ae=de)):Tt(i.POLYGON_OFFSET_FILL)}function $e(k){k?Se(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+Me-1),Ge!==k&&(i.activeTexture(k),Ge=k)}function b(k,ot,de){de===void 0&&(Ge===null?de=i.TEXTURE0+Me-1:de=Ge);let be=qe[de];be===void 0&&(be={type:void 0,texture:void 0},qe[de]=be),(be.type!==k||be.texture!==ot)&&(Ge!==de&&(i.activeTexture(de),Ge=de),i.bindTexture(k,ot||_t[k]),be.type=k,be.texture=ot)}function ee(){let k=qe[Ge];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ve(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Je(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qe(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(k){yn.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),yn.copy(k))}function Mt(k){xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xe.copy(k))}function fn(k,ot){let de=u.get(ot);de===void 0&&(de=new WeakMap,u.set(ot,de));let be=de.get(k);be===void 0&&(be=i.getUniformBlockIndex(ot,k.name),de.set(k,be))}function Kt(k,ot){let be=u.get(ot).get(k);l.get(ot)!==be&&(i.uniformBlockBinding(ot,be,k.__bindingPointIndex),l.set(ot,be))}function Nn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Ge=null,qe={},p={},d=new WeakMap,f=[],_=null,M=!1,v=null,g=null,U=null,T=null,E=null,N=null,D=null,B=new Nt(0,0,0),O=0,A=!1,w=null,P=null,ue=null,te=null,ae=null,yn.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Tt,bindFramebuffer:Gt,drawBuffers:Ot,useProgram:Yt,setBlending:L,setMaterial:Lt,setFlipSided:We,setCullFace:xt,setLineWidth:Fe,setPolygonOffset:bt,setScissorTest:$e,activeTexture:C,bindTexture:b,unbindTexture:ee,compressedTexImage2D:ve,compressedTexImage3D:Ue,texImage2D:Qe,texImage3D:Ct,updateUBOMapping:fn,uniformBlockBinding:Kt,texStorage2D:Ze,texStorage3D:Pe,texSubImage2D:_e,texSubImage3D:$,compressedTexSubImage2D:Je,compressedTexSubImage3D:ht,scissor:yt,viewport:Mt,reset:Nn}}function Gb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new De,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return f?new OffscreenCanvas(C,b):Rl("canvas")}function M(C,b,ee){let ve=1,Ue=$e(C);if((Ue.width>ee||Ue.height>ee)&&(ve=ee/Math.max(Ue.width,Ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(ve*Ue.width),$=Math.floor(ve*Ue.height);p===void 0&&(p=_(_e,$));let Je=b?_(_e,$):p;return Je.width=_e,Je.height=$,Je.getContext("2d").drawImage(C,0,0,_e,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ue.width+"x"+Ue.height+") to ("+_e+"x"+$+")."),Je}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ue.width+"x"+Ue.height+")."),C;return C}function v(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function U(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,b,ee,ve,Ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e=b;if(b===i.RED&&(ee===i.FLOAT&&(_e=i.R32F),ee===i.HALF_FLOAT&&(_e=i.R16F),ee===i.UNSIGNED_BYTE&&(_e=i.R8)),b===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(_e=i.R8UI),ee===i.UNSIGNED_SHORT&&(_e=i.R16UI),ee===i.UNSIGNED_INT&&(_e=i.R32UI),ee===i.BYTE&&(_e=i.R8I),ee===i.SHORT&&(_e=i.R16I),ee===i.INT&&(_e=i.R32I)),b===i.RG&&(ee===i.FLOAT&&(_e=i.RG32F),ee===i.HALF_FLOAT&&(_e=i.RG16F),ee===i.UNSIGNED_BYTE&&(_e=i.RG8)),b===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(_e=i.RG8UI),ee===i.UNSIGNED_SHORT&&(_e=i.RG16UI),ee===i.UNSIGNED_INT&&(_e=i.RG32UI),ee===i.BYTE&&(_e=i.RG8I),ee===i.SHORT&&(_e=i.RG16I),ee===i.INT&&(_e=i.RG32I)),b===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),ee===i.UNSIGNED_INT&&(_e=i.RGB32UI),ee===i.BYTE&&(_e=i.RGB8I),ee===i.SHORT&&(_e=i.RGB16I),ee===i.INT&&(_e=i.RGB32I)),b===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),ee===i.UNSIGNED_INT&&(_e=i.RGBA32UI),ee===i.BYTE&&(_e=i.RGBA8I),ee===i.SHORT&&(_e=i.RGBA16I),ee===i.INT&&(_e=i.RGBA32I)),b===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),b===i.RGBA){let $=Ue?Cc:Tn.getTransfer(ve);ee===i.FLOAT&&(_e=i.RGBA32F),ee===i.HALF_FLOAT&&(_e=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(_e=$===Hn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function E(C,b){let ee;return C?b===null||b===ja||b===zo?ee=i.DEPTH24_STENCIL8:b===ar?ee=i.DEPTH32F_STENCIL8:b===kl&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ja||b===zo?ee=i.DEPTH_COMPONENT24:b===ar?ee=i.DEPTH_COMPONENT32F:b===kl&&(ee=i.DEPTH_COMPONENT16),ee}function N(C,b){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==vs&&C.minFilter!==Ws?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=C.target;b.removeEventListener("dispose",D),O(b),b.isVideoTexture&&h.delete(b)}function B(C){let b=C.target;b.removeEventListener("dispose",B),w(b)}function O(C){let b=n.get(C);if(b.__webglInit===void 0)return;let ee=C.source,ve=d.get(ee);if(ve){let Ue=ve[b.__cacheKey];Ue.usedTimes--,Ue.usedTimes===0&&A(C),Object.keys(ve).length===0&&d.delete(ee)}n.remove(C)}function A(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let ee=C.source,ve=d.get(ee);delete ve[b.__cacheKey],a.memory.textures--}function w(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(b.__webglFramebuffer[ve]))for(let Ue=0;Ue<b.__webglFramebuffer[ve].length;Ue++)i.deleteFramebuffer(b.__webglFramebuffer[ve][Ue]);else i.deleteFramebuffer(b.__webglFramebuffer[ve]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ve])}else{if(Array.isArray(b.__webglFramebuffer))for(let ve=0;ve<b.__webglFramebuffer.length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ve]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ve=0;ve<b.__webglColorRenderbuffer.length;ve++)b.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ve]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=C.textures;for(let ve=0,Ue=ee.length;ve<Ue;ve++){let _e=n.get(ee[ve]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ee[ve])}n.remove(C)}let P=0;function ue(){P=0}function te(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function ae(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Me(C,b){let ee=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.version>0&&ee.__version!==C.version){let ve=C.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(ee,C,b);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+b)}function re(C,b){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){xe(ee,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+b)}function ce(C,b){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){xe(ee,C,b);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+b)}function he(C,b){let ee=n.get(C);if(C.version>0&&ee.__version!==C.version){Re(ee,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+b)}let Ge={[yh]:i.REPEAT,[Ga]:i.CLAMP_TO_EDGE,[Mh]:i.MIRRORED_REPEAT},qe={[vs]:i.NEAREST,[Pg]:i.NEAREST_MIPMAP_NEAREST,[au]:i.NEAREST_MIPMAP_LINEAR,[Ws]:i.LINEAR,[mf]:i.LINEAR_MIPMAP_NEAREST,[Qa]:i.LINEAR_MIPMAP_LINEAR},nt={[Ug]:i.NEVER,[kg]:i.ALWAYS,[Fg]:i.LESS,[Qp]:i.LEQUAL,[Ng]:i.EQUAL,[Og]:i.GEQUAL,[Bg]:i.GREATER,[zg]:i.NOTEQUAL};function rt(C,b){if(b.type===ar&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ws||b.magFilter===mf||b.magFilter===au||b.magFilter===Qa||b.minFilter===Ws||b.minFilter===mf||b.minFilter===au||b.minFilter===Qa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ge[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ge[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ge[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,qe[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,qe[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vs||b.minFilter!==au&&b.minFilter!==Qa||b.type===ar&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function yn(C,b){let ee=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D));let ve=b.source,Ue=d.get(ve);Ue===void 0&&(Ue={},d.set(ve,Ue));let _e=ae(b);if(_e!==C.__cacheKey){Ue[_e]===void 0&&(Ue[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),Ue[_e].usedTimes++;let $=Ue[C.__cacheKey];$!==void 0&&(Ue[C.__cacheKey].usedTimes--,$.usedTimes===0&&A(b)),C.__cacheKey=_e,C.__webglTexture=Ue[_e].texture}return ee}function xe(C,b,ee){let ve=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=i.TEXTURE_3D);let Ue=yn(C,b),_e=b.source;t.bindTexture(ve,C.__webglTexture,i.TEXTURE0+ee);let $=n.get(_e);if(_e.version!==$.__version||Ue===!0){t.activeTexture(i.TEXTURE0+ee);let Je=Tn.getPrimaries(Tn.workingColorSpace),ht=b.colorSpace===ba?null:Tn.getPrimaries(b.colorSpace),Ze=b.colorSpace===ba||Je===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Pe=M(b.image,!1,s.maxTextureSize);Pe=bt(b,Pe);let Qe=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),yt=T(b.internalFormat,Qe,Ct,b.colorSpace,b.isVideoTexture);rt(ve,b);let Mt,fn=b.mipmaps,Kt=b.isVideoTexture!==!0,Nn=$.__version===void 0||Ue===!0,k=_e.dataReady,ot=N(b,Pe);if(b.isDepthTexture)yt=E(b.format===Ao,b.type),Nn&&(Kt?t.texStorage2D(i.TEXTURE_2D,1,yt,Pe.width,Pe.height):t.texImage2D(i.TEXTURE_2D,0,yt,Pe.width,Pe.height,0,Qe,Ct,null));else if(b.isDataTexture)if(fn.length>0){Kt&&Nn&&t.texStorage2D(i.TEXTURE_2D,ot,yt,fn[0].width,fn[0].height);for(let de=0,be=fn.length;de<be;de++)Mt=fn[de],Kt?k&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Mt.width,Mt.height,Qe,Ct,Mt.data):t.texImage2D(i.TEXTURE_2D,de,yt,Mt.width,Mt.height,0,Qe,Ct,Mt.data);b.generateMipmaps=!1}else Kt?(Nn&&t.texStorage2D(i.TEXTURE_2D,ot,yt,Pe.width,Pe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe.width,Pe.height,Qe,Ct,Pe.data)):t.texImage2D(i.TEXTURE_2D,0,yt,Pe.width,Pe.height,0,Qe,Ct,Pe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Kt&&Nn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,yt,fn[0].width,fn[0].height,Pe.depth);for(let de=0,be=fn.length;de<be;de++)if(Mt=fn[de],b.format!==Ns)if(Qe!==null)if(Kt){if(k)if(b.layerUpdates.size>0){let je=rm(Mt.width,Mt.height,b.format,b.type);for(let Ne of b.layerUpdates){let Xt=Mt.data.subarray(Ne*je/Mt.data.BYTES_PER_ELEMENT,(Ne+1)*je/Mt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ne,Mt.width,Mt.height,1,Qe,Xt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Mt.width,Mt.height,Pe.depth,Qe,Mt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,yt,Mt.width,Mt.height,Pe.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Mt.width,Mt.height,Pe.depth,Qe,Ct,Mt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,yt,Mt.width,Mt.height,Pe.depth,0,Qe,Ct,Mt.data)}else{Kt&&Nn&&t.texStorage2D(i.TEXTURE_2D,ot,yt,fn[0].width,fn[0].height);for(let de=0,be=fn.length;de<be;de++)Mt=fn[de],b.format!==Ns?Qe!==null?Kt?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Mt.width,Mt.height,Qe,Mt.data):t.compressedTexImage2D(i.TEXTURE_2D,de,yt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?k&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Mt.width,Mt.height,Qe,Ct,Mt.data):t.texImage2D(i.TEXTURE_2D,de,yt,Mt.width,Mt.height,0,Qe,Ct,Mt.data)}else if(b.isDataArrayTexture)if(Kt){if(Nn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,yt,Pe.width,Pe.height,Pe.depth),k)if(b.layerUpdates.size>0){let de=rm(Pe.width,Pe.height,b.format,b.type);for(let be of b.layerUpdates){let je=Pe.data.subarray(be*de/Pe.data.BYTES_PER_ELEMENT,(be+1)*de/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Pe.width,Pe.height,1,Qe,Ct,je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,Qe,Ct,Pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,Pe.width,Pe.height,Pe.depth,0,Qe,Ct,Pe.data);else if(b.isData3DTexture)Kt?(Nn&&t.texStorage3D(i.TEXTURE_3D,ot,yt,Pe.width,Pe.height,Pe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,Qe,Ct,Pe.data)):t.texImage3D(i.TEXTURE_3D,0,yt,Pe.width,Pe.height,Pe.depth,0,Qe,Ct,Pe.data);else if(b.isFramebufferTexture){if(Nn)if(Kt)t.texStorage2D(i.TEXTURE_2D,ot,yt,Pe.width,Pe.height);else{let de=Pe.width,be=Pe.height;for(let je=0;je<ot;je++)t.texImage2D(i.TEXTURE_2D,je,yt,de,be,0,Qe,Ct,null),de>>=1,be>>=1}}else if(fn.length>0){if(Kt&&Nn){let de=$e(fn[0]);t.texStorage2D(i.TEXTURE_2D,ot,yt,de.width,de.height)}for(let de=0,be=fn.length;de<be;de++)Mt=fn[de],Kt?k&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Qe,Ct,Mt):t.texImage2D(i.TEXTURE_2D,de,yt,Qe,Ct,Mt);b.generateMipmaps=!1}else if(Kt){if(Nn){let de=$e(Pe);t.texStorage2D(i.TEXTURE_2D,ot,yt,de.width,de.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Qe,Ct,Pe)}else t.texImage2D(i.TEXTURE_2D,0,yt,Qe,Ct,Pe);v(b)&&g(ve),$.__version=_e.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Re(C,b,ee){if(b.image.length!==6)return;let ve=yn(C,b),Ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ee);let _e=n.get(Ue);if(Ue.version!==_e.__version||ve===!0){t.activeTexture(i.TEXTURE0+ee);let $=Tn.getPrimaries(Tn.workingColorSpace),Je=b.colorSpace===ba?null:Tn.getPrimaries(b.colorSpace),ht=b.colorSpace===ba||$===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Pe=b.image[0]&&b.image[0].isDataTexture,Qe=[];for(let be=0;be<6;be++)!Ze&&!Pe?Qe[be]=M(b.image[be],!0,s.maxCubemapSize):Qe[be]=Pe?b.image[be].image:b.image[be],Qe[be]=bt(b,Qe[be]);let Ct=Qe[0],yt=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),fn=T(b.internalFormat,yt,Mt,b.colorSpace),Kt=b.isVideoTexture!==!0,Nn=_e.__version===void 0||ve===!0,k=Ue.dataReady,ot=N(b,Ct);rt(i.TEXTURE_CUBE_MAP,b);let de;if(Ze){Kt&&Nn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,fn,Ct.width,Ct.height);for(let be=0;be<6;be++){de=Qe[be].mipmaps;for(let je=0;je<de.length;je++){let Ne=de[je];b.format!==Ns?yt!==null?Kt?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Ne.width,Ne.height,yt,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,fn,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Ne.width,Ne.height,yt,Mt,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,fn,Ne.width,Ne.height,0,yt,Mt,Ne.data)}}}else{if(de=b.mipmaps,Kt&&Nn){de.length>0&&ot++;let be=$e(Qe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,fn,be.width,be.height)}for(let be=0;be<6;be++)if(Pe){Kt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Qe[be].width,Qe[be].height,yt,Mt,Qe[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fn,Qe[be].width,Qe[be].height,0,yt,Mt,Qe[be].data);for(let je=0;je<de.length;je++){let Xt=de[je].image[be].image;Kt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,Xt.width,Xt.height,yt,Mt,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,fn,Xt.width,Xt.height,0,yt,Mt,Xt.data)}}else{Kt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,yt,Mt,Qe[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fn,yt,Mt,Qe[be]);for(let je=0;je<de.length;je++){let Ne=de[je];Kt?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,yt,Mt,Ne.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,fn,yt,Mt,Ne.image[be])}}}v(b)&&g(i.TEXTURE_CUBE_MAP),_e.__version=Ue.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _t(C,b,ee,ve,Ue,_e){let $=r.convert(ee.format,ee.colorSpace),Je=r.convert(ee.type),ht=T(ee.internalFormat,$,Je,ee.colorSpace),Ze=n.get(b),Pe=n.get(ee);if(Pe.__renderTarget=b,!Ze.__hasExternalTextures){let Qe=Math.max(1,b.width>>_e),Ct=Math.max(1,b.height>>_e);Ue===i.TEXTURE_3D||Ue===i.TEXTURE_2D_ARRAY?t.texImage3D(Ue,_e,ht,Qe,Ct,b.depth,0,$,Je,null):t.texImage2D(Ue,_e,ht,Qe,Ct,0,$,Je,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Ue,Pe.__webglTexture,0,We(b)):(Ue===i.TEXTURE_2D||Ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,Ue,Pe.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,b,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ve=b.depthTexture,Ue=ve&&ve.isDepthTexture?ve.type:null,_e=E(b.stencilBuffer,Ue),$=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=We(b);xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,_e,b.width,b.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,C)}else{let ve=b.textures;for(let Ue=0;Ue<ve.length;Ue++){let _e=ve[Ue],$=r.convert(_e.format,_e.colorSpace),Je=r.convert(_e.type),ht=T(_e.internalFormat,$,Je,_e.colorSpace),Ze=We(b);ee&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,ht,b.width,b.height):xt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=n.get(b.depthTexture);ve.__renderTarget=b,(!ve.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Me(b.depthTexture,0);let Ue=ve.__webglTexture,_e=We(b);if(b.depthTexture.format===Eo)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ue,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ue,0);else if(b.depthTexture.format===Ao)xt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ue,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ue,0);else throw new Error("Unknown depthTexture format")}function Gt(C){let b=n.get(C),ee=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ve=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){let Ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",Ue)};ve.addEventListener("dispose",Ue),b.__depthDisposeCallback=Ue}b.__boundDepthTexture=ve}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,C)}else if(ee){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=i.createRenderbuffer(),Se(b.__webglDepthbuffer[ve],C,!1);else{let Ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Se(b.__webglDepthbuffer,C,!1);else{let ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(C,b,ee){let ve=n.get(C);b!==void 0&&_t(ve.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Gt(C)}function Yt(C){let b=C.texture,ee=n.get(C),ve=n.get(b);C.addEventListener("dispose",B);let Ue=C.textures,_e=C.isWebGLCubeRenderTarget===!0,$=Ue.length>1;if($||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=b.version,a.memory.textures++),_e){ee.__webglFramebuffer=[];for(let Je=0;Je<6;Je++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[Je]=[];for(let ht=0;ht<b.mipmaps.length;ht++)ee.__webglFramebuffer[Je][ht]=i.createFramebuffer()}else ee.__webglFramebuffer[Je]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Je=0;Je<b.mipmaps.length;Je++)ee.__webglFramebuffer[Je]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if($)for(let Je=0,ht=Ue.length;Je<ht;Je++){let Ze=n.get(Ue[Je]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&xt(C)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Je=0;Je<Ue.length;Je++){let ht=Ue[Je];ee.__webglColorRenderbuffer[Je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Je]);let Ze=r.convert(ht.format,ht.colorSpace),Pe=r.convert(ht.type),Qe=T(ht.internalFormat,Ze,Pe,ht.colorSpace,C.isXRRenderTarget===!0),Ct=We(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Qe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Je])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(ee.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),rt(i.TEXTURE_CUBE_MAP,b);for(let Je=0;Je<6;Je++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)_t(ee.__webglFramebuffer[Je][ht],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,ht);else _t(ee.__webglFramebuffer[Je],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0);v(b)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let Je=0,ht=Ue.length;Je<ht;Je++){let Ze=Ue[Je],Pe=n.get(Ze);t.bindTexture(i.TEXTURE_2D,Pe.__webglTexture),rt(i.TEXTURE_2D,Ze),_t(ee.__webglFramebuffer,C,Ze,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,0),v(Ze)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Je=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Je=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Je,ve.__webglTexture),rt(Je,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)_t(ee.__webglFramebuffer[ht],C,b,i.COLOR_ATTACHMENT0,Je,ht);else _t(ee.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Je,0);v(b)&&g(Je),t.unbindTexture()}C.depthBuffer&&Gt(C)}function Ce(C){let b=C.textures;for(let ee=0,ve=b.length;ee<ve;ee++){let Ue=b[ee];if(v(Ue)){let _e=U(C),$=n.get(Ue).__webglTexture;t.bindTexture(_e,$),g(_e),t.unbindTexture()}}}let Xe=[],L=[];function Lt(C){if(C.samples>0){if(xt(C)===!1){let b=C.textures,ee=C.width,ve=C.height,Ue=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(C),Je=b.length>1;if(Je)for(let ht=0;ht<b.length;ht++)t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Ue|=i.STENCIL_BUFFER_BIT)),Je){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[ht]);let Ze=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,ee,ve,0,0,ee,ve,Ue,i.NEAREST),l===!0&&(Xe.length=0,L.length=0,Xe.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Xe.push(_e),L.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Je)for(let ht=0;ht<b.length;ht++){t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,$.__webglColorRenderbuffer[ht]);let Ze=n.get(b[ht]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function We(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Fe(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function bt(C,b){let ee=C.colorSpace,ve=C.format,Ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ee!==Ro&&ee!==ba&&(Tn.getTransfer(ee)===Hn?(ve!==Ns||Ue!==Kr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=ue,this.setTexture2D=Me,this.setTexture2DArray=re,this.setTexture3D=ce,this.setTextureCube=he,this.rebindTextures=Ot,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function Wb(i,e){function t(n,s=ba){let r,a=Tn.getTransfer(s);if(n===Kr)return i.UNSIGNED_BYTE;if(n===vf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hp)return i.BYTE;if(n===Vp)return i.SHORT;if(n===kl)return i.UNSIGNED_SHORT;if(n===gf)return i.INT;if(n===ja)return i.UNSIGNED_INT;if(n===ar)return i.FLOAT;if(n===xs)return i.HALF_FLOAT;if(n===Wp)return i.ALPHA;if(n===Xp)return i.RGB;if(n===Ns)return i.RGBA;if(n===qp)return i.LUMINANCE;if(n===Zp)return i.LUMINANCE_ALPHA;if(n===Eo)return i.DEPTH_COMPONENT;if(n===Ao)return i.DEPTH_STENCIL;if(n===Yp)return i.RED;if(n===_f)return i.RED_INTEGER;if(n===Kp)return i.RG;if(n===yf)return i.RG_INTEGER;if(n===Mf)return i.RGBA_INTEGER;if(n===ou||n===lu||n===cu||n===uu)if(a===Hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ou)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ou)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bf||n===Sf||n===Ef||n===wf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ef)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tf||n===Af||n===Rf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tf||n===Af)return a===Hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cf||n===Pf||n===If||n===Lf||n===Df||n===Uf||n===Ff||n===Nf||n===Bf||n===zf||n===Of||n===kf||n===Hf||n===Vf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===If)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Df)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ff)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Of)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vf)return a===Hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hu||n===Gf||n===Wf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hu)return a===Hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$p||n===Xf||n===qf||n===Zf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xb={type:"move"},du=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(u,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zb=`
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

}`,xm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Hi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:qb,fragmentShader:Zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_m=class extends va{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,f=null,_=null,M=new xm,v=t.getContextAttributes(),g=null,U=null,T=[],E=[],N=new De,D=null,B=new gs;B.viewport=new Vn;let O=new gs;O.viewport=new Vn;let A=[B,O],w=new $h,P=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xe){let Re=T[xe];return Re===void 0&&(Re=new du,T[xe]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(xe){let Re=T[xe];return Re===void 0&&(Re=new du,T[xe]=Re),Re.getGripSpace()},this.getHand=function(xe){let Re=T[xe];return Re===void 0&&(Re=new du,T[xe]=Re),Re.getHandSpace()};function te(xe){let Re=E.indexOf(xe.inputSource);if(Re===-1)return;let _t=T[Re];_t!==void 0&&(_t.update(xe.inputSource,xe.frame,u||a),_t.dispatchEvent({type:xe.type,data:xe.inputSource}))}function ae(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",Me);for(let xe=0;xe<T.length;xe++){let Re=E[xe];Re!==null&&(E[xe]=null,T[xe].disconnect(Re))}P=null,ue=null,M.reset(),e.setRenderTarget(g),f=null,d=null,p=null,s=null,U=null,yn.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xe){r=xe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xe){o=xe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xe){u=xe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(xe){if(s=xe,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",Me),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),U=new Ui(f.framebufferWidth,f.framebufferHeight,{format:Ns,type:Kr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Re=null,_t=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Ao:Eo,_t=v.stencil?zo:ja);let Tt={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};p=new XRWebGLBinding(s,t),d=p.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),U=new Ui(d.textureWidth,d.textureHeight,{format:Ns,type:Kr,depthTexture:new kc(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),yn.setContext(s),yn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Me(xe){for(let Re=0;Re<xe.removed.length;Re++){let _t=xe.removed[Re],Se=E.indexOf(_t);Se>=0&&(E[Se]=null,T[Se].disconnect(_t))}for(let Re=0;Re<xe.added.length;Re++){let _t=xe.added[Re],Se=E.indexOf(_t);if(Se===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(_t),Se=Gt;break}else if(E[Gt]===null){E[Gt]=_t,Se=Gt;break}if(Se===-1)break}let Tt=T[Se];Tt&&Tt.connect(_t)}}let re=new F,ce=new F;function he(xe,Re,_t){re.setFromMatrixPosition(Re.matrixWorld),ce.setFromMatrixPosition(_t.matrixWorld);let Se=re.distanceTo(ce),Tt=Re.projectionMatrix.elements,Gt=_t.projectionMatrix.elements,Ot=Tt[14]/(Tt[10]-1),Yt=Tt[14]/(Tt[10]+1),Ce=(Tt[9]+1)/Tt[5],Xe=(Tt[9]-1)/Tt[5],L=(Tt[8]-1)/Tt[0],Lt=(Gt[8]+1)/Gt[0],We=Ot*L,xt=Ot*Lt,Fe=Se/(-L+Lt),bt=Fe*-L;if(Re.matrixWorld.decompose(xe.position,xe.quaternion,xe.scale),xe.translateX(bt),xe.translateZ(Fe),xe.matrixWorld.compose(xe.position,xe.quaternion,xe.scale),xe.matrixWorldInverse.copy(xe.matrixWorld).invert(),Tt[10]===-1)xe.projectionMatrix.copy(Re.projectionMatrix),xe.projectionMatrixInverse.copy(Re.projectionMatrixInverse);else{let $e=Ot+Fe,C=Yt+Fe,b=We-bt,ee=xt+(Se-bt),ve=Ce*Yt/C*$e,Ue=Xe*Yt/C*$e;xe.projectionMatrix.makePerspective(b,ee,ve,Ue,$e,C),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert()}}function Ge(xe,Re){Re===null?xe.matrixWorld.copy(xe.matrix):xe.matrixWorld.multiplyMatrices(Re.matrixWorld,xe.matrix),xe.matrixWorldInverse.copy(xe.matrixWorld).invert()}this.updateCamera=function(xe){if(s===null)return;let Re=xe.near,_t=xe.far;M.texture!==null&&(M.depthNear>0&&(Re=M.depthNear),M.depthFar>0&&(_t=M.depthFar)),w.near=O.near=B.near=Re,w.far=O.far=B.far=_t,(P!==w.near||ue!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,ue=w.far),B.layers.mask=xe.layers.mask|2,O.layers.mask=xe.layers.mask|4,w.layers.mask=B.layers.mask|O.layers.mask;let Se=xe.parent,Tt=w.cameras;Ge(w,Se);for(let Gt=0;Gt<Tt.length;Gt++)Ge(Tt[Gt],Se);Tt.length===2?he(w,B,O):w.projectionMatrix.copy(B.projectionMatrix),qe(xe,w,Se)};function qe(xe,Re,_t){_t===null?xe.matrix.copy(Re.matrixWorld):(xe.matrix.copy(_t.matrixWorld),xe.matrix.invert(),xe.matrix.multiply(Re.matrixWorld)),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.updateMatrixWorld(!0),xe.projectionMatrix.copy(Re.projectionMatrix),xe.projectionMatrixInverse.copy(Re.projectionMatrixInverse),xe.isPerspectiveCamera&&(xe.fov=Eh*2*Math.atan(1/xe.projectionMatrix.elements[5]),xe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(xe){l=xe,d!==null&&(d.fixedFoveation=xe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=xe)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)};let nt=null;function rt(xe,Re){if(h=Re.getViewerPose(u||a),_=Re,h!==null){let _t=h.views;f!==null&&(e.setRenderTargetFramebuffer(U,f.framebuffer),e.setRenderTarget(U));let Se=!1;_t.length!==w.cameras.length&&(w.cameras.length=0,Se=!0);for(let Gt=0;Gt<_t.length;Gt++){let Ot=_t[Gt],Yt=null;if(f!==null)Yt=f.getViewport(Ot);else{let Xe=p.getViewSubImage(d,Ot);Yt=Xe.viewport,Gt===0&&(e.setRenderTargetTextures(U,Xe.colorTexture,d.ignoreDepthValues?void 0:Xe.depthStencilTexture),e.setRenderTarget(U))}let Ce=A[Gt];Ce===void 0&&(Ce=new gs,Ce.layers.enable(Gt),Ce.viewport=new Vn,A[Gt]=Ce),Ce.matrix.fromArray(Ot.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ot.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Gt===0&&(w.matrix.copy(Ce.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Se===!0&&w.cameras.push(Ce)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Gt=p.getDepthInformation(_t[0]);Gt&&Gt.isValid&&Gt.texture&&M.init(e,Gt,s.renderState)}}for(let _t=0;_t<T.length;_t++){let Se=E[_t],Tt=T[_t];Se!==null&&Tt!==void 0&&Tt.update(Se,Re,u||a)}nt&&nt(xe,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),_=null}let yn=new yv;yn.setAnimationLoop(rt),this.setAnimationLoop=function(xe){nt=xe},this.dispose=function(){}}},Vo=new Rs,Yb=new In;function Kb(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,tm(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,U,T,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),p(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,E)):g.isMeshMatcapMaterial?(r(v,g),_(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,U,T):g.isSpriteMaterial?u(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Fi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Fi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let U=e.get(g),T=U.envMap,E=U.envMapRotation;T&&(v.envMap.value=T,Vo.copy(E),Vo.x*=-1,Vo.y*=-1,Vo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vo.y*=-1,Vo.z*=-1),v.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(Vo)),v.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,U,T){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*U,v.scale.value=T*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function p(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,U){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=U.texture,v.transmissionSamplerSize.value.set(U.width,U.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let U=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(U.matrixWorld),v.nearDistance.value=U.shadow.camera.near,v.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $b(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(U,T){let E=T.program;n.uniformBlockBinding(U,E)}function u(U,T){let E=s[U.id];E===void 0&&(_(U),E=h(U),s[U.id]=E,U.addEventListener("dispose",v));let N=T.program;n.updateUBOMapping(U,N);let D=e.render.frame;r[U.id]!==D&&(d(U),r[U.id]=D)}function h(U){let T=p();U.__bindingPointIndex=T;let E=i.createBuffer(),N=U.__size,D=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function p(){for(let U=0;U<o;U++)if(a.indexOf(U)===-1)return a.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(U){let T=s[U.id],E=U.uniforms,N=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let D=0,B=E.length;D<B;D++){let O=Array.isArray(E[D])?E[D]:[E[D]];for(let A=0,w=O.length;A<w;A++){let P=O[A];if(f(P,D,A,N)===!0){let ue=P.__offset,te=Array.isArray(P.value)?P.value:[P.value],ae=0;for(let Me=0;Me<te.length;Me++){let re=te[Me],ce=M(re);typeof re=="number"||typeof re=="boolean"?(P.__data[0]=re,i.bufferSubData(i.UNIFORM_BUFFER,ue+ae,P.__data)):re.isMatrix3?(P.__data[0]=re.elements[0],P.__data[1]=re.elements[1],P.__data[2]=re.elements[2],P.__data[3]=0,P.__data[4]=re.elements[3],P.__data[5]=re.elements[4],P.__data[6]=re.elements[5],P.__data[7]=0,P.__data[8]=re.elements[6],P.__data[9]=re.elements[7],P.__data[10]=re.elements[8],P.__data[11]=0):(re.toArray(P.__data,ae),ae+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ue,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(U,T,E,N){let D=U.value,B=T+"_"+E;if(N[B]===void 0)return typeof D=="number"||typeof D=="boolean"?N[B]=D:N[B]=D.clone(),!0;{let O=N[B];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return N[B]=D,!0}else if(O.equals(D)===!1)return O.copy(D),!0}return!1}function _(U){let T=U.uniforms,E=0,N=16;for(let B=0,O=T.length;B<O;B++){let A=Array.isArray(T[B])?T[B]:[T[B]];for(let w=0,P=A.length;w<P;w++){let ue=A[w],te=Array.isArray(ue.value)?ue.value:[ue.value];for(let ae=0,Me=te.length;ae<Me;ae++){let re=te[ae],ce=M(re),he=E%N,Ge=he%ce.boundary,qe=he+Ge;E+=Ge,qe!==0&&N-qe<ce.storage&&(E+=N-qe),ue.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),ue.__offset=E,E+=ce.storage}}}let D=E%N;return D>0&&(E+=N-D),U.__size=E,U.__cache={},this}function M(U){let T={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(T.boundary=4,T.storage=4):U.isVector2?(T.boundary=8,T.storage=8):U.isVector3||U.isColor?(T.boundary=16,T.storage=12):U.isVector4?(T.boundary=16,T.storage=16):U.isMatrix3?(T.boundary=48,T.storage=48):U.isMatrix4?(T.boundary=64,T.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),T}function v(U){let T=U.target;T.removeEventListener("dispose",v);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let U in s)i.deleteBuffer(s[U]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var Qf=class{constructor(e={}){let{canvas:t=Hg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),M=new Int32Array(4),v=null,g=null,U=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=Ma,this.toneMappingExposure=1;let E=this,N=!1,D=0,B=0,O=null,A=-1,w=null,P=new Vn,ue=new Vn,te=null,ae=new Nt(0),Me=0,re=t.width,ce=t.height,he=1,Ge=null,qe=null,nt=new Vn(0,0,re,ce),rt=new Vn(0,0,re,ce),yn=!1,xe=new Dl,Re=!1,_t=!1,Se=new In,Tt=new In,Gt=new F,Ot=new Vn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Xe(){return O===null?he:1}let L=n;function Lt(S,X){return t.getContext(S,X)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),L===null){let X="webgl2";if(L=Lt(X,S),L===null)throw Lt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let We,xt,Fe,bt,$e,C,b,ee,ve,Ue,_e,$,Je,ht,Ze,Pe,Qe,Ct,yt,Mt,fn,Kt,Nn,k;function ot(){We=new dM(L),We.init(),Kt=new Wb(L,We),xt=new oM(L,We,e,Kt),Fe=new Vb(L,We),xt.reverseDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),bt=new gM(L),$e=new Cb,C=new Gb(L,We,Fe,$e,xt,Kt,bt),b=new cM(E),ee=new fM(E),ve=new S1(L),Nn=new rM(L,ve),Ue=new pM(L,ve,bt,Nn),_e=new xM(L,Ue,ve,bt),yt=new vM(L,xt,C),Pe=new lM($e),$=new Rb(E,b,ee,We,xt,Nn,Pe),Je=new Kb(E,$e),ht=new Ib,Ze=new Bb(We),Ct=new sM(E,b,ee,Fe,_e,f,l),Qe=new kb(E,_e,xt),k=new $b(L,bt,xt,Fe),Mt=new aM(L,We,bt),fn=new mM(L,We,bt),bt.programs=$.programs,E.capabilities=xt,E.extensions=We,E.properties=$e,E.renderLists=ht,E.shadowMap=Qe,E.state=Fe,E.info=bt}ot();let de=new _m(E,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=We.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=We.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(S){S!==void 0&&(he=S,this.setSize(re,ce,!1))},this.getSize=function(S){return S.set(re,ce)},this.setSize=function(S,X,se=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=S,ce=X,t.width=Math.floor(S*he),t.height=Math.floor(X*he),se===!0&&(t.style.width=S+"px",t.style.height=X+"px"),this.setViewport(0,0,S,X)},this.getDrawingBufferSize=function(S){return S.set(re*he,ce*he).floor()},this.setDrawingBufferSize=function(S,X,se){re=S,ce=X,he=se,t.width=Math.floor(S*se),t.height=Math.floor(X*se),this.setViewport(0,0,S,X)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(nt)},this.setViewport=function(S,X,se,ie){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,X,se,ie),Fe.viewport(P.copy(nt).multiplyScalar(he).round())},this.getScissor=function(S){return S.copy(rt)},this.setScissor=function(S,X,se,ie){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,X,se,ie),Fe.scissor(ue.copy(rt).multiplyScalar(he).round())},this.getScissorTest=function(){return yn},this.setScissorTest=function(S){Fe.setScissorTest(yn=S)},this.setOpaqueSort=function(S){Ge=S},this.setTransparentSort=function(S){qe=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(S=!0,X=!0,se=!0){let ie=0;if(S){let V=!1;if(O!==null){let ze=O.texture.format;V=ze===Mf||ze===yf||ze===_f}if(V){let ze=O.texture.type,Oe=ze===Kr||ze===ja||ze===kl||ze===zo||ze===vf||ze===xf,Ee=Ct.getClearColor(),fe=Ct.getClearAlpha(),Dt=Ee.r,mt=Ee.g,gt=Ee.b;Oe?(_[0]=Dt,_[1]=mt,_[2]=gt,_[3]=fe,L.clearBufferuiv(L.COLOR,0,_)):(M[0]=Dt,M[1]=mt,M[2]=gt,M[3]=fe,L.clearBufferiv(L.COLOR,0,M))}else ie|=L.COLOR_BUFFER_BIT}X&&(ie|=L.DEPTH_BUFFER_BIT),se&&(ie|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ct.dispose(),ht.dispose(),Ze.dispose(),$e.dispose(),b.dispose(),ee.dispose(),_e.dispose(),Nn.dispose(),k.dispose(),$.dispose(),de.dispose(),de.removeEventListener("sessionstart",to),de.removeEventListener("sessionend",st),Ti.stop()};function be(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let S=bt.autoReset,X=Qe.enabled,se=Qe.autoUpdate,ie=Qe.needsUpdate,V=Qe.type;ot(),bt.autoReset=S,Qe.enabled=X,Qe.autoUpdate=se,Qe.needsUpdate=ie,Qe.type=V}function Ne(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let X=S.target;X.removeEventListener("dispose",Xt),En(X)}function En(S){Qn(S),$e.remove(S)}function Qn(S){let X=$e.get(S).programs;X!==void 0&&(X.forEach(function(se){$.releaseProgram(se)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,X,se,ie,V,ze){X===null&&(X=Yt);let Oe=V.isMesh&&V.matrixWorld.determinant()<0,Ee=Xo(S,X,se,ie,V);Fe.setMaterial(ie,Oe);let fe=se.index,Dt=1;if(ie.wireframe===!0){if(fe=Ue.getWireframeAttribute(se),fe===void 0)return;Dt=2}let mt=se.drawRange,gt=se.attributes.position,on=mt.start*Dt,dn=(mt.start+mt.count)*Dt;ze!==null&&(on=Math.max(on,ze.start*Dt),dn=Math.min(dn,(ze.start+ze.count)*Dt)),fe!==null?(on=Math.max(on,0),dn=Math.min(dn,fe.count)):gt!=null&&(on=Math.max(on,0),dn=Math.min(dn,gt.count));let Xn=dn-on;if(Xn<0||Xn===1/0)return;Nn.setup(V,ie,Ee,se,fe);let qn,$t=Mt;if(fe!==null&&(qn=ve.get(fe),$t=fn,$t.setIndex(qn)),V.isMesh)ie.wireframe===!0?(Fe.setLineWidth(ie.wireframeLinewidth*Xe()),$t.setMode(L.LINES)):$t.setMode(L.TRIANGLES);else if(V.isLine){let wt=ie.linewidth;wt===void 0&&(wt=1),Fe.setLineWidth(wt*Xe()),V.isLineSegments?$t.setMode(L.LINES):V.isLineLoop?$t.setMode(L.LINE_LOOP):$t.setMode(L.LINE_STRIP)}else V.isPoints?$t.setMode(L.POINTS):V.isSprite&&$t.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)$t.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))$t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let wt=V._multiDrawStarts,Yn=V._multiDrawCounts,xn=V._multiDrawCount,ns=fe?ve.get(fe).bytesPerElement:1,Ai=$e.get(ie).currentProgram.getUniforms();for(let Bi=0;Bi<xn;Bi++)Ai.setValue(L,"_gl_DrawID",Bi),$t.render(wt[Bi]/ns,Yn[Bi])}else if(V.isInstancedMesh)$t.renderInstances(on,Xn,V.count);else if(se.isInstancedBufferGeometry){let wt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Yn=Math.min(se.instanceCount,wt);$t.renderInstances(on,Xn,Yn)}else $t.render(on,Xn)};function sn(S,X,se){S.transparent===!0&&S.side===Ei&&S.forceSinglePass===!1?(S.side=Fi,S.needsUpdate=!0,ur(S,X,se),S.side=Er,S.needsUpdate=!0,ur(S,X,se),S.side=Ei):ur(S,X,se)}this.compile=function(S,X,se=null){se===null&&(se=S),g=Ze.get(se),g.init(X),T.push(g),se.traverseVisible(function(V){V.isLight&&V.layers.test(X.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),S!==se&&S.traverseVisible(function(V){V.isLight&&V.layers.test(X.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let ie=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ze=V.material;if(ze)if(Array.isArray(ze))for(let Oe=0;Oe<ze.length;Oe++){let Ee=ze[Oe];sn(Ee,se,V),ie.add(Ee)}else sn(ze,se,V),ie.add(ze)}),T.pop(),g=null,ie},this.compileAsync=function(S,X,se=null){let ie=this.compile(S,X,se);return new Promise(V=>{function ze(){if(ie.forEach(function(Oe){$e.get(Oe).currentProgram.isReady()&&ie.delete(Oe)}),ie.size===0){V(S);return}setTimeout(ze,10)}We.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let wi=null;function as(S){wi&&wi(S)}function to(){Ti.stop()}function st(){Ti.start()}let Ti=new yv;Ti.setAnimationLoop(as),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(S){wi=S,de.setAnimationLoop(S),S===null?Ti.stop():Ti.start()},de.addEventListener("sessionstart",to),de.addEventListener("sessionend",st),this.render=function(S,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,X,O),g=Ze.get(S,T.length),g.init(X),T.push(g),Tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),xe.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,Re=Pe.init(this.clippingPlanes,_t),v=ht.get(S,U.length),v.init(),U.push(v),de.enabled===!0&&de.isPresenting===!0){let ze=E.xr.getDepthSensingMesh();ze!==null&&Rr(ze,X,-1/0,E.sortObjects)}Rr(S,X,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(Ge,qe),Ce=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ce&&Ct.addToRenderList(v,S),this.info.render.frame++,Re===!0&&Pe.beginShadows();let se=g.state.shadowsArray;Qe.render(se,S,X),Re===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=v.opaque,V=v.transmissive;if(g.setupLights(),X.isArrayCamera){let ze=X.cameras;if(V.length>0)for(let Oe=0,Ee=ze.length;Oe<Ee;Oe++){let fe=ze[Oe];cr(ie,V,S,fe)}Ce&&Ct.render(S);for(let Oe=0,Ee=ze.length;Oe<Ee;Oe++){let fe=ze[Oe];Cr(v,S,fe,fe.viewport)}}else V.length>0&&cr(ie,V,S,X),Ce&&Ct.render(S),Cr(v,S,X);O!==null&&(C.updateMultisampleRenderTarget(O),C.updateRenderTargetMipmap(O)),S.isScene===!0&&S.onAfterRender(E,S,X),Nn.resetDefaultState(),A=-1,w=null,T.pop(),T.length>0?(g=T[T.length-1],Re===!0&&Pe.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,U.pop(),U.length>0?v=U[U.length-1]:v=null};function Rr(S,X,se,ie){if(S.visible===!1)return;if(S.layers.test(X.layers)){if(S.isGroup)se=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(X);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||xe.intersectsSprite(S)){ie&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);let Oe=_e.update(S),Ee=S.material;Ee.visible&&v.push(S,Oe,Ee,se,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||xe.intersectsObject(S))){let Oe=_e.update(S),Ee=S.material;if(ie&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ot.copy(Oe.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ee)){let fe=Oe.groups;for(let Dt=0,mt=fe.length;Dt<mt;Dt++){let gt=fe[Dt],on=Ee[gt.materialIndex];on&&on.visible&&v.push(S,Oe,on,se,Ot.z,gt)}}else Ee.visible&&v.push(S,Oe,Ee,se,Ot.z,null)}}let ze=S.children;for(let Oe=0,Ee=ze.length;Oe<Ee;Oe++)Rr(ze[Oe],X,se,ie)}function Cr(S,X,se,ie){let V=S.opaque,ze=S.transmissive,Oe=S.transparent;g.setupLightsView(se),Re===!0&&Pe.setGlobalState(E.clippingPlanes,se),ie&&Fe.viewport(P.copy(ie)),V.length>0&&$s(V,X,se),ze.length>0&&$s(ze,X,se),Oe.length>0&&$s(Oe,X,se),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function cr(S,X,se,ie){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ie.id]===void 0&&(g.state.transmissionRenderTarget[ie.id]=new Ui(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?xs:Kr,minFilter:Qa,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tn.workingColorSpace}));let ze=g.state.transmissionRenderTarget[ie.id],Oe=ie.viewport||P;ze.setSize(Oe.z,Oe.w);let Ee=E.getRenderTarget();E.setRenderTarget(ze),E.getClearColor(ae),Me=E.getClearAlpha(),Me<1&&E.setClearColor(16777215,.5),E.clear(),Ce&&Ct.render(se);let fe=E.toneMapping;E.toneMapping=Ma;let Dt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),g.setupLightsView(ie),Re===!0&&Pe.setGlobalState(E.clippingPlanes,ie),$s(S,se,ie),C.updateMultisampleRenderTarget(ze),C.updateRenderTargetMipmap(ze),We.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let gt=0,on=X.length;gt<on;gt++){let dn=X[gt],Xn=dn.object,qn=dn.geometry,$t=dn.material,wt=dn.group;if($t.side===Ei&&Xn.layers.test(ie.layers)){let Yn=$t.side;$t.side=Fi,$t.needsUpdate=!0,Jr(Xn,se,ie,qn,$t,wt),$t.side=Yn,$t.needsUpdate=!0,mt=!0}}mt===!0&&(C.updateMultisampleRenderTarget(ze),C.updateRenderTargetMipmap(ze))}E.setRenderTarget(Ee),E.setClearColor(ae,Me),Dt!==void 0&&(ie.viewport=Dt),E.toneMapping=fe}function $s(S,X,se){let ie=X.isScene===!0?X.overrideMaterial:null;for(let V=0,ze=S.length;V<ze;V++){let Oe=S[V],Ee=Oe.object,fe=Oe.geometry,Dt=ie===null?Oe.material:ie,mt=Oe.group;Ee.layers.test(se.layers)&&Jr(Ee,X,se,fe,Dt,mt)}}function Jr(S,X,se,ie,V,ze){S.onBeforeRender(E,X,se,ie,V,ze),S.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(E,X,se,ie,S,ze),V.transparent===!0&&V.side===Ei&&V.forceSinglePass===!1?(V.side=Fi,V.needsUpdate=!0,E.renderBufferDirect(se,X,ie,V,S,ze),V.side=Er,V.needsUpdate=!0,E.renderBufferDirect(se,X,ie,V,S,ze),V.side=Ei):E.renderBufferDirect(se,X,ie,V,S,ze),S.onAfterRender(E,X,se,ie,V,ze)}function ur(S,X,se){X.isScene!==!0&&(X=Yt);let ie=$e.get(S),V=g.state.lights,ze=g.state.shadowsArray,Oe=V.state.version,Ee=$.getParameters(S,V.state,ze,X,se),fe=$.getProgramCacheKey(Ee),Dt=ie.programs;ie.environment=S.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(S.isMeshStandardMaterial?ee:b).get(S.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&S.envMap===null?X.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",Xt),Dt=new Map,ie.programs=Dt);let mt=Dt.get(fe);if(mt!==void 0){if(ie.currentProgram===mt&&ie.lightsStateVersion===Oe)return hr(S,Ee),mt}else Ee.uniforms=$.getUniforms(S),S.onBeforeCompile(Ee,E),mt=$.acquireProgram(Ee,fe),Dt.set(fe,mt),ie.uniforms=Ee.uniforms;let gt=ie.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(gt.clippingPlanes=Pe.uniform),hr(S,Ee),ie.needsLights=Ir(S),ie.lightsStateVersion=Oe,ie.needsLights&&(gt.ambientLightColor.value=V.state.ambient,gt.lightProbe.value=V.state.probe,gt.directionalLights.value=V.state.directional,gt.directionalLightShadows.value=V.state.directionalShadow,gt.spotLights.value=V.state.spot,gt.spotLightShadows.value=V.state.spotShadow,gt.rectAreaLights.value=V.state.rectArea,gt.ltc_1.value=V.state.rectAreaLTC1,gt.ltc_2.value=V.state.rectAreaLTC2,gt.pointLights.value=V.state.point,gt.pointLightShadows.value=V.state.pointShadow,gt.hemisphereLights.value=V.state.hemi,gt.directionalShadowMap.value=V.state.directionalShadowMap,gt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,gt.spotShadowMap.value=V.state.spotShadowMap,gt.spotLightMatrix.value=V.state.spotLightMatrix,gt.spotLightMap.value=V.state.spotLightMap,gt.pointShadowMap.value=V.state.pointShadowMap,gt.pointShadowMatrix.value=V.state.pointShadowMatrix),ie.currentProgram=mt,ie.uniformsList=null,mt}function Pr(S){if(S.uniformsList===null){let X=S.currentProgram.getUniforms();S.uniformsList=Gl.seqWithValue(X.seq,S.uniforms)}return S.uniformsList}function hr(S,X){let se=$e.get(S);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function Xo(S,X,se,ie,V){X.isScene!==!0&&(X=Yt),C.resetTextureUnits();let ze=X.fog,Oe=ie.isMeshStandardMaterial?X.environment:null,Ee=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ro,fe=(ie.isMeshStandardMaterial?ee:b).get(ie.envMap||Oe),Dt=ie.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,mt=!!se.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),gt=!!se.morphAttributes.position,on=!!se.morphAttributes.normal,dn=!!se.morphAttributes.color,Xn=Ma;ie.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Xn=E.toneMapping);let qn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,$t=qn!==void 0?qn.length:0,wt=$e.get(ie),Yn=g.state.lights;if(Re===!0&&(_t===!0||S!==w)){let zi=S===w&&ie.id===A;Pe.setState(ie,S,zi)}let xn=!1;ie.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Yn.state.version||wt.outputColorSpace!==Ee||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==fe||ie.fog===!0&&wt.fog!==ze||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Pe.numPlanes||wt.numIntersection!==Pe.numIntersection)||wt.vertexAlphas!==Dt||wt.vertexTangents!==mt||wt.morphTargets!==gt||wt.morphNormals!==on||wt.morphColors!==dn||wt.toneMapping!==Xn||wt.morphTargetsCount!==$t)&&(xn=!0):(xn=!0,wt.__version=ie.version);let ns=wt.currentProgram;xn===!0&&(ns=ur(ie,X,V));let Ai=!1,Bi=!1,Mi=!1,Mn=ns.getUniforms(),ei=wt.uniforms;if(Fe.useProgram(ns.program)&&(Ai=!0,Bi=!0,Mi=!0),ie.id!==A&&(A=ie.id,Bi=!0),Ai||w!==S){Fe.buffers.depth.getReversed()?(Se.copy(S.projectionMatrix),Gg(Se),Wg(Se),Mn.setValue(L,"projectionMatrix",Se)):Mn.setValue(L,"projectionMatrix",S.projectionMatrix),Mn.setValue(L,"viewMatrix",S.matrixWorldInverse);let Ri=Mn.map.cameraPosition;Ri!==void 0&&Ri.setValue(L,Gt.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&Mn.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Mn.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Bi=!0,Mi=!0)}if(V.isSkinnedMesh){Mn.setOptional(L,V,"bindMatrix"),Mn.setOptional(L,V,"bindMatrixInverse");let zi=V.skeleton;zi&&(zi.boneTexture===null&&zi.computeBoneTexture(),Mn.setValue(L,"boneTexture",zi.boneTexture,C))}V.isBatchedMesh&&(Mn.setOptional(L,V,"batchingTexture"),Mn.setValue(L,"batchingTexture",V._matricesTexture,C),Mn.setOptional(L,V,"batchingIdTexture"),Mn.setValue(L,"batchingIdTexture",V._indirectTexture,C),Mn.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Mn.setValue(L,"batchingColorTexture",V._colorsTexture,C));let ai=se.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&yt.update(V,se,ns),(Bi||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,Mn.setValue(L,"receiveShadow",V.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ei.envMap.value=fe,ei.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(ei.envMapIntensity.value=X.environmentIntensity),Bi&&(Mn.setValue(L,"toneMappingExposure",E.toneMappingExposure),wt.needsLights&&no(ei,Mi),ze&&ie.fog===!0&&Je.refreshFogUniforms(ei,ze),Je.refreshMaterialUniforms(ei,ie,he,ce,g.state.transmissionRenderTarget[S.id]),Gl.upload(L,Pr(wt),ei,C)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Gl.upload(L,Pr(wt),ei,C),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Mn.setValue(L,"center",V.center),Mn.setValue(L,"modelViewMatrix",V.modelViewMatrix),Mn.setValue(L,"normalMatrix",V.normalMatrix),Mn.setValue(L,"modelMatrix",V.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let zi=ie.uniformsGroups;for(let Ri=0,io=zi.length;Ri<io;Ri++){let os=zi[Ri];k.update(os,ns),k.bind(os,ns)}}return ns}function no(S,X){S.ambientLightColor.needsUpdate=X,S.lightProbe.needsUpdate=X,S.directionalLights.needsUpdate=X,S.directionalLightShadows.needsUpdate=X,S.pointLights.needsUpdate=X,S.pointLightShadows.needsUpdate=X,S.spotLights.needsUpdate=X,S.spotLightShadows.needsUpdate=X,S.rectAreaLights.needsUpdate=X,S.hemisphereLights.needsUpdate=X}function Ir(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,X,se){$e.get(S.texture).__webglTexture=X,$e.get(S.depthTexture).__webglTexture=se;let ie=$e.get(S);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=se===void 0,ie.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,X){let se=$e.get(S);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(S,X=0,se=0){O=S,D=X,B=se;let ie=!0,V=null,ze=!1,Oe=!1;if(S){let fe=$e.get(S);if(fe.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(L.FRAMEBUFFER,null),ie=!1;else if(fe.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(fe.__hasExternalTextures)C.rebindTextures(S,$e.get(S.texture).__webglTexture,$e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let gt=S.depthTexture;if(fe.__boundDepthTexture!==gt){if(gt!==null&&$e.has(gt)&&(S.width!==gt.image.width||S.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}let Dt=S.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Oe=!0);let mt=$e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(mt[X])?V=mt[X][se]:V=mt[X],ze=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?V=$e.get(S).__webglMultisampledFramebuffer:Array.isArray(mt)?V=mt[se]:V=mt,P.copy(S.viewport),ue.copy(S.scissor),te=S.scissorTest}else P.copy(nt).multiplyScalar(he).floor(),ue.copy(rt).multiplyScalar(he).floor(),te=yn;if(Fe.bindFramebuffer(L.FRAMEBUFFER,V)&&ie&&Fe.drawBuffers(S,V),Fe.viewport(P),Fe.scissor(ue),Fe.setScissorTest(te),ze){let fe=$e.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe.__webglTexture,se)}else if(Oe){let fe=$e.get(S.texture),Dt=X||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.__webglTexture,se||0,Dt)}A=-1},this.readRenderTargetPixels=function(S,X,se,ie,V,ze,Oe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ee=Ee[Oe]),Ee){Fe.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let fe=S.texture,Dt=fe.format,mt=fe.type;if(!xt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=S.width-ie&&se>=0&&se<=S.height-V&&L.readPixels(X,se,ie,V,Kt.convert(Dt),Kt.convert(mt),ze)}finally{let fe=O!==null?$e.get(O).__webglFramebuffer:null;Fe.bindFramebuffer(L.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(S,X,se,ie,V,ze,Oe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ee=Ee[Oe]),Ee){let fe=S.texture,Dt=fe.format,mt=fe.type;if(!xt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=S.width-ie&&se>=0&&se<=S.height-V){Fe.bindFramebuffer(L.FRAMEBUFFER,Ee);let gt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.bufferData(L.PIXEL_PACK_BUFFER,ze.byteLength,L.STREAM_READ),L.readPixels(X,se,ie,V,Kt.convert(Dt),Kt.convert(mt),0);let on=O!==null?$e.get(O).__webglFramebuffer:null;Fe.bindFramebuffer(L.FRAMEBUFFER,on);let dn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vg(L,dn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ze),L.deleteBuffer(gt),L.deleteSync(dn),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,X=null,se=0){S.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1]);let ie=Math.pow(2,-se),V=Math.floor(S.image.width*ie),ze=Math.floor(S.image.height*ie),Oe=X!==null?X.x:0,Ee=X!==null?X.y:0;C.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,Oe,Ee,V,ze),Fe.unbindTexture()};let ts=L.createFramebuffer(),Js=L.createFramebuffer();this.copyTextureToTexture=function(S,X,se=null,ie=null,V=0,ze=null){S.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,S=arguments[1],X=arguments[2],ze=arguments[3]||0,se=null),ze===null&&(V!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=V,V=0):ze=0);let Oe,Ee,fe,Dt,mt,gt,on,dn,Xn,qn=S.isCompressedTexture?S.mipmaps[ze]:S.image;if(se!==null)Oe=se.max.x-se.min.x,Ee=se.max.y-se.min.y,fe=se.isBox3?se.max.z-se.min.z:1,Dt=se.min.x,mt=se.min.y,gt=se.isBox3?se.min.z:0;else{let ai=Math.pow(2,-V);Oe=Math.floor(qn.width*ai),Ee=Math.floor(qn.height*ai),S.isDataArrayTexture?fe=qn.depth:S.isData3DTexture?fe=Math.floor(qn.depth*ai):fe=1,Dt=0,mt=0,gt=0}ie!==null?(on=ie.x,dn=ie.y,Xn=ie.z):(on=0,dn=0,Xn=0);let $t=Kt.convert(X.format),wt=Kt.convert(X.type),Yn;X.isData3DTexture?(C.setTexture3D(X,0),Yn=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(C.setTexture2DArray(X,0),Yn=L.TEXTURE_2D_ARRAY):(C.setTexture2D(X,0),Yn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let xn=L.getParameter(L.UNPACK_ROW_LENGTH),ns=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ai=L.getParameter(L.UNPACK_SKIP_PIXELS),Bi=L.getParameter(L.UNPACK_SKIP_ROWS),Mi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,qn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,mt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,gt);let Mn=S.isDataArrayTexture||S.isData3DTexture,ei=X.isDataArrayTexture||X.isData3DTexture;if(S.isDepthTexture){let ai=$e.get(S),zi=$e.get(X),Ri=$e.get(ai.__renderTarget),io=$e.get(zi.__renderTarget);Fe.bindFramebuffer(L.READ_FRAMEBUFFER,Ri.__webglFramebuffer),Fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let os=0;os<fe;os++)Mn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.get(S).__webglTexture,V,gt+os),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.get(X).__webglTexture,ze,Xn+os)),L.blitFramebuffer(Dt,mt,Oe,Ee,on,dn,Oe,Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);Fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||$e.has(S)){let ai=$e.get(S),zi=$e.get(X);Fe.bindFramebuffer(L.READ_FRAMEBUFFER,ts),Fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Js);for(let Ri=0;Ri<fe;Ri++)Mn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ai.__webglTexture,V,gt+Ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ai.__webglTexture,V),ei?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zi.__webglTexture,ze,Xn+Ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zi.__webglTexture,ze),V!==0?L.blitFramebuffer(Dt,mt,Oe,Ee,on,dn,Oe,Ee,L.COLOR_BUFFER_BIT,L.NEAREST):ei?L.copyTexSubImage3D(Yn,ze,on,dn,Xn+Ri,Dt,mt,Oe,Ee):L.copyTexSubImage2D(Yn,ze,on,dn,Dt,mt,Oe,Ee);Fe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ei?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Yn,ze,on,dn,Xn,Oe,Ee,fe,$t,wt,qn.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Yn,ze,on,dn,Xn,Oe,Ee,fe,$t,qn.data):L.texSubImage3D(Yn,ze,on,dn,Xn,Oe,Ee,fe,$t,wt,qn):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ze,on,dn,Oe,Ee,$t,wt,qn.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ze,on,dn,qn.width,qn.height,$t,qn.data):L.texSubImage2D(L.TEXTURE_2D,ze,on,dn,Oe,Ee,$t,wt,qn);L.pixelStorei(L.UNPACK_ROW_LENGTH,xn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ns),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mi),ze===0&&X.generateMipmaps&&L.generateMipmap(Yn),Fe.unbindTexture()},this.copyTextureToTexture3D=function(S,X,se=null,ie=null,V=0){return S.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ie=arguments[1]||null,S=arguments[2],X=arguments[3],V=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,X,se,ie,V)},this.initRenderTarget=function(S){$e.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),Fe.unbindTexture()},this.resetState=function(){D=0,B=0,O=null,Fe.reset(),Nn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}};var ed={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ks=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jb=new Uo(-1,1,1,-1,0,1),Mm=class extends vn{constructor(){super(),this.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gn([0,2,0,0,2,0],2))}},Qb=new Mm,eo=class{constructor(e){this._mesh=new cn(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ql=class extends Ks{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sa.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new eo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pu=class extends Ks{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},td=class extends Ks{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var nd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xs}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(ed),this.copyPass.material.blending=Ar,this.clock=new Fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pu!==void 0&&(a instanceof pu?n=!0:a instanceof td&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var id=class extends Ks{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Tv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zl=class i extends Ks{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(r,a,{type:xs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new Ui(r,a,{type:xs});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ui(r,a,{type:xs});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Tv;this.highPassUniforms=Sa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ed;this.copyUniforms=Sa.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:rr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new Xs,this.fsQuad=new eo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Zl.BlurDirectionX=new De(1,0);Zl.BlurDirectionY=new De(0,1);var Av={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var sd=class extends Ks{constructor(){super();let e=Av;this.uniforms=Sa.clone(e.uniforms),this.material=new Qc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new eo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tn.getTransfer(this._outputColorSpace)===Hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ff?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ol&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ys={name:"D\xFCcker",ort:"Stadtlohn",pfad:"duecker",spektrum:{"0":["#c92a15",.7],"3":["#6ab023",.65]},worte:{},konzept:null,station:{weite:7.8,hinweis:"Scrollen: den Arm selbst ausfahren",schild:"F\xFCr D\xFCcker inszeniert",rot:"#c92a15",gruen:"#6ab023",leitText:"eure Maschinen in Bewegung, zum Anfassen"},leit:["bei Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","beim Golfclub Euregio: die Freude am Spiel"]};var mu=new F;function lr(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;mu.copy(e),mu[n]=0,mu.normalize();let u=.5*a/(a+o),h=1-mu.angleTo(i)/l;return Math.sign(mu[t])===1?h*u:o/(a+o)+u+u*(1-h)}var rd=class extends Zr{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,_=new F,M=.5/s;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(o.fromArray(h,v),l.copy(o),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[v+0]=u.x*Math.sign(o.x)+l.x*r,h[v+1]=u.y*Math.sign(o.y)+l.y*r,h[v+2]=u.z*Math.sign(o.z)+l.z*r,p[v+0]=l.x,p[v+1]=l.y,p[v+2]=l.z,Math.floor(v/f)){case 0:_.set(1,0,0),d[g+0]=lr(_,l,"z","y",r,n),d[g+1]=1-lr(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[g+0]=1-lr(_,l,"z","y",r,n),d[g+1]=1-lr(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[g+0]=1-lr(_,l,"x","z",r,e),d[g+1]=lr(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[g+0]=1-lr(_,l,"x","z",r,e),d[g+1]=1-lr(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[g+0]=1-lr(_,l,"x","y",r,e),d[g+1]=1-lr(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[g+0]=lr(_,l,"x","y",r,e),d[g+1]=1-lr(_,l,"y","x",r,t);break}}};function gu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new vn,u=0;for(let h=0;h<i.length;++h){let p=i[h],d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f])}if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,h),u+=f}}if(t){let h=0,p=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)p.push(f.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Rv(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);let _=Rv(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Rv(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new It(a,t,n),l=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let p=l/t;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<t;_++){let M=h.getComponent(d,_);o.setComponent(d+p,_,M)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Cv(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new F,new F,new F],r=new F,a=new F,o=new F,l=new F;function u(M){let v=~~(M.x*n),g=~~(M.y*n),U=~~(M.z*n);return`${v},${g},${U}`}let h=i.index?i.toNonIndexed():i,p=h.attributes.position,d={};for(let M=0,v=p.count/3;M<v;M++){let g=3*M,U=s[0].fromBufferAttribute(p,g+0),T=s[1].fromBufferAttribute(p,g+1),E=s[2].fromBufferAttribute(p,g+2);r.subVectors(E,T),a.subVectors(U,T);let N=new F().crossVectors(r,a).normalize();for(let D=0;D<3;D++){let B=s[D],O=u(B);O in d||(d[O]=[]),d[O].push(N)}}let f=new Float32Array(p.count*3),_=new It(f,3,!1);for(let M=0,v=p.count/3;M<v;M++){let g=3*M,U=s[0].fromBufferAttribute(p,g+0),T=s[1].fromBufferAttribute(p,g+1),E=s[2].fromBufferAttribute(p,g+2);r.subVectors(E,T),a.subVectors(U,T),o.crossVectors(r,a).normalize();for(let N=0;N<3;N++){let D=s[N],B=u(D),O=d[B];l.set(0,0,0);for(let A=0,w=O.length;A<w;A++){let P=O[A];o.dot(P)>t&&l.add(P)}l.normalize(),_.setXYZ(g+N,l.x,l.y,l.z)}}return h.setAttribute("normal",_),h}var Ms=Math.PI/180,Ni=Math.PI,ct={sx:.55,sy:1.05,sz:1.6,l1:2.2,l2:2.3,l3:1,tele:1.78,kopf:1.2,dy:.26},vu=[[0,104,-100,-52,0],[.3,62,-96,-30,0],[.6,38,-30,-40,0],[.76,24,-11,-48,0],[1,24,-11,-48,1]],eS=[20,-15.2,-50,1],jn={an:[.1,.126],lampe:[.108,.126],da:[.13,.185],nah:[.25,.385],arm:[.4,.65],senken:[.655,.7],fahrt:[.695,.845],weg:[.9,.94],raus:[.925,.995]},Xi={hub:{fuss:[.2,-.82],arm:[.95,-.2],rohr:1.05},knick:{a:1.2,alpha:170.4*Ms,b:.32,beta:199.9*Ms,rohr:.8,y:-.19},kopf:{fuss:[-.34,.14],arm:[.3,.13],rohr:.36}},ad={weg:6.4,laenge:51,zone:[8.5,46],breite:5.2,leit:3,licht:[[0,0],[.085,2.6],[.13,8],[.3,44],[.92,46],[1,51]],baue(i){let{szene:e,kamera:t,renderer:n,weich:s,klemme:r,v3:a,BAHN_X:o,S_ST:l,LEICHT:u,ADD:h,KUNDE:p,spektrum:d,param:f}=i,_=p.station||{},M=f&&f.get("dkk")?f.get("dkk").split("_").map(Number):null,v=l+20.5,g=o-1.3,U=o-2.6,T=_.weite||7.8,E=new Nt(_.gruen||"#6ab023"),N=(I,G,ye)=>I+(G-I)*ye,D=(I,G,ye)=>new F(I,G,ye);function B(){let I=new Po,G=new _a(70,40,24),ye=G.attributes.position,we=new Float32Array(ye.count*3),Be=new Nt,St=new Nt;for(let An=0;An<ye.count;An++){let oi=ye.getX(An)/70,qi=ye.getY(An)/70,li=ye.getZ(An)/70,Cs=Math.exp(-Math.pow(li/.2,2)),Zi=.5+.5*qi;Be.setRGB(.01+Cs*N(.03,.05,Zi),.013+Cs*N(.022,.04,Zi),.028+Cs*N(.02,.11,Zi)),li<-.05&&(d(r(.5+oi*.9,0,1),St),Be.lerp(St.multiplyScalar(.55),s(-.05,-.5,li))),we[An*3]=Be.r,we[An*3+1]=Be.g,we[An*3+2]=Be.b}G.setAttribute("color",new It(we,3)),I.add(new cn(G,new Xs({vertexColors:!0,side:Fi,toneMapped:!1})));let ft=(An,oi,qi,li,Cs,Zi,pr,Qs,Bs)=>{let Lr=new cn(new es(An,oi),new Xs({color:new Nt(qi,li,Cs),side:Ei,toneMapped:!1}));Lr.position.set(Zi,pr,Qs),Lr.up.set(0,Bs?1:0,Bs?0:1),Lr.lookAt(0,0,0),I.add(Lr)};ft(8,5,10,9.2,8,-11,-13,11),ft(2.4,26,5,5.4,6,0,9,22,!0),ft(13,7,1.5,1.8,2.3,0,-13,20,!0),ft(3,12,3.6,4.2,5.4,15,16,7),ft(3,12,3.2,3.8,5,-16,14,6),ft(5,4,1.6,1,.6,17,-9,4);let Jn=new Wl(n),ti=Jn.fromScene(I,.02);return Jn.dispose(),I.traverse(An=>{An.geometry&&An.geometry.dispose(),An.material&&An.material.dispose()}),ti.texture}let O=B(),A=new ya(16773342,2.3),w=new ya(13819647,1.2),P=new ya(13819647,.8),ue=new ya(16738850,0),te=new ya(5824650,0),ae=new iu(5597324,1839628,.22),Me=D(-.5,-.56,.66).normalize();w.position.set(.6,.7,.32),P.position.set(-.75,.6,.28),ue.position.set(-.55,-.15,-1),te.position.set(.6,-.15,-1),ae.position.set(0,0,1),[A,A.target,w,P,ue,te,ae].forEach(I=>e.add(I));let re=!u;if(re){n.shadowMap.enabled=!0,n.shadowMap.type=Jh,A.castShadow=!0;let I=A.shadow;I.mapSize.set(2048,2048),I.bias=-6e-4,I.normalBias=.03,I.autoUpdate=!1;let G=I.camera;G.left=-8,G.right=8,G.top=8,G.bottom=-8,G.near=2,G.far=44,G.updateProjectionMatrix()}let ce=[],he=(I,G)=>(I.envMap=O,I.envMapIntensity=G??1,I.transparent=!0,ce.push(I),I),Ge=(I,G)=>he(u?new Ka({color:I,roughness:.3,metalness:.08}):new jc({color:I,roughness:.46,metalness:0,clearcoat:.9,clearcoatRoughness:.2}),G),qe=(I,G,ye,we)=>he(new Ka({color:I,roughness:G,metalness:ye||0}),we),nt=()=>{let I=new Xs({color:0,transparent:!0});return ce.push(I),I},rt=Ge(_.rot||"#c92a15",1.05),yn=Ge(_.traeger||"#e8731a",1),xe=qe("#aab0b7",.45,.2,.9),Re=qe("#20242b",.5,.5,.9),_t=qe("#0d0e11",.75,.1,.5),Se=qe("#16181c",.58,0,.7),Tt=qe("#0b0b0d",.86,0,.45),Gt=qe("#cfd4da",.14,1,.85),Ot=qe("#7f858e",.4,.3,1),Yt=qe("#34414e",.04,1,1.4),Ce=qe("#8a9099",.36,.6,1),Xe=nt(),L=nt(),Lt=[nt(),nt()],We=nt(),xt=new Xs({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),Fe=[],bt=[],$e=[],C=D(0,0,0),b=new fi,ee=new Rs,ve=D(1,1,1),Ue=new In;function _e(I,G,ye,we){let Be=new Zs;return Be.position.set(G||0,ye||0,we||0),Be.userData.teile=new Map,I.add(Be),Fe.push(Be),Be}function $(I,G,ye,we,Be,St,ft,Jn,ti){let An=G.index?G.toNonIndexed():G;for(let qi in An.attributes)qi!=="position"&&qi!=="normal"&&qi!=="uv"&&An.deleteAttribute(qi);An.applyMatrix4(Ue.compose(C.set(we||0,Be||0,St||0),b.setFromEuler(ee.set(ft||0,Jn||0,ti||0)),ve));let oi=I.userData.teile.get(ye);return oi||I.userData.teile.set(ye,oi=[]),oi.push(An),An}function Je(){Fe.forEach(I=>{I.userData.teile&&(I.userData.teile.forEach((G,ye)=>{let we=G.length>1?gu(G,!1):G[0];G.length>1&&G.forEach(ft=>ft.dispose());let Be=new cn(we,ye);Be.renderOrder=40,Be.castShadow=Be.receiveShadow=re,I.add(Be),bt.push(Be);let St=new cn(we,xt);St.visible=!1,I.add(St),$e.push(St)}),I.userData.teile=null)})}let ht=u?.6:1,Ze=(I,G,ye,we,Be)=>new rd(I,G,ye,Be??(u?1:2),we??.02),Pe=(I,G,ye)=>new Ya(I,I,G,Math.round((ye||20)*ht)),Qe=(I,G,ye)=>Pe(I,G,ye).rotateZ(Ni/2),Ct=(I,G,ye)=>Pe(I,G,ye).rotateX(Ni/2),yt=I=>Cv(I,.75);function Mt(I,G){let ye=new Tr,we=I.length;for(let Be=0;Be<we;Be++){let St=I[(Be+we-1)%we],ft=I[Be],Jn=I[(Be+1)%we],ti=Math.hypot(St[0]-ft[0],St[1]-ft[1]),An=Math.hypot(Jn[0]-ft[0],Jn[1]-ft[1]),oi=Math.min(ft[2]!=null?ft[2]:G||0,ti/2,An/2),qi=ft[0]+(St[0]-ft[0])/ti*oi,li=ft[1]+(St[1]-ft[1])/ti*oi,Cs=ft[0]+(Jn[0]-ft[0])/An*oi,Zi=ft[1]+(Jn[1]-ft[1])/An*oi;Be===0?ye.moveTo(qi,li):ye.lineTo(qi,li),oi>0&&ye.quadraticCurveTo(ft[0],ft[1],Cs,Zi)}return ye.closePath(),ye}let fn=new In().makeBasis(D(0,1,0),D(0,0,1),D(1,0,0));function Kt(I,G,ye,we){let Be=ye||0,St=new xa(I instanceof Tr?I:Mt(I,we),{depth:G-2*Be,bevelEnabled:Be>0,bevelThickness:Be,bevelSize:Be,bevelOffset:-Be,bevelSegments:u?2:3,curveSegments:u?5:8});return St.applyMatrix4(fn),St.translate(-(G-2*Be)/2,0,0),yt(St)}function Nn(I,G,ye,we){let Be=new xa(Mt([[-I/2,-G/2],[I/2,-G/2],[I/2,G/2],[-I/2,G/2]],ye),{depth:we,bevelEnabled:!1,curveSegments:5});return Be.translate(0,0,-we/2),yt(Be)}function k(I,G,ye,we){let Be=new Tr;Be.absarc(0,0,G,Ni/2,Ni*1.5,!1),Be.absarc(I,0,ye,-Ni/2,Ni/2,!1),Be.closePath();let St=new xa(Be,{depth:we,bevelEnabled:!1,curveSegments:u?6:10});return St.rotateX(Ni/2),St.translate(0,we/2,0),yt(St)}function ot(I,G,ye,we,Be){let St=new Tr;return St.absarc(0,0,G,ye,we,!1),St.absarc(0,0,I,we,ye,!0),St.closePath(),Kt(St,Be,0)}function de(I,G){return new Jc(new Nl(I.map(ye=>D(ye[0],ye[1],ye[2]))),u?14:30,G||.017,u?5:7,!1)}function be(I,G,ye,we,Be,St,ft){$(I,Pe(we,St-Be,14),Ce,G,(Be+St)/2,ye),$(I,Pe(we*1.75,.018,16),Ce,G,St+.003,ye),$(I,Pe(we*1.75,.018,16),Ce,G,Be-.003,ye),ft||$(I,new Ya(we*1.25,we*1.25,.03,6),Re,G,St+.024,ye),$(I,new Ya(we*1.25,we*1.25,.03,6),Re,G,Be-.024,ye)}function je(I,G,ye){let we=document.createElement("canvas");we.width=I,we.height=G,ye(we.getContext("2d"),I,G);let Be=new Ul(we);return Be.colorSpace=hi,Be}function Ne(I,G,ye,we,Be,St,ft,Jn,ti){let An=new es(ye,we);An.applyMatrix4(new In().makeBasis(Jn,ti,D(0,0,0).crossVectors(Jn,ti)).setPosition(Be,St,ft));let oi=new cn(An,G);return oi.renderOrder=41,oi.receiveShadow=re,I.add(oi),bt.push(oi),oi}let Xt=I=>he(new Ka({map:I,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.55,metalness:0}),.6),En=(p.name||"D\xFCcker").toLocaleUpperCase("de"),Qn=(function(){let we=document.createElement("canvas");we.width=1024,we.height=192;let Be=we.getContext("2d"),St=new Ul(we);St.colorSpace=hi,St.anisotropy=8;let ft=()=>{Be.clearRect(0,0,1024,192),Be.font="800 132px Inter, Arial, sans-serif";try{Be.letterSpacing="14px"}catch{}Be.textAlign="center",Be.textBaseline="middle",Be.fillStyle="#fff",Be.fillText(En,1024/2+7,192/2+8,994),St.needsUpdate=!0};return ft(),document.fonts&&document.fonts.load&&document.fonts.load("800 132px Inter").then(ft,function(){}),St})(),sn=Xt(Qn),wi=Xt(je(64,128,(I,G,ye)=>{I.fillStyle="#f4f4f0",I.fillRect(0,0,G,ye),I.fillStyle="#c4161c";for(let we=-4;we<8;we+=2)I.beginPath(),I.moveTo(0,we*32),I.lineTo(G,we*32+64),I.lineTo(G,we*32+96),I.lineTo(0,we*32+32),I.fill()})),as=Xt(je(64,64,(I,G)=>{I.fillStyle="#f5c400",I.fillRect(0,0,G,G),I.strokeStyle="#111",I.lineWidth=5,I.lineJoin="round",I.beginPath(),I.moveTo(G/2,12),I.lineTo(G-10,G-12),I.lineTo(10,G-12),I.closePath(),I.stroke(),I.fillStyle="#111",I.fillRect(G/2-3,28,6,14),I.fillRect(G/2-3,45,6,5)})),to=je(128,128,(I,G)=>{let ye=I.createRadialGradient(G/2,G/2,0,G/2,G/2,G/2);ye.addColorStop(0,"rgba(255,255,255,1)"),ye.addColorStop(.25,"rgba(255,255,255,.35)"),ye.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=ye,I.fillRect(0,0,G,G)}),st=_e(e,g,-v,0);st.rotation.z=Ni,st.visible=!1,[.38,-.38].forEach(I=>$(st,Ze(.14,4.9,.26,.02,1),Re,I,-2.45,.84)),[-1,-3.9].forEach(I=>{$(st,Qe(.085,1.5,14),Re,0,I,.56),$(st,new _a(.21,14,10),Re,.08,I,.56)}),$(st,Ze(1.3,1.7,.62,.04,1),_t,0,-1,1),$(st,Ze(.86,2.6,.3,.03,1),Re,0,-3.66,1.115),$(st,Pe(.24,.9,24),Ot,.8,-2.72,.78),[-3,-2.44].forEach(I=>$(st,Pe(.246,.05,24),Re,.8,I,.78)),$(st,Ze(.42,.8,.42,.04),Se,-.82,-2.72,.8),[1,-1].forEach(I=>{$(st,Ze(.26,.4,.03,.012,1),Re,I*1,-2.02,.6),u||$(st,Ze(.26,.4,.03,.012,1),Re,I*1,-2.02,.86)});let Ti=[];for(let I=0;I<=8;I++){let G=(38.97+I*102.06/8)*Ms;Ti.push([-1+.7*Math.cos(G),.56+.7*Math.sin(G),0])}$(st,Kt([[-2.3,1,.03],[-2.3,2.6,.1],[-2.18,2.69,.08],[-1.2,2.72,.1],[-1.06,2.66,.04],[-.52,1.8,.05],[.16,1.62,.07],[.3,1.5,.06],[.3,1.05,.04],[.22,1,.03]].concat(Ti),2.06,.05),yn),$(st,Ze(1.96,.2,.035,.012,1),Se,0,-.97,2.665,-.42);let Rr=-1.01,Cr=.8469,cr=.5318;$(st,Nn(1.94,.96,.09,.03),Se,0,-.79,2.23,Rr),$(st,Nn(1.84,.86,.07,.03),Yt,0,-.79+Cr*.009,2.23+cr*.009,Rr),[1,-1].forEach(I=>{$(st,Kt([[-2.18,1.86],[-2.18,2.58],[-1.13,2.58],[-.7,1.86]],.03,0,.06),Se,I*1.03),$(st,Kt([[-2.14,1.9],[-2.14,2.54],[-1.16,2.54],[-.76,1.9]],.03,0,.05),Yt,I*1.039),$(st,Ze(.025,.15,.04,.01,1),Se,I*1.04,-2.02,1.7),$(st,Ze(.03,.7,.13,.01,1),Se,I*1.032,-1.93,1.075),$(st,Ze(.03,.62,.13,.01,1),Se,I*1.032,-.13,1.075),u||($(st,Ze(.014,.014,1.56,.004,1),_t,I*1.034,-2.23,1.82),$(st,Ze(.014,.014,.66,.004,1),_t,I*1.034,-.62,1.52)),u||$(st,Ze(.5,.02,.02,.008,1),Se,I*.42,-.79+.5318*.27+Cr*.036,2.23-.8469*.27+cr*.036,Rr,0,I*.42),$(st,Ze(.2,.05,.05,.015,1),Se,I*1.08,-.53,1.9),$(st,Pe(.092,.13,20),Se,I*1.16,-.5,1.94),$(st,Pe(.074,.014,20),Xe,I*1.16,-.432,1.94),$(st,new $c(.082,.012,8,Math.round(24*ht)).rotateX(Ni/2),Gt,I*1.16,-.436,1.94),$(st,Pe(.04,.05,12),Se,I*1.16,-.47,1.81),$(st,Pe(.03,.012,12),We,I*1.16,-.442,1.81),$(st,Ze(.19,.06,.34,.025),Se,I*1.38,-.6,2.22),[2.34,2.1].forEach(G=>$(st,Qe(.014,.32,8),Se,I*1.2,-.62,G)),$(st,Ct(.078,.03,16),Se,I*.62,-1.9,2.715),$(st,Ct(.06,.09,16),Lt[I>0?0:1],I*.62,-1.9,2.775),$(st,new _a(.06,14,8),Lt[I>0?0:1],I*.62,-1.9,2.82),$(st,Ze(.18,.08,.1,.02,1),Se,I*.5,-1.17,2.76),$(st,Ze(.14,.012,.065,.005,1),L,I*.5,-1.127,2.76),$(st,ot(.685,.775,-6*Ms,186*Ms,.55),Se,I*.875,-1,.56),$(st,ot(.655,.695,14*Ms,166*Ms,.5),Se,I*.88,-3.9,.56)}),$(st,Ze(1.56,.05,.4,.02),Se,0,.283,1.29,.078),[1.17,1.25,1.33,1.41].forEach(I=>$(st,Ze(1.4,.03,.03,.01,1),Re,0,.312-(I-1.29)*.078,I)),$(st,Ze(2.14,.2,.22,.06),Se,0,.37,.9),$(st,Ct(.045,1.4,12),Ot,-.8,-2.36,2.2),$(st,Ze(2.12,2.5,.07,.02,1),xe,0,-3.66,1.3),[1,-1].forEach(I=>$(st,Ze(.045,2.5,.38,.015,1),xe,I*1.04,-3.66,1.52)),[-2.43,-4.89].forEach(I=>$(st,Ze(2.12,.045,.38,.015,1),xe,0,I,1.52)),[[1,-2.43],[-1,-2.43],[1,-4.89],[-1,-4.89]].forEach(I=>$(st,Ze(.07,.07,.44,.015,1),Re,I[0]*1.04,I[1],1.53)),[.9,-.9].forEach(I=>$(st,Ct(.022,.76,8),Re,I,-2.43,2.09)),[2.12,2.46].forEach(I=>$(st,Qe(.022,1.84,8),Re,0,-2.43,I));let $s=(function(){let I=[[.3,-.17],[.33,-.2],[.44,-.215],[.52,-.2],[.552,-.168],[.56,-.12],[.56,.12],[.552,.168],[.52,.2],[.44,.215],[.33,.2],[.3,.17]].map(St=>new De(St[0],St[1])),G=[new Bl(I,Math.round(44*ht)).rotateZ(-Ni/2).toNonIndexed()],ye=u?16:26,we=new In,Be=new In;for(let St=0;St<ye*2;St++){let ft=St%2?1:-1,Jn=new Zr(.2,.062,.034).toNonIndexed();we.makeRotationX(St/(ye*2)*Ni*2).multiply(Be.makeTranslation(ft*.105,0,.566)).multiply(Be.makeRotationZ(ft*.42)),Jn.applyMatrix4(we),G.push(Jn)}return gu(G,!1)})(),Jr=(function(){let I=[[.318,.178],[.302,.19],[.288,.17],[.278,.075],[.262,.05],[.175,.05],[.165,.07],[.105,.07],[.1,.125],[.05,.135],[0,.135]].map(ye=>new De(ye[0],ye[1])),G=[new Bl(I,Math.round(36*ht)).rotateZ(-Ni/2).toNonIndexed(),Qe(.29,.18,24).translate(-.09,0,0).toNonIndexed()];for(let ye=0;ye<8;ye++){let we=ye/8*Ni*2;G.push(new Ya(.015,.015,.03,6).rotateZ(Ni/2).translate(.082,Math.cos(we)*.135,Math.sin(we)*.135).toNonIndexed())}return G.forEach(ye=>{for(let we in ye.attributes)we!=="position"&&we!=="normal"&&we!=="uv"&&ye.deleteAttribute(we)}),gu(G,!1)})(),ur=(function(){let I=[];for(let G=0;G<8;G++){let ye=(G+.5)/8*Ni*2;I.push(Qe(.029,.016,12).translate(.052,Math.cos(ye)*.22,Math.sin(ye)*.22).toNonIndexed())}return gu(I,!1)})(),Pr=[[.92,-1],[-.92,-1],[.92,-3.9],[-.92,-3.9]].map(I=>{let G=new Zs;return G.position.set(I[0],I[1],.56),G.rotation.z=I[0]>0?0:Ni,st.add(G),[[$s,Tt],[Jr,Ot],[ur,_t]].forEach(ye=>{let we=new cn(ye[0],ye[1]);we.renderOrder=40,we.castShadow=we.receiveShadow=re,G.add(we),bt.push(we);let Be=new cn(ye[0],xt);Be.visible=!1,G.add(Be),$e.push(Be)}),G}),hr=(I,G,ye,we)=>{let Be=new zc(new Il({map:to,blending:rr,depthWrite:!1,transparent:!0,color:0}));return Be.position.set(I,G,ye),Be.scale.setScalar(we),Be.renderOrder=47,st.add(Be),Be},Xo=[hr(1.16,-.4,1.94,.4),hr(-1.16,-.4,1.94,.4)],no=[hr(.62,-1.9,2.8,.4),hr(-.62,-1.9,2.8,.4)],Ir=new cn(new es(3.3,6.6),new Xs({transparent:!0,depthTest:!1,depthWrite:!1,color:0,opacity:0,map:je(64,128,(I,G,ye)=>{I.translate(G/2,ye/2),I.scale(1,ye/G);let we=I.createRadialGradient(0,0,0,0,0,G/2);we.addColorStop(0,"rgba(0,0,0,.85)"),we.addColorStop(.5,"rgba(0,0,0,.6)"),we.addColorStop(1,"rgba(0,0,0,0)"),I.fillStyle=we,I.fillRect(-G/2,-G/2,G,G)})}));Ir.position.set(0,-2.2,.02),Ir.renderOrder=30,st.add(Ir),$(st,Ze(1.3,.05,.66,.015,1),Re,0,.465,.72),$(st,Ze(2.3,.26,.28,.035),rt,0,.62,.71),$(st,Ze(2.3,.22,.16,.03),rt,0,.62,.37),[1.12,-1.12,.45,-.45].forEach(I=>$(st,Ze(.07,.24,.5,.02,1),rt,I,.62,.54)),$(st,Ze(2.24,.12,.2,.02,1),rt,0,.6,.5),$(st,Ze(.9,.02,.21,.008,1),Re,-.5,.752,.71),Ne(st,sn,.8,.15,-.5,.7665,.71,D(-1,0,0),D(0,0,1)),$(st,Ze(.8,.3,.3,.06),rt,-.56,.62,1),$(st,Ct(.05,.04,12),Re,-.78,.62,1.165),$(st,Ze(.3,.2,.2,.02,1),Re,0,.64,.95),u||[-.08,0,.08].forEach(I=>$(st,Ct(.02,.05,8),Gt,I,.64,1.07)),[1.03,-1.03].forEach(I=>{$(st,Ze(.3,.025,.58,.01,1),Re,I,.765,.6),Ne(st,wi,.27,.55,I,.7805,.6,D(-1,0,0),D(0,0,1))}),$(st,Ze(.34,.36,.3,.03),rt,ct.sx,.86,.72),$(st,Ze(.24,.24,.9,.03),rt,ct.sx,ct.sy,1.01),$(st,Ct(.17,.1,24),Re,ct.sx,ct.sy,.62),[.1225,-.1225].forEach(I=>$(st,k(.36,.15,.12,.035),rt,ct.sx,ct.sy+I,ct.sz,0,Ni/2,0)),be(st,ct.sx,ct.sz,.05,ct.sy-.15,ct.sy+.142,!0),[.0575,-.0575].forEach(I=>$(st,Ze(.2,.025,.13,.01,1),rt,ct.sx+Xi.hub.fuss[0]-.05,ct.sy+I,ct.sz+Xi.hub.fuss[1])),u||($(st,de([[.02,.7,1.05],[.2,.82,1.3],[.4,.9,1.55],[.5,.9,1.78],[.56,.92,1.62]],.018),Tt),$(st,de([[-.02,.7,1.05],[.14,.86,1.2],[.36,.93,1.42],[.46,.93,1.7],[.54,.93,1.6]],.018),Tt));let ts=_e(st,ct.sx,ct.sy,ct.sz);$(ts,Ze(ct.l1-.2,.2,.26,.032),rt,ct.l1/2,0,0),$(ts,Pe(.15,.2,28),rt,0,0,0),$(ts,Pe(.14,.2,28),rt,ct.l1,0,0),[.0575,-.0575].forEach(I=>$(ts,Ze(.14,.025,.2,.01,1),rt,Xi.hub.arm[0],I,-.19));let Js=[ct.l1+Xi.knick.a*Math.cos(Xi.knick.alpha),Xi.knick.a*Math.sin(Xi.knick.alpha)];$(ts,Ze(.13,.09,.16,.02,1),rt,Js[0],-.055,Js[1]-.01),$(ts,Pe(.022,.2,10),Ce,Js[0],-.15,Js[1]),Ne(ts,sn,.82,.154,1.12,.1015,0,D(-1,0,0),D(0,0,1)),u||(Ne(ts,as,.09,.09,.42,.1015,0,D(-1,0,0),D(0,0,1)),Ne(ts,as,.09,.09,1.82,.1015,0,D(-1,0,0),D(0,0,1))),u||[.062,.022].forEach(I=>$(ts,de([[.2,I,.15],[.6,I,.165],[1.5,I,.165],[1.95,I,.15],[2.12,I,.2]],.016),Tt));let S=_e(ts,ct.l1,ct.dy,0),X=ct.l2-.42;$(S,Ze(X-.06,.19,.22,.03),rt,(X+.06)/2,0,0),$(S,Pe(.125,.19,28),rt,0,0,0),$(S,Ze(.09,.21,.24,.02,1),rt,X-.045,0,0),$(S,Ze(.02,.15,.17,.006,1),Tt,X+.008,0,0),Ne(S,sn,.78,.146,.96,.0965,0,D(-1,0,0),D(0,0,1)),u||Ne(S,as,.085,.085,1.6,.0965,0,D(-1,0,0),D(0,0,1)),$(S,Ze(1.1,.06,.045,.012,1),Se,.85,-.03,.132);{let I=-ct.dy-.15,G=.1,ye=Xi.knick,we=-ct.dy+ye.y-.065;be(S,0,0,.055,I-.13,G+.02),$(S,k(ye.b,.1,.06,.03),rt,0,we,0,0,-ye.beta,0),$(S,Pe(.022,.13,10),Ce,ye.b*Math.cos(ye.beta),we+.05,ye.b*Math.sin(ye.beta))}let se=_e(S,0,0,0);$(se,Ze(2.16,.13,.15,.02),rt,ct.l2-.1-1.08,0,0),$(se,Ze(.24,.17,.19,.025),rt,ct.l2-.2,0,0),[.078,-.078].forEach(I=>$(se,k(.22,.085,.075,.025),rt,ct.l2,I,0,0,Ni,0)),be(se,ct.l2,0,.032,-.092,.092),$(se,Ze(.09,.05,.12,.012,1),rt,ct.l2+Xi.kopf.fuss[0],0,Xi.kopf.fuss[1]-.04);let ie=_e(S,ct.l2,0,0);$(ie,Ze(ct.l3-.06,.12,.15,.022),rt,ct.l3/2,0,0),$(ie,Pe(.075,.12,20),rt,0,0,0),$(ie,Pe(.07,.12,20),rt,ct.l3,0,0),$(ie,Ze(.09,.05,.12,.012,1),rt,Xi.kopf.arm[0],0,Xi.kopf.arm[1]-.04),u||$(ie,de([[.1,0,.09],[.4,0,.16],[.75,0,.14],[.95,.03,.02],[1,.06,-.14]],.014),Tt);let V=_e(ie,ct.l3,0,0);[.076,-.076].forEach(I=>$(V,k(.2,.072,.085,.025),rt,0,I,0,0,Ni/2,0)),be(V,0,0,.028,-.09,.09),$(V,Kt([[-.31,-.43,.01],[-.31,-.27,.05],[-.2,-.16,.07],[.14,-.15,.06],[.31,-.26,.04],[.31,-.37,.01],[.27,-.41,.01]],ct.kopf,.014),rt),$(V,Ze(1,.07,.04,.012,1),rt,0,-.02,-.14),[1,-1].forEach(I=>$(V,Kt([[-.34,-.26,.03],[-.34,-.44,.02],[-.27,-.5,.04],[.3,-.5,.08],[.37,-.4,.03],[.33,-.26,.03]],.03,0),Re,I*(ct.kopf/2+.02))),$(V,Qe(.07,ct.kopf-.04,16),Ce,0,-.36,-.44),$(V,Ze(ct.kopf-.04,.02,.15,.008,1),Tt,0,.31,-.43),$(V,Qe(.075,.16,16),Re,ct.kopf/2+.11,-.06,-.3),$(V,Ze(.05,.46,.26,.03),Re,-ct.kopf/2-.05,0,-.31),Ne(V,sn,.5,.094,0,.3115,-.31,D(-1,0,0),D(0,0,1));let ze=[[Xi.hub.rohr,.06,.032,ct.sy],[Xi.knick.rohr,.054,.03,ct.sy+Xi.knick.y],[Xi.kopf.rohr,.044,.024,ct.sy+ct.dy]].map(I=>{let G=_e(st,0,I[3],0),ye=I[0],we=I[1],Be=I[2];$(G,Pe(we*.8,.075,14),Re,0,0,0),$(G,Qe(we,ye-.05,16),rt,(ye+.05)/2,0,0),$(G,Qe(we*1.12,.05,16),Re,ye-.01,0,0);let St=new cn(Qe(Be,1,12).translate(.5,0,0),Gt);St.position.x=ye,St.renderOrder=40,St.castShadow=St.receiveShadow=re,G.add(St),bt.push(St);let ft=_e(G,0,0,0);return $(ft,Pe(we*.72,.07,14),Re,0,0,0),$(ft,Qe(Be*1.5,.07,10),Re,-.045,0,0),{g:G,lr:ye,stange:St,auge:ft}});function Oe(I,G,ye,we,Be){let St=Math.hypot(we-G,Be-ye);I.g.position.x=G,I.g.position.z=ye,I.g.rotation.y=-Math.atan2(Be-ye,we-G),I.stange.scale.x=Math.max(.01,St-I.lr-.04),I.auge.position.x=St}Je();let Ee=new vn;Ee.setAttribute("position",new It(new Float32Array(18),3));let fe=new qs(Ee,new Io({color:16777215,transparent:!0,opacity:0,blending:rr,depthWrite:!1}));fe.renderOrder=46,fe.frustumCulled=!1,st.add(fe);let Dt=2.25,mt=u?9e3:24e3,gt=new Float32Array(mt*6),on=new Float32Array(mt*2),dn=new Float32Array(mt*2),Xn=new Float32Array(mt*2),qn=7,$t=()=>(qn=qn*16807%2147483647,qn/2147483647);for(let I=0;I<mt;I++){let G=$t()<.38,ye=G?g-(T-.6)+($t()-.5)*3.6:U-.15-$t()*10.5,we=-v+($t()<.68?-24+$t()*38:14+$t()*50),Be=.42+.5*$t()*$t(),St=$t();gt.set([ye,we,0,ye,we,0],I*6),on[I*2+1]=1,dn[I*2]=dn[I*2+1]=Be,Xn[I*2]=Xn[I*2+1]=St}let wt=new vn;wt.setAttribute("position",new It(gt,3)),wt.setAttribute("aT",new It(on,1)),wt.setAttribute("aH",new It(dn,1)),wt.setAttribute("aK",new It(Xn,1));let Yn={uZeit:{value:0},uKopfY:{value:0},uStartY:{value:-v-ct.sy-ct.dy},uSchnitt:{value:0},uX0:{value:g-T},uX1:{value:g-T+ct.kopf},uDa:{value:0},uFrontY:{value:0},uGruen:{value:E}},xn=new qs(wt,new tn(Object.assign({},h,{depthTest:!0,uniforms:Yn,vertexShader:`attribute float aT; attribute float aH; attribute float aK;
        uniform float uZeit; uniform float uKopfY; uniform float uStartY; uniform float uSchnitt; uniform float uX0; uniform float uX1; uniform float uDa; uniform float uFrontY; uniform vec3 uGruen;
        varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position; float streifen = step(uX0, p.x) * step(p.x, uX1);
          float ab = streifen * uSchnitt * smoothstep(uKopfY + .05, uKopfY + .5, p.y) * step(p.y, uStartY + .45);      /* hier war der M\xE4hkopf schon */
          float kopf = streifen * uSchnitt * exp(-pow((p.y - uKopfY) / .45, 2.0));                                     /* hier ist er gerade */
          float h = mix(mix(aH, .13, ab), .14, kopf);
          vec2 wind = vec2(sin(uZeit * 1.1 + aK * 37.0 + p.y * .45), cos(uZeit * .9 + aK * 23.0 + p.x * .6)) * (.07 + .05 * fract(aK * 5.3)) * h * (1.0 - ab);
          p.xy += wind * aT; p.z = h * aT;
          vec4 mv = viewMatrix * vec4(p, 1.0); float weit = -mv.z;
          float da = smoothstep(uFrontY - 1.0, uFrontY + 4.0, position.y);                                              /* das Gras leuchtet auf, wenn das Licht vorbeikommt */
          vA = uDa * da * mix(mix(.08, 1.0, aT), .9, ab) * mix(.3 + .7 * fract(aK * 7.1), 1.25, ab) * smoothstep(.4, 2.0, weit) * exp(-max(weit - 9.0, 0.0) * .07) * (1.0 + 3.0 * kopf);
          vC = mix(uGruen, vec3(1.0, 1.0, .92), mix(.12 + .26 * fract(aK * 3.3), .05, ab));
          gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA, 0.0, 20.0), 1.0); }"})));xn.renderOrder=45,xn.frustumCulled=!1,xn.visible=!1,e.add(xn);let ns=new vn;ns.setAttribute("position",new It(new Float32Array(12),3));let Ai=new qs(ns,new Io({color:new Nt(.75,1,.6),transparent:!0,opacity:0,blending:rr,depthWrite:!1}));Ai.renderOrder=46,Ai.frustumCulled=!1,Ai.visible=!1,e.add(Ai);let Bi=document.querySelector("main.lw"),Mi=(I,G,ye)=>{let we=document.createElement(I);return we.className=G,we.setAttribute("aria-hidden","true"),we.innerHTML=ye,Bi&&Bi.appendChild(we),we},Mn=Mi("p","dk-schild","<i></i>"+(_.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),ei=Mi("p","dk-hinweis","<i></i>"+(_.hinweis||"Scrollen: den Arm selbst ausfahren")),ai=Mi("p","dk-mass","<b>0,00 m</b><span>Arbeitsweite ab Fahrzeugmitte</span>"),zi=ai.querySelector("b"),Ri=document.querySelector("[data-lw-zahl]"),io=Ri?+Ri.getAttribute("data-lw-zahl"):0,os="",so="",is=a(),fr=a(),xu=a(),Yl=a(),ro=new fi,bi=new fi,ut=new In,bs=[0,0,0,0],Qr=-1,jr=0,ea={zu:"aus",wirbel:-1},Kl=-1;function $l(I){let G=0;for(;G<vu.length-2&&I>vu[G+1][0];)G++;let ye=vu[G],we=vu[G+1],Be=r((I-ye[0])/(we[0]-ye[0]),0,1),St=Be*Be*(3-2*Be);for(let ft=0;ft<4;ft++)bs[ft]=N(ye[ft+1],we[ft+1],ft===3?Be:N(Be,St,.6));return bs}function qo(I){let G=I[0]*Ms,ye=I[1]*Ms,we=I[2]*Ms,Be=ct.l2+I[3]*ct.tele;return[ct.sx+ct.l1*Math.cos(G)+Be*Math.cos(ye)+ct.l3*Math.cos(we),ct.sz+ct.l1*Math.sin(G)+Be*Math.sin(ye)+ct.l3*Math.sin(we)]}let ta=qo(vu[0].slice(1))[0]+ct.kopf/2,dr=1.78;return{groesse(I){dr=I},bild(I){let G=I.t,ye=G>.09&&G<.999;st.visible=xn.visible=Ai.visible=ye;let we=s(jn.an[0],jn.an[1],G)*(1-s(jn.raus[0],jn.raus[1],G)),Be=s(.93,.995,G);if(I.ton&&I.ton.ereignis){let On=G<=.02||G>.93?"aus":G<jn.arm[0]?"ruhe":G<jn.senken[0]?"wirbel":G<jn.senken[1]?"stopp":"finale",bn=Math.round(r((G-jn.arm[0])/(jn.arm[1]-jn.arm[0]),0,1)*16)/16;bn!==ea.wirbel&&(ea.wirbel=bn,I.ton.ereignis("station-wirbel",bn)),On!==ea.zu&&(ea.zu=On,I.ton.ereignis("station",On))}let St=1-s(jn.weg[0],jn.weg[1],G),ft=s(jn.da[0],jn.da[1],G)*St;if(Mn.style.opacity=(s(.14,.185,G)*(1-s(.89,.925,G))).toFixed(3),!ye){ai.style.opacity=0,ei.style.opacity=0;return}if(ft!==Kl){Kl=ft,ce.forEach(bn=>{bn.opacity=ft});let On=ft>.001&&ft<.999;$e.forEach(bn=>{bn.visible=On}),bt.forEach(bn=>{bn.visible=ft>.001})}let Jn=s(v-4,v+6,I.front)*(1-Be),ti=s(jn.lampe[0],jn.lampe[1],G)*St;ue.intensity=1.7*Jn,te.intensity=1.1*Jn,Xe.color.setRGB(2.6*ti,2.4*ti,1.9*ti),L.color.setRGB(.95*ft,.9*ft,.8*ft),We.color.setRGB(.5*ft,.2*ft,.02*ft),Xo.forEach(On=>On.material.color.setRGB(.6*ti,.56*ti,.46*ti)),no.forEach((On,bn)=>{let Ci=Math.pow(Math.max(0,Math.sin(I.zeit*5.2+bn*Ni)),6)*ti;On.material.color.setRGB(1.5*Ci,.7*Ci,.08*Ci),Lt[bn].color.setRGB((.22+2.6*Ci)*ft,(.09+1.2*Ci)*ft,.01*ft)}),Ir.material.opacity=Jn*ft*.6;let An=r((G-jn.arm[0])/(jn.arm[1]-jn.arm[0]),0,1),oi=s(jn.senken[0],jn.senken[1],G),qi=I.dt>.25||Qr<0?1:1-Math.exp(-I.dt*5.5);Qr=Qr<0?An:Qr+(An-Qr)*qi,jr+=(oi-jr)*qi;let li=$l(Qr),Cs=jr*jr*(3-2*jr);for(let On=0;On<4;On++)li[On]=N(li[On],eS[On],Cs);let Zi=li[0]*Ms,pr=li[1]*Ms,Qs=li[2]*Ms,Bs=li[3]*ct.tele;ts.rotation.y=-Zi,S.rotation.y=-(pr-Zi),se.position.x=Bs,ie.position.x=ct.l2+Bs,ie.rotation.y=-(Qs-pr),V.rotation.y=Qs;{let On=Math.cos(Zi),bn=Math.sin(Zi),Ci=Math.cos(pr),Ps=Math.sin(pr),Ss=Math.cos(Qs),Ur=Math.sin(Qs),wa=ct.sx+ct.l1*On,ls=ct.sz+ct.l1*bn,na=ct.l2+Bs,Fr=wa+na*Ci,Ko=ls+na*Ps,Nr=Xi.hub,Si=Xi.knick,Is=Xi.kopf,_u=Si.beta+pr;Oe(ze[0],ct.sx+Nr.fuss[0],ct.sz+Nr.fuss[1],ct.sx+Nr.arm[0]*On-Nr.arm[1]*bn,ct.sz+Nr.arm[0]*bn+Nr.arm[1]*On),Oe(ze[1],ct.sx+Js[0]*On-Js[1]*bn,ct.sz+Js[0]*bn+Js[1]*On,wa+Si.b*Math.cos(_u),ls+Si.b*Math.sin(_u)),Oe(ze[2],Fr+Is.fuss[0]*Ci-Is.fuss[1]*Ps,Ko+Is.fuss[0]*Ps+Is.fuss[1]*Ci,Fr+Is.arm[0]*Ss-Is.arm[1]*Ur,Ko+Is.arm[0]*Ur+Is.arm[1]*Ss)}let Lr=qo(li),Zo=Lr[0]+ct.kopf/2,Jl=T*r((Zo-ta)/(T-ta),0,1),Ea=7.2*s(jn.fahrt[0],jn.fahrt[1],G)+.9*s(jn.fahrt[1],1,G),js=-v-Ea,Ql=js-ct.sy-ct.dy;st.position.y=js,Pr.forEach(On=>{On.rotation.x=-Ea/.56}),A.target.position.set(g-3.2,js+1.6,1.2),A.position.copy(A.target.position).addScaledVector(Me,22),re&&(A.shadow.needsUpdate=ft>.001);{let On=ns.attributes.position.array,bn=Yn.uStartY.value+.4,Ci=Math.min(bn,Ql+.3),Ps=Yn.uX0.value,Ss=Yn.uX1.value;On.set([Ps,bn,.15,Ps,Ci,.15,Ss,bn,.15,Ss,Ci,.15]),ns.attributes.position.needsUpdate=!0,Ai.material.opacity=.85*Cs*s(.3,1.2,bn-Ci)*(1-Be)}Yn.uZeit.value=I.zeit,Yn.uKopfY.value=Ql,Yn.uSchnitt.value=Cs,Yn.uFrontY.value=-I.front,Yn.uDa.value=(u?.7:.55)*s(.14,.3,G)*(1-Be);let Dr=Ee.attributes.position.array,zs=Math.max(Zo,.02);Dr.set([0,Dt,.04,zs,Dt,.04,0,Dt-.28,.04,0,Dt+.28,.04,zs,Dt-.28,.04,zs,Dt+.28,.04]),Ee.attributes.position.needsUpdate=!0;let Os=s(.385,.42,G)*(1-s(.86,.9,G));fe.material.opacity=Os*.75;let Yo=Jl.toFixed(2).replace(".",",")+" m";if(Yo!==os&&(os=Yo,zi.textContent=Yo),ei.style.opacity=(s(.36,.4,G)*(1-s(.58,.64,G))).toFixed(3),Ri){let On=Math.round(io*s(.845,.885,G)),bn=On.toLocaleString("de-DE");bn!==so&&(so=bn,Ri.textContent=bn)}if(we>0){let On=dr>=1.25?45:r(2*Math.atan(Math.tan(27*Ms)/dr)/Ms,45,92),bn=dr<1,Ci=r((bn?9.5:10.9)/(2*Math.tan(On*Ms/2)*dr),7.4,15.5),Ps=s(.37,.6,G),Ss=s(.67,.82,G),Ur=s(.845,.96,G),wa=Ci*N(.84,1,Ps),ls=1-s(jn.nah[0],jn.nah[1],G),na=1-s(.27,.375,G),Fr=bn?Ps:Math.max(Ps,.5*s(.33,.4,G)),Ko=-v-ct.sy-wa-.93*Ea-1.4*Ss-2.2*Ur-ls*(bn?5.5:6.2),Nr=g-N(.9,bn?4:3.45,Fr)-1.3*Ss+I.zx*.35+ls*(bn?1.2:3.4),Si=N(1.8,1.95,Ps)+1.2*Ss+.8*Ur-I.zy*.2+Math.sin(I.zeit*.31)*.03-ls*.45;is.set(Nr,Ko,Si),fr.set(g-N(.7,bn?4.1:3.55,Fr)+ls*.4,js-ct.sy,N(2,1.5,Ps)-.45*Ss-na*1.9),xu.set(0,0,1),M&&(is.set(g-M[0],js-M[1],M[2]),fr.set(g-M[3],js-M[4],M[5])),Yl.copy(t.position),ro.copy(t.quaternion),ut.lookAt(is,fr,xu),bi.setFromRotationMatrix(ut),t.position.copy(Yl).lerp(is,we),t.quaternion.copy(ro).slerp(bi,we)}ai.style.opacity=Os.toFixed(3)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=F,h=(c,m,y)=>new u(c,m,y),p=Math.PI*2,d=(c,m,y)=>Math.min(y,Math.max(m,c)),f=(c,m,y)=>{let x=d((y-c)/(m-c),0,1);return x*x*(3-2*x)},_=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),M=()=>{let c=0;for(let m=0;m<4;m++)c+=_();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Nt().setRGB(c[0],c[1],c[2],hi));function g(c,m){c=d(c,0,1)*6;let y=Math.min(5,Math.floor(c));return(m||new Nt).copy(v[y]).lerp(v[y+1],c-y)}Object.keys(ys.spektrum||{}).forEach(function(c){let m=ys.spektrum[c],y=new Nt().setStyle(m[0],hi),x={};y.getRGB(x,hi);let R=Math.max(x.r,x.g,x.b,.001);y.setRGB(x.r/R,x.g/R,x.b/R,hi),v[+c]&&v[+c].lerp(y,d(+m[1],0,1))});let U=new Nt(1,.97,.92),T=c=>1.47+.15*c,E=1.05,N={x:0,z:.34};function D(c){let m=[];for(let y=0;y<3;y++){let x=c+y*p/3;m.push([N.x+E*Math.cos(x),N.z+E*Math.sin(x)])}return m}function B(c,m,y,x,R,z){let q=-(c*y+m*x),Y=R/z,H=1-Y*Y*(1-q*q);if(H<0)return null;let ne=Y*q-Math.sqrt(H);return[Y*c+ne*y,Y*m+ne*x]}function O(c,m){let y=D(c),x=-50,R=0,z=1,q=0,Y=!1,H=[];for(let ne=0;ne<6;ne++){let j=null;for(let Te=0;Te<3;Te++){let Ke=y[Te],He=y[(Te+1)%3],ke=He[0]-Ke[0],Ye=He[1]-Ke[1],vt=z*Ye-q*ke;if(Math.abs(vt)<1e-9)continue;let lt=((Ke[0]-x)*Ye-(Ke[1]-R)*ke)/vt,rn=((Ke[0]-x)*q-(Ke[1]-R)*z)/vt;if(lt>1e-6&&rn>=0&&rn<=1&&(!j||lt<j.t)){let Et=Ye,Pt=-ke,Bt=Math.hypot(Et,Pt);Et/=Bt,Pt/=Bt;let an=(Ke[0]+He[0])/2-N.x,Ln=(Ke[1]+He[1])/2-N.z;Et*an+Pt*Ln<0&&(Et=-Et,Pt=-Pt),j={t:lt,nx:Et,nz:Pt,s:rn,k:Te}}}if(!j)return null;if(x+=z*j.t,R+=q*j.t,H.push([x,R,j.s,j.k]),Y){let Te=B(z,q,-j.nx,-j.nz,m,1);if(Te)return{ein:H[0],aus:[x,R],d:Te};let Ke=z*j.nx+q*j.nz;z-=2*Ke*j.nx,q-=2*Ke*j.nz}else{let Te=B(z,q,j.nx,j.nz,1,m);if(!Te)return null;z=Te[0],q=Te[1],Y=!0}}return null}let A=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let m=O(c,T(.5));if(!m)continue;let y=Math.atan2(m.d[1],m.d[0]);y>.2&&y<w&&m.ein[2]>.3&&m.ein[2]<.7&&(w=y,A=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:ys.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ue=c=>d((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),te=P.bruch,ae=P.ideen[1]+8e-4,Me={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(ys.worte){let c=ys.worte;c.funke&&(Me.funke=c.funke),c.fest&&c.fest.length&&(Me.fest=c.fest),c.linie&&c.linie.length===8&&(Me.linie=c.linie),c.versteckt&&c.versteckt.length&&(Me.versteckt=c.versteckt.concat(Me.versteckt.slice(0,c.allgemeineDazu||0)))}let re=ys.konzept&&ys.konzept.length===7?ys.konzept:null,ce=7,he=l?.4:.25,Ge=ad&&ad.baue?ad:null,qe=.875,nt=Ge?Ge.weg*100/1400:0,rt=1+nt,yn=c=>c>qe?c+nt:c,xe=c=>c<=qe?c:c<=qe+nt?qe:c-nt,Re=c=>nt?d((c-qe)/nt,0,1):0,_t=c=>/^s3:/.test(c)?qe+parseFloat(c.slice(3))*nt:yn(+c),Se=-22,Tt=[28,45],Gt=60,Ot=Ge?Ge.laenge:0,Yt=Gt+Ot,Ce=-18.5,Xe=-4.6,L=-8.6,Lt=3.6,We=1.1,xt=c=>Lt*(1-.93*f(L,Xe,c)),Fe=Se+.8,bt=Ce-.75,$e=bt+.3,C=2.6,b=8,ee=1.26,ve=l?1.4:1.9,Ue=.55,_e=$e+C+2.45,$=c=>_e+c*ee,Je=8.6,ht=1,Ze=.35,Pe=1.5,Qe=9.4,Ct=1,yt=Qe+(ce-1)*Ct,Mt=c=>Je+(c-3)*ht,fn=c=>Pe*(c-3)*(c-3)/9,Kt=c=>2*Pe*(c-3)/(9*ht),Nn=c=>Qe+c*Ct,k=Math.ceil(Yt/he)+1,ot=Math.ceil((yt+2)/he)+1,de=c=>c/(ce-1),be=[];for(let c=0;c<ce;c++)be.push(O(A,T(de(c))));let je=be[0].ein[0],Ne=[{s:Tt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:ys.leit&&ys.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Tt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:ys.leit&&ys.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ne.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Xt=Ne[1].unten_s+5,En=Ne.slice(),Qn=Ge?{s:Xt+(Ge.zone[0]+Ge.zone[1])/2,b:Ge.breite,h:Ge.zone[1]-Ge.zone[0],oben_s:Xt+Ge.zone[0],unten_s:Xt+Ge.zone[1],leit:Ge.leit,leitText:ys.station&&ys.station.leitText||""}:null;Qn&&En.push(Qn);let sn=new Float32Array(ce),wi=l?yt+1.05:yt+(re?2.3:.15);function as(c,m,y){let x=En[c];return m!==x.leit?0:c===En.length-1?1-f(x.unten_s+.6,x.unten_s+3,y):1}let to=h(),st=h(),Ti=[0,0,0,0];function Rr(c,m,y){let x=m.d[1]/m.d[0],R=m.aus[1],z=m.aus[0],q=Mt(c),Y=Nn(c),H=2*(z+(q-R)/x)-Y,ne=Math.max(Y-H,.5),j=d((y-H)/ne,0,1);return y<=H?(Ti[0]=R+x*(y-z),Ti[1]=x):y>=Y?(Ti[0]=q,Ti[1]=0):(Ti[0]=R+x*(H-z)+x*(y-H-ne*j*j*j*(1-.5*j)),Ti[1]=x*(1-j*j*(3-2*j))),Ti[2]=j,Ti[3]=fn(c)*f(H,Y+1.5,y),Ti}function Cr(c,m,y,x,R){let z=y[c],q=f(1.5,6,m),Y=(z.aus[0]+z.d[0]*m)*(1-q)+m*q,H=Rr(c,z,Y),ne=H[0],j=H[1],Te=H[2],Ke=H[3],He=c===3?0:Ke/fn(c);x.set(ne,-Y,Ke),R.set(1,j,Kt(c)*He+.42*Math.sin(Math.PI*Te)).normalize();let ke=c<ce-1?c+1:c-1;H=Rr(ke,y[ke],Y);let Ye=Math.max(.012,Math.hypot(H[0]-ne,H[3]-Ke)/Math.sqrt(1+j*j)*.52),vt=Math.min(Ye,Ze)*(1+(c===Ne[0].leit?.78:.55)*sn[c]*f(Qe-1.2,Qe-.2,m)),lt=1-f(.8,1.15,Ye/Ze);for(let Pt=0;Pt<En.length;Pt++){let Bt=En[Pt],an=Pt===En.length-1;if(m<Bt.oben_s-7||!an&&m>Bt.unten_s+6.4)continue;let Ln=f(Bt.oben_s-7,Bt.oben_s-.8,m)*(an?1:1-f(Bt.unten_s+.8,Bt.unten_s+6.4,m)),it=0,un=0;for(let Zn=0;Zn<ce;Zn++){let Ve=1+1.4*as(Pt,Zn,m);it+=Ve,Zn<c&&(un+=Ve)}let en=1+1.4*as(Pt,c,m);to.set(Je+((un+en/2)/it-.5)*Bt.b,-m,-.06),x.lerp(to,Ln),st.set(1,0,0),R.lerp(st,Ln).normalize(),vt+=(en/it*Bt.b/2*1.02-vt)*Ln,lt=Math.max(lt,Ln)}let rn=En[En.length-1].unten_s+.8,Et=d((m-rn)/(Yt-.15-rn),0,1);return Et>0&&(x.x+=(Je-x.x)*Et,x.z*=1-Et,vt=Math.max(.012,vt*(1-Et)*(1+1.8*Et))),[vt,lt]}let cr=new Float32Array(k*ce*4),$s=new Float32Array(k*ce*4),Jr=h(),ur=h(),Pr=be;function hr(c,m){Pr=c;for(let y=0;y<ce;y++)for(let x=0;x<m;x++){let R=Cr(y,x*he,c,Jr,ur),z=(y*k+x)*4;cr[z]=Jr.x,cr[z+1]=Jr.y,cr[z+2]=Jr.z,cr[z+3]=R[0],$s[z]=ur.x,$s[z+1]=ur.y,$s[z+2]=ur.z,$s[z+3]=R[1]}}hr(be,k);function Xo(c){let m=new Ll(c,k,ce,Ns,ar);return m.minFilter=m.magFilter=vs,m.needsUpdate=!0,m}let no=Xo(cr),Ir=Xo($s),ts=!1;function Js(c,m){let[y,x]=Ne,R=Qn,z=1-Math.exp(-m*7),q=[f(wi,wi+.6,c)*(1-f(y.unten_s+2,y.unten_s+4,c)),f(y.unten_s+5.15,y.unten_s+5.75,c)*(1-f(x.unten_s+2,x.unten_s+4,c))];R&&q.push(f(x.unten_s+5.15,x.unten_s+5.75,c)*(1-f(R.unten_s+2,R.unten_s+4,c)));let Y=!1,H=new Float32Array(ce);En.forEach((ne,j)=>{H[ne.leit]=Math.max(H[ne.leit],q[j])}),En.map(ne=>ne.leit).filter((ne,j,Te)=>Te.indexOf(ne)===j).forEach(ne=>{let j=sn[ne]+(H[ne]-sn[ne])*z;Math.abs(H[ne]-j)<.002&&(j=H[ne]),j!==sn[ne]&&(sn[ne]=j,Y=!0)}),fe.uLeitA.value=sn[y.leit],fe.uLeitB.value=sn[x.leit],fe.uLeitC.value=R&&R.leit!==y.leit&&R.leit!==x.leit?sn[R.leit]:0,(Y||!ts)&&(ts=!0,hr(Pr,k),no.needsUpdate=!0,Ir.needsUpdate=!0)}let S=new Qf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),X=window.devicePixelRatio||1,se=Math.min(X,l?1.5:2),ie=Math.min(X,l?1:1.25),V=(function(){let c=[se];[1.5,1.25,1].forEach(x=>{x<c[c.length-1]-.01&&x>=ie-.01&&c.push(x)});let m=c.map(x=>({pr:x,schein:1,menge:1})),y=c[c.length-1];return m.push({pr:y,schein:.62,menge:1},{pr:y,schein:.62,menge:.55}),m})(),ze=1;S.setPixelRatio(V[0].pr),S.setClearColor(0,1);let Oe=new Po,Ee=new gs(45,1,.05,300),fe={uFront:{value:Se},uZeit:{value:0},uMaus:{value:new De(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:no},tB:{value:Ir},uWelle0:{value:new Vn(0,0,0,-99)},uWelle1:{value:new Vn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Vn(0,22,0,0)},uStrahlL:{value:new Vn(0,0,0,0)},uRingL:{value:new Vn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Dt=(c,m)=>{let y={};return c.forEach(x=>{y[x]=fe[x]}),Object.assign(y,m||{})},mt={blending:rr,depthWrite:!1,depthTest:!1,transparent:!0},gt=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,on=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,dn=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Xn=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,qn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${k}.0; const float NB = ${ce}.0; const float DS = ${he.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ne[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ne[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Qn?Qn.leit:99}.0))) * uLeitC) * smoothstep(${(Qe-1.2).toFixed(2)}, ${(Qe-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Qe-1.2).toFixed(2)}, ${(Qe-.2).toFixed(2)}, s); }`;(function(){let c=ce*k*2,m=new Float32Array(c),y=new Float32Array(c),x=new Float32Array(c),R=[];for(let Et=0,Pt=0;Et<ce;Et++)for(let Bt=0;Bt<k;Bt++)for(let an=0;an<2;an++,Pt++)m[Pt]=Bt*he,y[Pt]=an?1:-1,x[Pt]=Et;for(let Et=0;Et<ce;Et++)for(let Pt=0;Pt<k-1;Pt++){let Bt=(Et*k+Pt)*2;R.push(Bt,Bt+1,Bt+2,Bt+1,Bt+3,Bt+2)}let z=new vn;z.setAttribute("position",new It(new Float32Array(c*3),3)),z.setAttribute("aS",new It(m,1)),z.setAttribute("aU",new It(y,1)),z.setAttribute("aI",new It(x,1)),z.setIndex(R);let q=new cn(z,new tn(Object.assign({side:Ei,uniforms:Dt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:gt+on+qn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:gt+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},mt)));q.frustumCulled=!1,q.renderOrder=3,Oe.add(q),fe.bandHell=q.material.uniforms.uHell;let Y=l?900:2600,H=Y*2,ne=new Float32Array(H),j=new Float32Array(H),Te=new Float32Array(H),Ke=new Float32Array(H),He=new Float32Array(H),ke=new Float32Array(H);for(let Et=0;Et<Y;Et++){let Pt=Math.floor(_()*ce),Bt=_()*Yt,an=(_()*2-1)*.95,Ln=1.6+_()*3.4,it=_()*100;for(let un=0;un<2;un++){let en=Et*2+un;ne[en]=Pt,j[en]=Bt,Te[en]=an,Ke[en]=Ln,He[en]=it,ke[en]=un}}let Ye=new vn;Ye.setAttribute("position",new It(new Float32Array(H*3),3)),[["aI",ne],["aS0",j],["aU",Te],["aV",Ke],["aK",He],["aEnde",ke]].forEach(Et=>Ye.setAttribute(Et[0],new It(Et[1],1)));let vt=Et=>new tn(Object.assign({uniforms:Dt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:gt+on+qn+dn+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Yt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Et?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Et?Xn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},mt)),lt=new qs(Ye,vt(!1)),rn=new Za(Ye,vt(!0));lt.frustumCulled=rn.frustumCulled=!1,lt.renderOrder=rn.renderOrder=4,Oe.add(lt,rn),fe.flussGroesse=rn.material.uniforms.uGroesse})();let $t=(function(){let c=l?240:420,m=c*2,y=new Float32Array(m),x=new Float32Array(m),R=[],z=$e-.3,q=je+.02;for(let j=0;j<c;j++)for(let Te=0;Te<2;Te++)y[j*2+Te]=z+(q-z)*j/(c-1),x[j*2+Te]=Te?1:-1;for(let j=0;j<c-1;j++){let Te=j*2;R.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}let Y=new vn;Y.setAttribute("position",new It(new Float32Array(m*3),3)),Y.setAttribute("aS",new It(y,1)),Y.setAttribute("aSeite",new It(x,1)),Y.setIndex(R);let H=[];for(let j=0;j<b;j++)H.push(new Vn(99,0,99,0));let ne=new cn(Y,new tn(Object.assign({side:Ei,uniforms:Dt(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:H}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:gt+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${b}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${b}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${($e-.06).toFixed(3)}, ${($e+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},mt)));return ne.frustumCulled=!1,ne.renderOrder=6,ne.visible=!1,Oe.add(ne),ne})(),wt=.46,Yn=h(1,0,0),xn=h(0,Math.sin(wt),-Math.cos(wt)),ns=h(0,Math.cos(wt),Math.sin(wt)),Ai=l?.7:1.02,Bi=.085,Mi=new cn(new es(2*Ai+1.8,2*Ai+1.8),new tn(Object.assign({side:Ei,uniforms:{uZeit:fe.uZeit,uR:{value:Ai},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ai+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:gt+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},mt)));Mi.rotation.x=-Math.PI/2+wt,Mi.renderOrder=5,Mi.frustumCulled=!1,Mi.visible=!1,Oe.add(Mi);let Mn=new cn(new es(1,1),new tn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mt)));Mn.renderOrder=11,Mn.frustumCulled=!1,Mn.visible=!1,Oe.add(Mn);let ei=new cn(new es(16,16),new tn(Object.assign({side:Ei,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},mt)));ei.rotation.x=-Math.PI/2+wt,ei.renderOrder=8,ei.frustumCulled=!1,ei.visible=!1,Oe.add(ei);let ai=Me.linie.map((c,m)=>({text:c,j:m,seite:m%2?-1:1,p:[h(),h(),h(),h()],z:new Vn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),zi=(function(){let c=l?56:90,m=b*c*2,y=new Float32Array(m),x=new Float32Array(m),R=new Float32Array(m),z=[];for(let ne=0,j=0;ne<b;ne++)for(let Te=0;Te<c;Te++)for(let Ke=0;Ke<2;Ke++,j++)y[j]=ne,x[j]=Te/(c-1),R[j]=Ke?1:-1;for(let ne=0;ne<b;ne++)for(let j=0;j<c-1;j++){let Te=(ne*c+j)*2;z.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}let q=new vn;q.setAttribute("position",new It(new Float32Array(m*3),3)),q.setAttribute("aJ",new It(y,1)),q.setAttribute("aT",new It(x,1)),q.setAttribute("aSeite",new It(R,1)),q.setIndex(z);let Y=ne=>ai.map(j=>j.p[ne]),H=new cn(q,new tn(Object.assign({side:Ei,uniforms:Dt(["uFront","uZeit"],{uP0:{value:Y(0)},uP1:{value:Y(1)},uP2:{value:Y(2)},uP3:{value:Y(3)},uZ:{value:ai.map(ne=>ne.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${b}]; uniform vec3 uP1[${b}]; uniform vec3 uP2[${b}]; uniform vec3 uP3[${b}]; uniform vec4 uZ[${b}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:gt+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},mt)));return H.frustumCulled=!1,H.renderOrder=6,H.visible=!1,Oe.add(H),H})();function Ri(c,m,y){let x=1-m,[R,z,q,Y]=c.p;return y.set(x*x*x*R.x+3*x*x*m*z.x+3*x*m*m*q.x+m*m*m*Y.x,x*x*x*R.y+3*x*x*m*z.y+3*x*m*m*q.y+m*m*m*Y.y,x*x*x*R.z+3*x*x*m*z.z+3*x*m*m*q.z+m*m*m*Y.z)}function io(c){ai.forEach(function(m,y){let x=$(y),R=(c?.98:1.5)+(c?.1:.2)*(y*7%3)/2,z=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][y]*(c?.45:1),q=(c?1.75:2.05)+.14*(y*5%3),[Y,H,ne,j]=m.p;j.set(0,-(x-Ue),0),Y.set(m.seite*R,j.y+q,z),H.set(Y.x*.42,Y.y-.22,Y.z*.42),ne.copy(j),ne.y+=.95})}let os=G();os.visible=!1;let so=l?8:16,is=14,fr=(function(){let c=so*(is+1)*2,m=new Float32Array(c*3),y=new Float32Array(c*3),x=new Float32Array(c),R=new Float32Array(c),z=new Float32Array(c),q=new Float32Array(c),Y=[];for(let Te=0;Te<so;Te++)for(let Ke=0;Ke<=is;Ke++)for(let He=0;He<2;He++){let ke=(Te*(is+1)+Ke)*2+He;x[ke]=He?1:-1,R[ke]=Ke/is}for(let Te=0;Te<so;Te++)for(let Ke=0;Ke<is;Ke++){let He=(Te*(is+1)+Ke)*2;Y.push(He,He+1,He+2,He+1,He+3,He+2)}let H=new vn;H.setAttribute("position",new It(m,3).setUsage(or)),H.setAttribute("aTan",new It(y,3).setUsage(or)),H.setAttribute("aSeite",new It(x,1)),H.setAttribute("aK",new It(R,1)),H.setAttribute("aA",new It(z,1).setUsage(or)),H.setAttribute("aB",new It(q,1).setUsage(or)),H.setIndex(Y);let ne=new cn(H,new tn(Object.assign({side:Ei,uniforms:Dt(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},mt)));ne.frustumCulled=!1,ne.renderOrder=7,ne.visible=!1,Oe.add(ne);let j=[];for(let Te=so-1;Te>=0;Te--)j.push(Te);return{m:ne,g:H,pos:m,tan:y,aa:z,bb:q,frei:j}})();function xu(){return fr.frei.length?fr.frei.pop():-1}function Yl(c){c.schweif>=0&&(fr.frei.push(c.schweif),c.schweif=-1)}let ro=[-1,-.9,1.5,1.6],bi=l?88:156,ut=[],bs=new vn,Qr=new Float32Array(bi*6),jr=new Float32Array(bi*2),ea=new Float32Array(bi*2),Kl=new Float32Array(bi*2),$l=new Float32Array(bi*2);(function(){let c=Me.ideen,m=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],y=[.24,.36,.48,.9],x=0,R=0;for(let q=0;q<bi;q++){let Y=(q+_()*.8)/bi,H=!1,ne=Y<.55?.26+.58*Y/.55:.84+.145*(Y-.55)/.45,j,Te,Ke;if(H)j=m[q][0],Te=m[q][1],Ke=m[q][2];else{let un=_()*p,en=(.55+.45*_())*(.85+.75*ne);j=Math.cos(un)*en*(l?1:1.3),Te=Math.sin(un)*en*(l?1.5:1),Te<.12&&(Te=.12+(.12-Te)*.7),Ke=M()*1}let He=ne-.25*_()*_(),ke=_()*p,Ye=Math.acos(_()*2-1),vt=(l?1.3:1.75)+Math.pow(_(),.8)*(l?1.25:2.15),lt=h(Math.sin(Ye)*Math.cos(ke)*vt*(l?.85:1.25),Math.cos(Ye)*vt,Math.sin(Ye)*Math.sin(ke)*vt);lt.y<0?lt.y*=.4:l&&(lt.y*=1.4);let rn="",Et=ne>.84?.1+.04*_():.14+.04*_(),Pt=_()*100,Bt=_(),an=Math.pow(_(),2.6),Ln=.62+.45*Bt+1*an,it=.42+1.9*an;ut.push({g:ne,auf:Math.max(0,ne-He),reise:Et,ab:h(j,Te,Ke),heim:h(),weit:lt,k:Pt,gr:Ln,hell:it,text:rn,versteckt:!H,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Kl[q*2+1]=1}ut.forEach(function(q){let Y=q.k*.6180339%1;q.geb=d(Math.min(.74*Y,.06+1.5*(q.g-q.reise)-.1),0,.74)}),bs.setAttribute("position",new It(Qr,3).setUsage(or)),bs.setAttribute("aA",new It(jr,1).setUsage(or)),bs.setAttribute("aG",new It(ea,1)),bs.setAttribute("aEnde",new It(Kl,1)),bs.setAttribute("aS",new It($l,1).setUsage(or));for(let q=0;q<bi;q++)ea[q*2]=ea[q*2+1]=ut[q].gr;let z=new Float32Array(bi*2);for(let q=0;q<bi;q++)z[q*2]=z[q*2+1]=ut[q].k;bs.setAttribute("aK",new It(z,1))})();let qo=(function(){let c=x=>new tn(Object.assign({uniforms:Dt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:gt+on+dn+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${x?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${x?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:x?Xn+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},mt)),m=new Za(bs,c(!0)),y=new qs(bs,c(!1));return m.frustumCulled=y.frustumCulled=!1,m.renderOrder=y.renderOrder=7,Oe.add(m,y),fe.ideenGroesse=m.material.uniforms.uGroesse,{punkte:m,striche:y}})(),ta=(function(){let c=l?3200:8200,m=new Float32Array(c*3),y=new Float32Array(c),x=new Float32Array(c),R=new Float32Array(c);for(let j=0;j<c;j++){let Te=Se-12+_()*(Yt-Se+26),Ke=Te<3,He=(Ke?5.2:5)+Math.pow(_(),.65)*17,ke=_()*p;Ke&&Math.sin(ke)*He>1.2&&(ke=-ke),m.set([Math.cos(ke)*He+Je*f(1,9,Te),-Te,Math.sin(ke)*He],j*3),y[j]=_()*100,x[j]=(.2+_()*.42)*(1+1.6*f(0,Yt,Te)),R[j]=Te<0?0:f(0,20,Te)*(_()<.55?1:0)}let z=new vn;z.setAttribute("position",new It(m,3)),z.setAttribute("aK",new It(y,1)),z.setAttribute("aH",new It(x,1)),z.setAttribute("aF",new It(R,1));let q={value:1},Y=()=>{let j=new Za(z,new tn(Object.assign({uniforms:Dt(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:gt+on+dn+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Xn+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},mt)));return j.frustumCulled=!1,j.renderOrder=1,Oe.add(j),j},H=Y(),ne=Y();return ne.visible=!1,fe.leereGroesse=q,{a:H,b:ne}})(),dr=(function(){let c=l?1300:3400,m=l?8:20,y=l?260:620,x=c+m+y,R=new Float32Array(x*3),z=new Float32Array(x),q=new Float32Array(x),Y=new Float32Array(x);for(let He=0;He<c;He++){let ke=_()<.2,Ye=ke?Se-5+_()*($e+5-Se+5):Se-3+_()*(je+.5-Se+3),vt=ke?3.8+_()*5.4:.3+3.3*_(),lt=_()*p,rn=Math.cos(lt)*vt,Et=Math.sin(lt)*vt;Et>.8&&Math.abs(rn)<2.4&&(Et=-Et),R.set([rn,-Ye,Et],He*3),z[He]=_()*100,q[He]=.35+.9*Math.pow(_(),2.2)}{let He=(Ye,vt)=>{let lt=Math.sin(Ye*12.9898+vt*78.233)*43758.5453;return lt-Math.floor(lt)},ke=(Fe+bt)/2;for(let Ye=0;Ye<m;Ye++){let vt=c+Ye,lt=He(Ye,1)*2-1,rn=He(Ye,2)*p,Et=Math.sqrt(1-lt*lt),Pt=4.3+1.2*He(Ye,3),Bt=Et*Math.cos(rn),an=Et*Math.sin(rn)*.8,Ln=lt;Ln>.55&&(Ln=-Ln),R.set([Bt*Pt,-ke+an*Pt,Ln*Pt],vt*3),z[vt]=He(Ye,4)*100,q[vt]=4+3*He(Ye,5)}for(let Ye=0;Ye<y;Ye++){let vt=c+m+Ye,lt=He(Ye,6)*p,rn=(He(Ye,7)<.7?.17:.5)*Math.sqrt(He(Ye,8)),Et=$e+.2+He(Ye,9)*(je+.1-$e-.2);R.set([Math.cos(lt)*rn,-Et,Math.sin(lt)*rn],vt*3),z[vt]=He(Ye,10)*100,q[vt]=1,Y[vt]=1}}let H=new vn;H.setAttribute("position",new It(R,3)),H.setAttribute("aK",new It(z,1)),H.setAttribute("aH",new It(q,1)),H.setAttribute("aT",new It(Y,1));let ne={value:1},j=()=>{let He=new Za(H,new tn(Object.assign({uniforms:Dt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ne,uHell:{value:1}}),vertexShader:gt+on+dn+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(wt).toFixed(4)}, ${Math.sin(wt).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Xn+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},mt)));return He.frustumCulled=!1,He.renderOrder=2,Oe.add(He),He},Te=j(),Ke=j();return Ke.visible=!1,fe.staubGroesse=ne,{a:Te,b:Ke}})(),I=new cn(new _a(150,40,20),new tn({side:Fi,depthWrite:!1,depthTest:!1,blending:rr,transparent:!0,uniforms:Dt(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:gt+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));I.renderOrder=0,I.frustumCulled=!1,Oe.add(I);function G(){let c=new cn(new es(1,1),new tn(Object.assign({uniforms:{uZeit:fe.uZeit,uSp:fe.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new De(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:gt+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mt)));return c.frustumCulled=!1,c.renderOrder=9,Oe.add(c),c}function ye(c,m,y,x,R){let z=c.material.uniforms,q=2*(x*3.2+36);z.uKern.value=y,z.uHof.value=x,z.uPx.value=q,c.position.copy(m),c.scale.setScalar(q*R)}let we=G(),Be=G(),St=h(Je,-Yt,0),ft=1,Jn=new Zs;Jn.position.set(N.z,-N.x,0);let ti=D(A).map(c=>new De(c[1]-N.z,-(c[0]-N.x))),An=(function(){let c=new Tr(ti),m=new xa(c,{depth:2*ft-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return m.translate(0,0,-ft+.07),m.computeVertexNormals(),m})(),oi=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,qi=new Ui(4,4,{type:xs,depthBuffer:!1}),li=new tn({transparent:!0,depthWrite:!1,depthTest:!1,side:Er,uniforms:{tHinter:{value:qi.texture},uAufl:{value:new De(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new F},uZeit:fe.uZeit,uSp:fe.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:gt+oi+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Cs=new tn(Object.assign({side:Fi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:oi+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},mt)),Zi=new cn(An,li),pr=new cn(An,Cs);Zi.renderOrder=12,pr.renderOrder=8;let Qs=(function(){let c=[],m=[],y=[];for(let Y=0;Y<3;Y++){let H=ti[Y],ne=ti[(Y+1)%3];y.push([H.x,H.y,ft,ne.x,ne.y,ft])}for(let Y=0;Y<3;Y++){let H=ti[Y];y.push([H.x,H.y,ft,H.x,H.y,-ft])}for(let Y=0;Y<3;Y++){let H=ti[Y],ne=ti[(Y+1)%3];y.push([H.x,H.y,-ft,ne.x,ne.y,-ft])}let x=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],R=[.18,.36,.54,.7,.7,.7,.82,.91,1];y.forEach((Y,H)=>{let ne=H<3?x[H]:H<6?.54:[.7,.8,.9][H-6],j=H<3?R[H]:H<6?.7:[.8,.9,1][H-6];c.push(...Y),m.push(ne,j)});let z=new vn;z.setAttribute("position",new gn(c,3)),z.setAttribute("aL",new gn(m,1));let q=new qs(z,new tn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},mt)));return q.renderOrder=13,q})();Jn.add(pr,Zi,Qs),Oe.add(Jn);let Bs=new vn,Lr=new Float32Array((ce+1)*2*3),Zo=new Float32Array((ce+1)*2*3),Jl=new Float32Array((ce+1)*2),Ea=new Nt;{let c=[];for(let m=0;m<ce;m++){let y=m*2;c.push(y,y+1,y+2,y+1,y+3,y+2)}Bs.setIndex(c);for(let m=0;m<=ce;m++)g((m-.5)/(ce-1),Ea).lerp(U,.35),Zo.set([1,.97,.92],m*6),Zo.set([Ea.r,Ea.g,Ea.b],m*6+3),Jl[m*2]=0,Jl[m*2+1]=1}Bs.setAttribute("position",new It(Lr,3).setUsage(or)),Bs.setAttribute("color",new It(Zo,3)),Bs.setAttribute("aD",new It(Jl,1));let js=new cn(Bs,new tn(Object.assign({side:Ei,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:fe.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},mt)));js.frustumCulled=!1,js.renderOrder=10,Oe.add(js);function Ql(c){for(let y=0;y<=ce;y++){let x=c[Math.min(y,ce-1)],R=c[Math.max(y-1,0)],z=(y/ce-.5)*2*.07;Lr.set([x.ein[1]+z,-x.ein[0],0],y*6);let q=(x.aus[1]+R.aus[1])/2,Y=-(x.aus[0]+R.aus[0])/2,H=y===0?x.aus[1]-(c[1].aus[1]-x.aus[1])*.5:y===ce?R.aus[1]+(R.aus[1]-c[ce-2].aus[1])*.5:q,ne=y===0?-x.aus[0]+(c[1].aus[0]-x.aus[0])*.5:y===ce?-R.aus[0]-(R.aus[0]-c[ce-2].aus[0])*.5:Y;Lr.set([H,ne,0],y*6+3)}Bs.attributes.position.needsUpdate=!0}Ql(be),li.uniforms.uEin.value.set(be[0].ein[1],-be[0].ein[0],0);let Dr=h((be[0].aus[1]+be[ce-1].aus[1])/2,-(be[0].aus[0]+be[ce-1].aus[0])/2,0),zs=new cn(new es(15,15),new tn(Object.assign({uniforms:{uZeit:fe.uZeit,uSp:fe.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:gt+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},mt)));zs.position.copy(Dr),zs.frustumCulled=!1,zs.renderOrder=14,Oe.add(zs);let Os=new cn(new es(56,56),new tn(Object.assign({side:Ei,uniforms:{uSp:fe.uSp,uZeit:fe.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:gt+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},mt)));Os.position.copy(Dr),Os.frustumCulled=!1,Os.renderOrder=14,Oe.add(Os);let Yo=[Zi,zs,Os];function On(c){let m=[];for(let y=0;y<ce;y++)m.push(O(c,T(de(y)))||be[y]);hr(m,ot),no.needsUpdate=!0,Ir.needsUpdate=!0,Ql(m)}let bn=new tu,Ci=null;function Ps(){return Ci||(Ci=new Promise(function(c){try{let m=navigator.userAgent,y=/^((?!chrome|android).)*safari/i.test(m),x=y?+(m.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||y&&x<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(R){let z=document.createElement("canvas");z.width=1,z.height=2;let q=z.getContext("2d");q.drawImage(R,0,0);let Y=q.getImageData(0,0,1,1).data;c(Y[2]>200&&Y[0]<50)},function(){c(!1)})}catch{c(!1)}}),Ci)}function Ss(c,m){let y=new Hi;y.colorSpace=hi,y.anisotropy=4;let x=function(){let q=function(){try{S.initTexture(y)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},R=function(){bn.load(c,function(q){y.image=q.image,y.flipY=!0,y.needsUpdate=!0,x()})},z=function(){Ps().then(function(q){if(!q){R();return}fetch(c).then(function(Y){if(!Y.ok)throw new Error(Y.status);return Y.blob()}).then(function(Y){return createImageBitmap(Y,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(Y){y.image=Y,y.flipY=!1,y.needsUpdate=!0,x()}).catch(R)})};return m>0?setTimeout(z,m):z(),y}let Ur=new Ll(new Uint8Array([6,7,10,255]),1,1);Ur.needsUpdate=!0,Ne.forEach(function(c){let m=new Zs;m.position.set(Je,-c.s,0),Oe.add(m);let y=new cn(new es(c.b,c.h),new tn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Qh,blendSrc:jh,blendDst:Al,uniforms:{uBild:{value:Ur},uBild2:{value:Ur},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:fe.uZeit,uSp:fe.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:gt+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));y.renderOrder=15,y.frustumCulled=!1;let x=new cn(new es(c.b+5,c.h+5),new tn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new De(c.b/(c.b+5),c.h/(c.h+5))},uZeit:fe.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},mt)));x.position.z=-.08,x.renderOrder=2,x.frustumCulled=!1,m.add(x,y);let R=new cn(Os.geometry,Os.material.clone());R.position.z=-.12,R.renderOrder=14,R.frustumCulled=!1,R.visible=!1,m.add(R),c.ring=R,c.moment=-99,c.gruppe=m,c.flaeche=y.material.uniforms,c.schein=x.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let wa=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),ls=[],na=0,Fr=0,Ko=Ss(wa[0]);Ne[0].flaeche.uBild.value=Ko;let Nr=Ss("/assets/img/ref-golf-film.webp");Ne[1].flaeche.uBild.value=Nr;let Si=null,Is=null;function _u(){Si||(Si=document.createElement("video"),Si.muted=!0,Si.loop=!0,Si.playsInline=!0,Si.setAttribute("playsinline",""),Si.preload="auto",Si.src="/assets/img/ref-golf-film.mp4",Si.addEventListener("playing",function(){Is||(Is=new Oc(Si),Is.colorSpace=hi,Ne[1].flaeche.uBild2.value=Is)}))}let Pv=new Ui(4,4,{type:xs,samples:l?0:4}),ao=new nd(S,Pv);ao.addPass(new id(Oe,Ee));let Ls=new Zl(new De(256,256),.5,.6,.78);ao.addPass(Ls),(function(){let c=[1.36,2.45,3.53,4.6,5.7];Ls.separableBlurMaterials.forEach(m=>m.dispose()),Ls.separableBlurMaterials=c.map(function(m){let y=Math.ceil(m*3)+1,x=Ls.getSeperableBlurMaterial(y),R=[];for(let z=0;z<y;z++)R.push(Math.exp(-.5*z*z/(m*m)));return x.uniforms.gaussianCoefficients.value=R,x}),Ls.threshold=.6,Ls.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=Ls.compositeMaterial;Ls.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new De(1,1))};let m=(R,z)=>`bik(blurTexture${R}, vUv, uTexel[${z}])`,y=R=>`texture2D(blurTexture${R}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${y(1)} + bloomFactors[1] * ${l?y(2):m(2,1)} + bloomFactors[2] * ${m(3,2)}
        + bloomFactors[3] * ${m(4,3)} + bloomFactors[4] * ${m(5,4)}); }`,c.needsUpdate=!0;let x=Ls.setSize.bind(Ls);Ls.setSize=function(R,z){x(Math.max(8,Math.round(R*ze)),Math.max(8,Math.round(z*ze))),Ls.renderTargetsVertical.forEach((q,Y)=>{c.uniforms.uTexel.value[Y].set(1/q.width,1/q.height)})}})(),S.toneMapping=Ol,S.toneMappingExposure=1,ao.addPass(new sd);let yu=new ql({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});ao.addPass(yu);function Iv(c){let m=c==="p",y=m?4:8,x=null,R,z,q,Y,H,ne,j,Te,Ke,He,ke,Ye=[],vt=!1,lt=!1,rn=!1,Et=0,Pt=0;try{vt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Bt=m?.8:.5,an=()=>vt||rn?0:Bt*(1-.8*Et)*(1-.85*Pt),Ln=oe=>440*Math.pow(2,(oe-69)/12),it=0,un=0,en=0,Zn=0,Ve=0,Wt=0,qt=0,Dn=0,Un=0;function zt(oe,Ie){let Le=Math.floor(x.sampleRate*oe),dt=x.createBuffer(2,Le,x.sampleRate);for(let Ut=0;Ut<2;Ut++){let Ht=dt.getChannelData(Ut);for(let Pn=0;Pn<Le;Pn++)Ht[Pn]=(Math.random()*2-1)*(Ie?Math.pow(1-Pn/Le,Ie):1)}return dt}let ci={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},ni=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],$i=["F","C","Dm","Bb"],di={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Ji=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],fo=60/76/4,Jt=0,wn=0,xi="Dm",ss=!0,Ts=0,Hs=0,Ii=0,_r=[],Gr=[38,45,50,52,57,62,64,69],Qt=[38,45,50,54,57,62,64,69],Gn=[38,45,50,54,57,62,66,69],Bn=[33,45,52,57,61,64,69,73],Wn=[Gn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Bn],Fn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ge=0,Ft=0,ui=0,Rn=2.5,pi=-1,Cn=0,_n=0,ii=0,rs=0,Qi=0,_i=0,nn=m?ci.Dm.pad:Gr;function si(){let oe=window.AudioContext||window.webkitAudioContext;if(!oe)return!1;x=(function(){try{return new oe(l?{latencyHint:"playback"}:{})}catch{return new oe}})(),R=x.createGain(),R.gain.value=0;let Ie=x.createDynamicsCompressor();Ie.threshold.value=-16,Ie.ratio.value=4,Ie.attack.value=.01,Ie.release.value=.3,q=x.createAnalyser(),q.fftSize=1024,R.connect(Ie),Ie.connect(q),q.connect(x.destination),z=x.createConvolver(),z.buffer=zt(4.2,2.4);let Le=x.createGain();Le.gain.value=.55,z.connect(Le),Le.connect(R),H=x.createBiquadFilter(),H.type="lowpass",H.frequency.value=220,H.Q.value=.4,H.connect(R),H.connect(z),Y=x.createGain(),Y.gain.value=1,Y.connect(H),ne=x.createOscillator(),ne.frequency.value=5,j=x.createGain(),j.gain.value=0,ne.connect(j),j.connect(Y.gain),ne.start();for(let Ht=0;Ht<y;Ht++){let Pn=x.createGain();Pn.gain.value=0,Pn.connect(Y);let Kn=[-6,7].map(function(ds){let yi=x.createOscillator();return yi.type="sawtooth",yi.frequency.value=Ln(nn[Ht]),yi.detune.value=ds+(Ht-y/2)*1.3,yi.connect(Pn),yi.start(),yi}),fs=x.createOscillator(),Li=x.createGain();fs.frequency.value=.05+Ht*.021,Li.gain.value=.008,fs.connect(Li),Li.connect(Pn.gain),fs.start(),Ye.push({g:Pn,os:Kn})}ke=zt(2,0);let dt=x.createBufferSource();dt.buffer=ke,dt.loop=!0,Ke=x.createBiquadFilter(),Ke.type="bandpass",Ke.frequency.value=500,Ke.Q.value=.7,Te=x.createGain(),Te.gain.value=0,dt.connect(Ke),Ke.connect(Te),Te.connect(R),Te.connect(z);let Ut=x.createBiquadFilter();return Ut.type="highpass",Ut.frequency.value=4200,He=x.createGain(),He.gain.value=0,dt.connect(Ut),Ut.connect(He),He.connect(R),He.connect(z),dt.start(),!0}function Rt(oe,Ie,Le){nn=oe,Ye.forEach((dt,Ut)=>dt.os.forEach(Ht=>Ht.frequency.setTargetAtTime(Ln(oe[Ut]),Le,Ie)))}function J(oe,Ie,Le){Ye.forEach((dt,Ut)=>dt.g.gain.setTargetAtTime(oe[Ut]||0,Le,Ie))}function me(oe,Ie,Le,dt,Ut,Ht,Pn){if(!lt||vt||!(Ie>0))return;let Kn=Math.max(x.currentTime,Le||0),fs=Ln(oe),Li=dt||1.6,ds=Ut||.006,yi=x.createGain();yi.gain.setValueAtTime(1e-4,Kn),yi.gain.exponentialRampToValueAtTime(Ie,Kn+ds),yi.gain.exponentialRampToValueAtTime(1e-4,Kn+ds+Li);let Na=x.createBiquadFilter();Na.type="lowpass",Na.frequency.value=Math.min(9e3,fs*(Ht||4)),Na.Q.value=.3,Na.connect(yi);let po=x.createOscillator();po.type=Pn||"triangle",po.frequency.value=fs,po.connect(Na);let mo=x.createOscillator(),go=x.createGain();mo.type="sine",mo.frequency.value=fs*2,go.gain.value=.16,mo.connect(go),go.connect(Na);let ol=yi;if(x.createStereoPanner){let W=x.createStereoPanner();W.pan.value=Math.random()-.5,yi.connect(W),ol=W}let K=x.createGain();K.gain.value=.55,ol.connect(K),K.connect(R),ol.connect(z),po.start(Kn),mo.start(Kn),po.stop(Kn+ds+Li+.1),mo.stop(Kn+ds+Li+.1)}function et(oe,Ie,Le,dt){if(!lt||vt||!(Ie>0))return;let Ut=Math.max(x.currentTime,Le||0),Ht=x.createOscillator(),Pn=x.createGain();Ht.type="sine",Ht.frequency.value=Ln(oe),Pn.gain.setValueAtTime(1e-4,Ut),Pn.gain.exponentialRampToValueAtTime(Ie,Ut+.012),Pn.gain.exponentialRampToValueAtTime(1e-4,Ut+dt),Ht.connect(Pn),Pn.connect(R),Ht.start(Ut),Ht.stop(Ut+dt+.1)}function Zt(oe,Ie,Le,dt,Ut,Ht,Pn){if(!lt||vt||!(oe>0))return;let Kn=Math.max(x.currentTime,Ie||0),fs=Pn||.01,Li=x.createBufferSource(),ds=x.createBiquadFilter(),yi=x.createGain();Li.buffer=ke,Li.loop=!0,ds.type=dt,ds.frequency.value=Ut,ds.Q.value=Ht||.7,yi.gain.setValueAtTime(1e-4,Kn),yi.gain.exponentialRampToValueAtTime(oe,Kn+fs),yi.gain.exponentialRampToValueAtTime(1e-4,Kn+fs+Le),Li.connect(ds),ds.connect(yi),yi.connect(R),yi.connect(z),Li.start(Kn),Li.stop(Kn+fs+Le+.1)}function kn(){if(vt||!x&&!si())return!1;if(x.state==="suspended"&&x.resume(),!lt){lt=!0,R.gain.setTargetAtTime(an(),x.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function hs(){return it<=1?"Dm":it===2?"As":it===3?ni[en]:it===4?"Cs":$i[Math.floor(Math.max(0,Ii-1)/2)%4]}function Wr(oe){let Ie=wn%16;Ie===0&&it===5&&Ii++;let Le=hs();(Le!==xi||ss)&&(xi=Le,ss=!1,Rt(ci[xi].pad,.012,oe));let dt=ci[xi],Ut=1-Wt;if(_r.length){let Ht=_r.shift();me(Ht[0],Ht[1],oe,Ht[2]),Ht[3]&&me(Ht[3],Ht[1]*.5,oe+fo,Ht[2])}else if(Ts>0&&it<=2){Ts--;let Ht=d(Math.floor(un*Ji.length)+[0,1,0,2][Hs++%4]-1,0,Ji.length-1);me(Ji[Ht],.05+.04*un,oe,1.1)}if(it===0)Ie%8===0&&Math.random()<.5&&me(dt.toene[Math.floor(Math.random()*4)],.04,oe,2.6);else if(it===1)Ie%8===0&&!Ts&&Math.random()<.5&&me(dt.toene[Math.floor(Math.random()*3)]-12,.04,oe,2.4);else if(it===2)Ie%4===0&&me(Ie%8?69:57,.03+.05*Ve,oe,.9),Ie%8===0&&et(33,.08+.1*Ve,oe,.8);else if(it===3||it===4){(Ie===0||Ie===8)&&et(dt.pad[0]<34?dt.pad[0]+12:dt.pad[0],.12+.012*en,oe,1.4);let Ht=it===4&&Zn>.5&&qt>.2;if(qt>.06?Ht||Ie%2===0:Ie%4===0&&Math.random()<.6){let Pn=Hs++;me(dt.toene[[0,1,2,3,2,1][Pn%6]]+(it===4&&Pn%12>5?12:0),(.028+.03*qt)*(1+.5*Zn),oe,1)}it===4&&Ie%4===0&&et(36,.05+.12*Zn,oe,.5)}else{(Ie===0||Ie===8||Ie===14)&&et(dt.pad[0]+12,(Ie===14?.1:.16)*(.4+.6*Ut),oe,1.3),(Ie===0||Ie===8)&&qt>.05&&et(31,.16*Math.min(1,qt*2)*Ut,oe,.22);let Ht=Hs++;if((qt>.06?Ie%2===0:Ie%4===0)&&me(dt.toene[[0,2,1,3,2,1,3,2][Ht%8]]+(Ht%16>7?12:0),(.022+.03*qt)*(.3+.7*Ut),oe,1.1),Ie===0||Ie===8){let Pn=di[xi];Pn&&me(Pn[Math.max(0,Ii-1)%2*2+(Ie?1:0)],.05*(.5+.5*Ut),oe,2.6,.03,3)}}wn++}function yr(oe,Ie){if(Dn+=oe,Dn>.15){Dn=0;let Le=it===0?240:it===1?240+420*un:it===2?700+500*Ve:it===3?900+150*en:it===4?2100+1500*Zn:500+2900*(1-.75*Wt),dt=it<=1?.6+.3*un:it===2?.95:it===3?.8+.04*en:it===4?1.1+.2*Zn:1.15-.45*Wt;H.frequency.setTargetAtTime(Le+2400*Un,Ie,.4),J([.1,.085,.075,.065].map(Ut=>Ut*dt),.6,Ie)}for(Jt<Ie-.5&&(Jt=Ie+.02);Jt<Ie+.14;)Wr(Jt),Jt+=fo}function Fa(oe,Ie){let Le=it===4?f(.93,1,Zn):0;if(_i-=oe,it===5){if(ii+=_n,ii>1e3&&_i<=0){ii=0,ge=(ge+1)%Wn.length;let Ut=1-.7*Wt;et(Wn[ge][0]+12,.12*Ut,Ie,1.8),me(Wn[ge][7]+12,.04*Ut,Ie,3,.08,3),Un=Math.max(Un,.25*Ut)}}else ii=0;it===5||it===3?(rs+=_n,rs>130&&(rs=0,me(nn[2+[0,2,1,3,2,4,3,5][Qi++%8]]+12,(.018+.03*qt)*(1-.6*Wt)*(it===3?.7:1),Ie,1.8,.02,3))):rs=0;let dt=it<=2?Gr:it===3?en>=5?Gn:en>=2?Qt:Gr:it===4?Bn:Wn[ge];if(dt!==nn&&Rt(dt,.015,Ie),Dn+=oe,Dn>.12){Dn=0;let Ut=it===2||it===4?1:.72+.6*qt,Ht=[.085,.075,.07,.06,.055,.05,.045,.04],Pn=Ht.map(function(fs,Li){let ds=it===0?Li<2?.5:0:it===1?Li<2?.5+.3*un:d(un*7-(Li-2),0,1)*.9:it===2?1+.15*Ve:it===3?1+.05*en:it===4?(1.25+.35*Zn)*(1-.75*Le):(1.2-.6*Wt)*(Li>5?.8:1);return fs*ds*Ut});J(Pn,it===4?.25:.4,Ie);let Kn=it===0?200:it===1?200+700*un:it===2?950+400*Ve:it===3?1100+170*en:it===4?(2400+2200*Zn)*(1-.6*Le):600+2200*(1-.7*Wt);H.frequency.setTargetAtTime(Kn*.6*(.8+.55*qt)+1300*Un,Ie,it===4?.2:.35),j.gain.setTargetAtTime(it===4?.3*Zn*(1-Le):0,Ie,.2),ne.frequency.setTargetAtTime(5+5*Zn,Ie,.3),He.gain.setTargetAtTime(it===4?.02*Zn*(1-Le):it===5?.005*(1-Wt):0,Ie,.3)}it===4&&(ui-=oe,ui<=0&&(ui=.62-.36*Zn,et(33,(.06+.16*Zn)*(1-Le),Ie,.28))),Rn-=oe,Rn<=0&&it!==4&&it!==2&&(Rn=it===5?2+Math.random()*3:3.5+Math.random()*4,me(nn[3+Math.floor(Math.random()*5)]+12,(it===5?.028:.018)*(1-.5*Wt),Ie,3.2,.12,3))}return{start:kn,laeuft:()=>lt&&!vt,aus:()=>vt,schalte(){vt=!vt;try{sessionStorage.setItem("lw-ton",vt?"aus":"an")}catch{}return vt?(x&&R.gain.setTargetAtTime(0,x.currentTime,.15),lt=!1):kn(),!vt},takt(oe,Ie,Le,dt,Ut){if(!lt||vt)return;let Ht=x.currentTime;Math.abs((Ut||0)-Et)>.02&&(Et=Ut||0,rn||R.gain.setTargetAtTime(an(),Ht,2.2)),it=dt?5:Ie<P.ideen[0]?0:Ie<P.ring[0]?1:Ie<P.zuend?2:Ie<P.linie?3:4,Ie<P.loesungen-.02?en=0:Ie>=P.linie&&(en=8),Ie<P.ideen[0]?un=0:Ie>=P.ring[0]&&(un=1),Zn=f(P.linie,te,Ie),Ve=f(P.ring[0],P.zuend,Ie),Wt=f(.84,.97,Ie);let Pn=Math.min(1,Math.abs(Le)*9);if(qt+=(Pn-qt)*(1-Math.exp(-oe*4)),Un*=Math.exp(-oe*.55),Te.gain.setTargetAtTime(Pn*(m?.06:.1),Ht,.12),Ke.frequency.setTargetAtTime(350+Pn*1500,Ht,.2),!Cn){let Kn=document.querySelector(".lw-weg");Cn=Math.max(4e3,(Kn?Kn.offsetHeight:0)-innerHeight)}_n=pi<0?0:Math.abs(Ie-pi)*Cn,pi=Ie,m?yr(oe,Ht):Fa(oe,Ht)},ereignis(oe,Ie){if(!lt||vt)return;let Le=x.currentTime;if(m)if(oe==="idee")un=d(Ie,0,1);else if(oe==="wunsch"){let dt=d(Math.floor(un*Ji.length),0,Ji.length-1);Zt(.05,Le,.035,"bandpass",2600,1,.003),me(Ji[dt],.095,Le,2.2,.004),me(Ji[dt]+7,.045,Le+.09,2.2)}else if(oe==="ring")ss=!0,me(69,.07,Le,3,.05),me(76,.04,Le+.1,2.8,.05);else if(oe==="enger")Zt(.035,Le,1,"bandpass",1400,.8,2.2);else if(oe==="zuenden2")it=3,en=0,wn=0,Jt=Le+.03,ss=!0,et(34,.42,Le,2.4),et(46,.2,Le,2),Zt(.1,Le,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((dt,Ut)=>me(dt,.07,Le+.035*Ut,3.4)),Un=.4;else if(oe==="muendung"){en=Math.max(en,Math.min(8,Ie+1)),ss=!0;let dt=ci[ni[en]];me(dt.toene[3]+12,.055,Le,2.6,.02),et(dt.pad[0]<34?dt.pad[0]+12:dt.pad[0],.14,Le,1.6)}else if(oe==="bruch")it=5,Ii=0,wn=0,Jt=Le+.03,ss=!0,Hs=0,et(29,.5,Le,3.2),et(41,.3,Le,2.8),Zt(.12,Le,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((dt,Ut)=>me(dt,.075,Le+.03*Ut,4.2)),Un=1;else if(oe==="bahn")_r.length<4&&_r.push([[65,67,69,72,74,77,81][Ie%7],.06,2.2]);else if(oe==="werk"){let dt=ci[xi];et(dt.pad[0]+12,.25,Le,2.2),Zt(.05,Le,2,"highpass",2500,.5,.25),dt.toene.concat([dt.toene[0]+12,dt.toene[2]+12]).forEach((Ut,Ht)=>me(Ut+12,.055,Le+.04*Ht,3.6)),Un=.5}else oe==="welle"?_r.length<3&&_r.push([ci[xi].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):oe==="zuenden"?(me(74,.09,Le,2.6),me(81,.05,Le+.12,2.4)):oe==="funke"?(me(62,.08,Le,2.6),me(69,.06,Le+.14,2.6),me(74,.05,Le+.28,2.8)):oe==="feld"?(me(77,.04,Le,2.4),me(81,.03,Le+.12,2.4)):oe==="tipp"&&me([72,74,77,79,81,84][Ie%6],.018,Le,.7);else if(oe==="idee")un=d(Ie,0,1);else if(oe==="wunsch"){let dt=Fn[d(Math.floor(un*Fn.length),0,Fn.length-1)];Zt(.05,Le,.035,"bandpass",2600,1,.003),me(dt,.09,Le,2.6,.006,3),me(dt+7,.04,Le+.08,2.4,.01,3),Y.gain.setTargetAtTime(1.18,Le,.03),Y.gain.setTargetAtTime(1,Le+.09,.22)}else oe==="ring"?(me(69,.05,Le,3.6,.45,2.5),me(76,.03,Le+.1,3.4,.5,2.5)):oe==="enger"?Zt(.05,Le,1,"bandpass",1400,.8,2.2):oe==="zuenden2"?(et(26,.5,Le,2.6),et(38,.3,Le,2.2),Zt(.14,Le,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((dt,Ut)=>me(dt,.05,Le+.02*Ut,4,.15,2.5)),Un=.5):oe==="muendung"?(en=Math.max(en,Math.min(8,Ie+1)),me([62,64,66,69,71,74,76,78][Ie%8],.055,Le,3.2,.18,2.5),et(38,.1,Le,1.6)):oe==="bruch"?(it=5,ge=0,Ft=0,et(26,.6,Le,3.6),et(38,.35,Le,3.2),Zt(.07,Le,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((dt,Ut)=>me(dt,.05,Le+.015*Ut,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(dt=>me(dt[0],.075,Le+dt[1],dt[2],.07,3.5)),Un=1):oe==="bahn"?(ge=[0,2,1,3,0,2,3][Ie%7],_i=2.5,ii=0,et(Wn[ge][0]+12,.16,Le,2),Zt(.03,Le,1.2,"highpass",2200,.5,.15),me([62,66,69,74,78,81,86][Ie%7],.06,Le,2.8,.05,3),me(Wn[ge][5]+12,.035,Le+.12,2.6,.05,3),Un=Math.max(Un,.4)):oe==="werk"?(ge=0,_i=4,ii=0,et(26,.42,Le,3),et(38,.3,Le,2.6),Zt(.05,Le,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((dt,Ut)=>me(dt,.045,Le+.015*Ut,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(dt=>me(dt[0],.06,Le+dt[1],dt[2],.07,3.5)),Un=.8):oe==="welle"?me(nn[4+Math.floor(Math.random()*4)]+12,.035,Le,2.6,.06,2.5):oe==="zuenden"?(me(74,.06,Le,2.8,.02,3),me(81,.03,Le+.1,2.6,.02,3)):oe==="funke"?(me(62,.05,Le,3,.05,3),me(69,.04,Le+.15,3,.05,3),me(74,.035,Le+.3,3,.05,3)):oe==="feld"?(me(74,.03,Le,2.4,.03,3),me(81,.02,Le+.12,2.4,.03,3)):oe==="tipp"&&me([74,76,78,81,83,86][Ie%6],.014,Le,.7,.02,2.5)},ducke(oe){rn=oe,x&&lt&&R.gain.setTargetAtTime(an(),x.currentTime,oe?.25:.8)},pegel(){if(!q)return 0;let oe=new Float32Array(q.fftSize);q.getFloatTimeDomainData(oe);let Ie=0;for(let Le=0;Le<oe.length;Le++)Ie+=oe[Le]*oe[Le];return Math.sqrt(Ie/oe.length)},zustand(){return x?x.state:"keiner"},leiser(){return Et},stille(oe){Math.abs(oe-Pt)<.01||(Pt=oe,x&&lt&&!rn&&R.gain.setTargetAtTime(an(),x.currentTime,.6))},stilleWert(){return Pt}}}let jt=r==="p"||r==="q"?Iv(r):(function(c){let m=null,y,x,R,z,q=[],Y,H,ne=!1,j=!1,Te=!1,Ke=0,He=0,ke=0,Ye=0,vt=1.5;try{ne=sessionStorage.getItem("lw-ton")==="aus"}catch{}let lt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],rn=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Et=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Pt=0,Bt=null,an=-1,Ln=null,it=null,un=0,en=c==="r"||c==="s",Zn=.55,Ve=0,Wt=()=>ne||Te?0:Zn*(1-.8*Ke)*(1-.85*Ve)*(1-.75*un),qt={};function Dn(K,W){let Q=K+"/"+(W||0);if(qt[Q])return qt[Q];let Z=Math.floor(m.sampleRate*K),le=qt[Q]=m.createBuffer(2,Z,m.sampleRate);for(let pe=0;pe<2;pe++){let Ae=le.getChannelData(pe);for(let at=0;at<Z;at++)Ae[at]=(Math.random()*2-1)*(W?Math.pow(1-at/Z,W):1)}return le}function Un(){let K=window.AudioContext||window.webkitAudioContext;if(!K)return!1;m=(function(){try{return new K(l?{latencyHint:"playback"}:{})}catch{return new K}})(),y=m.createGain(),y.gain.value=0;let W=m.createDynamicsCompressor();W.threshold.value=-16,W.ratio.value=4,W.attack.value=.01,W.release.value=.3,z=m.createAnalyser(),z.fftSize=1024,y.connect(W),W.connect(z),z.connect(m.destination),R=m.createConvolver(),R.buffer=Dn(l?2.4:3.8,2.6);let Q=m.createGain();Q.gain.value=.6,R.connect(Q),Q.connect(y),x=m.createBiquadFilter(),x.type="lowpass",x.frequency.value=230,x.Q.value=.5,x.connect(y),x.connect(R),lt[0].forEach(function(le,pe){let Ae=m.createGain();Ae.gain.value=0,Ae.connect(x);let at=[-7,6].map(function(Sn){let zn=m.createOscillator();return zn.type="sawtooth",zn.frequency.value=le,zn.detune.value=Sn+(pe-2)*1.5,zn.connect(Ae),zn.start(),zn}),tt=m.createOscillator(),Vt=m.createGain();tt.frequency.value=.05+pe*.023,Vt.gain.value=.012,tt.connect(Vt),Vt.connect(Ae.gain),tt.start(),q.push({g:Ae,os:at})});let Z=m.createBufferSource();return Z.buffer=Dn(2,0),Z.loop=!0,H=m.createBiquadFilter(),H.type="bandpass",H.frequency.value=500,H.Q.value=.7,Y=m.createGain(),Y.gain.value=0,Z.connect(H),H.connect(Y),Y.connect(y),Y.connect(R),Z.start(),Bt=Dn(.05,1.5),en&&(Ln=Dn(.3,2),it=Dn(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(le=>Dn(le[0],le[1])),!0}function zt(K,W,Q,Z,le){if(!j||ne)return;let pe=m.currentTime+(Q||0),Ae=Z||2.4,at=m.createGain();at.gain.setValueAtTime(0,pe),at.gain.linearRampToValueAtTime(W,pe+.008),at.gain.exponentialRampToValueAtTime(1e-4,pe+Ae);let tt=m.createOscillator();tt.type="sine",tt.frequency.value=K,tt.connect(at);let Vt=m.createOscillator(),Sn=m.createGain();Vt.type="sine",Vt.frequency.value=K*2.76,Sn.gain.value=.22,Vt.connect(Sn),Sn.connect(at);let zn=at;le&&(zn=m.createGain(),at.connect(zn),le.push({g:zn,von:pe,bis:pe+Ae}));let Fs=zn;if(m.createStereoPanner){let la=m.createStereoPanner();la.pan.value=Math.random()*1.4-.7,zn.connect(la),Fs=la}let vo=m.createGain();vo.gain.value=.45,Fs.connect(vo),vo.connect(y),Fs.connect(R),tt.start(pe),Vt.start(pe),tt.stop(pe+Ae+.1),Vt.stop(pe+Ae+.1)}function ci(K,W){if(!j||ne)return;let Q=m.currentTime;zt(K,W,0,1.1),K<900&&zt(K*2,W*.5,0,.8);let Z=m.createBufferSource(),le=m.createBiquadFilter(),pe=m.createGain();Z.buffer=Bt,le.type="bandpass",le.frequency.value=2600,le.Q.value=1,pe.gain.setValueAtTime(W*1.1,Q),pe.gain.exponentialRampToValueAtTime(1e-4,Q+.04),Z.connect(le),le.connect(pe),pe.connect(y),Z.start(Q)}let ni=K=>440*Math.pow(2,(K-69)/12),$i=K=>Math.max(m.currentTime,K||0),di=[38,34,41,36],Ji=[38,41,43,45],fo=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],Jt=60/92/2,wn=0,xi=0,ss=0,Ts=0,Hs=0,Ii=0,_r=0,Gr=-1,Qt=0,Gn=0,Bn=0,Wn=0,Fn=0,ge=-1,Ft=-1,ui=0,Rn=0,pi=0,Cn=0,_n=0,ii=0,rs=0,Qi=0,_i=0,nn=[],si=!1;function Rt(K,W){ke=K;let Q=$i(W);q.forEach((Z,le)=>Z.os.forEach(function(pe){pe.frequency.cancelScheduledValues(Q),pe.frequency.setTargetAtTime(lt[K][le],Q,.04)}))}function J(K,W,Q,Z,le,pe){if(nn.length>40){let la=m?m.currentTime:0;nn=nn.filter(xo=>xo.bis>la)}if(!j||ne||!(W>0))return;W*=2.8;let Ae=$i(Q),at=ni(K),tt=le||.07,Vt=Math.max(.2,Z||1.2),Sn=m.createGain();Sn.gain.setValueAtTime(1e-4,Ae),Sn.gain.linearRampToValueAtTime(W,Ae+tt),Sn.gain.setTargetAtTime(W*.7,Ae+tt,.35),Sn.gain.setTargetAtTime(1e-4,Ae+Vt,.18);let zn=m.createBiquadFilter();zn.type="lowpass",zn.Q.value=.4,zn.frequency.value=Math.min(pe?3200:2400,at*(pe||3.2)),zn.connect(Sn),[[at,"sawtooth",.5],[at,"triangle",.6],[at/2,"triangle",.45]].forEach(function(la){let xo=m.createOscillator(),Yd=m.createGain();xo.type=la[1],xo.frequency.value=la[0],Yd.gain.value=la[2],xo.connect(Yd),Yd.connect(zn),xo.start(Ae),xo.stop(Ae+Vt+1.3)});let Fs=m.createGain();Sn.connect(Fs),nn.push({g:Fs,von:Ae,bis:Ae+Vt+1.4});let vo=m.createGain();vo.gain.value=.5,Fs.connect(vo),vo.connect(y),Fs.connect(R)}function me(K){nn.forEach(W=>{W.bis>K&&W.g.gain.setTargetAtTime(0,K,.045)}),nn=[]}let et=l?.45:.25,Zt=[],kn=0,hs=-9;function Wr(K,W,Q){if(!(W<m.currentTime+.03)&&(Zt.push({g:K,von:W,bis:Q}),Zt.length>120)){let Z=m.currentTime;Zt=Zt.filter(le=>le.von>Z)}}function yr(K){Zt.forEach(function(W){W.von>K+.012&&(W.g.gain.cancelScheduledValues(K),W.g.gain.setValueAtTime(0,K))}),Zt=[],nn=nn.filter(function(W){return W.von>K+.012?(W.g.gain.cancelScheduledValues(K),W.g.gain.setValueAtTime(0,K),!1):!0})}function Fa(K){for(Cn<K-.5&&(Cn=K+.02);Cn<K-.06;)_n%8===0&&(_n>>3)%4===0&&ii++,_n++,Cn+=Jt;for(;Cn<K+et;)po(Cn),Cn+=Jt}function oe(K,W,Q){if(!j||ne||!(W>0))return;W*=1.3;let Z=$i(Q),le=ni(K),pe=m.createOscillator(),Ae=m.createOscillator(),at=m.createGain(),tt=m.createGain();pe.type="sine",pe.frequency.value=le,Ae.type="sine",Ae.frequency.value=le*2,at.gain.value=.5,Ae.connect(at),at.connect(tt),pe.connect(tt),tt.gain.setValueAtTime(1e-4,Z),tt.gain.exponentialRampToValueAtTime(W,Z+.005),tt.gain.exponentialRampToValueAtTime(1e-4,Z+1.1);let Vt=m.createGain();Vt.gain.value=.4,tt.connect(y),tt.connect(Vt),Vt.connect(R),pe.start(Z),Ae.start(Z),pe.stop(Z+1.2),Ae.stop(Z+1.2);let Sn=m.createBufferSource(),zn=m.createBiquadFilter(),Fs=m.createGain();Sn.buffer=Ln,zn.type="lowpass",zn.frequency.value=260,zn.Q.value=.7,Fs.gain.setValueAtTime(W*1.2,Z),Fs.gain.exponentialRampToValueAtTime(1e-4,Z+.22),Sn.connect(zn),zn.connect(Fs),Fs.connect(y),Sn.start(Z),Wr(tt,Z,Z+1.2),Wr(Fs,Z,Z+.3)}function Ie(K,W,Q){if(!j||ne||!(W>0))return;W*=2.6;let Z=$i(Q),le=ni(K),pe=m.createGain(),Ae=m.createBiquadFilter();pe.gain.setValueAtTime(1e-4,Z),pe.gain.exponentialRampToValueAtTime(W,Z+.01),pe.gain.exponentialRampToValueAtTime(1e-4,Z+.24),Ae.type="lowpass",Ae.frequency.value=1e3,Ae.Q.value=.5,Ae.connect(pe),[[le,.6],[le*2,.3]].forEach(function(tt){let Vt=m.createOscillator(),Sn=m.createGain();Vt.type="sawtooth",Vt.frequency.value=tt[0],Sn.gain.value=tt[1],Vt.connect(Sn),Sn.connect(Ae),Vt.start(Z),Vt.stop(Z+.3)});let at=m.createGain();at.gain.value=.6,pe.connect(at),at.connect(y),pe.connect(R),Wr(pe,Z,Z+.3)}function Le(K,W){if(!j||ne||!(K>0))return;let Q=$i(W),Z=m.createBufferSource(),le=m.createBiquadFilter(),pe=m.createGain();Z.buffer=Bt,le.type="bandpass",le.frequency.value=1500,le.Q.value=.6,pe.gain.setValueAtTime(K,Q),pe.gain.exponentialRampToValueAtTime(1e-4,Q+.045),Z.connect(le),le.connect(pe),pe.connect(y),pe.connect(R),Z.start(Q),Wr(pe,Q,Q+.1)}function dt(K,W,Q){if(!j||ne)return;let Z=$i(W),le=m.createBufferSource(),pe=m.createBiquadFilter(),Ae=m.createGain();le.buffer=it,le.loop=!0,pe.type="bandpass",pe.frequency.value=2600,pe.Q.value=.4,Ae.gain.setValueAtTime(1e-4,Z),Ae.gain.exponentialRampToValueAtTime(K,Z+Q),Ae.gain.exponentialRampToValueAtTime(1e-4,Z+Q+.08),le.connect(pe),pe.connect(Ae),Ae.connect(y),Ae.connect(R),le.start(Z),le.stop(Z+Q+.2)}function Ut(K,W,Q,Z,le,pe){fo[K].forEach(function(Ae){J(Ae[0],Z,W+Ae[1]*Q,Ae[2]*Q*.95),pe&&J(Ae[0]-12,Z*.55,W+Ae[1]*Q,Ae[2]*Q*.95,.06,4.2),le&&zt(ni(Ae[0]+12),Z*.5,Math.max(0,W+Ae[1]*Q-m.currentTime),2.2,nn)})}function Ht(K,W,Q,Z,le,pe){if(!Qt){let zn=document.querySelector(".lw-weg");Qt=Math.max(4e3,(zn?zn.offsetHeight:0)-innerHeight)}let Ae=Gr<0?0:W-Gr,at=Math.abs(Ae)*Qt,tt=Ae>0;Gr=W,_r=W,wn=Z?5:W<P.ideen[0]?0:W<P.ring[0]?1:W<P.zuend?2:W<P.linie?3:4,W<P.loesungen-.02?xi=0:W>=P.linie&&(xi=8),W<P.ideen[0]?Pt=0:W>=P.ring[0]&&(Pt=1),ss=wn===4?d((W-P.linie)/(te-P.linie),0,1):0,Ts=f(.84,.97,W),Hs+=(pe-Hs)*(1-Math.exp(-K*4));let Vt=Math.min(1,Hs*1.6);Ii+=(Vt-Ii)*(1-Math.exp(-K*(Vt>Ii?5:.7))),c==="s"&&le<rs&&(Ii=Math.max(Ii,.7));let Sn=wn===4&&c!=="s"?f(.93,.985,ss):0;(Math.abs(Sn-un)>.03||Sn===0!=(un===0))&&(un=Sn,Te||y.gain.setTargetAtTime(Wt(),le,.08)),c==="r"?Pn(at,tt,le):Fa(le)}function Pn(K,W,Q){if(wn===0||wn===2)ke!==0&&Q>Rn&&Rt(0),ui=0;else if(wn===1){let le=Math.min(3,Math.floor(Pt*4));le!==ui&&(ui=le,Rt(le),W&&(J(di[le]+12,.05,0,2.8,.25),oe(di[le],.12)))}let Z=-1;if(wn===4&&ss<.93&&(Z=Math.min(31,Math.floor(ss/.93*32))),Z!==ge){if(Z>=0&&W&&Q-Fn>.05){Fn=Q;let le=Z>>3;le!==Ft&&(Ft=le,Rt([0,2,1,0][le]),J([69,72,74,76][le],.06+.012*le,0,2.4,.12),oe(Ji[le],.22+.06*le)),Ie(Ji[le]+(Z%2?12:0),(.05+.05*ss)*(Z%4===0?1.3:1)),Z%4===2&&oe(Ji[le],.08+.12*ss),Z===26&&dt(.05,0,1.2)}ge=Z}if(wn!==4&&(Ft=-1),(wn===3||wn===5)&&Q>Rn){Gn+=K;let le=wn===3?115:95*(1+1.5*Ts);if(Gn>=le&&(Gn=0,Q-Fn>.07)){Fn=Q;let pe=Bn%16,Ae=1-.65*Ts;wn===5&&pe===0&&Bn>0&&(Wn=(Wn+1)%4,Rt(Wn),oe(di[Wn],.2*Ae),Ts<.3&&Q-pi>1.7&&(pi=Q,Ut(Wn,Q+.02,.36,.06,!1))),Ie(di[ke]+[0,12,7,12][pe%4],wn===3?.03+.03*Hs:(.035+.045*Hs)*Ae),Bn++}}else Gn=0}let Kn="aus",fs=0;function Li(K){if(!j||ne)return;let W=$i(K),Q=m.createBufferSource(),Z=m.createBiquadFilter(),le=m.createGain();Q.buffer=Bt,Z.type="bandpass",Z.frequency.value=2300,Z.Q.value=2.5,le.gain.setValueAtTime(.42,W),le.gain.exponentialRampToValueAtTime(1e-4,W+.06),Q.connect(Z),Z.connect(le),le.connect(y),Q.start(W),[[820,.08,.05],[1730,.04,.035]].forEach(function(pe){let Ae=m.createOscillator(),at=m.createGain();Ae.type="triangle",Ae.frequency.value=pe[0],at.gain.setValueAtTime(pe[1],W),at.gain.exponentialRampToValueAtTime(1e-4,W+pe[2]),Ae.connect(at),at.connect(y),Ae.start(W),Ae.stop(W+.1)})}function ds(K){let W=0;for(let Q=Cn-Jt;Q>K+.012;Q-=Jt)W++;for(let Q=1;Q<=W;Q++)(_n-Q)%32===0&&ii--;_n=Math.max(0,_n-W),Cn-=W*Jt}function yi(K,W,Q){if(Kn==="ruhe")return W===0&&ke!==0&&Rt(0,K),(W===0||W===4)&&oe(38,W?.035:.06,K),W===0&&Q%2===0&&(J(57,.032,K,Jt*15.5,.5),J(62,.022,K,Jt*15.5,.5)),!0;if(Kn==="wirbel"){let Z=fs;W===0&&ke!==3&&Rt(3,K),W===0||W===4||Z>.5&&(W===3||W===6)?oe(36,(W===0?.18:.11)+.14*Z,K):Z>.7&&oe(36,.05+.5*(Z-.7),K),Z>.84&&oe(36,.04+.42*(Z-.7),K+Jt/2),Ie(36+(W%2?12:0),.04+.05*Z,K),Z>.25&&(Le(.012+.035*Z,K),Le(.008+.025*Z,K+Jt/2));let le=Math.min(3,Math.floor(Z*4));if(le!==Ft||W===0&&K-_i>Jt*3.5){let pe=le!==Ft;Ft=le,_i=K,J([67,69,70,72][le],.055+.04*Z,K,Jt*(pe&&W?5:7.5),.1),le===3&&(J(60,.045,K,Jt*7.5,.12),J(55,.045,K,Jt*7.5,.12))}return!0}if(Kn==="stopp")return W===0&&oe(36,.035,K),!0;if(Kn==="finale"){let Z=[2,3,0,1][Q],le=di[Z],pe=1.2,Ae=[.42,0,0,.18,.3,0,.22,.12][W];return W===0&&Z!==ke&&Rt(Z,K),Ae&&Math.abs(K-hs)>.05&&oe(le,Ae*pe,K),W===0&&oe(le-12,.16*pe,K),Ie(le+(W%2?12:0),.075*pe,K),W===0&&(Ut(Z,K,Jt*2,.1,!0,!0),[le+12,le+19,le+24].forEach(function(at){J(at,.04,K,Jt*7.6,.08,4)})),!0}return!1}function Na(K,W){let Q=Kn;if(K!==Q)if(Kn=K,Ft=-1,K==="finale"&&(Q==="stopp"||Q==="wirbel")){let Z=Jt*2,le=W+2*Z;yr(W),me(W),_n=0,ii=0,si=!1,Cn=le,Ii=Math.max(Ii,.8),rs=le+8*Z,Rt(2,W),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(pe){J(pe[0],pe[1],W+.015,Z*2.3,.045,pe[2])}),oe(41,.42,W+.015),oe(29,.22,W+.015),Li(W+.015),oe(41,.15,W+Z),Ie(41,.07,W+Z),oe(36,.2,W+1.5*Z),Ie(36,.08,W+1.5*Z),oe(36,.25,W+1.75*Z),Ie(48,.09,W+1.75*Z)}else yr(W),(K!=="aus"||Q!=="finale")&&me(W),ds(W)}function po(K){let W=_n%8,Q=(_n>>3)%4;if(W===0&&Q===0&&ii++,Kn!=="aus"&&wn===5&&yi(K,W,Q)){_n++;return}let Z=wn===0||wn===2||wn===4&&ss>.55,le=Z?0:Q,pe=di[le],Ae=Ii,at=1-.7*Ts;if(W===0&&le!==ke&&Rt(le,K),wn===0)W===0&&oe(38,.04,K);else if(wn===1)W===0&&(oe(pe,.07+.1*Ae,K),J(pe+12,.023+.016*Pt,K,Jt*7,.3)),Ae>.12&&Ie(pe+(W%2?12:0),.02+.035*Ae,K);else if(wn===2){let tt=f(P.ring[0],P.zuend,_r);W%2===0&&oe(W%4?45:38,.06+.2*tt,K),Ie(38+(W%2?12:0),.03+.05*tt,K),W===0&&J(57,.04+.03*tt,K,Jt*7,.2)}else if(wn===3)W===0?oe(pe,.16+.1*Ae,K):W===4&&oe(pe,.07+.06*Ae,K),Ie(pe+(W%2?12:0),.03+.04*Ae,K),W===0&&xi>=[1,3,5,7][Q]&&Ut(Q,K,Jt*2,.05+.03*Ae+.004*xi,xi>=7);else if(wn===4){let tt=ss;if(un<.5){W===0||W===4||tt>.5&&(W===3||W===6)?oe(pe,(W===0?.2:.12)+.14*tt,K):tt>.72&&oe(38,.05+.5*(tt-.72),K),tt>.84&&oe(38,.04+.45*(tt-.72),K+Jt/2),Ie(pe+(W%2?12:0),.045+.05*tt,K),tt>.3&&(Le(.012+.035*tt,K),Le(.008+.025*tt,K+Jt/2));let Vt=Math.min(3,Math.floor(tt*4));if(Vt!==Ft||W===0&&K-_i>Jt*3.5){let Sn=Vt!==Ft;Ft=Vt,_i=K,J([69,72,74,76][Vt],.06+.04*tt,K,Jt*(Sn&&W?5:7.5),.1),Vt===3&&(J(64,.05,K,Jt*7.5,.12),J(57,.05,K,Jt*7.5,.12))}}}else{let tt=(.25+.75*Ae)*at,Vt=[.4,0,0,.16,.28,0,.2,0][W],Sn=ii===1&&si,zn=Math.abs(K-hs)>.05;Vt&&zn&&(Ts<.6||W===0)&&oe(pe,Vt*tt,K),Sn&&W===0&&oe(pe-12,.19*tt,K),Ts<.6&&zn&&Ie(pe+(W%2?12:0),(.03+.05*Ae)*at,K),W===0&&(ii%2===1&&Ts<.5?Ut(Q,K,Jt*2,(.05+.05*Ae)*at,!0,Sn):J(pe+24,(.035+.02*Ae)*at,K,Jt*7.5,.25)),ii%2===0&&(W===2||W===5)&&Ts<.6&&zt(rn[4+_n*3%6],.03*tt,Math.max(0,K-m.currentTime),2)}wn!==4&&(Ft=-1),_n++}function mo(K,W,Q){if(K==="station-wirbel"){fs=+W||0;return}if(K==="station"){c==="s"&&Na(W,Q);return}if(K==="ring"?(J(45,.05,0,3.2,.3),J(52,.04,0,3.2,.3),oe(45,.22)):K==="muendung"&&(xi=Math.max(xi,Math.min(8,W+1))),K==="werk"&&c==="r"&&(oe(38,.45),oe(26,.25),W===0?(Rt(3),[48,55,64].forEach(Z=>J(Z,.06,0,3,.1))):(Rt(0),[50,57,62].forEach(Z=>J(Z,.06,0,3,.1))),Wn=ke,Bn=1,pi=Q),c==="r"){if(K==="zuenden2")xi=0,Rt(0),oe(38,.45),oe(26,.28),Ut(0,Q+.06,.3,.085,!0),pi=Q;else if(K==="muendung"){let Z=W%4;Rt(Z),oe(di[Z],W>=4?.3:.16),Ut(Z,Q+.03,.27,W>=4?.08:.06,W>=4),pi=Q,Bn=0}else if(K==="bruch"){wn=5,Bn=0,Wn=0,Gn=0;let Z=.7,le=4*Z,pe=Q+.3;Rn=pe+4*le+2.5;for(let at=0;at<4;at++){let tt=pe+at*le;Rt(at,tt),Ut(at,tt,Z,.1,!0),oe(di[at],.42,tt),oe(di[at],.2,tt+2*Z),oe(di[at],.14,tt+3.5*Z);for(let Vt=0;Vt<8;Vt++)Ie(di[at]+(Vt%2?12:0),.05,tt+Vt*Z/2)}let Ae=pe+4*le;Rt(0,Ae),J(74,.11,Ae,3.2),J(62,.08,Ae,3.2),oe(38,.5,Ae),oe(26,.3,Ae),zt(ni(86),.06,Ae-m.currentTime,4)}}else if(K==="zuenden2")yr(Q),xi=0,wn=3,_n=0,Cn=Q+.03,oe(26,.28),Ut(0,Q+.04,Jt*2,.08,!0);else if(K==="muendung"){let Z=Math.max(Q,Cn);for(;Z-Jt>Q+.01;)Z-=Jt;Z-Qi>Jt*.9&&(Qi=Z,oe(di[ke],.14,Z),Ie(di[ke]+12,.07,Z))}else if(K==="bruch"){let Z=Jt*2,le=Q+2*Z;yr(Q),wn=5,_n=0,ii=0,si=!0,Cn=le,Ii=Math.max(Ii,.8),rs=le+8*Z,Ft=-1,me(Q),un=0,Te||y.gain.setTargetAtTime(Wt(),Q,.015),Rt(0,Q),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(pe=>J(pe[0],pe[1],Q+.015,Z*2.3,.045,pe[2])),oe(38,.3,Q+.015),oe(38,.15,Q+Z),Ie(38,.07,Q+Z),oe(45,.2,Q+1.5*Z),Ie(45,.08,Q+1.5*Z),oe(45,.25,Q+1.75*Z),Ie(50,.09,Q+1.75*Z),dt(.035,Q+.9*Z,1.05*Z)}else if(K==="werk"){let Z=Jt*2,le=di[ke]||38,pe=0;for(let Ae=Cn-Jt;Ae>Q+.012;Ae-=Jt)pe++;yr(Q),me(Q);for(let Ae=1;Ae<=pe;Ae++)(_n-Ae)%32===0&&ii--;_n=Math.max(0,_n-pe),Cn=Q+.012,hs=Cn,si=!1,Ii=Math.max(Ii,.6),rs=Q+4*Z,[[le,.05,5.5],[le+12,.06,5],[le+19,.05,5],[le+24,.06,4],[le+31,.045,3.4],[le+36,.05,3.2]].forEach(Ae=>J(Ae[0],Ae[1],Q+.012,Z*2.1,.04,Ae[2])),oe(le,.4,Q+.012),oe(le-12,.2,Q+.012),[[le+36,.085],[le+43,.07],[le+48,.055]].forEach((Ae,at)=>zt(ni(Ae[0]),Ae[1],.015+at*.012,4.2));{let Ae=m.createBufferSource(),at=m.createBiquadFilter(),tt=m.createGain();Ae.buffer=Dn(1.3,1.8),at.type="highpass",at.frequency.value=2600,at.Q.value=.5,tt.gain.setValueAtTime(1e-4,Q),tt.gain.exponentialRampToValueAtTime(.055,Q+.03),tt.gain.exponentialRampToValueAtTime(1e-4,Q+1.2),Ae.connect(at),at.connect(tt),tt.connect(y),tt.connect(R),Ae.start(Q)}}}function go(){if(!m)return;let K=m.currentTime,W=[.17,.13,.1*He,.085*He,.07*He];q.forEach((Q,Z)=>{Q.g.gain.setTargetAtTime(W[Z],K,1.4)}),x.frequency.setTargetAtTime(230+2500*Math.pow(He,1.4),K,1)}function ol(){if(ne||!m&&!Un())return!1;if(m.state==="suspended"&&m.resume(),!j){j=!0,y.gain.setTargetAtTime(Wt(),m.currentTime,.9),go();try{sessionStorage.setItem("lw-ton","an")}catch{}}return c==="s"&&!kn&&(kn=setInterval(function(){j&&!ne&&!Te&&!document.hidden&&m.state==="running"&&Gr>=0&&Fa(m.currentTime)},90)),!0}return{start:ol,laeuft:()=>j&&!ne,aus:()=>ne,voraus:()=>m&&c==="s"?+(Cn-m.currentTime).toFixed(3):null,schalte(){ne=!ne;try{sessionStorage.setItem("lw-ton",ne?"aus":"an")}catch{}return ne?(m&&y.gain.setTargetAtTime(0,m.currentTime,.15),j=!1):ol(),!ne},takt(K,W,Q,Z,le){if(!j||ne)return;let pe=m.currentTime;Math.abs((le||0)-Ke)>.02&&(Ke=le||0,Te||y.gain.setTargetAtTime(Wt(),pe,2.2));let Ae=Z?(.35+.65*f(te+.005,.62,W))*(1-.72*f(.84,.97,W)):0;Math.abs(Ae-He)>.02&&(He=Ae,go());let at=Math.min(1,Math.abs(Q)*9);Y.gain.setTargetAtTime(at*.16,pe,.12),H.frequency.setTargetAtTime(350+at*1500,pe,.2),en&&Ht(K,W,Q,Z,pe,at);{let tt=W>=P.eng[0]&&W<P.zuend?Math.floor((W-P.eng[0])/(P.zuend-P.eng[0])*6):-1;tt>an&&tt>=0&&Q>0&&(zt([587.33,698.46,783.99,880,1046.5,1174.66][tt],.03+.006*tt,0,1.3),en&&oe(tt%2?45:38,.1+.035*tt)),an=tt}if(Ye+=K,!en&&Ye>13&&(Ye=0,ke=(ke+1)%lt.length,q.forEach((tt,Vt)=>tt.os.forEach(Sn=>Sn.frequency.setTargetAtTime(lt[ke][Vt],pe,1.3)))),vt-=K*(1+at*2),vt<=0){vt=((Z?.7:1.8)+Math.random()*(Z?1.9:3.2))*(1+2.5*Ke);let tt=Z?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);zt(rn[tt]*(ke===1&&!en?.943874:1),(Z?.05:.035)*(1-.5*Ke),0,3)}},ereignis(K,W){if(!j||ne)return;let Q=m.currentTime;if(en&&mo(K,W,Q),K==="bruch"){let Z=m.createOscillator(),le=m.createGain();Z.type="sine",Z.frequency.setValueAtTime(96,Q),Z.frequency.exponentialRampToValueAtTime(30,Q+1.5);let pe=c==="s"?.6:1;le.gain.setValueAtTime(.9*pe,Q),le.gain.exponentialRampToValueAtTime(1e-4,Q+2),Z.connect(le),le.connect(y),Z.start(Q),Z.stop(Q+2.1);let Ae=m.createBufferSource(),at=m.createBiquadFilter(),tt=m.createGain();Ae.buffer=Dn(1.6,1.5),at.type="lowpass",at.frequency.setValueAtTime(8e3,Q),at.frequency.exponentialRampToValueAtTime(160,Q+1.4),tt.gain.value=.4*pe,Ae.connect(at),at.connect(tt),tt.connect(y),tt.connect(R),Ae.start(Q),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Vt,Sn)=>zt(Vt,.11*(pe<1?.7:1),.03+Sn*.07,4.5)),He=.5,go()}else if(K==="werk"&&c!=="s"){let Z=m.createOscillator(),le=m.createGain();Z.type="sine",Z.frequency.setValueAtTime(110,Q),Z.frequency.exponentialRampToValueAtTime(41,Q+1.2),le.gain.setValueAtTime(.55,Q),le.gain.exponentialRampToValueAtTime(1e-4,Q+1.6),Z.connect(le),le.connect(y),Z.start(Q),Z.stop(Q+1.7);let pe=m.createBufferSource(),Ae=m.createBiquadFilter(),at=m.createGain();pe.buffer=Dn(1.3,1.8),Ae.type="lowpass",Ae.frequency.setValueAtTime(400,Q),Ae.frequency.exponentialRampToValueAtTime(5200,Q+.5),at.gain.value=.16,pe.connect(Ae),Ae.connect(at),at.connect(y),at.connect(R),pe.start(Q),(c==="s"?W?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:W?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((tt,Vt)=>zt(tt,.1-Vt*.012,.04+Vt*.09,4.2))}else if(K==="ring"){zt(1174.66,.075,0,3.6),zt(2349.32,.04,.02,3),zt(1760,.035,.09,3.2);let Z=m.createBufferSource(),le=m.createBiquadFilter(),pe=m.createGain();Z.buffer=Dn(1.1,1.6),le.type="bandpass",le.Q.value=1.1,le.frequency.value=1500,pe.gain.setValueAtTime(1e-4,Q),pe.gain.exponentialRampToValueAtTime(.04,Q+.12),pe.gain.exponentialRampToValueAtTime(1e-4,Q+1),Z.connect(le),le.connect(pe),pe.connect(y),pe.connect(R),Z.start(Q)}else if(K==="enger")zt(587.33,.03,.1,2);else if(K==="zuenden2"){let Z=m.createOscillator(),le=m.createOscillator(),pe=m.createGain();Z.type="sine",le.type="sine",Z.frequency.value=65.41,le.frequency.value=130.81;let Ae=m.createGain();Ae.gain.value=.3,le.connect(Ae),Ae.connect(pe),pe.gain.setValueAtTime(1e-4,Q),pe.gain.exponentialRampToValueAtTime(.4,Q+.02),pe.gain.exponentialRampToValueAtTime(1e-4,Q+1.4),Z.connect(pe),pe.connect(y),pe.connect(R),Z.start(Q),le.start(Q),Z.stop(Q+1.5),le.stop(Q+1.5);let at=m.createBufferSource(),tt=m.createBiquadFilter(),Vt=m.createGain();at.buffer=Dn(.7,3),tt.type="lowpass",tt.frequency.value=1500,tt.Q.value=.5,Vt.gain.value=.13,at.connect(tt),tt.connect(Vt),Vt.connect(y),Vt.connect(R),at.start(Q),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Sn,zn)=>zt(Sn[0],Sn[1],.02+zn*.045,4.2))}else if(K==="muendung"){let Z=rn[2+W%8];zt(Z,.05,0,3.4),zt(Z*1.5,.018,.06,2.6);let le=m.createOscillator(),pe=m.createGain();le.type="sine",le.frequency.value=Z/4,pe.gain.setValueAtTime(1e-4,Q),pe.gain.exponentialRampToValueAtTime(.07,Q+.12),pe.gain.exponentialRampToValueAtTime(1e-4,Q+1.6),le.connect(pe),pe.connect(y),le.start(Q),le.stop(Q+1.7)}else if(K==="zuenden")zt(1174.66,.11,0,3.6),zt(2349.32,.035,.015,2.2),zt(1760,.045,.11,3.2);else if(K==="welle")zt(rn[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(K==="tipp")zt(rn[4+W%9],.016,0,.8);else if(K==="funke")zt(1174.66,.09,0,3),zt(1760,.06,.12,3.4);else if(K==="feld")zt(1174.66,.045,0,2.6),zt(1760,.03,.12,2.8);else if(K==="bahn")zt(rn[2+W%7],.04,0,2.2);else if(K==="idee")Pt=d(W,0,1);else if(K==="wunsch"){let Z=Et[Math.min(Et.length-1,Math.floor(Pt*Et.length))];ci(Z,.13),zt(Z*1.5,.04,.07,2.2)}},ducke(K){Te=K,m&&j&&y.gain.setTargetAtTime(Wt(),m.currentTime,K?c==="s"?.7:.25:.8)},pegel(){if(!z)return 0;let K=new Float32Array(z.fftSize);z.getFloatTimeDomainData(K);let W=0;for(let Q=0;Q<K.length;Q++)W+=K[Q]*K[Q];return Math.sqrt(W/K.length)},zustand(){return m?m.state:"keiner"},leiser(){return Ke},stille(K){Math.abs(K-Ve)<.01||(Ve=K,m&&j&&!Te&&y.gain.setTargetAtTime(Wt(),m.currentTime,.6))},stilleWert(){return Ve}}})(r);function mr(c){let m=c.length,y=[];for(let x=0;x<m;x++){let R=c[Math.max(0,x-1)],z=c[Math.min(m-1,x+1)],q=(z[1]-R[1])/(z[0]-R[0]);if(x>0&&x<m-1){let Y=(c[x][1]-R[1])/(c[x][0]-R[0]),H=(z[1]-c[x][1])/(z[0]-c[x][0]);q=Y*H<=0?0:Math.sign(Y)*Math.min(Math.abs(q),3*Math.abs(Y),3*Math.abs(H))}y.push(q)}return function(x){let R=0;for(;R<m-2&&x>c[R+1][0];)R++;let z=c[R],q=c[R+1],Y=q[0]-z[0],H=d((x-z[0])/Y,0,1),ne=H*H,j=ne*H;return(2*j-3*ne+1)*z[1]+(j-2*ne+H)*Y*y[R]+(-2*j+3*ne)*q[1]+(j-ne)*Y*y[R+1]}}let Lv=1.35,bm=.25,od=[5,5],ld=null,jl=null,Sm=null,Em=null,wm=null,Tm=null,Am=null,Rm=null,Cm=null,$o=45,Dv=112;function Uv(){let c=Ee.aspect,m=Math.tan($o*Math.PI/360),y=c<.8;od=Ne.map(Ye=>Math.max(Ye.b/((y?.94:.7)*2*m*c),Ye.h/(.62*2*m)));let[x,R]=Ne,z=od,q=Yt,Y=Gt,H=P,ne=y?1.25:1;jl=mr([[0,Se],[H.auftakt,Se+.1],[H.ideen[0],Fe],[.106,Fe+(bt-Fe)*.205],[.13,Fe+(bt-Fe)*.494],[.152,Fe+(bt-Fe)*.759],[H.ideen[1],bt],[H.zuend,$e],[H.schuss,$e+C],[H.loesungen,$e+C+.55],[H.linie,$(b-1)+.35],[.32,-2.3],[.347,-1.15],[H.eintritt,je-.05],[H.bruch,0],[.378,3.4],[.392,5.2],[H.faecher,7.6],[H.lenken[0],Qe],[H.lenken[1],yt],[H.bahnen,yt+2.2],[.62,x.oben_s-2.8],[H.werk1[0],x.oben_s],[H.werk1[1],x.unten_s+.4],[H.werk1[2],x.unten_s+1.3],[H.andere,x.unten_s+4.8],[.762,R.oben_s-3.85],[H.werk2[0],R.oben_s],[H.werk2[1],R.unten_s+.4],[H.werk2[2],R.unten_s+1.3],[.875,R.unten_s+5],[.915,Y-2.5],[H.schluss,Y],[.945,Y+1.5],[1,Y+3]]);let j=y?.74:1,Te=[[0,.05,4.4],[H.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[H.ideen[1],.03,6.4],[.1815,-.02,5.95],[H.zuend,-.06,5],[H.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ye=>[Ye[0],jl(Ye[0])-Ye[1]*2*Ye[2]*j*m,Ye[2]*j]),Ke=Ye=>[Ye,jl(Ye)-Lv];ld=mr(Te.map(Ye=>[Ye[0],Ye[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Ke(.408),Ke(H.faecher),Ke(H.lenken[0]),Ke(H.lenken[1]),Ke(H.bahnen),Ke(.62),[.638,x.s-2.9],[H.werk1[1],x.s-.12],[H.werk1[2],x.s+.45],Ke(H.andere),Ke(.762),[.779,R.s-3],[H.werk2[1],R.s-.12],[H.werk2[2],R.s+.45],Ke(.875),[.915,Y-3.2],[.935,Y-.1],[1,Y]]));let He=y?(6*ht+1.6)/(2*m*c):Math.max(d(innerHeight/(224*m)*.93,6.4,9.2),4.9/(m*c)),ke=6.2;Dv=y?0:112,Sm=mr(Te.map(Ye=>[Ye[1],Ye[2]]).concat([[-3.3,6.3*j],[-1.6,(y?5.3:6)*ne],[-.4,(y?5.35:5.45)*ne],[1.5,5.6*ne],[4.2,He*.94],[6.5,He],[x.s-6.2,He],[x.s-1.6,z[0]],[x.s+.8,z[0]],[x.s+5.5,He],[R.s-6.5,He],[R.s-1.6,z[1]],[R.s+.8,z[1]],[q-2,ke],[q,ke]])),Em=mr([[Se-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[q,0]]),wm=mr([[Se-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[x.s-5.5,.5],[x.s-1.2,0],[x.s+.8,0],[x.s+4.5,.5],[R.s-5.5,.5],[R.s-1.2,0],[R.s+.8,0],[R.s+4.5,.5],[q-6,.5],[q-1,0],[q,0]]),Tm=mr([[Se-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[x.s-5.5,1.5],[x.s-1.2,0],[x.s+.8,0],[x.s+4.5,1.5],[R.s-5.5,1.5],[R.s-1.2,0],[R.s+.8,0],[R.s+4.5,1.5],[q-6,1.5],[q-1,0],[q,0]]),Ou=T0(),Am=mr([[Se-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Je],[q,Je]]),Rm=mr([[Se-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Je],[q,Je]]),Cm=mr([[Se-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[x.s-4,.42],[x.s-1.2,.24],[x.s+.8,.24],[x.s+5,.42],[R.s-4,.42],[R.s-1.2,.24],[R.s+.8,.24],[R.s+5,.42],[q-3,.4],[q-.5,.17],[q,.17]]),bm=.04*2*4.5*j*m*c,fe.uRadK.value=y?.85:1,io(y),Yv()}let cs=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let m=c.hasAttribute("data-lw-st3"),y=c.getAttribute(m?"data-lw-st3":"data-lw-st").split(","),x=R=>m?qe+R*nt:yn(R);return{el:c,von:x(+y[0]),bis:x(+y[1]),vonP:+y[0],d3:m,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(R=>({el:R,ab:x(+R.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),Pm=cs.find(c=>c.ort==="anfrage"),Mu=Pm?Pm.vonP:.935;function Im(c){let m=cs.length?cs[0].ort:"";return cs.forEach(y=>{y.ort&&c>=y.von-.004&&(m=y.ort)}),m}l&&cs.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Lm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),bu=e.querySelector(".lw-weg"),Jo=0;function Dm(){return Jo||(Jo=Math.max(1,(bu?bu.offsetHeight:i.scrollHeight)-innerHeight)),Jo}window.addEventListener("resize",function(){Jo=0}),window.addEventListener("load",function(){Jo=0});let ec=1,Fv=0;function Nv(){if(ec>cs.length||Fv++%3)return;let c=ec>1?cs[ec-1]:null,m=cs[ec]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),m&&!(m.sicht>0)&&(m.el.style.visibility="visible",m.el.style.opacity=".012"),ec++}let Um=-9,Fm=-9,Nm=0;function Bv(c,m){let y=innerHeight;Math.abs(c-Um)<1e-6&&Math.abs(m-Fm)<.004&&y===Nm||(Um=c,Fm=m,Nm=y,cs.forEach((x,R)=>{let z=x.dv||(x.dv=1/vd(xe(x.von))),q=x.db||(x.db=1/vd(xe(x.bis))),Y=x.von<=0?1:f(x.von-.004*z,x.von+.012*z,c),H=x.bis>=rt-1e-6?1:1-f(x.bis-.012*q,x.bis+.004*q,c),ne=Math.min(Y,H);if(ne<=0&&x.sicht===0&&!(x.bleibt&&c>x.bis&&c<x.bis+.06))return;let j=ne;if(x.bleibt){let Ke=1-f(x.bis+.03*q,x.bis+.044*q,c),He=Math.min(Y,Ke);j=Math.max(ne,He);let ke=j>.001?ne/j:0;x.el.style.setProperty("--lw-rest",ke.toFixed(3)),x.el.style.setProperty("--lw-glanz",d((He-ne)*1.4,0,1).toFixed(3))}if(x.sicht=j,x.el.style.opacity=j.toFixed(3),l){let Ke=j>.001;Ke!==x.daV&&(x.daV=Ke,x.el.style.visibility=Ke?"":"hidden")}let Te=R===0?-f(0,P.auftakt*1.12,c)*.12*y:(H-Y)*.07*y+((x.von+x.bis)/2-c)*60;x.el.style.transform="translate3d("+(x.ort==="anfrage"?0:-m*9).toFixed(1)+"px,"+Te.toFixed(1)+"px,0)",x.el.classList.toggle("lw-da",ne>.6),x.spaet.forEach(Ke=>{Ke.el.style.opacity=(f(Ke.ab,Ke.ab+.014/vd(xe(Ke.ab)),c)*(x.bleibt&&j>.001?ne/j:1)).toFixed(3)})}),Lm.forEach(x=>{let R=_t(x.getAttribute("data-lw-sprung"));x.setAttribute("aria-current",Math.abs(c-R)<.06?"true":"false")}))}function Su(c,m){window.scrollTo({top:qm(c)*Dm(),behavior:m?"auto":"smooth"})}cs.forEach((c,m)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Su(m===0?0:(c.von+c.bis)/2,!0)})}),Lm.forEach(c=>{c.addEventListener("click",function(){Su(_t(c.getAttribute("data-lw-sprung")))})});let Bm=document.querySelector("#menue [data-kontakt]");Bm&&Bm.addEventListener("click",function(c){c.preventDefault(),Su(rt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let m=Im(Math.max(0,us));m==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(m="linie"),c.href=c.getAttribute("href").split("#")[0]+(m&&m!=="anfang"?"#zu="+m:"")})});let tc=e.querySelector(".lw-weiter"),cd=tc?tc.querySelector("span"):null,zm=performance.now(),ud=!1,hd=0,tS=e.querySelector(".lw-start"),Br=null;function Ta(){let c=jt.laeuft();i.classList.toggle("lw-ton-an",c),Br&&(Br.setAttribute("aria-pressed",c?"true":"false"),Br.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Br.title=c?"Musik aus":"Musik an")}function fd(){i.classList.add("lw-gewaehlt"),hd=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Br=document.createElement("button"),Br.type="button",Br.className="rund lw-ton",Br.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Br,c.firstChild),Br.addEventListener("click",function(){jt.laeuft()||jt.aus()?jt.schalte():jt.start(),Ta(),fd()}));let m=e.querySelector("[data-lw-los]"),y=e.querySelector("[data-lw-leise]");m&&m.addEventListener("click",function(){jt.aus()?jt.schalte():jt.start(),Ta(),fd(),jt.ereignis("funke"),fe.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),y&&y.addEventListener("click",function(){jt.aus()||jt.schalte(),Ta(),fd()});let x="";try{x=sessionStorage.getItem("lw-ton")||""}catch{}if(x&&i.classList.add("lw-gewaehlt"),x==="an"){jt.start();let R=function(){jt.start(),Ta(),window.removeEventListener("pointerdown",R,!0),window.removeEventListener("keydown",R,!0)};window.addEventListener("pointerdown",R,!0),window.addEventListener("keydown",R,!0)}Ta()})();let dd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Oi=e.querySelector(".lw-live"),pd=Oi?Oi.querySelector("iframe"):null,zv=Oi?Oi.querySelector("[data-lw-live-name]"):null,Ov=Oi?Oi.querySelector("[data-lw-live-neu]"):null,er=!1;function Om(c){let m=Ne[c],y=dd[c];if(!Oi||er)return;let x=y.getBoundingClientRect();Oi.style.setProperty("--x",x.left+"px"),Oi.style.setProperty("--y",x.top+"px"),Oi.style.setProperty("--w",x.width+"px"),Oi.style.setProperty("--h",x.height+"px"),zv.textContent=m.name,Ov.href=m.url.split("?")[0],pd.title="Website "+m.name,pd.src=m.url,Oi.hidden=!1,Oi.offsetWidth,Oi.classList.add("lw-auf"),i.classList.add("lw-fest"),er=!0,jt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+m.name);let R=Oi.querySelector("[data-lw-live-zu]");R&&R.focus()}function Eu(c){if(er){if(er=!1,Oi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),jt.ducke(!1),setTimeout(function(){er||(Oi.hidden=!0,pd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}zd.getDelta(),hd=performance.now()+7e3}}if(dd.forEach((c,m)=>{c.addEventListener("click",function(){jt.start(),Ta(),Om(m)})}),Oi){let c=Oi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Eu(!1)})}window.addEventListener("popstate",function(){Eu(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&er&&Eu(!1)});let Aa=e.querySelector("form"),Qo=0,kv=0;function Hv(){if(!Aa)return;let c=y=>{let x=Aa.querySelector('[name="'+y+'"]');return x&&x.value.trim()?1:0},m=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");m>Qo&&jt.ereignis("feld"),Qo=m,Aa.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Aa&&(Aa.addEventListener("input",function(){fe.uPuls.value=Math.min(1,fe.uPuls.value+.5),jt.ereignis("tipp",kv++),Hv()}),Aa.addEventListener("focusin",function(){fe.uPuls.value=Math.max(fe.uPuls.value,.6),jt.start(),Ta()}));let md=!1,Ra=0,us=0,wu=0,nc=0,mn=-1,ic=0,Pi=0,Ca=0,Pa=0,zr=0,ia=0,Ia=!1,tr=null,km=0,oo=0,La=0,sc=0;window.addEventListener("wheel",function(c){!er&&c.deltaX&&(La=d(La+c.deltaX*.0018,-1,1)),!er&&mn>.985&&c.deltaY&&(Or=d(Or+c.deltaY*.0011,0,1))},{passive:!0});let Or=0,Tu=null;window.addEventListener("touchstart",function(c){Tu=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Tu===null||!c.touches[0]||mn<.985)return;let m=c.touches[0].clientY;Or=d(Or+(Tu-m)*.0025,0,1),Tu=m},{passive:!0}),document.addEventListener("keydown",function(c){mn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Or=d(Or+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Or=d(Or-.15,0,1)))}),document.addEventListener("keydown",function(c){er||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?La=d(La-.55,-1,1):c.key==="ArrowRight"&&(La=d(La+.55,-1,1)))});let Hm=1960,Vm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Vv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Gm=c=>m=>{let y=0;for(;y<c.length-2&&m>c[y+1][0];)y++;let x=c[y],R=c[y+1];return x[1]+(R[1]-x[1])*f(x[0],R[0],m)},Au=re?[[.528,0],[.54,.7],[.612,.7],[.622,0]]:null,gd=Gm((c=>{if(!Au)return c;let m=c.findIndex(y=>y[0]>=Au[0][0]);return c.slice(0,m).concat(Au,c.slice(m))})(l?Vv:Vm)),gr={r:Hm/1400},sa=4e3,kr=new Float64Array(sa+1);{let c=1/sa,m=R=>{let z=0,q=R(0);for(let Y=1;Y<=sa;Y++){let H=R(Y*c);z+=(q+H)*c/2,q=H}return z};gr.f=1+(gr.r-1)/m(Gm(Vm));let y=0,x=gd(0);for(let R=1;R<=sa;R++){let z=gd(R*c);y+=(x+z)*c/2,x=z,kr[R]=y}if(l||Au||nt){gr.r=1+(gr.f-1)*y;let R=(gr.r+nt)*1400-Hm;if(bu&&R>.5){let z=document.createElement("div");z.style.height=R.toFixed(1)+"vh",bu.appendChild(z),Jo=0}}for(let R=0;R<=sa;R++)kr[R]=R*c+(gr.f-1)*kr[R]}function vd(c){return 1+(gr.f-1)*gd(c)}function Wm(c){let m=d(c,0,1)*sa,y=Math.min(sa-1,Math.floor(m));return kr[y]+(kr[y+1]-kr[y])*(m-y)}function Xm(c){c=d(c,0,gr.r);let m=0,y=sa;for(;y-m>1;){let x=m+y>>1;kr[x]<=c?m=x:y=x}return d((m+(c-kr[m])/Math.max(1e-12,kr[y]-kr[m]))/sa,0,1)}function qm(c){return c=d(c,0,rt),d((Wm(xe(c))+(c>qe?Math.min(c-qe,nt):0))/(gr.r+nt),0,1)}function Gv(c){let m=d(c,0,1)*(gr.r+nt),y=Wm(qe);return m<=y?Xm(m):m<=y+nt?qe+(m-y):Xm(m-nt)+nt}function Zm(c){return qm(yn(c))}function Ru(){Ra=tr!==null?tr:Gv(d((window.scrollY||i.scrollTop)/Dm(),0,1)),nc=xe(Ra)}window.addEventListener("scroll",function(){Ru(),zm=performance.now(),(window.scrollY||0)>30&&(ud=!0,nc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let ra=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let m=c.clientX/innerWidth*2-1,y=c.clientY/innerHeight*2-1;if(km+=Math.hypot(m-Ca,y-Pa),Ca=m,Pa=y,Ia=!0,md=c.pointerType==="mouse",ra&&c.pointerType==="mouse"){ra.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",ra.classList.add("lw-an");let x=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ra.classList.toggle("lw-tauchen",!!(x&&x.hasAttribute("data-lw-tauch"))),ra.classList.toggle("lw-klick",!!(x&&!x.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Ia=!1,ra&&ra.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Ia=!1)});let Cu=new su,iS=h(),vr=h(),Ym=new ir,jo=h();function Wv(c,m,y){return Cu.setFromCamera({x:c,y:-m},Ee),Ee.getWorldDirection(vr),Ym.setFromNormalAndCoplanarPoint(vr,jo),Cu.ray.intersectPlane(Ym,y)}window.addEventListener("pointerdown",function(c){if(er)return;let m=c.target;if(m&&m.closest&&m.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let y=Wv(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());y&&(fe.uWelle1.value.set(y.x,y.y,y.z,fe.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!jt.aus()&&(jt.start(),Ta()),jt.ereignis("welle"))});let Km=e.querySelector(".lw-buehne"),Ds={w:0,h:0,pr:0,sch:0};function xd(){let c=Km.clientWidth||innerWidth,m=Km.clientHeight||innerHeight,y=c/m,x=S.getPixelRatio(),R=m;l&&Ds.w===c&&Ds.pr===x&&Ds.sch===ze&&Math.abs(m-Ds.h)<Ds.h*.22&&(R=Ds.h),(Ds.w!==c||Ds.h!==R||Ds.pr!==x||Ds.sch!==ze)&&(Ds.w=c,Ds.h=R,Ds.pr=x,Ds.sch=ze,S.setSize(c,R,!1),ao.setPixelRatio(x),ao.setSize(c,R),qi.setSize(Math.max(2,Math.round(c*x*(l?.5:.75))),Math.max(2,Math.round(R*x*(l?.5:.75))))),li.uniforms.uAufl.value.set(c*x,R*x),Ee.aspect=y,$o=y>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/y)*180/Math.PI,45,92),Ee.fov=$o,Ee.updateProjectionMatrix();let z=R*x;fe.uSeit.value=y,fe.uTanH.value=Math.tan($o*Math.PI/360),fe.uBildPx.value=z,fe.leereGroesse.value=z*.012,fe.staubGroesse.value=z*.014,fe.ideenGroesse.value=z*.028,fe.flussGroesse.value=z*.01,Uv(),mn=-1,el.forEach(q=>{q.breit=0}),typeof al<"u"&&al&&al.groesse&&al.groesse(y)}let $m=e.querySelector(".lw-schilder"),el=[],rc=h();function ac(c,m){let y=document.createElement("span");y.className="lw-schild"+(m?" "+m:""),y.innerHTML=c,$m&&$m.appendChild(y);let x={el:y,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(R,z,q){let Y=d(R||0,0,1),H=1;if(x.k=1,Y>.004){rc.copy(x.ort).applyMatrix4(Ee.matrixWorldInverse);let ne=-rc.z;if(ne<.3)Y=0;else{Y*=f(x.nah*.5,x.nah,ne)*(1-f(x.fern*.7,x.fern,ne)),H=x.fest?1:d(5.5/ne,x.kMin||.55,x.kMax||1.3),x.zug&&(H*=1-.3*x.zug),x.k=H,rc.applyMatrix4(Ee.projectionMatrix),x.breit||(x.breit=Math.max(y.offsetWidth,x.platz?x.platz.offsetWidth:0)||1);let j=x.breit*H/2;x.x=x.randX?x.randX>0?innerWidth-16-j:16+j:d((rc.x*.5+.5)*innerWidth+(z||0)+x.seite*(j+x.luft),j+10,innerWidth-j-10),x.y=(-rc.y*.5+.5)*innerHeight+(q||0)+x.hoch,Y*=f(l?112:64,l?150:104,x.y)}}if(Y<=.004){x.da&&(x.da=!1,y.style.opacity="0",y.style.visibility="hidden");return}x.da||(x.da=!0,y.style.visibility="visible"),y.style.opacity=Y.toFixed(3),y.style.transform="translate3d("+x.x.toFixed(1)+"px,"+x.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+H.toFixed(3)+")"}};return el.push(x),x}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){el.forEach(c=>{c.breit=0})});let Pu=e.querySelector(".lw-satzpunkt"),tl=cs.length?cs[0].el:null,gi=h(),oc=h(),sS=h(),Yi=h(),lo=0,rS=0,aS=0,oS=0,Xv=-1,co=0,lS=0,Jm=0,Qm=0,jm=0,Da=h(),e0=h(),cS=h(),Us=h(),t0=h(),nl=new fi,n0=new fi;function uS(c,m){if(lo<.3)return-1;let y=-1,x=l?38:26;for(let R=0;R<bi;R++){let z=ut[R];if(z.sx<-900)continue;let q=Math.hypot(z.sx-c,z.sy-m);q<x&&(x=q,y=R)}return y}let qv=null,hS=6,Iu=-9,_d=.5,yd=2.2,Lu=-1,i0=0,Md=!1,s0=0,r0=0,fS=null,il=-9,bd=-99,Sd=0,a0=.8,Zv=.02,o0=.095,Ki=0,xr=0,uo=0,Du=Ai,ho=null,Hr=-99,Ed=-99,wd=null,l0=new fi,c0=new fi,Td=h(),u0=new fi,lc=0,sl=0,Ad=-9,h0=!1,cc=h(0,-$e,0),uc=0,hc=0;function f0(c,m){let y=f(Se+.05,Se+.7,c)*(1-f(Fe+.9,bt-.45,c));return m.set(Math.sin((c-Se)*1.9)*bm*y,-c,0)}function dS(c,m,y){Cu.setFromCamera({x:c/innerWidth*2-1,y:-(m/innerHeight*2-1)},Ee);let x=Cu.ray;return Math.abs(x.direction.z)<1e-5?null:y.copy(x.direction).multiplyScalar(-x.origin.z/x.direction.z).add(x.origin)}function Yv(){ut.forEach(function(c){f0(Fe+(bt-Fe)*c.g,c.heim).add(c.ab)})}let fc=ac(Me.funke,l?"lw-marke lw-mittig":"lw-marke");l?fc.hoch=30:(fc.seite=1,fc.luft=20),fc.wo=function(){return fc.ort.copy(gi),f(P.funke[0]+.001,P.funke[0]+.012,mn)*(1-f(P.funke[1]-.01,P.funke[1]+.001,mn))};function Uu(c,m){let y=ac(c,"lw-wunsch");return y.kMin=.98,l?(y.seite=m?1:-1,y.luft=-22,y.hoch=-19,y.kMax=1):(y.seite=m?1:-1,y.luft=13,y.el.classList.add(m?"lw-nach-rechts":"lw-nach-links")),y}let d0=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',Kv=Me.fest.slice(),Fu=[];function $v(){let c=Kv.shift();if(!c){let m=Me.versteckt.filter(y=>Fu.indexOf(y)<0);c=m[Math.floor(Math.random()*m.length)]||Me.versteckt[0]}return Fu.push(c),Fu.length>10&&Fu.shift(),c}let Jv=[];for(let c=0;c<6;c++){let m=Uu("",!0);m.el.classList.add("lw-versteckt"),m.pt=-1,m.a=0,m.ziel=0,m.rechts=null,m.wo=function(){if(m.pt<0||m.a<.004)return 0;let y=ut[m.pt];m.ort.copy(y.ort);let x=y.sx>=innerWidth/2;return x!==m.rechts&&(m.rechts=x,m.seite=x?1:-1,m.breit=0,l||(m.el.classList.toggle("lw-nach-rechts",x),m.el.classList.toggle("lw-nach-links",!x))),m.a},Jv.push(m)}let ki=ut.map((c,m)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,m)),Rd=(function(){let c=Me.versteckt.slice();for(let m=c.length-1;m>0;m--){let y=Math.floor(_()*(m+1)),x=c[m];c[m]=c[y],c[y]=x}return Me.fest.concat(c).map(function(m){let y=Uu(d0(m),!0);y.el.classList.add("lw-versteckt"),y.text=m,y.id=null,y.hoch0=y.hoch;let x=null;return y.wo=function(){let R=y.id;return!R||R.lbl<.004?(x=null,y.zug=0,0):(y.ort.copy(R.ort),x===null&&(x=R.sx>=Es||R.sx<-900,y.seite=l?0:x?1:-1,y.breit=0,l||(y.el.classList.toggle("lw-nach-rechts",x),y.el.classList.toggle("lw-nach-links",!x)),y.el.classList.remove("lw-plopp"),y.el.offsetWidth,y.el.classList.add("lw-plopp")),y.hoch=y.hoch0+(R.schieb||0),y.zug=R.zug||0,R.lbl*(R.dimm===void 0?1:R.dimm)*f(ks-8,ks-34,R.sy+y.hoch+12))},y})})(),Nu=()=>Rd.find(c=>!c.id)||Rd.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Rd.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,m)=>(c.id.seit||0)-(m.id.seit||0))[0];function Qv(c){if(c.schild)return!0;let m=Nu();return m?(m.id&&(m.id.schild=null,m.id.spruch=null),m.id=c,c.schild=m,c.spruch=m.text,!0):!1}ut.forEach(function(c){if(!c.text)return;let m=Uu(c.text,c.ab.x>0);if(!c.versteckt){m.wo=function(){return m.ort.copy(c.ort),c.sicht};return}m.el.classList.add("lw-versteckt");let y=null,x=!1;m.wo=function(){if(c.sicht<.004)return x=!1,0;x||(x=!0,m.el.innerHTML=d0($v()),m.breit=0),m.ort.copy(c.ort);let R=c.sx>=innerWidth/2;return R!==y&&(y=R,m.seite=R?1:-1,m.breit=0,l||(m.el.classList.toggle("lw-nach-rechts",R),m.el.classList.toggle("lw-nach-links",!R))),c.sicht}});let Es=0,aa=0,Cd=cs.find(c=>c.ort==="ideen")||null,p0=Cd?Cd.el.querySelector("h2"):null,ks=600,jv=["funke","linie","loesungen"].map(c=>cs.find(m=>m.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function ex(){let c=p0?p0.getBoundingClientRect().top-(Cd.sicht<.5?innerHeight*.075:0):innerHeight*.74;jv.forEach(m=>{m.s.sicht>.03&&(c=Math.min(c,m.h2.getBoundingClientRect().top))}),ks=c}function Pd(c,m){let y=innerWidth,x=innerHeight;if(c.sx<-900)return!1;let R=c.schild||Nu(),z=(R&&(R.breit||R.el.offsetWidth)||230)*d(5.5/Math.max(.5,fe.uFokus.value-c.nah),.98,1.3);if(l)return(m?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ks-60:c.vz<.1||c.sy<120||c.sy>ks-26)?!1:!(Math.abs(c.sy-19-aa)<32&&Math.abs(d(c.sx,z/2+10,y-z/2-10)-Es)<z/2+22);if(m){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(x*.69,ks-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ks-30||c.sx<8||c.sx>y-8)return!1;let q=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Es;if((q?y-c.sx:c.sx)<13+z+(m?18:0))return!1;let Y=q?c.sx:c.sx-13-z,H=q?c.sx+13+z:c.sx;return!(Math.abs(c.sy-aa)<34&&Es>Y-26&&Es<H+26)}function tx(c){let m=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=ks-26&&c.sx>20&&c.sx<m-20;if(c.sy<80||c.sy>ks-30||c.sx<8||c.sx>m-8)return!1;let y=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?m-c.sx:c.sx)>=13+y*.9}let m0=new fi,Id=h(),g0=h(),dc=h();function nx(c){let m=co;if(m<.05)return 1.5;g0.set(Us.x/m,Us.y/m,0),Id.copy(c.weit).applyQuaternion(nl);let y=innerHeight/(2*Math.tan(Ee.fov*Math.PI/360)),x=fe.uFokus.value,R=Math.max(.01,Id.length()),z=0;for(let q=1;q<=6;q++){let Y=q*.25;m0.setFromAxisAngle(g0,m*Y),dc.copy(Id).applyQuaternion(m0);let H=y/Math.max(1,x-dc.z),ne=Es+dc.x*H,j=aa-dc.y*H;if(dc.z/R<.06||j<96||j>ks-36||ne<40||ne>innerWidth-40)break;z=Y}return z}function ix(c){let m=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ks-56)return!1;if(l)return!0;let y=c.schild||Nu(),x=(y&&(y.breit||y.el.offsetWidth)||230)*1.06,R=c.sx>=Es;if((R?m-c.sx:c.sx)<13+x+10)return!1;let z=R?c.sx:c.sx-13-x,q=R?c.sx+13+x:c.sx;return!(Math.abs(c.sy-aa)<34&&Es>z-26&&Es<q+26)}function sx(c){let m=c.schild||Nu(),y=(m&&m.breit||230)*1.1,x=c.sx>=Es,R=l?d(c.sx,y/2+10,innerWidth-y/2-10)-y/2:x?c.sx:c.sx-15-y,z=R+y+(l?0:15),q=c.sy+(l?-19:0);for(let Y=0;Y<ki.length;Y++){let H=ut[ki[Y]];if(H===c||!(H.zeigen&&H.t===0||H.lbl>.02)||H.sx<-900)continue;if(Math.abs(H.sy-c.sy)<26&&Math.abs(H.sx-c.sx)<70)return!1;let ne=H.schild;if(!ne)continue;let j=(ne.breit||230)*(ne.k||1)/2,Te=ne.da?ne.x:H.sx+(ne.seite||0)*(j+13),Ke=ne.da?ne.y:H.sy;if(Math.abs(Ke-q)<42&&R<Te+j+16&&z>Te-j-16)return!1}return!0}function v0(c){let m=c.schild;if(!m||c.sx<-900)return 0;let y=(m.breit||230)*(m.k||1)/2,x=(m.seite||0)*(y+(m.luft||13));for(let R=0;R<ki.length;R++){let z=ut[ki[R]];if(z===c||!(z.lbl>.03)||!z.schild||!z.schild.da)continue;let q=z.schild,Y=q.breit*(q.k||1)/2;for(let H=1;H<=5;H++){let ne=H/6,j=c.sx+(Es-c.sx)*ne+x,Te=c.sy+(aa-c.sy)*ne+(m.hoch||0);if(Math.abs(j-q.x)<y+Y+10&&Math.abs(Te-q.y)<30)return 0}}return 1}ai.forEach(function(c,m){let y=Uu(c.text,c.seite>0),x=$(m),R=m===0,z=m===b-1;y.el.classList.add("lw-antwort","lw-zufluss"),c.schild=y,l?(y.randX=c.seite,y.hoch=-34,y.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(y.luft=6,y.hoch=2),y.wo=function(){let q=fe.uFront.value,Y=q-x;return!(mn>P.zuend)||Y<-ve-ee||Y>1.6?0:(y.ort.copy(c.p[0]),l?(R?f(-ve+.05,-ve+.3,Y):f(-ee-.02,-ee+.08,Y))*(1-(z?f(.25,.5,Y):f(-.08,.02,Y))):f(-ve,-ve+.28,Y)*(1-f(.9,1.3,Y)))}});let rx=1.9,x0=.14,ax=.96,ox=2.2,_0=.995,Ld=c=>_0-o0-c*Zv,y0=-9,M0=0;function lx(c,m,y){let x=Math.tan(Ee.fov*Math.PI/360),R=d(y,Se,je);f0(R,oc),Ee.getWorldDirection(vr);let z=2*Math.max(.5,Yi.copy(oc).sub(Ee.position).dot(vr))*x/innerHeight,q=1-f(Fe+.9,bt-.45,R);oc.x+=zr*20*z*q*oo,oc.y-=ia*12*z*q*oo,gi.copy(oc),vi.copy(gi).project(Ee),Es=(vi.x*.5+.5)*innerWidth,aa=(-vi.y*.5+.5)*innerHeight;let Y=we.material.uniforms,H=1,ne=0,j=2.4,Te=m*.045/P.auftakt,Ke=Math.exp(-Math.pow((Te-.036)/.0055,2));r0<.034&&Te>=.034&&Te<.05&&Pi>0&&(jt.ereignis("zuenden"),Iu=At,_d=At*7.31%1),r0=Te,Te<.05?(H=f(.031,.037,Te),ne=0,j=2.4,Pu&&(Pu.style.opacity=(1-f(.016,.025,Te)).toFixed(3)),tl&&(tl.style.setProperty("--lw-weg",f(.004,.026,Te).toFixed(3)),tl.style.setProperty("--lw-fort",f(.002,.012,Te).toFixed(3))),Md=!1):Md||(Md=!0,Pu&&(Pu.style.opacity="0"),tl&&(tl.style.setProperty("--lw-weg","1"),tl.style.setProperty("--lw-fort","1")));let He=(y-Fe)/(bt-Fe),ke=ue(m),Ye=ke>0&&m<ae;Sd=He;let vt=!Ye&&m>=ae?bi:0,lt=0,rn=0,Et=0,Pt=!1;{let Qt=d((m-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);uo=1-(1-Qt)*(1-Qt)*(1-Qt)}{let Qt=d((m-P.eng[0])/(P.zuend-P.eng[0]),0,1);Ki=Qt*Qt*(.55+.45*Qt)}if(xr=f(P.zuend-.003,P.zuend+.0015,m),Du=(Bi+(Ai-Bi)*Math.pow(1-Ki,1.25))*(.1+.9*uo),Ye){let Qt=fe.uZug.value*.18/(bt-Fe),Gn=f(.03,.4,Math.abs(fe.uZug.value)),Bn=f(.3,1,ke)*(1-f(ae-.0035,ae-4e-4,m));lo=f(ro[0],ro[1],He)*(1-f(ro[2],ro[3],He));{let Fn=Ia?Ca-Jm:0,ge=Ia?Pa-Qm:0;Jm=Ca,Qm=Pa;let Ft=Math.abs(Fn)<.4&&Math.abs(ge)<.4?1:0,ui=1-Math.exp(-c*5),Rn=Math.max(c,.008),pi=1-Math.exp(-c*9);uc+=(Ca-uc)*pi,hc+=(Pa-hc)*pi;let Cn=Math.max(Math.abs(uc),Math.abs(hc)),_n=Math.hypot(uc,hc)||1,ii=rx*Math.pow(d((Cn-x0)/(ax-x0),0,1),ox)*oo*(md?1:0),rs=(-(Fn/Rn)*1.35*Ft-uc/_n*ii-sc*1+(l?.3:.03))*Bn,Qi=(-(ge/Rn)*1.35*Ft-hc/_n*ii-d(Pi*22,-.5,.5)*Bn*(1-f(.45,.62,He)))*Bn;Us.x+=(Qi-Us.x)*ui,Us.y+=(rs-Us.y)*ui;{let nn=Math.hypot(Us.x,Us.y);nn>3.4&&Us.multiplyScalar(3.4/nn)}let _i=Math.hypot(Us.x,Us.y);_i>1e-5&&(t0.set(Us.x/_i,Us.y/_i,0),n0.setFromAxisAngle(t0,_i*c),nl.premultiply(n0).normalize(),jm+=_i*c),co=_i}Ee.getWorldDirection(vr),e0.copy(Ee.position).sub(gi).normalize(),Td.set(0,-y,0),l0.copy(u0).invert().premultiply(Ua),u0.copy(Ua);let Wn=fr;for(let Fn=0;Fn<bi;Fn++){let ge=ut[Fn],Ft=d((He-(ge.g-ge.reise))/ge.reise,0,1);Ft>0&&!ge.los&&(ge.flugMit=!!(ge.zeigen&&ge.schild));let ui=Ft>0&&ge.flugMit,Rn=ui?Ft*(.55+.45*Ft):Ft*Ft*(.3+.7*Ft);if(ge.eFlug=Rn,Ft>0&&Ft<1){(ge.eAlt===null||ge.eAlt===void 0)&&(ge.eAlt=Rn,ge.ev=0,ge.bew=0);let nn=(Rn-ge.eAlt)/Math.max(c,.001),si=Math.sign(ge.ev)*f(.05,.25,Math.abs(ge.ev));ge.eAlt=Rn,ge.ev+=(nn-ge.ev)*(1-Math.exp(-c*6)),ge.bew+=(si-ge.bew)*(1-Math.exp(-c*(si*ge.bew>=0&&Math.abs(si)>Math.abs(ge.bew)?7:4.5)))}else ge.eAlt=null,ge.ev=0,ge.bew=0;let pi=f(ge.geb,ge.geb+.26,ke);ge.eb=pi;let Cn=.8+.2*Math.sin(At*(.45+ge.k%.9)+ge.k)+.55*Math.pow(Math.max(0,Math.sin(At*(.11+ge.k*7.7%.09)+ge.k*3.1)),60),_n=pi*(1-f(.88,1,Ft)),ii=.024*(1-Rn);if(Da.copy(ge.heim),!ge.text||ge.versteckt){vi.copy(gi).addScaledVector(ge.weit,1+.6*(1-pi)*(1-pi)),Da.lerp(vi,lo);let nn=ge.weit.dot(e0),si=nn/Math.max(.01,ge.weit.length());ge.dvz=(ge.dvz||0)+((si-(ge.vz||0))/Math.max(c,.001)-(ge.dvz||0))*(1-Math.exp(-c*4)),ge.vz=si,ge.nah=nn}if(Ft>0){if(ge.los||(ge.los=h().copy(Da),ge.tVor=Ft,ge.tBew=At,Ft<.7&&(ge.flugMit||ge.hell>1.2)&&(ge.schweif=xu())),Ft>ge.tVor+1e-6&&(ge.tBew=At),ui){let nn=f(0,.4,Ft)*d((Ft-ge.tVor)/Math.max(c,.001)/.25,0,1);nn>.001&&(c0.identity().slerp(l0,nn),ge.los.sub(Td).applyQuaternion(c0).add(Td))}ge.tVor=Ft,Da.copy(ge.los)}else ge.los=null,ge.flugMit=!1;if((Ft<=0||Ft>=1)&&ge.schweif>=0){let nn=ge.schweif*(is+1)*2;for(let si=0;si<(is+1)*2;si++)Wn.aa[nn+si]=0;Yl(ge)}ge.t=Ft;let rs=Math.exp(-Math.max(0,At-ge.klick)*1.6),Qi=d(Ft-Qt/ge.reise,0,1);ge.ort.set(Da.x+Math.sin(At*.33+ge.k)*ii,Da.y+Math.sin(At*.29+ge.k*1.7)*ii,Da.z).lerp(gi,Rn);{let nn=ui?Qi*(.55+.45*Qi):Qi*Qi*(.3+.7*Qi);Yi.copy(Da).lerp(gi,nn)}if(ge.schweif>=0&&ge.los){let nn=Math.abs(ge.bew||0),si=(ge.bew||0)<0,Rt=(ui?.24:.17)*f(0,.7,nn),J=_n*f(0,.09,Ft)*(1-f(.8,.97,Ft))*(ui?.62:.2*Math.min(1.5,ge.hell))*f(0,.45,nn),me=(ui?7.5:4.2)*(l?.8:1);oa.copy(gi).sub(ge.los).normalize();for(let et=0;et<=is;et++){let Zt=(ge.schweif*(is+1)+et)*2,kn=et*Rt/is,hs=si?Math.min(1,Rn+kn):Math.max(0,Rn-kn);vi.copy(ge.los).lerp(gi,hs),Wn.pos.set([vi.x,vi.y,vi.z,vi.x,vi.y,vi.z],Zt*3),Wn.tan.set([oa.x,oa.y,oa.z,oa.x,oa.y,oa.z],Zt*3),Wn.aa[Zt]=Wn.aa[Zt+1]=(si?Rn+kn<1:Rn>kn)?J:0,Wn.bb[Zt]=Wn.bb[Zt+1]=me*(1-.82*et/is)}Pt=!0}_n>.05?(vi.copy(ge.ort).project(Ee),ge.sx=(vi.x*.5+.5)*innerWidth,ge.sy=(-vi.y*.5+.5)*innerHeight):ge.sx=-999,ge.hov=ge.lbl,Qr.set([ge.ort.x,ge.ort.y,ge.ort.z,Yi.x,Yi.y,Yi.z],Fn*6);let _i=ge.schweif>=0&&Ft>0?f(0,.12,Ft)*f(0,.5,Math.abs(ge.bew||0)):0;jr[Fn*2]=_n*ge.hell*(Cn+1.3*Rn)*(1+1.4*ge.hov+2.2*rs+(ui?.9:.5)*_i),jr[Fn*2+1]=_n*ge.hell*(Ft>0&&Ft<1?1:0)*Gn*(ge.schweif>=0?.35:1),ea[Fn*2]=ge.gr*(1+.6*ge.hov+.9*rs+(ui?.35:.15)*_i),$l[Fn*2]=$l[Fn*2+1]=Math.min(1,ge.hov*1.6+(ui?1:0)),ge.sicht=ge.versteckt?ge.hov*_n:f(ge.auf,ge.auf+.07,He)*(1-f(.55,.92,Ft)),vt+=f(0,.028,He-ge.g);{let nn=(He-ge.g)/.06;nn>0&&nn<1&&(lt+=Math.sin(nn*Math.PI)*(1-nn))}He>=ge.g&&rn++,Ft>=.94&&Et++}lt=Math.min(lt,1.1),sl+=(lt-sl)*(1-Math.exp(-c*5)),lt=sl;{let Fn=l?2:6,ge=1-Math.exp(-c*7),Ft=He>a0,ui=innerWidth,Rn=co<.5,pi=Rn?1.5:.7;ex(),He<a0-.02&&ut.forEach(Rt=>{Rt.fin=!1}),ki.forEach(Rt=>{let J=ut[Rt];J.t>=.985?J.zeigen&&(J.zeigen=!1,J.sperre=At+2):J.t>0&&J.t<.9&&Pi<0&&J.flugMit&&!J.zeigen&&J.schild&&J.schild.id===J?(J.zeigen=!0,J.seit=At,J.dimm=1):J.zeigen&&J.t===0&&!(Ft&&J.fin?J.sx>0&&J.sx<ui&&J.sy>60&&J.sy<ks-24&&J.vz>-.3:At-J.seit<pi?tx(J):Pd(J,!1))&&(J.zeigen=!1,J.fin=!1,J.sperre=At+1.2)}),He<il-.02&&(il=-9);let Cn=-1,_n=9;for(let Rt=0;Rt<bi;Rt++){let J=ut[Rt],me=J.g-J.reise;J.t===0&&me>He&&me<_n&&(_n=me,Cn=Rt)}let ii=(Rt,J)=>v0(ut[J])-v0(ut[Rt])||ut[Rt].seit-ut[J].seit,rs=Rt=>!ki.some(J=>ut[J].fin&&ut[J].finPlatz===Rt&&(ut[J].zeigen||ut[J].t>0&&ut[J].t<1));if(Ft){let Rt=ki.filter(J=>{let me=ut[J];return me.zeigen&&me.t===0&&!me.fin}).sort(ii);for(let J=Rt.length-1;J>=0;J--){let me=ut[Rt[J]],et=0;for(;et<Fn&&!(rs(et)&&Ld(et)>=He+.003);)et++;let Zt=et<Fn?Ld(et):He+.003,kn=Math.min(o0,_0-Zt);if(kn<.03){me.zeigen=!1;continue}me.g=Zt+kn,me.reise=kn,me.fin=!0,me.finPlatz=et<Fn?et:-1}}else if(Cn>=0&&!ut[Cn].zeigen&&_n-He<.03&&Pi>0&&_n-il>.055){let Rt=ki.filter(me=>ut[me].t>0&&ut[me].t<.985&&ut[me].flugMit&&ut[me].schild).map(me=>ut[me].schild.seite),J=ki.filter(me=>{let et=ut[me];return et.zeigen&&et.t===0&&et.lbl>.5&&At-et.seit>.9&&(l?!Rt.length:Rt.indexOf(et.schild.seite)<0)}).sort(ii)[0];if(J!==void 0){let me=ut[Cn],et=ut[J];[me.g,et.g]=[et.g,me.g],[me.reise,et.reise]=[et.reise,me.reise],et.reise=.17,et.g=_n+.17,il=_n}}let Qi=ki.filter(Rt=>{let J=ut[Rt];return J.zeigen&&J.t===0||J.lbl>.02&&(!l||J.t===0)}).length,_i=Rn?ke<.95?.4:.22:.14,nn=!Ft;if(Ft)for(let Rt=0;Rt<Fn;Rt++)rs(Rt)&&Ld(Rt)>=He+.03&&(nn=!0);let si=Ft&&!nn&&Qi<2;if(si&&(nn=!0),Qi<Fn&&nn&&ke>.2&&At-Ad>_i){let Rt=ki.filter(J=>{let me=ut[J];return!me.zeigen&&me.t===0&&me.eb>.55&&!(me.sperre>At)&&(Ft&&!si||me.g-me.reise-He>(si?.015:.035))&&(Rn?Pd(me,!0):ix(me)&&(me.dauer=nx(me))>=(Qi<2?.5:.75))}).sort((J,me)=>Rn?ut[me].nah-ut[J].nah:ut[me].dauer-ut[J].dauer||ut[me].nah-ut[J].nah);for(let J=0;J<Rt.length&&Qi<Fn&&At-Ad>_i;J++){let me=ut[Rt[J]];if(sx(me)&&Qv(me)&&(me.zeigen=!0,me.seit=At,me.schieb=0,me.dimm=1,me.fin=si,me.finPlatz=-1,me.vzMin=Rn?.1:-.02,Qi++,Ad=At,co>.2&&At-y0>.28&&(y0=At,jt.ereignis("tipp",Rt[J])),!Ft)){let et=null;for(let Zt=0;Zt<bi;Zt++){let kn=ut[Zt];!kn.zeigen&&kn.t===0&&(!et||kn.g-kn.reise>et.g-et.reise)&&(et=kn)}et&&et.g-et.reise>me.g-me.reise&&([me.g,et.g]=[et.g,me.g],[me.reise,et.reise]=[et.reise,me.reise])}}}ut.forEach(Rt=>{Rt.vorn=0}),ki.forEach(Rt=>{let J=ut[Rt];J.dimmZ=1,J.schiebZ=0});{let Rt=ki.filter(J=>ut[J].lbl>.03&&ut[J].schild&&ut[J].schild.da);Rt.forEach(J=>{let me=ut[J],et=me.schild,Zt=et.breit*(et.k||1)/2+14,kn=11*(et.k||1)+14;Math.abs(Es-et.x)<Zt&&Math.abs(aa-et.y)<kn&&(me.dimmZ=0,me.t>0&&(me.wegF=!0))});for(let J=0;J<Rt.length;J++)for(let me=J+1;me<Rt.length;me++){let et=ut[Rt[J]],Zt=ut[Rt[me]],kn=et.schild,hs=Zt.schild,Wr=kn.y-(et.schieb||0),yr=hs.y-(Zt.schieb||0),Fa=et.t>0&&At-(et.tBew||-9)<.4,oe=Zt.t>0&&At-(Zt.tBew||-9)<.4,Ie=Fa||oe;if(Math.abs(kn.x-hs.x)>(kn.breit*(kn.k||1)+hs.breit*(hs.k||1))/2+(Ie?34:12)||Math.abs(Wr-yr)>=(Ie?62:44))continue;if(Ie){(Fa&&oe?et.t>Zt.t?et:Zt:Fa?Zt:et).dimmZ=0;continue}let Le=(44-Math.abs(Wr-yr))/2,dt=Wr<=yr?et:Zt,Ut=dt===et?Zt:et;if(dt.schiebZ-=Le,Ut.schiebZ+=Le,Math.abs(kn.y-hs.y)<(Rn?21:34)&&Math.abs(kn.x-hs.x)<(kn.breit*(kn.k||1)+hs.breit*(hs.k||1))/2+(Rn?-4:10)){let Ht=et.seit>Zt.seit?et:Zt;Ht.dimmZ=0,Rn||(Ht.dimm=Math.min(Ht.dimm===void 0?1:Ht.dimm,.5))}}ki.forEach(J=>{let me=ut[J];me.t>0&&me.wegF?me.dimmZ=0:me.t===0&&(me.wegF=!1)})}lc=0,ki.forEach(Rt=>{let J=ut[Rt];J.dimm=(J.dimm===void 0?1:J.dimm)+(J.dimmZ-(J.dimm===void 0?1:J.dimm))*(1-Math.exp(-c*(J.dimmZ<J.dimm?15:9))),J.schieb=(J.schieb||0)+(J.schiebZ-(J.schieb||0))*(1-Math.exp(-c*5));let me=J.zeigen?(J.t>0?1:J.fin?f(-.35,-.05,J.vz):f(J.vzMin===void 0?.1:J.vzMin,(J.vzMin===void 0?.1:J.vzMin)+.2,J.vz))*f(.3,.7,lo):0;if(J.lbl+=(me-J.lbl)*ge,J.t>0){let et=J.sx>-900?Math.hypot(J.sx-Es,J.sy-aa):0;(J.d0===null||J.d0===void 0)&&(J.d0=Math.max(et,40));let Zt=Math.min(f(.08,.26,et/J.d0),f(22,58,et))*(1-f(.9,.975,J.t));Zt*=1-f(.15,.5,Yi.copy(J.ort).distanceTo(Ee.position)-gi.distanceTo(Ee.position)),J.lbl=Math.min(J.lbl,Zt),J.zug=1-Zt}else J.d0=null,J.zug=0;J.vorn=J.lbl,J.zeigen&&J.t>0&&(J.mit=!0),J.mit&&J.t<.985&&(lc=Math.max(lc,f(.8,.985,J.t))),J.mit&&J.t>=.95?(J.mit=!1,Pi>0&&!J.wTon&&(J.wTon=!0,bd=At,jt.ereignis("wunsch",Rt))):J.t===0&&(J.mit=!1,J.wTon=!1)})}bs.attributes.position.needsUpdate=!0,bs.attributes.aA.needsUpdate=!0,bs.attributes.aG.needsUpdate=!0,bs.attributes.aS.needsUpdate=!0,qo.striche.material.uniforms.uStrich.value=Gn,(Pt||Wn.m.visible)&&["position","aTan","aA","aB"].forEach(Fn=>{Wn.g.attributes[Fn].needsUpdate=!0}),Wn.m.visible=Pt,Et>Lu&&Lu>=0&&Pi>0&&At-i0>.075&&(i0=At,jt.ereignis("idee",Et/bi)),Lu=Et}else Lu=He<=-.02?0:bi,lo=0,Xv=-1,il=-9,lc=0,co=0,Us.set(0,0,0),sl*=Math.exp(-c*1.6),m<ae&&(sl=0),lt=sl,fr.m.visible&&(fr.m.visible=!1,fr.aa.fill(0),ut.forEach(Yl)),ki.forEach(Qt=>{let Gn=ut[Qt];Gn.zeigen=!1,Gn.lbl=0,Gn.mit=!1,Gn.zug=0});qo.punkte.visible=qo.striche.visible=Ye;{let Qt=Ye&&lo>.5&&!l;Qt!==h0&&(h0=Qt,i.classList.toggle("lw-o-wolke",Qt))}ho!==null&&ho<P.ring[0]&&m>=P.ring[0]&&m<P.eng[0]&&Pi>0&&(Ed=At,jt.ereignis("ring")),ho!==null&&ho<P.eng[0]+.003&&m>=P.eng[0]+.003&&Pi>0&&jt.ereignis("enger"),ho!==null&&ho<P.zuend&&m>=P.zuend&&Pi>0&&(Hr=At,fe.uWelle0.value.set(cc.x,cc.y,cc.z,At),jt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),ho=m;let Bt=At-Hr,an=Hr>0&&Bt>=0&&Bt<4,Ln=an?(1-Math.exp(-Bt*30))*Math.exp(-Bt*3):0,it=At-Ed,un=Ed>0&&it>=0&&it<3&&m<P.zuend?(1-Math.exp(-it*20))*Math.exp(-it*2.4):0,en=Mi.material.uniforms;Mi.visible=uo>.002&&xr<1&&m<P.zuend+.004,Mi.visible&&(Mi.position.copy(gi),en.uR.value=Du,en.uB.value=(l?.019:.0165)*(1-.4*Ki)+.005,en.uA.value=f(0,.22,uo)*(.8+2*Ki*Ki+.55*un)*(1-xr),en.uEng.value=Ki,en.uInnen.value=.1*uo+1.25*Math.pow(Ki,1.5));let Zn=Mn.material.uniforms;if(Mn.visible=an||Ki>.02&&xr<1,Mn.visible){let Qt=an?cc:gi,Gn=2*Math.max(.5,Yi.copy(Qt).sub(Ee.position).dot(vr))*x/innerHeight;Mn.position.copy(Qt),Zn.uPx.value=l?620:900,Mn.scale.setScalar(Zn.uPx.value*Gn),Zn.uA.value=an?Bt:-1,Zn.uEng.value=Ki*Ki*(1-xr)}if(ei.visible=an&&Bt<1,ei.visible){let Qt=ei.material.uniforms;ei.position.copy(cc),Qt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Bt*4.5)),Qt.uB.value=.012+.03*Bt,Qt.uA.value=Math.exp(-Bt*5.5)*.55*(1-Math.exp(-Bt*40))}let Ve=$t.material.uniforms,Wt=m>P.zuend,qt=0,Dn=-1,Un=0,zt=0;if(ai.forEach(function(Qt,Gn){let Bn=$(Gn),Wn=Wt?d((y-(Bn-ve))/ve,0,1):0;Qt.z.set(Wn*Wn*(3-2*Wn)*.55+Wn*.45,f(Bn+.05,Bn+1.05,y),f(Bn-ve+.3,Bn-.2,y)*(1-f(Bn+.9,Bn+2.7,y)),Wt?f(Bn-ve,Bn-ve+.32,y):0);let Fn=Wt?f(Bn,Bn+.32,y):0;qt+=Fn,wd!==null&&wd<Bn&&y>=Bn&&Pi>0&&Wt?(Qt.blitzZeit=At,Qt.tAn=-99,jt.ereignis("muendung",Gn)):y<Bn-.05&&(Qt.blitzZeit=-99,Qt.tAn=-99);let ge=At-Qt.blitzZeit,Ft=Qt.blitzZeit>0&&ge>=0&&ge<4,ui=Ft?Math.exp(-ge*2.1)*(1-Math.exp(-ge*16)):0,Rn=Bn-Ue,pi=Ft?Rn+ge*2.6:99;if(Qt.blitz=Wt?.45*Math.exp(-Math.pow((y-Bn)/.38,2))+.9*ui:0,Ft&&pi>=y-.05&&Qt.tAn<0&&(Qt.tAn=At),Ve.uKom.value[Gn].set(Rn,Fn,pi,Ft?Math.exp(-ge*.9)*(1-Math.exp(-ge*25))*(1-f(y-.1,y+.3,pi))*1.1:0),Qt.tAn>0){let Cn=At-Qt.tAn;Cn<2.5&&(zt=Math.max(zt,(1-Math.exp(-Cn*14))*Math.exp(-Cn*2.4)))}Qt.blitz>Un&&(Un=Qt.blitz,Dn=Gn)}),wd=y,zi.visible=Wt&&y>$(0)-ve-.05&&y<$(b-1)+2.8,os.visible=Un>.01,os.visible){let Qt=ai[Dn],Gn=os.material.uniforms,Bn=2*Math.max(.5,Yi.copy(Qt.p[3]).sub(Ee.position).dot(vr))*x/innerHeight;Gn.uStark.value=Math.min(.9,.75*Un),Gn.uUnruhe.value=.15,Gn.uGlimm.value=0,Gn.uSplit.value.set(9,0),Gn.uBunt.value=0,Gn.uWeich.value=1,ye(os,Qt.p[3],1.4+1.4*Un,(15+26*Un)*(l?.7:1),Bn)}let ci=2*Math.max(.5,Math.hypot(Ee.position.x,Ee.position.z))*x/innerHeight;$t.visible=m>=P.zuend-.001&&y>$e+.005&&y<30,$t.visible&&(Ve.uKern.value=(l?1.3:1.55)*ci,Ve.uEnde.value=y,Ve.uAn.value=1,Ve.uZuend.value=an?Math.exp(-Bt*5)*.6:0,Ve.uBreit.value=Math.min(1.8,((Ve.uKern.value*(1+b*Ve.uSchritt.value)*2.7+2*ci)*2+4*ci)*2.8*3.4));let ni=vt/bi,$i=f($e,Xe,y),di=1-f(.5,.9,ni),Ji=Math.abs(Pi);yd-=c,(yd<=0||Ji>.02&&s0<=.02&&At-Iu>.7)&&di>0&&H>.9&&(Iu=At,_d=At*7.31%1,yd=3+At*3.7%1*1.4),s0=Ji;let fo=At-Iu;Y.uSplit.value.set(di>0?fo:9,_d);let Jt=At-bd,wn=Math.max(lc,Jt>=0&&Jt<3.5?Math.exp(-Jt*2.3):0)*1.45;Y.uGlimm.value=(Math.exp(-fo*5)*.55+Math.min(.6,Ji*7))*(.35+.65*di)+lt*.7+fe.uPuls.value*.5+Ke*1.4+wn*1.05+un*.9+Ki*Ki*(1-xr)*.8+Ln*1.2+zt*.9,Y.uGlimm.value+=.7*f(.92,1,ni)*(1-xr),Y.uUnruhe.value=(1-.62*ni)*(1-.5*$i)+Ki*(1-xr)*.5,Y.uFlach.value=ne,Y.uStark.value=H*(1-f(-.2,4,y)*.85);let xi=f(P.zuend-.0015,P.zuend+.0025,m),ss=1-.5*Math.pow(Ki,1.4),Ts=f(.92,1,ni)*(1-xi),Hs=(Te<.05?j:2.4+4.6*ni+.6*$i+lt*.9)*(1+.9*Ke+.36*wn+.3*un+.25*zt),Ii=(13+37*ni+14*$i)*(1+lt*.12+1.5*Ke+.42*wn+.3*un+.18*zt)*(l?.65:1)*ss*(1+.3*Ts),_r=(2.2+.22*qt)*(1+.35*zt)*(l?.85:1),Gr=(13+1.6*qt)*(1+.45*zt+.35*Ln)*(l?.75:1);ye(we,gi,Hs+(_r-Hs)*xi,Ii+(Gr-Ii)*xi,z),we.visible=Y.uStark.value>.002,Y.uWarm.value=f(0,.3,ni)*(1-xi)*(1-.6*Ki),fe.uFunkeL.value.set(gi.x,gi.y,gi.z,Y.uStark.value*(.6+.9*ni+.5*un+.5*Ki*(1-xr)+1.6*Ln+.6*zt)),fe.uRingL.value.set(gi.x,gi.y,gi.z,Du),fe.uRingHell.value=Mi.visible?f(0,.5,uo)*(.35+2*Ki)*(1-xr):0,fe.uStrahlL.value.set($e,y,$t.visible?(.42+.085*qt)*(1+1.5*Ln):0,Ve.uKern.value*(1+Ve.uSchritt.value*qt)*2.7+2*ci),M0=qt}Ne.forEach(function(c){let m=c.b/2+.04,y=c.h/2+.04,x=[],R=[];[[0,y,m,y,0,.25],[m,y,m,-y,.25,.7],[m,-y,0,-y,.7,1]].forEach(Y=>{[1,-1].forEach(H=>{x.push(Y[0]*H,Y[1],0,Y[2]*H,Y[3],0),R.push(Y[4],Y[5])})});let z=new vn;z.setAttribute("position",new gn(x,3)),z.setAttribute("aL",new gn(R,1));let q=new qs(z,Qs.material.clone());q.renderOrder=16,q.frustumCulled=!1,c.gruppe.add(q),c.rahmen=q.material.uniforms});let b0=Me.farben.map(function(c,m){let y=ac("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");y.fest=!0,y.platz=y.el.querySelector("i"),y.platzA=-1,y.sicht=0;let x={};return g(de(m)).getRGB(x,hi),y.el.style.setProperty("--lw-f","rgb("+[x.r,x.g,x.b].map(R=>Math.round((R*.42+.58)*255)).join(",")+")"),y.wo=function(){return y.sicht},y}),rl=[],Dd=[],S0=new Float32Array(ce),Ud=new Float32Array(ce),Fd=h(),Bu=h(),vi=h(),oa=h();for(let c=0;c<ce;c++)rl.push(h()),Dd.push({x:0,y:0,w:0});let pc=new vn,E0=new Float32Array(ce*6),Nd=new Float32Array(ce*2);pc.setAttribute("position",new It(E0,3).setUsage(or)),pc.setAttribute("aA",new It(Nd,1).setUsage(or));let zu=new qs(pc,new tn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},mt)));zu.frustumCulled=!1,zu.renderOrder=5,Oe.add(zu);let Bd=-1,w0=0,Ou=1.4,ku=null;function T0(){let c=Math.tan($o*Math.PI/360),m=Ee.aspect<.8;!ku&&Aa&&(ku=Aa.closest(".lw-text"));let y=ku?ku.offsetTop:0;return(y>20?1-2*Math.max(m?120:96,y-(m?26:58))/innerHeight:m?.7:.53)*6.2*c}function cx(c,m){let y=Math.tan(Ee.fov*Math.PI/360),[x,R]=Ne,z=Qn,q=m>4.7&&m<R.oben_s-3||!!z&&m>R.unten_s+4.6&&m<z.oben_s-2.4,Y=re&&!l?f(yt+.62,yt+.9,m)*(1-f(yt+1.9,yt+2.3,m)):0;if(q){Ee.getWorldDirection(vr),Fd.setFromMatrixColumn(Ee.matrixWorld,0),Bu.setFromMatrixColumn(Ee.matrixWorld,1);let Te=0;for(let ke=0;ke<ce;ke++){let Ye=Dd[ke];Cr(ke,m,Pr,rl[ke],oa),Ye.w=2*Math.max(.5,Yi.copy(rl[ke]).sub(Ee.position).dot(vr))*y/innerHeight,Yi.copy(rl[ke]).project(Ee),Ye.x=(Yi.x*.5+.5)*innerWidth,Ye.y=(-Yi.y*.5+.5)*innerHeight,Te=Math.max(Te,Ye.y),Cr(ke,m+.85,Pr,vi,oa),vi.project(Ee),S0[ke]=(vi.x*.5+.5)*innerWidth}let Ke=Te+(l?46:70);for(let ke=0;ke<ce;ke++)Ud[ke]=d(S0[ke],70,innerWidth-70);let He=1-f(yt+2.6,yt+4.2,m);for(let ke=0;ke<ce;ke++){let Ye=b0[ke],vt=Dd[ke],lt=Nn(ke),rn=l?4.9+.5*ke:5+.29*ke,Et,Pt;if(l)Et=f(lt-.83,lt-.63,m)*(ke<ce-1?1-f(lt-.05,lt+.13,m):1-f(lt+.35,lt+.7,m)),Pt=f(lt-.83,lt-.63,m);else{Et=f(lt-.95,lt-.45,m)*He,Pt=f(lt-.4,lt-.15,m)*(ke<ce-1?1-f(lt+Ct-.65,lt+Ct-.42,m):re?1-f(yt+.3,yt+.5,m):1)*(1-f(yt+1.6,yt+2.6,m)),Pt=Math.max(Pt,Y);let it=d(Math.round((m-Qe)/Ct),0,ce-1),un=f(Qe-1.2,Qe-.7,m)*(1-f(yt+(re?.3:.4),yt+(re?.7:1.2),m));ke!==it&&(Et*=1-.55*un)}let Bt=ke===x.leit?x:R,an=ke===x.leit?f(wi+.05,wi+1.05,m)*(1-f(x.oben_s-3.9,x.oben_s-2.7,m)):ke===R.leit?f(x.unten_s+5.2,x.unten_s+6.2,m)*(1-f(R.oben_s-3.9,R.oben_s-2.7,m)):0;if(z&&ke===z.leit){let it=f(R.unten_s+5.2,R.unten_s+6.2,m)*(1-f(z.oben_s-3.9,z.oben_s-2.7,m));it>an&&(an=it,Bt=z)}Et=Math.max(Et,an),Pt=Math.max(Pt,f(.5,1,an));{let it=an>.02?Bt.leitText:re&&(l||m>yt+.56)?re[ke]:Me.farben[ke][1];Ye.platz.textContent!==it&&(Ye.el.classList.toggle("lw-leit",an>.02),Ye.el.classList.toggle("lw-konz",!!re&&it===re[ke]),Ye.platz.textContent=it,Ye.breit=Math.max(Ye.el.offsetWidth,Ye.platz.offsetWidth)+8||0)}Ye.sicht=Et,Ye.ort.copy(rl[ke]).addScaledVector(Fd,(Ud[ke]-vt.x)*vt.w).addScaledVector(Bu,(vt.y-Ke)*vt.w),Math.abs(Pt-Ye.platzA)>.004&&(Ye.platzA=Pt,Ye.platz.style.opacity=Pt.toFixed(3));let Ln=(Ke-15-vt.y-10)/Math.max(1,Ke-vt.y);Yi.copy(rl[ke]).addScaledVector(Bu,-10*vt.w),vi.copy(Yi).addScaledVector(Fd,(Ud[ke]-vt.x)*vt.w*Ln).addScaledVector(Bu,-(Ke-15-vt.y-10)*vt.w),E0.set([Yi.x,Yi.y,Yi.z,vi.x,vi.y,vi.z],ke*6),Nd[ke*2]=Et*.22,Nd[ke*2+1]=Et*.8}pc.attributes.position.needsUpdate=!0,pc.attributes.aA.needsUpdate=!0}else for(let Te=0;Te<ce;Te++)b0[Te].sicht=0;zu.visible=!1;let H=d(Math.floor((m-Qe)/Ct)+1,0,ce);H>Bd&&Bd>=0&&Pi>0&&At-w0>.09&&(w0=At,jt.ereignis("bahn",H-1)),Bd=H;let ne=f(Yt-1.5,Yt+1.2,m),j=Be.material.uniforms;if(Be.visible=ne>.001,Be.visible){Ee.getWorldDirection(vr);let Te=2*Math.max(.5,Yi.copy(St).sub(Ee.position).dot(vr))*y/innerHeight;Ou+=(T0()-Ou)*(1-Math.exp(-c*5)),j.uStark.value=ne,j.uGlimm.value=fe.uPuls.value*.7,j.uUnruhe.value=.8-.1*Qo,j.uBunt.value=.6+.1*Qo,ye(Be,St,3.2+Qo*1.5+fe.uPuls.value*1.2,(24+Qo*13)*(l?.7:1),Te)}}let A0=Ge?mr(Ge.licht):null,ws={t:0},al=Ge?Ge.baue({szene:Oe,kamera:Ee,renderer:S,U:fe,KUNDE:ys,LEICHT:l,ADD:mt,weich:f,klemme:d,tafel:mr,v3:h,spektrum:g,zuf:_,BAHN_X:Je,S_ST:Xt,ZONE:Qn,L3:Ot,wurzel:e,html:i,Klang:jt,schild:ac,leuchten:Ls,korn:yu,param:n,bandOrt:(c,m,y,x)=>Cr(c,m,Pr,y,x)}):null;window.addEventListener("resize",xd),xd(),Ru();let zd=new Fo,mc=A,Od=!0,kd=!document.hidden,At=0,gc=null,Hu=-99,Hd=null,Vu=0,R0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){kd=!document.hidden,kd&&(zd.getDelta(),Gu(1500),kt.letzt=0,requestAnimationFrame(Xd))}),window.addEventListener("resize",function(){Gu(1500)});let Vd=h(),Vr=h(),vc=h(),Gd=h(),Ua=new fi,ux=new fi,hx=new fi,fx=new Rs,Wd=h(),dx=new fi;function px(c,m){let y=1-f(-1.5,1.5,c),x=m&&mn<P.zuend?1-f(ae+.0015,P.zuend-.005,mn):0,R=m?1-x:1;ta.a.material.uniforms.uDa.value=R,ta.b.visible=x>.002,ta.b.material.uniforms.uDa.value=x,dr.a.visible=y*R>.001,dr.a.material.uniforms.uHell.value=y*R,dr.b.visible=y*x>.002,dr.b.material.uniforms.uHell.value=y*x,x>.002&&(Wd.set(0,-c,0),[ta.b,dr.b].forEach(function(z){z.quaternion.copy(nl),z.position.copy(Wd).applyQuaternion(nl).negate().add(Wd)})),I.quaternion.copy(m?nl:dx)}function Xd(){if(!kd)return;requestAnimationFrame(Xd);let c=Math.min(zd.getDelta(),.05);if(er)return;At+=c,mn<0?(us=Ra,ic=us):us+=(Ra-us)*(1-Math.exp(-c*6.5)),Math.abs(Ra-us)<2e-5&&(us=Ra),mn=xe(us),wu=Re(us),Pi+=((us-ic)/Math.max(c,.001)-Pi)*(1-Math.exp(-c*8)),ic=us;let m=A0?A0(wu):0,y=ld(mn)+m,x=jl(mn)+m;Js(x,Od?9:c),Vu+=((x-(Hd===null?x:Hd))/Math.max(c,.001)-Vu)*(1-Math.exp(-c*10)),Hd=x,fe.uZug.value=d(Vu*.11,-1.3,1.3),fe.uFront.value=x,fe.uZeit.value=At,yu.uniforms.uZeit.value=At%10,fe.uPuls.value*=Math.exp(-c*2.2),fe.uFluss.value+=c*(.85+1.25*Math.max(0,Vu)),fe.uNebel.value=1-f(-3,2,x),I.visible=fe.uNebel.value>.001,zr+=(Ca-zr)*(1-Math.exp(-c*3.5)),ia+=(Pa-ia)*(1-Math.exp(-c*3.5)),oo+=((Ia?1:0)-oo)*(1-Math.exp(-c*5)),fe.uMausAn.value=oo,Ia&&fe.uMaus.value.set(Ca,-Pa),La*=Math.exp(-c*1.4),sc+=(La-sc)*(1-Math.exp(-c*5));let R=d(zr+sc,-1.4,1.4);Bv(us,R),Nv(),gc===null?x>=0&&i.classList.add("lw-gebrochen"):gc<0&&x>=0?(Hu=At,i.classList.add("lw-gebrochen"),fe.uWelle0.value.set(Dr.x,Dr.y,Dr.z,At),jt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&gc>=-.3&&i.classList.remove("lw-gebrochen"),gc=x,R0!==null&&(Hu=At-R0,fe.uWelle0.value.set(Dr.x,Dr.y,Dr.z,Hu));let z=At-Hu,q=z<6?Math.exp(-z*1.7):0,Y=z<2?Math.exp(-z*11):0,H=z<3?Math.exp(-z*2.4)*(1-Math.exp(-z*22)):0,ne=f(-2,-1.3,x),j=f(-1.5,-1,x)*(1-f(14,22,x)),Te=.44*(1-f(-1.6,-.9,x)),Ke=Math.exp(-Math.pow((x+.86)/.1,2));Qs.material.uniforms.uZeichne.value=ne,Qs.material.uniforms.uAn.value=1-f(12,20,x)*.9+Ke*1.5,Qs.visible=ne>0&&x<24,li.uniforms.uLicht.value=j,Cs.uniforms.uLicht.value=j,li.uniforms.uBruch.value=q,li.uniforms.uGlut.value=f(je-2.5,je+.1,x)*(1-f(10,20,x)*.7)+q*1.2,li.uniforms.uFarbig.value=f(-.1,.3,x),Zi.visible=pr.visible=j>.002,js.material.uniforms.uInnen.value=d((x-je)/-je,0,1)*1.15,js.visible=x>je&&x<26;let He=f(-2,-1.3,x)*(1-f(.6,3.5,x)),ke=A+(Math.sin(At*.5)*.012+zr*.13)*He;Math.abs(ke-mc)>1e-5&&(mc+=(ke-mc)*(1-Math.exp(-c*7)),On(mc)),Jn.rotation.z=mc-A+Te,Jn.rotation.x=ia*.1*He,Jn.rotation.y=Math.sin(At*.3)*.03+zr*.06*He,zs.material.uniforms.uBruch.value=q,zs.material.uniforms.uGrell.value=Y,zs.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),zs.visible=x>-.1&&x<8,Os.material.uniforms.uR.value=z*.16,Os.material.uniforms.uA.value=z<5?Math.exp(-z*1.1)*1.4:0,Os.visible=z<5,fe.bandHell.value=1+q*.9;let Ye=-1,vt=-1,lt=0,rn=0;if(Ne.forEach((Ve,Wt)=>{let qt=d((x-Ve.oben_s)/(Ve.unten_s+.4-Ve.oben_s),0,1),Dn=f(Ve.s+1,Ve.s+2.6,y),Un=f(Ve.oben_s-2.2,Ve.oben_s-.3,x);Ve.auf=qt,Ve.fern=Dn,Ve.flaeche.uAuf.value=qt,Ve.schein.uAn.value=f(.1,1,qt),Ve.rahmen.uZeichne.value=Un,Ve.rahmen.uAn.value=1-.8*f(.05,.9,qt),Ve.gruppe.visible=Un>0&&y<Ve.s+9,qt>.985&&Dn<.03&&(Ye=Wt),qt>.3&&Dn<.6&&(vt=Wt),qt>.805&&!Ve.fertig?(Ve.fertig=!0,gc!==null&&Pi>1e-5&&(Ve.moment=At,fe.uWelle0.value.set(Je,-Ve.s,0,At),fe.uWelle1.value.set(Je,-Ve.s,0,At),jt.ereignis("werk",Wt))):qt<.5&&(Ve.fertig=!1);let zt=At-Ve.moment,ci=zt<3?Math.exp(-zt*3.2)*(1-Math.exp(-zt*30)):0;Ve.flaeche.uBlitz.value=ci,Ve.schein.uAn.value*=1+2.6*ci,Ve.ring.visible=zt<4.5,Ve.ring.visible&&(Ve.ring.material.uniforms.uR.value=zt*.2+.12,Ve.ring.material.uniforms.uA.value=Math.exp(-zt*1.2)*1.1),lt=Math.max(lt,ci),rn=Math.max(rn,zt<3?Math.exp(-zt*2.6)*(1-Math.exp(-zt*22)):0);let ni=Ye===Wt?1:0;Ve.gruppe.rotation.y+=(zr*.09*ni-Ve.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ve.gruppe.rotation.x+=(ia*.06*ni-Ve.gruppe.rotation.x)*(1-Math.exp(-c*4))}),x>Tt[0]-9&&!ls.length&&(ls=wa.map(Ve=>Ss(Ve,0))),Ye===0&&ls.length){Fr+=c;let Ve=Ne[0].flaeche;Fr>4.2?(Ve.uBild.value=ls[na],na=(na+1)%ls.length,Ve.uBild2.value=ls[na],Ve.uMisch.value=0,Fr=0):Ve.uBild2.value!==Ur&&(Ve.uMisch.value=f(3,4.2,Fr))}if(x>Tt[1]-12&&_u(),Si){let Ve=Ne[1].auf>.5&&Ne[1].fern<.6;if(Ve&&Si.paused){let qt=Si.play();qt&&qt.catch&&qt.catch(function(){})}else!Ve&&!Si.paused&&Si.pause();let Wt=Ne[1].flaeche;Wt.uMisch.value+=((Is&&Ve?1:0)-Wt.uMisch.value)*(1-Math.exp(-c*3))}let Et=Hr>0&&At-Hr>=0&&At-Hr<2?Math.exp(-(At-Hr)*9)*.6:0;Ls.strength=.5+.22*f(.3,1,mn)+Y*.9+q*.2+lt*.45+Et*.5,yu.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+q*.012+Math.min(.004,Math.abs(Pi)*.02)*f(-.6,.4,x);let Pt=Cm(y),Bt=At-Hr,an=Hr>0&&Bt>=0&&Bt<3?Math.exp(-Bt*2.6)*(1-Math.exp(-Bt*22)):0,Ln=Sm(y)+H*1.3+rn*.55+an*.45,it=Em(y)+R*.3*Pt+Math.sin(At*.17)*.015*Pt,un=wm(y)-ia*.5*Pt+Math.sin(At*.23)*.03*Pt;if(Vr.set(Rm(y)+Math.sin(it)*Ln,-y+un,Math.cos(it)*Ln),jo.set(Am(y)+R*.42*Pt,-y-Tm(y)-f(Yt-6,Yt-1,y)*Ou-ia*.2*Pt,0),H>.001&&(Vr.x+=Math.sin(z*41)*.05*H,Vr.y+=Math.cos(z*53)*.05*H),an>.001&&(Vr.x+=Math.sin(Bt*37)*.025*an,Vr.y+=Math.cos(Bt*47)*.03*an),l){let Ve=Ne[0],Wt=f(wi-.2,wi+1.3,x)*(1-f(Ve.oben_s-7,Ve.oben_s-3.2,x))*1.05;Vr.x-=Wt,jo.x-=Wt}{let Ve=f(.15,.85,ue(mn)),Wt=mn>=ae,qt=Ve*oo*(1-f(P.eng[0],P.zuend-.002,mn));Ua.identity(),Gd.set(0,1,0),Ve>.001&&mn<P.zuend&&(vc.set(0,-x,0),Wt||Ua.slerp(ux.copy(nl).invert(),Ve),Ua.multiply(hx.setFromEuler(fx.set(ia*.05*qt,zr*.07*qt,0))),Vr.sub(vc).applyQuaternion(Ua).add(vc),jo.sub(vc).applyQuaternion(Ua).add(vc),Gd.applyQuaternion(Ua)),px(x,Wt)}Ee.position.copy(Vr),Ee.up.copy(Gd),Ee.lookAt(jo),I.position.copy(Vr),fe.uFokus.value=Vr.distanceTo(jo);let en=f(P.zuend-.004,P.zuend+.004,mn)*(1-f(te-.01,te+.02,mn));Ee.rotateZ(d(Pi*1.4,-.07,.07)*(1-.7*f(1,6,y))*(1-en)-R*.055*Pt*(1-.6*en));let Zn=$o+d(Math.abs(Pi)*70,0,7)+H*6+rn*3.5+an*2.5;Math.abs(Ee.fov-Zn)>.01&&(Ee.fov+=(Zn-Ee.fov)*(1-Math.exp(-c*6)),Ee.updateProjectionMatrix()),al&&(ws.t=wu,ws.dt=c,ws.zeit=At,ws.front=x,ws.tau=y,ws.neig=R,ws.zx=zr,ws.zy=ia,ws.tempo=Pi,ws.pp=us,ws.p=mn,ws.hoch=Ee.aspect<.8,ws.seit=Ee.aspect,ws.ton=jt,al.bild(ws)),Ee.updateMatrixWorld(),lx(c,mn,x),cx(c,x);for(let Ve=0;Ve<el.length;Ve++){let Wt=el[Ve];Wt.wo&&Wt.zeige(Wt.wo())}if(dd.forEach((Ve,Wt)=>{let qt=Ne[Wt],Dn=vt===Wt;if(Dn){qt.gruppe.updateMatrixWorld();let Un=1e9,zt=1e9,ci=-1e9,ni=-1e9;for(let $i=0;$i<4;$i++){Vd.set(($i%2?.5:-.5)*qt.b,($i<2?.5:-.5)*qt.h,0).applyMatrix4(qt.gruppe.matrixWorld).project(Ee);let di=(Vd.x*.5+.5)*innerWidth,Ji=(-Vd.y*.5+.5)*innerHeight;Un=Math.min(Un,di),zt=Math.min(zt,Ji),ci=Math.max(ci,di),ni=Math.max(ni,Ji)}Ve.style.left=Un+"px",Ve.style.top=zt+"px",Ve.style.width=ci-Un+"px",Ve.style.height=ni-zt+"px"}Ve.hidden===Dn&&(Ve.hidden=!Dn,!Dn&&ra&&ra.classList.remove("lw-tauchen"))}),tc){let Ve=performance.now(),Wt=Ve-zm,qt=!ud&&mn<.02,Dn=Ve<hd&&Wt>250,Un=lo>.5&&mn<ae,zt=(qt||Dn||Wt>(Un?900:1800)&&mn<Mu-.04)&&!er&&mn<Mu-.005;if(tc.classList.toggle("lw-an",zt),tc.classList.toggle("lw-gross",qt||Dn||Un&&Wt>2600),cd){let ci=qt?"Nach unten scrollen":vt>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";cd.textContent!==ci&&(cd.textContent=ci)}}mn<Mu-.01&&(Or*=Math.exp(-c*.8)),jt.stille(Or),jt.takt(c,mn,Pi,x>=0,f(.86,Mu+.02,mn)),Zi.visible&&(Yo.forEach(Ve=>{Ve.userData.s=Ve.visible,Ve.visible=!1}),S.setRenderTarget(qi),S.clear(),S.render(Oe,Ee),S.setRenderTarget(null),Yo.forEach(Ve=>{Ve.visible=Ve.userData.s})),ao.render(c),Od&&(Od=!1,i.classList.add("lw-bereit"),Gu(l?5e3:3500),setTimeout(function(){ls.length||(ls=wa.map((Wt,qt)=>Ss(Wt,qt*450)))},3200)),mx()}let kt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function Gu(c){kt.ruhBis=Math.max(kt.ruhBis,performance.now()+c),kt.t=0,kt.n=0}function qd(c){let m=kt.stufe,y=V[m],x=V[c],R=performance.now();if(c>m&&R-kt.hochZeit<2e4&&(kt.gesperrt[m]=!0),c<m&&(kt.hochZeit=R),kt.stufe=c,kt.gut=0,kt.schlecht=0,kt.wechsel++,i.setAttribute("data-lw-stufe",c),fe.uMenge.value=x.menge,x.pr!==y.pr||x.schein!==y.schein){ze=x.schein,S.setPixelRatio(x.pr);let z=mn;xd(),mn=z,ic=z}Gu(1500)}function mx(){let c=performance.now(),m=kt.letzt?(c-kt.letzt)/1e3:0;if(kt.letzt=c,!m||c<kt.ruhBis){kt.t=0,kt.n=0;return}if(m>.2){kt.t=0,kt.n=0;return}if(kt.t+=m,kt.n++,kt.t<2)return;let y=kt.n/kt.t;kt.bps=y,kt.t=0,kt.n=0,kt.pruef&&(y<kt.pruef*1.1&&(kt.fest=!0),kt.pruef=0),y<(l?42:30)?(kt.gut=0,++kt.schlecht>=(l?2:3)&&kt.stufe<V.length-1&&!kt.fest&&(qd(kt.stufe+1),kt.pruef=y)):y>50?(kt.schlecht=0,++kt.gut>=(l?8:5)&&kt.stufe>0&&!kt.gesperrt[kt.stufe-1]&&(kt.fest=!1,qd(kt.stufe-1))):(kt.schlecht=0,kt.gut=0)}n.has("p")&&(tr=d(parseFloat(n.get("p"))||0,0,rt),Ra=tr,nc=xe(tr));let Zd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),gx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Zd&&tr===null){let c=cs.find(m=>m.ort===Zd[1])||cs.find(m=>m.ort===gx[Zd[1]]);c&&c.von>0&&(Su((c.von+c.bis)/2,!0),Ru(),ud=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:mn,pp:us,t3:wu,ppMax:rt,pS:qe,ort:Im(Math.max(0,us)),tau:ld(Math.max(0,mn)),front:fe.uFront.value,leicht:l,abstand:od,ton:jt.zustand(),pegel:jt.pegel(),voraus:jt.voraus?jt.voraus():null,tonAn:jt.laeuft(),leiser:jt.leiser(),neigung:zr+sc,sEin:je,funke:[gi.x,gi.y,gi.z],punktOk:qv}},wolke:function(){return ut.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ki.map(c=>[+ut[c].vz.toFixed(2),+(ut[c].g-ut[c].reise).toFixed(3),+ut[c].t.toFixed(2),Math.round(ut[c].sx),Math.round(ut[c].sy),ut[c].zeigen?1:0,+ut[c].lbl.toFixed(2),+(ut[c].nah||0).toFixed(2),(ut[c].spruch||"").replace(/<[^>]+>/g,""),+(ut[c].bew||0).toFixed(2),ut[c].schweif])},wolkeStand:function(){return{g:(jl(Math.max(0,mn))-Fe)/(bt-Fe),geburt:ue(Math.max(0,mn)),wunschLetzt:il,wunschAb:bd,zeit:At,roh:Zm(Math.max(0,mn)),dehnF:gr.f}},roh:function(c){return Zm(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+co.toFixed(2)};return ki.forEach(m=>{let y=ut[m];if(y.zeigen){c.zeigen++;return}if(y.t>0){c.fliegt++;return}if(y.sperre>At){c.sperre++;return}if(!(y.g-y.reise-Sd>.035)){c.baldLos++;return}if(!Pd(y,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return ki.forEach(m=>{let y=ut[m],x=y.schild;if(!x||!x.da)return;let R=+x.el.style.opacity;if(!(R>.05))return;let z=x.el.getBoundingClientRect();c.push({text:(y.spruch||"").replace(/<[^>]+>/g,""),a:+R.toFixed(2),x0:Math.round(z.left),y0:Math.round(z.top),x1:Math.round(z.right),y1:Math.round(z.bottom),t:+y.t.toFixed(2),vz:+y.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ks),funke:[Math.round(Es),Math.round(aa)],tempo:+co.toFixed(3),g:+Sd.toFixed(3),winkel:+jm.toFixed(3),punkte:ut.filter(m=>m.sx>-900).length}},zuendung:function(){return{ringDa:+uo.toFixed(3),kEng:+Ki.toFixed(3),koll:+xr.toFixed(3),rRing:+Du.toFixed(3),ring:Mi.visible,front:+fe.uFront.value.toFixed(3),sZuend:$e,zuendZeit:Hr,strahl:$t.visible,eingemuendet:+M0.toFixed(2),funke:[we.visible,+we.material.uniforms.uStark.value.toFixed(3),+we.scale.x.toFixed(4)],zufluesse:ai.map(c=>[+$(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:$t.material.uniforms.uKom.value.map(c=>c.toArray().map(m=>+m.toFixed(2))),hand:mn>=ae,umweltGedreht:ta.b.visible?+ta.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=V[kt.stufe];return{stufe:kt.stufe,von:V.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(kt.bps),wechsel:kt.wechsel,gesperrt:Object.keys(kt.gesperrt).join(",")}},stufe:function(c){return qd(d(c|0,0,V.length-1)),V[kt.stufe]},szene:Oe,oeffne:Om,zu:Eu,klang:jt,schild:ac,schilder:el,kamera:Ee,zeiger:function(c,m){Ca=c,Pa=m,Ia=!0,md=!0,km+=.05},setze:function(c,m){if(c===null){tr=null,Ru();return}tr=d(+c||0,0,rt),Ra=tr,nc=xe(tr),m&&(us=tr,mn=nc,ic=tr)}},(function(){let m=[],y=[],x=null;try{Oe.traverse(function(R){R.visible||(m.push(R),R.visible=!0),R.frustumCulled&&(y.push(R),R.frustumCulled=!1)}),x=new Ui(32,32,{type:xs}),S.setRenderTarget(x),S.render(Oe,Ee)}catch(R){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",R)}finally{try{S.setRenderTarget(null),x&&x.dispose()}catch{}m.forEach(function(R){R.visible=!1}),y.forEach(function(R){R.frustumCulled=!0})}})(),requestAnimationFrame(Xd)})();
