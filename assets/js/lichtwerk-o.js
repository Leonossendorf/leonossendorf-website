/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var Um=0,ud=1,Fm=2;var hd=1,Nm=2,Os=3,ws=0,wi=1,di=2,Es=0,ra=1,Or=2,fd=3,dd=4,_u=5,Lr=100,Bm=101,Om=102,zm=103,km=104,Hm=200,yu=201,Vm=202,Gm=203,kc=204,io=205,Wm=206,qm=207,Xm=208,Zm=209,Ym=210,Km=211,$m=212,Jm=213,Qm=214,Mu=0,bu=1,Su=2,aa=3,wu=4,Eu=5,Tu=6,Au=7,pd=0,jm=1,e0=2,or=0,Ru=1,Cu=2,Pu=3,Iu=4,t0=5,Lu=6,fo=7;var md=300,pa=301,ma=302,Du=303,Uu=304,Tl=306,Hc=1e3,Ir=1001,Vc=1002,Di=1003,n0=1004;var Al=1005;var as=1006,Fu=1007;var zr=1008;var zs=1009,gd=1010,vd=1011,po=1012,Nu=1013,kr=1014,ps=1015,Ui=1016,Bu=1017,Ou=1018,ga=1020,xd=35902,_d=1021,yd=1022,Ji=1023,Md=1024,bd=1025,sa=1026,oa=1027,Sd=1028,zu=1029,wd=1030,ku=1031;var Hu=1033,Rl=33776,Cl=33777,Pl=33778,Il=33779,Vu=35840,Gu=35841,Wu=35842,qu=35843,Xu=36196,Zu=37492,Yu=37496,Ku=37808,$u=37809,Ju=37810,Qu=37811,ju=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,Ll=36492,ch=36494,uh=36495,Ed=36283,hh=36284,fh=36285,dh=36286;var jo=2300,Gc=2301,zc=2302,Qf=2400,jf=2401,ed=2402;var i0=3200,s0=3201;var r0=0,a0=1,lr="",bi="srgb",la="srgb-linear",el="linear",Tn="srgb";var ia=7680;var td=519,o0=512,l0=513,c0=514,Td=515,u0=516,h0=517,f0=518,d0=519,nd=35044,ms=35048;var Ad="300 es",Ns=2e3,tl=2001,sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tf=Math.PI/180,Wc=180/Math.PI;function mo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]+"-"+Pi[e&255]+Pi[e>>8&255]+"-"+Pi[e>>16&15|64]+Pi[e>>24&255]+"-"+Pi[t&63|128]+Pi[t>>8&255]+"-"+Pi[t>>16&255]+Pi[t>>24&255]+Pi[n&255]+Pi[n>>8&255]+Pi[n>>16&255]+Pi[n>>24&255]).toLowerCase()}function rn(i,e,t){return Math.max(e,Math.min(t,i))}function Xg(i,e){return(i%e+e)%e}function Af(i,e,t){return(1-t)*i+t*e}function qo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],y=n[8],S=s[0],x=s[3],g=s[6],L=s[1],R=s[4],E=s[7],z=s[2],U=s[5],B=s[8];return r[0]=a*S+o*L+l*z,r[3]=a*x+o*R+l*U,r[6]=a*g+o*E+l*B,r[1]=u*S+h*L+m*z,r[4]=u*x+h*R+m*U,r[7]=u*g+h*E+m*B,r[2]=p*S+f*L+y*z,r[5]=p*x+f*R+y*U,r[8]=p*g+f*E+y*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,y=t*m+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new Kt;function Rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function p0(){let i=so("canvas");return i.style.display="block",i}var sm={};function va(i){i in sm||(sm[i]=!0,console.warn(i))}function m0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function g0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function v0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rm=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),am=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tn&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tn&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?el:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:e,whitePoint:n,transfer:el,toXYZ:rm,fromXYZ:am,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:e,whitePoint:n,transfer:Tn,toXYZ:rm,fromXYZ:am,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),i}var cn=Zg();function ir(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Va,qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Va===void 0&&(Va=so("canvas")),Va.width=e.width,Va.height=e.height;let n=Va.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Va}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ir(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ir(t[n]/255)*255):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yg=0,nl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cf(s[a].image)):r.push(Cf(s[a]))}else r=Cf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kg=0,Si=class i extends sr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ir,s=Ir,r=as,a=zr,o=Ji,l=zs,u=i.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=mo(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=md;Si.DEFAULT_ANISOTROPY=1;var Pn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],y=l[9],S=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-S)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+S)<.1&&Math.abs(y+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(u+1)/2,E=(f+1)/2,z=(g+1)/2,U=(h+p)/4,B=(m+S)/4,W=(y+x)/4;return R>E&&R>z?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=U/n,r=B/n):E>z?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=U/s,r=W/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=B/r,s=W/r),this.set(n,s,r,t),this}let L=Math.sqrt((x-y)*(x-y)+(m-S)*(m-S)+(p-h)*(p-h));return Math.abs(L)<.001&&(L=1),this.x=(x-y)/L,this.y=(m-S)/L,this.z=(p-h)/L,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends sr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pn(0,0,e,t),this.scissorTest=!1,this.viewport=new Pn(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:as,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Si(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new nl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},il=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],y=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(m!==S||l!==p||u!==f||h!==y){let x=1-o,g=l*p+u*f+h*y+m*S,L=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let z=Math.sqrt(R),U=Math.atan2(z,g*L);x=Math.sin(x*U)/z,o=Math.sin(o*U)/z}let E=o*L;if(l=l*x+p*E,u=u*x+f*E,h=h*x+y*E,m=m*x+S*E,x===1-o){let z=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=z,u*=z,h*=z,m*=z}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*m+l*f-u*p,e[t+1]=l*y+h*p+u*m-o*f,e[t+2]=u*y+h*f+o*p-l*m,e[t+3]=h*y-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"YXZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"ZXY":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"ZYX":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"YZX":this._x=p*h*m+u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m-p*f*y;break;case"XZY":this._x=p*h*m-u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pf.copy(this).projectOnVector(e),this.sub(Pf)}reflect(e){return this.sub(Pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pf=new k,om=new oi,Dr=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ms):Ms.fromBufferAttribute(r,a),Ms.applyMatrix4(e.matrixWorld),this.expandByPoint(Ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ms),Ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),mc.subVectors(this.max,Xo),Ga.subVectors(e.a,Xo),Wa.subVectors(e.b,Xo),qa.subVectors(e.c,Xo),wr.subVectors(Wa,Ga),Er.subVectors(qa,Wa),jr.subVectors(Ga,qa);let t=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-jr.z,jr.y,wr.z,0,-wr.x,Er.z,0,-Er.x,jr.z,0,-jr.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-jr.y,jr.x,0];return!If(t,Ga,Wa,qa,mc)||(t=[1,0,0,0,1,0,0,0,1],!If(t,Ga,Wa,qa,mc))?!1:(gc.crossVectors(wr,Er),t=[gc.x,gc.y,gc.z],If(t,Ga,Wa,qa,mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qs=[new k,new k,new k,new k,new k,new k,new k,new k],Ms=new k,pc=new Dr,Ga=new k,Wa=new k,qa=new k,wr=new k,Er=new k,jr=new k,Xo=new k,mc=new k,gc=new k,ea=new k;function If(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ea.fromArray(i,r);let o=s.x*Math.abs(ea.x)+s.y*Math.abs(ea.y)+s.z*Math.abs(ea.z),l=e.dot(ea),u=t.dot(ea),h=n.dot(ea);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var $g=new Dr,Zo=new k,Lf=new k,Ur=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$g.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Lf)),this.expandByPoint(Zo.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},js=new k,Df=new k,vc=new k,Tr=new k,Uf=new k,xc=new k,Ff=new k,ca=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(js.copy(this.origin).addScaledVector(this.direction,t),js.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Df.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Df);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vc),o=Tr.dot(this.direction),l=-Tr.dot(vc),u=Tr.lengthSq(),h=Math.abs(1-a*a),m,p,f,y;if(h>0)if(m=a*l-o,p=a*o-l,y=r*h,m>=0)if(p>=-y)if(p<=y){let S=1/h;m*=S,p*=S,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=y?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Df).addScaledVector(vc,p),f}intersectSphere(e,t){js.subVectors(e.center,this.origin);let n=js.dot(this.direction),s=js.dot(js)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,js)!==null}intersectTriangle(e,t,n,s,r){Uf.subVectors(t,e),xc.subVectors(n,e),Ff.crossVectors(Uf,xc);let a=this.direction.dot(Ff),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tr.subVectors(this.origin,e);let l=o*this.direction.dot(xc.crossVectors(Tr,xc));if(l<0)return null;let u=o*this.direction.dot(Uf.cross(Tr));if(u<0||l+u>a)return null;let h=-o*Tr.dot(Ff);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=y,g[11]=S,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xa.setFromMatrixColumn(e,0).length(),r=1/Xa.setFromMatrixColumn(e,1).length(),a=1/Xa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+y*u,t[5]=p-S*u,t[9]=-o*l,t[2]=S-p*u,t[6]=y+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p+S*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p-S*o,t[4]=-a*m,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=S-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=y*u-f,t[8]=p*u+S,t[1]=l*m,t[5]=S*u+p,t[9]=f*u-y,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=S-p*m,t[8]=y*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+y,t[10]=p-S*m}else if(e.order==="XZY"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+S,t[5]=a*h,t[9]=f*m-y,t[2]=y*m-f,t[6]=o*h,t[10]=S*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jg,e,Qg)}lookAt(e,t,n){let s=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),Ar.crossVectors(n,ss),Ar.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),Ar.crossVectors(n,ss)),Ar.normalize(),_c.crossVectors(ss,Ar),s[0]=Ar.x,s[4]=_c.x,s[8]=ss.x,s[1]=Ar.y,s[5]=_c.y,s[9]=ss.y,s[2]=Ar.z,s[6]=_c.z,s[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],y=n[2],S=n[6],x=n[10],g=n[14],L=n[3],R=n[7],E=n[11],z=n[15],U=s[0],B=s[4],W=s[8],C=s[12],w=s[1],P=s[5],me=s[9],ne=s[13],se=s[2],_e=s[6],G=s[10],Ie=s[14],te=s[3],ke=s[7],He=s[11],lt=s[15];return r[0]=a*U+o*w+l*se+u*te,r[4]=a*B+o*P+l*_e+u*ke,r[8]=a*W+o*me+l*G+u*He,r[12]=a*C+o*ne+l*Ie+u*lt,r[1]=h*U+m*w+p*se+f*te,r[5]=h*B+m*P+p*_e+f*ke,r[9]=h*W+m*me+p*G+f*He,r[13]=h*C+m*ne+p*Ie+f*lt,r[2]=y*U+S*w+x*se+g*te,r[6]=y*B+S*P+x*_e+g*ke,r[10]=y*W+S*me+x*G+g*He,r[14]=y*C+S*ne+x*Ie+g*lt,r[3]=L*U+R*w+E*se+z*te,r[7]=L*B+R*P+E*_e+z*ke,r[11]=L*W+R*me+E*G+z*He,r[15]=L*C+R*ne+E*Ie+z*lt,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],y=e[3],S=e[7],x=e[11],g=e[15];return y*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+S*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],y=e[12],S=e[13],x=e[14],g=e[15],L=m*x*u-S*p*u+S*l*f-o*x*f-m*l*g+o*p*g,R=y*p*u-h*x*u-y*l*f+a*x*f+h*l*g-a*p*g,E=h*S*u-y*m*u+y*o*f-a*S*f-h*o*g+a*m*g,z=y*m*l-h*S*l-y*o*p+a*S*p+h*o*x-a*m*x,U=t*L+n*R+s*E+r*z;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=L*B,e[1]=(S*p*r-m*x*r-S*s*f+n*x*f+m*s*g-n*p*g)*B,e[2]=(o*x*r-S*l*r+S*s*u-n*x*u-o*s*g+n*l*g)*B,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*B,e[4]=R*B,e[5]=(h*x*r-y*p*r+y*s*f-t*x*f-h*s*g+t*p*g)*B,e[6]=(y*l*r-a*x*r-y*s*u+t*x*u+a*s*g-t*l*g)*B,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*B,e[8]=E*B,e[9]=(y*m*r-h*S*r-y*n*f+t*S*f+h*n*g-t*m*g)*B,e[10]=(a*S*r-y*o*r+y*n*u-t*S*u-a*n*g+t*o*g)*B,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*B,e[12]=z*B,e[13]=(h*S*s-y*m*s+y*n*p-t*S*p-h*n*x+t*m*x)*B,e[14]=(y*o*s-a*S*s-y*n*l+t*S*l+a*n*x-t*o*x)*B,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,y=r*m,S=a*h,x=a*m,g=o*m,L=l*u,R=l*h,E=l*m,z=n.x,U=n.y,B=n.z;return s[0]=(1-(S+g))*z,s[1]=(f+E)*z,s[2]=(y-R)*z,s[3]=0,s[4]=(f-E)*U,s[5]=(1-(p+g))*U,s[6]=(x+L)*U,s[7]=0,s[8]=(y+R)*B,s[9]=(x-L)*B,s[10]=(1-(p+S))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xa.set(s[0],s[1],s[2]).length(),a=Xa.set(s[4],s[5],s[6]).length(),o=Xa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bs.copy(this);let u=1/r,h=1/a,m=1/o;return bs.elements[0]*=u,bs.elements[1]*=u,bs.elements[2]*=u,bs.elements[4]*=h,bs.elements[5]*=h,bs.elements[6]*=h,bs.elements[8]*=m,bs.elements[9]*=m,bs.elements[10]*=m,t.setFromRotationMatrix(bs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ns){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,y;if(o===Ns)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tl)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ns){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,y,S;if(o===Ns)y=(a+r)*m,S=-2*m;else if(o===tl)y=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xa=new k,bs=new Gn,Jg=new k(0,0,0),Qg=new k(1,1,1),Ar=new k,_c=new k,ss=new k,lm=new Gn,cm=new oi,fs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cm.setFromEuler(this),this.setFromQuaternion(cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jg=0,um=new k,Za=new oi,er=new Gn,yc=new k,Yo=new k,ev=new k,tv=new oi,hm=new k(1,0,0),fm=new k(0,1,0),dm=new k(0,0,1),pm={type:"added"},nv={type:"removed"},Ya={type:"childadded",child:null},Nf={type:"childremoved",child:null},Ki=class i extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new fs,n=new oi,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gn},normalMatrix:{value:new Kt}}),this.matrix=new Gn,this.matrixWorld=new Gn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.multiply(Za),this}rotateOnWorldAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.premultiply(Za),this}rotateX(e){return this.rotateOnAxis(hm,e)}rotateY(e){return this.rotateOnAxis(fm,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,t){return um.copy(e).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hm,e)}translateY(e){return this.translateOnAxis(fm,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Yo,yc,this.up):er.lookAt(yc,Yo,this.up),this.quaternion.setFromRotationMatrix(er),s&&(er.extractRotation(s.matrixWorld),Za.setFromRotationMatrix(er),this.quaternion.premultiply(Za.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pm),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nv),Nf.child=e,this.dispatchEvent(Nf),Nf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pm),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ki.DEFAULT_UP=new k(0,1,0);Ki.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ki.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ss=new k,tr=new k,Bf=new k,nr=new k,Ka=new k,$a=new k,mm=new k,Of=new k,zf=new k,kf=new k,Hf=new Pn,Vf=new Pn,Gf=new Pn,Pr=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ss.subVectors(e,t),s.cross(Ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ss.subVectors(s,t),tr.subVectors(n,t),Bf.subVectors(e,t);let a=Ss.dot(Ss),o=Ss.dot(tr),l=Ss.dot(Bf),u=tr.dot(tr),h=tr.dot(Bf),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nr.x),l.addScaledVector(a,nr.y),l.addScaledVector(o,nr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hf.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),Hf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hf,r.x),a.addScaledVector(Vf,r.y),a.addScaledVector(Gf,r.z),a}static isFrontFacing(e,t,n,s){return Ss.subVectors(n,t),tr.subVectors(e,t),Ss.cross(tr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ss.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ss.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ka.subVectors(s,n),$a.subVectors(r,n),Of.subVectors(e,n);let l=Ka.dot(Of),u=$a.dot(Of);if(l<=0&&u<=0)return t.copy(n);zf.subVectors(e,s);let h=Ka.dot(zf),m=$a.dot(zf);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ka,a);kf.subVectors(e,r);let f=Ka.dot(kf),y=$a.dot(kf);if(y>=0&&f<=y)return t.copy(r);let S=f*u-l*y;if(S<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector($a,o);let x=h*y-f*m;if(x<=0&&m-h>=0&&f-y>=0)return mm.subVectors(r,s),o=(m-h)/(m-h+(f-y)),t.copy(s).addScaledVector(mm,o);let g=1/(x+S+p);return a=S*g,o=p*g,t.copy(n).addScaledVector(Ka,a).addScaledVector($a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},x0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Wf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Wt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,cn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,cn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=cn.workingColorSpace){if(e=Xg(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wf(a,r,e+1/3),this.g=Wf(a,r,e),this.b=Wf(a,r,e-1/3)}return cn.toWorkingColorSpace(this,s),this}setStyle(e,t=bi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bi){let n=x0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return cn.fromWorkingColorSpace(Ii.copy(this),e),Math.round(rn(Ii.r*255,0,255))*65536+Math.round(rn(Ii.g*255,0,255))*256+Math.round(rn(Ii.b*255,0,255))}getHexString(e=bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=cn.workingColorSpace){cn.fromWorkingColorSpace(Ii.copy(this),t);let n=Ii.r,s=Ii.g,r=Ii.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=cn.workingColorSpace){return cn.fromWorkingColorSpace(Ii.copy(this),t),e.r=Ii.r,e.g=Ii.g,e.b=Ii.b,e}getStyle(e=bi){cn.fromWorkingColorSpace(Ii.copy(this),e);let t=Ii.r,n=Ii.g,s=Ii.b;return e!==bi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Mc);let n=Af(Rr.h,Mc.h,t),s=Af(Rr.s,Mc.s,t),r=Af(Rr.l,Mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new Wt;Wt.NAMES=x0;var iv=0,rr=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=ra,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=io,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(n.blending=this.blending),this.side!==ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==Lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ia&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ia&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ia&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ua=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ri=new k,bc=new De,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=ps,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix3(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yi(t,this.array),n=Yi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yi(t,this.array),n=Yi(n,this.array),s=Yi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yi(t,this.array),n=Yi(n,this.array),s=Yi(s,this.array),r=Yi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nd&&(e.usage=this.usage),e}};var sl=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rl=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sv=0,us=new Gn,qf=new Ki,Ja=new k,rs=new Dr,Ko=new Dr,Mi=new k,Un=class i extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?rl:sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return us.makeRotationFromQuaternion(e),this.applyMatrix4(us),this}rotateX(e){return us.makeRotationX(e),this.applyMatrix4(us),this}rotateY(e){return us.makeRotationY(e),this.applyMatrix4(us),this}rotateZ(e){return us.makeRotationZ(e),this.applyMatrix4(us),this}translate(e,t,n){return us.makeTranslation(e,t,n),this.applyMatrix4(us),this}scale(e,t,n){return us.makeScale(e,t,n),this.applyMatrix4(us),this}lookAt(e){return qf.lookAt(e),qf.updateMatrix(),this.applyMatrix4(qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rs.setFromBufferAttribute(r),this.morphTargetsRelative?(Mi.addVectors(this.boundingBox.min,rs.min),this.boundingBox.expandByPoint(Mi),Mi.addVectors(this.boundingBox.max,rs.max),this.boundingBox.expandByPoint(Mi)):(this.boundingBox.expandByPoint(rs.min),this.boundingBox.expandByPoint(rs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(rs.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ko.setFromBufferAttribute(o),this.morphTargetsRelative?(Mi.addVectors(rs.min,Ko.min),rs.expandByPoint(Mi),Mi.addVectors(rs.max,Ko.max),rs.expandByPoint(Mi)):(rs.expandByPoint(Ko.min),rs.expandByPoint(Ko.max))}rs.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Mi.fromBufferAttribute(o,u),l&&(Ja.fromBufferAttribute(e,u),Mi.add(Ja)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let W=0;W<n.count;W++)o[W]=new k,l[W]=new k;let u=new k,h=new k,m=new k,p=new De,f=new De,y=new De,S=new k,x=new k;function g(W,C,w){u.fromBufferAttribute(n,W),h.fromBufferAttribute(n,C),m.fromBufferAttribute(n,w),p.fromBufferAttribute(r,W),f.fromBufferAttribute(r,C),y.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(p),y.sub(p);let P=1/(f.x*y.y-y.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(m,-f.y).multiplyScalar(P),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(P),o[W].add(S),o[C].add(S),o[w].add(S),l[W].add(x),l[C].add(x),l[w].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let W=0,C=L.length;W<C;++W){let w=L[W],P=w.start,me=w.count;for(let ne=P,se=P+me;ne<se;ne+=3)g(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let R=new k,E=new k,z=new k,U=new k;function B(W){z.fromBufferAttribute(s,W),U.copy(z);let C=o[W];R.copy(C),R.sub(z.multiplyScalar(z.dot(C))).normalize(),E.crossVectors(U,C);let P=E.dot(l[W])<0?-1:1;a.setXYZW(W,R.x,R.y,R.z,P)}for(let W=0,C=L.length;W<C;++W){let w=L[W],P=w.start,me=w.count;for(let ne=P,se=P+me;ne<se;ne+=3)B(e.getX(ne+0)),B(e.getX(ne+1)),B(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,u=new k,h=new k,m=new k;if(e)for(let p=0,f=e.count;p<f;p+=3){let y=e.getX(p+0),S=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,y=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)p[y++]=u[f++]}return new Pt(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gm=new Gn,ta=new ca,Sc=new Ur,vm=new k,wc=new k,Ec=new k,Tc=new k,Xf=new k,Ac=new k,xm=new k,Rc=new k,bn=class extends Ki{constructor(e=new Un,t=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ac.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Xf.fromBufferAttribute(m,e),a?Ac.addScaledVector(Xf,h):Ac.addScaledVector(Xf.sub(t),h))}t.add(Ac)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),ta.copy(e.ray).recast(e.near),!(Sc.containsPoint(ta.origin)===!1&&(ta.intersectSphere(Sc,vm)===null||ta.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(gm.copy(r).invert(),ta.copy(e.ray).applyMatrix4(gm),!(n.boundingBox!==null&&ta.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],L=Math.max(x.start,f.start),R=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let E=L,z=R;E<z;E+=3){let U=o.getX(E),B=o.getX(E+1),W=o.getX(E+2);s=Cc(this,g,e,n,u,h,m,U,B,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let L=o.getX(x),R=o.getX(x+1),E=o.getX(x+2);s=Cc(this,a,e,n,u,h,m,L,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],L=Math.max(x.start,f.start),R=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let E=L,z=R;E<z;E+=3){let U=E,B=E+1,W=E+2;s=Cc(this,g,e,n,u,h,m,U,B,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let L=x,R=x+1,E=x+2;s=Cc(this,a,e,n,u,h,m,L,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function rv(i,e,t,n,s,r,a,o){let l;if(e.side===wi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ws,o),l===null)return null;Rc.copy(o),Rc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Rc);return u<t.near||u>t.far?null:{distance:u,point:Rc.clone(),object:i}}function Cc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,wc),i.getVertexPosition(l,Ec),i.getVertexPosition(u,Tc);let h=rv(i,e,t,n,wc,Ec,Tc,xm);if(h){let m=new k;Pr.getBarycoord(xm,wc,Ec,Tc,m),s&&(h.uv=Pr.getInterpolatedAttribute(s,o,l,u,m,new De)),r&&(h.uv1=Pr.getInterpolatedAttribute(r,o,l,u,m,new De)),a&&(h.normal=Pr.getInterpolatedAttribute(a,o,l,u,m,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new k,materialIndex:0};Pr.getNormal(wc,Ec,Tc,p.normal),h.face=p,h.barycoord=m}return h}var ao=class i extends Un{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bn(u,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(m,2));function y(S,x,g,L,R,E,z,U,B,W,C){let w=E/B,P=z/W,me=E/2,ne=z/2,se=U/2,_e=B+1,G=W+1,Ie=0,te=0,ke=new k;for(let He=0;He<G;He++){let lt=He*P-ne;for(let Vt=0;Vt<_e;Vt++){let mn=Vt*w-me;ke[S]=mn*L,ke[x]=lt*R,ke[g]=se,u.push(ke.x,ke.y,ke.z),ke[S]=0,ke[x]=0,ke[g]=U>0?1:-1,h.push(ke.x,ke.y,ke.z),m.push(Vt/B),m.push(1-He/W),Ie+=1}}for(let He=0;He<W;He++)for(let lt=0;lt<B;lt++){let Vt=p+lt+_e*He,mn=p+lt+_e*(He+1),ge=p+(lt+1)+_e*(He+1),Ne=p+(lt+1)+_e*He;l.push(Vt,mn,Ne),l.push(mn,ge,Ne),te+=6}o.addGroup(f,te,C),f+=te,p+=Ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Fi(i){let e={};for(let t=0;t<i.length;t++){let n=xa(i[t]);for(let s in n)e[s]=n[s]}return e}function av(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:cn.workingColorSpace}var cr={clone:xa,merge:Fi},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},al=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gn,this.projectionMatrix=new Gn,this.projectionMatrixInverse=new Gn,this.coordinateSystem=Ns}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new k,_m=new De,ym=new De,Li=class extends al{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(Tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,_m,ym),t.subVectors(ym,_m)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tf*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qa=-90,ja=1,Yc=class extends Ki{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Li(Qa,ja,e,t);s.layers=this.layers,this.add(s);let r=new Li(Qa,ja,e,t);r.layers=this.layers,this.add(r);let a=new Li(Qa,ja,e,t);a.layers=this.layers,this.add(a);let o=new Li(Qa,ja,e,t);o.layers=this.layers,this.add(o);let l=new Li(Qa,ja,e,t);l.layers=this.layers,this.add(l);let u=new Li(Qa,ja,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ol=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:pa,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kc=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:as}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ao(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wi,blending:Es});r.uniforms.tEquirect.value=t;let a=new bn(s,r),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=as),new Yc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ll=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oo=class extends Si{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Di,h=Di,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zf=new k,cv=new k,uv=new Kt,hs=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zf.subVectors(n,t).cross(cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uv.getNormalMatrix(e),s=this.coplanarPoint(Zf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},na=new Ur,Pc=new k,cl=class{constructor(e=new hs,t=new hs,n=new hs,s=new hs,r=new hs,a=new hs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ns){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],y=s[9],S=s[10],x=s[11],g=s[12],L=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,p-u,x-f,E-g).normalize(),n[1].setComponents(l+r,p+u,x+f,E+g).normalize(),n[2].setComponents(l+a,p+h,x+y,E+L).normalize(),n[3].setComponents(l-a,p-h,x-y,E-L).normalize(),n[4].setComponents(l-o,p-m,x-S,E-R).normalize(),t===Ns)n[5].setComponents(l+o,p+m,x+S,E+R).normalize();else if(t===tl)n[5].setComponents(o,m,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(e){return na.center.set(0,0,0),na.radius=.7071067811865476,na.applyMatrix4(e.matrixWorld),this.intersectsSphere(na)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $c=class extends rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new k,Qc=new k,Mm=new Gn,$o=new ca,Ic=new Ur,Yf=new k,bm=new k,jc=class extends Ki{constructor(e=new Un,t=new $c){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jc.fromBufferAttribute(t,s-1),Qc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jc.distanceTo(Qc);e.setAttribute("lineDistance",new Bn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;Mm.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Mm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=h.getX(S),L=h.getX(S+1),R=Lc(this,e,$o,l,g,L);R&&t.push(R)}if(this.isLineLoop){let S=h.getX(y-1),x=h.getX(f),g=Lc(this,e,$o,l,S,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=Lc(this,e,$o,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=Lc(this,e,$o,l,y-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Jc.fromBufferAttribute(a,s),Qc.fromBufferAttribute(a,r),t.distanceSqToSegment(Jc,Qc,Yf,bm)>n)return;Yf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yf);if(!(l<e.near||l>e.far))return{distance:l,point:bm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Sm=new k,wm=new k,ar=class extends jc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sm.fromBufferAttribute(t,s),wm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sm.distanceTo(wm);e.setAttribute("lineDistance",new Bn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var eu=class extends rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Em=new Gn,id=new ca,Dc=new Ur,Uc=new k,Fr=class extends Ki{constructor(e=new Un,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;Em.copy(s).invert(),id.copy(e.ray).applyMatrix4(Em);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=p,S=f;y<S;y++){let x=u.getX(y);Uc.fromBufferAttribute(m,x),Tm(Uc,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let y=p,S=f;y<S;y++)Uc.fromBufferAttribute(m,y),Tm(Uc,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tm(i,e,t,n,s,r,a){let o=id.distanceSqToPoint(i);if(o<t){let l=new k;id.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bs=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},ul=class extends Si{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:as,this.magFilter=r!==void 0?r:as,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var hl=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h=sa){if(h!==sa&&h!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sa&&(n=kr),n===void 0&&h===oa&&(n=ga),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Di,this.minFilter=l!==void 0?l:Di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},os=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new De:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],a=[],o=new k,l=new Gn;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new k)}r[0]=new k,a[0]=new k;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(rn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lo=class extends os{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tu=class extends lo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fc=new k,Kf=new Pd,$f=new Pd,Jf=new Pd,nu=class extends os{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),u=Fc);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);S<1e-4&&(S=1),y<1e-4&&(y=S),x<1e-4&&(x=S),Kf.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,y,S,x),$f.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,y,S,x),Jf.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,y,S,x)}else this.curveType==="catmullrom"&&(Kf.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),$f.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),Jf.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(Kf.calc(l),$f.calc(l),Jf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function hv(i,e){let t=1-i;return t*t*e}function fv(i,e){return 2*(1-i)*i*e}function dv(i,e){return i*i*e}function Jo(i,e,t,n){return hv(i,e)+fv(i,t)+dv(i,n)}function pv(i,e){let t=1-i;return t*t*t*e}function mv(i,e){let t=1-i;return 3*t*t*i*e}function gv(i,e){return 3*(1-i)*i*i*e}function vv(i,e){return i*i*i*e}function Qo(i,e,t,n,s){return pv(i,e)+mv(i,t)+gv(i,n)+vv(i,s)}var fl=class extends os{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qo(e,s.x,r.x,a.x,o.x),Qo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},iu=class extends os{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qo(e,s.x,r.x,a.x,o.x),Qo(e,s.y,r.y,a.y,o.y),Qo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends os{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends os{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends os{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends os{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y),Jo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends os{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Am(o,l.x,u.x,h.x,m.x),Am(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:nu,CubicBezierCurve:fl,CubicBezierCurve3:iu,EllipseCurve:lo,LineCurve:dl,LineCurve3:su,QuadraticBezierCurve:pl,QuadraticBezierCurve3:ru,SplineCurve:ml}),au=class extends os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sd[s.type]().fromJSON(s))}return this}},gl=class extends au{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dl(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pl(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fl(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ml(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new lo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var co=class extends gl{constructor(e){super(e),this.uuid=mo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new gl().fromJSON(s))}return this}},xv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=Sv(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let y=t;y<s;y+=t)m=i[y],p=i[y+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return vl(r,a,t,o,l,f,0),a}};function _0(i,e,t,n,s){let r,a;if(s===Uv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Rm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Rm(r,i[r],i[r+1],a);return a&&ph(a,a.next)&&(_l(a),a=a.next),a}function ha(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ph(t,t.next)||Zn(t.prev,t,t.next)===0)){if(_l(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Rv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?yv(i,n,s,r):_v(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),_l(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=Mv(ha(i),e,t),vl(i,e,t,n,s,r,2)):a===2&&bv(i,e,t,n,s,r):vl(ha(i),e,t,n,s,r,1);break}}}function _v(i){let e=i.prev,t=i,n=i.next;if(Zn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=f&&eo(s,o,r,l,a,u,y.x,y.y)&&Zn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function yv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,y=h<m?h<p?h:p:m<p?m:p,S=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=rd(f,y,e,t,n),L=rd(S,x,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=g&&E&&E.z<=L;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&eo(o,h,l,m,u,p,R.x,R.y)&&Zn(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&eo(o,h,l,m,u,p,E.x,E.y)&&Zn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=g;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&eo(o,h,l,m,u,p,R.x,R.y)&&Zn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=L;){if(E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&eo(o,h,l,m,u,p,E.x,E.y)&&Zn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Mv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ph(s,r)&&y0(s,n,n.next,r)&&xl(s,r)&&xl(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),_l(n),_l(n.next),n=i=r),n=n.next}while(n!==i);return ha(n)}function bv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iv(a,o)){let l=M0(a,o);a=ha(a,a.next),l=ha(l,l.next),vl(a,e,t,n,s,r,0),vl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sv(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=_0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Pv(u));for(s.sort(wv),r=0;r<s.length;r++)t=Ev(s[r],t);return t}function wv(i,e){return i.x-e.x}function Ev(i,e){let t=Tv(i,e);if(!t)return e;let n=M0(t,i);return ha(n,n.next),ha(t,t.next)}function Tv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&eo(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),xl(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&Av(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function Av(i,e){return Zn(i.prev,i,e.prev)<0&&Zn(e.next,i,i.next)<0}function Rv(i,e,t,n){let s=i;do s.z===0&&(s.z=rd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cv(s)}function Cv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function rd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Pv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eo(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Iv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lv(i,e)&&(xl(i,e)&&xl(e,i)&&Dv(i,e)&&(Zn(i.prev,i,e.prev)||Zn(i,e.prev,e))||ph(i,e)&&Zn(i.prev,i,i.next)>0&&Zn(e.prev,e,e.next)>0)}function Zn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ph(i,e){return i.x===e.x&&i.y===e.y}function y0(i,e,t,n){let s=Bc(Zn(i,e,t)),r=Bc(Zn(i,e,n)),a=Bc(Zn(t,n,i)),o=Bc(Zn(t,n,e));return!!(s!==r&&a!==o||s===0&&Nc(i,t,e)||r===0&&Nc(i,n,e)||a===0&&Nc(t,i,n)||o===0&&Nc(t,e,n))}function Nc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bc(i){return i>0?1:i<0?-1:0}function Lv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&y0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xl(i,e){return Zn(i.prev,i,i.next)<0?Zn(i,e,i.next)>=0&&Zn(i,i.prev,e)>=0:Zn(i,e,i.prev)<0||Zn(i,i.next,e)<0}function Dv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function M0(i,e){let t=new ad(i.i,i.x,i.y),n=new ad(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rm(i,e,t,n){let s=new ad(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _l(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ad(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var no=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cm(e),Pm(n,e);let a=e.length;t.forEach(Cm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pm(n,t[l]);let o=xv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var yl=class i extends Un{constructor(e=new co([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Bn(s,3)),this.setAttribute("uv",new Bn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:Fv,R,E=!1,z,U,B,W;g&&(R=g.getSpacedPoints(h),E=!0,p=!1,z=g.computeFrenetFrames(h,!1),U=new k,B=new k,W=new k),p||(x=0,f=0,y=0,S=0);let C=o.extractPoints(u),w=C.shape,P=C.holes;if(!no.isClockWise(w)){w=w.reverse();for(let Me=0,Ce=P.length;Me<Ce;Me++){let I=P[Me];no.isClockWise(I)&&(P[Me]=I.reverse())}}let ne=no.triangulateShape(w,P),se=w;for(let Me=0,Ce=P.length;Me<Ce;Me++){let I=P[Me];w=w.concat(I)}function _e(Me,Ce,I){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(Ce,I)}let G=w.length,Ie=ne.length;function te(Me,Ce,I){let vt,Te,Ve,Ue=Me.x-Ce.x,Lt=Me.y-Ce.y,je=I.x-Me.x,T=I.y-Me.y,M=Ue*Ue+Lt*Lt,q=Ue*T-Lt*je;if(Math.abs(q)>Number.EPSILON){let fe=Math.sqrt(M),we=Math.sqrt(je*je+T*T),de=Ce.x-Lt/fe,ht=Ce.y+Ue/fe,ze=I.x-T/we,at=I.y+je/we,Jt=((ze-de)*T-(at-ht)*je)/(Ue*T-Lt*je);vt=de+Ue*Jt-Me.x,Te=ht+Lt*Jt-Me.y;let Ee=vt*vt+Te*Te;if(Ee<=2)return new De(vt,Te);Ve=Math.sqrt(Ee/2)}else{let fe=!1;Ue>Number.EPSILON?je>Number.EPSILON&&(fe=!0):Ue<-Number.EPSILON?je<-Number.EPSILON&&(fe=!0):Math.sign(Lt)===Math.sign(T)&&(fe=!0),fe?(vt=-Lt,Te=Ue,Ve=Math.sqrt(M)):(vt=Ue,Te=Lt,Ve=Math.sqrt(M/2))}return new De(vt/Ve,Te/Ve)}let ke=[];for(let Me=0,Ce=se.length,I=Ce-1,vt=Me+1;Me<Ce;Me++,I++,vt++)I===Ce&&(I=0),vt===Ce&&(vt=0),ke[Me]=te(se[Me],se[I],se[vt]);let He=[],lt,Vt=ke.concat();for(let Me=0,Ce=P.length;Me<Ce;Me++){let I=P[Me];lt=[];for(let vt=0,Te=I.length,Ve=Te-1,Ue=vt+1;vt<Te;vt++,Ve++,Ue++)Ve===Te&&(Ve=0),Ue===Te&&(Ue=0),lt[vt]=te(I[vt],I[Ve],I[Ue]);He.push(lt),Vt=Vt.concat(lt)}for(let Me=0;Me<x;Me++){let Ce=Me/x,I=f*Math.cos(Ce*Math.PI/2),vt=y*Math.sin(Ce*Math.PI/2)+S;for(let Te=0,Ve=se.length;Te<Ve;Te++){let Ue=_e(se[Te],ke[Te],vt);Re(Ue.x,Ue.y,-I)}for(let Te=0,Ve=P.length;Te<Ve;Te++){let Ue=P[Te];lt=He[Te];for(let Lt=0,je=Ue.length;Lt<je;Lt++){let T=_e(Ue[Lt],lt[Lt],vt);Re(T.x,T.y,-I)}}}let mn=y+S;for(let Me=0;Me<G;Me++){let Ce=p?_e(w[Me],Vt[Me],mn):w[Me];E?(B.copy(z.normals[0]).multiplyScalar(Ce.x),U.copy(z.binormals[0]).multiplyScalar(Ce.y),W.copy(R[0]).add(B).add(U),Re(W.x,W.y,W.z)):Re(Ce.x,Ce.y,0)}for(let Me=1;Me<=h;Me++)for(let Ce=0;Ce<G;Ce++){let I=p?_e(w[Ce],Vt[Ce],mn):w[Ce];E?(B.copy(z.normals[Me]).multiplyScalar(I.x),U.copy(z.binormals[Me]).multiplyScalar(I.y),W.copy(R[Me]).add(B).add(U),Re(W.x,W.y,W.z)):Re(I.x,I.y,m/h*Me)}for(let Me=x-1;Me>=0;Me--){let Ce=Me/x,I=f*Math.cos(Ce*Math.PI/2),vt=y*Math.sin(Ce*Math.PI/2)+S;for(let Te=0,Ve=se.length;Te<Ve;Te++){let Ue=_e(se[Te],ke[Te],vt);Re(Ue.x,Ue.y,m+I)}for(let Te=0,Ve=P.length;Te<Ve;Te++){let Ue=P[Te];lt=He[Te];for(let Lt=0,je=Ue.length;Lt<je;Lt++){let T=_e(Ue[Lt],lt[Lt],vt);E?Re(T.x,T.y+R[h-1].y,R[h-1].x+I):Re(T.x,T.y,m+I)}}}ge(),Ne();function ge(){let Me=s.length/3;if(p){let Ce=0,I=G*Ce;for(let vt=0;vt<Ie;vt++){let Te=ne[vt];ot(Te[2]+I,Te[1]+I,Te[0]+I)}Ce=h+x*2,I=G*Ce;for(let vt=0;vt<Ie;vt++){let Te=ne[vt];ot(Te[0]+I,Te[1]+I,Te[2]+I)}}else{for(let Ce=0;Ce<Ie;Ce++){let I=ne[Ce];ot(I[2],I[1],I[0])}for(let Ce=0;Ce<Ie;Ce++){let I=ne[Ce];ot(I[0]+G*h,I[1]+G*h,I[2]+G*h)}}n.addGroup(Me,s.length/3-Me,0)}function Ne(){let Me=s.length/3,Ce=0;dt(se,Ce),Ce+=se.length;for(let I=0,vt=P.length;I<vt;I++){let Te=P[I];dt(Te,Ce),Ce+=Te.length}n.addGroup(Me,s.length/3-Me,1)}function dt(Me,Ce){let I=Me.length;for(;--I>=0;){let vt=I,Te=I-1;Te<0&&(Te=Me.length-1);for(let Ve=0,Ue=h+x*2;Ve<Ue;Ve++){let Lt=G*Ve,je=G*(Ve+1),T=Ce+vt+Lt,M=Ce+Te+Lt,q=Ce+Te+je,fe=Ce+vt+je;mt(T,M,q,fe)}}}function Re(Me,Ce,I){l.push(Me),l.push(Ce),l.push(I)}function ot(Me,Ce,I){It(Me),It(Ce),It(I);let vt=s.length/3,Te=L.generateTopUV(n,s,vt-3,vt-2,vt-1);Bt(Te[0]),Bt(Te[1]),Bt(Te[2])}function mt(Me,Ce,I,vt){It(Me),It(Ce),It(vt),It(Ce),It(I),It(vt);let Te=s.length/3,Ve=L.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Bt(Ve[0]),Bt(Ve[1]),Bt(Ve[3]),Bt(Ve[1]),Bt(Ve[2]),Bt(Ve[3])}function It(Me){s.push(l[Me*3+0]),s.push(l[Me*3+1]),s.push(l[Me*3+2])}function Bt(Me){r.push(Me.x),r.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sd[s.type]().fromJSON(s)),new i(n,e.options)}},Fv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new De(r,a),new De(o,l),new De(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],y=e[s*3+2],S=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new De(a,1-l),new De(u,1-m),new De(p,1-y),new De(S,1-g)]:[new De(o,1-l),new De(h,1-m),new De(f,1-y),new De(x,1-g)]}};function Nv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class i extends Un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],y=[],S=[],x=[];for(let g=0;g<h;g++){let L=g*p-a;for(let R=0;R<u;R++){let E=R*m-r;y.push(E,-L,0),S.push(0,0,1),x.push(R/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let L=0;L<o;L++){let R=L+u*g,E=L+u*(g+1),z=L+1+u*(g+1),U=L+1+u*g;f.push(R,E,U),f.push(E,z,U)}this.setIndex(f),this.setAttribute("position",new Bn(y,3)),this.setAttribute("normal",new Bn(S,3)),this.setAttribute("uv",new Bn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ml=class i extends Un{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new k,p=new k,f=[],y=[],S=[],x=[];for(let g=0;g<=n;g++){let L=[],R=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let z=0;z<=t;z++){let U=z/t;m.x=-e*Math.cos(s+U*r)*Math.sin(a+R*o),m.y=e*Math.cos(a+R*o),m.z=e*Math.sin(s+U*r)*Math.sin(a+R*o),y.push(m.x,m.y,m.z),p.copy(m).normalize(),S.push(p.x,p.y,p.z),x.push(U+E,1-R),L.push(u++)}h.push(L)}for(let g=0;g<n;g++)for(let L=0;L<t;L++){let R=h[g][L+1],E=h[g][L],z=h[g+1][L],U=h[g+1][L+1];(g!==0||a>0)&&f.push(R,E,U),(g!==n-1||l<Math.PI)&&f.push(E,z,U)}this.setIndex(f),this.setAttribute("position",new Bn(y,3)),this.setAttribute("normal",new Bn(S,3)),this.setAttribute("uv",new Bn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ou=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fa=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cu=class extends fa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jf:r=e,o=2*t-n;break;case ed:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jf:a=e,l=2*n-t;break;case ed:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),S=y*y,x=S*y,g=-p*x+2*p*S-p*y,L=(1+p)*x+(-1.5-2*p)*S+(-.5+p)*y+1,R=(-1-f)*x+(1.5+f)*S+.5*y,E=f*x-f*S;for(let z=0;z!==o;++z)r[z]=g*a[h+z]+L*a[u+z]+R*a[l+z]+E*a[m+z];return r}},uu=class extends fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},hu=class extends fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ds=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oc(t,this.TimeBufferType),this.values=Oc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oc(e.times,Array),values:Oc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bv(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let y=0;y!==n;++y){let S=t[m+y];if(S!==t[p+y]||S!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ds.prototype.TimeBufferType=Float32Array;ds.prototype.ValueBufferType=Float32Array;ds.prototype.DefaultInterpolation=Gc;var Nr=class extends ds{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=jo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends ds{};fu.prototype.ValueTypeName="color";var du=class extends ds{};du.prototype.ValueTypeName="number";var pu=class extends fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)oi.slerpFlat(r,0,a,u-o,a,u,l);return r}},Sl=class extends ds{InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends ds{constructor(e,t,n){super(e,t,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=jo;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends ds{};mu.prototype.ValueTypeName="vector";var od={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],y=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},b0=new gu,uo=class{constructor(e){this.manager=e!==void 0?e:b0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vu=class extends uo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=od.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=so("img");function l(){h(),od.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var wl=class extends uo{constructor(e){super(e)}load(e,t,n,s){let r=new Si,a=new vu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ho=class extends al{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xu=class extends Li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Im(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Im();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Im(){return performance.now()}var Id="\\[\\]\\.:\\/",Ov=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",zv="[^"+Id.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",Ld),Hv=/(WCOD+)?/.source.replace("WCOD",zv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),Wv=new RegExp("^"+kv+Hv+Vv+Gv+"$"),qv=["material","materials","bones","map"],ld=class{constructor(e,t,n){let s=n||Nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(e){let t=Wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nn.Composite=ld;Nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nn.prototype.GetterByBindingType=[Nn.prototype._getValue_direct,Nn.prototype._getValue_array,Nn.prototype._getValue_arrayElement,Nn.prototype._getValue_toArray];Nn.prototype.SetterByBindingTypeAndVersioning=[[Nn.prototype._setValue_direct,Nn.prototype._setValue_direct_setNeedsUpdate,Nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nn.prototype._setValue_array,Nn.prototype._setValue_array_setNeedsUpdate,Nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nn.prototype._setValue_arrayElement,Nn.prototype._setValue_arrayElement_setNeedsUpdate,Nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nn.prototype._setValue_fromArray,Nn.prototype._setValue_fromArray_setNeedsUpdate,Nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Lm=new Gn,El=class{constructor(e,t,n=0,s=1/0){this.ray=new ca(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lm),this}intersectObject(e,t=!0,n=[]){return cd(e,this,n,t),n.sort(Dm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cd(e[s],this,n,t);return n.sort(Dm),n}};function Dm(i,e){return i.distance-e.distance}function cd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cd(r[a],e,t,!0)}}function Dd(i,e,t,n){let s=Xv(n);switch(t){case _d:return i*e;case Md:return i*e;case bd:return i*e*2;case Sd:return i*e/s.components*s.byteLength;case zu:return i*e/s.components*s.byteLength;case wd:return i*e*2/s.components*s.byteLength;case ku:return i*e*2/s.components*s.byteLength;case yd:return i*e*3/s.components*s.byteLength;case Ji:return i*e*4/s.components*s.byteLength;case Hu:return i*e*4/s.components*s.byteLength;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gu:case qu:return Math.max(i,16)*Math.max(e,8)/4;case Vu:case Wu:return Math.max(i,8)*Math.max(e,8)/2;case Xu:case Zu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ju:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case ch:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ed:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xv(i){switch(i){case zs:case gd:return{byteLength:1,components:1};case po:case vd:case Ui:return{byteLength:2,components:1};case Bu:case Ou:return{byteLength:2,components:4};case kr:case Nu:case ps:return{byteLength:4,components:1};case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function X0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yv(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<m.length;f++){let y=m[p],S=m[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++p,m[p]=S)}m.length=p+1;for(let f=0,y=m.length;f<y;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$v=`#ifdef USE_ALPHAHASH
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
#endif`,Jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,Zx=`struct PhysicalMaterial {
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
}`,Yx=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,fy=`#define MATCAP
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
}`,dy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,xy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,My=`#define TOON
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
}`,by=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Kv,alphahash_pars_fragment:$v,alphamap_fragment:Jv,alphamap_pars_fragment:Qv,alphatest_fragment:jv,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ax,bsdfs:ox,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:dx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:vx,common:xx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:yx,displacementmap_pars_vertex:Mx,displacementmap_vertex:bx,emissivemap_fragment:Sx,emissivemap_pars_fragment:wx,colorspace_fragment:Ex,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Ux,fog_pars_fragment:Fx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Bx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:zx,lights_pars_begin:kx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:Zx,lights_fragment_begin:Yx,lights_fragment_maps:Kx,lights_fragment_end:$x,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:a_,morphinstance_vertex:o_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:u_,morphtarget_vertex:h_,normal_fragment_begin:f_,normal_fragment_maps:d_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:y_,iridescence_pars_fragment:M_,opaque_fragment:b_,packing:S_,premultiplied_alpha_fragment:w_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:U_,skinning_pars_vertex:F_,skinning_vertex:N_,skinnormal_vertex:B_,specularmap_fragment:O_,specularmap_pars_fragment:z_,tonemapping_fragment:k_,tonemapping_pars_fragment:H_,transmission_fragment:V_,transmission_pars_fragment:G_,uv_pars_fragment:W_,uv_pars_vertex:q_,uv_vertex:X_,worldpos_vertex:Z_,background_vert:Y_,background_frag:K_,backgroundCube_vert:$_,backgroundCube_frag:J_,cube_vert:Q_,cube_frag:j_,depth_vert:ey,depth_frag:ty,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:ay,linedashed_frag:oy,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:uy,meshlambert_frag:hy,meshmatcap_vert:fy,meshmatcap_frag:dy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:vy,meshphysical_vert:xy,meshphysical_frag:_y,meshtoon_vert:yy,meshtoon_frag:My,points_vert:by,points_frag:Sy,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ty,sprite_frag:Ay},Je={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ks={basic:{uniforms:Fi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Fi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Fi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Fi([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Fi([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Fi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Fi([Je.points,Je.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Fi([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Fi([Je.common,Je.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Fi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Fi([Je.sprite,Je.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Fi([Je.common,Je.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Fi([Je.lights,Je.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ks.physical={uniforms:Fi([ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var mh={r:0,b:0,g:0},_a=new fs,Ry=new Gn;function Cy(i,e,t,n,s,r,a){let o=new Wt(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function y(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function S(R){let E=!1,z=y(R);z===null?g(o,l):z&&z.isColor&&(g(z,1),E=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,E){let z=y(E);z&&(z.isCubeTexture||z.mapping===Tl)?(h===void 0&&(h=new bn(new ao(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:xa(ks.backgroundCube.uniforms),vertexShader:ks.backgroundCube.vertexShader,fragmentShader:ks.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,B,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_a.copy(E.backgroundRotation),_a.x*=-1,_a.y*=-1,_a.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(_a.y*=-1,_a.z*=-1),h.material.uniforms.envMap.value=z,h.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(_a)),h.material.toneMapped=cn.getTransfer(z.colorSpace)!==Tn,(m!==z||p!==z.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=z,p=z.version,f=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):z&&z.isTexture&&(u===void 0&&(u=new bn(new $i(2,2),new Yt({name:"BackgroundMaterial",uniforms:xa(ks.background.uniforms),vertexShader:ks.background.vertexShader,fragmentShader:ks.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=z,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=cn.getTransfer(z.colorSpace)!==Tn,z.matrixAutoUpdate===!0&&z.updateMatrix(),u.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||p!==z.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=z,p=z.version,f=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null))}function g(R,E){R.getRGB(mh,Cd(i)),n.buffers.color.setClear(mh.r,mh.g,mh.b,E,a)}function L(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(o,l)},render:S,addToRenderList:x,dispose:L}}function Py(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(w,P,me,ne,se){let _e=!1,G=m(ne,me,P);r!==G&&(r=G,u(r.object)),_e=f(w,ne,me,se),_e&&y(w,ne,me,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(_e||a)&&(a=!1,E(w,P,me,ne),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,P,me){let ne=me.wireframe===!0,se=n[w.id];se===void 0&&(se={},n[w.id]=se);let _e=se[P.id];_e===void 0&&(_e={},se[P.id]=_e);let G=_e[ne];return G===void 0&&(G=p(l()),_e[ne]=G),G}function p(w){let P=[],me=[],ne=[];for(let se=0;se<t;se++)P[se]=0,me[se]=0,ne[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:me,attributeDivisors:ne,object:w,attributes:{},index:null}}function f(w,P,me,ne){let se=r.attributes,_e=P.attributes,G=0,Ie=me.getAttributes();for(let te in Ie)if(Ie[te].location>=0){let He=se[te],lt=_e[te];if(lt===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),He===void 0||He.attribute!==lt||lt&&He.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==ne}function y(w,P,me,ne){let se={},_e=P.attributes,G=0,Ie=me.getAttributes();for(let te in Ie)if(Ie[te].location>=0){let He=_e[te];He===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(He=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(He=w.instanceColor));let lt={};lt.attribute=He,He&&He.data&&(lt.data=He.data),se[te]=lt,G++}r.attributes=se,r.attributesNum=G,r.index=ne}function S(){let w=r.newAttributes;for(let P=0,me=w.length;P<me;P++)w[P]=0}function x(w){g(w,0)}function g(w,P){let me=r.newAttributes,ne=r.enabledAttributes,se=r.attributeDivisors;me[w]=1,ne[w]===0&&(i.enableVertexAttribArray(w),ne[w]=1),se[w]!==P&&(i.vertexAttribDivisor(w,P),se[w]=P)}function L(){let w=r.newAttributes,P=r.enabledAttributes;for(let me=0,ne=P.length;me<ne;me++)P[me]!==w[me]&&(i.disableVertexAttribArray(me),P[me]=0)}function R(w,P,me,ne,se,_e,G){G===!0?i.vertexAttribIPointer(w,P,me,se,_e):i.vertexAttribPointer(w,P,me,ne,se,_e)}function E(w,P,me,ne){S();let se=ne.attributes,_e=me.getAttributes(),G=P.defaultAttributeValues;for(let Ie in _e){let te=_e[Ie];if(te.location>=0){let ke=se[Ie];if(ke===void 0&&(Ie==="instanceMatrix"&&w.instanceMatrix&&(ke=w.instanceMatrix),Ie==="instanceColor"&&w.instanceColor&&(ke=w.instanceColor)),ke!==void 0){let He=ke.normalized,lt=ke.itemSize,Vt=e.get(ke);if(Vt===void 0)continue;let mn=Vt.buffer,ge=Vt.type,Ne=Vt.bytesPerElement,dt=ge===i.INT||ge===i.UNSIGNED_INT||ke.gpuType===Nu;if(ke.isInterleavedBufferAttribute){let Re=ke.data,ot=Re.stride,mt=ke.offset;if(Re.isInstancedInterleavedBuffer){for(let It=0;It<te.locationSize;It++)g(te.location+It,Re.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let It=0;It<te.locationSize;It++)x(te.location+It);i.bindBuffer(i.ARRAY_BUFFER,mn);for(let It=0;It<te.locationSize;It++)R(te.location+It,lt/te.locationSize,ge,He,ot*Ne,(mt+lt/te.locationSize*It)*Ne,dt)}else{if(ke.isInstancedBufferAttribute){for(let Re=0;Re<te.locationSize;Re++)g(te.location+Re,ke.meshPerAttribute);w.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let Re=0;Re<te.locationSize;Re++)x(te.location+Re);i.bindBuffer(i.ARRAY_BUFFER,mn);for(let Re=0;Re<te.locationSize;Re++)R(te.location+Re,lt/te.locationSize,ge,He,lt*Ne,lt/te.locationSize*Re*Ne,dt)}}else if(G!==void 0){let He=G[Ie];if(He!==void 0)switch(He.length){case 2:i.vertexAttrib2fv(te.location,He);break;case 3:i.vertexAttrib3fv(te.location,He);break;case 4:i.vertexAttrib4fv(te.location,He);break;default:i.vertexAttrib1fv(te.location,He)}}}}L()}function z(){W();for(let w in n){let P=n[w];for(let me in P){let ne=P[me];for(let se in ne)h(ne[se].object),delete ne[se];delete P[me]}delete n[w]}}function U(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let me in P){let ne=P[me];for(let se in ne)h(ne[se].object),delete ne[se];delete P[me]}delete n[w.id]}function B(w){for(let P in n){let me=n[P];if(me[w.id]===void 0)continue;let ne=me[w.id];for(let se in ne)h(ne[se].object),delete ne[se];delete me[w.id]}}function W(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:x,disableUnusedAttributes:L}}function Iy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let y=0;y<m;y++)f+=h[y];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let y=0;for(let S=0;S<m;S++)y+=h[S]*p[S];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ly(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Ji&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let W=B===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==zs&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ps&&!W)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=y>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:z,maxSamples:U}}function Dy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hs,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let y=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{let L=r?0:n,R=L*4,E=g.clippingState||null;l.value=E,E=h(y,p,R,f);for(let z=0;z!==R;++z)E[z]=t[z];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,y){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=l.value,y!==!0||x===null){let g=f+S*4,L=p.matrixWorldInverse;o.getNormalMatrix(L),(x===null||x.length<g)&&(x=new Float32Array(g));for(let R=0,E=f;R!==S;++R,E+=4)a.copy(m[R]).applyMatrix4(L,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}function Uy(i){let e=new WeakMap;function t(a,o){return o===Du?a.mapping=pa:o===Uu&&(a.mapping=ma),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Du||o===Uu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Kc(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vo=4,S0=[.125,.215,.35,.446,.526,.582],ba=20,Ud=new ho,w0=new Wt,Fd=null,Nd=0,Bd=0,Od=!1,Ma=(1+Math.sqrt(5))/2,go=1/Ma,E0=[new k(-Ma,go,0),new k(Ma,go,0),new k(-go,0,Ma),new k(go,0,Ma),new k(0,Ma,-go),new k(0,Ma,go),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Fd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fd,Nd,Bd),this._renderer.xr.enabled=Od,e.scissorTest=!1,gh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pa||e.mapping===ma?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fd=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:as,minFilter:as,generateMipmaps:!1,type:Ui,format:Ji,colorSpace:la,depthBuffer:!1},s=T0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fy(r)),this._blurMaterial=Ny(r,e,t)}return s}_compileMaterial(e){let t=new bn(this._lodPlanes[0],e);this._renderer.compile(t,Ud)}_sceneToCubeUV(e,t,n,s){let o=new Li(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(w0),h.toneMapping=or,h.autoClear=!1;let f=new ua({name:"PMREM.Background",side:wi,depthWrite:!1,depthTest:!1}),y=new bn(new ao,f),S=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,S=!0):(f.color.copy(w0),S=!0);for(let g=0;g<6;g++){let L=g%3;L===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):L===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let R=this._cubeSize;gh(s,L*R,g>2?R:0,R,R),h.setRenderTarget(s),S&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pa||e.mapping===ma;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;gh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ud)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=E0[(s-r-1)%E0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new bn(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ba-1),S=r/y,x=isFinite(r)?1+Math.floor(h*S):ba;x>ba&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ba}`);let g=[],L=0;for(let B=0;B<ba;++B){let W=B/S,C=Math.exp(-W*W/2);g.push(C),B===0?L+=C:B<x&&(L+=2*C)}for(let B=0;B<g.length;B++)g[B]=g[B]/L;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:R}=this;p.dTheta.value=y,p.mipInt.value=R-n;let E=this._sizeLods[s],z=3*E*(s>R-vo?s-R+vo:0),U=4*(this._cubeSize-E);gh(t,z,U,3*E,2*E),l.setRenderTarget(t),l.render(m,Ud)}};function Fy(i){let e=[],t=[],n=[],s=i,r=i-vo+1+S0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-vo?l=S0[a-i+vo-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,y=6,S=3,x=2,g=1,L=new Float32Array(S*y*f),R=new Float32Array(x*y*f),E=new Float32Array(g*y*f);for(let U=0;U<f;U++){let B=U%3*2/3-1,W=U>2?0:-1,C=[B,W,0,B+2/3,W,0,B+2/3,W+1,0,B,W,0,B+2/3,W+1,0,B,W+1,0];L.set(C,S*y*U),R.set(p,x*y*U);let w=[U,U,U,U,U,U];E.set(w,g*y*U)}let z=new Un;z.setAttribute("position",new Pt(L,S)),z.setAttribute("uv",new Pt(R,x)),z.setAttribute("faceIndex",new Pt(E,g)),e.push(z),s>vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function T0(i,e,t){let n=new ai(i,e,t);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ny(i,e,t){let n=new Float32Array(ba),s=new k(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:ba,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function A0(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function R0(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Yd(){return`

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
	`}function By(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Du||l===Uu,h=l===pa||l===ma;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new xh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new xh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zy(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,y=m.attributes.position,S=0;if(f!==null){let L=f.array;S=f.version;for(let R=0,E=L.length;R<E;R+=3){let z=L[R+0],U=L[R+1],B=L[R+2];p.push(z,U,U,B,B,z)}}else if(y!==void 0){let L=y.array;S=y.version;for(let R=0,E=L.length/3-1;R<E;R+=3){let z=R+0,U=R+1,B=R+2;p.push(z,U,U,B,B,z)}}else return;let x=new(Rd(p)?rl:sl)(p,1);x.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function ky(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,p*a,y),t.update(f,n,y))}function h(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,y);let x=0;for(let g=0;g<y;g++)x+=f[g];t.update(x,n,1)}function m(p,f,y,S){if(y===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],S[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,S,0,y);let g=0;for(let L=0;L<y;L++)g+=f[L]*S[L];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vy(i,e,t){let n=new WeakMap,s=new Pn;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let C=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],R=0;f===!0&&(R=1),y===!0&&(R=2),S===!0&&(R=3);let E=o.attributes.position.count*R,z=1;E>e.maxTextureSize&&(z=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*z*4*m),B=new il(U,E,z,m);B.type=ps,B.needsUpdate=!0;let W=R*4;for(let w=0;w<m;w++){let P=x[w],me=g[w],ne=L[w],se=E*z*4*w;for(let _e=0;_e<P.count;_e++){let G=_e*W;f===!0&&(s.fromBufferAttribute(P,_e),U[se+G+0]=s.x,U[se+G+1]=s.y,U[se+G+2]=s.z,U[se+G+3]=0),y===!0&&(s.fromBufferAttribute(me,_e),U[se+G+4]=s.x,U[se+G+5]=s.y,U[se+G+6]=s.z,U[se+G+7]=0),S===!0&&(s.fromBufferAttribute(ne,_e),U[se+G+8]=s.x,U[se+G+9]=s.y,U[se+G+10]=s.z,U[se+G+11]=ne.itemSize===4?s.w:1)}}p={count:m,texture:B,size:new De(E,z)},n.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Gy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Z0=new Si,C0=new hl(1,1),Y0=new il,K0=new Zc,$0=new ol,P0=[],I0=[],L0=new Float32Array(16),D0=new Float32Array(9),U0=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=P0[s];if(r===void 0&&(r=new Float32Array(s),P0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yh(i,e){let t=I0[e];t===void 0&&(t=new Int32Array(e),I0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2fv(this.addr,e),mi(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pi(t,e))return;i.uniform3fv(this.addr,e),mi(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4fv(this.addr,e),mi(t,e)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mi(t,e)}else{if(pi(t,n))return;U0.set(n),i.uniformMatrix2fv(this.addr,!1,U0),mi(t,n)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mi(t,e)}else{if(pi(t,n))return;D0.set(n),i.uniformMatrix3fv(this.addr,!1,D0),mi(t,n)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mi(t,e)}else{if(pi(t,n))return;L0.set(n),i.uniformMatrix4fv(this.addr,!1,L0),mi(t,n)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2iv(this.addr,e),mi(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pi(t,e))return;i.uniform3iv(this.addr,e),mi(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4iv(this.addr,e),mi(t,e)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pi(t,e))return;i.uniform2uiv(this.addr,e),mi(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pi(t,e))return;i.uniform3uiv(this.addr,e),mi(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pi(t,e))return;i.uniform4uiv(this.addr,e),mi(t,e)}}function r1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(C0.compareFunction=Td,r=C0):r=Z0,t.setTexture2D(e||r,s)}function a1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||K0,s)}function o1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$0,s)}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y0,s)}function c1(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return Zy;case 35674:return Yy;case 35675:return Ky;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Qy;case 35668:case 35672:return jy;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}function u1(i,e){i.uniform1fv(this.addr,e)}function h1(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function f1(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function d1(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function p1(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m1(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g1(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v1(i,e){i.uniform1iv(this.addr,e)}function x1(i,e){i.uniform2iv(this.addr,e)}function _1(i,e){i.uniform3iv(this.addr,e)}function y1(i,e){i.uniform4iv(this.addr,e)}function M1(i,e){i.uniform1uiv(this.addr,e)}function b1(i,e){i.uniform2uiv(this.addr,e)}function S1(i,e){i.uniform3uiv(this.addr,e)}function w1(i,e){i.uniform4uiv(this.addr,e)}function E1(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Z0,r[a])}function T1(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||K0,r[a])}function A1(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$0,r[a])}function R1(i,e,t){let n=this.cache,s=e.length,r=yh(t,s);pi(n,r)||(i.uniform1iv(this.addr,r),mi(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Y0,r[a])}function C1(i){switch(i){case 5126:return u1;case 35664:return h1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}var kd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C1(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function F0(i,e){i.seq.push(e),i.map[e.id]=e}function P1(i,e,t){let n=i.name,s=n.length;for(zd.lastIndex=0;;){let r=zd.exec(n),a=zd.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){F0(t,u===void 0?new kd(o,i,e):new Hd(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Vd(o),F0(t,m)),t=m}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function N0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I1=37297,L1=0;function D1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var B0=new Kt;function U1(i){cn._getMatrix(B0,cn.workingColorSpace,i);let e=`mat3( ${B0.elements.map(t=>t.toFixed(4))} )`;switch(cn.getTransfer(i)){case el:return[e,"LinearTransferOETF"];case Tn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function O0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+D1(i.getShaderSource(e),a)}else return s}function F1(i,e){let t=U1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N1(i,e){let t;switch(e){case Ru:t="Linear";break;case Cu:t="Reinhard";break;case Pu:t="Cineon";break;case Iu:t="ACESFilmic";break;case Lu:t="AgX";break;case fo:t="Neutral";break;case t0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vh=new k;function B1(){cn.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),e=vh.y.toFixed(4),t=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function z1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dl(i){return i!==""}function z0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function k0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(i){return i.replace(H1,G1)}var V1=new Map;function G1(i,e){let t=jt[e];if(t===void 0){let n=V1.get(e);if(n!==void 0)t=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gd(t)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(i){return i.replace(W1,q1)}function q1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function X1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Os&&(e="SHADOWMAP_TYPE_VSM"),e}function Z1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pa:case ma:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ma&&(e="ENVMAP_MODE_REFRACTION"),e}function K1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pd:e="ENVMAP_BLENDING_MULTIPLY";break;case jm:e="ENVMAP_BLENDING_MIX";break;case e0:e="ENVMAP_BLENDING_ADD";break}return e}function $1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X1(t),u=Z1(t),h=Y1(t),m=K1(t),p=$1(t),f=O1(t),y=z1(r),S=s.createProgram(),x,g,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Dl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Dl).join(`
`),g.length>0&&(g+=`
`)):(x=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),g=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?jt.tonemapping_pars_fragment:"",t.toneMapping!==or?N1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),a=Gd(a),a=z0(a,t),a=k0(a,t),o=Gd(o),o=z0(o,t),o=k0(o,t),a=H0(a),o=H0(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=L+x+a,E=L+g+o,z=N0(s,s.VERTEX_SHADER,R),U=N0(s,s.FRAGMENT_SHADER,E);s.attachShader(S,z),s.attachShader(S,U),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function B(P){if(i.debug.checkShaderErrors){let me=s.getProgramInfoLog(S).trim(),ne=s.getShaderInfoLog(z).trim(),se=s.getShaderInfoLog(U).trim(),_e=!0,G=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(_e=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,z,U);else{let Ie=O0(s,z,"vertex"),te=O0(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+me+`
`+Ie+`
`+te)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(ne===""||se==="")&&(G=!1);G&&(P.diagnostics={runnable:_e,programLog:me,vertexShader:{log:ne,prefix:x},fragmentShader:{log:se,prefix:g}})}s.deleteShader(z),s.deleteShader(U),W=new xo(s,S),C=k1(s,S)}let W;this.getUniforms=function(){return W===void 0&&B(this),W};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,I1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=z,this.fragmentShader=U,this}var Q1=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qd(e),t.set(e,n)),n}},qd=class{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}};function j1(i,e,t,n,s,r,a){let o=new ro,l=new Wd,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(C){return u.add(C),C===0?"uv":`uv${C}`}function x(C,w,P,me,ne){let se=me.fog,_e=ne.geometry,G=C.isMeshStandardMaterial?me.environment:null,Ie=(C.isMeshStandardMaterial?t:e).get(C.envMap||G),te=Ie&&Ie.mapping===Tl?Ie.image.height:null,ke=y[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let He=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,lt=He!==void 0?He.length:0,Vt=0;_e.morphAttributes.position!==void 0&&(Vt=1),_e.morphAttributes.normal!==void 0&&(Vt=2),_e.morphAttributes.color!==void 0&&(Vt=3);let mn,ge,Ne,dt;if(ke){let gn=ks[ke];mn=gn.vertexShader,ge=gn.fragmentShader}else mn=C.vertexShader,ge=C.fragmentShader,l.update(C),Ne=l.getVertexShaderID(C),dt=l.getFragmentShaderID(C);let Re=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),mt=ne.isInstancedMesh===!0,It=ne.isBatchedMesh===!0,Bt=!!C.map,Me=!!C.matcap,Ce=!!Ie,I=!!C.aoMap,vt=!!C.lightMap,Te=!!C.bumpMap,Ve=!!C.normalMap,Ue=!!C.displacementMap,Lt=!!C.emissiveMap,je=!!C.metalnessMap,T=!!C.roughnessMap,M=C.anisotropy>0,q=C.clearcoat>0,fe=C.dispersion>0,we=C.iridescence>0,de=C.sheen>0,ht=C.transmission>0,ze=M&&!!C.anisotropyMap,at=q&&!!C.clearcoatMap,Jt=q&&!!C.clearcoatNormalMap,Ee=q&&!!C.clearcoatRoughnessMap,qe=we&&!!C.iridescenceMap,Ge=we&&!!C.iridescenceThicknessMap,Tt=de&&!!C.sheenColorMap,nt=de&&!!C.sheenRoughnessMap,sn=!!C.specularMap,Xt=!!C.specularColorMap,In=!!C.specularIntensityMap,N=ht&&!!C.transmissionMap,Xe=ht&&!!C.thicknessMap,ae=!!C.gradientMap,xe=!!C.alphaMap,Ze=C.alphaTest>0,Ye=!!C.alphaHash,zt=!!C.extensions,Dn=or;C.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Dn=i.toneMapping);let ni={shaderID:ke,shaderType:C.type,shaderName:C.name,vertexShader:mn,fragmentShader:ge,defines:C.defines,customVertexShaderID:Ne,customFragmentShaderID:dt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:It,batchingColor:It&&ne._colorsTexture!==null,instancing:mt,instancingColor:mt&&ne.instanceColor!==null,instancingMorph:mt&&ne.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:la,alphaToCoverage:!!C.alphaToCoverage,map:Bt,matcap:Me,envMap:Ce,envMapMode:Ce&&Ie.mapping,envMapCubeUVHeight:te,aoMap:I,lightMap:vt,bumpMap:Te,normalMap:Ve,displacementMap:p&&Ue,emissiveMap:Lt,normalMapObjectSpace:Ve&&C.normalMapType===a0,normalMapTangentSpace:Ve&&C.normalMapType===r0,metalnessMap:je,roughnessMap:T,anisotropy:M,anisotropyMap:ze,clearcoat:q,clearcoatMap:at,clearcoatNormalMap:Jt,clearcoatRoughnessMap:Ee,dispersion:fe,iridescence:we,iridescenceMap:qe,iridescenceThicknessMap:Ge,sheen:de,sheenColorMap:Tt,sheenRoughnessMap:nt,specularMap:sn,specularColorMap:Xt,specularIntensityMap:In,transmission:ht,transmissionMap:N,thicknessMap:Xe,gradientMap:ae,opaque:C.transparent===!1&&C.blending===ra&&C.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ze,alphaHash:Ye,combine:C.combine,mapUv:Bt&&S(C.map.channel),aoMapUv:I&&S(C.aoMap.channel),lightMapUv:vt&&S(C.lightMap.channel),bumpMapUv:Te&&S(C.bumpMap.channel),normalMapUv:Ve&&S(C.normalMap.channel),displacementMapUv:Ue&&S(C.displacementMap.channel),emissiveMapUv:Lt&&S(C.emissiveMap.channel),metalnessMapUv:je&&S(C.metalnessMap.channel),roughnessMapUv:T&&S(C.roughnessMap.channel),anisotropyMapUv:ze&&S(C.anisotropyMap.channel),clearcoatMapUv:at&&S(C.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&S(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&S(C.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&S(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&S(C.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&S(C.sheenColorMap.channel),sheenRoughnessMapUv:nt&&S(C.sheenRoughnessMap.channel),specularMapUv:sn&&S(C.specularMap.channel),specularColorMapUv:Xt&&S(C.specularColorMap.channel),specularIntensityMapUv:In&&S(C.specularIntensityMap.channel),transmissionMapUv:N&&S(C.transmissionMap.channel),thicknessMapUv:Xe&&S(C.thicknessMap.channel),alphaMapUv:xe&&S(C.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(Ve||M),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!_e.attributes.uv&&(Bt||xe),fog:!!se,useFog:C.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ot,skinning:ne.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Vt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dn,decodeVideoTexture:Bt&&C.map.isVideoTexture===!0&&cn.getTransfer(C.map.colorSpace)===Tn,decodeVideoTextureEmissive:Lt&&C.emissiveMap.isVideoTexture===!0&&cn.getTransfer(C.emissiveMap.colorSpace)===Tn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===di,flipSided:C.side===wi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:zt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&C.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ni.vertexUv1s=u.has(1),ni.vertexUv2s=u.has(2),ni.vertexUv3s=u.has(3),u.clear(),ni}function g(C){let w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(let P in C.defines)w.push(P),w.push(C.defines[P]);return C.isRawShaderMaterial===!1&&(L(w,C),R(w,C),w.push(i.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function L(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function R(C,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),C.push(o.mask)}function E(C){let w=y[C.type],P;if(w){let me=ks[w];P=cr.clone(me.uniforms)}else P=C.uniforms;return P}function z(C,w){let P;for(let me=0,ne=h.length;me<ne;me++){let se=h[me];if(se.cacheKey===w){P=se,++P.usedTimes;break}}return P===void 0&&(P=new J1(i,w,C,r),h.push(P)),P}function U(C){if(--C.usedTimes===0){let w=h.indexOf(C);h[w]=h[h.length-1],h.pop(),C.destroy()}}function B(C){l.remove(C)}function W(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:z,releaseProgram:U,releaseShaderCache:B,programs:h,dispose:W}}function eM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function G0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function W0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,y,S,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:y,renderOrder:m.renderOrder,z:S,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=S,g.group=x),e++,g}function o(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||tM),n.length>1&&n.sort(p||G0),s.length>1&&s.sort(p||G0)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function nM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new W0,i.set(n,[a])):s>=r.length?(a=new W0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Wt};break;case"SpotLight":t={position:new k,direction:new k,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":t={color:new Wt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function sM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rM=0;function aM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oM(i){let e=new iM,t=sM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new k);let s=new k,r=new Gn,a=new Gn;function o(u){let h=0,m=0,p=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,y=0,S=0,x=0,g=0,L=0,R=0,E=0,z=0,U=0,B=0;u.sort(aM);for(let C=0,w=u.length;C<w;C++){let P=u[C],me=P.color,ne=P.intensity,se=P.distance,_e=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=me.r*ne,m+=me.g*ne,p+=me.b*ne;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],ne);B++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Ie=P.shadow,te=t.get(P);te.shadowIntensity=Ie.intensity,te.shadowBias=Ie.bias,te.shadowNormalBias=Ie.normalBias,te.shadowRadius=Ie.radius,te.shadowMapSize=Ie.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=_e,n.directionalShadowMatrix[f]=P.shadow.matrix,L++}n.directional[f]=G,f++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(me).multiplyScalar(ne),G.distance=se,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[S]=G;let Ie=P.shadow;if(P.map&&(n.spotLightMap[z]=P.map,z++,Ie.updateMatrices(P),P.castShadow&&U++),n.spotLightMatrix[S]=Ie.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Ie.intensity,te.shadowBias=Ie.bias,te.shadowNormalBias=Ie.normalBias,te.shadowRadius=Ie.radius,te.shadowMapSize=Ie.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=_e,E++}S++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(me).multiplyScalar(ne),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=G,x++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Ie=P.shadow,te=t.get(P);te.shadowIntensity=Ie.intensity,te.shadowBias=Ie.bias,te.shadowNormalBias=Ie.normalBias,te.shadowRadius=Ie.radius,te.shadowMapSize=Ie.mapSize,te.shadowCameraNear=Ie.camera.near,te.shadowCameraFar=Ie.camera.far,n.pointShadow[y]=te,n.pointShadowMap[y]=_e,n.pointShadowMatrix[y]=P.shadow.matrix,R++}n.point[y]=G,y++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(ne),G.groundColor.copy(P.groundColor).multiplyScalar(ne),n.hemi[g]=G,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let W=n.hash;(W.directionalLength!==f||W.pointLength!==y||W.spotLength!==S||W.rectAreaLength!==x||W.hemiLength!==g||W.numDirectionalShadows!==L||W.numPointShadows!==R||W.numSpotShadows!==E||W.numSpotMaps!==z||W.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=x,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+z-U,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,W.directionalLength=f,W.pointLength=y,W.spotLength=S,W.rectAreaLength=x,W.hemiLength=g,W.numDirectionalShadows=L,W.numPointShadows=R,W.numSpotShadows=E,W.numSpotMaps=z,W.numLightProbes=B,n.version=rM++)}function l(u,h){let m=0,p=0,f=0,y=0,S=0,x=h.matrixWorldInverse;for(let g=0,L=u.length;g<L;g++){let R=u[g];if(R.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(R.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(R.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(R.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),p++}else if(R.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(x),S++}}}return{setup:o,setupView:l,state:n}}function q0(i){let e=new oM(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new q0(i),e.set(s,[o])):r>=a.length?(o=new q0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`;function hM(i,e,t){let n=new cl,s=new De,r=new De,a=new Pn,o=new ou({depthPacking:s0}),l=new lu,u={},h=t.maxTextureSize,m={[ws]:wi,[wi]:ws,[di]:di},p=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:cM,fragmentShader:uM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let y=new Un;y.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new bn(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let g=this.type;this.render=function(U,B,W){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;let C=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),me=i.state;me.setBlending(Es),me.buffers.color.setClear(1,1,1,1),me.buffers.depth.setTest(!0),me.setScissorTest(!1);let ne=g!==Os&&this.type===Os,se=g===Os&&this.type!==Os;for(let _e=0,G=U.length;_e<G;_e++){let Ie=U[_e],te=Ie.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",Ie,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ke=te.getFrameExtents();if(s.multiply(ke),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ke.x),s.x=r.x*ke.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ke.y),s.y=r.y*ke.y,te.mapSize.y=r.y)),te.map===null||ne===!0||se===!0){let lt=this.type!==Os?{minFilter:Di,magFilter:Di}:{};te.map!==null&&te.map.dispose(),te.map=new ai(s.x,s.y,lt),te.map.texture.name=Ie.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let He=te.getViewportCount();for(let lt=0;lt<He;lt++){let Vt=te.getViewport(lt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),me.viewport(a),te.updateMatrices(Ie,lt),n=te.getFrustum(),E(B,W,te.camera,Ie,this.type)}te.isPointLightShadow!==!0&&this.type===Os&&L(te,W),te.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(C,w,P)};function L(U,B){let W=e.update(S);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ai(s.x,s.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,W,p,S,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,W,f,S,null)}function R(U,B,W,C){let w=null,P=W.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(P!==void 0)w=P;else if(w=W.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let me=w.uuid,ne=B.uuid,se=u[me];se===void 0&&(se={},u[me]=se);let _e=se[ne];_e===void 0&&(_e=w.clone(),se[ne]=_e,B.addEventListener("dispose",z)),w=_e}if(w.visible=B.visible,w.wireframe=B.wireframe,C===Os?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:m[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let me=i.properties.get(w);me.light=W}return w}function E(U,B,W,C,w){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===Os)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,U.matrixWorld);let ne=e.update(U),se=U.material;if(Array.isArray(se)){let _e=ne.groups;for(let G=0,Ie=_e.length;G<Ie;G++){let te=_e[G],ke=se[te.materialIndex];if(ke&&ke.visible){let He=R(U,ke,C,w);U.onBeforeShadow(i,U,B,W,ne,He,te),i.renderBufferDirect(W,null,ne,He,U,te),U.onAfterShadow(i,U,B,W,ne,He,te)}}}else if(se.visible){let _e=R(U,se,C,w);U.onBeforeShadow(i,U,B,W,ne,_e,null),i.renderBufferDirect(W,null,ne,_e,U,null),U.onAfterShadow(i,U,B,W,ne,_e,null)}}let me=U.children;for(let ne=0,se=me.length;ne<se;ne++)E(me[ne],B,W,C,w)}function z(U){U.target.removeEventListener("dispose",z);for(let W in u){let C=u[W],w=U.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}var fM={[Mu]:bu,[Su]:Tu,[wu]:Au,[aa]:Eu,[bu]:Mu,[Tu]:Su,[Au]:wu,[Eu]:aa};function dM(i,e){function t(){let N=!1,Xe=new Pn,ae=null,xe=new Pn(0,0,0,0);return{setMask:function(Ze){ae!==Ze&&!N&&(i.colorMask(Ze,Ze,Ze,Ze),ae=Ze)},setLocked:function(Ze){N=Ze},setClear:function(Ze,Ye,zt,Dn,ni){ni===!0&&(Ze*=Dn,Ye*=Dn,zt*=Dn),Xe.set(Ze,Ye,zt,Dn),xe.equals(Xe)===!1&&(i.clearColor(Ze,Ye,zt,Dn),xe.copy(Xe))},reset:function(){N=!1,ae=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,Xe=!1,ae=null,xe=null,Ze=null;return{setReversed:function(Ye){if(Xe!==Ye){let zt=e.get("EXT_clip_control");Xe?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Dn=Ze;Ze=null,this.setClear(Dn)}Xe=Ye},getReversed:function(){return Xe},setTest:function(Ye){Ye?Re(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ye){ae!==Ye&&!N&&(i.depthMask(Ye),ae=Ye)},setFunc:function(Ye){if(Xe&&(Ye=fM[Ye]),xe!==Ye){switch(Ye){case Mu:i.depthFunc(i.NEVER);break;case bu:i.depthFunc(i.ALWAYS);break;case Su:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case wu:i.depthFunc(i.EQUAL);break;case Eu:i.depthFunc(i.GEQUAL);break;case Tu:i.depthFunc(i.GREATER);break;case Au:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ye}},setLocked:function(Ye){N=Ye},setClear:function(Ye){Ze!==Ye&&(Xe&&(Ye=1-Ye),i.clearDepth(Ye),Ze=Ye)},reset:function(){N=!1,ae=null,xe=null,Ze=null,Xe=!1}}}function s(){let N=!1,Xe=null,ae=null,xe=null,Ze=null,Ye=null,zt=null,Dn=null,ni=null;return{setTest:function(gn){N||(gn?Re(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(gn){Xe!==gn&&!N&&(i.stencilMask(gn),Xe=gn)},setFunc:function(gn,Ni,Qi){(ae!==gn||xe!==Ni||Ze!==Qi)&&(i.stencilFunc(gn,Ni,Qi),ae=gn,xe=Ni,Ze=Qi)},setOp:function(gn,Ni,Qi){(Ye!==gn||zt!==Ni||Dn!==Qi)&&(i.stencilOp(gn,Ni,Qi),Ye=gn,zt=Ni,Dn=Qi)},setLocked:function(gn){N=gn},setClear:function(gn){ni!==gn&&(i.clearStencil(gn),ni=gn)},reset:function(){N=!1,Xe=null,ae=null,xe=null,Ze=null,Ye=null,zt=null,Dn=null,ni=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,L=null,R=null,E=null,z=null,U=null,B=new Wt(0,0,0),W=0,C=!1,w=null,P=null,me=null,ne=null,se=null,_e=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Ie=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(Ie=parseFloat(/^WebGL (\d)/.exec(te)[1]),G=Ie>=1):te.indexOf("OpenGL ES")!==-1&&(Ie=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),G=Ie>=2);let ke=null,He={},lt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),mn=new Pn().fromArray(lt),ge=new Pn().fromArray(Vt);function Ne(N,Xe,ae,xe){let Ze=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(N,Ye),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<ae;zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Xe,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ze):i.texImage2D(Xe+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ze);return Ye}let dt={};dt[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(aa),Te(!1),Ve(ud),Re(i.CULL_FACE),I(Es);function Re(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function mt(N,Xe){return m[N]!==Xe?(i.bindFramebuffer(N,Xe),m[N]=Xe,N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Xe),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Xe),!0):!1}function It(N,Xe){let ae=f,xe=!1;if(N){ae=p.get(Xe),ae===void 0&&(ae=[],p.set(Xe,ae));let Ze=N.textures;if(ae.length!==Ze.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,zt=Ze.length;Ye<zt;Ye++)ae[Ye]=i.COLOR_ATTACHMENT0+Ye;ae.length=Ze.length,xe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ae)}function Bt(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Me={[Lr]:i.FUNC_ADD,[Bm]:i.FUNC_SUBTRACT,[Om]:i.FUNC_REVERSE_SUBTRACT};Me[zm]=i.MIN,Me[km]=i.MAX;let Ce={[Hm]:i.ZERO,[yu]:i.ONE,[Vm]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Ym]:i.SRC_ALPHA_SATURATE,[Xm]:i.DST_COLOR,[Wm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Zm]:i.ONE_MINUS_DST_COLOR,[qm]:i.ONE_MINUS_DST_ALPHA,[Km]:i.CONSTANT_COLOR,[$m]:i.ONE_MINUS_CONSTANT_COLOR,[Jm]:i.CONSTANT_ALPHA,[Qm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,Xe,ae,xe,Ze,Ye,zt,Dn,ni,gn){if(N===Es){S===!0&&(ot(i.BLEND),S=!1);return}if(S===!1&&(Re(i.BLEND),S=!0),N!==_u){if(N!==x||gn!==C){if((g!==Lr||E!==Lr)&&(i.blendEquation(i.FUNC_ADD),g=Lr,E=Lr),gn)switch(N){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFunc(i.ONE,i.ONE);break;case fd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}L=null,R=null,z=null,U=null,B.set(0,0,0),W=0,x=N,C=gn}return}Ze=Ze||Xe,Ye=Ye||ae,zt=zt||xe,(Xe!==g||Ze!==E)&&(i.blendEquationSeparate(Me[Xe],Me[Ze]),g=Xe,E=Ze),(ae!==L||xe!==R||Ye!==z||zt!==U)&&(i.blendFuncSeparate(Ce[ae],Ce[xe],Ce[Ye],Ce[zt]),L=ae,R=xe,z=Ye,U=zt),(Dn.equals(B)===!1||ni!==W)&&(i.blendColor(Dn.r,Dn.g,Dn.b,ni),B.copy(Dn),W=ni),x=N,C=!1}function vt(N,Xe){N.side===di?ot(i.CULL_FACE):Re(i.CULL_FACE);let ae=N.side===wi;Xe&&(ae=!ae),Te(ae),N.blending===ra&&N.transparent===!1?I(Es):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){w!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),w=N)}function Ve(N){N!==Um?(Re(i.CULL_FACE),N!==P&&(N===ud?i.cullFace(i.BACK):N===Fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),P=N}function Ue(N){N!==me&&(G&&i.lineWidth(N),me=N)}function Lt(N,Xe,ae){N?(Re(i.POLYGON_OFFSET_FILL),(ne!==Xe||se!==ae)&&(i.polygonOffset(Xe,ae),ne=Xe,se=ae)):ot(i.POLYGON_OFFSET_FILL)}function je(N){N?Re(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+_e-1),ke!==N&&(i.activeTexture(N),ke=N)}function M(N,Xe,ae){ae===void 0&&(ke===null?ae=i.TEXTURE0+_e-1:ae=ke);let xe=He[ae];xe===void 0&&(xe={type:void 0,texture:void 0},He[ae]=xe),(xe.type!==N||xe.texture!==Xe)&&(ke!==ae&&(i.activeTexture(ae),ke=ae),i.bindTexture(N,Xe||dt[N]),xe.type=N,xe.texture=Xe)}function q(){let N=He[ke];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qe(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(N){mn.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),mn.copy(N))}function nt(N){ge.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function sn(N,Xe){let ae=u.get(Xe);ae===void 0&&(ae=new WeakMap,u.set(Xe,ae));let xe=ae.get(N);xe===void 0&&(xe=i.getUniformBlockIndex(Xe,N.name),ae.set(N,xe))}function Xt(N,Xe){let xe=u.get(Xe).get(N);l.get(Xe)!==xe&&(i.uniformBlockBinding(Xe,xe,N.__bindingPointIndex),l.set(Xe,xe))}function In(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ke=null,He={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,L=null,R=null,E=null,z=null,U=null,B=new Wt(0,0,0),W=0,C=!1,w=null,P=null,me=null,ne=null,se=null,mn.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:ot,bindFramebuffer:mt,drawBuffers:It,useProgram:Bt,setBlending:I,setMaterial:vt,setFlipSided:Te,setCullFace:Ve,setLineWidth:Ue,setPolygonOffset:Lt,setScissorTest:je,activeTexture:T,bindTexture:M,unbindTexture:q,compressedTexImage2D:fe,compressedTexImage3D:we,texImage2D:qe,texImage3D:Ge,updateUBOMapping:sn,uniformBlockBinding:Xt,texStorage2D:Jt,texStorage3D:Ee,texSubImage2D:de,texSubImage3D:ht,compressedTexSubImage2D:ze,compressedTexSubImage3D:at,scissor:Tt,viewport:nt,reset:In}}function pM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new De,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(T,M){return f?new OffscreenCanvas(T,M):so("canvas")}function S(T,M,q){let fe=1,we=je(T);if((we.width>q||we.height>q)&&(fe=q/Math.max(we.width,we.height)),fe<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(fe*we.width),ht=Math.floor(fe*we.height);m===void 0&&(m=y(de,ht));let ze=M?y(de,ht):m;return ze.width=de,ze.height=ht,ze.getContext("2d").drawImage(T,0,0,de,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+de+"x"+ht+")."),ze}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),T;return T}function x(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function L(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,M,q,fe,we=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let de=M;if(M===i.RED&&(q===i.FLOAT&&(de=i.R32F),q===i.HALF_FLOAT&&(de=i.R16F),q===i.UNSIGNED_BYTE&&(de=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(de=i.R8UI),q===i.UNSIGNED_SHORT&&(de=i.R16UI),q===i.UNSIGNED_INT&&(de=i.R32UI),q===i.BYTE&&(de=i.R8I),q===i.SHORT&&(de=i.R16I),q===i.INT&&(de=i.R32I)),M===i.RG&&(q===i.FLOAT&&(de=i.RG32F),q===i.HALF_FLOAT&&(de=i.RG16F),q===i.UNSIGNED_BYTE&&(de=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(de=i.RG8UI),q===i.UNSIGNED_SHORT&&(de=i.RG16UI),q===i.UNSIGNED_INT&&(de=i.RG32UI),q===i.BYTE&&(de=i.RG8I),q===i.SHORT&&(de=i.RG16I),q===i.INT&&(de=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(de=i.RGB8UI),q===i.UNSIGNED_SHORT&&(de=i.RGB16UI),q===i.UNSIGNED_INT&&(de=i.RGB32UI),q===i.BYTE&&(de=i.RGB8I),q===i.SHORT&&(de=i.RGB16I),q===i.INT&&(de=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),q===i.UNSIGNED_INT&&(de=i.RGBA32UI),q===i.BYTE&&(de=i.RGBA8I),q===i.SHORT&&(de=i.RGBA16I),q===i.INT&&(de=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),M===i.RGBA){let ht=we?el:cn.getTransfer(fe);q===i.FLOAT&&(de=i.RGBA32F),q===i.HALF_FLOAT&&(de=i.RGBA16F),q===i.UNSIGNED_BYTE&&(de=ht===Tn?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function E(T,M){let q;return T?M===null||M===kr||M===ga?q=i.DEPTH24_STENCIL8:M===ps?q=i.DEPTH32F_STENCIL8:M===po&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===kr||M===ga?q=i.DEPTH_COMPONENT24:M===ps?q=i.DEPTH_COMPONENT32F:M===po&&(q=i.DEPTH_COMPONENT16),q}function z(T,M){return x(T)===!0||T.isFramebufferTexture&&T.minFilter!==Di&&T.minFilter!==as?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function U(T){let M=T.target;M.removeEventListener("dispose",U),W(M),M.isVideoTexture&&h.delete(M)}function B(T){let M=T.target;M.removeEventListener("dispose",B),w(M)}function W(T){let M=n.get(T);if(M.__webglInit===void 0)return;let q=T.source,fe=p.get(q);if(fe){let we=fe[M.__cacheKey];we.usedTimes--,we.usedTimes===0&&C(T),Object.keys(fe).length===0&&p.delete(q)}n.remove(T)}function C(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let q=T.source,fe=p.get(q);delete fe[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(M.__webglFramebuffer[fe]))for(let we=0;we<M.__webglFramebuffer[fe].length;we++)i.deleteFramebuffer(M.__webglFramebuffer[fe][we]);else i.deleteFramebuffer(M.__webglFramebuffer[fe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[fe])}else{if(Array.isArray(M.__webglFramebuffer))for(let fe=0;fe<M.__webglFramebuffer.length;fe++)i.deleteFramebuffer(M.__webglFramebuffer[fe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let fe=0;fe<M.__webglColorRenderbuffer.length;fe++)M.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[fe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=T.textures;for(let fe=0,we=q.length;fe<we;fe++){let de=n.get(q[fe]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(q[fe])}n.remove(T)}let P=0;function me(){P=0}function ne(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function se(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function _e(T,M){let q=n.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){let fe=T.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(q,T,M);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function G(T,M){let q=n.get(T);if(T.version>0&&q.__version!==T.version){ge(q,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function Ie(T,M){let q=n.get(T);if(T.version>0&&q.__version!==T.version){ge(q,T,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function te(T,M){let q=n.get(T);if(T.version>0&&q.__version!==T.version){Ne(q,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let ke={[Hc]:i.REPEAT,[Ir]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},He={[Di]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[Al]:i.NEAREST_MIPMAP_LINEAR,[as]:i.LINEAR,[Fu]:i.LINEAR_MIPMAP_NEAREST,[zr]:i.LINEAR_MIPMAP_LINEAR},lt={[o0]:i.NEVER,[d0]:i.ALWAYS,[l0]:i.LESS,[Td]:i.LEQUAL,[c0]:i.EQUAL,[f0]:i.GEQUAL,[u0]:i.GREATER,[h0]:i.NOTEQUAL};function Vt(T,M){if(M.type===ps&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===as||M.magFilter===Fu||M.magFilter===Al||M.magFilter===zr||M.minFilter===as||M.minFilter===Fu||M.minFilter===Al||M.minFilter===zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ke[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,He[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,He[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Di||M.minFilter!==Al&&M.minFilter!==zr||M.type===ps&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function mn(T,M){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",U));let fe=M.source,we=p.get(fe);we===void 0&&(we={},p.set(fe,we));let de=se(M);if(de!==T.__cacheKey){we[de]===void 0&&(we[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),we[de].usedTimes++;let ht=we[T.__cacheKey];ht!==void 0&&(we[T.__cacheKey].usedTimes--,ht.usedTimes===0&&C(M)),T.__cacheKey=de,T.__webglTexture=we[de].texture}return q}function ge(T,M,q){let fe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(fe=i.TEXTURE_3D);let we=mn(T,M),de=M.source;t.bindTexture(fe,T.__webglTexture,i.TEXTURE0+q);let ht=n.get(de);if(de.version!==ht.__version||we===!0){t.activeTexture(i.TEXTURE0+q);let ze=cn.getPrimaries(cn.workingColorSpace),at=M.colorSpace===lr?null:cn.getPrimaries(M.colorSpace),Jt=M.colorSpace===lr||ze===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let Ee=S(M.image,!1,s.maxTextureSize);Ee=Lt(M,Ee);let qe=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),Tt=R(M.internalFormat,qe,Ge,M.colorSpace,M.isVideoTexture);Vt(fe,M);let nt,sn=M.mipmaps,Xt=M.isVideoTexture!==!0,In=ht.__version===void 0||we===!0,N=de.dataReady,Xe=z(M,Ee);if(M.isDepthTexture)Tt=E(M.format===oa,M.type),In&&(Xt?t.texStorage2D(i.TEXTURE_2D,1,Tt,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,Tt,Ee.width,Ee.height,0,qe,Ge,null));else if(M.isDataTexture)if(sn.length>0){Xt&&In&&t.texStorage2D(i.TEXTURE_2D,Xe,Tt,sn[0].width,sn[0].height);for(let ae=0,xe=sn.length;ae<xe;ae++)nt=sn[ae],Xt?N&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,nt.width,nt.height,qe,Ge,nt.data):t.texImage2D(i.TEXTURE_2D,ae,Tt,nt.width,nt.height,0,qe,Ge,nt.data);M.generateMipmaps=!1}else Xt?(In&&t.texStorage2D(i.TEXTURE_2D,Xe,Tt,Ee.width,Ee.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,qe,Ge,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,Tt,Ee.width,Ee.height,0,qe,Ge,Ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xt&&In&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Tt,sn[0].width,sn[0].height,Ee.depth);for(let ae=0,xe=sn.length;ae<xe;ae++)if(nt=sn[ae],M.format!==Ji)if(qe!==null)if(Xt){if(N)if(M.layerUpdates.size>0){let Ze=Dd(nt.width,nt.height,M.format,M.type);for(let Ye of M.layerUpdates){let zt=nt.data.subarray(Ye*Ze/nt.data.BYTES_PER_ELEMENT,(Ye+1)*Ze/nt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ye,nt.width,nt.height,1,qe,zt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,nt.width,nt.height,Ee.depth,qe,nt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Tt,nt.width,nt.height,Ee.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,nt.width,nt.height,Ee.depth,qe,Ge,nt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Tt,nt.width,nt.height,Ee.depth,0,qe,Ge,nt.data)}else{Xt&&In&&t.texStorage2D(i.TEXTURE_2D,Xe,Tt,sn[0].width,sn[0].height);for(let ae=0,xe=sn.length;ae<xe;ae++)nt=sn[ae],M.format!==Ji?qe!==null?Xt?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,nt.width,nt.height,qe,nt.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Tt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?N&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,nt.width,nt.height,qe,Ge,nt.data):t.texImage2D(i.TEXTURE_2D,ae,Tt,nt.width,nt.height,0,qe,Ge,nt.data)}else if(M.isDataArrayTexture)if(Xt){if(In&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Tt,Ee.width,Ee.height,Ee.depth),N)if(M.layerUpdates.size>0){let ae=Dd(Ee.width,Ee.height,M.format,M.type);for(let xe of M.layerUpdates){let Ze=Ee.data.subarray(xe*ae/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ae/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ee.width,Ee.height,1,qe,Ge,Ze)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,qe,Ge,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,Ee.width,Ee.height,Ee.depth,0,qe,Ge,Ee.data);else if(M.isData3DTexture)Xt?(In&&t.texStorage3D(i.TEXTURE_3D,Xe,Tt,Ee.width,Ee.height,Ee.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,qe,Ge,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,Tt,Ee.width,Ee.height,Ee.depth,0,qe,Ge,Ee.data);else if(M.isFramebufferTexture){if(In)if(Xt)t.texStorage2D(i.TEXTURE_2D,Xe,Tt,Ee.width,Ee.height);else{let ae=Ee.width,xe=Ee.height;for(let Ze=0;Ze<Xe;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,Tt,ae,xe,0,qe,Ge,null),ae>>=1,xe>>=1}}else if(sn.length>0){if(Xt&&In){let ae=je(sn[0]);t.texStorage2D(i.TEXTURE_2D,Xe,Tt,ae.width,ae.height)}for(let ae=0,xe=sn.length;ae<xe;ae++)nt=sn[ae],Xt?N&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,qe,Ge,nt):t.texImage2D(i.TEXTURE_2D,ae,Tt,qe,Ge,nt);M.generateMipmaps=!1}else if(Xt){if(In){let ae=je(Ee);t.texStorage2D(i.TEXTURE_2D,Xe,Tt,ae.width,ae.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,Ge,Ee)}else t.texImage2D(i.TEXTURE_2D,0,Tt,qe,Ge,Ee);x(M)&&g(fe),ht.__version=de.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ne(T,M,q){if(M.image.length!==6)return;let fe=mn(T,M),we=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let de=n.get(we);if(we.version!==de.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let ht=cn.getPrimaries(cn.workingColorSpace),ze=M.colorSpace===lr?null:cn.getPrimaries(M.colorSpace),at=M.colorSpace===lr||ht===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,qe=[];for(let xe=0;xe<6;xe++)!Jt&&!Ee?qe[xe]=S(M.image[xe],!0,s.maxCubemapSize):qe[xe]=Ee?M.image[xe].image:M.image[xe],qe[xe]=Lt(M,qe[xe]);let Ge=qe[0],Tt=r.convert(M.format,M.colorSpace),nt=r.convert(M.type),sn=R(M.internalFormat,Tt,nt,M.colorSpace),Xt=M.isVideoTexture!==!0,In=de.__version===void 0||fe===!0,N=we.dataReady,Xe=z(M,Ge);Vt(i.TEXTURE_CUBE_MAP,M);let ae;if(Jt){Xt&&In&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,sn,Ge.width,Ge.height);for(let xe=0;xe<6;xe++){ae=qe[xe].mipmaps;for(let Ze=0;Ze<ae.length;Ze++){let Ye=ae[Ze];M.format!==Ji?Tt!==null?Xt?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Ye.width,Ye.height,Tt,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,sn,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,0,0,Ye.width,Ye.height,Tt,nt,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze,sn,Ye.width,Ye.height,0,Tt,nt,Ye.data)}}}else{if(ae=M.mipmaps,Xt&&In){ae.length>0&&Xe++;let xe=je(qe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,sn,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){Xt?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,qe[xe].width,qe[xe].height,Tt,nt,qe[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,sn,qe[xe].width,qe[xe].height,0,Tt,nt,qe[xe].data);for(let Ze=0;Ze<ae.length;Ze++){let zt=ae[Ze].image[xe].image;Xt?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,zt.width,zt.height,Tt,nt,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,sn,zt.width,zt.height,0,Tt,nt,zt.data)}}else{Xt?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Tt,nt,qe[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,sn,Tt,nt,qe[xe]);for(let Ze=0;Ze<ae.length;Ze++){let Ye=ae[Ze];Xt?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,0,0,Tt,nt,Ye.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ze+1,sn,Tt,nt,Ye.image[xe])}}}x(M)&&g(i.TEXTURE_CUBE_MAP),de.__version=we.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function dt(T,M,q,fe,we,de){let ht=r.convert(q.format,q.colorSpace),ze=r.convert(q.type),at=R(q.internalFormat,ht,ze,q.colorSpace),Jt=n.get(M),Ee=n.get(q);if(Ee.__renderTarget=M,!Jt.__hasExternalTextures){let qe=Math.max(1,M.width>>de),Ge=Math.max(1,M.height>>de);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,de,at,qe,Ge,M.depth,0,ht,ze,null):t.texImage2D(we,de,at,qe,Ge,0,ht,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,we,Ee.__webglTexture,0,Te(M)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,we,Ee.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(T,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let fe=M.depthTexture,we=fe&&fe.isDepthTexture?fe.type:null,de=E(M.stencilBuffer,we),ht=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=Te(M);Ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,de,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,T)}else{let fe=M.textures;for(let we=0;we<fe.length;we++){let de=fe[we],ht=r.convert(de.format,de.colorSpace),ze=r.convert(de.type),at=R(de.internalFormat,ht,ze,de.colorSpace),Jt=Te(M);q&&Ve(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,at,M.width,M.height):Ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(M.depthTexture);fe.__renderTarget=M,(!fe.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),_e(M.depthTexture,0);let we=fe.__webglTexture,de=Te(M);if(M.depthTexture.format===sa)Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(M.depthTexture.format===oa)Ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function mt(T){let M=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let fe=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),fe){let we=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,fe.removeEventListener("dispose",we)};fe.addEventListener("dispose",we),M.__depthDisposeCallback=we}M.__boundDepthTexture=fe}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ot(M.__webglFramebuffer,T)}else if(q){M.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[fe]),M.__webglDepthbuffer[fe]===void 0)M.__webglDepthbuffer[fe]=i.createRenderbuffer(),Re(M.__webglDepthbuffer[fe],T,!1);else{let we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,de)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Re(M.__webglDepthbuffer,T,!1);else{let fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(T,M,q){let fe=n.get(T);M!==void 0&&dt(fe.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&mt(T)}function Bt(T){let M=T.texture,q=n.get(T),fe=n.get(M);T.addEventListener("dispose",B);let we=T.textures,de=T.isWebGLCubeRenderTarget===!0,ht=we.length>1;if(ht||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=M.version,a.memory.textures++),de){q.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ze]=[];for(let at=0;at<M.mipmaps.length;at++)q.__webglFramebuffer[ze][at]=i.createFramebuffer()}else q.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ze=0;ze<M.mipmaps.length;ze++)q.__webglFramebuffer[ze]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ht)for(let ze=0,at=we.length;ze<at;ze++){let Jt=n.get(we[ze]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ve(T)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ze=0;ze<we.length;ze++){let at=we[ze];q.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ze]);let Jt=r.convert(at.format,at.colorSpace),Ee=r.convert(at.type),qe=R(at.internalFormat,Jt,Ee,at.colorSpace,T.isXRRenderTarget===!0),Ge=Te(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,qe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,q.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(q.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,M);for(let ze=0;ze<6;ze++)if(M.mipmaps&&M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)dt(q.__webglFramebuffer[ze][at],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,at);else dt(q.__webglFramebuffer[ze],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);x(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ht){for(let ze=0,at=we.length;ze<at;ze++){let Jt=we[ze],Ee=n.get(Jt);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),Vt(i.TEXTURE_2D,Jt),dt(q.__webglFramebuffer,T,Jt,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,0),x(Jt)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ze=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,fe.__webglTexture),Vt(ze,M),M.mipmaps&&M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)dt(q.__webglFramebuffer[at],T,M,i.COLOR_ATTACHMENT0,ze,at);else dt(q.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ze,0);x(M)&&g(ze),t.unbindTexture()}T.depthBuffer&&mt(T)}function Me(T){let M=T.textures;for(let q=0,fe=M.length;q<fe;q++){let we=M[q];if(x(we)){let de=L(T),ht=n.get(we).__webglTexture;t.bindTexture(de,ht),g(de),t.unbindTexture()}}}let Ce=[],I=[];function vt(T){if(T.samples>0){if(Ve(T)===!1){let M=T.textures,q=T.width,fe=T.height,we=i.COLOR_BUFFER_BIT,de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(T),ze=M.length>1;if(ze)for(let at=0;at<M.length;at++)t.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<M.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),ze){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let Jt=n.get(M[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,q,fe,0,0,q,fe,we,i.NEAREST),l===!0&&(Ce.length=0,I.length=0,Ce.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ce.push(de),I.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let at=0;at<M.length;at++){t.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let Jt=n.get(M[at]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Jt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Te(T){return Math.min(s.maxSamples,T.samples)}function Ve(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Lt(T,M){let q=T.colorSpace,fe=T.format,we=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==la&&q!==lr&&(cn.getTransfer(q)===Tn?(fe!==Ji||we!==zs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function je(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=ne,this.resetTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=G,this.setTexture3D=Ie,this.setTextureCube=te,this.rebindTextures=It,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ve}function mM(i,e){function t(n,s=lr){let r,a=cn.getTransfer(s);if(n===zs)return i.UNSIGNED_BYTE;if(n===Bu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ou)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.BYTE;if(n===vd)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Nu)return i.INT;if(n===kr)return i.UNSIGNED_INT;if(n===ps)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===yd)return i.RGB;if(n===Ji)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===bd)return i.LUMINANCE_ALPHA;if(n===sa)return i.DEPTH_COMPONENT;if(n===oa)return i.DEPTH_STENCIL;if(n===Sd)return i.RED;if(n===zu)return i.RED_INTEGER;if(n===wd)return i.RG;if(n===ku)return i.RG_INTEGER;if(n===Hu)return i.RGBA_INTEGER;if(n===Rl||n===Cl||n===Pl||n===Il)if(a===Tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vu||n===Gu||n===Wu||n===qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xu||n===Zu||n===Yu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xu||n===Zu)return a===Tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ku||n===$u||n===Ju||n===Qu||n===ju||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ku)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$u)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ju)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qu)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ju)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===Tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===ch||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===Tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===hh||n===fh||n===dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gM={type:"move"},Ul=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,n),g=this._getHandJoint(u,S);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,y=.005;u.inputState.pinching&&p>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Si,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:vM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends sr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,y=null,S=new Xd,x=t.getContextAttributes(),g=null,L=null,R=[],E=[],z=new De,U=null,B=new Li;B.viewport=new Pn;let W=new Li;W.viewport=new Pn;let C=[B,W],w=new xu,P=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ge){let Ne=R[ge];return Ne===void 0&&(Ne=new Ul,R[ge]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(ge){let Ne=R[ge];return Ne===void 0&&(Ne=new Ul,R[ge]=Ne),Ne.getGripSpace()},this.getHand=function(ge){let Ne=R[ge];return Ne===void 0&&(Ne=new Ul,R[ge]=Ne),Ne.getHandSpace()};function ne(ge){let Ne=E.indexOf(ge.inputSource);if(Ne===-1)return;let dt=R[Ne];dt!==void 0&&(dt.update(ge.inputSource,ge.frame,u||a),dt.dispatchEvent({type:ge.type,data:ge.inputSource}))}function se(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",_e);for(let ge=0;ge<R.length;ge++){let Ne=E[ge];Ne!==null&&(E[ge]=null,R[ge].disconnect(Ne))}P=null,me=null,S.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,L=null,mn.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ge){r=ge,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ge){o=ge,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ge){u=ge},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ge){if(s=ge,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",se),s.addEventListener("inputsourceschange",_e),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let Ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),L=new ai(f.framebufferWidth,f.framebufferHeight,{format:Ji,type:zs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Ne=null,dt=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=x.stencil?oa:sa,dt=x.stencil?ga:kr);let ot={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(ot),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),L=new ai(p.textureWidth,p.textureHeight,{format:Ji,type:zs,depthTexture:new hl(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),mn.setContext(s),mn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function _e(ge){for(let Ne=0;Ne<ge.removed.length;Ne++){let dt=ge.removed[Ne],Re=E.indexOf(dt);Re>=0&&(E[Re]=null,R[Re].disconnect(dt))}for(let Ne=0;Ne<ge.added.length;Ne++){let dt=ge.added[Ne],Re=E.indexOf(dt);if(Re===-1){for(let mt=0;mt<R.length;mt++)if(mt>=E.length){E.push(dt),Re=mt;break}else if(E[mt]===null){E[mt]=dt,Re=mt;break}if(Re===-1)break}let ot=R[Re];ot&&ot.connect(dt)}}let G=new k,Ie=new k;function te(ge,Ne,dt){G.setFromMatrixPosition(Ne.matrixWorld),Ie.setFromMatrixPosition(dt.matrixWorld);let Re=G.distanceTo(Ie),ot=Ne.projectionMatrix.elements,mt=dt.projectionMatrix.elements,It=ot[14]/(ot[10]-1),Bt=ot[14]/(ot[10]+1),Me=(ot[9]+1)/ot[5],Ce=(ot[9]-1)/ot[5],I=(ot[8]-1)/ot[0],vt=(mt[8]+1)/mt[0],Te=It*I,Ve=It*vt,Ue=Re/(-I+vt),Lt=Ue*-I;if(Ne.matrixWorld.decompose(ge.position,ge.quaternion,ge.scale),ge.translateX(Lt),ge.translateZ(Ue),ge.matrixWorld.compose(ge.position,ge.quaternion,ge.scale),ge.matrixWorldInverse.copy(ge.matrixWorld).invert(),ot[10]===-1)ge.projectionMatrix.copy(Ne.projectionMatrix),ge.projectionMatrixInverse.copy(Ne.projectionMatrixInverse);else{let je=It+Ue,T=Bt+Ue,M=Te-Lt,q=Ve+(Re-Lt),fe=Me*Bt/T*je,we=Ce*Bt/T*je;ge.projectionMatrix.makePerspective(M,q,fe,we,je,T),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert()}}function ke(ge,Ne){Ne===null?ge.matrixWorld.copy(ge.matrix):ge.matrixWorld.multiplyMatrices(Ne.matrixWorld,ge.matrix),ge.matrixWorldInverse.copy(ge.matrixWorld).invert()}this.updateCamera=function(ge){if(s===null)return;let Ne=ge.near,dt=ge.far;S.texture!==null&&(S.depthNear>0&&(Ne=S.depthNear),S.depthFar>0&&(dt=S.depthFar)),w.near=W.near=B.near=Ne,w.far=W.far=B.far=dt,(P!==w.near||me!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,me=w.far),B.layers.mask=ge.layers.mask|2,W.layers.mask=ge.layers.mask|4,w.layers.mask=B.layers.mask|W.layers.mask;let Re=ge.parent,ot=w.cameras;ke(w,Re);for(let mt=0;mt<ot.length;mt++)ke(ot[mt],Re);ot.length===2?te(w,B,W):w.projectionMatrix.copy(B.projectionMatrix),He(ge,w,Re)};function He(ge,Ne,dt){dt===null?ge.matrix.copy(Ne.matrixWorld):(ge.matrix.copy(dt.matrixWorld),ge.matrix.invert(),ge.matrix.multiply(Ne.matrixWorld)),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.updateMatrixWorld(!0),ge.projectionMatrix.copy(Ne.projectionMatrix),ge.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),ge.isPerspectiveCamera&&(ge.fov=Wc*2*Math.atan(1/ge.projectionMatrix.elements[5]),ge.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(ge){l=ge,p!==null&&(p.fixedFoveation=ge),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ge)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let lt=null;function Vt(ge,Ne){if(h=Ne.getViewerPose(u||a),y=Ne,h!==null){let dt=h.views;f!==null&&(e.setRenderTargetFramebuffer(L,f.framebuffer),e.setRenderTarget(L));let Re=!1;dt.length!==w.cameras.length&&(w.cameras.length=0,Re=!0);for(let mt=0;mt<dt.length;mt++){let It=dt[mt],Bt=null;if(f!==null)Bt=f.getViewport(It);else{let Ce=m.getViewSubImage(p,It);Bt=Ce.viewport,mt===0&&(e.setRenderTargetTextures(L,Ce.colorTexture,p.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(L))}let Me=C[mt];Me===void 0&&(Me=new Li,Me.layers.enable(mt),Me.viewport=new Pn,C[mt]=Me),Me.matrix.fromArray(It.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(It.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),mt===0&&(w.matrix.copy(Me.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Re===!0&&w.cameras.push(Me)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")){let mt=m.getDepthInformation(dt[0]);mt&&mt.isValid&&mt.texture&&S.init(e,mt,s.renderState)}}for(let dt=0;dt<R.length;dt++){let Re=E[dt],ot=R[dt];Re!==null&&ot!==void 0&&ot.update(Re,Ne,u||a)}lt&&lt(ge,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),y=null}let mn=new X0;mn.setAnimationLoop(Vt),this.setAnimationLoop=function(ge){lt=ge},this.dispose=function(){}}},ya=new fs,_M=new Gn;function yM(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Cd(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,L,R,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),y(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),S(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,L,R):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===wi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===wi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let L=e.get(g),R=L.envMap,E=L.envMapRotation;R&&(x.envMap.value=R,ya.copy(E),ya.x*=-1,ya.y*=-1,ya.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ya.y*=-1,ya.z*=-1),x.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(ya)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,L,R){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*L,x.scale.value=R*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,L){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,g){g.matcap&&(x.matcap.value=g.matcap)}function S(x,g){let L=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,R){let E=R.program;n.uniformBlockBinding(L,E)}function u(L,R){let E=s[L.id];E===void 0&&(y(L),E=h(L),s[L.id]=E,L.addEventListener("dispose",x));let z=R.program;n.updateUBOMapping(L,z);let U=e.render.frame;r[L.id]!==U&&(p(L),r[L.id]=U)}function h(L){let R=m();L.__bindingPointIndex=R;let E=i.createBuffer(),z=L.__size,U=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,z,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function m(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(L){let R=s[L.id],E=L.uniforms,z=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let U=0,B=E.length;U<B;U++){let W=Array.isArray(E[U])?E[U]:[E[U]];for(let C=0,w=W.length;C<w;C++){let P=W[C];if(f(P,U,C,z)===!0){let me=P.__offset,ne=Array.isArray(P.value)?P.value:[P.value],se=0;for(let _e=0;_e<ne.length;_e++){let G=ne[_e],Ie=S(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,me+se,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,se),se+=Ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,me,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,R,E,z){let U=L.value,B=R+"_"+E;if(z[B]===void 0)return typeof U=="number"||typeof U=="boolean"?z[B]=U:z[B]=U.clone(),!0;{let W=z[B];if(typeof U=="number"||typeof U=="boolean"){if(W!==U)return z[B]=U,!0}else if(W.equals(U)===!1)return W.copy(U),!0}return!1}function y(L){let R=L.uniforms,E=0,z=16;for(let B=0,W=R.length;B<W;B++){let C=Array.isArray(R[B])?R[B]:[R[B]];for(let w=0,P=C.length;w<P;w++){let me=C[w],ne=Array.isArray(me.value)?me.value:[me.value];for(let se=0,_e=ne.length;se<_e;se++){let G=ne[se],Ie=S(G),te=E%z,ke=te%Ie.boundary,He=te+ke;E+=ke,He!==0&&z-He<Ie.storage&&(E+=z-He),me.__data=new Float32Array(Ie.storage/Float32Array.BYTES_PER_ELEMENT),me.__offset=E,E+=Ie.storage}}}let U=E%z;return U>0&&(E+=z-U),L.__size=E,L.__cache={},this}function S(L){let R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function x(L){let R=L.target;R.removeEventListener("dispose",x);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var _h=class{constructor(e={}){let{canvas:t=p0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),S=new Int32Array(4),x=null,g=null,L=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bi,this.toneMapping=or,this.toneMappingExposure=1;let E=this,z=!1,U=0,B=0,W=null,C=-1,w=null,P=new Pn,me=new Pn,ne=null,se=new Wt(0),_e=0,G=t.width,Ie=t.height,te=1,ke=null,He=null,lt=new Pn(0,0,G,Ie),Vt=new Pn(0,0,G,Ie),mn=!1,ge=new cl,Ne=!1,dt=!1,Re=new Gn,ot=new Gn,mt=new k,It=new Pn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ce(){return W===null?te:1}let I=n;function vt(b,H){return t.getContext(b,H)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),I===null){let H="webgl2";if(I=vt(H,b),I===null)throw vt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Te,Ve,Ue,Lt,je,T,M,q,fe,we,de,ht,ze,at,Jt,Ee,qe,Ge,Tt,nt,sn,Xt,In,N;function Xe(){Te=new Oy(I),Te.init(),Xt=new mM(I,Te),Ve=new Ly(I,Te,e,Xt),Ue=new dM(I,Te),Ve.reverseDepthBuffer&&p&&Ue.buffers.depth.setReversed(!0),Lt=new Hy(I),je=new eM,T=new pM(I,Te,Ue,je,Ve,Xt,Lt),M=new Uy(E),q=new By(E),fe=new Yv(I),In=new Py(I,fe),we=new zy(I,fe,Lt,In),de=new Gy(I,we,fe,Lt),Tt=new Vy(I,Ve,T),Ee=new Dy(je),ht=new j1(E,M,q,Te,Ve,In,Ee),ze=new yM(E,je),at=new nM,Jt=new lM(Te),Ge=new Cy(E,M,q,Ue,de,f,l),qe=new hM(E,de,Ve),N=new MM(I,Lt,Ve,Ue),nt=new Iy(I,Te,Lt),sn=new ky(I,Te,Lt),Lt.programs=ht.programs,E.capabilities=Ve,E.extensions=Te,E.properties=je,E.renderLists=at,E.shadowMap=qe,E.state=Ue,E.info=Lt}Xe();let ae=new Zd(E,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(b){b!==void 0&&(te=b,this.setSize(G,Ie,!1))},this.getSize=function(b){return b.set(G,Ie)},this.setSize=function(b,H,Q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,Ie=H,t.width=Math.floor(b*te),t.height=Math.floor(H*te),Q===!0&&(t.style.width=b+"px",t.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(G*te,Ie*te).floor()},this.setDrawingBufferSize=function(b,H,Q){G=b,Ie=H,te=Q,t.width=Math.floor(b*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(lt)},this.setViewport=function(b,H,Q,J){b.isVector4?lt.set(b.x,b.y,b.z,b.w):lt.set(b,H,Q,J),Ue.viewport(P.copy(lt).multiplyScalar(te).round())},this.getScissor=function(b){return b.copy(Vt)},this.setScissor=function(b,H,Q,J){b.isVector4?Vt.set(b.x,b.y,b.z,b.w):Vt.set(b,H,Q,J),Ue.scissor(me.copy(Vt).multiplyScalar(te).round())},this.getScissorTest=function(){return mn},this.setScissorTest=function(b){Ue.setScissorTest(mn=b)},this.setOpaqueSort=function(b){ke=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(b=!0,H=!0,Q=!0){let J=0;if(b){let V=!1;if(W!==null){let Le=W.texture.format;V=Le===Hu||Le===ku||Le===zu}if(V){let Le=W.texture.type,Qe=Le===zs||Le===kr||Le===po||Le===ga||Le===Bu||Le===Ou,et=Ge.getClearColor(),ct=Ge.getClearAlpha(),_t=et.r,wt=et.g,ft=et.b;Qe?(y[0]=_t,y[1]=wt,y[2]=ft,y[3]=ct,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=_t,S[1]=wt,S[2]=ft,S[3]=ct,I.clearBufferiv(I.COLOR,0,S))}else J|=I.COLOR_BUFFER_BIT}H&&(J|=I.DEPTH_BUFFER_BIT),Q&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ge.dispose(),at.dispose(),Jt.dispose(),je.dispose(),M.dispose(),q.dispose(),de.dispose(),In.dispose(),N.dispose(),ht.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bo),ae.removeEventListener("sessionend",Nl),On.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ze(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let b=Lt.autoReset,H=qe.enabled,Q=qe.autoUpdate,J=qe.needsUpdate,V=qe.type;Xe(),Lt.autoReset=b,qe.enabled=H,qe.autoUpdate=Q,qe.needsUpdate=J,qe.type=V}function Ye(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){let H=b.target;H.removeEventListener("dispose",zt),Dn(H)}function Dn(b){ni(b),je.remove(b)}function ni(b){let H=je.get(b).programs;H!==void 0&&(H.forEach(function(Q){ht.releaseProgram(Q)}),b.isShaderMaterial&&ht.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,Q,J,V,Le){H===null&&(H=Bt);let Qe=V.isMesh&&V.matrixWorld.determinant()<0,et=gs(b,H,Q,J,V);Ue.setMaterial(J,Qe);let ct=Q.index,_t=1;if(J.wireframe===!0){if(ct=we.getWireframeAttribute(Q),ct===void 0)return;_t=2}let wt=Q.drawRange,ft=Q.attributes.position,$t=wt.start*_t,vn=(wt.start+wt.count)*_t;Le!==null&&($t=Math.max($t,Le.start*_t),vn=Math.min(vn,(Le.start+Le.count)*_t)),ct!==null?($t=Math.max($t,0),vn=Math.min(vn,ct.count)):ft!=null&&($t=Math.max($t,0),vn=Math.min(vn,ft.count));let ti=vn-$t;if(ti<0||ti===1/0)return;In.setup(V,J,et,Q,ct);let zn,tn=nt;if(ct!==null&&(zn=fe.get(ct),tn=sn,tn.setIndex(zn)),V.isMesh)J.wireframe===!0?(Ue.setLineWidth(J.wireframeLinewidth*Ce()),tn.setMode(I.LINES)):tn.setMode(I.TRIANGLES);else if(V.isLine){let Mt=J.linewidth;Mt===void 0&&(Mt=1),Ue.setLineWidth(Mt*Ce()),V.isLineSegments?tn.setMode(I.LINES):V.isLineLoop?tn.setMode(I.LINE_LOOP):tn.setMode(I.LINE_STRIP)}else V.isPoints?tn.setMode(I.POINTS):V.isSprite&&tn.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)tn.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))tn.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mt=V._multiDrawStarts,An=V._multiDrawCounts,nn=V._multiDrawCount,es=ct?fe.get(ct).bytesPerElement:1,Vs=je.get(J).currentProgram.getUniforms();for(let gi=0;gi<nn;gi++)Vs.setValue(I,"_gl_DrawID",gi),tn.render(Mt[gi]/es,An[gi])}else if(V.isInstancedMesh)tn.renderInstances($t,ti,V.count);else if(Q.isInstancedBufferGeometry){let Mt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,An=Math.min(Q.instanceCount,Mt);tn.renderInstances($t,ti,An)}else tn.render($t,ti)};function gn(b,H,Q){b.transparent===!0&&b.side===di&&b.forceSinglePass===!1?(b.side=wi,b.needsUpdate=!0,Ln(b,H,Q),b.side=ws,b.needsUpdate=!0,Ln(b,H,Q),b.side=di):Ln(b,H,Q)}this.compile=function(b,H,Q=null){Q===null&&(Q=b),g=Jt.get(Q),g.init(H),R.push(g),Q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),b!==Q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let J=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Le=V.material;if(Le)if(Array.isArray(Le))for(let Qe=0;Qe<Le.length;Qe++){let et=Le[Qe];gn(et,Q,V),J.add(et)}else gn(Le,Q,V),J.add(Le)}),R.pop(),g=null,J},this.compileAsync=function(b,H,Q=null){let J=this.compile(b,H,Q);return new Promise(V=>{function Le(){if(J.forEach(function(Qe){je.get(Qe).currentProgram.isReady()&&J.delete(Qe)}),J.size===0){V(b);return}setTimeout(Le,10)}Te.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ni=null;function Qi(b){Ni&&Ni(b)}function bo(){On.stop()}function Nl(){On.start()}let On=new X0;On.setAnimationLoop(Qi),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(b){Ni=b,ae.setAnimationLoop(b),b===null?On.stop():On.start()},ae.addEventListener("sessionstart",bo),ae.addEventListener("sessionend",Nl),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(H),H=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,H,W),g=Jt.get(b,R.length),g.init(H),R.push(g),ot.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ge.setFromProjectionMatrix(ot),dt=this.localClippingEnabled,Ne=Ee.init(this.clippingPlanes,dt),x=at.get(b,L.length),x.init(),L.push(x),ae.enabled===!0&&ae.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&Sa(Le,H,-1/0,E.sortObjects)}Sa(b,H,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(ke,He),Me=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Me&&Ge.addToRenderList(x,b),this.info.render.frame++,Ne===!0&&Ee.beginShadows();let Q=g.state.shadowsArray;qe.render(Q,b,H),Ne===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=x.opaque,V=x.transmissive;if(g.setupLights(),H.isArrayCamera){let Le=H.cameras;if(V.length>0)for(let Qe=0,et=Le.length;Qe<et;Qe++){let ct=Le[Qe];Ol(J,V,b,ct)}Me&&Ge.render(b);for(let Qe=0,et=Le.length;Qe<et;Qe++){let ct=Le[Qe];Bl(x,b,ct,ct.viewport)}}else V.length>0&&Ol(J,V,b,H),Me&&Ge.render(b),Bl(x,b,H);W!==null&&(T.updateMultisampleRenderTarget(W),T.updateRenderTargetMipmap(W)),b.isScene===!0&&b.onAfterRender(E,b,H),In.resetDefaultState(),C=-1,w=null,R.pop(),R.length>0?(g=R[R.length-1],Ne===!0&&Ee.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Sa(b,H,Q,J){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ge.intersectsSprite(b)){J&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let Qe=de.update(b),et=b.material;et.visible&&x.push(b,Qe,et,Q,It.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ge.intersectsObject(b))){let Qe=de.update(b),et=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),It.copy(Qe.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(et)){let ct=Qe.groups;for(let _t=0,wt=ct.length;_t<wt;_t++){let ft=ct[_t],$t=et[ft.materialIndex];$t&&$t.visible&&x.push(b,Qe,$t,Q,It.z,ft)}}else et.visible&&x.push(b,Qe,et,Q,It.z,null)}}let Le=b.children;for(let Qe=0,et=Le.length;Qe<et;Qe++)Sa(Le[Qe],H,Q,J)}function Bl(b,H,Q,J){let V=b.opaque,Le=b.transmissive,Qe=b.transparent;g.setupLightsView(Q),Ne===!0&&Ee.setGlobalState(E.clippingPlanes,Q),J&&Ue.viewport(P.copy(J)),V.length>0&&ji(V,H,Q),Le.length>0&&ji(Le,H,Q),Qe.length>0&&ji(Qe,H,Q),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Ol(b,H,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new ai(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Ui:zs,minFilter:zr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:cn.workingColorSpace}));let Le=g.state.transmissionRenderTarget[J.id],Qe=J.viewport||P;Le.setSize(Qe.z,Qe.w);let et=E.getRenderTarget();E.setRenderTarget(Le),E.getClearColor(se),_e=E.getClearAlpha(),_e<1&&E.setClearColor(16777215,.5),E.clear(),Me&&Ge.render(Q);let ct=E.toneMapping;E.toneMapping=or;let _t=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),Ne===!0&&Ee.setGlobalState(E.clippingPlanes,J),ji(b,Q,J),T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le),Te.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ft=0,$t=H.length;ft<$t;ft++){let vn=H[ft],ti=vn.object,zn=vn.geometry,tn=vn.material,Mt=vn.group;if(tn.side===di&&ti.layers.test(J.layers)){let An=tn.side;tn.side=wi,tn.needsUpdate=!0,Hs(ti,Q,J,zn,tn,Mt),tn.side=An,tn.needsUpdate=!0,wt=!0}}wt===!0&&(T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le))}E.setRenderTarget(et),E.setClearColor(se,_e),_t!==void 0&&(J.viewport=_t),E.toneMapping=ct}function ji(b,H,Q){let J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,Le=b.length;V<Le;V++){let Qe=b[V],et=Qe.object,ct=Qe.geometry,_t=J===null?Qe.material:J,wt=Qe.group;et.layers.test(Q.layers)&&Hs(et,H,Q,ct,_t,wt)}}function Hs(b,H,Q,J,V,Le){b.onBeforeRender(E,H,Q,J,V,Le),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(E,H,Q,J,b,Le),V.transparent===!0&&V.side===di&&V.forceSinglePass===!1?(V.side=wi,V.needsUpdate=!0,E.renderBufferDirect(Q,H,J,V,b,Le),V.side=ws,V.needsUpdate=!0,E.renderBufferDirect(Q,H,J,V,b,Le),V.side=di):E.renderBufferDirect(Q,H,J,V,b,Le),b.onAfterRender(E,H,Q,J,V,Le)}function Ln(b,H,Q){H.isScene!==!0&&(H=Bt);let J=je.get(b),V=g.state.lights,Le=g.state.shadowsArray,Qe=V.state.version,et=ht.getParameters(b,V.state,Le,H,Q),ct=ht.getProgramCacheKey(et),_t=J.programs;J.environment=b.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(b.isMeshStandardMaterial?q:M).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,_t===void 0&&(b.addEventListener("dispose",zt),_t=new Map,J.programs=_t);let wt=_t.get(ct);if(wt!==void 0){if(J.currentProgram===wt&&J.lightsStateVersion===Qe)return it(b,et),wt}else et.uniforms=ht.getUniforms(b),b.onBeforeCompile(et,E),wt=ht.acquireProgram(et,ct),_t.set(ct,wt),J.uniforms=et.uniforms;let ft=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ft.clippingPlanes=Ee.uniform),it(b,et),J.needsLights=Ei(b),J.lightsStateVersion=Qe,J.needsLights&&(ft.ambientLightColor.value=V.state.ambient,ft.lightProbe.value=V.state.probe,ft.directionalLights.value=V.state.directional,ft.directionalLightShadows.value=V.state.directionalShadow,ft.spotLights.value=V.state.spot,ft.spotLightShadows.value=V.state.spotShadow,ft.rectAreaLights.value=V.state.rectArea,ft.ltc_1.value=V.state.rectAreaLTC1,ft.ltc_2.value=V.state.rectAreaLTC2,ft.pointLights.value=V.state.point,ft.pointLightShadows.value=V.state.pointShadow,ft.hemisphereLights.value=V.state.hemi,ft.directionalShadowMap.value=V.state.directionalShadowMap,ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ft.spotShadowMap.value=V.state.spotShadowMap,ft.spotLightMatrix.value=V.state.spotLightMatrix,ft.spotLightMap.value=V.state.spotLightMap,ft.pointShadowMap.value=V.state.pointShadowMap,ft.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=wt,J.uniformsList=null,wt}function Ft(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=xo.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function it(b,H){let Q=je.get(b);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function gs(b,H,Q,J,V){H.isScene!==!0&&(H=Bt),T.resetTextureUnits();let Le=H.fog,Qe=J.isMeshStandardMaterial?H.environment:null,et=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:la,ct=(J.isMeshStandardMaterial?q:M).get(J.envMap||Qe),_t=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,wt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ft=!!Q.morphAttributes.position,$t=!!Q.morphAttributes.normal,vn=!!Q.morphAttributes.color,ti=or;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ti=E.toneMapping);let zn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,tn=zn!==void 0?zn.length:0,Mt=je.get(J),An=g.state.lights;if(Ne===!0&&(dt===!0||b!==w)){let li=b===w&&J.id===C;Ee.setState(J,b,li)}let nn=!1;J.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==An.state.version||Mt.outputColorSpace!==et||V.isBatchedMesh&&Mt.batching===!1||!V.isBatchedMesh&&Mt.batching===!0||V.isBatchedMesh&&Mt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Mt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Mt.instancing===!1||!V.isInstancedMesh&&Mt.instancing===!0||V.isSkinnedMesh&&Mt.skinning===!1||!V.isSkinnedMesh&&Mt.skinning===!0||V.isInstancedMesh&&Mt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Mt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Mt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Mt.instancingMorph===!1&&V.morphTexture!==null||Mt.envMap!==ct||J.fog===!0&&Mt.fog!==Le||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Ee.numPlanes||Mt.numIntersection!==Ee.numIntersection)||Mt.vertexAlphas!==_t||Mt.vertexTangents!==wt||Mt.morphTargets!==ft||Mt.morphNormals!==$t||Mt.morphColors!==vn||Mt.toneMapping!==ti||Mt.morphTargetsCount!==tn)&&(nn=!0):(nn=!0,Mt.__version=J.version);let es=Mt.currentProgram;nn===!0&&(es=Ln(J,H,V));let Vs=!1,gi=!1,kn=!1,Pe=es.getUniforms(),Fn=Mt.uniforms;if(Ue.useProgram(es.program)&&(Vs=!0,gi=!0,kn=!0),J.id!==C&&(C=J.id,gi=!0),Vs||w!==b){Ue.buffers.depth.getReversed()?(Re.copy(b.projectionMatrix),g0(Re),v0(Re),Pe.setValue(I,"projectionMatrix",Re)):Pe.setValue(I,"projectionMatrix",b.projectionMatrix),Pe.setValue(I,"viewMatrix",b.matrixWorldInverse);let ci=Pe.map.cameraPosition;ci!==void 0&&ci.setValue(I,mt.setFromMatrixPosition(b.matrixWorld)),Ve.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,gi=!0,kn=!0)}if(V.isSkinnedMesh){Pe.setOptional(I,V,"bindMatrix"),Pe.setOptional(I,V,"bindMatrixInverse");let li=V.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Pe.setValue(I,"boneTexture",li.boneTexture,T))}V.isBatchedMesh&&(Pe.setOptional(I,V,"batchingTexture"),Pe.setValue(I,"batchingTexture",V._matricesTexture,T),Pe.setOptional(I,V,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",V._indirectTexture,T),Pe.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",V._colorsTexture,T));let Bi=Q.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Tt.update(V,Q,es),(gi||Mt.receiveShadow!==V.receiveShadow)&&(Mt.receiveShadow=V.receiveShadow,Pe.setValue(I,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Fn.envMap.value=ct,Fn.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Fn.envMapIntensity.value=H.environmentIntensity),gi&&(Pe.setValue(I,"toneMappingExposure",E.toneMappingExposure),Mt.needsLights&&ei(Fn,kn),Le&&J.fog===!0&&ze.refreshFogUniforms(Fn,Le),ze.refreshMaterialUniforms(Fn,J,te,Ie,g.state.transmissionRenderTarget[b.id]),xo.upload(I,Ft(Mt),Fn,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(xo.upload(I,Ft(Mt),Fn,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pe.setValue(I,"center",V.center),Pe.setValue(I,"modelViewMatrix",V.modelViewMatrix),Pe.setValue(I,"normalMatrix",V.normalMatrix),Pe.setValue(I,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let li=J.uniformsGroups;for(let ci=0,Ea=li.length;ci<Ea;ci++){let vs=li[ci];N.update(vs,es),N.bind(vs,es)}}return es}function ei(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function Ei(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,H,Q){je.get(b.texture).__webglTexture=H,je.get(b.depthTexture).__webglTexture=Q;let J=je.get(b);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Q===void 0,J.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,H){let Q=je.get(b);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,Q=0){W=b,U=H,B=Q;let J=!0,V=null,Le=!1,Qe=!1;if(b){let ct=je.get(b);if(ct.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(ct.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ct.__hasExternalTextures)T.rebindTextures(b,je.get(b.texture).__webglTexture,je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ft=b.depthTexture;if(ct.__boundDepthTexture!==ft){if(ft!==null&&je.has(ft)&&(b.width!==ft.image.width||b.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let _t=b.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Qe=!0);let wt=je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(wt[H])?V=wt[H][Q]:V=wt[H],Le=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?V=je.get(b).__webglMultisampledFramebuffer:Array.isArray(wt)?V=wt[Q]:V=wt,P.copy(b.viewport),me.copy(b.scissor),ne=b.scissorTest}else P.copy(lt).multiplyScalar(te).floor(),me.copy(Vt).multiplyScalar(te).floor(),ne=mn;if(Ue.bindFramebuffer(I.FRAMEBUFFER,V)&&J&&Ue.drawBuffers(b,V),Ue.viewport(P),Ue.scissor(me),Ue.setScissorTest(ne),Le){let ct=je.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct.__webglTexture,Q)}else if(Qe){let ct=je.get(b.texture),_t=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.__webglTexture,Q||0,_t)}C=-1},this.readRenderTargetPixels=function(b,H,Q,J,V,Le,Qe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et){Ue.bindFramebuffer(I.FRAMEBUFFER,et);try{let ct=b.texture,_t=ct.format,wt=ct.type;if(!Ve.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-J&&Q>=0&&Q<=b.height-V&&I.readPixels(H,Q,J,V,Xt.convert(_t),Xt.convert(wt),Le)}finally{let ct=W!==null?je.get(W).__webglFramebuffer:null;Ue.bindFramebuffer(I.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(b,H,Q,J,V,Le,Qe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Qe!==void 0&&(et=et[Qe]),et){let ct=b.texture,_t=ct.format,wt=ct.type;if(!Ve.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=b.width-J&&Q>=0&&Q<=b.height-V){Ue.bindFramebuffer(I.FRAMEBUFFER,et);let ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.bufferData(I.PIXEL_PACK_BUFFER,Le.byteLength,I.STREAM_READ),I.readPixels(H,Q,J,V,Xt.convert(_t),Xt.convert(wt),0);let $t=W!==null?je.get(W).__webglFramebuffer:null;Ue.bindFramebuffer(I.FRAMEBUFFER,$t);let vn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await m0(I,vn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Le),I.deleteBuffer(ft),I.deleteSync(vn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,H=null,Q=0){b.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1]);let J=Math.pow(2,-Q),V=Math.floor(b.image.width*J),Le=Math.floor(b.image.height*J),Qe=H!==null?H.x:0,et=H!==null?H.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Qe,et,V,Le),Ue.unbindTexture()};let Vr=I.createFramebuffer(),wa=I.createFramebuffer();this.copyTextureToTexture=function(b,H,Q=null,J=null,V=0,Le=null){b.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,b=arguments[1],H=arguments[2],Le=arguments[3]||0,Q=null),Le===null&&(V!==0?(va("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=V,V=0):Le=0);let Qe,et,ct,_t,wt,ft,$t,vn,ti,zn=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(Q!==null)Qe=Q.max.x-Q.min.x,et=Q.max.y-Q.min.y,ct=Q.isBox3?Q.max.z-Q.min.z:1,_t=Q.min.x,wt=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{let Bi=Math.pow(2,-V);Qe=Math.floor(zn.width*Bi),et=Math.floor(zn.height*Bi),b.isDataArrayTexture?ct=zn.depth:b.isData3DTexture?ct=Math.floor(zn.depth*Bi):ct=1,_t=0,wt=0,ft=0}J!==null?($t=J.x,vn=J.y,ti=J.z):($t=0,vn=0,ti=0);let tn=Xt.convert(H.format),Mt=Xt.convert(H.type),An;H.isData3DTexture?(T.setTexture3D(H,0),An=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),An=I.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),An=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let nn=I.getParameter(I.UNPACK_ROW_LENGTH),es=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vs=I.getParameter(I.UNPACK_SKIP_PIXELS),gi=I.getParameter(I.UNPACK_SKIP_ROWS),kn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,zn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_t),I.pixelStorei(I.UNPACK_SKIP_ROWS,wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ft);let Pe=b.isDataArrayTexture||b.isData3DTexture,Fn=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let Bi=je.get(b),li=je.get(H),ci=je.get(Bi.__renderTarget),Ea=je.get(li.__renderTarget);Ue.bindFramebuffer(I.READ_FRAMEBUFFER,ci.__webglFramebuffer),Ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let vs=0;vs<ct;vs++)Pe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.get(b).__webglTexture,V,ft+vs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.get(H).__webglTexture,Le,ti+vs)),I.blitFramebuffer(_t,wt,Qe,et,$t,vn,Qe,et,I.DEPTH_BUFFER_BIT,I.NEAREST);Ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||je.has(b)){let Bi=je.get(b),li=je.get(H);Ue.bindFramebuffer(I.READ_FRAMEBUFFER,Vr),Ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,wa);for(let ci=0;ci<ct;ci++)Pe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bi.__webglTexture,V,ft+ci):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bi.__webglTexture,V),Fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,li.__webglTexture,Le,ti+ci):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,li.__webglTexture,Le),V!==0?I.blitFramebuffer(_t,wt,Qe,et,$t,vn,Qe,et,I.COLOR_BUFFER_BIT,I.NEAREST):Fn?I.copyTexSubImage3D(An,Le,$t,vn,ti+ci,_t,wt,Qe,et):I.copyTexSubImage2D(An,Le,$t,vn,_t,wt,Qe,et);Ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(An,Le,$t,vn,ti,Qe,et,ct,tn,Mt,zn.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(An,Le,$t,vn,ti,Qe,et,ct,tn,zn.data):I.texSubImage3D(An,Le,$t,vn,ti,Qe,et,ct,tn,Mt,zn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Le,$t,vn,Qe,et,tn,Mt,zn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Le,$t,vn,zn.width,zn.height,tn,zn.data):I.texSubImage2D(I.TEXTURE_2D,Le,$t,vn,Qe,et,tn,Mt,zn);I.pixelStorei(I.UNPACK_ROW_LENGTH,nn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,es),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,gi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kn),Le===0&&H.generateMipmaps&&I.generateMipmap(An),Ue.unbindTexture()},this.copyTextureToTexture3D=function(b,H,Q=null,J=null,V=0){return b.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,J=arguments[1]||null,b=arguments[2],H=arguments[3],V=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,H,Q,J,V)},this.initRenderTarget=function(b){je.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Ue.unbindTexture()},this.resetState=function(){U=0,B=0,W=null,Ue.reset(),In.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=cn._getUnpackColorSpace()}};var Mh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ls=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},SM=new ho(-1,1,1,-1,0,1),Kd=class extends Un{constructor(){super(),this.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bn([0,2,0,0,2,0],2))}},wM=new Kd,Hr=class{constructor(e){this._mesh=new bn(wM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yo=class extends ls{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Hr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fl=class extends ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bh=class extends ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yo(Mh),this.copyPass.material.blending=Es,this.clock=new da}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fl!==void 0&&(a instanceof Fl?n=!0:a instanceof bh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wh=class extends ls{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Wt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var J0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mo=class i extends ls{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,a,{type:Ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new ai(r,a,{type:Ui});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new ai(r,a,{type:Ui});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=J0;this.highPassUniforms=cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Mh;this.copyUniforms=cr.clone(h.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Or,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Wt,this.oldClearAlpha=1,this.basic=new ua,this.fsQuad=new Hr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Mo.BlurDirectionX=new De(1,0);Mo.BlurDirectionY=new De(0,1);var Q0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Eh=class extends ls{constructor(){super();let e=Q0;this.uniforms=cr.clone(e.uniforms),this.material=new bl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Hr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},cn.getTransfer(this._outputColorSpace)===Tn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ru?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=k,h=(c,d,v)=>new u(c,d,v),m=Math.PI*2,p=(c,d,v)=>Math.min(v,Math.max(d,c)),f=(c,d,v)=>{let _=p((v-c)/(d-c),0,1);return _*_*(3-2*_)},y=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let d=0;d<4;d++)c+=y();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Wt().setRGB(c[0],c[1],c[2],bi));function g(c,d){c=p(c,0,1)*6;let v=Math.min(5,Math.floor(c));return(d||new Wt).copy(x[v]).lerp(x[v+1],c-v)}let L=new Wt(1,.97,.92),R=c=>1.47+.15*c,E=1.05,z={x:0,z:.34};function U(c){let d=[];for(let v=0;v<3;v++){let _=c+v*m/3;d.push([z.x+E*Math.cos(_),z.z+E*Math.sin(_)])}return d}function B(c,d,v,_,A,F){let O=-(c*v+d*_),D=A/F,X=1-D*D*(1-O*O);if(X<0)return null;let $=D*O-Math.sqrt(X);return[D*c+$*v,D*d+$*_]}function W(c,d){let v=U(c),_=-50,A=0,F=1,O=0,D=!1,X=[];for(let $=0;$<6;$++){let j=null;for(let pe=0;pe<3;pe++){let he=v[pe],ye=v[(pe+1)%3],Fe=ye[0]-he[0],tt=ye[1]-he[1],xt=F*tt-O*Fe;if(Math.abs(xt)<1e-9)continue;let st=((he[0]-_)*tt-(he[1]-A)*Fe)/xt,kt=((he[0]-_)*O-(he[1]-A)*F)/xt;if(st>1e-6&&kt>=0&&kt<=1&&(!j||st<j.t)){let rt=tt,St=-Fe,yt=Math.hypot(rt,St);rt/=yt,St/=yt;let on=(he[0]+ye[0])/2-z.x,Sn=(he[1]+ye[1])/2-z.z;rt*on+St*Sn<0&&(rt=-rt,St=-St),j={t:st,nx:rt,nz:St,s:kt,k:pe}}}if(!j)return null;if(_+=F*j.t,A+=O*j.t,X.push([_,A,j.s,j.k]),D){let pe=B(F,O,-j.nx,-j.nz,d,1);if(pe)return{ein:X[0],aus:[_,A],d:pe};let he=F*j.nx+O*j.nz;F-=2*he*j.nx,O-=2*he*j.nz}else{let pe=B(F,O,j.nx,j.nz,1,d);if(!pe)return null;F=pe[0],O=pe[1],D=!0}}return null}let C=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=W(c,R(.5));if(!d)continue;let v=Math.atan2(d.d[1],d.d[0]);v>.2&&v<w&&d.ein[2]>.3&&d.ein[2]<.7&&(w=v,C=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},me=c=>p((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),ne=P.bruch,se=P.ideen[1]+8e-4,_e={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},G=7,Ie=l?.4:.25,te=-22,ke=[28,45],He=60,lt=-18.5,Vt=-4.6,mn=-8.6,ge=3.6,Ne=1.1,dt=c=>ge*(1-.93*f(mn,Vt,c)),Re=te+.8,ot=lt-.75,mt=ot+.3,It=2.6,Bt=8,Me=1.26,Ce=l?1.4:1.9,I=.55,vt=mt+It+2.45,Te=c=>vt+c*Me,Ve=8.6,Ue=1,Lt=.35,je=1.5,T=9.4,M=1,q=T+(G-1)*M,fe=c=>Ve+(c-3)*Ue,we=c=>je*(c-3)*(c-3)/9,de=c=>2*je*(c-3)/(9*Ue),ht=c=>T+c*M,ze=Math.ceil(He/Ie)+1,at=Math.ceil((q+2)/Ie)+1,Jt=c=>c/(G-1),Ee=[];for(let c=0;c<G;c++)Ee.push(W(C,R(Jt(c))));let qe=Ee[0].ein[0],Ge=[{s:ke[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ke[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ge.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Tt=new Float32Array(G),nt=l?q+1.05:q+.15;function sn(c,d,v){let _=Ge[c];return d!==_.leit?0:c===Ge.length-1?1-f(_.unten_s+.6,_.unten_s+3,v):1}let Xt=h(),In=h(),N=[0,0,0,0];function Xe(c,d,v){let _=d.d[1]/d.d[0],A=d.aus[1],F=d.aus[0],O=fe(c),D=ht(c),X=2*(F+(O-A)/_)-D,$=Math.max(D-X,.5),j=p((v-X)/$,0,1);return v<=X?(N[0]=A+_*(v-F),N[1]=_):v>=D?(N[0]=O,N[1]=0):(N[0]=A+_*(X-F)+_*(v-X-$*j*j*j*(1-.5*j)),N[1]=_*(1-j*j*(3-2*j))),N[2]=j,N[3]=we(c)*f(X,D+1.5,v),N}function ae(c,d,v,_,A){let F=v[c],O=f(1.5,6,d),D=(F.aus[0]+F.d[0]*d)*(1-O)+d*O,X=Xe(c,F,D),$=X[0],j=X[1],pe=X[2],he=X[3],ye=c===3?0:he/we(c);_.set($,-D,he),A.set(1,j,de(c)*ye+.42*Math.sin(Math.PI*pe)).normalize();let Fe=c<G-1?c+1:c-1;X=Xe(Fe,v[Fe],D);let tt=Math.max(.012,Math.hypot(X[0]-$,X[3]-he)/Math.sqrt(1+j*j)*.52),xt=Math.min(tt,Lt)*(1+(c===Ge[0].leit?.78:.55)*Tt[c]*f(T-1.2,T-.2,d)),st=1-f(.8,1.15,tt/Lt);for(let St=0;St<Ge.length;St++){let yt=Ge[St],on=St===Ge.length-1;if(d<yt.oben_s-7||!on&&d>yt.unten_s+6.4)continue;let Sn=f(yt.oben_s-7,yt.oben_s-.8,d)*(on?1:1-f(yt.unten_s+.8,yt.unten_s+6.4,d)),Ke=0,Qt=0;for(let Ae=0;Ae<G;Ae++){let At=1+1.4*sn(St,Ae,d);Ke+=At,Ae<c&&(Qt+=At)}let Gt=1+1.4*sn(St,c,d);Xt.set(Ve+((Qt+Gt/2)/Ke-.5)*yt.b,-d,-.06),_.lerp(Xt,Sn),In.set(1,0,0),A.lerp(In,Sn).normalize(),xt+=(Gt/Ke*yt.b/2*1.02-xt)*Sn,st=Math.max(st,Sn)}let kt=Ge[1].unten_s+.8,rt=p((d-kt)/(He-.15-kt),0,1);return rt>0&&(_.x+=(Ve-_.x)*rt,_.z*=1-rt,xt=Math.max(.012,xt*(1-rt)*(1+1.8*rt))),[xt,st]}let xe=new Float32Array(ze*G*4),Ze=new Float32Array(ze*G*4),Ye=h(),zt=h(),Dn=Ee;function ni(c,d){Dn=c;for(let v=0;v<G;v++)for(let _=0;_<d;_++){let A=ae(v,_*Ie,c,Ye,zt),F=(v*ze+_)*4;xe[F]=Ye.x,xe[F+1]=Ye.y,xe[F+2]=Ye.z,xe[F+3]=A[0],Ze[F]=zt.x,Ze[F+1]=zt.y,Ze[F+2]=zt.z,Ze[F+3]=A[1]}}ni(Ee,ze);function gn(c){let d=new oo(c,ze,G,Ji,ps);return d.minFilter=d.magFilter=Di,d.needsUpdate=!0,d}let Ni=gn(xe),Qi=gn(Ze),bo=!1;function Nl(c,d){let[v,_]=Ge,A=1-Math.exp(-d*7),F=[f(nt,nt+.6,c)*(1-f(v.unten_s+2,v.unten_s+4,c)),f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(_.unten_s+2,_.unten_s+4,c))],O=!1;[v.leit,_.leit].forEach((D,X)=>{let $=Tt[D]+(F[X]-Tt[D])*A;Math.abs(F[X]-$)<.002&&($=F[X]),$!==Tt[D]&&(Tt[D]=$,O=!0)}),it.uLeitA.value=Tt[v.leit],it.uLeitB.value=Tt[_.leit],(O||!bo)&&(bo=!0,ni(Dn,ze),Ni.needsUpdate=!0,Qi.needsUpdate=!0)}let On=new _h({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Sa=window.devicePixelRatio||1,Bl=Math.min(Sa,l?1.5:2),Ol=Math.min(Sa,l?1:1.25),ji=(function(){let c=[Bl];[1.5,1.25,1].forEach(_=>{_<c[c.length-1]-.01&&_>=Ol-.01&&c.push(_)});let d=c.map(_=>({pr:_,schein:1,menge:1})),v=c[c.length-1];return d.push({pr:v,schein:.62,menge:1},{pr:v,schein:.62,menge:.55}),d})(),Hs=1;On.setPixelRatio(ji[0].pr),On.setClearColor(0,1);let Ln=new ll,Ft=new Li(45,1,.05,300),it={uFront:{value:te},uZeit:{value:0},uMaus:{value:new De(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:Ni},tB:{value:Qi},uWelle0:{value:new Pn(0,0,0,-99)},uWelle1:{value:new Pn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new Pn(0,22,0,0)},uStrahlL:{value:new Pn(0,0,0,0)},uRingL:{value:new Pn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},gs=(c,d)=>{let v={};return c.forEach(_=>{v[_]=it[_]}),Object.assign(v,d||{})},ei={blending:Or,depthWrite:!1,depthTest:!1,transparent:!0},Ei=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Vr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,wa=`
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
      return mix(scharf, unscharf, w); }`,H=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ze}.0; const float NB = ${G}.0; const float DS = ${Ie.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ge[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ge[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let c=G*ze*2,d=new Float32Array(c),v=new Float32Array(c),_=new Float32Array(c),A=[];for(let rt=0,St=0;rt<G;rt++)for(let yt=0;yt<ze;yt++)for(let on=0;on<2;on++,St++)d[St]=yt*Ie,v[St]=on?1:-1,_[St]=rt;for(let rt=0;rt<G;rt++)for(let St=0;St<ze-1;St++){let yt=(rt*ze+St)*2;A.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2)}let F=new Un;F.setAttribute("position",new Pt(new Float32Array(c*3),3)),F.setAttribute("aS",new Pt(d,1)),F.setAttribute("aU",new Pt(v,1)),F.setAttribute("aI",new Pt(_,1)),F.setIndex(A);let O=new bn(F,new Yt(Object.assign({side:di,uniforms:gs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Ei+Vr+H+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ei+`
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
          gl_FragColor = vec4(c, 1.0); }`},ei)));O.frustumCulled=!1,O.renderOrder=3,Ln.add(O),it.bandHell=O.material.uniforms.uHell;let D=l?900:2600,X=D*2,$=new Float32Array(X),j=new Float32Array(X),pe=new Float32Array(X),he=new Float32Array(X),ye=new Float32Array(X),Fe=new Float32Array(X);for(let rt=0;rt<D;rt++){let St=Math.floor(y()*G),yt=y()*He,on=(y()*2-1)*.95,Sn=1.6+y()*3.4,Ke=y()*100;for(let Qt=0;Qt<2;Qt++){let Gt=rt*2+Qt;$[Gt]=St,j[Gt]=yt,pe[Gt]=on,he[Gt]=Sn,ye[Gt]=Ke,Fe[Gt]=Qt}}let tt=new Un;tt.setAttribute("position",new Pt(new Float32Array(X*3),3)),[["aI",$],["aS0",j],["aU",pe],["aV",he],["aK",ye],["aEnde",Fe]].forEach(rt=>tt.setAttribute(rt[0],new Pt(rt[1],1)));let xt=rt=>new Yt(Object.assign({uniforms:gs(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ei+Vr+H+wa+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${He.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${rt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:rt?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},ei)),st=new ar(tt,xt(!1)),kt=new Fr(tt,xt(!0));st.frustumCulled=kt.frustumCulled=!1,st.renderOrder=kt.renderOrder=4,Ln.add(st,kt),it.flussGroesse=kt.material.uniforms.uGroesse})();let Q=(function(){let c=l?240:420,d=c*2,v=new Float32Array(d),_=new Float32Array(d),A=[],F=mt-.3,O=qe+.02;for(let j=0;j<c;j++)for(let pe=0;pe<2;pe++)v[j*2+pe]=F+(O-F)*j/(c-1),_[j*2+pe]=pe?1:-1;for(let j=0;j<c-1;j++){let pe=j*2;A.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let D=new Un;D.setAttribute("position",new Pt(new Float32Array(d*3),3)),D.setAttribute("aS",new Pt(v,1)),D.setAttribute("aSeite",new Pt(_,1)),D.setIndex(A);let X=[];for(let j=0;j<Bt;j++)X.push(new Pn(99,0,99,0));let $=new bn(D,new Yt(Object.assign({side:di,uniforms:gs(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:X}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ei+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Bt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Bt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(mt-.06).toFixed(3)}, ${(mt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ei)));return $.frustumCulled=!1,$.renderOrder=6,$.visible=!1,Ln.add($),$})(),J=.46,V=h(1,0,0),Le=h(0,Math.sin(J),-Math.cos(J)),Qe=h(0,Math.cos(J),Math.sin(J)),et=l?.7:1.02,ct=.085,_t=new bn(new $i(2*et+1.8,2*et+1.8),new Yt(Object.assign({side:di,uniforms:{uZeit:it.uZeit,uR:{value:et},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:et+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ei+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ei)));_t.rotation.x=-Math.PI/2+J,_t.renderOrder=5,_t.frustumCulled=!1,_t.visible=!1,Ln.add(_t);let wt=new bn(new $i(1,1),new Yt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ei)));wt.renderOrder=11,wt.frustumCulled=!1,wt.visible=!1,Ln.add(wt);let ft=new bn(new $i(16,16),new Yt(Object.assign({side:di,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ei)));ft.rotation.x=-Math.PI/2+J,ft.renderOrder=8,ft.frustumCulled=!1,ft.visible=!1,Ln.add(ft);let $t=_e.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new Pn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),vn=(function(){let c=l?56:90,d=Bt*c*2,v=new Float32Array(d),_=new Float32Array(d),A=new Float32Array(d),F=[];for(let $=0,j=0;$<Bt;$++)for(let pe=0;pe<c;pe++)for(let he=0;he<2;he++,j++)v[j]=$,_[j]=pe/(c-1),A[j]=he?1:-1;for(let $=0;$<Bt;$++)for(let j=0;j<c-1;j++){let pe=($*c+j)*2;F.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let O=new Un;O.setAttribute("position",new Pt(new Float32Array(d*3),3)),O.setAttribute("aJ",new Pt(v,1)),O.setAttribute("aT",new Pt(_,1)),O.setAttribute("aSeite",new Pt(A,1)),O.setIndex(F);let D=$=>$t.map(j=>j.p[$]),X=new bn(O,new Yt(Object.assign({side:di,uniforms:gs(["uFront","uZeit"],{uP0:{value:D(0)},uP1:{value:D(1)},uP2:{value:D(2)},uP3:{value:D(3)},uZ:{value:$t.map($=>$.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${Bt}]; uniform vec3 uP1[${Bt}]; uniform vec3 uP2[${Bt}]; uniform vec3 uP3[${Bt}]; uniform vec4 uZ[${Bt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ei+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ei)));return X.frustumCulled=!1,X.renderOrder=6,X.visible=!1,Ln.add(X),X})();function ti(c,d,v){let _=1-d,[A,F,O,D]=c.p;return v.set(_*_*_*A.x+3*_*_*d*F.x+3*_*d*d*O.x+d*d*d*D.x,_*_*_*A.y+3*_*_*d*F.y+3*_*d*d*O.y+d*d*d*D.y,_*_*_*A.z+3*_*_*d*F.z+3*_*d*d*O.z+d*d*d*D.z)}function zn(c){$t.forEach(function(d,v){let _=Te(v),A=(c?.98:1.5)+(c?.1:.2)*(v*7%3)/2,F=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][v]*(c?.45:1),O=(c?1.75:2.05)+.14*(v*5%3),[D,X,$,j]=d.p;j.set(0,-(_-I),0),D.set(d.seite*A,j.y+O,F),X.set(D.x*.42,D.y-.22,D.z*.42),$.copy(j),$.y+=.95})}let tn=Ah();tn.visible=!1;let Mt=l?8:16,An=14,nn=(function(){let c=Mt*(An+1)*2,d=new Float32Array(c*3),v=new Float32Array(c*3),_=new Float32Array(c),A=new Float32Array(c),F=new Float32Array(c),O=new Float32Array(c),D=[];for(let pe=0;pe<Mt;pe++)for(let he=0;he<=An;he++)for(let ye=0;ye<2;ye++){let Fe=(pe*(An+1)+he)*2+ye;_[Fe]=ye?1:-1,A[Fe]=he/An}for(let pe=0;pe<Mt;pe++)for(let he=0;he<An;he++){let ye=(pe*(An+1)+he)*2;D.push(ye,ye+1,ye+2,ye+1,ye+3,ye+2)}let X=new Un;X.setAttribute("position",new Pt(d,3).setUsage(ms)),X.setAttribute("aTan",new Pt(v,3).setUsage(ms)),X.setAttribute("aSeite",new Pt(_,1)),X.setAttribute("aK",new Pt(A,1)),X.setAttribute("aA",new Pt(F,1).setUsage(ms)),X.setAttribute("aB",new Pt(O,1).setUsage(ms)),X.setIndex(D);let $=new bn(X,new Yt(Object.assign({side:di,uniforms:gs(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ei)));$.frustumCulled=!1,$.renderOrder=7,$.visible=!1,Ln.add($);let j=[];for(let pe=Mt-1;pe>=0;pe--)j.push(pe);return{m:$,g:X,pos:d,tan:v,aa:F,bb:O,frei:j}})();function es(){return nn.frei.length?nn.frei.pop():-1}function Vs(c){c.schweif>=0&&(nn.frei.push(c.schweif),c.schweif=-1)}let gi=[-1,-.9,1.5,1.6],kn=l?88:156,Pe=[],Fn=new Un,Bi=new Float32Array(kn*6),li=new Float32Array(kn*2),ci=new Float32Array(kn*2),Ea=new Float32Array(kn*2),vs=new Float32Array(kn*2);(function(){let c=_e.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],v=[.24,.36,.48,.9],_=0,A=0;for(let O=0;O<kn;O++){let D=(O+y()*.8)/kn,X=!1,$=D<.55?.26+.58*D/.55:.84+.145*(D-.55)/.45,j,pe,he;if(X)j=d[O][0],pe=d[O][1],he=d[O][2];else{let Qt=y()*m,Gt=(.55+.45*y())*(.85+.75*$);j=Math.cos(Qt)*Gt*(l?1:1.3),pe=Math.sin(Qt)*Gt*(l?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),he=S()*1}let ye=$-.25*y()*y(),Fe=y()*m,tt=Math.acos(y()*2-1),xt=(l?1.3:1.75)+Math.pow(y(),.8)*(l?1.25:2.15),st=h(Math.sin(tt)*Math.cos(Fe)*xt*(l?.85:1.25),Math.cos(tt)*xt,Math.sin(tt)*Math.sin(Fe)*xt);st.y<0?st.y*=.4:l&&(st.y*=1.4);let kt="",rt=$>.84?.1+.04*y():.14+.04*y(),St=y()*100,yt=y(),on=Math.pow(y(),2.6),Sn=.62+.45*yt+1*on,Ke=.42+1.9*on;Pe.push({g:$,auf:Math.max(0,$-ye),reise:rt,ab:h(j,pe,he),heim:h(),weit:st,k:St,gr:Sn,hell:Ke,text:kt,versteckt:!X,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Ea[O*2+1]=1}Pe.forEach(function(O){let D=O.k*.6180339%1;O.geb=p(Math.min(.74*D,.06+1.5*(O.g-O.reise)-.1),0,.74)}),Fn.setAttribute("position",new Pt(Bi,3).setUsage(ms)),Fn.setAttribute("aA",new Pt(li,1).setUsage(ms)),Fn.setAttribute("aG",new Pt(ci,1)),Fn.setAttribute("aEnde",new Pt(Ea,1)),Fn.setAttribute("aS",new Pt(vs,1).setUsage(ms));for(let O=0;O<kn;O++)ci[O*2]=ci[O*2+1]=Pe[O].gr;let F=new Float32Array(kn*2);for(let O=0;O<kn;O++)F[O*2]=F[O*2+1]=Pe[O].k;Fn.setAttribute("aK",new Pt(F,1))})();let Th=(function(){let c=_=>new Yt(Object.assign({uniforms:gs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ei+Vr+wa+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${_?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${_?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ei)),d=new Fr(Fn,c(!0)),v=new ar(Fn,c(!1));return d.frustumCulled=v.frustumCulled=!1,d.renderOrder=v.renderOrder=7,Ln.add(d,v),it.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:v}})(),Ta=(function(){let c=l?3200:8200,d=new Float32Array(c*3),v=new Float32Array(c),_=new Float32Array(c),A=new Float32Array(c);for(let j=0;j<c;j++){let pe=te-12+y()*(He-te+26),he=pe<3,ye=(he?5.2:5)+Math.pow(y(),.65)*17,Fe=y()*m;he&&Math.sin(Fe)*ye>1.2&&(Fe=-Fe),d.set([Math.cos(Fe)*ye+Ve*f(1,9,pe),-pe,Math.sin(Fe)*ye],j*3),v[j]=y()*100,_[j]=(.2+y()*.42)*(1+1.6*f(0,He,pe)),A[j]=pe<0?0:f(0,20,pe)*(y()<.55?1:0)}let F=new Un;F.setAttribute("position",new Pt(d,3)),F.setAttribute("aK",new Pt(v,1)),F.setAttribute("aH",new Pt(_,1)),F.setAttribute("aF",new Pt(A,1));let O={value:1},D=()=>{let j=new Fr(F,new Yt(Object.assign({uniforms:gs(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:O,uDa:{value:1}}),vertexShader:Ei+Vr+wa+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ei)));return j.frustumCulled=!1,j.renderOrder=1,Ln.add(j),j},X=D(),$=D();return $.visible=!1,it.leereGroesse=O,{a:X,b:$}})(),So=(function(){let c=l?1300:3400,d=l?8:20,v=l?260:620,_=c+d+v,A=new Float32Array(_*3),F=new Float32Array(_),O=new Float32Array(_),D=new Float32Array(_);for(let ye=0;ye<c;ye++){let Fe=y()<.2,tt=Fe?te-5+y()*(mt+5-te+5):te-3+y()*(qe+.5-te+3),xt=Fe?3.8+y()*5.4:.3+3.3*y(),st=y()*m,kt=Math.cos(st)*xt,rt=Math.sin(st)*xt;rt>.8&&Math.abs(kt)<2.4&&(rt=-rt),A.set([kt,-tt,rt],ye*3),F[ye]=y()*100,O[ye]=.35+.9*Math.pow(y(),2.2)}{let ye=(tt,xt)=>{let st=Math.sin(tt*12.9898+xt*78.233)*43758.5453;return st-Math.floor(st)},Fe=(Re+ot)/2;for(let tt=0;tt<d;tt++){let xt=c+tt,st=ye(tt,1)*2-1,kt=ye(tt,2)*m,rt=Math.sqrt(1-st*st),St=4.3+1.2*ye(tt,3),yt=rt*Math.cos(kt),on=rt*Math.sin(kt)*.8,Sn=st;Sn>.55&&(Sn=-Sn),A.set([yt*St,-Fe+on*St,Sn*St],xt*3),F[xt]=ye(tt,4)*100,O[xt]=4+3*ye(tt,5)}for(let tt=0;tt<v;tt++){let xt=c+d+tt,st=ye(tt,6)*m,kt=(ye(tt,7)<.7?.17:.5)*Math.sqrt(ye(tt,8)),rt=mt+.2+ye(tt,9)*(qe+.1-mt-.2);A.set([Math.cos(st)*kt,-rt,Math.sin(st)*kt],xt*3),F[xt]=ye(tt,10)*100,O[xt]=1,D[xt]=1}}let X=new Un;X.setAttribute("position",new Pt(A,3)),X.setAttribute("aK",new Pt(F,1)),X.setAttribute("aH",new Pt(O,1)),X.setAttribute("aT",new Pt(D,1));let $={value:1},j=()=>{let ye=new Fr(X,new Yt(Object.assign({uniforms:gs(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:$,uHell:{value:1}}),vertexShader:Ei+Vr+wa+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(J).toFixed(4)}, ${Math.sin(J).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ei)));return ye.frustumCulled=!1,ye.renderOrder=2,Ln.add(ye),ye},pe=j(),he=j();return he.visible=!1,it.staubGroesse=$,{a:pe,b:he}})(),Aa=new bn(new Ml(150,40,20),new Yt({side:wi,depthWrite:!1,depthTest:!1,blending:Or,transparent:!0,uniforms:gs(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ei+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Aa.renderOrder=0,Aa.frustumCulled=!1,Ln.add(Aa);function Ah(){let c=new bn(new $i(1,1),new Yt(Object.assign({uniforms:{uZeit:it.uZeit,uSp:it.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new De(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ei+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ei)));return c.frustumCulled=!1,c.renderOrder=9,Ln.add(c),c}function Rh(c,d,v,_,A){let F=c.material.uniforms,O=2*(_*3.2+36);F.uKern.value=v,F.uHof.value=_,F.uPx.value=O,c.position.copy(d),c.scale.setScalar(O*A)}let Ra=Ah(),zl=Ah(),$d=h(Ve,-He,0),ur=1,Ca=new Bs;Ca.position.set(z.z,-z.x,0);let Pa=U(C).map(c=>new De(c[1]-z.z,-(c[0]-z.x))),Jd=(function(){let c=new co(Pa),d=new yl(c,{depth:2*ur-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-ur+.07),d.computeVertexNormals(),d})(),Qd=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Ch=new ai(4,4,{type:Ui,depthBuffer:!1}),Gr=new Yt({transparent:!0,depthWrite:!1,depthTest:!1,side:ws,uniforms:{tHinter:{value:Ch.texture},uAufl:{value:new De(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new k},uZeit:it.uZeit,uSp:it.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ei+Qd+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),jd=new Yt(Object.assign({side:wi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Qd+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ei)),wo=new bn(Jd,Gr),Ph=new bn(Jd,jd);wo.renderOrder=12,Ph.renderOrder=8;let Eo=(function(){let c=[],d=[],v=[];for(let D=0;D<3;D++){let X=Pa[D],$=Pa[(D+1)%3];v.push([X.x,X.y,ur,$.x,$.y,ur])}for(let D=0;D<3;D++){let X=Pa[D];v.push([X.x,X.y,ur,X.x,X.y,-ur])}for(let D=0;D<3;D++){let X=Pa[D],$=Pa[(D+1)%3];v.push([X.x,X.y,-ur,$.x,$.y,-ur])}let _=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],A=[.18,.36,.54,.7,.7,.7,.82,.91,1];v.forEach((D,X)=>{let $=X<3?_[X]:X<6?.54:[.7,.8,.9][X-6],j=X<3?A[X]:X<6?.7:[.8,.9,1][X-6];c.push(...D),d.push($,j)});let F=new Un;F.setAttribute("position",new Bn(c,3)),F.setAttribute("aL",new Bn(d,1));let O=new ar(F,new Yt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ei)));return O.renderOrder=13,O})();Ca.add(Ph,wo,Eo),Ln.add(Ca);let Ia=new Un,Ih=new Float32Array((G+1)*2*3),Lh=new Float32Array((G+1)*2*3),Dh=new Float32Array((G+1)*2),kl=new Wt;{let c=[];for(let d=0;d<G;d++){let v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}Ia.setIndex(c);for(let d=0;d<=G;d++)g((d-.5)/(G-1),kl).lerp(L,.35),Lh.set([1,.97,.92],d*6),Lh.set([kl.r,kl.g,kl.b],d*6+3),Dh[d*2]=0,Dh[d*2+1]=1}Ia.setAttribute("position",new Pt(Ih,3).setUsage(ms)),Ia.setAttribute("color",new Pt(Lh,3)),Ia.setAttribute("aD",new Pt(Dh,1));let To=new bn(Ia,new Yt(Object.assign({side:di,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:it.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ei)));To.frustumCulled=!1,To.renderOrder=10,Ln.add(To);function ep(c){for(let v=0;v<=G;v++){let _=c[Math.min(v,G-1)],A=c[Math.max(v-1,0)],F=(v/G-.5)*2*.07;Ih.set([_.ein[1]+F,-_.ein[0],0],v*6);let O=(_.aus[1]+A.aus[1])/2,D=-(_.aus[0]+A.aus[0])/2,X=v===0?_.aus[1]-(c[1].aus[1]-_.aus[1])*.5:v===G?A.aus[1]+(A.aus[1]-c[G-2].aus[1])*.5:O,$=v===0?-_.aus[0]+(c[1].aus[0]-_.aus[0])*.5:v===G?-A.aus[0]-(A.aus[0]-c[G-2].aus[0])*.5:D;Ih.set([X,$,0],v*6+3)}Ia.attributes.position.needsUpdate=!0}ep(Ee),Gr.uniforms.uEin.value.set(Ee[0].ein[1],-Ee[0].ein[0],0);let hr=h((Ee[0].aus[1]+Ee[G-1].aus[1])/2,-(Ee[0].aus[0]+Ee[G-1].aus[0])/2,0),Gs=new bn(new $i(15,15),new Yt(Object.assign({uniforms:{uZeit:it.uZeit,uSp:it.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ei+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ei)));Gs.position.copy(hr),Gs.frustumCulled=!1,Gs.renderOrder=14,Ln.add(Gs);let Ts=new bn(new $i(56,56),new Yt(Object.assign({side:di,uniforms:{uSp:it.uSp,uZeit:it.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ei+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ei)));Ts.position.copy(hr),Ts.frustumCulled=!1,Ts.renderOrder=14,Ln.add(Ts);let tp=[wo,Gs,Ts];function j0(c){let d=[];for(let v=0;v<G;v++)d.push(W(c,R(Jt(v)))||Ee[v]);ni(d,at),Ni.needsUpdate=!0,Qi.needsUpdate=!0,ep(d)}let eg=new wl,Hl=null;function tg(){return Hl||(Hl=new Promise(function(c){try{let d=navigator.userAgent,v=/^((?!chrome|android).)*safari/i.test(d),_=v?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||v&&_<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(A){let F=document.createElement("canvas");F.width=1,F.height=2;let O=F.getContext("2d");O.drawImage(A,0,0);let D=O.getImageData(0,0,1,1).data;c(D[2]>200&&D[0]<50)},function(){c(!1)})}catch{c(!1)}}),Hl)}function Vl(c,d){let v=new Si;v.colorSpace=bi,v.anisotropy=4;let _=function(){let O=function(){try{On.initTexture(v)}catch{}};window.requestIdleCallback?requestIdleCallback(O,{timeout:1500}):setTimeout(O,60)},A=function(){eg.load(c,function(O){v.image=O.image,v.flipY=!0,v.needsUpdate=!0,_()})},F=function(){tg().then(function(O){if(!O){A();return}fetch(c).then(function(D){if(!D.ok)throw new Error(D.status);return D.blob()}).then(function(D){return createImageBitmap(D,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(D){v.image=D,v.flipY=!1,v.needsUpdate=!0,_()}).catch(A)})};return d>0?setTimeout(F,d):F(),v}let Gl=new oo(new Uint8Array([6,7,10,255]),1,1);Gl.needsUpdate=!0,Ge.forEach(function(c){let d=new Bs;d.position.set(Ve,-c.s,0),Ln.add(d);let v=new bn(new $i(c.b,c.h),new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:_u,blendSrc:yu,blendDst:io,uniforms:{uBild:{value:Gl},uBild2:{value:Gl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:it.uZeit,uSp:it.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ei+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));v.renderOrder=15,v.frustumCulled=!1;let _=new bn(new $i(c.b+5,c.h+5),new Yt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new De(c.b/(c.b+5),c.h/(c.h+5))},uZeit:it.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ei)));_.position.z=-.08,_.renderOrder=2,_.frustumCulled=!1,d.add(_,v);let A=new bn(Ts.geometry,Ts.material.clone());A.position.z=-.12,A.renderOrder=14,A.frustumCulled=!1,A.visible=!1,d.add(A),c.ring=A,c.moment=-99,c.gruppe=d,c.flaeche=v.material.uniforms,c.schein=_.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Uh=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),fr=[],Wl=0,ql=0,ng=Vl(Uh[0]);Ge[0].flaeche.uBild.value=ng;let ig=Vl("/assets/img/ref-golf-film.webp");Ge[1].flaeche.uBild.value=ig;let Oi=null,Ao=null;function sg(){Oi||(Oi=document.createElement("video"),Oi.muted=!0,Oi.loop=!0,Oi.playsInline=!0,Oi.setAttribute("playsinline",""),Oi.preload="auto",Oi.src="/assets/img/ref-golf-film.mp4",Oi.addEventListener("playing",function(){Ao||(Ao=new ul(Oi),Ao.colorSpace=bi,Ge[1].flaeche.uBild2.value=Ao)}))}let rg=new ai(4,4,{type:Ui,samples:l?0:4}),Wr=new Sh(On,rg);Wr.addPass(new wh(Ln,Ft));let ts=new Mo(new De(256,256),.5,.6,.78);Wr.addPass(ts),(function(){let c=[1.36,2.45,3.53,4.6,5.7];ts.separableBlurMaterials.forEach(d=>d.dispose()),ts.separableBlurMaterials=c.map(function(d){let v=Math.ceil(d*3)+1,_=ts.getSeperableBlurMaterial(v),A=[];for(let F=0;F<v;F++)A.push(Math.exp(-.5*F*F/(d*d)));return _.uniforms.gaussianCoefficients.value=A,_}),ts.threshold=.6,ts.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=ts.compositeMaterial;ts.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new De(1,1))};let d=(A,F)=>`bik(blurTexture${A}, vUv, uTexel[${F}])`,v=A=>`texture2D(blurTexture${A}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${v(1)} + bloomFactors[1] * ${l?v(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let _=ts.setSize.bind(ts);ts.setSize=function(A,F){_(Math.max(8,Math.round(A*Hs)),Math.max(8,Math.round(F*Hs))),ts.renderTargetsVertical.forEach((O,D)=>{c.uniforms.uTexel.value[D].set(1/O.width,1/O.height)})}})(),On.toneMapping=fo,On.toneMappingExposure=1,Wr.addPass(new Eh);let Fh=new yo({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Wr.addPass(Fh);function ag(c){let d=c==="p",v=d?4:8,_=null,A,F,O,D,X,$,j,pe,he,ye,Fe,tt=[],xt=!1,st=!1,kt=!1,rt=0,St=0;try{xt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let yt=d?.8:.5,on=()=>xt||kt?0:yt*(1-.8*rt)*(1-.85*St),Sn=le=>440*Math.pow(2,(le-69)/12),Ke=0,Qt=0,Gt=0,Ae=0,At=0,Dt=0,ln=0,xn=0,en=0;function Ut(le,Se){let be=Math.floor(_.sampleRate*le),$e=_.createBuffer(2,be,_.sampleRate);for(let gt=0;gt<2;gt++){let Rt=$e.getChannelData(gt);for(let fn=0;fn<be;fn++)Rt[fn]=(Math.random()*2-1)*(Se?Math.pow(1-fn/be,Se):1)}return $e}let ii={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Wn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],ki=["F","C","Dm","Bb"],$n={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Hi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],$r=60/76/4,dn=0,un=0,Jn="Dm",Ti=!0,Vi=0,is=0,_i=0,ys=[],Us=[38,45,50,52,57,62,64,69],Ht=[38,45,50,54,57,62,64,69],Rn=[38,45,50,54,57,62,66,69],_n=[33,45,52,57,61,64,69,73],Cn=[Rn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],_n],pn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],re=0,bt=0,Hn=0,hn=2.5,qn=-1,wn=0,yn=0,Xn=0,Ci=0,yi=0,si=0,qt=d?ii.Dm.pad:Us;function Vn(){let le=window.AudioContext||window.webkitAudioContext;if(!le)return!1;_=(function(){try{return new le(l?{latencyHint:"playback"}:{})}catch{return new le}})(),A=_.createGain(),A.gain.value=0;let Se=_.createDynamicsCompressor();Se.threshold.value=-16,Se.ratio.value=4,Se.attack.value=.01,Se.release.value=.3,O=_.createAnalyser(),O.fftSize=1024,A.connect(Se),Se.connect(O),O.connect(_.destination),F=_.createConvolver(),F.buffer=Ut(4.2,2.4);let be=_.createGain();be.gain.value=.55,F.connect(be),be.connect(A),X=_.createBiquadFilter(),X.type="lowpass",X.frequency.value=220,X.Q.value=.4,X.connect(A),X.connect(F),D=_.createGain(),D.gain.value=1,D.connect(X),$=_.createOscillator(),$.frequency.value=5,j=_.createGain(),j.gain.value=0,$.connect(j),j.connect(D.gain),$.start();for(let Rt=0;Rt<v;Rt++){let fn=_.createGain();fn.gain.value=0,fn.connect(D);let Qn=[-6,7].map(function(Ai){let Y=_.createOscillator();return Y.type="sawtooth",Y.frequency.value=Sn(qt[Rt]),Y.detune.value=Ai+(Rt-v/2)*1.3,Y.connect(fn),Y.start(),Y}),Wi=_.createOscillator(),jn=_.createGain();Wi.frequency.value=.05+Rt*.021,jn.gain.value=.008,Wi.connect(jn),jn.connect(fn.gain),Wi.start(),tt.push({g:fn,os:Qn})}Fe=Ut(2,0);let $e=_.createBufferSource();$e.buffer=Fe,$e.loop=!0,he=_.createBiquadFilter(),he.type="bandpass",he.frequency.value=500,he.Q.value=.7,pe=_.createGain(),pe.gain.value=0,$e.connect(he),he.connect(pe),pe.connect(A),pe.connect(F);let gt=_.createBiquadFilter();return gt.type="highpass",gt.frequency.value=4200,ye=_.createGain(),ye.gain.value=0,$e.connect(gt),gt.connect(ye),ye.connect(A),ye.connect(F),$e.start(),!0}function pt(le,Se,be){qt=le,tt.forEach(($e,gt)=>$e.os.forEach(Rt=>Rt.frequency.setTargetAtTime(Sn(le[gt]),be,Se)))}function Z(le,Se,be){tt.forEach(($e,gt)=>$e.g.gain.setTargetAtTime(le[gt]||0,be,Se))}function oe(le,Se,be,$e,gt,Rt,fn){if(!st||xt||!(Se>0))return;let Qn=Math.max(_.currentTime,be||0),Wi=Sn(le),jn=$e||1.6,Ai=gt||.006,Y=_.createGain();Y.gain.setValueAtTime(1e-4,Qn),Y.gain.exponentialRampToValueAtTime(Se,Qn+Ai),Y.gain.exponentialRampToValueAtTime(1e-4,Qn+Ai+jn);let ie=_.createBiquadFilter();ie.type="lowpass",ie.frequency.value=Math.min(9e3,Wi*(Rt||4)),ie.Q.value=.3,ie.connect(Y);let ee=_.createOscillator();ee.type=fn||"triangle",ee.frequency.value=Wi,ee.connect(ie);let K=_.createOscillator(),ue=_.createGain();K.type="sine",K.frequency.value=Wi*2,ue.gain.value=.16,K.connect(ue),ue.connect(ie);let ce=Y;if(_.createStereoPanner){let We=_.createStereoPanner();We.pan.value=Math.random()-.5,Y.connect(We),ce=We}let ve=_.createGain();ve.gain.value=.55,ce.connect(ve),ve.connect(A),ce.connect(F),ee.start(Qn),K.start(Qn),ee.stop(Qn+Ai+jn+.1),K.stop(Qn+Ai+jn+.1)}function Be(le,Se,be,$e){if(!st||xt||!(Se>0))return;let gt=Math.max(_.currentTime,be||0),Rt=_.createOscillator(),fn=_.createGain();Rt.type="sine",Rt.frequency.value=Sn(le),fn.gain.setValueAtTime(1e-4,gt),fn.gain.exponentialRampToValueAtTime(Se,gt+.012),fn.gain.exponentialRampToValueAtTime(1e-4,gt+$e),Rt.connect(fn),fn.connect(A),Rt.start(gt),Rt.stop(gt+$e+.1)}function Nt(le,Se,be,$e,gt,Rt,fn){if(!st||xt||!(le>0))return;let Qn=Math.max(_.currentTime,Se||0),Wi=fn||.01,jn=_.createBufferSource(),Ai=_.createBiquadFilter(),Y=_.createGain();jn.buffer=Fe,jn.loop=!0,Ai.type=$e,Ai.frequency.value=gt,Ai.Q.value=Rt||.7,Y.gain.setValueAtTime(1e-4,Qn),Y.gain.exponentialRampToValueAtTime(le,Qn+Wi),Y.gain.exponentialRampToValueAtTime(1e-4,Qn+Wi+be),jn.connect(Ai),Ai.connect(Y),Y.connect(A),Y.connect(F),jn.start(Qn),jn.stop(Qn+Wi+be+.1)}function En(){if(xt||!_&&!Vn())return!1;if(_.state==="suspended"&&_.resume(),!st){st=!0,A.gain.setTargetAtTime(on(),_.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Gi(){return Ke<=1?"Dm":Ke===2?"As":Ke===3?Wn[Gt]:Ke===4?"Cs":ki[Math.floor(Math.max(0,_i-1)/2)%4]}function Fs(le){let Se=un%16;Se===0&&Ke===5&&_i++;let be=Gi();(be!==Jn||Ti)&&(Jn=be,Ti=!1,pt(ii[Jn].pad,.012,le));let $e=ii[Jn],gt=1-Dt;if(ys.length){let Rt=ys.shift();oe(Rt[0],Rt[1],le,Rt[2]),Rt[3]&&oe(Rt[3],Rt[1]*.5,le+$r,Rt[2])}else if(Vi>0&&Ke<=2){Vi--;let Rt=p(Math.floor(Qt*Hi.length)+[0,1,0,2][is++%4]-1,0,Hi.length-1);oe(Hi[Rt],.05+.04*Qt,le,1.1)}if(Ke===0)Se%8===0&&Math.random()<.5&&oe($e.toene[Math.floor(Math.random()*4)],.04,le,2.6);else if(Ke===1)Se%8===0&&!Vi&&Math.random()<.5&&oe($e.toene[Math.floor(Math.random()*3)]-12,.04,le,2.4);else if(Ke===2)Se%4===0&&oe(Se%8?69:57,.03+.05*At,le,.9),Se%8===0&&Be(33,.08+.1*At,le,.8);else if(Ke===3||Ke===4){(Se===0||Se===8)&&Be($e.pad[0]<34?$e.pad[0]+12:$e.pad[0],.12+.012*Gt,le,1.4);let Rt=Ke===4&&Ae>.5&&ln>.2;if(ln>.06?Rt||Se%2===0:Se%4===0&&Math.random()<.6){let fn=is++;oe($e.toene[[0,1,2,3,2,1][fn%6]]+(Ke===4&&fn%12>5?12:0),(.028+.03*ln)*(1+.5*Ae),le,1)}Ke===4&&Se%4===0&&Be(36,.05+.12*Ae,le,.5)}else{(Se===0||Se===8||Se===14)&&Be($e.pad[0]+12,(Se===14?.1:.16)*(.4+.6*gt),le,1.3),(Se===0||Se===8)&&ln>.05&&Be(31,.16*Math.min(1,ln*2)*gt,le,.22);let Rt=is++;if((ln>.06?Se%2===0:Se%4===0)&&oe($e.toene[[0,2,1,3,2,1,3,2][Rt%8]]+(Rt%16>7?12:0),(.022+.03*ln)*(.3+.7*gt),le,1.1),Se===0||Se===8){let fn=$n[Jn];fn&&oe(fn[Math.max(0,_i-1)%2*2+(Se?1:0)],.05*(.5+.5*gt),le,2.6,.03,3)}}un++}function $s(le,Se){if(xn+=le,xn>.15){xn=0;let be=Ke===0?240:Ke===1?240+420*Qt:Ke===2?700+500*At:Ke===3?900+150*Gt:Ke===4?2100+1500*Ae:500+2900*(1-.75*Dt),$e=Ke<=1?.6+.3*Qt:Ke===2?.95:Ke===3?.8+.04*Gt:Ke===4?1.1+.2*Ae:1.15-.45*Dt;X.frequency.setTargetAtTime(be+2400*en,Se,.4),Z([.1,.085,.075,.065].map(gt=>gt*$e),.6,Se)}for(dn<Se-.5&&(dn=Se+.02);dn<Se+.14;)Fs(dn),dn+=$r}function Sr(le,Se){let be=Ke===4?f(.93,1,Ae):0;if(si-=le,Ke===5){if(Xn+=yn,Xn>1e3&&si<=0){Xn=0,re=(re+1)%Cn.length;let gt=1-.7*Dt;Be(Cn[re][0]+12,.12*gt,Se,1.8),oe(Cn[re][7]+12,.04*gt,Se,3,.08,3),en=Math.max(en,.25*gt)}}else Xn=0;Ke===5||Ke===3?(Ci+=yn,Ci>130&&(Ci=0,oe(qt[2+[0,2,1,3,2,4,3,5][yi++%8]]+12,(.018+.03*ln)*(1-.6*Dt)*(Ke===3?.7:1),Se,1.8,.02,3))):Ci=0;let $e=Ke<=2?Us:Ke===3?Gt>=5?Rn:Gt>=2?Ht:Us:Ke===4?_n:Cn[re];if($e!==qt&&pt($e,.015,Se),xn+=le,xn>.12){xn=0;let gt=Ke===2||Ke===4?1:.72+.6*ln,Rt=[.085,.075,.07,.06,.055,.05,.045,.04],fn=Rt.map(function(Wi,jn){let Ai=Ke===0?jn<2?.5:0:Ke===1?jn<2?.5+.3*Qt:p(Qt*7-(jn-2),0,1)*.9:Ke===2?1+.15*At:Ke===3?1+.05*Gt:Ke===4?(1.25+.35*Ae)*(1-.75*be):(1.2-.6*Dt)*(jn>5?.8:1);return Wi*Ai*gt});Z(fn,Ke===4?.25:.4,Se);let Qn=Ke===0?200:Ke===1?200+700*Qt:Ke===2?950+400*At:Ke===3?1100+170*Gt:Ke===4?(2400+2200*Ae)*(1-.6*be):600+2200*(1-.7*Dt);X.frequency.setTargetAtTime(Qn*.6*(.8+.55*ln)+1300*en,Se,Ke===4?.2:.35),j.gain.setTargetAtTime(Ke===4?.3*Ae*(1-be):0,Se,.2),$.frequency.setTargetAtTime(5+5*Ae,Se,.3),ye.gain.setTargetAtTime(Ke===4?.02*Ae*(1-be):Ke===5?.005*(1-Dt):0,Se,.3)}Ke===4&&(Hn-=le,Hn<=0&&(Hn=.62-.36*Ae,Be(33,(.06+.16*Ae)*(1-be),Se,.28))),hn-=le,hn<=0&&Ke!==4&&Ke!==2&&(hn=Ke===5?2+Math.random()*3:3.5+Math.random()*4,oe(qt[3+Math.floor(Math.random()*5)]+12,(Ke===5?.028:.018)*(1-.5*Dt),Se,3.2,.12,3))}return{start:En,laeuft:()=>st&&!xt,aus:()=>xt,schalte(){xt=!xt;try{sessionStorage.setItem("lw-ton",xt?"aus":"an")}catch{}return xt?(_&&A.gain.setTargetAtTime(0,_.currentTime,.15),st=!1):En(),!xt},takt(le,Se,be,$e,gt){if(!st||xt)return;let Rt=_.currentTime;Math.abs((gt||0)-rt)>.02&&(rt=gt||0,kt||A.gain.setTargetAtTime(on(),Rt,2.2)),Ke=$e?5:Se<P.ideen[0]?0:Se<P.ring[0]?1:Se<P.zuend?2:Se<P.linie?3:4,Se<P.loesungen-.02?Gt=0:Se>=P.linie&&(Gt=8),Se<P.ideen[0]?Qt=0:Se>=P.ring[0]&&(Qt=1),Ae=f(P.linie,ne,Se),At=f(P.ring[0],P.zuend,Se),Dt=f(.84,.97,Se);let fn=Math.min(1,Math.abs(be)*9);if(ln+=(fn-ln)*(1-Math.exp(-le*4)),en*=Math.exp(-le*.55),pe.gain.setTargetAtTime(fn*(d?.06:.1),Rt,.12),he.frequency.setTargetAtTime(350+fn*1500,Rt,.2),!wn){let Qn=document.querySelector(".lw-weg");wn=Math.max(4e3,(Qn?Qn.offsetHeight:0)-innerHeight)}yn=qn<0?0:Math.abs(Se-qn)*wn,qn=Se,d?$s(le,Rt):Sr(le,Rt)},ereignis(le,Se){if(!st||xt)return;let be=_.currentTime;if(d)if(le==="idee")Qt=p(Se,0,1);else if(le==="wunsch"){let $e=p(Math.floor(Qt*Hi.length),0,Hi.length-1);Nt(.05,be,.035,"bandpass",2600,1,.003),oe(Hi[$e],.095,be,2.2,.004),oe(Hi[$e]+7,.045,be+.09,2.2)}else if(le==="ring")Ti=!0,oe(69,.07,be,3,.05),oe(76,.04,be+.1,2.8,.05);else if(le==="enger")Nt(.035,be,1,"bandpass",1400,.8,2.2);else if(le==="zuenden2")Ke=3,Gt=0,un=0,dn=be+.03,Ti=!0,Be(34,.42,be,2.4),Be(46,.2,be,2),Nt(.1,be,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach(($e,gt)=>oe($e,.07,be+.035*gt,3.4)),en=.4;else if(le==="muendung"){Gt=Math.max(Gt,Math.min(8,Se+1)),Ti=!0;let $e=ii[Wn[Gt]];oe($e.toene[3]+12,.055,be,2.6,.02),Be($e.pad[0]<34?$e.pad[0]+12:$e.pad[0],.14,be,1.6)}else if(le==="bruch")Ke=5,_i=0,un=0,dn=be+.03,Ti=!0,is=0,Be(29,.5,be,3.2),Be(41,.3,be,2.8),Nt(.12,be,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach(($e,gt)=>oe($e,.075,be+.03*gt,4.2)),en=1;else if(le==="bahn")ys.length<4&&ys.push([[65,67,69,72,74,77,81][Se%7],.06,2.2]);else if(le==="werk"){let $e=ii[Jn];Be($e.pad[0]+12,.25,be,2.2),Nt(.05,be,2,"highpass",2500,.5,.25),$e.toene.concat([$e.toene[0]+12,$e.toene[2]+12]).forEach((gt,Rt)=>oe(gt+12,.055,be+.04*Rt,3.6)),en=.5}else le==="welle"?ys.length<3&&ys.push([ii[Jn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):le==="zuenden"?(oe(74,.09,be,2.6),oe(81,.05,be+.12,2.4)):le==="funke"?(oe(62,.08,be,2.6),oe(69,.06,be+.14,2.6),oe(74,.05,be+.28,2.8)):le==="feld"?(oe(77,.04,be,2.4),oe(81,.03,be+.12,2.4)):le==="tipp"&&oe([72,74,77,79,81,84][Se%6],.018,be,.7);else if(le==="idee")Qt=p(Se,0,1);else if(le==="wunsch"){let $e=pn[p(Math.floor(Qt*pn.length),0,pn.length-1)];Nt(.05,be,.035,"bandpass",2600,1,.003),oe($e,.09,be,2.6,.006,3),oe($e+7,.04,be+.08,2.4,.01,3),D.gain.setTargetAtTime(1.18,be,.03),D.gain.setTargetAtTime(1,be+.09,.22)}else le==="ring"?(oe(69,.05,be,3.6,.45,2.5),oe(76,.03,be+.1,3.4,.5,2.5)):le==="enger"?Nt(.05,be,1,"bandpass",1400,.8,2.2):le==="zuenden2"?(Be(26,.5,be,2.6),Be(38,.3,be,2.2),Nt(.14,be,1.2,"lowpass",500,.5,.01),[62,69,74].forEach(($e,gt)=>oe($e,.05,be+.02*gt,4,.15,2.5)),en=.5):le==="muendung"?(Gt=Math.max(Gt,Math.min(8,Se+1)),oe([62,64,66,69,71,74,76,78][Se%8],.055,be,3.2,.18,2.5),Be(38,.1,be,1.6)):le==="bruch"?(Ke=5,re=0,bt=0,Be(26,.6,be,3.6),Be(38,.35,be,3.2),Nt(.07,be,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach(($e,gt)=>oe($e,.05,be+.015*gt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach($e=>oe($e[0],.075,be+$e[1],$e[2],.07,3.5)),en=1):le==="bahn"?(re=[0,2,1,3,0,2,3][Se%7],si=2.5,Xn=0,Be(Cn[re][0]+12,.16,be,2),Nt(.03,be,1.2,"highpass",2200,.5,.15),oe([62,66,69,74,78,81,86][Se%7],.06,be,2.8,.05,3),oe(Cn[re][5]+12,.035,be+.12,2.6,.05,3),en=Math.max(en,.4)):le==="werk"?(re=0,si=4,Xn=0,Be(26,.42,be,3),Be(38,.3,be,2.6),Nt(.05,be,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach(($e,gt)=>oe($e,.045,be+.015*gt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach($e=>oe($e[0],.06,be+$e[1],$e[2],.07,3.5)),en=.8):le==="welle"?oe(qt[4+Math.floor(Math.random()*4)]+12,.035,be,2.6,.06,2.5):le==="zuenden"?(oe(74,.06,be,2.8,.02,3),oe(81,.03,be+.1,2.6,.02,3)):le==="funke"?(oe(62,.05,be,3,.05,3),oe(69,.04,be+.15,3,.05,3),oe(74,.035,be+.3,3,.05,3)):le==="feld"?(oe(74,.03,be,2.4,.03,3),oe(81,.02,be+.12,2.4,.03,3)):le==="tipp"&&oe([74,76,78,81,83,86][Se%6],.014,be,.7,.02,2.5)},ducke(le){kt=le,_&&st&&A.gain.setTargetAtTime(on(),_.currentTime,le?.25:.8)},pegel(){if(!O)return 0;let le=new Float32Array(O.fftSize);O.getFloatTimeDomainData(le);let Se=0;for(let be=0;be<le.length;be++)Se+=le[be]*le[be];return Math.sqrt(Se/le.length)},zustand(){return _?_.state:"keiner"},leiser(){return rt},stille(le){Math.abs(le-St)<.01||(St=le,_&&st&&!kt&&A.gain.setTargetAtTime(on(),_.currentTime,.6))},stilleWert(){return St}}}let Zt=r==="p"||r==="q"?ag(r):(function(c){let d=null,v,_,A,F,O=[],D,X,$=!1,j=!1,pe=!1,he=0,ye=0,Fe=0,tt=0,xt=1.5;try{$=sessionStorage.getItem("lw-ton")==="aus"}catch{}let st=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],kt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],rt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],St=0,yt=null,on=-1,Sn=null,Ke=null,Qt=0,Gt=c==="r"||c==="s",Ae=.55,At=0,Dt=()=>$||pe?0:Ae*(1-.8*he)*(1-.85*At)*(1-.75*Qt),ln={};function xn(Y,ie){let ee=Y+"/"+(ie||0);if(ln[ee])return ln[ee];let K=Math.floor(d.sampleRate*Y),ue=ln[ee]=d.createBuffer(2,K,d.sampleRate);for(let ce=0;ce<2;ce++){let ve=ue.getChannelData(ce);for(let We=0;We<K;We++)ve[We]=(Math.random()*2-1)*(ie?Math.pow(1-We/K,ie):1)}return ue}function en(){let Y=window.AudioContext||window.webkitAudioContext;if(!Y)return!1;d=(function(){try{return new Y(l?{latencyHint:"playback"}:{})}catch{return new Y}})(),v=d.createGain(),v.gain.value=0;let ie=d.createDynamicsCompressor();ie.threshold.value=-16,ie.ratio.value=4,ie.attack.value=.01,ie.release.value=.3,F=d.createAnalyser(),F.fftSize=1024,v.connect(ie),ie.connect(F),F.connect(d.destination),A=d.createConvolver(),A.buffer=xn(l?2.4:3.8,2.6);let ee=d.createGain();ee.gain.value=.6,A.connect(ee),ee.connect(v),_=d.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(A),st[0].forEach(function(ue,ce){let ve=d.createGain();ve.gain.value=0,ve.connect(_);let We=[-7,6].map(function(an){let Mn=d.createOscillator();return Mn.type="sawtooth",Mn.frequency.value=ue,Mn.detune.value=an+(ce-2)*1.5,Mn.connect(ve),Mn.start(),Mn}),Oe=d.createOscillator(),Ct=d.createGain();Oe.frequency.value=.05+ce*.023,Ct.gain.value=.012,Oe.connect(Ct),Ct.connect(ve.gain),Oe.start(),O.push({g:ve,os:We})});let K=d.createBufferSource();return K.buffer=xn(2,0),K.loop=!0,X=d.createBiquadFilter(),X.type="bandpass",X.frequency.value=500,X.Q.value=.7,D=d.createGain(),D.gain.value=0,K.connect(X),X.connect(D),D.connect(v),D.connect(A),K.start(),yt=xn(.05,1.5),Gt&&(Sn=xn(.3,2),Ke=xn(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(ue=>xn(ue[0],ue[1])),!0}function Ut(Y,ie,ee,K,ue){if(!j||$)return;let ce=d.currentTime+(ee||0),ve=K||2.4,We=d.createGain();We.gain.setValueAtTime(0,ce),We.gain.linearRampToValueAtTime(ie,ce+.008),We.gain.exponentialRampToValueAtTime(1e-4,ce+ve);let Oe=d.createOscillator();Oe.type="sine",Oe.frequency.value=Y,Oe.connect(We);let Ct=d.createOscillator(),an=d.createGain();Ct.type="sine",Ct.frequency.value=Y*2.76,an.gain.value=.22,Ct.connect(an),an.connect(We);let Mn=We;ue&&(Mn=d.createGain(),We.connect(Mn),ue.push({g:Mn,von:ce,bis:ce+ve}));let Zi=Mn;if(d.createStereoPanner){let Js=d.createStereoPanner();Js.pan.value=Math.random()*1.4-.7,Mn.connect(Js),Zi=Js}let Jr=d.createGain();Jr.gain.value=.45,Zi.connect(Jr),Jr.connect(v),Zi.connect(A),Oe.start(ce),Ct.start(ce),Oe.stop(ce+ve+.1),Ct.stop(ce+ve+.1)}function ii(Y,ie){if(!j||$)return;let ee=d.currentTime;Ut(Y,ie,0,1.1),Y<900&&Ut(Y*2,ie*.5,0,.8);let K=d.createBufferSource(),ue=d.createBiquadFilter(),ce=d.createGain();K.buffer=yt,ue.type="bandpass",ue.frequency.value=2600,ue.Q.value=1,ce.gain.setValueAtTime(ie*1.1,ee),ce.gain.exponentialRampToValueAtTime(1e-4,ee+.04),K.connect(ue),ue.connect(ce),ce.connect(v),K.start(ee)}let Wn=Y=>440*Math.pow(2,(Y-69)/12),ki=Y=>Math.max(d.currentTime,Y||0),$n=[38,34,41,36],Hi=[38,41,43,45],$r=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],dn=60/92/2,un=0,Jn=0,Ti=0,Vi=0,is=0,_i=0,ys=0,Us=-1,Ht=0,Rn=0,_n=0,Cn=0,pn=0,re=-1,bt=-1,Hn=0,hn=0,qn=0,wn=0,yn=0,Xn=0,Ci=0,yi=0,si=0,qt=[],Vn=!1;function pt(Y,ie){Fe=Y;let ee=ki(ie);O.forEach((K,ue)=>K.os.forEach(function(ce){ce.frequency.cancelScheduledValues(ee),ce.frequency.setTargetAtTime(st[Y][ue],ee,.04)}))}function Z(Y,ie,ee,K,ue,ce){if(qt.length>40){let Js=d?d.currentTime:0;qt=qt.filter(Qr=>Qr.bis>Js)}if(!j||$||!(ie>0))return;ie*=2.8;let ve=ki(ee),We=Wn(Y),Oe=ue||.07,Ct=Math.max(.2,K||1.2),an=d.createGain();an.gain.setValueAtTime(1e-4,ve),an.gain.linearRampToValueAtTime(ie,ve+Oe),an.gain.setTargetAtTime(ie*.7,ve+Oe,.35),an.gain.setTargetAtTime(1e-4,ve+Ct,.18);let Mn=d.createBiquadFilter();Mn.type="lowpass",Mn.Q.value=.4,Mn.frequency.value=Math.min(ce?3200:2400,We*(ce||3.2)),Mn.connect(an),[[We,"sawtooth",.5],[We,"triangle",.6],[We/2,"triangle",.45]].forEach(function(Js){let Qr=d.createOscillator(),Ef=d.createGain();Qr.type=Js[1],Qr.frequency.value=Js[0],Ef.gain.value=Js[2],Qr.connect(Ef),Ef.connect(Mn),Qr.start(ve),Qr.stop(ve+Ct+1.3)});let Zi=d.createGain();an.connect(Zi),qt.push({g:Zi,von:ve,bis:ve+Ct+1.4});let Jr=d.createGain();Jr.gain.value=.5,Zi.connect(Jr),Jr.connect(v),Zi.connect(A)}function oe(Y){qt.forEach(ie=>{ie.bis>Y&&ie.g.gain.setTargetAtTime(0,Y,.045)}),qt=[]}let Be=l?.45:.25,Nt=[],En=0,Gi=-9;function Fs(Y,ie,ee){if(!(ie<d.currentTime+.03)&&(Nt.push({g:Y,von:ie,bis:ee}),Nt.length>120)){let K=d.currentTime;Nt=Nt.filter(ue=>ue.von>K)}}function $s(Y){Nt.forEach(function(ie){ie.von>Y+.012&&(ie.g.gain.cancelScheduledValues(Y),ie.g.gain.setValueAtTime(0,Y))}),Nt=[],qt=qt.filter(function(ie){return ie.von>Y+.012?(ie.g.gain.cancelScheduledValues(Y),ie.g.gain.setValueAtTime(0,Y),!1):!0})}function Sr(Y){for(wn<Y-.5&&(wn=Y+.02);wn<Y-.06;)yn%8===0&&(yn>>3)%4===0&&Xn++,yn++,wn+=dn;for(;wn<Y+Be;)Qn(wn),wn+=dn}function le(Y,ie,ee){if(!j||$||!(ie>0))return;ie*=1.3;let K=ki(ee),ue=Wn(Y),ce=d.createOscillator(),ve=d.createOscillator(),We=d.createGain(),Oe=d.createGain();ce.type="sine",ce.frequency.value=ue,ve.type="sine",ve.frequency.value=ue*2,We.gain.value=.5,ve.connect(We),We.connect(Oe),ce.connect(Oe),Oe.gain.setValueAtTime(1e-4,K),Oe.gain.exponentialRampToValueAtTime(ie,K+.005),Oe.gain.exponentialRampToValueAtTime(1e-4,K+1.1);let Ct=d.createGain();Ct.gain.value=.4,Oe.connect(v),Oe.connect(Ct),Ct.connect(A),ce.start(K),ve.start(K),ce.stop(K+1.2),ve.stop(K+1.2);let an=d.createBufferSource(),Mn=d.createBiquadFilter(),Zi=d.createGain();an.buffer=Sn,Mn.type="lowpass",Mn.frequency.value=260,Mn.Q.value=.7,Zi.gain.setValueAtTime(ie*1.2,K),Zi.gain.exponentialRampToValueAtTime(1e-4,K+.22),an.connect(Mn),Mn.connect(Zi),Zi.connect(v),an.start(K),Fs(Oe,K,K+1.2),Fs(Zi,K,K+.3)}function Se(Y,ie,ee){if(!j||$||!(ie>0))return;ie*=2.6;let K=ki(ee),ue=Wn(Y),ce=d.createGain(),ve=d.createBiquadFilter();ce.gain.setValueAtTime(1e-4,K),ce.gain.exponentialRampToValueAtTime(ie,K+.01),ce.gain.exponentialRampToValueAtTime(1e-4,K+.24),ve.type="lowpass",ve.frequency.value=1e3,ve.Q.value=.5,ve.connect(ce),[[ue,.6],[ue*2,.3]].forEach(function(Oe){let Ct=d.createOscillator(),an=d.createGain();Ct.type="sawtooth",Ct.frequency.value=Oe[0],an.gain.value=Oe[1],Ct.connect(an),an.connect(ve),Ct.start(K),Ct.stop(K+.3)});let We=d.createGain();We.gain.value=.6,ce.connect(We),We.connect(v),ce.connect(A),Fs(ce,K,K+.3)}function be(Y,ie){if(!j||$||!(Y>0))return;let ee=ki(ie),K=d.createBufferSource(),ue=d.createBiquadFilter(),ce=d.createGain();K.buffer=yt,ue.type="bandpass",ue.frequency.value=1500,ue.Q.value=.6,ce.gain.setValueAtTime(Y,ee),ce.gain.exponentialRampToValueAtTime(1e-4,ee+.045),K.connect(ue),ue.connect(ce),ce.connect(v),ce.connect(A),K.start(ee),Fs(ce,ee,ee+.1)}function $e(Y,ie,ee){if(!j||$)return;let K=ki(ie),ue=d.createBufferSource(),ce=d.createBiquadFilter(),ve=d.createGain();ue.buffer=Ke,ue.loop=!0,ce.type="bandpass",ce.frequency.value=2600,ce.Q.value=.4,ve.gain.setValueAtTime(1e-4,K),ve.gain.exponentialRampToValueAtTime(Y,K+ee),ve.gain.exponentialRampToValueAtTime(1e-4,K+ee+.08),ue.connect(ce),ce.connect(ve),ve.connect(v),ve.connect(A),ue.start(K),ue.stop(K+ee+.2)}function gt(Y,ie,ee,K,ue,ce){$r[Y].forEach(function(ve){Z(ve[0],K,ie+ve[1]*ee,ve[2]*ee*.95),ce&&Z(ve[0]-12,K*.55,ie+ve[1]*ee,ve[2]*ee*.95,.06,4.2),ue&&Ut(Wn(ve[0]+12),K*.5,Math.max(0,ie+ve[1]*ee-d.currentTime),2.2,qt)})}function Rt(Y,ie,ee,K,ue,ce){if(!Ht){let Mn=document.querySelector(".lw-weg");Ht=Math.max(4e3,(Mn?Mn.offsetHeight:0)-innerHeight)}let ve=Us<0?0:ie-Us,We=Math.abs(ve)*Ht,Oe=ve>0;Us=ie,ys=ie,un=K?5:ie<P.ideen[0]?0:ie<P.ring[0]?1:ie<P.zuend?2:ie<P.linie?3:4,ie<P.loesungen-.02?Jn=0:ie>=P.linie&&(Jn=8),ie<P.ideen[0]?St=0:ie>=P.ring[0]&&(St=1),Ti=un===4?p((ie-P.linie)/(ne-P.linie),0,1):0,Vi=f(.84,.97,ie),is+=(ce-is)*(1-Math.exp(-Y*4));let Ct=Math.min(1,is*1.6);_i+=(Ct-_i)*(1-Math.exp(-Y*(Ct>_i?5:.7))),c==="s"&&ue<Ci&&(_i=Math.max(_i,.7));let an=un===4&&c!=="s"?f(.93,.985,Ti):0;(Math.abs(an-Qt)>.03||an===0!=(Qt===0))&&(Qt=an,pe||v.gain.setTargetAtTime(Dt(),ue,.08)),c==="r"?fn(We,Oe,ue):Sr(ue)}function fn(Y,ie,ee){if(un===0||un===2)Fe!==0&&ee>hn&&pt(0),Hn=0;else if(un===1){let ue=Math.min(3,Math.floor(St*4));ue!==Hn&&(Hn=ue,pt(ue),ie&&(Z($n[ue]+12,.05,0,2.8,.25),le($n[ue],.12)))}let K=-1;if(un===4&&Ti<.93&&(K=Math.min(31,Math.floor(Ti/.93*32))),K!==re){if(K>=0&&ie&&ee-pn>.05){pn=ee;let ue=K>>3;ue!==bt&&(bt=ue,pt([0,2,1,0][ue]),Z([69,72,74,76][ue],.06+.012*ue,0,2.4,.12),le(Hi[ue],.22+.06*ue)),Se(Hi[ue]+(K%2?12:0),(.05+.05*Ti)*(K%4===0?1.3:1)),K%4===2&&le(Hi[ue],.08+.12*Ti),K===26&&$e(.05,0,1.2)}re=K}if(un!==4&&(bt=-1),(un===3||un===5)&&ee>hn){Rn+=Y;let ue=un===3?115:95*(1+1.5*Vi);if(Rn>=ue&&(Rn=0,ee-pn>.07)){pn=ee;let ce=_n%16,ve=1-.65*Vi;un===5&&ce===0&&_n>0&&(Cn=(Cn+1)%4,pt(Cn),le($n[Cn],.2*ve),Vi<.3&&ee-qn>1.7&&(qn=ee,gt(Cn,ee+.02,.36,.06,!1))),Se($n[Fe]+[0,12,7,12][ce%4],un===3?.03+.03*is:(.035+.045*is)*ve),_n++}}else Rn=0}function Qn(Y){let ie=yn%8,ee=(yn>>3)%4;ie===0&&ee===0&&Xn++;let K=un===0||un===2||un===4&&Ti>.55,ue=K?0:ee,ce=$n[ue],ve=_i,We=1-.7*Vi;if(ie===0&&ue!==Fe&&pt(ue,Y),un===0)ie===0&&le(38,.04,Y);else if(un===1)ie===0&&(le(ce,.07+.1*ve,Y),Z(ce+12,.023+.016*St,Y,dn*7,.3)),ve>.12&&Se(ce+(ie%2?12:0),.02+.035*ve,Y);else if(un===2){let Oe=f(P.ring[0],P.zuend,ys);ie%2===0&&le(ie%4?45:38,.06+.2*Oe,Y),Se(38+(ie%2?12:0),.03+.05*Oe,Y),ie===0&&Z(57,.04+.03*Oe,Y,dn*7,.2)}else if(un===3)ie===0?le(ce,.16+.1*ve,Y):ie===4&&le(ce,.07+.06*ve,Y),Se(ce+(ie%2?12:0),.03+.04*ve,Y),ie===0&&Jn>=[1,3,5,7][ee]&&gt(ee,Y,dn*2,.05+.03*ve+.004*Jn,Jn>=7);else if(un===4){let Oe=Ti;if(Qt<.5){ie===0||ie===4||Oe>.5&&(ie===3||ie===6)?le(ce,(ie===0?.2:.12)+.14*Oe,Y):Oe>.72&&le(38,.05+.5*(Oe-.72),Y),Oe>.84&&le(38,.04+.45*(Oe-.72),Y+dn/2),Se(ce+(ie%2?12:0),.045+.05*Oe,Y),Oe>.3&&(be(.012+.035*Oe,Y),be(.008+.025*Oe,Y+dn/2));let Ct=Math.min(3,Math.floor(Oe*4));if(Ct!==bt||ie===0&&Y-si>dn*3.5){let an=Ct!==bt;bt=Ct,si=Y,Z([69,72,74,76][Ct],.06+.04*Oe,Y,dn*(an&&ie?5:7.5),.1),Ct===3&&(Z(64,.05,Y,dn*7.5,.12),Z(57,.05,Y,dn*7.5,.12))}}}else{let Oe=(.25+.75*ve)*We,Ct=[.4,0,0,.16,.28,0,.2,0][ie],an=Xn===1&&Vn,Mn=Math.abs(Y-Gi)>.05;Ct&&Mn&&(Vi<.6||ie===0)&&le(ce,Ct*Oe,Y),an&&ie===0&&le(ce-12,.19*Oe,Y),Vi<.6&&Mn&&Se(ce+(ie%2?12:0),(.03+.05*ve)*We,Y),ie===0&&(Xn%2===1&&Vi<.5?gt(ee,Y,dn*2,(.05+.05*ve)*We,!0,an):Z(ce+24,(.035+.02*ve)*We,Y,dn*7.5,.25)),Xn%2===0&&(ie===2||ie===5)&&Vi<.6&&Ut(kt[4+yn*3%6],.03*Oe,Math.max(0,Y-d.currentTime),2)}un!==4&&(bt=-1),yn++}function Wi(Y,ie,ee){if(Y==="ring"?(Z(45,.05,0,3.2,.3),Z(52,.04,0,3.2,.3),le(45,.22)):Y==="muendung"&&(Jn=Math.max(Jn,Math.min(8,ie+1))),Y==="werk"&&c==="r"&&(le(38,.45),le(26,.25),ie===0?(pt(3),[48,55,64].forEach(K=>Z(K,.06,0,3,.1))):(pt(0),[50,57,62].forEach(K=>Z(K,.06,0,3,.1))),Cn=Fe,_n=1,qn=ee),c==="r"){if(Y==="zuenden2")Jn=0,pt(0),le(38,.45),le(26,.28),gt(0,ee+.06,.3,.085,!0),qn=ee;else if(Y==="muendung"){let K=ie%4;pt(K),le($n[K],ie>=4?.3:.16),gt(K,ee+.03,.27,ie>=4?.08:.06,ie>=4),qn=ee,_n=0}else if(Y==="bruch"){un=5,_n=0,Cn=0,Rn=0;let K=.7,ue=4*K,ce=ee+.3;hn=ce+4*ue+2.5;for(let We=0;We<4;We++){let Oe=ce+We*ue;pt(We,Oe),gt(We,Oe,K,.1,!0),le($n[We],.42,Oe),le($n[We],.2,Oe+2*K),le($n[We],.14,Oe+3.5*K);for(let Ct=0;Ct<8;Ct++)Se($n[We]+(Ct%2?12:0),.05,Oe+Ct*K/2)}let ve=ce+4*ue;pt(0,ve),Z(74,.11,ve,3.2),Z(62,.08,ve,3.2),le(38,.5,ve),le(26,.3,ve),Ut(Wn(86),.06,ve-d.currentTime,4)}}else if(Y==="zuenden2")$s(ee),Jn=0,un=3,yn=0,wn=ee+.03,le(26,.28),gt(0,ee+.04,dn*2,.08,!0);else if(Y==="muendung"){let K=Math.max(ee,wn);for(;K-dn>ee+.01;)K-=dn;K-yi>dn*.9&&(yi=K,le($n[Fe],.14,K),Se($n[Fe]+12,.07,K))}else if(Y==="bruch"){let K=dn*2,ue=ee+2*K;$s(ee),un=5,yn=0,Xn=0,Vn=!0,wn=ue,_i=Math.max(_i,.8),Ci=ue+8*K,bt=-1,oe(ee),Qt=0,pe||v.gain.setTargetAtTime(Dt(),ee,.015),pt(0,ee),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(ce=>Z(ce[0],ce[1],ee+.015,K*2.3,.045,ce[2])),le(38,.3,ee+.015),le(38,.15,ee+K),Se(38,.07,ee+K),le(45,.2,ee+1.5*K),Se(45,.08,ee+1.5*K),le(45,.25,ee+1.75*K),Se(50,.09,ee+1.75*K),$e(.035,ee+.9*K,1.05*K)}else if(Y==="werk"){let K=dn*2,ue=$n[Fe]||38,ce=0;for(let ve=wn-dn;ve>ee+.012;ve-=dn)ce++;$s(ee),oe(ee);for(let ve=1;ve<=ce;ve++)(yn-ve)%32===0&&Xn--;yn=Math.max(0,yn-ce),wn=ee+.012,Gi=wn,Vn=!1,_i=Math.max(_i,.6),Ci=ee+4*K,[[ue,.05,5.5],[ue+12,.06,5],[ue+19,.05,5],[ue+24,.06,4],[ue+31,.045,3.4],[ue+36,.05,3.2]].forEach(ve=>Z(ve[0],ve[1],ee+.012,K*2.1,.04,ve[2])),le(ue,.4,ee+.012),le(ue-12,.2,ee+.012),[[ue+36,.085],[ue+43,.07],[ue+48,.055]].forEach((ve,We)=>Ut(Wn(ve[0]),ve[1],.015+We*.012,4.2));{let ve=d.createBufferSource(),We=d.createBiquadFilter(),Oe=d.createGain();ve.buffer=xn(1.3,1.8),We.type="highpass",We.frequency.value=2600,We.Q.value=.5,Oe.gain.setValueAtTime(1e-4,ee),Oe.gain.exponentialRampToValueAtTime(.055,ee+.03),Oe.gain.exponentialRampToValueAtTime(1e-4,ee+1.2),ve.connect(We),We.connect(Oe),Oe.connect(v),Oe.connect(A),ve.start(ee)}}}function jn(){if(!d)return;let Y=d.currentTime,ie=[.17,.13,.1*ye,.085*ye,.07*ye];O.forEach((ee,K)=>{ee.g.gain.setTargetAtTime(ie[K],Y,1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(ye,1.4),Y,1)}function Ai(){if($||!d&&!en())return!1;if(d.state==="suspended"&&d.resume(),!j){j=!0,v.gain.setTargetAtTime(Dt(),d.currentTime,.9),jn();try{sessionStorage.setItem("lw-ton","an")}catch{}}return c==="s"&&!En&&(En=setInterval(function(){j&&!$&&!pe&&!document.hidden&&d.state==="running"&&Us>=0&&Sr(d.currentTime)},90)),!0}return{start:Ai,laeuft:()=>j&&!$,aus:()=>$,voraus:()=>d&&c==="s"?+(wn-d.currentTime).toFixed(3):null,schalte(){$=!$;try{sessionStorage.setItem("lw-ton",$?"aus":"an")}catch{}return $?(d&&v.gain.setTargetAtTime(0,d.currentTime,.15),j=!1):Ai(),!$},takt(Y,ie,ee,K,ue){if(!j||$)return;let ce=d.currentTime;Math.abs((ue||0)-he)>.02&&(he=ue||0,pe||v.gain.setTargetAtTime(Dt(),ce,2.2));let ve=K?(.35+.65*f(ne+.005,.62,ie))*(1-.72*f(.84,.97,ie)):0;Math.abs(ve-ye)>.02&&(ye=ve,jn());let We=Math.min(1,Math.abs(ee)*9);D.gain.setTargetAtTime(We*.16,ce,.12),X.frequency.setTargetAtTime(350+We*1500,ce,.2),Gt&&Rt(Y,ie,ee,K,ce,We);{let Oe=ie>=P.eng[0]&&ie<P.zuend?Math.floor((ie-P.eng[0])/(P.zuend-P.eng[0])*6):-1;Oe>on&&Oe>=0&&ee>0&&(Ut([587.33,698.46,783.99,880,1046.5,1174.66][Oe],.03+.006*Oe,0,1.3),Gt&&le(Oe%2?45:38,.1+.035*Oe)),on=Oe}if(tt+=Y,!Gt&&tt>13&&(tt=0,Fe=(Fe+1)%st.length,O.forEach((Oe,Ct)=>Oe.os.forEach(an=>an.frequency.setTargetAtTime(st[Fe][Ct],ce,1.3)))),xt-=Y*(1+We*2),xt<=0){xt=((K?.7:1.8)+Math.random()*(K?1.9:3.2))*(1+2.5*he);let Oe=K?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Ut(kt[Oe]*(Fe===1&&!Gt?.943874:1),(K?.05:.035)*(1-.5*he),0,3)}},ereignis(Y,ie){if(!j||$)return;let ee=d.currentTime;if(Gt&&Wi(Y,ie,ee),Y==="bruch"){let K=d.createOscillator(),ue=d.createGain();K.type="sine",K.frequency.setValueAtTime(96,ee),K.frequency.exponentialRampToValueAtTime(30,ee+1.5);let ce=c==="s"?.6:1;ue.gain.setValueAtTime(.9*ce,ee),ue.gain.exponentialRampToValueAtTime(1e-4,ee+2),K.connect(ue),ue.connect(v),K.start(ee),K.stop(ee+2.1);let ve=d.createBufferSource(),We=d.createBiquadFilter(),Oe=d.createGain();ve.buffer=xn(1.6,1.5),We.type="lowpass",We.frequency.setValueAtTime(8e3,ee),We.frequency.exponentialRampToValueAtTime(160,ee+1.4),Oe.gain.value=.4*ce,ve.connect(We),We.connect(Oe),Oe.connect(v),Oe.connect(A),ve.start(ee),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Ct,an)=>Ut(Ct,.11*(ce<1?.7:1),.03+an*.07,4.5)),ye=.5,jn()}else if(Y==="werk"&&c!=="s"){let K=d.createOscillator(),ue=d.createGain();K.type="sine",K.frequency.setValueAtTime(110,ee),K.frequency.exponentialRampToValueAtTime(41,ee+1.2),ue.gain.setValueAtTime(.55,ee),ue.gain.exponentialRampToValueAtTime(1e-4,ee+1.6),K.connect(ue),ue.connect(v),K.start(ee),K.stop(ee+1.7);let ce=d.createBufferSource(),ve=d.createBiquadFilter(),We=d.createGain();ce.buffer=xn(1.3,1.8),ve.type="lowpass",ve.frequency.setValueAtTime(400,ee),ve.frequency.exponentialRampToValueAtTime(5200,ee+.5),We.gain.value=.16,ce.connect(ve),ve.connect(We),We.connect(v),We.connect(A),ce.start(ee),(c==="s"?ie?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:ie?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Oe,Ct)=>Ut(Oe,.1-Ct*.012,.04+Ct*.09,4.2))}else if(Y==="ring"){Ut(1174.66,.075,0,3.6),Ut(2349.32,.04,.02,3),Ut(1760,.035,.09,3.2);let K=d.createBufferSource(),ue=d.createBiquadFilter(),ce=d.createGain();K.buffer=xn(1.1,1.6),ue.type="bandpass",ue.Q.value=1.1,ue.frequency.value=1500,ce.gain.setValueAtTime(1e-4,ee),ce.gain.exponentialRampToValueAtTime(.04,ee+.12),ce.gain.exponentialRampToValueAtTime(1e-4,ee+1),K.connect(ue),ue.connect(ce),ce.connect(v),ce.connect(A),K.start(ee)}else if(Y==="enger")Ut(587.33,.03,.1,2);else if(Y==="zuenden2"){let K=d.createOscillator(),ue=d.createOscillator(),ce=d.createGain();K.type="sine",ue.type="sine",K.frequency.value=65.41,ue.frequency.value=130.81;let ve=d.createGain();ve.gain.value=.3,ue.connect(ve),ve.connect(ce),ce.gain.setValueAtTime(1e-4,ee),ce.gain.exponentialRampToValueAtTime(.4,ee+.02),ce.gain.exponentialRampToValueAtTime(1e-4,ee+1.4),K.connect(ce),ce.connect(v),ce.connect(A),K.start(ee),ue.start(ee),K.stop(ee+1.5),ue.stop(ee+1.5);let We=d.createBufferSource(),Oe=d.createBiquadFilter(),Ct=d.createGain();We.buffer=xn(.7,3),Oe.type="lowpass",Oe.frequency.value=1500,Oe.Q.value=.5,Ct.gain.value=.13,We.connect(Oe),Oe.connect(Ct),Ct.connect(v),Ct.connect(A),We.start(ee),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((an,Mn)=>Ut(an[0],an[1],.02+Mn*.045,4.2))}else if(Y==="muendung"){let K=kt[2+ie%8];Ut(K,.05,0,3.4),Ut(K*1.5,.018,.06,2.6);let ue=d.createOscillator(),ce=d.createGain();ue.type="sine",ue.frequency.value=K/4,ce.gain.setValueAtTime(1e-4,ee),ce.gain.exponentialRampToValueAtTime(.07,ee+.12),ce.gain.exponentialRampToValueAtTime(1e-4,ee+1.6),ue.connect(ce),ce.connect(v),ue.start(ee),ue.stop(ee+1.7)}else if(Y==="zuenden")Ut(1174.66,.11,0,3.6),Ut(2349.32,.035,.015,2.2),Ut(1760,.045,.11,3.2);else if(Y==="welle")Ut(kt[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Y==="tipp")Ut(kt[4+ie%9],.016,0,.8);else if(Y==="funke")Ut(1174.66,.09,0,3),Ut(1760,.06,.12,3.4);else if(Y==="feld")Ut(1174.66,.045,0,2.6),Ut(1760,.03,.12,2.8);else if(Y==="bahn")Ut(kt[2+ie%7],.04,0,2.2);else if(Y==="idee")St=p(ie,0,1);else if(Y==="wunsch"){let K=rt[Math.min(rt.length-1,Math.floor(St*rt.length))];ii(K,.13),Ut(K*1.5,.04,.07,2.2)}},ducke(Y){pe=Y,d&&j&&v.gain.setTargetAtTime(Dt(),d.currentTime,Y?c==="s"?.7:.25:.8)},pegel(){if(!F)return 0;let Y=new Float32Array(F.fftSize);F.getFloatTimeDomainData(Y);let ie=0;for(let ee=0;ee<Y.length;ee++)ie+=Y[ee]*Y[ee];return Math.sqrt(ie/Y.length)},zustand(){return d?d.state:"keiner"},leiser(){return he},stille(Y){Math.abs(Y-At)<.01||(At=Y,d&&j&&!pe&&v.gain.setTargetAtTime(Dt(),d.currentTime,.6))},stilleWert(){return At}}})(r);function Ws(c){let d=c.length,v=[];for(let _=0;_<d;_++){let A=c[Math.max(0,_-1)],F=c[Math.min(d-1,_+1)],O=(F[1]-A[1])/(F[0]-A[0]);if(_>0&&_<d-1){let D=(c[_][1]-A[1])/(c[_][0]-A[0]),X=(F[1]-c[_][1])/(F[0]-c[_][0]);O=D*X<=0?0:Math.sign(D)*Math.min(Math.abs(O),3*Math.abs(D),3*Math.abs(X))}v.push(O)}return function(_){let A=0;for(;A<d-2&&_>c[A+1][0];)A++;let F=c[A],O=c[A+1],D=O[0]-F[0],X=p((_-F[0])/D,0,1),$=X*X,j=$*X;return(2*j-3*$+1)*F[1]+(j-2*$+X)*D*v[A]+(-2*j+3*$)*O[1]+(j-$)*D*v[A+1]}}let og=1.35,np=.25,Nh=[5,5],Bh=null,Ro=null,ip=null,sp=null,rp=null,ap=null,op=null,lp=null,cp=null,La=45,lg=112;function cg(){let c=Ft.aspect,d=Math.tan(La*Math.PI/360),v=c<.8;Nh=Ge.map(Fe=>Math.max(Fe.b/((v?.94:.7)*2*d*c),Fe.h/(.62*2*d)));let[_,A]=Ge,F=Nh,O=He,D=P,X=v?1.25:1;Ro=Ws([[0,te],[D.auftakt,te+.1],[D.ideen[0],Re],[.106,Re+(ot-Re)*.205],[.13,Re+(ot-Re)*.494],[.152,Re+(ot-Re)*.759],[D.ideen[1],ot],[D.zuend,mt],[D.schuss,mt+It],[D.loesungen,mt+It+.55],[D.linie,Te(Bt-1)+.35],[.32,-2.3],[.347,-1.15],[D.eintritt,qe-.05],[D.bruch,0],[.378,3.4],[.392,5.2],[D.faecher,7.6],[D.lenken[0],T],[D.lenken[1],q],[D.bahnen,q+2.2],[.62,_.oben_s-2.8],[D.werk1[0],_.oben_s],[D.werk1[1],_.unten_s+.4],[D.werk1[2],_.unten_s+1.3],[D.andere,_.unten_s+4.8],[.762,A.oben_s-3.85],[D.werk2[0],A.oben_s],[D.werk2[1],A.unten_s+.4],[D.werk2[2],A.unten_s+1.3],[.875,A.unten_s+5],[.915,O-2.5],[D.schluss,O],[.945,O+1.5],[1,O+3]]);let $=v?.74:1,j=[[0,.05,4.4],[D.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[D.ideen[1],.03,6.4],[.1815,-.02,5.95],[D.zuend,-.06,5],[D.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Fe=>[Fe[0],Ro(Fe[0])-Fe[1]*2*Fe[2]*$*d,Fe[2]*$]),pe=Fe=>[Fe,Ro(Fe)-og];Bh=Ws(j.map(Fe=>[Fe[0],Fe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],pe(.408),pe(D.faecher),pe(D.lenken[0]),pe(D.lenken[1]),pe(D.bahnen),pe(.62),[.638,_.s-2.9],[D.werk1[1],_.s-.12],[D.werk1[2],_.s+.45],pe(D.andere),pe(.762),[.779,A.s-3],[D.werk2[1],A.s-.12],[D.werk2[2],A.s+.45],pe(.875),[.915,O-3.2],[.935,O-.1],[1,O]]));let he=v?(6*Ue+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),ye=6.2;lg=v?0:112,ip=Ws(j.map(Fe=>[Fe[1],Fe[2]]).concat([[-3.3,6.3*$],[-1.6,(v?5.3:6)*X],[-.4,(v?5.35:5.45)*X],[1.5,5.6*X],[4.2,he*.94],[6.5,he],[_.s-6.2,he],[_.s-1.6,F[0]],[_.s+.8,F[0]],[_.s+5.5,he],[A.s-6.5,he],[A.s-1.6,F[1]],[A.s+.8,F[1]],[O-2,ye],[O,ye]])),sp=Ws([[te-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[O,0]]),rp=Ws([[te-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[_.s-5.5,.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,.5],[A.s-5.5,.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,.5],[O-6,.5],[O-1,0],[O,0]]),ap=Ws([[te-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[_.s-5.5,1.5],[_.s-1.2,0],[_.s+.8,0],[_.s+4.5,1.5],[A.s-5.5,1.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,1.5],[O-6,1.5],[O-1,0],[O,0]]),cc=nm(),op=Ws([[te-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Ve],[O,Ve]]),lp=Ws([[te-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Ve],[O,Ve]]),cp=Ws([[te-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[_.s-4,.42],[_.s-1.2,.24],[_.s+.8,.24],[_.s+5,.42],[A.s-4,.42],[A.s-1.2,.24],[A.s+.8,.24],[A.s+5,.42],[O-3,.4],[O-.5,.17],[O,.17]]),np=.04*2*4.5*$*d*c,it.uRadK.value=v?.85:1,zn(v),Sg()}let Ri=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let d=c.getAttribute("data-lw-st").split(",");return{el:c,von:+d[0],bis:+d[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(v=>({el:v,ab:+v.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),up=Ri.find(c=>c.ort==="anfrage"),Xl=up?up.von:.935;function hp(c){let d=Ri.length?Ri[0].ort:"";return Ri.forEach(v=>{v.ort&&c>=v.von-.004&&(d=v.ort)}),d}l&&Ri.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let fp=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Zl=e.querySelector(".lw-weg"),Da=0;function dp(){return Da||(Da=Math.max(1,(Zl?Zl.offsetHeight:i.scrollHeight)-innerHeight)),Da}window.addEventListener("resize",function(){Da=0}),window.addEventListener("load",function(){Da=0});let Co=1,ug=0;function hg(){if(Co>Ri.length||ug++%3)return;let c=Co>1?Ri[Co-1]:null,d=Ri[Co]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),Co++}let pp=-9,mp=-9,gp=0;function fg(c,d){let v=innerHeight;Math.abs(c-pp)<1e-6&&Math.abs(d-mp)<.004&&v===gp||(pp=c,mp=d,gp=v,Ri.forEach((_,A)=>{let F=_.dv||(_.dv=1/Xh(_.von)),O=_.db||(_.db=1/Xh(_.bis)),D=_.von<=0?1:f(_.von-.004*F,_.von+.012*F,c),X=_.bis>=1?1:1-f(_.bis-.012*O,_.bis+.004*O,c),$=Math.min(D,X);if($<=0&&_.sicht===0&&!(_.bleibt&&c>_.bis&&c<_.bis+.06))return;let j=$;if(_.bleibt){let he=1-f(_.bis+.03*O,_.bis+.044*O,c),ye=Math.min(D,he);j=Math.max($,ye);let Fe=j>.001?$/j:0;_.el.style.setProperty("--lw-rest",Fe.toFixed(3)),_.el.style.setProperty("--lw-glanz",p((ye-$)*1.4,0,1).toFixed(3))}if(_.sicht=j,_.el.style.opacity=j.toFixed(3),l){let he=j>.001;he!==_.daV&&(_.daV=he,_.el.style.visibility=he?"":"hidden")}let pe=A===0?-f(0,P.auftakt*1.12,c)*.12*v:(X-D)*.07*v+((_.von+_.bis)/2-c)*60;_.el.style.transform="translate3d("+(_.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",_.el.classList.toggle("lw-da",$>.6),_.spaet.forEach(he=>{he.el.style.opacity=(f(he.ab,he.ab+.014/Xh(he.ab),c)*(_.bleibt&&j>.001?$/j:1)).toFixed(3)})}),fp.forEach(_=>{let A=+_.getAttribute("data-lw-sprung");_.setAttribute("aria-current",Math.abs(c-A)<.06?"true":"false")}))}function Yl(c,d){window.scrollTo({top:Zh(c)*dp(),behavior:d?"auto":"smooth"})}Ri.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Yl(d===0?0:(c.von+c.bis)/2,!0)})}),fp.forEach(c=>{c.addEventListener("click",function(){Yl(+c.getAttribute("data-lw-sprung"))})});let vp=document.querySelector("#menue [data-kontakt]");vp&&vp.addEventListener("click",function(c){c.preventDefault(),Yl(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=hp(Math.max(0,Ot));d==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let Po=e.querySelector(".lw-weiter"),Oh=Po?Po.querySelector("span"):null,xp=performance.now(),zh=!1,kh=0,EM=e.querySelector(".lw-start"),As=null;function dr(){let c=Zt.laeuft();i.classList.toggle("lw-ton-an",c),As&&(As.setAttribute("aria-pressed",c?"true":"false"),As.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),As.title=c?"Musik aus":"Musik an")}function Hh(){i.classList.add("lw-gewaehlt"),kh=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(As=document.createElement("button"),As.type="button",As.className="rund lw-ton",As.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(As,c.firstChild),As.addEventListener("click",function(){Zt.laeuft()||Zt.aus()?Zt.schalte():Zt.start(),dr(),Hh()}));let d=e.querySelector("[data-lw-los]"),v=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){Zt.aus()?Zt.schalte():Zt.start(),dr(),Hh(),Zt.ereignis("funke"),it.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),v&&v.addEventListener("click",function(){Zt.aus()||Zt.schalte(),dr(),Hh()});let _="";try{_=sessionStorage.getItem("lw-ton")||""}catch{}if(_&&i.classList.add("lw-gewaehlt"),_==="an"){Zt.start();let A=function(){Zt.start(),dr(),window.removeEventListener("pointerdown",A,!0),window.removeEventListener("keydown",A,!0)};window.addEventListener("pointerdown",A,!0),window.addEventListener("keydown",A,!0)}dr()})();let Vh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),ui=e.querySelector(".lw-live"),Gh=ui?ui.querySelector("iframe"):null,dg=ui?ui.querySelector("[data-lw-live-name]"):null,pg=ui?ui.querySelector("[data-lw-live-neu]"):null,cs=!1;function _p(c){let d=Ge[c],v=Vh[c];if(!ui||cs)return;let _=v.getBoundingClientRect();ui.style.setProperty("--x",_.left+"px"),ui.style.setProperty("--y",_.top+"px"),ui.style.setProperty("--w",_.width+"px"),ui.style.setProperty("--h",_.height+"px"),dg.textContent=d.name,pg.href=d.url.split("?")[0],Gh.title="Website "+d.name,Gh.src=d.url,ui.hidden=!1,ui.offsetWidth,ui.classList.add("lw-auf"),i.classList.add("lw-fest"),cs=!0,Zt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let A=ui.querySelector("[data-lw-live-zu]");A&&A.focus()}function Kl(c){if(cs){if(cs=!1,ui.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Zt.ducke(!1),setTimeout(function(){cs||(ui.hidden=!0,Gh.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}mf.getDelta(),kh=performance.now()+7e3}}if(Vh.forEach((c,d)=>{c.addEventListener("click",function(){Zt.start(),dr(),_p(d)})}),ui){let c=ui.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Kl(!1)})}window.addEventListener("popstate",function(){Kl(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&cs&&Kl(!1)});let pr=e.querySelector("form"),Ua=0,mg=0;function gg(){if(!pr)return;let c=v=>{let _=pr.querySelector('[name="'+v+'"]');return _&&_.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>Ua&&Zt.ereignis("feld"),Ua=d,pr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}pr&&(pr.addEventListener("input",function(){it.uPuls.value=Math.min(1,it.uPuls.value+.5),Zt.ereignis("tipp",mg++),gg()}),pr.addEventListener("focusin",function(){it.uPuls.value=Math.max(it.uPuls.value,.6),Zt.start(),dr()}));let Wh=!1,mr=0,Ot=-1,Io=0,hi=0,gr=0,vr=0,qs=0,xr=0,_r=!1,Rs=null,yp=0,qr=0,yr=0,Lo=0;window.addEventListener("wheel",function(c){!cs&&c.deltaX&&(yr=p(yr+c.deltaX*.0018,-1,1)),!cs&&Ot>.985&&c.deltaY&&(Cs=p(Cs+c.deltaY*.0011,0,1))},{passive:!0});let Cs=0,$l=null;window.addEventListener("touchstart",function(c){$l=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if($l===null||!c.touches[0]||Ot<.985)return;let d=c.touches[0].clientY;Cs=p(Cs+($l-d)*.0025,0,1),$l=d},{passive:!0}),document.addEventListener("keydown",function(c){Ot<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Cs=p(Cs+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Cs=p(Cs-.15,0,1)))}),document.addEventListener("keydown",function(c){cs||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?yr=p(yr-.55,-1,1):c.key==="ArrowRight"&&(yr=p(yr+.55,-1,1)))});let Mp=1960,bp=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],vg=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Sp=c=>d=>{let v=0;for(;v<c.length-2&&d>c[v+1][0];)v++;let _=c[v],A=c[v+1];return _[1]+(A[1]-_[1])*f(_[0],A[0],d)},qh=Sp(l?vg:bp),Ps={r:Mp/1400},Xs=4e3,Is=new Float64Array(Xs+1);{let c=1/Xs,d=A=>{let F=0,O=A(0);for(let D=1;D<=Xs;D++){let X=A(D*c);F+=(O+X)*c/2,O=X}return F};Ps.f=1+(Ps.r-1)/d(Sp(bp));let v=0,_=qh(0);for(let A=1;A<=Xs;A++){let F=qh(A*c);v+=(_+F)*c/2,_=F,Is[A]=v}if(l){Ps.r=1+(Ps.f-1)*v;let A=Ps.r*1400-Mp;if(Zl&&A>.5){let F=document.createElement("div");F.style.height=A.toFixed(1)+"vh",Zl.appendChild(F),Da=0}}for(let A=0;A<=Xs;A++)Is[A]=A*c+(Ps.f-1)*Is[A]}function Xh(c){return 1+(Ps.f-1)*qh(c)}function Zh(c){let d=p(c,0,1)*Xs,v=Math.min(Xs-1,Math.floor(d));return p((Is[v]+(Is[v+1]-Is[v])*(d-v))/Ps.r,0,1)}function xg(c){let d=p(c,0,1)*Ps.r,v=0,_=Xs;for(;_-v>1;){let A=v+_>>1;Is[A]<=d?v=A:_=A}return p((v+(d-Is[v])/Math.max(1e-12,Is[_]-Is[v]))/Xs,0,1)}function Jl(){mr=Rs!==null?Rs:xg(p((window.scrollY||i.scrollTop)/dp(),0,1))}window.addEventListener("scroll",function(){Jl(),xp=performance.now(),(window.scrollY||0)>30&&(zh=!0,mr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Zs=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,v=c.clientY/innerHeight*2-1;if(yp+=Math.hypot(d-gr,v-vr),gr=d,vr=v,_r=!0,Wh=c.pointerType==="mouse",Zs&&c.pointerType==="mouse"){Zs.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Zs.classList.add("lw-an");let _=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Zs.classList.toggle("lw-tauchen",!!(_&&_.hasAttribute("data-lw-tauch"))),Zs.classList.toggle("lw-klick",!!(_&&!_.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){_r=!1,Zs&&Zs.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(_r=!1)});let Ql=new El,TM=h(),xs=h(),wp=new hs,Fa=h();function _g(c,d,v){return Ql.setFromCamera({x:c,y:-d},Ft),Ft.getWorldDirection(xs),wp.setFromNormalAndCoplanarPoint(xs,Fa),Ql.ray.intersectPlane(wp,v)}window.addEventListener("pointerdown",function(c){if(cs)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let v=_g(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());v&&(it.uWelle1.value.set(v.x,v.y,v.z,it.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Zt.aus()&&(Zt.start(),dr()),Zt.ereignis("welle"))});let Ep=e.querySelector(".lw-buehne"),qi={w:0,h:0,pr:0,sch:0};function Yh(){let c=Ep.clientWidth||innerWidth,d=Ep.clientHeight||innerHeight,v=c/d,_=On.getPixelRatio(),A=d;l&&qi.w===c&&qi.pr===_&&qi.sch===Hs&&Math.abs(d-qi.h)<qi.h*.22&&(A=qi.h),(qi.w!==c||qi.h!==A||qi.pr!==_||qi.sch!==Hs)&&(qi.w=c,qi.h=A,qi.pr=_,qi.sch=Hs,On.setSize(c,A,!1),Wr.setPixelRatio(_),Wr.setSize(c,A),Ch.setSize(Math.max(2,Math.round(c*_*(l?.5:.75))),Math.max(2,Math.round(A*_*(l?.5:.75))))),Gr.uniforms.uAufl.value.set(c*_,A*_),Ft.aspect=v,La=v>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/v)*180/Math.PI,45,92),Ft.fov=La,Ft.updateProjectionMatrix();let F=A*_;it.uSeit.value=v,it.uTanH.value=Math.tan(La*Math.PI/360),it.uBildPx.value=F,it.leereGroesse.value=F*.012,it.staubGroesse.value=F*.014,it.ideenGroesse.value=F*.028,it.flussGroesse.value=F*.01,cg(),Ot=-1,Na.forEach(O=>{O.breit=0})}let Tp=e.querySelector(".lw-schilder"),Na=[],Do=h();function jl(c,d){let v=document.createElement("span");v.className="lw-schild"+(d?" "+d:""),v.innerHTML=c,Tp&&Tp.appendChild(v);let _={el:v,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(A,F,O){let D=p(A||0,0,1),X=1;if(_.k=1,D>.004){Do.copy(_.ort).applyMatrix4(Ft.matrixWorldInverse);let $=-Do.z;if($<.3)D=0;else{D*=f(_.nah*.5,_.nah,$)*(1-f(_.fern*.7,_.fern,$)),X=_.fest?1:p(5.5/$,_.kMin||.55,_.kMax||1.3),_.zug&&(X*=1-.3*_.zug),_.k=X,Do.applyMatrix4(Ft.projectionMatrix),_.breit||(_.breit=Math.max(v.offsetWidth,_.platz?_.platz.offsetWidth:0)||1);let j=_.breit*X/2;_.x=_.randX?_.randX>0?innerWidth-16-j:16+j:p((Do.x*.5+.5)*innerWidth+(F||0)+_.seite*(j+_.luft),j+10,innerWidth-j-10),_.y=(-Do.y*.5+.5)*innerHeight+(O||0)+_.hoch,D*=f(l?112:64,l?150:104,_.y)}}if(D<=.004){_.da&&(_.da=!1,v.style.opacity="0",v.style.visibility="hidden");return}_.da||(_.da=!0,v.style.visibility="visible"),v.style.opacity=D.toFixed(3),v.style.transform="translate3d("+_.x.toFixed(1)+"px,"+_.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+X.toFixed(3)+")"}};return Na.push(_),_}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Na.forEach(c=>{c.breit=0})});let ec=e.querySelector(".lw-satzpunkt"),Ba=Ri.length?Ri[0].el:null,Yn=h(),Uo=h(),AM=h(),vi=h(),Xr=0,RM=0,CM=0,PM=0,yg=-1,Zr=0,IM=0,Ap=0,Rp=0,Cp=0,Mr=h(),Pp=h(),LM=h(),Xi=h(),Ip=h(),Oa=new oi,Lp=new oi;function DM(c,d){if(Xr<.3)return-1;let v=-1,_=l?38:26;for(let A=0;A<kn;A++){let F=Pe[A];if(F.sx<-900)continue;let O=Math.hypot(F.sx-c,F.sy-d);O<_&&(_=O,v=A)}return v}let Mg=null,UM=6,tc=-9,Kh=.5,$h=2.2,nc=-1,Dp=0,Jh=!1,Up=0,Fp=0,FM=null,za=-9,Qh=-99,jh=0,Np=.8,bg=.02,Bp=.095,xi=0,_s=0,Yr=0,ic=et,Kr=null,Ls=-99,ef=-99,tf=null,Op=new oi,zp=new oi,nf=h(),kp=new oi,Fo=0,ka=0,sf=-9,Hp=!1,No=h(0,-mt,0),Bo=0,Oo=0;function Vp(c,d){let v=f(te+.05,te+.7,c)*(1-f(Re+.9,ot-.45,c));return d.set(Math.sin((c-te)*1.9)*np*v,-c,0)}function NM(c,d,v){Ql.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},Ft);let _=Ql.ray;return Math.abs(_.direction.z)<1e-5?null:v.copy(_.direction).multiplyScalar(-_.origin.z/_.direction.z).add(_.origin)}function Sg(){Pe.forEach(function(c){Vp(Re+(ot-Re)*c.g,c.heim).add(c.ab)})}let zo=jl(_e.funke,l?"lw-marke lw-mittig":"lw-marke");l?zo.hoch=30:(zo.seite=1,zo.luft=20),zo.wo=function(){return zo.ort.copy(Yn),f(P.funke[0]+.001,P.funke[0]+.012,Ot)*(1-f(P.funke[1]-.01,P.funke[1]+.001,Ot))};function sc(c,d){let v=jl(c,"lw-wunsch");return v.kMin=.98,l?(v.seite=d?1:-1,v.luft=-22,v.hoch=-19,v.kMax=1):(v.seite=d?1:-1,v.luft=13,v.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),v}let Gp=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',wg=_e.fest.slice(),rc=[];function Eg(){let c=wg.shift();if(!c){let d=_e.versteckt.filter(v=>rc.indexOf(v)<0);c=d[Math.floor(Math.random()*d.length)]||_e.versteckt[0]}return rc.push(c),rc.length>10&&rc.shift(),c}let Tg=[];for(let c=0;c<6;c++){let d=sc("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let v=Pe[d.pt];d.ort.copy(v.ort);let _=v.sx>=innerWidth/2;return _!==d.rechts&&(d.rechts=_,d.seite=_?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",_),d.el.classList.toggle("lw-nach-links",!_))),d.a},Tg.push(d)}let fi=Pe.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),rf=(function(){let c=_e.versteckt.slice();for(let d=c.length-1;d>0;d--){let v=Math.floor(y()*(d+1)),_=c[d];c[d]=c[v],c[v]=_}return _e.fest.concat(c).map(function(d){let v=sc(Gp(d),!0);v.el.classList.add("lw-versteckt"),v.text=d,v.id=null,v.hoch0=v.hoch;let _=null;return v.wo=function(){let A=v.id;return!A||A.lbl<.004?(_=null,v.zug=0,0):(v.ort.copy(A.ort),_===null&&(_=A.sx>=zi||A.sx<-900,v.seite=l?0:_?1:-1,v.breit=0,l||(v.el.classList.toggle("lw-nach-rechts",_),v.el.classList.toggle("lw-nach-links",!_)),v.el.classList.remove("lw-plopp"),v.el.offsetWidth,v.el.classList.add("lw-plopp")),v.hoch=v.hoch0+(A.schieb||0),v.zug=A.zug||0,A.lbl*(A.dimm===void 0?1:A.dimm)*f(ns-8,ns-34,A.sy+v.hoch+12))},v})})(),ac=()=>rf.find(c=>!c.id)||rf.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||rf.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function Ag(c){if(c.schild)return!0;let d=ac();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}Pe.forEach(function(c){if(!c.text)return;let d=sc(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let v=null,_=!1;d.wo=function(){if(c.sicht<.004)return _=!1,0;_||(_=!0,d.el.innerHTML=Gp(Eg()),d.breit=0),d.ort.copy(c.ort);let A=c.sx>=innerWidth/2;return A!==v&&(v=A,d.seite=A?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",A),d.el.classList.toggle("lw-nach-links",!A))),c.sicht}});let zi=0,Ys=0,af=Ri.find(c=>c.ort==="ideen")||null,Wp=af?af.el.querySelector("h2"):null,ns=600,Rg=["funke","linie","loesungen"].map(c=>Ri.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function Cg(){let c=Wp?Wp.getBoundingClientRect().top-(af.sicht<.5?innerHeight*.075:0):innerHeight*.74;Rg.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),ns=c}function of(c,d){let v=innerWidth,_=innerHeight;if(c.sx<-900)return!1;let A=c.schild||ac(),F=(A&&(A.breit||A.el.offsetWidth)||230)*p(5.5/Math.max(.5,it.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ns-60:c.vz<.1||c.sy<120||c.sy>ns-26)?!1:!(Math.abs(c.sy-19-Ys)<32&&Math.abs(p(c.sx,F/2+10,v-F/2-10)-zi)<F/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(_*.69,ns-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ns-30||c.sx<8||c.sx>v-8)return!1;let O=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=zi;if((O?v-c.sx:c.sx)<13+F+(d?18:0))return!1;let D=O?c.sx:c.sx-13-F,X=O?c.sx+13+F:c.sx;return!(Math.abs(c.sy-Ys)<34&&zi>D-26&&zi<X+26)}function Pg(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=ns-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>ns-30||c.sx<8||c.sx>d-8)return!1;let v=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+v*.9}let qp=new oi,lf=h(),Xp=h(),ko=h();function Ig(c){let d=Zr;if(d<.05)return 1.5;Xp.set(Xi.x/d,Xi.y/d,0),lf.copy(c.weit).applyQuaternion(Oa);let v=innerHeight/(2*Math.tan(Ft.fov*Math.PI/360)),_=it.uFokus.value,A=Math.max(.01,lf.length()),F=0;for(let O=1;O<=6;O++){let D=O*.25;qp.setFromAxisAngle(Xp,d*D),ko.copy(lf).applyQuaternion(qp);let X=v/Math.max(1,_-ko.z),$=zi+ko.x*X,j=Ys-ko.y*X;if(ko.z/A<.06||j<96||j>ns-36||$<40||$>innerWidth-40)break;F=D}return F}function Lg(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ns-56)return!1;if(l)return!0;let v=c.schild||ac(),_=(v&&(v.breit||v.el.offsetWidth)||230)*1.06,A=c.sx>=zi;if((A?d-c.sx:c.sx)<13+_+10)return!1;let F=A?c.sx:c.sx-13-_,O=A?c.sx+13+_:c.sx;return!(Math.abs(c.sy-Ys)<34&&zi>F-26&&zi<O+26)}function Dg(c){let d=c.schild||ac(),v=(d&&d.breit||230)*1.1,_=c.sx>=zi,A=l?p(c.sx,v/2+10,innerWidth-v/2-10)-v/2:_?c.sx:c.sx-15-v,F=A+v+(l?0:15),O=c.sy+(l?-19:0);for(let D=0;D<fi.length;D++){let X=Pe[fi[D]];if(X===c||!(X.zeigen&&X.t===0||X.lbl>.02)||X.sx<-900)continue;if(Math.abs(X.sy-c.sy)<26&&Math.abs(X.sx-c.sx)<70)return!1;let $=X.schild;if(!$)continue;let j=($.breit||230)*($.k||1)/2,pe=$.da?$.x:X.sx+($.seite||0)*(j+13),he=$.da?$.y:X.sy;if(Math.abs(he-O)<42&&A<pe+j+16&&F>pe-j-16)return!1}return!0}function Zp(c){let d=c.schild;if(!d||c.sx<-900)return 0;let v=(d.breit||230)*(d.k||1)/2,_=(d.seite||0)*(v+(d.luft||13));for(let A=0;A<fi.length;A++){let F=Pe[fi[A]];if(F===c||!(F.lbl>.03)||!F.schild||!F.schild.da)continue;let O=F.schild,D=O.breit*(O.k||1)/2;for(let X=1;X<=5;X++){let $=X/6,j=c.sx+(zi-c.sx)*$+_,pe=c.sy+(Ys-c.sy)*$+(d.hoch||0);if(Math.abs(j-O.x)<v+D+10&&Math.abs(pe-O.y)<30)return 0}}return 1}$t.forEach(function(c,d){let v=sc(c.text,c.seite>0),_=Te(d),A=d===0,F=d===Bt-1;v.el.classList.add("lw-antwort","lw-zufluss"),c.schild=v,l?(v.randX=c.seite,v.hoch=-34,v.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(v.luft=6,v.hoch=2),v.wo=function(){let O=it.uFront.value,D=O-_;return!(Ot>P.zuend)||D<-Ce-Me||D>1.6?0:(v.ort.copy(c.p[0]),l?(A?f(-Ce+.05,-Ce+.3,D):f(-Me-.02,-Me+.08,D))*(1-(F?f(.25,.5,D):f(-.08,.02,D))):f(-Ce,-Ce+.28,D)*(1-f(.9,1.3,D)))}});let Ug=1.9,Yp=.14,Fg=.96,Ng=2.2,Kp=.995,cf=c=>Kp-Bp-c*bg,$p=-9,Jp=0;function Bg(c,d,v){let _=Math.tan(Ft.fov*Math.PI/360),A=p(v,te,qe);Vp(A,Uo),Ft.getWorldDirection(xs);let F=2*Math.max(.5,vi.copy(Uo).sub(Ft.position).dot(xs))*_/innerHeight,O=1-f(Re+.9,ot-.45,A);Uo.x+=qs*20*F*O*qr,Uo.y-=xr*12*F*O*qr,Yn.copy(Uo),Kn.copy(Yn).project(Ft),zi=(Kn.x*.5+.5)*innerWidth,Ys=(-Kn.y*.5+.5)*innerHeight;let D=Ra.material.uniforms,X=1,$=0,j=2.4,pe=d*.045/P.auftakt,he=Math.exp(-Math.pow((pe-.036)/.0055,2));Fp<.034&&pe>=.034&&pe<.05&&hi>0&&(Zt.ereignis("zuenden"),tc=ut,Kh=ut*7.31%1),Fp=pe,pe<.05?(X=f(.031,.037,pe),$=0,j=2.4,ec&&(ec.style.opacity=(1-f(.016,.025,pe)).toFixed(3)),Ba&&(Ba.style.setProperty("--lw-weg",f(.004,.026,pe).toFixed(3)),Ba.style.setProperty("--lw-fort",f(.002,.012,pe).toFixed(3))),Jh=!1):Jh||(Jh=!0,ec&&(ec.style.opacity="0"),Ba&&(Ba.style.setProperty("--lw-weg","1"),Ba.style.setProperty("--lw-fort","1")));let ye=(v-Re)/(ot-Re),Fe=me(d),tt=Fe>0&&d<se;jh=ye;let xt=!tt&&d>=se?kn:0,st=0,kt=0,rt=0,St=!1;{let Ht=p((d-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);Yr=1-(1-Ht)*(1-Ht)*(1-Ht)}{let Ht=p((d-P.eng[0])/(P.zuend-P.eng[0]),0,1);xi=Ht*Ht*(.55+.45*Ht)}if(_s=f(P.zuend-.003,P.zuend+.0015,d),ic=(ct+(et-ct)*Math.pow(1-xi,1.25))*(.1+.9*Yr),tt){let Ht=it.uZug.value*.18/(ot-Re),Rn=f(.03,.4,Math.abs(it.uZug.value)),_n=f(.3,1,Fe)*(1-f(se-.0035,se-4e-4,d));Xr=f(gi[0],gi[1],ye)*(1-f(gi[2],gi[3],ye));{let pn=_r?gr-Ap:0,re=_r?vr-Rp:0;Ap=gr,Rp=vr;let bt=Math.abs(pn)<.4&&Math.abs(re)<.4?1:0,Hn=1-Math.exp(-c*5),hn=Math.max(c,.008),qn=1-Math.exp(-c*9);Bo+=(gr-Bo)*qn,Oo+=(vr-Oo)*qn;let wn=Math.max(Math.abs(Bo),Math.abs(Oo)),yn=Math.hypot(Bo,Oo)||1,Xn=Ug*Math.pow(p((wn-Yp)/(Fg-Yp),0,1),Ng)*qr*(Wh?1:0),Ci=(-(pn/hn)*1.35*bt-Bo/yn*Xn-Lo*1+(l?.3:.03))*_n,yi=(-(re/hn)*1.35*bt-Oo/yn*Xn-p(hi*22,-.5,.5)*_n*(1-f(.45,.62,ye)))*_n;Xi.x+=(yi-Xi.x)*Hn,Xi.y+=(Ci-Xi.y)*Hn;{let qt=Math.hypot(Xi.x,Xi.y);qt>3.4&&Xi.multiplyScalar(3.4/qt)}let si=Math.hypot(Xi.x,Xi.y);si>1e-5&&(Ip.set(Xi.x/si,Xi.y/si,0),Lp.setFromAxisAngle(Ip,si*c),Oa.premultiply(Lp).normalize(),Cp+=si*c),Zr=si}Ft.getWorldDirection(xs),Pp.copy(Ft.position).sub(Yn).normalize(),nf.set(0,-v,0),Op.copy(kp).invert().premultiply(br),kp.copy(br);let Cn=nn;for(let pn=0;pn<kn;pn++){let re=Pe[pn],bt=p((ye-(re.g-re.reise))/re.reise,0,1);bt>0&&!re.los&&(re.flugMit=!!(re.zeigen&&re.schild));let Hn=bt>0&&re.flugMit,hn=Hn?bt*(.55+.45*bt):bt*bt*(.3+.7*bt);if(re.eFlug=hn,bt>0&&bt<1){(re.eAlt===null||re.eAlt===void 0)&&(re.eAlt=hn,re.ev=0,re.bew=0);let qt=(hn-re.eAlt)/Math.max(c,.001),Vn=Math.sign(re.ev)*f(.05,.25,Math.abs(re.ev));re.eAlt=hn,re.ev+=(qt-re.ev)*(1-Math.exp(-c*6)),re.bew+=(Vn-re.bew)*(1-Math.exp(-c*(Vn*re.bew>=0&&Math.abs(Vn)>Math.abs(re.bew)?7:4.5)))}else re.eAlt=null,re.ev=0,re.bew=0;let qn=f(re.geb,re.geb+.26,Fe);re.eb=qn;let wn=.8+.2*Math.sin(ut*(.45+re.k%.9)+re.k)+.55*Math.pow(Math.max(0,Math.sin(ut*(.11+re.k*7.7%.09)+re.k*3.1)),60),yn=qn*(1-f(.88,1,bt)),Xn=.024*(1-hn);if(Mr.copy(re.heim),!re.text||re.versteckt){Kn.copy(Yn).addScaledVector(re.weit,1+.6*(1-qn)*(1-qn)),Mr.lerp(Kn,Xr);let qt=re.weit.dot(Pp),Vn=qt/Math.max(.01,re.weit.length());re.dvz=(re.dvz||0)+((Vn-(re.vz||0))/Math.max(c,.001)-(re.dvz||0))*(1-Math.exp(-c*4)),re.vz=Vn,re.nah=qt}if(bt>0){if(re.los||(re.los=h().copy(Mr),re.tVor=bt,re.tBew=ut,bt<.7&&(re.flugMit||re.hell>1.2)&&(re.schweif=es())),bt>re.tVor+1e-6&&(re.tBew=ut),Hn){let qt=f(0,.4,bt)*p((bt-re.tVor)/Math.max(c,.001)/.25,0,1);qt>.001&&(zp.identity().slerp(Op,qt),re.los.sub(nf).applyQuaternion(zp).add(nf))}re.tVor=bt,Mr.copy(re.los)}else re.los=null,re.flugMit=!1;if((bt<=0||bt>=1)&&re.schweif>=0){let qt=re.schweif*(An+1)*2;for(let Vn=0;Vn<(An+1)*2;Vn++)Cn.aa[qt+Vn]=0;Vs(re)}re.t=bt;let Ci=Math.exp(-Math.max(0,ut-re.klick)*1.6),yi=p(bt-Ht/re.reise,0,1);re.ort.set(Mr.x+Math.sin(ut*.33+re.k)*Xn,Mr.y+Math.sin(ut*.29+re.k*1.7)*Xn,Mr.z).lerp(Yn,hn);{let qt=Hn?yi*(.55+.45*yi):yi*yi*(.3+.7*yi);vi.copy(Mr).lerp(Yn,qt)}if(re.schweif>=0&&re.los){let qt=Math.abs(re.bew||0),Vn=(re.bew||0)<0,pt=(Hn?.24:.17)*f(0,.7,qt),Z=yn*f(0,.09,bt)*(1-f(.8,.97,bt))*(Hn?.62:.2*Math.min(1.5,re.hell))*f(0,.45,qt),oe=(Hn?7.5:4.2)*(l?.8:1);Ks.copy(Yn).sub(re.los).normalize();for(let Be=0;Be<=An;Be++){let Nt=(re.schweif*(An+1)+Be)*2,En=Be*pt/An,Gi=Vn?Math.min(1,hn+En):Math.max(0,hn-En);Kn.copy(re.los).lerp(Yn,Gi),Cn.pos.set([Kn.x,Kn.y,Kn.z,Kn.x,Kn.y,Kn.z],Nt*3),Cn.tan.set([Ks.x,Ks.y,Ks.z,Ks.x,Ks.y,Ks.z],Nt*3),Cn.aa[Nt]=Cn.aa[Nt+1]=(Vn?hn+En<1:hn>En)?Z:0,Cn.bb[Nt]=Cn.bb[Nt+1]=oe*(1-.82*Be/An)}St=!0}yn>.05?(Kn.copy(re.ort).project(Ft),re.sx=(Kn.x*.5+.5)*innerWidth,re.sy=(-Kn.y*.5+.5)*innerHeight):re.sx=-999,re.hov=re.lbl,Bi.set([re.ort.x,re.ort.y,re.ort.z,vi.x,vi.y,vi.z],pn*6);let si=re.schweif>=0&&bt>0?f(0,.12,bt)*f(0,.5,Math.abs(re.bew||0)):0;li[pn*2]=yn*re.hell*(wn+1.3*hn)*(1+1.4*re.hov+2.2*Ci+(Hn?.9:.5)*si),li[pn*2+1]=yn*re.hell*(bt>0&&bt<1?1:0)*Rn*(re.schweif>=0?.35:1),ci[pn*2]=re.gr*(1+.6*re.hov+.9*Ci+(Hn?.35:.15)*si),vs[pn*2]=vs[pn*2+1]=Math.min(1,re.hov*1.6+(Hn?1:0)),re.sicht=re.versteckt?re.hov*yn:f(re.auf,re.auf+.07,ye)*(1-f(.55,.92,bt)),xt+=f(0,.028,ye-re.g);{let qt=(ye-re.g)/.06;qt>0&&qt<1&&(st+=Math.sin(qt*Math.PI)*(1-qt))}ye>=re.g&&kt++,bt>=.94&&rt++}st=Math.min(st,1.1),ka+=(st-ka)*(1-Math.exp(-c*5)),st=ka;{let pn=l?2:6,re=1-Math.exp(-c*7),bt=ye>Np,Hn=innerWidth,hn=Zr<.5,qn=hn?1.5:.7;Cg(),ye<Np-.02&&Pe.forEach(pt=>{pt.fin=!1}),fi.forEach(pt=>{let Z=Pe[pt];Z.t>=.985?Z.zeigen&&(Z.zeigen=!1,Z.sperre=ut+2):Z.t>0&&Z.t<.9&&hi<0&&Z.flugMit&&!Z.zeigen&&Z.schild&&Z.schild.id===Z?(Z.zeigen=!0,Z.seit=ut,Z.dimm=1):Z.zeigen&&Z.t===0&&!(bt&&Z.fin?Z.sx>0&&Z.sx<Hn&&Z.sy>60&&Z.sy<ns-24&&Z.vz>-.3:ut-Z.seit<qn?Pg(Z):of(Z,!1))&&(Z.zeigen=!1,Z.fin=!1,Z.sperre=ut+1.2)}),ye<za-.02&&(za=-9);let wn=-1,yn=9;for(let pt=0;pt<kn;pt++){let Z=Pe[pt],oe=Z.g-Z.reise;Z.t===0&&oe>ye&&oe<yn&&(yn=oe,wn=pt)}let Xn=(pt,Z)=>Zp(Pe[Z])-Zp(Pe[pt])||Pe[pt].seit-Pe[Z].seit,Ci=pt=>!fi.some(Z=>Pe[Z].fin&&Pe[Z].finPlatz===pt&&(Pe[Z].zeigen||Pe[Z].t>0&&Pe[Z].t<1));if(bt){let pt=fi.filter(Z=>{let oe=Pe[Z];return oe.zeigen&&oe.t===0&&!oe.fin}).sort(Xn);for(let Z=pt.length-1;Z>=0;Z--){let oe=Pe[pt[Z]],Be=0;for(;Be<pn&&!(Ci(Be)&&cf(Be)>=ye+.003);)Be++;let Nt=Be<pn?cf(Be):ye+.003,En=Math.min(Bp,Kp-Nt);if(En<.03){oe.zeigen=!1;continue}oe.g=Nt+En,oe.reise=En,oe.fin=!0,oe.finPlatz=Be<pn?Be:-1}}else if(wn>=0&&!Pe[wn].zeigen&&yn-ye<.03&&hi>0&&yn-za>.055){let pt=fi.filter(oe=>Pe[oe].t>0&&Pe[oe].t<.985&&Pe[oe].flugMit&&Pe[oe].schild).map(oe=>Pe[oe].schild.seite),Z=fi.filter(oe=>{let Be=Pe[oe];return Be.zeigen&&Be.t===0&&Be.lbl>.5&&ut-Be.seit>.9&&(l?!pt.length:pt.indexOf(Be.schild.seite)<0)}).sort(Xn)[0];if(Z!==void 0){let oe=Pe[wn],Be=Pe[Z];[oe.g,Be.g]=[Be.g,oe.g],[oe.reise,Be.reise]=[Be.reise,oe.reise],Be.reise=.17,Be.g=yn+.17,za=yn}}let yi=fi.filter(pt=>{let Z=Pe[pt];return Z.zeigen&&Z.t===0||Z.lbl>.02&&(!l||Z.t===0)}).length,si=hn?Fe<.95?.4:.22:.14,qt=!bt;if(bt)for(let pt=0;pt<pn;pt++)Ci(pt)&&cf(pt)>=ye+.03&&(qt=!0);let Vn=bt&&!qt&&yi<2;if(Vn&&(qt=!0),yi<pn&&qt&&Fe>.2&&ut-sf>si){let pt=fi.filter(Z=>{let oe=Pe[Z];return!oe.zeigen&&oe.t===0&&oe.eb>.55&&!(oe.sperre>ut)&&(bt&&!Vn||oe.g-oe.reise-ye>(Vn?.015:.035))&&(hn?of(oe,!0):Lg(oe)&&(oe.dauer=Ig(oe))>=(yi<2?.5:.75))}).sort((Z,oe)=>hn?Pe[oe].nah-Pe[Z].nah:Pe[oe].dauer-Pe[Z].dauer||Pe[oe].nah-Pe[Z].nah);for(let Z=0;Z<pt.length&&yi<pn&&ut-sf>si;Z++){let oe=Pe[pt[Z]];if(Dg(oe)&&Ag(oe)&&(oe.zeigen=!0,oe.seit=ut,oe.schieb=0,oe.dimm=1,oe.fin=Vn,oe.finPlatz=-1,oe.vzMin=hn?.1:-.02,yi++,sf=ut,Zr>.2&&ut-$p>.28&&($p=ut,Zt.ereignis("tipp",pt[Z])),!bt)){let Be=null;for(let Nt=0;Nt<kn;Nt++){let En=Pe[Nt];!En.zeigen&&En.t===0&&(!Be||En.g-En.reise>Be.g-Be.reise)&&(Be=En)}Be&&Be.g-Be.reise>oe.g-oe.reise&&([oe.g,Be.g]=[Be.g,oe.g],[oe.reise,Be.reise]=[Be.reise,oe.reise])}}}Pe.forEach(pt=>{pt.vorn=0}),fi.forEach(pt=>{let Z=Pe[pt];Z.dimmZ=1,Z.schiebZ=0});{let pt=fi.filter(Z=>Pe[Z].lbl>.03&&Pe[Z].schild&&Pe[Z].schild.da);pt.forEach(Z=>{let oe=Pe[Z],Be=oe.schild,Nt=Be.breit*(Be.k||1)/2+14,En=11*(Be.k||1)+14;Math.abs(zi-Be.x)<Nt&&Math.abs(Ys-Be.y)<En&&(oe.dimmZ=0,oe.t>0&&(oe.wegF=!0))});for(let Z=0;Z<pt.length;Z++)for(let oe=Z+1;oe<pt.length;oe++){let Be=Pe[pt[Z]],Nt=Pe[pt[oe]],En=Be.schild,Gi=Nt.schild,Fs=En.y-(Be.schieb||0),$s=Gi.y-(Nt.schieb||0),Sr=Be.t>0&&ut-(Be.tBew||-9)<.4,le=Nt.t>0&&ut-(Nt.tBew||-9)<.4,Se=Sr||le;if(Math.abs(En.x-Gi.x)>(En.breit*(En.k||1)+Gi.breit*(Gi.k||1))/2+(Se?34:12)||Math.abs(Fs-$s)>=(Se?62:44))continue;if(Se){(Sr&&le?Be.t>Nt.t?Be:Nt:Sr?Nt:Be).dimmZ=0;continue}let be=(44-Math.abs(Fs-$s))/2,$e=Fs<=$s?Be:Nt,gt=$e===Be?Nt:Be;if($e.schiebZ-=be,gt.schiebZ+=be,Math.abs(En.y-Gi.y)<(hn?21:34)&&Math.abs(En.x-Gi.x)<(En.breit*(En.k||1)+Gi.breit*(Gi.k||1))/2+(hn?-4:10)){let Rt=Be.seit>Nt.seit?Be:Nt;Rt.dimmZ=0,hn||(Rt.dimm=Math.min(Rt.dimm===void 0?1:Rt.dimm,.5))}}fi.forEach(Z=>{let oe=Pe[Z];oe.t>0&&oe.wegF?oe.dimmZ=0:oe.t===0&&(oe.wegF=!1)})}Fo=0,fi.forEach(pt=>{let Z=Pe[pt];Z.dimm=(Z.dimm===void 0?1:Z.dimm)+(Z.dimmZ-(Z.dimm===void 0?1:Z.dimm))*(1-Math.exp(-c*(Z.dimmZ<Z.dimm?15:9))),Z.schieb=(Z.schieb||0)+(Z.schiebZ-(Z.schieb||0))*(1-Math.exp(-c*5));let oe=Z.zeigen?(Z.t>0?1:Z.fin?f(-.35,-.05,Z.vz):f(Z.vzMin===void 0?.1:Z.vzMin,(Z.vzMin===void 0?.1:Z.vzMin)+.2,Z.vz))*f(.3,.7,Xr):0;if(Z.lbl+=(oe-Z.lbl)*re,Z.t>0){let Be=Z.sx>-900?Math.hypot(Z.sx-zi,Z.sy-Ys):0;(Z.d0===null||Z.d0===void 0)&&(Z.d0=Math.max(Be,40));let Nt=Math.min(f(.08,.26,Be/Z.d0),f(22,58,Be))*(1-f(.9,.975,Z.t));Nt*=1-f(.15,.5,vi.copy(Z.ort).distanceTo(Ft.position)-Yn.distanceTo(Ft.position)),Z.lbl=Math.min(Z.lbl,Nt),Z.zug=1-Nt}else Z.d0=null,Z.zug=0;Z.vorn=Z.lbl,Z.zeigen&&Z.t>0&&(Z.mit=!0),Z.mit&&Z.t<.985&&(Fo=Math.max(Fo,f(.8,.985,Z.t))),Z.mit&&Z.t>=.95?(Z.mit=!1,hi>0&&!Z.wTon&&(Z.wTon=!0,Qh=ut,Zt.ereignis("wunsch",pt))):Z.t===0&&(Z.mit=!1,Z.wTon=!1)})}Fn.attributes.position.needsUpdate=!0,Fn.attributes.aA.needsUpdate=!0,Fn.attributes.aG.needsUpdate=!0,Fn.attributes.aS.needsUpdate=!0,Th.striche.material.uniforms.uStrich.value=Rn,(St||Cn.m.visible)&&["position","aTan","aA","aB"].forEach(pn=>{Cn.g.attributes[pn].needsUpdate=!0}),Cn.m.visible=St,rt>nc&&nc>=0&&hi>0&&ut-Dp>.075&&(Dp=ut,Zt.ereignis("idee",rt/kn)),nc=rt}else nc=ye<=-.02?0:kn,Xr=0,yg=-1,za=-9,Fo=0,Zr=0,Xi.set(0,0,0),ka*=Math.exp(-c*1.6),d<se&&(ka=0),st=ka,nn.m.visible&&(nn.m.visible=!1,nn.aa.fill(0),Pe.forEach(Vs)),fi.forEach(Ht=>{let Rn=Pe[Ht];Rn.zeigen=!1,Rn.lbl=0,Rn.mit=!1,Rn.zug=0});Th.punkte.visible=Th.striche.visible=tt;{let Ht=tt&&Xr>.5&&!l;Ht!==Hp&&(Hp=Ht,i.classList.toggle("lw-o-wolke",Ht))}Kr!==null&&Kr<P.ring[0]&&d>=P.ring[0]&&d<P.eng[0]&&hi>0&&(ef=ut,Zt.ereignis("ring")),Kr!==null&&Kr<P.eng[0]+.003&&d>=P.eng[0]+.003&&hi>0&&Zt.ereignis("enger"),Kr!==null&&Kr<P.zuend&&d>=P.zuend&&hi>0&&(Ls=ut,it.uWelle0.value.set(No.x,No.y,No.z,ut),Zt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Kr=d;let yt=ut-Ls,on=Ls>0&&yt>=0&&yt<4,Sn=on?(1-Math.exp(-yt*30))*Math.exp(-yt*3):0,Ke=ut-ef,Qt=ef>0&&Ke>=0&&Ke<3&&d<P.zuend?(1-Math.exp(-Ke*20))*Math.exp(-Ke*2.4):0,Gt=_t.material.uniforms;_t.visible=Yr>.002&&_s<1&&d<P.zuend+.004,_t.visible&&(_t.position.copy(Yn),Gt.uR.value=ic,Gt.uB.value=(l?.019:.0165)*(1-.4*xi)+.005,Gt.uA.value=f(0,.22,Yr)*(.8+2*xi*xi+.55*Qt)*(1-_s),Gt.uEng.value=xi,Gt.uInnen.value=.1*Yr+1.25*Math.pow(xi,1.5));let Ae=wt.material.uniforms;if(wt.visible=on||xi>.02&&_s<1,wt.visible){let Ht=on?No:Yn,Rn=2*Math.max(.5,vi.copy(Ht).sub(Ft.position).dot(xs))*_/innerHeight;wt.position.copy(Ht),Ae.uPx.value=l?620:900,wt.scale.setScalar(Ae.uPx.value*Rn),Ae.uA.value=on?yt:-1,Ae.uEng.value=xi*xi*(1-_s)}if(ft.visible=on&&yt<1,ft.visible){let Ht=ft.material.uniforms;ft.position.copy(No),Ht.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-yt*4.5)),Ht.uB.value=.012+.03*yt,Ht.uA.value=Math.exp(-yt*5.5)*.55*(1-Math.exp(-yt*40))}let At=Q.material.uniforms,Dt=d>P.zuend,ln=0,xn=-1,en=0,Ut=0;if($t.forEach(function(Ht,Rn){let _n=Te(Rn),Cn=Dt?p((v-(_n-Ce))/Ce,0,1):0;Ht.z.set(Cn*Cn*(3-2*Cn)*.55+Cn*.45,f(_n+.05,_n+1.05,v),f(_n-Ce+.3,_n-.2,v)*(1-f(_n+.9,_n+2.7,v)),Dt?f(_n-Ce,_n-Ce+.32,v):0);let pn=Dt?f(_n,_n+.32,v):0;ln+=pn,tf!==null&&tf<_n&&v>=_n&&hi>0&&Dt?(Ht.blitzZeit=ut,Ht.tAn=-99,Zt.ereignis("muendung",Rn)):v<_n-.05&&(Ht.blitzZeit=-99,Ht.tAn=-99);let re=ut-Ht.blitzZeit,bt=Ht.blitzZeit>0&&re>=0&&re<4,Hn=bt?Math.exp(-re*2.1)*(1-Math.exp(-re*16)):0,hn=_n-I,qn=bt?hn+re*2.6:99;if(Ht.blitz=Dt?.45*Math.exp(-Math.pow((v-_n)/.38,2))+.9*Hn:0,bt&&qn>=v-.05&&Ht.tAn<0&&(Ht.tAn=ut),At.uKom.value[Rn].set(hn,pn,qn,bt?Math.exp(-re*.9)*(1-Math.exp(-re*25))*(1-f(v-.1,v+.3,qn))*1.1:0),Ht.tAn>0){let wn=ut-Ht.tAn;wn<2.5&&(Ut=Math.max(Ut,(1-Math.exp(-wn*14))*Math.exp(-wn*2.4)))}Ht.blitz>en&&(en=Ht.blitz,xn=Rn)}),tf=v,vn.visible=Dt&&v>Te(0)-Ce-.05&&v<Te(Bt-1)+2.8,tn.visible=en>.01,tn.visible){let Ht=$t[xn],Rn=tn.material.uniforms,_n=2*Math.max(.5,vi.copy(Ht.p[3]).sub(Ft.position).dot(xs))*_/innerHeight;Rn.uStark.value=Math.min(.9,.75*en),Rn.uUnruhe.value=.15,Rn.uGlimm.value=0,Rn.uSplit.value.set(9,0),Rn.uBunt.value=0,Rn.uWeich.value=1,Rh(tn,Ht.p[3],1.4+1.4*en,(15+26*en)*(l?.7:1),_n)}let ii=2*Math.max(.5,Math.hypot(Ft.position.x,Ft.position.z))*_/innerHeight;Q.visible=d>=P.zuend-.001&&v>mt+.005&&v<30,Q.visible&&(At.uKern.value=(l?1.3:1.55)*ii,At.uEnde.value=v,At.uAn.value=1,At.uZuend.value=on?Math.exp(-yt*5)*.6:0,At.uBreit.value=Math.min(1.8,((At.uKern.value*(1+Bt*At.uSchritt.value)*2.7+2*ii)*2+4*ii)*2.8*3.4));let Wn=xt/kn,ki=f(mt,Vt,v),$n=1-f(.5,.9,Wn),Hi=Math.abs(hi);$h-=c,($h<=0||Hi>.02&&Up<=.02&&ut-tc>.7)&&$n>0&&X>.9&&(tc=ut,Kh=ut*7.31%1,$h=3+ut*3.7%1*1.4),Up=Hi;let $r=ut-tc;D.uSplit.value.set($n>0?$r:9,Kh);let dn=ut-Qh,un=Math.max(Fo,dn>=0&&dn<3.5?Math.exp(-dn*2.3):0)*1.45;D.uGlimm.value=(Math.exp(-$r*5)*.55+Math.min(.6,Hi*7))*(.35+.65*$n)+st*.7+it.uPuls.value*.5+he*1.4+un*1.05+Qt*.9+xi*xi*(1-_s)*.8+Sn*1.2+Ut*.9,D.uGlimm.value+=.7*f(.92,1,Wn)*(1-_s),D.uUnruhe.value=(1-.62*Wn)*(1-.5*ki)+xi*(1-_s)*.5,D.uFlach.value=$,D.uStark.value=X*(1-f(-.2,4,v)*.85);let Jn=f(P.zuend-.0015,P.zuend+.0025,d),Ti=1-.5*Math.pow(xi,1.4),Vi=f(.92,1,Wn)*(1-Jn),is=(pe<.05?j:2.4+4.6*Wn+.6*ki+st*.9)*(1+.9*he+.36*un+.3*Qt+.25*Ut),_i=(13+37*Wn+14*ki)*(1+st*.12+1.5*he+.42*un+.3*Qt+.18*Ut)*(l?.65:1)*Ti*(1+.3*Vi),ys=(2.2+.22*ln)*(1+.35*Ut)*(l?.85:1),Us=(13+1.6*ln)*(1+.45*Ut+.35*Sn)*(l?.75:1);Rh(Ra,Yn,is+(ys-is)*Jn,_i+(Us-_i)*Jn,F),Ra.visible=D.uStark.value>.002,D.uWarm.value=f(0,.3,Wn)*(1-Jn)*(1-.6*xi),it.uFunkeL.value.set(Yn.x,Yn.y,Yn.z,D.uStark.value*(.6+.9*Wn+.5*Qt+.5*xi*(1-_s)+1.6*Sn+.6*Ut)),it.uRingL.value.set(Yn.x,Yn.y,Yn.z,ic),it.uRingHell.value=_t.visible?f(0,.5,Yr)*(.35+2*xi)*(1-_s):0,it.uStrahlL.value.set(mt,v,Q.visible?(.42+.085*ln)*(1+1.5*Sn):0,At.uKern.value*(1+At.uSchritt.value*ln)*2.7+2*ii),Jp=ln}Ge.forEach(function(c){let d=c.b/2+.04,v=c.h/2+.04,_=[],A=[];[[0,v,d,v,0,.25],[d,v,d,-v,.25,.7],[d,-v,0,-v,.7,1]].forEach(D=>{[1,-1].forEach(X=>{_.push(D[0]*X,D[1],0,D[2]*X,D[3],0),A.push(D[4],D[5])})});let F=new Un;F.setAttribute("position",new Bn(_,3)),F.setAttribute("aL",new Bn(A,1));let O=new ar(F,Eo.material.clone());O.renderOrder=16,O.frustumCulled=!1,c.gruppe.add(O),c.rahmen=O.material.uniforms});let Qp=_e.farben.map(function(c,d){let v=jl("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");v.fest=!0,v.platz=v.el.querySelector("i"),v.platzA=-1,v.sicht=0;let _={};return g(Jt(d)).getRGB(_,bi),v.el.style.setProperty("--lw-f","rgb("+[_.r,_.g,_.b].map(A=>Math.round((A*.42+.58)*255)).join(",")+")"),v.wo=function(){return v.sicht},v}),Ha=[],uf=[],jp=new Float32Array(G),hf=new Float32Array(G),ff=h(),oc=h(),Kn=h(),Ks=h();for(let c=0;c<G;c++)Ha.push(h()),uf.push({x:0,y:0,w:0});let Ho=new Un,em=new Float32Array(G*6),df=new Float32Array(G*2);Ho.setAttribute("position",new Pt(em,3).setUsage(ms)),Ho.setAttribute("aA",new Pt(df,1).setUsage(ms));let lc=new ar(Ho,new Yt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ei)));lc.frustumCulled=!1,lc.renderOrder=5,Ln.add(lc);let pf=-1,tm=0,cc=1.4,uc=null;function nm(){let c=Math.tan(La*Math.PI/360),d=Ft.aspect<.8;!uc&&pr&&(uc=pr.closest(".lw-text"));let v=uc?uc.offsetTop:0;return(v>20?1-2*Math.max(d?120:96,v-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function Og(c,d){let v=Math.tan(Ft.fov*Math.PI/360),[_,A]=Ge;if(d>4.7&&d<A.oben_s-3){Ft.getWorldDirection(xs),ff.setFromMatrixColumn(Ft.matrixWorld,0),oc.setFromMatrixColumn(Ft.matrixWorld,1);let $=0;for(let he=0;he<G;he++){let ye=uf[he];ae(he,d,Dn,Ha[he],Ks),ye.w=2*Math.max(.5,vi.copy(Ha[he]).sub(Ft.position).dot(xs))*v/innerHeight,vi.copy(Ha[he]).project(Ft),ye.x=(vi.x*.5+.5)*innerWidth,ye.y=(-vi.y*.5+.5)*innerHeight,$=Math.max($,ye.y),ae(he,d+.85,Dn,Kn,Ks),Kn.project(Ft),jp[he]=(Kn.x*.5+.5)*innerWidth}let j=$+(l?46:70);for(let he=0;he<G;he++)hf[he]=p(jp[he],70,innerWidth-70);let pe=1-f(q+2.6,q+4.2,d);for(let he=0;he<G;he++){let ye=Qp[he],Fe=uf[he],tt=ht(he),xt=l?4.9+.5*he:5+.29*he,st,kt;if(l)st=f(tt-.83,tt-.63,d)*(he<G-1?1-f(tt-.05,tt+.13,d):1-f(tt+.35,tt+.7,d)),kt=f(tt-.83,tt-.63,d);else{st=f(tt-.95,tt-.45,d)*pe,kt=f(tt-.4,tt-.15,d)*(he<G-1?1-f(tt+M-.65,tt+M-.42,d):1)*(1-f(q+1.6,q+2.6,d));let yt=p(Math.round((d-T)/M),0,G-1),on=f(T-1.2,T-.7,d)*(1-f(q+.4,q+1.2,d));he!==yt&&(st*=1-.55*on)}let rt=he===_.leit?f(nt+.05,nt+1.05,d)*(1-f(_.oben_s-3.9,_.oben_s-2.7,d)):he===A.leit?f(_.unten_s+5.2,_.unten_s+6.2,d)*(1-f(A.oben_s-3.9,A.oben_s-2.7,d)):0;st=Math.max(st,rt),kt=Math.max(kt,f(.5,1,rt));{let yt=rt>.02?he===_.leit?_.leitText:A.leitText:_e.farben[he][1];ye.platz.textContent!==yt&&(ye.el.classList.toggle("lw-leit",rt>.02),ye.platz.textContent=yt,ye.breit=Math.max(ye.el.offsetWidth,ye.platz.offsetWidth)+8||0)}ye.sicht=st,ye.ort.copy(Ha[he]).addScaledVector(ff,(hf[he]-Fe.x)*Fe.w).addScaledVector(oc,(Fe.y-j)*Fe.w),Math.abs(kt-ye.platzA)>.004&&(ye.platzA=kt,ye.platz.style.opacity=kt.toFixed(3));let St=(j-15-Fe.y-10)/Math.max(1,j-Fe.y);vi.copy(Ha[he]).addScaledVector(oc,-10*Fe.w),Kn.copy(vi).addScaledVector(ff,(hf[he]-Fe.x)*Fe.w*St).addScaledVector(oc,-(j-15-Fe.y-10)*Fe.w),em.set([vi.x,vi.y,vi.z,Kn.x,Kn.y,Kn.z],he*6),df[he*2]=st*.22,df[he*2+1]=st*.8}Ho.attributes.position.needsUpdate=!0,Ho.attributes.aA.needsUpdate=!0}else for(let $=0;$<G;$++)Qp[$].sicht=0;lc.visible=!1;let O=p(Math.floor((d-T)/M)+1,0,G);O>pf&&pf>=0&&hi>0&&ut-tm>.09&&(tm=ut,Zt.ereignis("bahn",O-1)),pf=O;let D=f(He-1.5,He+1.2,d),X=zl.material.uniforms;if(zl.visible=D>.001,zl.visible){Ft.getWorldDirection(xs);let $=2*Math.max(.5,vi.copy($d).sub(Ft.position).dot(xs))*v/innerHeight;cc+=(nm()-cc)*(1-Math.exp(-c*5)),X.uStark.value=D,X.uGlimm.value=it.uPuls.value*.7,X.uUnruhe.value=.8-.1*Ua,X.uBunt.value=.6+.1*Ua,Rh(zl,$d,3.2+Ua*1.5+it.uPuls.value*1.2,(24+Ua*13)*(l?.7:1),$)}}window.addEventListener("resize",Yh),Yh(),Jl();let mf=new da,Vo=C,gf=!0,vf=!document.hidden,ut=0,Go=null,hc=-99,xf=null,fc=0,im=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){vf=!document.hidden,vf&&(mf.getDelta(),dc(1500),Et.letzt=0,requestAnimationFrame(bf))}),window.addEventListener("resize",function(){dc(1500)});let _f=h(),Ds=h(),Wo=h(),yf=h(),br=new oi,zg=new oi,kg=new oi,Hg=new fs,Mf=h(),Vg=new oi;function Gg(c,d){let v=1-f(-1.5,1.5,c),_=d&&Ot<P.zuend?1-f(se+.0015,P.zuend-.005,Ot):0,A=d?1-_:1;Ta.a.material.uniforms.uDa.value=A,Ta.b.visible=_>.002,Ta.b.material.uniforms.uDa.value=_,So.a.visible=v*A>.001,So.a.material.uniforms.uHell.value=v*A,So.b.visible=v*_>.002,So.b.material.uniforms.uHell.value=v*_,_>.002&&(Mf.set(0,-c,0),[Ta.b,So.b].forEach(function(F){F.quaternion.copy(Oa),F.position.copy(Mf).applyQuaternion(Oa).negate().add(Mf)})),Aa.quaternion.copy(d?Oa:Vg)}function bf(){if(!vf)return;requestAnimationFrame(bf);let c=Math.min(mf.getDelta(),.05);if(cs)return;ut+=c,Ot<0?(Ot=mr,Io=Ot):Ot+=(mr-Ot)*(1-Math.exp(-c*6.5)),Math.abs(mr-Ot)<2e-5&&(Ot=mr),hi+=((Ot-Io)/Math.max(c,.001)-hi)*(1-Math.exp(-c*8)),Io=Ot;let d=Bh(Ot),v=Ro(Ot);Nl(v,gf?9:c),fc+=((v-(xf===null?v:xf))/Math.max(c,.001)-fc)*(1-Math.exp(-c*10)),xf=v,it.uZug.value=p(fc*.11,-1.3,1.3),it.uFront.value=v,it.uZeit.value=ut,Fh.uniforms.uZeit.value=ut%10,it.uPuls.value*=Math.exp(-c*2.2),it.uFluss.value+=c*(.85+1.25*Math.max(0,fc)),it.uNebel.value=1-f(-3,2,v),Aa.visible=it.uNebel.value>.001,qs+=(gr-qs)*(1-Math.exp(-c*3.5)),xr+=(vr-xr)*(1-Math.exp(-c*3.5)),qr+=((_r?1:0)-qr)*(1-Math.exp(-c*5)),it.uMausAn.value=qr,_r&&it.uMaus.value.set(gr,-vr),yr*=Math.exp(-c*1.4),Lo+=(yr-Lo)*(1-Math.exp(-c*5));let _=p(qs+Lo,-1.4,1.4);fg(Ot,_),hg(),Go===null?v>=0&&i.classList.add("lw-gebrochen"):Go<0&&v>=0?(hc=ut,i.classList.add("lw-gebrochen"),it.uWelle0.value.set(hr.x,hr.y,hr.z,ut),Zt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&Go>=-.3&&i.classList.remove("lw-gebrochen"),Go=v,im!==null&&(hc=ut-im,it.uWelle0.value.set(hr.x,hr.y,hr.z,hc));let A=ut-hc,F=A<6?Math.exp(-A*1.7):0,O=A<2?Math.exp(-A*11):0,D=A<3?Math.exp(-A*2.4)*(1-Math.exp(-A*22)):0,X=f(-2,-1.3,v),$=f(-1.5,-1,v)*(1-f(14,22,v)),j=.44*(1-f(-1.6,-.9,v)),pe=Math.exp(-Math.pow((v+.86)/.1,2));Eo.material.uniforms.uZeichne.value=X,Eo.material.uniforms.uAn.value=1-f(12,20,v)*.9+pe*1.5,Eo.visible=X>0&&v<24,Gr.uniforms.uLicht.value=$,jd.uniforms.uLicht.value=$,Gr.uniforms.uBruch.value=F,Gr.uniforms.uGlut.value=f(qe-2.5,qe+.1,v)*(1-f(10,20,v)*.7)+F*1.2,Gr.uniforms.uFarbig.value=f(-.1,.3,v),wo.visible=Ph.visible=$>.002,To.material.uniforms.uInnen.value=p((v-qe)/-qe,0,1)*1.15,To.visible=v>qe&&v<26;let he=f(-2,-1.3,v)*(1-f(.6,3.5,v)),ye=C+(Math.sin(ut*.5)*.012+qs*.13)*he;Math.abs(ye-Vo)>1e-5&&(Vo+=(ye-Vo)*(1-Math.exp(-c*7)),j0(Vo)),Ca.rotation.z=Vo-C+j,Ca.rotation.x=xr*.1*he,Ca.rotation.y=Math.sin(ut*.3)*.03+qs*.06*he,Gs.material.uniforms.uBruch.value=F,Gs.material.uniforms.uGrell.value=O,Gs.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),Gs.visible=v>-.1&&v<8,Ts.material.uniforms.uR.value=A*.16,Ts.material.uniforms.uA.value=A<5?Math.exp(-A*1.1)*1.4:0,Ts.visible=A<5,it.bandHell.value=1+F*.9;let Fe=-1,tt=-1,xt=0,st=0;if(Ge.forEach((Ae,At)=>{let Dt=p((v-Ae.oben_s)/(Ae.unten_s+.4-Ae.oben_s),0,1),ln=f(Ae.s+1,Ae.s+2.6,d),xn=f(Ae.oben_s-2.2,Ae.oben_s-.3,v);Ae.auf=Dt,Ae.fern=ln,Ae.flaeche.uAuf.value=Dt,Ae.schein.uAn.value=f(.1,1,Dt),Ae.rahmen.uZeichne.value=xn,Ae.rahmen.uAn.value=1-.8*f(.05,.9,Dt),Ae.gruppe.visible=xn>0&&d<Ae.s+9,Dt>.985&&ln<.03&&(Fe=At),Dt>.3&&ln<.6&&(tt=At),Dt>.805&&!Ae.fertig?(Ae.fertig=!0,Go!==null&&hi>1e-5&&(Ae.moment=ut,it.uWelle0.value.set(Ve,-Ae.s,0,ut),it.uWelle1.value.set(Ve,-Ae.s,0,ut),Zt.ereignis("werk",At))):Dt<.5&&(Ae.fertig=!1);let en=ut-Ae.moment,Ut=en<3?Math.exp(-en*3.2)*(1-Math.exp(-en*30)):0;Ae.flaeche.uBlitz.value=Ut,Ae.schein.uAn.value*=1+2.6*Ut,Ae.ring.visible=en<4.5,Ae.ring.visible&&(Ae.ring.material.uniforms.uR.value=en*.2+.12,Ae.ring.material.uniforms.uA.value=Math.exp(-en*1.2)*1.1),xt=Math.max(xt,Ut),st=Math.max(st,en<3?Math.exp(-en*2.6)*(1-Math.exp(-en*22)):0);let ii=Fe===At?1:0;Ae.gruppe.rotation.y+=(qs*.09*ii-Ae.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ae.gruppe.rotation.x+=(xr*.06*ii-Ae.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>ke[0]-9&&!fr.length&&(fr=Uh.map(Ae=>Vl(Ae,0))),Fe===0&&fr.length){ql+=c;let Ae=Ge[0].flaeche;ql>4.2?(Ae.uBild.value=fr[Wl],Wl=(Wl+1)%fr.length,Ae.uBild2.value=fr[Wl],Ae.uMisch.value=0,ql=0):Ae.uBild2.value!==Gl&&(Ae.uMisch.value=f(3,4.2,ql))}if(v>ke[1]-12&&sg(),Oi){let Ae=Ge[1].auf>.5&&Ge[1].fern<.6;if(Ae&&Oi.paused){let Dt=Oi.play();Dt&&Dt.catch&&Dt.catch(function(){})}else!Ae&&!Oi.paused&&Oi.pause();let At=Ge[1].flaeche;At.uMisch.value+=((Ao&&Ae?1:0)-At.uMisch.value)*(1-Math.exp(-c*3))}let kt=Ls>0&&ut-Ls>=0&&ut-Ls<2?Math.exp(-(ut-Ls)*9)*.6:0;ts.strength=.5+.22*f(.3,1,Ot)+O*.9+F*.2+xt*.45+kt*.5,Fh.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+F*.012+Math.min(.004,Math.abs(hi)*.02)*f(-.6,.4,v);let rt=cp(d),St=ut-Ls,yt=Ls>0&&St>=0&&St<3?Math.exp(-St*2.6)*(1-Math.exp(-St*22)):0,on=ip(d)+D*1.3+st*.55+yt*.45,Sn=sp(d)+_*.3*rt+Math.sin(ut*.17)*.015*rt,Ke=rp(d)-xr*.5*rt+Math.sin(ut*.23)*.03*rt;if(Ds.set(lp(d)+Math.sin(Sn)*on,-d+Ke,Math.cos(Sn)*on),Fa.set(op(d)+_*.42*rt,-d-ap(d)-f(He-6,He-1,d)*cc-xr*.2*rt,0),D>.001&&(Ds.x+=Math.sin(A*41)*.05*D,Ds.y+=Math.cos(A*53)*.05*D),yt>.001&&(Ds.x+=Math.sin(St*37)*.025*yt,Ds.y+=Math.cos(St*47)*.03*yt),l){let Ae=Ge[0],At=f(nt-.2,nt+1.3,v)*(1-f(Ae.oben_s-7,Ae.oben_s-3.2,v))*1.05;Ds.x-=At,Fa.x-=At}{let Ae=f(.15,.85,me(Ot)),At=Ot>=se,Dt=Ae*qr*(1-f(P.eng[0],P.zuend-.002,Ot));br.identity(),yf.set(0,1,0),Ae>.001&&Ot<P.zuend&&(Wo.set(0,-v,0),At||br.slerp(zg.copy(Oa).invert(),Ae),br.multiply(kg.setFromEuler(Hg.set(xr*.05*Dt,qs*.07*Dt,0))),Ds.sub(Wo).applyQuaternion(br).add(Wo),Fa.sub(Wo).applyQuaternion(br).add(Wo),yf.applyQuaternion(br)),Gg(v,At)}Ft.position.copy(Ds),Ft.up.copy(yf),Ft.lookAt(Fa),Aa.position.copy(Ds),it.uFokus.value=Ds.distanceTo(Fa);let Qt=f(P.zuend-.004,P.zuend+.004,Ot)*(1-f(ne-.01,ne+.02,Ot));Ft.rotateZ(p(hi*1.4,-.07,.07)*(1-.7*f(1,6,d))*(1-Qt)-_*.055*rt*(1-.6*Qt));let Gt=La+p(Math.abs(hi)*70,0,7)+D*6+st*3.5+yt*2.5;Math.abs(Ft.fov-Gt)>.01&&(Ft.fov+=(Gt-Ft.fov)*(1-Math.exp(-c*6)),Ft.updateProjectionMatrix()),Ft.updateMatrixWorld(),Bg(c,Ot,v),Og(c,v);for(let Ae=0;Ae<Na.length;Ae++){let At=Na[Ae];At.wo&&At.zeige(At.wo())}if(Vh.forEach((Ae,At)=>{let Dt=Ge[At],ln=tt===At;if(ln){Dt.gruppe.updateMatrixWorld();let xn=1e9,en=1e9,Ut=-1e9,ii=-1e9;for(let Wn=0;Wn<4;Wn++){_f.set((Wn%2?.5:-.5)*Dt.b,(Wn<2?.5:-.5)*Dt.h,0).applyMatrix4(Dt.gruppe.matrixWorld).project(Ft);let ki=(_f.x*.5+.5)*innerWidth,$n=(-_f.y*.5+.5)*innerHeight;xn=Math.min(xn,ki),en=Math.min(en,$n),Ut=Math.max(Ut,ki),ii=Math.max(ii,$n)}Ae.style.left=xn+"px",Ae.style.top=en+"px",Ae.style.width=Ut-xn+"px",Ae.style.height=ii-en+"px"}Ae.hidden===ln&&(Ae.hidden=!ln,!ln&&Zs&&Zs.classList.remove("lw-tauchen"))}),Po){let Ae=performance.now(),At=Ae-xp,Dt=!zh&&Ot<.02,ln=Ae<kh&&At>250,xn=Xr>.5&&Ot<se,en=(Dt||ln||At>(xn?900:1800)&&Ot<Xl-.04)&&!cs&&Ot<Xl-.005;if(Po.classList.toggle("lw-an",en),Po.classList.toggle("lw-gross",Dt||ln||xn&&At>2600),Oh){let Ut=Dt?"Nach unten scrollen":tt>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Oh.textContent!==Ut&&(Oh.textContent=Ut)}}Ot<Xl-.01&&(Cs*=Math.exp(-c*.8)),Zt.stille(Cs),Zt.takt(c,Ot,hi,v>=0,f(.86,Xl+.02,Ot)),wo.visible&&(tp.forEach(Ae=>{Ae.userData.s=Ae.visible,Ae.visible=!1}),On.setRenderTarget(Ch),On.clear(),On.render(Ln,Ft),On.setRenderTarget(null),tp.forEach(Ae=>{Ae.visible=Ae.userData.s})),Wr.render(c),gf&&(gf=!1,i.classList.add("lw-bereit"),dc(l?5e3:3500),setTimeout(function(){fr.length||(fr=Uh.map((At,Dt)=>Vl(At,Dt*450)))},3200)),Wg()}let Et={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function dc(c){Et.ruhBis=Math.max(Et.ruhBis,performance.now()+c),Et.t=0,Et.n=0}function Sf(c){let d=Et.stufe,v=ji[d],_=ji[c],A=performance.now();if(c>d&&A-Et.hochZeit<2e4&&(Et.gesperrt[d]=!0),c<d&&(Et.hochZeit=A),Et.stufe=c,Et.gut=0,Et.schlecht=0,Et.wechsel++,i.setAttribute("data-lw-stufe",c),it.uMenge.value=_.menge,_.pr!==v.pr||_.schein!==v.schein){Hs=_.schein,On.setPixelRatio(_.pr);let F=Ot;Yh(),Ot=F,Io=F}dc(1500)}function Wg(){let c=performance.now(),d=Et.letzt?(c-Et.letzt)/1e3:0;if(Et.letzt=c,!d||c<Et.ruhBis){Et.t=0,Et.n=0;return}if(d>.2){Et.t=0,Et.n=0;return}if(Et.t+=d,Et.n++,Et.t<2)return;let v=Et.n/Et.t;Et.bps=v,Et.t=0,Et.n=0,Et.pruef&&(v<Et.pruef*1.1&&(Et.fest=!0),Et.pruef=0),v<(l?42:30)?(Et.gut=0,++Et.schlecht>=(l?2:3)&&Et.stufe<ji.length-1&&!Et.fest&&(Sf(Et.stufe+1),Et.pruef=v)):v>50?(Et.schlecht=0,++Et.gut>=(l?8:5)&&Et.stufe>0&&!Et.gesperrt[Et.stufe-1]&&(Et.fest=!1,Sf(Et.stufe-1))):(Et.schlecht=0,Et.gut=0)}n.has("p")&&(Rs=p(parseFloat(n.get("p"))||0,0,1),mr=Rs);let wf=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),qg={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(wf&&Rs===null){let c=Ri.find(d=>d.ort===wf[1])||Ri.find(d=>d.ort===qg[wf[1]]);c&&c.von>0&&(Yl((c.von+c.bis)/2,!0),Jl(),zh=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Ot,ort:hp(Math.max(0,Ot)),tau:Bh(Math.max(0,Ot)),front:it.uFront.value,leicht:l,abstand:Nh,ton:Zt.zustand(),pegel:Zt.pegel(),voraus:Zt.voraus?Zt.voraus():null,tonAn:Zt.laeuft(),leiser:Zt.leiser(),neigung:qs+Lo,sEin:qe,funke:[Yn.x,Yn.y,Yn.z],punktOk:Mg}},wolke:function(){return Pe.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return fi.map(c=>[+Pe[c].vz.toFixed(2),+(Pe[c].g-Pe[c].reise).toFixed(3),+Pe[c].t.toFixed(2),Math.round(Pe[c].sx),Math.round(Pe[c].sy),Pe[c].zeigen?1:0,+Pe[c].lbl.toFixed(2),+(Pe[c].nah||0).toFixed(2),(Pe[c].spruch||"").replace(/<[^>]+>/g,""),+(Pe[c].bew||0).toFixed(2),Pe[c].schweif])},wolkeStand:function(){return{g:(Ro(Math.max(0,Ot))-Re)/(ot-Re),geburt:me(Math.max(0,Ot)),wunschLetzt:za,wunschAb:Qh,zeit:ut,roh:Zh(Math.max(0,Ot)),dehnF:Ps.f}},roh:function(c){return Zh(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Zr.toFixed(2)};return fi.forEach(d=>{let v=Pe[d];if(v.zeigen){c.zeigen++;return}if(v.t>0){c.fliegt++;return}if(v.sperre>ut){c.sperre++;return}if(!(v.g-v.reise-jh>.035)){c.baldLos++;return}if(!of(v,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return fi.forEach(d=>{let v=Pe[d],_=v.schild;if(!_||!_.da)return;let A=+_.el.style.opacity;if(!(A>.05))return;let F=_.el.getBoundingClientRect();c.push({text:(v.spruch||"").replace(/<[^>]+>/g,""),a:+A.toFixed(2),x0:Math.round(F.left),y0:Math.round(F.top),x1:Math.round(F.right),y1:Math.round(F.bottom),t:+v.t.toFixed(2),vz:+v.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ns),funke:[Math.round(zi),Math.round(Ys)],tempo:+Zr.toFixed(3),g:+jh.toFixed(3),winkel:+Cp.toFixed(3),punkte:Pe.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+Yr.toFixed(3),kEng:+xi.toFixed(3),koll:+_s.toFixed(3),rRing:+ic.toFixed(3),ring:_t.visible,front:+it.uFront.value.toFixed(3),sZuend:mt,zuendZeit:Ls,strahl:Q.visible,eingemuendet:+Jp.toFixed(2),funke:[Ra.visible,+Ra.material.uniforms.uStark.value.toFixed(3),+Ra.scale.x.toFixed(4)],zufluesse:$t.map(c=>[+Te(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:Q.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:Ot>=se,umweltGedreht:Ta.b.visible?+Ta.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ji[Et.stufe];return{stufe:Et.stufe,von:ji.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Et.bps),wechsel:Et.wechsel,gesperrt:Object.keys(Et.gesperrt).join(",")}},stufe:function(c){return Sf(p(c|0,0,ji.length-1)),ji[Et.stufe]},szene:Ln,oeffne:_p,zu:Kl,klang:Zt,schild:jl,schilder:Na,kamera:Ft,zeiger:function(c,d){gr=c,vr=d,_r=!0,Wh=!0,yp+=.05},setze:function(c,d){if(c===null){Rs=null,Jl();return}Rs=p(+c||0,0,1),mr=Rs,d&&(Ot=Rs,Io=Rs)}},(function(){let d=[],v=[],_=null;try{Ln.traverse(function(A){A.visible||(d.push(A),A.visible=!0),A.frustumCulled&&(v.push(A),A.frustumCulled=!1)}),_=new ai(32,32,{type:Ui}),On.setRenderTarget(_),On.render(Ln,Ft)}catch(A){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",A)}finally{try{On.setRenderTarget(null),_&&_.dispose()}catch{}d.forEach(function(A){A.visible=!1}),v.forEach(function(A){A.frustumCulled=!0})}})(),requestAnimationFrame(bf)})();
