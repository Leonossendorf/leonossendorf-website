/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var _m=0,Jf=1,ym=2;var Qf=1,Mm=2,Is=3,xs=0,yi=1,li=2,_s=0,Yr=1,Ar=2,jf=3,ed=4,ru=5,Mr=100,bm=101,Sm=102,Em=103,wm=104,Tm=200,au=201,Am=202,Rm=203,Tc=204,Za=205,Cm=206,Pm=207,Im=208,Lm=209,Dm=210,Um=211,Fm=212,Nm=213,Bm=214,ou=0,lu=1,cu=2,Kr=3,uu=4,hu=5,fu=6,du=7,td=0,Om=1,zm=2,Qs=0,pu=1,mu=2,gu=3,vu=4,km=5,xu=6,no=7;var nd=300,ia=301,sa=302,_u=303,yu=304,ml=306,Ac=1e3,yr=1001,Rc=1002,Ti=1003,Hm=1004;var gl=1005;var Ki=1006,Mu=1007;var Rr=1008;var Ls=1009,id=1010,sd=1011,io=1012,bu=1013,Cr=1014,as=1015,Ui=1016,Su=1017,Eu=1018,ra=1020,rd=35902,ad=1021,od=1022,zi=1023,ld=1024,cd=1025,Zr=1026,$r=1027,ud=1028,wu=1029,hd=1030,Tu=1031;var Au=1033,vl=33776,xl=33777,_l=33778,yl=33779,Ru=35840,Cu=35841,Pu=35842,Iu=35843,Lu=36196,Du=37492,Uu=37496,Fu=37808,Nu=37809,Bu=37810,Ou=37811,zu=37812,ku=37813,Hu=37814,Vu=37815,Gu=37816,Wu=37817,qu=37818,Xu=37819,Zu=37820,Yu=37821,Ml=36492,Ku=36494,$u=36495,fd=36283,Ju=36284,Qu=36285,ju=36286;var Vo=2300,Cc=2301,wc=2302,zf=2400,kf=2401,Hf=2402;var Vm=3200,Gm=3201;var Wm=0,qm=1,js="",_i="srgb",Jr="srgb-linear",Go="linear",_n="srgb";var Xr=7680;var Vf=519,Xm=512,Zm=513,Ym=514,dd=515,Km=516,$m=517,Jm=518,Qm=519,Gf=35044,os=35048;var pd="300 es",Cs=2e3,Wo=2001,Ks=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var df=Math.PI/180,Pc=180/Math.PI;function so(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]+"-"+Si[e&255]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[t&63|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]).toLowerCase()}function sn(i,e,t){return Math.max(e,Math.min(t,i))}function Rg(i,e){return(i%e+e)%e}function pf(i,e,t){return(1-t)*i+t*e}function Uo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],d=n[2],f=n[5],_=n[8],S=s[0],v=s[3],g=s[6],L=s[1],A=s[4],w=s[7],z=s[2],D=s[5],B=s[8];return r[0]=a*S+o*L+l*z,r[3]=a*v+o*A+l*D,r[6]=a*g+o*w+l*B,r[1]=u*S+h*L+m*z,r[4]=u*v+h*A+m*D,r[7]=u*g+h*w+m*B,r[2]=d*S+f*L+_*z,r[5]=d*v+f*A+_*D,r[8]=d*g+f*w+_*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,d=o*l-h*r,f=u*r-a*l,_=t*m+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mf.makeScale(e,t)),this}rotate(e){return this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mf=new qt;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jm(){let i=Ya("canvas");return i.style.display="block",i}var Gp={};function aa(i){i in Gp||(Gp[i]=!0,console.warn(i))}function e0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function t0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Wp=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_n&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_n&&(s.r=qa(s.r),s.g=qa(s.g),s.b=qa(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?Go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Go,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:n,transfer:_n,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}var ln=Cg();function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var La,Ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{La===void 0&&(La=Ya("canvas")),La.width=e.width,La.height=e.height;let n=La.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=La}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,qo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gf(s[a].image)):r.push(gf(s[a]))}else r=gf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,Ai=class i extends Ks{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yr,s=yr,r=Ki,a=Rr,o=zi,l=Ls,u=i.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=so(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ac:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ac:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=nd;Ai.DEFAULT_ANISOTROPY=1;var Mn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],d=l[1],f=l[5],_=l[9],S=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+v)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,w=(f+1)/2,z=(g+1)/2,D=(h+d)/4,B=(m+S)/4,Y=(_+v)/4;return A>w&&A>z?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=B/n):w>z?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=D/s,r=Y/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=B/r,s=Y/r),this.set(n,s,r,t),this}let L=Math.sqrt((v-_)*(v-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(L)<.001&&(L=1),this.x=(v-_)/L,this.y=(m-S)/L,this.z=(d-h)/L,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Ks{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mn(0,0,e,t),this.scissorTest=!1,this.viewport=new Mn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ai(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends Ai{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Ai{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=S;return}if(m!==S||l!==d||u!==f||h!==_){let v=1-o,g=l*d+u*f+h*_+m*S,L=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let z=Math.sqrt(A),D=Math.atan2(z,g*L);v=Math.sin(v*D)/z,o=Math.sin(o*D)/z}let w=o*L;if(l=l*v+d*w,u=u*v+f*w,h=h*v+_*w,m=m*v+S*w,v===1-o){let z=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=z,u*=z,h*=z,m*=z}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*m+l*f-u*d,e[t+1]=l*_+h*d+u*m-o*f,e[t+2]=u*_+h*f+o*d-l*m,e[t+3]=h*_-o*m-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"YXZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"ZXY":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"ZYX":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"YZX":this._x=d*h*m+u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m-d*f*_;break;case"XZY":this._x=d*h*m-u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*m+this._w*d,this._x=n*m+this._x*d,this._y=s*m+this._y*d,this._z=r*m+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new H,Xp=new ei,br=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ms):ms.fromBufferAttribute(r,a),ms.applyMatrix4(e.matrixWorld),this.expandByPoint(ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ms),ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),tc.subVectors(this.max,Fo),Da.subVectors(e.a,Fo),Ua.subVectors(e.b,Fo),Fa.subVectors(e.c,Fo),dr.subVectors(Ua,Da),pr.subVectors(Fa,Ua),Vr.subVectors(Da,Fa);let t=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-Vr.z,Vr.y,dr.z,0,-dr.x,pr.z,0,-pr.x,Vr.z,0,-Vr.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-Vr.y,Vr.x,0];return!xf(t,Da,Ua,Fa,tc)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,Da,Ua,Fa,tc))?!1:(nc.crossVectors(dr,pr),t=[nc.x,nc.y,nc.z],xf(t,Da,Ua,Fa,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gs=[new H,new H,new H,new H,new H,new H,new H,new H],ms=new H,ec=new br,Da=new H,Ua=new H,Fa=new H,dr=new H,pr=new H,Vr=new H,Fo=new H,tc=new H,nc=new H,Gr=new H;function xf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gr.fromArray(i,r);let o=s.x*Math.abs(Gr.x)+s.y*Math.abs(Gr.y)+s.z*Math.abs(Gr.z),l=e.dot(Gr),u=t.dot(Gr),h=n.dot(Gr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Lg=new br,No=new H,_f=new H,Sr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(_f)),this.expandByPoint(No.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ws=new H,yf=new H,ic=new H,mr=new H,Mf=new H,sc=new H,bf=new H,Qr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ws.copy(this.origin).addScaledVector(this.direction,t),Ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yf.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),mr.copy(this.origin).sub(yf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ic),o=mr.dot(this.direction),l=-mr.dot(ic),u=mr.lengthSq(),h=Math.abs(1-a*a),m,d,f,_;if(h>0)if(m=a*l-o,d=a*o-l,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+u}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d<=-_?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u):d<=_?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(yf).addScaledVector(ic,d),f}intersectSphere(e,t){Ws.subVectors(e.center,this.origin);let n=Ws.dot(this.direction),s=Ws.dot(Ws)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ws)!==null}intersectTriangle(e,t,n,s,r){Mf.subVectors(t,e),sc.subVectors(n,e),bf.crossVectors(Mf,sc);let a=this.direction.dot(bf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mr.subVectors(this.origin,e);let l=o*this.direction.dot(sc.crossVectors(mr,sc));if(l<0)return null;let u=o*this.direction.dot(Mf.cross(mr));if(u<0||l+u>a)return null;let h=-o*mr.dot(bf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v)}set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=d,g[3]=f,g[7]=_,g[11]=S,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Na.setFromMatrixColumn(e,0).length(),r=1/Na.setFromMatrixColumn(e,1).length(),a=1/Na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+_*u,t[5]=d-S*u,t[9]=-o*l,t[2]=S-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d+S*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d-S*o,t[4]=-a*m,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=_*u-f,t[8]=d*u+S,t[1]=l*m,t[5]=S*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=S-d*m,t[8]=_*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+_,t[10]=d-S*m}else if(e.order==="XZY"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=d*m+S,t[5]=a*h,t[9]=f*m-_,t[2]=_*m-f,t[6]=o*h,t[10]=S*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ug)}lookAt(e,t,n){let s=this.elements;return Zi.subVectors(e,t),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),gr.crossVectors(n,Zi),gr.lengthSq()===0&&(Math.abs(n.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),gr.crossVectors(n,Zi)),gr.normalize(),rc.crossVectors(Zi,gr),s[0]=gr.x,s[4]=rc.x,s[8]=Zi.x,s[1]=gr.y,s[5]=rc.y,s[9]=Zi.y,s[2]=gr.z,s[6]=rc.z,s[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],d=n[9],f=n[13],_=n[2],S=n[6],v=n[10],g=n[14],L=n[3],A=n[7],w=n[11],z=n[15],D=s[0],B=s[4],Y=s[8],R=s[12],E=s[1],P=s[5],de=s[9],se=s[13],ae=s[2],xe=s[6],X=s[10],De=s[14],te=s[3],ke=s[7],He=s[11],ct=s[15];return r[0]=a*D+o*E+l*ae+u*te,r[4]=a*B+o*P+l*xe+u*ke,r[8]=a*Y+o*de+l*X+u*He,r[12]=a*R+o*se+l*De+u*ct,r[1]=h*D+m*E+d*ae+f*te,r[5]=h*B+m*P+d*xe+f*ke,r[9]=h*Y+m*de+d*X+f*He,r[13]=h*R+m*se+d*De+f*ct,r[2]=_*D+S*E+v*ae+g*te,r[6]=_*B+S*P+v*xe+g*ke,r[10]=_*Y+S*de+v*X+g*He,r[14]=_*R+S*se+v*De+g*ct,r[3]=L*D+A*E+w*ae+z*te,r[7]=L*B+A*P+w*xe+z*ke,r[11]=L*Y+A*de+w*X+z*He,r[15]=L*R+A*se+w*De+z*ct,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],d=e[10],f=e[14],_=e[3],S=e[7],v=e[11],g=e[15];return _*(+r*l*m-s*u*m-r*o*d+n*u*d+s*o*f-n*l*f)+S*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*d+s*a*m-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],d=e[10],f=e[11],_=e[12],S=e[13],v=e[14],g=e[15],L=m*v*u-S*d*u+S*l*f-o*v*f-m*l*g+o*d*g,A=_*d*u-h*v*u-_*l*f+a*v*f+h*l*g-a*d*g,w=h*S*u-_*m*u+_*o*f-a*S*f-h*o*g+a*m*g,z=_*m*l-h*S*l-_*o*d+a*S*d+h*o*v-a*m*v,D=t*L+n*A+s*w+r*z;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=L*B,e[1]=(S*d*r-m*v*r-S*s*f+n*v*f+m*s*g-n*d*g)*B,e[2]=(o*v*r-S*l*r+S*s*u-n*v*u-o*s*g+n*l*g)*B,e[3]=(m*l*r-o*d*r-m*s*u+n*d*u+o*s*f-n*l*f)*B,e[4]=A*B,e[5]=(h*v*r-_*d*r+_*s*f-t*v*f-h*s*g+t*d*g)*B,e[6]=(_*l*r-a*v*r-_*s*u+t*v*u+a*s*g-t*l*g)*B,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*B,e[8]=w*B,e[9]=(_*m*r-h*S*r-_*n*f+t*S*f+h*n*g-t*m*g)*B,e[10]=(a*S*r-_*o*r+_*n*u-t*S*u-a*n*g+t*o*g)*B,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*B,e[12]=z*B,e[13]=(h*S*s-_*m*s+_*n*d-t*S*d-h*n*v+t*m*v)*B,e[14]=(_*o*s-a*S*s-_*n*l+t*S*l+a*n*v-t*o*v)*B,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*d+t*o*d)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,d=r*u,f=r*h,_=r*m,S=a*h,v=a*m,g=o*m,L=l*u,A=l*h,w=l*m,z=n.x,D=n.y,B=n.z;return s[0]=(1-(S+g))*z,s[1]=(f+w)*z,s[2]=(_-A)*z,s[3]=0,s[4]=(f-w)*D,s[5]=(1-(d+g))*D,s[6]=(v+L)*D,s[7]=0,s[8]=(_+A)*B,s[9]=(v-L)*B,s[10]=(1-(d+S))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Na.set(s[0],s[1],s[2]).length(),a=Na.set(s[4],s[5],s[6]).length(),o=Na.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gs.copy(this);let u=1/r,h=1/a,m=1/o;return gs.elements[0]*=u,gs.elements[1]*=u,gs.elements[2]*=u,gs.elements[4]*=h,gs.elements[5]*=h,gs.elements[6]*=h,gs.elements[8]*=m,gs.elements[9]*=m,gs.elements[10]*=m,t.setFromRotationMatrix(gs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Cs){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===Cs)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Wo)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cs){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),d=(t+e)*u,f=(n+s)*h,_,S;if(o===Cs)_=(a+r)*m,S=-2*m;else if(o===Wo)_=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Na=new H,gs=new zn,Dg=new H(0,0,0),Ug=new H(1,1,1),gr=new H,rc=new H,Zi=new H,Zp=new zn,Yp=new ei,ss=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,Kp=new H,Ba=new ei,qs=new zn,ac=new H,Bo=new H,Ng=new H,Bg=new ei,$p=new H(1,0,0),Jp=new H(0,1,0),Qp=new H(0,0,1),jp={type:"added"},Og={type:"removed"},Oa={type:"childadded",child:null},Sf={type:"childremoved",child:null},Bi=class i extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ss,n=new ei,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zn},normalMatrix:{value:new qt}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.premultiply(Ba),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Kp.copy(e).applyQuaternion(this.quaternion),this.position.add(Kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(Bo,ac,this.up):qs.lookAt(ac,Bo,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Ba.setFromRotationMatrix(qs),this.quaternion.premultiply(Ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bi.DEFAULT_UP=new H(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vs=new H,Xs=new H,Ef=new H,Zs=new H,za=new H,ka=new H,em=new H,wf=new H,Tf=new H,Af=new H,Rf=new Mn,Cf=new Mn,Pf=new Mn,_r=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vs.subVectors(e,t),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vs.subVectors(s,t),Xs.subVectors(n,t),Ef.subVectors(e,t);let a=vs.dot(vs),o=vs.dot(Xs),l=vs.dot(Ef),u=Xs.dot(Xs),h=Xs.dot(Ef),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(u*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zs.x),l.addScaledVector(a,Zs.y),l.addScaledVector(o,Zs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Rf.setScalar(0),Cf.setScalar(0),Pf.setScalar(0),Rf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,n),Pf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rf,r.x),a.addScaledVector(Cf,r.y),a.addScaledVector(Pf,r.z),a}static isFrontFacing(e,t,n,s){return vs.subVectors(n,t),Xs.subVectors(e,t),vs.cross(Xs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vs.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),vs.cross(Xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;za.subVectors(s,n),ka.subVectors(r,n),wf.subVectors(e,n);let l=za.dot(wf),u=ka.dot(wf);if(l<=0&&u<=0)return t.copy(n);Tf.subVectors(e,s);let h=za.dot(Tf),m=ka.dot(Tf);if(h>=0&&m<=h)return t.copy(s);let d=l*m-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(za,a);Af.subVectors(e,r);let f=za.dot(Af),_=ka.dot(Af);if(_>=0&&f<=_)return t.copy(r);let S=f*u-l*_;if(S<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(ka,o);let v=h*_-f*m;if(v<=0&&m-h>=0&&f-_>=0)return em.subVectors(r,s),o=(m-h)/(m-h+(f-_)),t.copy(s).addScaledVector(em,o);let g=1/(v+S+d);return a=S*g,o=d*g,t.copy(n).addScaledVector(za,a).addScaledVector(ka,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function If(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ln.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ln.workingColorSpace){return this.r=e,this.g=t,this.b=n,ln.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ln.workingColorSpace){if(e=Rg(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=If(a,r,e+1/3),this.g=If(a,r,e),this.b=If(a,r,e-1/3)}return ln.toWorkingColorSpace(this,s),this}setStyle(e,t=_i){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let n=i0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return ln.fromWorkingColorSpace(Ei.copy(this),e),Math.round(sn(Ei.r*255,0,255))*65536+Math.round(sn(Ei.g*255,0,255))*256+Math.round(sn(Ei.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ln.workingColorSpace){ln.fromWorkingColorSpace(Ei.copy(this),t);let n=Ei.r,s=Ei.g,r=Ei.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=ln.workingColorSpace){return ln.fromWorkingColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=_i){ln.fromWorkingColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,s=Ei.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(oc);let n=pf(vr.h,oc.h,t),s=pf(vr.s,oc.s,t),r=pf(vr.l,oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Ht;Ht.NAMES=i0;var zg=0,$s=class extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Yr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Za,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},jr=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jn=new H,lc=new Fe,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gf,this.updateRanges=[],this.gpuType=as,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix3(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Uo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ni(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Uo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Uo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Uo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Uo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),n=Ni(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),n=Ni(n,this.array),s=Ni(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ni(t,this.array),n=Ni(n,this.array),s=Ni(s,this.array),r=Ni(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}};var Zo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yo=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ln=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=0,ns=new zn,Lf=new Bi,Ha=new H,Yi=new br,Oo=new br,xi=new H,An=class i extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?Yo:Zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,n){return ns.makeTranslation(e,t,n),this.applyMatrix4(ns),this}scale(e,t,n){return ns.makeScale(e,t,n),this.applyMatrix4(ns),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ha).negate(),this.translate(Ha.x,Ha.y,Ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ln(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Yi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oo.setFromBufferAttribute(o),this.morphTargetsRelative?(xi.addVectors(Yi.min,Oo.min),Yi.expandByPoint(xi),xi.addVectors(Yi.max,Oo.max),Yi.expandByPoint(xi)):(Yi.expandByPoint(Oo.min),Yi.expandByPoint(Oo.max))}Yi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)xi.fromBufferAttribute(o,u),l&&(Ha.fromBufferAttribute(e,u),xi.add(Ha)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Y=0;Y<n.count;Y++)o[Y]=new H,l[Y]=new H;let u=new H,h=new H,m=new H,d=new Fe,f=new Fe,_=new Fe,S=new H,v=new H;function g(Y,R,E){u.fromBufferAttribute(n,Y),h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,E),d.fromBufferAttribute(r,Y),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,E),h.sub(u),m.sub(u),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(m,-f.y).multiplyScalar(P),v.copy(m).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[Y].add(S),o[R].add(S),o[E].add(S),l[Y].add(v),l[R].add(v),l[E].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let Y=0,R=L.length;Y<R;++Y){let E=L[Y],P=E.start,de=E.count;for(let se=P,ae=P+de;se<ae;se+=3)g(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let A=new H,w=new H,z=new H,D=new H;function B(Y){z.fromBufferAttribute(s,Y),D.copy(z);let R=o[Y];A.copy(R),A.sub(z.multiplyScalar(z.dot(R))).normalize(),w.crossVectors(D,R);let P=w.dot(l[Y])<0?-1:1;a.setXYZW(Y,A.x,A.y,A.z,P)}for(let Y=0,R=L.length;Y<R;++Y){let E=L[Y],P=E.start,de=E.count;for(let se=P,ae=P+de;se<ae;se+=3)B(e.getX(se+0)),B(e.getX(se+1)),B(e.getX(se+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,u=new H,h=new H,m=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),S=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,d=new u.constructor(l.length*h),f=0,_=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)d[_++]=u[f++]}return new wt(d,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,d=u.length;m<d;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tm=new zn,Wr=new Qr,cc=new Sr,nm=new H,uc=new H,hc=new H,fc=new H,Df=new H,dc=new H,im=new H,pc=new H,pn=class extends Bi{constructor(e=new An,t=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Df.fromBufferAttribute(m,e),a?dc.addScaledVector(Df,h):dc.addScaledVector(Df.sub(t),h))}t.add(dc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),Wr.copy(e.ray).recast(e.near),!(cc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(cc,nm)===null||Wr.origin.distanceToSquared(nm)>(e.far-e.near)**2))&&(tm.copy(r).invert(),Wr.copy(e.ray).applyMatrix4(tm),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let w=L,z=A;w<z;w+=3){let D=o.getX(w),B=o.getX(w+1),Y=o.getX(w+2);s=mc(this,g,e,n,u,h,m,D,B,Y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let L=o.getX(v),A=o.getX(v+1),w=o.getX(v+2);s=mc(this,a,e,n,u,h,m,L,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],L=Math.max(v.start,f.start),A=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let w=L,z=A;w<z;w+=3){let D=w,B=w+1,Y=w+2;s=mc(this,g,e,n,u,h,m,D,B,Y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let L=v,A=v+1,w=v+2;s=mc(this,a,e,n,u,h,m,L,A,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,a,o){let l;if(e.side===yi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xs,o),l===null)return null;pc.copy(o),pc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(pc);return u<t.near||u>t.far?null:{distance:u,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,uc),i.getVertexPosition(l,hc),i.getVertexPosition(u,fc);let h=Hg(i,e,t,n,uc,hc,fc,im);if(h){let m=new H;_r.getBarycoord(im,uc,hc,fc,m),s&&(h.uv=_r.getInterpolatedAttribute(s,o,l,u,m,new Fe)),r&&(h.uv1=_r.getInterpolatedAttribute(r,o,l,u,m,new Fe)),a&&(h.normal=_r.getInterpolatedAttribute(a,o,l,u,m,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new H,materialIndex:0};_r.getNormal(uc,hc,fc,d.normal),h.face=d,h.barycoord=m}return h}var $a=class i extends An{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ln(u,3)),this.setAttribute("normal",new Ln(h,3)),this.setAttribute("uv",new Ln(m,2));function _(S,v,g,L,A,w,z,D,B,Y,R){let E=w/B,P=z/Y,de=w/2,se=z/2,ae=D/2,xe=B+1,X=Y+1,De=0,te=0,ke=new H;for(let He=0;He<X;He++){let ct=He*P-se;for(let zt=0;zt<xe;zt++){let hn=zt*E-de;ke[S]=hn*L,ke[v]=ct*A,ke[g]=ae,u.push(ke.x,ke.y,ke.z),ke[S]=0,ke[v]=0,ke[g]=D>0?1:-1,h.push(ke.x,ke.y,ke.z),m.push(zt/B),m.push(1-He/Y),De+=1}}for(let He=0;He<Y;He++)for(let ct=0;ct<B;ct++){let zt=d+ct+xe*He,hn=d+ct+xe*(He+1),pe=d+(ct+1)+xe*(He+1),Be=d+(ct+1)+xe*He;l.push(zt,hn,Be),l.push(hn,pe,Be),te+=6}o.addGroup(f,te,R),f+=te,d+=De}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ri(i){let e={};for(let t=0;t<i.length;t++){let n=oa(i[t]);for(let s in n)e[s]=n[s]}return e}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ln.workingColorSpace}var er={clone:oa,merge:Ri},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oa(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ko=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new H,sm=new Fe,rm=new Fe,wi=class extends Ko{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,sm,rm),t.subVectors(rm,sm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(df*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Va=-90,Ga=1,Uc=class extends Bi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(Va,Ga,e,t);s.layers=this.layers,this.add(s);let r=new wi(Va,Ga,e,t);r.layers=this.layers,this.add(r);let a=new wi(Va,Ga,e,t);a.layers=this.layers,this.add(a);let o=new wi(Va,Ga,e,t);o.layers=this.layers,this.add(o);let l=new wi(Va,Ga,e,t);l.layers=this.layers,this.add(l);let u=new wi(Va,Ga,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$o=class extends Ai{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:ia,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ki}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $a(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:_s});r.uniforms.tEquirect.value=t;let a=new pn(s,r),o=t.minFilter;return t.minFilter===Rr&&(t.minFilter=Ki),new Uc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Jo=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ja=class extends Ai{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Ti,h=Ti,m,d){super(null,a,o,l,u,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uf=new H,qg=new H,Xg=new qt,is=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uf.subVectors(n,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(Uf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Sr,gc=new H,Qo=class{constructor(e=new is,t=new is,n=new is,s=new is,r=new is,a=new is){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cs){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],d=s[7],f=s[8],_=s[9],S=s[10],v=s[11],g=s[12],L=s[13],A=s[14],w=s[15];if(n[0].setComponents(l-r,d-u,v-f,w-g).normalize(),n[1].setComponents(l+r,d+u,v+f,w+g).normalize(),n[2].setComponents(l+a,d+h,v+_,w+L).normalize(),n[3].setComponents(l-a,d-h,v-_,w-L).normalize(),n[4].setComponents(l-o,d-m,v-S,w-A).normalize(),t===Cs)n[5].setComponents(l+o,d+m,v+S,w+A).normalize();else if(t===Wo)n[5].setComponents(o,m,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nc=class extends $s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new H,Oc=new H,am=new zn,zo=new Qr,vc=new Sr,Ff=new H,om=new H,zc=class extends Bi{constructor(e=new An,t=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),Oc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(Oc);e.setAttribute("lineDistance",new Ln(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;am.copy(s).invert(),zo.copy(e.ray).applyMatrix4(am);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=h.getX(S),L=h.getX(S+1),A=xc(this,e,zo,l,g,L);A&&t.push(A)}if(this.isLineLoop){let S=h.getX(_-1),v=h.getX(f),g=xc(this,e,zo,l,S,v);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=xc(this,e,zo,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=xc(this,e,zo,l,_-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Bc.fromBufferAttribute(a,s),Oc.fromBufferAttribute(a,r),t.distanceSqToSegment(Bc,Oc,Ff,om)>n)return;Ff.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ff);if(!(l<e.near||l>e.far))return{distance:l,point:om.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var lm=new H,cm=new H,Js=class extends zc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lm.fromBufferAttribute(t,s),cm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lm.distanceTo(cm);e.setAttribute("lineDistance",new Ln(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kc=class extends $s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},um=new zn,Wf=new Qr,_c=new Sr,yc=new H,Er=class extends Bi{constructor(e=new An,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;um.copy(s).invert(),Wf.copy(e.ray).applyMatrix4(um);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,S=f;_<S;_++){let v=u.getX(_);yc.fromBufferAttribute(m,v),hm(yc,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let _=d,S=f;_<S;_++)yc.fromBufferAttribute(m,_),hm(yc,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hm(i,e,t,n,s,r,a){let o=Wf.distanceSqToPoint(i);if(o<t){let l=new H;Wf.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ps=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},jo=class extends Ai{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ki,this.magFilter=r!==void 0?r:Ki,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var el=class extends Ai{constructor(e,t,n,s,r,a,o,l,u,h=Zr){if(h!==Zr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zr&&(n=Cr),n===void 0&&h===$r&&(n=ra),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ti,this.minFilter=l!==void 0?l:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Fe:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,s=[],r=[],a=[],o=new H,l=new zn;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(sn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(sn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qa=class extends $i{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*m+this.aX,u=d*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hc=class extends Qa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mc=new H,Nf=new vd,Bf=new vd,Of=new vd,Vc=class extends $i{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(Mc.subVectors(s[0],s[1]).add(s[0]),u=Mc);let m=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),Nf.initNonuniformCatmullRom(u.x,m.x,d.x,h.x,_,S,v),Bf.initNonuniformCatmullRom(u.y,m.y,d.y,h.y,_,S,v),Of.initNonuniformCatmullRom(u.z,m.z,d.z,h.z,_,S,v)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(u.x,m.x,d.x,h.x,this.tension),Bf.initCatmullRom(u.y,m.y,d.y,h.y,this.tension),Of.initCatmullRom(u.z,m.z,d.z,h.z,this.tension));return n.set(Nf.calc(l),Bf.calc(l),Of.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Zg(i,e){let t=1-i;return t*t*e}function Yg(i,e){return 2*(1-i)*i*e}function Kg(i,e){return i*i*e}function ko(i,e,t,n){return Zg(i,e)+Yg(i,t)+Kg(i,n)}function $g(i,e){let t=1-i;return t*t*t*e}function Jg(i,e){let t=1-i;return 3*t*t*i*e}function Qg(i,e){return 3*(1-i)*i*i*e}function jg(i,e){return i*i*i*e}function Ho(i,e,t,n,s){return $g(i,e)+Jg(i,t)+Qg(i,n)+jg(i,s)}var tl=class extends $i{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(e,s.x,r.x,a.x,o.x),Ho(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gc=class extends $i{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(e,s.x,r.x,a.x,o.x),Ho(e,s.y,r.y,a.y,o.y),Ho(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends $i{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends $i{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends $i{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends $i{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y),ko(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(fm(o,l.x,u.x,h.x,m.x),fm(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},qf=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:Vc,CubicBezierCurve:tl,CubicBezierCurve3:Gc,EllipseCurve:Qa,LineCurve:nl,LineCurve3:Wc,QuadraticBezierCurve:il,QuadraticBezierCurve3:qc,SplineCurve:sl}),Xc=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qf[s.type]().fromJSON(s))}return this}},rl=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new il(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new tl(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Qa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ja=class extends rl{constructor(e){super(e),this.uuid=so(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rl().fromJSON(s))}return this}},ev={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=s0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,d,f;if(n&&(r=rv(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let _=t;_<s;_+=t)m=i[_],d=i[_+1],m<o&&(o=m),d<l&&(l=d),m>u&&(u=m),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return al(r,a,t,o,l,f,0),a}};function s0(i,e,t,n,s){let r,a;if(s===gv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=dm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=dm(r,i[r],i[r+1],a);return a&&eh(a,a.next)&&(ll(a),a=a.next),a}function ea(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(eh(t,t.next)||Hn(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function al(i,e,t,n,s,r,a){if(!i)return;!a&&r&&uv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?nv(i,n,s,r):tv(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),ll(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=iv(ea(i),e,t),al(i,e,t,n,s,r,2)):a===2&&sv(i,e,t,n,s,r):al(ea(i),e,t,n,s,r,1);break}}}function tv(i){let e=i.prev,t=i,n=i.next;if(Hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=m&&_.y<=f&&Wa(s,o,r,l,a,u,_.x,_.y)&&Hn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function nv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,_=h<m?h<d?h:d:m<d?m:d,S=o>l?o>u?o:u:l>u?l:u,v=h>m?h>d?h:d:m>d?m:d,g=Xf(f,_,e,t,n),L=Xf(S,v,e,t,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=g&&w&&w.z<=L;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Wa(o,h,l,m,u,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=f&&w.x<=S&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&Wa(o,h,l,m,u,d,w.x,w.y)&&Hn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Wa(o,h,l,m,u,d,A.x,A.y)&&Hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=L;){if(w.x>=f&&w.x<=S&&w.y>=_&&w.y<=v&&w!==s&&w!==a&&Wa(o,h,l,m,u,d,w.x,w.y)&&Hn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function iv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!eh(s,r)&&r0(s,n,n.next,r)&&ol(s,r)&&ol(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ll(n),ll(n.next),n=i=r),n=n.next}while(n!==i);return ea(n)}function sv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dv(a,o)){let l=a0(a,o);a=ea(a,a.next),l=ea(l,l.next),al(a,e,t,n,s,r,0),al(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rv(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=s0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(fv(u));for(s.sort(av),r=0;r<s.length;r++)t=ov(s[r],t);return t}function av(i,e){return i.x-e.x}function ov(i,e){let t=lv(i,e);if(!t)return e;let n=a0(t,i);return ea(n,n.next),ea(t,t.next)}function lv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Wa(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),ol(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&cv(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function cv(i,e){return Hn(i.prev,i,e.prev)<0&&Hn(e.next,i,i.next)<0}function uv(i,e,t,n){let s=i;do s.z===0&&(s.z=Xf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hv(s)}function hv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Xf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wa(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pv(i,e)&&(ol(i,e)&&ol(e,i)&&mv(i,e)&&(Hn(i.prev,i,e.prev)||Hn(i,e.prev,e))||eh(i,e)&&Hn(i.prev,i,i.next)>0&&Hn(e.prev,e,e.next)>0)}function Hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function eh(i,e){return i.x===e.x&&i.y===e.y}function r0(i,e,t,n){let s=Sc(Hn(i,e,t)),r=Sc(Hn(i,e,n)),a=Sc(Hn(t,n,i)),o=Sc(Hn(t,n,e));return!!(s!==r&&a!==o||s===0&&bc(i,t,e)||r===0&&bc(i,n,e)||a===0&&bc(t,i,n)||o===0&&bc(t,e,n))}function bc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function pv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&r0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ol(i,e){return Hn(i.prev,i,i.next)<0?Hn(i,e,i.next)>=0&&Hn(i,i.prev,e)>=0:Hn(i,e,i.prev)<0||Hn(i,i.next,e)<0}function mv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function a0(i,e){let t=new Zf(i.i,i.x,i.y),n=new Zf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dm(i,e,t,n){let s=new Zf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ll(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Xa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pm(e),mm(n,e);let a=e.length;t.forEach(pm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mm(n,t[l]);let o=ev.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function pm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cl=class i extends An{constructor(e=new ja([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Ln(s,3)),this.setAttribute("uv",new Ln(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:vv,A,w=!1,z,D,B,Y;g&&(A=g.getSpacedPoints(h),w=!0,d=!1,z=g.computeFrenetFrames(h,!1),D=new H,B=new H,Y=new H),d||(v=0,f=0,_=0,S=0);let R=o.extractPoints(u),E=R.shape,P=R.holes;if(!Xa.isClockWise(E)){E=E.reverse();for(let ye=0,Ae=P.length;ye<Ae;ye++){let I=P[ye];Xa.isClockWise(I)&&(P[ye]=I.reverse())}}let se=Xa.triangulateShape(E,P),ae=E;for(let ye=0,Ae=P.length;ye<Ae;ye++){let I=P[ye];E=E.concat(I)}function xe(ye,Ae,I){return Ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(Ae,I)}let X=E.length,De=se.length;function te(ye,Ae,I){let vt,Ee,Ve,Ne=ye.x-Ae.x,At=ye.y-Ae.y,Qe=I.x-ye.x,T=I.y-ye.y,M=Ne*Ne+At*At,K=Ne*T-At*Qe;if(Math.abs(K)>Number.EPSILON){let ue=Math.sqrt(M),be=Math.sqrt(Qe*Qe+T*T),he=Ae.x-At/ue,dt=Ae.y+Ne/ue,ze=I.x-T/be,rt=I.y+Qe/be,Kt=((ze-he)*T-(rt-dt)*Qe)/(Ne*T-At*Qe);vt=he+Ne*Kt-ye.x,Ee=dt+At*Kt-ye.y;let Se=vt*vt+Ee*Ee;if(Se<=2)return new Fe(vt,Ee);Ve=Math.sqrt(Se/2)}else{let ue=!1;Ne>Number.EPSILON?Qe>Number.EPSILON&&(ue=!0):Ne<-Number.EPSILON?Qe<-Number.EPSILON&&(ue=!0):Math.sign(At)===Math.sign(T)&&(ue=!0),ue?(vt=-At,Ee=Ne,Ve=Math.sqrt(M)):(vt=Ne,Ee=At,Ve=Math.sqrt(M/2))}return new Fe(vt/Ve,Ee/Ve)}let ke=[];for(let ye=0,Ae=ae.length,I=Ae-1,vt=ye+1;ye<Ae;ye++,I++,vt++)I===Ae&&(I=0),vt===Ae&&(vt=0),ke[ye]=te(ae[ye],ae[I],ae[vt]);let He=[],ct,zt=ke.concat();for(let ye=0,Ae=P.length;ye<Ae;ye++){let I=P[ye];ct=[];for(let vt=0,Ee=I.length,Ve=Ee-1,Ne=vt+1;vt<Ee;vt++,Ve++,Ne++)Ve===Ee&&(Ve=0),Ne===Ee&&(Ne=0),ct[vt]=te(I[vt],I[Ve],I[Ne]);He.push(ct),zt=zt.concat(ct)}for(let ye=0;ye<v;ye++){let Ae=ye/v,I=f*Math.cos(Ae*Math.PI/2),vt=_*Math.sin(Ae*Math.PI/2)+S;for(let Ee=0,Ve=ae.length;Ee<Ve;Ee++){let Ne=xe(ae[Ee],ke[Ee],vt);we(Ne.x,Ne.y,-I)}for(let Ee=0,Ve=P.length;Ee<Ve;Ee++){let Ne=P[Ee];ct=He[Ee];for(let At=0,Qe=Ne.length;At<Qe;At++){let T=xe(Ne[At],ct[At],vt);we(T.x,T.y,-I)}}}let hn=_+S;for(let ye=0;ye<X;ye++){let Ae=d?xe(E[ye],zt[ye],hn):E[ye];w?(B.copy(z.normals[0]).multiplyScalar(Ae.x),D.copy(z.binormals[0]).multiplyScalar(Ae.y),Y.copy(A[0]).add(B).add(D),we(Y.x,Y.y,Y.z)):we(Ae.x,Ae.y,0)}for(let ye=1;ye<=h;ye++)for(let Ae=0;Ae<X;Ae++){let I=d?xe(E[Ae],zt[Ae],hn):E[Ae];w?(B.copy(z.normals[ye]).multiplyScalar(I.x),D.copy(z.binormals[ye]).multiplyScalar(I.y),Y.copy(A[ye]).add(B).add(D),we(Y.x,Y.y,Y.z)):we(I.x,I.y,m/h*ye)}for(let ye=v-1;ye>=0;ye--){let Ae=ye/v,I=f*Math.cos(Ae*Math.PI/2),vt=_*Math.sin(Ae*Math.PI/2)+S;for(let Ee=0,Ve=ae.length;Ee<Ve;Ee++){let Ne=xe(ae[Ee],ke[Ee],vt);we(Ne.x,Ne.y,m+I)}for(let Ee=0,Ve=P.length;Ee<Ve;Ee++){let Ne=P[Ee];ct=He[Ee];for(let At=0,Qe=Ne.length;At<Qe;At++){let T=xe(Ne[At],ct[At],vt);w?we(T.x,T.y+A[h-1].y,A[h-1].x+I):we(T.x,T.y,m+I)}}}pe(),Be();function pe(){let ye=s.length/3;if(d){let Ae=0,I=X*Ae;for(let vt=0;vt<De;vt++){let Ee=se[vt];ot(Ee[2]+I,Ee[1]+I,Ee[0]+I)}Ae=h+v*2,I=X*Ae;for(let vt=0;vt<De;vt++){let Ee=se[vt];ot(Ee[0]+I,Ee[1]+I,Ee[2]+I)}}else{for(let Ae=0;Ae<De;Ae++){let I=se[Ae];ot(I[2],I[1],I[0])}for(let Ae=0;Ae<De;Ae++){let I=se[Ae];ot(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(ye,s.length/3-ye,0)}function Be(){let ye=s.length/3,Ae=0;mt(ae,Ae),Ae+=ae.length;for(let I=0,vt=P.length;I<vt;I++){let Ee=P[I];mt(Ee,Ae),Ae+=Ee.length}n.addGroup(ye,s.length/3-ye,1)}function mt(ye,Ae){let I=ye.length;for(;--I>=0;){let vt=I,Ee=I-1;Ee<0&&(Ee=ye.length-1);for(let Ve=0,Ne=h+v*2;Ve<Ne;Ve++){let At=X*Ve,Qe=X*(Ve+1),T=Ae+vt+At,M=Ae+Ee+At,K=Ae+Ee+Qe,ue=Ae+vt+Qe;gt(T,M,K,ue)}}}function we(ye,Ae,I){l.push(ye),l.push(Ae),l.push(I)}function ot(ye,Ae,I){Tt(ye),Tt(Ae),Tt(I);let vt=s.length/3,Ee=L.generateTopUV(n,s,vt-3,vt-2,vt-1);Pt(Ee[0]),Pt(Ee[1]),Pt(Ee[2])}function gt(ye,Ae,I,vt){Tt(ye),Tt(Ae),Tt(vt),Tt(Ae),Tt(I),Tt(vt);let Ee=s.length/3,Ve=L.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);Pt(Ve[0]),Pt(Ve[1]),Pt(Ve[3]),Pt(Ve[1]),Pt(Ve[2]),Pt(Ve[3])}function Tt(ye){s.push(l[ye*3+0]),s.push(l[ye*3+1]),s.push(l[ye*3+2])}function Pt(ye){r.push(ye.x),r.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qf[s.type]().fromJSON(s)),new i(n,e.options)}},vv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Fe(r,a),new Fe(o,l),new Fe(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],S=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Fe(a,1-l),new Fe(u,1-m),new Fe(d,1-_),new Fe(S,1-g)]:[new Fe(o,1-l),new Fe(h,1-m),new Fe(f,1-_),new Fe(v,1-g)]}};function xv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class i extends An{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,d=t/l,f=[],_=[],S=[],v=[];for(let g=0;g<h;g++){let L=g*d-a;for(let A=0;A<u;A++){let w=A*m-r;_.push(w,-L,0),S.push(0,0,1),v.push(A/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let L=0;L<o;L++){let A=L+u*g,w=L+u*(g+1),z=L+1+u*(g+1),D=L+1+u*g;f.push(A,w,D),f.push(w,z,D)}this.setIndex(f),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(S,3)),this.setAttribute("uv",new Ln(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ul=class i extends An{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new H,d=new H,f=[],_=[],S=[],v=[];for(let g=0;g<=n;g++){let L=[],A=g/n,w=0;g===0&&a===0?w=.5/t:g===n&&l===Math.PI&&(w=-.5/t);for(let z=0;z<=t;z++){let D=z/t;m.x=-e*Math.cos(s+D*r)*Math.sin(a+A*o),m.y=e*Math.cos(a+A*o),m.z=e*Math.sin(s+D*r)*Math.sin(a+A*o),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),v.push(D+w,1-A),L.push(u++)}h.push(L)}for(let g=0;g<n;g++)for(let L=0;L<t;L++){let A=h[g][L+1],w=h[g][L],z=h[g+1][L],D=h[g+1][L+1];(g!==0||a>0)&&f.push(A,w,D),(g!==n-1||l<Math.PI)&&f.push(w,z,D)}this.setIndex(f),this.setAttribute("position",new Ln(_,3)),this.setAttribute("normal",new Ln(S,3)),this.setAttribute("uv",new Ln(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hl=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zc=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ec(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ta=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends ta{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kf:r=e,o=2*t-n;break;case Hf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kf:a=e,l=2*n-t;break;case Hf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),S=_*_,v=S*_,g=-d*v+2*d*S-d*_,L=(1+d)*v+(-1.5-2*d)*S+(-.5+d)*_+1,A=(-1-f)*v+(1.5+f)*S+.5*_,w=f*v-f*S;for(let z=0;z!==o;++z)r[z]=g*a[h+z]+L*a[u+z]+A*a[l+z]+w*a[m+z];return r}},$c=class extends ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*m+a[l+d]*h;return r}},Jc=class extends ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rs=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ec(t,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ec(e.times,Array),values:Ec(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_v(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let _=0;_!==n;++_){let S=t[m+_];if(S!==t[d+_]||S!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=Cc;var wr=class extends rs{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Vo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends rs{};Qc.prototype.ValueTypeName="color";var jc=class extends rs{};jc.prototype.ValueTypeName="number";var eu=class extends ta{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)ei.slerpFlat(r,0,a,u-o,a,u,l);return r}},fl=class extends rs{InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends rs{constructor(e,t,n){super(e,t,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Vo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends rs{};tu.prototype.ValueTypeName="vector";var Yf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=u.length;m<d;m+=2){let f=u[m],_=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},o0=new nu,eo=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var iu=class extends eo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ya("img");function l(){h(),Yf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var dl=class extends eo{constructor(e){super(e)}load(e,t,n,s){let r=new Ai,a=new iu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var to=class extends Ko{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var su=class extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},na=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gm(){return performance.now()}var xd="\\[\\]\\.:\\/",yv=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",Mv="[^"+xd.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",_d),Sv=/(WCOD+)?/.source.replace("WCOD",Mv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),Tv=new RegExp("^"+bv+Sv+Ev+wv+"$"),Av=["material","materials","bones","map"],Kf=class{constructor(e,t,n){let s=n||In.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},In=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};In.Composite=Kf;In.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};In.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};In.prototype.GetterByBindingType=[In.prototype._getValue_direct,In.prototype._getValue_array,In.prototype._getValue_arrayElement,In.prototype._getValue_toArray];In.prototype.SetterByBindingTypeAndVersioning=[[In.prototype._setValue_direct,In.prototype._setValue_direct_setNeedsUpdate,In.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[In.prototype._setValue_array,In.prototype._setValue_array_setNeedsUpdate,In.prototype._setValue_array_setMatrixWorldNeedsUpdate],[In.prototype._setValue_arrayElement,In.prototype._setValue_arrayElement_setNeedsUpdate,In.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[In.prototype._setValue_fromArray,In.prototype._setValue_fromArray_setNeedsUpdate,In.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _M=new Float32Array(1);var vm=new zn,pl=class{constructor(e,t,n=0,s=1/0){this.ray=new Qr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,n=[]){return $f(e,this,n,t),n.sort(xm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$f(e[s],this,n,t);return n.sort(xm),n}};function xm(i,e){return i.distance-e.distance}function $f(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$f(r[a],e,t,!0)}}function yd(i,e,t,n){let s=Rv(n);switch(t){case ad:return i*e;case ld:return i*e;case cd:return i*e*2;case ud:return i*e/s.components*s.byteLength;case wu:return i*e/s.components*s.byteLength;case hd:return i*e*2/s.components*s.byteLength;case Tu:return i*e*2/s.components*s.byteLength;case od:return i*e*3/s.components*s.byteLength;case zi:return i*e*4/s.components*s.byteLength;case Au:return i*e*4/s.components*s.byteLength;case vl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cu:case Iu:return Math.max(i,16)*Math.max(e,8)/4;case Ru:case Pu:return Math.max(i,8)*Math.max(e,8)/2;case Lu:case Du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Ku:case $u:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fd:case Ju:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qu:case ju:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(i){switch(i){case Ls:case id:return{byteLength:1,components:1};case io:case sd:case Ui:return{byteLength:2,components:1};case Su:case Eu:return{byteLength:2,components:4};case Cr:case bu:case as:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function I0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pv(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<m.length;f++){let _=m[d],S=m[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let f=0,_=m.length;f<_;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Cx=`struct PhysicalMaterial {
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
}`,Px=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ux=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,ey=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Iv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Uv,alphatest_fragment:Fv,alphatest_pars_fragment:Nv,aomap_fragment:Bv,aomap_pars_fragment:Ov,batching_pars_vertex:zv,batching_vertex:kv,begin_vertex:Hv,beginnormal_vertex:Vv,bsdfs:Gv,iridescence_fragment:Wv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:Kv,color_fragment:$v,color_pars_fragment:Jv,color_pars_vertex:Qv,color_vertex:jv,common:ex,cube_uv_reflection_fragment:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ax,colorspace_fragment:ox,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:ux,envmap_pars_fragment:hx,envmap_pars_vertex:fx,envmap_physical_pars_fragment:Sx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:vx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:_x,lights_lambert_fragment:yx,lights_lambert_pars_fragment:Mx,lights_pars_begin:bx,lights_toon_fragment:Ex,lights_toon_pars_fragment:wx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:Px,lights_fragment_maps:Ix,lights_fragment_end:Lx,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Ux,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Nx,map_fragment:Bx,map_pars_fragment:Ox,map_particle_fragment:zx,map_particle_pars_fragment:kx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Gx,morphcolor_vertex:Wx,morphnormal_vertex:qx,morphtarget_pars_vertex:Xx,morphtarget_vertex:Zx,normal_fragment_begin:Yx,normal_fragment_maps:Kx,normal_pars_fragment:$x,normal_pars_vertex:Jx,normal_vertex:Qx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:i_,opaque_fragment:s_,packing:r_,premultiplied_alpha_fragment:a_,project_vertex:o_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:d_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:v_,skinning_vertex:x_,skinnormal_vertex:__,specularmap_fragment:y_,specularmap_pars_fragment:M_,tonemapping_fragment:b_,tonemapping_pars_fragment:S_,transmission_fragment:E_,transmission_pars_fragment:w_,uv_pars_fragment:T_,uv_pars_vertex:A_,uv_vertex:R_,worldpos_vertex:C_,background_vert:P_,background_frag:I_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:U_,cube_frag:F_,depth_vert:N_,depth_frag:B_,distanceRGBA_vert:O_,distanceRGBA_frag:z_,equirect_vert:k_,equirect_frag:H_,linedashed_vert:V_,linedashed_frag:G_,meshbasic_vert:W_,meshbasic_frag:q_,meshlambert_vert:X_,meshlambert_frag:Z_,meshmatcap_vert:Y_,meshmatcap_frag:K_,meshnormal_vert:$_,meshnormal_frag:J_,meshphong_vert:Q_,meshphong_frag:j_,meshphysical_vert:ey,meshphysical_frag:ty,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:ay,shadow_frag:oy,sprite_vert:ly,sprite_frag:cy},Ke={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ds={basic:{uniforms:Ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ri([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ri([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ri([Ke.points,Ke.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ri([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ri([Ke.common,Ke.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ri([Ke.sprite,Ke.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ri([Ke.common,Ke.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ri([Ke.lights,Ke.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ds.physical={uniforms:Ri([Ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var th={r:0,b:0,g:0},la=new ss,uy=new zn;function hy(i,e,t,n,s,r,a){let o=new Ht(0),l=r===!0?0:1,u,h,m=null,d=0,f=null;function _(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function S(A){let w=!1,z=_(A);z===null?g(o,l):z&&z.isColor&&(g(z,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,w){let z=_(w);z&&(z.isCubeTexture||z.mapping===ml)?(h===void 0&&(h=new pn(new $a(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:oa(Ds.backgroundCube.uniforms),vertexShader:Ds.backgroundCube.vertexShader,fragmentShader:Ds.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,B,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),la.copy(w.backgroundRotation),la.x*=-1,la.y*=-1,la.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(la.y*=-1,la.z*=-1),h.material.uniforms.envMap.value=z,h.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uy.makeRotationFromEuler(la)),h.material.toneMapped=ln.getTransfer(z.colorSpace)!==_n,(m!==z||d!==z.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=z,d=z.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new pn(new Oi(2,2),new Gt({name:"BackgroundMaterial",uniforms:oa(Ds.background.uniforms),vertexShader:Ds.background.vertexShader,fragmentShader:Ds.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=ln.getTransfer(z.colorSpace)!==_n,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||d!==z.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=z,d=z.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function g(A,w){A.getRGB(th,gd(i)),n.buffers.color.setClear(th.r,th.g,th.b,w,a)}function L(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,g(o,l)},render:S,addToRenderList:v,dispose:L}}function fy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(E,P,de,se,ae){let xe=!1,X=m(se,de,P);r!==X&&(r=X,u(r.object)),xe=f(E,se,de,ae),xe&&_(E,se,de,ae),ae!==null&&e.update(ae,i.ELEMENT_ARRAY_BUFFER),(xe||a)&&(a=!1,w(E,P,de,se),ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function l(){return i.createVertexArray()}function u(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function m(E,P,de){let se=de.wireframe===!0,ae=n[E.id];ae===void 0&&(ae={},n[E.id]=ae);let xe=ae[P.id];xe===void 0&&(xe={},ae[P.id]=xe);let X=xe[se];return X===void 0&&(X=d(l()),xe[se]=X),X}function d(E){let P=[],de=[],se=[];for(let ae=0;ae<t;ae++)P[ae]=0,de[ae]=0,se[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:de,attributeDivisors:se,object:E,attributes:{},index:null}}function f(E,P,de,se){let ae=r.attributes,xe=P.attributes,X=0,De=de.getAttributes();for(let te in De)if(De[te].location>=0){let He=ae[te],ct=xe[te];if(ct===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),He===void 0||He.attribute!==ct||ct&&He.data!==ct.data)return!0;X++}return r.attributesNum!==X||r.index!==se}function _(E,P,de,se){let ae={},xe=P.attributes,X=0,De=de.getAttributes();for(let te in De)if(De[te].location>=0){let He=xe[te];He===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(He=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(He=E.instanceColor));let ct={};ct.attribute=He,He&&He.data&&(ct.data=He.data),ae[te]=ct,X++}r.attributes=ae,r.attributesNum=X,r.index=se}function S(){let E=r.newAttributes;for(let P=0,de=E.length;P<de;P++)E[P]=0}function v(E){g(E,0)}function g(E,P){let de=r.newAttributes,se=r.enabledAttributes,ae=r.attributeDivisors;de[E]=1,se[E]===0&&(i.enableVertexAttribArray(E),se[E]=1),ae[E]!==P&&(i.vertexAttribDivisor(E,P),ae[E]=P)}function L(){let E=r.newAttributes,P=r.enabledAttributes;for(let de=0,se=P.length;de<se;de++)P[de]!==E[de]&&(i.disableVertexAttribArray(de),P[de]=0)}function A(E,P,de,se,ae,xe,X){X===!0?i.vertexAttribIPointer(E,P,de,ae,xe):i.vertexAttribPointer(E,P,de,se,ae,xe)}function w(E,P,de,se){S();let ae=se.attributes,xe=de.getAttributes(),X=P.defaultAttributeValues;for(let De in xe){let te=xe[De];if(te.location>=0){let ke=ae[De];if(ke===void 0&&(De==="instanceMatrix"&&E.instanceMatrix&&(ke=E.instanceMatrix),De==="instanceColor"&&E.instanceColor&&(ke=E.instanceColor)),ke!==void 0){let He=ke.normalized,ct=ke.itemSize,zt=e.get(ke);if(zt===void 0)continue;let hn=zt.buffer,pe=zt.type,Be=zt.bytesPerElement,mt=pe===i.INT||pe===i.UNSIGNED_INT||ke.gpuType===bu;if(ke.isInterleavedBufferAttribute){let we=ke.data,ot=we.stride,gt=ke.offset;if(we.isInstancedInterleavedBuffer){for(let Tt=0;Tt<te.locationSize;Tt++)g(te.location+Tt,we.meshPerAttribute);E.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Tt=0;Tt<te.locationSize;Tt++)v(te.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,hn);for(let Tt=0;Tt<te.locationSize;Tt++)A(te.location+Tt,ct/te.locationSize,pe,He,ot*Be,(gt+ct/te.locationSize*Tt)*Be,mt)}else{if(ke.isInstancedBufferAttribute){for(let we=0;we<te.locationSize;we++)g(te.location+we,ke.meshPerAttribute);E.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let we=0;we<te.locationSize;we++)v(te.location+we);i.bindBuffer(i.ARRAY_BUFFER,hn);for(let we=0;we<te.locationSize;we++)A(te.location+we,ct/te.locationSize,pe,He,ct*Be,ct/te.locationSize*we*Be,mt)}}else if(X!==void 0){let He=X[De];if(He!==void 0)switch(He.length){case 2:i.vertexAttrib2fv(te.location,He);break;case 3:i.vertexAttrib3fv(te.location,He);break;case 4:i.vertexAttrib4fv(te.location,He);break;default:i.vertexAttrib1fv(te.location,He)}}}}L()}function z(){Y();for(let E in n){let P=n[E];for(let de in P){let se=P[de];for(let ae in se)h(se[ae].object),delete se[ae];delete P[de]}delete n[E]}}function D(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let de in P){let se=P[de];for(let ae in se)h(se[ae].object),delete se[ae];delete P[de]}delete n[E.id]}function B(E){for(let P in n){let de=n[P];if(de[E.id]===void 0)continue;let se=de[E.id];for(let ae in se)h(se[ae].object),delete se[ae];delete de[E.id]}}function Y(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Y,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:D,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:v,disableUnusedAttributes:L}}function dy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let _=0;_<m;_++)f+=h[_];t.update(f,n,1)}function l(u,h,m,d){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<u.length;_++)a(u[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,m);let _=0;for(let S=0;S<m;S++)_+=h[S]*d[S];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function py(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==zi&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let Y=B===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ls&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==as&&!Y)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:z,maxSamples:D}}function my(i){let e=this,t=null,n=0,s=!1,r=!1,a=new is,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=h(m,d,0)},this.setState=function(m,d,f){let _=m.clippingPlanes,S=m.clipIntersection,v=m.clipShadows,g=i.get(m);if(!s||_===null||_.length===0||r&&!v)r?h(null):u();else{let L=r?0:n,A=L*4,w=g.clippingState||null;l.value=w,w=h(_,d,A,f);for(let z=0;z!==A;++z)w[z]=t[z];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,d,f,_){let S=m!==null?m.length:0,v=null;if(S!==0){if(v=l.value,_!==!0||v===null){let g=f+S*4,L=d.matrixWorldInverse;o.getNormalMatrix(L),(v===null||v.length<g)&&(v=new Float32Array(g));for(let A=0,w=f;A!==S;++A,w+=4)a.copy(m[A]).applyMatrix4(L,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function gy(i){let e=new WeakMap;function t(a,o){return o===_u?a.mapping=ia:o===yu&&(a.mapping=sa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_u||o===yu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Fc(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ao=4,l0=[.125,.215,.35,.446,.526,.582],ha=20,Md=new to,c0=new Ht,bd=null,Sd=0,Ed=0,wd=!1,ua=(1+Math.sqrt(5))/2,ro=1/ua,u0=[new H(-ua,ro,0),new H(ua,ro,0),new H(-ro,0,ua),new H(ro,0,ua),new H(0,ua,-ro),new H(0,ua,ro),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],sh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){bd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bd,Sd,Ed),this._renderer.xr.enabled=wd,e.scissorTest=!1,nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ia||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ui,format:zi,colorSpace:Jr,depthBuffer:!1},s=h0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vy(r)),this._blurMaterial=xy(r,e,t)}return s}_compileMaterial(e){let t=new pn(this._lodPlanes[0],e);this._renderer.compile(t,Md)}_sceneToCubeUV(e,t,n,s){let o=new wi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(c0),h.toneMapping=Qs,h.autoClear=!1;let f=new jr({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),_=new pn(new $a,f),S=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,S=!0):(f.color.copy(c0),S=!0);for(let g=0;g<6;g++){let L=g%3;L===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):L===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let A=this._cubeSize;nh(s,L*A,g>2?A:0,A,A),h.setRenderTarget(s),S&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=m,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ia||e.mapping===sa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new pn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;nh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Md)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=u0[(s-r-1)%u0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new pn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ha-1),S=r/_,v=isFinite(r)?1+Math.floor(h*S):ha;v>ha&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ha}`);let g=[],L=0;for(let B=0;B<ha;++B){let Y=B/S,R=Math.exp(-Y*Y/2);g.push(R),B===0?L+=R:B<v&&(L+=2*R)}for(let B=0;B<g.length;B++)g[B]=g[B]/L;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=_,d.mipInt.value=A-n;let w=this._sizeLods[s],z=3*w*(s>A-ao?s-A+ao:0),D=4*(this._cubeSize-w);nh(t,z,D,3*w,2*w),l.setRenderTarget(t),l.render(m,Md)}};function vy(i){let e=[],t=[],n=[],s=i,r=i-ao+1+l0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ao?l=l0[a-i+ao-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,d=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,_=6,S=3,v=2,g=1,L=new Float32Array(S*_*f),A=new Float32Array(v*_*f),w=new Float32Array(g*_*f);for(let D=0;D<f;D++){let B=D%3*2/3-1,Y=D>2?0:-1,R=[B,Y,0,B+2/3,Y,0,B+2/3,Y+1,0,B,Y,0,B+2/3,Y+1,0,B,Y+1,0];L.set(R,S*_*D),A.set(d,v*_*D);let E=[D,D,D,D,D,D];w.set(E,g*_*D)}let z=new An;z.setAttribute("position",new wt(L,S)),z.setAttribute("uv",new wt(A,v)),z.setAttribute("faceIndex",new wt(w,g)),e.push(z),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function h0(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xy(i,e,t){let n=new Float32Array(ha),s=new H(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:ha,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function f0(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fd(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function d0(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Fd(){return`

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
	`}function _y(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===_u||l===yu,h=l===ia||l===sa;if(u||h){let m=e.get(o),d=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new sh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new sh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&aa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function My(i,e,t,n){let s={},r=new WeakMap;function a(m){let d=m.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(m,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(m){let d=m.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(m){let d=[],f=m.index,_=m.attributes.position,S=0;if(f!==null){let L=f.array;S=f.version;for(let A=0,w=L.length;A<w;A+=3){let z=L[A+0],D=L[A+1],B=L[A+2];d.push(z,D,D,B,B,z)}}else if(_!==void 0){let L=_.array;S=_.version;for(let A=0,w=L.length/3-1;A<w;A+=3){let z=A+0,D=A+1,B=A+2;d.push(z,D,D,B,B,z)}}else return;let v=new(md(d)?Yo:Zo)(d,1);v.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,v)}function h(m){let d=r.get(m);if(d){let f=m.index;f!==null&&d.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function by(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let v=0;for(let g=0;g<_;g++)v+=f[g];t.update(v,n,1)}function m(d,f,_,S){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)u(d[g]/a,f[g],S[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,S,0,_);let g=0;for(let L=0;L<_;L++)g+=f[L]*S[L];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Sy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ey(i,e,t){let n=new WeakMap,s=new Mn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==m){let R=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let w=o.attributes.position.count*A,z=1;w>e.maxTextureSize&&(z=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let D=new Float32Array(w*z*4*m),B=new Xo(D,w,z,m);B.type=as,B.needsUpdate=!0;let Y=A*4;for(let E=0;E<m;E++){let P=v[E],de=g[E],se=L[E],ae=w*z*4*E;for(let xe=0;xe<P.count;xe++){let X=xe*Y;f===!0&&(s.fromBufferAttribute(P,xe),D[ae+X+0]=s.x,D[ae+X+1]=s.y,D[ae+X+2]=s.z,D[ae+X+3]=0),_===!0&&(s.fromBufferAttribute(de,xe),D[ae+X+4]=s.x,D[ae+X+5]=s.y,D[ae+X+6]=s.z,D[ae+X+7]=0),S===!0&&(s.fromBufferAttribute(se,xe),D[ae+X+8]=s.x,D[ae+X+9]=s.y,D[ae+X+10]=s.z,D[ae+X+11]=se.itemSize===4?s.w:1)}}d={count:m,texture:B,size:new Fe(w,z)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var L0=new Ai,p0=new el(1,1),D0=new Xo,U0=new Dc,F0=new $o,m0=[],g0=[],v0=new Float32Array(16),x0=new Float32Array(9),_0=new Float32Array(4);function lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ci(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ui(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ah(i,e){let t=g0[e];t===void 0&&(t=new Int32Array(e),g0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2fv(this.addr,e),ui(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ci(t,e))return;i.uniform3fv(this.addr,e),ui(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4fv(this.addr,e),ui(t,e)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;_0.set(n),i.uniformMatrix2fv(this.addr,!1,_0),ui(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;x0.set(n),i.uniformMatrix3fv(this.addr,!1,x0),ui(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),ui(t,n)}}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2iv(this.addr,e),ui(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;i.uniform3iv(this.addr,e),ui(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4iv(this.addr,e),ui(t,e)}}function By(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2uiv(this.addr,e),ui(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;i.uniform3uiv(this.addr,e),ui(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4uiv(this.addr,e),ui(t,e)}}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(p0.compareFunction=dd,r=p0):r=L0,t.setTexture2D(e||r,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||U0,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||F0,s)}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||D0,s)}function qy(i){switch(i){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Ny;case 5125:return By;case 36294:return Oy;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function Zy(i,e){let t=lo(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=lo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ky(i,e){let t=lo(e,this.size,4);i.uniform4fv(this.addr,t)}function $y(i,e){let t=lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){let t=lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qy(i,e){let t=lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function e1(i,e){i.uniform2iv(this.addr,e)}function t1(i,e){i.uniform3iv(this.addr,e)}function n1(i,e){i.uniform4iv(this.addr,e)}function i1(i,e){i.uniform1uiv(this.addr,e)}function s1(i,e){i.uniform2uiv(this.addr,e)}function r1(i,e){i.uniform3uiv(this.addr,e)}function a1(i,e){i.uniform4uiv(this.addr,e)}function o1(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||L0,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||U0,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||F0,r[a])}function u1(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||D0,r[a])}function h1(i){switch(i){case 5126:return Xy;case 35664:return Zy;case 35665:return Yy;case 35666:return Ky;case 35674:return $y;case 35675:return Jy;case 35676:return Qy;case 5124:case 35670:return jy;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}},Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}},Cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Td=/(\w+)(\])?(\[|\.)?/g;function y0(i,e){i.seq.push(e),i.map[e.id]=e}function f1(i,e,t){let n=i.name,s=n.length;for(Td.lastIndex=0;;){let r=Td.exec(n),a=Td.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){y0(t,u===void 0?new Ad(o,i,e):new Rd(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Cd(o),y0(t,m)),t=m}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);f1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function M0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d1=37297,p1=0;function m1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var b0=new qt;function g1(i){ln._getMatrix(b0,ln.workingColorSpace,i);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(ln.getTransfer(i)){case Go:return[e,"LinearTransferOETF"];case _n:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function S0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(e),a)}else return s}function v1(i,e){let t=g1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,e){let t;switch(e){case pu:t="Linear";break;case mu:t="Reinhard";break;case gu:t="Cineon";break;case vu:t="ACESFilmic";break;case xu:t="AgX";break;case no:t="Neutral";break;case km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new H;function _1(){ln.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function M1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bl(i){return i!==""}function E0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(i){return i.replace(S1,w1)}var E1=new Map;function w1(i,e){let t=Jt[e];if(t===void 0){let n=E1.get(e);if(n!==void 0)t=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pd(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(i){return i.replace(T1,A1)}function A1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function R1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Is&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ia:case sa:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sa&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case td:e="ENVMAP_BLENDING_MULTIPLY";break;case Om:e="ENVMAP_BLENDING_MIX";break;case zm:e="ENVMAP_BLENDING_ADD";break}return e}function L1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=R1(t),u=C1(t),h=P1(t),m=I1(t),d=L1(t),f=y1(t),_=M1(r),S=s.createProgram(),v,g,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bl).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bl).join(`
`),g.length>0&&(g+=`
`)):(v=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),g=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qs?"#define TONE_MAPPING":"",t.toneMapping!==Qs?Jt.tonemapping_pars_fragment:"",t.toneMapping!==Qs?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bl).join(`
`)),a=Pd(a),a=E0(a,t),a=w0(a,t),o=Pd(o),o=E0(o,t),o=w0(o,t),a=T0(a),o=T0(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=L+v+a,w=L+g+o,z=M0(s,s.VERTEX_SHADER,A),D=M0(s,s.FRAGMENT_SHADER,w);s.attachShader(S,z),s.attachShader(S,D),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function B(P){if(i.debug.checkShaderErrors){let de=s.getProgramInfoLog(S).trim(),se=s.getShaderInfoLog(z).trim(),ae=s.getShaderInfoLog(D).trim(),xe=!0,X=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(xe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,z,D);else{let De=S0(s,z,"vertex"),te=S0(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+de+`
`+De+`
`+te)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(se===""||ae==="")&&(X=!1);X&&(P.diagnostics={runnable:xe,programLog:de,vertexShader:{log:se,prefix:v},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(z),s.deleteShader(D),Y=new oo(s,S),R=b1(s,S)}let Y;this.getUniforms=function(){return Y===void 0&&B(this),Y};let R;this.getAttributes=function(){return R===void 0&&B(this),R};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(S,d1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=z,this.fragmentShader=D,this}var U1=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=U1++,this.code=e,this.usedTimes=0}};function F1(i,e,t,n,s,r,a){let o=new Ka,l=new Id,u=new Set,h=[],m=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,E,P,de,se){let ae=de.fog,xe=se.geometry,X=R.isMeshStandardMaterial?de.environment:null,De=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),te=De&&De.mapping===ml?De.image.height:null,ke=_[R.type];R.precision!==null&&(f=s.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let He=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,ct=He!==void 0?He.length:0,zt=0;xe.morphAttributes.position!==void 0&&(zt=1),xe.morphAttributes.normal!==void 0&&(zt=2),xe.morphAttributes.color!==void 0&&(zt=3);let hn,pe,Be,mt;if(ke){let fn=Ds[ke];hn=fn.vertexShader,pe=fn.fragmentShader}else hn=R.vertexShader,pe=R.fragmentShader,l.update(R),Be=l.getVertexShaderID(R),mt=l.getFragmentShaderID(R);let we=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),gt=se.isInstancedMesh===!0,Tt=se.isBatchedMesh===!0,Pt=!!R.map,ye=!!R.matcap,Ae=!!De,I=!!R.aoMap,vt=!!R.lightMap,Ee=!!R.bumpMap,Ve=!!R.normalMap,Ne=!!R.displacementMap,At=!!R.emissiveMap,Qe=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,K=R.clearcoat>0,ue=R.dispersion>0,be=R.iridescence>0,he=R.sheen>0,dt=R.transmission>0,ze=M&&!!R.anisotropyMap,rt=K&&!!R.clearcoatMap,Kt=K&&!!R.clearcoatNormalMap,Se=K&&!!R.clearcoatRoughnessMap,We=be&&!!R.iridescenceMap,Ge=be&&!!R.iridescenceThicknessMap,Et=he&&!!R.sheenColorMap,tt=he&&!!R.sheenRoughnessMap,tn=!!R.specularMap,Vt=!!R.specularColorMap,bn=!!R.specularIntensityMap,F=dt&&!!R.transmissionMap,qe=dt&&!!R.thicknessMap,oe=!!R.gradientMap,ge=!!R.alphaMap,Xe=R.alphaTest>0,Ze=!!R.alphaHash,Nt=!!R.extensions,Sn=Qs;R.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Sn=i.toneMapping);let Jn={shaderID:ke,shaderType:R.type,shaderName:R.name,vertexShader:hn,fragmentShader:pe,defines:R.defines,customVertexShaderID:Be,customFragmentShaderID:mt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&se._colorsTexture!==null,instancing:gt,instancingColor:gt&&se.instanceColor!==null,instancingMorph:gt&&se.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Jr,alphaToCoverage:!!R.alphaToCoverage,map:Pt,matcap:ye,envMap:Ae,envMapMode:Ae&&De.mapping,envMapCubeUVHeight:te,aoMap:I,lightMap:vt,bumpMap:Ee,normalMap:Ve,displacementMap:d&&Ne,emissiveMap:At,normalMapObjectSpace:Ve&&R.normalMapType===qm,normalMapTangentSpace:Ve&&R.normalMapType===Wm,metalnessMap:Qe,roughnessMap:T,anisotropy:M,anisotropyMap:ze,clearcoat:K,clearcoatMap:rt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:Se,dispersion:ue,iridescence:be,iridescenceMap:We,iridescenceThicknessMap:Ge,sheen:he,sheenColorMap:Et,sheenRoughnessMap:tt,specularMap:tn,specularColorMap:Vt,specularIntensityMap:bn,transmission:dt,transmissionMap:F,thicknessMap:qe,gradientMap:oe,opaque:R.transparent===!1&&R.blending===Yr&&R.alphaToCoverage===!1,alphaMap:ge,alphaTest:Xe,alphaHash:Ze,combine:R.combine,mapUv:Pt&&S(R.map.channel),aoMapUv:I&&S(R.aoMap.channel),lightMapUv:vt&&S(R.lightMap.channel),bumpMapUv:Ee&&S(R.bumpMap.channel),normalMapUv:Ve&&S(R.normalMap.channel),displacementMapUv:Ne&&S(R.displacementMap.channel),emissiveMapUv:At&&S(R.emissiveMap.channel),metalnessMapUv:Qe&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:ze&&S(R.anisotropyMap.channel),clearcoatMapUv:rt&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:tt&&S(R.sheenRoughnessMap.channel),specularMapUv:tn&&S(R.specularMap.channel),specularColorMapUv:Vt&&S(R.specularColorMap.channel),specularIntensityMapUv:bn&&S(R.specularIntensityMap.channel),transmissionMapUv:F&&S(R.transmissionMap.channel),thicknessMapUv:qe&&S(R.thicknessMap.channel),alphaMapUv:ge&&S(R.alphaMap.channel),vertexTangents:!!xe.attributes.tangent&&(Ve||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!xe.attributes.uv&&(Pt||ge),fog:!!ae,useFog:R.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ot,skinning:se.isSkinnedMesh===!0,morphTargets:xe.morphAttributes.position!==void 0,morphNormals:xe.morphAttributes.normal!==void 0,morphColors:xe.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:zt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Sn,decodeVideoTexture:Pt&&R.map.isVideoTexture===!0&&ln.getTransfer(R.map.colorSpace)===_n,decodeVideoTextureEmissive:At&&R.emissiveMap.isVideoTexture===!0&&ln.getTransfer(R.emissiveMap.colorSpace)===_n,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===li,flipSided:R.side===yi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Nt&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&R.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Jn.vertexUv1s=u.has(1),Jn.vertexUv2s=u.has(2),Jn.vertexUv3s=u.has(3),u.clear(),Jn}function g(R){let E=[];if(R.shaderID?E.push(R.shaderID):(E.push(R.customVertexShaderID),E.push(R.customFragmentShaderID)),R.defines!==void 0)for(let P in R.defines)E.push(P),E.push(R.defines[P]);return R.isRawShaderMaterial===!1&&(L(E,R),A(E,R),E.push(i.outputColorSpace)),E.push(R.customProgramCacheKey),E.join()}function L(R,E){R.push(E.precision),R.push(E.outputColorSpace),R.push(E.envMapMode),R.push(E.envMapCubeUVHeight),R.push(E.mapUv),R.push(E.alphaMapUv),R.push(E.lightMapUv),R.push(E.aoMapUv),R.push(E.bumpMapUv),R.push(E.normalMapUv),R.push(E.displacementMapUv),R.push(E.emissiveMapUv),R.push(E.metalnessMapUv),R.push(E.roughnessMapUv),R.push(E.anisotropyMapUv),R.push(E.clearcoatMapUv),R.push(E.clearcoatNormalMapUv),R.push(E.clearcoatRoughnessMapUv),R.push(E.iridescenceMapUv),R.push(E.iridescenceThicknessMapUv),R.push(E.sheenColorMapUv),R.push(E.sheenRoughnessMapUv),R.push(E.specularMapUv),R.push(E.specularColorMapUv),R.push(E.specularIntensityMapUv),R.push(E.transmissionMapUv),R.push(E.thicknessMapUv),R.push(E.combine),R.push(E.fogExp2),R.push(E.sizeAttenuation),R.push(E.morphTargetsCount),R.push(E.morphAttributeCount),R.push(E.numDirLights),R.push(E.numPointLights),R.push(E.numSpotLights),R.push(E.numSpotLightMaps),R.push(E.numHemiLights),R.push(E.numRectAreaLights),R.push(E.numDirLightShadows),R.push(E.numPointLightShadows),R.push(E.numSpotLightShadows),R.push(E.numSpotLightShadowsWithMaps),R.push(E.numLightProbes),R.push(E.shadowMapType),R.push(E.toneMapping),R.push(E.numClippingPlanes),R.push(E.numClipIntersection),R.push(E.depthPacking)}function A(R,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),R.push(o.mask)}function w(R){let E=_[R.type],P;if(E){let de=Ds[E];P=er.clone(de.uniforms)}else P=R.uniforms;return P}function z(R,E){let P;for(let de=0,se=h.length;de<se;de++){let ae=h[de];if(ae.cacheKey===E){P=ae,++P.usedTimes;break}}return P===void 0&&(P=new D1(i,E,R,r),h.push(P)),P}function D(R){if(--R.usedTimes===0){let E=h.indexOf(R);h[E]=h[h.length-1],h.pop(),R.destroy()}}function B(R){l.remove(R)}function Y(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:w,acquireProgram:z,releaseProgram:D,releaseShaderCache:B,programs:h,dispose:Y}}function N1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function R0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function C0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,d,f,_,S,v){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:d,material:f,groupOrder:_,renderOrder:m.renderOrder,z:S,group:v},i[e]=g):(g.id=m.id,g.object=m,g.geometry=d,g.material=f,g.groupOrder=_,g.renderOrder=m.renderOrder,g.z=S,g.group=v),e++,g}function o(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,d){t.length>1&&t.sort(m||B1),n.length>1&&n.sort(d||R0),s.length>1&&s.sort(d||R0)}function h(){for(let m=e,d=i.length;m<d;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function O1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new C0,i.set(n,[a])):s>=r.length?(a=new C0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ht};break;case"SpotLight":t={position:new H,direction:new H,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":t={color:new Ht,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H1=0;function V1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new z1,t=k1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let s=new H,r=new zn,a=new zn;function o(u){let h=0,m=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,_=0,S=0,v=0,g=0,L=0,A=0,w=0,z=0,D=0,B=0;u.sort(V1);for(let R=0,E=u.length;R<E;R++){let P=u[R],de=P.color,se=P.intensity,ae=P.distance,xe=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=de.r*se,m+=de.g*se,d+=de.b*se;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],se);B++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let De=P.shadow,te=t.get(P);te.shadowIntensity=De.intensity,te.shadowBias=De.bias,te.shadowNormalBias=De.normalBias,te.shadowRadius=De.radius,te.shadowMapSize=De.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=xe,n.directionalShadowMatrix[f]=P.shadow.matrix,L++}n.directional[f]=X,f++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(de).multiplyScalar(se),X.distance=ae,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[S]=X;let De=P.shadow;if(P.map&&(n.spotLightMap[z]=P.map,z++,De.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[S]=De.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=De.intensity,te.shadowBias=De.bias,te.shadowNormalBias=De.normalBias,te.shadowRadius=De.radius,te.shadowMapSize=De.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=xe,w++}S++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(de).multiplyScalar(se),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=X,v++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let De=P.shadow,te=t.get(P);te.shadowIntensity=De.intensity,te.shadowBias=De.bias,te.shadowNormalBias=De.normalBias,te.shadowRadius=De.radius,te.shadowMapSize=De.mapSize,te.shadowCameraNear=De.camera.near,te.shadowCameraFar=De.camera.far,n.pointShadow[_]=te,n.pointShadowMap[_]=xe,n.pointShadowMatrix[_]=P.shadow.matrix,A++}n.point[_]=X,_++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(se),X.groundColor.copy(P.groundColor).multiplyScalar(se),n.hemi[g]=X,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let Y=n.hash;(Y.directionalLength!==f||Y.pointLength!==_||Y.spotLength!==S||Y.rectAreaLength!==v||Y.hemiLength!==g||Y.numDirectionalShadows!==L||Y.numPointShadows!==A||Y.numSpotShadows!==w||Y.numSpotMaps!==z||Y.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=v,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=w+z-D,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=B,Y.directionalLength=f,Y.pointLength=_,Y.spotLength=S,Y.rectAreaLength=v,Y.hemiLength=g,Y.numDirectionalShadows=L,Y.numPointShadows=A,Y.numSpotShadows=w,Y.numSpotMaps=z,Y.numLightProbes=B,n.version=H1++)}function l(u,h){let m=0,d=0,f=0,_=0,S=0,v=h.matrixWorldInverse;for(let g=0,L=u.length;g<L;g++){let A=u[g];if(A.isDirectionalLight){let w=n.directional[m];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),m++}else if(A.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),f++}else if(A.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(v),d++}else if(A.isHemisphereLight){let w=n.hemi[S];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(v),S++}}}return{setup:o,setupView:l,state:n}}function P0(i){let e=new G1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new P0(i),e.set(s,[o])):r>=a.length?(o=new P0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function Z1(i,e,t){let n=new Qo,s=new Fe,r=new Fe,a=new Mn,o=new Zc({depthPacking:Gm}),l=new Yc,u={},h=t.maxTextureSize,m={[xs]:yi,[yi]:xs,[li]:li},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:q1,fragmentShader:X1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new pn(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qf;let g=this.type;this.render=function(D,B,Y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),de=i.state;de.setBlending(_s),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);let se=g!==Is&&this.type===Is,ae=g===Is&&this.type!==Is;for(let xe=0,X=D.length;xe<X;xe++){let De=D[xe],te=De.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",De,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ke=te.getFrameExtents();if(s.multiply(ke),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ke.x),s.x=r.x*ke.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ke.y),s.y=r.y*ke.y,te.mapSize.y=r.y)),te.map===null||se===!0||ae===!0){let ct=this.type!==Is?{minFilter:Ti,magFilter:Ti}:{};te.map!==null&&te.map.dispose(),te.map=new oi(s.x,s.y,ct),te.map.texture.name=De.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let He=te.getViewportCount();for(let ct=0;ct<He;ct++){let zt=te.getViewport(ct);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),de.viewport(a),te.updateMatrices(De,ct),n=te.getFrustum(),w(B,Y,te.camera,De,this.type)}te.isPointLightShadow!==!0&&this.type===Is&&L(te,Y),te.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(R,E,P)};function L(D,B){let Y=e.update(S);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(B,null,Y,d,S,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(B,null,Y,f,S,null)}function A(D,B,Y,R){let E=null,P=Y.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(P!==void 0)E=P;else if(E=Y.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let de=E.uuid,se=B.uuid,ae=u[de];ae===void 0&&(ae={},u[de]=ae);let xe=ae[se];xe===void 0&&(xe=E.clone(),ae[se]=xe,B.addEventListener("dispose",z)),E=xe}if(E.visible=B.visible,E.wireframe=B.wireframe,R===Is?E.side=B.shadowSide!==null?B.shadowSide:B.side:E.side=B.shadowSide!==null?B.shadowSide:m[B.side],E.alphaMap=B.alphaMap,E.alphaTest=B.alphaTest,E.map=B.map,E.clipShadows=B.clipShadows,E.clippingPlanes=B.clippingPlanes,E.clipIntersection=B.clipIntersection,E.displacementMap=B.displacementMap,E.displacementScale=B.displacementScale,E.displacementBias=B.displacementBias,E.wireframeLinewidth=B.wireframeLinewidth,E.linewidth=B.linewidth,Y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let de=i.properties.get(E);de.light=Y}return E}function w(D,B,Y,R,E){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===Is)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,D.matrixWorld);let se=e.update(D),ae=D.material;if(Array.isArray(ae)){let xe=se.groups;for(let X=0,De=xe.length;X<De;X++){let te=xe[X],ke=ae[te.materialIndex];if(ke&&ke.visible){let He=A(D,ke,R,E);D.onBeforeShadow(i,D,B,Y,se,He,te),i.renderBufferDirect(Y,null,se,He,D,te),D.onAfterShadow(i,D,B,Y,se,He,te)}}}else if(ae.visible){let xe=A(D,ae,R,E);D.onBeforeShadow(i,D,B,Y,se,xe,null),i.renderBufferDirect(Y,null,se,xe,D,null),D.onAfterShadow(i,D,B,Y,se,xe,null)}}let de=D.children;for(let se=0,ae=de.length;se<ae;se++)w(de[se],B,Y,R,E)}function z(D){D.target.removeEventListener("dispose",z);for(let Y in u){let R=u[Y],E=D.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}var Y1={[ou]:lu,[cu]:fu,[uu]:du,[Kr]:hu,[lu]:ou,[fu]:cu,[du]:uu,[hu]:Kr};function K1(i,e){function t(){let F=!1,qe=new Mn,oe=null,ge=new Mn(0,0,0,0);return{setMask:function(Xe){oe!==Xe&&!F&&(i.colorMask(Xe,Xe,Xe,Xe),oe=Xe)},setLocked:function(Xe){F=Xe},setClear:function(Xe,Ze,Nt,Sn,Jn){Jn===!0&&(Xe*=Sn,Ze*=Sn,Nt*=Sn),qe.set(Xe,Ze,Nt,Sn),ge.equals(qe)===!1&&(i.clearColor(Xe,Ze,Nt,Sn),ge.copy(qe))},reset:function(){F=!1,oe=null,ge.set(-1,0,0,0)}}}function n(){let F=!1,qe=!1,oe=null,ge=null,Xe=null;return{setReversed:function(Ze){if(qe!==Ze){let Nt=e.get("EXT_clip_control");qe?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let Sn=Xe;Xe=null,this.setClear(Sn)}qe=Ze},getReversed:function(){return qe},setTest:function(Ze){Ze?we(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ze){oe!==Ze&&!F&&(i.depthMask(Ze),oe=Ze)},setFunc:function(Ze){if(qe&&(Ze=Y1[Ze]),ge!==Ze){switch(Ze){case ou:i.depthFunc(i.NEVER);break;case lu:i.depthFunc(i.ALWAYS);break;case cu:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case uu:i.depthFunc(i.EQUAL);break;case hu:i.depthFunc(i.GEQUAL);break;case fu:i.depthFunc(i.GREATER);break;case du:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ze}},setLocked:function(Ze){F=Ze},setClear:function(Ze){Xe!==Ze&&(qe&&(Ze=1-Ze),i.clearDepth(Ze),Xe=Ze)},reset:function(){F=!1,oe=null,ge=null,Xe=null,qe=!1}}}function s(){let F=!1,qe=null,oe=null,ge=null,Xe=null,Ze=null,Nt=null,Sn=null,Jn=null;return{setTest:function(fn){F||(fn?we(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(fn){qe!==fn&&!F&&(i.stencilMask(fn),qe=fn)},setFunc:function(fn,Ci,ki){(oe!==fn||ge!==Ci||Xe!==ki)&&(i.stencilFunc(fn,Ci,ki),oe=fn,ge=Ci,Xe=ki)},setOp:function(fn,Ci,ki){(Ze!==fn||Nt!==Ci||Sn!==ki)&&(i.stencilOp(fn,Ci,ki),Ze=fn,Nt=Ci,Sn=ki)},setLocked:function(fn){F=fn},setClear:function(fn){Jn!==fn&&(i.clearStencil(fn),Jn=fn)},reset:function(){F=!1,qe=null,oe=null,ge=null,Xe=null,Ze=null,Nt=null,Sn=null,Jn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,L=null,A=null,w=null,z=null,D=null,B=new Ht(0,0,0),Y=0,R=!1,E=null,P=null,de=null,se=null,ae=null,xe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,De=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(De=parseFloat(/^WebGL (\d)/.exec(te)[1]),X=De>=1):te.indexOf("OpenGL ES")!==-1&&(De=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),X=De>=2);let ke=null,He={},ct=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),hn=new Mn().fromArray(ct),pe=new Mn().fromArray(zt);function Be(F,qe,oe,ge){let Xe=new Uint8Array(4),Ze=i.createTexture();i.bindTexture(F,Ze),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<oe;Nt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(qe,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Xe):i.texImage2D(qe+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xe);return Ze}let mt={};mt[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Kr),Ee(!1),Ve(Jf),we(i.CULL_FACE),I(_s);function we(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ot(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function gt(F,qe){return m[F]!==qe?(i.bindFramebuffer(F,qe),m[F]=qe,F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=qe),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=qe),!0):!1}function Tt(F,qe){let oe=f,ge=!1;if(F){oe=d.get(qe),oe===void 0&&(oe=[],d.set(qe,oe));let Xe=F.textures;if(oe.length!==Xe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ze=0,Nt=Xe.length;Ze<Nt;Ze++)oe[Ze]=i.COLOR_ATTACHMENT0+Ze;oe.length=Xe.length,ge=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(oe)}function Pt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ye={[Mr]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[Sm]:i.FUNC_REVERSE_SUBTRACT};ye[Em]=i.MIN,ye[wm]=i.MAX;let Ae={[Tm]:i.ZERO,[au]:i.ONE,[Am]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Dm]:i.SRC_ALPHA_SATURATE,[Im]:i.DST_COLOR,[Cm]:i.DST_ALPHA,[Rm]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[Lm]:i.ONE_MINUS_DST_COLOR,[Pm]:i.ONE_MINUS_DST_ALPHA,[Um]:i.CONSTANT_COLOR,[Fm]:i.ONE_MINUS_CONSTANT_COLOR,[Nm]:i.CONSTANT_ALPHA,[Bm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,qe,oe,ge,Xe,Ze,Nt,Sn,Jn,fn){if(F===_s){S===!0&&(ot(i.BLEND),S=!1);return}if(S===!1&&(we(i.BLEND),S=!0),F!==ru){if(F!==v||fn!==R){if((g!==Mr||w!==Mr)&&(i.blendEquation(i.FUNC_ADD),g=Mr,w=Mr),fn)switch(F){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}L=null,A=null,z=null,D=null,B.set(0,0,0),Y=0,v=F,R=fn}return}Xe=Xe||qe,Ze=Ze||oe,Nt=Nt||ge,(qe!==g||Xe!==w)&&(i.blendEquationSeparate(ye[qe],ye[Xe]),g=qe,w=Xe),(oe!==L||ge!==A||Ze!==z||Nt!==D)&&(i.blendFuncSeparate(Ae[oe],Ae[ge],Ae[Ze],Ae[Nt]),L=oe,A=ge,z=Ze,D=Nt),(Sn.equals(B)===!1||Jn!==Y)&&(i.blendColor(Sn.r,Sn.g,Sn.b,Jn),B.copy(Sn),Y=Jn),v=F,R=!1}function vt(F,qe){F.side===li?ot(i.CULL_FACE):we(i.CULL_FACE);let oe=F.side===yi;qe&&(oe=!oe),Ee(oe),F.blending===Yr&&F.transparent===!1?I(_s):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ge=F.stencilWrite;o.setTest(ge),ge&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),At(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function Ve(F){F!==_m?(we(i.CULL_FACE),F!==P&&(F===Jf?i.cullFace(i.BACK):F===ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),P=F}function Ne(F){F!==de&&(X&&i.lineWidth(F),de=F)}function At(F,qe,oe){F?(we(i.POLYGON_OFFSET_FILL),(se!==qe||ae!==oe)&&(i.polygonOffset(qe,oe),se=qe,ae=oe)):ot(i.POLYGON_OFFSET_FILL)}function Qe(F){F?we(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function T(F){F===void 0&&(F=i.TEXTURE0+xe-1),ke!==F&&(i.activeTexture(F),ke=F)}function M(F,qe,oe){oe===void 0&&(ke===null?oe=i.TEXTURE0+xe-1:oe=ke);let ge=He[oe];ge===void 0&&(ge={type:void 0,texture:void 0},He[oe]=ge),(ge.type!==F||ge.texture!==qe)&&(ke!==oe&&(i.activeTexture(oe),ke=oe),i.bindTexture(F,qe||mt[F]),ge.type=F,ge.texture=qe)}function K(){let F=He[ke];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(F){hn.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),hn.copy(F))}function tt(F){pe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function tn(F,qe){let oe=u.get(qe);oe===void 0&&(oe=new WeakMap,u.set(qe,oe));let ge=oe.get(F);ge===void 0&&(ge=i.getUniformBlockIndex(qe,F.name),oe.set(F,ge))}function Vt(F,qe){let ge=u.get(qe).get(F);l.get(qe)!==ge&&(i.uniformBlockBinding(qe,ge,F.__bindingPointIndex),l.set(qe,ge))}function bn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ke=null,He={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,L=null,A=null,w=null,z=null,D=null,B=new Ht(0,0,0),Y=0,R=!1,E=null,P=null,de=null,se=null,ae=null,hn.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ot,bindFramebuffer:gt,drawBuffers:Tt,useProgram:Pt,setBlending:I,setMaterial:vt,setFlipSided:Ee,setCullFace:Ve,setLineWidth:Ne,setPolygonOffset:At,setScissorTest:Qe,activeTexture:T,bindTexture:M,unbindTexture:K,compressedTexImage2D:ue,compressedTexImage3D:be,texImage2D:We,texImage3D:Ge,updateUBOMapping:tn,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:Se,texSubImage2D:he,texSubImage3D:dt,compressedTexSubImage2D:ze,compressedTexSubImage3D:rt,scissor:Et,viewport:tt,reset:bn}}function $1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Fe,h=new WeakMap,m,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,M){return f?new OffscreenCanvas(T,M):Ya("canvas")}function S(T,M,K){let ue=1,be=Qe(T);if((be.width>K||be.height>K)&&(ue=K/Math.max(be.width,be.height)),ue<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(ue*be.width),dt=Math.floor(ue*be.height);m===void 0&&(m=_(he,dt));let ze=M?_(he,dt):m;return ze.width=he,ze.height=dt,ze.getContext("2d").drawImage(T,0,0,he,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+he+"x"+dt+")."),ze}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),T;return T}function v(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function L(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,K,ue,be=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he=M;if(M===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),M===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),M===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),M===i.RGBA){let dt=be?Go:ln.getTransfer(ue);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=dt===_n?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function w(T,M){let K;return T?M===null||M===Cr||M===ra?K=i.DEPTH24_STENCIL8:M===as?K=i.DEPTH32F_STENCIL8:M===io&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cr||M===ra?K=i.DEPTH_COMPONENT24:M===as?K=i.DEPTH_COMPONENT32F:M===io&&(K=i.DEPTH_COMPONENT16),K}function z(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ti&&T.minFilter!==Ki?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function D(T){let M=T.target;M.removeEventListener("dispose",D),Y(M),M.isVideoTexture&&h.delete(M)}function B(T){let M=T.target;M.removeEventListener("dispose",B),E(M)}function Y(T){let M=n.get(T);if(M.__webglInit===void 0)return;let K=T.source,ue=d.get(K);if(ue){let be=ue[M.__cacheKey];be.usedTimes--,be.usedTimes===0&&R(T),Object.keys(ue).length===0&&d.delete(K)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let K=T.source,ue=d.get(K);delete ue[M.__cacheKey],a.memory.textures--}function E(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(M.__webglFramebuffer[ue]))for(let be=0;be<M.__webglFramebuffer[ue].length;be++)i.deleteFramebuffer(M.__webglFramebuffer[ue][be]);else i.deleteFramebuffer(M.__webglFramebuffer[ue]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ue])}else{if(Array.isArray(M.__webglFramebuffer))for(let ue=0;ue<M.__webglFramebuffer.length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[ue]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ue=0;ue<M.__webglColorRenderbuffer.length;ue++)M.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ue]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let K=T.textures;for(let ue=0,be=K.length;ue<be;ue++){let he=n.get(K[ue]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(K[ue])}n.remove(T)}let P=0;function de(){P=0}function se(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function ae(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function xe(T,M){let K=n.get(T);if(T.isVideoTexture&&Ne(T),T.isRenderTargetTexture===!1&&T.version>0&&K.__version!==T.version){let ue=T.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(K,T,M);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function X(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){pe(K,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function De(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){pe(K,T,M);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function te(T,M){let K=n.get(T);if(T.version>0&&K.__version!==T.version){Be(K,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let ke={[Ac]:i.REPEAT,[yr]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},He={[Ti]:i.NEAREST,[Hm]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[Ki]:i.LINEAR,[Mu]:i.LINEAR_MIPMAP_NEAREST,[Rr]:i.LINEAR_MIPMAP_LINEAR},ct={[Xm]:i.NEVER,[Qm]:i.ALWAYS,[Zm]:i.LESS,[dd]:i.LEQUAL,[Ym]:i.EQUAL,[Jm]:i.GEQUAL,[Km]:i.GREATER,[$m]:i.NOTEQUAL};function zt(T,M){if(M.type===as&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ki||M.magFilter===Mu||M.magFilter===gl||M.magFilter===Rr||M.minFilter===Ki||M.minFilter===Mu||M.minFilter===gl||M.minFilter===Rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ke[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,He[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,He[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ti||M.minFilter!==gl&&M.minFilter!==Rr||M.type===as&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function hn(T,M){let K=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",D));let ue=M.source,be=d.get(ue);be===void 0&&(be={},d.set(ue,be));let he=ae(M);if(he!==T.__cacheKey){be[he]===void 0&&(be[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),be[he].usedTimes++;let dt=be[T.__cacheKey];dt!==void 0&&(be[T.__cacheKey].usedTimes--,dt.usedTimes===0&&R(M)),T.__cacheKey=he,T.__webglTexture=be[he].texture}return K}function pe(T,M,K){let ue=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=i.TEXTURE_3D);let be=hn(T,M),he=M.source;t.bindTexture(ue,T.__webglTexture,i.TEXTURE0+K);let dt=n.get(he);if(he.version!==dt.__version||be===!0){t.activeTexture(i.TEXTURE0+K);let ze=ln.getPrimaries(ln.workingColorSpace),rt=M.colorSpace===js?null:ln.getPrimaries(M.colorSpace),Kt=M.colorSpace===js||ze===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Se=S(M.image,!1,s.maxTextureSize);Se=At(M,Se);let We=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),Et=A(M.internalFormat,We,Ge,M.colorSpace,M.isVideoTexture);zt(ue,M);let tt,tn=M.mipmaps,Vt=M.isVideoTexture!==!0,bn=dt.__version===void 0||be===!0,F=he.dataReady,qe=z(M,Se);if(M.isDepthTexture)Et=w(M.format===$r,M.type),bn&&(Vt?t.texStorage2D(i.TEXTURE_2D,1,Et,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Et,Se.width,Se.height,0,We,Ge,null));else if(M.isDataTexture)if(tn.length>0){Vt&&bn&&t.texStorage2D(i.TEXTURE_2D,qe,Et,tn[0].width,tn[0].height);for(let oe=0,ge=tn.length;oe<ge;oe++)tt=tn[oe],Vt?F&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,tt.width,tt.height,We,Ge,tt.data):t.texImage2D(i.TEXTURE_2D,oe,Et,tt.width,tt.height,0,We,Ge,tt.data);M.generateMipmaps=!1}else Vt?(bn&&t.texStorage2D(i.TEXTURE_2D,qe,Et,Se.width,Se.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,We,Ge,Se.data)):t.texImage2D(i.TEXTURE_2D,0,Et,Se.width,Se.height,0,We,Ge,Se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Et,tn[0].width,tn[0].height,Se.depth);for(let oe=0,ge=tn.length;oe<ge;oe++)if(tt=tn[oe],M.format!==zi)if(We!==null)if(Vt){if(F)if(M.layerUpdates.size>0){let Xe=yd(tt.width,tt.height,M.format,M.type);for(let Ze of M.layerUpdates){let Nt=tt.data.subarray(Ze*Xe/tt.data.BYTES_PER_ELEMENT,(Ze+1)*Xe/tt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ze,tt.width,tt.height,1,We,Nt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,tt.width,tt.height,Se.depth,We,tt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Et,tt.width,tt.height,Se.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,tt.width,tt.height,Se.depth,We,Ge,tt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Et,tt.width,tt.height,Se.depth,0,We,Ge,tt.data)}else{Vt&&bn&&t.texStorage2D(i.TEXTURE_2D,qe,Et,tn[0].width,tn[0].height);for(let oe=0,ge=tn.length;oe<ge;oe++)tt=tn[oe],M.format!==zi?We!==null?Vt?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,tt.width,tt.height,We,tt.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Et,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,tt.width,tt.height,We,Ge,tt.data):t.texImage2D(i.TEXTURE_2D,oe,Et,tt.width,tt.height,0,We,Ge,tt.data)}else if(M.isDataArrayTexture)if(Vt){if(bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,Et,Se.width,Se.height,Se.depth),F)if(M.layerUpdates.size>0){let oe=yd(Se.width,Se.height,M.format,M.type);for(let ge of M.layerUpdates){let Xe=Se.data.subarray(ge*oe/Se.data.BYTES_PER_ELEMENT,(ge+1)*oe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,Se.width,Se.height,1,We,Ge,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,We,Ge,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,Se.width,Se.height,Se.depth,0,We,Ge,Se.data);else if(M.isData3DTexture)Vt?(bn&&t.texStorage3D(i.TEXTURE_3D,qe,Et,Se.width,Se.height,Se.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,We,Ge,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Et,Se.width,Se.height,Se.depth,0,We,Ge,Se.data);else if(M.isFramebufferTexture){if(bn)if(Vt)t.texStorage2D(i.TEXTURE_2D,qe,Et,Se.width,Se.height);else{let oe=Se.width,ge=Se.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Et,oe,ge,0,We,Ge,null),oe>>=1,ge>>=1}}else if(tn.length>0){if(Vt&&bn){let oe=Qe(tn[0]);t.texStorage2D(i.TEXTURE_2D,qe,Et,oe.width,oe.height)}for(let oe=0,ge=tn.length;oe<ge;oe++)tt=tn[oe],Vt?F&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,We,Ge,tt):t.texImage2D(i.TEXTURE_2D,oe,Et,We,Ge,tt);M.generateMipmaps=!1}else if(Vt){if(bn){let oe=Qe(Se);t.texStorage2D(i.TEXTURE_2D,qe,Et,oe.width,oe.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,We,Ge,Se)}else t.texImage2D(i.TEXTURE_2D,0,Et,We,Ge,Se);v(M)&&g(ue),dt.__version=he.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Be(T,M,K){if(M.image.length!==6)return;let ue=hn(T,M),be=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+K);let he=n.get(be);if(be.version!==he.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let dt=ln.getPrimaries(ln.workingColorSpace),ze=M.colorSpace===js?null:ln.getPrimaries(M.colorSpace),rt=M.colorSpace===js||dt===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,We=[];for(let ge=0;ge<6;ge++)!Kt&&!Se?We[ge]=S(M.image[ge],!0,s.maxCubemapSize):We[ge]=Se?M.image[ge].image:M.image[ge],We[ge]=At(M,We[ge]);let Ge=We[0],Et=r.convert(M.format,M.colorSpace),tt=r.convert(M.type),tn=A(M.internalFormat,Et,tt,M.colorSpace),Vt=M.isVideoTexture!==!0,bn=he.__version===void 0||ue===!0,F=be.dataReady,qe=z(M,Ge);zt(i.TEXTURE_CUBE_MAP,M);let oe;if(Kt){Vt&&bn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,tn,Ge.width,Ge.height);for(let ge=0;ge<6;ge++){oe=We[ge].mipmaps;for(let Xe=0;Xe<oe.length;Xe++){let Ze=oe[Xe];M.format!==zi?Et!==null?Vt?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Ze.width,Ze.height,Et,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,tn,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Ze.width,Ze.height,Et,tt,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,tn,Ze.width,Ze.height,0,Et,tt,Ze.data)}}}else{if(oe=M.mipmaps,Vt&&bn){oe.length>0&&qe++;let ge=Qe(We[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,tn,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){Vt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,We[ge].width,We[ge].height,Et,tt,We[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,tn,We[ge].width,We[ge].height,0,Et,tt,We[ge].data);for(let Xe=0;Xe<oe.length;Xe++){let Nt=oe[Xe].image[ge].image;Vt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,Nt.width,Nt.height,Et,tt,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,tn,Nt.width,Nt.height,0,Et,tt,Nt.data)}}else{Vt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Et,tt,We[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,tn,Et,tt,We[ge]);for(let Xe=0;Xe<oe.length;Xe++){let Ze=oe[Xe];Vt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,Et,tt,Ze.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,tn,Et,tt,Ze.image[ge])}}}v(M)&&g(i.TEXTURE_CUBE_MAP),he.__version=be.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function mt(T,M,K,ue,be,he){let dt=r.convert(K.format,K.colorSpace),ze=r.convert(K.type),rt=A(K.internalFormat,dt,ze,K.colorSpace),Kt=n.get(M),Se=n.get(K);if(Se.__renderTarget=M,!Kt.__hasExternalTextures){let We=Math.max(1,M.width>>he),Ge=Math.max(1,M.height>>he);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,he,rt,We,Ge,M.depth,0,dt,ze,null):t.texImage2D(be,he,rt,We,Ge,0,dt,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,be,Se.__webglTexture,0,Ee(M)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,be,Se.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(T,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ue=M.depthTexture,be=ue&&ue.isDepthTexture?ue.type:null,he=w(M.stencilBuffer,be),dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=Ee(M);Ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,he,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,T)}else{let ue=M.textures;for(let be=0;be<ue.length;be++){let he=ue[be],dt=r.convert(he.format,he.colorSpace),ze=r.convert(he.type),rt=A(he.internalFormat,dt,ze,he.colorSpace),Kt=Ee(M);K&&Ve(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,rt,M.width,M.height):Ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=n.get(M.depthTexture);ue.__renderTarget=M,(!ue.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),xe(M.depthTexture,0);let be=ue.__webglTexture,he=Ee(M);if(M.depthTexture.format===Zr)Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0);else if(M.depthTexture.format===$r)Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function gt(T){let M=n.get(T),K=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ue=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ue){let be=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ue.removeEventListener("dispose",be)};ue.addEventListener("dispose",be),M.__depthDisposeCallback=be}M.__boundDepthTexture=ue}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,T)}else if(K){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]===void 0)M.__webglDepthbuffer[ue]=i.createRenderbuffer(),we(M.__webglDepthbuffer[ue],T,!1);else{let be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,T,!1);else{let ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(T,M,K){let ue=n.get(T);M!==void 0&&mt(ue.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&gt(T)}function Pt(T){let M=T.texture,K=n.get(T),ue=n.get(M);T.addEventListener("dispose",B);let be=T.textures,he=T.isWebGLCubeRenderTarget===!0,dt=be.length>1;if(dt||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=M.version,a.memory.textures++),he){K.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer[ze]=[];for(let rt=0;rt<M.mipmaps.length;rt++)K.__webglFramebuffer[ze][rt]=i.createFramebuffer()}else K.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer=[];for(let ze=0;ze<M.mipmaps.length;ze++)K.__webglFramebuffer[ze]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(dt)for(let ze=0,rt=be.length;ze<rt;ze++){let Kt=n.get(be[ze]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ve(T)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ze=0;ze<be.length;ze++){let rt=be[ze];K.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ze]);let Kt=r.convert(rt.format,rt.colorSpace),Se=r.convert(rt.type),We=A(rt.internalFormat,Kt,Se,rt.colorSpace,T.isXRRenderTarget===!0),Ge=Ee(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,We,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,K.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),we(K.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),zt(i.TEXTURE_CUBE_MAP,M);for(let ze=0;ze<6;ze++)if(M.mipmaps&&M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)mt(K.__webglFramebuffer[ze][rt],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt);else mt(K.__webglFramebuffer[ze],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);v(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(dt){for(let ze=0,rt=be.length;ze<rt;ze++){let Kt=be[ze],Se=n.get(Kt);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),zt(i.TEXTURE_2D,Kt),mt(K.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,0),v(Kt)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ze=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,ue.__webglTexture),zt(ze,M),M.mipmaps&&M.mipmaps.length>0)for(let rt=0;rt<M.mipmaps.length;rt++)mt(K.__webglFramebuffer[rt],T,M,i.COLOR_ATTACHMENT0,ze,rt);else mt(K.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ze,0);v(M)&&g(ze),t.unbindTexture()}T.depthBuffer&&gt(T)}function ye(T){let M=T.textures;for(let K=0,ue=M.length;K<ue;K++){let be=M[K];if(v(be)){let he=L(T),dt=n.get(be).__webglTexture;t.bindTexture(he,dt),g(he),t.unbindTexture()}}}let Ae=[],I=[];function vt(T){if(T.samples>0){if(Ve(T)===!1){let M=T.textures,K=T.width,ue=T.height,be=i.COLOR_BUFFER_BIT,he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(T),ze=M.length>1;if(ze)for(let rt=0;rt<M.length;rt++)t.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ze){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[rt]);let Kt=n.get(M[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,K,ue,0,0,K,ue,be,i.NEAREST),l===!0&&(Ae.length=0,I.length=0,Ae.push(i.COLOR_ATTACHMENT0+rt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ae.push(he),I.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let rt=0;rt<M.length;rt++){t.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[rt]);let Kt=n.get(M[rt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Kt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ee(T){return Math.min(s.maxSamples,T.samples)}function Ve(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function At(T,M){let K=T.colorSpace,ue=T.format,be=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||K!==Jr&&K!==js&&(ln.getTransfer(K)===_n?(ue!==zi||be!==Ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),M}function Qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=se,this.resetTextureUnits=de,this.setTexture2D=xe,this.setTexture2DArray=X,this.setTexture3D=De,this.setTextureCube=te,this.rebindTextures=Tt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ve}function J1(i,e){function t(n,s=js){let r,a=ln.getTransfer(s);if(n===Ls)return i.UNSIGNED_BYTE;if(n===Su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===bu)return i.INT;if(n===Cr)return i.UNSIGNED_INT;if(n===as)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===od)return i.RGB;if(n===zi)return i.RGBA;if(n===ld)return i.LUMINANCE;if(n===cd)return i.LUMINANCE_ALPHA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===ud)return i.RED;if(n===wu)return i.RED_INTEGER;if(n===hd)return i.RG;if(n===Tu)return i.RG_INTEGER;if(n===Au)return i.RGBA_INTEGER;if(n===vl||n===xl||n===_l||n===yl)if(a===_n)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lu||n===Du||n===Uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lu||n===Du)return a===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fu||n===Nu||n===Bu||n===Ou||n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===qu||n===Xu||n===Zu||n===Yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ou)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ku)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Ku||n===$u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===Ju||n===Qu||n===ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ju)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q1={type:"move"},Sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),g=this._getHandJoint(u,S);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ai,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:j1,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Ks{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,d=null,f=null,_=null,S=new Dd,v=t.getContextAttributes(),g=null,L=null,A=[],w=[],z=new Fe,D=null,B=new wi;B.viewport=new Mn;let Y=new wi;Y.viewport=new Mn;let R=[B,Y],E=new su,P=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Be=A[pe];return Be===void 0&&(Be=new Sl,A[pe]=Be),Be.getTargetRaySpace()},this.getControllerGrip=function(pe){let Be=A[pe];return Be===void 0&&(Be=new Sl,A[pe]=Be),Be.getGripSpace()},this.getHand=function(pe){let Be=A[pe];return Be===void 0&&(Be=new Sl,A[pe]=Be),Be.getHandSpace()};function se(pe){let Be=w.indexOf(pe.inputSource);if(Be===-1)return;let mt=A[Be];mt!==void 0&&(mt.update(pe.inputSource,pe.frame,u||a),mt.dispatchEvent({type:pe.type,data:pe.inputSource}))}function ae(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",xe);for(let pe=0;pe<A.length;pe++){let Be=w[pe];Be!==null&&(w[pe]=null,A[pe].disconnect(Be))}P=null,de=null,S.reset(),e.setRenderTarget(g),f=null,d=null,m=null,s=null,L=null,hn.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){r=pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){o=pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(pe){u=pe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pe){if(s=pe,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",xe),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let Be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),L=new oi(f.framebufferWidth,f.framebufferHeight,{format:zi,type:Ls,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Be=null,mt=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=v.stencil?$r:Zr,mt=v.stencil?ra:Cr);let ot={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};m=new XRWebGLBinding(s,t),d=m.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),L=new oi(d.textureWidth,d.textureHeight,{format:zi,type:Ls,depthTexture:new el(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),hn.setContext(s),hn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function xe(pe){for(let Be=0;Be<pe.removed.length;Be++){let mt=pe.removed[Be],we=w.indexOf(mt);we>=0&&(w[we]=null,A[we].disconnect(mt))}for(let Be=0;Be<pe.added.length;Be++){let mt=pe.added[Be],we=w.indexOf(mt);if(we===-1){for(let gt=0;gt<A.length;gt++)if(gt>=w.length){w.push(mt),we=gt;break}else if(w[gt]===null){w[gt]=mt,we=gt;break}if(we===-1)break}let ot=A[we];ot&&ot.connect(mt)}}let X=new H,De=new H;function te(pe,Be,mt){X.setFromMatrixPosition(Be.matrixWorld),De.setFromMatrixPosition(mt.matrixWorld);let we=X.distanceTo(De),ot=Be.projectionMatrix.elements,gt=mt.projectionMatrix.elements,Tt=ot[14]/(ot[10]-1),Pt=ot[14]/(ot[10]+1),ye=(ot[9]+1)/ot[5],Ae=(ot[9]-1)/ot[5],I=(ot[8]-1)/ot[0],vt=(gt[8]+1)/gt[0],Ee=Tt*I,Ve=Tt*vt,Ne=we/(-I+vt),At=Ne*-I;if(Be.matrixWorld.decompose(pe.position,pe.quaternion,pe.scale),pe.translateX(At),pe.translateZ(Ne),pe.matrixWorld.compose(pe.position,pe.quaternion,pe.scale),pe.matrixWorldInverse.copy(pe.matrixWorld).invert(),ot[10]===-1)pe.projectionMatrix.copy(Be.projectionMatrix),pe.projectionMatrixInverse.copy(Be.projectionMatrixInverse);else{let Qe=Tt+Ne,T=Pt+Ne,M=Ee-At,K=Ve+(we-At),ue=ye*Pt/T*Qe,be=Ae*Pt/T*Qe;pe.projectionMatrix.makePerspective(M,K,ue,be,Qe,T),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert()}}function ke(pe,Be){Be===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Be.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(s===null)return;let Be=pe.near,mt=pe.far;S.texture!==null&&(S.depthNear>0&&(Be=S.depthNear),S.depthFar>0&&(mt=S.depthFar)),E.near=Y.near=B.near=Be,E.far=Y.far=B.far=mt,(P!==E.near||de!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,de=E.far),B.layers.mask=pe.layers.mask|2,Y.layers.mask=pe.layers.mask|4,E.layers.mask=B.layers.mask|Y.layers.mask;let we=pe.parent,ot=E.cameras;ke(E,we);for(let gt=0;gt<ot.length;gt++)ke(ot[gt],we);ot.length===2?te(E,B,Y):E.projectionMatrix.copy(B.projectionMatrix),He(pe,E,we)};function He(pe,Be,mt){mt===null?pe.matrix.copy(Be.matrixWorld):(pe.matrix.copy(mt.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Be.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Be.projectionMatrix),pe.projectionMatrixInverse.copy(Be.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=Pc*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(pe){l=pe,d!==null&&(d.fixedFoveation=pe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=pe)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(E)};let ct=null;function zt(pe,Be){if(h=Be.getViewerPose(u||a),_=Be,h!==null){let mt=h.views;f!==null&&(e.setRenderTargetFramebuffer(L,f.framebuffer),e.setRenderTarget(L));let we=!1;mt.length!==E.cameras.length&&(E.cameras.length=0,we=!0);for(let gt=0;gt<mt.length;gt++){let Tt=mt[gt],Pt=null;if(f!==null)Pt=f.getViewport(Tt);else{let Ae=m.getViewSubImage(d,Tt);Pt=Ae.viewport,gt===0&&(e.setRenderTargetTextures(L,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(L))}let ye=R[gt];ye===void 0&&(ye=new wi,ye.layers.enable(gt),ye.viewport=new Mn,R[gt]=ye),ye.matrix.fromArray(Tt.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Tt.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),gt===0&&(E.matrix.copy(ye.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),we===!0&&E.cameras.push(ye)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let gt=m.getDepthInformation(mt[0]);gt&&gt.isValid&&gt.texture&&S.init(e,gt,s.renderState)}}for(let mt=0;mt<A.length;mt++){let we=w[mt],ot=A[mt];we!==null&&ot!==void 0&&ot.update(we,Be,u||a)}ct&&ct(pe,Be),Be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Be}),_=null}let hn=new I0;hn.setAnimationLoop(zt),this.setAnimationLoop=function(pe){ct=pe},this.dispose=function(){}}},ca=new ss,tM=new zn;function nM(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,gd(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,L,A,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),m(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),_(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),S(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,L,A):g.isSpriteMaterial?u(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===yi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===yi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let L=e.get(g),A=L.envMap,w=L.envMapRotation;A&&(v.envMap.value=A,ca.copy(w),ca.x*=-1,ca.y*=-1,ca.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ca.y*=-1,ca.z*=-1),v.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(ca)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,L,A){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*L,v.scale.value=A*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function m(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,L){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,g){g.matcap&&(v.matcap.value=g.matcap)}function S(v,g){let L=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,A){let w=A.program;n.uniformBlockBinding(L,w)}function u(L,A){let w=s[L.id];w===void 0&&(_(L),w=h(L),s[L.id]=w,L.addEventListener("dispose",v));let z=A.program;n.updateUBOMapping(L,z);let D=e.render.frame;r[L.id]!==D&&(d(L),r[L.id]=D)}function h(L){let A=m();L.__bindingPointIndex=A;let w=i.createBuffer(),z=L.__size,D=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,z,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,w),w}function m(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(L){let A=s[L.id],w=L.uniforms,z=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,B=w.length;D<B;D++){let Y=Array.isArray(w[D])?w[D]:[w[D]];for(let R=0,E=Y.length;R<E;R++){let P=Y[R];if(f(P,D,R,z)===!0){let de=P.__offset,se=Array.isArray(P.value)?P.value:[P.value],ae=0;for(let xe=0;xe<se.length;xe++){let X=se[xe],De=S(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,de+ae,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,ae),ae+=De.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,de,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,A,w,z){let D=L.value,B=A+"_"+w;if(z[B]===void 0)return typeof D=="number"||typeof D=="boolean"?z[B]=D:z[B]=D.clone(),!0;{let Y=z[B];if(typeof D=="number"||typeof D=="boolean"){if(Y!==D)return z[B]=D,!0}else if(Y.equals(D)===!1)return Y.copy(D),!0}return!1}function _(L){let A=L.uniforms,w=0,z=16;for(let B=0,Y=A.length;B<Y;B++){let R=Array.isArray(A[B])?A[B]:[A[B]];for(let E=0,P=R.length;E<P;E++){let de=R[E],se=Array.isArray(de.value)?de.value:[de.value];for(let ae=0,xe=se.length;ae<xe;ae++){let X=se[ae],De=S(X),te=w%z,ke=te%De.boundary,He=te+ke;w+=ke,He!==0&&z-He<De.storage&&(w+=z-He),de.__data=new Float32Array(De.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=w,w+=De.storage}}}let D=w%z;return D>0&&(w+=z-D),L.__size=w,L.__cache={},this}function S(L){let A={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(A.boundary=4,A.storage=4):L.isVector2?(A.boundary=8,A.storage=8):L.isVector3||L.isColor?(A.boundary=16,A.storage=12):L.isVector4?(A.boundary=16,A.storage=16):L.isMatrix3?(A.boundary=48,A.storage=48):L.isMatrix4?(A.boundary=64,A.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),A}function v(L){let A=L.target;A.removeEventListener("dispose",v);let w=a.indexOf(A.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var rh=class{constructor(e={}){let{canvas:t=jm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),S=new Int32Array(4),v=null,g=null,L=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_i,this.toneMapping=Qs,this.toneMappingExposure=1;let w=this,z=!1,D=0,B=0,Y=null,R=-1,E=null,P=new Mn,de=new Mn,se=null,ae=new Ht(0),xe=0,X=t.width,De=t.height,te=1,ke=null,He=null,ct=new Mn(0,0,X,De),zt=new Mn(0,0,X,De),hn=!1,pe=new Qo,Be=!1,mt=!1,we=new zn,ot=new zn,gt=new H,Tt=new Mn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ae(){return Y===null?te:1}let I=n;function vt(b,V){return t.getContext(b,V)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),I===null){let V="webgl2";if(I=vt(V,b),I===null)throw vt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ee,Ve,Ne,At,Qe,T,M,K,ue,be,he,dt,ze,rt,Kt,Se,We,Ge,Et,tt,tn,Vt,bn,F;function qe(){Ee=new yy(I),Ee.init(),Vt=new J1(I,Ee),Ve=new py(I,Ee,e,Vt),Ne=new K1(I,Ee),Ve.reverseDepthBuffer&&d&&Ne.buffers.depth.setReversed(!0),At=new Sy(I),Qe=new N1,T=new $1(I,Ee,Ne,Qe,Ve,Vt,At),M=new gy(w),K=new _y(w),ue=new Pv(I),bn=new fy(I,ue),be=new My(I,ue,At,bn),he=new wy(I,be,ue,At),Et=new Ey(I,Ve,T),Se=new my(Qe),dt=new F1(w,M,K,Ee,Ve,bn,Se),ze=new nM(w,Qe),rt=new O1,Kt=new W1(Ee),Ge=new hy(w,M,K,Ne,he,f,l),We=new Z1(w,he,Ve),F=new iM(I,At,Ve,Ne),tt=new dy(I,Ee,At),tn=new by(I,Ee,At),At.programs=dt.programs,w.capabilities=Ve,w.extensions=Ee,w.properties=Qe,w.renderLists=rt,w.shadowMap=We,w.state=Ne,w.info=At}qe();let oe=new Ud(w,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Ee.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ee.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(b){b!==void 0&&(te=b,this.setSize(X,De,!1))},this.getSize=function(b){return b.set(X,De)},this.setSize=function(b,V,ee=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,De=V,t.width=Math.floor(b*te),t.height=Math.floor(V*te),ee===!0&&(t.style.width=b+"px",t.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(X*te,De*te).floor()},this.setDrawingBufferSize=function(b,V,ee){X=b,De=V,te=ee,t.width=Math.floor(b*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,V,ee,Q){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,V,ee,Q),Ne.viewport(P.copy(ct).multiplyScalar(te).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,V,ee,Q){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,V,ee,Q),Ne.scissor(de.copy(zt).multiplyScalar(te).round())},this.getScissorTest=function(){return hn},this.setScissorTest=function(b){Ne.setScissorTest(hn=b)},this.setOpaqueSort=function(b){ke=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(b=!0,V=!0,ee=!0){let Q=0;if(b){let W=!1;if(Y!==null){let Ue=Y.texture.format;W=Ue===Au||Ue===Tu||Ue===wu}if(W){let Ue=Y.texture.type,Je=Ue===Ls||Ue===Cr||Ue===io||Ue===ra||Ue===Su||Ue===Eu,je=Ge.getClearColor(),ut=Ge.getClearAlpha(),_t=je.r,St=je.g,pt=je.b;Je?(_[0]=_t,_[1]=St,_[2]=pt,_[3]=ut,I.clearBufferuiv(I.COLOR,0,_)):(S[0]=_t,S[1]=St,S[2]=pt,S[3]=ut,I.clearBufferiv(I.COLOR,0,S))}else Q|=I.COLOR_BUFFER_BIT}V&&(Q|=I.DEPTH_BUFFER_BIT),ee&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),Ge.dispose(),rt.dispose(),Kt.dispose(),Qe.dispose(),M.dispose(),K.dispose(),he.dispose(),bn.dispose(),F.dispose(),dt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ho),oe.removeEventListener("sessionend",wl),Xn.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let b=At.autoReset,V=We.enabled,ee=We.autoUpdate,Q=We.needsUpdate,W=We.type;qe(),At.autoReset=b,We.enabled=V,We.autoUpdate=ee,We.needsUpdate=Q,We.type=W}function Ze(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){let V=b.target;V.removeEventListener("dispose",Nt),Sn(V)}function Sn(b){Jn(b),Qe.remove(b)}function Jn(b){let V=Qe.get(b).programs;V!==void 0&&(V.forEach(function(ee){dt.releaseProgram(ee)}),b.isShaderMaterial&&dt.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,ee,Q,W,Ue){V===null&&(V=Pt);let Je=W.isMesh&&W.matrixWorld.determinant()<0,je=ls(b,V,ee,Q,W);Ne.setMaterial(Q,Je);let ut=ee.index,_t=1;if(Q.wireframe===!0){if(ut=be.getWireframeAttribute(ee),ut===void 0)return;_t=2}let St=ee.drawRange,pt=ee.attributes.position,Xt=St.start*_t,dn=(St.start+St.count)*_t;Ue!==null&&(Xt=Math.max(Xt,Ue.start*_t),dn=Math.min(dn,(Ue.start+Ue.count)*_t)),ut!==null?(Xt=Math.max(Xt,0),dn=Math.min(dn,ut.count)):pt!=null&&(Xt=Math.max(Xt,0),dn=Math.min(dn,pt.count));let Yn=dn-Xt;if(Yn<0||Yn===1/0)return;bn.setup(W,Q,je,ee,ut);let Dn,Qt=tt;if(ut!==null&&(Dn=ue.get(ut),Qt=tn,Qt.setIndex(Dn)),W.isMesh)Q.wireframe===!0?(Ne.setLineWidth(Q.wireframeLinewidth*Ae()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(W.isLine){let Mt=Q.linewidth;Mt===void 0&&(Mt=1),Ne.setLineWidth(Mt*Ae()),W.isLineSegments?Qt.setMode(I.LINES):W.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else W.isPoints?Qt.setMode(I.POINTS):W.isSprite&&Qt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Mt=W._multiDrawStarts,yn=W._multiDrawCounts,jt=W._multiDrawCount,Vi=ut?ue.get(ut).bytesPerElement:1,Us=Qe.get(Q).currentProgram.getUniforms();for(let hi=0;hi<jt;hi++)Us.setValue(I,"_gl_DrawID",hi),Qt.render(Mt[hi]/Vi,yn[hi])}else if(W.isInstancedMesh)Qt.renderInstances(Xt,Yn,W.count);else if(ee.isInstancedBufferGeometry){let Mt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,yn=Math.min(ee.instanceCount,Mt);Qt.renderInstances(Xt,Yn,yn)}else Qt.render(Xt,Yn)};function fn(b,V,ee){b.transparent===!0&&b.side===li&&b.forceSinglePass===!1?(b.side=yi,b.needsUpdate=!0,En(b,V,ee),b.side=xs,b.needsUpdate=!0,En(b,V,ee),b.side=li):En(b,V,ee)}this.compile=function(b,V,ee=null){ee===null&&(ee=b),g=Kt.get(ee),g.init(V),A.push(g),ee.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),b!==ee&&b.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let Q=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ue=W.material;if(Ue)if(Array.isArray(Ue))for(let Je=0;Je<Ue.length;Je++){let je=Ue[Je];fn(je,ee,W),Q.add(je)}else fn(Ue,ee,W),Q.add(Ue)}),A.pop(),g=null,Q},this.compileAsync=function(b,V,ee=null){let Q=this.compile(b,V,ee);return new Promise(W=>{function Ue(){if(Q.forEach(function(Je){Qe.get(Je).currentProgram.isReady()&&Q.delete(Je)}),Q.size===0){W(b);return}setTimeout(Ue,10)}Ee.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ci=null;function ki(b){Ci&&Ci(b)}function ho(){Xn.stop()}function wl(){Xn.start()}let Xn=new I0;Xn.setAnimationLoop(ki),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(b){Ci=b,oe.setAnimationLoop(b),b===null?Xn.stop():Xn.start()},oe.addEventListener("sessionstart",ho),oe.addEventListener("sessionend",wl),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(V),V=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,V,Y),g=Kt.get(b,A.length),g.init(V),A.push(g),ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),pe.setFromProjectionMatrix(ot),mt=this.localClippingEnabled,Be=Se.init(this.clippingPlanes,mt),v=rt.get(b,L.length),v.init(),L.push(v),oe.enabled===!0&&oe.isPresenting===!0){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&fa(Ue,V,-1/0,w.sortObjects)}fa(b,V,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(ke,He),ye=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ye&&Ge.addToRenderList(v,b),this.info.render.frame++,Be===!0&&Se.beginShadows();let ee=g.state.shadowsArray;We.render(ee,b,V),Be===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=v.opaque,W=v.transmissive;if(g.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(W.length>0)for(let Je=0,je=Ue.length;Je<je;Je++){let ut=Ue[Je];Al(Q,W,b,ut)}ye&&Ge.render(b);for(let Je=0,je=Ue.length;Je<je;Je++){let ut=Ue[Je];Tl(v,b,ut,ut.viewport)}}else W.length>0&&Al(Q,W,b,V),ye&&Ge.render(b),Tl(v,b,V);Y!==null&&(T.updateMultisampleRenderTarget(Y),T.updateRenderTargetMipmap(Y)),b.isScene===!0&&b.onAfterRender(w,b,V),bn.resetDefaultState(),R=-1,E=null,A.pop(),A.length>0?(g=A[A.length-1],Be===!0&&Se.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,L.pop(),L.length>0?v=L[L.length-1]:v=null};function fa(b,V,ee,Q){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||pe.intersectsSprite(b)){Q&&Tt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let Je=he.update(b),je=b.material;je.visible&&v.push(b,Je,je,ee,Tt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||pe.intersectsObject(b))){let Je=he.update(b),je=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Tt.copy(b.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Tt.copy(Je.boundingSphere.center)),Tt.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(je)){let ut=Je.groups;for(let _t=0,St=ut.length;_t<St;_t++){let pt=ut[_t],Xt=je[pt.materialIndex];Xt&&Xt.visible&&v.push(b,Je,Xt,ee,Tt.z,pt)}}else je.visible&&v.push(b,Je,je,ee,Tt.z,null)}}let Ue=b.children;for(let Je=0,je=Ue.length;Je<je;Je++)fa(Ue[Je],V,ee,Q)}function Tl(b,V,ee,Q){let W=b.opaque,Ue=b.transmissive,Je=b.transparent;g.setupLightsView(ee),Be===!0&&Se.setGlobalState(w.clippingPlanes,ee),Q&&Ne.viewport(P.copy(Q)),W.length>0&&Hi(W,V,ee),Ue.length>0&&Hi(Ue,V,ee),Je.length>0&&Hi(Je,V,ee),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Al(b,V,ee,Q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new oi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Ui:Ls,minFilter:Rr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ln.workingColorSpace}));let Ue=g.state.transmissionRenderTarget[Q.id],Je=Q.viewport||P;Ue.setSize(Je.z,Je.w);let je=w.getRenderTarget();w.setRenderTarget(Ue),w.getClearColor(ae),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),ye&&Ge.render(ee);let ut=w.toneMapping;w.toneMapping=Qs;let _t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),Be===!0&&Se.setGlobalState(w.clippingPlanes,Q),Hi(b,ee,Q),T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let pt=0,Xt=V.length;pt<Xt;pt++){let dn=V[pt],Yn=dn.object,Dn=dn.geometry,Qt=dn.material,Mt=dn.group;if(Qt.side===li&&Yn.layers.test(Q.layers)){let yn=Qt.side;Qt.side=yi,Qt.needsUpdate=!0,da(Yn,ee,Q,Dn,Qt,Mt),Qt.side=yn,Qt.needsUpdate=!0,St=!0}}St===!0&&(T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue))}w.setRenderTarget(je),w.setClearColor(ae,xe),_t!==void 0&&(Q.viewport=_t),w.toneMapping=ut}function Hi(b,V,ee){let Q=V.isScene===!0?V.overrideMaterial:null;for(let W=0,Ue=b.length;W<Ue;W++){let Je=b[W],je=Je.object,ut=Je.geometry,_t=Q===null?Je.material:Q,St=Je.group;je.layers.test(ee.layers)&&da(je,V,ee,ut,_t,St)}}function da(b,V,ee,Q,W,Ue){b.onBeforeRender(w,V,ee,Q,W,Ue),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(w,V,ee,Q,b,Ue),W.transparent===!0&&W.side===li&&W.forceSinglePass===!1?(W.side=yi,W.needsUpdate=!0,w.renderBufferDirect(ee,V,Q,W,b,Ue),W.side=xs,W.needsUpdate=!0,w.renderBufferDirect(ee,V,Q,W,b,Ue),W.side=li):w.renderBufferDirect(ee,V,Q,W,b,Ue),b.onAfterRender(w,V,ee,Q,W,Ue)}function En(b,V,ee){V.isScene!==!0&&(V=Pt);let Q=Qe.get(b),W=g.state.lights,Ue=g.state.shadowsArray,Je=W.state.version,je=dt.getParameters(b,W.state,Ue,V,ee),ut=dt.getProgramCacheKey(je),_t=Q.programs;Q.environment=b.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(b.isMeshStandardMaterial?K:M).get(b.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,_t===void 0&&(b.addEventListener("dispose",Nt),_t=new Map,Q.programs=_t);let St=_t.get(ut);if(St!==void 0){if(Q.currentProgram===St&&Q.lightsStateVersion===Je)return nt(b,je),St}else je.uniforms=dt.getUniforms(b),b.onBeforeCompile(je,w),St=dt.acquireProgram(je,ut),_t.set(ut,St),Q.uniforms=je.uniforms;let pt=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(pt.clippingPlanes=Se.uniform),nt(b,je),Q.needsLights=Mi(b),Q.lightsStateVersion=Je,Q.needsLights&&(pt.ambientLightColor.value=W.state.ambient,pt.lightProbe.value=W.state.probe,pt.directionalLights.value=W.state.directional,pt.directionalLightShadows.value=W.state.directionalShadow,pt.spotLights.value=W.state.spot,pt.spotLightShadows.value=W.state.spotShadow,pt.rectAreaLights.value=W.state.rectArea,pt.ltc_1.value=W.state.rectAreaLTC1,pt.ltc_2.value=W.state.rectAreaLTC2,pt.pointLights.value=W.state.point,pt.pointLightShadows.value=W.state.pointShadow,pt.hemisphereLights.value=W.state.hemi,pt.directionalShadowMap.value=W.state.directionalShadowMap,pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,pt.spotShadowMap.value=W.state.spotShadowMap,pt.spotLightMatrix.value=W.state.spotLightMatrix,pt.spotLightMap.value=W.state.spotLightMap,pt.pointShadowMap.value=W.state.pointShadowMap,pt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=St,Q.uniformsList=null,St}function It(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function nt(b,V){let ee=Qe.get(b);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function ls(b,V,ee,Q,W){V.isScene!==!0&&(V=Pt),T.resetTextureUnits();let Ue=V.fog,Je=Q.isMeshStandardMaterial?V.environment:null,je=Y===null?w.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Jr,ut=(Q.isMeshStandardMaterial?K:M).get(Q.envMap||Je),_t=Q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,St=!!ee.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),pt=!!ee.morphAttributes.position,Xt=!!ee.morphAttributes.normal,dn=!!ee.morphAttributes.color,Yn=Qs;Q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Yn=w.toneMapping);let Dn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Qt=Dn!==void 0?Dn.length:0,Mt=Qe.get(Q),yn=g.state.lights;if(Be===!0&&(mt===!0||b!==E)){let ti=b===E&&Q.id===R;Se.setState(Q,b,ti)}let jt=!1;Q.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==yn.state.version||Mt.outputColorSpace!==je||W.isBatchedMesh&&Mt.batching===!1||!W.isBatchedMesh&&Mt.batching===!0||W.isBatchedMesh&&Mt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Mt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Mt.instancing===!1||!W.isInstancedMesh&&Mt.instancing===!0||W.isSkinnedMesh&&Mt.skinning===!1||!W.isSkinnedMesh&&Mt.skinning===!0||W.isInstancedMesh&&Mt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Mt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Mt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Mt.instancingMorph===!1&&W.morphTexture!==null||Mt.envMap!==ut||Q.fog===!0&&Mt.fog!==Ue||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Se.numPlanes||Mt.numIntersection!==Se.numIntersection)||Mt.vertexAlphas!==_t||Mt.vertexTangents!==St||Mt.morphTargets!==pt||Mt.morphNormals!==Xt||Mt.morphColors!==dn||Mt.toneMapping!==Yn||Mt.morphTargetsCount!==Qt)&&(jt=!0):(jt=!0,Mt.__version=Q.version);let Vi=Mt.currentProgram;jt===!0&&(Vi=En(Q,V,W));let Us=!1,hi=!1,Un=!1,Re=Vi.getUniforms(),Cn=Mt.uniforms;if(Ne.useProgram(Vi.program)&&(Us=!0,hi=!0,Un=!0),Q.id!==R&&(R=Q.id,hi=!0),Us||E!==b){Ne.buffers.depth.getReversed()?(we.copy(b.projectionMatrix),t0(we),n0(we),Re.setValue(I,"projectionMatrix",we)):Re.setValue(I,"projectionMatrix",b.projectionMatrix),Re.setValue(I,"viewMatrix",b.matrixWorldInverse);let ni=Re.map.cameraPosition;ni!==void 0&&ni.setValue(I,gt.setFromMatrixPosition(b.matrixWorld)),Ve.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,hi=!0,Un=!0)}if(W.isSkinnedMesh){Re.setOptional(I,W,"bindMatrix"),Re.setOptional(I,W,"bindMatrixInverse");let ti=W.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),Re.setValue(I,"boneTexture",ti.boneTexture,T))}W.isBatchedMesh&&(Re.setOptional(I,W,"batchingTexture"),Re.setValue(I,"batchingTexture",W._matricesTexture,T),Re.setOptional(I,W,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",W._indirectTexture,T),Re.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",W._colorsTexture,T));let Pi=ee.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Et.update(W,ee,Vi),(hi||Mt.receiveShadow!==W.receiveShadow)&&(Mt.receiveShadow=W.receiveShadow,Re.setValue(I,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Cn.envMap.value=ut,Cn.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Cn.envMapIntensity.value=V.environmentIntensity),hi&&(Re.setValue(I,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&Zn(Cn,Un),Ue&&Q.fog===!0&&ze.refreshFogUniforms(Cn,Ue),ze.refreshMaterialUniforms(Cn,Q,te,De,g.state.transmissionRenderTarget[b.id]),oo.upload(I,It(Mt),Cn,T)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(oo.upload(I,It(Mt),Cn,T),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(I,"center",W.center),Re.setValue(I,"modelViewMatrix",W.modelViewMatrix),Re.setValue(I,"normalMatrix",W.normalMatrix),Re.setValue(I,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ti=Q.uniformsGroups;for(let ni=0,ma=ti.length;ni<ma;ni++){let cs=ti[ni];F.update(cs,Vi),F.bind(cs,Vi)}}return Vi}function Zn(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function Mi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,V,ee){Qe.get(b.texture).__webglTexture=V,Qe.get(b.depthTexture).__webglTexture=ee;let Q=Qe.get(b);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=ee===void 0,Q.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,V){let ee=Qe.get(b);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,ee=0){Y=b,D=V,B=ee;let Q=!0,W=null,Ue=!1,Je=!1;if(b){let ut=Qe.get(b);if(ut.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(I.FRAMEBUFFER,null),Q=!1;else if(ut.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ut.__hasExternalTextures)T.rebindTextures(b,Qe.get(b.texture).__webglTexture,Qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let pt=b.depthTexture;if(ut.__boundDepthTexture!==pt){if(pt!==null&&Qe.has(pt)&&(b.width!==pt.image.width||b.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let _t=b.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Je=!0);let St=Qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(St[V])?W=St[V][ee]:W=St[V],Ue=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?W=Qe.get(b).__webglMultisampledFramebuffer:Array.isArray(St)?W=St[ee]:W=St,P.copy(b.viewport),de.copy(b.scissor),se=b.scissorTest}else P.copy(ct).multiplyScalar(te).floor(),de.copy(zt).multiplyScalar(te).floor(),se=hn;if(Ne.bindFramebuffer(I.FRAMEBUFFER,W)&&Q&&Ne.drawBuffers(b,W),Ne.viewport(P),Ne.scissor(de),Ne.setScissorTest(se),Ue){let ut=Qe.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,ut.__webglTexture,ee)}else if(Je){let ut=Qe.get(b.texture),_t=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.__webglTexture,ee||0,_t)}R=-1},this.readRenderTargetPixels=function(b,V,ee,Q,W,Ue,Je){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Je!==void 0&&(je=je[Je]),je){Ne.bindFramebuffer(I.FRAMEBUFFER,je);try{let ut=b.texture,_t=ut.format,St=ut.type;if(!Ve.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Q&&ee>=0&&ee<=b.height-W&&I.readPixels(V,ee,Q,W,Vt.convert(_t),Vt.convert(St),Ue)}finally{let ut=Y!==null?Qe.get(Y).__webglFramebuffer:null;Ne.bindFramebuffer(I.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(b,V,ee,Q,W,Ue,Je){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Je!==void 0&&(je=je[Je]),je){let ut=b.texture,_t=ut.format,St=ut.type;if(!Ve.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=b.width-Q&&ee>=0&&ee<=b.height-W){Ne.bindFramebuffer(I.FRAMEBUFFER,je);let pt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,pt),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),I.readPixels(V,ee,Q,W,Vt.convert(_t),Vt.convert(St),0);let Xt=Y!==null?Qe.get(Y).__webglFramebuffer:null;Ne.bindFramebuffer(I.FRAMEBUFFER,Xt);let dn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await e0(I,dn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,pt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.deleteBuffer(pt),I.deleteSync(dn),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,V=null,ee=0){b.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1]);let Q=Math.pow(2,-ee),W=Math.floor(b.image.width*Q),Ue=Math.floor(b.image.height*Q),Je=V!==null?V.x:0,je=V!==null?V.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Je,je,W,Ue),Ne.unbindTexture()};let Ir=I.createFramebuffer(),pa=I.createFramebuffer();this.copyTextureToTexture=function(b,V,ee=null,Q=null,W=0,Ue=null){b.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,b=arguments[1],V=arguments[2],Ue=arguments[3]||0,ee=null),Ue===null&&(W!==0?(aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=W,W=0):Ue=0);let Je,je,ut,_t,St,pt,Xt,dn,Yn,Dn=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ee!==null)Je=ee.max.x-ee.min.x,je=ee.max.y-ee.min.y,ut=ee.isBox3?ee.max.z-ee.min.z:1,_t=ee.min.x,St=ee.min.y,pt=ee.isBox3?ee.min.z:0;else{let Pi=Math.pow(2,-W);Je=Math.floor(Dn.width*Pi),je=Math.floor(Dn.height*Pi),b.isDataArrayTexture?ut=Dn.depth:b.isData3DTexture?ut=Math.floor(Dn.depth*Pi):ut=1,_t=0,St=0,pt=0}Q!==null?(Xt=Q.x,dn=Q.y,Yn=Q.z):(Xt=0,dn=0,Yn=0);let Qt=Vt.convert(V.format),Mt=Vt.convert(V.type),yn;V.isData3DTexture?(T.setTexture3D(V,0),yn=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),yn=I.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),yn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let jt=I.getParameter(I.UNPACK_ROW_LENGTH),Vi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Us=I.getParameter(I.UNPACK_SKIP_PIXELS),hi=I.getParameter(I.UNPACK_SKIP_ROWS),Un=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_t),I.pixelStorei(I.UNPACK_SKIP_ROWS,St),I.pixelStorei(I.UNPACK_SKIP_IMAGES,pt);let Re=b.isDataArrayTexture||b.isData3DTexture,Cn=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let Pi=Qe.get(b),ti=Qe.get(V),ni=Qe.get(Pi.__renderTarget),ma=Qe.get(ti.__renderTarget);Ne.bindFramebuffer(I.READ_FRAMEBUFFER,ni.__webglFramebuffer),Ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let cs=0;cs<ut;cs++)Re&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qe.get(b).__webglTexture,W,pt+cs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qe.get(V).__webglTexture,Ue,Yn+cs)),I.blitFramebuffer(_t,St,Je,je,Xt,dn,Je,je,I.DEPTH_BUFFER_BIT,I.NEAREST);Ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Qe.has(b)){let Pi=Qe.get(b),ti=Qe.get(V);Ne.bindFramebuffer(I.READ_FRAMEBUFFER,Ir),Ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,pa);for(let ni=0;ni<ut;ni++)Re?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pi.__webglTexture,W,pt+ni):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pi.__webglTexture,W),Cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ti.__webglTexture,Ue,Yn+ni):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ti.__webglTexture,Ue),W!==0?I.blitFramebuffer(_t,St,Je,je,Xt,dn,Je,je,I.COLOR_BUFFER_BIT,I.NEAREST):Cn?I.copyTexSubImage3D(yn,Ue,Xt,dn,Yn+ni,_t,St,Je,je):I.copyTexSubImage2D(yn,Ue,Xt,dn,_t,St,Je,je);Ne.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Cn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(yn,Ue,Xt,dn,Yn,Je,je,ut,Qt,Mt,Dn.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(yn,Ue,Xt,dn,Yn,Je,je,ut,Qt,Dn.data):I.texSubImage3D(yn,Ue,Xt,dn,Yn,Je,je,ut,Qt,Mt,Dn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,Xt,dn,Je,je,Qt,Mt,Dn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,Xt,dn,Dn.width,Dn.height,Qt,Dn.data):I.texSubImage2D(I.TEXTURE_2D,Ue,Xt,dn,Je,je,Qt,Mt,Dn);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Vi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Us),I.pixelStorei(I.UNPACK_SKIP_ROWS,hi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Un),Ue===0&&V.generateMipmaps&&I.generateMipmap(yn),Ne.unbindTexture()},this.copyTextureToTexture3D=function(b,V,ee=null,Q=null,W=0){return b.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,Q=arguments[1]||null,b=arguments[2],V=arguments[3],W=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,V,ee,Q,W)},this.initRenderTarget=function(b){Qe.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Ne.unbindTexture()},this.resetState=function(){D=0,B=0,Y=null,Ne.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ln._getDrawingBufferColorSpace(e),t.unpackColorSpace=ln._getUnpackColorSpace()}};var oh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rM=new to(-1,1,1,-1,0,1),Nd=class extends An{constructor(){super(),this.setAttribute("position",new Ln([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ln([0,2,0,0,2,0],2))}},aM=new Nd,Pr=class{constructor(e){this._mesh=new pn(aM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var co=class extends Ji{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=er.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var El=class extends Ji{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},lh=class extends Ji{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ch=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new co(oh),this.copyPass.material.blending=_s,this.clock=new na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}El!==void 0&&(a instanceof El?n=!0:a instanceof lh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uh=class extends Ji{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var N0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class i extends Ji{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(r,a,{type:Ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let d=new oi(r,a,{type:Ui});d.texture.name="UnrealBloomPass.h"+m,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new oi(r,a,{type:Ui});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=N0;this.highPassUniforms=er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=oh;this.copyUniforms=er.clone(h.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ar,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ht,this.oldClearAlpha=1,this.basic=new jr,this.fsQuad=new Pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uo.BlurDirectionX=new Fe(1,0);uo.BlurDirectionY=new Fe(0,1);var B0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends Ji{constructor(){super();let e=B0;this.uniforms=er.clone(e.uniforms),this.material=new hl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ln.getTransfer(this._outputColorSpace)===_n&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===no&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=H,h=(c,p,x)=>new u(c,p,x),m=Math.PI*2,d=(c,p,x)=>Math.min(x,Math.max(p,c)),f=(c,p,x)=>{let y=d((x-c)/(p-c),0,1);return y*y*(3-2*y)},_=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let p=0;p<4;p++)c+=_();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Ht().setRGB(c[0],c[1],c[2],_i));function g(c,p){c=d(c,0,1)*6;let x=Math.min(5,Math.floor(c));return(p||new Ht).copy(v[x]).lerp(v[x+1],c-x)}let L=new Ht(1,.97,.92),A=c=>1.47+.15*c,w=1.05,z={x:0,z:.34};function D(c){let p=[];for(let x=0;x<3;x++){let y=c+x*m/3;p.push([z.x+w*Math.cos(y),z.z+w*Math.sin(y)])}return p}function B(c,p,x,y,C,O){let G=-(c*x+p*y),U=C/O,$=1-U*U*(1-G*G);if($<0)return null;let j=U*G-Math.sqrt($);return[U*c+j*x,U*p+j*y]}function Y(c,p){let x=D(c),y=-50,C=0,O=1,G=0,U=!1,$=[];for(let j=0;j<6;j++){let ne=null;for(let me=0;me<3;me++){let fe=x[me],_e=x[(me+1)%3],Oe=_e[0]-fe[0],et=_e[1]-fe[1],ft=O*et-G*Oe;if(Math.abs(ft)<1e-9)continue;let it=((fe[0]-y)*et-(fe[1]-C)*Oe)/ft,Bt=((fe[0]-y)*G-(fe[1]-C)*O)/ft;if(it>1e-6&&Bt>=0&&Bt<=1&&(!ne||it<ne.t)){let st=et,bt=-Oe,yt=Math.hypot(st,bt);st/=yt,bt/=yt;let an=(fe[0]+_e[0])/2-z.x,mn=(fe[1]+_e[1])/2-z.z;st*an+bt*mn<0&&(st=-st,bt=-bt),ne={t:it,nx:st,nz:bt,s:Bt,k:me}}}if(!ne)return null;if(y+=O*ne.t,C+=G*ne.t,$.push([y,C,ne.s,ne.k]),U){let me=B(O,G,-ne.nx,-ne.nz,p,1);if(me)return{ein:$[0],aus:[y,C],d:me};let fe=O*ne.nx+G*ne.nz;O-=2*fe*ne.nx,G-=2*fe*ne.nz}else{let me=B(O,G,ne.nx,ne.nz,1,p);if(!me)return null;O=me[0],G=me[1],U=!0}}return null}let R=0,E=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let p=Y(c,A(.5));if(!p)continue;let x=Math.atan2(p.d[1],p.d[0]);x>.2&&x<E&&p.ein[2]>.3&&p.ein[2]<.7&&(E=x,R=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},de=c=>d((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),se=P.bruch,ae=P.ideen[1]+8e-4,xe={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},X=7,De=l?.4:.25,te=-22,ke=[28,45],He=60,ct=-18.5,zt=-4.6,hn=-8.6,pe=3.6,Be=1.1,mt=c=>pe*(1-.93*f(hn,zt,c)),we=te+.8,ot=ct-.75,gt=ot+.3,Tt=2.6,Pt=8,ye=1.26,Ae=l?1.4:1.9,I=.55,vt=gt+Tt+2.45,Ee=c=>vt+c*ye,Ve=8.6,Ne=1,At=.35,Qe=1.5,T=9.4,M=1,K=T+(X-1)*M,ue=c=>Ve+(c-3)*Ne,be=c=>Qe*(c-3)*(c-3)/9,he=c=>2*Qe*(c-3)/(9*Ne),dt=c=>T+c*M,ze=Math.ceil(He/De)+1,rt=Math.ceil((K+2)/De)+1,Kt=c=>c/(X-1),Se=[];for(let c=0;c<X;c++)Se.push(Y(R,A(Kt(c))));let We=Se[0].ein[0],Ge=[{s:ke[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ke[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ge.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Et=new Float32Array(X),tt=l?K+1.05:K+.15;function tn(c,p,x){let y=Ge[c];return p!==y.leit?0:c===Ge.length-1?1-f(y.unten_s+.6,y.unten_s+3,x):1}let Vt=h(),bn=h(),F=[0,0,0,0];function qe(c,p,x){let y=p.d[1]/p.d[0],C=p.aus[1],O=p.aus[0],G=ue(c),U=dt(c),$=2*(O+(G-C)/y)-U,j=Math.max(U-$,.5),ne=d((x-$)/j,0,1);return x<=$?(F[0]=C+y*(x-O),F[1]=y):x>=U?(F[0]=G,F[1]=0):(F[0]=C+y*($-O)+y*(x-$-j*ne*ne*ne*(1-.5*ne)),F[1]=y*(1-ne*ne*(3-2*ne))),F[2]=ne,F[3]=be(c)*f($,U+1.5,x),F}function oe(c,p,x,y,C){let O=x[c],G=f(1.5,6,p),U=(O.aus[0]+O.d[0]*p)*(1-G)+p*G,$=qe(c,O,U),j=$[0],ne=$[1],me=$[2],fe=$[3],_e=c===3?0:fe/be(c);y.set(j,-U,fe),C.set(1,ne,he(c)*_e+.42*Math.sin(Math.PI*me)).normalize();let Oe=c<X-1?c+1:c-1;$=qe(Oe,x[Oe],U);let et=Math.max(.012,Math.hypot($[0]-j,$[3]-fe)/Math.sqrt(1+ne*ne)*.52),ft=Math.min(et,At)*(1+(c===Ge[0].leit?.78:.55)*Et[c]*f(T-1.2,T-.2,p)),it=1-f(.8,1.15,et/At);for(let bt=0;bt<Ge.length;bt++){let yt=Ge[bt],an=bt===Ge.length-1;if(p<yt.oben_s-7||!an&&p>yt.unten_s+6.4)continue;let mn=f(yt.oben_s-7,yt.oben_s-.8,p)*(an?1:1-f(yt.unten_s+.8,yt.unten_s+6.4,p)),Ye=0,$t=0;for(let Ie=0;Ie<X;Ie++){let Ct=1+1.4*tn(bt,Ie,p);Ye+=Ct,Ie<c&&($t+=Ct)}let kt=1+1.4*tn(bt,c,p);Vt.set(Ve+(($t+kt/2)/Ye-.5)*yt.b,-p,-.06),y.lerp(Vt,mn),bn.set(1,0,0),C.lerp(bn,mn).normalize(),ft+=(kt/Ye*yt.b/2*1.02-ft)*mn,it=Math.max(it,mn)}let Bt=Ge[1].unten_s+.8,st=d((p-Bt)/(He-.15-Bt),0,1);return st>0&&(y.x+=(Ve-y.x)*st,y.z*=1-st,ft=Math.max(.012,ft*(1-st)*(1+1.8*st))),[ft,it]}let ge=new Float32Array(ze*X*4),Xe=new Float32Array(ze*X*4),Ze=h(),Nt=h(),Sn=Se;function Jn(c,p){Sn=c;for(let x=0;x<X;x++)for(let y=0;y<p;y++){let C=oe(x,y*De,c,Ze,Nt),O=(x*ze+y)*4;ge[O]=Ze.x,ge[O+1]=Ze.y,ge[O+2]=Ze.z,ge[O+3]=C[0],Xe[O]=Nt.x,Xe[O+1]=Nt.y,Xe[O+2]=Nt.z,Xe[O+3]=C[1]}}Jn(Se,ze);function fn(c){let p=new Ja(c,ze,X,zi,as);return p.minFilter=p.magFilter=Ti,p.needsUpdate=!0,p}let Ci=fn(ge),ki=fn(Xe),ho=!1;function wl(c,p){let[x,y]=Ge,C=1-Math.exp(-p*7),O=[f(tt,tt+.6,c)*(1-f(x.unten_s+2,x.unten_s+4,c)),f(x.unten_s+5.15,x.unten_s+5.75,c)*(1-f(y.unten_s+2,y.unten_s+4,c))],G=!1;[x.leit,y.leit].forEach((U,$)=>{let j=Et[U]+(O[$]-Et[U])*C;Math.abs(O[$]-j)<.002&&(j=O[$]),j!==Et[U]&&(Et[U]=j,G=!0)}),nt.uLeitA.value=Et[x.leit],nt.uLeitB.value=Et[y.leit],(G||!ho)&&(ho=!0,Jn(Sn,ze),Ci.needsUpdate=!0,ki.needsUpdate=!0)}let Xn=new rh({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),fa=window.devicePixelRatio||1,Tl=Math.min(fa,l?1.5:2),Al=Math.min(fa,l?1:1.25),Hi=(function(){let c=[Tl];[1.5,1.25,1].forEach(y=>{y<c[c.length-1]-.01&&y>=Al-.01&&c.push(y)});let p=c.map(y=>({pr:y,schein:1,menge:1})),x=c[c.length-1];return p.push({pr:x,schein:.62,menge:1},{pr:x,schein:.62,menge:.55}),p})(),da=1;Xn.setPixelRatio(Hi[0].pr),Xn.setClearColor(0,1);let En=new Jo,It=new wi(45,1,.05,300),nt={uFront:{value:te},uZeit:{value:0},uMaus:{value:new Fe(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:Ci},tB:{value:ki},uWelle0:{value:new Mn(0,0,0,-99)},uWelle1:{value:new Mn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Mn(0,22,0,0)},uStrahlL:{value:new Mn(0,0,0,0)},uRingL:{value:new Mn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ls=(c,p)=>{let x={};return c.forEach(y=>{x[y]=nt[y]}),Object.assign(x,p||{})},Zn={blending:Ar,depthWrite:!1,depthTest:!1,transparent:!0},Mi=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ir=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,pa=`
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
    const float REIHEN = ${ze}.0; const float NB = ${X}.0; const float DS = ${De.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ge[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ge[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let c=X*ze*2,p=new Float32Array(c),x=new Float32Array(c),y=new Float32Array(c),C=[];for(let st=0,bt=0;st<X;st++)for(let yt=0;yt<ze;yt++)for(let an=0;an<2;an++,bt++)p[bt]=yt*De,x[bt]=an?1:-1,y[bt]=st;for(let st=0;st<X;st++)for(let bt=0;bt<ze-1;bt++){let yt=(st*ze+bt)*2;C.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2)}let O=new An;O.setAttribute("position",new wt(new Float32Array(c*3),3)),O.setAttribute("aS",new wt(p,1)),O.setAttribute("aU",new wt(x,1)),O.setAttribute("aI",new wt(y,1)),O.setIndex(C);let G=new pn(O,new Gt(Object.assign({side:li,uniforms:ls(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Mi+Ir+V+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Mi+`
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
          gl_FragColor = vec4(c, 1.0); }`},Zn)));G.frustumCulled=!1,G.renderOrder=3,En.add(G),nt.bandHell=G.material.uniforms.uHell;let U=l?900:2600,$=U*2,j=new Float32Array($),ne=new Float32Array($),me=new Float32Array($),fe=new Float32Array($),_e=new Float32Array($),Oe=new Float32Array($);for(let st=0;st<U;st++){let bt=Math.floor(_()*X),yt=_()*He,an=(_()*2-1)*.95,mn=1.6+_()*3.4,Ye=_()*100;for(let $t=0;$t<2;$t++){let kt=st*2+$t;j[kt]=bt,ne[kt]=yt,me[kt]=an,fe[kt]=mn,_e[kt]=Ye,Oe[kt]=$t}}let et=new An;et.setAttribute("position",new wt(new Float32Array($*3),3)),[["aI",j],["aS0",ne],["aU",me],["aV",fe],["aK",_e],["aEnde",Oe]].forEach(st=>et.setAttribute(st[0],new wt(st[1],1)));let ft=st=>new Gt(Object.assign({uniforms:ls(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Mi+Ir+V+pa+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${He.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${st?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:st?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Zn)),it=new Js(et,ft(!1)),Bt=new Er(et,ft(!0));it.frustumCulled=Bt.frustumCulled=!1,it.renderOrder=Bt.renderOrder=4,En.add(it,Bt),nt.flussGroesse=Bt.material.uniforms.uGroesse})();let ee=(function(){let c=l?240:420,p=c*2,x=new Float32Array(p),y=new Float32Array(p),C=[],O=gt-.3,G=We+.02;for(let ne=0;ne<c;ne++)for(let me=0;me<2;me++)x[ne*2+me]=O+(G-O)*ne/(c-1),y[ne*2+me]=me?1:-1;for(let ne=0;ne<c-1;ne++){let me=ne*2;C.push(me,me+1,me+2,me+1,me+3,me+2)}let U=new An;U.setAttribute("position",new wt(new Float32Array(p*3),3)),U.setAttribute("aS",new wt(x,1)),U.setAttribute("aSeite",new wt(y,1)),U.setIndex(C);let $=[];for(let ne=0;ne<Pt;ne++)$.push(new Mn(99,0,99,0));let j=new pn(U,new Gt(Object.assign({side:li,uniforms:ls(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:$}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Mi+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Pt}];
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
          I *= smoothstep(${(gt-.06).toFixed(3)}, ${(gt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Zn)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,En.add(j),j})(),Q=.46,W=h(1,0,0),Ue=h(0,Math.sin(Q),-Math.cos(Q)),Je=h(0,Math.cos(Q),Math.sin(Q)),je=l?.7:1.02,ut=.085,_t=new pn(new Oi(2*je+1.8,2*je+1.8),new Gt(Object.assign({side:li,uniforms:{uZeit:nt.uZeit,uR:{value:je},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:je+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mi+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Zn)));_t.rotation.x=-Math.PI/2+Q,_t.renderOrder=5,_t.frustumCulled=!1,_t.visible=!1,En.add(_t);let St=new pn(new Oi(1,1),new Gt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Zn)));St.renderOrder=11,St.frustumCulled=!1,St.visible=!1,En.add(St);let pt=new pn(new Oi(16,16),new Gt(Object.assign({side:li,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Zn)));pt.rotation.x=-Math.PI/2+Q,pt.renderOrder=8,pt.frustumCulled=!1,pt.visible=!1,En.add(pt);let Xt=xe.linie.map((c,p)=>({text:c,j:p,seite:p%2?-1:1,p:[h(),h(),h(),h()],z:new Mn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),dn=(function(){let c=l?56:90,p=Pt*c*2,x=new Float32Array(p),y=new Float32Array(p),C=new Float32Array(p),O=[];for(let j=0,ne=0;j<Pt;j++)for(let me=0;me<c;me++)for(let fe=0;fe<2;fe++,ne++)x[ne]=j,y[ne]=me/(c-1),C[ne]=fe?1:-1;for(let j=0;j<Pt;j++)for(let ne=0;ne<c-1;ne++){let me=(j*c+ne)*2;O.push(me,me+1,me+2,me+1,me+3,me+2)}let G=new An;G.setAttribute("position",new wt(new Float32Array(p*3),3)),G.setAttribute("aJ",new wt(x,1)),G.setAttribute("aT",new wt(y,1)),G.setAttribute("aSeite",new wt(C,1)),G.setIndex(O);let U=j=>Xt.map(ne=>ne.p[j]),$=new pn(G,new Gt(Object.assign({side:li,uniforms:ls(["uFront","uZeit"],{uP0:{value:U(0)},uP1:{value:U(1)},uP2:{value:U(2)},uP3:{value:U(3)},uZ:{value:Xt.map(j=>j.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Pt}]; uniform vec3 uP1[${Pt}]; uniform vec3 uP2[${Pt}]; uniform vec3 uP3[${Pt}]; uniform vec4 uZ[${Pt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Mi+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Zn)));return $.frustumCulled=!1,$.renderOrder=6,$.visible=!1,En.add($),$})();function Yn(c,p,x){let y=1-p,[C,O,G,U]=c.p;return x.set(y*y*y*C.x+3*y*y*p*O.x+3*y*p*p*G.x+p*p*p*U.x,y*y*y*C.y+3*y*y*p*O.y+3*y*p*p*G.y+p*p*p*U.y,y*y*y*C.z+3*y*y*p*O.z+3*y*p*p*G.z+p*p*p*U.z)}function Dn(c){Xt.forEach(function(p,x){let y=Ee(x),C=(c?.98:1.5)+(c?.1:.2)*(x*7%3)/2,O=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(c?.45:1),G=(c?1.75:2.05)+.14*(x*5%3),[U,$,j,ne]=p.p;ne.set(0,-(y-I),0),U.set(p.seite*C,ne.y+G,O),$.set(U.x*.42,U.y-.22,U.z*.42),j.copy(ne),j.y+=.95})}let Qt=dh();Qt.visible=!1;let Mt=l?8:16,yn=14,jt=(function(){let c=Mt*(yn+1)*2,p=new Float32Array(c*3),x=new Float32Array(c*3),y=new Float32Array(c),C=new Float32Array(c),O=new Float32Array(c),G=new Float32Array(c),U=[];for(let me=0;me<Mt;me++)for(let fe=0;fe<=yn;fe++)for(let _e=0;_e<2;_e++){let Oe=(me*(yn+1)+fe)*2+_e;y[Oe]=_e?1:-1,C[Oe]=fe/yn}for(let me=0;me<Mt;me++)for(let fe=0;fe<yn;fe++){let _e=(me*(yn+1)+fe)*2;U.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}let $=new An;$.setAttribute("position",new wt(p,3).setUsage(os)),$.setAttribute("aTan",new wt(x,3).setUsage(os)),$.setAttribute("aSeite",new wt(y,1)),$.setAttribute("aK",new wt(C,1)),$.setAttribute("aA",new wt(O,1).setUsage(os)),$.setAttribute("aB",new wt(G,1).setUsage(os)),$.setIndex(U);let j=new pn($,new Gt(Object.assign({side:li,uniforms:ls(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Zn)));j.frustumCulled=!1,j.renderOrder=7,j.visible=!1,En.add(j);let ne=[];for(let me=Mt-1;me>=0;me--)ne.push(me);return{m:j,g:$,pos:p,tan:x,aa:O,bb:G,frei:ne}})();function Vi(){return jt.frei.length?jt.frei.pop():-1}function Us(c){c.schweif>=0&&(jt.frei.push(c.schweif),c.schweif=-1)}let hi=[-1,-.9,1.5,1.6],Un=l?88:156,Re=[],Cn=new An,Pi=new Float32Array(Un*6),ti=new Float32Array(Un*2),ni=new Float32Array(Un*2),ma=new Float32Array(Un*2),cs=new Float32Array(Un*2);(function(){let c=xe.ideen,p=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],y=0,C=0;for(let G=0;G<Un;G++){let U=(G+_()*.8)/Un,$=!1,j=U<.55?.26+.58*U/.55:.84+.145*(U-.55)/.45,ne,me,fe;if($)ne=p[G][0],me=p[G][1],fe=p[G][2];else{let $t=_()*m,kt=(.55+.45*_())*(.85+.75*j);ne=Math.cos($t)*kt*(l?1:1.3),me=Math.sin($t)*kt*(l?1.5:1),me<.12&&(me=.12+(.12-me)*.7),fe=S()*1}let _e=j-.25*_()*_(),Oe=_()*m,et=Math.acos(_()*2-1),ft=(l?1.3:1.75)+Math.pow(_(),.8)*(l?1.25:2.15),it=h(Math.sin(et)*Math.cos(Oe)*ft*(l?.85:1.25),Math.cos(et)*ft,Math.sin(et)*Math.sin(Oe)*ft);it.y<0?it.y*=.4:l&&(it.y*=1.4);let Bt="",st=j>.84?.1+.04*_():.14+.04*_(),bt=_()*100,yt=_(),an=Math.pow(_(),2.6),mn=.62+.45*yt+1*an,Ye=.42+1.9*an;Re.push({g:j,auf:Math.max(0,j-_e),reise:st,ab:h(ne,me,fe),heim:h(),weit:it,k:bt,gr:mn,hell:Ye,text:Bt,versteckt:!$,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),ma[G*2+1]=1}Re.forEach(function(G){let U=G.k*.6180339%1;G.geb=d(Math.min(.74*U,.06+1.5*(G.g-G.reise)-.1),0,.74)}),Cn.setAttribute("position",new wt(Pi,3).setUsage(os)),Cn.setAttribute("aA",new wt(ti,1).setUsage(os)),Cn.setAttribute("aG",new wt(ni,1)),Cn.setAttribute("aEnde",new wt(ma,1)),Cn.setAttribute("aS",new wt(cs,1).setUsage(os));for(let G=0;G<Un;G++)ni[G*2]=ni[G*2+1]=Re[G].gr;let O=new Float32Array(Un*2);for(let G=0;G<Un;G++)O[G*2]=O[G*2+1]=Re[G].k;Cn.setAttribute("aK",new wt(O,1))})();let fh=(function(){let c=y=>new Gt(Object.assign({uniforms:ls(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Mi+Ir+pa+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${y?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${y?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:y?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Zn)),p=new Er(Cn,c(!0)),x=new Js(Cn,c(!1));return p.frustumCulled=x.frustumCulled=!1,p.renderOrder=x.renderOrder=7,En.add(p,x),nt.ideenGroesse=p.material.uniforms.uGroesse,{punkte:p,striche:x}})(),ga=(function(){let c=l?3200:8200,p=new Float32Array(c*3),x=new Float32Array(c),y=new Float32Array(c),C=new Float32Array(c);for(let ne=0;ne<c;ne++){let me=te-12+_()*(He-te+26),fe=me<3,_e=(fe?5.2:5)+Math.pow(_(),.65)*17,Oe=_()*m;fe&&Math.sin(Oe)*_e>1.2&&(Oe=-Oe),p.set([Math.cos(Oe)*_e+Ve*f(1,9,me),-me,Math.sin(Oe)*_e],ne*3),x[ne]=_()*100,y[ne]=(.2+_()*.42)*(1+1.6*f(0,He,me)),C[ne]=me<0?0:f(0,20,me)*(_()<.55?1:0)}let O=new An;O.setAttribute("position",new wt(p,3)),O.setAttribute("aK",new wt(x,1)),O.setAttribute("aH",new wt(y,1)),O.setAttribute("aF",new wt(C,1));let G={value:1},U=()=>{let ne=new Er(O,new Gt(Object.assign({uniforms:ls(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:G,uDa:{value:1}}),vertexShader:Mi+Ir+pa+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Zn)));return ne.frustumCulled=!1,ne.renderOrder=1,En.add(ne),ne},$=U(),j=U();return j.visible=!1,nt.leereGroesse=G,{a:$,b:j}})(),fo=(function(){let c=l?1300:3400,p=l?8:20,x=l?260:620,y=c+p+x,C=new Float32Array(y*3),O=new Float32Array(y),G=new Float32Array(y),U=new Float32Array(y);for(let _e=0;_e<c;_e++){let Oe=_()<.2,et=Oe?te-5+_()*(gt+5-te+5):te-3+_()*(We+.5-te+3),ft=Oe?3.8+_()*5.4:.3+3.3*_(),it=_()*m,Bt=Math.cos(it)*ft,st=Math.sin(it)*ft;st>.8&&Math.abs(Bt)<2.4&&(st=-st),C.set([Bt,-et,st],_e*3),O[_e]=_()*100,G[_e]=.35+.9*Math.pow(_(),2.2)}{let _e=(et,ft)=>{let it=Math.sin(et*12.9898+ft*78.233)*43758.5453;return it-Math.floor(it)},Oe=(we+ot)/2;for(let et=0;et<p;et++){let ft=c+et,it=_e(et,1)*2-1,Bt=_e(et,2)*m,st=Math.sqrt(1-it*it),bt=4.3+1.2*_e(et,3),yt=st*Math.cos(Bt),an=st*Math.sin(Bt)*.8,mn=it;mn>.55&&(mn=-mn),C.set([yt*bt,-Oe+an*bt,mn*bt],ft*3),O[ft]=_e(et,4)*100,G[ft]=4+3*_e(et,5)}for(let et=0;et<x;et++){let ft=c+p+et,it=_e(et,6)*m,Bt=(_e(et,7)<.7?.17:.5)*Math.sqrt(_e(et,8)),st=gt+.2+_e(et,9)*(We+.1-gt-.2);C.set([Math.cos(it)*Bt,-st,Math.sin(it)*Bt],ft*3),O[ft]=_e(et,10)*100,G[ft]=1,U[ft]=1}}let $=new An;$.setAttribute("position",new wt(C,3)),$.setAttribute("aK",new wt(O,1)),$.setAttribute("aH",new wt(G,1)),$.setAttribute("aT",new wt(U,1));let j={value:1},ne=()=>{let _e=new Er($,new Gt(Object.assign({uniforms:ls(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:j,uHell:{value:1}}),vertexShader:Mi+Ir+pa+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Q).toFixed(4)}, ${Math.sin(Q).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Zn)));return _e.frustumCulled=!1,_e.renderOrder=2,En.add(_e),_e},me=ne(),fe=ne();return fe.visible=!1,nt.staubGroesse=j,{a:me,b:fe}})(),va=new pn(new ul(150,40,20),new Gt({side:yi,depthWrite:!1,depthTest:!1,blending:Ar,transparent:!0,uniforms:ls(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mi+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));va.renderOrder=0,va.frustumCulled=!1,En.add(va);function dh(){let c=new pn(new Oi(1,1),new Gt(Object.assign({uniforms:{uZeit:nt.uZeit,uSp:nt.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Fe(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Mi+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Zn)));return c.frustumCulled=!1,c.renderOrder=9,En.add(c),c}function ph(c,p,x,y,C){let O=c.material.uniforms,G=2*(y*3.2+36);O.uKern.value=x,O.uHof.value=y,O.uPx.value=G,c.position.copy(p),c.scale.setScalar(G*C)}let xa=dh(),Rl=dh(),Bd=h(Ve,-He,0),tr=1,_a=new Ps;_a.position.set(z.z,-z.x,0);let ya=D(R).map(c=>new Fe(c[1]-z.z,-(c[0]-z.x))),Od=(function(){let c=new ja(ya),p=new cl(c,{depth:2*tr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return p.translate(0,0,-tr+.07),p.computeVertexNormals(),p})(),zd=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,mh=new oi(4,4,{type:Ui,depthBuffer:!1}),Lr=new Gt({transparent:!0,depthWrite:!1,depthTest:!1,side:xs,uniforms:{tHinter:{value:mh.texture},uAufl:{value:new Fe(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new H},uZeit:nt.uZeit,uSp:nt.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Mi+zd+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),kd=new Gt(Object.assign({side:yi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:zd+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Zn)),po=new pn(Od,Lr),gh=new pn(Od,kd);po.renderOrder=12,gh.renderOrder=8;let mo=(function(){let c=[],p=[],x=[];for(let U=0;U<3;U++){let $=ya[U],j=ya[(U+1)%3];x.push([$.x,$.y,tr,j.x,j.y,tr])}for(let U=0;U<3;U++){let $=ya[U];x.push([$.x,$.y,tr,$.x,$.y,-tr])}for(let U=0;U<3;U++){let $=ya[U],j=ya[(U+1)%3];x.push([$.x,$.y,-tr,j.x,j.y,-tr])}let y=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((U,$)=>{let j=$<3?y[$]:$<6?.54:[.7,.8,.9][$-6],ne=$<3?C[$]:$<6?.7:[.8,.9,1][$-6];c.push(...U),p.push(j,ne)});let O=new An;O.setAttribute("position",new Ln(c,3)),O.setAttribute("aL",new Ln(p,1));let G=new Js(O,new Gt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Zn)));return G.renderOrder=13,G})();_a.add(gh,po,mo),En.add(_a);let Ma=new An,vh=new Float32Array((X+1)*2*3),xh=new Float32Array((X+1)*2*3),_h=new Float32Array((X+1)*2),Cl=new Ht;{let c=[];for(let p=0;p<X;p++){let x=p*2;c.push(x,x+1,x+2,x+1,x+3,x+2)}Ma.setIndex(c);for(let p=0;p<=X;p++)g((p-.5)/(X-1),Cl).lerp(L,.35),xh.set([1,.97,.92],p*6),xh.set([Cl.r,Cl.g,Cl.b],p*6+3),_h[p*2]=0,_h[p*2+1]=1}Ma.setAttribute("position",new wt(vh,3).setUsage(os)),Ma.setAttribute("color",new wt(xh,3)),Ma.setAttribute("aD",new wt(_h,1));let go=new pn(Ma,new Gt(Object.assign({side:li,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:nt.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Zn)));go.frustumCulled=!1,go.renderOrder=10,En.add(go);function Hd(c){for(let x=0;x<=X;x++){let y=c[Math.min(x,X-1)],C=c[Math.max(x-1,0)],O=(x/X-.5)*2*.07;vh.set([y.ein[1]+O,-y.ein[0],0],x*6);let G=(y.aus[1]+C.aus[1])/2,U=-(y.aus[0]+C.aus[0])/2,$=x===0?y.aus[1]-(c[1].aus[1]-y.aus[1])*.5:x===X?C.aus[1]+(C.aus[1]-c[X-2].aus[1])*.5:G,j=x===0?-y.aus[0]+(c[1].aus[0]-y.aus[0])*.5:x===X?-C.aus[0]-(C.aus[0]-c[X-2].aus[0])*.5:U;vh.set([$,j,0],x*6+3)}Ma.attributes.position.needsUpdate=!0}Hd(Se),Lr.uniforms.uEin.value.set(Se[0].ein[1],-Se[0].ein[0],0);let nr=h((Se[0].aus[1]+Se[X-1].aus[1])/2,-(Se[0].aus[0]+Se[X-1].aus[0])/2,0),Fs=new pn(new Oi(15,15),new Gt(Object.assign({uniforms:{uZeit:nt.uZeit,uSp:nt.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Mi+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Zn)));Fs.position.copy(nr),Fs.frustumCulled=!1,Fs.renderOrder=14,En.add(Fs);let ys=new pn(new Oi(56,56),new Gt(Object.assign({side:li,uniforms:{uSp:nt.uSp,uZeit:nt.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mi+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Zn)));ys.position.copy(nr),ys.frustumCulled=!1,ys.renderOrder=14,En.add(ys);let Vd=[po,Fs,ys];function O0(c){let p=[];for(let x=0;x<X;x++)p.push(Y(c,A(Kt(x)))||Se[x]);Jn(p,rt),Ci.needsUpdate=!0,ki.needsUpdate=!0,Hd(p)}let z0=new dl;function yh(c){let p=z0.load(c);return p.colorSpace=_i,p.anisotropy=4,p}let Pl=new Ja(new Uint8Array([6,7,10,255]),1,1);Pl.needsUpdate=!0,Ge.forEach(function(c){let p=new Ps;p.position.set(Ve,-c.s,0),En.add(p);let x=new pn(new Oi(c.b,c.h),new Gt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ru,blendSrc:au,blendDst:Za,uniforms:{uBild:{value:Pl},uBild2:{value:Pl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:nt.uZeit,uSp:nt.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Mi+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let y=new pn(new Oi(c.b+5,c.h+5),new Gt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Fe(c.b/(c.b+5),c.h/(c.h+5))},uZeit:nt.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Zn)));y.position.z=-.08,y.renderOrder=2,y.frustumCulled=!1,p.add(y,x);let C=new pn(ys.geometry,ys.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,p.add(C),c.ring=C,c.moment=-99,c.gruppe=p,c.flaeche=x.material.uniforms,c.schein=y.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Gd=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),ba=[],Il=0,Ll=0,k0=yh(Gd[0]);Ge[0].flaeche.uBild.value=k0;let H0=yh("/assets/img/ref-golf-film.webp");Ge[1].flaeche.uBild.value=H0;let Ii=null,vo=null;function V0(){Ii||(Ii=document.createElement("video"),Ii.muted=!0,Ii.loop=!0,Ii.playsInline=!0,Ii.setAttribute("playsinline",""),Ii.preload="auto",Ii.src="/assets/img/ref-golf-film.mp4",Ii.addEventListener("playing",function(){vo||(vo=new jo(Ii),vo.colorSpace=_i,Ge[1].flaeche.uBild2.value=vo)}))}let G0=new oi(4,4,{type:Ui,samples:l?0:4}),Dr=new ch(Xn,G0);Dr.addPass(new uh(En,It));let Gi=new uo(new Fe(256,256),.5,.6,.78);Dr.addPass(Gi),(function(){let c=[1.36,2.45,3.53,4.6,5.7];Gi.separableBlurMaterials.forEach(p=>p.dispose()),Gi.separableBlurMaterials=c.map(function(p){let x=Math.ceil(p*3)+1,y=Gi.getSeperableBlurMaterial(x),C=[];for(let O=0;O<x;O++)C.push(Math.exp(-.5*O*O/(p*p)));return y.uniforms.gaussianCoefficients.value=C,y}),Gi.threshold=.6,Gi.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=Gi.compositeMaterial;Gi.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Fe(1,1))};let p=(C,O)=>`bik(blurTexture${C}, vUv, uTexel[${O}])`,x=C=>`texture2D(blurTexture${C}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${x(1)} + bloomFactors[1] * ${l?x(2):p(2,1)} + bloomFactors[2] * ${p(3,2)}
        + bloomFactors[3] * ${p(4,3)} + bloomFactors[4] * ${p(5,4)}); }`,c.needsUpdate=!0;let y=Gi.setSize.bind(Gi);Gi.setSize=function(C,O){y(Math.max(8,Math.round(C*da)),Math.max(8,Math.round(O*da))),Gi.renderTargetsVertical.forEach((G,U)=>{c.uniforms.uTexel.value[U].set(1/G.width,1/G.height)})}})(),Xn.toneMapping=no,Xn.toneMappingExposure=1,Dr.addPass(new hh);let Mh=new co({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Dr.addPass(Mh);function W0(c){let p=c==="p",x=p?4:8,y=null,C,O,G,U,$,j,ne,me,fe,_e,Oe,et=[],ft=!1,it=!1,Bt=!1,st=0,bt=0;try{ft=sessionStorage.getItem("lw-ton")==="aus"}catch{}let yt=p?.8:.5,an=()=>ft||Bt?0:yt*(1-.8*st)*(1-.85*bt),mn=Le=>440*Math.pow(2,(Le-69)/12),Ye=0,$t=0,kt=0,Ie=0,Ct=0,Lt=0,Yt=0,Wn=0,lt=0;function Fn(Le,Pe){let Me=Math.floor(y.sampleRate*Le),N=y.createBuffer(2,Me,y.sampleRate);for(let Z=0;Z<2;Z++){let k=N.getChannelData(Z);for(let q=0;q<Me;q++)k[q]=(Math.random()*2-1)*(Pe?Math.pow(1-q/Me,Pe):1)}return N}let Nn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},kn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Kn=["F","C","Dm","Bb"],es={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},qi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],qn=60/76/4,nn=0,pi=0,$n="Dm",mi=!0,fs=0,gi=0,Rs=0,ts=[],Vs=[38,45,50,52,57,62,64,69],Dt=[38,45,50,54,57,62,64,69],gn=[38,45,50,54,57,62,66,69],un=[33,45,52,57,61,64,69,73],wn=[gn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],un],vn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],re=0,Rt=0,Bn=0,rn=2.5,Tn=-1,On=0,Rn=0,ai=0,Di=0,vi=0,Pn=0,en=p?Nn.Dm.pad:Vs;function cn(){let Le=window.AudioContext||window.webkitAudioContext;if(!Le)return!1;y=new Le,C=y.createGain(),C.gain.value=0;let Pe=y.createDynamicsCompressor();Pe.threshold.value=-16,Pe.ratio.value=4,Pe.attack.value=.01,Pe.release.value=.3,G=y.createAnalyser(),G.fftSize=1024,C.connect(Pe),Pe.connect(G),G.connect(y.destination),O=y.createConvolver(),O.buffer=Fn(4.2,2.4);let Me=y.createGain();Me.gain.value=.55,O.connect(Me),Me.connect(C),$=y.createBiquadFilter(),$.type="lowpass",$.frequency.value=220,$.Q.value=.4,$.connect(C),$.connect(O),U=y.createGain(),U.gain.value=1,U.connect($),j=y.createOscillator(),j.frequency.value=5,ne=y.createGain(),ne.gain.value=0,j.connect(ne),ne.connect(U.gain),j.start();for(let k=0;k<x;k++){let q=y.createGain();q.gain.value=0,q.connect(U);let ce=[-6,7].map(function($e){let Te=y.createOscillator();return Te.type="sawtooth",Te.frequency.value=mn(en[k]),Te.detune.value=$e+(k-x/2)*1.3,Te.connect(q),Te.start(),Te}),le=y.createOscillator(),ve=y.createGain();le.frequency.value=.05+k*.021,ve.gain.value=.008,le.connect(ve),ve.connect(q.gain),le.start(),et.push({g:q,os:ce})}Oe=Fn(2,0);let N=y.createBufferSource();N.buffer=Oe,N.loop=!0,fe=y.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,me=y.createGain(),me.gain.value=0,N.connect(fe),fe.connect(me),me.connect(C),me.connect(O);let Z=y.createBiquadFilter();return Z.type="highpass",Z.frequency.value=4200,_e=y.createGain(),_e.gain.value=0,N.connect(Z),Z.connect(_e),_e.connect(C),_e.connect(O),N.start(),!0}function at(Le,Pe,Me){en=Le,et.forEach((N,Z)=>N.os.forEach(k=>k.frequency.setTargetAtTime(mn(Le[Z]),Me,Pe)))}function ie(Le,Pe,Me){et.forEach((N,Z)=>N.g.gain.setTargetAtTime(Le[Z]||0,Me,Pe))}function J(Le,Pe,Me,N,Z,k,q){if(!it||ft||!(Pe>0))return;let ce=Math.max(y.currentTime,Me||0),le=mn(Le),ve=N||1.6,$e=Z||.006,Te=y.createGain();Te.gain.setValueAtTime(1e-4,ce),Te.gain.exponentialRampToValueAtTime(Pe,ce+$e),Te.gain.exponentialRampToValueAtTime(1e-4,ce+$e+ve);let xt=y.createBiquadFilter();xt.type="lowpass",xt.frequency.value=Math.min(9e3,le*(k||4)),xt.Q.value=.3,xt.connect(Te);let Wt=y.createOscillator();Wt.type=q||"triangle",Wt.frequency.value=le,Wt.connect(xt);let on=y.createOscillator(),bi=y.createGain();on.type="sine",on.frequency.value=le*2,bi.gain.value=.16,on.connect(bi),bi.connect(xt);let ds=Te;if(y.createStereoPanner){let ps=y.createStereoPanner();ps.pan.value=Math.random()-.5,Te.connect(ps),ds=ps}let Xi=y.createGain();Xi.gain.value=.55,ds.connect(Xi),Xi.connect(C),ds.connect(O),Wt.start(ce),on.start(ce),Wt.stop(ce+$e+ve+.1),on.stop(ce+$e+ve+.1)}function Ce(Le,Pe,Me,N){if(!it||ft||!(Pe>0))return;let Z=Math.max(y.currentTime,Me||0),k=y.createOscillator(),q=y.createGain();k.type="sine",k.frequency.value=mn(Le),q.gain.setValueAtTime(1e-4,Z),q.gain.exponentialRampToValueAtTime(Pe,Z+.012),q.gain.exponentialRampToValueAtTime(1e-4,Z+N),k.connect(q),q.connect(C),k.start(Z),k.stop(Z+N+.1)}function Ot(Le,Pe,Me,N,Z,k,q){if(!it||ft||!(Le>0))return;let ce=Math.max(y.currentTime,Pe||0),le=q||.01,ve=y.createBufferSource(),$e=y.createBiquadFilter(),Te=y.createGain();ve.buffer=Oe,ve.loop=!0,$e.type=N,$e.frequency.value=Z,$e.Q.value=k||.7,Te.gain.setValueAtTime(1e-4,ce),Te.gain.exponentialRampToValueAtTime(Le,ce+le),Te.gain.exponentialRampToValueAtTime(1e-4,ce+le+Me),ve.connect($e),$e.connect(Te),Te.connect(C),Te.connect(O),ve.start(ce),ve.stop(ce+le+Me+.1)}function xn(){if(ft||!y&&!cn())return!1;if(y.state==="suspended"&&y.resume(),!it){it=!0,C.gain.setTargetAtTime(an(),y.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Qn(){return Ye<=1?"Dm":Ye===2?"As":Ye===3?kn[kt]:Ye===4?"Cs":Kn[Math.floor(Math.max(0,Rs-1)/2)%4]}function zr(Le){let Pe=pi%16;Pe===0&&Ye===5&&Rs++;let Me=Qn();(Me!==$n||mi)&&($n=Me,mi=!1,at(Nn[$n].pad,.012,Le));let N=Nn[$n],Z=1-Lt;if(ts.length){let k=ts.shift();J(k[0],k[1],Le,k[2]),k[3]&&J(k[3],k[1]*.5,Le+qn,k[2])}else if(fs>0&&Ye<=2){fs--;let k=d(Math.floor($t*qi.length)+[0,1,0,2][gi++%4]-1,0,qi.length-1);J(qi[k],.05+.04*$t,Le,1.1)}if(Ye===0)Pe%8===0&&Math.random()<.5&&J(N.toene[Math.floor(Math.random()*4)],.04,Le,2.6);else if(Ye===1)Pe%8===0&&!fs&&Math.random()<.5&&J(N.toene[Math.floor(Math.random()*3)]-12,.04,Le,2.4);else if(Ye===2)Pe%4===0&&J(Pe%8?69:57,.03+.05*Ct,Le,.9),Pe%8===0&&Ce(33,.08+.1*Ct,Le,.8);else if(Ye===3||Ye===4){(Pe===0||Pe===8)&&Ce(N.pad[0]<34?N.pad[0]+12:N.pad[0],.12+.012*kt,Le,1.4);let k=Ye===4&&Ie>.5&&Yt>.2;if(Yt>.06?k||Pe%2===0:Pe%4===0&&Math.random()<.6){let q=gi++;J(N.toene[[0,1,2,3,2,1][q%6]]+(Ye===4&&q%12>5?12:0),(.028+.03*Yt)*(1+.5*Ie),Le,1)}Ye===4&&Pe%4===0&&Ce(36,.05+.12*Ie,Le,.5)}else{(Pe===0||Pe===8||Pe===14)&&Ce(N.pad[0]+12,(Pe===14?.1:.16)*(.4+.6*Z),Le,1.3),(Pe===0||Pe===8)&&Yt>.05&&Ce(31,.16*Math.min(1,Yt*2)*Z,Le,.22);let k=gi++;if((Yt>.06?Pe%2===0:Pe%4===0)&&J(N.toene[[0,2,1,3,2,1,3,2][k%8]]+(k%16>7?12:0),(.022+.03*Yt)*(.3+.7*Z),Le,1.1),Pe===0||Pe===8){let q=es[$n];q&&J(q[Math.max(0,Rs-1)%2*2+(Pe?1:0)],.05*(.5+.5*Z),Le,2.6,.03,3)}}pi++}function kr(Le,Pe){if(Wn+=Le,Wn>.15){Wn=0;let Me=Ye===0?240:Ye===1?240+420*$t:Ye===2?700+500*Ct:Ye===3?900+150*kt:Ye===4?2100+1500*Ie:500+2900*(1-.75*Lt),N=Ye<=1?.6+.3*$t:Ye===2?.95:Ye===3?.8+.04*kt:Ye===4?1.1+.2*Ie:1.15-.45*Lt;$.frequency.setTargetAtTime(Me+2400*lt,Pe,.4),ie([.1,.085,.075,.065].map(Z=>Z*N),.6,Pe)}for(nn<Pe-.5&&(nn=Pe+.02);nn<Pe+.14;)zr(nn),nn+=qn}function Hr(Le,Pe){let Me=Ye===4?f(.93,1,Ie):0;if(Pn-=Le,Ye===5){if(ai+=Rn,ai>1e3&&Pn<=0){ai=0,re=(re+1)%wn.length;let Z=1-.7*Lt;Ce(wn[re][0]+12,.12*Z,Pe,1.8),J(wn[re][7]+12,.04*Z,Pe,3,.08,3),lt=Math.max(lt,.25*Z)}}else ai=0;Ye===5||Ye===3?(Di+=Rn,Di>130&&(Di=0,J(en[2+[0,2,1,3,2,4,3,5][vi++%8]]+12,(.018+.03*Yt)*(1-.6*Lt)*(Ye===3?.7:1),Pe,1.8,.02,3))):Di=0;let N=Ye<=2?Vs:Ye===3?kt>=5?gn:kt>=2?Dt:Vs:Ye===4?un:wn[re];if(N!==en&&at(N,.015,Pe),Wn+=Le,Wn>.12){Wn=0;let Z=Ye===2||Ye===4?1:.72+.6*Yt,k=[.085,.075,.07,.06,.055,.05,.045,.04],q=k.map(function(le,ve){let $e=Ye===0?ve<2?.5:0:Ye===1?ve<2?.5+.3*$t:d($t*7-(ve-2),0,1)*.9:Ye===2?1+.15*Ct:Ye===3?1+.05*kt:Ye===4?(1.25+.35*Ie)*(1-.75*Me):(1.2-.6*Lt)*(ve>5?.8:1);return le*$e*Z});ie(q,Ye===4?.25:.4,Pe);let ce=Ye===0?200:Ye===1?200+700*$t:Ye===2?950+400*Ct:Ye===3?1100+170*kt:Ye===4?(2400+2200*Ie)*(1-.6*Me):600+2200*(1-.7*Lt);$.frequency.setTargetAtTime(ce*.6*(.8+.55*Yt)+1300*lt,Pe,Ye===4?.2:.35),ne.gain.setTargetAtTime(Ye===4?.3*Ie*(1-Me):0,Pe,.2),j.frequency.setTargetAtTime(5+5*Ie,Pe,.3),_e.gain.setTargetAtTime(Ye===4?.02*Ie*(1-Me):Ye===5?.005*(1-Lt):0,Pe,.3)}Ye===4&&(Bn-=Le,Bn<=0&&(Bn=.62-.36*Ie,Ce(33,(.06+.16*Ie)*(1-Me),Pe,.28))),rn-=Le,rn<=0&&Ye!==4&&Ye!==2&&(rn=Ye===5?2+Math.random()*3:3.5+Math.random()*4,J(en[3+Math.floor(Math.random()*5)]+12,(Ye===5?.028:.018)*(1-.5*Lt),Pe,3.2,.12,3))}return{start:xn,laeuft:()=>it&&!ft,aus:()=>ft,schalte(){ft=!ft;try{sessionStorage.setItem("lw-ton",ft?"aus":"an")}catch{}return ft?(y&&C.gain.setTargetAtTime(0,y.currentTime,.15),it=!1):xn(),!ft},takt(Le,Pe,Me,N,Z){if(!it||ft)return;let k=y.currentTime;Math.abs((Z||0)-st)>.02&&(st=Z||0,Bt||C.gain.setTargetAtTime(an(),k,2.2)),Ye=N?5:Pe<P.ideen[0]?0:Pe<P.ring[0]?1:Pe<P.zuend?2:Pe<P.linie?3:4,Pe<P.loesungen-.02?kt=0:Pe>=P.linie&&(kt=8),Pe<P.ideen[0]?$t=0:Pe>=P.ring[0]&&($t=1),Ie=f(P.linie,se,Pe),Ct=f(P.ring[0],P.zuend,Pe),Lt=f(.84,.97,Pe);let q=Math.min(1,Math.abs(Me)*9);if(Yt+=(q-Yt)*(1-Math.exp(-Le*4)),lt*=Math.exp(-Le*.55),me.gain.setTargetAtTime(q*(p?.06:.1),k,.12),fe.frequency.setTargetAtTime(350+q*1500,k,.2),!On){let ce=document.querySelector(".lw-weg");On=Math.max(4e3,(ce?ce.offsetHeight:0)-innerHeight)}Rn=Tn<0?0:Math.abs(Pe-Tn)*On,Tn=Pe,p?kr(Le,k):Hr(Le,k)},ereignis(Le,Pe){if(!it||ft)return;let Me=y.currentTime;if(p)if(Le==="idee")$t=d(Pe,0,1);else if(Le==="wunsch"){let N=d(Math.floor($t*qi.length),0,qi.length-1);Ot(.05,Me,.035,"bandpass",2600,1,.003),J(qi[N],.095,Me,2.2,.004),J(qi[N]+7,.045,Me+.09,2.2)}else if(Le==="ring")mi=!0,J(69,.07,Me,3,.05),J(76,.04,Me+.1,2.8,.05);else if(Le==="enger")Ot(.035,Me,1,"bandpass",1400,.8,2.2);else if(Le==="zuenden2")Ye=3,kt=0,pi=0,nn=Me+.03,mi=!0,Ce(34,.42,Me,2.4),Ce(46,.2,Me,2),Ot(.1,Me,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((N,Z)=>J(N,.07,Me+.035*Z,3.4)),lt=.4;else if(Le==="muendung"){kt=Math.max(kt,Math.min(8,Pe+1)),mi=!0;let N=Nn[kn[kt]];J(N.toene[3]+12,.055,Me,2.6,.02),Ce(N.pad[0]<34?N.pad[0]+12:N.pad[0],.14,Me,1.6)}else if(Le==="bruch")Ye=5,Rs=0,pi=0,nn=Me+.03,mi=!0,gi=0,Ce(29,.5,Me,3.2),Ce(41,.3,Me,2.8),Ot(.12,Me,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((N,Z)=>J(N,.075,Me+.03*Z,4.2)),lt=1;else if(Le==="bahn")ts.length<4&&ts.push([[65,67,69,72,74,77,81][Pe%7],.06,2.2]);else if(Le==="werk"){let N=Nn[$n];Ce(N.pad[0]+12,.25,Me,2.2),Ot(.05,Me,2,"highpass",2500,.5,.25),N.toene.concat([N.toene[0]+12,N.toene[2]+12]).forEach((Z,k)=>J(Z+12,.055,Me+.04*k,3.6)),lt=.5}else Le==="welle"?ts.length<3&&ts.push([Nn[$n].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Le==="zuenden"?(J(74,.09,Me,2.6),J(81,.05,Me+.12,2.4)):Le==="funke"?(J(62,.08,Me,2.6),J(69,.06,Me+.14,2.6),J(74,.05,Me+.28,2.8)):Le==="feld"?(J(77,.04,Me,2.4),J(81,.03,Me+.12,2.4)):Le==="tipp"&&J([72,74,77,79,81,84][Pe%6],.018,Me,.7);else if(Le==="idee")$t=d(Pe,0,1);else if(Le==="wunsch"){let N=vn[d(Math.floor($t*vn.length),0,vn.length-1)];Ot(.05,Me,.035,"bandpass",2600,1,.003),J(N,.09,Me,2.6,.006,3),J(N+7,.04,Me+.08,2.4,.01,3),U.gain.setTargetAtTime(1.18,Me,.03),U.gain.setTargetAtTime(1,Me+.09,.22)}else Le==="ring"?(J(69,.05,Me,3.6,.45,2.5),J(76,.03,Me+.1,3.4,.5,2.5)):Le==="enger"?Ot(.05,Me,1,"bandpass",1400,.8,2.2):Le==="zuenden2"?(Ce(26,.5,Me,2.6),Ce(38,.3,Me,2.2),Ot(.14,Me,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((N,Z)=>J(N,.05,Me+.02*Z,4,.15,2.5)),lt=.5):Le==="muendung"?(kt=Math.max(kt,Math.min(8,Pe+1)),J([62,64,66,69,71,74,76,78][Pe%8],.055,Me,3.2,.18,2.5),Ce(38,.1,Me,1.6)):Le==="bruch"?(Ye=5,re=0,Rt=0,Ce(26,.6,Me,3.6),Ce(38,.35,Me,3.2),Ot(.07,Me,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((N,Z)=>J(N,.05,Me+.015*Z,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(N=>J(N[0],.075,Me+N[1],N[2],.07,3.5)),lt=1):Le==="bahn"?(re=[0,2,1,3,0,2,3][Pe%7],Pn=2.5,ai=0,Ce(wn[re][0]+12,.16,Me,2),Ot(.03,Me,1.2,"highpass",2200,.5,.15),J([62,66,69,74,78,81,86][Pe%7],.06,Me,2.8,.05,3),J(wn[re][5]+12,.035,Me+.12,2.6,.05,3),lt=Math.max(lt,.4)):Le==="werk"?(re=0,Pn=4,ai=0,Ce(26,.42,Me,3),Ce(38,.3,Me,2.6),Ot(.05,Me,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((N,Z)=>J(N,.045,Me+.015*Z,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(N=>J(N[0],.06,Me+N[1],N[2],.07,3.5)),lt=.8):Le==="welle"?J(en[4+Math.floor(Math.random()*4)]+12,.035,Me,2.6,.06,2.5):Le==="zuenden"?(J(74,.06,Me,2.8,.02,3),J(81,.03,Me+.1,2.6,.02,3)):Le==="funke"?(J(62,.05,Me,3,.05,3),J(69,.04,Me+.15,3,.05,3),J(74,.035,Me+.3,3,.05,3)):Le==="feld"?(J(74,.03,Me,2.4,.03,3),J(81,.02,Me+.12,2.4,.03,3)):Le==="tipp"&&J([74,76,78,81,83,86][Pe%6],.014,Me,.7,.02,2.5)},ducke(Le){Bt=Le,y&&it&&C.gain.setTargetAtTime(an(),y.currentTime,Le?.25:.8)},pegel(){if(!G)return 0;let Le=new Float32Array(G.fftSize);G.getFloatTimeDomainData(Le);let Pe=0;for(let Me=0;Me<Le.length;Me++)Pe+=Le[Me]*Le[Me];return Math.sqrt(Pe/Le.length)},zustand(){return y?y.state:"keiner"},leiser(){return st},stille(Le){Math.abs(Le-bt)<.01||(bt=Le,y&&it&&!Bt&&C.gain.setTargetAtTime(an(),y.currentTime,.6))},stilleWert(){return bt}}}let Zt=r==="p"||r==="q"?W0(r):(function(c){let p=null,x,y,C,O,G=[],U,$,j=!1,ne=!1,me=!1,fe=0,_e=0,Oe=0,et=0,ft=1.5;try{j=sessionStorage.getItem("lw-ton")==="aus"}catch{}let it=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Bt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],st=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],bt=0,yt=null,an=-1,mn=null,Ye=null,$t=0,kt=c==="r"||c==="s",Ie=.55,Ct=0,Lt=()=>j||me?0:Ie*(1-.8*fe)*(1-.85*Ct)*(1-.75*$t);function Yt(N,Z){let k=Math.floor(p.sampleRate*N),q=p.createBuffer(2,k,p.sampleRate);for(let ce=0;ce<2;ce++){let le=q.getChannelData(ce);for(let ve=0;ve<k;ve++)le[ve]=(Math.random()*2-1)*(Z?Math.pow(1-ve/k,Z):1)}return q}function Wn(){let N=window.AudioContext||window.webkitAudioContext;if(!N)return!1;p=new N,x=p.createGain(),x.gain.value=0;let Z=p.createDynamicsCompressor();Z.threshold.value=-16,Z.ratio.value=4,Z.attack.value=.01,Z.release.value=.3,O=p.createAnalyser(),O.fftSize=1024,x.connect(Z),Z.connect(O),O.connect(p.destination),C=p.createConvolver(),C.buffer=Yt(3.8,2.6);let k=p.createGain();k.gain.value=.6,C.connect(k),k.connect(x),y=p.createBiquadFilter(),y.type="lowpass",y.frequency.value=230,y.Q.value=.5,y.connect(x),y.connect(C),it[0].forEach(function(ce,le){let ve=p.createGain();ve.gain.value=0,ve.connect(y);let $e=[-7,6].map(function(Wt){let on=p.createOscillator();return on.type="sawtooth",on.frequency.value=ce,on.detune.value=Wt+(le-2)*1.5,on.connect(ve),on.start(),on}),Te=p.createOscillator(),xt=p.createGain();Te.frequency.value=.05+le*.023,xt.gain.value=.012,Te.connect(xt),xt.connect(ve.gain),Te.start(),G.push({g:ve,os:$e})});let q=p.createBufferSource();return q.buffer=Yt(2,0),q.loop=!0,$=p.createBiquadFilter(),$.type="bandpass",$.frequency.value=500,$.Q.value=.7,U=p.createGain(),U.gain.value=0,q.connect($),$.connect(U),U.connect(x),U.connect(C),q.start(),yt=Yt(.05,1.5),kt&&(mn=Yt(.3,2),Ye=Yt(2,0)),!0}function lt(N,Z,k,q,ce){if(!ne||j)return;let le=p.currentTime+(k||0),ve=q||2.4,$e=p.createGain();$e.gain.setValueAtTime(0,le),$e.gain.linearRampToValueAtTime(Z,le+.008),$e.gain.exponentialRampToValueAtTime(1e-4,le+ve);let Te=p.createOscillator();Te.type="sine",Te.frequency.value=N,Te.connect($e);let xt=p.createOscillator(),Wt=p.createGain();xt.type="sine",xt.frequency.value=N*2.76,Wt.gain.value=.22,xt.connect(Wt),Wt.connect($e);let on=$e;ce&&(on=p.createGain(),$e.connect(on),ce.push({g:on,bis:le+ve}));let bi=on;if(p.createStereoPanner){let Xi=p.createStereoPanner();Xi.pan.value=Math.random()*1.4-.7,on.connect(Xi),bi=Xi}let ds=p.createGain();ds.gain.value=.45,bi.connect(ds),ds.connect(x),bi.connect(C),Te.start(le),xt.start(le),Te.stop(le+ve+.1),xt.stop(le+ve+.1)}function Fn(N,Z){if(!ne||j)return;let k=p.currentTime;lt(N,Z,0,1.1),N<900&&lt(N*2,Z*.5,0,.8);let q=p.createBufferSource(),ce=p.createBiquadFilter(),le=p.createGain();q.buffer=yt,ce.type="bandpass",ce.frequency.value=2600,ce.Q.value=1,le.gain.setValueAtTime(Z*1.1,k),le.gain.exponentialRampToValueAtTime(1e-4,k+.04),q.connect(ce),ce.connect(le),le.connect(x),q.start(k)}let Nn=N=>440*Math.pow(2,(N-69)/12),kn=N=>Math.max(p.currentTime,N||0),Kn=[38,34,41,36],es=[38,41,43,45],qi=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],qn=60/92/2,nn=0,pi=0,$n=0,mi=0,fs=0,gi=0,Rs=0,ts=-1,Vs=0,Dt=0,gn=0,un=0,wn=0,vn=-1,re=-1,Rt=0,Bn=0,rn=0,Tn=0,On=0,Rn=0,ai=0,Di=0,vi=0,Pn=[],en=!1;function cn(N,Z){Oe=N;let k=kn(Z);G.forEach((q,ce)=>q.os.forEach(function(le){le.frequency.cancelScheduledValues(k),le.frequency.setTargetAtTime(it[N][ce],k,.04)}))}function at(N,Z,k,q,ce,le){if(Pn.length>40){let Xi=p?p.currentTime:0;Pn=Pn.filter(ps=>ps.bis>Xi)}if(!ne||j||!(Z>0))return;Z*=2.8;let ve=kn(k),$e=Nn(N),Te=ce||.07,xt=Math.max(.2,q||1.2),Wt=p.createGain();Wt.gain.setValueAtTime(1e-4,ve),Wt.gain.linearRampToValueAtTime(Z,ve+Te),Wt.gain.setTargetAtTime(Z*.7,ve+Te,.35),Wt.gain.setTargetAtTime(1e-4,ve+xt,.18);let on=p.createBiquadFilter();on.type="lowpass",on.Q.value=.4,on.frequency.value=Math.min(le?3200:2400,$e*(le||3.2)),on.connect(Wt),[[$e,"sawtooth",.5],[$e,"triangle",.6],[$e/2,"triangle",.45]].forEach(function(Xi){let ps=p.createOscillator(),ff=p.createGain();ps.type=Xi[1],ps.frequency.value=Xi[0],ff.gain.value=Xi[2],ps.connect(ff),ff.connect(on),ps.start(ve),ps.stop(ve+xt+1.3)});let bi=p.createGain();Wt.connect(bi),Pn.push({g:bi,bis:ve+xt+1.4});let ds=p.createGain();ds.gain.value=.5,bi.connect(ds),ds.connect(x),bi.connect(C)}function ie(N){Pn.forEach(Z=>{Z.bis>N&&Z.g.gain.setTargetAtTime(0,N,.045)}),Pn=[]}function J(N,Z,k){if(!ne||j||!(Z>0))return;Z*=1.3;let q=kn(k),ce=Nn(N),le=p.createOscillator(),ve=p.createOscillator(),$e=p.createGain(),Te=p.createGain();le.type="sine",le.frequency.value=ce,ve.type="sine",ve.frequency.value=ce*2,$e.gain.value=.5,ve.connect($e),$e.connect(Te),le.connect(Te),Te.gain.setValueAtTime(1e-4,q),Te.gain.exponentialRampToValueAtTime(Z,q+.005),Te.gain.exponentialRampToValueAtTime(1e-4,q+1.1);let xt=p.createGain();xt.gain.value=.4,Te.connect(x),Te.connect(xt),xt.connect(C),le.start(q),ve.start(q),le.stop(q+1.2),ve.stop(q+1.2);let Wt=p.createBufferSource(),on=p.createBiquadFilter(),bi=p.createGain();Wt.buffer=mn,on.type="lowpass",on.frequency.value=260,on.Q.value=.7,bi.gain.setValueAtTime(Z*1.2,q),bi.gain.exponentialRampToValueAtTime(1e-4,q+.22),Wt.connect(on),on.connect(bi),bi.connect(x),Wt.start(q)}function Ce(N,Z,k){if(!ne||j||!(Z>0))return;Z*=2.6;let q=kn(k),ce=Nn(N),le=p.createGain(),ve=p.createBiquadFilter();le.gain.setValueAtTime(1e-4,q),le.gain.exponentialRampToValueAtTime(Z,q+.01),le.gain.exponentialRampToValueAtTime(1e-4,q+.24),ve.type="lowpass",ve.frequency.value=1e3,ve.Q.value=.5,ve.connect(le),[[ce,.6],[ce*2,.3]].forEach(function(Te){let xt=p.createOscillator(),Wt=p.createGain();xt.type="sawtooth",xt.frequency.value=Te[0],Wt.gain.value=Te[1],xt.connect(Wt),Wt.connect(ve),xt.start(q),xt.stop(q+.3)});let $e=p.createGain();$e.gain.value=.6,le.connect($e),$e.connect(x),le.connect(C)}function Ot(N,Z){if(!ne||j||!(N>0))return;let k=kn(Z),q=p.createBufferSource(),ce=p.createBiquadFilter(),le=p.createGain();q.buffer=yt,ce.type="bandpass",ce.frequency.value=1500,ce.Q.value=.6,le.gain.setValueAtTime(N,k),le.gain.exponentialRampToValueAtTime(1e-4,k+.045),q.connect(ce),ce.connect(le),le.connect(x),le.connect(C),q.start(k)}function xn(N,Z,k){if(!ne||j)return;let q=kn(Z),ce=p.createBufferSource(),le=p.createBiquadFilter(),ve=p.createGain();ce.buffer=Ye,ce.loop=!0,le.type="bandpass",le.frequency.value=2600,le.Q.value=.4,ve.gain.setValueAtTime(1e-4,q),ve.gain.exponentialRampToValueAtTime(N,q+k),ve.gain.exponentialRampToValueAtTime(1e-4,q+k+.08),ce.connect(le),le.connect(ve),ve.connect(x),ve.connect(C),ce.start(q),ce.stop(q+k+.2)}function Qn(N,Z,k,q,ce,le){qi[N].forEach(function(ve){at(ve[0],q,Z+ve[1]*k,ve[2]*k*.95),le&&at(ve[0]-12,q*.55,Z+ve[1]*k,ve[2]*k*.95,.06,4.2),ce&&lt(Nn(ve[0]+12),q*.5,Math.max(0,Z+ve[1]*k-p.currentTime),2.2,Pn)})}function zr(N,Z,k,q,ce,le){if(!Vs){let on=document.querySelector(".lw-weg");Vs=Math.max(4e3,(on?on.offsetHeight:0)-innerHeight)}let ve=ts<0?0:Z-ts,$e=Math.abs(ve)*Vs,Te=ve>0;ts=Z,Rs=Z,nn=q?5:Z<P.ideen[0]?0:Z<P.ring[0]?1:Z<P.zuend?2:Z<P.linie?3:4,Z<P.loesungen-.02?pi=0:Z>=P.linie&&(pi=8),Z<P.ideen[0]?bt=0:Z>=P.ring[0]&&(bt=1),$n=nn===4?d((Z-P.linie)/(se-P.linie),0,1):0,mi=f(.84,.97,Z),fs+=(le-fs)*(1-Math.exp(-N*4));let xt=Math.min(1,fs*1.6);gi+=(xt-gi)*(1-Math.exp(-N*(xt>gi?5:.7))),c==="s"&&ce<ai&&(gi=Math.max(gi,.7));let Wt=nn===4&&c!=="s"?f(.93,.985,$n):0;if((Math.abs(Wt-$t)>.03||Wt===0!=($t===0))&&($t=Wt,me||x.gain.setTargetAtTime(Lt(),ce,.08)),c==="r")kr($e,Te,ce);else for(Tn<ce-.5&&(Tn=ce+.02);Tn<ce+.14;)Hr(Tn),Tn+=qn}function kr(N,Z,k){if(nn===0||nn===2)Oe!==0&&k>Bn&&cn(0),Rt=0;else if(nn===1){let ce=Math.min(3,Math.floor(bt*4));ce!==Rt&&(Rt=ce,cn(ce),Z&&(at(Kn[ce]+12,.05,0,2.8,.25),J(Kn[ce],.12)))}let q=-1;if(nn===4&&$n<.93&&(q=Math.min(31,Math.floor($n/.93*32))),q!==vn){if(q>=0&&Z&&k-wn>.05){wn=k;let ce=q>>3;ce!==re&&(re=ce,cn([0,2,1,0][ce]),at([69,72,74,76][ce],.06+.012*ce,0,2.4,.12),J(es[ce],.22+.06*ce)),Ce(es[ce]+(q%2?12:0),(.05+.05*$n)*(q%4===0?1.3:1)),q%4===2&&J(es[ce],.08+.12*$n),q===26&&xn(.05,0,1.2)}vn=q}if(nn!==4&&(re=-1),(nn===3||nn===5)&&k>Bn){Dt+=N;let ce=nn===3?115:95*(1+1.5*mi);if(Dt>=ce&&(Dt=0,k-wn>.07)){wn=k;let le=gn%16,ve=1-.65*mi;nn===5&&le===0&&gn>0&&(un=(un+1)%4,cn(un),J(Kn[un],.2*ve),mi<.3&&k-rn>1.7&&(rn=k,Qn(un,k+.02,.36,.06,!1))),Ce(Kn[Oe]+[0,12,7,12][le%4],nn===3?.03+.03*fs:(.035+.045*fs)*ve),gn++}}else Dt=0}function Hr(N){let Z=On%8,k=(On>>3)%4;Z===0&&k===0&&Rn++;let q=nn===0||nn===2||nn===4&&$n>.55,ce=q?0:k,le=Kn[ce],ve=gi,$e=1-.7*mi;if(Z===0&&ce!==Oe&&cn(ce,N),nn===0)Z===0&&J(38,.04,N);else if(nn===1)Z===0&&(J(le,.07+.1*ve,N),at(le+12,.023+.016*bt,N,qn*7,.3)),ve>.12&&Ce(le+(Z%2?12:0),.02+.035*ve,N);else if(nn===2){let Te=f(P.ring[0],P.zuend,Rs);Z%2===0&&J(Z%4?45:38,.06+.2*Te,N),Ce(38+(Z%2?12:0),.03+.05*Te,N),Z===0&&at(57,.04+.03*Te,N,qn*7,.2)}else if(nn===3)Z===0?J(le,.16+.1*ve,N):Z===4&&J(le,.07+.06*ve,N),Ce(le+(Z%2?12:0),.03+.04*ve,N),Z===0&&pi>=[1,3,5,7][k]&&Qn(k,N,qn*2,.05+.03*ve+.004*pi,pi>=7);else if(nn===4){let Te=$n;if($t<.5){Z===0||Z===4||Te>.5&&(Z===3||Z===6)?J(le,(Z===0?.2:.12)+.14*Te,N):Te>.72&&J(38,.05+.5*(Te-.72),N),Te>.84&&J(38,.04+.45*(Te-.72),N+qn/2),Ce(le+(Z%2?12:0),.045+.05*Te,N),Te>.3&&(Ot(.012+.035*Te,N),Ot(.008+.025*Te,N+qn/2));let xt=Math.min(3,Math.floor(Te*4));if(xt!==re||Z===0&&N-vi>qn*3.5){let Wt=xt!==re;re=xt,vi=N,at([69,72,74,76][xt],.06+.04*Te,N,qn*(Wt&&Z?5:7.5),.1),xt===3&&(at(64,.05,N,qn*7.5,.12),at(57,.05,N,qn*7.5,.12))}}}else{let Te=(.25+.75*ve)*$e,xt=[.4,0,0,.16,.28,0,.2,0][Z],Wt=Rn===1&&en;xt&&(mi<.6||Z===0)&&J(le,xt*Te,N),Wt&&Z===0&&J(le-12,.19*Te,N),mi<.6&&Ce(le+(Z%2?12:0),(.03+.05*ve)*$e,N),Z===0&&(Rn%2===1&&mi<.5?Qn(k,N,qn*2,(.05+.05*ve)*$e,!0,Wt):at(le+24,(.035+.02*ve)*$e,N,qn*7.5,.25)),Rn%2===0&&(Z===2||Z===5)&&mi<.6&&lt(Bt[4+On*3%6],.03*Te,Math.max(0,N-p.currentTime),2)}nn!==4&&(re=-1),On++}function Le(N,Z,k){if(N==="ring"?(at(45,.05,0,3.2,.3),at(52,.04,0,3.2,.3),J(45,.22)):N==="muendung"&&(pi=Math.max(pi,Math.min(8,Z+1))),N==="werk"&&c==="r"&&(J(38,.45),J(26,.25),Z===0?(cn(3),[48,55,64].forEach(q=>at(q,.06,0,3,.1))):(cn(0),[50,57,62].forEach(q=>at(q,.06,0,3,.1))),un=Oe,gn=1,rn=k),c==="r"){if(N==="zuenden2")pi=0,cn(0),J(38,.45),J(26,.28),Qn(0,k+.06,.3,.085,!0),rn=k;else if(N==="muendung"){let q=Z%4;cn(q),J(Kn[q],Z>=4?.3:.16),Qn(q,k+.03,.27,Z>=4?.08:.06,Z>=4),rn=k,gn=0}else if(N==="bruch"){nn=5,gn=0,un=0,Dt=0;let q=.7,ce=4*q,le=k+.3;Bn=le+4*ce+2.5;for(let $e=0;$e<4;$e++){let Te=le+$e*ce;cn($e,Te),Qn($e,Te,q,.1,!0),J(Kn[$e],.42,Te),J(Kn[$e],.2,Te+2*q),J(Kn[$e],.14,Te+3.5*q);for(let xt=0;xt<8;xt++)Ce(Kn[$e]+(xt%2?12:0),.05,Te+xt*q/2)}let ve=le+4*ce;cn(0,ve),at(74,.11,ve,3.2),at(62,.08,ve,3.2),J(38,.5,ve),J(26,.3,ve),lt(Nn(86),.06,ve-p.currentTime,4)}}else if(N==="zuenden2")pi=0,nn=3,On=0,Tn=k+.03,J(26,.28),Qn(0,k+.04,qn*2,.08,!0);else if(N==="muendung"){let q=Math.max(k,Tn);q-Di>qn*.9&&(Di=q,J(Kn[Oe],.14,q),Ce(Kn[Oe]+12,.07,q))}else if(N==="bruch"){let q=qn*2,ce=k+2*q;nn=5,On=0,Rn=0,en=!0,Tn=ce,gi=Math.max(gi,.8),ai=ce+8*q,re=-1,ie(k),$t=0,me||x.gain.setTargetAtTime(Lt(),k,.015),cn(0,k),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(le=>at(le[0],le[1],k+.015,q*2.3,.045,le[2])),J(38,.3,k+.015),J(38,.15,k+q),Ce(38,.07,k+q),J(45,.2,k+1.5*q),Ce(45,.08,k+1.5*q),J(45,.25,k+1.75*q),Ce(50,.09,k+1.75*q),xn(.035,k+.9*q,1.05*q)}else if(N==="werk"){let q=qn*2,ce=k+2*q;ie(k),On=0,Rn=0,en=!1,Tn=ce,gi=Math.max(gi,.6),ai=ce+4*q,cn(0,k),[[38,.05,5.5],[50,.06,5],[57,.045,5],[62,.06,4],[65,.045,3.6],[Z?74:69,.055,3.2]].forEach(le=>at(le[0],le[1],k+.01,q*2.1,.04,le[2])),J(38,.4,k+.01),J(26,.2,k+.01),Ce(38,.1,k+.01),J(45,.2,k+1.5*q)}}function Pe(){if(!p)return;let N=p.currentTime,Z=[.17,.13,.1*_e,.085*_e,.07*_e];G.forEach((k,q)=>{k.g.gain.setTargetAtTime(Z[q],N,1.4)}),y.frequency.setTargetAtTime(230+2500*Math.pow(_e,1.4),N,1)}function Me(){if(j||!p&&!Wn())return!1;if(p.state==="suspended"&&p.resume(),!ne){ne=!0,x.gain.setTargetAtTime(Lt(),p.currentTime,.9),Pe();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:Me,laeuft:()=>ne&&!j,aus:()=>j,schalte(){j=!j;try{sessionStorage.setItem("lw-ton",j?"aus":"an")}catch{}return j?(p&&x.gain.setTargetAtTime(0,p.currentTime,.15),ne=!1):Me(),!j},takt(N,Z,k,q,ce){if(!ne||j)return;let le=p.currentTime;Math.abs((ce||0)-fe)>.02&&(fe=ce||0,me||x.gain.setTargetAtTime(Lt(),le,2.2));let ve=q?(.35+.65*f(se+.005,.62,Z))*(1-.72*f(.84,.97,Z)):0;Math.abs(ve-_e)>.02&&(_e=ve,Pe());let $e=Math.min(1,Math.abs(k)*9);U.gain.setTargetAtTime($e*.16,le,.12),$.frequency.setTargetAtTime(350+$e*1500,le,.2),kt&&zr(N,Z,k,q,le,$e);{let Te=Z>=P.eng[0]&&Z<P.zuend?Math.floor((Z-P.eng[0])/(P.zuend-P.eng[0])*6):-1;Te>an&&Te>=0&&k>0&&(lt([587.33,698.46,783.99,880,1046.5,1174.66][Te],.03+.006*Te,0,1.3),kt&&J(Te%2?45:38,.1+.035*Te)),an=Te}if(et+=N,!kt&&et>13&&(et=0,Oe=(Oe+1)%it.length,G.forEach((Te,xt)=>Te.os.forEach(Wt=>Wt.frequency.setTargetAtTime(it[Oe][xt],le,1.3)))),ft-=N*(1+$e*2),ft<=0){ft=((q?.7:1.8)+Math.random()*(q?1.9:3.2))*(1+2.5*fe);let Te=q?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);lt(Bt[Te]*(Oe===1&&!kt?.943874:1),(q?.05:.035)*(1-.5*fe),0,3)}},ereignis(N,Z){if(!ne||j)return;let k=p.currentTime;if(kt&&Le(N,Z,k),N==="bruch"){let q=p.createOscillator(),ce=p.createGain();q.type="sine",q.frequency.setValueAtTime(96,k),q.frequency.exponentialRampToValueAtTime(30,k+1.5);let le=c==="s"?.6:1;ce.gain.setValueAtTime(.9*le,k),ce.gain.exponentialRampToValueAtTime(1e-4,k+2),q.connect(ce),ce.connect(x),q.start(k),q.stop(k+2.1);let ve=p.createBufferSource(),$e=p.createBiquadFilter(),Te=p.createGain();ve.buffer=Yt(1.6,1.5),$e.type="lowpass",$e.frequency.setValueAtTime(8e3,k),$e.frequency.exponentialRampToValueAtTime(160,k+1.4),Te.gain.value=.4*le,ve.connect($e),$e.connect(Te),Te.connect(x),Te.connect(C),ve.start(k),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((xt,Wt)=>lt(xt,.11*(le<1?.7:1),.03+Wt*.07,4.5)),_e=.5,Pe()}else if(N==="werk"){let q=p.createOscillator(),ce=p.createGain();q.type="sine",q.frequency.setValueAtTime(110,k),q.frequency.exponentialRampToValueAtTime(41,k+1.2),ce.gain.setValueAtTime(.55,k),ce.gain.exponentialRampToValueAtTime(1e-4,k+1.6),q.connect(ce),ce.connect(x),q.start(k),q.stop(k+1.7);let le=p.createBufferSource(),ve=p.createBiquadFilter(),$e=p.createGain();le.buffer=Yt(1.3,1.8),ve.type="lowpass",ve.frequency.setValueAtTime(400,k),ve.frequency.exponentialRampToValueAtTime(5200,k+.5),$e.gain.value=.16,le.connect(ve),ve.connect($e),$e.connect(x),$e.connect(C),le.start(k),(c==="s"?Z?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:Z?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Te,xt)=>lt(Te,.1-xt*.012,.04+xt*.09,4.2))}else if(N==="ring"){lt(1174.66,.075,0,3.6),lt(2349.32,.04,.02,3),lt(1760,.035,.09,3.2);let q=p.createBufferSource(),ce=p.createBiquadFilter(),le=p.createGain();q.buffer=Yt(1.1,1.6),ce.type="bandpass",ce.Q.value=1.1,ce.frequency.value=1500,le.gain.setValueAtTime(1e-4,k),le.gain.exponentialRampToValueAtTime(.04,k+.12),le.gain.exponentialRampToValueAtTime(1e-4,k+1),q.connect(ce),ce.connect(le),le.connect(x),le.connect(C),q.start(k)}else if(N==="enger")lt(587.33,.03,.1,2);else if(N==="zuenden2"){let q=p.createOscillator(),ce=p.createOscillator(),le=p.createGain();q.type="sine",ce.type="sine",q.frequency.value=65.41,ce.frequency.value=130.81;let ve=p.createGain();ve.gain.value=.3,ce.connect(ve),ve.connect(le),le.gain.setValueAtTime(1e-4,k),le.gain.exponentialRampToValueAtTime(.4,k+.02),le.gain.exponentialRampToValueAtTime(1e-4,k+1.4),q.connect(le),le.connect(x),le.connect(C),q.start(k),ce.start(k),q.stop(k+1.5),ce.stop(k+1.5);let $e=p.createBufferSource(),Te=p.createBiquadFilter(),xt=p.createGain();$e.buffer=Yt(.7,3),Te.type="lowpass",Te.frequency.value=1500,Te.Q.value=.5,xt.gain.value=.13,$e.connect(Te),Te.connect(xt),xt.connect(x),xt.connect(C),$e.start(k),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Wt,on)=>lt(Wt[0],Wt[1],.02+on*.045,4.2))}else if(N==="muendung"){let q=Bt[2+Z%8];lt(q,.05,0,3.4),lt(q*1.5,.018,.06,2.6);let ce=p.createOscillator(),le=p.createGain();ce.type="sine",ce.frequency.value=q/4,le.gain.setValueAtTime(1e-4,k),le.gain.exponentialRampToValueAtTime(.07,k+.12),le.gain.exponentialRampToValueAtTime(1e-4,k+1.6),ce.connect(le),le.connect(x),ce.start(k),ce.stop(k+1.7)}else if(N==="zuenden")lt(1174.66,.11,0,3.6),lt(2349.32,.035,.015,2.2),lt(1760,.045,.11,3.2);else if(N==="welle")lt(Bt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(N==="tipp")lt(Bt[4+Z%9],.016,0,.8);else if(N==="funke")lt(1174.66,.09,0,3),lt(1760,.06,.12,3.4);else if(N==="feld")lt(1174.66,.045,0,2.6),lt(1760,.03,.12,2.8);else if(N==="bahn")lt(Bt[2+Z%7],.04,0,2.2);else if(N==="idee")bt=d(Z,0,1);else if(N==="wunsch"){let q=st[Math.min(st.length-1,Math.floor(bt*st.length))];Fn(q,.13),lt(q*1.5,.04,.07,2.2)}},ducke(N){me=N,p&&ne&&x.gain.setTargetAtTime(Lt(),p.currentTime,N?c==="s"?.7:.25:.8)},pegel(){if(!O)return 0;let N=new Float32Array(O.fftSize);O.getFloatTimeDomainData(N);let Z=0;for(let k=0;k<N.length;k++)Z+=N[k]*N[k];return Math.sqrt(Z/N.length)},zustand(){return p?p.state:"keiner"},leiser(){return fe},stille(N){Math.abs(N-Ct)<.01||(Ct=N,p&&ne&&!me&&x.gain.setTargetAtTime(Lt(),p.currentTime,.6))},stilleWert(){return Ct}}})(r);function Ns(c){let p=c.length,x=[];for(let y=0;y<p;y++){let C=c[Math.max(0,y-1)],O=c[Math.min(p-1,y+1)],G=(O[1]-C[1])/(O[0]-C[0]);if(y>0&&y<p-1){let U=(c[y][1]-C[1])/(c[y][0]-C[0]),$=(O[1]-c[y][1])/(O[0]-c[y][0]);G=U*$<=0?0:Math.sign(U)*Math.min(Math.abs(G),3*Math.abs(U),3*Math.abs($))}x.push(G)}return function(y){let C=0;for(;C<p-2&&y>c[C+1][0];)C++;let O=c[C],G=c[C+1],U=G[0]-O[0],$=d((y-O[0])/U,0,1),j=$*$,ne=j*$;return(2*ne-3*j+1)*O[1]+(ne-2*j+$)*U*x[C]+(-2*ne+3*j)*G[1]+(ne-j)*U*x[C+1]}}let q0=1.35,Wd=.25,bh=[5,5],Sh=null,xo=null,qd=null,Xd=null,Zd=null,Yd=null,Kd=null,$d=null,Jd=null,Sa=45,X0=112;function Z0(){let c=It.aspect,p=Math.tan(Sa*Math.PI/360),x=c<.8;bh=Ge.map(Oe=>Math.max(Oe.b/((x?.94:.7)*2*p*c),Oe.h/(.62*2*p)));let[y,C]=Ge,O=bh,G=He,U=P,$=x?1.25:1;xo=Ns([[0,te],[U.auftakt,te+.1],[U.ideen[0],we],[.106,we+(ot-we)*.205],[.13,we+(ot-we)*.494],[.152,we+(ot-we)*.759],[U.ideen[1],ot],[U.zuend,gt],[U.schuss,gt+Tt],[U.loesungen,gt+Tt+.55],[U.linie,Ee(Pt-1)+.35],[.32,-2.3],[.347,-1.15],[U.eintritt,We-.05],[U.bruch,0],[.378,3.4],[.392,5.2],[U.faecher,7.6],[U.lenken[0],T],[U.lenken[1],K],[U.bahnen,K+2.2],[.62,y.oben_s-2.8],[U.werk1[0],y.oben_s],[U.werk1[1],y.unten_s+.4],[U.werk1[2],y.unten_s+1.3],[U.andere,y.unten_s+4.8],[.762,C.oben_s-3.85],[U.werk2[0],C.oben_s],[U.werk2[1],C.unten_s+.4],[U.werk2[2],C.unten_s+1.3],[.875,C.unten_s+5],[.915,G-2.5],[U.schluss,G],[.945,G+1.5],[1,G+3]]);let j=x?.74:1,ne=[[0,.05,4.4],[U.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[U.ideen[1],.03,6.4],[.1815,-.02,5.95],[U.zuend,-.06,5],[U.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Oe=>[Oe[0],xo(Oe[0])-Oe[1]*2*Oe[2]*j*p,Oe[2]*j]),me=Oe=>[Oe,xo(Oe)-q0];Sh=Ns(ne.map(Oe=>[Oe[0],Oe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],me(.408),me(U.faecher),me(U.lenken[0]),me(U.lenken[1]),me(U.bahnen),me(.62),[.638,y.s-2.9],[U.werk1[1],y.s-.12],[U.werk1[2],y.s+.45],me(U.andere),me(.762),[.779,C.s-3],[U.werk2[1],C.s-.12],[U.werk2[2],C.s+.45],me(.875),[.915,G-3.2],[.935,G-.1],[1,G]]));let fe=x?(6*Ne+1.6)/(2*p*c):Math.max(d(innerHeight/(224*p)*.93,6.4,9.2),4.9/(p*c)),_e=6.2;X0=x?0:112,qd=Ns(ne.map(Oe=>[Oe[1],Oe[2]]).concat([[-3.3,6.3*j],[-1.6,(x?5.3:6)*$],[-.4,(x?5.35:5.45)*$],[1.5,5.6*$],[4.2,fe*.94],[6.5,fe],[y.s-6.2,fe],[y.s-1.6,O[0]],[y.s+.8,O[0]],[y.s+5.5,fe],[C.s-6.5,fe],[C.s-1.6,O[1]],[C.s+.8,O[1]],[G-2,_e],[G,_e]])),Xd=Ns([[te-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[G,0]]),Zd=Ns([[te-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[y.s-5.5,.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[G-6,.5],[G-1,0],[G,0]]),Yd=Ns([[te-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[y.s-5.5,1.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[G-6,1.5],[G-1,0],[G,0]]),$l=Hp(),Kd=Ns([[te-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Ve],[G,Ve]]),$d=Ns([[te-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Ve],[G,Ve]]),Jd=Ns([[te-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[y.s-4,.42],[y.s-1.2,.24],[y.s+.8,.24],[y.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[G-3,.4],[G-.5,.17],[G,.17]]),Wd=.04*2*4.5*j*p*c,nt.uRadK.value=x?.85:1,Dn(x),rg()}let Qi=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let p=c.getAttribute("data-lw-st").split(",");return{el:c,von:+p[0],bis:+p[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Qd=Qi.find(c=>c.ort==="anfrage"),Dl=Qd?Qd.von:.935;function jd(c){let p=Qi.length?Qi[0].ort:"";return Qi.forEach(x=>{x.ort&&c>=x.von-.004&&(p=x.ort)}),p}let ep=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Ul=e.querySelector(".lw-weg");function tp(){return Math.max(1,(Ul?Ul.offsetHeight:i.scrollHeight)-innerHeight)}function Y0(c,p){let x=innerHeight;Qi.forEach((y,C)=>{let O=1/Lh(y.von),G=1/Lh(y.bis),U=y.von<=0?1:f(y.von-.004*O,y.von+.012*O,c),$=y.bis>=1?1:1-f(y.bis-.012*G,y.bis+.004*G,c),j=Math.min(U,$);if(j<=0&&y.sicht===0&&!(y.bleibt&&c>y.bis&&c<y.bis+.06))return;let ne=j;if(y.bleibt){let fe=1-f(y.bis+.03*G,y.bis+.044*G,c),_e=Math.min(U,fe);ne=Math.max(j,_e);let Oe=ne>.001?j/ne:0;y.el.style.setProperty("--lw-rest",Oe.toFixed(3)),y.el.style.setProperty("--lw-glanz",d((_e-j)*1.4,0,1).toFixed(3))}y.sicht=ne,y.el.style.opacity=ne.toFixed(3);let me=C===0?-f(0,P.auftakt*1.12,c)*.12*x:($-U)*.07*x+((y.von+y.bis)/2-c)*60;y.el.style.transform="translate3d("+(y.ort==="anfrage"?0:-p*9).toFixed(1)+"px,"+me.toFixed(1)+"px,0)",y.el.classList.toggle("lw-da",j>.6),y.spaet.forEach(fe=>{fe.el.style.opacity=(f(fe.ab,fe.ab+.014/Lh(fe.ab),c)*(y.bleibt&&ne>.001?j/ne:1)).toFixed(3)})}),ep.forEach(y=>{let C=+y.getAttribute("data-lw-sprung");y.setAttribute("aria-current",Math.abs(c-C)<.06?"true":"false")})}function Fl(c,p){window.scrollTo({top:Dh(c)*tp(),behavior:p?"auto":"smooth"})}Qi.forEach((c,p)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Fl(p===0?0:(c.von+c.bis)/2,!0)})}),ep.forEach(c=>{c.addEventListener("click",function(){Fl(+c.getAttribute("data-lw-sprung"))})});let np=document.querySelector("#menue [data-kontakt]");np&&np.addEventListener("click",function(c){c.preventDefault(),Fl(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let p=jd(Math.max(0,Ut));p==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(p="linie"),c.href=c.getAttribute("href").split("#")[0]+(p&&p!=="anfang"?"#zu="+p:"")})});let _o=e.querySelector(".lw-weiter"),Eh=_o?_o.querySelector("span"):null,ip=performance.now(),wh=!1,Th=0,oM=e.querySelector(".lw-start"),Ms=null;function ir(){let c=Zt.laeuft();i.classList.toggle("lw-ton-an",c),Ms&&(Ms.setAttribute("aria-pressed",c?"true":"false"),Ms.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Ms.title=c?"Musik aus":"Musik an")}function Ah(){i.classList.add("lw-gewaehlt"),Th=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Ms=document.createElement("button"),Ms.type="button",Ms.className="rund lw-ton",Ms.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Ms,c.firstChild),Ms.addEventListener("click",function(){Zt.laeuft()||Zt.aus()?Zt.schalte():Zt.start(),ir(),Ah()}));let p=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");p&&p.addEventListener("click",function(){Zt.aus()?Zt.schalte():Zt.start(),ir(),Ah(),Zt.ereignis("funke"),nt.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){Zt.aus()||Zt.schalte(),ir(),Ah()});let y="";try{y=sessionStorage.getItem("lw-ton")||""}catch{}if(y&&i.classList.add("lw-gewaehlt"),y==="an"){Zt.start();let C=function(){Zt.start(),ir(),window.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",C,!0)};window.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",C,!0)}ir()})();let Rh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),ii=e.querySelector(".lw-live"),Ch=ii?ii.querySelector("iframe"):null,K0=ii?ii.querySelector("[data-lw-live-name]"):null,$0=ii?ii.querySelector("[data-lw-live-neu]"):null,ji=!1;function sp(c){let p=Ge[c],x=Rh[c];if(!ii||ji)return;let y=x.getBoundingClientRect();ii.style.setProperty("--x",y.left+"px"),ii.style.setProperty("--y",y.top+"px"),ii.style.setProperty("--w",y.width+"px"),ii.style.setProperty("--h",y.height+"px"),K0.textContent=p.name,$0.href=p.url.split("?")[0],Ch.title="Website "+p.name,Ch.src=p.url,ii.hidden=!1,ii.offsetWidth,ii.classList.add("lw-auf"),i.classList.add("lw-fest"),ji=!0,Zt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+p.name);let C=ii.querySelector("[data-lw-live-zu]");C&&C.focus()}function Nl(c){if(ji){if(ji=!1,ii.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Zt.ducke(!1),setTimeout(function(){ji||(ii.hidden=!0,Ch.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}ef.getDelta(),Th=performance.now()+7e3}}if(Rh.forEach((c,p)=>{c.addEventListener("click",function(){Zt.start(),ir(),sp(p)})}),ii){let c=ii.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Nl(!1)})}window.addEventListener("popstate",function(){Nl(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&ji&&Nl(!1)});let sr=e.querySelector("form"),Ea=0,J0=0;function Q0(){if(!sr)return;let c=x=>{let y=sr.querySelector('[name="'+x+'"]');return y&&y.value.trim()?1:0},p=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");p>Ea&&Zt.ereignis("feld"),Ea=p,sr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}sr&&(sr.addEventListener("input",function(){nt.uPuls.value=Math.min(1,nt.uPuls.value+.5),Zt.ereignis("tipp",J0++),Q0()}),sr.addEventListener("focusin",function(){nt.uPuls.value=Math.max(nt.uPuls.value,.6),Zt.start(),ir()}));let Ph=!1,rr=0,Ut=-1,yo=0,si=0,ar=0,or=0,Bs=0,lr=0,cr=!1,bs=null,rp=0,Ur=0,ur=0,Mo=0;window.addEventListener("wheel",function(c){!ji&&c.deltaX&&(ur=d(ur+c.deltaX*.0018,-1,1)),!ji&&Ut>.985&&c.deltaY&&(Ss=d(Ss+c.deltaY*.0011,0,1))},{passive:!0});let Ss=0,Bl=null;window.addEventListener("touchstart",function(c){Bl=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Bl===null||!c.touches[0]||Ut<.985)return;let p=c.touches[0].clientY;Ss=d(Ss+(Bl-p)*.0025,0,1),Bl=p},{passive:!0}),document.addEventListener("keydown",function(c){Ut<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Ss=d(Ss+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Ss=d(Ss-.15,0,1)))}),document.addEventListener("keydown",function(c){ji||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?ur=d(ur-.55,-1,1):c.key==="ArrowRight"&&(ur=d(ur+.55,-1,1)))});let ap=1916,op=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],j0=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],lp=c=>p=>{let x=0;for(;x<c.length-2&&p>c[x+1][0];)x++;let y=c[x],C=c[x+1];return y[1]+(C[1]-y[1])*f(y[0],C[0],p)},Ih=lp(l?j0:op),Es={r:ap/1400},Os=4e3,ws=new Float64Array(Os+1);{let c=1/Os,p=C=>{let O=0,G=C(0);for(let U=1;U<=Os;U++){let $=C(U*c);O+=(G+$)*c/2,G=$}return O};Es.f=1+(Es.r-1)/p(lp(op));let x=0,y=Ih(0);for(let C=1;C<=Os;C++){let O=Ih(C*c);x+=(y+O)*c/2,y=O,ws[C]=x}if(l){Es.r=1+(Es.f-1)*x;let C=Es.r*1400-ap;if(Ul&&C>.5){let O=document.createElement("div");O.style.height=C.toFixed(1)+"vh",Ul.appendChild(O)}}for(let C=0;C<=Os;C++)ws[C]=C*c+(Es.f-1)*ws[C]}function Lh(c){return 1+(Es.f-1)*Ih(c)}function Dh(c){let p=d(c,0,1)*Os,x=Math.min(Os-1,Math.floor(p));return d((ws[x]+(ws[x+1]-ws[x])*(p-x))/Es.r,0,1)}function eg(c){let p=d(c,0,1)*Es.r,x=0,y=Os;for(;y-x>1;){let C=x+y>>1;ws[C]<=p?x=C:y=C}return d((x+(p-ws[x])/Math.max(1e-12,ws[y]-ws[x]))/Os,0,1)}function Ol(){rr=bs!==null?bs:eg(d((window.scrollY||i.scrollTop)/tp(),0,1))}window.addEventListener("scroll",function(){Ol(),ip=performance.now(),(window.scrollY||0)>30&&(wh=!0,rr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let zs=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let p=c.clientX/innerWidth*2-1,x=c.clientY/innerHeight*2-1;if(rp+=Math.hypot(p-ar,x-or),ar=p,or=x,cr=!0,Ph=c.pointerType==="mouse",zs&&c.pointerType==="mouse"){zs.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",zs.classList.add("lw-an");let y=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;zs.classList.toggle("lw-tauchen",!!(y&&y.hasAttribute("data-lw-tauch"))),zs.classList.toggle("lw-klick",!!(y&&!y.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){cr=!1,zs&&zs.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(cr=!1)});let zl=new pl,lM=h(),us=h(),cp=new is,wa=h();function tg(c,p,x){return zl.setFromCamera({x:c,y:-p},It),It.getWorldDirection(us),cp.setFromNormalAndCoplanarPoint(us,wa),zl.ray.intersectPlane(cp,x)}window.addEventListener("pointerdown",function(c){if(ji)return;let p=c.target;if(p&&p.closest&&p.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=tg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());x&&(nt.uWelle1.value.set(x.x,x.y,x.z,nt.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Zt.aus()&&(Zt.start(),ir()),Zt.ereignis("welle"))});let up=e.querySelector(".lw-buehne");function Uh(){let c=up.clientWidth||innerWidth,p=up.clientHeight||innerHeight,x=c/p;Xn.setSize(c,p,!1),Dr.setPixelRatio(Xn.getPixelRatio()),Dr.setSize(c,p);let y=Xn.getPixelRatio();mh.setSize(Math.max(2,Math.round(c*y*(l?.5:.75))),Math.max(2,Math.round(p*y*(l?.5:.75)))),Lr.uniforms.uAufl.value.set(c*y,p*y),It.aspect=x,Sa=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),It.fov=Sa,It.updateProjectionMatrix();let C=p*y;nt.uSeit.value=x,nt.uTanH.value=Math.tan(Sa*Math.PI/360),nt.uBildPx.value=C,nt.leereGroesse.value=C*.012,nt.staubGroesse.value=C*.014,nt.ideenGroesse.value=C*.028,nt.flussGroesse.value=C*.01,Z0(),Ut=-1,Ta.forEach(O=>{O.breit=0})}let hp=e.querySelector(".lw-schilder"),Ta=[],bo=h();function kl(c,p){let x=document.createElement("span");x.className="lw-schild"+(p?" "+p:""),x.innerHTML=c,hp&&hp.appendChild(x);let y={el:x,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,O,G){let U=d(C||0,0,1),$=1;if(y.k=1,U>.004){bo.copy(y.ort).applyMatrix4(It.matrixWorldInverse);let j=-bo.z;if(j<.3)U=0;else{U*=f(y.nah*.5,y.nah,j)*(1-f(y.fern*.7,y.fern,j)),$=y.fest?1:d(5.5/j,y.kMin||.55,y.kMax||1.3),y.zug&&($*=1-.3*y.zug),y.k=$,bo.applyMatrix4(It.projectionMatrix),y.breit||(y.breit=Math.max(x.offsetWidth,y.platz?y.platz.offsetWidth:0)||1);let ne=y.breit*$/2;y.x=y.randX?y.randX>0?innerWidth-16-ne:16+ne:d((bo.x*.5+.5)*innerWidth+(O||0)+y.seite*(ne+y.luft),ne+10,innerWidth-ne-10),y.y=(-bo.y*.5+.5)*innerHeight+(G||0)+y.hoch,U*=f(l?112:64,l?150:104,y.y)}}if(U<=.004){y.da&&(y.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}y.da||(y.da=!0,x.style.visibility="visible"),x.style.opacity=U.toFixed(3),x.style.transform="translate3d("+y.x.toFixed(1)+"px,"+y.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+$.toFixed(3)+")"}};return Ta.push(y),y}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ta.forEach(c=>{c.breit=0})});let Hl=e.querySelector(".lw-satzpunkt"),Aa=Qi.length?Qi[0].el:null,Vn=h(),So=h(),cM=h(),fi=h(),Fr=0,uM=0,hM=0,fM=0,ng=-1,Nr=0,dM=0,fp=0,dp=0,pp=0,hr=h(),mp=h(),pM=h(),Fi=h(),gp=h(),Ra=new ei,vp=new ei;function mM(c,p){if(Fr<.3)return-1;let x=-1,y=l?38:26;for(let C=0;C<Un;C++){let O=Re[C];if(O.sx<-900)continue;let G=Math.hypot(O.sx-c,O.sy-p);G<y&&(y=G,x=C)}return x}let ig=null,gM=6,Vl=-9,Fh=.5,Nh=2.2,Gl=-1,xp=0,Bh=!1,_p=0,yp=0,vM=null,Ca=-9,Oh=-99,zh=0,Mp=.8,sg=.02,bp=.095,di=0,hs=0,Br=0,Wl=je,Or=null,Ts=-99,kh=-99,Hh=null,Sp=new ei,Ep=new ei,Vh=h(),wp=new ei,Eo=0,Pa=0,Gh=-9,Tp=!1,wo=h(0,-gt,0),To=0,Ao=0;function Ap(c,p){let x=f(te+.05,te+.7,c)*(1-f(we+.9,ot-.45,c));return p.set(Math.sin((c-te)*1.9)*Wd*x,-c,0)}function xM(c,p,x){zl.setFromCamera({x:c/innerWidth*2-1,y:-(p/innerHeight*2-1)},It);let y=zl.ray;return Math.abs(y.direction.z)<1e-5?null:x.copy(y.direction).multiplyScalar(-y.origin.z/y.direction.z).add(y.origin)}function rg(){Re.forEach(function(c){Ap(we+(ot-we)*c.g,c.heim).add(c.ab)})}let Ro=kl(xe.funke,l?"lw-marke lw-mittig":"lw-marke");l?Ro.hoch=30:(Ro.seite=1,Ro.luft=20),Ro.wo=function(){return Ro.ort.copy(Vn),f(P.funke[0]+.001,P.funke[0]+.012,Ut)*(1-f(P.funke[1]-.01,P.funke[1]+.001,Ut))};function ql(c,p){let x=kl(c,"lw-wunsch");return x.kMin=.98,l?(x.seite=p?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=p?1:-1,x.luft=13,x.el.classList.add(p?"lw-nach-rechts":"lw-nach-links")),x}let Rp=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',ag=xe.fest.slice(),Xl=[];function og(){let c=ag.shift();if(!c){let p=xe.versteckt.filter(x=>Xl.indexOf(x)<0);c=p[Math.floor(Math.random()*p.length)]||xe.versteckt[0]}return Xl.push(c),Xl.length>10&&Xl.shift(),c}let lg=[];for(let c=0;c<6;c++){let p=ql("",!0);p.el.classList.add("lw-versteckt"),p.pt=-1,p.a=0,p.ziel=0,p.rechts=null,p.wo=function(){if(p.pt<0||p.a<.004)return 0;let x=Re[p.pt];p.ort.copy(x.ort);let y=x.sx>=innerWidth/2;return y!==p.rechts&&(p.rechts=y,p.seite=y?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",y),p.el.classList.toggle("lw-nach-links",!y))),p.a},lg.push(p)}let ri=Re.map((c,p)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,p)),Wh=(function(){let c=xe.versteckt.slice();for(let p=c.length-1;p>0;p--){let x=Math.floor(_()*(p+1)),y=c[p];c[p]=c[x],c[x]=y}return xe.fest.concat(c).map(function(p){let x=ql(Rp(p),!0);x.el.classList.add("lw-versteckt"),x.text=p,x.id=null,x.hoch0=x.hoch;let y=null;return x.wo=function(){let C=x.id;return!C||C.lbl<.004?(y=null,x.zug=0,0):(x.ort.copy(C.ort),y===null&&(y=C.sx>=Li||C.sx<-900,x.seite=l?0:y?1:-1,x.breit=0,l||(x.el.classList.toggle("lw-nach-rechts",y),x.el.classList.toggle("lw-nach-links",!y)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(C.schieb||0),x.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(Wi-8,Wi-34,C.sy+x.hoch+12))},x})})(),Zl=()=>Wh.find(c=>!c.id)||Wh.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Wh.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,p)=>(c.id.seit||0)-(p.id.seit||0))[0];function cg(c){if(c.schild)return!0;let p=Zl();return p?(p.id&&(p.id.schild=null,p.id.spruch=null),p.id=c,c.schild=p,c.spruch=p.text,!0):!1}Re.forEach(function(c){if(!c.text)return;let p=ql(c.text,c.ab.x>0);if(!c.versteckt){p.wo=function(){return p.ort.copy(c.ort),c.sicht};return}p.el.classList.add("lw-versteckt");let x=null,y=!1;p.wo=function(){if(c.sicht<.004)return y=!1,0;y||(y=!0,p.el.innerHTML=Rp(og()),p.breit=0),p.ort.copy(c.ort);let C=c.sx>=innerWidth/2;return C!==x&&(x=C,p.seite=C?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",C),p.el.classList.toggle("lw-nach-links",!C))),c.sicht}});let Li=0,ks=0,qh=Qi.find(c=>c.ort==="ideen")||null,Cp=qh?qh.el.querySelector("h2"):null,Wi=600,ug=["funke","linie","loesungen"].map(c=>Qi.find(p=>p.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function hg(){let c=Cp?Cp.getBoundingClientRect().top-(qh.sicht<.5?innerHeight*.075:0):innerHeight*.74;ug.forEach(p=>{p.s.sicht>.03&&(c=Math.min(c,p.h2.getBoundingClientRect().top))}),Wi=c}function Xh(c,p){let x=innerWidth,y=innerHeight;if(c.sx<-900)return!1;let C=c.schild||Zl(),O=(C&&(C.breit||C.el.offsetWidth)||230)*d(5.5/Math.max(.5,nt.uFokus.value-c.nah),.98,1.3);if(l)return(p?c.vz<.3||c.nah<.35||c.sy<172||c.sy>Wi-60:c.vz<.1||c.sy<120||c.sy>Wi-26)?!1:!(Math.abs(c.sy-19-ks)<32&&Math.abs(d(c.sx,O/2+10,x-O/2-10)-Li)<O/2+22);if(p){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(y*.69,Wi-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>Wi-30||c.sx<8||c.sx>x-8)return!1;let G=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Li;if((G?x-c.sx:c.sx)<13+O+(p?18:0))return!1;let U=G?c.sx:c.sx-13-O,$=G?c.sx+13+O:c.sx;return!(Math.abs(c.sy-ks)<34&&Li>U-26&&Li<$+26)}function fg(c){let p=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=Wi-26&&c.sx>20&&c.sx<p-20;if(c.sy<80||c.sy>Wi-30||c.sx<8||c.sx>p-8)return!1;let x=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?p-c.sx:c.sx)>=13+x*.9}let Pp=new ei,Zh=h(),Ip=h(),Co=h();function dg(c){let p=Nr;if(p<.05)return 1.5;Ip.set(Fi.x/p,Fi.y/p,0),Zh.copy(c.weit).applyQuaternion(Ra);let x=innerHeight/(2*Math.tan(It.fov*Math.PI/360)),y=nt.uFokus.value,C=Math.max(.01,Zh.length()),O=0;for(let G=1;G<=6;G++){let U=G*.25;Pp.setFromAxisAngle(Ip,p*U),Co.copy(Zh).applyQuaternion(Pp);let $=x/Math.max(1,y-Co.z),j=Li+Co.x*$,ne=ks-Co.y*$;if(Co.z/C<.06||ne<96||ne>Wi-36||j<40||j>innerWidth-40)break;O=U}return O}function pg(c){let p=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>Wi-56)return!1;if(l)return!0;let x=c.schild||Zl(),y=(x&&(x.breit||x.el.offsetWidth)||230)*1.06,C=c.sx>=Li;if((C?p-c.sx:c.sx)<13+y+10)return!1;let O=C?c.sx:c.sx-13-y,G=C?c.sx+13+y:c.sx;return!(Math.abs(c.sy-ks)<34&&Li>O-26&&Li<G+26)}function mg(c){let p=c.schild||Zl(),x=(p&&p.breit||230)*1.1,y=c.sx>=Li,C=l?d(c.sx,x/2+10,innerWidth-x/2-10)-x/2:y?c.sx:c.sx-15-x,O=C+x+(l?0:15),G=c.sy+(l?-19:0);for(let U=0;U<ri.length;U++){let $=Re[ri[U]];if($===c||!($.zeigen&&$.t===0||$.lbl>.02)||$.sx<-900)continue;if(Math.abs($.sy-c.sy)<26&&Math.abs($.sx-c.sx)<70)return!1;let j=$.schild;if(!j)continue;let ne=(j.breit||230)*(j.k||1)/2,me=j.da?j.x:$.sx+(j.seite||0)*(ne+13),fe=j.da?j.y:$.sy;if(Math.abs(fe-G)<42&&C<me+ne+16&&O>me-ne-16)return!1}return!0}function Lp(c){let p=c.schild;if(!p||c.sx<-900)return 0;let x=(p.breit||230)*(p.k||1)/2,y=(p.seite||0)*(x+(p.luft||13));for(let C=0;C<ri.length;C++){let O=Re[ri[C]];if(O===c||!(O.lbl>.03)||!O.schild||!O.schild.da)continue;let G=O.schild,U=G.breit*(G.k||1)/2;for(let $=1;$<=5;$++){let j=$/6,ne=c.sx+(Li-c.sx)*j+y,me=c.sy+(ks-c.sy)*j+(p.hoch||0);if(Math.abs(ne-G.x)<x+U+10&&Math.abs(me-G.y)<30)return 0}}return 1}Xt.forEach(function(c,p){let x=ql(c.text,c.seite>0),y=Ee(p),C=p===0,O=p===Pt-1;x.el.classList.add("lw-antwort","lw-zufluss"),c.schild=x,l?(x.randX=c.seite,x.hoch=-34,x.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(x.luft=6,x.hoch=2),x.wo=function(){let G=nt.uFront.value,U=G-y;return!(Ut>P.zuend)||U<-Ae-ye||U>1.6?0:(x.ort.copy(c.p[0]),l?(C?f(-Ae+.05,-Ae+.3,U):f(-ye-.02,-ye+.08,U))*(1-(O?f(.25,.5,U):f(-.08,.02,U))):f(-Ae,-Ae+.28,U)*(1-f(.9,1.3,U)))}});let gg=1.9,Dp=.14,vg=.96,xg=2.2,Up=.995,Yh=c=>Up-bp-c*sg,Fp=-9,Np=0;function _g(c,p,x){let y=Math.tan(It.fov*Math.PI/360),C=d(x,te,We);Ap(C,So),It.getWorldDirection(us);let O=2*Math.max(.5,fi.copy(So).sub(It.position).dot(us))*y/innerHeight,G=1-f(we+.9,ot-.45,C);So.x+=Bs*20*O*G*Ur,So.y-=lr*12*O*G*Ur,Vn.copy(So),Gn.copy(Vn).project(It),Li=(Gn.x*.5+.5)*innerWidth,ks=(-Gn.y*.5+.5)*innerHeight;let U=xa.material.uniforms,$=1,j=0,ne=2.4,me=p*.045/P.auftakt,fe=Math.exp(-Math.pow((me-.036)/.0055,2));yp<.034&&me>=.034&&me<.05&&si>0&&(Zt.ereignis("zuenden"),Vl=ht,Fh=ht*7.31%1),yp=me,me<.05?($=f(.031,.037,me),j=0,ne=2.4,Hl&&(Hl.style.opacity=(1-f(.016,.025,me)).toFixed(3)),Aa&&(Aa.style.setProperty("--lw-weg",f(.004,.026,me).toFixed(3)),Aa.style.setProperty("--lw-fort",f(.002,.012,me).toFixed(3))),Bh=!1):Bh||(Bh=!0,Hl&&(Hl.style.opacity="0"),Aa&&(Aa.style.setProperty("--lw-weg","1"),Aa.style.setProperty("--lw-fort","1")));let _e=(x-we)/(ot-we),Oe=de(p),et=Oe>0&&p<ae;zh=_e;let ft=!et&&p>=ae?Un:0,it=0,Bt=0,st=0,bt=!1;{let Dt=d((p-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);Br=1-(1-Dt)*(1-Dt)*(1-Dt)}{let Dt=d((p-P.eng[0])/(P.zuend-P.eng[0]),0,1);di=Dt*Dt*(.55+.45*Dt)}if(hs=f(P.zuend-.003,P.zuend+.0015,p),Wl=(ut+(je-ut)*Math.pow(1-di,1.25))*(.1+.9*Br),et){let Dt=nt.uZug.value*.18/(ot-we),gn=f(.03,.4,Math.abs(nt.uZug.value)),un=f(.3,1,Oe)*(1-f(ae-.0035,ae-4e-4,p));Fr=f(hi[0],hi[1],_e)*(1-f(hi[2],hi[3],_e));{let vn=cr?ar-fp:0,re=cr?or-dp:0;fp=ar,dp=or;let Rt=Math.abs(vn)<.4&&Math.abs(re)<.4?1:0,Bn=1-Math.exp(-c*5),rn=Math.max(c,.008),Tn=1-Math.exp(-c*9);To+=(ar-To)*Tn,Ao+=(or-Ao)*Tn;let On=Math.max(Math.abs(To),Math.abs(Ao)),Rn=Math.hypot(To,Ao)||1,ai=gg*Math.pow(d((On-Dp)/(vg-Dp),0,1),xg)*Ur*(Ph?1:0),Di=(-(vn/rn)*1.35*Rt-To/Rn*ai-Mo*1+(l?.3:.03))*un,vi=(-(re/rn)*1.35*Rt-Ao/Rn*ai-d(si*22,-.5,.5)*un*(1-f(.45,.62,_e)))*un;Fi.x+=(vi-Fi.x)*Bn,Fi.y+=(Di-Fi.y)*Bn;{let en=Math.hypot(Fi.x,Fi.y);en>3.4&&Fi.multiplyScalar(3.4/en)}let Pn=Math.hypot(Fi.x,Fi.y);Pn>1e-5&&(gp.set(Fi.x/Pn,Fi.y/Pn,0),vp.setFromAxisAngle(gp,Pn*c),Ra.premultiply(vp).normalize(),pp+=Pn*c),Nr=Pn}It.getWorldDirection(us),mp.copy(It.position).sub(Vn).normalize(),Vh.set(0,-x,0),Sp.copy(wp).invert().premultiply(fr),wp.copy(fr);let wn=jt;for(let vn=0;vn<Un;vn++){let re=Re[vn],Rt=d((_e-(re.g-re.reise))/re.reise,0,1);Rt>0&&!re.los&&(re.flugMit=!!(re.zeigen&&re.schild));let Bn=Rt>0&&re.flugMit,rn=Bn?Rt*(.55+.45*Rt):Rt*Rt*(.3+.7*Rt);if(re.eFlug=rn,Rt>0&&Rt<1){(re.eAlt===null||re.eAlt===void 0)&&(re.eAlt=rn,re.ev=0,re.bew=0);let en=(rn-re.eAlt)/Math.max(c,.001),cn=Math.sign(re.ev)*f(.05,.25,Math.abs(re.ev));re.eAlt=rn,re.ev+=(en-re.ev)*(1-Math.exp(-c*6)),re.bew+=(cn-re.bew)*(1-Math.exp(-c*(cn*re.bew>=0&&Math.abs(cn)>Math.abs(re.bew)?7:4.5)))}else re.eAlt=null,re.ev=0,re.bew=0;let Tn=f(re.geb,re.geb+.26,Oe);re.eb=Tn;let On=.8+.2*Math.sin(ht*(.45+re.k%.9)+re.k)+.55*Math.pow(Math.max(0,Math.sin(ht*(.11+re.k*7.7%.09)+re.k*3.1)),60),Rn=Tn*(1-f(.88,1,Rt)),ai=.024*(1-rn);if(hr.copy(re.heim),!re.text||re.versteckt){Gn.copy(Vn).addScaledVector(re.weit,1+.6*(1-Tn)*(1-Tn)),hr.lerp(Gn,Fr);let en=re.weit.dot(mp),cn=en/Math.max(.01,re.weit.length());re.dvz=(re.dvz||0)+((cn-(re.vz||0))/Math.max(c,.001)-(re.dvz||0))*(1-Math.exp(-c*4)),re.vz=cn,re.nah=en}if(Rt>0){if(re.los||(re.los=h().copy(hr),re.tVor=Rt,re.tBew=ht,Rt<.7&&(re.flugMit||re.hell>1.2)&&(re.schweif=Vi())),Rt>re.tVor+1e-6&&(re.tBew=ht),Bn){let en=f(0,.4,Rt)*d((Rt-re.tVor)/Math.max(c,.001)/.25,0,1);en>.001&&(Ep.identity().slerp(Sp,en),re.los.sub(Vh).applyQuaternion(Ep).add(Vh))}re.tVor=Rt,hr.copy(re.los)}else re.los=null,re.flugMit=!1;if((Rt<=0||Rt>=1)&&re.schweif>=0){let en=re.schweif*(yn+1)*2;for(let cn=0;cn<(yn+1)*2;cn++)wn.aa[en+cn]=0;Us(re)}re.t=Rt;let Di=Math.exp(-Math.max(0,ht-re.klick)*1.6),vi=d(Rt-Dt/re.reise,0,1);re.ort.set(hr.x+Math.sin(ht*.33+re.k)*ai,hr.y+Math.sin(ht*.29+re.k*1.7)*ai,hr.z).lerp(Vn,rn);{let en=Bn?vi*(.55+.45*vi):vi*vi*(.3+.7*vi);fi.copy(hr).lerp(Vn,en)}if(re.schweif>=0&&re.los){let en=Math.abs(re.bew||0),cn=(re.bew||0)<0,at=(Bn?.24:.17)*f(0,.7,en),ie=Rn*f(0,.09,Rt)*(1-f(.8,.97,Rt))*(Bn?.62:.2*Math.min(1.5,re.hell))*f(0,.45,en),J=(Bn?7.5:4.2)*(l?.8:1);Hs.copy(Vn).sub(re.los).normalize();for(let Ce=0;Ce<=yn;Ce++){let Ot=(re.schweif*(yn+1)+Ce)*2,xn=Ce*at/yn,Qn=cn?Math.min(1,rn+xn):Math.max(0,rn-xn);Gn.copy(re.los).lerp(Vn,Qn),wn.pos.set([Gn.x,Gn.y,Gn.z,Gn.x,Gn.y,Gn.z],Ot*3),wn.tan.set([Hs.x,Hs.y,Hs.z,Hs.x,Hs.y,Hs.z],Ot*3),wn.aa[Ot]=wn.aa[Ot+1]=(cn?rn+xn<1:rn>xn)?ie:0,wn.bb[Ot]=wn.bb[Ot+1]=J*(1-.82*Ce/yn)}bt=!0}Rn>.05?(Gn.copy(re.ort).project(It),re.sx=(Gn.x*.5+.5)*innerWidth,re.sy=(-Gn.y*.5+.5)*innerHeight):re.sx=-999,re.hov=re.lbl,Pi.set([re.ort.x,re.ort.y,re.ort.z,fi.x,fi.y,fi.z],vn*6);let Pn=re.schweif>=0&&Rt>0?f(0,.12,Rt)*f(0,.5,Math.abs(re.bew||0)):0;ti[vn*2]=Rn*re.hell*(On+1.3*rn)*(1+1.4*re.hov+2.2*Di+(Bn?.9:.5)*Pn),ti[vn*2+1]=Rn*re.hell*(Rt>0&&Rt<1?1:0)*gn*(re.schweif>=0?.35:1),ni[vn*2]=re.gr*(1+.6*re.hov+.9*Di+(Bn?.35:.15)*Pn),cs[vn*2]=cs[vn*2+1]=Math.min(1,re.hov*1.6+(Bn?1:0)),re.sicht=re.versteckt?re.hov*Rn:f(re.auf,re.auf+.07,_e)*(1-f(.55,.92,Rt)),ft+=f(0,.028,_e-re.g);{let en=(_e-re.g)/.06;en>0&&en<1&&(it+=Math.sin(en*Math.PI)*(1-en))}_e>=re.g&&Bt++,Rt>=.94&&st++}it=Math.min(it,1.1),Pa+=(it-Pa)*(1-Math.exp(-c*5)),it=Pa;{let vn=l?2:6,re=1-Math.exp(-c*7),Rt=_e>Mp,Bn=innerWidth,rn=Nr<.5,Tn=rn?1.5:.7;hg(),_e<Mp-.02&&Re.forEach(at=>{at.fin=!1}),ri.forEach(at=>{let ie=Re[at];ie.t>=.985?ie.zeigen&&(ie.zeigen=!1,ie.sperre=ht+2):ie.t>0&&ie.t<.9&&si<0&&ie.flugMit&&!ie.zeigen&&ie.schild&&ie.schild.id===ie?(ie.zeigen=!0,ie.seit=ht,ie.dimm=1):ie.zeigen&&ie.t===0&&!(Rt&&ie.fin?ie.sx>0&&ie.sx<Bn&&ie.sy>60&&ie.sy<Wi-24&&ie.vz>-.3:ht-ie.seit<Tn?fg(ie):Xh(ie,!1))&&(ie.zeigen=!1,ie.fin=!1,ie.sperre=ht+1.2)}),_e<Ca-.02&&(Ca=-9);let On=-1,Rn=9;for(let at=0;at<Un;at++){let ie=Re[at],J=ie.g-ie.reise;ie.t===0&&J>_e&&J<Rn&&(Rn=J,On=at)}let ai=(at,ie)=>Lp(Re[ie])-Lp(Re[at])||Re[at].seit-Re[ie].seit,Di=at=>!ri.some(ie=>Re[ie].fin&&Re[ie].finPlatz===at&&(Re[ie].zeigen||Re[ie].t>0&&Re[ie].t<1));if(Rt){let at=ri.filter(ie=>{let J=Re[ie];return J.zeigen&&J.t===0&&!J.fin}).sort(ai);for(let ie=at.length-1;ie>=0;ie--){let J=Re[at[ie]],Ce=0;for(;Ce<vn&&!(Di(Ce)&&Yh(Ce)>=_e+.003);)Ce++;let Ot=Ce<vn?Yh(Ce):_e+.003,xn=Math.min(bp,Up-Ot);if(xn<.03){J.zeigen=!1;continue}J.g=Ot+xn,J.reise=xn,J.fin=!0,J.finPlatz=Ce<vn?Ce:-1}}else if(On>=0&&!Re[On].zeigen&&Rn-_e<.03&&si>0&&Rn-Ca>.055){let at=ri.filter(J=>Re[J].t>0&&Re[J].t<.985&&Re[J].flugMit&&Re[J].schild).map(J=>Re[J].schild.seite),ie=ri.filter(J=>{let Ce=Re[J];return Ce.zeigen&&Ce.t===0&&Ce.lbl>.5&&ht-Ce.seit>.9&&(l?!at.length:at.indexOf(Ce.schild.seite)<0)}).sort(ai)[0];if(ie!==void 0){let J=Re[On],Ce=Re[ie];[J.g,Ce.g]=[Ce.g,J.g],[J.reise,Ce.reise]=[Ce.reise,J.reise],Ce.reise=.17,Ce.g=Rn+.17,Ca=Rn}}let vi=ri.filter(at=>{let ie=Re[at];return ie.zeigen&&ie.t===0||ie.lbl>.02&&(!l||ie.t===0)}).length,Pn=rn?Oe<.95?.4:.22:.14,en=!Rt;if(Rt)for(let at=0;at<vn;at++)Di(at)&&Yh(at)>=_e+.03&&(en=!0);let cn=Rt&&!en&&vi<2;if(cn&&(en=!0),vi<vn&&en&&Oe>.2&&ht-Gh>Pn){let at=ri.filter(ie=>{let J=Re[ie];return!J.zeigen&&J.t===0&&J.eb>.55&&!(J.sperre>ht)&&(Rt&&!cn||J.g-J.reise-_e>(cn?.015:.035))&&(rn?Xh(J,!0):pg(J)&&(J.dauer=dg(J))>=(vi<2?.5:.75))}).sort((ie,J)=>rn?Re[J].nah-Re[ie].nah:Re[J].dauer-Re[ie].dauer||Re[J].nah-Re[ie].nah);for(let ie=0;ie<at.length&&vi<vn&&ht-Gh>Pn;ie++){let J=Re[at[ie]];if(mg(J)&&cg(J)&&(J.zeigen=!0,J.seit=ht,J.schieb=0,J.dimm=1,J.fin=cn,J.finPlatz=-1,J.vzMin=rn?.1:-.02,vi++,Gh=ht,Nr>.2&&ht-Fp>.28&&(Fp=ht,Zt.ereignis("tipp",at[ie])),!Rt)){let Ce=null;for(let Ot=0;Ot<Un;Ot++){let xn=Re[Ot];!xn.zeigen&&xn.t===0&&(!Ce||xn.g-xn.reise>Ce.g-Ce.reise)&&(Ce=xn)}Ce&&Ce.g-Ce.reise>J.g-J.reise&&([J.g,Ce.g]=[Ce.g,J.g],[J.reise,Ce.reise]=[Ce.reise,J.reise])}}}Re.forEach(at=>{at.vorn=0}),ri.forEach(at=>{let ie=Re[at];ie.dimmZ=1,ie.schiebZ=0});{let at=ri.filter(ie=>Re[ie].lbl>.03&&Re[ie].schild&&Re[ie].schild.da);at.forEach(ie=>{let J=Re[ie],Ce=J.schild,Ot=Ce.breit*(Ce.k||1)/2+14,xn=11*(Ce.k||1)+14;Math.abs(Li-Ce.x)<Ot&&Math.abs(ks-Ce.y)<xn&&(J.dimmZ=0,J.t>0&&(J.wegF=!0))});for(let ie=0;ie<at.length;ie++)for(let J=ie+1;J<at.length;J++){let Ce=Re[at[ie]],Ot=Re[at[J]],xn=Ce.schild,Qn=Ot.schild,zr=xn.y-(Ce.schieb||0),kr=Qn.y-(Ot.schieb||0),Hr=Ce.t>0&&ht-(Ce.tBew||-9)<.4,Le=Ot.t>0&&ht-(Ot.tBew||-9)<.4,Pe=Hr||Le;if(Math.abs(xn.x-Qn.x)>(xn.breit*(xn.k||1)+Qn.breit*(Qn.k||1))/2+(Pe?34:12)||Math.abs(zr-kr)>=(Pe?62:44))continue;if(Pe){(Hr&&Le?Ce.t>Ot.t?Ce:Ot:Hr?Ot:Ce).dimmZ=0;continue}let Me=(44-Math.abs(zr-kr))/2,N=zr<=kr?Ce:Ot,Z=N===Ce?Ot:Ce;if(N.schiebZ-=Me,Z.schiebZ+=Me,Math.abs(xn.y-Qn.y)<(rn?21:34)&&Math.abs(xn.x-Qn.x)<(xn.breit*(xn.k||1)+Qn.breit*(Qn.k||1))/2+(rn?-4:10)){let k=Ce.seit>Ot.seit?Ce:Ot;k.dimmZ=0,rn||(k.dimm=Math.min(k.dimm===void 0?1:k.dimm,.5))}}ri.forEach(ie=>{let J=Re[ie];J.t>0&&J.wegF?J.dimmZ=0:J.t===0&&(J.wegF=!1)})}Eo=0,ri.forEach(at=>{let ie=Re[at];ie.dimm=(ie.dimm===void 0?1:ie.dimm)+(ie.dimmZ-(ie.dimm===void 0?1:ie.dimm))*(1-Math.exp(-c*(ie.dimmZ<ie.dimm?15:9))),ie.schieb=(ie.schieb||0)+(ie.schiebZ-(ie.schieb||0))*(1-Math.exp(-c*5));let J=ie.zeigen?(ie.t>0?1:ie.fin?f(-.35,-.05,ie.vz):f(ie.vzMin===void 0?.1:ie.vzMin,(ie.vzMin===void 0?.1:ie.vzMin)+.2,ie.vz))*f(.3,.7,Fr):0;if(ie.lbl+=(J-ie.lbl)*re,ie.t>0){let Ce=ie.sx>-900?Math.hypot(ie.sx-Li,ie.sy-ks):0;(ie.d0===null||ie.d0===void 0)&&(ie.d0=Math.max(Ce,40));let Ot=Math.min(f(.08,.26,Ce/ie.d0),f(22,58,Ce))*(1-f(.9,.975,ie.t));Ot*=1-f(.15,.5,fi.copy(ie.ort).distanceTo(It.position)-Vn.distanceTo(It.position)),ie.lbl=Math.min(ie.lbl,Ot),ie.zug=1-Ot}else ie.d0=null,ie.zug=0;ie.vorn=ie.lbl,ie.zeigen&&ie.t>0&&(ie.mit=!0),ie.mit&&ie.t<.985&&(Eo=Math.max(Eo,f(.8,.985,ie.t))),ie.mit&&ie.t>=.95?(ie.mit=!1,si>0&&!ie.wTon&&(ie.wTon=!0,Oh=ht,Zt.ereignis("wunsch",at))):ie.t===0&&(ie.mit=!1,ie.wTon=!1)})}Cn.attributes.position.needsUpdate=!0,Cn.attributes.aA.needsUpdate=!0,Cn.attributes.aG.needsUpdate=!0,Cn.attributes.aS.needsUpdate=!0,fh.striche.material.uniforms.uStrich.value=gn,(bt||wn.m.visible)&&["position","aTan","aA","aB"].forEach(vn=>{wn.g.attributes[vn].needsUpdate=!0}),wn.m.visible=bt,st>Gl&&Gl>=0&&si>0&&ht-xp>.075&&(xp=ht,Zt.ereignis("idee",st/Un)),Gl=st}else Gl=_e<=-.02?0:Un,Fr=0,ng=-1,Ca=-9,Eo=0,Nr=0,Fi.set(0,0,0),Pa*=Math.exp(-c*1.6),p<ae&&(Pa=0),it=Pa,jt.m.visible&&(jt.m.visible=!1,jt.aa.fill(0),Re.forEach(Us)),ri.forEach(Dt=>{let gn=Re[Dt];gn.zeigen=!1,gn.lbl=0,gn.mit=!1,gn.zug=0});fh.punkte.visible=fh.striche.visible=et;{let Dt=et&&Fr>.5&&!l;Dt!==Tp&&(Tp=Dt,i.classList.toggle("lw-o-wolke",Dt))}Or!==null&&Or<P.ring[0]&&p>=P.ring[0]&&p<P.eng[0]&&si>0&&(kh=ht,Zt.ereignis("ring")),Or!==null&&Or<P.eng[0]+.003&&p>=P.eng[0]+.003&&si>0&&Zt.ereignis("enger"),Or!==null&&Or<P.zuend&&p>=P.zuend&&si>0&&(Ts=ht,nt.uWelle0.value.set(wo.x,wo.y,wo.z,ht),Zt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Or=p;let yt=ht-Ts,an=Ts>0&&yt>=0&&yt<4,mn=an?(1-Math.exp(-yt*30))*Math.exp(-yt*3):0,Ye=ht-kh,$t=kh>0&&Ye>=0&&Ye<3&&p<P.zuend?(1-Math.exp(-Ye*20))*Math.exp(-Ye*2.4):0,kt=_t.material.uniforms;_t.visible=Br>.002&&hs<1&&p<P.zuend+.004,_t.visible&&(_t.position.copy(Vn),kt.uR.value=Wl,kt.uB.value=(l?.019:.0165)*(1-.4*di)+.005,kt.uA.value=f(0,.22,Br)*(.8+2*di*di+.55*$t)*(1-hs),kt.uEng.value=di,kt.uInnen.value=.1*Br+1.25*Math.pow(di,1.5));let Ie=St.material.uniforms;if(St.visible=an||di>.02&&hs<1,St.visible){let Dt=an?wo:Vn,gn=2*Math.max(.5,fi.copy(Dt).sub(It.position).dot(us))*y/innerHeight;St.position.copy(Dt),Ie.uPx.value=l?620:900,St.scale.setScalar(Ie.uPx.value*gn),Ie.uA.value=an?yt:-1,Ie.uEng.value=di*di*(1-hs)}if(pt.visible=an&&yt<1,pt.visible){let Dt=pt.material.uniforms;pt.position.copy(wo),Dt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-yt*4.5)),Dt.uB.value=.012+.03*yt,Dt.uA.value=Math.exp(-yt*5.5)*.55*(1-Math.exp(-yt*40))}let Ct=ee.material.uniforms,Lt=p>P.zuend,Yt=0,Wn=-1,lt=0,Fn=0;if(Xt.forEach(function(Dt,gn){let un=Ee(gn),wn=Lt?d((x-(un-Ae))/Ae,0,1):0;Dt.z.set(wn*wn*(3-2*wn)*.55+wn*.45,f(un+.05,un+1.05,x),f(un-Ae+.3,un-.2,x)*(1-f(un+.9,un+2.7,x)),Lt?f(un-Ae,un-Ae+.32,x):0);let vn=Lt?f(un,un+.32,x):0;Yt+=vn,Hh!==null&&Hh<un&&x>=un&&si>0&&Lt?(Dt.blitzZeit=ht,Dt.tAn=-99,Zt.ereignis("muendung",gn)):x<un-.05&&(Dt.blitzZeit=-99,Dt.tAn=-99);let re=ht-Dt.blitzZeit,Rt=Dt.blitzZeit>0&&re>=0&&re<4,Bn=Rt?Math.exp(-re*2.1)*(1-Math.exp(-re*16)):0,rn=un-I,Tn=Rt?rn+re*2.6:99;if(Dt.blitz=Lt?.45*Math.exp(-Math.pow((x-un)/.38,2))+.9*Bn:0,Rt&&Tn>=x-.05&&Dt.tAn<0&&(Dt.tAn=ht),Ct.uKom.value[gn].set(rn,vn,Tn,Rt?Math.exp(-re*.9)*(1-Math.exp(-re*25))*(1-f(x-.1,x+.3,Tn))*1.1:0),Dt.tAn>0){let On=ht-Dt.tAn;On<2.5&&(Fn=Math.max(Fn,(1-Math.exp(-On*14))*Math.exp(-On*2.4)))}Dt.blitz>lt&&(lt=Dt.blitz,Wn=gn)}),Hh=x,dn.visible=Lt&&x>Ee(0)-Ae-.05&&x<Ee(Pt-1)+2.8,Qt.visible=lt>.01,Qt.visible){let Dt=Xt[Wn],gn=Qt.material.uniforms,un=2*Math.max(.5,fi.copy(Dt.p[3]).sub(It.position).dot(us))*y/innerHeight;gn.uStark.value=Math.min(.9,.75*lt),gn.uUnruhe.value=.15,gn.uGlimm.value=0,gn.uSplit.value.set(9,0),gn.uBunt.value=0,gn.uWeich.value=1,ph(Qt,Dt.p[3],1.4+1.4*lt,(15+26*lt)*(l?.7:1),un)}let Nn=2*Math.max(.5,Math.hypot(It.position.x,It.position.z))*y/innerHeight;ee.visible=p>=P.zuend-.001&&x>gt+.005&&x<30,ee.visible&&(Ct.uKern.value=(l?1.3:1.55)*Nn,Ct.uEnde.value=x,Ct.uAn.value=1,Ct.uZuend.value=an?Math.exp(-yt*5)*.6:0,Ct.uBreit.value=Math.min(1.8,((Ct.uKern.value*(1+Pt*Ct.uSchritt.value)*2.7+2*Nn)*2+4*Nn)*2.8*3.4));let kn=ft/Un,Kn=f(gt,zt,x),es=1-f(.5,.9,kn),qi=Math.abs(si);Nh-=c,(Nh<=0||qi>.02&&_p<=.02&&ht-Vl>.7)&&es>0&&$>.9&&(Vl=ht,Fh=ht*7.31%1,Nh=3+ht*3.7%1*1.4),_p=qi;let qn=ht-Vl;U.uSplit.value.set(es>0?qn:9,Fh);let nn=ht-Oh,pi=Math.max(Eo,nn>=0&&nn<3.5?Math.exp(-nn*2.3):0)*1.45;U.uGlimm.value=(Math.exp(-qn*5)*.55+Math.min(.6,qi*7))*(.35+.65*es)+it*.7+nt.uPuls.value*.5+fe*1.4+pi*1.05+$t*.9+di*di*(1-hs)*.8+mn*1.2+Fn*.9,U.uGlimm.value+=.7*f(.92,1,kn)*(1-hs),U.uUnruhe.value=(1-.62*kn)*(1-.5*Kn)+di*(1-hs)*.5,U.uFlach.value=j,U.uStark.value=$*(1-f(-.2,4,x)*.85);let $n=f(P.zuend-.0015,P.zuend+.0025,p),mi=1-.5*Math.pow(di,1.4),fs=f(.92,1,kn)*(1-$n),gi=(me<.05?ne:2.4+4.6*kn+.6*Kn+it*.9)*(1+.9*fe+.36*pi+.3*$t+.25*Fn),Rs=(13+37*kn+14*Kn)*(1+it*.12+1.5*fe+.42*pi+.3*$t+.18*Fn)*(l?.65:1)*mi*(1+.3*fs),ts=(2.2+.22*Yt)*(1+.35*Fn)*(l?.85:1),Vs=(13+1.6*Yt)*(1+.45*Fn+.35*mn)*(l?.75:1);ph(xa,Vn,gi+(ts-gi)*$n,Rs+(Vs-Rs)*$n,O),xa.visible=U.uStark.value>.002,U.uWarm.value=f(0,.3,kn)*(1-$n)*(1-.6*di),nt.uFunkeL.value.set(Vn.x,Vn.y,Vn.z,U.uStark.value*(.6+.9*kn+.5*$t+.5*di*(1-hs)+1.6*mn+.6*Fn)),nt.uRingL.value.set(Vn.x,Vn.y,Vn.z,Wl),nt.uRingHell.value=_t.visible?f(0,.5,Br)*(.35+2*di)*(1-hs):0,nt.uStrahlL.value.set(gt,x,ee.visible?(.42+.085*Yt)*(1+1.5*mn):0,Ct.uKern.value*(1+Ct.uSchritt.value*Yt)*2.7+2*Nn),Np=Yt}Ge.forEach(function(c){let p=c.b/2+.04,x=c.h/2+.04,y=[],C=[];[[0,x,p,x,0,.25],[p,x,p,-x,.25,.7],[p,-x,0,-x,.7,1]].forEach(U=>{[1,-1].forEach($=>{y.push(U[0]*$,U[1],0,U[2]*$,U[3],0),C.push(U[4],U[5])})});let O=new An;O.setAttribute("position",new Ln(y,3)),O.setAttribute("aL",new Ln(C,1));let G=new Js(O,mo.material.clone());G.renderOrder=16,G.frustumCulled=!1,c.gruppe.add(G),c.rahmen=G.material.uniforms});let Bp=xe.farben.map(function(c,p){let x=kl("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let y={};return g(Kt(p)).getRGB(y,_i),x.el.style.setProperty("--lw-f","rgb("+[y.r,y.g,y.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),Ia=[],Kh=[],Op=new Float32Array(X),$h=new Float32Array(X),Jh=h(),Yl=h(),Gn=h(),Hs=h();for(let c=0;c<X;c++)Ia.push(h()),Kh.push({x:0,y:0,w:0});let Po=new An,zp=new Float32Array(X*6),Qh=new Float32Array(X*2);Po.setAttribute("position",new wt(zp,3).setUsage(os)),Po.setAttribute("aA",new wt(Qh,1).setUsage(os));let Kl=new Js(Po,new Gt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Zn)));Kl.frustumCulled=!1,Kl.renderOrder=5,En.add(Kl);let jh=-1,kp=0,$l=1.4,Jl=null;function Hp(){let c=Math.tan(Sa*Math.PI/360),p=It.aspect<.8;!Jl&&sr&&(Jl=sr.closest(".lw-text"));let x=Jl?Jl.offsetTop:0;return(x>20?1-2*Math.max(p?120:96,x-(p?26:58))/innerHeight:p?.7:.53)*6.2*c}function yg(c,p){let x=Math.tan(It.fov*Math.PI/360),[y,C]=Ge;if(p>4.7&&p<C.oben_s-3){It.getWorldDirection(us),Jh.setFromMatrixColumn(It.matrixWorld,0),Yl.setFromMatrixColumn(It.matrixWorld,1);let j=0;for(let fe=0;fe<X;fe++){let _e=Kh[fe];oe(fe,p,Sn,Ia[fe],Hs),_e.w=2*Math.max(.5,fi.copy(Ia[fe]).sub(It.position).dot(us))*x/innerHeight,fi.copy(Ia[fe]).project(It),_e.x=(fi.x*.5+.5)*innerWidth,_e.y=(-fi.y*.5+.5)*innerHeight,j=Math.max(j,_e.y),oe(fe,p+.85,Sn,Gn,Hs),Gn.project(It),Op[fe]=(Gn.x*.5+.5)*innerWidth}let ne=j+(l?46:70);for(let fe=0;fe<X;fe++)$h[fe]=d(Op[fe],70,innerWidth-70);let me=1-f(K+2.6,K+4.2,p);for(let fe=0;fe<X;fe++){let _e=Bp[fe],Oe=Kh[fe],et=dt(fe),ft=l?4.9+.5*fe:5+.29*fe,it,Bt;if(l)it=f(ft-.1,ft+.05,p)*(1-f(ft+.27,ft+.39,p))+f(et-.83,et-.63,p)*(fe<X-1?1-f(et-.05,et+.13,p):1-f(et+.35,et+.7,p)),Bt=f(et-.83,et-.63,p);else{it=f(et-.95,et-.45,p)*me,Bt=f(et-.4,et-.15,p)*(fe<X-1?1-f(et+M-.65,et+M-.42,p):1)*(1-f(K+1.6,K+2.6,p));let yt=d(Math.round((p-T)/M),0,X-1),an=f(T-1.2,T-.7,p)*(1-f(K+.4,K+1.2,p));fe!==yt&&(it*=1-.55*an)}let st=fe===y.leit?f(tt+.05,tt+1.05,p)*(1-f(y.oben_s-3.9,y.oben_s-2.7,p)):fe===C.leit?f(y.unten_s+5.2,y.unten_s+6.2,p)*(1-f(C.oben_s-3.9,C.oben_s-2.7,p)):0;it=Math.max(it,st),Bt=Math.max(Bt,f(.5,1,st));{let yt=st>.02?fe===y.leit?y.leitText:C.leitText:xe.farben[fe][1];_e.platz.textContent!==yt&&(_e.el.classList.toggle("lw-leit",st>.02),_e.platz.textContent=yt,_e.breit=Math.max(_e.el.offsetWidth,_e.platz.offsetWidth)+8||0)}_e.sicht=it,_e.ort.copy(Ia[fe]).addScaledVector(Jh,($h[fe]-Oe.x)*Oe.w).addScaledVector(Yl,(Oe.y-ne)*Oe.w),Math.abs(Bt-_e.platzA)>.004&&(_e.platzA=Bt,_e.platz.style.opacity=Bt.toFixed(3));let bt=(ne-15-Oe.y-10)/Math.max(1,ne-Oe.y);fi.copy(Ia[fe]).addScaledVector(Yl,-10*Oe.w),Gn.copy(fi).addScaledVector(Jh,($h[fe]-Oe.x)*Oe.w*bt).addScaledVector(Yl,-(ne-15-Oe.y-10)*Oe.w),zp.set([fi.x,fi.y,fi.z,Gn.x,Gn.y,Gn.z],fe*6),Qh[fe*2]=it*.22,Qh[fe*2+1]=it*.8}Po.attributes.position.needsUpdate=!0,Po.attributes.aA.needsUpdate=!0}else for(let j=0;j<X;j++)Bp[j].sicht=0;Kl.visible=!1;let G=d(Math.floor((p-T)/M)+1,0,X);G>jh&&jh>=0&&si>0&&ht-kp>.09&&(kp=ht,Zt.ereignis("bahn",G-1)),jh=G;let U=f(He-1.5,He+1.2,p),$=Rl.material.uniforms;if(Rl.visible=U>.001,Rl.visible){It.getWorldDirection(us);let j=2*Math.max(.5,fi.copy(Bd).sub(It.position).dot(us))*x/innerHeight;$l+=(Hp()-$l)*(1-Math.exp(-c*5)),$.uStark.value=U,$.uGlimm.value=nt.uPuls.value*.7,$.uUnruhe.value=.8-.1*Ea,$.uBunt.value=.6+.1*Ea,ph(Rl,Bd,3.2+Ea*1.5+nt.uPuls.value*1.2,(24+Ea*13)*(l?.7:1),j)}}window.addEventListener("resize",Uh),Uh(),Ol();let ef=new na,Io=R,tf=!0,nf=!document.hidden,ht=0,Lo=null,Ql=-99,sf=null,jl=0,Vp=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){nf=!document.hidden,nf&&(ef.getDelta(),cf(1500),Ft.letzt=0,requestAnimationFrame(lf))}),window.addEventListener("resize",function(){cf(1500)});let rf=h(),As=h(),Do=h(),af=h(),fr=new ei,Mg=new ei,bg=new ei,Sg=new ss,of=h(),Eg=new ei;function wg(c,p){let x=1-f(-1.5,1.5,c),y=p&&Ut<P.zuend?1-f(ae+.0015,P.zuend-.005,Ut):0,C=p?1-y:1;ga.a.material.uniforms.uDa.value=C,ga.b.visible=y>.002,ga.b.material.uniforms.uDa.value=y,fo.a.visible=x*C>.001,fo.a.material.uniforms.uHell.value=x*C,fo.b.visible=x*y>.002,fo.b.material.uniforms.uHell.value=x*y,y>.002&&(of.set(0,-c,0),[ga.b,fo.b].forEach(function(O){O.quaternion.copy(Ra),O.position.copy(of).applyQuaternion(Ra).negate().add(of)})),va.quaternion.copy(p?Ra:Eg)}function lf(){if(!nf)return;requestAnimationFrame(lf);let c=Math.min(ef.getDelta(),.05);if(ji)return;ht+=c,Ut<0?(Ut=rr,yo=Ut):Ut+=(rr-Ut)*(1-Math.exp(-c*6.5)),Math.abs(rr-Ut)<2e-5&&(Ut=rr),si+=((Ut-yo)/Math.max(c,.001)-si)*(1-Math.exp(-c*8)),yo=Ut;let p=Sh(Ut),x=xo(Ut);wl(x,tf?9:c),jl+=((x-(sf===null?x:sf))/Math.max(c,.001)-jl)*(1-Math.exp(-c*10)),sf=x,nt.uZug.value=d(jl*.11,-1.3,1.3),nt.uFront.value=x,nt.uZeit.value=ht,Mh.uniforms.uZeit.value=ht%10,nt.uPuls.value*=Math.exp(-c*2.2),nt.uFluss.value+=c*(.85+1.25*Math.max(0,jl)),nt.uNebel.value=1-f(-3,2,x),va.visible=nt.uNebel.value>.001,Bs+=(ar-Bs)*(1-Math.exp(-c*3.5)),lr+=(or-lr)*(1-Math.exp(-c*3.5)),Ur+=((cr?1:0)-Ur)*(1-Math.exp(-c*5)),nt.uMausAn.value=Ur,cr&&nt.uMaus.value.set(ar,-or),ur*=Math.exp(-c*1.4),Mo+=(ur-Mo)*(1-Math.exp(-c*5));let y=d(Bs+Mo,-1.4,1.4);Y0(Ut,y),Lo===null?x>=0&&i.classList.add("lw-gebrochen"):Lo<0&&x>=0?(Ql=ht,i.classList.add("lw-gebrochen"),nt.uWelle0.value.set(nr.x,nr.y,nr.z,ht),Zt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&Lo>=-.3&&i.classList.remove("lw-gebrochen"),Lo=x,Vp!==null&&(Ql=ht-Vp,nt.uWelle0.value.set(nr.x,nr.y,nr.z,Ql));let C=ht-Ql,O=C<6?Math.exp(-C*1.7):0,G=C<2?Math.exp(-C*11):0,U=C<3?Math.exp(-C*2.4)*(1-Math.exp(-C*22)):0,$=f(-2,-1.3,x),j=f(-1.5,-1,x)*(1-f(14,22,x)),ne=.44*(1-f(-1.6,-.9,x)),me=Math.exp(-Math.pow((x+.86)/.1,2));mo.material.uniforms.uZeichne.value=$,mo.material.uniforms.uAn.value=1-f(12,20,x)*.9+me*1.5,mo.visible=$>0&&x<24,Lr.uniforms.uLicht.value=j,kd.uniforms.uLicht.value=j,Lr.uniforms.uBruch.value=O,Lr.uniforms.uGlut.value=f(We-2.5,We+.1,x)*(1-f(10,20,x)*.7)+O*1.2,Lr.uniforms.uFarbig.value=f(-.1,.3,x),po.visible=gh.visible=j>.002,go.material.uniforms.uInnen.value=d((x-We)/-We,0,1)*1.15,go.visible=x>We&&x<26;let fe=f(-2,-1.3,x)*(1-f(.6,3.5,x)),_e=R+(Math.sin(ht*.5)*.012+Bs*.13)*fe;Math.abs(_e-Io)>1e-5&&(Io+=(_e-Io)*(1-Math.exp(-c*7)),O0(Io)),_a.rotation.z=Io-R+ne,_a.rotation.x=lr*.1*fe,_a.rotation.y=Math.sin(ht*.3)*.03+Bs*.06*fe,Fs.material.uniforms.uBruch.value=O,Fs.material.uniforms.uGrell.value=G,Fs.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),Fs.visible=x>-.1&&x<8,ys.material.uniforms.uR.value=C*.16,ys.material.uniforms.uA.value=C<5?Math.exp(-C*1.1)*1.4:0,ys.visible=C<5,nt.bandHell.value=1+O*.9;let Oe=-1,et=-1,ft=0,it=0;if(Ge.forEach((Ie,Ct)=>{let Lt=d((x-Ie.oben_s)/(Ie.unten_s+.4-Ie.oben_s),0,1),Yt=f(Ie.s+1,Ie.s+2.6,p),Wn=f(Ie.oben_s-2.2,Ie.oben_s-.3,x);Ie.auf=Lt,Ie.fern=Yt,Ie.flaeche.uAuf.value=Lt,Ie.schein.uAn.value=f(.1,1,Lt),Ie.rahmen.uZeichne.value=Wn,Ie.rahmen.uAn.value=1-.8*f(.05,.9,Lt),Ie.gruppe.visible=Wn>0&&p<Ie.s+9,Lt>.985&&Yt<.03&&(Oe=Ct),Lt>.3&&Yt<.6&&(et=Ct),Lt>.985&&!Ie.fertig?(Ie.fertig=!0,Lo!==null&&si>1e-5&&(Ie.moment=ht,nt.uWelle0.value.set(Ve,-Ie.s,0,ht),nt.uWelle1.value.set(Ve,-Ie.s,0,ht),Zt.ereignis("werk",Ct))):Lt<.5&&(Ie.fertig=!1);let lt=ht-Ie.moment,Fn=lt<3?Math.exp(-lt*3.2)*(1-Math.exp(-lt*30)):0;Ie.flaeche.uBlitz.value=Fn,Ie.schein.uAn.value*=1+2.6*Fn,Ie.ring.visible=lt<4.5,Ie.ring.visible&&(Ie.ring.material.uniforms.uR.value=lt*.2+.12,Ie.ring.material.uniforms.uA.value=Math.exp(-lt*1.2)*1.1),ft=Math.max(ft,Fn),it=Math.max(it,lt<3?Math.exp(-lt*2.6)*(1-Math.exp(-lt*22)):0);let Nn=Oe===Ct?1:0;Ie.gruppe.rotation.y+=(Bs*.09*Nn-Ie.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ie.gruppe.rotation.x+=(lr*.06*Nn-Ie.gruppe.rotation.x)*(1-Math.exp(-c*4))}),x>ke[0]-9&&!ba.length&&(ba=Gd.map(yh)),Oe===0&&ba.length){Ll+=c;let Ie=Ge[0].flaeche;Ll>4.2?(Ie.uBild.value=ba[Il],Il=(Il+1)%ba.length,Ie.uBild2.value=ba[Il],Ie.uMisch.value=0,Ll=0):Ie.uBild2.value!==Pl&&(Ie.uMisch.value=f(3,4.2,Ll))}if(x>ke[1]-12&&V0(),Ii){let Ie=Ge[1].auf>.5&&Ge[1].fern<.6;if(Ie&&Ii.paused){let Lt=Ii.play();Lt&&Lt.catch&&Lt.catch(function(){})}else!Ie&&!Ii.paused&&Ii.pause();let Ct=Ge[1].flaeche;Ct.uMisch.value+=((vo&&Ie?1:0)-Ct.uMisch.value)*(1-Math.exp(-c*3))}let Bt=Ts>0&&ht-Ts>=0&&ht-Ts<2?Math.exp(-(ht-Ts)*9)*.6:0;Gi.strength=.5+.22*f(.3,1,Ut)+G*.9+O*.2+ft*.45+Bt*.5,Mh.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+O*.012+Math.min(.004,Math.abs(si)*.02)*f(-.6,.4,x);let st=Jd(p),bt=ht-Ts,yt=Ts>0&&bt>=0&&bt<3?Math.exp(-bt*2.6)*(1-Math.exp(-bt*22)):0,an=qd(p)+U*1.3+it*.55+yt*.45,mn=Xd(p)+y*.3*st+Math.sin(ht*.17)*.015*st,Ye=Zd(p)-lr*.5*st+Math.sin(ht*.23)*.03*st;if(As.set($d(p)+Math.sin(mn)*an,-p+Ye,Math.cos(mn)*an),wa.set(Kd(p)+y*.42*st,-p-Yd(p)-f(He-6,He-1,p)*$l-lr*.2*st,0),U>.001&&(As.x+=Math.sin(C*41)*.05*U,As.y+=Math.cos(C*53)*.05*U),yt>.001&&(As.x+=Math.sin(bt*37)*.025*yt,As.y+=Math.cos(bt*47)*.03*yt),l){let Ie=Ge[0],Ct=f(tt-.2,tt+1.3,x)*(1-f(Ie.oben_s-7,Ie.oben_s-3.2,x))*1.05;As.x-=Ct,wa.x-=Ct}{let Ie=f(.15,.85,de(Ut)),Ct=Ut>=ae,Lt=Ie*Ur*(1-f(P.eng[0],P.zuend-.002,Ut));fr.identity(),af.set(0,1,0),Ie>.001&&Ut<P.zuend&&(Do.set(0,-x,0),Ct||fr.slerp(Mg.copy(Ra).invert(),Ie),fr.multiply(bg.setFromEuler(Sg.set(lr*.05*Lt,Bs*.07*Lt,0))),As.sub(Do).applyQuaternion(fr).add(Do),wa.sub(Do).applyQuaternion(fr).add(Do),af.applyQuaternion(fr)),wg(x,Ct)}It.position.copy(As),It.up.copy(af),It.lookAt(wa),va.position.copy(As),nt.uFokus.value=As.distanceTo(wa);let $t=f(P.zuend-.004,P.zuend+.004,Ut)*(1-f(se-.01,se+.02,Ut));It.rotateZ(d(si*1.4,-.07,.07)*(1-.7*f(1,6,p))*(1-$t)-y*.055*st*(1-.6*$t));let kt=Sa+d(Math.abs(si)*70,0,7)+U*6+it*3.5+yt*2.5;Math.abs(It.fov-kt)>.01&&(It.fov+=(kt-It.fov)*(1-Math.exp(-c*6)),It.updateProjectionMatrix()),It.updateMatrixWorld(),_g(c,Ut,x),yg(c,x);for(let Ie=0;Ie<Ta.length;Ie++){let Ct=Ta[Ie];Ct.wo&&Ct.zeige(Ct.wo())}if(Rh.forEach((Ie,Ct)=>{let Lt=Ge[Ct],Yt=et===Ct;if(Yt){Lt.gruppe.updateMatrixWorld();let Wn=1e9,lt=1e9,Fn=-1e9,Nn=-1e9;for(let kn=0;kn<4;kn++){rf.set((kn%2?.5:-.5)*Lt.b,(kn<2?.5:-.5)*Lt.h,0).applyMatrix4(Lt.gruppe.matrixWorld).project(It);let Kn=(rf.x*.5+.5)*innerWidth,es=(-rf.y*.5+.5)*innerHeight;Wn=Math.min(Wn,Kn),lt=Math.min(lt,es),Fn=Math.max(Fn,Kn),Nn=Math.max(Nn,es)}Ie.style.left=Wn+"px",Ie.style.top=lt+"px",Ie.style.width=Fn-Wn+"px",Ie.style.height=Nn-lt+"px"}Ie.hidden===Yt&&(Ie.hidden=!Yt,!Yt&&zs&&zs.classList.remove("lw-tauchen"))}),_o){let Ie=performance.now(),Ct=Ie-ip,Lt=!wh&&Ut<.02,Yt=Ie<Th&&Ct>250,Wn=Fr>.5&&Ut<ae,lt=(Lt||Yt||Ct>(Wn?900:1800)&&Ut<Dl-.04)&&!ji&&Ut<Dl-.005;if(_o.classList.toggle("lw-an",lt),_o.classList.toggle("lw-gross",Lt||Yt||Wn&&Ct>2600),Eh){let Fn=Lt?"Nach unten scrollen":et>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Eh.textContent!==Fn&&(Eh.textContent=Fn)}}Ut<Dl-.01&&(Ss*=Math.exp(-c*.8)),Zt.stille(Ss),Zt.takt(c,Ut,si,x>=0,f(.86,Dl+.02,Ut)),po.visible&&(Vd.forEach(Ie=>{Ie.userData.s=Ie.visible,Ie.visible=!1}),Xn.setRenderTarget(mh),Xn.clear(),Xn.render(En,It),Xn.setRenderTarget(null),Vd.forEach(Ie=>{Ie.visible=Ie.userData.s})),Dr.render(c),tf&&(tf=!1,i.classList.add("lw-bereit")),Tg()}let Ft={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function cf(c){Ft.ruhBis=Math.max(Ft.ruhBis,performance.now()+c),Ft.t=0,Ft.n=0}function uf(c){let p=Ft.stufe,x=Hi[p],y=Hi[c],C=performance.now();if(c>p&&C-Ft.hochZeit<2e4&&(Ft.gesperrt[p]=!0),c<p&&(Ft.hochZeit=C),Ft.stufe=c,Ft.gut=0,Ft.schlecht=0,Ft.wechsel++,i.setAttribute("data-lw-stufe",c),nt.uMenge.value=y.menge,y.pr!==x.pr||y.schein!==x.schein){da=y.schein,Xn.setPixelRatio(y.pr);let O=Ut;Uh(),Ut=O,yo=O}cf(1500)}function Tg(){let c=performance.now(),p=Ft.letzt?(c-Ft.letzt)/1e3:0;if(Ft.letzt=c,!p||c<Ft.ruhBis){Ft.t=0,Ft.n=0;return}if(p>.2){Ft.t=0,Ft.n=0;return}if(Ft.t+=p,Ft.n++,Ft.t<2)return;let x=Ft.n/Ft.t;Ft.bps=x,Ft.t=0,Ft.n=0,x<30?(Ft.gut=0,++Ft.schlecht>=3&&Ft.stufe<Hi.length-1&&uf(Ft.stufe+1)):x>50?(Ft.schlecht=0,++Ft.gut>=(l?8:5)&&Ft.stufe>0&&!Ft.gesperrt[Ft.stufe-1]&&uf(Ft.stufe-1)):(Ft.schlecht=0,Ft.gut=0)}n.has("p")&&(bs=d(parseFloat(n.get("p"))||0,0,1),rr=bs);let hf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Ag={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(hf&&bs===null){let c=Qi.find(p=>p.ort===hf[1])||Qi.find(p=>p.ort===Ag[hf[1]]);c&&c.von>0&&(Fl((c.von+c.bis)/2,!0),Ol(),wh=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Ut,ort:jd(Math.max(0,Ut)),tau:Sh(Math.max(0,Ut)),front:nt.uFront.value,leicht:l,abstand:bh,ton:Zt.zustand(),pegel:Zt.pegel(),tonAn:Zt.laeuft(),leiser:Zt.leiser(),neigung:Bs+Mo,sEin:We,funke:[Vn.x,Vn.y,Vn.z],punktOk:ig}},wolke:function(){return Re.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ri.map(c=>[+Re[c].vz.toFixed(2),+(Re[c].g-Re[c].reise).toFixed(3),+Re[c].t.toFixed(2),Math.round(Re[c].sx),Math.round(Re[c].sy),Re[c].zeigen?1:0,+Re[c].lbl.toFixed(2),+(Re[c].nah||0).toFixed(2),(Re[c].spruch||"").replace(/<[^>]+>/g,""),+(Re[c].bew||0).toFixed(2),Re[c].schweif])},wolkeStand:function(){return{g:(xo(Math.max(0,Ut))-we)/(ot-we),geburt:de(Math.max(0,Ut)),wunschLetzt:Ca,wunschAb:Oh,zeit:ht,roh:Dh(Math.max(0,Ut)),dehnF:Es.f}},roh:function(c){return Dh(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Nr.toFixed(2)};return ri.forEach(p=>{let x=Re[p];if(x.zeigen){c.zeigen++;return}if(x.t>0){c.fliegt++;return}if(x.sperre>ht){c.sperre++;return}if(!(x.g-x.reise-zh>.035)){c.baldLos++;return}if(!Xh(x,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return ri.forEach(p=>{let x=Re[p],y=x.schild;if(!y||!y.da)return;let C=+y.el.style.opacity;if(!(C>.05))return;let O=y.el.getBoundingClientRect();c.push({text:(x.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(O.left),y0:Math.round(O.top),x1:Math.round(O.right),y1:Math.round(O.bottom),t:+x.t.toFixed(2),vz:+x.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(Wi),funke:[Math.round(Li),Math.round(ks)],tempo:+Nr.toFixed(3),g:+zh.toFixed(3),winkel:+pp.toFixed(3),punkte:Re.filter(p=>p.sx>-900).length}},zuendung:function(){return{ringDa:+Br.toFixed(3),kEng:+di.toFixed(3),koll:+hs.toFixed(3),rRing:+Wl.toFixed(3),ring:_t.visible,front:+nt.uFront.value.toFixed(3),sZuend:gt,zuendZeit:Ts,strahl:ee.visible,eingemuendet:+Np.toFixed(2),funke:[xa.visible,+xa.material.uniforms.uStark.value.toFixed(3),+xa.scale.x.toFixed(4)],zufluesse:Xt.map(c=>[+Ee(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:ee.material.uniforms.uKom.value.map(c=>c.toArray().map(p=>+p.toFixed(2))),hand:Ut>=ae,umweltGedreht:ga.b.visible?+ga.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=Hi[Ft.stufe];return{stufe:Ft.stufe,von:Hi.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Ft.bps),wechsel:Ft.wechsel,gesperrt:Object.keys(Ft.gesperrt).join(",")}},stufe:function(c){return uf(d(c|0,0,Hi.length-1)),Hi[Ft.stufe]},szene:En,oeffne:sp,zu:Nl,klang:Zt,schild:kl,schilder:Ta,kamera:It,zeiger:function(c,p){ar=c,or=p,cr=!0,Ph=!0,rp+=.05},setze:function(c,p){if(c===null){bs=null,Ol();return}bs=d(+c||0,0,1),rr=bs,p&&(Ut=bs,yo=bs)}},requestAnimationFrame(lf)})();
