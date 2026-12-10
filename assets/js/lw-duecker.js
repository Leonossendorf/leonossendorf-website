/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var wg=0,$p=1,Tg=2;var Jp=1,ff=2,qr=3,wr=0,Xi=1,Di=2,Rr=0,Fo=1,ur=2,Qp=3,jp=4,df=5,ja=100,Ag=101,Rg=102,Cg=103,Pg=104,Ig=200,pf=201,Lg=202,Dg=203,Dh=204,Ol=205,Ug=206,Fg=207,Ng=208,Bg=209,zg=210,Og=211,kg=212,Hg=213,Vg=214,mf=0,gf=1,vf=2,No=3,xf=4,_f=5,yf=6,Mf=7,em=0,Gg=1,Wg=2,ba=0,bf=1,Sf=2,Ef=3,wf=4,Xg=5,Tf=6,jl=7;var tm=300,qo=301,Zo=302,Af=303,Rf=304,Mu=306,Uh=1e3,Qa=1001,kl=1002,Es=1003,qg=1004;var bu=1005;var Qs=1006,Cf=1007;var ao=1008;var Zr=1009,nm=1010,im=1011,ec=1012,Pf=1013,oo=1014,hr=1015,ws=1016,If=1017,Lf=1018,Yo=1020,sm=35902,rm=1021,am=1022,Vs=1023,om=1024,lm=1025,Uo=1026,Bo=1027,cm=1028,Df=1029,um=1030,Uf=1031;var Ff=1033,Su=33776,Eu=33777,wu=33778,Tu=33779,Nf=35840,Bf=35841,zf=35842,Of=35843,kf=36196,Hf=37492,Vf=37496,Gf=37808,Wf=37809,Xf=37810,qf=37811,Zf=37812,Yf=37813,Kf=37814,$f=37815,Jf=37816,Qf=37817,jf=37818,ed=37819,td=37820,nd=37821,Au=36492,id=36494,sd=36495,hm=36283,rd=36284,ad=36285,od=36286;var Wc=2300,Fh=2301,Lh=2302,zp=2400,Op=2401,kp=2402;var Zg=3200,Yg=3201;var fm=0,Kg=1,Sa="",_i="srgb",zo="srgb-linear",Xc="linear",Jn="srgb";var Do=7680;var Hp=519,$g=512,Jg=513,Qg=514,dm=515,jg=516,ev=517,tv=518,nv=519,Nh=35044,fr=35048;var pm="300 es",Wr=2e3,qc=2001,va=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cp=Math.PI/180,Bh=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bs[i&255]+bs[i>>8&255]+bs[i>>16&255]+bs[i>>24&255]+"-"+bs[e&255]+bs[e>>8&255]+"-"+bs[e>>16&15|64]+bs[e>>24&255]+"-"+bs[t&63|128]+bs[t>>8&255]+"-"+bs[t>>16&255]+bs[t>>24&255]+bs[n&255]+bs[n>>8&255]+bs[n>>16&255]+bs[n>>24&255]).toLowerCase()}function En(i,e,t){return Math.max(e,Math.min(t,i))}function Px(i,e){return(i%e+e)%e}function up(i,e,t){return(1-t)*i+t*e}function Gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],p=n[7],d=n[2],f=n[5],_=n[8],M=s[0],v=s[3],g=s[6],D=s[1],T=s[4],w=s[7],B=s[2],U=s[5],z=s[8];return r[0]=a*M+o*D+l*B,r[3]=a*v+o*T+l*U,r[6]=a*g+o*w+l*z,r[1]=u*M+h*D+p*B,r[4]=u*v+h*T+p*U,r[7]=u*g+h*w+p*z,r[2]=d*M+f*D+_*B,r[5]=d*v+f*T+_*U,r[8]=d*g+f*w+_*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,f=u*r-a*l,_=t*p+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(s*u-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(n*l-u*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hp.makeScale(e,t)),this}rotate(e){return this.premultiply(hp.makeRotation(-e)),this}translate(e,t){return this.premultiply(hp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hp=new _n;function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iv(){let i=Hl("canvas");return i.style.display="block",i}var W0={};function Ko(i){i in W0||(W0[i]=!0,console.warn(i))}function sv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function av(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var X0=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){let i={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jn&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jn&&(s.r=Bl(s.r),s.g=Bl(s.g),s.b=Bl(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sa?Xc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zo]:{primaries:e,whitePoint:n,transfer:Xc,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:n,transfer:Jn,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}var Bn=Ix();function ga(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yl,zh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yl===void 0&&(yl=Hl("canvas")),yl.width=e.width,yl.height=e.height;let n=yl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ga(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ga(t[n]/255)*255):t[n]=ga(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lx=0,Zc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fp(s[a].image)):r.push(fp(s[a]))}else r=fp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dx=0,ji=class i extends va{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qa,s=Qa,r=Qs,a=ao,o=Vs,l=Zr,u=i.DEFAULT_ANISOTROPY,h=Sa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ma(),this.name="",this.source=new Zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uh:e.x=e.x-Math.floor(e.x);break;case Qa:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uh:e.y=e.y-Math.floor(e.y);break;case Qa:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ji.DEFAULT_IMAGE=null;ji.DEFAULT_MAPPING=tm;ji.DEFAULT_ANISOTROPY=1;var wn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],f=l[5],_=l[9],M=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+v)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,w=(f+1)/2,B=(g+1)/2,U=(h+d)/4,z=(p+M)/4,k=(_+v)/4;return T>w&&T>B?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=U/n,r=z/n):w>B?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=U/s,r=k/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=z/r,s=k/r),this.set(n,s,r,t),this}let D=Math.sqrt((v-_)*(v-_)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(v-_)/D,this.y=(p-M)/D,this.z=(d-h)/D,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this.z=En(this.z,e.z,t.z),this.w=En(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this.z=En(this.z,e,t),this.w=En(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oh=class extends va{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ji(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Oh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yc=class extends ji{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Es,this.minFilter=Es,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kh=class extends ji{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Es,this.minFilter=Es,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=M;return}if(p!==M||l!==d||u!==f||h!==_){let v=1-o,g=l*d+u*f+h*_+p*M,D=g>=0?1:-1,T=1-g*g;if(T>Number.EPSILON){let B=Math.sqrt(T),U=Math.atan2(B,g*D);v=Math.sin(v*U)/B,o=Math.sin(o*U)/B}let w=o*D;if(l=l*v+d*w,u=u*v+f*w,h=h*v+_*w,p=p*v+M*w,v===1-o){let B=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=B,u*=B,h*=B,p*=B}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*f-u*d,e[t+1]=l*_+h*d+u*p-o*f,e[t+2]=u*_+h*f+o*d-l*p,e[t+3]=h*_-o*p-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p-d*f*_;break;case"YXZ":this._x=d*h*p+u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p+d*f*_;break;case"ZXY":this._x=d*h*p-u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p-d*f*_;break;case"ZYX":this._x=d*h*p-u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p+d*f*_;break;case"YZX":this._x=d*h*p+u*f*_,this._y=u*f*p+d*h*_,this._z=u*h*_-d*f*p,this._w=u*h*p-d*f*_;break;case"XZY":this._x=d*h*p-u*f*_,this._y=u*f*p-d*h*_,this._z=u*h*_+d*f*p,this._w=u*h*p+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),p=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*u+a*p-o*h,this.y=n+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=En(this.x,e.x,t.x),this.y=En(this.y,e.y,t.y),this.z=En(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=En(this.x,e,t),this.y=En(this.y,e,t),this.z=En(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(En(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dp.copy(this).projectOnVector(e),this.sub(dp)}reflect(e){return this.sub(dp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dp=new F,Z0=new yi,eo=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,br):br.fromBufferAttribute(r,a),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sh.copy(n.boundingBox)),sh.applyMatrix4(e.matrixWorld),this.union(sh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dc),rh.subVectors(this.max,Dc),Ml.subVectors(e.a,Dc),bl.subVectors(e.b,Dc),Sl.subVectors(e.c,Dc),qa.subVectors(bl,Ml),Za.subVectors(Sl,bl),Co.subVectors(Ml,Sl);let t=[0,-qa.z,qa.y,0,-Za.z,Za.y,0,-Co.z,Co.y,qa.z,0,-qa.x,Za.z,0,-Za.x,Co.z,0,-Co.x,-qa.y,qa.x,0,-Za.y,Za.x,0,-Co.y,Co.x,0];return!pp(t,Ml,bl,Sl,rh)||(t=[1,0,0,0,1,0,0,0,1],!pp(t,Ml,bl,Sl,rh))?!1:(ah.crossVectors(qa,Za),t=[ah.x,ah.y,ah.z],pp(t,Ml,bl,Sl,rh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ca=[new F,new F,new F,new F,new F,new F,new F,new F],br=new F,sh=new eo,Ml=new F,bl=new F,Sl=new F,qa=new F,Za=new F,Co=new F,Dc=new F,rh=new F,ah=new F,Po=new F;function pp(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Po.fromArray(i,r);let o=s.x*Math.abs(Po.x)+s.y*Math.abs(Po.y)+s.z*Math.abs(Po.z),l=e.dot(Po),u=t.dot(Po),h=n.dot(Po);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Ux=new eo,Uc=new F,mp=new F,to=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ux.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uc.subVectors(e,this.center);let t=Uc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uc,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uc.copy(e.center).add(mp)),this.expandByPoint(Uc.copy(e.center).sub(mp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ua=new F,gp=new F,oh=new F,Ya=new F,vp=new F,lh=new F,xp=new F,Oo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ua)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ua.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ua.copy(this.origin).addScaledVector(this.direction,t),ua.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gp.copy(e).add(t).multiplyScalar(.5),oh.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(gp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oh),o=Ya.dot(this.direction),l=-Ya.dot(oh),u=Ya.lengthSq(),h=Math.abs(1-a*a),p,d,f,_;if(h>0)if(p=a*l-o,d=a*o-l,_=r*h,p>=0)if(d>=-_)if(d<=_){let M=1/h;p*=M,d*=M,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u):d<=_?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gp).addScaledVector(oh,d),f}intersectSphere(e,t){ua.subVectors(e.center,this.origin);let n=ua.dot(this.direction),s=ua.dot(ua)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ua)!==null}intersectTriangle(e,t,n,s,r){vp.subVectors(t,e),lh.subVectors(n,e),xp.crossVectors(vp,lh);let a=this.direction.dot(xp),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ya.subVectors(this.origin,e);let l=o*this.direction.dot(lh.crossVectors(Ya,lh));if(l<0)return null;let u=o*this.direction.dot(vp.cross(Ya));if(u<0||l+u>a)return null;let h=-o*Ya.dot(xp);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class i{constructor(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v)}set(e,t,n,s,r,a,o,l,u,h,p,d,f,_,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=p,g[14]=d,g[3]=f,g[7]=_,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/El.setFromMatrixColumn(e,0).length(),r=1/El.setFromMatrixColumn(e,1).length(),a=1/El.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*p,_=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=f+_*u,t[5]=d-M*u,t[9]=-o*l,t[2]=M-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,_=u*h,M=u*p;t[0]=d+M*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,_=u*h,M=u*p;t[0]=d-M*o,t[4]=-a*p,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,_=o*h,M=o*p;t[0]=l*h,t[4]=_*u-f,t[8]=d*u+M,t[1]=l*p,t[5]=M*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,_=o*l,M=o*u;t[0]=l*h,t[4]=M-d*p,t[8]=_*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*p+_,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,f=a*u,_=o*l,M=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+M,t[5]=a*h,t[9]=f*p-_,t[2]=_*p-f,t[6]=o*h,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fx,e,Nx)}lookAt(e,t,n){let s=this.elements;return $s.subVectors(e,t),$s.lengthSq()===0&&($s.z=1),$s.normalize(),Ka.crossVectors(n,$s),Ka.lengthSq()===0&&(Math.abs(n.z)===1?$s.x+=1e-4:$s.z+=1e-4,$s.normalize(),Ka.crossVectors(n,$s)),Ka.normalize(),ch.crossVectors($s,Ka),s[0]=Ka.x,s[4]=ch.x,s[8]=$s.x,s[1]=Ka.y,s[5]=ch.y,s[9]=$s.y,s[2]=Ka.z,s[6]=ch.z,s[10]=$s.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],p=n[5],d=n[9],f=n[13],_=n[2],M=n[6],v=n[10],g=n[14],D=n[3],T=n[7],w=n[11],B=n[15],U=s[0],z=s[4],k=s[8],C=s[12],S=s[1],R=s[5],de=s[9],te=s[13],ie=s[2],Se=s[6],oe=s[10],he=s[14],fe=s[3],We=s[7],st=s[11],je=s[15];return r[0]=a*U+o*S+l*ie+u*fe,r[4]=a*z+o*R+l*Se+u*We,r[8]=a*k+o*de+l*oe+u*st,r[12]=a*C+o*te+l*he+u*je,r[1]=h*U+p*S+d*ie+f*fe,r[5]=h*z+p*R+d*Se+f*We,r[9]=h*k+p*de+d*oe+f*st,r[13]=h*C+p*te+d*he+f*je,r[2]=_*U+M*S+v*ie+g*fe,r[6]=_*z+M*R+v*Se+g*We,r[10]=_*k+M*de+v*oe+g*st,r[14]=_*C+M*te+v*he+g*je,r[3]=D*U+T*S+w*ie+B*fe,r[7]=D*z+T*R+w*Se+B*We,r[11]=D*k+T*de+w*oe+B*st,r[15]=D*C+T*te+w*he+B*je,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],f=e[14],_=e[3],M=e[7],v=e[11],g=e[15];return _*(+r*l*p-s*u*p-r*o*d+n*u*d+s*o*f-n*l*f)+M*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*p-t*o*f-r*a*p+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*p+t*o*d+s*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],f=e[11],_=e[12],M=e[13],v=e[14],g=e[15],D=p*v*u-M*d*u+M*l*f-o*v*f-p*l*g+o*d*g,T=_*d*u-h*v*u-_*l*f+a*v*f+h*l*g-a*d*g,w=h*M*u-_*p*u+_*o*f-a*M*f-h*o*g+a*p*g,B=_*p*l-h*M*l-_*o*d+a*M*d+h*o*v-a*p*v,U=t*D+n*T+s*w+r*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=D*z,e[1]=(M*d*r-p*v*r-M*s*f+n*v*f+p*s*g-n*d*g)*z,e[2]=(o*v*r-M*l*r+M*s*u-n*v*u-o*s*g+n*l*g)*z,e[3]=(p*l*r-o*d*r-p*s*u+n*d*u+o*s*f-n*l*f)*z,e[4]=T*z,e[5]=(h*v*r-_*d*r+_*s*f-t*v*f-h*s*g+t*d*g)*z,e[6]=(_*l*r-a*v*r-_*s*u+t*v*u+a*s*g-t*l*g)*z,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*z,e[8]=w*z,e[9]=(_*p*r-h*M*r-_*n*f+t*M*f+h*n*g-t*p*g)*z,e[10]=(a*M*r-_*o*r+_*n*u-t*M*u-a*n*g+t*o*g)*z,e[11]=(h*o*r-a*p*r-h*n*u+t*p*u+a*n*f-t*o*f)*z,e[12]=B*z,e[13]=(h*M*s-_*p*s+_*n*d-t*M*d-h*n*v+t*p*v)*z,e[14]=(_*o*s-a*M*s-_*n*l+t*M*l+a*n*v-t*o*v)*z,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*d+t*o*d)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,f=r*h,_=r*p,M=a*h,v=a*p,g=o*p,D=l*u,T=l*h,w=l*p,B=n.x,U=n.y,z=n.z;return s[0]=(1-(M+g))*B,s[1]=(f+w)*B,s[2]=(_-T)*B,s[3]=0,s[4]=(f-w)*U,s[5]=(1-(d+g))*U,s[6]=(v+D)*U,s[7]=0,s[8]=(_+T)*z,s[9]=(v-D)*z,s[10]=(1-(d+M))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=El.set(s[0],s[1],s[2]).length(),a=El.set(s[4],s[5],s[6]).length(),o=El.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sr.copy(this);let u=1/r,h=1/a,p=1/o;return Sr.elements[0]*=u,Sr.elements[1]*=u,Sr.elements[2]*=u,Sr.elements[4]*=h,Sr.elements[5]*=h,Sr.elements[6]*=h,Sr.elements[8]*=p,Sr.elements[9]*=p,Sr.elements[10]*=p,t.setFromRotationMatrix(Sr),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Wr){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===Wr)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qc)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wr){let l=this.elements,u=1/(t-e),h=1/(n-s),p=1/(a-r),d=(t+e)*u,f=(n+s)*h,_,M;if(o===Wr)_=(a+r)*p,M=-2*p;else if(o===qc)_=r*p,M=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},El=new F,Sr=new zn,Fx=new F(0,0,0),Nx=new F(1,1,1),Ka=new F,ch=new F,$s=new F,Y0=new zn,K0=new yi,Ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-En(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return K0.setFromEuler(this),this.setFromQuaternion(K0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Vl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bx=0,$0=new F,wl=new yi,ha=new zn,uh=new F,Fc=new F,zx=new F,Ox=new yi,J0=new F(1,0,0),Q0=new F(0,1,0),j0=new F(0,0,1),eg={type:"added"},kx={type:"removed"},Tl={type:"childadded",child:null},_p={type:"childremoved",child:null},es=class i extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ds,n=new yi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zn},normalMatrix:{value:new _n}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wl.setFromAxisAngle(e,t),this.quaternion.multiply(wl),this}rotateOnWorldAxis(e,t){return wl.setFromAxisAngle(e,t),this.quaternion.premultiply(wl),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(Q0,e)}rotateZ(e){return this.rotateOnAxis(j0,e)}translateOnAxis(e,t){return $0.copy(e).applyQuaternion(this.quaternion),this.position.add($0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(Q0,e)}translateZ(e){return this.translateOnAxis(j0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uh.copy(e):uh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(Fc,uh,this.up):ha.lookAt(uh,Fc,this.up),this.quaternion.setFromRotationMatrix(ha),s&&(ha.extractRotation(s.matrixWorld),wl.setFromRotationMatrix(ha),this.quaternion.premultiply(wl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eg),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),_p.child=e,this.dispatchEvent(_p),_p.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eg),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,e,zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,Ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};es.DEFAULT_UP=new F(0,1,0);es.DEFAULT_MATRIX_AUTO_UPDATE=!0;es.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Er=new F,fa=new F,yp=new F,da=new F,Al=new F,Rl=new F,tg=new F,Mp=new F,bp=new F,Sp=new F,Ep=new wn,wp=new wn,Tp=new wn,pa=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Er.subVectors(e,t),s.cross(Er);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Er.subVectors(s,t),fa.subVectors(n,t),yp.subVectors(e,t);let a=Er.dot(Er),o=Er.dot(fa),l=Er.dot(yp),u=fa.dot(fa),h=fa.dot(yp),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(u*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,da)===null?!1:da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,da)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,da.x),l.addScaledVector(a,da.y),l.addScaledVector(o,da.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ep.setScalar(0),wp.setScalar(0),Tp.setScalar(0),Ep.fromBufferAttribute(e,t),wp.fromBufferAttribute(e,n),Tp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ep,r.x),a.addScaledVector(wp,r.y),a.addScaledVector(Tp,r.z),a}static isFrontFacing(e,t,n,s){return Er.subVectors(n,t),fa.subVectors(e,t),Er.cross(fa).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Er.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),Er.cross(fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Al.subVectors(s,n),Rl.subVectors(r,n),Mp.subVectors(e,n);let l=Al.dot(Mp),u=Rl.dot(Mp);if(l<=0&&u<=0)return t.copy(n);bp.subVectors(e,s);let h=Al.dot(bp),p=Rl.dot(bp);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Al,a);Sp.subVectors(e,r);let f=Al.dot(Sp),_=Rl.dot(Sp);if(_>=0&&f<=_)return t.copy(r);let M=f*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(Rl,o);let v=h*_-f*p;if(v<=0&&p-h>=0&&f-_>=0)return tg.subVectors(r,s),o=(p-h)/(p-h+(f-_)),t.copy(s).addScaledVector(tg,o);let g=1/(v+M+d);return a=M*g,o=d*g,t.copy(n).addScaledVector(Al,a).addScaledVector(Rl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$a={h:0,s:0,l:0},hh={h:0,s:0,l:0};function Ap(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Bn.workingColorSpace){if(e=Px(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ap(a,r,e+1/3),this.g=Ap(a,r,e),this.b=Ap(a,r,e-1/3)}return Bn.toWorkingColorSpace(this,s),this}setStyle(e,t=_i){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let n=ov[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}copyLinearToSRGB(e){return this.r=Bl(e.r),this.g=Bl(e.g),this.b=Bl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Bn.fromWorkingColorSpace(Ss.copy(this),e),Math.round(En(Ss.r*255,0,255))*65536+Math.round(En(Ss.g*255,0,255))*256+Math.round(En(Ss.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bn.workingColorSpace){Bn.fromWorkingColorSpace(Ss.copy(this),t);let n=Ss.r,s=Ss.g,r=Ss.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Bn.workingColorSpace){return Bn.fromWorkingColorSpace(Ss.copy(this),t),e.r=Ss.r,e.g=Ss.g,e.b=Ss.b,e}getStyle(e=_i){Bn.fromWorkingColorSpace(Ss.copy(this),e);let t=Ss.r,n=Ss.g,s=Ss.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($a),this.setHSL($a.h+e,$a.s+t,$a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($a),e.getHSL(hh);let n=up($a.h,hh.h,t),s=up($a.s,hh.s,t),r=up($a.l,hh.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ss=new Ft;Ft.NAMES=ov;var Hx=0,Tr=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=Fo,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Ol,this.blendEquation=ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fo&&(n.blending=this.blending),this.side!==wr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dh&&(n.blendSrc=this.blendSrc),this.blendDst!==Ol&&(n.blendDst=this.blendDst),this.blendEquation!==ja&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==No&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Do&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Do&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Do&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ks=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vi=new F,fh=new Ue,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fh.fromBufferAttribute(this,t),fh.applyMatrix3(e),this.setXY(t,fh.x,fh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix3(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyMatrix4(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.applyNormalMatrix(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vi.fromBufferAttribute(this,t),Vi.transformDirection(e),this.setXYZ(t,Vi.x,Vi.y,Vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ai(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=ai(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array),s=ai(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array),s=ai(s,this.array),r=ai(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nh&&(e.usage=this.usage),e}};var Kc=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $c=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vx=0,or=new zn,Rp=new es,Cl=new F,Js=new eo,Nc=new eo,us=new F,Tn=class i extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?$c:Kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _n().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return or.makeRotationFromQuaternion(e),this.applyMatrix4(or),this}rotateX(e){return or.makeRotationX(e),this.applyMatrix4(or),this}rotateY(e){return or.makeRotationY(e),this.applyMatrix4(or),this}rotateZ(e){return or.makeRotationZ(e),this.applyMatrix4(or),this}translate(e,t,n){return or.makeTranslation(e,t,n),this.applyMatrix4(or),this}scale(e,t,n){return or.makeScale(e,t,n),this.applyMatrix4(or),this}lookAt(e){return Rp.lookAt(e),Rp.updateMatrix(),this.applyMatrix4(Rp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cl).negate(),this.translate(Cl.x,Cl.y,Cl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Js.setFromBufferAttribute(r),this.morphTargetsRelative?(us.addVectors(this.boundingBox.min,Js.min),this.boundingBox.expandByPoint(us),us.addVectors(this.boundingBox.max,Js.max),this.boundingBox.expandByPoint(us)):(this.boundingBox.expandByPoint(Js.min),this.boundingBox.expandByPoint(Js.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Js.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nc.setFromBufferAttribute(o),this.morphTargetsRelative?(us.addVectors(Js.min,Nc.min),Js.expandByPoint(us),us.addVectors(Js.max,Nc.max),Js.expandByPoint(us)):(Js.expandByPoint(Nc.min),Js.expandByPoint(Nc.max))}Js.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)us.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(us));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)us.fromBufferAttribute(o,u),l&&(Cl.fromBufferAttribute(e,u),us.add(Cl)),s=Math.max(s,n.distanceToSquared(us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new F,l[k]=new F;let u=new F,h=new F,p=new F,d=new Ue,f=new Ue,_=new Ue,M=new F,v=new F;function g(k,C,S){u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,S),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,S),h.sub(u),p.sub(u),f.sub(d),_.sub(d);let R=1/(f.x*_.y-_.x*f.y);isFinite(R)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(R),v.copy(p).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(R),o[k].add(M),o[C].add(M),o[S].add(M),l[k].add(v),l[C].add(v),l[S].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let k=0,C=D.length;k<C;++k){let S=D[k],R=S.start,de=S.count;for(let te=R,ie=R+de;te<ie;te+=3)g(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let T=new F,w=new F,B=new F,U=new F;function z(k){B.fromBufferAttribute(s,k),U.copy(B);let C=o[k];T.copy(C),T.sub(B.multiplyScalar(B.dot(C))).normalize(),w.crossVectors(U,C);let R=w.dot(l[k])<0?-1:1;a.setXYZW(k,T.x,T.y,T.z,R)}for(let k=0,C=D.length;k<C;++k){let S=D[k],R=S.start,de=S.count;for(let te=R,ie=R+de;te<ie;te+=3)z(e.getX(te+0)),z(e.getX(te+1)),z(e.getX(te+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,u=new F,h=new F,p=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)us.fromBufferAttribute(e,t),us.normalize(),e.setXYZ(t,us.x,us.y,us.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),f=0,_=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)d[_++]=u[f++]}return new Pt(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let f=u[p];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ng=new zn,Io=new Oo,dh=new to,ig=new F,ph=new F,mh=new F,gh=new F,Cp=new F,vh=new F,sg=new F,xh=new F,rn=class extends es{constructor(e=new Tn,t=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vh.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],p=r[l];h!==0&&(Cp.fromBufferAttribute(p,e),a?vh.addScaledVector(Cp,h):vh.addScaledVector(Cp.sub(t),h))}t.add(vh)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(r),Io.copy(e.ray).recast(e.near),!(dh.containsPoint(Io.origin)===!1&&(Io.intersectSphere(dh,ig)===null||Io.origin.distanceToSquared(ig)>(e.far-e.near)**2))&&(ng.copy(r).invert(),Io.copy(e.ray).applyMatrix4(ng),!(n.boundingBox!==null&&Io.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Io)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),T=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let w=D,B=T;w<B;w+=3){let U=o.getX(w),z=o.getX(w+1),k=o.getX(w+2);s=_h(this,g,e,n,u,h,p,U,z,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let v=_,g=M;v<g;v+=3){let D=o.getX(v),T=o.getX(v+1),w=o.getX(v+2);s=_h(this,a,e,n,u,h,p,D,T,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),T=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let w=D,B=T;w<B;w+=3){let U=w,z=w+1,k=w+2;s=_h(this,g,e,n,u,h,p,U,z,k),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let v=_,g=M;v<g;v+=3){let D=v,T=v+1,w=v+2;s=_h(this,a,e,n,u,h,p,D,T,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Gx(i,e,t,n,s,r,a,o){let l;if(e.side===Xi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wr,o),l===null)return null;xh.copy(o),xh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(xh);return u<t.near||u>t.far?null:{distance:u,point:xh.clone(),object:i}}function _h(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,ph),i.getVertexPosition(l,mh),i.getVertexPosition(u,gh);let h=Gx(i,e,t,n,ph,mh,gh,sg);if(h){let p=new F;pa.getBarycoord(sg,ph,mh,gh,p),s&&(h.uv=pa.getInterpolatedAttribute(s,o,l,u,p,new Ue)),r&&(h.uv1=pa.getInterpolatedAttribute(r,o,l,u,p,new Ue)),a&&(h.normal=pa.getInterpolatedAttribute(a,o,l,u,p,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new F,materialIndex:0};pa.getNormal(ph,mh,gh,d.normal),h.face=d,h.barycoord=p}return h}var Xr=class i extends Tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xn(u,3)),this.setAttribute("normal",new xn(h,3)),this.setAttribute("uv",new xn(p,2));function _(M,v,g,D,T,w,B,U,z,k,C){let S=w/z,R=B/k,de=w/2,te=B/2,ie=U/2,Se=z+1,oe=k+1,he=0,fe=0,We=new F;for(let st=0;st<oe;st++){let je=st*R-te;for(let qt=0;qt<Se;qt++){let Sn=qt*S-de;We[M]=Sn*D,We[v]=je*T,We[g]=ie,u.push(We.x,We.y,We.z),We[M]=0,We[v]=0,We[g]=U>0?1:-1,h.push(We.x,We.y,We.z),p.push(qt/z),p.push(1-st/k),he+=1}}for(let st=0;st<k;st++)for(let je=0;je<z;je++){let qt=d+je+Se*st,Sn=d+je+Se*(st+1),Ee=d+(je+1)+Se*(st+1),Xe=d+(je+1)+Se*st;l.push(qt,Sn,Xe),l.push(Sn,Ee,Xe),fe+=6}o.addGroup(f,fe,C),f+=fe,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $o(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ts(i){let e={};for(let t=0;t<i.length;t++){let n=$o(i[t]);for(let s in n)e[s]=n[s]}return e}function Wx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bn.workingColorSpace}var Ea={clone:$o,merge:Ts},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jc=class extends es{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=Wr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ja=new F,rg=new Ue,ag=new Ue,ms=class extends Jc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(cp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ag),t.subVectors(ag,rg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cp*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pl=-90,Il=1,Hh=class extends es{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ms(Pl,Il,e,t);s.layers=this.layers,this.add(s);let r=new ms(Pl,Il,e,t);r.layers=this.layers,this.add(r);let a=new ms(Pl,Il,e,t);a.layers=this.layers,this.add(a);let o=new ms(Pl,Il,e,t);o.layers=this.layers,this.add(o);let l=new ms(Pl,Il,e,t);l.layers=this.layers,this.add(l);let u=new ms(Pl,Il,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Wr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Qc=class extends ji{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:qo,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vh=class extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xr(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:$o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xi,blending:Rr});r.uniforms.tEquirect.value=t;let a=new rn(s,r),o=t.minFilter;return t.minFilter===ao&&(t.minFilter=Qs),new Hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ko=class extends es{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=ma()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ma()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ma()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ls=new F,Gl=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix4(e),this.setXYZ(t,Ls.x,Ls.y,Ls.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyNormalMatrix(e),this.setXYZ(t,Ls.x,Ls.y,Ls.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.transformDirection(e),this.setXYZ(t,Ls.x,Ls.y,Ls.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ai(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ai(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ai(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ai(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ai(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array),s=ai(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ai(t,this.array),n=ai(n,this.array),s=ai(s,this.array),r=ai(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wl=class extends Tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ll,Bc=new F,Dl=new F,Ul=new F,Fl=new Ue,zc=new Ue,lv=new zn,yh=new F,Oc=new F,Mh=new F,og=new Ue,Pp=new Ue,lg=new Ue,eu=class extends es{constructor(e=new Wl){if(super(),this.isSprite=!0,this.type="Sprite",Ll===void 0){Ll=new Tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jc(t,5);Ll.setIndex([0,1,2,0,2,3]),Ll.setAttribute("position",new Gl(n,3,0,!1)),Ll.setAttribute("uv",new Gl(n,2,3,!1))}this.geometry=Ll,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dl.setFromMatrixScale(this.matrixWorld),lv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ul.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dl.multiplyScalar(-Ul.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;bh(yh.set(-.5,-.5,0),Ul,a,Dl,s,r),bh(Oc.set(.5,-.5,0),Ul,a,Dl,s,r),bh(Mh.set(.5,.5,0),Ul,a,Dl,s,r),og.set(0,0),Pp.set(1,0),lg.set(1,1);let o=e.ray.intersectTriangle(yh,Oc,Mh,!1,Bc);if(o===null&&(bh(Oc.set(-.5,.5,0),Ul,a,Dl,s,r),Pp.set(0,1),o=e.ray.intersectTriangle(yh,Mh,Oc,!1,Bc),o===null))return;let l=e.ray.origin.distanceTo(Bc);l<e.near||l>e.far||t.push({distance:l,point:Bc.clone(),uv:pa.getInterpolation(Bc,yh,Oc,Mh,og,Pp,lg,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bh(i,e,t,n,s,r){Fl.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zc.x=r*Fl.x-s*Fl.y,zc.y=s*Fl.x+r*Fl.y):zc.copy(Fl),i.copy(e),i.x+=zc.x,i.y+=zc.y,i.applyMatrix4(lv)}var Xl=class extends ji{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Es,h=Es,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ip=new F,Zx=new F,Yx=new _n,lr=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ip.subVectors(n,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ip),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yx.getNormalMatrix(e),s=this.coplanarPoint(Ip).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lo=new to,Sh=new F,ql=class{constructor(e=new lr,t=new lr,n=new lr,s=new lr,r=new lr,a=new lr){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wr){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],p=s[6],d=s[7],f=s[8],_=s[9],M=s[10],v=s[11],g=s[12],D=s[13],T=s[14],w=s[15];if(n[0].setComponents(l-r,d-u,v-f,w-g).normalize(),n[1].setComponents(l+r,d+u,v+f,w+g).normalize(),n[2].setComponents(l+a,d+h,v+_,w+D).normalize(),n[3].setComponents(l-a,d-h,v-_,w-D).normalize(),n[4].setComponents(l-o,d-p,v-M,w-T).normalize(),t===Wr)n[5].setComponents(l+o,d+p,v+M,w+T).normalize();else if(t===qc)n[5].setComponents(o,p,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lo)}intersectsSprite(e){return Lo.center.set(0,0,0),Lo.radius=.7071067811865476,Lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sh.x=s.normal.x>0?e.max.x:e.min.x,Sh.y=s.normal.y>0?e.max.y:e.min.y,Sh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ho=class extends Tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gh=new F,Wh=new F,cg=new zn,kc=new Oo,Eh=new to,Lp=new F,ug=new F,Xh=class extends es{constructor(e=new Tn,t=new Ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gh.fromBufferAttribute(t,s-1),Wh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gh.distanceTo(Wh);e.setAttribute("lineDistance",new xn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(s),Eh.radius+=r,e.ray.intersectsSphere(Eh)===!1)return;cg.copy(s).invert(),kc.copy(e.ray).applyMatrix4(cg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=f,v=_-1;M<v;M+=u){let g=h.getX(M),D=h.getX(M+1),T=wh(this,e,kc,l,g,D);T&&t.push(T)}if(this.isLineLoop){let M=h.getX(_-1),v=h.getX(f),g=wh(this,e,kc,l,M,v);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let M=f,v=_-1;M<v;M+=u){let g=wh(this,e,kc,l,M,M+1);g&&t.push(g)}if(this.isLineLoop){let M=wh(this,e,kc,l,_-1,f);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Gh.fromBufferAttribute(a,s),Wh.fromBufferAttribute(a,r),t.distanceSqToSegment(Gh,Wh,Lp,ug)>n)return;Lp.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lp);if(!(l<e.near||l>e.far))return{distance:l,point:ug.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var hg=new F,fg=new F,js=class extends Xh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hg.fromBufferAttribute(t,s),fg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hg.distanceTo(fg);e.setAttribute("lineDistance",new xn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qh=class extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dg=new zn,Vp=new Oo,Th=new to,Ah=new F,no=class extends es{constructor(e=new Tn,t=new qh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Th.copy(n.boundingSphere),Th.applyMatrix4(s),Th.radius+=r,e.ray.intersectsSphere(Th)===!1)return;dg.copy(s).invert(),Vp.copy(e.ray).applyMatrix4(dg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,M=f;_<M;_++){let v=u.getX(_);Ah.fromBufferAttribute(p,v),pg(Ah,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let _=d,M=f;_<M;_++)Ah.fromBufferAttribute(p,_),pg(Ah,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pg(i,e,t,n,s,r,a){let o=Vp.distanceSqToPoint(i);if(o<t){let l=new F;Vp.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Hs=class extends es{constructor(){super(),this.isGroup=!0,this.type="Group"}},tu=class extends ji{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Qs,this.magFilter=r!==void 0?r:Qs,this.generateMipmaps=!1;let h=this;function p(){h.needsUpdate=!0,e.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(p)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Zl=class extends ji{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},nu=class extends ji{constructor(e,t,n,s,r,a,o,l,u,h=Uo){if(h!==Uo&&h!==Bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Uo&&(n=oo),n===void 0&&h===Bo&&(n=Yo),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Es,this.minFilter=l!==void 0?l:Es,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},er=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ue:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new zn;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(En(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(En(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yl=class extends er{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*p+this.aX,u=d*p+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zh=class extends Yl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vm(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,p){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rh=new F,Dp=new vm,Up=new vm,Fp=new vm,Kl=class extends er{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),u=Rh);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),_<1e-4&&(_=M),v<1e-4&&(v=M),Dp.initNonuniformCatmullRom(u.x,p.x,d.x,h.x,_,M,v),Up.initNonuniformCatmullRom(u.y,p.y,d.y,h.y,_,M,v),Fp.initNonuniformCatmullRom(u.z,p.z,d.z,h.z,_,M,v)}else this.curveType==="catmullrom"&&(Dp.initCatmullRom(u.x,p.x,d.x,h.x,this.tension),Up.initCatmullRom(u.y,p.y,d.y,h.y,this.tension),Fp.initCatmullRom(u.z,p.z,d.z,h.z,this.tension));return n.set(Dp.calc(l),Up.calc(l),Fp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Kx(i,e){let t=1-i;return t*t*e}function $x(i,e){return 2*(1-i)*i*e}function Jx(i,e){return i*i*e}function Vc(i,e,t,n){return Kx(i,e)+$x(i,t)+Jx(i,n)}function Qx(i,e){let t=1-i;return t*t*t*e}function jx(i,e){let t=1-i;return 3*t*t*i*e}function e1(i,e){return 3*(1-i)*i*i*e}function t1(i,e){return i*i*i*e}function Gc(i,e,t,n,s){return Qx(i,e)+jx(i,t)+e1(i,n)+t1(i,s)}var iu=class extends er{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gc(e,s.x,r.x,a.x,o.x),Gc(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yh=class extends er{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gc(e,s.x,r.x,a.x,o.x),Gc(e,s.y,r.y,a.y,o.y),Gc(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},su=class extends er{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kh=class extends er{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends er{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vc(e,s.x,r.x,a.x),Vc(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends er{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vc(e,s.x,r.x,a.x),Vc(e,s.y,r.y,a.y),Vc(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends er{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(mg(o,l.x,u.x,h.x,p.x),mg(o,l.y,u.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},$h=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:Kl,CubicBezierCurve:iu,CubicBezierCurve3:Yh,EllipseCurve:Yl,LineCurve:su,LineCurve3:Kh,QuadraticBezierCurve:ru,QuadraticBezierCurve3:au,SplineCurve:ou}),Jh=class extends er{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $h[s.type]().fromJSON(s))}return this}},lu=class extends Jh{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new su(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ru(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new iu(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ou(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Yl(e,t,n,s,r,a,o,l);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$l=class i extends Tn{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=En(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],h=1/t,p=new F,d=new Ue,f=new F,_=new F,M=new F,v=0,g=0;for(let D=0;D<=e.length-1;D++)switch(D){case 0:v=e[D+1].x-e[D].x,g=e[D+1].y-e[D].y,f.x=g*1,f.y=-v,f.z=g*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:v=e[D+1].x-e[D].x,g=e[D+1].y-e[D].y,f.x=g*1,f.y=-v,f.z=g*0,_.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(_)}for(let D=0;D<=t;D++){let T=n+D*h*s,w=Math.sin(T),B=Math.cos(T);for(let U=0;U<=e.length-1;U++){p.x=e[U].x*w,p.y=e[U].y,p.z=e[U].x*B,a.push(p.x,p.y,p.z),d.x=D/t,d.y=U/(e.length-1),o.push(d.x,d.y);let z=l[3*U+0]*w,k=l[3*U+1],C=l[3*U+0]*B;u.push(z,k,C)}}for(let D=0;D<t;D++)for(let T=0;T<e.length-1;T++){let w=T+D*e.length,B=w,U=w+e.length,z=w+e.length+1,k=w+1;r.push(B,U,k),r.push(z,k,U)}this.setIndex(r),this.setAttribute("position",new xn(a,3)),this.setAttribute("uv",new xn(o,2)),this.setAttribute("normal",new xn(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var io=class i extends Tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],_=0,M=[],v=n/2,g=0;D(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(d,3)),this.setAttribute("uv",new xn(f,2));function D(){let w=new F,B=new F,U=0,z=(t-e)/n;for(let k=0;k<=r;k++){let C=[],S=k/r,R=S*(t-e)+e;for(let de=0;de<=s;de++){let te=de/s,ie=te*l+o,Se=Math.sin(ie),oe=Math.cos(ie);B.x=R*Se,B.y=-S*n+v,B.z=R*oe,p.push(B.x,B.y,B.z),w.set(Se,z,oe).normalize(),d.push(w.x,w.y,w.z),f.push(te,1-S),C.push(_++)}M.push(C)}for(let k=0;k<s;k++)for(let C=0;C<r;C++){let S=M[C][k],R=M[C+1][k],de=M[C+1][k+1],te=M[C][k+1];(e>0||C!==0)&&(h.push(S,R,te),U+=3),(t>0||C!==r-1)&&(h.push(R,de,te),U+=3)}u.addGroup(g,U,0),g+=U}function T(w){let B=_,U=new Ue,z=new F,k=0,C=w===!0?e:t,S=w===!0?1:-1;for(let de=1;de<=s;de++)p.push(0,v*S,0),d.push(0,S,0),f.push(.5,.5),_++;let R=_;for(let de=0;de<=s;de++){let ie=de/s*l+o,Se=Math.cos(ie),oe=Math.sin(ie);z.x=C*oe,z.y=v*S,z.z=C*Se,p.push(z.x,z.y,z.z),d.push(0,S,0),U.x=Se*.5+.5,U.y=oe*.5*S+.5,f.push(U.x,U.y),_++}for(let de=0;de<s;de++){let te=B+de,ie=R+de;w===!0?h.push(ie,ie+1,te):h.push(ie+1,ie,te),k+=3}u.addGroup(g,k,w===!0?1:2),g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ar=class extends lu{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lu().fromJSON(s))}return this}},n1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cv(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,p,d,f;if(n&&(r=o1(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let _=t;_<s;_+=t)p=i[_],d=i[_+1],p<o&&(o=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return cu(r,a,t,o,l,f,0),a}};function cv(i,e,t,n,s){let r,a;if(s===x1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=gg(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=gg(r,i[r],i[r+1],a);return a&&ld(a,a.next)&&(hu(a),a=a.next),a}function Vo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ld(t,t.next)||Ei(t.prev,t,t.next)===0)){if(hu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cu(i,e,t,n,s,r,a){if(!i)return;!a&&r&&f1(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?s1(i,n,s,r):i1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),hu(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=r1(Vo(i),e,t),cu(i,e,t,n,s,r,2)):a===2&&a1(i,e,t,n,s,r):cu(Vo(i),e,t,n,s,r,1);break}}}function i1(i){let e=i.prev,t=i,n=i.next;if(Ei(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,p=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=p&&_.y<=f&&Nl(s,o,r,l,a,u,_.x,_.y)&&Ei(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function s1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ei(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,p=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,_=h<p?h<d?h:d:p<d?p:d,M=o>l?o>u?o:u:l>u?l:u,v=h>p?h>d?h:d:p>d?p:d,g=Gp(f,_,e,t,n),D=Gp(M,v,e,t,n),T=i.prevZ,w=i.nextZ;for(;T&&T.z>=g&&w&&w.z<=D;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=v&&T!==s&&T!==a&&Nl(o,h,l,p,u,d,T.x,T.y)&&Ei(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=f&&w.x<=M&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&Nl(o,h,l,p,u,d,w.x,w.y)&&Ei(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=M&&T.y>=_&&T.y<=v&&T!==s&&T!==a&&Nl(o,h,l,p,u,d,T.x,T.y)&&Ei(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=D;){if(w.x>=f&&w.x<=M&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&Nl(o,h,l,p,u,d,w.x,w.y)&&Ei(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function r1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ld(s,r)&&uv(s,n,n.next,r)&&uu(s,r)&&uu(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),hu(n),hu(n.next),n=i=r),n=n.next}while(n!==i);return Vo(n)}function a1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m1(a,o)){let l=hv(a,o);a=Vo(a,a.next),l=Vo(l,l.next),cu(a,e,t,n,s,r,0),cu(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function o1(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=cv(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(p1(u));for(s.sort(l1),r=0;r<s.length;r++)t=c1(s[r],t);return t}function l1(i,e){return i.x-e.x}function c1(i,e){let t=u1(i,e);if(!t)return e;let n=hv(t,i);return Vo(n,n.next),Vo(t,t.next)}function u1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,p;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Nl(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(p=Math.abs(a-t.y)/(r-t.x),uu(t,i)&&(p<h||p===h&&(t.x>s.x||t.x===s.x&&h1(s,t)))&&(s=t,h=p)),t=t.next;while(t!==o);return s}function h1(i,e){return Ei(i.prev,i,e.prev)<0&&Ei(e.next,i,i.next)<0}function f1(i,e,t,n){let s=i;do s.z===0&&(s.z=Gp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d1(s)}function d1(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Gp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function p1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nl(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function m1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!g1(i,e)&&(uu(i,e)&&uu(e,i)&&v1(i,e)&&(Ei(i.prev,i,e.prev)||Ei(i,e.prev,e))||ld(i,e)&&Ei(i.prev,i,i.next)>0&&Ei(e.prev,e,e.next)>0)}function Ei(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ld(i,e){return i.x===e.x&&i.y===e.y}function uv(i,e,t,n){let s=Ph(Ei(i,e,t)),r=Ph(Ei(i,e,n)),a=Ph(Ei(t,n,i)),o=Ph(Ei(t,n,e));return!!(s!==r&&a!==o||s===0&&Ch(i,t,e)||r===0&&Ch(i,n,e)||a===0&&Ch(t,i,n)||o===0&&Ch(t,e,n))}function Ch(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ph(i){return i>0?1:i<0?-1:0}function g1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&uv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uu(i,e){return Ei(i.prev,i,i.next)<0?Ei(i,e,i.next)>=0&&Ei(i,i.prev,e)>=0:Ei(i,e,i.prev)<0||Ei(i,i.next,e)<0}function v1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hv(i,e){let t=new Wp(i.i,i.x,i.y),n=new Wp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gg(i,e,t,n){let s=new Wp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zl=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vg(e),xg(n,e);let a=e.length;t.forEach(vg);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,xg(n,t[l]);let o=n1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xa=class i extends Tn{constructor(e=new Ar([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new xn(s,3)),this.setAttribute("uv",new xn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:_1,T,w=!1,B,U,z,k;g&&(T=g.getSpacedPoints(h),w=!0,d=!1,B=g.computeFrenetFrames(h,!1),U=new F,z=new F,k=new F),d||(v=0,f=0,_=0,M=0);let C=o.extractPoints(u),S=C.shape,R=C.holes;if(!zl.isClockWise(S)){S=S.reverse();for(let Me=0,qe=R.length;Me<qe;Me++){let L=R[Me];zl.isClockWise(L)&&(R[Me]=L.reverse())}}let te=zl.triangulateShape(S,R),ie=S;for(let Me=0,qe=R.length;Me<qe;Me++){let L=R[Me];S=S.concat(L)}function Se(Me,qe,L){return qe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(qe,L)}let oe=S.length,he=te.length;function fe(Me,qe,L){let It,Ze,gt,Be=Me.x-qe.x,At=Me.y-qe.y,$e=L.x-Me.x,I=L.y-Me.y,b=Be*Be+At*At,ee=Be*I-At*$e;if(Math.abs(ee)>Number.EPSILON){let pe=Math.sqrt(b),Fe=Math.sqrt($e*$e+I*I),Te=qe.x-At/pe,yt=qe.y+Be/pe,Je=L.x-I/Fe,vt=L.y+$e/Fe,yn=((Je-Te)*I-(vt-yt)*$e)/(Be*I-At*$e);It=Te+Be*yn-Me.x,Ze=yt+At*yn-Me.y;let Oe=It*It+Ze*Ze;if(Oe<=2)return new Ue(It,Ze);gt=Math.sqrt(Oe/2)}else{let pe=!1;Be>Number.EPSILON?$e>Number.EPSILON&&(pe=!0):Be<-Number.EPSILON?$e<-Number.EPSILON&&(pe=!0):Math.sign(At)===Math.sign(I)&&(pe=!0),pe?(It=-At,Ze=Be,gt=Math.sqrt(b)):(It=Be,Ze=At,gt=Math.sqrt(b/2))}return new Ue(It/gt,Ze/gt)}let We=[];for(let Me=0,qe=ie.length,L=qe-1,It=Me+1;Me<qe;Me++,L++,It++)L===qe&&(L=0),It===qe&&(It=0),We[Me]=fe(ie[Me],ie[L],ie[It]);let st=[],je,qt=We.concat();for(let Me=0,qe=R.length;Me<qe;Me++){let L=R[Me];je=[];for(let It=0,Ze=L.length,gt=Ze-1,Be=It+1;It<Ze;It++,gt++,Be++)gt===Ze&&(gt=0),Be===Ze&&(Be=0),je[It]=fe(L[It],L[gt],L[Be]);st.push(je),qt=qt.concat(je)}for(let Me=0;Me<v;Me++){let qe=Me/v,L=f*Math.cos(qe*Math.PI/2),It=_*Math.sin(qe*Math.PI/2)+M;for(let Ze=0,gt=ie.length;Ze<gt;Ze++){let Be=Se(ie[Ze],We[Ze],It);ve(Be.x,Be.y,-L)}for(let Ze=0,gt=R.length;Ze<gt;Ze++){let Be=R[Ze];je=st[Ze];for(let At=0,$e=Be.length;At<$e;At++){let I=Se(Be[At],je[At],It);ve(I.x,I.y,-L)}}}let Sn=_+M;for(let Me=0;Me<oe;Me++){let qe=d?Se(S[Me],qt[Me],Sn):S[Me];w?(z.copy(B.normals[0]).multiplyScalar(qe.x),U.copy(B.binormals[0]).multiplyScalar(qe.y),k.copy(T[0]).add(z).add(U),ve(k.x,k.y,k.z)):ve(qe.x,qe.y,0)}for(let Me=1;Me<=h;Me++)for(let qe=0;qe<oe;qe++){let L=d?Se(S[qe],qt[qe],Sn):S[qe];w?(z.copy(B.normals[Me]).multiplyScalar(L.x),U.copy(B.binormals[Me]).multiplyScalar(L.y),k.copy(T[Me]).add(z).add(U),ve(k.x,k.y,k.z)):ve(L.x,L.y,p/h*Me)}for(let Me=v-1;Me>=0;Me--){let qe=Me/v,L=f*Math.cos(qe*Math.PI/2),It=_*Math.sin(qe*Math.PI/2)+M;for(let Ze=0,gt=ie.length;Ze<gt;Ze++){let Be=Se(ie[Ze],We[Ze],It);ve(Be.x,Be.y,p+L)}for(let Ze=0,gt=R.length;Ze<gt;Ze++){let Be=R[Ze];je=st[Ze];for(let At=0,$e=Be.length;At<$e;At++){let I=Se(Be[At],je[At],It);w?ve(I.x,I.y+T[h-1].y,T[h-1].x+L):ve(I.x,I.y,p+L)}}}Ee(),Xe();function Ee(){let Me=s.length/3;if(d){let qe=0,L=oe*qe;for(let It=0;It<he;It++){let Ze=te[It];Nt(Ze[2]+L,Ze[1]+L,Ze[0]+L)}qe=h+v*2,L=oe*qe;for(let It=0;It<he;It++){let Ze=te[It];Nt(Ze[0]+L,Ze[1]+L,Ze[2]+L)}}else{for(let qe=0;qe<he;qe++){let L=te[qe];Nt(L[2],L[1],L[0])}for(let qe=0;qe<he;qe++){let L=te[qe];Nt(L[0]+oe*h,L[1]+oe*h,L[2]+oe*h)}}n.addGroup(Me,s.length/3-Me,0)}function Xe(){let Me=s.length/3,qe=0;_t(ie,qe),qe+=ie.length;for(let L=0,It=R.length;L<It;L++){let Ze=R[L];_t(Ze,qe),qe+=Ze.length}n.addGroup(Me,s.length/3-Me,1)}function _t(Me,qe){let L=Me.length;for(;--L>=0;){let It=L,Ze=L-1;Ze<0&&(Ze=Me.length-1);for(let gt=0,Be=h+v*2;gt<Be;gt++){let At=oe*gt,$e=oe*(gt+1),I=qe+It+At,b=qe+Ze+At,ee=qe+Ze+$e,pe=qe+It+$e;Kt(I,b,ee,pe)}}}function ve(Me,qe,L){l.push(Me),l.push(qe),l.push(L)}function Nt(Me,qe,L){ct(Me),ct(qe),ct(L);let It=s.length/3,Ze=D.generateTopUV(n,s,It-3,It-2,It-1);$t(Ze[0]),$t(Ze[1]),$t(Ze[2])}function Kt(Me,qe,L,It){ct(Me),ct(qe),ct(It),ct(qe),ct(L),ct(It);let Ze=s.length/3,gt=D.generateSideWallUV(n,s,Ze-6,Ze-3,Ze-2,Ze-1);$t(gt[0]),$t(gt[1]),$t(gt[3]),$t(gt[1]),$t(gt[2]),$t(gt[3])}function ct(Me){s.push(l[Me*3+0]),s.push(l[Me*3+1]),s.push(l[Me*3+2])}function $t(Me){r.push(Me.x),r.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $h[s.type]().fromJSON(s)),new i(n,e.options)}},_1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Ue(r,a),new Ue(o,l),new Ue(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],M=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Ue(a,1-l),new Ue(u,1-p),new Ue(d,1-_),new Ue(M,1-g)]:[new Ue(o,1-l),new Ue(h,1-p),new Ue(f,1-_),new Ue(v,1-g)]}};function y1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wi=class i extends Tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,f=[],_=[],M=[],v=[];for(let g=0;g<h;g++){let D=g*d-a;for(let T=0;T<u;T++){let w=T*p-r;_.push(w,-D,0),M.push(0,0,1),v.push(T/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let D=0;D<o;D++){let T=D+u*g,w=D+u*(g+1),B=D+1+u*(g+1),U=D+1+u*g;f.push(T,w,U),f.push(w,B,U)}this.setIndex(f),this.setAttribute("position",new xn(_,3)),this.setAttribute("normal",new xn(M,3)),this.setAttribute("uv",new xn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _a=class i extends Tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new F,d=new F,f=[],_=[],M=[],v=[];for(let g=0;g<=n;g++){let D=[],T=g/n,w=0;g===0&&a===0?w=.5/t:g===n&&l===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){let U=B/t;p.x=-e*Math.cos(s+U*r)*Math.sin(a+T*o),p.y=e*Math.cos(a+T*o),p.z=e*Math.sin(s+U*r)*Math.sin(a+T*o),_.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),v.push(U+w,1-T),D.push(u++)}h.push(D)}for(let g=0;g<n;g++)for(let D=0;D<t;D++){let T=h[g][D+1],w=h[g][D],B=h[g+1][D],U=h[g+1][D+1];(g!==0||a>0)&&f.push(T,w,U),(g!==n-1||l<Math.PI)&&f.push(w,B,U)}this.setIndex(f),this.setAttribute("position",new xn(_,3)),this.setAttribute("normal",new xn(M,3)),this.setAttribute("uv",new xn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fu=class i extends Tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],u=[],h=new F,p=new F,d=new F;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let M=_/s*r,v=f/n*Math.PI*2;p.x=(e+t*Math.cos(v))*Math.cos(M),p.y=(e+t*Math.cos(v))*Math.sin(M),p.z=t*Math.sin(v),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),u.push(_/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let M=(s+1)*f+_-1,v=(s+1)*(f-1)+_-1,g=(s+1)*(f-1)+_,D=(s+1)*f+_;a.push(M,v,D),a.push(v,g,D)}this.setIndex(a),this.setAttribute("position",new xn(o,3)),this.setAttribute("normal",new xn(l,3)),this.setAttribute("uv",new xn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var du=class i extends Tn{constructor(e=new au(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,u=new Ue,h=new F,p=[],d=[],f=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new xn(p,3)),this.setAttribute("normal",new xn(d,3)),this.setAttribute("uv",new xn(f,2));function M(){for(let T=0;T<t;T++)v(T);v(r===!1?t:0),D(),g()}function v(T){h=e.getPointAt(T/t,h);let w=a.normals[T],B=a.binormals[T];for(let U=0;U<=s;U++){let z=U/s*Math.PI*2,k=Math.sin(z),C=-Math.cos(z);l.x=C*w.x+k*B.x,l.y=C*w.y+k*B.y,l.z=C*w.z+k*B.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let w=1;w<=s;w++){let B=(s+1)*(T-1)+(w-1),U=(s+1)*T+(w-1),z=(s+1)*T+w,k=(s+1)*(T-1)+w;_.push(B,U,k),_.push(U,z,k)}}function D(){for(let T=0;T<=t;T++)for(let w=0;w<=s;w++)u.x=T/t,u.y=w/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $h[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pu=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ya=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fm,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qh=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jh=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ih(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function M1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Go=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ef=class extends Go{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zp,endingEnd:zp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Op:r=e,o=2*t-n;break;case kp:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Op:a=e,l=2*n-t;break;case kp:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),M=_*_,v=M*_,g=-d*v+2*d*M-d*_,D=(1+d)*v+(-1.5-2*d)*M+(-.5+d)*_+1,T=(-1-f)*v+(1.5+f)*M+.5*_,w=f*v-f*M;for(let B=0;B!==o;++B)r[B]=g*a[h+B]+D*a[u+B]+T*a[l+B]+w*a[p+B];return r}},tf=class extends Go{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},nf=class extends Go{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cr=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ih(t,this.TimeBufferType),this.values=Ih(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ih(e.times,Array),values:Ih(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ef(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wc:t=this.InterpolantFactoryMethodDiscrete;break;case Fh:t=this.InterpolantFactoryMethodLinear;break;case Lh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wc;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&M1(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let _=0;_!==n;++_){let M=t[p+_];if(M!==t[d+_]||M!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cr.prototype.TimeBufferType=Float32Array;cr.prototype.ValueBufferType=Float32Array;cr.prototype.DefaultInterpolation=Fh;var so=class extends cr{constructor(e,t,n){super(e,t,n)}};so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Wc;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends cr{};sf.prototype.ValueTypeName="color";var rf=class extends cr{};rf.prototype.ValueTypeName="number";var af=class extends Go{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)yi.slerpFlat(r,0,a,u-o,a,u,l);return r}},gu=class extends cr{InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}};gu.prototype.ValueTypeName="quaternion";gu.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends cr{constructor(e,t,n){super(e,t,n)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=Wc;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends cr{};of.prototype.ValueTypeName="vector";var Xp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},lf=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let f=u[p],_=u[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},fv=new lf,Jl=class{constructor(e){this.manager=e!==void 0?e:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var cf=class extends Jl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xp.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Hl("img");function l(){h(),Xp.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var vu=class extends Jl{constructor(e){super(e)}load(e,t,n,s){let r=new ji,a=new cf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ql=class extends es{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xu=class extends Ql{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(es.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Np=new zn,_g=new F,yg=new F,uf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new zn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_g.setFromMatrixPosition(e.matrixWorld),t.position.copy(_g),yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yg),t.updateMatrixWorld(),Np.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Np)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mg=new zn,Hc=new F,Bp=new F,qp=class extends uf{constructor(){super(new ms(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new wn(2,1,1,1),new wn(0,1,1,1),new wn(3,1,1,1),new wn(1,1,1,1),new wn(3,0,1,1),new wn(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hc),Bp.copy(n.position),Bp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bp),n.updateMatrixWorld(),s.makeTranslation(-Hc.x,-Hc.y,-Hc.z),Mg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mg)}},_u=class extends Ql{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wo=class extends Jc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zp=class extends uf{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends Ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(es.DEFAULT_UP),this.updateMatrix(),this.target=new es,this.shadow=new Zp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hf=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=bg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function bg(){return performance.now()}var xm="\\[\\]\\.:\\/",b1=new RegExp("["+xm+"]","g"),_m="[^"+xm+"]",S1="[^"+xm.replace("\\.","")+"]",E1=/((?:WC+[\/:])*)/.source.replace("WC",_m),w1=/(WCOD+)?/.source.replace("WCOD",S1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),R1=new RegExp("^"+E1+w1+T1+A1+"$"),C1=["material","materials","bones","map"],Yp=class{constructor(e,t,n){let s=n||pi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(e){let t=R1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pi.Composite=Yp;pi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pi.prototype.GetterByBindingType=[pi.prototype._getValue_direct,pi.prototype._getValue_array,pi.prototype._getValue_arrayElement,pi.prototype._getValue_toArray];pi.prototype.SetterByBindingTypeAndVersioning=[[pi.prototype._setValue_direct,pi.prototype._setValue_direct_setNeedsUpdate,pi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pi.prototype._setValue_array,pi.prototype._setValue_array_setNeedsUpdate,pi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pi.prototype._setValue_arrayElement,pi.prototype._setValue_arrayElement_setNeedsUpdate,pi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pi.prototype._setValue_fromArray,pi.prototype._setValue_fromArray_setNeedsUpdate,pi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TS=new Float32Array(1);var Sg=new zn,yu=class{constructor(e,t,n=0,s=1/0){this.ray=new Oo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sg),this}intersectObject(e,t=!0,n=[]){return Kp(e,this,n,t),n.sort(Eg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kp(e[s],this,n,t);return n.sort(Eg),n}};function Eg(i,e){return i.distance-e.distance}function Kp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kp(r[a],e,t,!0)}}function ym(i,e,t,n){let s=P1(n);switch(t){case rm:return i*e;case om:return i*e;case lm:return i*e*2;case cm:return i*e/s.components*s.byteLength;case Df:return i*e/s.components*s.byteLength;case um:return i*e*2/s.components*s.byteLength;case Uf:return i*e*2/s.components*s.byteLength;case am:return i*e*3/s.components*s.byteLength;case Vs:return i*e*4/s.components*s.byteLength;case Ff:return i*e*4/s.components*s.byteLength;case Su:case Eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wu:case Tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bf:case Of:return Math.max(i,16)*Math.max(e,8)/4;case Nf:case zf:return Math.max(i,8)*Math.max(e,8)/2;case kf:case Hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $f:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ed:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case td:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Au:case id:case sd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hm:case rd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ad:case od:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P1(i){switch(i){case Zr:case nm:return{byteLength:1,components:1};case ec:case im:case ws:return{byteLength:2,components:1};case If:case Lf:return{byteLength:2,components:4};case oo:case Pf:case hr:return{byteLength:4,components:1};case sm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Nv(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function N1(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,p=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,u){let h=l.array,p=l.updateRanges;if(i.bindBuffer(u,o),p.length===0)i.bufferSubData(u,0,h);else{p.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<p.length;f++){let _=p[d],M=p[f];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,p[d]=M)}p.length=d+1;for(let f=0,_=p.length;f<_;f++){let M=p[f];i.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,O1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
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
#endif`,W1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a_=`#define PI 3.141592653589793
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
} // validated`,o_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l_=`vec3 transformedNormal = objectNormal;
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
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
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
#endif`,F_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`#ifdef USE_MORPHTARGETS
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
#endif`,j_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,jy=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,oM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,bn={alphahash_fragment:B1,alphahash_pars_fragment:z1,alphamap_fragment:O1,alphamap_pars_fragment:k1,alphatest_fragment:H1,alphatest_pars_fragment:V1,aomap_fragment:G1,aomap_pars_fragment:W1,batching_pars_vertex:X1,batching_vertex:q1,begin_vertex:Z1,beginnormal_vertex:Y1,bsdfs:K1,iridescence_fragment:$1,bumpmap_pars_fragment:J1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:j1,clipping_planes_pars_vertex:e_,clipping_planes_vertex:t_,color_fragment:n_,color_pars_fragment:i_,color_pars_vertex:s_,color_vertex:r_,common:a_,cube_uv_reflection_fragment:o_,defaultnormal_vertex:l_,displacementmap_pars_vertex:c_,displacementmap_vertex:u_,emissivemap_fragment:h_,emissivemap_pars_fragment:f_,colorspace_fragment:d_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:v_,envmap_pars_vertex:x_,envmap_physical_pars_fragment:C_,envmap_vertex:__,fog_vertex:y_,fog_pars_vertex:M_,fog_fragment:b_,fog_pars_fragment:S_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:w_,lights_lambert_fragment:T_,lights_lambert_pars_fragment:A_,lights_pars_begin:R_,lights_toon_fragment:P_,lights_toon_pars_fragment:I_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:U_,lights_physical_pars_fragment:F_,lights_fragment_begin:N_,lights_fragment_maps:B_,lights_fragment_end:z_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:k_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:V_,map_fragment:G_,map_pars_fragment:W_,map_particle_fragment:X_,map_particle_pars_fragment:q_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:K_,morphcolor_vertex:$_,morphnormal_vertex:J_,morphtarget_pars_vertex:Q_,morphtarget_vertex:j_,normal_fragment_begin:ey,normal_fragment_maps:ty,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:oy,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:uy,packing:hy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:_y,shadowmap_vertex:yy,shadowmask_pars_fragment:My,skinbase_vertex:by,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:wy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Py,transmission_pars_fragment:Iy,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:Ny,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:Oy,cube_vert:ky,cube_frag:Hy,depth_vert:Vy,depth_frag:Gy,distanceRGBA_vert:Wy,distanceRGBA_frag:Xy,equirect_vert:qy,equirect_frag:Zy,linedashed_vert:Yy,linedashed_frag:Ky,meshbasic_vert:$y,meshbasic_frag:Jy,meshlambert_vert:Qy,meshlambert_frag:jy,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:aM,meshphysical_frag:oM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:uM,points_frag:hM,shadow_vert:fM,shadow_frag:dM,sprite_vert:pM,sprite_frag:mM},pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},Yr={basic:{uniforms:Ts([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:bn.meshbasic_vert,fragmentShader:bn.meshbasic_frag},lambert:{uniforms:Ts([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:bn.meshlambert_vert,fragmentShader:bn.meshlambert_frag},phong:{uniforms:Ts([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:bn.meshphong_vert,fragmentShader:bn.meshphong_frag},standard:{uniforms:Ts([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag},toon:{uniforms:Ts([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:bn.meshtoon_vert,fragmentShader:bn.meshtoon_frag},matcap:{uniforms:Ts([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:bn.meshmatcap_vert,fragmentShader:bn.meshmatcap_frag},points:{uniforms:Ts([pt.points,pt.fog]),vertexShader:bn.points_vert,fragmentShader:bn.points_frag},dashed:{uniforms:Ts([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bn.linedashed_vert,fragmentShader:bn.linedashed_frag},depth:{uniforms:Ts([pt.common,pt.displacementmap]),vertexShader:bn.depth_vert,fragmentShader:bn.depth_frag},normal:{uniforms:Ts([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:bn.meshnormal_vert,fragmentShader:bn.meshnormal_frag},sprite:{uniforms:Ts([pt.sprite,pt.fog]),vertexShader:bn.sprite_vert,fragmentShader:bn.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bn.background_vert,fragmentShader:bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:bn.backgroundCube_vert,fragmentShader:bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bn.cube_vert,fragmentShader:bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bn.equirect_vert,fragmentShader:bn.equirect_frag},distanceRGBA:{uniforms:Ts([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bn.distanceRGBA_vert,fragmentShader:bn.distanceRGBA_frag},shadow:{uniforms:Ts([pt.lights,pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:bn.shadow_vert,fragmentShader:bn.shadow_frag}};Yr.physical={uniforms:Ts([Yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag};var cd={r:0,b:0,g:0},Jo=new Ds,gM=new zn;function vM(i,e,t,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,u,h,p=null,d=0,f=null;function _(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function M(T){let w=!1,B=_(T);B===null?g(o,l):B&&B.isColor&&(g(B,1),w=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,w){let B=_(w);B&&(B.isCubeTexture||B.mapping===Mu)?(h===void 0&&(h=new rn(new Xr(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:$o(Yr.backgroundCube.uniforms),vertexShader:Yr.backgroundCube.vertexShader,fragmentShader:Yr.backgroundCube.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jo.copy(w.backgroundRotation),Jo.x*=-1,Jo.y*=-1,Jo.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Jo.y*=-1,Jo.z*=-1),h.material.uniforms.envMap.value=B,h.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gM.makeRotationFromEuler(Jo)),h.material.toneMapped=Bn.getTransfer(B.colorSpace)!==Jn,(p!==B||d!==B.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=B,d=B.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):B&&B.isTexture&&(u===void 0&&(u=new rn(new Wi(2,2),new an({name:"BackgroundMaterial",uniforms:$o(Yr.background.uniforms),vertexShader:Yr.background.vertexShader,fragmentShader:Yr.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=B,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Bn.getTransfer(B.colorSpace)!==Jn,B.matrixAutoUpdate===!0&&B.updateMatrix(),u.material.uniforms.uvTransform.value.copy(B.matrix),(p!==B||d!==B.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=B,d=B.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function g(T,w){T.getRGB(cd,gm(i)),n.buffers.color.setClear(cd.r,cd.g,cd.b,w,a)}function D(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),l=w,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,g(o,l)},render:M,addToRenderList:v,dispose:D}}function xM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,R,de,te,ie){let Se=!1,oe=p(te,de,R);r!==oe&&(r=oe,u(r.object)),Se=f(S,te,de,ie),Se&&_(S,te,de,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(Se||a)&&(a=!1,w(S,R,de,te),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return i.createVertexArray()}function u(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function p(S,R,de){let te=de.wireframe===!0,ie=n[S.id];ie===void 0&&(ie={},n[S.id]=ie);let Se=ie[R.id];Se===void 0&&(Se={},ie[R.id]=Se);let oe=Se[te];return oe===void 0&&(oe=d(l()),Se[te]=oe),oe}function d(S){let R=[],de=[],te=[];for(let ie=0;ie<t;ie++)R[ie]=0,de[ie]=0,te[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:de,attributeDivisors:te,object:S,attributes:{},index:null}}function f(S,R,de,te){let ie=r.attributes,Se=R.attributes,oe=0,he=de.getAttributes();for(let fe in he)if(he[fe].location>=0){let st=ie[fe],je=Se[fe];if(je===void 0&&(fe==="instanceMatrix"&&S.instanceMatrix&&(je=S.instanceMatrix),fe==="instanceColor"&&S.instanceColor&&(je=S.instanceColor)),st===void 0||st.attribute!==je||je&&st.data!==je.data)return!0;oe++}return r.attributesNum!==oe||r.index!==te}function _(S,R,de,te){let ie={},Se=R.attributes,oe=0,he=de.getAttributes();for(let fe in he)if(he[fe].location>=0){let st=Se[fe];st===void 0&&(fe==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),fe==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));let je={};je.attribute=st,st&&st.data&&(je.data=st.data),ie[fe]=je,oe++}r.attributes=ie,r.attributesNum=oe,r.index=te}function M(){let S=r.newAttributes;for(let R=0,de=S.length;R<de;R++)S[R]=0}function v(S){g(S,0)}function g(S,R){let de=r.newAttributes,te=r.enabledAttributes,ie=r.attributeDivisors;de[S]=1,te[S]===0&&(i.enableVertexAttribArray(S),te[S]=1),ie[S]!==R&&(i.vertexAttribDivisor(S,R),ie[S]=R)}function D(){let S=r.newAttributes,R=r.enabledAttributes;for(let de=0,te=R.length;de<te;de++)R[de]!==S[de]&&(i.disableVertexAttribArray(de),R[de]=0)}function T(S,R,de,te,ie,Se,oe){oe===!0?i.vertexAttribIPointer(S,R,de,ie,Se):i.vertexAttribPointer(S,R,de,te,ie,Se)}function w(S,R,de,te){M();let ie=te.attributes,Se=de.getAttributes(),oe=R.defaultAttributeValues;for(let he in Se){let fe=Se[he];if(fe.location>=0){let We=ie[he];if(We===void 0&&(he==="instanceMatrix"&&S.instanceMatrix&&(We=S.instanceMatrix),he==="instanceColor"&&S.instanceColor&&(We=S.instanceColor)),We!==void 0){let st=We.normalized,je=We.itemSize,qt=e.get(We);if(qt===void 0)continue;let Sn=qt.buffer,Ee=qt.type,Xe=qt.bytesPerElement,_t=Ee===i.INT||Ee===i.UNSIGNED_INT||We.gpuType===Pf;if(We.isInterleavedBufferAttribute){let ve=We.data,Nt=ve.stride,Kt=We.offset;if(ve.isInstancedInterleavedBuffer){for(let ct=0;ct<fe.locationSize;ct++)g(fe.location+ct,ve.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ct=0;ct<fe.locationSize;ct++)v(fe.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Sn);for(let ct=0;ct<fe.locationSize;ct++)T(fe.location+ct,je/fe.locationSize,Ee,st,Nt*Xe,(Kt+je/fe.locationSize*ct)*Xe,_t)}else{if(We.isInstancedBufferAttribute){for(let ve=0;ve<fe.locationSize;ve++)g(fe.location+ve,We.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let ve=0;ve<fe.locationSize;ve++)v(fe.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Sn);for(let ve=0;ve<fe.locationSize;ve++)T(fe.location+ve,je/fe.locationSize,Ee,st,je*Xe,je/fe.locationSize*ve*Xe,_t)}}else if(oe!==void 0){let st=oe[he];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(fe.location,st);break;case 3:i.vertexAttrib3fv(fe.location,st);break;case 4:i.vertexAttrib4fv(fe.location,st);break;default:i.vertexAttrib1fv(fe.location,st)}}}}D()}function B(){k();for(let S in n){let R=n[S];for(let de in R){let te=R[de];for(let ie in te)h(te[ie].object),delete te[ie];delete R[de]}delete n[S]}}function U(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let de in R){let te=R[de];for(let ie in te)h(te[ie].object),delete te[ie];delete R[de]}delete n[S.id]}function z(S){for(let R in n){let de=n[R];if(de[S.id]===void 0)continue;let te=de[S.id];for(let ie in te)h(te[ie].object),delete te[ie];delete de[S.id]}}function k(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:z,initAttributes:M,enableAttribute:v,disableUnusedAttributes:D}}function _M(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let f=0;for(let _=0;_<p;_++)f+=h[_];t.update(f,n,1)}function l(u,h,p,d){if(p===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<u.length;_++)a(u[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,p);let _=0;for(let M=0;M<p;M++)_+=h[M]*d[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function yM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==Vs&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let k=z===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Zr&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==hr&&!k)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:D,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:B,maxSamples:U}}function MM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new lr,o=new _n,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let _=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!v)r?h(null):u();else{let D=r?0:n,T=D*4,w=g.clippingState||null;l.value=w,w=h(_,d,T,f);for(let B=0;B!==T;++B)w[B]=t[B];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=D}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,_){let M=p!==null?p.length:0,v=null;if(M!==0){if(v=l.value,_!==!0||v===null){let g=f+M*4,D=d.matrixWorldInverse;o.getNormalMatrix(D),(v===null||v.length<g)&&(v=new Float32Array(g));for(let T=0,w=f;T!==M;++T,w+=4)a.copy(p[T]).applyMatrix4(D,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}function bM(i){let e=new WeakMap;function t(a,o){return o===Af?a.mapping=qo:o===Rf&&(a.mapping=Zo),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Af||o===Rf)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Vh(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nc=4,dv=[.125,.215,.35,.446,.526,.582],el=20,Mm=new Wo,pv=new Ft,bm=null,Sm=0,Em=0,wm=!1,jo=(1+Math.sqrt(5))/2,tc=1/jo,mv=[new F(-jo,tc,0),new F(jo,tc,0),new F(-tc,0,jo),new F(tc,0,jo),new F(0,jo,-tc),new F(0,jo,tc),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){bm=this._renderer.getRenderTarget(),Sm=this._renderer.getActiveCubeFace(),Em=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bm,Sm,Em),this._renderer.xr.enabled=wm,e.scissorTest=!1,ud(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qo||e.mapping===Zo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bm=this._renderer.getRenderTarget(),Sm=this._renderer.getActiveCubeFace(),Em=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qs,minFilter:Qs,generateMipmaps:!1,type:ws,format:Vs,colorSpace:zo,depthBuffer:!1},s=gv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=SM(r)),this._blurMaterial=EM(r,e,t)}return s}_compileMaterial(e){let t=new rn(this._lodPlanes[0],e);this._renderer.compile(t,Mm)}_sceneToCubeUV(e,t,n,s){let o=new ms(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(pv),h.toneMapping=ba,h.autoClear=!1;let f=new ks({name:"PMREM.Background",side:Xi,depthWrite:!1,depthTest:!1}),_=new rn(new Xr,f),M=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,M=!0):(f.color.copy(pv),M=!0);for(let g=0;g<6;g++){let D=g%3;D===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):D===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let T=this._cubeSize;ud(s,D*T,g>2?T:0,T,T),h.setRenderTarget(s),M&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qo||e.mapping===Zo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new rn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ud(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Mm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mv[(s-r-1)%mv.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new rn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*el-1),M=r/_,v=isFinite(r)?1+Math.floor(h*M):el;v>el&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${el}`);let g=[],D=0;for(let z=0;z<el;++z){let k=z/M,C=Math.exp(-k*k/2);g.push(C),z===0?D+=C:z<v&&(D+=2*C)}for(let z=0;z<g.length;z++)g[z]=g[z]/D;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=_,d.mipInt.value=T-n;let w=this._sizeLods[s],B=3*w*(s>T-nc?s-T+nc:0),U=4*(this._cubeSize-w);ud(t,B,U,3*w,2*w),l.setRenderTarget(t),l.render(p,Mm)}};function SM(i){let e=[],t=[],n=[],s=i,r=i-nc+1+dv.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-nc?l=dv[a-i+nc-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,p=1+u,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,_=6,M=3,v=2,g=1,D=new Float32Array(M*_*f),T=new Float32Array(v*_*f),w=new Float32Array(g*_*f);for(let U=0;U<f;U++){let z=U%3*2/3-1,k=U>2?0:-1,C=[z,k,0,z+2/3,k,0,z+2/3,k+1,0,z,k,0,z+2/3,k+1,0,z,k+1,0];D.set(C,M*_*U),T.set(d,v*_*U);let S=[U,U,U,U,U,U];w.set(S,g*_*U)}let B=new Tn;B.setAttribute("position",new Pt(D,M)),B.setAttribute("uv",new Pt(T,v)),B.setAttribute("faceIndex",new Pt(w,g)),e.push(B),s>nc&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gv(i,e,t){let n=new Gi(i,e,t);return n.texture.mapping=Mu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ud(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function EM(i,e,t){let n=new Float32Array(el),s=new F(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:el,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fm(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function vv(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fm(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function xv(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Fm(){return`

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
	`}function wM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Af||l===Rf,h=l===qo||l===Zo;if(u||h){let p=e.get(o),d=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new sc(i)),p=u?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new sc(i)),p=u?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function TM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function AM(i,e,t,n){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(p){let d=[],f=p.index,_=p.attributes.position,M=0;if(f!==null){let D=f.array;M=f.version;for(let T=0,w=D.length;T<w;T+=3){let B=D[T+0],U=D[T+1],z=D[T+2];d.push(B,U,U,z,z,B)}}else if(_!==void 0){let D=_.array;M=_.version;for(let T=0,w=D.length/3-1;T<w;T+=3){let B=T+0,U=T+1,z=T+2;d.push(B,U,U,z,z,B)}}else return;let v=new(mm(d)?$c:Kc)(d,1);v.version=M;let g=r.get(p);g&&e.remove(g),r.set(p,v)}function h(p){let d=r.get(p);if(d){let f=p.index;f!==null&&d.version<f.version&&u(p)}else u(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function RM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let v=0;for(let g=0;g<_;g++)v+=f[g];t.update(v,n,1)}function p(d,f,_,M){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)u(d[g]/a,f[g],M[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,M,0,_);let g=0;for(let D=0;D<_;D++)g+=f[D]*M[D];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function CM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PM(i,e,t){let n=new WeakMap,s=new wn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let C=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let w=o.attributes.position.count*T,B=1;w>e.maxTextureSize&&(B=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let U=new Float32Array(w*B*4*p),z=new Yc(U,w,B,p);z.type=hr,z.needsUpdate=!0;let k=T*4;for(let S=0;S<p;S++){let R=v[S],de=g[S],te=D[S],ie=w*B*4*S;for(let Se=0;Se<R.count;Se++){let oe=Se*k;f===!0&&(s.fromBufferAttribute(R,Se),U[ie+oe+0]=s.x,U[ie+oe+1]=s.y,U[ie+oe+2]=s.z,U[ie+oe+3]=0),_===!0&&(s.fromBufferAttribute(de,Se),U[ie+oe+4]=s.x,U[ie+oe+5]=s.y,U[ie+oe+6]=s.z,U[ie+oe+7]=0),M===!0&&(s.fromBufferAttribute(te,Se),U[ie+oe+8]=s.x,U[ie+oe+9]=s.y,U[ie+oe+10]=s.z,U[ie+oe+11]=te.itemSize===4?s.w:1)}}d={count:p,texture:z,size:new Ue(w,B)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<u.length;M++)f+=u[M];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function IM(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return p}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Bv=new ji,_v=new nu(1,1),zv=new Yc,Ov=new kh,kv=new Qc,yv=[],Mv=[],bv=new Float32Array(16),Sv=new Float32Array(9),Ev=new Float32Array(4);function rc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yv[s];if(r===void 0&&(r=new Float32Array(s),yv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ts(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ns(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dd(i,e){let t=Mv[e];t===void 0&&(t=new Int32Array(e),Mv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function LM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ts(t,e))return;i.uniform2fv(this.addr,e),ns(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ts(t,e))return;i.uniform3fv(this.addr,e),ns(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ts(t,e))return;i.uniform4fv(this.addr,e),ns(t,e)}}function NM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ts(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ns(t,e)}else{if(ts(t,n))return;Ev.set(n),i.uniformMatrix2fv(this.addr,!1,Ev),ns(t,n)}}function BM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ts(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ns(t,e)}else{if(ts(t,n))return;Sv.set(n),i.uniformMatrix3fv(this.addr,!1,Sv),ns(t,n)}}function zM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ts(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ns(t,e)}else{if(ts(t,n))return;bv.set(n),i.uniformMatrix4fv(this.addr,!1,bv),ns(t,n)}}function OM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ts(t,e))return;i.uniform2iv(this.addr,e),ns(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ts(t,e))return;i.uniform3iv(this.addr,e),ns(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ts(t,e))return;i.uniform4iv(this.addr,e),ns(t,e)}}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ts(t,e))return;i.uniform2uiv(this.addr,e),ns(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ts(t,e))return;i.uniform3uiv(this.addr,e),ns(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ts(t,e))return;i.uniform4uiv(this.addr,e),ns(t,e)}}function ZM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_v.compareFunction=dm,r=_v):r=Bv,t.setTexture2D(e||r,s)}function YM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ov,s)}function KM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kv,s)}function $M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zv,s)}function JM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return UM;case 35666:return FM;case 35674:return NM;case 35675:return BM;case 35676:return zM;case 5124:case 35670:return OM;case 35667:case 35671:return kM;case 35668:case 35672:return HM;case 35669:case 35673:return VM;case 5125:return GM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return $M}}function QM(i,e){i.uniform1fv(this.addr,e)}function jM(i,e){let t=rc(e,this.size,2);i.uniform2fv(this.addr,t)}function eb(i,e){let t=rc(e,this.size,3);i.uniform3fv(this.addr,t)}function tb(i,e){let t=rc(e,this.size,4);i.uniform4fv(this.addr,t)}function nb(i,e){let t=rc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ib(i,e){let t=rc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sb(i,e){let t=rc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rb(i,e){i.uniform1iv(this.addr,e)}function ab(i,e){i.uniform2iv(this.addr,e)}function ob(i,e){i.uniform3iv(this.addr,e)}function lb(i,e){i.uniform4iv(this.addr,e)}function cb(i,e){i.uniform1uiv(this.addr,e)}function ub(i,e){i.uniform2uiv(this.addr,e)}function hb(i,e){i.uniform3uiv(this.addr,e)}function fb(i,e){i.uniform4uiv(this.addr,e)}function db(i,e,t){let n=this.cache,s=e.length,r=dd(t,s);ts(n,r)||(i.uniform1iv(this.addr,r),ns(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bv,r[a])}function pb(i,e,t){let n=this.cache,s=e.length,r=dd(t,s);ts(n,r)||(i.uniform1iv(this.addr,r),ns(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ov,r[a])}function mb(i,e,t){let n=this.cache,s=e.length,r=dd(t,s);ts(n,r)||(i.uniform1iv(this.addr,r),ns(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kv,r[a])}function gb(i,e,t){let n=this.cache,s=e.length,r=dd(t,s);ts(n,r)||(i.uniform1iv(this.addr,r),ns(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zv,r[a])}function vb(i){switch(i){case 5126:return QM;case 35664:return jM;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return ub;case 36295:return hb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var Am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=JM(t.type)}},Rm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},Cm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Tm=/(\w+)(\])?(\[|\.)?/g;function wv(i,e){i.seq.push(e),i.map[e.id]=e}function xb(i,e,t){let n=i.name,s=n.length;for(Tm.lastIndex=0;;){let r=Tm.exec(n),a=Tm.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){wv(t,u===void 0?new Am(o,i,e):new Rm(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Cm(o),wv(t,p)),t=p}}}var ic=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _b=37297,yb=0;function Mb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Av=new _n;function bb(i){Bn._getMatrix(Av,Bn.workingColorSpace,i);let e=`mat3( ${Av.elements.map(t=>t.toFixed(4))} )`;switch(Bn.getTransfer(i)){case Xc:return[e,"LinearTransferOETF"];case Jn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mb(i.getShaderSource(e),a)}else return s}function Sb(i,e){let t=bb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Eb(i,e){let t;switch(e){case bf:t="Linear";break;case Sf:t="Reinhard";break;case Ef:t="Cineon";break;case wf:t="ACESFilmic";break;case Tf:t="AgX";break;case jl:t="Neutral";break;case Xg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hd=new F;function wb(){Bn.getLuminanceCoefficients(hd);let i=hd.x.toFixed(4),e=hd.y.toFixed(4),t=hd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ru).join(`
`)}function Ab(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ru(i){return i!==""}function Cv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pm(i){return i.replace(Cb,Ib)}var Pb=new Map;function Ib(i,e){let t=bn[e];if(t===void 0){let n=Pb.get(e);if(n!==void 0)t=bn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pm(t)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(i){return i.replace(Lb,Db)}function Db(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ub(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qr&&(e="SHADOWMAP_TYPE_VSM"),e}function Fb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qo:case Zo:e="ENVMAP_TYPE_CUBE";break;case Mu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zo&&(e="ENVMAP_MODE_REFRACTION"),e}function Bb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case em:e="ENVMAP_BLENDING_MULTIPLY";break;case Gg:e="ENVMAP_BLENDING_MIX";break;case Wg:e="ENVMAP_BLENDING_ADD";break}return e}function zb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ob(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ub(t),u=Fb(t),h=Nb(t),p=Bb(t),d=zb(t),f=Tb(t),_=Ab(r),M=s.createProgram(),v,g,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ru).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ru).join(`
`),g.length>0&&(g+=`
`)):(v=[Lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ru).join(`
`),g=[Lv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ba?"#define TONE_MAPPING":"",t.toneMapping!==ba?bn.tonemapping_pars_fragment:"",t.toneMapping!==ba?Eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bn.colorspace_pars_fragment,Sb("linearToOutputTexel",t.outputColorSpace),wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ru).join(`
`)),a=Pm(a),a=Cv(a,t),a=Pv(a,t),o=Pm(o),o=Cv(o,t),o=Pv(o,t),a=Iv(a),o=Iv(o),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=D+v+a,w=D+g+o,B=Tv(s,s.VERTEX_SHADER,T),U=Tv(s,s.FRAGMENT_SHADER,w);s.attachShader(M,B),s.attachShader(M,U),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function z(R){if(i.debug.checkShaderErrors){let de=s.getProgramInfoLog(M).trim(),te=s.getShaderInfoLog(B).trim(),ie=s.getShaderInfoLog(U).trim(),Se=!0,oe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,B,U);else{let he=Rv(s,B,"vertex"),fe=Rv(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+de+`
`+he+`
`+fe)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(te===""||ie==="")&&(oe=!1);oe&&(R.diagnostics={runnable:Se,programLog:de,vertexShader:{log:te,prefix:v},fragmentShader:{log:ie,prefix:g}})}s.deleteShader(B),s.deleteShader(U),k=new ic(s,M),C=Rb(s,M)}let k;this.getUniforms=function(){return k===void 0&&z(this),k};let C;this.getAttributes=function(){return C===void 0&&z(this),C};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,_b)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=B,this.fragmentShader=U,this}var kb=0,Im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lm(e),t.set(e,n)),n}},Lm=class{constructor(e){this.id=kb++,this.code=e,this.usedTimes=0}};function Hb(i,e,t,n,s,r,a){let o=new Vl,l=new Im,u=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(C){return u.add(C),C===0?"uv":`uv${C}`}function v(C,S,R,de,te){let ie=de.fog,Se=te.geometry,oe=C.isMeshStandardMaterial?de.environment:null,he=(C.isMeshStandardMaterial?t:e).get(C.envMap||oe),fe=he&&he.mapping===Mu?he.image.height:null,We=_[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let st=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,je=st!==void 0?st.length:0,qt=0;Se.morphAttributes.position!==void 0&&(qt=1),Se.morphAttributes.normal!==void 0&&(qt=2),Se.morphAttributes.color!==void 0&&(qt=3);let Sn,Ee,Xe,_t;if(We){let cn=Yr[We];Sn=cn.vertexShader,Ee=cn.fragmentShader}else Sn=C.vertexShader,Ee=C.fragmentShader,l.update(C),Xe=l.getVertexShaderID(C),_t=l.getFragmentShaderID(C);let ve=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Kt=te.isInstancedMesh===!0,ct=te.isBatchedMesh===!0,$t=!!C.map,Me=!!C.matcap,qe=!!he,L=!!C.aoMap,It=!!C.lightMap,Ze=!!C.bumpMap,gt=!!C.normalMap,Be=!!C.displacementMap,At=!!C.emissiveMap,$e=!!C.metalnessMap,I=!!C.roughnessMap,b=C.anisotropy>0,ee=C.clearcoat>0,pe=C.dispersion>0,Fe=C.iridescence>0,Te=C.sheen>0,yt=C.transmission>0,Je=b&&!!C.anisotropyMap,vt=ee&&!!C.clearcoatMap,yn=ee&&!!C.clearcoatNormalMap,Oe=ee&&!!C.clearcoatRoughnessMap,X=Fe&&!!C.iridescenceMap,Bt=Fe&&!!C.iridescenceThicknessMap,Mt=Te&&!!C.sheenColorMap,Ie=Te&&!!C.sheenRoughnessMap,zt=!!C.specularMap,Wt=!!C.specularColorMap,In=!!C.specularIntensityMap,H=yt&&!!C.transmissionMap,ut=yt&&!!C.thicknessMap,xe=!!C.gradientMap,be=!!C.alphaMap,it=C.alphaTest>0,Ve=!!C.alphaHash,en=!!C.extensions,An=ba;C.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(An=i.toneMapping);let ti={shaderID:We,shaderType:C.type,shaderName:C.name,vertexShader:Sn,fragmentShader:Ee,defines:C.defines,customVertexShaderID:Xe,customFragmentShaderID:_t,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:ct,batchingColor:ct&&te._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&te.instanceColor!==null,instancingMorph:Kt&&te.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:zo,alphaToCoverage:!!C.alphaToCoverage,map:$t,matcap:Me,envMap:qe,envMapMode:qe&&he.mapping,envMapCubeUVHeight:fe,aoMap:L,lightMap:It,bumpMap:Ze,normalMap:gt,displacementMap:d&&Be,emissiveMap:At,normalMapObjectSpace:gt&&C.normalMapType===Kg,normalMapTangentSpace:gt&&C.normalMapType===fm,metalnessMap:$e,roughnessMap:I,anisotropy:b,anisotropyMap:Je,clearcoat:ee,clearcoatMap:vt,clearcoatNormalMap:yn,clearcoatRoughnessMap:Oe,dispersion:pe,iridescence:Fe,iridescenceMap:X,iridescenceThicknessMap:Bt,sheen:Te,sheenColorMap:Mt,sheenRoughnessMap:Ie,specularMap:zt,specularColorMap:Wt,specularIntensityMap:In,transmission:yt,transmissionMap:H,thicknessMap:ut,gradientMap:xe,opaque:C.transparent===!1&&C.blending===Fo&&C.alphaToCoverage===!1,alphaMap:be,alphaTest:it,alphaHash:Ve,combine:C.combine,mapUv:$t&&M(C.map.channel),aoMapUv:L&&M(C.aoMap.channel),lightMapUv:It&&M(C.lightMap.channel),bumpMapUv:Ze&&M(C.bumpMap.channel),normalMapUv:gt&&M(C.normalMap.channel),displacementMapUv:Be&&M(C.displacementMap.channel),emissiveMapUv:At&&M(C.emissiveMap.channel),metalnessMapUv:$e&&M(C.metalnessMap.channel),roughnessMapUv:I&&M(C.roughnessMap.channel),anisotropyMapUv:Je&&M(C.anisotropyMap.channel),clearcoatMapUv:vt&&M(C.clearcoatMap.channel),clearcoatNormalMapUv:yn&&M(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&M(C.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&M(C.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&M(C.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&M(C.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&M(C.sheenRoughnessMap.channel),specularMapUv:zt&&M(C.specularMap.channel),specularColorMapUv:Wt&&M(C.specularColorMap.channel),specularIntensityMapUv:In&&M(C.specularIntensityMap.channel),transmissionMapUv:H&&M(C.transmissionMap.channel),thicknessMapUv:ut&&M(C.thicknessMap.channel),alphaMapUv:be&&M(C.alphaMap.channel),vertexTangents:!!Se.attributes.tangent&&(gt||b),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!Se.attributes.uv&&($t||be),fog:!!ie,useFog:C.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Nt,skinning:te.isSkinnedMesh===!0,morphTargets:Se.morphAttributes.position!==void 0,morphNormals:Se.morphAttributes.normal!==void 0,morphColors:Se.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:qt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:An,decodeVideoTexture:$t&&C.map.isVideoTexture===!0&&Bn.getTransfer(C.map.colorSpace)===Jn,decodeVideoTextureEmissive:At&&C.emissiveMap.isVideoTexture===!0&&Bn.getTransfer(C.emissiveMap.colorSpace)===Jn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Di,flipSided:C.side===Xi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:en&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(en&&C.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ti.vertexUv1s=u.has(1),ti.vertexUv2s=u.has(2),ti.vertexUv3s=u.has(3),u.clear(),ti}function g(C){let S=[];if(C.shaderID?S.push(C.shaderID):(S.push(C.customVertexShaderID),S.push(C.customFragmentShaderID)),C.defines!==void 0)for(let R in C.defines)S.push(R),S.push(C.defines[R]);return C.isRawShaderMaterial===!1&&(D(S,C),T(S,C),S.push(i.outputColorSpace)),S.push(C.customProgramCacheKey),S.join()}function D(C,S){C.push(S.precision),C.push(S.outputColorSpace),C.push(S.envMapMode),C.push(S.envMapCubeUVHeight),C.push(S.mapUv),C.push(S.alphaMapUv),C.push(S.lightMapUv),C.push(S.aoMapUv),C.push(S.bumpMapUv),C.push(S.normalMapUv),C.push(S.displacementMapUv),C.push(S.emissiveMapUv),C.push(S.metalnessMapUv),C.push(S.roughnessMapUv),C.push(S.anisotropyMapUv),C.push(S.clearcoatMapUv),C.push(S.clearcoatNormalMapUv),C.push(S.clearcoatRoughnessMapUv),C.push(S.iridescenceMapUv),C.push(S.iridescenceThicknessMapUv),C.push(S.sheenColorMapUv),C.push(S.sheenRoughnessMapUv),C.push(S.specularMapUv),C.push(S.specularColorMapUv),C.push(S.specularIntensityMapUv),C.push(S.transmissionMapUv),C.push(S.thicknessMapUv),C.push(S.combine),C.push(S.fogExp2),C.push(S.sizeAttenuation),C.push(S.morphTargetsCount),C.push(S.morphAttributeCount),C.push(S.numDirLights),C.push(S.numPointLights),C.push(S.numSpotLights),C.push(S.numSpotLightMaps),C.push(S.numHemiLights),C.push(S.numRectAreaLights),C.push(S.numDirLightShadows),C.push(S.numPointLightShadows),C.push(S.numSpotLightShadows),C.push(S.numSpotLightShadowsWithMaps),C.push(S.numLightProbes),C.push(S.shadowMapType),C.push(S.toneMapping),C.push(S.numClippingPlanes),C.push(S.numClipIntersection),C.push(S.depthPacking)}function T(C,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),C.push(o.mask)}function w(C){let S=_[C.type],R;if(S){let de=Yr[S];R=Ea.clone(de.uniforms)}else R=C.uniforms;return R}function B(C,S){let R;for(let de=0,te=h.length;de<te;de++){let ie=h[de];if(ie.cacheKey===S){R=ie,++R.usedTimes;break}}return R===void 0&&(R=new Ob(i,S,C,r),h.push(R)),R}function U(C){if(--C.usedTimes===0){let S=h.indexOf(C);h[S]=h[h.length-1],h.pop(),C.destroy()}}function z(C){l.remove(C)}function k(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:w,acquireProgram:B,releaseProgram:U,releaseShaderCache:z,programs:h,dispose:k}}function Vb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,d,f,_,M,v){let g=i[e];return g===void 0?(g={id:p.id,object:p,geometry:d,material:f,groupOrder:_,renderOrder:p.renderOrder,z:M,group:v},i[e]=g):(g.id=p.id,g.object=p,g.geometry=d,g.material=f,g.groupOrder=_,g.renderOrder=p.renderOrder,g.z=M,g.group=v),e++,g}function o(p,d,f,_,M,v){let g=a(p,d,f,_,M,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(p,d,f,_,M,v){let g=a(p,d,f,_,M,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(p,d){t.length>1&&t.sort(p||Gb),n.length>1&&n.sort(d||Dv),s.length>1&&s.sort(d||Dv)}function h(){for(let p=e,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function Wb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uv,i.set(n,[a])):s>=r.length?(a=new Uv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ft};break;case"SpotLight":t={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function qb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zb=0;function Yb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kb(i){let e=new Xb,t=qb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new F);let s=new F,r=new zn,a=new zn;function o(u){let h=0,p=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,_=0,M=0,v=0,g=0,D=0,T=0,w=0,B=0,U=0,z=0;u.sort(Yb);for(let C=0,S=u.length;C<S;C++){let R=u[C],de=R.color,te=R.intensity,ie=R.distance,Se=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=de.r*te,p+=de.g*te,d+=de.b*te;else if(R.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(R.sh.coefficients[oe],te);z++}else if(R.isDirectionalLight){let oe=e.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let he=R.shadow,fe=t.get(R);fe.shadowIntensity=he.intensity,fe.shadowBias=he.bias,fe.shadowNormalBias=he.normalBias,fe.shadowRadius=he.radius,fe.shadowMapSize=he.mapSize,n.directionalShadow[f]=fe,n.directionalShadowMap[f]=Se,n.directionalShadowMatrix[f]=R.shadow.matrix,D++}n.directional[f]=oe,f++}else if(R.isSpotLight){let oe=e.get(R);oe.position.setFromMatrixPosition(R.matrixWorld),oe.color.copy(de).multiplyScalar(te),oe.distance=ie,oe.coneCos=Math.cos(R.angle),oe.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),oe.decay=R.decay,n.spot[M]=oe;let he=R.shadow;if(R.map&&(n.spotLightMap[B]=R.map,B++,he.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[M]=he.matrix,R.castShadow){let fe=t.get(R);fe.shadowIntensity=he.intensity,fe.shadowBias=he.bias,fe.shadowNormalBias=he.normalBias,fe.shadowRadius=he.radius,fe.shadowMapSize=he.mapSize,n.spotShadow[M]=fe,n.spotShadowMap[M]=Se,w++}M++}else if(R.isRectAreaLight){let oe=e.get(R);oe.color.copy(de).multiplyScalar(te),oe.halfWidth.set(R.width*.5,0,0),oe.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=oe,v++}else if(R.isPointLight){let oe=e.get(R);if(oe.color.copy(R.color).multiplyScalar(R.intensity),oe.distance=R.distance,oe.decay=R.decay,R.castShadow){let he=R.shadow,fe=t.get(R);fe.shadowIntensity=he.intensity,fe.shadowBias=he.bias,fe.shadowNormalBias=he.normalBias,fe.shadowRadius=he.radius,fe.shadowMapSize=he.mapSize,fe.shadowCameraNear=he.camera.near,fe.shadowCameraFar=he.camera.far,n.pointShadow[_]=fe,n.pointShadowMap[_]=Se,n.pointShadowMatrix[_]=R.shadow.matrix,T++}n.point[_]=oe,_++}else if(R.isHemisphereLight){let oe=e.get(R);oe.skyColor.copy(R.color).multiplyScalar(te),oe.groundColor.copy(R.groundColor).multiplyScalar(te),n.hemi[g]=oe,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let k=n.hash;(k.directionalLength!==f||k.pointLength!==_||k.spotLength!==M||k.rectAreaLength!==v||k.hemiLength!==g||k.numDirectionalShadows!==D||k.numPointShadows!==T||k.numSpotShadows!==w||k.numSpotMaps!==B||k.numLightProbes!==z)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=v,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=w+B-U,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=z,k.directionalLength=f,k.pointLength=_,k.spotLength=M,k.rectAreaLength=v,k.hemiLength=g,k.numDirectionalShadows=D,k.numPointShadows=T,k.numSpotShadows=w,k.numSpotMaps=B,k.numLightProbes=z,n.version=Zb++)}function l(u,h){let p=0,d=0,f=0,_=0,M=0,v=h.matrixWorldInverse;for(let g=0,D=u.length;g<D;g++){let T=u[g];if(T.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),p++}else if(T.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),f++}else if(T.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(T.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(v),d++}else if(T.isHemisphereLight){let w=n.hemi[M];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(v),M++}}}return{setup:o,setupView:l,state:n}}function Fv(i){let e=new Kb(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $b(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fv(i),e.set(s,[o])):r>=a.length?(o=new Fv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`;function jb(i,e,t){let n=new ql,s=new Ue,r=new Ue,a=new wn,o=new Qh({depthPacking:Yg}),l=new jh,u={},h=t.maxTextureSize,p={[wr]:Xi,[Xi]:wr,[Di]:Di},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Jb,fragmentShader:Qb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Tn;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new rn(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let g=this.type;this.render=function(U,z,k){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||U.length===0)return;let C=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),de=i.state;de.setBlending(Rr),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);let te=g!==qr&&this.type===qr,ie=g===qr&&this.type!==qr;for(let Se=0,oe=U.length;Se<oe;Se++){let he=U[Se],fe=he.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;s.copy(fe.mapSize);let We=fe.getFrameExtents();if(s.multiply(We),r.copy(fe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/We.x),s.x=r.x*We.x,fe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/We.y),s.y=r.y*We.y,fe.mapSize.y=r.y)),fe.map===null||te===!0||ie===!0){let je=this.type!==qr?{minFilter:Es,magFilter:Es}:{};fe.map!==null&&fe.map.dispose(),fe.map=new Gi(s.x,s.y,je),fe.map.texture.name=he.name+".shadowMap",fe.camera.updateProjectionMatrix()}i.setRenderTarget(fe.map),i.clear();let st=fe.getViewportCount();for(let je=0;je<st;je++){let qt=fe.getViewport(je);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),de.viewport(a),fe.updateMatrices(he,je),n=fe.getFrustum(),w(z,k,fe.camera,he,this.type)}fe.isPointLightShadow!==!0&&this.type===qr&&D(fe,k),fe.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(C,S,R)};function D(U,z){let k=e.update(M);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Gi(s.x,s.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(z,null,k,d,M,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(z,null,k,f,M,null)}function T(U,z,k,C){let S=null,R=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(R!==void 0)S=R;else if(S=k.isPointLight===!0?l:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let de=S.uuid,te=z.uuid,ie=u[de];ie===void 0&&(ie={},u[de]=ie);let Se=ie[te];Se===void 0&&(Se=S.clone(),ie[te]=Se,z.addEventListener("dispose",B)),S=Se}if(S.visible=z.visible,S.wireframe=z.wireframe,C===qr?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:p[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let de=i.properties.get(S);de.light=k}return S}function w(U,z,k,C,S){if(U.visible===!1)return;if(U.layers.test(z.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&S===qr)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);let te=e.update(U),ie=U.material;if(Array.isArray(ie)){let Se=te.groups;for(let oe=0,he=Se.length;oe<he;oe++){let fe=Se[oe],We=ie[fe.materialIndex];if(We&&We.visible){let st=T(U,We,C,S);U.onBeforeShadow(i,U,z,k,te,st,fe),i.renderBufferDirect(k,null,te,st,U,fe),U.onAfterShadow(i,U,z,k,te,st,fe)}}}else if(ie.visible){let Se=T(U,ie,C,S);U.onBeforeShadow(i,U,z,k,te,Se,null),i.renderBufferDirect(k,null,te,Se,U,null),U.onAfterShadow(i,U,z,k,te,Se,null)}}let de=U.children;for(let te=0,ie=de.length;te<ie;te++)w(de[te],z,k,C,S)}function B(U){U.target.removeEventListener("dispose",B);for(let k in u){let C=u[k],S=U.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}var eS={[mf]:gf,[vf]:yf,[xf]:Mf,[No]:_f,[gf]:mf,[yf]:vf,[Mf]:xf,[_f]:No};function tS(i,e){function t(){let H=!1,ut=new wn,xe=null,be=new wn(0,0,0,0);return{setMask:function(it){xe!==it&&!H&&(i.colorMask(it,it,it,it),xe=it)},setLocked:function(it){H=it},setClear:function(it,Ve,en,An,ti){ti===!0&&(it*=An,Ve*=An,en*=An),ut.set(it,Ve,en,An),be.equals(ut)===!1&&(i.clearColor(it,Ve,en,An),be.copy(ut))},reset:function(){H=!1,xe=null,be.set(-1,0,0,0)}}}function n(){let H=!1,ut=!1,xe=null,be=null,it=null;return{setReversed:function(Ve){if(ut!==Ve){let en=e.get("EXT_clip_control");ut?en.clipControlEXT(en.LOWER_LEFT_EXT,en.ZERO_TO_ONE_EXT):en.clipControlEXT(en.LOWER_LEFT_EXT,en.NEGATIVE_ONE_TO_ONE_EXT);let An=it;it=null,this.setClear(An)}ut=Ve},getReversed:function(){return ut},setTest:function(Ve){Ve?ve(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Ve){xe!==Ve&&!H&&(i.depthMask(Ve),xe=Ve)},setFunc:function(Ve){if(ut&&(Ve=eS[Ve]),be!==Ve){switch(Ve){case mf:i.depthFunc(i.NEVER);break;case gf:i.depthFunc(i.ALWAYS);break;case vf:i.depthFunc(i.LESS);break;case No:i.depthFunc(i.LEQUAL);break;case xf:i.depthFunc(i.EQUAL);break;case _f:i.depthFunc(i.GEQUAL);break;case yf:i.depthFunc(i.GREATER);break;case Mf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ve}},setLocked:function(Ve){H=Ve},setClear:function(Ve){it!==Ve&&(ut&&(Ve=1-Ve),i.clearDepth(Ve),it=Ve)},reset:function(){H=!1,xe=null,be=null,it=null,ut=!1}}}function s(){let H=!1,ut=null,xe=null,be=null,it=null,Ve=null,en=null,An=null,ti=null;return{setTest:function(cn){H||(cn?ve(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(cn){ut!==cn&&!H&&(i.stencilMask(cn),ut=cn)},setFunc:function(cn,oi,gs){(xe!==cn||be!==oi||it!==gs)&&(i.stencilFunc(cn,oi,gs),xe=cn,be=oi,it=gs)},setOp:function(cn,oi,gs){(Ve!==cn||en!==oi||An!==gs)&&(i.stencilOp(cn,oi,gs),Ve=cn,en=oi,An=gs)},setLocked:function(cn){H=cn},setClear:function(cn){ti!==cn&&(i.clearStencil(cn),ti=cn)},reset:function(){H=!1,ut=null,xe=null,be=null,it=null,Ve=null,en=null,An=null,ti=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},p={},d=new WeakMap,f=[],_=null,M=!1,v=null,g=null,D=null,T=null,w=null,B=null,U=null,z=new Ft(0,0,0),k=0,C=!1,S=null,R=null,de=null,te=null,ie=null,Se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,he=0,fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(fe)[1]),oe=he>=1):fe.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),oe=he>=2);let We=null,st={},je=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Sn=new wn().fromArray(je),Ee=new wn().fromArray(qt);function Xe(H,ut,xe,be){let it=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(H,Ve),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let en=0;en<xe;en++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ut+en,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return Ve}let _t={};_t[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(No),Ze(!1),gt($p),ve(i.CULL_FACE),L(Rr);function ve(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Nt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Kt(H,ut){return p[H]!==ut?(i.bindFramebuffer(H,ut),p[H]=ut,H===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ut),H===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function ct(H,ut){let xe=f,be=!1;if(H){xe=d.get(ut),xe===void 0&&(xe=[],d.set(ut,xe));let it=H.textures;if(xe.length!==it.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,en=it.length;Ve<en;Ve++)xe[Ve]=i.COLOR_ATTACHMENT0+Ve;xe.length=it.length,be=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,be=!0);be&&i.drawBuffers(xe)}function $t(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let Me={[ja]:i.FUNC_ADD,[Ag]:i.FUNC_SUBTRACT,[Rg]:i.FUNC_REVERSE_SUBTRACT};Me[Cg]=i.MIN,Me[Pg]=i.MAX;let qe={[Ig]:i.ZERO,[pf]:i.ONE,[Lg]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[zg]:i.SRC_ALPHA_SATURATE,[Ng]:i.DST_COLOR,[Ug]:i.DST_ALPHA,[Dg]:i.ONE_MINUS_SRC_COLOR,[Ol]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Fg]:i.ONE_MINUS_DST_ALPHA,[Og]:i.CONSTANT_COLOR,[kg]:i.ONE_MINUS_CONSTANT_COLOR,[Hg]:i.CONSTANT_ALPHA,[Vg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(H,ut,xe,be,it,Ve,en,An,ti,cn){if(H===Rr){M===!0&&(Nt(i.BLEND),M=!1);return}if(M===!1&&(ve(i.BLEND),M=!0),H!==df){if(H!==v||cn!==C){if((g!==ja||w!==ja)&&(i.blendEquation(i.FUNC_ADD),g=ja,w=ja),cn)switch(H){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.ONE,i.ONE);break;case Qp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}D=null,T=null,B=null,U=null,z.set(0,0,0),k=0,v=H,C=cn}return}it=it||ut,Ve=Ve||xe,en=en||be,(ut!==g||it!==w)&&(i.blendEquationSeparate(Me[ut],Me[it]),g=ut,w=it),(xe!==D||be!==T||Ve!==B||en!==U)&&(i.blendFuncSeparate(qe[xe],qe[be],qe[Ve],qe[en]),D=xe,T=be,B=Ve,U=en),(An.equals(z)===!1||ti!==k)&&(i.blendColor(An.r,An.g,An.b,ti),z.copy(An),k=ti),v=H,C=!1}function It(H,ut){H.side===Di?Nt(i.CULL_FACE):ve(i.CULL_FACE);let xe=H.side===Xi;ut&&(xe=!xe),Ze(xe),H.blending===Fo&&H.transparent===!1?L(Rr):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let be=H.stencilWrite;o.setTest(be),be&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),At(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(H){S!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),S=H)}function gt(H){H!==wg?(ve(i.CULL_FACE),H!==R&&(H===$p?i.cullFace(i.BACK):H===Tg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),R=H}function Be(H){H!==de&&(oe&&i.lineWidth(H),de=H)}function At(H,ut,xe){H?(ve(i.POLYGON_OFFSET_FILL),(te!==ut||ie!==xe)&&(i.polygonOffset(ut,xe),te=ut,ie=xe)):Nt(i.POLYGON_OFFSET_FILL)}function $e(H){H?ve(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+Se-1),We!==H&&(i.activeTexture(H),We=H)}function b(H,ut,xe){xe===void 0&&(We===null?xe=i.TEXTURE0+Se-1:xe=We);let be=st[xe];be===void 0&&(be={type:void 0,texture:void 0},st[xe]=be),(be.type!==H||be.texture!==ut)&&(We!==xe&&(i.activeTexture(xe),We=xe),i.bindTexture(H,ut||_t[H]),be.type=H,be.texture=ut)}function ee(){let H=st[We];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yn(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(H){Sn.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Sn.copy(H))}function Ie(H){Ee.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ee.copy(H))}function zt(H,ut){let xe=u.get(ut);xe===void 0&&(xe=new WeakMap,u.set(ut,xe));let be=xe.get(H);be===void 0&&(be=i.getUniformBlockIndex(ut,H.name),xe.set(H,be))}function Wt(H,ut){let be=u.get(ut).get(H);l.get(ut)!==be&&(i.uniformBlockBinding(ut,be,H.__bindingPointIndex),l.set(ut,be))}function In(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},We=null,st={},p={},d=new WeakMap,f=[],_=null,M=!1,v=null,g=null,D=null,T=null,w=null,B=null,U=null,z=new Ft(0,0,0),k=0,C=!1,S=null,R=null,de=null,te=null,ie=null,Sn.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Nt,bindFramebuffer:Kt,drawBuffers:ct,useProgram:$t,setBlending:L,setMaterial:It,setFlipSided:Ze,setCullFace:gt,setLineWidth:Be,setPolygonOffset:At,setScissorTest:$e,activeTexture:I,bindTexture:b,unbindTexture:ee,compressedTexImage2D:pe,compressedTexImage3D:Fe,texImage2D:X,texImage3D:Bt,updateUBOMapping:zt,uniformBlockBinding:Wt,texStorage2D:yn,texStorage3D:Oe,texSubImage2D:Te,texSubImage3D:yt,compressedTexSubImage2D:Je,compressedTexSubImage3D:vt,scissor:Mt,viewport:Ie,reset:In}}function nS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ue,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,b){return f?new OffscreenCanvas(I,b):Hl("canvas")}function M(I,b,ee){let pe=1,Fe=$e(I);if((Fe.width>ee||Fe.height>ee)&&(pe=ee/Math.max(Fe.width,Fe.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Te=Math.floor(pe*Fe.width),yt=Math.floor(pe*Fe.height);p===void 0&&(p=_(Te,yt));let Je=b?_(Te,yt):p;return Je.width=Te,Je.height=yt,Je.getContext("2d").drawImage(I,0,0,Te,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Fe.width+"x"+Fe.height+") to ("+Te+"x"+yt+")."),Je}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Fe.width+"x"+Fe.height+")."),I;return I}function v(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,b,ee,pe,Fe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Te=b;if(b===i.RED&&(ee===i.FLOAT&&(Te=i.R32F),ee===i.HALF_FLOAT&&(Te=i.R16F),ee===i.UNSIGNED_BYTE&&(Te=i.R8)),b===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Te=i.R8UI),ee===i.UNSIGNED_SHORT&&(Te=i.R16UI),ee===i.UNSIGNED_INT&&(Te=i.R32UI),ee===i.BYTE&&(Te=i.R8I),ee===i.SHORT&&(Te=i.R16I),ee===i.INT&&(Te=i.R32I)),b===i.RG&&(ee===i.FLOAT&&(Te=i.RG32F),ee===i.HALF_FLOAT&&(Te=i.RG16F),ee===i.UNSIGNED_BYTE&&(Te=i.RG8)),b===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Te=i.RG8UI),ee===i.UNSIGNED_SHORT&&(Te=i.RG16UI),ee===i.UNSIGNED_INT&&(Te=i.RG32UI),ee===i.BYTE&&(Te=i.RG8I),ee===i.SHORT&&(Te=i.RG16I),ee===i.INT&&(Te=i.RG32I)),b===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Te=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(Te=i.RGB16UI),ee===i.UNSIGNED_INT&&(Te=i.RGB32UI),ee===i.BYTE&&(Te=i.RGB8I),ee===i.SHORT&&(Te=i.RGB16I),ee===i.INT&&(Te=i.RGB32I)),b===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Te=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(Te=i.RGBA16UI),ee===i.UNSIGNED_INT&&(Te=i.RGBA32UI),ee===i.BYTE&&(Te=i.RGBA8I),ee===i.SHORT&&(Te=i.RGBA16I),ee===i.INT&&(Te=i.RGBA32I)),b===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(Te=i.RGB9_E5),b===i.RGBA){let yt=Fe?Xc:Bn.getTransfer(pe);ee===i.FLOAT&&(Te=i.RGBA32F),ee===i.HALF_FLOAT&&(Te=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(Te=yt===Jn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function w(I,b){let ee;return I?b===null||b===oo||b===Yo?ee=i.DEPTH24_STENCIL8:b===hr?ee=i.DEPTH32F_STENCIL8:b===ec&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oo||b===Yo?ee=i.DEPTH_COMPONENT24:b===hr?ee=i.DEPTH_COMPONENT32F:b===ec&&(ee=i.DEPTH_COMPONENT16),ee}function B(I,b){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Es&&I.minFilter!==Qs?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function U(I){let b=I.target;b.removeEventListener("dispose",U),k(b),b.isVideoTexture&&h.delete(b)}function z(I){let b=I.target;b.removeEventListener("dispose",z),S(b)}function k(I){let b=n.get(I);if(b.__webglInit===void 0)return;let ee=I.source,pe=d.get(ee);if(pe){let Fe=pe[b.__cacheKey];Fe.usedTimes--,Fe.usedTimes===0&&C(I),Object.keys(pe).length===0&&d.delete(ee)}n.remove(I)}function C(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let ee=I.source,pe=d.get(ee);delete pe[b.__cacheKey],a.memory.textures--}function S(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let Fe=0;Fe<b.__webglFramebuffer[pe].length;Fe++)i.deleteFramebuffer(b.__webglFramebuffer[pe][Fe]);else i.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[pe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=I.textures;for(let pe=0,Fe=ee.length;pe<Fe;pe++){let Te=n.get(ee[pe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(ee[pe])}n.remove(I)}let R=0;function de(){R=0}function te(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function ie(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Se(I,b){let ee=n.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){let pe=I.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(ee,I,b);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+b)}function oe(I,b){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){Ee(ee,I,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+b)}function he(I,b){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){Ee(ee,I,b);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+b)}function fe(I,b){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){Xe(ee,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+b)}let We={[Uh]:i.REPEAT,[Qa]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},st={[Es]:i.NEAREST,[qg]:i.NEAREST_MIPMAP_NEAREST,[bu]:i.NEAREST_MIPMAP_LINEAR,[Qs]:i.LINEAR,[Cf]:i.LINEAR_MIPMAP_NEAREST,[ao]:i.LINEAR_MIPMAP_LINEAR},je={[$g]:i.NEVER,[nv]:i.ALWAYS,[Jg]:i.LESS,[dm]:i.LEQUAL,[Qg]:i.EQUAL,[tv]:i.GEQUAL,[jg]:i.GREATER,[ev]:i.NOTEQUAL};function qt(I,b){if(b.type===hr&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qs||b.magFilter===Cf||b.magFilter===bu||b.magFilter===ao||b.minFilter===Qs||b.minFilter===Cf||b.minFilter===bu||b.minFilter===ao)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,We[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,We[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,We[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,st[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,st[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Es||b.minFilter!==bu&&b.minFilter!==ao||b.type===hr&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Sn(I,b){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",U));let pe=b.source,Fe=d.get(pe);Fe===void 0&&(Fe={},d.set(pe,Fe));let Te=ie(b);if(Te!==I.__cacheKey){Fe[Te]===void 0&&(Fe[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),Fe[Te].usedTimes++;let yt=Fe[I.__cacheKey];yt!==void 0&&(Fe[I.__cacheKey].usedTimes--,yt.usedTimes===0&&C(b)),I.__cacheKey=Te,I.__webglTexture=Fe[Te].texture}return ee}function Ee(I,b,ee){let pe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=i.TEXTURE_3D);let Fe=Sn(I,b),Te=b.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+ee);let yt=n.get(Te);if(Te.version!==yt.__version||Fe===!0){t.activeTexture(i.TEXTURE0+ee);let Je=Bn.getPrimaries(Bn.workingColorSpace),vt=b.colorSpace===Sa?null:Bn.getPrimaries(b.colorSpace),yn=b.colorSpace===Sa||Je===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yn);let Oe=M(b.image,!1,s.maxTextureSize);Oe=At(b,Oe);let X=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),Mt=T(b.internalFormat,X,Bt,b.colorSpace,b.isVideoTexture);qt(pe,b);let Ie,zt=b.mipmaps,Wt=b.isVideoTexture!==!0,In=yt.__version===void 0||Fe===!0,H=Te.dataReady,ut=B(b,Oe);if(b.isDepthTexture)Mt=w(b.format===Bo,b.type),In&&(Wt?t.texStorage2D(i.TEXTURE_2D,1,Mt,Oe.width,Oe.height):t.texImage2D(i.TEXTURE_2D,0,Mt,Oe.width,Oe.height,0,X,Bt,null));else if(b.isDataTexture)if(zt.length>0){Wt&&In&&t.texStorage2D(i.TEXTURE_2D,ut,Mt,zt[0].width,zt[0].height);for(let xe=0,be=zt.length;xe<be;xe++)Ie=zt[xe],Wt?H&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,X,Bt,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Mt,Ie.width,Ie.height,0,X,Bt,Ie.data);b.generateMipmaps=!1}else Wt?(In&&t.texStorage2D(i.TEXTURE_2D,ut,Mt,Oe.width,Oe.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe.width,Oe.height,X,Bt,Oe.data)):t.texImage2D(i.TEXTURE_2D,0,Mt,Oe.width,Oe.height,0,X,Bt,Oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&In&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Mt,zt[0].width,zt[0].height,Oe.depth);for(let xe=0,be=zt.length;xe<be;xe++)if(Ie=zt[xe],b.format!==Vs)if(X!==null)if(Wt){if(H)if(b.layerUpdates.size>0){let it=ym(Ie.width,Ie.height,b.format,b.type);for(let Ve of b.layerUpdates){let en=Ie.data.subarray(Ve*it/Ie.data.BYTES_PER_ELEMENT,(Ve+1)*it/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ve,Ie.width,Ie.height,1,X,en)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,Oe.depth,X,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Mt,Ie.width,Ie.height,Oe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,Oe.depth,X,Bt,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Mt,Ie.width,Ie.height,Oe.depth,0,X,Bt,Ie.data)}else{Wt&&In&&t.texStorage2D(i.TEXTURE_2D,ut,Mt,zt[0].width,zt[0].height);for(let xe=0,be=zt.length;xe<be;xe++)Ie=zt[xe],b.format!==Vs?X!==null?Wt?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,X,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Mt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?H&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,X,Bt,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Mt,Ie.width,Ie.height,0,X,Bt,Ie.data)}else if(b.isDataArrayTexture)if(Wt){if(In&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Mt,Oe.width,Oe.height,Oe.depth),H)if(b.layerUpdates.size>0){let xe=ym(Oe.width,Oe.height,b.format,b.type);for(let be of b.layerUpdates){let it=Oe.data.subarray(be*xe/Oe.data.BYTES_PER_ELEMENT,(be+1)*xe/Oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Oe.width,Oe.height,1,X,Bt,it)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Oe.width,Oe.height,Oe.depth,X,Bt,Oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,Oe.width,Oe.height,Oe.depth,0,X,Bt,Oe.data);else if(b.isData3DTexture)Wt?(In&&t.texStorage3D(i.TEXTURE_3D,ut,Mt,Oe.width,Oe.height,Oe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Oe.width,Oe.height,Oe.depth,X,Bt,Oe.data)):t.texImage3D(i.TEXTURE_3D,0,Mt,Oe.width,Oe.height,Oe.depth,0,X,Bt,Oe.data);else if(b.isFramebufferTexture){if(In)if(Wt)t.texStorage2D(i.TEXTURE_2D,ut,Mt,Oe.width,Oe.height);else{let xe=Oe.width,be=Oe.height;for(let it=0;it<ut;it++)t.texImage2D(i.TEXTURE_2D,it,Mt,xe,be,0,X,Bt,null),xe>>=1,be>>=1}}else if(zt.length>0){if(Wt&&In){let xe=$e(zt[0]);t.texStorage2D(i.TEXTURE_2D,ut,Mt,xe.width,xe.height)}for(let xe=0,be=zt.length;xe<be;xe++)Ie=zt[xe],Wt?H&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,X,Bt,Ie):t.texImage2D(i.TEXTURE_2D,xe,Mt,X,Bt,Ie);b.generateMipmaps=!1}else if(Wt){if(In){let xe=$e(Oe);t.texStorage2D(i.TEXTURE_2D,ut,Mt,xe.width,xe.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,Bt,Oe)}else t.texImage2D(i.TEXTURE_2D,0,Mt,X,Bt,Oe);v(b)&&g(pe),yt.__version=Te.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Xe(I,b,ee){if(b.image.length!==6)return;let pe=Sn(I,b),Fe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ee);let Te=n.get(Fe);if(Fe.version!==Te.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let yt=Bn.getPrimaries(Bn.workingColorSpace),Je=b.colorSpace===Sa?null:Bn.getPrimaries(b.colorSpace),vt=b.colorSpace===Sa||yt===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let yn=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,X=[];for(let be=0;be<6;be++)!yn&&!Oe?X[be]=M(b.image[be],!0,s.maxCubemapSize):X[be]=Oe?b.image[be].image:b.image[be],X[be]=At(b,X[be]);let Bt=X[0],Mt=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),zt=T(b.internalFormat,Mt,Ie,b.colorSpace),Wt=b.isVideoTexture!==!0,In=Te.__version===void 0||pe===!0,H=Fe.dataReady,ut=B(b,Bt);qt(i.TEXTURE_CUBE_MAP,b);let xe;if(yn){Wt&&In&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,zt,Bt.width,Bt.height);for(let be=0;be<6;be++){xe=X[be].mipmaps;for(let it=0;it<xe.length;it++){let Ve=xe[it];b.format!==Vs?Mt!==null?Wt?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it,0,0,Ve.width,Ve.height,Mt,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it,zt,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it,0,0,Ve.width,Ve.height,Mt,Ie,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it,zt,Ve.width,Ve.height,0,Mt,Ie,Ve.data)}}}else{if(xe=b.mipmaps,Wt&&In){xe.length>0&&ut++;let be=$e(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,zt,be.width,be.height)}for(let be=0;be<6;be++)if(Oe){Wt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,X[be].width,X[be].height,Mt,Ie,X[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,zt,X[be].width,X[be].height,0,Mt,Ie,X[be].data);for(let it=0;it<xe.length;it++){let en=xe[it].image[be].image;Wt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it+1,0,0,en.width,en.height,Mt,Ie,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it+1,zt,en.width,en.height,0,Mt,Ie,en.data)}}else{Wt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Mt,Ie,X[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,zt,Mt,Ie,X[be]);for(let it=0;it<xe.length;it++){let Ve=xe[it];Wt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it+1,0,0,Mt,Ie,Ve.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,it+1,zt,Mt,Ie,Ve.image[be])}}}v(b)&&g(i.TEXTURE_CUBE_MAP),Te.__version=Fe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function _t(I,b,ee,pe,Fe,Te){let yt=r.convert(ee.format,ee.colorSpace),Je=r.convert(ee.type),vt=T(ee.internalFormat,yt,Je,ee.colorSpace),yn=n.get(b),Oe=n.get(ee);if(Oe.__renderTarget=b,!yn.__hasExternalTextures){let X=Math.max(1,b.width>>Te),Bt=Math.max(1,b.height>>Te);Fe===i.TEXTURE_3D||Fe===i.TEXTURE_2D_ARRAY?t.texImage3D(Fe,Te,vt,X,Bt,b.depth,0,yt,Je,null):t.texImage2D(Fe,Te,vt,X,Bt,0,yt,Je,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),gt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Fe,Oe.__webglTexture,0,Ze(b)):(Fe===i.TEXTURE_2D||Fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,Fe,Oe.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,b,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let pe=b.depthTexture,Fe=pe&&pe.isDepthTexture?pe.type:null,Te=w(b.stencilBuffer,Fe),yt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Je=Ze(b);gt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Te,b.width,b.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,I)}else{let pe=b.textures;for(let Fe=0;Fe<pe.length;Fe++){let Te=pe[Fe],yt=r.convert(Te.format,Te.colorSpace),Je=r.convert(Te.type),vt=T(Te.internalFormat,yt,Je,Te.colorSpace),yn=Ze(b);ee&&gt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yn,vt,b.width,b.height):gt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yn,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(b.depthTexture);pe.__renderTarget=b,(!pe.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Se(b.depthTexture,0);let Fe=pe.__webglTexture,Te=Ze(b);if(b.depthTexture.format===Uo)gt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Fe,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Fe,0);else if(b.depthTexture.format===Bo)gt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Fe,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Fe,0);else throw new Error("Unknown depthTexture format")}function Kt(I){let b=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){let Fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",Fe)};pe.addEventListener("dispose",Fe),b.__depthDisposeCallback=Fe}b.__boundDepthTexture=pe}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Nt(b.__webglFramebuffer,I)}else if(ee){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=i.createRenderbuffer(),ve(b.__webglDepthbuffer[pe],I,!1);else{let Fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,Te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ve(b.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,b,ee){let pe=n.get(I);b!==void 0&&_t(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Kt(I)}function $t(I){let b=I.texture,ee=n.get(I),pe=n.get(b);I.addEventListener("dispose",z);let Fe=I.textures,Te=I.isWebGLCubeRenderTarget===!0,yt=Fe.length>1;if(yt||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=b.version,a.memory.textures++),Te){ee.__webglFramebuffer=[];for(let Je=0;Je<6;Je++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[Je]=[];for(let vt=0;vt<b.mipmaps.length;vt++)ee.__webglFramebuffer[Je][vt]=i.createFramebuffer()}else ee.__webglFramebuffer[Je]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Je=0;Je<b.mipmaps.length;Je++)ee.__webglFramebuffer[Je]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Je=0,vt=Fe.length;Je<vt;Je++){let yn=n.get(Fe[Je]);yn.__webglTexture===void 0&&(yn.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&gt(I)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Je=0;Je<Fe.length;Je++){let vt=Fe[Je];ee.__webglColorRenderbuffer[Je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Je]);let yn=r.convert(vt.format,vt.colorSpace),Oe=r.convert(vt.type),X=T(vt.internalFormat,yn,Oe,vt.colorSpace,I.isXRRenderTarget===!0),Bt=Ze(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,X,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Je])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),qt(i.TEXTURE_CUBE_MAP,b);for(let Je=0;Je<6;Je++)if(b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)_t(ee.__webglFramebuffer[Je][vt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,vt);else _t(ee.__webglFramebuffer[Je],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0);v(b)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(yt){for(let Je=0,vt=Fe.length;Je<vt;Je++){let yn=Fe[Je],Oe=n.get(yn);t.bindTexture(i.TEXTURE_2D,Oe.__webglTexture),qt(i.TEXTURE_2D,yn),_t(ee.__webglFramebuffer,I,yn,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,0),v(yn)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Je=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Je=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Je,pe.__webglTexture),qt(Je,b),b.mipmaps&&b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)_t(ee.__webglFramebuffer[vt],I,b,i.COLOR_ATTACHMENT0,Je,vt);else _t(ee.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,Je,0);v(b)&&g(Je),t.unbindTexture()}I.depthBuffer&&Kt(I)}function Me(I){let b=I.textures;for(let ee=0,pe=b.length;ee<pe;ee++){let Fe=b[ee];if(v(Fe)){let Te=D(I),yt=n.get(Fe).__webglTexture;t.bindTexture(Te,yt),g(Te),t.unbindTexture()}}}let qe=[],L=[];function It(I){if(I.samples>0){if(gt(I)===!1){let b=I.textures,ee=I.width,pe=I.height,Fe=i.COLOR_BUFFER_BIT,Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(I),Je=b.length>1;if(Je)for(let vt=0;vt<b.length;vt++)t.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Fe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Fe|=i.STENCIL_BUFFER_BIT)),Je){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let yn=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yn,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,Fe,i.NEAREST),l===!0&&(qe.length=0,L.length=0,qe.push(i.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(qe.push(Te),L.push(Te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Je)for(let vt=0;vt<b.length;vt++){t.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let yn=n.get(b[vt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,yn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ze(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function At(I,b){let ee=I.colorSpace,pe=I.format,Fe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==zo&&ee!==Sa&&(Bn.getTransfer(ee)===Jn?(pe!==Vs||Fe!==Zr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=de,this.setTexture2D=Se,this.setTexture2DArray=oe,this.setTexture3D=he,this.setTextureCube=fe,this.rebindTextures=ct,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt}function iS(i,e){function t(n,s=Sa){let r,a=Bn.getTransfer(s);if(n===Zr)return i.UNSIGNED_BYTE;if(n===If)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nm)return i.BYTE;if(n===im)return i.SHORT;if(n===ec)return i.UNSIGNED_SHORT;if(n===Pf)return i.INT;if(n===oo)return i.UNSIGNED_INT;if(n===hr)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===rm)return i.ALPHA;if(n===am)return i.RGB;if(n===Vs)return i.RGBA;if(n===om)return i.LUMINANCE;if(n===lm)return i.LUMINANCE_ALPHA;if(n===Uo)return i.DEPTH_COMPONENT;if(n===Bo)return i.DEPTH_STENCIL;if(n===cm)return i.RED;if(n===Df)return i.RED_INTEGER;if(n===um)return i.RG;if(n===Uf)return i.RG_INTEGER;if(n===Ff)return i.RGBA_INTEGER;if(n===Su||n===Eu||n===wu||n===Tu)if(a===Jn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Su)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Su)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nf||n===Bf||n===zf||n===Of)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kf||n===Hf||n===Vf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kf||n===Hf)return a===Jn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gf||n===Wf||n===Xf||n===qf||n===Zf||n===Yf||n===Kf||n===$f||n===Jf||n===Qf||n===jf||n===ed||n===td||n===nd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$f)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jf)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ed)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===td)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nd)return a===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Au||n===id||n===sd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Au)return a===Jn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===id)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hm||n===rd||n===ad||n===od)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Au)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ad)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===od)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sS={type:"move"},Cu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(u,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aS=`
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

}`,Dm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ji,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:rS,fragmentShader:aS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Um=class extends va{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,f=null,_=null,M=new Dm,v=t.getContextAttributes(),g=null,D=null,T=[],w=[],B=new Ue,U=null,z=new ms;z.viewport=new wn;let k=new ms;k.viewport=new wn;let C=[z,k],S=new hf,R=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ee){let Xe=T[Ee];return Xe===void 0&&(Xe=new Cu,T[Ee]=Xe),Xe.getTargetRaySpace()},this.getControllerGrip=function(Ee){let Xe=T[Ee];return Xe===void 0&&(Xe=new Cu,T[Ee]=Xe),Xe.getGripSpace()},this.getHand=function(Ee){let Xe=T[Ee];return Xe===void 0&&(Xe=new Cu,T[Ee]=Xe),Xe.getHandSpace()};function te(Ee){let Xe=w.indexOf(Ee.inputSource);if(Xe===-1)return;let _t=T[Xe];_t!==void 0&&(_t.update(Ee.inputSource,Ee.frame,u||a),_t.dispatchEvent({type:Ee.type,data:Ee.inputSource}))}function ie(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",Se);for(let Ee=0;Ee<T.length;Ee++){let Xe=w[Ee];Xe!==null&&(w[Ee]=null,T[Ee].disconnect(Xe))}R=null,de=null,M.reset(),e.setRenderTarget(g),f=null,d=null,p=null,s=null,D=null,Sn.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ee){r=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ee){o=Ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Ee){u=Ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Ee){if(s=Ee,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",Se),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let Xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),D=new Gi(f.framebufferWidth,f.framebufferHeight,{format:Vs,type:Zr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Xe=null,_t=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=v.stencil?Bo:Uo,_t=v.stencil?Yo:oo);let Nt={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=new XRWebGLBinding(s,t),d=p.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),D=new Gi(d.textureWidth,d.textureHeight,{format:Vs,type:Zr,depthTexture:new nu(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Sn.setContext(s),Sn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Se(Ee){for(let Xe=0;Xe<Ee.removed.length;Xe++){let _t=Ee.removed[Xe],ve=w.indexOf(_t);ve>=0&&(w[ve]=null,T[ve].disconnect(_t))}for(let Xe=0;Xe<Ee.added.length;Xe++){let _t=Ee.added[Xe],ve=w.indexOf(_t);if(ve===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=w.length){w.push(_t),ve=Kt;break}else if(w[Kt]===null){w[Kt]=_t,ve=Kt;break}if(ve===-1)break}let Nt=T[ve];Nt&&Nt.connect(_t)}}let oe=new F,he=new F;function fe(Ee,Xe,_t){oe.setFromMatrixPosition(Xe.matrixWorld),he.setFromMatrixPosition(_t.matrixWorld);let ve=oe.distanceTo(he),Nt=Xe.projectionMatrix.elements,Kt=_t.projectionMatrix.elements,ct=Nt[14]/(Nt[10]-1),$t=Nt[14]/(Nt[10]+1),Me=(Nt[9]+1)/Nt[5],qe=(Nt[9]-1)/Nt[5],L=(Nt[8]-1)/Nt[0],It=(Kt[8]+1)/Kt[0],Ze=ct*L,gt=ct*It,Be=ve/(-L+It),At=Be*-L;if(Xe.matrixWorld.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.translateX(At),Ee.translateZ(Be),Ee.matrixWorld.compose(Ee.position,Ee.quaternion,Ee.scale),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert(),Nt[10]===-1)Ee.projectionMatrix.copy(Xe.projectionMatrix),Ee.projectionMatrixInverse.copy(Xe.projectionMatrixInverse);else{let $e=ct+Be,I=$t+Be,b=Ze-At,ee=gt+(ve-At),pe=Me*$t/I*$e,Fe=qe*$t/I*$e;Ee.projectionMatrix.makePerspective(b,ee,pe,Fe,$e,I),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert()}}function We(Ee,Xe){Xe===null?Ee.matrixWorld.copy(Ee.matrix):Ee.matrixWorld.multiplyMatrices(Xe.matrixWorld,Ee.matrix),Ee.matrixWorldInverse.copy(Ee.matrixWorld).invert()}this.updateCamera=function(Ee){if(s===null)return;let Xe=Ee.near,_t=Ee.far;M.texture!==null&&(M.depthNear>0&&(Xe=M.depthNear),M.depthFar>0&&(_t=M.depthFar)),S.near=k.near=z.near=Xe,S.far=k.far=z.far=_t,(R!==S.near||de!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,de=S.far),z.layers.mask=Ee.layers.mask|2,k.layers.mask=Ee.layers.mask|4,S.layers.mask=z.layers.mask|k.layers.mask;let ve=Ee.parent,Nt=S.cameras;We(S,ve);for(let Kt=0;Kt<Nt.length;Kt++)We(Nt[Kt],ve);Nt.length===2?fe(S,z,k):S.projectionMatrix.copy(z.projectionMatrix),st(Ee,S,ve)};function st(Ee,Xe,_t){_t===null?Ee.matrix.copy(Xe.matrixWorld):(Ee.matrix.copy(_t.matrixWorld),Ee.matrix.invert(),Ee.matrix.multiply(Xe.matrixWorld)),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.updateMatrixWorld(!0),Ee.projectionMatrix.copy(Xe.projectionMatrix),Ee.projectionMatrixInverse.copy(Xe.projectionMatrixInverse),Ee.isPerspectiveCamera&&(Ee.fov=Bh*2*Math.atan(1/Ee.projectionMatrix.elements[5]),Ee.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Ee){l=Ee,d!==null&&(d.fixedFoveation=Ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Ee)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(S)};let je=null;function qt(Ee,Xe){if(h=Xe.getViewerPose(u||a),_=Xe,h!==null){let _t=h.views;f!==null&&(e.setRenderTargetFramebuffer(D,f.framebuffer),e.setRenderTarget(D));let ve=!1;_t.length!==S.cameras.length&&(S.cameras.length=0,ve=!0);for(let Kt=0;Kt<_t.length;Kt++){let ct=_t[Kt],$t=null;if(f!==null)$t=f.getViewport(ct);else{let qe=p.getViewSubImage(d,ct);$t=qe.viewport,Kt===0&&(e.setRenderTargetTextures(D,qe.colorTexture,d.ignoreDepthValues?void 0:qe.depthStencilTexture),e.setRenderTarget(D))}let Me=C[Kt];Me===void 0&&(Me=new ms,Me.layers.enable(Kt),Me.viewport=new wn,C[Kt]=Me),Me.matrix.fromArray(ct.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ct.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set($t.x,$t.y,$t.width,$t.height),Kt===0&&(S.matrix.copy(Me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ve===!0&&S.cameras.push(Me)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Kt=p.getDepthInformation(_t[0]);Kt&&Kt.isValid&&Kt.texture&&M.init(e,Kt,s.renderState)}}for(let _t=0;_t<T.length;_t++){let ve=w[_t],Nt=T[_t];ve!==null&&Nt!==void 0&&Nt.update(ve,Xe,u||a)}je&&je(Ee,Xe),Xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xe}),_=null}let Sn=new Nv;Sn.setAnimationLoop(qt),this.setAnimationLoop=function(Ee){je=Ee},this.dispose=function(){}}},Qo=new Ds,oS=new zn;function lS(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,gm(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,D,T,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),p(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),_(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,D,T):g.isSpriteMaterial?u(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Xi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Xi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let D=e.get(g),T=D.envMap,w=D.envMapRotation;T&&(v.envMap.value=T,Qo.copy(w),Qo.x*=-1,Qo.y*=-1,Qo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qo.y*=-1,Qo.z*=-1),v.envMapRotation.value.setFromMatrix4(oS.makeRotationFromEuler(Qo)),v.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,D,T){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*D,v.scale.value=T*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function p(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,D){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=D.texture,v.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let D=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(D.matrixWorld),v.nearDistance.value=D.shadow.camera.near,v.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cS(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,T){let w=T.program;n.uniformBlockBinding(D,w)}function u(D,T){let w=s[D.id];w===void 0&&(_(D),w=h(D),s[D.id]=w,D.addEventListener("dispose",v));let B=T.program;n.updateUBOMapping(D,B);let U=e.render.frame;r[D.id]!==U&&(d(D),r[D.id]=U)}function h(D){let T=p();D.__bindingPointIndex=T;let w=i.createBuffer(),B=D.__size,U=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,B,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function p(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(D){let T=s[D.id],w=D.uniforms,B=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let U=0,z=w.length;U<z;U++){let k=Array.isArray(w[U])?w[U]:[w[U]];for(let C=0,S=k.length;C<S;C++){let R=k[C];if(f(R,U,C,B)===!0){let de=R.__offset,te=Array.isArray(R.value)?R.value:[R.value],ie=0;for(let Se=0;Se<te.length;Se++){let oe=te[Se],he=M(oe);typeof oe=="number"||typeof oe=="boolean"?(R.__data[0]=oe,i.bufferSubData(i.UNIFORM_BUFFER,de+ie,R.__data)):oe.isMatrix3?(R.__data[0]=oe.elements[0],R.__data[1]=oe.elements[1],R.__data[2]=oe.elements[2],R.__data[3]=0,R.__data[4]=oe.elements[3],R.__data[5]=oe.elements[4],R.__data[6]=oe.elements[5],R.__data[7]=0,R.__data[8]=oe.elements[6],R.__data[9]=oe.elements[7],R.__data[10]=oe.elements[8],R.__data[11]=0):(oe.toArray(R.__data,ie),ie+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,de,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(D,T,w,B){let U=D.value,z=T+"_"+w;if(B[z]===void 0)return typeof U=="number"||typeof U=="boolean"?B[z]=U:B[z]=U.clone(),!0;{let k=B[z];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return B[z]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function _(D){let T=D.uniforms,w=0,B=16;for(let z=0,k=T.length;z<k;z++){let C=Array.isArray(T[z])?T[z]:[T[z]];for(let S=0,R=C.length;S<R;S++){let de=C[S],te=Array.isArray(de.value)?de.value:[de.value];for(let ie=0,Se=te.length;ie<Se;ie++){let oe=te[ie],he=M(oe),fe=w%B,We=fe%he.boundary,st=fe+We;w+=We,st!==0&&B-st<he.storage&&(w+=B-st),de.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=w,w+=he.storage}}}let U=w%B;return U>0&&(w+=B-U),D.__size=w,D.__cache={},this}function M(D){let T={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(T.boundary=4,T.storage=4):D.isVector2?(T.boundary=8,T.storage=8):D.isVector3||D.isColor?(T.boundary=16,T.storage=12):D.isVector4?(T.boundary=16,T.storage=16):D.isMatrix3?(T.boundary=48,T.storage=48):D.isMatrix4?(T.boundary=64,T.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),T}function v(D){let T=D.target;T.removeEventListener("dispose",v);let w=a.indexOf(T.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let D in s)i.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var fd=class{constructor(e={}){let{canvas:t=iv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),M=new Int32Array(4),v=null,g=null,D=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_i,this.toneMapping=ba,this.toneMappingExposure=1;let w=this,B=!1,U=0,z=0,k=null,C=-1,S=null,R=new wn,de=new wn,te=null,ie=new Ft(0),Se=0,oe=t.width,he=t.height,fe=1,We=null,st=null,je=new wn(0,0,oe,he),qt=new wn(0,0,oe,he),Sn=!1,Ee=new ql,Xe=!1,_t=!1,ve=new zn,Nt=new zn,Kt=new F,ct=new wn,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function qe(){return k===null?fe:1}let L=n;function It(E,Z){return t.getContext(E,Z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),L===null){let Z="webgl2";if(L=It(Z,E),L===null)throw It(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ze,gt,Be,At,$e,I,b,ee,pe,Fe,Te,yt,Je,vt,yn,Oe,X,Bt,Mt,Ie,zt,Wt,In,H;function ut(){Ze=new TM(L),Ze.init(),Wt=new iS(L,Ze),gt=new yM(L,Ze,e,Wt),Be=new tS(L,Ze),gt.reverseDepthBuffer&&d&&Be.buffers.depth.setReversed(!0),At=new CM(L),$e=new Vb,I=new nS(L,Ze,Be,$e,gt,Wt,At),b=new bM(w),ee=new wM(w),pe=new N1(L),In=new xM(L,pe),Fe=new AM(L,pe,At,In),Te=new IM(L,Fe,pe,At),Mt=new PM(L,gt,I),Oe=new MM($e),yt=new Hb(w,b,ee,Ze,gt,In,Oe),Je=new lS(w,$e),vt=new Wb,yn=new $b(Ze),Bt=new vM(w,b,ee,Be,Te,f,l),X=new jb(w,Te,gt),H=new cS(L,At,gt,Be),Ie=new _M(L,Ze,At),zt=new RM(L,Ze,At),At.programs=yt.programs,w.capabilities=gt,w.extensions=Ze,w.properties=$e,w.renderLists=vt,w.shadowMap=X,w.state=Be,w.info=At}ut();let xe=new Um(w,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(oe,he,!1))},this.getSize=function(E){return E.set(oe,he)},this.setSize=function(E,Z,re=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,he=Z,t.width=Math.floor(E*fe),t.height=Math.floor(Z*fe),re===!0&&(t.style.width=E+"px",t.style.height=Z+"px"),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(oe*fe,he*fe).floor()},this.setDrawingBufferSize=function(E,Z,re){oe=E,he=Z,fe=re,t.width=Math.floor(E*re),t.height=Math.floor(Z*re),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(je)},this.setViewport=function(E,Z,re,se){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,Z,re,se),Be.viewport(R.copy(je).multiplyScalar(fe).round())},this.getScissor=function(E){return E.copy(qt)},this.setScissor=function(E,Z,re,se){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,Z,re,se),Be.scissor(de.copy(qt).multiplyScalar(fe).round())},this.getScissorTest=function(){return Sn},this.setScissorTest=function(E){Be.setScissorTest(Sn=E)},this.setOpaqueSort=function(E){We=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(E=!0,Z=!0,re=!0){let se=0;if(E){let G=!1;if(k!==null){let Ne=k.texture.format;G=Ne===Ff||Ne===Uf||Ne===Df}if(G){let Ne=k.texture.type,ze=Ne===Zr||Ne===oo||Ne===ec||Ne===Yo||Ne===If||Ne===Lf,Ae=Bt.getClearColor(),me=Bt.getClearAlpha(),bt=Ae.r,mt=Ae.g,rt=Ae.b;ze?(_[0]=bt,_[1]=mt,_[2]=rt,_[3]=me,L.clearBufferuiv(L.COLOR,0,_)):(M[0]=bt,M[1]=mt,M[2]=rt,M[3]=me,L.clearBufferiv(L.COLOR,0,M))}else se|=L.COLOR_BUFFER_BIT}Z&&(se|=L.DEPTH_BUFFER_BIT),re&&(se|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Bt.dispose(),vt.dispose(),yn.dispose(),$e.dispose(),b.dispose(),ee.dispose(),Te.dispose(),In.dispose(),H.dispose(),yt.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",co),xe.removeEventListener("sessionend",uo),wi.stop()};function be(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let E=At.autoReset,Z=X.enabled,re=X.autoUpdate,se=X.needsUpdate,G=X.type;ut(),At.autoReset=E,X.enabled=Z,X.autoUpdate=re,X.needsUpdate=se,X.type=G}function Ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function en(E){let Z=E.target;Z.removeEventListener("dispose",en),An(Z)}function An(E){ti(E),$e.remove(E)}function ti(E){let Z=$e.get(E).programs;Z!==void 0&&(Z.forEach(function(re){yt.releaseProgram(re)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,re,se,G,Ne){Z===null&&(Z=$t);let ze=G.isMesh&&G.matrixWorld.determinant()<0,Ae=tl(E,Z,re,se,G);Be.setMaterial(se,ze);let me=re.index,bt=1;if(se.wireframe===!0){if(me=Fe.getWireframeAttribute(re),me===void 0)return;bt=2}let mt=re.drawRange,rt=re.attributes.position,un=mt.start*bt,vn=(mt.start+mt.count)*bt;Ne!==null&&(un=Math.max(un,Ne.start*bt),vn=Math.min(vn,(Ne.start+Ne.count)*bt)),me!==null?(un=Math.max(un,0),vn=Math.min(vn,me.count)):rt!=null&&(un=Math.max(un,0),vn=Math.min(vn,rt.count));let On=vn-un;if(On<0||On===1/0)return;In.setup(G,se,Ae,re,me);let Ln,pn=Ie;if(me!==null&&(Ln=pe.get(me),pn=zt,pn.setIndex(Ln)),G.isMesh)se.wireframe===!0?(Be.setLineWidth(se.wireframeLinewidth*qe()),pn.setMode(L.LINES)):pn.setMode(L.TRIANGLES);else if(G.isLine){let Rt=se.linewidth;Rt===void 0&&(Rt=1),Be.setLineWidth(Rt*qe()),G.isLineSegments?pn.setMode(L.LINES):G.isLineLoop?pn.setMode(L.LINE_LOOP):pn.setMode(L.LINE_STRIP)}else G.isPoints?pn.setMode(L.POINTS):G.isSprite&&pn.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)pn.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))pn.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Rt=G._multiDrawStarts,Mi=G._multiDrawCounts,Un=G._multiDrawCount,qi=me?pe.get(me).bytesPerElement:1,Zi=$e.get(se).currentProgram.getUniforms();for(let Yi=0;Yi<Un;Yi++)Zi.setValue(L,"_gl_DrawID",Yi),pn.render(Rt[Yi]/qi,Mi[Yi])}else if(G.isInstancedMesh)pn.renderInstances(un,On,G.count);else if(re.isInstancedBufferGeometry){let Rt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Mi=Math.min(re.instanceCount,Rt);pn.renderInstances(un,On,Mi)}else pn.render(un,On)};function cn(E,Z,re){E.transparent===!0&&E.side===Di&&E.forceSinglePass===!1?(E.side=Xi,E.needsUpdate=!0,Gs(E,Z,re),E.side=wr,E.needsUpdate=!0,Gs(E,Z,re),E.side=Di):Gs(E,Z,re)}this.compile=function(E,Z,re=null){re===null&&(re=E),g=yn.get(re),g.init(Z),T.push(g),re.traverseVisible(function(G){G.isLight&&G.layers.test(Z.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),E!==re&&E.traverseVisible(function(G){G.isLight&&G.layers.test(Z.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let se=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ne=G.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){let Ae=Ne[ze];cn(Ae,re,G),se.add(Ae)}else cn(Ne,re,G),se.add(Ne)}),T.pop(),g=null,se},this.compileAsync=function(E,Z,re=null){let se=this.compile(E,Z,re);return new Promise(G=>{function Ne(){if(se.forEach(function(ze){$e.get(ze).currentProgram.isReady()&&se.delete(ze)}),se.size===0){G(E);return}setTimeout(Ne,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let oi=null;function gs(E){oi&&oi(E)}function co(){wi.stop()}function uo(){wi.start()}let wi=new Nv;wi.setAnimationLoop(gs),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(E){oi=E,xe.setAnimationLoop(E),E===null?wi.stop():wi.start()},xe.addEventListener("sessionstart",co),xe.addEventListener("sessionend",uo),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Z),Z=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,Z,k),g=yn.get(E,T.length),g.init(Z),T.push(g),Nt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ee.setFromProjectionMatrix(Nt),_t=this.localClippingEnabled,Xe=Oe.init(this.clippingPlanes,_t),v=vt.get(E,D.length),v.init(),D.push(v),xe.enabled===!0&&xe.isPresenting===!0){let Ne=w.xr.getDepthSensingMesh();Ne!==null&&Ta(Ne,Z,-1/0,w.sortObjects)}Ta(E,Z,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(We,st),Me=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Me&&Bt.addToRenderList(v,E),this.info.render.frame++,Xe===!0&&Oe.beginShadows();let re=g.state.shadowsArray;X.render(re,E,Z),Xe===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=v.opaque,G=v.transmissive;if(g.setupLights(),Z.isArrayCamera){let Ne=Z.cameras;if(G.length>0)for(let ze=0,Ae=Ne.length;ze<Ae;ze++){let me=Ne[ze];Cr(se,G,E,me)}Me&&Bt.render(E);for(let ze=0,Ae=Ne.length;ze<Ae;ze++){let me=Ne[ze];pr(v,E,me,me.viewport)}}else G.length>0&&Cr(se,G,E,Z),Me&&Bt.render(E),pr(v,E,Z);k!==null&&(I.updateMultisampleRenderTarget(k),I.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(w,E,Z),In.resetDefaultState(),C=-1,S=null,T.pop(),T.length>0?(g=T[T.length-1],Xe===!0&&Oe.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?v=D[D.length-1]:v=null};function Ta(E,Z,re,se){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ee.intersectsSprite(E)){se&&ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Nt);let ze=Te.update(E),Ae=E.material;Ae.visible&&v.push(E,ze,Ae,re,ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ee.intersectsObject(E))){let ze=Te.update(E),Ae=E.material;if(se&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ct.copy(E.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ct.copy(ze.boundingSphere.center)),ct.applyMatrix4(E.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ae)){let me=ze.groups;for(let bt=0,mt=me.length;bt<mt;bt++){let rt=me[bt],un=Ae[rt.materialIndex];un&&un.visible&&v.push(E,ze,un,re,ct.z,rt)}}else Ae.visible&&v.push(E,ze,Ae,re,ct.z,null)}}let Ne=E.children;for(let ze=0,Ae=Ne.length;ze<Ae;ze++)Ta(Ne[ze],Z,re,se)}function pr(E,Z,re,se){let G=E.opaque,Ne=E.transmissive,ze=E.transparent;g.setupLightsView(re),Xe===!0&&Oe.setGlobalState(w.clippingPlanes,re),se&&Be.viewport(R.copy(se)),G.length>0&&Qe(G,Z,re),Ne.length>0&&Qe(Ne,Z,re),ze.length>0&&Qe(ze,Z,re),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Cr(E,Z,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[se.id]===void 0&&(g.state.transmissionRenderTarget[se.id]=new Gi(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?ws:Zr,minFilter:ao,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bn.workingColorSpace}));let Ne=g.state.transmissionRenderTarget[se.id],ze=se.viewport||R;Ne.setSize(ze.z,ze.w);let Ae=w.getRenderTarget();w.setRenderTarget(Ne),w.getClearColor(ie),Se=w.getClearAlpha(),Se<1&&w.setClearColor(16777215,.5),w.clear(),Me&&Bt.render(re);let me=w.toneMapping;w.toneMapping=ba;let bt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),g.setupLightsView(se),Xe===!0&&Oe.setGlobalState(w.clippingPlanes,se),Qe(E,re,se),I.updateMultisampleRenderTarget(Ne),I.updateRenderTargetMipmap(Ne),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let rt=0,un=Z.length;rt<un;rt++){let vn=Z[rt],On=vn.object,Ln=vn.geometry,pn=vn.material,Rt=vn.group;if(pn.side===Di&&On.layers.test(se.layers)){let Mi=pn.side;pn.side=Xi,pn.needsUpdate=!0,Pr(On,re,se,Ln,pn,Rt),pn.side=Mi,pn.needsUpdate=!0,mt=!0}}mt===!0&&(I.updateMultisampleRenderTarget(Ne),I.updateRenderTargetMipmap(Ne))}w.setRenderTarget(Ae),w.setClearColor(ie,Se),bt!==void 0&&(se.viewport=bt),w.toneMapping=me}function Qe(E,Z,re){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let G=0,Ne=E.length;G<Ne;G++){let ze=E[G],Ae=ze.object,me=ze.geometry,bt=se===null?ze.material:se,mt=ze.group;Ae.layers.test(re.layers)&&Pr(Ae,Z,re,me,bt,mt)}}function Pr(E,Z,re,se,G,Ne){E.onBeforeRender(w,Z,re,se,G,Ne),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(w,Z,re,se,E,Ne),G.transparent===!0&&G.side===Di&&G.forceSinglePass===!1?(G.side=Xi,G.needsUpdate=!0,w.renderBufferDirect(re,Z,se,G,E,Ne),G.side=wr,G.needsUpdate=!0,w.renderBufferDirect(re,Z,se,G,E,Ne),G.side=Di):w.renderBufferDirect(re,Z,se,G,E,Ne),E.onAfterRender(w,Z,re,se,G,Ne)}function Gs(E,Z,re){Z.isScene!==!0&&(Z=$t);let se=$e.get(E),G=g.state.lights,Ne=g.state.shadowsArray,ze=G.state.version,Ae=yt.getParameters(E,G.state,Ne,Z,re),me=yt.getProgramCacheKey(Ae),bt=se.programs;se.environment=E.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(E.isMeshStandardMaterial?ee:b).get(E.envMap||se.environment),se.envMapRotation=se.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,bt===void 0&&(E.addEventListener("dispose",en),bt=new Map,se.programs=bt);let mt=bt.get(me);if(mt!==void 0){if(se.currentProgram===mt&&se.lightsStateVersion===ze)return Kr(E,Ae),mt}else Ae.uniforms=yt.getUniforms(E),E.onBeforeCompile(Ae,w),mt=yt.acquireProgram(Ae,me),bt.set(me,mt),se.uniforms=Ae.uniforms;let rt=se.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(rt.clippingPlanes=Oe.uniform),Kr(E,Ae),se.needsLights=fo(E),se.lightsStateVersion=ze,se.needsLights&&(rt.ambientLightColor.value=G.state.ambient,rt.lightProbe.value=G.state.probe,rt.directionalLights.value=G.state.directional,rt.directionalLightShadows.value=G.state.directionalShadow,rt.spotLights.value=G.state.spot,rt.spotLightShadows.value=G.state.spotShadow,rt.rectAreaLights.value=G.state.rectArea,rt.ltc_1.value=G.state.rectAreaLTC1,rt.ltc_2.value=G.state.rectAreaLTC2,rt.pointLights.value=G.state.point,rt.pointLightShadows.value=G.state.pointShadow,rt.hemisphereLights.value=G.state.hemi,rt.directionalShadowMap.value=G.state.directionalShadowMap,rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,rt.spotShadowMap.value=G.state.spotShadowMap,rt.spotLightMatrix.value=G.state.spotLightMatrix,rt.spotLightMap.value=G.state.spotLightMap,rt.pointShadowMap.value=G.state.pointShadowMap,rt.pointShadowMatrix.value=G.state.pointShadowMatrix),se.currentProgram=mt,se.uniformsList=null,mt}function mr(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=ic.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Kr(E,Z){let re=$e.get(E);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function tl(E,Z,re,se,G){Z.isScene!==!0&&(Z=$t),I.resetTextureUnits();let Ne=Z.fog,ze=se.isMeshStandardMaterial?Z.environment:null,Ae=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:zo,me=(se.isMeshStandardMaterial?ee:b).get(se.envMap||ze),bt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,mt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),rt=!!re.morphAttributes.position,un=!!re.morphAttributes.normal,vn=!!re.morphAttributes.color,On=ba;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(On=w.toneMapping);let Ln=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,pn=Ln!==void 0?Ln.length:0,Rt=$e.get(se),Mi=g.state.lights;if(Xe===!0&&(_t===!0||E!==S)){let li=E===S&&se.id===C;Oe.setState(se,E,li)}let Un=!1;se.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Mi.state.version||Rt.outputColorSpace!==Ae||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==me||se.fog===!0&&Rt.fog!==Ne||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Oe.numPlanes||Rt.numIntersection!==Oe.numIntersection)||Rt.vertexAlphas!==bt||Rt.vertexTangents!==mt||Rt.morphTargets!==rt||Rt.morphNormals!==un||Rt.morphColors!==vn||Rt.toneMapping!==On||Rt.morphTargetsCount!==pn)&&(Un=!0):(Un=!0,Rt.__version=se.version);let qi=Rt.currentProgram;Un===!0&&(qi=Gs(se,Z,G));let Zi=!1,Yi=!1,zi=!1,Rn=qi.getUniforms(),ci=Rt.uniforms;if(Be.useProgram(qi.program)&&(Zi=!0,Yi=!0,zi=!0),se.id!==C&&(C=se.id,Yi=!0),Zi||S!==E){Be.buffers.depth.getReversed()?(ve.copy(E.projectionMatrix),rv(ve),av(ve),Rn.setValue(L,"projectionMatrix",ve)):Rn.setValue(L,"projectionMatrix",E.projectionMatrix),Rn.setValue(L,"viewMatrix",E.matrixWorldInverse);let Ui=Rn.map.cameraPosition;Ui!==void 0&&Ui.setValue(L,Kt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&Rn.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Rn.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Yi=!0,zi=!0)}if(G.isSkinnedMesh){Rn.setOptional(L,G,"bindMatrix"),Rn.setOptional(L,G,"bindMatrixInverse");let li=G.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Rn.setValue(L,"boneTexture",li.boneTexture,I))}G.isBatchedMesh&&(Rn.setOptional(L,G,"batchingTexture"),Rn.setValue(L,"batchingTexture",G._matricesTexture,I),Rn.setOptional(L,G,"batchingIdTexture"),Rn.setValue(L,"batchingIdTexture",G._indirectTexture,I),Rn.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Rn.setValue(L,"batchingColorTexture",G._colorsTexture,I));let mi=re.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Mt.update(G,re,qi),(Yi||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,Rn.setValue(L,"receiveShadow",G.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ci.envMap.value=me,ci.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Z.environment!==null&&(ci.envMapIntensity.value=Z.environmentIntensity),Yi&&(Rn.setValue(L,"toneMappingExposure",w.toneMappingExposure),Rt.needsLights&&ho(ci,zi),Ne&&se.fog===!0&&Je.refreshFogUniforms(ci,Ne),Je.refreshMaterialUniforms(ci,se,fe,he,g.state.transmissionRenderTarget[E.id]),ic.upload(L,mr(Rt),ci,I)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(ic.upload(L,mr(Rt),ci,I),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Rn.setValue(L,"center",G.center),Rn.setValue(L,"modelViewMatrix",G.modelViewMatrix),Rn.setValue(L,"normalMatrix",G.normalMatrix),Rn.setValue(L,"modelMatrix",G.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let li=se.uniformsGroups;for(let Ui=0,Rs=li.length;Ui<Rs;Ui++){let Ki=li[Ui];H.update(Ki,qi),H.bind(Ki,qi)}}return qi}function ho(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function fo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,Z,re){$e.get(E.texture).__webglTexture=Z,$e.get(E.depthTexture).__webglTexture=re;let se=$e.get(E);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let re=$e.get(E);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,re=0){k=E,U=Z,z=re;let se=!0,G=null,Ne=!1,ze=!1;if(E){let me=$e.get(E);if(me.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(L.FRAMEBUFFER,null),se=!1;else if(me.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(me.__hasExternalTextures)I.rebindTextures(E,$e.get(E.texture).__webglTexture,$e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(me.__boundDepthTexture!==rt){if(rt!==null&&$e.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ze=!0);let mt=$e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(mt[Z])?G=mt[Z][re]:G=mt[Z],Ne=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?G=$e.get(E).__webglMultisampledFramebuffer:Array.isArray(mt)?G=mt[re]:G=mt,R.copy(E.viewport),de.copy(E.scissor),te=E.scissorTest}else R.copy(je).multiplyScalar(fe).floor(),de.copy(qt).multiplyScalar(fe).floor(),te=Sn;if(Be.bindFramebuffer(L.FRAMEBUFFER,G)&&se&&Be.drawBuffers(E,G),Be.viewport(R),Be.scissor(de),Be.setScissorTest(te),Ne){let me=$e.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me.__webglTexture,re)}else if(ze){let me=$e.get(E.texture),bt=Z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.__webglTexture,re||0,bt)}C=-1},this.readRenderTargetPixels=function(E,Z,re,se,G,Ne,ze){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ae=Ae[ze]),Ae){Be.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let me=E.texture,bt=me.format,mt=me.type;if(!gt.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-se&&re>=0&&re<=E.height-G&&L.readPixels(Z,re,se,G,Wt.convert(bt),Wt.convert(mt),Ne)}finally{let me=k!==null?$e.get(k).__webglFramebuffer:null;Be.bindFramebuffer(L.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(E,Z,re,se,G,Ne,ze){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ae=Ae[ze]),Ae){let me=E.texture,bt=me.format,mt=me.type;if(!gt.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-se&&re>=0&&re<=E.height-G){Be.bindFramebuffer(L.FRAMEBUFFER,Ae);let rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(Z,re,se,G,Wt.convert(bt),Wt.convert(mt),0);let un=k!==null?$e.get(k).__webglFramebuffer:null;Be.bindFramebuffer(L.FRAMEBUFFER,un);let vn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sv(L,vn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.deleteBuffer(rt),L.deleteSync(vn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,re=0){E.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let se=Math.pow(2,-re),G=Math.floor(E.image.width*se),Ne=Math.floor(E.image.height*se),ze=Z!==null?Z.x:0,Ae=Z!==null?Z.y:0;I.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,re,0,0,ze,Ae,G,Ne),Be.unbindTexture()};let nl=L.createFramebuffer(),Aa=L.createFramebuffer();this.copyTextureToTexture=function(E,Z,re=null,se=null,G=0,Ne=null){E.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,E=arguments[1],Z=arguments[2],Ne=arguments[3]||0,re=null),Ne===null&&(G!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=G,G=0):Ne=0);let ze,Ae,me,bt,mt,rt,un,vn,On,Ln=E.isCompressedTexture?E.mipmaps[Ne]:E.image;if(re!==null)ze=re.max.x-re.min.x,Ae=re.max.y-re.min.y,me=re.isBox3?re.max.z-re.min.z:1,bt=re.min.x,mt=re.min.y,rt=re.isBox3?re.min.z:0;else{let mi=Math.pow(2,-G);ze=Math.floor(Ln.width*mi),Ae=Math.floor(Ln.height*mi),E.isDataArrayTexture?me=Ln.depth:E.isData3DTexture?me=Math.floor(Ln.depth*mi):me=1,bt=0,mt=0,rt=0}se!==null?(un=se.x,vn=se.y,On=se.z):(un=0,vn=0,On=0);let pn=Wt.convert(Z.format),Rt=Wt.convert(Z.type),Mi;Z.isData3DTexture?(I.setTexture3D(Z,0),Mi=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(I.setTexture2DArray(Z,0),Mi=L.TEXTURE_2D_ARRAY):(I.setTexture2D(Z,0),Mi=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let Un=L.getParameter(L.UNPACK_ROW_LENGTH),qi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zi=L.getParameter(L.UNPACK_SKIP_PIXELS),Yi=L.getParameter(L.UNPACK_SKIP_ROWS),zi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ln.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ln.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,mt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rt);let Rn=E.isDataArrayTexture||E.isData3DTexture,ci=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let mi=$e.get(E),li=$e.get(Z),Ui=$e.get(mi.__renderTarget),Rs=$e.get(li.__renderTarget);Be.bindFramebuffer(L.READ_FRAMEBUFFER,Ui.__webglFramebuffer),Be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Ki=0;Ki<me;Ki++)Rn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.get(E).__webglTexture,G,rt+Ki),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.get(Z).__webglTexture,Ne,On+Ki)),L.blitFramebuffer(bt,mt,ze,Ae,un,vn,ze,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);Be.bindFramebuffer(L.READ_FRAMEBUFFER,null),Be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||$e.has(E)){let mi=$e.get(E),li=$e.get(Z);Be.bindFramebuffer(L.READ_FRAMEBUFFER,nl),Be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Aa);for(let Ui=0;Ui<me;Ui++)Rn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mi.__webglTexture,G,rt+Ui):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mi.__webglTexture,G),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,li.__webglTexture,Ne,On+Ui):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,li.__webglTexture,Ne),G!==0?L.blitFramebuffer(bt,mt,ze,Ae,un,vn,ze,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(Mi,Ne,un,vn,On+Ui,bt,mt,ze,Ae):L.copyTexSubImage2D(Mi,Ne,un,vn,bt,mt,ze,Ae);Be.bindFramebuffer(L.READ_FRAMEBUFFER,null),Be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Mi,Ne,un,vn,On,ze,Ae,me,pn,Rt,Ln.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(Mi,Ne,un,vn,On,ze,Ae,me,pn,Ln.data):L.texSubImage3D(Mi,Ne,un,vn,On,ze,Ae,me,pn,Rt,Ln):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ne,un,vn,ze,Ae,pn,Rt,Ln.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ne,un,vn,Ln.width,Ln.height,pn,Ln.data):L.texSubImage2D(L.TEXTURE_2D,Ne,un,vn,ze,Ae,pn,Rt,Ln);L.pixelStorei(L.UNPACK_ROW_LENGTH,Un),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zi),Ne===0&&Z.generateMipmaps&&L.generateMipmap(Mi),Be.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,re=null,se=null,G=0){return E.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,E=arguments[2],Z=arguments[3],G=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,re,se,G)},this.initRenderTarget=function(E){$e.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Be.unbindTexture()},this.resetState=function(){U=0,z=0,k=null,Be.reset(),In.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bn._getUnpackColorSpace()}};var pd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var tr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uS=new Wo(-1,1,1,-1,0,1),Nm=class extends Tn{constructor(){super(),this.setAttribute("position",new xn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xn([0,2,0,0,2,0],2))}},hS=new Nm,lo=class{constructor(e){this._mesh=new rn(hS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ac=class extends tr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ea.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new lo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Pu=class extends tr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},md=class extends tr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ue);this._width=n.width,this._height=n.height,t=new Gi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ws}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ac(pd),this.copyPass.material.blending=Rr,this.clock=new Xo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pu!==void 0&&(a instanceof Pu?n=!0:a instanceof md&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vd=class extends tr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Vv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oc=class i extends tr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gi(r,a,{type:ws}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let d=new Gi(r,a,{type:ws});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Gi(r,a,{type:ws});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Vv;this.highPassUniforms=Ea.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=pd;this.copyUniforms=Ea.clone(h.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ur,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new ks,this.fsQuad=new lo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};oc.BlurDirectionX=new Ue(1,0);oc.BlurDirectionY=new Ue(0,1);var Gv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xd=class extends tr{constructor(){super();let e=Gv;this.uniforms=Ea.clone(e.uniforms),this.material=new pu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new lo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bn.getTransfer(this._outputColorSpace)===Jn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ef?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var As={name:"D\xFCcker",ort:"Stadtlohn",pfad:"duecker",spektrum:{"0":["#c92a15",.7],"3":["#6ab023",.65]},worte:{funke:"Stadtlohn, 1904",fest:["Zeigen, was ein D\xFCcker <em>aush\xE4lt</em>.","Unser <em>Film</em> geh\xF6rt nach ganz oben.","Die Maschine von <em>allen Seiten</em> zeigen.","Unsere <em>Reichweite</em> zeigen.","<em>Technik</em> einfach erkl\xE4ren.","Schnell sehen, was ans Fahrzeug <em>passt</em>.","120 Jahre, die man <em>sp\xFCrt</em>.","Wissen, wo man uns <em>trifft</em>.","Eine Vorf\xFChrung <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auch im <em>Ausland</em> verstanden werden.","Neue <em>Leute</em> f\xFCrs Werk finden."],versteckt:["Drei Arme <em>gleichzeitig</em> zeigen.","Zeigen, dass wir selbst <em>entwickeln</em>.","<em>Service</em>, der erreichbar ist.","Kommunen sollen uns <em>vertrauen</em>.","Neuheiten <em>zuerst</em> bei uns sehen.","Zeigen, dass wir an <em>Insekten</em> denken.","Ersatzteile <em>schnell</em> finden.","Unser <em>Rot</em> soll leuchten.","Stolz auf <em>Stadtlohn</em>.","H\xE4ndler sollen uns gern <em>zeigen</em>.","Stark wie unsere <em>Maschinen</em>.","Nicht wie jeder <em>Katalog</em>.","Man soll die Maschinen <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Euer Film 2026 l\xE4uft ganz oben.","Euer M\xE4harm in 3D zum Drehen.","Der Arm f\xE4hrt aus: 7,80 m quer durchs Bild.","Punkte am Arm erkl\xE4ren die Technik.","Fahrzeug w\xE4hlen, passenden Arm sehen.","Eure Geschichte als Stra\xDFe: 1904 bis heute.","H\xE4ndler und Vorf\xFChrungen auf einer Karte.","Ein Knopf \xFCberall: Vorf\xFChrung anfragen."],allgemeineDazu:14},konzept:null,station:{weite:7.8,hinweis:"Scrollen: den Arm selbst ausfahren",schild:"F\xFCr D\xFCcker inszeniert",rot:"#c92a15",gruen:"#6ab023",leitText:"eure Maschinen in Bewegung, zum Anfassen"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"]};var Iu=new F;function dr(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Iu.copy(e),Iu[n]=0,Iu.normalize();let u=.5*a/(a+o),h=1-Iu.angleTo(i)/l;return Math.sign(Iu[t])===1?h*u:o/(a+o)+u+u*(1-h)}var _d=class extends Xr{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,_=new F,M=.5/s;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(o.fromArray(h,v),l.copy(o),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),h[v+0]=u.x*Math.sign(o.x)+l.x*r,h[v+1]=u.y*Math.sign(o.y)+l.y*r,h[v+2]=u.z*Math.sign(o.z)+l.z*r,p[v+0]=l.x,p[v+1]=l.y,p[v+2]=l.z,Math.floor(v/f)){case 0:_.set(1,0,0),d[g+0]=dr(_,l,"z","y",r,n),d[g+1]=1-dr(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[g+0]=1-dr(_,l,"z","y",r,n),d[g+1]=1-dr(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[g+0]=1-dr(_,l,"x","z",r,e),d[g+1]=dr(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[g+0]=1-dr(_,l,"x","z",r,e),d[g+1]=1-dr(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[g+0]=1-dr(_,l,"x","y",r,e),d[g+1]=1-dr(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[g+0]=dr(_,l,"x","y",r,e),d[g+1]=1-dr(_,l,"y","x",r,t);break}}};function Lu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Tn,u=0;for(let h=0;h<i.length;++h){let p=i[h],d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f])}if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,h),u+=f}}if(t){let h=0,p=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)p.push(f.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Wv(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);let _=Wv(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Wv(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Pt(a,t,n),l=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let p=l/t;for(let d=0,f=h.count;d<f;d++)for(let _=0;_<t;_++){let M=h.getComponent(d,_);o.setComponent(d+p,_,M)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Xv(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new F,new F,new F],r=new F,a=new F,o=new F,l=new F;function u(M){let v=~~(M.x*n),g=~~(M.y*n),D=~~(M.z*n);return`${v},${g},${D}`}let h=i.index?i.toNonIndexed():i,p=h.attributes.position,d={};for(let M=0,v=p.count/3;M<v;M++){let g=3*M,D=s[0].fromBufferAttribute(p,g+0),T=s[1].fromBufferAttribute(p,g+1),w=s[2].fromBufferAttribute(p,g+2);r.subVectors(w,T),a.subVectors(D,T);let B=new F().crossVectors(r,a).normalize();for(let U=0;U<3;U++){let z=s[U],k=u(z);k in d||(d[k]=[]),d[k].push(B)}}let f=new Float32Array(p.count*3),_=new Pt(f,3,!1);for(let M=0,v=p.count/3;M<v;M++){let g=3*M,D=s[0].fromBufferAttribute(p,g+0),T=s[1].fromBufferAttribute(p,g+1),w=s[2].fromBufferAttribute(p,g+2);r.subVectors(w,T),a.subVectors(D,T),o.crossVectors(r,a).normalize();for(let B=0;B<3;B++){let U=s[B],z=u(U),k=d[z];l.set(0,0,0);for(let C=0,S=k.length;C<S;C++){let R=k[C];o.dot(R)>t&&l.add(R)}l.normalize(),_.setXYZ(g+B,l.x,l.y,l.z)}}return h.setAttribute("normal",_),h}var ss=Math.PI/180,Bi=Math.PI,at={sx:.55,sy:1.05,sz:1.6,l1:2.2,l2:2.3,l3:1,tele:1.78,kopf:1.2,dy:.26},Du=[[0,104,-100,-52,0],[.3,62,-96,-30,0],[.6,38,-30,-40,0],[.76,24,-11,-48,0],[1,24,-11,-48,1]],Bm=[20,-15.2,-50,1],km=10.2,Gt=i=>i/km,ii={an:[Gt(.672),Gt(1.6)],lampe:[Gt(1.184),Gt(1.376)],da:[Gt(1.216),Gt(1.504)],nah:[Gt(1.728),Gt(2.464)],arm:[Gt(2.56),Gt(4.16)],senken:[Gt(4.19),Gt(4.48)],weg:[Gt(9.6),Gt(9.88)],raus:[Gt(9.78),Gt(10.15)]},zm=[[4.45,0],[4.75,.4],[5.25,4.5],[6.7,10.3],[9.2,18.6],[10.2,19.5]],wa={bei:7.6,ein:2.6,voll:1.05,aus:2.3},Om=[9.92,-15.2,-50,.2],is={hub:{fuss:[.2,-.82],arm:[.95,-.2],rohr:1.05},knick:{a:1.2,alpha:170.4*ss,b:.32,beta:199.9*ss,rohr:.8,y:-.19},kopf:{fuss:[-.34,.14],arm:[.3,.13],rohr:.36}},lc=8.5,yd={weg:km,laenge:71,zone:[lc,66],breite:5.2,leit:3,licht:[[0,0],[Gt(.544),2.6],[Gt(.755),7],[Gt(1.536),44],[Gt(1.984),50],[Gt(3),64],[Gt(9.4),66],[1,71]],baue(i){let{szene:e,kamera:t,renderer:n,weich:s,klemme:r,v3:a,BAHN_X:o,S_ST:l,LEICHT:u,ADD:h,KUNDE:p,spektrum:d,param:f}=i,_=p.station||{},M=f&&f.get("dkk")?f.get("dkk").split("_").map(Number):null,v=l+20.5,g=o-1.3,D=o-2.6,T=_.weite||7.8,w=new Ft(_.gruen||"#6ab023"),B=g-(T-at.kopf/2),U=-v-at.sy-at.dy-wa.bei,z=(1-Om[3])*at.tele*Math.cos(Bm[1]*ss)-at.l1*(Math.cos(Om[0]*ss)-Math.cos(Bm[0]*ss)),k=A=>(1-s(wa.voll,wa.ein,A))*s(-wa.aus,-wa.voll,A),C=(function(){let A=zm.length,N=zm.map(we=>we[0]),le=zm.map(we=>we[1]),ae=[],Ce=new Array(A);for(let we=0;we<A-1;we++)ae.push((le[we+1]-le[we])/(N[we+1]-N[we]));Ce[0]=0,Ce[A-1]=ae[A-2];for(let we=1;we<A-1;we++)Ce[we]=ae[we-1]*ae[we]<=0?0:2*ae[we-1]*ae[we]/(ae[we-1]+ae[we]);return we=>{if(we<=N[0])return le[0];if(we>=N[A-1])return le[A-1];let ot=0;for(;we>N[ot+1];)ot++;let hn=N[ot+1]-N[ot],Lt=(we-N[ot])/hn,St=Lt*Lt,Ot=St*Lt;return(2*Ot-3*St+1)*le[ot]+(Ot-2*St+Lt)*hn*Ce[ot]+(-2*Ot+3*St)*le[ot+1]+(Ot-St)*hn*Ce[ot+1]}})(),S=(A,N,le)=>A+(N-A)*le,R=(A,N,le)=>new F(A,N,le);function de(){let A=new ko,N=new _a(70,40,24),le=N.attributes.position,ae=new Float32Array(le.count*3),Ce=new Ft,we=new Ft;for(let St=0;St<le.count;St++){let Ot=le.getX(St)/70,ui=le.getY(St)/70,Cn=le.getZ(St)/70,fn=Math.exp(-Math.pow(Cn/.2,2)),on=.5+.5*ui;Ce.setRGB(.01+fn*S(.03,.05,on),.013+fn*S(.022,.04,on),.028+fn*S(.02,.11,on)),Cn<-.05&&(d(r(.5+Ot*.9,0,1),we),Ce.lerp(we.multiplyScalar(.55),s(-.05,-.5,Cn))),ae[St*3]=Ce.r,ae[St*3+1]=Ce.g,ae[St*3+2]=Ce.b}N.setAttribute("color",new Pt(ae,3)),A.add(new rn(N,new ks({vertexColors:!0,side:Xi,toneMapped:!1})));let ot=(St,Ot,ui,Cn,fn,on,Ti,Ni,gi)=>{let si=new rn(new Wi(St,Ot),new ks({color:new Ft(ui,Cn,fn),side:Di,toneMapped:!1}));si.position.set(on,Ti,Ni),si.up.set(0,gi?1:0,gi?0:1),si.lookAt(0,0,0),A.add(si)};ot(8,5,10,9.2,8,-11,-13,11),ot(2.4,26,5,5.4,6,0,9,22,!0),ot(13,7,1.5,1.8,2.3,0,-13,20,!0),ot(3,12,3.6,4.2,5.4,15,16,7),ot(3,12,3.2,3.8,5,-16,14,6),ot(5,4,1.6,1,.6,17,-9,4);let hn=new sc(n),Lt=hn.fromScene(A,.02);return hn.dispose(),A.traverse(St=>{St.geometry&&St.geometry.dispose(),St.material&&St.material.dispose()}),Lt.texture}let te=de(),ie=new Ma(16773342,2.3),Se=new Ma(13819647,1.2),oe=new Ma(13819647,.8),he=new Ma(16738850,0),fe=new Ma(5824650,0),We=new xu(5597324,1839628,.22),st=R(-.5,-.56,.66).normalize();Se.position.set(.6,.7,.32),oe.position.set(-.75,.6,.28),he.position.set(-.55,-.15,-1),fe.position.set(.6,-.15,-1),We.position.set(0,0,1),[ie,ie.target,Se,oe,he,fe,We].forEach(A=>e.add(A));let je=!u;if(je){n.shadowMap.enabled=!0,n.shadowMap.type=ff,ie.castShadow=!0;let A=ie.shadow;A.mapSize.set(2048,2048),A.bias=-6e-4,A.normalBias=.03,A.autoUpdate=!1;let N=A.camera;N.left=-8,N.right=8,N.top=8,N.bottom=-8,N.near=2,N.far=44,N.updateProjectionMatrix()}let qt=[],Sn=(A,N)=>(A.envMap=te,A.envMapIntensity=N??1,A.transparent=!0,qt.push(A),A),Ee=(A,N)=>Sn(u?new ya({color:A,roughness:.3,metalness:.08}):new mu({color:A,roughness:.46,metalness:0,clearcoat:.9,clearcoatRoughness:.2}),N),Xe=(A,N,le,ae)=>Sn(new ya({color:A,roughness:N,metalness:le||0}),ae),_t=()=>{let A=new ks({color:0,transparent:!0});return qt.push(A),A},ve=Ee(_.rot||"#c92a15",1.05),Nt=Ee(_.traeger||"#e8731a",1),Kt=Xe("#aab0b7",.45,.2,.9),ct=Xe("#20242b",.5,.5,.9),$t=Xe("#0d0e11",.75,.1,.5),Me=Xe("#16181c",.58,0,.7),qe=Xe("#0b0b0d",.86,0,.45),L=Xe("#cfd4da",.14,1,.85),It=Xe("#7f858e",.4,.3,1),Ze=Xe("#34414e",.04,1,1.4),gt=Xe("#8a9099",.36,.6,1),Be=_t(),At=_t(),$e=[_t(),_t()],I=_t(),b=new ks({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),ee=[],pe=[],Fe=[],Te=R(0,0,0),yt=new yi,Je=new Ds,vt=R(1,1,1),yn=new zn;function Oe(A,N,le,ae){let Ce=new Hs;return Ce.position.set(N||0,le||0,ae||0),Ce.userData.teile=new Map,A.add(Ce),ee.push(Ce),Ce}function X(A,N,le,ae,Ce,we,ot,hn,Lt){let St=N.index?N.toNonIndexed():N;for(let ui in St.attributes)ui!=="position"&&ui!=="normal"&&ui!=="uv"&&St.deleteAttribute(ui);St.applyMatrix4(yn.compose(Te.set(ae||0,Ce||0,we||0),yt.setFromEuler(Je.set(ot||0,hn||0,Lt||0)),vt));let Ot=A.userData.teile.get(le);return Ot||A.userData.teile.set(le,Ot=[]),Ot.push(St),St}function Bt(){ee.forEach(A=>{A.userData.teile&&(A.userData.teile.forEach((N,le)=>{let ae=N.length>1?Lu(N,!1):N[0];N.length>1&&N.forEach(ot=>ot.dispose());let Ce=new rn(ae,le);Ce.renderOrder=40,Ce.castShadow=Ce.receiveShadow=je,A.add(Ce),pe.push(Ce);let we=new rn(ae,b);we.visible=!1,A.add(we),Fe.push(we)}),A.userData.teile=null)})}let Mt=u?.6:1,Ie=(A,N,le,ae,Ce)=>new _d(A,N,le,Ce??(u?1:2),ae??.02),zt=(A,N,le)=>new io(A,A,N,Math.round((le||20)*Mt)),Wt=(A,N,le)=>zt(A,N,le).rotateZ(Bi/2),In=(A,N,le)=>zt(A,N,le).rotateX(Bi/2),H=A=>Xv(A,.75);function ut(A,N){let le=new Ar,ae=A.length;for(let Ce=0;Ce<ae;Ce++){let we=A[(Ce+ae-1)%ae],ot=A[Ce],hn=A[(Ce+1)%ae],Lt=Math.hypot(we[0]-ot[0],we[1]-ot[1]),St=Math.hypot(hn[0]-ot[0],hn[1]-ot[1]),Ot=Math.min(ot[2]!=null?ot[2]:N||0,Lt/2,St/2),ui=ot[0]+(we[0]-ot[0])/Lt*Ot,Cn=ot[1]+(we[1]-ot[1])/Lt*Ot,fn=ot[0]+(hn[0]-ot[0])/St*Ot,on=ot[1]+(hn[1]-ot[1])/St*Ot;Ce===0?le.moveTo(ui,Cn):le.lineTo(ui,Cn),Ot>0&&le.quadraticCurveTo(ot[0],ot[1],fn,on)}return le.closePath(),le}let xe=new zn().makeBasis(R(0,1,0),R(0,0,1),R(1,0,0));function be(A,N,le,ae){let Ce=le||0,we=new xa(A instanceof Ar?A:ut(A,ae),{depth:N-2*Ce,bevelEnabled:Ce>0,bevelThickness:Ce,bevelSize:Ce,bevelOffset:-Ce,bevelSegments:u?2:3,curveSegments:u?5:8});return we.applyMatrix4(xe),we.translate(-(N-2*Ce)/2,0,0),H(we)}function it(A,N,le,ae){let Ce=new xa(ut([[-A/2,-N/2],[A/2,-N/2],[A/2,N/2],[-A/2,N/2]],le),{depth:ae,bevelEnabled:!1,curveSegments:5});return Ce.translate(0,0,-ae/2),H(Ce)}function Ve(A,N,le,ae){let Ce=new Ar;Ce.absarc(0,0,N,Bi/2,Bi*1.5,!1),Ce.absarc(A,0,le,-Bi/2,Bi/2,!1),Ce.closePath();let we=new xa(Ce,{depth:ae,bevelEnabled:!1,curveSegments:u?6:10});return we.rotateX(Bi/2),we.translate(0,ae/2,0),H(we)}function en(A,N,le,ae,Ce){let we=new Ar;return we.absarc(0,0,N,le,ae,!1),we.absarc(0,0,A,ae,le,!0),we.closePath(),be(we,Ce,0)}function An(A,N){return new du(new Kl(A.map(le=>R(le[0],le[1],le[2]))),u?14:30,N||.017,u?5:7,!1)}function ti(A,N,le,ae,Ce,we,ot){X(A,zt(ae,we-Ce,14),gt,N,(Ce+we)/2,le),X(A,zt(ae*1.75,.018,16),gt,N,we+.003,le),X(A,zt(ae*1.75,.018,16),gt,N,Ce-.003,le),ot||X(A,new io(ae*1.25,ae*1.25,.03,6),ct,N,we+.024,le),X(A,new io(ae*1.25,ae*1.25,.03,6),ct,N,Ce-.024,le)}function cn(A,N,le){let ae=document.createElement("canvas");ae.width=A,ae.height=N,le(ae.getContext("2d"),A,N);let Ce=new Zl(ae);return Ce.colorSpace=_i,Ce}function oi(A,N,le,ae,Ce,we,ot,hn,Lt){let St=new Wi(le,ae);St.applyMatrix4(new zn().makeBasis(hn,Lt,R(0,0,0).crossVectors(hn,Lt)).setPosition(Ce,we,ot));let Ot=new rn(St,N);return Ot.renderOrder=41,Ot.receiveShadow=je,A.add(Ot),pe.push(Ot),Ot}let gs=A=>Sn(new ya({map:A,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.55,metalness:0}),.6),co=(p.name||"D\xFCcker").toLocaleUpperCase("de"),uo=(function(){let ae=document.createElement("canvas");ae.width=1024,ae.height=192;let Ce=ae.getContext("2d"),we=new Zl(ae);we.colorSpace=_i,we.anisotropy=8;let ot=()=>{Ce.clearRect(0,0,1024,192),Ce.font="800 132px Inter, Arial, sans-serif";try{Ce.letterSpacing="14px"}catch{}Ce.textAlign="center",Ce.textBaseline="middle",Ce.fillStyle="#fff",Ce.fillText(co,1024/2+7,192/2+8,994),we.needsUpdate=!0};return ot(),document.fonts&&document.fonts.load&&document.fonts.load("800 132px Inter").then(ot,function(){}),we})(),wi=gs(uo),Ta=gs(cn(64,128,(A,N,le)=>{A.fillStyle="#f4f4f0",A.fillRect(0,0,N,le),A.fillStyle="#c4161c";for(let ae=-4;ae<8;ae+=2)A.beginPath(),A.moveTo(0,ae*32),A.lineTo(N,ae*32+64),A.lineTo(N,ae*32+96),A.lineTo(0,ae*32+32),A.fill()})),pr=gs(cn(64,64,(A,N)=>{A.fillStyle="#f5c400",A.fillRect(0,0,N,N),A.strokeStyle="#111",A.lineWidth=5,A.lineJoin="round",A.beginPath(),A.moveTo(N/2,12),A.lineTo(N-10,N-12),A.lineTo(10,N-12),A.closePath(),A.stroke(),A.fillStyle="#111",A.fillRect(N/2-3,28,6,14),A.fillRect(N/2-3,45,6,5)})),Cr=cn(128,128,(A,N)=>{let le=A.createRadialGradient(N/2,N/2,0,N/2,N/2,N/2);le.addColorStop(0,"rgba(255,255,255,1)"),le.addColorStop(.25,"rgba(255,255,255,.35)"),le.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=le,A.fillRect(0,0,N,N)}),Qe=Oe(e,g,-v,0);Qe.rotation.z=Bi,Qe.visible=!1,[.38,-.38].forEach(A=>X(Qe,Ie(.14,4.9,.26,.02,1),ct,A,-2.45,.84)),[-1,-3.9].forEach(A=>{X(Qe,Wt(.085,1.5,14),ct,0,A,.56),X(Qe,new _a(.21,14,10),ct,.08,A,.56)}),X(Qe,Ie(1.3,1.7,.62,.04,1),$t,0,-1,1),X(Qe,Ie(.86,2.6,.3,.03,1),ct,0,-3.66,1.115),X(Qe,zt(.24,.9,24),It,.8,-2.72,.78),[-3,-2.44].forEach(A=>X(Qe,zt(.246,.05,24),ct,.8,A,.78)),X(Qe,Ie(.42,.8,.42,.04),Me,-.82,-2.72,.8),[1,-1].forEach(A=>{X(Qe,Ie(.26,.4,.03,.012,1),ct,A*1,-2.02,.6),u||X(Qe,Ie(.26,.4,.03,.012,1),ct,A*1,-2.02,.86)});let Pr=[];for(let A=0;A<=8;A++){let N=(38.97+A*102.06/8)*ss;Pr.push([-1+.7*Math.cos(N),.56+.7*Math.sin(N),0])}X(Qe,be([[-2.3,1,.03],[-2.3,2.6,.1],[-2.18,2.69,.08],[-1.2,2.72,.1],[-1.06,2.66,.04],[-.52,1.8,.05],[.16,1.62,.07],[.3,1.5,.06],[.3,1.05,.04],[.22,1,.03]].concat(Pr),2.06,.05),Nt),X(Qe,Ie(1.96,.2,.035,.012,1),Me,0,-.97,2.665,-.42);let Gs=-1.01,mr=.8469,Kr=.5318;X(Qe,it(1.94,.96,.09,.03),Me,0,-.79,2.23,Gs),X(Qe,it(1.84,.86,.07,.03),Ze,0,-.79+mr*.009,2.23+Kr*.009,Gs),[1,-1].forEach(A=>{X(Qe,be([[-2.18,1.86],[-2.18,2.58],[-1.13,2.58],[-.7,1.86]],.03,0,.06),Me,A*1.03),X(Qe,be([[-2.14,1.9],[-2.14,2.54],[-1.16,2.54],[-.76,1.9]],.03,0,.05),Ze,A*1.039),X(Qe,Ie(.025,.15,.04,.01,1),Me,A*1.04,-2.02,1.7),X(Qe,Ie(.03,.7,.13,.01,1),Me,A*1.032,-1.93,1.075),X(Qe,Ie(.03,.62,.13,.01,1),Me,A*1.032,-.13,1.075),u||(X(Qe,Ie(.014,.014,1.56,.004,1),$t,A*1.034,-2.23,1.82),X(Qe,Ie(.014,.014,.66,.004,1),$t,A*1.034,-.62,1.52)),u||X(Qe,Ie(.5,.02,.02,.008,1),Me,A*.42,-.79+.5318*.27+mr*.036,2.23-.8469*.27+Kr*.036,Gs,0,A*.42),X(Qe,Ie(.2,.05,.05,.015,1),Me,A*1.08,-.53,1.9),X(Qe,zt(.092,.13,20),Me,A*1.16,-.5,1.94),X(Qe,zt(.074,.014,20),Be,A*1.16,-.432,1.94),X(Qe,new fu(.082,.012,8,Math.round(24*Mt)).rotateX(Bi/2),L,A*1.16,-.436,1.94),X(Qe,zt(.04,.05,12),Me,A*1.16,-.47,1.81),X(Qe,zt(.03,.012,12),I,A*1.16,-.442,1.81),X(Qe,Ie(.19,.06,.34,.025),Me,A*1.38,-.6,2.22),[2.34,2.1].forEach(N=>X(Qe,Wt(.014,.32,8),Me,A*1.2,-.62,N)),X(Qe,In(.078,.03,16),Me,A*.62,-1.9,2.715),X(Qe,In(.06,.09,16),$e[A>0?0:1],A*.62,-1.9,2.775),X(Qe,new _a(.06,14,8),$e[A>0?0:1],A*.62,-1.9,2.82),X(Qe,Ie(.18,.08,.1,.02,1),Me,A*.5,-1.17,2.76),X(Qe,Ie(.14,.012,.065,.005,1),At,A*.5,-1.127,2.76),X(Qe,en(.685,.775,-6*ss,186*ss,.55),Me,A*.875,-1,.56),X(Qe,en(.655,.695,14*ss,166*ss,.5),Me,A*.88,-3.9,.56)}),X(Qe,Ie(1.56,.05,.4,.02),Me,0,.283,1.29,.078),[1.17,1.25,1.33,1.41].forEach(A=>X(Qe,Ie(1.4,.03,.03,.01,1),ct,0,.312-(A-1.29)*.078,A)),X(Qe,Ie(2.14,.2,.22,.06),Me,0,.37,.9),X(Qe,In(.045,1.4,12),It,-.8,-2.36,2.2),X(Qe,Ie(2.12,2.5,.07,.02,1),Kt,0,-3.66,1.3),[1,-1].forEach(A=>X(Qe,Ie(.045,2.5,.38,.015,1),Kt,A*1.04,-3.66,1.52)),[-2.43,-4.89].forEach(A=>X(Qe,Ie(2.12,.045,.38,.015,1),Kt,0,A,1.52)),[[1,-2.43],[-1,-2.43],[1,-4.89],[-1,-4.89]].forEach(A=>X(Qe,Ie(.07,.07,.44,.015,1),ct,A[0]*1.04,A[1],1.53)),[.9,-.9].forEach(A=>X(Qe,In(.022,.76,8),ct,A,-2.43,2.09)),[2.12,2.46].forEach(A=>X(Qe,Wt(.022,1.84,8),ct,0,-2.43,A));let tl=(function(){let A=[[.3,-.17],[.33,-.2],[.44,-.215],[.52,-.2],[.552,-.168],[.56,-.12],[.56,.12],[.552,.168],[.52,.2],[.44,.215],[.33,.2],[.3,.17]].map(we=>new Ue(we[0],we[1])),N=[new $l(A,Math.round(44*Mt)).rotateZ(-Bi/2).toNonIndexed()],le=u?16:26,ae=new zn,Ce=new zn;for(let we=0;we<le*2;we++){let ot=we%2?1:-1,hn=new Xr(.2,.062,.034).toNonIndexed();ae.makeRotationX(we/(le*2)*Bi*2).multiply(Ce.makeTranslation(ot*.105,0,.566)).multiply(Ce.makeRotationZ(ot*.42)),hn.applyMatrix4(ae),N.push(hn)}return Lu(N,!1)})(),ho=(function(){let A=[[.318,.178],[.302,.19],[.288,.17],[.278,.075],[.262,.05],[.175,.05],[.165,.07],[.105,.07],[.1,.125],[.05,.135],[0,.135]].map(le=>new Ue(le[0],le[1])),N=[new $l(A,Math.round(36*Mt)).rotateZ(-Bi/2).toNonIndexed(),Wt(.29,.18,24).translate(-.09,0,0).toNonIndexed()];for(let le=0;le<8;le++){let ae=le/8*Bi*2;N.push(new io(.015,.015,.03,6).rotateZ(Bi/2).translate(.082,Math.cos(ae)*.135,Math.sin(ae)*.135).toNonIndexed())}return N.forEach(le=>{for(let ae in le.attributes)ae!=="position"&&ae!=="normal"&&ae!=="uv"&&le.deleteAttribute(ae)}),Lu(N,!1)})(),fo=(function(){let A=[];for(let N=0;N<8;N++){let le=(N+.5)/8*Bi*2;A.push(Wt(.029,.016,12).translate(.052,Math.cos(le)*.22,Math.sin(le)*.22).toNonIndexed())}return Lu(A,!1)})(),nl=[[.92,-1],[-.92,-1],[.92,-3.9],[-.92,-3.9]].map(A=>{let N=new Hs;return N.position.set(A[0],A[1],.56),N.rotation.z=A[0]>0?0:Bi,Qe.add(N),[[tl,qe],[ho,It],[fo,$t]].forEach(le=>{let ae=new rn(le[0],le[1]);ae.renderOrder=40,ae.castShadow=ae.receiveShadow=je,N.add(ae),pe.push(ae);let Ce=new rn(le[0],b);Ce.visible=!1,N.add(Ce),Fe.push(Ce)}),N}),Aa=(A,N,le,ae)=>{let Ce=new eu(new Wl({map:Cr,blending:ur,depthWrite:!1,transparent:!0,color:0}));return Ce.position.set(A,N,le),Ce.scale.setScalar(ae),Ce.renderOrder=47,Qe.add(Ce),Ce},E=[Aa(1.16,-.4,1.94,.4),Aa(-1.16,-.4,1.94,.4)],Z=[Aa(.62,-1.9,2.8,.4),Aa(-.62,-1.9,2.8,.4)],re=new rn(new Wi(3.3,6.6),new ks({transparent:!0,depthTest:!1,depthWrite:!1,color:0,opacity:0,map:cn(64,128,(A,N,le)=>{A.translate(N/2,le/2),A.scale(1,le/N);let ae=A.createRadialGradient(0,0,0,0,0,N/2);ae.addColorStop(0,"rgba(0,0,0,.85)"),ae.addColorStop(.5,"rgba(0,0,0,.6)"),ae.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=ae,A.fillRect(-N/2,-N/2,N,N)})}));re.position.set(0,-2.2,.02),re.renderOrder=30,Qe.add(re);let se=new rn(new Wi(1,1),new an({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0},uY0:{value:-(l+lc+10.5)},uY1:{value:-(l+lc+1.5)}},vertexShader:"varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uAn, uY0, uY1; varying float vY; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(uY0, uY1, vY) * uAn); }"}));se.scale.set(240,90,1),se.position.set(o,-(l+lc+10.5)+45,.03),se.renderOrder=29,se.frustumCulled=!1,se.visible=!1,e.add(se);let G=new rn(new Wi(1,1),new ks({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,side:Di}));G.rotation.x=Math.PI/2,G.scale.set(400,160,1),G.position.set(o,-(l+lc+1.5),80),G.renderOrder=29,G.frustumCulled=!1,G.visible=!1,e.add(G);let Ne=new Hs;Ne.position.set(B,U,0),Ne.visible=!1,e.add(Ne);let ze=new _u(16773336,0,7.5,2);ze.position.set(1.7,-2.6,2.1),Ne.add(ze);let Ae=(function(){let A=u?512:1024,N=u?1024:2048,le=11,ae=()=>(le=le*16807%2147483647,le/2147483647),Ce=cn(A,N,we=>{we.fillStyle="#4a4238",we.fillRect(0,0,A,N);for(let ot=0;ot<90;ot++){let hn=ae()*A,Lt=ae()*N,St=A*(.08+.22*ae()),Ot=we.createRadialGradient(hn,Lt,0,hn,Lt,St),ui=ae()<.5;Ot.addColorStop(0,ui?"rgba(120,112,98,.22)":"rgba(20,17,14,.3)"),Ot.addColorStop(1,"rgba(0,0,0,0)"),we.fillStyle=Ot,we.fillRect(hn-St,Lt-St,2*St,2*St)}for(let ot=0;ot<(u?170:330);ot++){let hn=ae()*A,Lt=ae()*N-N*.1,St=N*(.05+.24*ae()),Ot=A*(.0025+.0085*ae()*ae()),ui=9,Cn=[[hn,Lt]];for(let on=0;on<ui;on++)hn+=(ae()-.5)*A*.022,Lt+=St/ui,Cn.push([hn,Lt]);let fn=(on,Ti,Ni)=>{we.strokeStyle=Ti,we.lineWidth=Ni,we.lineCap="round",we.lineJoin="round",we.beginPath(),Cn.forEach((gi,si)=>si?we.lineTo(gi[0]+on,gi[1]):we.moveTo(gi[0]+on,gi[1])),we.stroke()};fn(Ot*1.25,"rgba(158,148,130,.2)",Ot*.9),fn(-Ot*1.1,"rgba(126,116,100,.13)",Ot*.7),fn(0,"rgba(10,8,6,"+(.5+.45*ae()).toFixed(2)+")",Ot)}for(let ot=0;ot<(u?2500:7e3);ot++){let hn=ae()*A,Lt=ae()*N,St=N*(.004+.016*ae());we.strokeStyle=ae()<.55?"rgba(14,12,9,.3)":"rgba(170,160,140,.13)",we.lineWidth=1+ae()*1.6,we.beginPath(),we.moveTo(hn,Lt),we.lineTo(hn+(ae()-.5)*3,Lt+St),we.stroke()}for(let ot=0;ot<46;ot++){let hn=ae()*A,Lt=ae()*N,St=A*(.012+.035*ae()),Ot=we.createRadialGradient(hn,Lt,0,hn,Lt,St);Ot.addColorStop(0,"rgba(126,142,104,.3)"),Ot.addColorStop(1,"rgba(126,142,104,0)"),we.fillStyle=Ot,we.fillRect(hn-St,Lt-St,2*St,2*St)}});return Ce.wrapS=Ce.wrapT=kl,Ce.anisotropy=8,Ce})(),me=Sn(new ya({map:Ae,bumpMap:Ae,bumpScale:u?2.2:3.2,roughness:.94,metalness:0,vertexColors:!0}),.3);{let A=u?30:56,N=u?24:44,le=9,ae=[],Ce=[],we=[],ot=[],hn=(Cn,fn)=>Math.sin(Cn*5+1.3+fn*.7)*.5+Math.sin(Cn*9+fn*1.9+4.1)*.3+Math.sin(Cn*17+fn*3.3)*.2;for(let Cn=0;Cn<=N;Cn++){let fn=-.2+(le+.2)*Math.pow(Cn/N,1.6),on=Math.max(fn,0),Ti=Math.exp(-on/.3);for(let Ni=0;Ni<=A;Ni++){let gi=Ni/A*Bi*2,si=Math.pow(.5+.5*Math.cos(gi*5+.6),1.6),na=.235*(1-.03*on)+Ti*(.07+.15*si)+.011*hn(gi,on)*(1+2.2*Ti)+.02*Math.sin(gi*2+on*.35),Xs=(1-s(3.8,6.8,fn))*S(.55,1,s(-.05,.55,fn));ae.push(na*Math.cos(gi)+.012*on*on*.12,na*Math.sin(gi),fn),Ce.push(Ni/A*2,fn/3.1),we.push(Xs,Xs*.98,Xs*.95)}}for(let Cn=0;Cn<N;Cn++)for(let fn=0;fn<A;fn++){let on=Cn*(A+1)+fn,Ti=on+1,Ni=on+A+1,gi=Ni+1;ot.push(on,Ti,gi,on,gi,Ni)}let Lt=new Tn;Lt.setAttribute("position",new xn(ae,3)),Lt.setAttribute("uv",new xn(Ce,2)),Lt.setAttribute("color",new xn(we,3)),Lt.setIndex(ot),Lt.computeVertexNormals();let St=Lt.attributes.normal;for(let Cn=0;Cn<=N;Cn++){let fn=Cn*(A+1),on=fn+A,Ti=St.getX(fn)+St.getX(on),Ni=St.getY(fn)+St.getY(on),gi=St.getZ(fn)+St.getZ(on),si=Math.hypot(Ti,Ni,gi)||1;St.setXYZ(fn,Ti/si,Ni/si,gi/si),St.setXYZ(on,Ti/si,Ni/si,gi/si)}let Ot=new rn(Lt,me);Ot.renderOrder=40,Ot.castShadow=Ot.receiveShadow=je,Ne.add(Ot),pe.push(Ot);let ui=new rn(Lt,b);ui.visible=!1,Ne.add(ui),Fe.push(ui)}X(Qe,Ie(1.3,.05,.66,.015,1),ct,0,.465,.72),X(Qe,Ie(2.3,.26,.28,.035),ve,0,.62,.71),X(Qe,Ie(2.3,.22,.16,.03),ve,0,.62,.37),[1.12,-1.12,.45,-.45].forEach(A=>X(Qe,Ie(.07,.24,.5,.02,1),ve,A,.62,.54)),X(Qe,Ie(2.24,.12,.2,.02,1),ve,0,.6,.5),X(Qe,Ie(.9,.02,.21,.008,1),ct,-.5,.752,.71),oi(Qe,wi,.8,.15,-.5,.7665,.71,R(-1,0,0),R(0,0,1)),X(Qe,Ie(.8,.3,.3,.06),ve,-.56,.62,1),X(Qe,In(.05,.04,12),ct,-.78,.62,1.165),X(Qe,Ie(.3,.2,.2,.02,1),ct,0,.64,.95),u||[-.08,0,.08].forEach(A=>X(Qe,In(.02,.05,8),L,A,.64,1.07)),[1.03,-1.03].forEach(A=>{X(Qe,Ie(.3,.025,.58,.01,1),ct,A,.765,.6),oi(Qe,Ta,.27,.55,A,.7805,.6,R(-1,0,0),R(0,0,1))}),X(Qe,Ie(.34,.36,.3,.03),ve,at.sx,.86,.72),X(Qe,Ie(.24,.24,.9,.03),ve,at.sx,at.sy,1.01),X(Qe,In(.17,.1,24),ct,at.sx,at.sy,.62),[.1225,-.1225].forEach(A=>X(Qe,Ve(.36,.15,.12,.035),ve,at.sx,at.sy+A,at.sz,0,Bi/2,0)),ti(Qe,at.sx,at.sz,.05,at.sy-.15,at.sy+.142,!0),[.0575,-.0575].forEach(A=>X(Qe,Ie(.2,.025,.13,.01,1),ve,at.sx+is.hub.fuss[0]-.05,at.sy+A,at.sz+is.hub.fuss[1])),u||(X(Qe,An([[.02,.7,1.05],[.2,.82,1.3],[.4,.9,1.55],[.5,.9,1.78],[.56,.92,1.62]],.018),qe),X(Qe,An([[-.02,.7,1.05],[.14,.86,1.2],[.36,.93,1.42],[.46,.93,1.7],[.54,.93,1.6]],.018),qe));let bt=Oe(Qe,at.sx,at.sy,at.sz);X(bt,Ie(at.l1-.2,.2,.26,.032),ve,at.l1/2,0,0),X(bt,zt(.15,.2,28),ve,0,0,0),X(bt,zt(.14,.2,28),ve,at.l1,0,0),[.0575,-.0575].forEach(A=>X(bt,Ie(.14,.025,.2,.01,1),ve,is.hub.arm[0],A,-.19));let mt=[at.l1+is.knick.a*Math.cos(is.knick.alpha),is.knick.a*Math.sin(is.knick.alpha)];X(bt,Ie(.13,.09,.16,.02,1),ve,mt[0],-.055,mt[1]-.01),X(bt,zt(.022,.2,10),gt,mt[0],-.15,mt[1]),oi(bt,wi,.82,.154,1.12,.1015,0,R(-1,0,0),R(0,0,1)),u||(oi(bt,pr,.09,.09,.42,.1015,0,R(-1,0,0),R(0,0,1)),oi(bt,pr,.09,.09,1.82,.1015,0,R(-1,0,0),R(0,0,1))),u||[.062,.022].forEach(A=>X(bt,An([[.2,A,.15],[.6,A,.165],[1.5,A,.165],[1.95,A,.15],[2.12,A,.2]],.016),qe));let rt=Oe(bt,at.l1,at.dy,0),un=at.l2-.42;X(rt,Ie(un-.06,.19,.22,.03),ve,(un+.06)/2,0,0),X(rt,zt(.125,.19,28),ve,0,0,0),X(rt,Ie(.09,.21,.24,.02,1),ve,un-.045,0,0),X(rt,Ie(.02,.15,.17,.006,1),qe,un+.008,0,0),oi(rt,wi,.78,.146,.96,.0965,0,R(-1,0,0),R(0,0,1)),u||oi(rt,pr,.085,.085,1.6,.0965,0,R(-1,0,0),R(0,0,1)),X(rt,Ie(1.1,.06,.045,.012,1),Me,.85,-.03,.132);{let A=-at.dy-.15,N=.1,le=is.knick,ae=-at.dy+le.y-.065;ti(rt,0,0,.055,A-.13,N+.02),X(rt,Ve(le.b,.1,.06,.03),ve,0,ae,0,0,-le.beta,0),X(rt,zt(.022,.13,10),gt,le.b*Math.cos(le.beta),ae+.05,le.b*Math.sin(le.beta))}let vn=Oe(rt,0,0,0);X(vn,Ie(2.16,.13,.15,.02),ve,at.l2-.1-1.08,0,0),X(vn,Ie(.24,.17,.19,.025),ve,at.l2-.2,0,0),[.078,-.078].forEach(A=>X(vn,Ve(.22,.085,.075,.025),ve,at.l2,A,0,0,Bi,0)),ti(vn,at.l2,0,.032,-.092,.092),X(vn,Ie(.09,.05,.12,.012,1),ve,at.l2+is.kopf.fuss[0],0,is.kopf.fuss[1]-.04);let On=Oe(rt,at.l2,0,0);X(On,Ie(at.l3-.06,.12,.15,.022),ve,at.l3/2,0,0),X(On,zt(.075,.12,20),ve,0,0,0),X(On,zt(.07,.12,20),ve,at.l3,0,0),X(On,Ie(.09,.05,.12,.012,1),ve,is.kopf.arm[0],0,is.kopf.arm[1]-.04),u||X(On,An([[.1,0,.09],[.4,0,.16],[.75,0,.14],[.95,.03,.02],[1,.06,-.14]],.014),qe);let Ln=Oe(On,at.l3,0,0);[.076,-.076].forEach(A=>X(Ln,Ve(.2,.072,.085,.025),ve,0,A,0,0,Bi/2,0)),ti(Ln,0,0,.028,-.09,.09),X(Ln,be([[-.31,-.43,.01],[-.31,-.27,.05],[-.2,-.16,.07],[.14,-.15,.06],[.31,-.26,.04],[.31,-.37,.01],[.27,-.41,.01]],at.kopf,.014),ve),X(Ln,Ie(1,.07,.04,.012,1),ve,0,-.02,-.14),[1,-1].forEach(A=>X(Ln,be([[-.34,-.26,.03],[-.34,-.44,.02],[-.27,-.5,.04],[.3,-.5,.08],[.37,-.4,.03],[.33,-.26,.03]],.03,0),ct,A*(at.kopf/2+.02))),X(Ln,Wt(.07,at.kopf-.04,16),gt,0,-.36,-.44),X(Ln,Ie(at.kopf-.04,.02,.15,.008,1),qe,0,.31,-.43),X(Ln,Wt(.075,.16,16),ct,at.kopf/2+.11,-.06,-.3),X(Ln,Ie(.05,.46,.26,.03),ct,-at.kopf/2-.05,0,-.31),oi(Ln,wi,.5,.094,0,.3115,-.31,R(-1,0,0),R(0,0,1));let pn=[[is.hub.rohr,.06,.032,at.sy],[is.knick.rohr,.054,.03,at.sy+is.knick.y],[is.kopf.rohr,.044,.024,at.sy+at.dy]].map(A=>{let N=Oe(Qe,0,A[3],0),le=A[0],ae=A[1],Ce=A[2];X(N,zt(ae*.8,.075,14),ct,0,0,0),X(N,Wt(ae,le-.05,16),ve,(le+.05)/2,0,0),X(N,Wt(ae*1.12,.05,16),ct,le-.01,0,0);let we=new rn(Wt(Ce,1,12).translate(.5,0,0),L);we.position.x=le,we.renderOrder=40,we.castShadow=we.receiveShadow=je,N.add(we),pe.push(we);let ot=Oe(N,0,0,0);return X(ot,zt(ae*.72,.07,14),ct,0,0,0),X(ot,Wt(Ce*1.5,.07,10),ct,-.045,0,0),{g:N,lr:le,stange:we,auge:ot}});function Rt(A,N,le,ae,Ce){let we=Math.hypot(ae-N,Ce-le);A.g.position.x=N,A.g.position.z=le,A.g.rotation.y=-Math.atan2(Ce-le,ae-N),A.stange.scale.x=Math.max(.01,we-A.lr-.04),A.auge.position.x=we}Bt();let Mi=new Tn;Mi.setAttribute("position",new Pt(new Float32Array(18),3));let Un=new js(Mi,new Ho({color:16777215,transparent:!0,opacity:0,blending:ur,depthWrite:!1}));Un.renderOrder=46,Un.frustumCulled=!1,Qe.add(Un);let qi=2.25,Zi=u?11500:31e3,Yi=new Float32Array(Zi*6),zi=new Float32Array(Zi*2),Rn=new Float32Array(Zi*2),ci=new Float32Array(Zi*2),mi=7,li=()=>(mi=mi*16807%2147483647,mi/2147483647);for(let A=0;A<Zi;A++){let N,le;do N=li()<.38?g-(T-.6)+(li()-.56)*4.3:D-.15-li()*10.5,le=-v+(li()<.74?-37+li()*51:14+li()*50);while(Math.hypot(N-B,le-U)<.42);let ae=.42+.5*li()*li(),Ce=li();Yi.set([N,le,0,N,le,0],A*6),zi[A*2+1]=1,Rn[A*2]=Rn[A*2+1]=ae,ci[A*2]=ci[A*2+1]=Ce}let Ui=new Tn;Ui.setAttribute("position",new Pt(Yi,3)),Ui.setAttribute("aT",new Pt(zi,1)),Ui.setAttribute("aH",new Pt(Rn,1)),Ui.setAttribute("aK",new Pt(ci,1));let Rs={uZeit:{value:0},uKopfY:{value:0},uStartY:{value:-v-at.sy-at.dy},uSchnitt:{value:0},uX0:{value:g-T},uX1:{value:g-T+at.kopf},uDa:{value:0},uFrontY:{value:0},uGruen:{value:w},uBaumY:{value:U},uAusw:{value:z},uBaumF:{value:new wn(wa.voll,wa.ein,-wa.voll,-wa.aus)}},Ki=new js(Ui,new an(Object.assign({},h,{depthTest:!0,uniforms:Rs,vertexShader:`attribute float aT; attribute float aH; attribute float aK;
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA, 0.0, 20.0), 1.0); }"})));Ki.renderOrder=45,Ki.frustumCulled=!1,Ki.visible=!1,e.add(Ki);let $r=48,hs=new Tn;hs.setAttribute("position",new Pt(new Float32Array($r*12),3));let Us=new js(hs,new Ho({color:new Ft(.75,1,.6),transparent:!0,opacity:0,blending:ur,depthWrite:!1}));Us.renderOrder=46,Us.frustumCulled=!1,Us.visible=!1,e.add(Us);let Uu=document.querySelector("main.lw"),il=(A,N,le)=>{let ae=document.createElement(A);return ae.className=N,ae.setAttribute("aria-hidden","true"),ae.innerHTML=le,Uu&&Uu.appendChild(ae),ae},sl=il("p","dk-schild","<i></i>"+(_.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),Fi=il("p","dk-hinweis","<i></i>"+(_.hinweis||"Scrollen: den Arm selbst ausfahren")),ht=il("p","dk-mass","<b>0,00 m</b><span>Arbeitsweite ab Fahrzeugmitte</span>"),Fs=ht.querySelector("b"),po=document.querySelector("[data-lw-zahl]"),cc=po?+po.getAttribute("data-lw-zahl"):0,mo="",uc="",Ir=a(),go=a(),Jr=a(),Lr=a(),Qr=new yi,rl=new yi,al=new zn,jr=[0,0,0,0],gr=-1,Ra=0,Ws={zu:"aus",wirbel:-1},ea=-1;function Ca(A){let N=0;for(;N<Du.length-2&&A>Du[N+1][0];)N++;let le=Du[N],ae=Du[N+1],Ce=r((A-le[0])/(ae[0]-le[0]),0,1),we=Ce*Ce*(3-2*Ce);for(let ot=0;ot<4;ot++)jr[ot]=S(le[ot+1],ae[ot+1],ot===3?Ce:S(Ce,we,.6));return jr}function hc(A){let N=A[0]*ss,le=A[1]*ss,ae=A[2]*ss,Ce=at.l2+A[3]*at.tele;return[at.sx+at.l1*Math.cos(N)+Ce*Math.cos(le)+at.l3*Math.cos(ae),at.sz+at.l1*Math.sin(N)+Ce*Math.sin(le)+at.l3*Math.sin(ae)]}let fc=hc(Du[0].slice(1))[0]+at.kopf/2,ta=1.78;return{groesse(A){ta=A},bild(A){let N=A.t,le=N>Gt(.576)&&N<.999;Qe.visible=Ne.visible=Ki.visible=Us.visible=le;let ae=s(ii.an[0],ii.an[1],N)*(1-s(ii.raus[0],ii.raus[1],N)),Ce=s(Gt(9.8),Gt(10.15),N);if(A.ton&&A.ton.ereignis){let kn=N<=Gt(.128)||N>Gt(9.8)?"aus":N<ii.arm[0]?"ruhe":N<ii.senken[0]?"wirbel":N<ii.senken[1]?"stopp":"finale",nn=Math.round(r((N-ii.arm[0])/(ii.arm[1]-ii.arm[0]),0,1)*16)/16;nn!==Ws.wirbel&&(Ws.wirbel=nn,A.ton.ereignis("station-wirbel",nn)),kn!==Ws.zu&&(Ws.zu=kn,A.ton.ereignis("station",kn))}let we=1-s(ii.weg[0],ii.weg[1],N),ot=-t.position.y-l-lc,hn=s(9.5,13.5,ot)*s(ii.an[0],ii.an[0]+Gt(.2),N)*we;se.visible=G.visible=hn>.001,se.material.uniforms.uAn.value=G.material.opacity=hn;let Lt=s(ii.da[0],ii.da[1],N)*we;if(sl.style.opacity=(s(Gt(1.28),Gt(1.6),N)*(1-s(Gt(9.5),Gt(9.75),N))).toFixed(3),!le){ht.style.opacity=0,Fi.style.opacity=0;return}if(Lt!==ea){ea=Lt,qt.forEach(nn=>{nn.opacity=Lt});let kn=Lt>.001&&Lt<.999;Fe.forEach(nn=>{nn.visible=kn}),pe.forEach(nn=>{nn.visible=Lt>.001})}let St=s(v-4,v+6,A.front)*(1-Ce),Ot=s(ii.lampe[0],ii.lampe[1],N)*we;he.intensity=1.7*St,fe.intensity=1.1*St,Be.color.setRGB(2.6*Ot,2.4*Ot,1.9*Ot),At.color.setRGB(.95*Lt,.9*Lt,.8*Lt),I.color.setRGB(.5*Lt,.2*Lt,.02*Lt),E.forEach(kn=>kn.material.color.setRGB(.6*Ot,.56*Ot,.46*Ot)),Z.forEach((kn,nn)=>{let Qn=Math.pow(Math.max(0,Math.sin(A.zeit*5.2+nn*Bi)),6)*Ot;kn.material.color.setRGB(1.5*Qn,.7*Qn,.08*Qn),$e[nn].color.setRGB((.22+2.6*Qn)*Lt,(.09+1.2*Qn)*Lt,.01*Lt)}),re.material.opacity=St*Lt*.6;let ui=r((N-ii.arm[0])/(ii.arm[1]-ii.arm[0]),0,1),Cn=s(ii.senken[0],ii.senken[1],N),fn=A.dt>.25||gr<0?1:1-Math.exp(-A.dt*5.5);gr=gr<0?ui:gr+(ui-gr)*fn,Ra+=(Cn-Ra)*fn;let on=C(N*km),Ti=-v-on,Ni=Ti-at.sy-at.dy,gi=k(Ni-U),si=Ca(gr),na=Ra*Ra*(3-2*Ra);for(let kn=0;kn<4;kn++)si[kn]=S(S(si[kn],Bm[kn],na),Om[kn],gi*na);let Xs=si[0]*ss,Dr=si[1]*ss,Pa=si[2]*ss,nr=si[3]*at.tele;bt.rotation.y=-Xs,rt.rotation.y=-(Dr-Xs),vn.position.x=nr,On.position.x=at.l2+nr,On.rotation.y=-(Pa-Dr),Ln.rotation.y=Pa;{let kn=Math.cos(Xs),nn=Math.sin(Xs),Qn=Math.cos(Dr),fs=Math.sin(Dr),ir=Math.cos(Pa),kt=Math.sin(Pa),Oi=at.sx+at.l1*kn,qs=at.sz+at.l1*nn,Ur=at.l2+nr,sr=Oi+Ur*Qn,La=qs+Ur*fs,Ns=is.hub,Da=is.knick,Zs=is.kopf,xo=Da.beta+Dr;Rt(pn[0],at.sx+Ns.fuss[0],at.sz+Ns.fuss[1],at.sx+Ns.arm[0]*kn-Ns.arm[1]*nn,at.sz+Ns.arm[0]*nn+Ns.arm[1]*kn),Rt(pn[1],at.sx+mt[0]*kn-mt[1]*nn,at.sz+mt[0]*nn+mt[1]*kn,Oi+Da.b*Math.cos(xo),qs+Da.b*Math.sin(xo)),Rt(pn[2],sr+Zs.fuss[0]*Qn-Zs.fuss[1]*fs,La+Zs.fuss[0]*fs+Zs.fuss[1]*Qn,sr+Zs.arm[0]*ir-Zs.arm[1]*kt,La+Zs.arm[0]*kt+Zs.arm[1]*ir)}let ol=hc(si),vo=ol[0]+at.kopf/2,Md=T*r((vo-fc)/(T-fc),0,1);Qe.position.y=Ti,nl.forEach(kn=>{kn.rotation.x=-on/.56}),ie.target.position.set(g-3.2,Ti+1.6,1.2),ie.position.copy(ie.target.position).addScaledVector(st,22),je&&(ie.shadow.needsUpdate=Lt>.001);{let kn=hs.attributes.position.array,nn=Rs.uStartY.value+.4,Qn=Math.min(nn,Ni+.3),fs=Rs.uX0.value,ir=Rs.uX1.value;for(let kt=0;kt<$r;kt++){let Oi=S(nn,Qn,kt/$r),qs=S(nn,Qn,(kt+1)/$r),Ur=z*k(Oi-U),sr=z*k(qs-U);kn.set([fs+Ur,Oi,.15,fs+sr,qs,.15,ir+Ur,Oi,.15,ir+sr,qs,.15],kt*12)}hs.attributes.position.needsUpdate=!0,Us.material.opacity=.85*na*s(.3,1.2,nn-Qn)*(1-Ce)}Rs.uZeit.value=A.zeit,Rs.uKopfY.value=Ni,Rs.uSchnitt.value=na,Rs.uFrontY.value=-A.front,Rs.uDa.value=(u?.7:.55)*s(Gt(.9),Gt(1.92),N)*(1-Ce);{let kn=Math.hypot(t.position.x-B,t.position.y-U),nn=1-.86*s(11,19,kn);me.color.setScalar(3.4*nn),me.envMapIntensity=.3*nn,ze.intensity=36*nn}let bd=Mi.attributes.position.array,$i=Math.max(vo,.02);bd.set([0,qi,.04,$i,qi,.04,0,qi-.28,.04,0,qi+.28,.04,$i,qi-.28,.04,$i,qi+.28,.04]),Mi.attributes.position.needsUpdate=!0;let Ia=s(Gt(2.46),Gt(2.69),N)*(1-s(Gt(6.55),Gt(6.8),N));Un.material.opacity=Ia*.75;let dc=Md.toFixed(2).replace(".",",")+" m";if(dc!==mo&&(mo=dc,Fs.textContent=dc),Fi.style.opacity=(s(Gt(2.3),Gt(2.56),N)*(1-s(Gt(3.71),Gt(4.1),N))).toFixed(3),po){let kn=Math.round(cc*s(Gt(8.45),Gt(8.85),N)),nn=kn.toLocaleString("de-DE");nn!==uc&&(uc=nn,po.textContent=nn)}if(ae>0){let kn=ta>=1.25?45:r(2*Math.atan(Math.tan(27*ss)/ta)/ss,45,92),nn=ta<1,Qn=r((nn?9.5:10.9)/(2*Math.tan(kn*ss/2)*ta),7.4,15.5),fs=s(Gt(2.37),Gt(3.84),N),ir=s(Gt(4.29),Gt(5.25),N),kt=s(Gt(8.45),Gt(9.9),N),Oi=Qn*S(.84,1,fs),qs=1-s(ii.nah[0],ii.nah[1],N),Ur=1-s(Gt(1.73),Gt(2.4),N),sr=nn?fs:Math.max(fs,.5*s(Gt(2.11),Gt(2.56),N)),La=-v-at.sy-Oi-.93*on-1.4*ir-2.2*kt-qs*(nn?5.5:6.2),Ns=g-S(.9,nn?4:3.45,sr)-1.3*ir+A.zx*.35+qs*(nn?1.2:3.4),Da=S(1.8,1.95,fs)+1.2*ir+.8*kt-A.zy*.2+Math.sin(A.zeit*.31)*.03-qs*.45;Ir.set(Ns,La,Da),go.set(g-S(.7,nn?4.1:3.55,sr)+qs*.4,Ti-at.sy,S(2,1.5,fs)-.45*ir-Ur*1.9),Jr.set(0,0,1),M&&(Ir.set(g-M[0],Ti-M[1],M[2]),go.set(g-M[3],Ti-M[4],M[5])),Lr.copy(t.position),Qr.copy(t.quaternion),al.lookAt(Ir,go,Jr),rl.setFromRotationMatrix(al);let Zs=Math.max(Ir.y,Lr.y),xo=S(Zs,Ir.y,s(ii.an[1]-Gt(.16),ii.an[1],N));t.position.copy(Lr).lerp(Ir,ae),N<Gt(3.2)&&(t.position.y=S(Lr.y,xo,s(ii.an[0],ii.an[0]+Gt(.128),N))),t.quaternion.copy(Qr).slerp(rl,ae)}ht.style.opacity=Ia.toFixed(3)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=F,h=(c,m,y)=>new u(c,m,y),p=Math.PI*2,d=(c,m,y)=>Math.min(y,Math.max(m,c)),f=(c,m,y)=>{let x=d((y-c)/(m-c),0,1);return x*x*(3-2*x)},_=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),M=()=>{let c=0;for(let m=0;m<4;m++)c+=_();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Ft().setRGB(c[0],c[1],c[2],_i));function g(c,m){c=d(c,0,1)*6;let y=Math.min(5,Math.floor(c));return(m||new Ft).copy(v[y]).lerp(v[y+1],c-y)}Object.keys(As.spektrum||{}).forEach(function(c){let m=As.spektrum[c],y=new Ft().setStyle(m[0],_i),x={};y.getRGB(x,_i);let P=Math.max(x.r,x.g,x.b,.001);y.setRGB(x.r/P,x.g/P,x.b/P,_i),v[+c]&&v[+c].lerp(y,d(+m[1],0,1))});let D=new Ft(1,.97,.92),T=c=>1.47+.15*c,w=1.05,B={x:0,z:.34};function U(c){let m=[];for(let y=0;y<3;y++){let x=c+y*p/3;m.push([B.x+w*Math.cos(x),B.z+w*Math.sin(x)])}return m}function z(c,m,y,x,P,O){let W=-(c*y+m*x),K=P/O,V=1-K*K*(1-W*W);if(V<0)return null;let ne=K*W-Math.sqrt(V);return[K*c+ne*y,K*m+ne*x]}function k(c,m){let y=U(c),x=-50,P=0,O=1,W=0,K=!1,V=[];for(let ne=0;ne<6;ne++){let j=null;for(let Re=0;Re<3;Re++){let Ke=y[Re],ke=y[(Re+1)%3],He=ke[0]-Ke[0],Ye=ke[1]-Ke[1],xt=O*Ye-W*He;if(Math.abs(xt)<1e-9)continue;let ft=((Ke[0]-x)*Ye-(Ke[1]-P)*He)/xt,mn=((Ke[0]-x)*W-(Ke[1]-P)*O)/xt;if(ft>1e-6&&mn>=0&&mn<=1&&(!j||ft<j.t)){let Et=Ye,Ct=-He,Ht=Math.hypot(Et,Ct);Et/=Ht,Ct/=Ht;let gn=(Ke[0]+ke[0])/2-B.x,Wn=(Ke[1]+ke[1])/2-B.z;Et*gn+Ct*Wn<0&&(Et=-Et,Ct=-Ct),j={t:ft,nx:Et,nz:Ct,s:mn,k:Re}}}if(!j)return null;if(x+=O*j.t,P+=W*j.t,V.push([x,P,j.s,j.k]),K){let Re=z(O,W,-j.nx,-j.nz,m,1);if(Re)return{ein:V[0],aus:[x,P],d:Re};let Ke=O*j.nx+W*j.nz;O-=2*Ke*j.nx,W-=2*Ke*j.nz}else{let Re=z(O,W,j.nx,j.nz,1,m);if(!Re)return null;O=Re[0],W=Re[1],K=!0}}return null}let C=0,S=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let m=k(c,T(.5));if(!m)continue;let y=Math.atan2(m.d[1],m.d[0]);y>.2&&y<S&&m.ein[2]>.3&&m.ein[2]<.7&&(S=y,C=c)}let R={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:As.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},de=c=>d((c-R.geburt[0])/(R.geburt[1]-R.geburt[0]),0,1),te=R.bruch,ie=R.ideen[1]+8e-4,Se={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(As.worte){let c=As.worte;c.funke&&(Se.funke=c.funke),c.fest&&c.fest.length&&(Se.fest=c.fest),c.linie&&c.linie.length===8&&(Se.linie=c.linie),c.versteckt&&c.versteckt.length&&(Se.versteckt=c.versteckt.concat(Se.versteckt.slice(0,c.allgemeineDazu||0)))}let oe=As.konzept&&As.konzept.length===7?As.konzept:null,he=7,fe=l?.4:.25,We=yd&&yd.baue?yd:null,st=.875,je=We?We.weg*100/1400:0,qt=1+je,Sn=c=>c>st?c+je:c,Ee=c=>c<=st?c:c<=st+je?st:c-je,Xe=c=>je?d((c-st)/je,0,1):0,_t=c=>/^s3:/.test(c)?st+parseFloat(c.slice(3))*je:Sn(+c),ve=-22,Nt=[28,45],Kt=60,ct=We?We.laenge:0,$t=Kt+ct,Me=-18.5,qe=-4.6,L=-8.6,It=3.6,Ze=1.1,gt=c=>It*(1-.93*f(L,qe,c)),Be=ve+.8,At=Me-.75,$e=At+.3,I=2.6,b=8,ee=1.26,pe=l?1.4:1.9,Fe=.55,Te=$e+I+2.45,yt=c=>Te+c*ee,Je=8.6,vt=1,yn=.35,Oe=1.5,X=9.4,Bt=1,Mt=X+(he-1)*Bt,Ie=c=>Je+(c-3)*vt,zt=c=>Oe*(c-3)*(c-3)/9,Wt=c=>2*Oe*(c-3)/(9*vt),In=c=>X+c*Bt,H=Math.ceil($t/fe)+1,ut=Math.ceil((Mt+2)/fe)+1,xe=c=>c/(he-1),be=[];for(let c=0;c<he;c++)be.push(k(C,T(xe(c))));let it=be[0].ein[0],Ve=[{s:Nt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:As.leit&&As.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Nt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:As.leit&&As.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ve.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let en=Ve[1].unten_s+5,An=Ve.slice(),ti=We?{s:en+(We.zone[0]+We.zone[1])/2,b:We.breite,h:We.zone[1]-We.zone[0],oben_s:en+We.zone[0],unten_s:en+We.zone[1],leit:We.leit,leitText:As.station&&As.station.leitText||""}:null;ti&&An.push(ti);let cn=new Float32Array(he),oi=l?Mt+1.05:Mt+(oe?2.3:.15);function gs(c,m,y){let x=An[c];return m!==x.leit?0:c===An.length-1?1-f(x.unten_s+.6,x.unten_s+3,y):1}let co=h(),uo=h(),wi=[0,0,0,0];function Ta(c,m,y){let x=m.d[1]/m.d[0],P=m.aus[1],O=m.aus[0],W=Ie(c),K=In(c),V=2*(O+(W-P)/x)-K,ne=Math.max(K-V,.5),j=d((y-V)/ne,0,1);return y<=V?(wi[0]=P+x*(y-O),wi[1]=x):y>=K?(wi[0]=W,wi[1]=0):(wi[0]=P+x*(V-O)+x*(y-V-ne*j*j*j*(1-.5*j)),wi[1]=x*(1-j*j*(3-2*j))),wi[2]=j,wi[3]=zt(c)*f(V,K+1.5,y),wi}function pr(c,m,y,x,P){let O=y[c],W=f(1.5,6,m),K=(O.aus[0]+O.d[0]*m)*(1-W)+m*W,V=Ta(c,O,K),ne=V[0],j=V[1],Re=V[2],Ke=V[3],ke=c===3?0:Ke/zt(c);x.set(ne,-K,Ke),P.set(1,j,Wt(c)*ke+.42*Math.sin(Math.PI*Re)).normalize();let He=c<he-1?c+1:c-1;V=Ta(He,y[He],K);let Ye=Math.max(.012,Math.hypot(V[0]-ne,V[3]-Ke)/Math.sqrt(1+j*j)*.52),xt=Math.min(Ye,yn)*(1+(c===Ve[0].leit?.78:.55)*cn[c]*f(X-1.2,X-.2,m)),ft=1-f(.8,1.15,Ye/yn);for(let Ct=0;Ct<An.length;Ct++){let Ht=An[Ct],gn=Ct===An.length-1;if(m<Ht.oben_s-7||!gn&&m>Ht.unten_s+6.4)continue;let Wn=f(Ht.oben_s-7,Ht.oben_s-.8,m)*(gn?1:1-f(Ht.unten_s+.8,Ht.unten_s+6.4,m)),nt=0,Mn=0;for(let ni=0;ni<he;ni++){let Ge=1+1.4*gs(Ct,ni,m);nt+=Ge,ni<c&&(Mn+=Ge)}let ln=1+1.4*gs(Ct,c,m);co.set(Je+((Mn+ln/2)/nt-.5)*Ht.b,-m,-.06),x.lerp(co,Wn),uo.set(1,0,0),P.lerp(uo,Wn).normalize(),xt+=(ln/nt*Ht.b/2*1.02-xt)*Wn,ft=Math.max(ft,Wn)}let mn=An[An.length-1].unten_s+.8,Et=d((m-mn)/($t-.15-mn),0,1);return Et>0&&(x.x+=(Je-x.x)*Et,x.z*=1-Et,xt=Math.max(.012,xt*(1-Et)*(1+1.8*Et))),[xt,ft]}let Cr=new Float32Array(H*he*4),Qe=new Float32Array(H*he*4),Pr=h(),Gs=h(),mr=be;function Kr(c,m){mr=c;for(let y=0;y<he;y++)for(let x=0;x<m;x++){let P=pr(y,x*fe,c,Pr,Gs),O=(y*H+x)*4;Cr[O]=Pr.x,Cr[O+1]=Pr.y,Cr[O+2]=Pr.z,Cr[O+3]=P[0],Qe[O]=Gs.x,Qe[O+1]=Gs.y,Qe[O+2]=Gs.z,Qe[O+3]=P[1]}}Kr(be,H);function tl(c){let m=new Xl(c,H,he,Vs,hr);return m.minFilter=m.magFilter=Es,m.needsUpdate=!0,m}let ho=tl(Cr),fo=tl(Qe),nl=!1;function Aa(c,m){let[y,x]=Ve,P=ti,O=1-Math.exp(-m*7),W=[f(oi,oi+.6,c)*(1-f(y.unten_s+2,y.unten_s+4,c)),f(y.unten_s+5.15,y.unten_s+5.75,c)*(1-f(x.unten_s+2,x.unten_s+4,c))];P&&W.push(f(x.unten_s+5.15,x.unten_s+5.75,c)*(1-f(P.unten_s+2,P.unten_s+4,c)));let K=!1,V=new Float32Array(he);An.forEach((ne,j)=>{V[ne.leit]=Math.max(V[ne.leit],W[j])}),An.map(ne=>ne.leit).filter((ne,j,Re)=>Re.indexOf(ne)===j).forEach(ne=>{let j=cn[ne]+(V[ne]-cn[ne])*O;Math.abs(V[ne]-j)<.002&&(j=V[ne]),j!==cn[ne]&&(cn[ne]=j,K=!0)}),me.uLeitA.value=cn[y.leit],me.uLeitB.value=cn[x.leit],me.uLeitC.value=P&&P.leit!==y.leit&&P.leit!==x.leit?cn[P.leit]:0,(K||!nl)&&(nl=!0,Kr(mr,H),ho.needsUpdate=!0,fo.needsUpdate=!0)}let E=new fd({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Z=window.devicePixelRatio||1,re=Math.min(Z,l?1.5:2),se=Math.min(Z,l?1:1.25),G=(function(){let c=[re];[1.5,1.25,1].forEach(x=>{x<c[c.length-1]-.01&&x>=se-.01&&c.push(x)});let m=c.map(x=>({pr:x,schein:1,menge:1})),y=c[c.length-1];return m.push({pr:y,schein:.62,menge:1},{pr:y,schein:.62,menge:.55}),m})(),Ne=1;E.setPixelRatio(G[0].pr),E.setClearColor(0,1);let ze=new ko,Ae=new ms(45,1,.05,300),me={uFront:{value:ve},uZeit:{value:0},uMaus:{value:new Ue(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:ho},tB:{value:fo},uWelle0:{value:new wn(0,0,0,-99)},uWelle1:{value:new wn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new wn(0,22,0,0)},uStrahlL:{value:new wn(0,0,0,0)},uRingL:{value:new wn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},bt=(c,m)=>{let y={};return c.forEach(x=>{y[x]=me[x]}),Object.assign(y,m||{})},mt={blending:ur,depthWrite:!1,depthTest:!1,transparent:!0},rt=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,un=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,vn=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,On=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Ln=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${H}.0; const float NB = ${he}.0; const float DS = ${fe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ve[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ve[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${ti?ti.leit:99}.0))) * uLeitC) * smoothstep(${(X-1.2).toFixed(2)}, ${(X-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(X-1.2).toFixed(2)}, ${(X-.2).toFixed(2)}, s); }`;(function(){let c=he*H*2,m=new Float32Array(c),y=new Float32Array(c),x=new Float32Array(c),P=[];for(let Et=0,Ct=0;Et<he;Et++)for(let Ht=0;Ht<H;Ht++)for(let gn=0;gn<2;gn++,Ct++)m[Ct]=Ht*fe,y[Ct]=gn?1:-1,x[Ct]=Et;for(let Et=0;Et<he;Et++)for(let Ct=0;Ct<H-1;Ct++){let Ht=(Et*H+Ct)*2;P.push(Ht,Ht+1,Ht+2,Ht+1,Ht+3,Ht+2)}let O=new Tn;O.setAttribute("position",new Pt(new Float32Array(c*3),3)),O.setAttribute("aS",new Pt(m,1)),O.setAttribute("aU",new Pt(y,1)),O.setAttribute("aI",new Pt(x,1)),O.setIndex(P);let W=new rn(O,new an(Object.assign({side:Di,uniforms:bt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:rt+un+Ln+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:rt+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},mt)));W.frustumCulled=!1,W.renderOrder=3,ze.add(W),me.bandHell=W.material.uniforms.uHell;let K=l?900:2600,V=K*2,ne=new Float32Array(V),j=new Float32Array(V),Re=new Float32Array(V),Ke=new Float32Array(V),ke=new Float32Array(V),He=new Float32Array(V);for(let Et=0;Et<K;Et++){let Ct=Math.floor(_()*he),Ht=_()*$t,gn=(_()*2-1)*.95,Wn=1.6+_()*3.4,nt=_()*100;for(let Mn=0;Mn<2;Mn++){let ln=Et*2+Mn;ne[ln]=Ct,j[ln]=Ht,Re[ln]=gn,Ke[ln]=Wn,ke[ln]=nt,He[ln]=Mn}}let Ye=new Tn;Ye.setAttribute("position",new Pt(new Float32Array(V*3),3)),[["aI",ne],["aS0",j],["aU",Re],["aV",Ke],["aK",ke],["aEnde",He]].forEach(Et=>Ye.setAttribute(Et[0],new Pt(Et[1],1)));let xt=Et=>new an(Object.assign({uniforms:bt(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:rt+un+Ln+vn+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${$t.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Et?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Et?On+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},mt)),ft=new js(Ye,xt(!1)),mn=new no(Ye,xt(!0));ft.frustumCulled=mn.frustumCulled=!1,ft.renderOrder=mn.renderOrder=4,ze.add(ft,mn),me.flussGroesse=mn.material.uniforms.uGroesse})();let pn=(function(){let c=l?240:420,m=c*2,y=new Float32Array(m),x=new Float32Array(m),P=[],O=$e-.3,W=it+.02;for(let j=0;j<c;j++)for(let Re=0;Re<2;Re++)y[j*2+Re]=O+(W-O)*j/(c-1),x[j*2+Re]=Re?1:-1;for(let j=0;j<c-1;j++){let Re=j*2;P.push(Re,Re+1,Re+2,Re+1,Re+3,Re+2)}let K=new Tn;K.setAttribute("position",new Pt(new Float32Array(m*3),3)),K.setAttribute("aS",new Pt(y,1)),K.setAttribute("aSeite",new Pt(x,1)),K.setIndex(P);let V=[];for(let j=0;j<b;j++)V.push(new wn(99,0,99,0));let ne=new rn(K,new an(Object.assign({side:Di,uniforms:bt(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:V}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:rt+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${b}];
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
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},mt)));return ne.frustumCulled=!1,ne.renderOrder=6,ne.visible=!1,ze.add(ne),ne})(),Rt=.46,Mi=h(1,0,0),Un=h(0,Math.sin(Rt),-Math.cos(Rt)),qi=h(0,Math.cos(Rt),Math.sin(Rt)),Zi=l?.7:1.02,Yi=.085,zi=new rn(new Wi(2*Zi+1.8,2*Zi+1.8),new an(Object.assign({side:Di,uniforms:{uZeit:me.uZeit,uR:{value:Zi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Zi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:rt+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},mt)));zi.rotation.x=-Math.PI/2+Rt,zi.renderOrder=5,zi.frustumCulled=!1,zi.visible=!1,ze.add(zi);let Rn=new rn(new Wi(1,1),new an(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mt)));Rn.renderOrder=11,Rn.frustumCulled=!1,Rn.visible=!1,ze.add(Rn);let ci=new rn(new Wi(16,16),new an(Object.assign({side:Di,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},mt)));ci.rotation.x=-Math.PI/2+Rt,ci.renderOrder=8,ci.frustumCulled=!1,ci.visible=!1,ze.add(ci);let mi=Se.linie.map((c,m)=>({text:c,j:m,seite:m%2?-1:1,p:[h(),h(),h(),h()],z:new wn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),li=(function(){let c=l?56:90,m=b*c*2,y=new Float32Array(m),x=new Float32Array(m),P=new Float32Array(m),O=[];for(let ne=0,j=0;ne<b;ne++)for(let Re=0;Re<c;Re++)for(let Ke=0;Ke<2;Ke++,j++)y[j]=ne,x[j]=Re/(c-1),P[j]=Ke?1:-1;for(let ne=0;ne<b;ne++)for(let j=0;j<c-1;j++){let Re=(ne*c+j)*2;O.push(Re,Re+1,Re+2,Re+1,Re+3,Re+2)}let W=new Tn;W.setAttribute("position",new Pt(new Float32Array(m*3),3)),W.setAttribute("aJ",new Pt(y,1)),W.setAttribute("aT",new Pt(x,1)),W.setAttribute("aSeite",new Pt(P,1)),W.setIndex(O);let K=ne=>mi.map(j=>j.p[ne]),V=new rn(W,new an(Object.assign({side:Di,uniforms:bt(["uFront","uZeit"],{uP0:{value:K(0)},uP1:{value:K(1)},uP2:{value:K(2)},uP3:{value:K(3)},uZ:{value:mi.map(ne=>ne.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${b}]; uniform vec3 uP1[${b}]; uniform vec3 uP2[${b}]; uniform vec3 uP3[${b}]; uniform vec4 uZ[${b}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:rt+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},mt)));return V.frustumCulled=!1,V.renderOrder=6,V.visible=!1,ze.add(V),V})();function Ui(c,m,y){let x=1-m,[P,O,W,K]=c.p;return y.set(x*x*x*P.x+3*x*x*m*O.x+3*x*m*m*W.x+m*m*m*K.x,x*x*x*P.y+3*x*x*m*O.y+3*x*m*m*W.y+m*m*m*K.y,x*x*x*P.z+3*x*x*m*O.z+3*x*m*m*W.z+m*m*m*K.z)}function Rs(c){mi.forEach(function(m,y){let x=yt(y),P=(c?.98:1.5)+(c?.1:.2)*(y*7%3)/2,O=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][y]*(c?.45:1),W=(c?1.75:2.05)+.14*(y*5%3),[K,V,ne,j]=m.p;j.set(0,-(x-Fe),0),K.set(m.seite*P,j.y+W,O),V.set(K.x*.42,K.y-.22,K.z*.42),ne.copy(j),ne.y+=.95})}let Ki=rl();Ki.visible=!1;let $r=l?8:16,hs=14,Us=(function(){let c=$r*(hs+1)*2,m=new Float32Array(c*3),y=new Float32Array(c*3),x=new Float32Array(c),P=new Float32Array(c),O=new Float32Array(c),W=new Float32Array(c),K=[];for(let Re=0;Re<$r;Re++)for(let Ke=0;Ke<=hs;Ke++)for(let ke=0;ke<2;ke++){let He=(Re*(hs+1)+Ke)*2+ke;x[He]=ke?1:-1,P[He]=Ke/hs}for(let Re=0;Re<$r;Re++)for(let Ke=0;Ke<hs;Ke++){let ke=(Re*(hs+1)+Ke)*2;K.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}let V=new Tn;V.setAttribute("position",new Pt(m,3).setUsage(fr)),V.setAttribute("aTan",new Pt(y,3).setUsage(fr)),V.setAttribute("aSeite",new Pt(x,1)),V.setAttribute("aK",new Pt(P,1)),V.setAttribute("aA",new Pt(O,1).setUsage(fr)),V.setAttribute("aB",new Pt(W,1).setUsage(fr)),V.setIndex(K);let ne=new rn(V,new an(Object.assign({side:Di,uniforms:bt(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},mt)));ne.frustumCulled=!1,ne.renderOrder=7,ne.visible=!1,ze.add(ne);let j=[];for(let Re=$r-1;Re>=0;Re--)j.push(Re);return{m:ne,g:V,pos:m,tan:y,aa:O,bb:W,frei:j}})();function Uu(){return Us.frei.length?Us.frei.pop():-1}function il(c){c.schweif>=0&&(Us.frei.push(c.schweif),c.schweif=-1)}let sl=[-1,-.9,1.5,1.6],Fi=l?88:156,ht=[],Fs=new Tn,po=new Float32Array(Fi*6),cc=new Float32Array(Fi*2),mo=new Float32Array(Fi*2),uc=new Float32Array(Fi*2),Ir=new Float32Array(Fi*2);(function(){let c=Se.ideen,m=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],y=[.24,.36,.48,.9],x=0,P=0;for(let W=0;W<Fi;W++){let K=(W+_()*.8)/Fi,V=!1,ne=K<.55?.26+.58*K/.55:.84+.145*(K-.55)/.45,j,Re,Ke;if(V)j=m[W][0],Re=m[W][1],Ke=m[W][2];else{let Mn=_()*p,ln=(.55+.45*_())*(.85+.75*ne);j=Math.cos(Mn)*ln*(l?1:1.3),Re=Math.sin(Mn)*ln*(l?1.5:1),Re<.12&&(Re=.12+(.12-Re)*.7),Ke=M()*1}let ke=ne-.25*_()*_(),He=_()*p,Ye=Math.acos(_()*2-1),xt=(l?1.3:1.75)+Math.pow(_(),.8)*(l?1.25:2.15),ft=h(Math.sin(Ye)*Math.cos(He)*xt*(l?.85:1.25),Math.cos(Ye)*xt,Math.sin(Ye)*Math.sin(He)*xt);ft.y<0?ft.y*=.4:l&&(ft.y*=1.4);let mn="",Et=ne>.84?.1+.04*_():.14+.04*_(),Ct=_()*100,Ht=_(),gn=Math.pow(_(),2.6),Wn=.62+.45*Ht+1*gn,nt=.42+1.9*gn;ht.push({g:ne,auf:Math.max(0,ne-ke),reise:Et,ab:h(j,Re,Ke),heim:h(),weit:ft,k:Ct,gr:Wn,hell:nt,text:mn,versteckt:!V,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),uc[W*2+1]=1}ht.forEach(function(W){let K=W.k*.6180339%1;W.geb=d(Math.min(.74*K,.06+1.5*(W.g-W.reise)-.1),0,.74)}),Fs.setAttribute("position",new Pt(po,3).setUsage(fr)),Fs.setAttribute("aA",new Pt(cc,1).setUsage(fr)),Fs.setAttribute("aG",new Pt(mo,1)),Fs.setAttribute("aEnde",new Pt(uc,1)),Fs.setAttribute("aS",new Pt(Ir,1).setUsage(fr));for(let W=0;W<Fi;W++)mo[W*2]=mo[W*2+1]=ht[W].gr;let O=new Float32Array(Fi*2);for(let W=0;W<Fi;W++)O[W*2]=O[W*2+1]=ht[W].k;Fs.setAttribute("aK",new Pt(O,1))})();let go=(function(){let c=x=>new an(Object.assign({uniforms:bt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:rt+un+vn+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${x?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${x?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:x?On+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},mt)),m=new no(Fs,c(!0)),y=new js(Fs,c(!1));return m.frustumCulled=y.frustumCulled=!1,m.renderOrder=y.renderOrder=7,ze.add(m,y),me.ideenGroesse=m.material.uniforms.uGroesse,{punkte:m,striche:y}})(),Jr=(function(){let c=l?3200:8200,m=new Float32Array(c*3),y=new Float32Array(c),x=new Float32Array(c),P=new Float32Array(c);for(let j=0;j<c;j++){let Re=ve-12+_()*($t-ve+26),Ke=Re<3,ke=(Ke?5.2:5)+Math.pow(_(),.65)*17,He=_()*p;Ke&&Math.sin(He)*ke>1.2&&(He=-He),m.set([Math.cos(He)*ke+Je*f(1,9,Re),-Re,Math.sin(He)*ke],j*3),y[j]=_()*100,x[j]=(.2+_()*.42)*(1+1.6*f(0,$t,Re)),P[j]=Re<0?0:f(0,20,Re)*(_()<.55?1:0)}let O=new Tn;O.setAttribute("position",new Pt(m,3)),O.setAttribute("aK",new Pt(y,1)),O.setAttribute("aH",new Pt(x,1)),O.setAttribute("aF",new Pt(P,1));let W={value:1},K=()=>{let j=new no(O,new an(Object.assign({uniforms:bt(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:W,uDa:{value:1}}),vertexShader:rt+un+vn+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:On+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},mt)));return j.frustumCulled=!1,j.renderOrder=1,ze.add(j),j},V=K(),ne=K();return ne.visible=!1,me.leereGroesse=W,{a:V,b:ne}})(),Lr=(function(){let c=l?1300:3400,m=l?8:20,y=l?260:620,x=c+m+y,P=new Float32Array(x*3),O=new Float32Array(x),W=new Float32Array(x),K=new Float32Array(x);for(let ke=0;ke<c;ke++){let He=_()<.2,Ye=He?ve-5+_()*($e+5-ve+5):ve-3+_()*(it+.5-ve+3),xt=He?3.8+_()*5.4:.3+3.3*_(),ft=_()*p,mn=Math.cos(ft)*xt,Et=Math.sin(ft)*xt;Et>.8&&Math.abs(mn)<2.4&&(Et=-Et),P.set([mn,-Ye,Et],ke*3),O[ke]=_()*100,W[ke]=.35+.9*Math.pow(_(),2.2)}{let ke=(Ye,xt)=>{let ft=Math.sin(Ye*12.9898+xt*78.233)*43758.5453;return ft-Math.floor(ft)},He=(Be+At)/2;for(let Ye=0;Ye<m;Ye++){let xt=c+Ye,ft=ke(Ye,1)*2-1,mn=ke(Ye,2)*p,Et=Math.sqrt(1-ft*ft),Ct=4.3+1.2*ke(Ye,3),Ht=Et*Math.cos(mn),gn=Et*Math.sin(mn)*.8,Wn=ft;Wn>.55&&(Wn=-Wn),P.set([Ht*Ct,-He+gn*Ct,Wn*Ct],xt*3),O[xt]=ke(Ye,4)*100,W[xt]=4+3*ke(Ye,5)}for(let Ye=0;Ye<y;Ye++){let xt=c+m+Ye,ft=ke(Ye,6)*p,mn=(ke(Ye,7)<.7?.17:.5)*Math.sqrt(ke(Ye,8)),Et=$e+.2+ke(Ye,9)*(it+.1-$e-.2);P.set([Math.cos(ft)*mn,-Et,Math.sin(ft)*mn],xt*3),O[xt]=ke(Ye,10)*100,W[xt]=1,K[xt]=1}}let V=new Tn;V.setAttribute("position",new Pt(P,3)),V.setAttribute("aK",new Pt(O,1)),V.setAttribute("aH",new Pt(W,1)),V.setAttribute("aT",new Pt(K,1));let ne={value:1},j=()=>{let ke=new no(V,new an(Object.assign({uniforms:bt(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ne,uHell:{value:1}}),vertexShader:rt+un+vn+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Rt).toFixed(4)}, ${Math.sin(Rt).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:On+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},mt)));return ke.frustumCulled=!1,ke.renderOrder=2,ze.add(ke),ke},Re=j(),Ke=j();return Ke.visible=!1,me.staubGroesse=ne,{a:Re,b:Ke}})(),Qr=new rn(new _a(150,40,20),new an({side:Xi,depthWrite:!1,depthTest:!1,blending:ur,transparent:!0,uniforms:bt(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:rt+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Qr.renderOrder=0,Qr.frustumCulled=!1,ze.add(Qr);function rl(){let c=new rn(new Wi(1,1),new an(Object.assign({uniforms:{uZeit:me.uZeit,uSp:me.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Ue(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:rt+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},mt)));return c.frustumCulled=!1,c.renderOrder=9,ze.add(c),c}function al(c,m,y,x,P){let O=c.material.uniforms,W=2*(x*3.2+36);O.uKern.value=y,O.uHof.value=x,O.uPx.value=W,c.position.copy(m),c.scale.setScalar(W*P)}let jr=rl(),gr=rl(),Ra=h(Je,-$t,0),Ws=1,ea=new Hs;ea.position.set(B.z,-B.x,0);let Ca=U(C).map(c=>new Ue(c[1]-B.z,-(c[0]-B.x))),hc=(function(){let c=new Ar(Ca),m=new xa(c,{depth:2*Ws-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return m.translate(0,0,-Ws+.07),m.computeVertexNormals(),m})(),fc=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,ta=new Gi(4,4,{type:ws,depthBuffer:!1}),A=new an({transparent:!0,depthWrite:!1,depthTest:!1,side:wr,uniforms:{tHinter:{value:ta.texture},uAufl:{value:new Ue(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new F},uZeit:me.uZeit,uSp:me.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:rt+fc+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),N=new an(Object.assign({side:Xi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:fc+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},mt)),le=new rn(hc,A),ae=new rn(hc,N);le.renderOrder=12,ae.renderOrder=8;let Ce=(function(){let c=[],m=[],y=[];for(let K=0;K<3;K++){let V=Ca[K],ne=Ca[(K+1)%3];y.push([V.x,V.y,Ws,ne.x,ne.y,Ws])}for(let K=0;K<3;K++){let V=Ca[K];y.push([V.x,V.y,Ws,V.x,V.y,-Ws])}for(let K=0;K<3;K++){let V=Ca[K],ne=Ca[(K+1)%3];y.push([V.x,V.y,-Ws,ne.x,ne.y,-Ws])}let x=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];y.forEach((K,V)=>{let ne=V<3?x[V]:V<6?.54:[.7,.8,.9][V-6],j=V<3?P[V]:V<6?.7:[.8,.9,1][V-6];c.push(...K),m.push(ne,j)});let O=new Tn;O.setAttribute("position",new xn(c,3)),O.setAttribute("aL",new xn(m,1));let W=new js(O,new an(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},mt)));return W.renderOrder=13,W})();ea.add(ae,le,Ce),ze.add(ea);let we=new Tn,ot=new Float32Array((he+1)*2*3),hn=new Float32Array((he+1)*2*3),Lt=new Float32Array((he+1)*2),St=new Ft;{let c=[];for(let m=0;m<he;m++){let y=m*2;c.push(y,y+1,y+2,y+1,y+3,y+2)}we.setIndex(c);for(let m=0;m<=he;m++)g((m-.5)/(he-1),St).lerp(D,.35),hn.set([1,.97,.92],m*6),hn.set([St.r,St.g,St.b],m*6+3),Lt[m*2]=0,Lt[m*2+1]=1}we.setAttribute("position",new Pt(ot,3).setUsage(fr)),we.setAttribute("color",new Pt(hn,3)),we.setAttribute("aD",new Pt(Lt,1));let Ot=new rn(we,new an(Object.assign({side:Di,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:me.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},mt)));Ot.frustumCulled=!1,Ot.renderOrder=10,ze.add(Ot);function ui(c){for(let y=0;y<=he;y++){let x=c[Math.min(y,he-1)],P=c[Math.max(y-1,0)],O=(y/he-.5)*2*.07;ot.set([x.ein[1]+O,-x.ein[0],0],y*6);let W=(x.aus[1]+P.aus[1])/2,K=-(x.aus[0]+P.aus[0])/2,V=y===0?x.aus[1]-(c[1].aus[1]-x.aus[1])*.5:y===he?P.aus[1]+(P.aus[1]-c[he-2].aus[1])*.5:W,ne=y===0?-x.aus[0]+(c[1].aus[0]-x.aus[0])*.5:y===he?-P.aus[0]-(P.aus[0]-c[he-2].aus[0])*.5:K;ot.set([V,ne,0],y*6+3)}we.attributes.position.needsUpdate=!0}ui(be),A.uniforms.uEin.value.set(be[0].ein[1],-be[0].ein[0],0);let Cn=h((be[0].aus[1]+be[he-1].aus[1])/2,-(be[0].aus[0]+be[he-1].aus[0])/2,0),fn=new rn(new Wi(15,15),new an(Object.assign({uniforms:{uZeit:me.uZeit,uSp:me.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:rt+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},mt)));fn.position.copy(Cn),fn.frustumCulled=!1,fn.renderOrder=14,ze.add(fn);let on=new rn(new Wi(56,56),new an(Object.assign({side:Di,uniforms:{uSp:me.uSp,uZeit:me.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:rt+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},mt)));on.position.copy(Cn),on.frustumCulled=!1,on.renderOrder=14,ze.add(on);let Ti=[le,fn,on];function Ni(c){let m=[];for(let y=0;y<he;y++)m.push(k(c,T(xe(y)))||be[y]);Kr(m,ut),ho.needsUpdate=!0,fo.needsUpdate=!0,ui(m)}let gi=new vu,si=null;function na(){return si||(si=new Promise(function(c){try{let m=navigator.userAgent,y=/^((?!chrome|android).)*safari/i.test(m),x=y?+(m.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||y&&x<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(P){let O=document.createElement("canvas");O.width=1,O.height=2;let W=O.getContext("2d");W.drawImage(P,0,0);let K=W.getImageData(0,0,1,1).data;c(K[2]>200&&K[0]<50)},function(){c(!1)})}catch{c(!1)}}),si)}function Xs(c,m){let y=new ji;y.colorSpace=_i,y.anisotropy=4;let x=function(){let W=function(){try{E.initTexture(y)}catch{}};window.requestIdleCallback?requestIdleCallback(W,{timeout:1500}):setTimeout(W,60)},P=function(){gi.load(c,function(W){y.image=W.image,y.flipY=!0,y.needsUpdate=!0,x()})},O=function(){na().then(function(W){if(!W){P();return}fetch(c).then(function(K){if(!K.ok)throw new Error(K.status);return K.blob()}).then(function(K){return createImageBitmap(K,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(K){y.image=K,y.flipY=!1,y.needsUpdate=!0,x()}).catch(P)})};return m>0?setTimeout(O,m):O(),y}let Dr=new Xl(new Uint8Array([6,7,10,255]),1,1);Dr.needsUpdate=!0,Ve.forEach(function(c){let m=new Hs;m.position.set(Je,-c.s,0),ze.add(m);let y=new rn(new Wi(c.b,c.h),new an({transparent:!0,depthWrite:!1,depthTest:!1,blending:df,blendSrc:pf,blendDst:Ol,uniforms:{uBild:{value:Dr},uBild2:{value:Dr},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:me.uZeit,uSp:me.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:rt+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));y.renderOrder=15,y.frustumCulled=!1;let x=new rn(new Wi(c.b+5,c.h+5),new an(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Ue(c.b/(c.b+5),c.h/(c.h+5))},uZeit:me.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},mt)));x.position.z=-.08,x.renderOrder=2,x.frustumCulled=!1,m.add(x,y);let P=new rn(on.geometry,on.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,m.add(P),c.ring=P,c.moment=-99,c.gruppe=m,c.flaeche=y.material.uniforms,c.schein=x.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Pa=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),nr=[],ol=0,vo=0,Md=Xs(Pa[0]);Ve[0].flaeche.uBild.value=Md;let bd=Xs("/assets/img/ref-golf-film.webp");Ve[1].flaeche.uBild.value=bd;let $i=null,Ia=null;function dc(){$i||($i=document.createElement("video"),$i.muted=!0,$i.loop=!0,$i.playsInline=!0,$i.setAttribute("playsinline",""),$i.preload="auto",$i.src="/assets/img/ref-golf-film.mp4",$i.addEventListener("playing",function(){Ia||(Ia=new tu($i),Ia.colorSpace=_i,Ve[1].flaeche.uBild2.value=Ia)}))}let kn=new Gi(4,4,{type:ws,samples:l?0:4}),nn=new gd(E,kn);nn.addPass(new vd(ze,Ae));let Qn=new oc(new Ue(256,256),.5,.6,.78);nn.addPass(Qn),(function(){let c=[1.36,2.45,3.53,4.6,5.7];Qn.separableBlurMaterials.forEach(m=>m.dispose()),Qn.separableBlurMaterials=c.map(function(m){let y=Math.ceil(m*3)+1,x=Qn.getSeperableBlurMaterial(y),P=[];for(let O=0;O<y;O++)P.push(Math.exp(-.5*O*O/(m*m)));return x.uniforms.gaussianCoefficients.value=P,x}),Qn.threshold=.6,Qn.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=Qn.compositeMaterial;Qn.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Ue(1,1))};let m=(P,O)=>`bik(blurTexture${P}, vUv, uTexel[${O}])`,y=P=>`texture2D(blurTexture${P}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${y(1)} + bloomFactors[1] * ${l?y(2):m(2,1)} + bloomFactors[2] * ${m(3,2)}
        + bloomFactors[3] * ${m(4,3)} + bloomFactors[4] * ${m(5,4)}); }`,c.needsUpdate=!0;let x=Qn.setSize.bind(Qn);Qn.setSize=function(P,O){x(Math.max(8,Math.round(P*Ne)),Math.max(8,Math.round(O*Ne))),Qn.renderTargetsVertical.forEach((W,K)=>{c.uniforms.uTexel.value[K].set(1/W.width,1/W.height)})}})(),E.toneMapping=jl,E.toneMappingExposure=1,nn.addPass(new xd);let fs=new ac({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});nn.addPass(fs);function ir(c){let m=c==="p",y=m?4:8,x=null,P,O,W,K,V,ne,j,Re,Ke,ke,He,Ye=[],xt=!1,ft=!1,mn=!1,Et=0,Ct=0;try{xt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ht=m?.8:.5,gn=()=>xt||mn?0:Ht*(1-.8*Et)*(1-.85*Ct),Wn=ce=>440*Math.pow(2,(ce-69)/12),nt=0,Mn=0,ln=0,ni=0,Ge=0,Jt=0,Qt=0,Xn=0,qn=0;function Vt(ce,Le){let De=Math.floor(x.sampleRate*ce),dt=x.createBuffer(2,De,x.sampleRate);for(let Dt=0;Dt<2;Dt++){let Zt=dt.getChannelData(Dt);for(let Gn=0;Gn<De;Gn++)Zt[Gn]=(Math.random()*2-1)*(Le?Math.pow(1-Gn/De,Le):1)}return dt}let vi={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},hi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],os=["F","C","Dm","Bb"],bi={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ls=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Eo=60/76/4,tn=0,Nn=0,Ci="Dm",ds=!0,Is=0,Ks=0,Hi=0,yr=[],Hr=[38,45,50,52,57,62,64,69],sn=[38,45,50,54,57,62,64,69],jn=[38,45,50,54,57,62,66,69],Yn=[33,45,52,57,61,64,69,73],ei=[jn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Yn],Zn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],ye=0,Ut=0,xi=0,Hn=2.5,Si=-1,Vn=0,Dn=0,fi=0,ps=0,cs=0,Pi=0,dn=m?vi.Dm.pad:Hr;function di(){let ce=window.AudioContext||window.webkitAudioContext;if(!ce)return!1;x=(function(){try{return new ce(l?{latencyHint:"playback"}:{})}catch{return new ce}})(),P=x.createGain(),P.gain.value=0;let Le=x.createDynamicsCompressor();Le.threshold.value=-16,Le.ratio.value=4,Le.attack.value=.01,Le.release.value=.3,W=x.createAnalyser(),W.fftSize=1024,P.connect(Le),Le.connect(W),W.connect(x.destination),O=x.createConvolver(),O.buffer=Vt(4.2,2.4);let De=x.createGain();De.gain.value=.55,O.connect(De),De.connect(P),V=x.createBiquadFilter(),V.type="lowpass",V.frequency.value=220,V.Q.value=.4,V.connect(P),V.connect(O),K=x.createGain(),K.gain.value=1,K.connect(V),ne=x.createOscillator(),ne.frequency.value=5,j=x.createGain(),j.gain.value=0,ne.connect(j),j.connect(K.gain),ne.start();for(let Zt=0;Zt<y;Zt++){let Gn=x.createGain();Gn.gain.value=0,Gn.connect(K);let ri=[-6,7].map(function(Ms){let Li=x.createOscillator();return Li.type="sawtooth",Li.frequency.value=Wn(dn[Zt]),Li.detune.value=Ms+(Zt-y/2)*1.3,Li.connect(Gn),Li.start(),Li}),ys=x.createOscillator(),Ii=x.createGain();ys.frequency.value=.05+Zt*.021,Ii.gain.value=.008,ys.connect(Ii),Ii.connect(Gn.gain),ys.start(),Ye.push({g:Gn,os:ri})}He=Vt(2,0);let dt=x.createBufferSource();dt.buffer=He,dt.loop=!0,Ke=x.createBiquadFilter(),Ke.type="bandpass",Ke.frequency.value=500,Ke.Q.value=.7,Re=x.createGain(),Re.gain.value=0,dt.connect(Ke),Ke.connect(Re),Re.connect(P),Re.connect(O);let Dt=x.createBiquadFilter();return Dt.type="highpass",Dt.frequency.value=4200,ke=x.createGain(),ke.gain.value=0,dt.connect(Dt),Dt.connect(ke),ke.connect(P),ke.connect(O),dt.start(),!0}function Tt(ce,Le,De){dn=ce,Ye.forEach((dt,Dt)=>dt.os.forEach(Zt=>Zt.frequency.setTargetAtTime(Wn(ce[Dt]),De,Le)))}function J(ce,Le,De){Ye.forEach((dt,Dt)=>dt.g.gain.setTargetAtTime(ce[Dt]||0,De,Le))}function _e(ce,Le,De,dt,Dt,Zt,Gn){if(!ft||xt||!(Le>0))return;let ri=Math.max(x.currentTime,De||0),ys=Wn(ce),Ii=dt||1.6,Ms=Dt||.006,Li=x.createGain();Li.gain.setValueAtTime(1e-4,ri),Li.gain.exponentialRampToValueAtTime(Le,ri+Ms),Li.gain.exponentialRampToValueAtTime(1e-4,ri+Ms+Ii);let Wa=x.createBiquadFilter();Wa.type="lowpass",Wa.frequency.value=Math.min(9e3,ys*(Zt||4)),Wa.Q.value=.3,Wa.connect(Li);let wo=x.createOscillator();wo.type=Gn||"triangle",wo.frequency.value=ys,wo.connect(Wa);let To=x.createOscillator(),Lc=x.createGain();To.type="sine",To.frequency.value=ys*2,Lc.gain.value=.16,To.connect(Lc),Lc.connect(Wa);let Xa=Li;if(x.createStereoPanner){let $=x.createStereoPanner();$.pan.value=Math.random()-.5,Li.connect($),Xa=$}let _l=x.createGain();_l.gain.value=.55,Xa.connect(_l),_l.connect(P),Xa.connect(O),wo.start(ri),To.start(ri),wo.stop(ri+Ms+Ii+.1),To.stop(ri+Ms+Ii+.1)}function et(ce,Le,De,dt){if(!ft||xt||!(Le>0))return;let Dt=Math.max(x.currentTime,De||0),Zt=x.createOscillator(),Gn=x.createGain();Zt.type="sine",Zt.frequency.value=Wn(ce),Gn.gain.setValueAtTime(1e-4,Dt),Gn.gain.exponentialRampToValueAtTime(Le,Dt+.012),Gn.gain.exponentialRampToValueAtTime(1e-4,Dt+dt),Zt.connect(Gn),Gn.connect(P),Zt.start(Dt),Zt.stop(Dt+dt+.1)}function jt(ce,Le,De,dt,Dt,Zt,Gn){if(!ft||xt||!(ce>0))return;let ri=Math.max(x.currentTime,Le||0),ys=Gn||.01,Ii=x.createBufferSource(),Ms=x.createBiquadFilter(),Li=x.createGain();Ii.buffer=He,Ii.loop=!0,Ms.type=dt,Ms.frequency.value=Dt,Ms.Q.value=Zt||.7,Li.gain.setValueAtTime(1e-4,ri),Li.gain.exponentialRampToValueAtTime(ce,ri+ys),Li.gain.exponentialRampToValueAtTime(1e-4,ri+ys+De),Ii.connect(Ms),Ms.connect(Li),Li.connect(P),Li.connect(O),Ii.start(ri),Ii.stop(ri+ys+De+.1)}function $n(){if(xt||!x&&!di())return!1;if(x.state==="suspended"&&x.resume(),!ft){ft=!0,P.gain.setTargetAtTime(gn(),x.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function _s(){return nt<=1?"Dm":nt===2?"As":nt===3?hi[ln]:nt===4?"Cs":os[Math.floor(Math.max(0,Hi-1)/2)%4]}function Vr(ce){let Le=Nn%16;Le===0&&nt===5&&Hi++;let De=_s();(De!==Ci||ds)&&(Ci=De,ds=!1,Tt(vi[Ci].pad,.012,ce));let dt=vi[Ci],Dt=1-Jt;if(yr.length){let Zt=yr.shift();_e(Zt[0],Zt[1],ce,Zt[2]),Zt[3]&&_e(Zt[3],Zt[1]*.5,ce+Eo,Zt[2])}else if(Is>0&&nt<=2){Is--;let Zt=d(Math.floor(Mn*ls.length)+[0,1,0,2][Ks++%4]-1,0,ls.length-1);_e(ls[Zt],.05+.04*Mn,ce,1.1)}if(nt===0)Le%8===0&&Math.random()<.5&&_e(dt.toene[Math.floor(Math.random()*4)],.04,ce,2.6);else if(nt===1)Le%8===0&&!Is&&Math.random()<.5&&_e(dt.toene[Math.floor(Math.random()*3)]-12,.04,ce,2.4);else if(nt===2)Le%4===0&&_e(Le%8?69:57,.03+.05*Ge,ce,.9),Le%8===0&&et(33,.08+.1*Ge,ce,.8);else if(nt===3||nt===4){(Le===0||Le===8)&&et(dt.pad[0]<34?dt.pad[0]+12:dt.pad[0],.12+.012*ln,ce,1.4);let Zt=nt===4&&ni>.5&&Qt>.2;if(Qt>.06?Zt||Le%2===0:Le%4===0&&Math.random()<.6){let Gn=Ks++;_e(dt.toene[[0,1,2,3,2,1][Gn%6]]+(nt===4&&Gn%12>5?12:0),(.028+.03*Qt)*(1+.5*ni),ce,1)}nt===4&&Le%4===0&&et(36,.05+.12*ni,ce,.5)}else{(Le===0||Le===8||Le===14)&&et(dt.pad[0]+12,(Le===14?.1:.16)*(.4+.6*Dt),ce,1.3),(Le===0||Le===8)&&Qt>.05&&et(31,.16*Math.min(1,Qt*2)*Dt,ce,.22);let Zt=Ks++;if((Qt>.06?Le%2===0:Le%4===0)&&_e(dt.toene[[0,2,1,3,2,1,3,2][Zt%8]]+(Zt%16>7?12:0),(.022+.03*Qt)*(.3+.7*Dt),ce,1.1),Le===0||Le===8){let Gn=bi[Ci];Gn&&_e(Gn[Math.max(0,Hi-1)%2*2+(Le?1:0)],.05*(.5+.5*Dt),ce,2.6,.03,3)}}Nn++}function Mr(ce,Le){if(Xn+=ce,Xn>.15){Xn=0;let De=nt===0?240:nt===1?240+420*Mn:nt===2?700+500*Ge:nt===3?900+150*ln:nt===4?2100+1500*ni:500+2900*(1-.75*Jt),dt=nt<=1?.6+.3*Mn:nt===2?.95:nt===3?.8+.04*ln:nt===4?1.1+.2*ni:1.15-.45*Jt;V.frequency.setTargetAtTime(De+2400*qn,Le,.4),J([.1,.085,.075,.065].map(Dt=>Dt*dt),.6,Le)}for(tn<Le-.5&&(tn=Le+.02);tn<Le+.14;)Vr(tn),tn+=Eo}function Ga(ce,Le){let De=nt===4?f(.93,1,ni):0;if(Pi-=ce,nt===5){if(fi+=Dn,fi>1e3&&Pi<=0){fi=0,ye=(ye+1)%ei.length;let Dt=1-.7*Jt;et(ei[ye][0]+12,.12*Dt,Le,1.8),_e(ei[ye][7]+12,.04*Dt,Le,3,.08,3),qn=Math.max(qn,.25*Dt)}}else fi=0;nt===5||nt===3?(ps+=Dn,ps>130&&(ps=0,_e(dn[2+[0,2,1,3,2,4,3,5][cs++%8]]+12,(.018+.03*Qt)*(1-.6*Jt)*(nt===3?.7:1),Le,1.8,.02,3))):ps=0;let dt=nt<=2?Hr:nt===3?ln>=5?jn:ln>=2?sn:Hr:nt===4?Yn:ei[ye];if(dt!==dn&&Tt(dt,.015,Le),Xn+=ce,Xn>.12){Xn=0;let Dt=nt===2||nt===4?1:.72+.6*Qt,Zt=[.085,.075,.07,.06,.055,.05,.045,.04],Gn=Zt.map(function(ys,Ii){let Ms=nt===0?Ii<2?.5:0:nt===1?Ii<2?.5+.3*Mn:d(Mn*7-(Ii-2),0,1)*.9:nt===2?1+.15*Ge:nt===3?1+.05*ln:nt===4?(1.25+.35*ni)*(1-.75*De):(1.2-.6*Jt)*(Ii>5?.8:1);return ys*Ms*Dt});J(Gn,nt===4?.25:.4,Le);let ri=nt===0?200:nt===1?200+700*Mn:nt===2?950+400*Ge:nt===3?1100+170*ln:nt===4?(2400+2200*ni)*(1-.6*De):600+2200*(1-.7*Jt);V.frequency.setTargetAtTime(ri*.6*(.8+.55*Qt)+1300*qn,Le,nt===4?.2:.35),j.gain.setTargetAtTime(nt===4?.3*ni*(1-De):0,Le,.2),ne.frequency.setTargetAtTime(5+5*ni,Le,.3),ke.gain.setTargetAtTime(nt===4?.02*ni*(1-De):nt===5?.005*(1-Jt):0,Le,.3)}nt===4&&(xi-=ce,xi<=0&&(xi=.62-.36*ni,et(33,(.06+.16*ni)*(1-De),Le,.28))),Hn-=ce,Hn<=0&&nt!==4&&nt!==2&&(Hn=nt===5?2+Math.random()*3:3.5+Math.random()*4,_e(dn[3+Math.floor(Math.random()*5)]+12,(nt===5?.028:.018)*(1-.5*Jt),Le,3.2,.12,3))}return{start:$n,laeuft:()=>ft&&!xt,aus:()=>xt,schalte(){xt=!xt;try{sessionStorage.setItem("lw-ton",xt?"aus":"an")}catch{}return xt?(x&&P.gain.setTargetAtTime(0,x.currentTime,.15),ft=!1):$n(),!xt},takt(ce,Le,De,dt,Dt){if(!ft||xt)return;let Zt=x.currentTime;Math.abs((Dt||0)-Et)>.02&&(Et=Dt||0,mn||P.gain.setTargetAtTime(gn(),Zt,2.2)),nt=dt?5:Le<R.ideen[0]?0:Le<R.ring[0]?1:Le<R.zuend?2:Le<R.linie?3:4,Le<R.loesungen-.02?ln=0:Le>=R.linie&&(ln=8),Le<R.ideen[0]?Mn=0:Le>=R.ring[0]&&(Mn=1),ni=f(R.linie,te,Le),Ge=f(R.ring[0],R.zuend,Le),Jt=f(.84,.97,Le);let Gn=Math.min(1,Math.abs(De)*9);if(Qt+=(Gn-Qt)*(1-Math.exp(-ce*4)),qn*=Math.exp(-ce*.55),Re.gain.setTargetAtTime(Gn*(m?.06:.1),Zt,.12),Ke.frequency.setTargetAtTime(350+Gn*1500,Zt,.2),!Vn){let ri=document.querySelector(".lw-weg");Vn=Math.max(4e3,(ri?ri.offsetHeight:0)-innerHeight)}Dn=Si<0?0:Math.abs(Le-Si)*Vn,Si=Le,m?Mr(ce,Zt):Ga(ce,Zt)},ereignis(ce,Le){if(!ft||xt)return;let De=x.currentTime;if(m)if(ce==="idee")Mn=d(Le,0,1);else if(ce==="wunsch"){let dt=d(Math.floor(Mn*ls.length),0,ls.length-1);jt(.05,De,.035,"bandpass",2600,1,.003),_e(ls[dt],.095,De,2.2,.004),_e(ls[dt]+7,.045,De+.09,2.2)}else if(ce==="ring")ds=!0,_e(69,.07,De,3,.05),_e(76,.04,De+.1,2.8,.05);else if(ce==="enger")jt(.035,De,1,"bandpass",1400,.8,2.2);else if(ce==="zuenden2")nt=3,ln=0,Nn=0,tn=De+.03,ds=!0,et(34,.42,De,2.4),et(46,.2,De,2),jt(.1,De,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((dt,Dt)=>_e(dt,.07,De+.035*Dt,3.4)),qn=.4;else if(ce==="muendung"){ln=Math.max(ln,Math.min(8,Le+1)),ds=!0;let dt=vi[hi[ln]];_e(dt.toene[3]+12,.055,De,2.6,.02),et(dt.pad[0]<34?dt.pad[0]+12:dt.pad[0],.14,De,1.6)}else if(ce==="bruch")nt=5,Hi=0,Nn=0,tn=De+.03,ds=!0,Ks=0,et(29,.5,De,3.2),et(41,.3,De,2.8),jt(.12,De,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((dt,Dt)=>_e(dt,.075,De+.03*Dt,4.2)),qn=1;else if(ce==="bahn")yr.length<4&&yr.push([[65,67,69,72,74,77,81][Le%7],.06,2.2]);else if(ce==="werk"){let dt=vi[Ci];et(dt.pad[0]+12,.25,De,2.2),jt(.05,De,2,"highpass",2500,.5,.25),dt.toene.concat([dt.toene[0]+12,dt.toene[2]+12]).forEach((Dt,Zt)=>_e(Dt+12,.055,De+.04*Zt,3.6)),qn=.5}else ce==="welle"?yr.length<3&&yr.push([vi[Ci].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):ce==="zuenden"?(_e(74,.09,De,2.6),_e(81,.05,De+.12,2.4)):ce==="funke"?(_e(62,.08,De,2.6),_e(69,.06,De+.14,2.6),_e(74,.05,De+.28,2.8)):ce==="feld"?(_e(77,.04,De,2.4),_e(81,.03,De+.12,2.4)):ce==="tipp"&&_e([72,74,77,79,81,84][Le%6],.018,De,.7);else if(ce==="idee")Mn=d(Le,0,1);else if(ce==="wunsch"){let dt=Zn[d(Math.floor(Mn*Zn.length),0,Zn.length-1)];jt(.05,De,.035,"bandpass",2600,1,.003),_e(dt,.09,De,2.6,.006,3),_e(dt+7,.04,De+.08,2.4,.01,3),K.gain.setTargetAtTime(1.18,De,.03),K.gain.setTargetAtTime(1,De+.09,.22)}else ce==="ring"?(_e(69,.05,De,3.6,.45,2.5),_e(76,.03,De+.1,3.4,.5,2.5)):ce==="enger"?jt(.05,De,1,"bandpass",1400,.8,2.2):ce==="zuenden2"?(et(26,.5,De,2.6),et(38,.3,De,2.2),jt(.14,De,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((dt,Dt)=>_e(dt,.05,De+.02*Dt,4,.15,2.5)),qn=.5):ce==="muendung"?(ln=Math.max(ln,Math.min(8,Le+1)),_e([62,64,66,69,71,74,76,78][Le%8],.055,De,3.2,.18,2.5),et(38,.1,De,1.6)):ce==="bruch"?(nt=5,ye=0,Ut=0,et(26,.6,De,3.6),et(38,.35,De,3.2),jt(.07,De,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((dt,Dt)=>_e(dt,.05,De+.015*Dt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(dt=>_e(dt[0],.075,De+dt[1],dt[2],.07,3.5)),qn=1):ce==="bahn"?(ye=[0,2,1,3,0,2,3][Le%7],Pi=2.5,fi=0,et(ei[ye][0]+12,.16,De,2),jt(.03,De,1.2,"highpass",2200,.5,.15),_e([62,66,69,74,78,81,86][Le%7],.06,De,2.8,.05,3),_e(ei[ye][5]+12,.035,De+.12,2.6,.05,3),qn=Math.max(qn,.4)):ce==="werk"?(ye=0,Pi=4,fi=0,et(26,.42,De,3),et(38,.3,De,2.6),jt(.05,De,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((dt,Dt)=>_e(dt,.045,De+.015*Dt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(dt=>_e(dt[0],.06,De+dt[1],dt[2],.07,3.5)),qn=.8):ce==="welle"?_e(dn[4+Math.floor(Math.random()*4)]+12,.035,De,2.6,.06,2.5):ce==="zuenden"?(_e(74,.06,De,2.8,.02,3),_e(81,.03,De+.1,2.6,.02,3)):ce==="funke"?(_e(62,.05,De,3,.05,3),_e(69,.04,De+.15,3,.05,3),_e(74,.035,De+.3,3,.05,3)):ce==="feld"?(_e(74,.03,De,2.4,.03,3),_e(81,.02,De+.12,2.4,.03,3)):ce==="tipp"&&_e([74,76,78,81,83,86][Le%6],.014,De,.7,.02,2.5)},ducke(ce){mn=ce,x&&ft&&P.gain.setTargetAtTime(gn(),x.currentTime,ce?.25:.8)},pegel(){if(!W)return 0;let ce=new Float32Array(W.fftSize);W.getFloatTimeDomainData(ce);let Le=0;for(let De=0;De<ce.length;De++)Le+=ce[De]*ce[De];return Math.sqrt(Le/ce.length)},zustand(){return x?x.state:"keiner"},leiser(){return Et},stille(ce){Math.abs(ce-Ct)<.01||(Ct=ce,x&&ft&&!mn&&P.gain.setTargetAtTime(gn(),x.currentTime,.6))},stilleWert(){return Ct}}}let kt=r==="p"||r==="q"?ir(r):(function(c){let m=null,y,x,P,O,W=[],K,V,ne=!1,j=!1,Re=!1,Ke=0,ke=0,He=0,Ye=0,xt=1.5;try{ne=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ft=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],mn=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],Et=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Ct=0,Ht=null,gn=-1,Wn=null,nt=null,Mn=0,ln=c==="r"||c==="s",ni=.55,Ge=0,Jt=()=>ne||Re?0:ni*(1-.8*Ke)*(1-.85*Ge)*(1-.75*Mn),Qt={};function Xn($,Y){let Q=$+"/"+(Y||0);if(Qt[Q])return Qt[Q];let q=Math.floor(m.sampleRate*$),ue=Qt[Q]=m.createBuffer(2,q,m.sampleRate);for(let ge=0;ge<2;ge++){let Pe=ue.getChannelData(ge);for(let lt=0;lt<q;lt++)Pe[lt]=(Math.random()*2-1)*(Y?Math.pow(1-lt/q,Y):1)}return ue}function qn(){let $=window.AudioContext||window.webkitAudioContext;if(!$)return!1;m=(function(){try{return new $(l?{latencyHint:"playback"}:{})}catch{return new $}})(),y=m.createGain(),y.gain.value=0;let Y=m.createDynamicsCompressor();Y.threshold.value=-16,Y.ratio.value=4,Y.attack.value=.01,Y.release.value=.3,O=m.createAnalyser(),O.fftSize=1024,y.connect(Y),Y.connect(O),O.connect(m.destination),P=m.createConvolver(),P.buffer=Xn(l?2.4:3.8,2.6);let Q=m.createGain();Q.gain.value=.6,P.connect(Q),Q.connect(y),x=m.createBiquadFilter(),x.type="lowpass",x.frequency.value=230,x.Q.value=.5,x.connect(y),x.connect(P),ft[0].forEach(function(ue,ge){let Pe=m.createGain();Pe.gain.value=0,Pe.connect(x);let lt=[-7,6].map(function(Fn){let Kn=m.createOscillator();return Kn.type="sawtooth",Kn.frequency.value=ue,Kn.detune.value=Fn+(ge-2)*1.5,Kn.connect(Pe),Kn.start(),Kn}),tt=m.createOscillator(),Yt=m.createGain();tt.frequency.value=.05+ge*.023,Yt.gain.value=.012,tt.connect(Yt),Yt.connect(Pe.gain),tt.start(),W.push({g:Pe,os:lt})});let q=m.createBufferSource();return q.buffer=Xn(2,0),q.loop=!0,V=m.createBiquadFilter(),V.type="bandpass",V.frequency.value=500,V.Q.value=.7,K=m.createGain(),K.gain.value=0,q.connect(V),V.connect(K),K.connect(y),K.connect(P),q.start(),Ht=Xn(.05,1.5),ln&&(Wn=Xn(.3,2),nt=Xn(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(ue=>Xn(ue[0],ue[1])),!0}function Vt($,Y,Q,q,ue){if(!j||ne)return;let ge=m.currentTime+(Q||0),Pe=q||2.4,lt=m.createGain();lt.gain.setValueAtTime(0,ge),lt.gain.linearRampToValueAtTime(Y,ge+.008),lt.gain.exponentialRampToValueAtTime(1e-4,ge+Pe);let tt=m.createOscillator();tt.type="sine",tt.frequency.value=$,tt.connect(lt);let Yt=m.createOscillator(),Fn=m.createGain();Yt.type="sine",Yt.frequency.value=$*2.76,Fn.gain.value=.22,Yt.connect(Fn),Fn.connect(lt);let Kn=lt;ue&&(Kn=m.createGain(),lt.connect(Kn),ue.push({g:Kn,von:ge,bis:ge+Pe}));let Os=Kn;if(m.createStereoPanner){let la=m.createStereoPanner();la.pan.value=Math.random()*1.4-.7,Kn.connect(la),Os=la}let Ao=m.createGain();Ao.gain.value=.45,Os.connect(Ao),Ao.connect(y),Os.connect(P),tt.start(ge),Yt.start(ge),tt.stop(ge+Pe+.1),Yt.stop(ge+Pe+.1)}function vi($,Y){if(!j||ne)return;let Q=m.currentTime;Vt($,Y,0,1.1),$<900&&Vt($*2,Y*.5,0,.8);let q=m.createBufferSource(),ue=m.createBiquadFilter(),ge=m.createGain();q.buffer=Ht,ue.type="bandpass",ue.frequency.value=2600,ue.Q.value=1,ge.gain.setValueAtTime(Y*1.1,Q),ge.gain.exponentialRampToValueAtTime(1e-4,Q+.04),q.connect(ue),ue.connect(ge),ge.connect(y),q.start(Q)}let hi=$=>440*Math.pow(2,($-69)/12),os=$=>Math.max(m.currentTime,$||0),bi=[38,34,41,36],ls=[38,41,43,45],Eo=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],tn=60/92/2,Nn=0,Ci=0,ds=0,Is=0,Ks=0,Hi=0,yr=0,Hr=-1,sn=0,jn=0,Yn=0,ei=0,Zn=0,ye=-1,Ut=-1,xi=0,Hn=0,Si=0,Vn=0,Dn=0,fi=0,ps=0,cs=0,Pi=0,dn=[],di=!1;function Tt($,Y){He=$;let Q=os(Y);W.forEach((q,ue)=>q.os.forEach(function(ge){ge.frequency.cancelScheduledValues(Q),ge.frequency.setTargetAtTime(ft[$][ue],Q,.04)}))}function J($,Y,Q,q,ue,ge){if(dn.length>40){let la=m?m.currentTime:0;dn=dn.filter(Ro=>Ro.bis>la)}if(!j||ne||!(Y>0))return;Y*=2.8;let Pe=os(Q),lt=hi($),tt=ue||.07,Yt=Math.max(.2,q||1.2),Fn=m.createGain();Fn.gain.setValueAtTime(1e-4,Pe),Fn.gain.linearRampToValueAtTime(Y,Pe+tt),Fn.gain.setTargetAtTime(Y*.7,Pe+tt,.35),Fn.gain.setTargetAtTime(1e-4,Pe+Yt,.18);let Kn=m.createBiquadFilter();Kn.type="lowpass",Kn.Q.value=.4,Kn.frequency.value=Math.min(ge?3200:2400,lt*(ge||3.2)),Kn.connect(Fn),[[lt,"sawtooth",.5],[lt,"triangle",.6],[lt/2,"triangle",.45]].forEach(function(la){let Ro=m.createOscillator(),lp=m.createGain();Ro.type=la[1],Ro.frequency.value=la[0],lp.gain.value=la[2],Ro.connect(lp),lp.connect(Kn),Ro.start(Pe),Ro.stop(Pe+Yt+1.3)});let Os=m.createGain();Fn.connect(Os),dn.push({g:Os,von:Pe,bis:Pe+Yt+1.4});let Ao=m.createGain();Ao.gain.value=.5,Os.connect(Ao),Ao.connect(y),Os.connect(P)}function _e($){dn.forEach(Y=>{Y.bis>$&&Y.g.gain.setTargetAtTime(0,$,.045)}),dn=[]}let et=l?.45:.25,jt=[],$n=0,_s=-9;function Vr($,Y,Q){if(!(Y<m.currentTime+.03)&&(jt.push({g:$,von:Y,bis:Q}),jt.length>120)){let q=m.currentTime;jt=jt.filter(ue=>ue.von>q)}}function Mr($){jt.forEach(function(Y){Y.von>$+.012&&(Y.g.gain.cancelScheduledValues($),Y.g.gain.setValueAtTime(0,$))}),jt=[],dn=dn.filter(function(Y){return Y.von>$+.012?(Y.g.gain.cancelScheduledValues($),Y.g.gain.setValueAtTime(0,$),!1):!0})}function Ga($){for(Vn<$-.5&&(Vn=$+.02);Vn<$-.06;)Dn%8===0&&(Dn>>3)%4===0&&fi++,Dn++,Vn+=tn;for(;Vn<$+et;)To(Vn),Vn+=tn}function ce($,Y,Q){if(!j||ne||!(Y>0))return;Y*=1.3;let q=os(Q),ue=hi($),ge=m.createOscillator(),Pe=m.createOscillator(),lt=m.createGain(),tt=m.createGain();ge.type="sine",ge.frequency.value=ue,Pe.type="sine",Pe.frequency.value=ue*2,lt.gain.value=.5,Pe.connect(lt),lt.connect(tt),ge.connect(tt),tt.gain.setValueAtTime(1e-4,q),tt.gain.exponentialRampToValueAtTime(Y,q+.005),tt.gain.exponentialRampToValueAtTime(1e-4,q+1.1);let Yt=m.createGain();Yt.gain.value=.4,tt.connect(y),tt.connect(Yt),Yt.connect(P),ge.start(q),Pe.start(q),ge.stop(q+1.2),Pe.stop(q+1.2);let Fn=m.createBufferSource(),Kn=m.createBiquadFilter(),Os=m.createGain();Fn.buffer=Wn,Kn.type="lowpass",Kn.frequency.value=260,Kn.Q.value=.7,Os.gain.setValueAtTime(Y*1.2,q),Os.gain.exponentialRampToValueAtTime(1e-4,q+.22),Fn.connect(Kn),Kn.connect(Os),Os.connect(y),Fn.start(q),Vr(tt,q,q+1.2),Vr(Os,q,q+.3)}function Le($,Y,Q){if(!j||ne||!(Y>0))return;Y*=2.6;let q=os(Q),ue=hi($),ge=m.createGain(),Pe=m.createBiquadFilter();ge.gain.setValueAtTime(1e-4,q),ge.gain.exponentialRampToValueAtTime(Y,q+.01),ge.gain.exponentialRampToValueAtTime(1e-4,q+.24),Pe.type="lowpass",Pe.frequency.value=1e3,Pe.Q.value=.5,Pe.connect(ge),[[ue,.6],[ue*2,.3]].forEach(function(tt){let Yt=m.createOscillator(),Fn=m.createGain();Yt.type="sawtooth",Yt.frequency.value=tt[0],Fn.gain.value=tt[1],Yt.connect(Fn),Fn.connect(Pe),Yt.start(q),Yt.stop(q+.3)});let lt=m.createGain();lt.gain.value=.6,ge.connect(lt),lt.connect(y),ge.connect(P),Vr(ge,q,q+.3)}function De($,Y){if(!j||ne||!($>0))return;let Q=os(Y),q=m.createBufferSource(),ue=m.createBiquadFilter(),ge=m.createGain();q.buffer=Ht,ue.type="bandpass",ue.frequency.value=1500,ue.Q.value=.6,ge.gain.setValueAtTime($,Q),ge.gain.exponentialRampToValueAtTime(1e-4,Q+.045),q.connect(ue),ue.connect(ge),ge.connect(y),ge.connect(P),q.start(Q),Vr(ge,Q,Q+.1)}function dt($,Y,Q){if(!j||ne)return;let q=os(Y),ue=m.createBufferSource(),ge=m.createBiquadFilter(),Pe=m.createGain();ue.buffer=nt,ue.loop=!0,ge.type="bandpass",ge.frequency.value=2600,ge.Q.value=.4,Pe.gain.setValueAtTime(1e-4,q),Pe.gain.exponentialRampToValueAtTime($,q+Q),Pe.gain.exponentialRampToValueAtTime(1e-4,q+Q+.08),ue.connect(ge),ge.connect(Pe),Pe.connect(y),Pe.connect(P),ue.start(q),ue.stop(q+Q+.2)}function Dt($,Y,Q,q,ue,ge){Eo[$].forEach(function(Pe){J(Pe[0],q,Y+Pe[1]*Q,Pe[2]*Q*.95),ge&&J(Pe[0]-12,q*.55,Y+Pe[1]*Q,Pe[2]*Q*.95,.06,4.2),ue&&Vt(hi(Pe[0]+12),q*.5,Math.max(0,Y+Pe[1]*Q-m.currentTime),2.2,dn)})}function Zt($,Y,Q,q,ue,ge){if(!sn){let Kn=document.querySelector(".lw-weg");sn=Math.max(4e3,(Kn?Kn.offsetHeight:0)-innerHeight)}let Pe=Hr<0?0:Y-Hr,lt=Math.abs(Pe)*sn,tt=Pe>0;Hr=Y,yr=Y,Nn=q?5:Y<R.ideen[0]?0:Y<R.ring[0]?1:Y<R.zuend?2:Y<R.linie?3:4,Y<R.loesungen-.02?Ci=0:Y>=R.linie&&(Ci=8),Y<R.ideen[0]?Ct=0:Y>=R.ring[0]&&(Ct=1),ds=Nn===4?d((Y-R.linie)/(te-R.linie),0,1):0,Is=f(.84,.97,Y),Ks+=(ge-Ks)*(1-Math.exp(-$*4));let Yt=Math.min(1,Ks*1.6);Hi+=(Yt-Hi)*(1-Math.exp(-$*(Yt>Hi?5:.7))),c==="s"&&ue<ps&&(Hi=Math.max(Hi,.7));let Fn=Nn===4&&c!=="s"?f(.93,.985,ds):0;(Math.abs(Fn-Mn)>.03||Fn===0!=(Mn===0))&&(Mn=Fn,Re||y.gain.setTargetAtTime(Jt(),ue,.08)),c==="r"?Gn(lt,tt,ue):Ga(ue)}function Gn($,Y,Q){if(Nn===0||Nn===2)He!==0&&Q>Hn&&Tt(0),xi=0;else if(Nn===1){let ue=Math.min(3,Math.floor(Ct*4));ue!==xi&&(xi=ue,Tt(ue),Y&&(J(bi[ue]+12,.05,0,2.8,.25),ce(bi[ue],.12)))}let q=-1;if(Nn===4&&ds<.93&&(q=Math.min(31,Math.floor(ds/.93*32))),q!==ye){if(q>=0&&Y&&Q-Zn>.05){Zn=Q;let ue=q>>3;ue!==Ut&&(Ut=ue,Tt([0,2,1,0][ue]),J([69,72,74,76][ue],.06+.012*ue,0,2.4,.12),ce(ls[ue],.22+.06*ue)),Le(ls[ue]+(q%2?12:0),(.05+.05*ds)*(q%4===0?1.3:1)),q%4===2&&ce(ls[ue],.08+.12*ds),q===26&&dt(.05,0,1.2)}ye=q}if(Nn!==4&&(Ut=-1),(Nn===3||Nn===5)&&Q>Hn){jn+=$;let ue=Nn===3?115:95*(1+1.5*Is);if(jn>=ue&&(jn=0,Q-Zn>.07)){Zn=Q;let ge=Yn%16,Pe=1-.65*Is;Nn===5&&ge===0&&Yn>0&&(ei=(ei+1)%4,Tt(ei),ce(bi[ei],.2*Pe),Is<.3&&Q-Si>1.7&&(Si=Q,Dt(ei,Q+.02,.36,.06,!1))),Le(bi[He]+[0,12,7,12][ge%4],Nn===3?.03+.03*Ks:(.035+.045*Ks)*Pe),Yn++}}else jn=0}let ri="aus",ys=0,Ii=1;function Ms($){if(!j||ne)return;let Y=os($),Q=m.createBufferSource(),q=m.createBiquadFilter(),ue=m.createGain();Q.buffer=Ht,q.type="bandpass",q.frequency.value=2300,q.Q.value=2.5,ue.gain.setValueAtTime(.42,Y),ue.gain.exponentialRampToValueAtTime(1e-4,Y+.06),Q.connect(q),q.connect(ue),ue.connect(y),Q.start(Y),[[820,.08,.05],[1730,.04,.035]].forEach(function(ge){let Pe=m.createOscillator(),lt=m.createGain();Pe.type="triangle",Pe.frequency.value=ge[0],lt.gain.setValueAtTime(ge[1],Y),lt.gain.exponentialRampToValueAtTime(1e-4,Y+ge[2]),Pe.connect(lt),lt.connect(y),Pe.start(Y),Pe.stop(Y+.1)})}function Li($){let Y=0;for(let Q=Vn-tn;Q>$+.012;Q-=tn)Y++;for(let Q=1;Q<=Y;Q++)(Dn-Q)%32===0&&fi--;Dn=Math.max(0,Dn-Y),Vn-=Y*tn}function Wa($,Y,Q){if(ri==="ruhe")return Y===0&&He!==0&&Tt(0,$),(Y===0||Y===4)&&ce(38,Y?.035:.06,$),Y===0&&Q%2===0&&(J(57,.02,$,tn*11,.5),J(62,.014,$,tn*11,.5)),!0;if(ri==="wirbel"){let q=ys;Y===0&&He!==3&&Tt(3,$),Y===0||Y===4||q>.5&&(Y===3||Y===6)?ce(36,(Y===0?.18:.11)+.14*q,$):q>.7&&ce(36,.05+.5*(q-.7),$),q>.84&&ce(36,.04+.42*(q-.7),$+tn/2),Le(36+(Y%2?12:0),.04+.05*q,$),q>.25&&(De(.012+.035*q,$),De(.008+.025*q,$+tn/2));let ue=Math.min(3,Math.floor(q*4));if(ue!==Ut||Y===0&&$-Pi>tn*3.5){let ge=ue!==Ut;Ut=ue,Pi=$,J([67,69,70,72][ue],.055+.04*q,$,tn*(ge&&Y?5:7.5),.1),ue===3&&(J(60,.045,$,tn*7.5,.12),J(55,.045,$,tn*7.5,.12))}return!0}if(ri==="stopp")return Y===0&&ce(36,.035,$),!0;if(ri==="finale"){let q=[2,3,0,1][Q],ue=bi[q],ge=1.2,Pe=[.42,0,0,.18,.3,0,.22,.12][Y];return Y===0&&q!==He&&Tt(q,$),Pe&&Math.abs($-_s)>.05&&ce(ue,Pe*ge,$),Y===0&&ce(ue-12,.16*ge,$),Le(ue+(Y%2?12:0),.075*ge,$),Y===0&&(Dt(q,$,tn*2,.1,!0,!0),[ue+12,ue+19,ue+24].forEach(function(lt){J(lt,.04,$,tn*7.6,.08,4)})),!0}return!1}function wo($,Y){let Q=ri;if($!==Q){ri=$,Ut=-1;{let q=$==="aus"?1:.16;q!==Ii&&(Ii=q,Xa())}if($==="finale"&&(Q==="stopp"||Q==="wirbel")){let q=tn*2,ue=Y+2*q;Mr(Y),_e(Y),Dn=0,fi=0,di=!1,Vn=ue,Hi=Math.max(Hi,.8),ps=ue+8*q,Tt(2,Y),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(ge){J(ge[0],ge[1],Y+.015,q*2.3,.045,ge[2])}),ce(41,.42,Y+.015),ce(29,.22,Y+.015),Ms(Y+.015),ce(41,.15,Y+q),Le(41,.07,Y+q),ce(36,.2,Y+1.5*q),Le(36,.08,Y+1.5*q),ce(36,.25,Y+1.75*q),Le(48,.09,Y+1.75*q)}else Mr(Y),($!=="aus"||Q!=="finale")&&_e(Y),Li(Y)}}function To($){let Y=Dn%8,Q=(Dn>>3)%4;if(Y===0&&Q===0&&fi++,ri!=="aus"&&Nn===5&&Wa($,Y,Q)){Dn++;return}let q=Nn===0||Nn===2||Nn===4&&ds>.55,ue=q?0:Q,ge=bi[ue],Pe=Hi,lt=1-.7*Is;if(Y===0&&ue!==He&&Tt(ue,$),Nn===0)Y===0&&ce(38,.04,$);else if(Nn===1)Y===0&&(ce(ge,.07+.1*Pe,$),J(ge+12,.023+.016*Ct,$,tn*7,.3)),Pe>.12&&Le(ge+(Y%2?12:0),.02+.035*Pe,$);else if(Nn===2){let tt=f(R.ring[0],R.zuend,yr);Y%2===0&&ce(Y%4?45:38,.06+.2*tt,$),Le(38+(Y%2?12:0),.03+.05*tt,$),Y===0&&J(57,.04+.03*tt,$,tn*7,.2)}else if(Nn===3)Y===0?ce(ge,.16+.1*Pe,$):Y===4&&ce(ge,.07+.06*Pe,$),Le(ge+(Y%2?12:0),.03+.04*Pe,$),Y===0&&Ci>=[1,3,5,7][Q]&&Dt(Q,$,tn*2,.05+.03*Pe+.004*Ci,Ci>=7);else if(Nn===4){let tt=ds;if(Mn<.5){Y===0||Y===4||tt>.5&&(Y===3||Y===6)?ce(ge,(Y===0?.2:.12)+.14*tt,$):tt>.72&&ce(38,.05+.5*(tt-.72),$),tt>.84&&ce(38,.04+.45*(tt-.72),$+tn/2),Le(ge+(Y%2?12:0),.045+.05*tt,$),tt>.3&&(De(.012+.035*tt,$),De(.008+.025*tt,$+tn/2));let Yt=Math.min(3,Math.floor(tt*4));if(Yt!==Ut||Y===0&&$-Pi>tn*3.5){let Fn=Yt!==Ut;Ut=Yt,Pi=$,J([69,72,74,76][Yt],.06+.04*tt,$,tn*(Fn&&Y?5:7.5),.1),Yt===3&&(J(64,.05,$,tn*7.5,.12),J(57,.05,$,tn*7.5,.12))}}}else{let tt=(.25+.75*Pe)*lt,Yt=[.4,0,0,.16,.28,0,.2,0][Y],Fn=fi===1&&di,Kn=Math.abs($-_s)>.05;Yt&&Kn&&(Is<.6||Y===0)&&ce(ge,Yt*tt,$),Fn&&Y===0&&ce(ge-12,.19*tt,$),Is<.6&&Kn&&Le(ge+(Y%2?12:0),(.03+.05*Pe)*lt,$),Y===0&&(fi%2===1&&Is<.5?Dt(Q,$,tn*2,(.05+.05*Pe)*lt,!0,Fn):J(ge+24,(.035+.02*Pe)*lt,$,tn*7.5,.25)),fi%2===0&&(Y===2||Y===5)&&Is<.6&&Vt(mn[4+Dn*3%6],.03*tt,Math.max(0,$-m.currentTime),2)}Nn!==4&&(Ut=-1),Dn++}function Lc($,Y,Q){if($==="station-wirbel"){ys=+Y||0;return}if($==="station"){c==="s"&&wo(Y,Q);return}if($==="ring"?(J(45,.05,0,3.2,.3),J(52,.04,0,3.2,.3),ce(45,.22)):$==="muendung"&&(Ci=Math.max(Ci,Math.min(8,Y+1))),$==="werk"&&c==="r"&&(ce(38,.45),ce(26,.25),Y===0?(Tt(3),[48,55,64].forEach(q=>J(q,.06,0,3,.1))):(Tt(0),[50,57,62].forEach(q=>J(q,.06,0,3,.1))),ei=He,Yn=1,Si=Q),c==="r"){if($==="zuenden2")Ci=0,Tt(0),ce(38,.45),ce(26,.28),Dt(0,Q+.06,.3,.085,!0),Si=Q;else if($==="muendung"){let q=Y%4;Tt(q),ce(bi[q],Y>=4?.3:.16),Dt(q,Q+.03,.27,Y>=4?.08:.06,Y>=4),Si=Q,Yn=0}else if($==="bruch"){Nn=5,Yn=0,ei=0,jn=0;let q=.7,ue=4*q,ge=Q+.3;Hn=ge+4*ue+2.5;for(let lt=0;lt<4;lt++){let tt=ge+lt*ue;Tt(lt,tt),Dt(lt,tt,q,.1,!0),ce(bi[lt],.42,tt),ce(bi[lt],.2,tt+2*q),ce(bi[lt],.14,tt+3.5*q);for(let Yt=0;Yt<8;Yt++)Le(bi[lt]+(Yt%2?12:0),.05,tt+Yt*q/2)}let Pe=ge+4*ue;Tt(0,Pe),J(74,.11,Pe,3.2),J(62,.08,Pe,3.2),ce(38,.5,Pe),ce(26,.3,Pe),Vt(hi(86),.06,Pe-m.currentTime,4)}}else if($==="zuenden2")Mr(Q),Ci=0,Nn=3,Dn=0,Vn=Q+.03,ce(26,.28),Dt(0,Q+.04,tn*2,.08,!0);else if($==="muendung"){let q=Math.max(Q,Vn);for(;q-tn>Q+.01;)q-=tn;q-cs>tn*.9&&(cs=q,ce(bi[He],.14,q),Le(bi[He]+12,.07,q))}else if($==="bruch"){let q=tn*2,ue=Q+2*q;Mr(Q),Nn=5,Dn=0,fi=0,di=!0,Vn=ue,Hi=Math.max(Hi,.8),ps=ue+8*q,Ut=-1,_e(Q),Mn=0,Re||y.gain.setTargetAtTime(Jt(),Q,.015),Tt(0,Q),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(ge=>J(ge[0],ge[1],Q+.015,q*2.3,.045,ge[2])),ce(38,.3,Q+.015),ce(38,.15,Q+q),Le(38,.07,Q+q),ce(45,.2,Q+1.5*q),Le(45,.08,Q+1.5*q),ce(45,.25,Q+1.75*q),Le(50,.09,Q+1.75*q),dt(.035,Q+.9*q,1.05*q)}else if($==="werk"){let q=tn*2,ue=bi[He]||38,ge=0;for(let Pe=Vn-tn;Pe>Q+.012;Pe-=tn)ge++;Mr(Q),_e(Q);for(let Pe=1;Pe<=ge;Pe++)(Dn-Pe)%32===0&&fi--;Dn=Math.max(0,Dn-ge),Vn=Q+.012,_s=Vn,di=!1,Hi=Math.max(Hi,.6),ps=Q+4*q,[[ue,.05,5.5],[ue+12,.06,5],[ue+19,.05,5],[ue+24,.06,4],[ue+31,.045,3.4],[ue+36,.05,3.2]].forEach(Pe=>J(Pe[0],Pe[1],Q+.012,q*2.1,.04,Pe[2])),ce(ue,.4,Q+.012),ce(ue-12,.2,Q+.012),[[ue+36,.085],[ue+43,.07],[ue+48,.055]].forEach((Pe,lt)=>Vt(hi(Pe[0]),Pe[1],.015+lt*.012,4.2));{let Pe=m.createBufferSource(),lt=m.createBiquadFilter(),tt=m.createGain();Pe.buffer=Xn(1.3,1.8),lt.type="highpass",lt.frequency.value=2600,lt.Q.value=.5,tt.gain.setValueAtTime(1e-4,Q),tt.gain.exponentialRampToValueAtTime(.055,Q+.03),tt.gain.exponentialRampToValueAtTime(1e-4,Q+1.2),Pe.connect(lt),lt.connect(tt),tt.connect(y),tt.connect(P),Pe.start(Q)}}}function Xa(){if(!m)return;let $=m.currentTime,Y=[.17,.13,.1*ke,.085*ke,.07*ke];W.forEach((Q,q)=>{Q.g.gain.setTargetAtTime(Y[q]*Ii,$,1.4)}),x.frequency.setTargetAtTime(230+2500*Math.pow(ke,1.4),$,1)}function _l(){if(ne||!m&&!qn())return!1;if(m.state==="suspended"&&m.resume(),!j){j=!0,y.gain.setTargetAtTime(Jt(),m.currentTime,.9),Xa();try{sessionStorage.setItem("lw-ton","an")}catch{}}return c==="s"&&!$n&&($n=setInterval(function(){j&&!ne&&!Re&&!document.hidden&&m.state==="running"&&Hr>=0&&Ga(m.currentTime)},90)),!0}return{start:_l,laeuft:()=>j&&!ne,aus:()=>ne,voraus:()=>m&&c==="s"?+(Vn-m.currentTime).toFixed(3):null,schalte(){ne=!ne;try{sessionStorage.setItem("lw-ton",ne?"aus":"an")}catch{}return ne?(m&&y.gain.setTargetAtTime(0,m.currentTime,.15),j=!1):_l(),!ne},takt($,Y,Q,q,ue){if(!j||ne)return;let ge=m.currentTime;Math.abs((ue||0)-Ke)>.02&&(Ke=ue||0,Re||y.gain.setTargetAtTime(Jt(),ge,2.2));let Pe=q?(.35+.65*f(te+.005,.62,Y))*(1-.72*f(.84,.97,Y)):0;Math.abs(Pe-ke)>.02&&(ke=Pe,Xa());let lt=Math.min(1,Math.abs(Q)*9);K.gain.setTargetAtTime(lt*.16,ge,.12),V.frequency.setTargetAtTime(350+lt*1500,ge,.2),ln&&Zt($,Y,Q,q,ge,lt);{let tt=Y>=R.eng[0]&&Y<R.zuend?Math.floor((Y-R.eng[0])/(R.zuend-R.eng[0])*6):-1;tt>gn&&tt>=0&&Q>0&&(Vt([587.33,698.46,783.99,880,1046.5,1174.66][tt],.03+.006*tt,0,1.3),ln&&ce(tt%2?45:38,.1+.035*tt)),gn=tt}if(Ye+=$,!ln&&Ye>13&&(Ye=0,He=(He+1)%ft.length,W.forEach((tt,Yt)=>tt.os.forEach(Fn=>Fn.frequency.setTargetAtTime(ft[He][Yt],ge,1.3)))),xt-=$*(1+lt*2),xt<=0){xt=((q?.7:1.8)+Math.random()*(q?1.9:3.2))*(1+2.5*Ke);let tt=q?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Vt(mn[tt]*(He===1&&!ln?.943874:1),(q?.05:.035)*(1-.5*Ke),0,3)}},ereignis($,Y){if(!j||ne)return;let Q=m.currentTime;if(ln&&Lc($,Y,Q),$==="bruch"){let q=m.createOscillator(),ue=m.createGain();q.type="sine",q.frequency.setValueAtTime(96,Q),q.frequency.exponentialRampToValueAtTime(30,Q+1.5);let ge=c==="s"?.6:1;ue.gain.setValueAtTime(.9*ge,Q),ue.gain.exponentialRampToValueAtTime(1e-4,Q+2),q.connect(ue),ue.connect(y),q.start(Q),q.stop(Q+2.1);let Pe=m.createBufferSource(),lt=m.createBiquadFilter(),tt=m.createGain();Pe.buffer=Xn(1.6,1.5),lt.type="lowpass",lt.frequency.setValueAtTime(8e3,Q),lt.frequency.exponentialRampToValueAtTime(160,Q+1.4),tt.gain.value=.4*ge,Pe.connect(lt),lt.connect(tt),tt.connect(y),tt.connect(P),Pe.start(Q),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Yt,Fn)=>Vt(Yt,.11*(ge<1?.7:1),.03+Fn*.07,4.5)),ke=.5,Xa()}else if($==="werk"&&c!=="s"){let q=m.createOscillator(),ue=m.createGain();q.type="sine",q.frequency.setValueAtTime(110,Q),q.frequency.exponentialRampToValueAtTime(41,Q+1.2),ue.gain.setValueAtTime(.55,Q),ue.gain.exponentialRampToValueAtTime(1e-4,Q+1.6),q.connect(ue),ue.connect(y),q.start(Q),q.stop(Q+1.7);let ge=m.createBufferSource(),Pe=m.createBiquadFilter(),lt=m.createGain();ge.buffer=Xn(1.3,1.8),Pe.type="lowpass",Pe.frequency.setValueAtTime(400,Q),Pe.frequency.exponentialRampToValueAtTime(5200,Q+.5),lt.gain.value=.16,ge.connect(Pe),Pe.connect(lt),lt.connect(y),lt.connect(P),ge.start(Q),(c==="s"?Y?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:Y?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((tt,Yt)=>Vt(tt,.1-Yt*.012,.04+Yt*.09,4.2))}else if($==="ring"){Vt(1174.66,.075,0,3.6),Vt(2349.32,.04,.02,3),Vt(1760,.035,.09,3.2);let q=m.createBufferSource(),ue=m.createBiquadFilter(),ge=m.createGain();q.buffer=Xn(1.1,1.6),ue.type="bandpass",ue.Q.value=1.1,ue.frequency.value=1500,ge.gain.setValueAtTime(1e-4,Q),ge.gain.exponentialRampToValueAtTime(.04,Q+.12),ge.gain.exponentialRampToValueAtTime(1e-4,Q+1),q.connect(ue),ue.connect(ge),ge.connect(y),ge.connect(P),q.start(Q)}else if($==="enger")Vt(587.33,.03,.1,2);else if($==="zuenden2"){let q=m.createOscillator(),ue=m.createOscillator(),ge=m.createGain();q.type="sine",ue.type="sine",q.frequency.value=65.41,ue.frequency.value=130.81;let Pe=m.createGain();Pe.gain.value=.3,ue.connect(Pe),Pe.connect(ge),ge.gain.setValueAtTime(1e-4,Q),ge.gain.exponentialRampToValueAtTime(.4,Q+.02),ge.gain.exponentialRampToValueAtTime(1e-4,Q+1.4),q.connect(ge),ge.connect(y),ge.connect(P),q.start(Q),ue.start(Q),q.stop(Q+1.5),ue.stop(Q+1.5);let lt=m.createBufferSource(),tt=m.createBiquadFilter(),Yt=m.createGain();lt.buffer=Xn(.7,3),tt.type="lowpass",tt.frequency.value=1500,tt.Q.value=.5,Yt.gain.value=.13,lt.connect(tt),tt.connect(Yt),Yt.connect(y),Yt.connect(P),lt.start(Q),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Fn,Kn)=>Vt(Fn[0],Fn[1],.02+Kn*.045,4.2))}else if($==="muendung"){let q=mn[2+Y%8];Vt(q,.05,0,3.4),Vt(q*1.5,.018,.06,2.6);let ue=m.createOscillator(),ge=m.createGain();ue.type="sine",ue.frequency.value=q/4,ge.gain.setValueAtTime(1e-4,Q),ge.gain.exponentialRampToValueAtTime(.07,Q+.12),ge.gain.exponentialRampToValueAtTime(1e-4,Q+1.6),ue.connect(ge),ge.connect(y),ue.start(Q),ue.stop(Q+1.7)}else if($==="zuenden")Vt(1174.66,.11,0,3.6),Vt(2349.32,.035,.015,2.2),Vt(1760,.045,.11,3.2);else if($==="welle")Vt(mn[5+Math.floor(Math.random()*6)],.08,0,2.6);else if($==="tipp")Vt(mn[4+Y%9],.016,0,.8);else if($==="funke")Vt(1174.66,.09,0,3),Vt(1760,.06,.12,3.4);else if($==="feld")Vt(1174.66,.045,0,2.6),Vt(1760,.03,.12,2.8);else if($==="bahn")Vt(mn[2+Y%7],.04,0,2.2);else if($==="idee")Ct=d(Y,0,1);else if($==="wunsch"){let q=Et[Math.min(Et.length-1,Math.floor(Ct*Et.length))];vi(q,.13),Vt(q*1.5,.04,.07,2.2)}},ducke($){Re=$,m&&j&&y.gain.setTargetAtTime(Jt(),m.currentTime,$?c==="s"?.7:.25:.8)},pegel(){if(!O)return 0;let $=new Float32Array(O.fftSize);O.getFloatTimeDomainData($);let Y=0;for(let Q=0;Q<$.length;Q++)Y+=$[Q]*$[Q];return Math.sqrt(Y/$.length)},zustand(){return m?m.state:"keiner"},leiser(){return Ke},stille($){Math.abs($-Ge)<.01||(Ge=$,m&&j&&!Re&&y.gain.setTargetAtTime(Jt(),m.currentTime,.6))},stilleWert(){return Ge}}})(r);function Oi(c){let m=c.length,y=[];for(let x=0;x<m;x++){let P=c[Math.max(0,x-1)],O=c[Math.min(m-1,x+1)],W=(O[1]-P[1])/(O[0]-P[0]);if(x>0&&x<m-1){let K=(c[x][1]-P[1])/(c[x][0]-P[0]),V=(O[1]-c[x][1])/(O[0]-c[x][0]);W=K*V<=0?0:Math.sign(K)*Math.min(Math.abs(W),3*Math.abs(K),3*Math.abs(V))}y.push(W)}return function(x){let P=0;for(;P<m-2&&x>c[P+1][0];)P++;let O=c[P],W=c[P+1],K=W[0]-O[0],V=d((x-O[0])/K,0,1),ne=V*V,j=ne*V;return(2*j-3*ne+1)*O[1]+(j-2*ne+V)*K*y[P]+(-2*j+3*ne)*W[1]+(j-ne)*K*y[P+1]}}let qs=1.35,Ur=.25,sr=[5,5],La=null,Ns=null,Da=null,Zs=null,xo=null,Hm=null,Vm=null,Gm=null,Wm=null,ll=45,qv=112;function Zv(){let c=Ae.aspect,m=Math.tan(ll*Math.PI/360),y=c<.8;sr=Ve.map(Ye=>Math.max(Ye.b/((y?.94:.7)*2*m*c),Ye.h/(.62*2*m)));let[x,P]=Ve,O=sr,W=$t,K=Kt,V=R,ne=y?1.25:1;Ns=Oi([[0,ve],[V.auftakt,ve+.1],[V.ideen[0],Be],[.106,Be+(At-Be)*.205],[.13,Be+(At-Be)*.494],[.152,Be+(At-Be)*.759],[V.ideen[1],At],[V.zuend,$e],[V.schuss,$e+I],[V.loesungen,$e+I+.55],[V.linie,yt(b-1)+.35],[.32,-2.3],[.347,-1.15],[V.eintritt,it-.05],[V.bruch,0],[.378,3.4],[.392,5.2],[V.faecher,7.6],[V.lenken[0],X],[V.lenken[1],Mt],[V.bahnen,Mt+2.2],[.62,x.oben_s-2.8],[V.werk1[0],x.oben_s],[V.werk1[1],x.unten_s+.4],[V.werk1[2],x.unten_s+1.3],[V.andere,x.unten_s+4.8],[.762,P.oben_s-3.85],[V.werk2[0],P.oben_s],[V.werk2[1],P.unten_s+.4],[V.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,K-2.5],[V.schluss,K],[.945,K+1.5],[1,K+3]]);let j=y?.74:1,Re=[[0,.05,4.4],[V.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[V.ideen[1],.03,6.4],[.1815,-.02,5.95],[V.zuend,-.06,5],[V.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ye=>[Ye[0],Ns(Ye[0])-Ye[1]*2*Ye[2]*j*m,Ye[2]*j]),Ke=Ye=>[Ye,Ns(Ye)-qs];La=Oi(Re.map(Ye=>[Ye[0],Ye[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Ke(.408),Ke(V.faecher),Ke(V.lenken[0]),Ke(V.lenken[1]),Ke(V.bahnen),Ke(.62),[.638,x.s-2.9],[V.werk1[1],x.s-.12],[V.werk1[2],x.s+.45],Ke(V.andere),Ke(.762),[.779,P.s-3],[V.werk2[1],P.s-.12],[V.werk2[2],P.s+.45],Ke(.875),[.915,K-3.2],[.935,K-.1],[1,K]]));let ke=y?(6*vt+1.6)/(2*m*c):Math.max(d(innerHeight/(224*m)*.93,6.4,9.2),4.9/(m*c)),He=6.2;qv=y?0:112,Da=Oi(Re.map(Ye=>[Ye[1],Ye[2]]).concat([[-3.3,6.3*j],[-1.6,(y?5.3:6)*ne],[-.4,(y?5.35:5.45)*ne],[1.5,5.6*ne],[4.2,ke*.94],[6.5,ke],[x.s-6.2,ke],[x.s-1.6,O[0]],[x.s+.8,O[0]],[x.s+5.5,ke],[P.s-6.5,ke],[P.s-1.6,O[1]],[P.s+.8,O[1]]].concat(We?[[P.s+5.5,ke],[W-14,ke]]:[]).concat([[W-2,He],[W,He]]))),Zs=Oi([[ve-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[W,0]]),xo=Oi([[ve-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[x.s-5.5,.5],[x.s-1.2,0],[x.s+.8,0],[x.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[W-6,.5],[W-1,0],[W,0]]),Hm=Oi([[ve-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[x.s-5.5,1.5],[x.s-1.2,0],[x.s+.8,0],[x.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[W-6,1.5],[W-1,0],[W,0]]),ju=H0(),Vm=Oi([[ve-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Je],[W,Je]]),Gm=Oi([[ve-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Je],[W,Je]]),Wm=Oi([[ve-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[x.s-4,.42],[x.s-1.2,.24],[x.s+.8,.24],[x.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[W-3,.4],[W-.5,.17],[W,.17]]),Ur=.04*2*4.5*j*m*c,me.uRadK.value=y?.85:1,Rs(y),ox()}let vs=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let m=c.hasAttribute("data-lw-st3"),y=c.getAttribute(m?"data-lw-st3":"data-lw-st").split(","),x=P=>m?st+P*je:Sn(P);return{el:c,von:x(+y[0]),bis:x(+y[1]),vonP:+y[0],d3:m,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(P=>({el:P,ab:x(+P.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),Xm=vs.find(c=>c.ort==="anfrage"),Fu=Xm?Xm.vonP:.935;function qm(c){let m=vs.length?vs[0].ort:"";return vs.forEach(y=>{y.ort&&c>=y.von-.004&&(m=y.ort)}),m}l&&vs.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Zm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Nu=e.querySelector(".lw-weg"),cl=0;function Ym(){return cl||(cl=Math.max(1,(Nu?Nu.offsetHeight:i.scrollHeight)-innerHeight)),cl}window.addEventListener("resize",function(){cl=0}),window.addEventListener("load",function(){cl=0});let pc=1,Yv=0;function Kv(){if(pc>vs.length||Yv++%3)return;let c=pc>1?vs[pc-1]:null,m=vs[pc]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),m&&!(m.sicht>0)&&(m.el.style.visibility="visible",m.el.style.opacity=".012"),pc++}let Km=-9,$m=-9,Jm=0;function $v(c,m){let y=innerHeight;Math.abs(c-Km)<1e-6&&Math.abs(m-$m)<.004&&y===Jm||(Km=c,$m=m,Jm=y,vs.forEach((x,P)=>{let O=x.dv||(x.dv=1/Id(Ee(x.von))),W=x.db||(x.db=1/Id(Ee(x.bis))),K=x.von<=0?1:f(x.von-.004*O,x.von+.012*O,c),V=x.bis>=qt-1e-6?1:1-f(x.bis-.012*W,x.bis+.004*W,c),ne=Math.min(K,V);if(ne<=0&&x.sicht===0&&!(x.bleibt&&c>x.bis&&c<x.bis+.06))return;let j=ne;if(x.bleibt){let Ke=1-f(x.bis+.03*W,x.bis+.044*W,c),ke=Math.min(K,Ke);j=Math.max(ne,ke);let He=j>.001?ne/j:0;x.el.style.setProperty("--lw-rest",He.toFixed(3)),x.el.style.setProperty("--lw-glanz",d((ke-ne)*1.4,0,1).toFixed(3))}if(x.sicht=j,x.el.style.opacity=j.toFixed(3),l){let Ke=j>.001;Ke!==x.daV&&(x.daV=Ke,x.el.style.visibility=Ke?"":"hidden")}let Re=P===0?-f(0,R.auftakt*1.12,c)*.12*y:(V-K)*.07*y+((x.von+x.bis)/2-c)*60;x.el.style.transform="translate3d("+(x.ort==="anfrage"?0:-m*9).toFixed(1)+"px,"+Re.toFixed(1)+"px,0)",x.el.classList.toggle("lw-da",ne>.6),x.spaet.forEach(Ke=>{Ke.el.style.opacity=(f(Ke.ab,Ke.ab+.014/Id(Ee(Ke.ab)),c)*(x.bleibt&&j>.001?ne/j:1)).toFixed(3)})}),Zm.forEach(x=>{let P=_t(x.getAttribute("data-lw-sprung"));x.setAttribute("aria-current",Math.abs(c-P)<.06?"true":"false")}))}function Bu(c,m){window.scrollTo({top:o0(c)*Ym(),behavior:m?"auto":"smooth"})}vs.forEach((c,m)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Bu(m===0?0:(c.von+c.bis)/2,!0)})}),Zm.forEach(c=>{c.addEventListener("click",function(){Bu(_t(c.getAttribute("data-lw-sprung")))})});let Qm=document.querySelector("#menue [data-kontakt]");Qm&&Qm.addEventListener("click",function(c){c.preventDefault(),Bu(qt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let m=qm(Math.max(0,xs));m==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(m="linie"),c.href=c.getAttribute("href").split("#")[0]+(m&&m!=="anfang"?"#zu="+m:"")})});let mc=e.querySelector(".lw-weiter"),Sd=mc?mc.querySelector("span"):null,jm=performance.now(),Ed=!1,wd=0,dS=e.querySelector(".lw-start"),Fr=null;function Ua(){let c=kt.laeuft();i.classList.toggle("lw-ton-an",c),Fr&&(Fr.setAttribute("aria-pressed",c?"true":"false"),Fr.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Fr.title=c?"Musik aus":"Musik an")}function Td(){i.classList.add("lw-gewaehlt"),wd=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Fr=document.createElement("button"),Fr.type="button",Fr.className="rund lw-ton",Fr.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Fr,c.firstChild),Fr.addEventListener("click",function(){kt.laeuft()||kt.aus()?kt.schalte():kt.start(),Ua(),Td()}));let m=e.querySelector("[data-lw-los]"),y=e.querySelector("[data-lw-leise]");m&&m.addEventListener("click",function(){kt.aus()?kt.schalte():kt.start(),Ua(),Td(),kt.ereignis("funke"),me.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),y&&y.addEventListener("click",function(){kt.aus()||kt.schalte(),Ua(),Td()});let x="";try{x=sessionStorage.getItem("lw-ton")||""}catch{}if(x&&i.classList.add("lw-gewaehlt"),x==="an"){kt.start();let P=function(){kt.start(),Ua(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}Ua()})();let Ad=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ji=e.querySelector(".lw-live"),Rd=Ji?Ji.querySelector("iframe"):null,Jv=Ji?Ji.querySelector("[data-lw-live-name]"):null,Qv=Ji?Ji.querySelector("[data-lw-live-neu]"):null,rr=!1;function e0(c){let m=Ve[c],y=Ad[c];if(!Ji||rr)return;let x=y.getBoundingClientRect();Ji.style.setProperty("--x",x.left+"px"),Ji.style.setProperty("--y",x.top+"px"),Ji.style.setProperty("--w",x.width+"px"),Ji.style.setProperty("--h",x.height+"px"),Jv.textContent=m.name,Qv.href=m.url.split("?")[0],Rd.title="Website "+m.name,Rd.src=m.url,Ji.hidden=!1,Ji.offsetWidth,Ji.classList.add("lw-auf"),i.classList.add("lw-fest"),rr=!0,kt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+m.name);let P=Ji.querySelector("[data-lw-live-zu]");P&&P.focus()}function zu(c){if(rr){if(rr=!1,Ji.classList.remove("lw-auf"),i.classList.remove("lw-fest"),kt.ducke(!1),setTimeout(function(){rr||(Ji.hidden=!0,Rd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Qd.getDelta(),wd=performance.now()+7e3}}if(Ad.forEach((c,m)=>{c.addEventListener("click",function(){kt.start(),Ua(),e0(m)})}),Ji){let c=Ji.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){zu(!1)})}window.addEventListener("popstate",function(){zu(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&rr&&zu(!1)});let Fa=e.querySelector("form"),ul=0,jv=0;function ex(){if(!Fa)return;let c=y=>{let x=Fa.querySelector('[name="'+y+'"]');return x&&x.value.trim()?1:0},m=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");m>ul&&kt.ereignis("feld"),ul=m,Fa.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Fa&&(Fa.addEventListener("input",function(){me.uPuls.value=Math.min(1,me.uPuls.value+.5),kt.ereignis("tipp",jv++),ex()}),Fa.addEventListener("focusin",function(){me.uPuls.value=Math.max(me.uPuls.value,.6),kt.start(),Ua()}));let Cd=!1,Na=0,xs=0,Ou=0,gc=0,Pn=-1,vc=0,ki=0,Ba=0,za=0,Nr=0,ia=0,Oa=!1,ar=null,t0=0,_o=0,ka=0,xc=0;window.addEventListener("wheel",function(c){!rr&&c.deltaX&&(ka=d(ka+c.deltaX*.0018,-1,1)),!rr&&Pn>.985&&c.deltaY&&(Br=d(Br+c.deltaY*.0011,0,1))},{passive:!0});let Br=0,ku=null;window.addEventListener("touchstart",function(c){ku=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(ku===null||!c.touches[0]||Pn<.985)return;let m=c.touches[0].clientY;Br=d(Br+(ku-m)*.0025,0,1),ku=m},{passive:!0}),document.addEventListener("keydown",function(c){Pn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Br=d(Br+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Br=d(Br-.15,0,1)))}),document.addEventListener("keydown",function(c){rr||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?ka=d(ka-.55,-1,1):c.key==="ArrowRight"&&(ka=d(ka+.55,-1,1)))});let n0=1960,i0=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],tx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],s0=c=>m=>{let y=0;for(;y<c.length-2&&m>c[y+1][0];)y++;let x=c[y],P=c[y+1];return x[1]+(P[1]-x[1])*f(x[0],P[0],m)},Hu=oe?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Pd=s0((c=>{if(!Hu)return c;let m=c.findIndex(y=>y[0]>=Hu[0][0]);return c.slice(0,m).concat(Hu,c.slice(m))})(l?tx:i0)),vr={r:n0/1400},sa=4e3,zr=new Float64Array(sa+1);{let c=1/sa,m=P=>{let O=0,W=P(0);for(let K=1;K<=sa;K++){let V=P(K*c);O+=(W+V)*c/2,W=V}return O};vr.f=1+(vr.r-1)/m(s0(i0));let y=0,x=Pd(0);for(let P=1;P<=sa;P++){let O=Pd(P*c);y+=(x+O)*c/2,x=O,zr[P]=y}if(l||Hu||je){vr.r=1+(vr.f-1)*y;let P=(vr.r+je)*1400-n0;if(Nu&&P>.5){let O=document.createElement("div");O.style.height=P.toFixed(1)+"vh",Nu.appendChild(O),cl=0}}for(let P=0;P<=sa;P++)zr[P]=P*c+(vr.f-1)*zr[P]}function Id(c){return 1+(vr.f-1)*Pd(c)}function r0(c){let m=d(c,0,1)*sa,y=Math.min(sa-1,Math.floor(m));return zr[y]+(zr[y+1]-zr[y])*(m-y)}function a0(c){c=d(c,0,vr.r);let m=0,y=sa;for(;y-m>1;){let x=m+y>>1;zr[x]<=c?m=x:y=x}return d((m+(c-zr[m])/Math.max(1e-12,zr[y]-zr[m]))/sa,0,1)}function o0(c){return c=d(c,0,qt),d((r0(Ee(c))+(c>st?Math.min(c-st,je):0))/(vr.r+je),0,1)}function nx(c){let m=d(c,0,1)*(vr.r+je),y=r0(st);return m<=y?a0(m):m<=y+je?st+(m-y):a0(m-je)+je}function l0(c){return o0(Sn(c))}function Vu(){Na=ar!==null?ar:nx(d((window.scrollY||i.scrollTop)/Ym(),0,1)),gc=Ee(Na)}window.addEventListener("scroll",function(){Vu(),jm=performance.now(),(window.scrollY||0)>30&&(Ed=!0,gc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let ra=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let m=c.clientX/innerWidth*2-1,y=c.clientY/innerHeight*2-1;if(t0+=Math.hypot(m-Ba,y-za),Ba=m,za=y,Oa=!0,Cd=c.pointerType==="mouse",ra&&c.pointerType==="mouse"){ra.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",ra.classList.add("lw-an");let x=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ra.classList.toggle("lw-tauchen",!!(x&&x.hasAttribute("data-lw-tauch"))),ra.classList.toggle("lw-klick",!!(x&&!x.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Oa=!1,ra&&ra.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Oa=!1)});let Gu=new yu,mS=h(),xr=h(),c0=new lr,hl=h();function ix(c,m,y){return Gu.setFromCamera({x:c,y:-m},Ae),Ae.getWorldDirection(xr),c0.setFromNormalAndCoplanarPoint(xr,hl),Gu.ray.intersectPlane(c0,y)}window.addEventListener("pointerdown",function(c){if(rr)return;let m=c.target;if(m&&m.closest&&m.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let y=ix(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());y&&(me.uWelle1.value.set(y.x,y.y,y.z,me.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!kt.aus()&&(kt.start(),Ua()),kt.ereignis("welle"))});let u0=e.querySelector(".lw-buehne"),Bs={w:0,h:0,pr:0,sch:0};function Ld(){let c=u0.clientWidth||innerWidth,m=u0.clientHeight||innerHeight,y=c/m,x=E.getPixelRatio(),P=m;l&&Bs.w===c&&Bs.pr===x&&Bs.sch===Ne&&Math.abs(m-Bs.h)<Bs.h*.22&&(P=Bs.h),(Bs.w!==c||Bs.h!==P||Bs.pr!==x||Bs.sch!==Ne)&&(Bs.w=c,Bs.h=P,Bs.pr=x,Bs.sch=Ne,E.setSize(c,P,!1),nn.setPixelRatio(x),nn.setSize(c,P),ta.setSize(Math.max(2,Math.round(c*x*(l?.5:.75))),Math.max(2,Math.round(P*x*(l?.5:.75))))),A.uniforms.uAufl.value.set(c*x,P*x),Ae.aspect=y,ll=y>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/y)*180/Math.PI,45,92),Ae.fov=ll,Ae.updateProjectionMatrix();let O=P*x;me.uSeit.value=y,me.uTanH.value=Math.tan(ll*Math.PI/360),me.uBildPx.value=O,me.leereGroesse.value=O*.012,me.staubGroesse.value=O*.014,me.ideenGroesse.value=O*.028,me.flussGroesse.value=O*.01,Zv(),Pn=-1,fl.forEach(W=>{W.breit=0}),typeof xl<"u"&&xl&&xl.groesse&&xl.groesse(y)}let h0=e.querySelector(".lw-schilder"),fl=[],_c=h();function yc(c,m){let y=document.createElement("span");y.className="lw-schild"+(m?" "+m:""),y.innerHTML=c,h0&&h0.appendChild(y);let x={el:y,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,O,W){let K=d(P||0,0,1),V=1;if(x.k=1,K>.004){_c.copy(x.ort).applyMatrix4(Ae.matrixWorldInverse);let ne=-_c.z;if(ne<.3)K=0;else{K*=f(x.nah*.5,x.nah,ne)*(1-f(x.fern*.7,x.fern,ne)),V=x.fest?1:d(5.5/ne,x.kMin||.55,x.kMax||1.3),x.zug&&(V*=1-.3*x.zug),x.k=V,_c.applyMatrix4(Ae.projectionMatrix),x.breit||(x.breit=Math.max(y.offsetWidth,x.platz?x.platz.offsetWidth:0)||1);let j=x.breit*V/2;x.x=x.randX?x.randX>0?innerWidth-16-j:16+j:d((_c.x*.5+.5)*innerWidth+(O||0)+x.seite*(j+x.luft),j+10,innerWidth-j-10),x.y=(-_c.y*.5+.5)*innerHeight+(W||0)+x.hoch,K*=f(l?112:64,l?150:104,x.y)}}if(K<=.004){x.da&&(x.da=!1,y.style.opacity="0",y.style.visibility="hidden");return}x.da||(x.da=!0,y.style.visibility="visible"),y.style.opacity=K.toFixed(3),y.style.transform="translate3d("+x.x.toFixed(1)+"px,"+x.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+V.toFixed(3)+")"}};return fl.push(x),x}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){fl.forEach(c=>{c.breit=0})});let Wu=e.querySelector(".lw-satzpunkt"),dl=vs.length?vs[0].el:null,Ai=h(),Mc=h(),gS=h(),rs=h(),yo=0,vS=0,xS=0,_S=0,sx=-1,Mo=0,yS=0,f0=0,d0=0,p0=0,Ha=h(),m0=h(),MS=h(),zs=h(),g0=h(),pl=new yi,v0=new yi;function bS(c,m){if(yo<.3)return-1;let y=-1,x=l?38:26;for(let P=0;P<Fi;P++){let O=ht[P];if(O.sx<-900)continue;let W=Math.hypot(O.sx-c,O.sy-m);W<x&&(x=W,y=P)}return y}let rx=null,SS=6,Xu=-9,Dd=.5,Ud=2.2,qu=-1,x0=0,Fd=!1,_0=0,y0=0,ES=null,ml=-9,Nd=-99,Bd=0,M0=.8,ax=.02,b0=.095,as=0,_r=0,bo=0,Zu=Zi,So=null,Or=-99,zd=-99,Od=null,S0=new yi,E0=new yi,kd=h(),w0=new yi,bc=0,gl=0,Hd=-9,T0=!1,Sc=h(0,-$e,0),Ec=0,wc=0;function A0(c,m){let y=f(ve+.05,ve+.7,c)*(1-f(Be+.9,At-.45,c));return m.set(Math.sin((c-ve)*1.9)*Ur*y,-c,0)}function wS(c,m,y){Gu.setFromCamera({x:c/innerWidth*2-1,y:-(m/innerHeight*2-1)},Ae);let x=Gu.ray;return Math.abs(x.direction.z)<1e-5?null:y.copy(x.direction).multiplyScalar(-x.origin.z/x.direction.z).add(x.origin)}function ox(){ht.forEach(function(c){A0(Be+(At-Be)*c.g,c.heim).add(c.ab)})}let Tc=yc(Se.funke,l?"lw-marke lw-mittig":"lw-marke");l?Tc.hoch=30:(Tc.seite=1,Tc.luft=20),Tc.wo=function(){return Tc.ort.copy(Ai),f(R.funke[0]+.001,R.funke[0]+.012,Pn)*(1-f(R.funke[1]-.01,R.funke[1]+.001,Pn))};function Yu(c,m){let y=yc(c,"lw-wunsch");return y.kMin=.98,l?(y.seite=m?1:-1,y.luft=-22,y.hoch=-19,y.kMax=1):(y.seite=m?1:-1,y.luft=13,y.el.classList.add(m?"lw-nach-rechts":"lw-nach-links")),y}let R0=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',lx=Se.fest.slice(),Ku=[];function cx(){let c=lx.shift();if(!c){let m=Se.versteckt.filter(y=>Ku.indexOf(y)<0);c=m[Math.floor(Math.random()*m.length)]||Se.versteckt[0]}return Ku.push(c),Ku.length>10&&Ku.shift(),c}let ux=[];for(let c=0;c<6;c++){let m=Yu("",!0);m.el.classList.add("lw-versteckt"),m.pt=-1,m.a=0,m.ziel=0,m.rechts=null,m.wo=function(){if(m.pt<0||m.a<.004)return 0;let y=ht[m.pt];m.ort.copy(y.ort);let x=y.sx>=innerWidth/2;return x!==m.rechts&&(m.rechts=x,m.seite=x?1:-1,m.breit=0,l||(m.el.classList.toggle("lw-nach-rechts",x),m.el.classList.toggle("lw-nach-links",!x))),m.a},ux.push(m)}let Qi=ht.map((c,m)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,m)),Vd=(function(){let c=Se.versteckt.slice();for(let m=c.length-1;m>0;m--){let y=Math.floor(_()*(m+1)),x=c[m];c[m]=c[y],c[y]=x}return Se.fest.concat(c).map(function(m){let y=Yu(R0(m),!0);y.el.classList.add("lw-versteckt"),y.text=m,y.id=null,y.hoch0=y.hoch;let x=null;return y.wo=function(){let P=y.id;return!P||P.lbl<.004?(x=null,y.zug=0,0):(y.ort.copy(P.ort),x===null&&(x=P.sx>=Cs||P.sx<-900,y.seite=l?0:x?1:-1,y.breit=0,l||(y.el.classList.toggle("lw-nach-rechts",x),y.el.classList.toggle("lw-nach-links",!x)),y.el.classList.remove("lw-plopp"),y.el.offsetWidth,y.el.classList.add("lw-plopp")),y.hoch=y.hoch0+(P.schieb||0),y.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(Ys-8,Ys-34,P.sy+y.hoch+12))},y})})(),$u=()=>Vd.find(c=>!c.id)||Vd.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Vd.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,m)=>(c.id.seit||0)-(m.id.seit||0))[0];function hx(c){if(c.schild)return!0;let m=$u();return m?(m.id&&(m.id.schild=null,m.id.spruch=null),m.id=c,c.schild=m,c.spruch=m.text,!0):!1}ht.forEach(function(c){if(!c.text)return;let m=Yu(c.text,c.ab.x>0);if(!c.versteckt){m.wo=function(){return m.ort.copy(c.ort),c.sicht};return}m.el.classList.add("lw-versteckt");let y=null,x=!1;m.wo=function(){if(c.sicht<.004)return x=!1,0;x||(x=!0,m.el.innerHTML=R0(cx()),m.breit=0),m.ort.copy(c.ort);let P=c.sx>=innerWidth/2;return P!==y&&(y=P,m.seite=P?1:-1,m.breit=0,l||(m.el.classList.toggle("lw-nach-rechts",P),m.el.classList.toggle("lw-nach-links",!P))),c.sicht}});let Cs=0,aa=0,Gd=vs.find(c=>c.ort==="ideen")||null,C0=Gd?Gd.el.querySelector("h2"):null,Ys=600,fx=["funke","linie","loesungen"].map(c=>vs.find(m=>m.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function dx(){let c=C0?C0.getBoundingClientRect().top-(Gd.sicht<.5?innerHeight*.075:0):innerHeight*.74;fx.forEach(m=>{m.s.sicht>.03&&(c=Math.min(c,m.h2.getBoundingClientRect().top))}),Ys=c}function Wd(c,m){let y=innerWidth,x=innerHeight;if(c.sx<-900)return!1;let P=c.schild||$u(),O=(P&&(P.breit||P.el.offsetWidth)||230)*d(5.5/Math.max(.5,me.uFokus.value-c.nah),.98,1.3);if(l)return(m?c.vz<.3||c.nah<.35||c.sy<172||c.sy>Ys-60:c.vz<.1||c.sy<120||c.sy>Ys-26)?!1:!(Math.abs(c.sy-19-aa)<32&&Math.abs(d(c.sx,O/2+10,y-O/2-10)-Cs)<O/2+22);if(m){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(x*.69,Ys-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>Ys-30||c.sx<8||c.sx>y-8)return!1;let W=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Cs;if((W?y-c.sx:c.sx)<13+O+(m?18:0))return!1;let K=W?c.sx:c.sx-13-O,V=W?c.sx+13+O:c.sx;return!(Math.abs(c.sy-aa)<34&&Cs>K-26&&Cs<V+26)}function px(c){let m=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=Ys-26&&c.sx>20&&c.sx<m-20;if(c.sy<80||c.sy>Ys-30||c.sx<8||c.sx>m-8)return!1;let y=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?m-c.sx:c.sx)>=13+y*.9}let P0=new yi,Xd=h(),I0=h(),Ac=h();function mx(c){let m=Mo;if(m<.05)return 1.5;I0.set(zs.x/m,zs.y/m,0),Xd.copy(c.weit).applyQuaternion(pl);let y=innerHeight/(2*Math.tan(Ae.fov*Math.PI/360)),x=me.uFokus.value,P=Math.max(.01,Xd.length()),O=0;for(let W=1;W<=6;W++){let K=W*.25;P0.setFromAxisAngle(I0,m*K),Ac.copy(Xd).applyQuaternion(P0);let V=y/Math.max(1,x-Ac.z),ne=Cs+Ac.x*V,j=aa-Ac.y*V;if(Ac.z/P<.06||j<96||j>Ys-36||ne<40||ne>innerWidth-40)break;O=K}return O}function gx(c){let m=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>Ys-56)return!1;if(l)return!0;let y=c.schild||$u(),x=(y&&(y.breit||y.el.offsetWidth)||230)*1.06,P=c.sx>=Cs;if((P?m-c.sx:c.sx)<13+x+10)return!1;let O=P?c.sx:c.sx-13-x,W=P?c.sx+13+x:c.sx;return!(Math.abs(c.sy-aa)<34&&Cs>O-26&&Cs<W+26)}function vx(c){let m=c.schild||$u(),y=(m&&m.breit||230)*1.1,x=c.sx>=Cs,P=l?d(c.sx,y/2+10,innerWidth-y/2-10)-y/2:x?c.sx:c.sx-15-y,O=P+y+(l?0:15),W=c.sy+(l?-19:0);for(let K=0;K<Qi.length;K++){let V=ht[Qi[K]];if(V===c||!(V.zeigen&&V.t===0||V.lbl>.02)||V.sx<-900)continue;if(Math.abs(V.sy-c.sy)<26&&Math.abs(V.sx-c.sx)<70)return!1;let ne=V.schild;if(!ne)continue;let j=(ne.breit||230)*(ne.k||1)/2,Re=ne.da?ne.x:V.sx+(ne.seite||0)*(j+13),Ke=ne.da?ne.y:V.sy;if(Math.abs(Ke-W)<42&&P<Re+j+16&&O>Re-j-16)return!1}return!0}function L0(c){let m=c.schild;if(!m||c.sx<-900)return 0;let y=(m.breit||230)*(m.k||1)/2,x=(m.seite||0)*(y+(m.luft||13));for(let P=0;P<Qi.length;P++){let O=ht[Qi[P]];if(O===c||!(O.lbl>.03)||!O.schild||!O.schild.da)continue;let W=O.schild,K=W.breit*(W.k||1)/2;for(let V=1;V<=5;V++){let ne=V/6,j=c.sx+(Cs-c.sx)*ne+x,Re=c.sy+(aa-c.sy)*ne+(m.hoch||0);if(Math.abs(j-W.x)<y+K+10&&Math.abs(Re-W.y)<30)return 0}}return 1}mi.forEach(function(c,m){let y=Yu(c.text,c.seite>0),x=yt(m),P=m===0,O=m===b-1;y.el.classList.add("lw-antwort","lw-zufluss"),c.schild=y,l?(y.randX=c.seite,y.hoch=-34,y.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(y.luft=6,y.hoch=2),y.wo=function(){let W=me.uFront.value,K=W-x;return!(Pn>R.zuend)||K<-pe-ee||K>1.6?0:(y.ort.copy(c.p[0]),l?(P?f(-pe+.05,-pe+.3,K):f(-ee-.02,-ee+.08,K))*(1-(O?f(.25,.5,K):f(-.08,.02,K))):f(-pe,-pe+.28,K)*(1-f(.9,1.3,K)))}});let xx=1.9,D0=.14,_x=.96,yx=2.2,U0=.995,qd=c=>U0-b0-c*ax,F0=-9,N0=0;function Mx(c,m,y){let x=Math.tan(Ae.fov*Math.PI/360),P=d(y,ve,it);A0(P,Mc),Ae.getWorldDirection(xr);let O=2*Math.max(.5,rs.copy(Mc).sub(Ae.position).dot(xr))*x/innerHeight,W=1-f(Be+.9,At-.45,P);Mc.x+=Nr*20*O*W*_o,Mc.y-=ia*12*O*W*_o,Ai.copy(Mc),Ri.copy(Ai).project(Ae),Cs=(Ri.x*.5+.5)*innerWidth,aa=(-Ri.y*.5+.5)*innerHeight;let K=jr.material.uniforms,V=1,ne=0,j=2.4,Re=m*.045/R.auftakt,Ke=Math.exp(-Math.pow((Re-.036)/.0055,2));y0<.034&&Re>=.034&&Re<.05&&ki>0&&(kt.ereignis("zuenden"),Xu=wt,Dd=wt*7.31%1),y0=Re,Re<.05?(V=f(.031,.037,Re),ne=0,j=2.4,Wu&&(Wu.style.opacity=(1-f(.016,.025,Re)).toFixed(3)),dl&&(dl.style.setProperty("--lw-weg",f(.004,.026,Re).toFixed(3)),dl.style.setProperty("--lw-fort",f(.002,.012,Re).toFixed(3))),Fd=!1):Fd||(Fd=!0,Wu&&(Wu.style.opacity="0"),dl&&(dl.style.setProperty("--lw-weg","1"),dl.style.setProperty("--lw-fort","1")));let ke=(y-Be)/(At-Be),He=de(m),Ye=He>0&&m<ie;Bd=ke;let xt=!Ye&&m>=ie?Fi:0,ft=0,mn=0,Et=0,Ct=!1;{let sn=d((m-R.ring[0])/(R.ring[1]-R.ring[0]),0,1);bo=1-(1-sn)*(1-sn)*(1-sn)}{let sn=d((m-R.eng[0])/(R.zuend-R.eng[0]),0,1);as=sn*sn*(.55+.45*sn)}if(_r=f(R.zuend-.003,R.zuend+.0015,m),Zu=(Yi+(Zi-Yi)*Math.pow(1-as,1.25))*(.1+.9*bo),Ye){let sn=me.uZug.value*.18/(At-Be),jn=f(.03,.4,Math.abs(me.uZug.value)),Yn=f(.3,1,He)*(1-f(ie-.0035,ie-4e-4,m));yo=f(sl[0],sl[1],ke)*(1-f(sl[2],sl[3],ke));{let Zn=Oa?Ba-f0:0,ye=Oa?za-d0:0;f0=Ba,d0=za;let Ut=Math.abs(Zn)<.4&&Math.abs(ye)<.4?1:0,xi=1-Math.exp(-c*5),Hn=Math.max(c,.008),Si=1-Math.exp(-c*9);Ec+=(Ba-Ec)*Si,wc+=(za-wc)*Si;let Vn=Math.max(Math.abs(Ec),Math.abs(wc)),Dn=Math.hypot(Ec,wc)||1,fi=xx*Math.pow(d((Vn-D0)/(_x-D0),0,1),yx)*_o*(Cd?1:0),ps=(-(Zn/Hn)*1.35*Ut-Ec/Dn*fi-xc*1+(l?.3:.03))*Yn,cs=(-(ye/Hn)*1.35*Ut-wc/Dn*fi-d(ki*22,-.5,.5)*Yn*(1-f(.45,.62,ke)))*Yn;zs.x+=(cs-zs.x)*xi,zs.y+=(ps-zs.y)*xi;{let dn=Math.hypot(zs.x,zs.y);dn>3.4&&zs.multiplyScalar(3.4/dn)}let Pi=Math.hypot(zs.x,zs.y);Pi>1e-5&&(g0.set(zs.x/Pi,zs.y/Pi,0),v0.setFromAxisAngle(g0,Pi*c),pl.premultiply(v0).normalize(),p0+=Pi*c),Mo=Pi}Ae.getWorldDirection(xr),m0.copy(Ae.position).sub(Ai).normalize(),kd.set(0,-y,0),S0.copy(w0).invert().premultiply(Va),w0.copy(Va);let ei=Us;for(let Zn=0;Zn<Fi;Zn++){let ye=ht[Zn],Ut=d((ke-(ye.g-ye.reise))/ye.reise,0,1);Ut>0&&!ye.los&&(ye.flugMit=!!(ye.zeigen&&ye.schild));let xi=Ut>0&&ye.flugMit,Hn=xi?Ut*(.55+.45*Ut):Ut*Ut*(.3+.7*Ut);if(ye.eFlug=Hn,Ut>0&&Ut<1){(ye.eAlt===null||ye.eAlt===void 0)&&(ye.eAlt=Hn,ye.ev=0,ye.bew=0);let dn=(Hn-ye.eAlt)/Math.max(c,.001),di=Math.sign(ye.ev)*f(.05,.25,Math.abs(ye.ev));ye.eAlt=Hn,ye.ev+=(dn-ye.ev)*(1-Math.exp(-c*6)),ye.bew+=(di-ye.bew)*(1-Math.exp(-c*(di*ye.bew>=0&&Math.abs(di)>Math.abs(ye.bew)?7:4.5)))}else ye.eAlt=null,ye.ev=0,ye.bew=0;let Si=f(ye.geb,ye.geb+.26,He);ye.eb=Si;let Vn=.8+.2*Math.sin(wt*(.45+ye.k%.9)+ye.k)+.55*Math.pow(Math.max(0,Math.sin(wt*(.11+ye.k*7.7%.09)+ye.k*3.1)),60),Dn=Si*(1-f(.88,1,Ut)),fi=.024*(1-Hn);if(Ha.copy(ye.heim),!ye.text||ye.versteckt){Ri.copy(Ai).addScaledVector(ye.weit,1+.6*(1-Si)*(1-Si)),Ha.lerp(Ri,yo);let dn=ye.weit.dot(m0),di=dn/Math.max(.01,ye.weit.length());ye.dvz=(ye.dvz||0)+((di-(ye.vz||0))/Math.max(c,.001)-(ye.dvz||0))*(1-Math.exp(-c*4)),ye.vz=di,ye.nah=dn}if(Ut>0){if(ye.los||(ye.los=h().copy(Ha),ye.tVor=Ut,ye.tBew=wt,Ut<.7&&(ye.flugMit||ye.hell>1.2)&&(ye.schweif=Uu())),Ut>ye.tVor+1e-6&&(ye.tBew=wt),xi){let dn=f(0,.4,Ut)*d((Ut-ye.tVor)/Math.max(c,.001)/.25,0,1);dn>.001&&(E0.identity().slerp(S0,dn),ye.los.sub(kd).applyQuaternion(E0).add(kd))}ye.tVor=Ut,Ha.copy(ye.los)}else ye.los=null,ye.flugMit=!1;if((Ut<=0||Ut>=1)&&ye.schweif>=0){let dn=ye.schweif*(hs+1)*2;for(let di=0;di<(hs+1)*2;di++)ei.aa[dn+di]=0;il(ye)}ye.t=Ut;let ps=Math.exp(-Math.max(0,wt-ye.klick)*1.6),cs=d(Ut-sn/ye.reise,0,1);ye.ort.set(Ha.x+Math.sin(wt*.33+ye.k)*fi,Ha.y+Math.sin(wt*.29+ye.k*1.7)*fi,Ha.z).lerp(Ai,Hn);{let dn=xi?cs*(.55+.45*cs):cs*cs*(.3+.7*cs);rs.copy(Ha).lerp(Ai,dn)}if(ye.schweif>=0&&ye.los){let dn=Math.abs(ye.bew||0),di=(ye.bew||0)<0,Tt=(xi?.24:.17)*f(0,.7,dn),J=Dn*f(0,.09,Ut)*(1-f(.8,.97,Ut))*(xi?.62:.2*Math.min(1.5,ye.hell))*f(0,.45,dn),_e=(xi?7.5:4.2)*(l?.8:1);oa.copy(Ai).sub(ye.los).normalize();for(let et=0;et<=hs;et++){let jt=(ye.schweif*(hs+1)+et)*2,$n=et*Tt/hs,_s=di?Math.min(1,Hn+$n):Math.max(0,Hn-$n);Ri.copy(ye.los).lerp(Ai,_s),ei.pos.set([Ri.x,Ri.y,Ri.z,Ri.x,Ri.y,Ri.z],jt*3),ei.tan.set([oa.x,oa.y,oa.z,oa.x,oa.y,oa.z],jt*3),ei.aa[jt]=ei.aa[jt+1]=(di?Hn+$n<1:Hn>$n)?J:0,ei.bb[jt]=ei.bb[jt+1]=_e*(1-.82*et/hs)}Ct=!0}Dn>.05?(Ri.copy(ye.ort).project(Ae),ye.sx=(Ri.x*.5+.5)*innerWidth,ye.sy=(-Ri.y*.5+.5)*innerHeight):ye.sx=-999,ye.hov=ye.lbl,po.set([ye.ort.x,ye.ort.y,ye.ort.z,rs.x,rs.y,rs.z],Zn*6);let Pi=ye.schweif>=0&&Ut>0?f(0,.12,Ut)*f(0,.5,Math.abs(ye.bew||0)):0;cc[Zn*2]=Dn*ye.hell*(Vn+1.3*Hn)*(1+1.4*ye.hov+2.2*ps+(xi?.9:.5)*Pi),cc[Zn*2+1]=Dn*ye.hell*(Ut>0&&Ut<1?1:0)*jn*(ye.schweif>=0?.35:1),mo[Zn*2]=ye.gr*(1+.6*ye.hov+.9*ps+(xi?.35:.15)*Pi),Ir[Zn*2]=Ir[Zn*2+1]=Math.min(1,ye.hov*1.6+(xi?1:0)),ye.sicht=ye.versteckt?ye.hov*Dn:f(ye.auf,ye.auf+.07,ke)*(1-f(.55,.92,Ut)),xt+=f(0,.028,ke-ye.g);{let dn=(ke-ye.g)/.06;dn>0&&dn<1&&(ft+=Math.sin(dn*Math.PI)*(1-dn))}ke>=ye.g&&mn++,Ut>=.94&&Et++}ft=Math.min(ft,1.1),gl+=(ft-gl)*(1-Math.exp(-c*5)),ft=gl;{let Zn=l?2:6,ye=1-Math.exp(-c*7),Ut=ke>M0,xi=innerWidth,Hn=Mo<.5,Si=Hn?1.5:.7;dx(),ke<M0-.02&&ht.forEach(Tt=>{Tt.fin=!1}),Qi.forEach(Tt=>{let J=ht[Tt];J.t>=.985?J.zeigen&&(J.zeigen=!1,J.sperre=wt+2):J.t>0&&J.t<.9&&ki<0&&J.flugMit&&!J.zeigen&&J.schild&&J.schild.id===J?(J.zeigen=!0,J.seit=wt,J.dimm=1):J.zeigen&&J.t===0&&!(Ut&&J.fin?J.sx>0&&J.sx<xi&&J.sy>60&&J.sy<Ys-24&&J.vz>-.3:wt-J.seit<Si?px(J):Wd(J,!1))&&(J.zeigen=!1,J.fin=!1,J.sperre=wt+1.2)}),ke<ml-.02&&(ml=-9);let Vn=-1,Dn=9;for(let Tt=0;Tt<Fi;Tt++){let J=ht[Tt],_e=J.g-J.reise;J.t===0&&_e>ke&&_e<Dn&&(Dn=_e,Vn=Tt)}let fi=(Tt,J)=>L0(ht[J])-L0(ht[Tt])||ht[Tt].seit-ht[J].seit,ps=Tt=>!Qi.some(J=>ht[J].fin&&ht[J].finPlatz===Tt&&(ht[J].zeigen||ht[J].t>0&&ht[J].t<1));if(Ut){let Tt=Qi.filter(J=>{let _e=ht[J];return _e.zeigen&&_e.t===0&&!_e.fin}).sort(fi);for(let J=Tt.length-1;J>=0;J--){let _e=ht[Tt[J]],et=0;for(;et<Zn&&!(ps(et)&&qd(et)>=ke+.003);)et++;let jt=et<Zn?qd(et):ke+.003,$n=Math.min(b0,U0-jt);if($n<.03){_e.zeigen=!1;continue}_e.g=jt+$n,_e.reise=$n,_e.fin=!0,_e.finPlatz=et<Zn?et:-1}}else if(Vn>=0&&!ht[Vn].zeigen&&Dn-ke<.03&&ki>0&&Dn-ml>.055){let Tt=Qi.filter(_e=>ht[_e].t>0&&ht[_e].t<.985&&ht[_e].flugMit&&ht[_e].schild).map(_e=>ht[_e].schild.seite),J=Qi.filter(_e=>{let et=ht[_e];return et.zeigen&&et.t===0&&et.lbl>.5&&wt-et.seit>.9&&(l?!Tt.length:Tt.indexOf(et.schild.seite)<0)}).sort(fi)[0];if(J!==void 0){let _e=ht[Vn],et=ht[J];[_e.g,et.g]=[et.g,_e.g],[_e.reise,et.reise]=[et.reise,_e.reise],et.reise=.17,et.g=Dn+.17,ml=Dn}}let cs=Qi.filter(Tt=>{let J=ht[Tt];return J.zeigen&&J.t===0||J.lbl>.02&&(!l||J.t===0)}).length,Pi=Hn?He<.95?.4:.22:.14,dn=!Ut;if(Ut)for(let Tt=0;Tt<Zn;Tt++)ps(Tt)&&qd(Tt)>=ke+.03&&(dn=!0);let di=Ut&&!dn&&cs<2;if(di&&(dn=!0),cs<Zn&&dn&&He>.2&&wt-Hd>Pi){let Tt=Qi.filter(J=>{let _e=ht[J];return!_e.zeigen&&_e.t===0&&_e.eb>.55&&!(_e.sperre>wt)&&(Ut&&!di||_e.g-_e.reise-ke>(di?.015:.035))&&(Hn?Wd(_e,!0):gx(_e)&&(_e.dauer=mx(_e))>=(cs<2?.5:.75))}).sort((J,_e)=>Hn?ht[_e].nah-ht[J].nah:ht[_e].dauer-ht[J].dauer||ht[_e].nah-ht[J].nah);for(let J=0;J<Tt.length&&cs<Zn&&wt-Hd>Pi;J++){let _e=ht[Tt[J]];if(vx(_e)&&hx(_e)&&(_e.zeigen=!0,_e.seit=wt,_e.schieb=0,_e.dimm=1,_e.fin=di,_e.finPlatz=-1,_e.vzMin=Hn?.1:-.02,cs++,Hd=wt,Mo>.2&&wt-F0>.28&&(F0=wt,kt.ereignis("tipp",Tt[J])),!Ut)){let et=null;for(let jt=0;jt<Fi;jt++){let $n=ht[jt];!$n.zeigen&&$n.t===0&&(!et||$n.g-$n.reise>et.g-et.reise)&&(et=$n)}et&&et.g-et.reise>_e.g-_e.reise&&([_e.g,et.g]=[et.g,_e.g],[_e.reise,et.reise]=[et.reise,_e.reise])}}}ht.forEach(Tt=>{Tt.vorn=0}),Qi.forEach(Tt=>{let J=ht[Tt];J.dimmZ=1,J.schiebZ=0});{let Tt=Qi.filter(J=>ht[J].lbl>.03&&ht[J].schild&&ht[J].schild.da);Tt.forEach(J=>{let _e=ht[J],et=_e.schild,jt=et.breit*(et.k||1)/2+14,$n=11*(et.k||1)+14;Math.abs(Cs-et.x)<jt&&Math.abs(aa-et.y)<$n&&(_e.dimmZ=0,_e.t>0&&(_e.wegF=!0))});for(let J=0;J<Tt.length;J++)for(let _e=J+1;_e<Tt.length;_e++){let et=ht[Tt[J]],jt=ht[Tt[_e]],$n=et.schild,_s=jt.schild,Vr=$n.y-(et.schieb||0),Mr=_s.y-(jt.schieb||0),Ga=et.t>0&&wt-(et.tBew||-9)<.4,ce=jt.t>0&&wt-(jt.tBew||-9)<.4,Le=Ga||ce;if(Math.abs($n.x-_s.x)>($n.breit*($n.k||1)+_s.breit*(_s.k||1))/2+(Le?34:12)||Math.abs(Vr-Mr)>=(Le?62:44))continue;if(Le){(Ga&&ce?et.t>jt.t?et:jt:Ga?jt:et).dimmZ=0;continue}let De=(44-Math.abs(Vr-Mr))/2,dt=Vr<=Mr?et:jt,Dt=dt===et?jt:et;if(dt.schiebZ-=De,Dt.schiebZ+=De,Math.abs($n.y-_s.y)<(Hn?21:34)&&Math.abs($n.x-_s.x)<($n.breit*($n.k||1)+_s.breit*(_s.k||1))/2+(Hn?-4:10)){let Zt=et.seit>jt.seit?et:jt;Zt.dimmZ=0,Hn||(Zt.dimm=Math.min(Zt.dimm===void 0?1:Zt.dimm,.5))}}Qi.forEach(J=>{let _e=ht[J];_e.t>0&&_e.wegF?_e.dimmZ=0:_e.t===0&&(_e.wegF=!1)})}bc=0,Qi.forEach(Tt=>{let J=ht[Tt];J.dimm=(J.dimm===void 0?1:J.dimm)+(J.dimmZ-(J.dimm===void 0?1:J.dimm))*(1-Math.exp(-c*(J.dimmZ<J.dimm?15:9))),J.schieb=(J.schieb||0)+(J.schiebZ-(J.schieb||0))*(1-Math.exp(-c*5));let _e=J.zeigen?(J.t>0?1:J.fin?f(-.35,-.05,J.vz):f(J.vzMin===void 0?.1:J.vzMin,(J.vzMin===void 0?.1:J.vzMin)+.2,J.vz))*f(.3,.7,yo):0;if(J.lbl+=(_e-J.lbl)*ye,J.t>0){let et=J.sx>-900?Math.hypot(J.sx-Cs,J.sy-aa):0;(J.d0===null||J.d0===void 0)&&(J.d0=Math.max(et,40));let jt=Math.min(f(.08,.26,et/J.d0),f(22,58,et))*(1-f(.9,.975,J.t));jt*=1-f(.15,.5,rs.copy(J.ort).distanceTo(Ae.position)-Ai.distanceTo(Ae.position)),J.lbl=Math.min(J.lbl,jt),J.zug=1-jt}else J.d0=null,J.zug=0;J.vorn=J.lbl,J.zeigen&&J.t>0&&(J.mit=!0),J.mit&&J.t<.985&&(bc=Math.max(bc,f(.8,.985,J.t))),J.mit&&J.t>=.95?(J.mit=!1,ki>0&&!J.wTon&&(J.wTon=!0,Nd=wt,kt.ereignis("wunsch",Tt))):J.t===0&&(J.mit=!1,J.wTon=!1)})}Fs.attributes.position.needsUpdate=!0,Fs.attributes.aA.needsUpdate=!0,Fs.attributes.aG.needsUpdate=!0,Fs.attributes.aS.needsUpdate=!0,go.striche.material.uniforms.uStrich.value=jn,(Ct||ei.m.visible)&&["position","aTan","aA","aB"].forEach(Zn=>{ei.g.attributes[Zn].needsUpdate=!0}),ei.m.visible=Ct,Et>qu&&qu>=0&&ki>0&&wt-x0>.075&&(x0=wt,kt.ereignis("idee",Et/Fi)),qu=Et}else qu=ke<=-.02?0:Fi,yo=0,sx=-1,ml=-9,bc=0,Mo=0,zs.set(0,0,0),gl*=Math.exp(-c*1.6),m<ie&&(gl=0),ft=gl,Us.m.visible&&(Us.m.visible=!1,Us.aa.fill(0),ht.forEach(il)),Qi.forEach(sn=>{let jn=ht[sn];jn.zeigen=!1,jn.lbl=0,jn.mit=!1,jn.zug=0});go.punkte.visible=go.striche.visible=Ye;{let sn=Ye&&yo>.5&&!l;sn!==T0&&(T0=sn,i.classList.toggle("lw-o-wolke",sn))}So!==null&&So<R.ring[0]&&m>=R.ring[0]&&m<R.eng[0]&&ki>0&&(zd=wt,kt.ereignis("ring")),So!==null&&So<R.eng[0]+.003&&m>=R.eng[0]+.003&&ki>0&&kt.ereignis("enger"),So!==null&&So<R.zuend&&m>=R.zuend&&ki>0&&(Or=wt,me.uWelle0.value.set(Sc.x,Sc.y,Sc.z,wt),kt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),So=m;let Ht=wt-Or,gn=Or>0&&Ht>=0&&Ht<4,Wn=gn?(1-Math.exp(-Ht*30))*Math.exp(-Ht*3):0,nt=wt-zd,Mn=zd>0&&nt>=0&&nt<3&&m<R.zuend?(1-Math.exp(-nt*20))*Math.exp(-nt*2.4):0,ln=zi.material.uniforms;zi.visible=bo>.002&&_r<1&&m<R.zuend+.004,zi.visible&&(zi.position.copy(Ai),ln.uR.value=Zu,ln.uB.value=(l?.019:.0165)*(1-.4*as)+.005,ln.uA.value=f(0,.22,bo)*(.8+2*as*as+.55*Mn)*(1-_r),ln.uEng.value=as,ln.uInnen.value=.1*bo+1.25*Math.pow(as,1.5));let ni=Rn.material.uniforms;if(Rn.visible=gn||as>.02&&_r<1,Rn.visible){let sn=gn?Sc:Ai,jn=2*Math.max(.5,rs.copy(sn).sub(Ae.position).dot(xr))*x/innerHeight;Rn.position.copy(sn),ni.uPx.value=l?620:900,Rn.scale.setScalar(ni.uPx.value*jn),ni.uA.value=gn?Ht:-1,ni.uEng.value=as*as*(1-_r)}if(ci.visible=gn&&Ht<1,ci.visible){let sn=ci.material.uniforms;ci.position.copy(Sc),sn.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Ht*4.5)),sn.uB.value=.012+.03*Ht,sn.uA.value=Math.exp(-Ht*5.5)*.55*(1-Math.exp(-Ht*40))}let Ge=pn.material.uniforms,Jt=m>R.zuend,Qt=0,Xn=-1,qn=0,Vt=0;if(mi.forEach(function(sn,jn){let Yn=yt(jn),ei=Jt?d((y-(Yn-pe))/pe,0,1):0;sn.z.set(ei*ei*(3-2*ei)*.55+ei*.45,f(Yn+.05,Yn+1.05,y),f(Yn-pe+.3,Yn-.2,y)*(1-f(Yn+.9,Yn+2.7,y)),Jt?f(Yn-pe,Yn-pe+.32,y):0);let Zn=Jt?f(Yn,Yn+.32,y):0;Qt+=Zn,Od!==null&&Od<Yn&&y>=Yn&&ki>0&&Jt?(sn.blitzZeit=wt,sn.tAn=-99,kt.ereignis("muendung",jn)):y<Yn-.05&&(sn.blitzZeit=-99,sn.tAn=-99);let ye=wt-sn.blitzZeit,Ut=sn.blitzZeit>0&&ye>=0&&ye<4,xi=Ut?Math.exp(-ye*2.1)*(1-Math.exp(-ye*16)):0,Hn=Yn-Fe,Si=Ut?Hn+ye*2.6:99;if(sn.blitz=Jt?.45*Math.exp(-Math.pow((y-Yn)/.38,2))+.9*xi:0,Ut&&Si>=y-.05&&sn.tAn<0&&(sn.tAn=wt),Ge.uKom.value[jn].set(Hn,Zn,Si,Ut?Math.exp(-ye*.9)*(1-Math.exp(-ye*25))*(1-f(y-.1,y+.3,Si))*1.1:0),sn.tAn>0){let Vn=wt-sn.tAn;Vn<2.5&&(Vt=Math.max(Vt,(1-Math.exp(-Vn*14))*Math.exp(-Vn*2.4)))}sn.blitz>qn&&(qn=sn.blitz,Xn=jn)}),Od=y,li.visible=Jt&&y>yt(0)-pe-.05&&y<yt(b-1)+2.8,Ki.visible=qn>.01,Ki.visible){let sn=mi[Xn],jn=Ki.material.uniforms,Yn=2*Math.max(.5,rs.copy(sn.p[3]).sub(Ae.position).dot(xr))*x/innerHeight;jn.uStark.value=Math.min(.9,.75*qn),jn.uUnruhe.value=.15,jn.uGlimm.value=0,jn.uSplit.value.set(9,0),jn.uBunt.value=0,jn.uWeich.value=1,al(Ki,sn.p[3],1.4+1.4*qn,(15+26*qn)*(l?.7:1),Yn)}let vi=2*Math.max(.5,Math.hypot(Ae.position.x,Ae.position.z))*x/innerHeight;pn.visible=m>=R.zuend-.001&&y>$e+.005&&y<30,pn.visible&&(Ge.uKern.value=(l?1.3:1.55)*vi,Ge.uEnde.value=y,Ge.uAn.value=1,Ge.uZuend.value=gn?Math.exp(-Ht*5)*.6:0,Ge.uBreit.value=Math.min(1.8,((Ge.uKern.value*(1+b*Ge.uSchritt.value)*2.7+2*vi)*2+4*vi)*2.8*3.4));let hi=xt/Fi,os=f($e,qe,y),bi=1-f(.5,.9,hi),ls=Math.abs(ki);Ud-=c,(Ud<=0||ls>.02&&_0<=.02&&wt-Xu>.7)&&bi>0&&V>.9&&(Xu=wt,Dd=wt*7.31%1,Ud=3+wt*3.7%1*1.4),_0=ls;let Eo=wt-Xu;K.uSplit.value.set(bi>0?Eo:9,Dd);let tn=wt-Nd,Nn=Math.max(bc,tn>=0&&tn<3.5?Math.exp(-tn*2.3):0)*1.45;K.uGlimm.value=(Math.exp(-Eo*5)*.55+Math.min(.6,ls*7))*(.35+.65*bi)+ft*.7+me.uPuls.value*.5+Ke*1.4+Nn*1.05+Mn*.9+as*as*(1-_r)*.8+Wn*1.2+Vt*.9,K.uGlimm.value+=.7*f(.92,1,hi)*(1-_r),K.uUnruhe.value=(1-.62*hi)*(1-.5*os)+as*(1-_r)*.5,K.uFlach.value=ne,K.uStark.value=V*(1-f(-.2,4,y)*.85);let Ci=f(R.zuend-.0015,R.zuend+.0025,m),ds=1-.5*Math.pow(as,1.4),Is=f(.92,1,hi)*(1-Ci),Ks=(Re<.05?j:2.4+4.6*hi+.6*os+ft*.9)*(1+.9*Ke+.36*Nn+.3*Mn+.25*Vt),Hi=(13+37*hi+14*os)*(1+ft*.12+1.5*Ke+.42*Nn+.3*Mn+.18*Vt)*(l?.65:1)*ds*(1+.3*Is),yr=(2.2+.22*Qt)*(1+.35*Vt)*(l?.85:1),Hr=(13+1.6*Qt)*(1+.45*Vt+.35*Wn)*(l?.75:1);al(jr,Ai,Ks+(yr-Ks)*Ci,Hi+(Hr-Hi)*Ci,O),jr.visible=K.uStark.value>.002,K.uWarm.value=f(0,.3,hi)*(1-Ci)*(1-.6*as),me.uFunkeL.value.set(Ai.x,Ai.y,Ai.z,K.uStark.value*(.6+.9*hi+.5*Mn+.5*as*(1-_r)+1.6*Wn+.6*Vt)),me.uRingL.value.set(Ai.x,Ai.y,Ai.z,Zu),me.uRingHell.value=zi.visible?f(0,.5,bo)*(.35+2*as)*(1-_r):0,me.uStrahlL.value.set($e,y,pn.visible?(.42+.085*Qt)*(1+1.5*Wn):0,Ge.uKern.value*(1+Ge.uSchritt.value*Qt)*2.7+2*vi),N0=Qt}Ve.forEach(function(c){let m=c.b/2+.04,y=c.h/2+.04,x=[],P=[];[[0,y,m,y,0,.25],[m,y,m,-y,.25,.7],[m,-y,0,-y,.7,1]].forEach(K=>{[1,-1].forEach(V=>{x.push(K[0]*V,K[1],0,K[2]*V,K[3],0),P.push(K[4],K[5])})});let O=new Tn;O.setAttribute("position",new xn(x,3)),O.setAttribute("aL",new xn(P,1));let W=new js(O,Ce.material.clone());W.renderOrder=16,W.frustumCulled=!1,c.gruppe.add(W),c.rahmen=W.material.uniforms});let B0=Se.farben.map(function(c,m){let y=yc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");y.fest=!0,y.platz=y.el.querySelector("i"),y.platzA=-1,y.sicht=0;let x={};return g(xe(m)).getRGB(x,_i),y.el.style.setProperty("--lw-f","rgb("+[x.r,x.g,x.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),y.wo=function(){return y.sicht},y}),vl=[],Zd=[],z0=new Float32Array(he),Yd=new Float32Array(he),Kd=h(),Ju=h(),Ri=h(),oa=h();for(let c=0;c<he;c++)vl.push(h()),Zd.push({x:0,y:0,w:0});let Rc=new Tn,O0=new Float32Array(he*6),$d=new Float32Array(he*2);Rc.setAttribute("position",new Pt(O0,3).setUsage(fr)),Rc.setAttribute("aA",new Pt($d,1).setUsage(fr));let Qu=new js(Rc,new an(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},mt)));Qu.frustumCulled=!1,Qu.renderOrder=5,ze.add(Qu);let Jd=-1,k0=0,ju=1.4,eh=null;function H0(){let c=Math.tan(ll*Math.PI/360),m=Ae.aspect<.8;!eh&&Fa&&(eh=Fa.closest(".lw-text"));let y=eh?eh.offsetTop:0;return(y>20?1-2*Math.max(m?120:96,y-(m?26:58))/innerHeight:m?.7:.53)*6.2*c}function bx(c,m){let y=Math.tan(Ae.fov*Math.PI/360),[x,P]=Ve,O=ti,W=m>4.7&&m<P.oben_s-3||!!O&&m>P.unten_s+4.6&&m<O.oben_s-2.4,K=oe&&!l?f(Mt+.62,Mt+.9,m)*(1-f(Mt+1.9,Mt+2.3,m)):0;if(W){Ae.getWorldDirection(xr),Kd.setFromMatrixColumn(Ae.matrixWorld,0),Ju.setFromMatrixColumn(Ae.matrixWorld,1);let Re=0;for(let He=0;He<he;He++){let Ye=Zd[He];pr(He,m,mr,vl[He],oa),Ye.w=2*Math.max(.5,rs.copy(vl[He]).sub(Ae.position).dot(xr))*y/innerHeight,rs.copy(vl[He]).project(Ae),Ye.x=(rs.x*.5+.5)*innerWidth,Ye.y=(-rs.y*.5+.5)*innerHeight,Re=Math.max(Re,Ye.y),pr(He,m+.85,mr,Ri,oa),Ri.project(Ae),z0[He]=(Ri.x*.5+.5)*innerWidth}let Ke=Re+(l?46:70);for(let He=0;He<he;He++)Yd[He]=d(z0[He],70,innerWidth-70);let ke=1-f(Mt+2.6,Mt+4.2,m);for(let He=0;He<he;He++){let Ye=B0[He],xt=Zd[He],ft=In(He),mn=l?4.9+.5*He:5+.29*He,Et,Ct;if(l)Et=f(ft-.83,ft-.63,m)*(He<he-1?1-f(ft-.05,ft+.13,m):1-f(ft+.35,ft+.7,m)),Ct=f(ft-.83,ft-.63,m);else{Et=f(ft-.95,ft-.45,m)*ke,Ct=f(ft-.4,ft-.15,m)*(He<he-1?1-f(ft+Bt-.65,ft+Bt-.42,m):oe?1-f(Mt+.3,Mt+.5,m):1)*(1-f(Mt+1.6,Mt+2.6,m)),Ct=Math.max(Ct,K);let nt=d(Math.round((m-X)/Bt),0,he-1),Mn=f(X-1.2,X-.7,m)*(1-f(Mt+(oe?.3:.4),Mt+(oe?.7:1.2),m));He!==nt&&(Et*=1-.55*Mn)}let Ht=He===x.leit?x:P,gn=He===x.leit?f(oi+.05,oi+1.05,m)*(1-f(x.oben_s-3.9,x.oben_s-2.7,m)):He===P.leit?f(x.unten_s+5.2,x.unten_s+6.2,m)*(1-f(P.oben_s-3.9,P.oben_s-2.7,m)):0;if(O&&He===O.leit){let nt=f(P.unten_s+5.2,P.unten_s+6.2,m)*(1-f(O.oben_s-3.9,O.oben_s-2.7,m));nt>gn&&(gn=nt,Ht=O)}Et=Math.max(Et,gn),Ct=Math.max(Ct,f(.5,1,gn));{let nt=gn>.02?Ht.leitText:oe&&(l||m>Mt+.56)?oe[He]:Se.farben[He][1];Ye.platz.textContent!==nt&&(Ye.el.classList.toggle("lw-leit",gn>.02),Ye.el.classList.toggle("lw-konz",!!oe&&nt===oe[He]),Ye.platz.textContent=nt,Ye.breit=Math.max(Ye.el.offsetWidth,Ye.platz.offsetWidth)+8||0)}Ye.sicht=Et,Ye.ort.copy(vl[He]).addScaledVector(Kd,(Yd[He]-xt.x)*xt.w).addScaledVector(Ju,(xt.y-Ke)*xt.w),Math.abs(Ct-Ye.platzA)>.004&&(Ye.platzA=Ct,Ye.platz.style.opacity=Ct.toFixed(3));let Wn=(Ke-15-xt.y-10)/Math.max(1,Ke-xt.y);rs.copy(vl[He]).addScaledVector(Ju,-10*xt.w),Ri.copy(rs).addScaledVector(Kd,(Yd[He]-xt.x)*xt.w*Wn).addScaledVector(Ju,-(Ke-15-xt.y-10)*xt.w),O0.set([rs.x,rs.y,rs.z,Ri.x,Ri.y,Ri.z],He*6),$d[He*2]=Et*.22,$d[He*2+1]=Et*.8}Rc.attributes.position.needsUpdate=!0,Rc.attributes.aA.needsUpdate=!0}else for(let Re=0;Re<he;Re++)B0[Re].sicht=0;Qu.visible=!1;let V=d(Math.floor((m-X)/Bt)+1,0,he);V>Jd&&Jd>=0&&ki>0&&wt-k0>.09&&(k0=wt,kt.ereignis("bahn",V-1)),Jd=V;let ne=f($t-1.5,$t+1.2,m),j=gr.material.uniforms;if(gr.visible=ne>.001,gr.visible){Ae.getWorldDirection(xr);let Re=2*Math.max(.5,rs.copy(Ra).sub(Ae.position).dot(xr))*y/innerHeight;ju+=(H0()-ju)*(1-Math.exp(-c*5)),j.uStark.value=ne,j.uGlimm.value=me.uPuls.value*.7,j.uUnruhe.value=.8-.1*ul,j.uBunt.value=.6+.1*ul,al(gr,Ra,3.2+ul*1.5+me.uPuls.value*1.2,(24+ul*13)*(l?.7:1),Re)}}let V0=We?Oi(We.licht):null,Ps={t:0},xl=We?We.baue({szene:ze,kamera:Ae,renderer:E,U:me,KUNDE:As,LEICHT:l,ADD:mt,weich:f,klemme:d,tafel:Oi,v3:h,spektrum:g,zuf:_,BAHN_X:Je,S_ST:en,ZONE:ti,L3:ct,wurzel:e,html:i,Klang:kt,schild:yc,leuchten:Qn,korn:fs,param:n,bandOrt:(c,m,y,x)=>pr(c,m,mr,y,x)}):null;window.addEventListener("resize",Ld),Ld(),Vu();let Qd=new Xo,Cc=C,jd=!0,ep=!document.hidden,wt=0,Pc=null,th=-99,tp=null,nh=0,G0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){ep=!document.hidden,ep&&(Qd.getDelta(),ih(1500),Xt.letzt=0,requestAnimationFrame(rp))}),window.addEventListener("resize",function(){ih(1500)});let np=h(),kr=h(),Ic=h(),ip=h(),Va=new yi,Sx=new yi,Ex=new yi,wx=new Ds,sp=h(),Tx=new yi;function Ax(c,m){let y=1-f(-1.5,1.5,c),x=m&&Pn<R.zuend?1-f(ie+.0015,R.zuend-.005,Pn):0,P=m?1-x:1;Jr.a.material.uniforms.uDa.value=P,Jr.b.visible=x>.002,Jr.b.material.uniforms.uDa.value=x,Lr.a.visible=y*P>.001,Lr.a.material.uniforms.uHell.value=y*P,Lr.b.visible=y*x>.002,Lr.b.material.uniforms.uHell.value=y*x,x>.002&&(sp.set(0,-c,0),[Jr.b,Lr.b].forEach(function(O){O.quaternion.copy(pl),O.position.copy(sp).applyQuaternion(pl).negate().add(sp)})),Qr.quaternion.copy(m?pl:Tx)}function rp(){if(!ep)return;requestAnimationFrame(rp);let c=Math.min(Qd.getDelta(),.05);if(rr)return;wt+=c,Pn<0?(xs=Na,vc=xs):xs+=(Na-xs)*(1-Math.exp(-c*6.5)),Math.abs(Na-xs)<2e-5&&(xs=Na),Pn=Ee(xs),Ou=Xe(xs),ki+=((xs-vc)/Math.max(c,.001)-ki)*(1-Math.exp(-c*8)),vc=xs;let m=V0?V0(Ou):0,y=La(Pn)+m,x=Ns(Pn)+m;Aa(x,jd?9:c),nh+=((x-(tp===null?x:tp))/Math.max(c,.001)-nh)*(1-Math.exp(-c*10)),tp=x,me.uZug.value=d(nh*.11,-1.3,1.3),me.uFront.value=x,me.uZeit.value=wt,fs.uniforms.uZeit.value=wt%10,me.uPuls.value*=Math.exp(-c*2.2),me.uFluss.value+=c*(.85+1.25*Math.max(0,nh)),me.uNebel.value=1-f(-3,2,x),Qr.visible=me.uNebel.value>.001,Nr+=(Ba-Nr)*(1-Math.exp(-c*3.5)),ia+=(za-ia)*(1-Math.exp(-c*3.5)),_o+=((Oa?1:0)-_o)*(1-Math.exp(-c*5)),me.uMausAn.value=_o,Oa&&me.uMaus.value.set(Ba,-za),ka*=Math.exp(-c*1.4),xc+=(ka-xc)*(1-Math.exp(-c*5));let P=d(Nr+xc,-1.4,1.4);$v(xs,P),Kv(),Pc===null?x>=0&&i.classList.add("lw-gebrochen"):Pc<0&&x>=0?(th=wt,i.classList.add("lw-gebrochen"),me.uWelle0.value.set(Cn.x,Cn.y,Cn.z,wt),kt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&Pc>=-.3&&i.classList.remove("lw-gebrochen"),Pc=x,G0!==null&&(th=wt-G0,me.uWelle0.value.set(Cn.x,Cn.y,Cn.z,th));let O=wt-th,W=O<6?Math.exp(-O*1.7):0,K=O<2?Math.exp(-O*11):0,V=O<3?Math.exp(-O*2.4)*(1-Math.exp(-O*22)):0,ne=f(-2,-1.3,x),j=f(-1.5,-1,x)*(1-f(14,22,x)),Re=.44*(1-f(-1.6,-.9,x)),Ke=Math.exp(-Math.pow((x+.86)/.1,2));Ce.material.uniforms.uZeichne.value=ne,Ce.material.uniforms.uAn.value=1-f(12,20,x)*.9+Ke*1.5,Ce.visible=ne>0&&x<24,A.uniforms.uLicht.value=j,N.uniforms.uLicht.value=j,A.uniforms.uBruch.value=W,A.uniforms.uGlut.value=f(it-2.5,it+.1,x)*(1-f(10,20,x)*.7)+W*1.2,A.uniforms.uFarbig.value=f(-.1,.3,x),le.visible=ae.visible=j>.002,Ot.material.uniforms.uInnen.value=d((x-it)/-it,0,1)*1.15,Ot.visible=x>it&&x<26;let ke=f(-2,-1.3,x)*(1-f(.6,3.5,x)),He=C+(Math.sin(wt*.5)*.012+Nr*.13)*ke;Math.abs(He-Cc)>1e-5&&(Cc+=(He-Cc)*(1-Math.exp(-c*7)),Ni(Cc)),ea.rotation.z=Cc-C+Re,ea.rotation.x=ia*.1*ke,ea.rotation.y=Math.sin(wt*.3)*.03+Nr*.06*ke,fn.material.uniforms.uBruch.value=W,fn.material.uniforms.uGrell.value=K,fn.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),fn.visible=x>-.1&&x<8,on.material.uniforms.uR.value=O*.16,on.material.uniforms.uA.value=O<5?Math.exp(-O*1.1)*1.4:0,on.visible=O<5,me.bandHell.value=1+W*.9;let Ye=-1,xt=-1,ft=0,mn=0;if(Ve.forEach((Ge,Jt)=>{let Qt=d((x-Ge.oben_s)/(Ge.unten_s+.4-Ge.oben_s),0,1),Xn=f(Ge.s+1,Ge.s+2.6,y),qn=f(Ge.oben_s-2.2,Ge.oben_s-.3,x);Ge.auf=Qt,Ge.fern=Xn,Ge.flaeche.uAuf.value=Qt,Ge.schein.uAn.value=f(.1,1,Qt),Ge.rahmen.uZeichne.value=qn,Ge.rahmen.uAn.value=1-.8*f(.05,.9,Qt),Ge.gruppe.visible=qn>0&&y<Ge.s+9,Qt>.985&&Xn<.03&&(Ye=Jt),Qt>.3&&Xn<.6&&(xt=Jt),Qt>.805&&!Ge.fertig?(Ge.fertig=!0,Pc!==null&&ki>1e-5&&(Ge.moment=wt,me.uWelle0.value.set(Je,-Ge.s,0,wt),me.uWelle1.value.set(Je,-Ge.s,0,wt),kt.ereignis("werk",Jt))):Qt<.5&&(Ge.fertig=!1);let Vt=wt-Ge.moment,vi=Vt<3?Math.exp(-Vt*3.2)*(1-Math.exp(-Vt*30)):0;Ge.flaeche.uBlitz.value=vi,Ge.schein.uAn.value*=1+2.6*vi,Ge.ring.visible=Vt<4.5,Ge.ring.visible&&(Ge.ring.material.uniforms.uR.value=Vt*.2+.12,Ge.ring.material.uniforms.uA.value=Math.exp(-Vt*1.2)*1.1),ft=Math.max(ft,vi),mn=Math.max(mn,Vt<3?Math.exp(-Vt*2.6)*(1-Math.exp(-Vt*22)):0);let hi=Ye===Jt?1:0;Ge.gruppe.rotation.y+=(Nr*.09*hi-Ge.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ge.gruppe.rotation.x+=(ia*.06*hi-Ge.gruppe.rotation.x)*(1-Math.exp(-c*4))}),x>Nt[0]-9&&!nr.length&&(nr=Pa.map(Ge=>Xs(Ge,0))),Ye===0&&nr.length){vo+=c;let Ge=Ve[0].flaeche;vo>4.2?(Ge.uBild.value=nr[ol],ol=(ol+1)%nr.length,Ge.uBild2.value=nr[ol],Ge.uMisch.value=0,vo=0):Ge.uBild2.value!==Dr&&(Ge.uMisch.value=f(3,4.2,vo))}if(x>Nt[1]-12&&dc(),$i){let Ge=Ve[1].auf>.5&&Ve[1].fern<.6;if(Ge&&$i.paused){let Qt=$i.play();Qt&&Qt.catch&&Qt.catch(function(){})}else!Ge&&!$i.paused&&$i.pause();let Jt=Ve[1].flaeche;Jt.uMisch.value+=((Ia&&Ge?1:0)-Jt.uMisch.value)*(1-Math.exp(-c*3))}let Et=Or>0&&wt-Or>=0&&wt-Or<2?Math.exp(-(wt-Or)*9)*.6:0;Qn.strength=.5+.22*f(.3,1,Pn)+K*.9+W*.2+ft*.45+Et*.5,fs.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+W*.012+Math.min(.004,Math.abs(ki)*.02)*f(-.6,.4,x);let Ct=Wm(y),Ht=wt-Or,gn=Or>0&&Ht>=0&&Ht<3?Math.exp(-Ht*2.6)*(1-Math.exp(-Ht*22)):0,Wn=Da(y)+V*1.3+mn*.55+gn*.45,nt=Zs(y)+P*.3*Ct+Math.sin(wt*.17)*.015*Ct,Mn=xo(y)-ia*.5*Ct+Math.sin(wt*.23)*.03*Ct;if(kr.set(Gm(y)+Math.sin(nt)*Wn,-y+Mn,Math.cos(nt)*Wn),hl.set(Vm(y)+P*.42*Ct,-y-Hm(y)-f($t-6,$t-1,y)*ju-ia*.2*Ct,0),V>.001&&(kr.x+=Math.sin(O*41)*.05*V,kr.y+=Math.cos(O*53)*.05*V),gn>.001&&(kr.x+=Math.sin(Ht*37)*.025*gn,kr.y+=Math.cos(Ht*47)*.03*gn),l){let Ge=Ve[0],Jt=f(oi-.2,oi+1.3,x)*(1-f(Ge.oben_s-7,Ge.oben_s-3.2,x))*1.05;kr.x-=Jt,hl.x-=Jt}{let Ge=f(.15,.85,de(Pn)),Jt=Pn>=ie,Qt=Ge*_o*(1-f(R.eng[0],R.zuend-.002,Pn));Va.identity(),ip.set(0,1,0),Ge>.001&&Pn<R.zuend&&(Ic.set(0,-x,0),Jt||Va.slerp(Sx.copy(pl).invert(),Ge),Va.multiply(Ex.setFromEuler(wx.set(ia*.05*Qt,Nr*.07*Qt,0))),kr.sub(Ic).applyQuaternion(Va).add(Ic),hl.sub(Ic).applyQuaternion(Va).add(Ic),ip.applyQuaternion(Va)),Ax(x,Jt)}Ae.position.copy(kr),Ae.up.copy(ip),Ae.lookAt(hl),Qr.position.copy(kr),me.uFokus.value=kr.distanceTo(hl);let ln=f(R.zuend-.004,R.zuend+.004,Pn)*(1-f(te-.01,te+.02,Pn));Ae.rotateZ(d(ki*1.4,-.07,.07)*(1-.7*f(1,6,y))*(1-ln)-P*.055*Ct*(1-.6*ln));let ni=ll+d(Math.abs(ki)*70,0,7)+V*6+mn*3.5+gn*2.5;Math.abs(Ae.fov-ni)>.01&&(Ae.fov+=(ni-Ae.fov)*(1-Math.exp(-c*6)),Ae.updateProjectionMatrix()),xl&&(Ps.t=Ou,Ps.dt=c,Ps.zeit=wt,Ps.front=x,Ps.tau=y,Ps.neig=P,Ps.zx=Nr,Ps.zy=ia,Ps.tempo=ki,Ps.pp=xs,Ps.p=Pn,Ps.hoch=Ae.aspect<.8,Ps.seit=Ae.aspect,Ps.ton=kt,xl.bild(Ps)),Ae.updateMatrixWorld(),Mx(c,Pn,x),bx(c,x);for(let Ge=0;Ge<fl.length;Ge++){let Jt=fl[Ge];Jt.wo&&Jt.zeige(Jt.wo())}if(Ad.forEach((Ge,Jt)=>{let Qt=Ve[Jt],Xn=xt===Jt;if(Xn){Qt.gruppe.updateMatrixWorld();let qn=1e9,Vt=1e9,vi=-1e9,hi=-1e9;for(let os=0;os<4;os++){np.set((os%2?.5:-.5)*Qt.b,(os<2?.5:-.5)*Qt.h,0).applyMatrix4(Qt.gruppe.matrixWorld).project(Ae);let bi=(np.x*.5+.5)*innerWidth,ls=(-np.y*.5+.5)*innerHeight;qn=Math.min(qn,bi),Vt=Math.min(Vt,ls),vi=Math.max(vi,bi),hi=Math.max(hi,ls)}Ge.style.left=qn+"px",Ge.style.top=Vt+"px",Ge.style.width=vi-qn+"px",Ge.style.height=hi-Vt+"px"}Ge.hidden===Xn&&(Ge.hidden=!Xn,!Xn&&ra&&ra.classList.remove("lw-tauchen"))}),mc){let Ge=performance.now(),Jt=Ge-jm,Qt=!Ed&&Pn<.02,Xn=Ge<wd&&Jt>250,qn=yo>.5&&Pn<ie,Vt=(Qt||Xn||Jt>(qn?900:1800)&&Pn<Fu-.04)&&!rr&&Pn<Fu-.005;if(mc.classList.toggle("lw-an",Vt),mc.classList.toggle("lw-gross",Qt||Xn||qn&&Jt>2600),Sd){let vi=Qt?"Nach unten scrollen":xt>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Sd.textContent!==vi&&(Sd.textContent=vi)}}Pn<Fu-.01&&(Br*=Math.exp(-c*.8)),kt.stille(Br),kt.takt(c,Pn,ki,x>=0,f(.86,Fu+.02,Pn)),le.visible&&(Ti.forEach(Ge=>{Ge.userData.s=Ge.visible,Ge.visible=!1}),E.setRenderTarget(ta),E.clear(),E.render(ze,Ae),E.setRenderTarget(null),Ti.forEach(Ge=>{Ge.visible=Ge.userData.s})),nn.render(c),jd&&(jd=!1,i.classList.add("lw-bereit"),ih(l?5e3:3500),setTimeout(function(){nr.length||(nr=Pa.map((Jt,Qt)=>Xs(Jt,Qt*450)))},3200)),Rx()}let Xt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function ih(c){Xt.ruhBis=Math.max(Xt.ruhBis,performance.now()+c),Xt.t=0,Xt.n=0}function ap(c){let m=Xt.stufe,y=G[m],x=G[c],P=performance.now();if(c>m&&P-Xt.hochZeit<2e4&&(Xt.gesperrt[m]=!0),c<m&&(Xt.hochZeit=P),Xt.stufe=c,Xt.gut=0,Xt.schlecht=0,Xt.wechsel++,i.setAttribute("data-lw-stufe",c),me.uMenge.value=x.menge,x.pr!==y.pr||x.schein!==y.schein){Ne=x.schein,E.setPixelRatio(x.pr);let O=Pn;Ld(),Pn=O,vc=O}ih(1500)}function Rx(){let c=performance.now(),m=Xt.letzt?(c-Xt.letzt)/1e3:0;if(Xt.letzt=c,!m||c<Xt.ruhBis){Xt.t=0,Xt.n=0;return}if(m>.2){Xt.t=0,Xt.n=0;return}if(Xt.t+=m,Xt.n++,Xt.t<2)return;let y=Xt.n/Xt.t;Xt.bps=y,Xt.t=0,Xt.n=0,Xt.pruef&&(y<Xt.pruef*1.1&&(Xt.fest=!0),Xt.pruef=0),y<(l?42:30)?(Xt.gut=0,++Xt.schlecht>=(l?2:3)&&Xt.stufe<G.length-1&&!Xt.fest&&(ap(Xt.stufe+1),Xt.pruef=y)):y>50?(Xt.schlecht=0,++Xt.gut>=(l?8:5)&&Xt.stufe>0&&!Xt.gesperrt[Xt.stufe-1]&&(Xt.fest=!1,ap(Xt.stufe-1))):(Xt.schlecht=0,Xt.gut=0)}n.has("p")&&(ar=d(parseFloat(n.get("p"))||0,0,qt),Na=ar,gc=Ee(ar));let op=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Cx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(op&&ar===null){let c=vs.find(m=>m.ort===op[1])||vs.find(m=>m.ort===Cx[op[1]]);c&&c.von>0&&(Bu((c.von+c.bis)/2,!0),Vu(),Ed=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Pn,pp:xs,t3:Ou,ppMax:qt,pS:st,ort:qm(Math.max(0,xs)),tau:La(Math.max(0,Pn)),front:me.uFront.value,leicht:l,abstand:sr,ton:kt.zustand(),pegel:kt.pegel(),voraus:kt.voraus?kt.voraus():null,tonAn:kt.laeuft(),leiser:kt.leiser(),neigung:Nr+xc,sEin:it,funke:[Ai.x,Ai.y,Ai.z],punktOk:rx}},wolke:function(){return ht.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Qi.map(c=>[+ht[c].vz.toFixed(2),+(ht[c].g-ht[c].reise).toFixed(3),+ht[c].t.toFixed(2),Math.round(ht[c].sx),Math.round(ht[c].sy),ht[c].zeigen?1:0,+ht[c].lbl.toFixed(2),+(ht[c].nah||0).toFixed(2),(ht[c].spruch||"").replace(/<[^>]+>/g,""),+(ht[c].bew||0).toFixed(2),ht[c].schweif])},wolkeStand:function(){return{g:(Ns(Math.max(0,Pn))-Be)/(At-Be),geburt:de(Math.max(0,Pn)),wunschLetzt:ml,wunschAb:Nd,zeit:wt,roh:l0(Math.max(0,Pn)),dehnF:vr.f}},roh:function(c){return l0(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Mo.toFixed(2)};return Qi.forEach(m=>{let y=ht[m];if(y.zeigen){c.zeigen++;return}if(y.t>0){c.fliegt++;return}if(y.sperre>wt){c.sperre++;return}if(!(y.g-y.reise-Bd>.035)){c.baldLos++;return}if(!Wd(y,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Qi.forEach(m=>{let y=ht[m],x=y.schild;if(!x||!x.da)return;let P=+x.el.style.opacity;if(!(P>.05))return;let O=x.el.getBoundingClientRect();c.push({text:(y.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(O.left),y0:Math.round(O.top),x1:Math.round(O.right),y1:Math.round(O.bottom),t:+y.t.toFixed(2),vz:+y.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(Ys),funke:[Math.round(Cs),Math.round(aa)],tempo:+Mo.toFixed(3),g:+Bd.toFixed(3),winkel:+p0.toFixed(3),punkte:ht.filter(m=>m.sx>-900).length}},zuendung:function(){return{ringDa:+bo.toFixed(3),kEng:+as.toFixed(3),koll:+_r.toFixed(3),rRing:+Zu.toFixed(3),ring:zi.visible,front:+me.uFront.value.toFixed(3),sZuend:$e,zuendZeit:Or,strahl:pn.visible,eingemuendet:+N0.toFixed(2),funke:[jr.visible,+jr.material.uniforms.uStark.value.toFixed(3),+jr.scale.x.toFixed(4)],zufluesse:mi.map(c=>[+yt(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:pn.material.uniforms.uKom.value.map(c=>c.toArray().map(m=>+m.toFixed(2))),hand:Pn>=ie,umweltGedreht:Jr.b.visible?+Jr.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=G[Xt.stufe];return{stufe:Xt.stufe,von:G.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Xt.bps),wechsel:Xt.wechsel,gesperrt:Object.keys(Xt.gesperrt).join(",")}},stufe:function(c){return ap(d(c|0,0,G.length-1)),G[Xt.stufe]},szene:ze,oeffne:e0,zu,klang:kt,schild:yc,schilder:fl,kamera:Ae,zeiger:function(c,m){Ba=c,za=m,Oa=!0,Cd=!0,t0+=.05},setze:function(c,m){if(c===null){ar=null,Vu();return}ar=d(+c||0,0,qt),Na=ar,gc=Ee(ar),m&&(xs=ar,Pn=gc,vc=ar)}},(function(){let m=[],y=[],x=null;try{ze.traverse(function(P){P.visible||(m.push(P),P.visible=!0),P.frustumCulled&&(y.push(P),P.frustumCulled=!1)}),x=new Gi(32,32,{type:ws}),E.setRenderTarget(x),E.render(ze,Ae)}catch(P){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",P)}finally{try{E.setRenderTarget(null),x&&x.dispose()}catch{}m.forEach(function(P){P.visible=!1}),y.forEach(function(P){P.frustumCulled=!0})}})(),requestAnimationFrame(rp)})();
