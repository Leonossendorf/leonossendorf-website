/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-o.src.js */
var xm=0,$f=1,_m=2;var Jf=1,ym=2,As=3,ps=0,xi=1,li=2,ms=0,Hr=1,Sr=2,Qf=3,jf=4,tu=5,vr=100,Mm=101,bm=102,Sm=103,wm=104,Em=200,nu=201,Tm=202,Am=203,bc=204,Ha=205,Rm=206,Cm=207,Pm=208,Im=209,Lm=210,Dm=211,Um=212,Fm=213,Nm=214,iu=0,su=1,ru=2,Vr=3,au=4,ou=5,lu=6,cu=7,ed=0,Bm=1,Om=2,Ys=0,uu=1,hu=2,fu=3,du=4,zm=5,pu=6,$a=7;var td=300,$r=301,Jr=302,mu=303,gu=304,hl=306,Sc=1e3,gr=1001,wc=1002,Si=1003,km=1004;var fl=1005;var Zi=1006,vu=1007;var wr=1008;var Rs=1009,nd=1010,id=1011,Ja=1012,xu=1013,Er=1014,ss=1015,Li=1016,_u=1017,yu=1018,Qr=1020,sd=35902,rd=1021,ad=1022,Oi=1023,od=1024,ld=1025,kr=1026,Gr=1027,cd=1028,Mu=1029,ud=1030,bu=1031;var Su=1033,dl=33776,pl=33777,ml=33778,gl=33779,wu=35840,Eu=35841,Tu=35842,Au=35843,Ru=36196,Cu=37492,Pu=37496,Iu=37808,Lu=37809,Du=37810,Uu=37811,Fu=37812,Nu=37813,Bu=37814,Ou=37815,zu=37816,ku=37817,Hu=37818,Vu=37819,Gu=37820,Wu=37821,vl=36492,qu=36494,Xu=36495,hd=36283,Zu=36284,Yu=36285,Ku=36286;var Oo=2300,Ec=2301,Mc=2302,Of=2400,zf=2401,kf=2402;var Hm=3200,Vm=3201;var Gm=0,Wm=1,Ks="",vi="srgb",Wr="srgb-linear",zo="linear",vn="srgb";var zr=7680;var Hf=519,qm=512,Xm=513,Zm=514,fd=515,Ym=516,Km=517,$m=518,Jm=519,Vf=35044,rs=35048;var dd="300 es",Es=2e3,ko=2001,qs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,Tc=180/Math.PI;function Qa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]+"-"+yi[e&255]+yi[e>>8&255]+"-"+yi[e>>16&15|64]+yi[e>>24&255]+"-"+yi[t&63|128]+yi[t>>8&255]+"-"+yi[t>>16&255]+yi[t>>24&255]+yi[n&255]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function Ag(i,e){return(i%e+e)%e}function df(i,e,t){return(1-t)*i+t*e}function Po(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],d=n[2],f=n[5],_=n[8],S=s[0],v=s[3],g=s[6],D=s[1],A=s[4],E=s[7],H=s[2],N=s[5],z=s[8];return r[0]=a*S+o*D+l*H,r[3]=a*v+o*A+l*N,r[6]=a*g+o*E+l*z,r[1]=u*S+h*D+m*H,r[4]=u*v+h*A+m*N,r[7]=u*g+h*E+m*z,r[2]=d*S+f*D+_*H,r[5]=d*v+f*A+_*N,r[8]=d*g+f*E+_*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,d=o*l-h*r,f=u*r-a*l,_=t*m+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new Gt;function pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qm(){let i=Va("canvas");return i.style.display="block",i}var Vp={};function jr(i){i in Vp||(Vp[i]=!0,console.warn(i))}function jm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function e0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function t0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Gp=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vn&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vn&&(s.r=za(s.r),s.g=za(s.g),s.b=za(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ks?zo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:Gp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:n,transfer:vn,toXYZ:Gp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}var an=Rg();function Ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function za(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ta,Ac=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ta===void 0&&(Ta=Va("canvas")),Ta.width=e.width,Ta.height=e.height;let n=Ta.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ta}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ws(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mf(s[a].image)):r.push(mf(s[a]))}else r=mf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function mf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pg=0,wi=class i extends qs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gr,s=gr,r=Zi,a=wr,o=Oi,l=Rs,u=i.DEFAULT_ANISOTROPY,h=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Qa(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sc:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sc:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=td;wi.DEFAULT_ANISOTROPY=1;var _n=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],d=l[1],f=l[5],_=l[9],S=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+S)<.1&&Math.abs(_+v)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(u+1)/2,E=(f+1)/2,H=(g+1)/2,N=(h+d)/4,z=(m+S)/4,Z=(_+v)/4;return A>E&&A>H?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=N/n,r=z/n):E>H?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=N/s,r=Z/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=z/r,s=Z/r),this.set(n,s,r,t),this}let D=Math.sqrt((v-_)*(v-_)+(m-S)*(m-S)+(d-h)*(d-h));return Math.abs(D)<.001&&(D=1),this.x=(v-_)/D,this.y=(m-S)/D,this.z=(d-h)/D,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this.w=tn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this.w=tn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends qs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vo=class extends wi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends wi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=S;return}if(m!==S||l!==d||u!==f||h!==_){let v=1-o,g=l*d+u*f+h*_+m*S,D=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let H=Math.sqrt(A),N=Math.atan2(H,g*D);v=Math.sin(v*N)/H,o=Math.sin(o*N)/H}let E=o*D;if(l=l*v+d*E,u=u*v+f*E,h=h*v+_*E,m=m*v+S*E,v===1-o){let H=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=H,u*=H,h*=H,m*=H}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*m+l*f-u*d,e[t+1]=l*_+h*d+u*m-o*f,e[t+2]=u*_+h*f+o*d-l*m,e[t+3]=h*_-o*m-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"YXZ":this._x=d*h*m+u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"ZXY":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m-d*f*_;break;case"ZYX":this._x=d*h*m-u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m+d*f*_;break;case"YZX":this._x=d*h*m+u*f*_,this._y=u*f*m+d*h*_,this._z=u*h*_-d*f*m,this._w=u*h*m-d*f*_;break;case"XZY":this._x=d*h*m-u*f*_,this._y=u*f*m-d*h*_,this._z=u*h*_+d*f*m,this._w=u*h*m+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=a*m+this._w*d,this._x=n*m+this._x*d,this._y=s*m+this._y*d,this._z=r*m+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new V,qp=new ti,xr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hs):hs.fromBufferAttribute(r,a),hs.applyMatrix4(e.matrixWorld),this.expandByPoint(hs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hs),hs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),Jl.subVectors(this.max,Io),Aa.subVectors(e.a,Io),Ra.subVectors(e.b,Io),Ca.subVectors(e.c,Io),cr.subVectors(Ra,Aa),ur.subVectors(Ca,Ra),Fr.subVectors(Aa,Ca);let t=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-Fr.z,Fr.y,cr.z,0,-cr.x,ur.z,0,-ur.x,Fr.z,0,-Fr.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-Fr.y,Fr.x,0];return!vf(t,Aa,Ra,Ca,Jl)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,Aa,Ra,Ca,Jl))?!1:(Ql.crossVectors(cr,ur),t=[Ql.x,Ql.y,Ql.z],vf(t,Aa,Ra,Ca,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zs=[new V,new V,new V,new V,new V,new V,new V,new V],hs=new V,$l=new xr,Aa=new V,Ra=new V,Ca=new V,cr=new V,ur=new V,Fr=new V,Io=new V,Jl=new V,Ql=new V,Nr=new V;function vf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Nr.fromArray(i,r);let o=s.x*Math.abs(Nr.x)+s.y*Math.abs(Nr.y)+s.z*Math.abs(Nr.z),l=e.dot(Nr),u=t.dot(Nr),h=n.dot(Nr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Ig=new xr,Lo=new V,xf=new V,_r=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(xf)),this.expandByPoint(Lo.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ks=new V,_f=new V,jl=new V,hr=new V,yf=new V,ec=new V,Mf=new V,qr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_f.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(_f);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jl),o=hr.dot(this.direction),l=-hr.dot(jl),u=hr.lengthSq(),h=Math.abs(1-a*a),m,d,f,_;if(h>0)if(m=a*l-o,d=a*o-l,_=r*h,m>=0)if(d>=-_)if(d<=_){let S=1/h;m*=S,d*=S,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+u}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;else d<=-_?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u):d<=_?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+u):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+u);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(_f).addScaledVector(jl,d),f}intersectSphere(e,t){ks.subVectors(e.center,this.origin);let n=ks.dot(this.direction),s=ks.dot(ks)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,n,s,r){yf.subVectors(t,e),ec.subVectors(n,e),Mf.crossVectors(yf,ec);let a=this.direction.dot(Mf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hr.subVectors(this.origin,e);let l=o*this.direction.dot(ec.crossVectors(hr,ec));if(l<0)return null;let u=o*this.direction.dot(yf.cross(hr));if(u<0||l+u>a)return null;let h=-o*hr.dot(Mf);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v)}set(e,t,n,s,r,a,o,l,u,h,m,d,f,_,S,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=d,g[3]=f,g[7]=_,g[11]=S,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Pa.setFromMatrixColumn(e,0).length(),r=1/Pa.setFromMatrixColumn(e,1).length(),a=1/Pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+_*u,t[5]=d-S*u,t[9]=-o*l,t[2]=S-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d+S*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*m,_=u*h,S=u*m;t[0]=d-S*o,t[4]=-a*m,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*m,_=o*h,S=o*m;t[0]=l*h,t[4]=_*u-f,t[8]=d*u+S,t[1]=l*m,t[5]=S*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=S-d*m,t[8]=_*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+_,t[10]=d-S*m}else if(e.order==="XZY"){let d=a*l,f=a*u,_=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=d*m+S,t[5]=a*h,t[9]=f*m-_,t[2]=_*m-f,t[6]=o*h,t[10]=S*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,n){let s=this.elements;return qi.subVectors(e,t),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),fr.crossVectors(n,qi),fr.lengthSq()===0&&(Math.abs(n.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),fr.crossVectors(n,qi)),fr.normalize(),tc.crossVectors(qi,fr),s[0]=fr.x,s[4]=tc.x,s[8]=qi.x,s[1]=fr.y,s[5]=tc.y,s[9]=qi.y,s[2]=fr.z,s[6]=tc.z,s[10]=qi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],d=n[9],f=n[13],_=n[2],S=n[6],v=n[10],g=n[14],D=n[3],A=n[7],E=n[11],H=n[15],N=s[0],z=s[4],Z=s[8],R=s[12],w=s[1],P=s[5],de=s[9],ie=s[13],se=s[2],_e=s[6],X=s[10],Pe=s[14],ee=s[3],Oe=s[7],ze=s[11],at=s[15];return r[0]=a*N+o*w+l*se+u*ee,r[4]=a*z+o*P+l*_e+u*Oe,r[8]=a*Z+o*de+l*X+u*ze,r[12]=a*R+o*ie+l*Pe+u*at,r[1]=h*N+m*w+d*se+f*ee,r[5]=h*z+m*P+d*_e+f*Oe,r[9]=h*Z+m*de+d*X+f*ze,r[13]=h*R+m*ie+d*Pe+f*at,r[2]=_*N+S*w+v*se+g*ee,r[6]=_*z+S*P+v*_e+g*Oe,r[10]=_*Z+S*de+v*X+g*ze,r[14]=_*R+S*ie+v*Pe+g*at,r[3]=D*N+A*w+E*se+H*ee,r[7]=D*z+A*P+E*_e+H*Oe,r[11]=D*Z+A*de+E*X+H*ze,r[15]=D*R+A*ie+E*Pe+H*at,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],d=e[10],f=e[14],_=e[3],S=e[7],v=e[11],g=e[15];return _*(+r*l*m-s*u*m-r*o*d+n*u*d+s*o*f-n*l*f)+S*(+t*l*f-t*u*d+r*a*d-s*a*f+s*u*h-r*l*h)+v*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*d+s*a*m-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],d=e[10],f=e[11],_=e[12],S=e[13],v=e[14],g=e[15],D=m*v*u-S*d*u+S*l*f-o*v*f-m*l*g+o*d*g,A=_*d*u-h*v*u-_*l*f+a*v*f+h*l*g-a*d*g,E=h*S*u-_*m*u+_*o*f-a*S*f-h*o*g+a*m*g,H=_*m*l-h*S*l-_*o*d+a*S*d+h*o*v-a*m*v,N=t*D+n*A+s*E+r*H;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return e[0]=D*z,e[1]=(S*d*r-m*v*r-S*s*f+n*v*f+m*s*g-n*d*g)*z,e[2]=(o*v*r-S*l*r+S*s*u-n*v*u-o*s*g+n*l*g)*z,e[3]=(m*l*r-o*d*r-m*s*u+n*d*u+o*s*f-n*l*f)*z,e[4]=A*z,e[5]=(h*v*r-_*d*r+_*s*f-t*v*f-h*s*g+t*d*g)*z,e[6]=(_*l*r-a*v*r-_*s*u+t*v*u+a*s*g-t*l*g)*z,e[7]=(a*d*r-h*l*r+h*s*u-t*d*u-a*s*f+t*l*f)*z,e[8]=E*z,e[9]=(_*m*r-h*S*r-_*n*f+t*S*f+h*n*g-t*m*g)*z,e[10]=(a*S*r-_*o*r+_*n*u-t*S*u-a*n*g+t*o*g)*z,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*z,e[12]=H*z,e[13]=(h*S*s-_*m*s+_*n*d-t*S*d-h*n*v+t*m*v)*z,e[14]=(_*o*s-a*S*s-_*n*l+t*S*l+a*n*v-t*o*v)*z,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*d+t*o*d)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,d=r*u,f=r*h,_=r*m,S=a*h,v=a*m,g=o*m,D=l*u,A=l*h,E=l*m,H=n.x,N=n.y,z=n.z;return s[0]=(1-(S+g))*H,s[1]=(f+E)*H,s[2]=(_-A)*H,s[3]=0,s[4]=(f-E)*N,s[5]=(1-(d+g))*N,s[6]=(v+D)*N,s[7]=0,s[8]=(_+A)*z,s[9]=(v-D)*z,s[10]=(1-(d+S))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Pa.set(s[0],s[1],s[2]).length(),a=Pa.set(s[4],s[5],s[6]).length(),o=Pa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fs.copy(this);let u=1/r,h=1/a,m=1/o;return fs.elements[0]*=u,fs.elements[1]*=u,fs.elements[2]*=u,fs.elements[4]*=h,fs.elements[5]*=h,fs.elements[6]*=h,fs.elements[8]*=m,fs.elements[9]*=m,fs.elements[10]*=m,t.setFromRotationMatrix(fs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Es){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s),f,_;if(o===Es)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ko)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Es){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),d=(t+e)*u,f=(n+s)*h,_,S;if(o===Es)_=(a+r)*m,S=-2*m;else if(o===ko)_=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pa=new V,fs=new zn,Lg=new V(0,0,0),Dg=new V(1,1,1),fr=new V,tc=new V,qi=new V,Xp=new zn,Zp=new ti,ns=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Yp=new V,Ia=new ti,Hs=new zn,nc=new V,Do=new V,Fg=new V,Ng=new ti,Kp=new V(1,0,0),$p=new V(0,1,0),Jp=new V(0,0,1),Qp={type:"added"},Bg={type:"removed"},La={type:"childadded",child:null},bf={type:"childremoved",child:null},Ni=class i extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new ns,n=new ti,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zn},normalMatrix:{value:new Gt}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.premultiply(Ia),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(Jp,e)}translateOnAxis(e,t){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(Jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(Do,nc,this.up):Hs.lookAt(nc,Do,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Ia.setFromRotationMatrix(Hs),this.quaternion.premultiply(Ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qp),La.child=e,this.dispatchEvent(La),La.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qp),La.child=e,this.dispatchEvent(La),La.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ni.DEFAULT_UP=new V(0,1,0);Ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ds=new V,Vs=new V,Sf=new V,Gs=new V,Da=new V,Ua=new V,jp=new V,wf=new V,Ef=new V,Tf=new V,Af=new _n,Rf=new _n,Cf=new _n,mr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ds.subVectors(e,t),s.cross(ds);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ds.subVectors(s,t),Vs.subVectors(n,t),Sf.subVectors(e,t);let a=ds.dot(ds),o=ds.dot(Vs),l=ds.dot(Sf),u=Vs.dot(Vs),h=Vs.dot(Sf),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(u*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gs)===null?!1:Gs.x>=0&&Gs.y>=0&&Gs.x+Gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gs.x),l.addScaledVector(a,Gs.y),l.addScaledVector(o,Gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Af.setScalar(0),Rf.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,n),Cf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Af,r.x),a.addScaledVector(Rf,r.y),a.addScaledVector(Cf,r.z),a}static isFrontFacing(e,t,n,s){return ds.subVectors(n,t),Vs.subVectors(e,t),ds.cross(Vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ds.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),ds.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Da.subVectors(s,n),Ua.subVectors(r,n),wf.subVectors(e,n);let l=Da.dot(wf),u=Ua.dot(wf);if(l<=0&&u<=0)return t.copy(n);Ef.subVectors(e,s);let h=Da.dot(Ef),m=Ua.dot(Ef);if(h>=0&&m<=h)return t.copy(s);let d=l*m-h*u;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Da,a);Tf.subVectors(e,r);let f=Da.dot(Tf),_=Ua.dot(Tf);if(_>=0&&f<=_)return t.copy(r);let S=f*u-l*_;if(S<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(Ua,o);let v=h*_-f*m;if(v<=0&&m-h>=0&&f-_>=0)return jp.subVectors(r,s),o=(m-h)/(m-h+(f-_)),t.copy(s).addScaledVector(jp,o);let g=1/(v+S+d);return a=S*g,o=d*g,t.copy(n).addScaledVector(Da,a).addScaledVector(Ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Pf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var zt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=an.workingColorSpace){if(e=Ag(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pf(a,r,e+1/3),this.g=Pf(a,r,e),this.b=Pf(a,r,e-1/3)}return an.toWorkingColorSpace(this,s),this}setStyle(e,t=vi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let n=n0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return an.fromWorkingColorSpace(Mi.copy(this),e),Math.round(tn(Mi.r*255,0,255))*65536+Math.round(tn(Mi.g*255,0,255))*256+Math.round(tn(Mi.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.fromWorkingColorSpace(Mi.copy(this),t);let n=Mi.r,s=Mi.g,r=Mi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=an.workingColorSpace){return an.fromWorkingColorSpace(Mi.copy(this),t),e.r=Mi.r,e.g=Mi.g,e.b=Mi.b,e}getStyle(e=vi){an.fromWorkingColorSpace(Mi.copy(this),e);let t=Mi.r,n=Mi.g,s=Mi.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(ic);let n=df(dr.h,ic.h,t),s=df(dr.s,ic.s,t),r=df(dr.l,ic.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new zt;zt.NAMES=n0;var Og=0,Xs=class extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Qa(),this.name="",this.type="Material",this.blending=Hr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ha,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xr=class extends Xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ei=new V,sc=new Le,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Po(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Po(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Po(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Po(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Fi(t,this.array),n=Fi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Fi(t,this.array),n=Fi(n,this.array),s=Fi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Fi(t,this.array),n=Fi(n,this.array),s=Fi(s,this.array),r=Fi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vf&&(e.usage=this.usage),e}};var Go=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var In=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=0,es=new zn,If=new Ni,Fa=new V,Xi=new xr,Uo=new xr,gi=new V,Tn=class i extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?Wo:Go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return es.makeRotationFromQuaternion(e),this.applyMatrix4(es),this}rotateX(e){return es.makeRotationX(e),this.applyMatrix4(es),this}rotateY(e){return es.makeRotationY(e),this.applyMatrix4(es),this}rotateZ(e){return es.makeRotationZ(e),this.applyMatrix4(es),this}translate(e,t,n){return es.makeTranslation(e,t,n),this.applyMatrix4(es),this}scale(e,t,n){return es.makeScale(e,t,n),this.applyMatrix4(es),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new In(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(gi.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(gi),gi.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(gi)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Uo.setFromBufferAttribute(o),this.morphTargetsRelative?(gi.addVectors(Xi.min,Uo.min),Xi.expandByPoint(gi),gi.addVectors(Xi.max,Uo.max),Xi.expandByPoint(gi)):(Xi.expandByPoint(Uo.min),Xi.expandByPoint(Uo.max))}Xi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)gi.fromBufferAttribute(o,u),l&&(Fa.fromBufferAttribute(e,u),gi.add(Fa)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Z=0;Z<n.count;Z++)o[Z]=new V,l[Z]=new V;let u=new V,h=new V,m=new V,d=new Le,f=new Le,_=new Le,S=new V,v=new V;function g(Z,R,w){u.fromBufferAttribute(n,Z),h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,w),d.fromBufferAttribute(r,Z),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(m,-f.y).multiplyScalar(P),v.copy(m).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[Z].add(S),o[R].add(S),o[w].add(S),l[Z].add(v),l[R].add(v),l[w].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let Z=0,R=D.length;Z<R;++Z){let w=D[Z],P=w.start,de=w.count;for(let ie=P,se=P+de;ie<se;ie+=3)g(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}let A=new V,E=new V,H=new V,N=new V;function z(Z){H.fromBufferAttribute(s,Z),N.copy(H);let R=o[Z];A.copy(R),A.sub(H.multiplyScalar(H.dot(R))).normalize(),E.crossVectors(N,R);let P=E.dot(l[Z])<0?-1:1;a.setXYZW(Z,A.x,A.y,A.z,P)}for(let Z=0,R=D.length;Z<R;++Z){let w=D[Z],P=w.start,de=w.count;for(let ie=P,se=P+de;ie<se;ie+=3)z(e.getX(ie+0)),z(e.getX(ie+1)),z(e.getX(ie+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,u=new V,h=new V,m=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),S=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,d=new u.constructor(l.length*h),f=0,_=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)d[_++]=u[f++]}return new bt(d,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let d=u[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,d=u.length;m<d;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},em=new zn,Br=new qr,rc=new _r,tm=new V,ac=new V,oc=new V,lc=new V,Lf=new V,cc=new V,nm=new V,uc=new V,fn=class extends Ni{constructor(e=new Tn,t=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){cc.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Lf.fromBufferAttribute(m,e),a?cc.addScaledVector(Lf,h):cc.addScaledVector(Lf.sub(t),h))}t.add(cc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),Br.copy(e.ray).recast(e.near),!(rc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(rc,tm)===null||Br.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(r).invert(),Br.copy(e.ray).applyMatrix4(em),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),A=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=D,H=A;E<H;E+=3){let N=o.getX(E),z=o.getX(E+1),Z=o.getX(E+2);s=hc(this,g,e,n,u,h,m,N,z,Z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let D=o.getX(v),A=o.getX(v+1),E=o.getX(v+2);s=hc(this,a,e,n,u,h,m,D,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let v=d[_],g=a[v.materialIndex],D=Math.max(v.start,f.start),A=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let E=D,H=A;E<H;E+=3){let N=E,z=E+1,Z=E+2;s=hc(this,g,e,n,u,h,m,N,z,Z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let v=_,g=S;v<g;v+=3){let D=v,A=v+1,E=v+2;s=hc(this,a,e,n,u,h,m,D,A,E),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function kg(i,e,t,n,s,r,a,o){let l;if(e.side===xi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;uc.copy(o),uc.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(uc);return u<t.near||u>t.far?null:{distance:u,point:uc.clone(),object:i}}function hc(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,ac),i.getVertexPosition(l,oc),i.getVertexPosition(u,lc);let h=kg(i,e,t,n,ac,oc,lc,nm);if(h){let m=new V;mr.getBarycoord(nm,ac,oc,lc,m),s&&(h.uv=mr.getInterpolatedAttribute(s,o,l,u,m,new Le)),r&&(h.uv1=mr.getInterpolatedAttribute(r,o,l,u,m,new Le)),a&&(h.normal=mr.getInterpolatedAttribute(a,o,l,u,m,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new V,materialIndex:0};mr.getNormal(ac,oc,lc,d.normal),h.face=d,h.barycoord=m}return h}var Wa=class i extends Tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new In(u,3)),this.setAttribute("normal",new In(h,3)),this.setAttribute("uv",new In(m,2));function _(S,v,g,D,A,E,H,N,z,Z,R){let w=E/z,P=H/Z,de=E/2,ie=H/2,se=N/2,_e=z+1,X=Z+1,Pe=0,ee=0,Oe=new V;for(let ze=0;ze<X;ze++){let at=ze*P-ie;for(let Nt=0;Nt<_e;Nt++){let ln=Nt*w-de;Oe[S]=ln*D,Oe[v]=at*A,Oe[g]=se,u.push(Oe.x,Oe.y,Oe.z),Oe[S]=0,Oe[v]=0,Oe[g]=N>0?1:-1,h.push(Oe.x,Oe.y,Oe.z),m.push(Nt/z),m.push(1-ze/Z),Pe+=1}}for(let ze=0;ze<Z;ze++)for(let at=0;at<z;at++){let Nt=d+at+_e*ze,ln=d+at+_e*(ze+1),pe=d+(at+1)+_e*(ze+1),Ue=d+(at+1)+_e*ze;l.push(Nt,ln,Ue),l.push(ln,pe,Ue),ee+=6}o.addGroup(f,ee,R),f+=ee,d+=Pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ea(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ei(i){let e={};for(let t=0;t<i.length;t++){let n=ea(i[t]);for(let s in n)e[s]=n[s]}return e}function Hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:an.workingColorSpace}var $s={clone:ea,merge:Ei},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qo=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=Es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pr=new V,im=new Le,sm=new Le,bi=class extends qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,t){return this.getViewBounds(e,im,sm),t.subVectors(sm,im)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ff*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Na=-90,Ba=1,Pc=class extends Ni{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bi(Na,Ba,e,t);s.layers=this.layers,this.add(s);let r=new bi(Na,Ba,e,t);r.layers=this.layers,this.add(r);let a=new bi(Na,Ba,e,t);a.layers=this.layers,this.add(a);let o=new bi(Na,Ba,e,t);o.layers=this.layers,this.add(o);let l=new bi(Na,Ba,e,t);l.layers=this.layers,this.add(l);let u=new bi(Na,Ba,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===Es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Xo=class extends wi{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:$r,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wa(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xi,blending:ms});r.uniforms.tEquirect.value=t;let a=new fn(s,r),o=t.minFilter;return t.minFilter===wr&&(t.minFilter=Zi),new Pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Zo=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qa=class extends wi{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Si,h=Si,m,d){super(null,a,o,l,u,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Df=new V,Wg=new V,qg=new Gt,ts=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Df.subVectors(n,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Df),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qg.getNormalMatrix(e),s=this.coplanarPoint(Df).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new _r,fc=new V,Yo=class{constructor(e=new ts,t=new ts,n=new ts,s=new ts,r=new ts,a=new ts){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Es){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],d=s[7],f=s[8],_=s[9],S=s[10],v=s[11],g=s[12],D=s[13],A=s[14],E=s[15];if(n[0].setComponents(l-r,d-u,v-f,E-g).normalize(),n[1].setComponents(l+r,d+u,v+f,E+g).normalize(),n[2].setComponents(l+a,d+h,v+_,E+D).normalize(),n[3].setComponents(l-a,d-h,v-_,E-D).normalize(),n[4].setComponents(l-o,d-m,v-S,E-A).normalize(),t===Es)n[5].setComponents(l+o,d+m,v+S,E+A).normalize();else if(t===ko)n[5].setComponents(o,m,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fc.x=s.normal.x>0?e.max.x:e.min.x,fc.y=s.normal.y>0?e.max.y:e.min.y,fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lc=class extends Xs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dc=new V,Uc=new V,rm=new zn,Fo=new qr,dc=new _r,Uf=new V,am=new V,Fc=class extends Ni{constructor(e=new Tn,t=new Lc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Dc.fromBufferAttribute(t,s-1),Uc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dc.distanceTo(Uc);e.setAttribute("lineDistance",new In(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;rm.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=h.getX(S),D=h.getX(S+1),A=pc(this,e,Fo,l,g,D);A&&t.push(A)}if(this.isLineLoop){let S=h.getX(_-1),v=h.getX(f),g=pc(this,e,Fo,l,S,v);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=f,v=_-1;S<v;S+=u){let g=pc(this,e,Fo,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=pc(this,e,Fo,l,_-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Dc.fromBufferAttribute(a,s),Uc.fromBufferAttribute(a,r),t.distanceSqToSegment(Dc,Uc,Uf,am)>n)return;Uf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uf);if(!(l<e.near||l>e.far))return{distance:l,point:am.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var om=new V,lm=new V,Zs=class extends Fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)om.fromBufferAttribute(t,s),lm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+om.distanceTo(lm);e.setAttribute("lineDistance",new In(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nc=class extends Xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cm=new zn,Gf=new qr,mc=new _r,gc=new V,yr=class extends Ni{constructor(e=new Tn,t=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;cm.copy(s).invert(),Gf.copy(e.ray).applyMatrix4(cm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,S=f;_<S;_++){let v=u.getX(_);gc.fromBufferAttribute(m,v),um(gc,v,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let _=d,S=f;_<S;_++)gc.fromBufferAttribute(m,_),um(gc,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function um(i,e,t,n,s,r,a){let o=Gf.distanceSqToPoint(i);if(o<t){let l=new V;Gf.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ts=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ko=class extends wi{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Zi,this.magFilter=r!==void 0?r:Zi,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var $o=class extends wi{constructor(e,t,n,s,r,a,o,l,u,h=kr){if(h!==kr&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===kr&&(n=Er),n===void 0&&h===Gr&&(n=Qr),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Si,this.minFilter=l!==void 0?l:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,s=[],r=[],a=[],o=new V,l=new zn;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),d<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(tn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends Yi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*h-f*m+this.aX,u=d*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Xa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let d=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vc=new V,Ff=new gd,Nf=new gd,Bf=new gd,Oc=class extends Yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(vc.subVectors(s[0],s[1]).add(s[0]),u=vc);let m=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),Ff.initNonuniformCatmullRom(u.x,m.x,d.x,h.x,_,S,v),Nf.initNonuniformCatmullRom(u.y,m.y,d.y,h.y,_,S,v),Bf.initNonuniformCatmullRom(u.z,m.z,d.z,h.z,_,S,v)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(u.x,m.x,d.x,h.x,this.tension),Nf.initCatmullRom(u.y,m.y,d.y,h.y,this.tension),Bf.initCatmullRom(u.z,m.z,d.z,h.z,this.tension));return n.set(Ff.calc(l),Nf.calc(l),Bf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Xg(i,e){let t=1-i;return t*t*e}function Zg(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function No(i,e,t,n){return Xg(i,e)+Zg(i,t)+Yg(i,n)}function Kg(i,e){let t=1-i;return t*t*t*e}function $g(i,e){let t=1-i;return 3*t*t*i*e}function Jg(i,e){return 3*(1-i)*i*i*e}function Qg(i,e){return i*i*i*e}function Bo(i,e,t,n,s){return Kg(i,e)+$g(i,t)+Jg(i,n)+Qg(i,s)}var Jo=class extends Yi{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bo(e,s.x,r.x,a.x,o.x),Bo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends Yi{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bo(e,s.x,r.x,a.x,o.x),Bo(e,s.y,r.y,a.y,o.y),Bo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Yi{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Yi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Yi{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Yi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y),No(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(hm(o,l.x,u.x,h.x,m.x),hm(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Wf=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:Oc,CubicBezierCurve:Jo,CubicBezierCurve3:zc,EllipseCurve:Xa,LineCurve:Qo,LineCurve3:kc,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Hc,SplineCurve:el}),Vc=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wf[s.type]().fromJSON(s))}return this}},tl=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qo(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new jo(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Jo(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new el(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Xa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Za=class extends tl{constructor(e){super(e),this.uuid=Qa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new tl().fromJSON(s))}return this}},jg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=i0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,d,f;if(n&&(r=sv(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let _=t;_<s;_+=t)m=i[_],d=i[_+1],m<o&&(o=m),d<l&&(l=d),m>u&&(u=m),d>h&&(h=d);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return nl(r,a,t,o,l,f,0),a}};function i0(i,e,t,n,s){let r,a;if(s===mv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=fm(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=fm(r,i[r],i[r+1],a);return a&&$u(a,a.next)&&(sl(a),a=a.next),a}function Zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($u(t,t.next)||Vn(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cv(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?tv(i,n,s,r):ev(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),sl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=nv(Zr(i),e,t),nl(i,e,t,n,s,r,2)):a===2&&iv(i,e,t,n,s,r):nl(Zr(i),e,t,n,s,r,1);break}}}function ev(i){let e=i.prev,t=i,n=i.next;if(Vn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=m&&_.y<=f&&Oa(s,o,r,l,a,u,_.x,_.y)&&Vn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function tv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vn(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,_=h<m?h<d?h:d:m<d?m:d,S=o>l?o>u?o:u:l>u?l:u,v=h>m?h>d?h:d:m>d?m:d,g=qf(f,_,e,t,n),D=qf(S,v,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=g&&E&&E.z<=D;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Oa(o,h,l,m,u,d,A.x,A.y)&&Vn(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=f&&E.x<=S&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&Oa(o,h,l,m,u,d,E.x,E.y)&&Vn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=S&&A.y>=_&&A.y<=v&&A!==s&&A!==a&&Oa(o,h,l,m,u,d,A.x,A.y)&&Vn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=D;){if(E.x>=f&&E.x<=S&&E.y>=_&&E.y<=v&&E!==s&&E!==a&&Oa(o,h,l,m,u,d,E.x,E.y)&&Vn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function nv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$u(s,r)&&s0(s,n,n.next,r)&&il(s,r)&&il(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),sl(n),sl(n.next),n=i=r),n=n.next}while(n!==i);return Zr(n)}function iv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fv(a,o)){let l=r0(a,o);a=Zr(a,a.next),l=Zr(l,l.next),nl(a,e,t,n,s,r,0),nl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sv(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=i0(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(hv(u));for(s.sort(rv),r=0;r<s.length;r++)t=av(s[r],t);return t}function rv(i,e){return i.x-e.x}function av(i,e){let t=ov(i,e);if(!t)return e;let n=r0(t,i);return Zr(n,n.next),Zr(t,t.next)}function ov(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Oa(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),il(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&lv(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function lv(i,e){return Vn(i.prev,i,e.prev)<0&&Vn(e.next,i,i.next)<0}function cv(i,e,t,n){let s=i;do s.z===0&&(s.z=qf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,uv(s)}function uv(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function qf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Oa(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dv(i,e)&&(il(i,e)&&il(e,i)&&pv(i,e)&&(Vn(i.prev,i,e.prev)||Vn(i,e.prev,e))||$u(i,e)&&Vn(i.prev,i,i.next)>0&&Vn(e.prev,e,e.next)>0)}function Vn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $u(i,e){return i.x===e.x&&i.y===e.y}function s0(i,e,t,n){let s=_c(Vn(i,e,t)),r=_c(Vn(i,e,n)),a=_c(Vn(t,n,i)),o=_c(Vn(t,n,e));return!!(s!==r&&a!==o||s===0&&xc(i,t,e)||r===0&&xc(i,n,e)||a===0&&xc(t,i,n)||o===0&&xc(t,e,n))}function xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _c(i){return i>0?1:i<0?-1:0}function dv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function il(i,e){return Vn(i.prev,i,i.next)<0?Vn(i,e,i.next)>=0&&Vn(i,i.prev,e)>=0:Vn(i,e,i.prev)<0||Vn(i,i.next,e)<0}function pv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function r0(i,e){let t=new Xf(i.i,i.x,i.y),n=new Xf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fm(i,e,t,n){let s=new Xf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ka=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dm(e),pm(n,e);let a=e.length;t.forEach(dm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,pm(n,t[l]);let o=jg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rl=class i extends Tn{constructor(e=new Za([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new In(s,3)),this.setAttribute("uv",new In(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,D=t.UVGenerator!==void 0?t.UVGenerator:gv,A,E=!1,H,N,z,Z;g&&(A=g.getSpacedPoints(h),E=!0,d=!1,H=g.computeFrenetFrames(h,!1),N=new V,z=new V,Z=new V),d||(v=0,f=0,_=0,S=0);let R=o.extractPoints(u),w=R.shape,P=R.holes;if(!ka.isClockWise(w)){w=w.reverse();for(let Me=0,Ae=P.length;Me<Ae;Me++){let I=P[Me];ka.isClockWise(I)&&(P[Me]=I.reverse())}}let ie=ka.triangulateShape(w,P),se=w;for(let Me=0,Ae=P.length;Me<Ae;Me++){let I=P[Me];w=w.concat(I)}function _e(Me,Ae,I){return Ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(Ae,I)}let X=w.length,Pe=ie.length;function ee(Me,Ae,I){let pt,Ee,He,De=Me.x-Ae.x,wt=Me.y-Ae.y,$e=I.x-Me.x,T=I.y-Me.y,M=De*De+wt*wt,Y=De*T-wt*$e;if(Math.abs(Y)>Number.EPSILON){let ce=Math.sqrt(M),Se=Math.sqrt($e*$e+T*T),ue=Ae.x-wt/ce,ut=Ae.y+De/ce,Be=I.x-T/Se,it=I.y+$e/Se,Zt=((Be-ue)*T-(it-ut)*$e)/(De*T-wt*$e);pt=ue+De*Zt-Me.x,Ee=ut+wt*Zt-Me.y;let we=pt*pt+Ee*Ee;if(we<=2)return new Le(pt,Ee);He=Math.sqrt(we/2)}else{let ce=!1;De>Number.EPSILON?$e>Number.EPSILON&&(ce=!0):De<-Number.EPSILON?$e<-Number.EPSILON&&(ce=!0):Math.sign(wt)===Math.sign(T)&&(ce=!0),ce?(pt=-wt,Ee=De,He=Math.sqrt(M)):(pt=De,Ee=wt,He=Math.sqrt(M/2))}return new Le(pt/He,Ee/He)}let Oe=[];for(let Me=0,Ae=se.length,I=Ae-1,pt=Me+1;Me<Ae;Me++,I++,pt++)I===Ae&&(I=0),pt===Ae&&(pt=0),Oe[Me]=ee(se[Me],se[I],se[pt]);let ze=[],at,Nt=Oe.concat();for(let Me=0,Ae=P.length;Me<Ae;Me++){let I=P[Me];at=[];for(let pt=0,Ee=I.length,He=Ee-1,De=pt+1;pt<Ee;pt++,He++,De++)He===Ee&&(He=0),De===Ee&&(De=0),at[pt]=ee(I[pt],I[He],I[De]);ze.push(at),Nt=Nt.concat(at)}for(let Me=0;Me<v;Me++){let Ae=Me/v,I=f*Math.cos(Ae*Math.PI/2),pt=_*Math.sin(Ae*Math.PI/2)+S;for(let Ee=0,He=se.length;Ee<He;Ee++){let De=_e(se[Ee],Oe[Ee],pt);Te(De.x,De.y,-I)}for(let Ee=0,He=P.length;Ee<He;Ee++){let De=P[Ee];at=ze[Ee];for(let wt=0,$e=De.length;wt<$e;wt++){let T=_e(De[wt],at[wt],pt);Te(T.x,T.y,-I)}}}let ln=_+S;for(let Me=0;Me<X;Me++){let Ae=d?_e(w[Me],Nt[Me],ln):w[Me];E?(z.copy(H.normals[0]).multiplyScalar(Ae.x),N.copy(H.binormals[0]).multiplyScalar(Ae.y),Z.copy(A[0]).add(z).add(N),Te(Z.x,Z.y,Z.z)):Te(Ae.x,Ae.y,0)}for(let Me=1;Me<=h;Me++)for(let Ae=0;Ae<X;Ae++){let I=d?_e(w[Ae],Nt[Ae],ln):w[Ae];E?(z.copy(H.normals[Me]).multiplyScalar(I.x),N.copy(H.binormals[Me]).multiplyScalar(I.y),Z.copy(A[Me]).add(z).add(N),Te(Z.x,Z.y,Z.z)):Te(I.x,I.y,m/h*Me)}for(let Me=v-1;Me>=0;Me--){let Ae=Me/v,I=f*Math.cos(Ae*Math.PI/2),pt=_*Math.sin(Ae*Math.PI/2)+S;for(let Ee=0,He=se.length;Ee<He;Ee++){let De=_e(se[Ee],Oe[Ee],pt);Te(De.x,De.y,m+I)}for(let Ee=0,He=P.length;Ee<He;Ee++){let De=P[Ee];at=ze[Ee];for(let wt=0,$e=De.length;wt<$e;wt++){let T=_e(De[wt],at[wt],pt);E?Te(T.x,T.y+A[h-1].y,A[h-1].x+I):Te(T.x,T.y,m+I)}}}pe(),Ue();function pe(){let Me=s.length/3;if(d){let Ae=0,I=X*Ae;for(let pt=0;pt<Pe;pt++){let Ee=ie[pt];st(Ee[2]+I,Ee[1]+I,Ee[0]+I)}Ae=h+v*2,I=X*Ae;for(let pt=0;pt<Pe;pt++){let Ee=ie[pt];st(Ee[0]+I,Ee[1]+I,Ee[2]+I)}}else{for(let Ae=0;Ae<Pe;Ae++){let I=ie[Ae];st(I[2],I[1],I[0])}for(let Ae=0;Ae<Pe;Ae++){let I=ie[Ae];st(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(Me,s.length/3-Me,0)}function Ue(){let Me=s.length/3,Ae=0;ft(se,Ae),Ae+=se.length;for(let I=0,pt=P.length;I<pt;I++){let Ee=P[I];ft(Ee,Ae),Ae+=Ee.length}n.addGroup(Me,s.length/3-Me,1)}function ft(Me,Ae){let I=Me.length;for(;--I>=0;){let pt=I,Ee=I-1;Ee<0&&(Ee=Me.length-1);for(let He=0,De=h+v*2;He<De;He++){let wt=X*He,$e=X*(He+1),T=Ae+pt+wt,M=Ae+Ee+wt,Y=Ae+Ee+$e,ce=Ae+pt+$e;dt(T,M,Y,ce)}}}function Te(Me,Ae,I){l.push(Me),l.push(Ae),l.push(I)}function st(Me,Ae,I){St(Me),St(Ae),St(I);let pt=s.length/3,Ee=D.generateTopUV(n,s,pt-3,pt-2,pt-1);At(Ee[0]),At(Ee[1]),At(Ee[2])}function dt(Me,Ae,I,pt){St(Me),St(Ae),St(pt),St(Ae),St(I),St(pt);let Ee=s.length/3,He=D.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);At(He[0]),At(He[1]),At(He[3]),At(He[1]),At(He[2]),At(He[3])}function St(Me){s.push(l[Me*3+0]),s.push(l[Me*3+1]),s.push(l[Me*3+2])}function At(Me){r.push(Me.x),r.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wf[s.type]().fromJSON(s)),new i(n,e.options)}},gv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Le(r,a),new Le(o,l),new Le(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],S=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Le(a,1-l),new Le(u,1-m),new Le(d,1-_),new Le(S,1-g)]:[new Le(o,1-l),new Le(h,1-m),new Le(f,1-_),new Le(v,1-g)]}};function vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bi=class i extends Tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,d=t/l,f=[],_=[],S=[],v=[];for(let g=0;g<h;g++){let D=g*d-a;for(let A=0;A<u;A++){let E=A*m-r;_.push(E,-D,0),S.push(0,0,1),v.push(A/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let D=0;D<o;D++){let A=D+u*g,E=D+u*(g+1),H=D+1+u*(g+1),N=D+1+u*g;f.push(A,E,N),f.push(E,H,N)}this.setIndex(f),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(S,3)),this.setAttribute("uv",new In(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var al=class i extends Tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new V,d=new V,f=[],_=[],S=[],v=[];for(let g=0;g<=n;g++){let D=[],A=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let H=0;H<=t;H++){let N=H/t;m.x=-e*Math.cos(s+N*r)*Math.sin(a+A*o),m.y=e*Math.cos(a+A*o),m.z=e*Math.sin(s+N*r)*Math.sin(a+A*o),_.push(m.x,m.y,m.z),d.copy(m).normalize(),S.push(d.x,d.y,d.z),v.push(N+E,1-A),D.push(u++)}h.push(D)}for(let g=0;g<n;g++)for(let D=0;D<t;D++){let A=h[g][D+1],E=h[g][D],H=h[g+1][D],N=h[g+1][D+1];(g!==0||a>0)&&f.push(A,E,N),(g!==n-1||l<Math.PI)&&f.push(E,H,N)}this.setIndex(f),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(S,3)),this.setAttribute("uv",new In(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ol=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gc=class extends Xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends Yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zf:r=e,o=2*t-n;break;case kf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:a=e,l=2*n-t;break;case kf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),S=_*_,v=S*_,g=-d*v+2*d*S-d*_,D=(1+d)*v+(-1.5-2*d)*S+(-.5+d)*_+1,A=(-1-f)*v+(1.5+f)*S+.5*_,E=f*v-f*S;for(let H=0;H!==o;++H)r[H]=g*a[h+H]+D*a[u+H]+A*a[l+H]+E*a[m+H];return r}},Xc=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*m+a[l+d]*h;return r}},Zc=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},is=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Ec:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xv(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let _=0;_!==n;++_){let S=t[m+_];if(S!==t[d+_]||S!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};is.prototype.TimeBufferType=Float32Array;is.prototype.ValueBufferType=Float32Array;is.prototype.DefaultInterpolation=Ec;var Mr=class extends is{constructor(e,t,n){super(e,t,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Oo;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends is{};Yc.prototype.ValueTypeName="color";var Kc=class extends is{};Kc.prototype.ValueTypeName="number";var $c=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)ti.slerpFlat(r,0,a,u-o,a,u,l);return r}},ll=class extends is{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends is{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Oo;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends is{};Jc.prototype.ValueTypeName="vector";var Zf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=u.length;m<d;m+=2){let f=u[m],_=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},a0=new Qc,Ya=class{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var jc=class extends Ya{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zf.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Va("img");function l(){h(),Zf.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var cl=class extends Ya{constructor(e){super(e)}load(e,t,n,s){let r=new wi,a=new jc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ka=class extends qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var eu=class extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=mm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function mm(){return performance.now()}var vd="\\[\\]\\.:\\/",_v=new RegExp("["+vd+"]","g"),xd="[^"+vd+"]",yv="[^"+vd.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",xd),bv=/(WCOD+)?/.source.replace("WCOD",yv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Ev=new RegExp("^"+Mv+bv+Sv+wv+"$"),Tv=["material","materials","bones","map"],Yf=class{constructor(e,t,n){let s=n||Pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(e){let t=Ev.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pn.Composite=Yf;Pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pn.prototype.GetterByBindingType=[Pn.prototype._getValue_direct,Pn.prototype._getValue_array,Pn.prototype._getValue_arrayElement,Pn.prototype._getValue_toArray];Pn.prototype.SetterByBindingTypeAndVersioning=[[Pn.prototype._setValue_direct,Pn.prototype._setValue_direct_setNeedsUpdate,Pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_array,Pn.prototype._setValue_array_setNeedsUpdate,Pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_arrayElement,Pn.prototype._setValue_arrayElement_setNeedsUpdate,Pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_fromArray,Pn.prototype._setValue_fromArray_setNeedsUpdate,Pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var gm=new zn,ul=class{constructor(e,t,n=0,s=1/0){this.ray=new qr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gm),this}intersectObject(e,t=!0,n=[]){return Kf(e,this,n,t),n.sort(vm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kf(e[s],this,n,t);return n.sort(vm),n}};function vm(i,e){return i.distance-e.distance}function Kf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kf(r[a],e,t,!0)}}function _d(i,e,t,n){let s=Av(n);switch(t){case rd:return i*e;case od:return i*e;case ld:return i*e*2;case cd:return i*e/s.components*s.byteLength;case Mu:return i*e/s.components*s.byteLength;case ud:return i*e*2/s.components*s.byteLength;case bu:return i*e*2/s.components*s.byteLength;case ad:return i*e*3/s.components*s.byteLength;case Oi:return i*e*4/s.components*s.byteLength;case Su:return i*e*4/s.components*s.byteLength;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eu:case Au:return Math.max(i,16)*Math.max(e,8)/4;case wu:case Tu:return Math.max(i,8)*Math.max(e,8)/2;case Ru:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Du:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vl:case qu:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hd:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yu:case Ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Av(i){switch(i){case Rs:case nd:return{byteLength:1,components:1};case Ja:case id:case Li:return{byteLength:2,components:1};case _u:case yu:return{byteLength:2,components:4};case Er:case xu:case ss:return{byteLength:4,components:1};case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function P0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cv(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<m.length;f++){let _=m[d],S=m[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,m[d]=S)}m.length=d+1;for(let f=0,_=m.length;f<_;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Wv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,$_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Pv,alphahash_pars_fragment:Iv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:Nv,aomap_pars_fragment:Bv,batching_pars_vertex:Ov,batching_vertex:zv,begin_vertex:kv,beginnormal_vertex:Hv,bsdfs:Vv,iridescence_fragment:Gv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:Yv,color_fragment:Kv,color_pars_fragment:$v,color_pars_vertex:Jv,color_vertex:Qv,common:jv,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ax,colorspace_pars_fragment:ox,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:ux,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:yx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:Nx,map_pars_fragment:Bx,map_particle_fragment:Ox,map_particle_pars_fragment:zx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:qx,morphtarget_vertex:Xx,normal_fragment_begin:Zx,normal_fragment_maps:Yx,normal_pars_fragment:Kx,normal_pars_vertex:$x,normal_vertex:Jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:f_,shadowmap_vertex:d_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:v_,skinnormal_vertex:x_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:U_,depth_vert:F_,depth_frag:N_,distanceRGBA_vert:B_,distanceRGBA_frag:O_,equirect_vert:z_,equirect_frag:k_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:q_,meshlambert_frag:X_,meshmatcap_vert:Z_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:$_,meshphong_vert:J_,meshphong_frag:Q_,meshphysical_vert:j_,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},Ye={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Cs={basic:{uniforms:Ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new zt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ei([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ei([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new zt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ei([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ei([Ye.points,Ye.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ei([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ei([Ye.common,Ye.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ei([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ei([Ye.sprite,Ye.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ei([Ye.common,Ye.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ei([Ye.lights,Ye.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Cs.physical={uniforms:Ei([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ju={r:0,b:0,g:0},ta=new ns,cy=new zn;function uy(i,e,t,n,s,r,a){let o=new zt(0),l=r===!0?0:1,u,h,m=null,d=0,f=null;function _(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function S(A){let E=!1,H=_(A);H===null?g(o,l):H&&H.isColor&&(g(H,1),E=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,E){let H=_(E);H&&(H.isCubeTexture||H.mapping===hl)?(h===void 0&&(h=new fn(new Wa(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ea(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,z,Z){this.matrixWorld.copyPosition(Z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ta.copy(E.backgroundRotation),ta.x*=-1,ta.y*=-1,ta.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(ta.y*=-1,ta.z*=-1),h.material.uniforms.envMap.value=H,h.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(ta)),h.material.toneMapped=an.getTransfer(H.colorSpace)!==vn,(m!==H||d!==H.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=H,d=H.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):H&&H.isTexture&&(u===void 0&&(u=new fn(new Bi(2,2),new Ht({name:"BackgroundMaterial",uniforms:ea(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=H,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=an.getTransfer(H.colorSpace)!==vn,H.matrixAutoUpdate===!0&&H.updateMatrix(),u.material.uniforms.uvTransform.value.copy(H.matrix),(m!==H||d!==H.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=H,d=H.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function g(A,E){A.getRGB(Ju,md(i)),n.buffers.color.setClear(Ju.r,Ju.g,Ju.b,E,a)}function D(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,g(o,l)},render:S,addToRenderList:v,dispose:D}}function hy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(w,P,de,ie,se){let _e=!1,X=m(ie,de,P);r!==X&&(r=X,u(r.object)),_e=f(w,ie,de,se),_e&&_(w,ie,de,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(_e||a)&&(a=!1,E(w,P,de,ie),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,P,de){let ie=de.wireframe===!0,se=n[w.id];se===void 0&&(se={},n[w.id]=se);let _e=se[P.id];_e===void 0&&(_e={},se[P.id]=_e);let X=_e[ie];return X===void 0&&(X=d(l()),_e[ie]=X),X}function d(w){let P=[],de=[],ie=[];for(let se=0;se<t;se++)P[se]=0,de[se]=0,ie[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:de,attributeDivisors:ie,object:w,attributes:{},index:null}}function f(w,P,de,ie){let se=r.attributes,_e=P.attributes,X=0,Pe=de.getAttributes();for(let ee in Pe)if(Pe[ee].location>=0){let ze=se[ee],at=_e[ee];if(at===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),ze===void 0||ze.attribute!==at||at&&ze.data!==at.data)return!0;X++}return r.attributesNum!==X||r.index!==ie}function _(w,P,de,ie){let se={},_e=P.attributes,X=0,Pe=de.getAttributes();for(let ee in Pe)if(Pe[ee].location>=0){let ze=_e[ee];ze===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(ze=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(ze=w.instanceColor));let at={};at.attribute=ze,ze&&ze.data&&(at.data=ze.data),se[ee]=at,X++}r.attributes=se,r.attributesNum=X,r.index=ie}function S(){let w=r.newAttributes;for(let P=0,de=w.length;P<de;P++)w[P]=0}function v(w){g(w,0)}function g(w,P){let de=r.newAttributes,ie=r.enabledAttributes,se=r.attributeDivisors;de[w]=1,ie[w]===0&&(i.enableVertexAttribArray(w),ie[w]=1),se[w]!==P&&(i.vertexAttribDivisor(w,P),se[w]=P)}function D(){let w=r.newAttributes,P=r.enabledAttributes;for(let de=0,ie=P.length;de<ie;de++)P[de]!==w[de]&&(i.disableVertexAttribArray(de),P[de]=0)}function A(w,P,de,ie,se,_e,X){X===!0?i.vertexAttribIPointer(w,P,de,se,_e):i.vertexAttribPointer(w,P,de,ie,se,_e)}function E(w,P,de,ie){S();let se=ie.attributes,_e=de.getAttributes(),X=P.defaultAttributeValues;for(let Pe in _e){let ee=_e[Pe];if(ee.location>=0){let Oe=se[Pe];if(Oe===void 0&&(Pe==="instanceMatrix"&&w.instanceMatrix&&(Oe=w.instanceMatrix),Pe==="instanceColor"&&w.instanceColor&&(Oe=w.instanceColor)),Oe!==void 0){let ze=Oe.normalized,at=Oe.itemSize,Nt=e.get(Oe);if(Nt===void 0)continue;let ln=Nt.buffer,pe=Nt.type,Ue=Nt.bytesPerElement,ft=pe===i.INT||pe===i.UNSIGNED_INT||Oe.gpuType===xu;if(Oe.isInterleavedBufferAttribute){let Te=Oe.data,st=Te.stride,dt=Oe.offset;if(Te.isInstancedInterleavedBuffer){for(let St=0;St<ee.locationSize;St++)g(ee.location+St,Te.meshPerAttribute);w.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let St=0;St<ee.locationSize;St++)v(ee.location+St);i.bindBuffer(i.ARRAY_BUFFER,ln);for(let St=0;St<ee.locationSize;St++)A(ee.location+St,at/ee.locationSize,pe,ze,st*Ue,(dt+at/ee.locationSize*St)*Ue,ft)}else{if(Oe.isInstancedBufferAttribute){for(let Te=0;Te<ee.locationSize;Te++)g(ee.location+Te,Oe.meshPerAttribute);w.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let Te=0;Te<ee.locationSize;Te++)v(ee.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ln);for(let Te=0;Te<ee.locationSize;Te++)A(ee.location+Te,at/ee.locationSize,pe,ze,at*Ue,at/ee.locationSize*Te*Ue,ft)}}else if(X!==void 0){let ze=X[Pe];if(ze!==void 0)switch(ze.length){case 2:i.vertexAttrib2fv(ee.location,ze);break;case 3:i.vertexAttrib3fv(ee.location,ze);break;case 4:i.vertexAttrib4fv(ee.location,ze);break;default:i.vertexAttrib1fv(ee.location,ze)}}}}D()}function H(){Z();for(let w in n){let P=n[w];for(let de in P){let ie=P[de];for(let se in ie)h(ie[se].object),delete ie[se];delete P[de]}delete n[w]}}function N(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let de in P){let ie=P[de];for(let se in ie)h(ie[se].object),delete ie[se];delete P[de]}delete n[w.id]}function z(w){for(let P in n){let de=n[P];if(de[w.id]===void 0)continue;let ie=de[w.id];for(let se in ie)h(ie[se].object),delete ie[se];delete de[w.id]}}function Z(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Z,resetDefaultState:R,dispose:H,releaseStatesOfGeometry:N,releaseStatesOfProgram:z,initAttributes:S,enableAttribute:v,disableUnusedAttributes:D}}function fy(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let _=0;_<m;_++)f+=h[_];t.update(f,n,1)}function l(u,h,m,d){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<u.length;_++)a(u[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,m);let _=0;for(let S=0;S<m;S++)_+=h[S]*d[S];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==Oi&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let Z=z===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Rs&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ss&&!Z)}function l(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=_>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:D,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:H,maxSamples:N}}function py(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ts,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=h(m,d,0)},this.setState=function(m,d,f){let _=m.clippingPlanes,S=m.clipIntersection,v=m.clipShadows,g=i.get(m);if(!s||_===null||_.length===0||r&&!v)r?h(null):u();else{let D=r?0:n,A=D*4,E=g.clippingState||null;l.value=E,E=h(_,d,A,f);for(let H=0;H!==A;++H)E[H]=t[H];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=D}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,d,f,_){let S=m!==null?m.length:0,v=null;if(S!==0){if(v=l.value,_!==!0||v===null){let g=f+S*4,D=d.matrixWorldInverse;o.getNormalMatrix(D),(v===null||v.length<g)&&(v=new Float32Array(g));for(let A=0,E=f;A!==S;++A,E+=4)a.copy(m[A]).applyMatrix4(D,o),a.normal.toArray(v,E),v[E+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}function my(i){let e=new WeakMap;function t(a,o){return o===mu?a.mapping=$r:o===gu&&(a.mapping=Jr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mu||o===gu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Ic(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var eo=4,o0=[.125,.215,.35,.446,.526,.582],sa=20,yd=new Ka,l0=new zt,Md=null,bd=0,Sd=0,wd=!1,ia=(1+Math.sqrt(5))/2,ja=1/ia,c0=[new V(-ia,ja,0),new V(ia,ja,0),new V(-ja,0,ia),new V(ja,0,ia),new V(0,ia,-ja),new V(0,ia,ja),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,bd,Sd),this._renderer.xr.enabled=wd,e.scissorTest=!1,Qu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$r||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Li,format:Oi,colorSpace:Wr,depthBuffer:!1},s=u0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=vy(r,e,t)}return s}_compileMaterial(e){let t=new fn(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,n,s){let o=new bi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(l0),h.toneMapping=Ys,h.autoClear=!1;let f=new Xr({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1}),_=new fn(new Wa,f),S=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,S=!0):(f.color.copy(l0),S=!0);for(let g=0;g<6;g++){let D=g%3;D===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):D===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let A=this._cubeSize;Qu(s,D*A,g>2?A:0,A,A),h.setRenderTarget(s),S&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=m,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$r||e.mapping===Jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,yd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=c0[(s-r-1)%c0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new fn(this._lodPlanes[s],u),d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*sa-1),S=r/_,v=isFinite(r)?1+Math.floor(h*S):sa;v>sa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${sa}`);let g=[],D=0;for(let z=0;z<sa;++z){let Z=z/S,R=Math.exp(-Z*Z/2);g.push(R),z===0?D+=R:z<v&&(D+=2*R)}for(let z=0;z<g.length;z++)g[z]=g[z]/D;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=_,d.mipInt.value=A-n;let E=this._sizeLods[s],H=3*E*(s>A-eo?s-A+eo:0),N=4*(this._cubeSize-E);Qu(t,H,N,3*E,2*E),l.setRenderTarget(t),l.render(m,yd)}};function gy(i){let e=[],t=[],n=[],s=i,r=i-eo+1+o0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-eo?l=o0[a-i+eo-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,d=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,_=6,S=3,v=2,g=1,D=new Float32Array(S*_*f),A=new Float32Array(v*_*f),E=new Float32Array(g*_*f);for(let N=0;N<f;N++){let z=N%3*2/3-1,Z=N>2?0:-1,R=[z,Z,0,z+2/3,Z,0,z+2/3,Z+1,0,z,Z,0,z+2/3,Z+1,0,z,Z+1,0];D.set(R,S*_*N),A.set(d,v*_*N);let w=[N,N,N,N,N,N];E.set(w,g*_*N)}let H=new Tn;H.setAttribute("position",new bt(D,S)),H.setAttribute("uv",new bt(A,v)),H.setAttribute("faceIndex",new bt(E,g)),e.push(H),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function u0(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vy(i,e,t){let n=new Float32Array(sa),s=new V(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:sa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function h0(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function f0(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Ud(){return`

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
	`}function xy(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===mu||l===gu,h=l===$r||l===Jr;if(u||h){let m=e.get(o),d=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new eh(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new eh(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yy(i,e,t,n){let s={},r=new WeakMap;function a(m){let d=m.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(m,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(m){let d=m.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(m){let d=[],f=m.index,_=m.attributes.position,S=0;if(f!==null){let D=f.array;S=f.version;for(let A=0,E=D.length;A<E;A+=3){let H=D[A+0],N=D[A+1],z=D[A+2];d.push(H,N,N,z,z,H)}}else if(_!==void 0){let D=_.array;S=_.version;for(let A=0,E=D.length/3-1;A<E;A+=3){let H=A+0,N=A+1,z=A+2;d.push(H,N,N,z,z,H)}}else return;let v=new(pd(d)?Wo:Go)(d,1);v.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,v)}function h(m){let d=r.get(m);if(d){let f=m.index;f!==null&&d.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function My(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let v=0;for(let g=0;g<_;g++)v+=f[g];t.update(v,n,1)}function m(d,f,_,S){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)u(d[g]/a,f[g],S[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,S,0,_);let g=0;for(let D=0;D<_;D++)g+=f[D]*S[D];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function by(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,e,t){let n=new WeakMap,s=new _n;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==m){let R=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],D=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let E=o.attributes.position.count*A,H=1;E>e.maxTextureSize&&(H=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let N=new Float32Array(E*H*4*m),z=new Vo(N,E,H,m);z.type=ss,z.needsUpdate=!0;let Z=A*4;for(let w=0;w<m;w++){let P=v[w],de=g[w],ie=D[w],se=E*H*4*w;for(let _e=0;_e<P.count;_e++){let X=_e*Z;f===!0&&(s.fromBufferAttribute(P,_e),N[se+X+0]=s.x,N[se+X+1]=s.y,N[se+X+2]=s.z,N[se+X+3]=0),_===!0&&(s.fromBufferAttribute(de,_e),N[se+X+4]=s.x,N[se+X+5]=s.y,N[se+X+6]=s.z,N[se+X+7]=0),S===!0&&(s.fromBufferAttribute(ie,_e),N[se+X+8]=s.x,N[se+X+9]=s.y,N[se+X+10]=s.z,N[se+X+11]=ie.itemSize===4?s.w:1)}}d={count:m,texture:z,size:new Le(E,H)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wy(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var I0=new wi,d0=new $o(1,1),L0=new Vo,D0=new Cc,U0=new Xo,p0=[],m0=[],g0=new Float32Array(16),v0=new Float32Array(9),x0=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ci(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ui(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nh(i,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2fv(this.addr,e),ui(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ci(t,e))return;i.uniform3fv(this.addr,e),ui(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4fv(this.addr,e),ui(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;x0.set(n),i.uniformMatrix2fv(this.addr,!1,x0),ui(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),ui(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ci(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ui(t,e)}else{if(ci(t,n))return;g0.set(n),i.uniformMatrix4fv(this.addr,!1,g0),ui(t,n)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2iv(this.addr,e),ui(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;i.uniform3iv(this.addr,e),ui(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4iv(this.addr,e),ui(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ci(t,e))return;i.uniform2uiv(this.addr,e),ui(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ci(t,e))return;i.uniform3uiv(this.addr,e),ui(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ci(t,e))return;i.uniform4uiv(this.addr,e),ui(t,e)}}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(d0.compareFunction=fd,r=d0):r=I0,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||D0,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||U0,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||L0,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Ny;case 36294:return By;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Xy(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function Zy(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function Yy(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function Ky(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $y(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jy(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function jy(i,e){i.uniform2iv(this.addr,e)}function e1(i,e){i.uniform3iv(this.addr,e)}function t1(i,e){i.uniform4iv(this.addr,e)}function n1(i,e){i.uniform1uiv(this.addr,e)}function i1(i,e){i.uniform2uiv(this.addr,e)}function s1(i,e){i.uniform3uiv(this.addr,e)}function r1(i,e){i.uniform4uiv(this.addr,e)}function a1(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||I0,r[a])}function o1(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||D0,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||U0,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);ci(n,r)||(i.uniform1iv(this.addr,r),ui(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||L0,r[a])}function u1(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Zy;case 35666:return Yy;case 35674:return Ky;case 35675:return $y;case 35676:return Jy;case 5124:case 35670:return Qy;case 35667:case 35671:return jy;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}var Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function _0(i,e){i.seq.push(e),i.map[e.id]=e}function h1(i,e,t){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),a=Ed.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){_0(t,u===void 0?new Td(o,i,e):new Ad(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Rd(o),_0(t,m)),t=m}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function y0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f1=37297,d1=0;function p1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var M0=new Gt;function m1(i){an._getMatrix(M0,an.workingColorSpace,i);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(an.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case vn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function b0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+p1(i.getShaderSource(e),a)}else return s}function g1(i,e){let t=m1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,e){let t;switch(e){case uu:t="Linear";break;case hu:t="Reinhard";break;case fu:t="Cineon";break;case du:t="ACESFilmic";break;case pu:t="AgX";break;case $a:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new V;function x1(){an.getLuminanceCoefficients(ju);let i=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xl(i){return i!==""}function S0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(b1,w1)}var S1=new Map;function w1(i,e){let t=Yt[e];if(t===void 0){let n=S1.get(e);if(n!==void 0)t=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cd(t)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(i){return i.replace(E1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function A1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ym?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===As&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $r:case Jr:e="ENVMAP_TYPE_CUBE";break;case hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Jr&&(e="ENVMAP_MODE_REFRACTION"),e}function P1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ed:e="ENVMAP_BLENDING_MULTIPLY";break;case Bm:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function I1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=A1(t),u=R1(t),h=C1(t),m=P1(t),d=I1(t),f=_1(t),_=y1(r),S=s.createProgram(),v,g,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(xl).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(xl).join(`
`),g.length>0&&(g+=`
`)):(v=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),g=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ys?"#define TONE_MAPPING":"",t.toneMapping!==Ys?Yt.tonemapping_pars_fragment:"",t.toneMapping!==Ys?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,g1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),a=Cd(a),a=S0(a,t),a=w0(a,t),o=Cd(o),o=S0(o,t),o=w0(o,t),a=E0(a),o=E0(o),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=D+v+a,E=D+g+o,H=y0(s,s.VERTEX_SHADER,A),N=y0(s,s.FRAGMENT_SHADER,E);s.attachShader(S,H),s.attachShader(S,N),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function z(P){if(i.debug.checkShaderErrors){let de=s.getProgramInfoLog(S).trim(),ie=s.getShaderInfoLog(H).trim(),se=s.getShaderInfoLog(N).trim(),_e=!0,X=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(_e=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,H,N);else{let Pe=b0(s,H,"vertex"),ee=b0(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+de+`
`+Pe+`
`+ee)}else de!==""?console.warn("THREE.WebGLProgram: Program Info Log:",de):(ie===""||se==="")&&(X=!1);X&&(P.diagnostics={runnable:_e,programLog:de,vertexShader:{log:ie,prefix:v},fragmentShader:{log:se,prefix:g}})}s.deleteShader(H),s.deleteShader(N),Z=new to(s,S),R=M1(s,S)}let Z;this.getUniforms=function(){return Z===void 0&&z(this),Z};let R;this.getAttributes=function(){return R===void 0&&z(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,f1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=H,this.fragmentShader=N,this}var D1=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Id(e),t.set(e,n)),n}},Id=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};function U1(i,e,t,n,s,r,a){let o=new Ga,l=new Pd,u=new Set,h=[],m=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return u.add(R),R===0?"uv":`uv${R}`}function v(R,w,P,de,ie){let se=de.fog,_e=ie.geometry,X=R.isMeshStandardMaterial?de.environment:null,Pe=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),ee=Pe&&Pe.mapping===hl?Pe.image.height:null,Oe=_[R.type];R.precision!==null&&(f=s.getMaxPrecision(R.precision),f!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",f,"instead."));let ze=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,at=ze!==void 0?ze.length:0,Nt=0;_e.morphAttributes.position!==void 0&&(Nt=1),_e.morphAttributes.normal!==void 0&&(Nt=2),_e.morphAttributes.color!==void 0&&(Nt=3);let ln,pe,Ue,ft;if(Oe){let cn=Cs[Oe];ln=cn.vertexShader,pe=cn.fragmentShader}else ln=R.vertexShader,pe=R.fragmentShader,l.update(R),Ue=l.getVertexShaderID(R),ft=l.getFragmentShaderID(R);let Te=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),dt=ie.isInstancedMesh===!0,St=ie.isBatchedMesh===!0,At=!!R.map,Me=!!R.matcap,Ae=!!Pe,I=!!R.aoMap,pt=!!R.lightMap,Ee=!!R.bumpMap,He=!!R.normalMap,De=!!R.displacementMap,wt=!!R.emissiveMap,$e=!!R.metalnessMap,T=!!R.roughnessMap,M=R.anisotropy>0,Y=R.clearcoat>0,ce=R.dispersion>0,Se=R.iridescence>0,ue=R.sheen>0,ut=R.transmission>0,Be=M&&!!R.anisotropyMap,it=Y&&!!R.clearcoatMap,Zt=Y&&!!R.clearcoatNormalMap,we=Y&&!!R.clearcoatRoughnessMap,Ge=Se&&!!R.iridescenceMap,Ve=Se&&!!R.iridescenceThicknessMap,Mt=ue&&!!R.sheenColorMap,je=ue&&!!R.sheenRoughnessMap,jt=!!R.specularMap,kt=!!R.specularColorMap,yn=!!R.specularIntensityMap,O=ut&&!!R.transmissionMap,We=ut&&!!R.thicknessMap,ae=!!R.gradientMap,xe=!!R.alphaMap,qe=R.alphaTest>0,Xe=!!R.alphaHash,Ut=!!R.extensions,Mn=Ys;R.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Mn=i.toneMapping);let Qn={shaderID:Oe,shaderType:R.type,shaderName:R.name,vertexShader:ln,fragmentShader:pe,defines:R.defines,customVertexShaderID:Ue,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:f,batching:St,batchingColor:St&&ie._colorsTexture!==null,instancing:dt,instancingColor:dt&&ie.instanceColor!==null,instancingMorph:dt&&ie.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Wr,alphaToCoverage:!!R.alphaToCoverage,map:At,matcap:Me,envMap:Ae,envMapMode:Ae&&Pe.mapping,envMapCubeUVHeight:ee,aoMap:I,lightMap:pt,bumpMap:Ee,normalMap:He,displacementMap:d&&De,emissiveMap:wt,normalMapObjectSpace:He&&R.normalMapType===Wm,normalMapTangentSpace:He&&R.normalMapType===Gm,metalnessMap:$e,roughnessMap:T,anisotropy:M,anisotropyMap:Be,clearcoat:Y,clearcoatMap:it,clearcoatNormalMap:Zt,clearcoatRoughnessMap:we,dispersion:ce,iridescence:Se,iridescenceMap:Ge,iridescenceThicknessMap:Ve,sheen:ue,sheenColorMap:Mt,sheenRoughnessMap:je,specularMap:jt,specularColorMap:kt,specularIntensityMap:yn,transmission:ut,transmissionMap:O,thicknessMap:We,gradientMap:ae,opaque:R.transparent===!1&&R.blending===Hr&&R.alphaToCoverage===!1,alphaMap:xe,alphaTest:qe,alphaHash:Xe,combine:R.combine,mapUv:At&&S(R.map.channel),aoMapUv:I&&S(R.aoMap.channel),lightMapUv:pt&&S(R.lightMap.channel),bumpMapUv:Ee&&S(R.bumpMap.channel),normalMapUv:He&&S(R.normalMap.channel),displacementMapUv:De&&S(R.displacementMap.channel),emissiveMapUv:wt&&S(R.emissiveMap.channel),metalnessMapUv:$e&&S(R.metalnessMap.channel),roughnessMapUv:T&&S(R.roughnessMap.channel),anisotropyMapUv:Be&&S(R.anisotropyMap.channel),clearcoatMapUv:it&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:je&&S(R.sheenRoughnessMap.channel),specularMapUv:jt&&S(R.specularMap.channel),specularColorMapUv:kt&&S(R.specularColorMap.channel),specularIntensityMapUv:yn&&S(R.specularIntensityMap.channel),transmissionMapUv:O&&S(R.transmissionMap.channel),thicknessMapUv:We&&S(R.thicknessMap.channel),alphaMapUv:xe&&S(R.alphaMap.channel),vertexTangents:!!_e.attributes.tangent&&(He||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!_e.attributes.uv&&(At||xe),fog:!!se,useFog:R.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:st,skinning:ie.isSkinnedMesh===!0,morphTargets:_e.morphAttributes.position!==void 0,morphNormals:_e.morphAttributes.normal!==void 0,morphColors:_e.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mn,decodeVideoTexture:At&&R.map.isVideoTexture===!0&&an.getTransfer(R.map.colorSpace)===vn,decodeVideoTextureEmissive:wt&&R.emissiveMap.isVideoTexture===!0&&an.getTransfer(R.emissiveMap.colorSpace)===vn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===li,flipSided:R.side===xi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ut&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&R.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Qn.vertexUv1s=u.has(1),Qn.vertexUv2s=u.has(2),Qn.vertexUv3s=u.has(3),u.clear(),Qn}function g(R){let w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(let P in R.defines)w.push(P),w.push(R.defines[P]);return R.isRawShaderMaterial===!1&&(D(w,R),A(w,R),w.push(i.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function D(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function A(R,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),R.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),R.push(o.mask)}function E(R){let w=_[R.type],P;if(w){let de=Cs[w];P=$s.clone(de.uniforms)}else P=R.uniforms;return P}function H(R,w){let P;for(let de=0,ie=h.length;de<ie;de++){let se=h[de];if(se.cacheKey===w){P=se,++P.usedTimes;break}}return P===void 0&&(P=new L1(i,w,R,r),h.push(P)),P}function N(R){if(--R.usedTimes===0){let w=h.indexOf(R);h[w]=h[h.length-1],h.pop(),R.destroy()}}function z(R){l.remove(R)}function Z(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:E,acquireProgram:H,releaseProgram:N,releaseShaderCache:z,programs:h,dispose:Z}}function F1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function R0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,d,f,_,S,v){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:d,material:f,groupOrder:_,renderOrder:m.renderOrder,z:S,group:v},i[e]=g):(g.id=m.id,g.object=m,g.geometry=d,g.material=f,g.groupOrder=_,g.renderOrder=m.renderOrder,g.z=S,g.group=v),e++,g}function o(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,d,f,_,S,v){let g=a(m,d,f,_,S,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,d){t.length>1&&t.sort(m||N1),n.length>1&&n.sort(d||A0),s.length>1&&s.sort(d||A0)}function h(){for(let m=e,d=i.length;m<d;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function B1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new R0,i.set(n,[a])):s>=r.length?(a=new R0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new zt};break;case"SpotLight":t={position:new V,direction:new V,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new zt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":t={color:new zt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function H1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){let e=new O1,t=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new V);let s=new V,r=new zn,a=new zn;function o(u){let h=0,m=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,_=0,S=0,v=0,g=0,D=0,A=0,E=0,H=0,N=0,z=0;u.sort(H1);for(let R=0,w=u.length;R<w;R++){let P=u[R],de=P.color,ie=P.intensity,se=P.distance,_e=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=de.r*ie,m+=de.g*ie,d+=de.b*ie;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],ie);z++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Pe=P.shadow,ee=t.get(P);ee.shadowIntensity=Pe.intensity,ee.shadowBias=Pe.bias,ee.shadowNormalBias=Pe.normalBias,ee.shadowRadius=Pe.radius,ee.shadowMapSize=Pe.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=_e,n.directionalShadowMatrix[f]=P.shadow.matrix,D++}n.directional[f]=X,f++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(de).multiplyScalar(ie),X.distance=se,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[S]=X;let Pe=P.shadow;if(P.map&&(n.spotLightMap[H]=P.map,H++,Pe.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[S]=Pe.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=Pe.intensity,ee.shadowBias=Pe.bias,ee.shadowNormalBias=Pe.normalBias,ee.shadowRadius=Pe.radius,ee.shadowMapSize=Pe.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=_e,E++}S++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(de).multiplyScalar(ie),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=X,v++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let Pe=P.shadow,ee=t.get(P);ee.shadowIntensity=Pe.intensity,ee.shadowBias=Pe.bias,ee.shadowNormalBias=Pe.normalBias,ee.shadowRadius=Pe.radius,ee.shadowMapSize=Pe.mapSize,ee.shadowCameraNear=Pe.camera.near,ee.shadowCameraFar=Pe.camera.far,n.pointShadow[_]=ee,n.pointShadowMap[_]=_e,n.pointShadowMatrix[_]=P.shadow.matrix,A++}n.point[_]=X,_++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(ie),X.groundColor.copy(P.groundColor).multiplyScalar(ie),n.hemi[g]=X,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let Z=n.hash;(Z.directionalLength!==f||Z.pointLength!==_||Z.spotLength!==S||Z.rectAreaLength!==v||Z.hemiLength!==g||Z.numDirectionalShadows!==D||Z.numPointShadows!==A||Z.numSpotShadows!==E||Z.numSpotMaps!==H||Z.numLightProbes!==z)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=v,n.point.length=_,n.hemi.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+H-N,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=z,Z.directionalLength=f,Z.pointLength=_,Z.spotLength=S,Z.rectAreaLength=v,Z.hemiLength=g,Z.numDirectionalShadows=D,Z.numPointShadows=A,Z.numSpotShadows=E,Z.numSpotMaps=H,Z.numLightProbes=z,n.version=k1++)}function l(u,h){let m=0,d=0,f=0,_=0,S=0,v=h.matrixWorldInverse;for(let g=0,D=u.length;g<D;g++){let A=u[g];if(A.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),m++}else if(A.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(A.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(A.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(v),d++}else if(A.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(v),S++}}}return{setup:o,setupView:l,state:n}}function C0(i){let e=new V1(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new C0(i),e.set(s,[o])):r>=a.length?(o=new C0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function X1(i,e,t){let n=new Yo,s=new Le,r=new Le,a=new _n,o=new Gc({depthPacking:Vm}),l=new Wc,u={},h=t.maxTextureSize,m={[ps]:xi,[xi]:ps,[li]:li},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:W1,fragmentShader:q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Tn;_.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new fn(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let g=this.type;this.render=function(N,z,Z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),de=i.state;de.setBlending(ms),de.buffers.color.setClear(1,1,1,1),de.buffers.depth.setTest(!0),de.setScissorTest(!1);let ie=g!==As&&this.type===As,se=g===As&&this.type!==As;for(let _e=0,X=N.length;_e<X;_e++){let Pe=N[_e],ee=Pe.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",Pe,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let Oe=ee.getFrameExtents();if(s.multiply(Oe),r.copy(ee.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Oe.x),s.x=r.x*Oe.x,ee.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Oe.y),s.y=r.y*Oe.y,ee.mapSize.y=r.y)),ee.map===null||ie===!0||se===!0){let at=this.type!==As?{minFilter:Si,magFilter:Si}:{};ee.map!==null&&ee.map.dispose(),ee.map=new oi(s.x,s.y,at),ee.map.texture.name=Pe.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let ze=ee.getViewportCount();for(let at=0;at<ze;at++){let Nt=ee.getViewport(at);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),de.viewport(a),ee.updateMatrices(Pe,at),n=ee.getFrustum(),E(z,Z,ee.camera,Pe,this.type)}ee.isPointLightShadow!==!0&&this.type===As&&D(ee,Z),ee.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(R,w,P)};function D(N,z){let Z=e.update(S);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,f.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=N.map.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(z,null,Z,d,S,null),f.uniforms.shadow_pass.value=N.mapPass.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(z,null,Z,f,S,null)}function A(N,z,Z,R){let w=null,P=Z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(P!==void 0)w=P;else if(w=Z.isPointLight===!0?l:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let de=w.uuid,ie=z.uuid,se=u[de];se===void 0&&(se={},u[de]=se);let _e=se[ie];_e===void 0&&(_e=w.clone(),se[ie]=_e,z.addEventListener("dispose",H)),w=_e}if(w.visible=z.visible,w.wireframe=z.wireframe,R===As?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:m[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,Z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let de=i.properties.get(w);de.light=Z}return w}function E(N,z,Z,R,w){if(N.visible===!1)return;if(N.layers.test(z.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&w===As)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,N.matrixWorld);let ie=e.update(N),se=N.material;if(Array.isArray(se)){let _e=ie.groups;for(let X=0,Pe=_e.length;X<Pe;X++){let ee=_e[X],Oe=se[ee.materialIndex];if(Oe&&Oe.visible){let ze=A(N,Oe,R,w);N.onBeforeShadow(i,N,z,Z,ie,ze,ee),i.renderBufferDirect(Z,null,ie,ze,N,ee),N.onAfterShadow(i,N,z,Z,ie,ze,ee)}}}else if(se.visible){let _e=A(N,se,R,w);N.onBeforeShadow(i,N,z,Z,ie,_e,null),i.renderBufferDirect(Z,null,ie,_e,N,null),N.onAfterShadow(i,N,z,Z,ie,_e,null)}}let de=N.children;for(let ie=0,se=de.length;ie<se;ie++)E(de[ie],z,Z,R,w)}function H(N){N.target.removeEventListener("dispose",H);for(let Z in u){let R=u[Z],w=N.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}var Z1={[iu]:su,[ru]:lu,[au]:cu,[Vr]:ou,[su]:iu,[lu]:ru,[cu]:au,[ou]:Vr};function Y1(i,e){function t(){let O=!1,We=new _n,ae=null,xe=new _n(0,0,0,0);return{setMask:function(qe){ae!==qe&&!O&&(i.colorMask(qe,qe,qe,qe),ae=qe)},setLocked:function(qe){O=qe},setClear:function(qe,Xe,Ut,Mn,Qn){Qn===!0&&(qe*=Mn,Xe*=Mn,Ut*=Mn),We.set(qe,Xe,Ut,Mn),xe.equals(We)===!1&&(i.clearColor(qe,Xe,Ut,Mn),xe.copy(We))},reset:function(){O=!1,ae=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,We=!1,ae=null,xe=null,qe=null;return{setReversed:function(Xe){if(We!==Xe){let Ut=e.get("EXT_clip_control");We?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let Mn=qe;qe=null,this.setClear(Mn)}We=Xe},getReversed:function(){return We},setTest:function(Xe){Xe?Te(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Xe){ae!==Xe&&!O&&(i.depthMask(Xe),ae=Xe)},setFunc:function(Xe){if(We&&(Xe=Z1[Xe]),xe!==Xe){switch(Xe){case iu:i.depthFunc(i.NEVER);break;case su:i.depthFunc(i.ALWAYS);break;case ru:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case au:i.depthFunc(i.EQUAL);break;case ou:i.depthFunc(i.GEQUAL);break;case lu:i.depthFunc(i.GREATER);break;case cu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Xe}},setLocked:function(Xe){O=Xe},setClear:function(Xe){qe!==Xe&&(We&&(Xe=1-Xe),i.clearDepth(Xe),qe=Xe)},reset:function(){O=!1,ae=null,xe=null,qe=null,We=!1}}}function s(){let O=!1,We=null,ae=null,xe=null,qe=null,Xe=null,Ut=null,Mn=null,Qn=null;return{setTest:function(cn){O||(cn?Te(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(cn){We!==cn&&!O&&(i.stencilMask(cn),We=cn)},setFunc:function(cn,Ti,zi){(ae!==cn||xe!==Ti||qe!==zi)&&(i.stencilFunc(cn,Ti,zi),ae=cn,xe=Ti,qe=zi)},setOp:function(cn,Ti,zi){(Xe!==cn||Ut!==Ti||Mn!==zi)&&(i.stencilOp(cn,Ti,zi),Xe=cn,Ut=Ti,Mn=zi)},setLocked:function(cn){O=cn},setClear:function(cn){Qn!==cn&&(i.clearStencil(cn),Qn=cn)},reset:function(){O=!1,We=null,ae=null,xe=null,qe=null,Xe=null,Ut=null,Mn=null,Qn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,D=null,A=null,E=null,H=null,N=null,z=new zt(0,0,0),Z=0,R=!1,w=null,P=null,de=null,ie=null,se=null,_e=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Pe=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(ee)[1]),X=Pe>=1):ee.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),X=Pe>=2);let Oe=null,ze={},at=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),ln=new _n().fromArray(at),pe=new _n().fromArray(Nt);function Ue(O,We,ae,xe){let qe=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(O,Xe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<ae;Ut++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(We,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,qe):i.texImage2D(We+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qe);return Xe}let ft={};ft[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Vr),Ee(!1),He($f),Te(i.CULL_FACE),I(ms);function Te(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function st(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function dt(O,We){return m[O]!==We?(i.bindFramebuffer(O,We),m[O]=We,O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=We),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=We),!0):!1}function St(O,We){let ae=f,xe=!1;if(O){ae=d.get(We),ae===void 0&&(ae=[],d.set(We,ae));let qe=O.textures;if(ae.length!==qe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,Ut=qe.length;Xe<Ut;Xe++)ae[Xe]=i.COLOR_ATTACHMENT0+Xe;ae.length=qe.length,xe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ae)}function At(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Me={[vr]:i.FUNC_ADD,[Mm]:i.FUNC_SUBTRACT,[bm]:i.FUNC_REVERSE_SUBTRACT};Me[Sm]=i.MIN,Me[wm]=i.MAX;let Ae={[Em]:i.ZERO,[nu]:i.ONE,[Tm]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[Lm]:i.SRC_ALPHA_SATURATE,[Pm]:i.DST_COLOR,[Rm]:i.DST_ALPHA,[Am]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[Im]:i.ONE_MINUS_DST_COLOR,[Cm]:i.ONE_MINUS_DST_ALPHA,[Dm]:i.CONSTANT_COLOR,[Um]:i.ONE_MINUS_CONSTANT_COLOR,[Fm]:i.CONSTANT_ALPHA,[Nm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(O,We,ae,xe,qe,Xe,Ut,Mn,Qn,cn){if(O===ms){S===!0&&(st(i.BLEND),S=!1);return}if(S===!1&&(Te(i.BLEND),S=!0),O!==tu){if(O!==v||cn!==R){if((g!==vr||E!==vr)&&(i.blendEquation(i.FUNC_ADD),g=vr,E=vr),cn)switch(O){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}D=null,A=null,H=null,N=null,z.set(0,0,0),Z=0,v=O,R=cn}return}qe=qe||We,Xe=Xe||ae,Ut=Ut||xe,(We!==g||qe!==E)&&(i.blendEquationSeparate(Me[We],Me[qe]),g=We,E=qe),(ae!==D||xe!==A||Xe!==H||Ut!==N)&&(i.blendFuncSeparate(Ae[ae],Ae[xe],Ae[Xe],Ae[Ut]),D=ae,A=xe,H=Xe,N=Ut),(Mn.equals(z)===!1||Qn!==Z)&&(i.blendColor(Mn.r,Mn.g,Mn.b,Qn),z.copy(Mn),Z=Qn),v=O,R=!1}function pt(O,We){O.side===li?st(i.CULL_FACE):Te(i.CULL_FACE);let ae=O.side===xi;We&&(ae=!ae),Ee(ae),O.blending===Hr&&O.transparent===!1?I(ms):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xe=O.stencilWrite;o.setTest(xe),xe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function He(O){O!==xm?(Te(i.CULL_FACE),O!==P&&(O===$f?i.cullFace(i.BACK):O===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),P=O}function De(O){O!==de&&(X&&i.lineWidth(O),de=O)}function wt(O,We,ae){O?(Te(i.POLYGON_OFFSET_FILL),(ie!==We||se!==ae)&&(i.polygonOffset(We,ae),ie=We,se=ae)):st(i.POLYGON_OFFSET_FILL)}function $e(O){O?Te(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function T(O){O===void 0&&(O=i.TEXTURE0+_e-1),Oe!==O&&(i.activeTexture(O),Oe=O)}function M(O,We,ae){ae===void 0&&(Oe===null?ae=i.TEXTURE0+_e-1:ae=Oe);let xe=ze[ae];xe===void 0&&(xe={type:void 0,texture:void 0},ze[ae]=xe),(xe.type!==O||xe.texture!==We)&&(Oe!==ae&&(i.activeTexture(ae),Oe=ae),i.bindTexture(O,We||ft[O]),xe.type=O,xe.texture=We)}function Y(){let O=ze[Oe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(O){ln.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ln.copy(O))}function je(O){pe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),pe.copy(O))}function jt(O,We){let ae=u.get(We);ae===void 0&&(ae=new WeakMap,u.set(We,ae));let xe=ae.get(O);xe===void 0&&(xe=i.getUniformBlockIndex(We,O.name),ae.set(O,xe))}function kt(O,We){let xe=u.get(We).get(O);l.get(We)!==xe&&(i.uniformBlockBinding(We,xe,O.__bindingPointIndex),l.set(We,xe))}function yn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Oe=null,ze={},m={},d=new WeakMap,f=[],_=null,S=!1,v=null,g=null,D=null,A=null,E=null,H=null,N=null,z=new zt(0,0,0),Z=0,R=!1,w=null,P=null,de=null,ie=null,se=null,ln.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:st,bindFramebuffer:dt,drawBuffers:St,useProgram:At,setBlending:I,setMaterial:pt,setFlipSided:Ee,setCullFace:He,setLineWidth:De,setPolygonOffset:wt,setScissorTest:$e,activeTexture:T,bindTexture:M,unbindTexture:Y,compressedTexImage2D:ce,compressedTexImage3D:Se,texImage2D:Ge,texImage3D:Ve,updateUBOMapping:jt,uniformBlockBinding:kt,texStorage2D:Zt,texStorage3D:we,texSubImage2D:ue,texSubImage3D:ut,compressedTexSubImage2D:Be,compressedTexSubImage3D:it,scissor:Mt,viewport:je,reset:yn}}function K1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Le,h=new WeakMap,m,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,M){return f?new OffscreenCanvas(T,M):Va("canvas")}function S(T,M,Y){let ce=1,Se=$e(T);if((Se.width>Y||Se.height>Y)&&(ce=Y/Math.max(Se.width,Se.height)),ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ue=Math.floor(ce*Se.width),ut=Math.floor(ce*Se.height);m===void 0&&(m=_(ue,ut));let Be=M?_(ue,ut):m;return Be.width=ue,Be.height=ut,Be.getContext("2d").drawImage(T,0,0,ue,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ue+"x"+ut+")."),Be}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),T;return T}function v(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function D(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,M,Y,ce,Se=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=M;if(M===i.RED&&(Y===i.FLOAT&&(ue=i.R32F),Y===i.HALF_FLOAT&&(ue=i.R16F),Y===i.UNSIGNED_BYTE&&(ue=i.R8)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.R8UI),Y===i.UNSIGNED_SHORT&&(ue=i.R16UI),Y===i.UNSIGNED_INT&&(ue=i.R32UI),Y===i.BYTE&&(ue=i.R8I),Y===i.SHORT&&(ue=i.R16I),Y===i.INT&&(ue=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(ue=i.RG32F),Y===i.HALF_FLOAT&&(ue=i.RG16F),Y===i.UNSIGNED_BYTE&&(ue=i.RG8)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RG16UI),Y===i.UNSIGNED_INT&&(ue=i.RG32UI),Y===i.BYTE&&(ue=i.RG8I),Y===i.SHORT&&(ue=i.RG16I),Y===i.INT&&(ue=i.RG32I)),M===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),Y===i.UNSIGNED_INT&&(ue=i.RGB32UI),Y===i.BYTE&&(ue=i.RGB8I),Y===i.SHORT&&(ue=i.RGB16I),Y===i.INT&&(ue=i.RGB32I)),M===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ue=i.RGBA32UI),Y===i.BYTE&&(ue=i.RGBA8I),Y===i.SHORT&&(ue=i.RGBA16I),Y===i.INT&&(ue=i.RGBA32I)),M===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),M===i.RGBA){let ut=Se?zo:an.getTransfer(ce);Y===i.FLOAT&&(ue=i.RGBA32F),Y===i.HALF_FLOAT&&(ue=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ue=ut===vn?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function E(T,M){let Y;return T?M===null||M===Er||M===Qr?Y=i.DEPTH24_STENCIL8:M===ss?Y=i.DEPTH32F_STENCIL8:M===Ja&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Er||M===Qr?Y=i.DEPTH_COMPONENT24:M===ss?Y=i.DEPTH_COMPONENT32F:M===Ja&&(Y=i.DEPTH_COMPONENT16),Y}function H(T,M){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==Si&&T.minFilter!==Zi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function N(T){let M=T.target;M.removeEventListener("dispose",N),Z(M),M.isVideoTexture&&h.delete(M)}function z(T){let M=T.target;M.removeEventListener("dispose",z),w(M)}function Z(T){let M=n.get(T);if(M.__webglInit===void 0)return;let Y=T.source,ce=d.get(Y);if(ce){let Se=ce[M.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&R(T),Object.keys(ce).length===0&&d.delete(Y)}n.remove(T)}function R(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let Y=T.source,ce=d.get(Y);delete ce[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(M.__webglFramebuffer[ce]))for(let Se=0;Se<M.__webglFramebuffer[ce].length;Se++)i.deleteFramebuffer(M.__webglFramebuffer[ce][Se]);else i.deleteFramebuffer(M.__webglFramebuffer[ce]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ce])}else{if(Array.isArray(M.__webglFramebuffer))for(let ce=0;ce<M.__webglFramebuffer.length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[ce]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ce=0;ce<M.__webglColorRenderbuffer.length;ce++)M.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ce]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=T.textures;for(let ce=0,Se=Y.length;ce<Se;ce++){let ue=n.get(Y[ce]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(Y[ce])}n.remove(T)}let P=0;function de(){P=0}function ie(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function se(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function _e(T,M){let Y=n.get(T);if(T.isVideoTexture&&De(T),T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){let ce=T.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(Y,T,M);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function X(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){pe(Y,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function Pe(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){pe(Y,T,M);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function ee(T,M){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Ue(Y,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let Oe={[Sc]:i.REPEAT,[gr]:i.CLAMP_TO_EDGE,[wc]:i.MIRRORED_REPEAT},ze={[Si]:i.NEAREST,[km]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[Zi]:i.LINEAR,[vu]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},at={[qm]:i.NEVER,[Jm]:i.ALWAYS,[Xm]:i.LESS,[fd]:i.LEQUAL,[Zm]:i.EQUAL,[$m]:i.GEQUAL,[Ym]:i.GREATER,[Km]:i.NOTEQUAL};function Nt(T,M){if(M.type===ss&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zi||M.magFilter===vu||M.magFilter===fl||M.magFilter===wr||M.minFilter===Zi||M.minFilter===vu||M.minFilter===fl||M.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Oe[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Oe[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Oe[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ze[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ze[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Si||M.minFilter!==fl&&M.minFilter!==wr||M.type===ss&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ln(T,M){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",N));let ce=M.source,Se=d.get(ce);Se===void 0&&(Se={},d.set(ce,Se));let ue=se(M);if(ue!==T.__cacheKey){Se[ue]===void 0&&(Se[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),Se[ue].usedTimes++;let ut=Se[T.__cacheKey];ut!==void 0&&(Se[T.__cacheKey].usedTimes--,ut.usedTimes===0&&R(M)),T.__cacheKey=ue,T.__webglTexture=Se[ue].texture}return Y}function pe(T,M,Y){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);let Se=ln(T,M),ue=M.source;t.bindTexture(ce,T.__webglTexture,i.TEXTURE0+Y);let ut=n.get(ue);if(ue.version!==ut.__version||Se===!0){t.activeTexture(i.TEXTURE0+Y);let Be=an.getPrimaries(an.workingColorSpace),it=M.colorSpace===Ks?null:an.getPrimaries(M.colorSpace),Zt=M.colorSpace===Ks||Be===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let we=S(M.image,!1,s.maxTextureSize);we=wt(M,we);let Ge=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),Mt=A(M.internalFormat,Ge,Ve,M.colorSpace,M.isVideoTexture);Nt(ce,M);let je,jt=M.mipmaps,kt=M.isVideoTexture!==!0,yn=ut.__version===void 0||Se===!0,O=ue.dataReady,We=H(M,we);if(M.isDepthTexture)Mt=E(M.format===Gr,M.type),yn&&(kt?t.texStorage2D(i.TEXTURE_2D,1,Mt,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Mt,we.width,we.height,0,Ge,Ve,null));else if(M.isDataTexture)if(jt.length>0){kt&&yn&&t.texStorage2D(i.TEXTURE_2D,We,Mt,jt[0].width,jt[0].height);for(let ae=0,xe=jt.length;ae<xe;ae++)je=jt[ae],kt?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,je.width,je.height,Ge,Ve,je.data):t.texImage2D(i.TEXTURE_2D,ae,Mt,je.width,je.height,0,Ge,Ve,je.data);M.generateMipmaps=!1}else kt?(yn&&t.texStorage2D(i.TEXTURE_2D,We,Mt,we.width,we.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,Ge,Ve,we.data)):t.texImage2D(i.TEXTURE_2D,0,Mt,we.width,we.height,0,Ge,Ve,we.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){kt&&yn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Mt,jt[0].width,jt[0].height,we.depth);for(let ae=0,xe=jt.length;ae<xe;ae++)if(je=jt[ae],M.format!==Oi)if(Ge!==null)if(kt){if(O)if(M.layerUpdates.size>0){let qe=_d(je.width,je.height,M.format,M.type);for(let Xe of M.layerUpdates){let Ut=je.data.subarray(Xe*qe/je.data.BYTES_PER_ELEMENT,(Xe+1)*qe/je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Xe,je.width,je.height,1,Ge,Ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,je.width,je.height,we.depth,Ge,je.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Mt,je.width,je.height,we.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,je.width,je.height,we.depth,Ge,Ve,je.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Mt,je.width,je.height,we.depth,0,Ge,Ve,je.data)}else{kt&&yn&&t.texStorage2D(i.TEXTURE_2D,We,Mt,jt[0].width,jt[0].height);for(let ae=0,xe=jt.length;ae<xe;ae++)je=jt[ae],M.format!==Oi?Ge!==null?kt?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,je.width,je.height,Ge,je.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Mt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,je.width,je.height,Ge,Ve,je.data):t.texImage2D(i.TEXTURE_2D,ae,Mt,je.width,je.height,0,Ge,Ve,je.data)}else if(M.isDataArrayTexture)if(kt){if(yn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Mt,we.width,we.height,we.depth),O)if(M.layerUpdates.size>0){let ae=_d(we.width,we.height,M.format,M.type);for(let xe of M.layerUpdates){let qe=we.data.subarray(xe*ae/we.data.BYTES_PER_ELEMENT,(xe+1)*ae/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,we.width,we.height,1,Ge,Ve,qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ge,Ve,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,we.width,we.height,we.depth,0,Ge,Ve,we.data);else if(M.isData3DTexture)kt?(yn&&t.texStorage3D(i.TEXTURE_3D,We,Mt,we.width,we.height,we.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ge,Ve,we.data)):t.texImage3D(i.TEXTURE_3D,0,Mt,we.width,we.height,we.depth,0,Ge,Ve,we.data);else if(M.isFramebufferTexture){if(yn)if(kt)t.texStorage2D(i.TEXTURE_2D,We,Mt,we.width,we.height);else{let ae=we.width,xe=we.height;for(let qe=0;qe<We;qe++)t.texImage2D(i.TEXTURE_2D,qe,Mt,ae,xe,0,Ge,Ve,null),ae>>=1,xe>>=1}}else if(jt.length>0){if(kt&&yn){let ae=$e(jt[0]);t.texStorage2D(i.TEXTURE_2D,We,Mt,ae.width,ae.height)}for(let ae=0,xe=jt.length;ae<xe;ae++)je=jt[ae],kt?O&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Ge,Ve,je):t.texImage2D(i.TEXTURE_2D,ae,Mt,Ge,Ve,je);M.generateMipmaps=!1}else if(kt){if(yn){let ae=$e(we);t.texStorage2D(i.TEXTURE_2D,We,Mt,ae.width,ae.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Ve,we)}else t.texImage2D(i.TEXTURE_2D,0,Mt,Ge,Ve,we);v(M)&&g(ce),ut.__version=ue.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ue(T,M,Y){if(M.image.length!==6)return;let ce=ln(T,M),Se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let ue=n.get(Se);if(Se.version!==ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);let ut=an.getPrimaries(an.workingColorSpace),Be=M.colorSpace===Ks?null:an.getPrimaries(M.colorSpace),it=M.colorSpace===Ks||ut===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Zt=M.isCompressedTexture||M.image[0].isCompressedTexture,we=M.image[0]&&M.image[0].isDataTexture,Ge=[];for(let xe=0;xe<6;xe++)!Zt&&!we?Ge[xe]=S(M.image[xe],!0,s.maxCubemapSize):Ge[xe]=we?M.image[xe].image:M.image[xe],Ge[xe]=wt(M,Ge[xe]);let Ve=Ge[0],Mt=r.convert(M.format,M.colorSpace),je=r.convert(M.type),jt=A(M.internalFormat,Mt,je,M.colorSpace),kt=M.isVideoTexture!==!0,yn=ue.__version===void 0||ce===!0,O=Se.dataReady,We=H(M,Ve);Nt(i.TEXTURE_CUBE_MAP,M);let ae;if(Zt){kt&&yn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,jt,Ve.width,Ve.height);for(let xe=0;xe<6;xe++){ae=Ge[xe].mipmaps;for(let qe=0;qe<ae.length;qe++){let Xe=ae[qe];M.format!==Oi?Mt!==null?kt?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,Xe.width,Xe.height,Mt,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,jt,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,Xe.width,Xe.height,Mt,je,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,jt,Xe.width,Xe.height,0,Mt,je,Xe.data)}}}else{if(ae=M.mipmaps,kt&&yn){ae.length>0&&We++;let xe=$e(Ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,jt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){kt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ge[xe].width,Ge[xe].height,Mt,je,Ge[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,jt,Ge[xe].width,Ge[xe].height,0,Mt,je,Ge[xe].data);for(let qe=0;qe<ae.length;qe++){let Ut=ae[qe].image[xe].image;kt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,Ut.width,Ut.height,Mt,je,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,jt,Ut.width,Ut.height,0,Mt,je,Ut.data)}}else{kt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Mt,je,Ge[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,jt,Mt,je,Ge[xe]);for(let qe=0;qe<ae.length;qe++){let Xe=ae[qe];kt?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,Mt,je,Xe.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,jt,Mt,je,Xe.image[xe])}}}v(M)&&g(i.TEXTURE_CUBE_MAP),ue.__version=Se.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ft(T,M,Y,ce,Se,ue){let ut=r.convert(Y.format,Y.colorSpace),Be=r.convert(Y.type),it=A(Y.internalFormat,ut,Be,Y.colorSpace),Zt=n.get(M),we=n.get(Y);if(we.__renderTarget=M,!Zt.__hasExternalTextures){let Ge=Math.max(1,M.width>>ue),Ve=Math.max(1,M.height>>ue);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,ue,it,Ge,Ve,M.depth,0,ut,Be,null):t.texImage2D(Se,ue,it,Ge,Ve,0,ut,Be,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Se,we.__webglTexture,0,Ee(M)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,Se,we.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(T,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ce=M.depthTexture,Se=ce&&ce.isDepthTexture?ce.type:null,ue=E(M.stencilBuffer,Se),ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=Ee(M);He(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,ue,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,T)}else{let ce=M.textures;for(let Se=0;Se<ce.length;Se++){let ue=ce[Se],ut=r.convert(ue.format,ue.colorSpace),Be=r.convert(ue.type),it=A(ue.internalFormat,ut,Be,ue.colorSpace),Zt=Ee(M);Y&&He(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,it,M.width,M.height):He(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,it,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,it,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(M.depthTexture);ce.__renderTarget=M,(!ce.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),_e(M.depthTexture,0);let Se=ce.__webglTexture,ue=Ee(M);if(M.depthTexture.format===kr)He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Se,0);else if(M.depthTexture.format===Gr)He(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function dt(T){let M=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ce=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let Se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",Se)};ce.addEventListener("dispose",Se),M.__depthDisposeCallback=Se}M.__boundDepthTexture=ce}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");st(M.__webglFramebuffer,T)}else if(Y){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=i.createRenderbuffer(),Te(M.__webglDepthbuffer[ce],T,!1);else{let Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Te(M.__webglDepthbuffer,T,!1);else{let ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(T,M,Y){let ce=n.get(T);M!==void 0&&ft(ce.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&dt(T)}function At(T){let M=T.texture,Y=n.get(T),ce=n.get(M);T.addEventListener("dispose",z);let Se=T.textures,ue=T.isWebGLCubeRenderTarget===!0,ut=Se.length>1;if(ut||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,a.memory.textures++),ue){Y.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Be]=[];for(let it=0;it<M.mipmaps.length;it++)Y.__webglFramebuffer[Be][it]=i.createFramebuffer()}else Y.__webglFramebuffer[Be]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Be=0;Be<M.mipmaps.length;Be++)Y.__webglFramebuffer[Be]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Be=0,it=Se.length;Be<it;Be++){let Zt=n.get(Se[Be]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&He(T)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Be=0;Be<Se.length;Be++){let it=Se[Be];Y.__webglColorRenderbuffer[Be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Be]);let Zt=r.convert(it.format,it.colorSpace),we=r.convert(it.type),Ge=A(it.internalFormat,Zt,we,it.colorSpace,T.isXRRenderTarget===!0),Ve=Ee(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Be])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,M);for(let Be=0;Be<6;Be++)if(M.mipmaps&&M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)ft(Y.__webglFramebuffer[Be][it],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it);else ft(Y.__webglFramebuffer[Be],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);v(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ut){for(let Be=0,it=Se.length;Be<it;Be++){let Zt=Se[Be],we=n.get(Zt);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),Nt(i.TEXTURE_2D,Zt),ft(Y.__webglFramebuffer,T,Zt,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,0),v(Zt)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Be=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Be=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Be,ce.__webglTexture),Nt(Be,M),M.mipmaps&&M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)ft(Y.__webglFramebuffer[it],T,M,i.COLOR_ATTACHMENT0,Be,it);else ft(Y.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Be,0);v(M)&&g(Be),t.unbindTexture()}T.depthBuffer&&dt(T)}function Me(T){let M=T.textures;for(let Y=0,ce=M.length;Y<ce;Y++){let Se=M[Y];if(v(Se)){let ue=D(T),ut=n.get(Se).__webglTexture;t.bindTexture(ue,ut),g(ue),t.unbindTexture()}}}let Ae=[],I=[];function pt(T){if(T.samples>0){if(He(T)===!1){let M=T.textures,Y=T.width,ce=T.height,Se=i.COLOR_BUFFER_BIT,ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(T),Be=M.length>1;if(Be)for(let it=0;it<M.length;it++)t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let it=0;it<M.length;it++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[it]);let Zt=n.get(M[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,Se,i.NEAREST),l===!0&&(Ae.length=0,I.length=0,Ae.push(i.COLOR_ATTACHMENT0+it),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ae.push(ue),I.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Be)for(let it=0;it<M.length;it++){t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,ut.__webglColorRenderbuffer[it]);let Zt=n.get(M[it]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,Zt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ee(T){return Math.min(s.maxSamples,T.samples)}function He(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function wt(T,M){let Y=T.colorSpace,ce=T.format,Se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Y!==Wr&&Y!==Ks&&(an.getTransfer(Y)===vn?(ce!==Oi||Se!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function $e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=ie,this.resetTextureUnits=de,this.setTexture2D=_e,this.setTexture2DArray=X,this.setTexture3D=Pe,this.setTextureCube=ee,this.rebindTextures=St,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=He}function $1(i,e){function t(n,s=Ks){let r,a=an.getTransfer(s);if(n===Rs)return i.UNSIGNED_BYTE;if(n===_u)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.BYTE;if(n===id)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===xu)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===ss)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===ad)return i.RGB;if(n===Oi)return i.RGBA;if(n===od)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===cd)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===bu)return i.RG_INTEGER;if(n===Su)return i.RGBA_INTEGER;if(n===dl||n===pl||n===ml||n===gl)if(a===vn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wu||n===Eu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ru||n===Cu||n===Pu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ru||n===Cu)return a===vn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Iu||n===Lu||n===Du||n===Uu||n===Fu||n===Nu||n===Bu||n===Ou||n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Iu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Du)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ou)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ku)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wu)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===qu||n===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===vn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===Zu||n===Yu||n===Ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J1={type:"move"},_l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),g=this._getHandJoint(u,S);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Q1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends qs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,d=null,f=null,_=null,S=new Ld,v=t.getContextAttributes(),g=null,D=null,A=[],E=[],H=new Le,N=null,z=new bi;z.viewport=new _n;let Z=new bi;Z.viewport=new _n;let R=[z,Z],w=new eu,P=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Ue=A[pe];return Ue===void 0&&(Ue=new _l,A[pe]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(pe){let Ue=A[pe];return Ue===void 0&&(Ue=new _l,A[pe]=Ue),Ue.getGripSpace()},this.getHand=function(pe){let Ue=A[pe];return Ue===void 0&&(Ue=new _l,A[pe]=Ue),Ue.getHandSpace()};function ie(pe){let Ue=E.indexOf(pe.inputSource);if(Ue===-1)return;let ft=A[Ue];ft!==void 0&&(ft.update(pe.inputSource,pe.frame,u||a),ft.dispatchEvent({type:pe.type,data:pe.inputSource}))}function se(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",_e);for(let pe=0;pe<A.length;pe++){let Ue=E[pe];Ue!==null&&(E[pe]=null,A[pe].disconnect(Ue))}P=null,de=null,S.reset(),e.setRenderTarget(g),f=null,d=null,m=null,s=null,D=null,ln.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){r=pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){o=pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(pe){u=pe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pe){if(s=pe,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",se),s.addEventListener("inputsourceschange",_e),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(H),s.renderState.layers===void 0){let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),D=new oi(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:Rs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Ue=null,ft=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?Gr:kr,ft=v.stencil?Qr:Er);let st={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};m=new XRWebGLBinding(s,t),d=m.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),D=new oi(d.textureWidth,d.textureHeight,{format:Oi,type:Rs,depthTexture:new $o(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),ln.setContext(s),ln.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function _e(pe){for(let Ue=0;Ue<pe.removed.length;Ue++){let ft=pe.removed[Ue],Te=E.indexOf(ft);Te>=0&&(E[Te]=null,A[Te].disconnect(ft))}for(let Ue=0;Ue<pe.added.length;Ue++){let ft=pe.added[Ue],Te=E.indexOf(ft);if(Te===-1){for(let dt=0;dt<A.length;dt++)if(dt>=E.length){E.push(ft),Te=dt;break}else if(E[dt]===null){E[dt]=ft,Te=dt;break}if(Te===-1)break}let st=A[Te];st&&st.connect(ft)}}let X=new V,Pe=new V;function ee(pe,Ue,ft){X.setFromMatrixPosition(Ue.matrixWorld),Pe.setFromMatrixPosition(ft.matrixWorld);let Te=X.distanceTo(Pe),st=Ue.projectionMatrix.elements,dt=ft.projectionMatrix.elements,St=st[14]/(st[10]-1),At=st[14]/(st[10]+1),Me=(st[9]+1)/st[5],Ae=(st[9]-1)/st[5],I=(st[8]-1)/st[0],pt=(dt[8]+1)/dt[0],Ee=St*I,He=St*pt,De=Te/(-I+pt),wt=De*-I;if(Ue.matrixWorld.decompose(pe.position,pe.quaternion,pe.scale),pe.translateX(wt),pe.translateZ(De),pe.matrixWorld.compose(pe.position,pe.quaternion,pe.scale),pe.matrixWorldInverse.copy(pe.matrixWorld).invert(),st[10]===-1)pe.projectionMatrix.copy(Ue.projectionMatrix),pe.projectionMatrixInverse.copy(Ue.projectionMatrixInverse);else{let $e=St+De,T=At+De,M=Ee-wt,Y=He+(Te-wt),ce=Me*At/T*$e,Se=Ae*At/T*$e;pe.projectionMatrix.makePerspective(M,Y,ce,Se,$e,T),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert()}}function Oe(pe,Ue){Ue===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Ue.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(s===null)return;let Ue=pe.near,ft=pe.far;S.texture!==null&&(S.depthNear>0&&(Ue=S.depthNear),S.depthFar>0&&(ft=S.depthFar)),w.near=Z.near=z.near=Ue,w.far=Z.far=z.far=ft,(P!==w.near||de!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,de=w.far),z.layers.mask=pe.layers.mask|2,Z.layers.mask=pe.layers.mask|4,w.layers.mask=z.layers.mask|Z.layers.mask;let Te=pe.parent,st=w.cameras;Oe(w,Te);for(let dt=0;dt<st.length;dt++)Oe(st[dt],Te);st.length===2?ee(w,z,Z):w.projectionMatrix.copy(z.projectionMatrix),ze(pe,w,Te)};function ze(pe,Ue,ft){ft===null?pe.matrix.copy(Ue.matrixWorld):(pe.matrix.copy(ft.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Ue.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Ue.projectionMatrix),pe.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=Tc*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(pe){l=pe,d!==null&&(d.fixedFoveation=pe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=pe)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let at=null;function Nt(pe,Ue){if(h=Ue.getViewerPose(u||a),_=Ue,h!==null){let ft=h.views;f!==null&&(e.setRenderTargetFramebuffer(D,f.framebuffer),e.setRenderTarget(D));let Te=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,Te=!0);for(let dt=0;dt<ft.length;dt++){let St=ft[dt],At=null;if(f!==null)At=f.getViewport(St);else{let Ae=m.getViewSubImage(d,St);At=Ae.viewport,dt===0&&(e.setRenderTargetTextures(D,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(D))}let Me=R[dt];Me===void 0&&(Me=new bi,Me.layers.enable(dt),Me.viewport=new _n,R[dt]=Me),Me.matrix.fromArray(St.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(St.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(At.x,At.y,At.width,At.height),dt===0&&(w.matrix.copy(Me.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Te===!0&&w.cameras.push(Me)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let dt=m.getDepthInformation(ft[0]);dt&&dt.isValid&&dt.texture&&S.init(e,dt,s.renderState)}}for(let ft=0;ft<A.length;ft++){let Te=E[ft],st=A[ft];Te!==null&&st!==void 0&&st.update(Te,Ue,u||a)}at&&at(pe,Ue),Ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ue}),_=null}let ln=new P0;ln.setAnimationLoop(Nt),this.setAnimationLoop=function(pe){at=pe},this.dispose=function(){}}},na=new ns,eM=new zn;function tM(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,md(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,D,A,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),m(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,E)):g.isMeshMatcapMaterial?(r(v,g),_(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),S(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,D,A):g.isSpriteMaterial?u(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===xi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===xi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let D=e.get(g),A=D.envMap,E=D.envMapRotation;A&&(v.envMap.value=A,na.copy(E),na.x*=-1,na.y*=-1,na.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(na.y*=-1,na.z*=-1),v.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(na)),v.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,D,A){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*D,v.scale.value=A*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function m(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,D){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=D.texture,v.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,g){g.matcap&&(v.matcap.value=g.matcap)}function S(v,g){let D=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(D.matrixWorld),v.nearDistance.value=D.shadow.camera.near,v.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,A){let E=A.program;n.uniformBlockBinding(D,E)}function u(D,A){let E=s[D.id];E===void 0&&(_(D),E=h(D),s[D.id]=E,D.addEventListener("dispose",v));let H=A.program;n.updateUBOMapping(D,H);let N=e.render.frame;r[D.id]!==N&&(d(D),r[D.id]=N)}function h(D){let A=m();D.__bindingPointIndex=A;let E=i.createBuffer(),H=D.__size,N=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,H,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function m(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(D){let A=s[D.id],E=D.uniforms,H=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let N=0,z=E.length;N<z;N++){let Z=Array.isArray(E[N])?E[N]:[E[N]];for(let R=0,w=Z.length;R<w;R++){let P=Z[R];if(f(P,N,R,H)===!0){let de=P.__offset,ie=Array.isArray(P.value)?P.value:[P.value],se=0;for(let _e=0;_e<ie.length;_e++){let X=ie[_e],Pe=S(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,de+se,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,se),se+=Pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,de,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(D,A,E,H){let N=D.value,z=A+"_"+E;if(H[z]===void 0)return typeof N=="number"||typeof N=="boolean"?H[z]=N:H[z]=N.clone(),!0;{let Z=H[z];if(typeof N=="number"||typeof N=="boolean"){if(Z!==N)return H[z]=N,!0}else if(Z.equals(N)===!1)return Z.copy(N),!0}return!1}function _(D){let A=D.uniforms,E=0,H=16;for(let z=0,Z=A.length;z<Z;z++){let R=Array.isArray(A[z])?A[z]:[A[z]];for(let w=0,P=R.length;w<P;w++){let de=R[w],ie=Array.isArray(de.value)?de.value:[de.value];for(let se=0,_e=ie.length;se<_e;se++){let X=ie[se],Pe=S(X),ee=E%H,Oe=ee%Pe.boundary,ze=ee+Oe;E+=Oe,ze!==0&&H-ze<Pe.storage&&(E+=H-ze),de.__data=new Float32Array(Pe.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=E,E+=Pe.storage}}}let N=E%H;return N>0&&(E+=H-N),D.__size=E,D.__cache={},this}function S(D){let A={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(A.boundary=4,A.storage=4):D.isVector2?(A.boundary=8,A.storage=8):D.isVector3||D.isColor?(A.boundary=16,A.storage=12):D.isVector4?(A.boundary=16,A.storage=16):D.isMatrix3?(A.boundary=48,A.storage=48):D.isMatrix4?(A.boundary=64,A.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),A}function v(D){let A=D.target;A.removeEventListener("dispose",v);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let D in s)i.deleteBuffer(s[D]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var th=class{constructor(e={}){let{canvas:t=Qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),S=new Int32Array(4),v=null,g=null,D=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vi,this.toneMapping=Ys,this.toneMappingExposure=1;let E=this,H=!1,N=0,z=0,Z=null,R=-1,w=null,P=new _n,de=new _n,ie=null,se=new zt(0),_e=0,X=t.width,Pe=t.height,ee=1,Oe=null,ze=null,at=new _n(0,0,X,Pe),Nt=new _n(0,0,X,Pe),ln=!1,pe=new Yo,Ue=!1,ft=!1,Te=new zn,st=new zn,dt=new V,St=new _n,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ae(){return Z===null?ee:1}let I=n;function pt(b,G){return t.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),I===null){let G="webgl2";if(I=pt(G,b),I===null)throw pt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ee,He,De,wt,$e,T,M,Y,ce,Se,ue,ut,Be,it,Zt,we,Ge,Ve,Mt,je,jt,kt,yn,O;function We(){Ee=new _y(I),Ee.init(),kt=new $1(I,Ee),He=new dy(I,Ee,e,kt),De=new Y1(I,Ee),He.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),wt=new by(I),$e=new F1,T=new K1(I,Ee,De,$e,He,kt,wt),M=new my(E),Y=new xy(E),ce=new Cv(I),yn=new hy(I,ce),Se=new yy(I,ce,wt,yn),ue=new wy(I,Se,ce,wt),Mt=new Sy(I,He,T),we=new py($e),ut=new U1(E,M,Y,Ee,He,yn,we),Be=new tM(E,$e),it=new B1,Zt=new G1(Ee),Ve=new uy(E,M,Y,De,ue,f,l),Ge=new X1(E,ue,He),O=new nM(I,wt,He,De),je=new fy(I,Ee,wt),jt=new My(I,Ee,wt),wt.programs=ut.programs,E.capabilities=He,E.extensions=Ee,E.properties=$e,E.renderLists=it,E.shadowMap=Ge,E.state=De,E.info=wt}We();let ae=new Dd(E,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=Ee.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ee.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(b){b!==void 0&&(ee=b,this.setSize(X,Pe,!1))},this.getSize=function(b){return b.set(X,Pe)},this.setSize=function(b,G,j=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Pe=G,t.width=Math.floor(b*ee),t.height=Math.floor(G*ee),j===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(X*ee,Pe*ee).floor()},this.setDrawingBufferSize=function(b,G,j){X=b,Pe=G,ee=j,t.width=Math.floor(b*j),t.height=Math.floor(G*j),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(at)},this.setViewport=function(b,G,j,J){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,G,j,J),De.viewport(P.copy(at).multiplyScalar(ee).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,G,j,J){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,G,j,J),De.scissor(de.copy(Nt).multiplyScalar(ee).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(b){De.setScissorTest(ln=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(b=!0,G=!0,j=!0){let J=0;if(b){let q=!1;if(Z!==null){let Ie=Z.texture.format;q=Ie===Su||Ie===bu||Ie===Mu}if(q){let Ie=Z.texture.type,Ke=Ie===Rs||Ie===Er||Ie===Ja||Ie===Qr||Ie===_u||Ie===yu,Je=Ve.getClearColor(),ot=Ve.getClearAlpha(),mt=Je.r,yt=Je.g,ht=Je.b;Ke?(_[0]=mt,_[1]=yt,_[2]=ht,_[3]=ot,I.clearBufferuiv(I.COLOR,0,_)):(S[0]=mt,S[1]=yt,S[2]=ht,S[3]=ot,I.clearBufferiv(I.COLOR,0,S))}else J|=I.COLOR_BUFFER_BIT}G&&(J|=I.DEPTH_BUFFER_BIT),j&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Ve.dispose(),it.dispose(),Zt.dispose(),$e.dispose(),M.dispose(),Y.dispose(),ue.dispose(),yn.dispose(),O.dispose(),ut.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ro),ae.removeEventListener("sessionend",Ml),Zn.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function qe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let b=wt.autoReset,G=Ge.enabled,j=Ge.autoUpdate,J=Ge.needsUpdate,q=Ge.type;We(),wt.autoReset=b,Ge.enabled=G,Ge.autoUpdate=j,Ge.needsUpdate=J,Ge.type=q}function Xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ut(b){let G=b.target;G.removeEventListener("dispose",Ut),Mn(G)}function Mn(b){Qn(b),$e.remove(b)}function Qn(b){let G=$e.get(b).programs;G!==void 0&&(G.forEach(function(j){ut.releaseProgram(j)}),b.isShaderMaterial&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,j,J,q,Ie){G===null&&(G=At);let Ke=q.isMesh&&q.matrixWorld.determinant()<0,Je=as(b,G,j,J,q);De.setMaterial(J,Ke);let ot=j.index,mt=1;if(J.wireframe===!0){if(ot=Se.getWireframeAttribute(j),ot===void 0)return;mt=2}let yt=j.drawRange,ht=j.attributes.position,Wt=yt.start*mt,un=(yt.start+yt.count)*mt;Ie!==null&&(Wt=Math.max(Wt,Ie.start*mt),un=Math.min(un,(Ie.start+Ie.count)*mt)),ot!==null?(Wt=Math.max(Wt,0),un=Math.min(un,ot.count)):ht!=null&&(Wt=Math.max(Wt,0),un=Math.min(un,ht.count));let Kn=un-Wt;if(Kn<0||Kn===1/0)return;yn.setup(q,J,Je,j,ot);let Ln,Jt=je;if(ot!==null&&(Ln=ce.get(ot),Jt=jt,Jt.setIndex(Ln)),q.isMesh)J.wireframe===!0?(De.setLineWidth(J.wireframeLinewidth*Ae()),Jt.setMode(I.LINES)):Jt.setMode(I.TRIANGLES);else if(q.isLine){let vt=J.linewidth;vt===void 0&&(vt=1),De.setLineWidth(vt*Ae()),q.isLineSegments?Jt.setMode(I.LINES):q.isLineLoop?Jt.setMode(I.LINE_LOOP):Jt.setMode(I.LINE_STRIP)}else q.isPoints?Jt.setMode(I.POINTS):q.isSprite&&Jt.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Jt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Jt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vt=q._multiDrawStarts,xn=q._multiDrawCounts,Qt=q._multiDrawCount,Hi=ot?ce.get(ot).bytesPerElement:1,Ps=$e.get(J).currentProgram.getUniforms();for(let hi=0;hi<Qt;hi++)Ps.setValue(I,"_gl_DrawID",hi),Jt.render(vt[hi]/Hi,xn[hi])}else if(q.isInstancedMesh)Jt.renderInstances(Wt,Kn,q.count);else if(j.isInstancedBufferGeometry){let vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xn=Math.min(j.instanceCount,vt);Jt.renderInstances(Wt,Kn,xn)}else Jt.render(Wt,Kn)};function cn(b,G,j){b.transparent===!0&&b.side===li&&b.forceSinglePass===!1?(b.side=xi,b.needsUpdate=!0,bn(b,G,j),b.side=ps,b.needsUpdate=!0,bn(b,G,j),b.side=li):bn(b,G,j)}this.compile=function(b,G,j=null){j===null&&(j=b),g=Zt.get(j),g.init(G),A.push(g),j.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),b!==j&&b.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let J=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ie=q.material;if(Ie)if(Array.isArray(Ie))for(let Ke=0;Ke<Ie.length;Ke++){let Je=Ie[Ke];cn(Je,j,q),J.add(Je)}else cn(Ie,j,q),J.add(Ie)}),A.pop(),g=null,J},this.compileAsync=function(b,G,j=null){let J=this.compile(b,G,j);return new Promise(q=>{function Ie(){if(J.forEach(function(Ke){$e.get(Ke).currentProgram.isReady()&&J.delete(Ke)}),J.size===0){q(b);return}setTimeout(Ie,10)}Ee.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Ti=null;function zi(b){Ti&&Ti(b)}function ro(){Zn.stop()}function Ml(){Zn.start()}let Zn=new P0;Zn.setAnimationLoop(zi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(b){Ti=b,ae.setAnimationLoop(b),b===null?Zn.stop():Zn.start()},ae.addEventListener("sessionstart",ro),ae.addEventListener("sessionend",Ml),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(G),G=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,G,Z),g=Zt.get(b,A.length),g.init(G),A.push(g),st.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),pe.setFromProjectionMatrix(st),ft=this.localClippingEnabled,Ue=we.init(this.clippingPlanes,ft),v=it.get(b,D.length),v.init(),D.push(v),ae.enabled===!0&&ae.isPresenting===!0){let Ie=E.xr.getDepthSensingMesh();Ie!==null&&ra(Ie,G,-1/0,E.sortObjects)}ra(b,G,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(Oe,ze),Me=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Me&&Ve.addToRenderList(v,b),this.info.render.frame++,Ue===!0&&we.beginShadows();let j=g.state.shadowsArray;Ge.render(j,b,G),Ue===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=v.opaque,q=v.transmissive;if(g.setupLights(),G.isArrayCamera){let Ie=G.cameras;if(q.length>0)for(let Ke=0,Je=Ie.length;Ke<Je;Ke++){let ot=Ie[Ke];Sl(J,q,b,ot)}Me&&Ve.render(b);for(let Ke=0,Je=Ie.length;Ke<Je;Ke++){let ot=Ie[Ke];bl(v,b,ot,ot.viewport)}}else q.length>0&&Sl(J,q,b,G),Me&&Ve.render(b),bl(v,b,G);Z!==null&&(T.updateMultisampleRenderTarget(Z),T.updateRenderTargetMipmap(Z)),b.isScene===!0&&b.onAfterRender(E,b,G),yn.resetDefaultState(),R=-1,w=null,A.pop(),A.length>0?(g=A[A.length-1],Ue===!0&&we.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?v=D[D.length-1]:v=null};function ra(b,G,j,J){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||pe.intersectsSprite(b)){J&&St.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let Ke=ue.update(b),Je=b.material;Je.visible&&v.push(b,Ke,Je,j,St.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||pe.intersectsObject(b))){let Ke=ue.update(b),Je=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),St.copy(b.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),St.copy(Ke.boundingSphere.center)),St.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Je)){let ot=Ke.groups;for(let mt=0,yt=ot.length;mt<yt;mt++){let ht=ot[mt],Wt=Je[ht.materialIndex];Wt&&Wt.visible&&v.push(b,Ke,Wt,j,St.z,ht)}}else Je.visible&&v.push(b,Ke,Je,j,St.z,null)}}let Ie=b.children;for(let Ke=0,Je=Ie.length;Ke<Je;Ke++)ra(Ie[Ke],G,j,J)}function bl(b,G,j,J){let q=b.opaque,Ie=b.transmissive,Ke=b.transparent;g.setupLightsView(j),Ue===!0&&we.setGlobalState(E.clippingPlanes,j),J&&De.viewport(P.copy(J)),q.length>0&&ki(q,G,j),Ie.length>0&&ki(Ie,G,j),Ke.length>0&&ki(Ke,G,j),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Sl(b,G,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new oi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Li:Rs,minFilter:wr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:an.workingColorSpace}));let Ie=g.state.transmissionRenderTarget[J.id],Ke=J.viewport||P;Ie.setSize(Ke.z,Ke.w);let Je=E.getRenderTarget();E.setRenderTarget(Ie),E.getClearColor(se),_e=E.getClearAlpha(),_e<1&&E.setClearColor(16777215,.5),E.clear(),Me&&Ve.render(j);let ot=E.toneMapping;E.toneMapping=Ys;let mt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),Ue===!0&&we.setGlobalState(E.clippingPlanes,J),ki(b,j,J),T.updateMultisampleRenderTarget(Ie),T.updateRenderTargetMipmap(Ie),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let ht=0,Wt=G.length;ht<Wt;ht++){let un=G[ht],Kn=un.object,Ln=un.geometry,Jt=un.material,vt=un.group;if(Jt.side===li&&Kn.layers.test(J.layers)){let xn=Jt.side;Jt.side=xi,Jt.needsUpdate=!0,aa(Kn,j,J,Ln,Jt,vt),Jt.side=xn,Jt.needsUpdate=!0,yt=!0}}yt===!0&&(T.updateMultisampleRenderTarget(Ie),T.updateRenderTargetMipmap(Ie))}E.setRenderTarget(Je),E.setClearColor(se,_e),mt!==void 0&&(J.viewport=mt),E.toneMapping=ot}function ki(b,G,j){let J=G.isScene===!0?G.overrideMaterial:null;for(let q=0,Ie=b.length;q<Ie;q++){let Ke=b[q],Je=Ke.object,ot=Ke.geometry,mt=J===null?Ke.material:J,yt=Ke.group;Je.layers.test(j.layers)&&aa(Je,G,j,ot,mt,yt)}}function aa(b,G,j,J,q,Ie){b.onBeforeRender(E,G,j,J,q,Ie),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(E,G,j,J,b,Ie),q.transparent===!0&&q.side===li&&q.forceSinglePass===!1?(q.side=xi,q.needsUpdate=!0,E.renderBufferDirect(j,G,J,q,b,Ie),q.side=ps,q.needsUpdate=!0,E.renderBufferDirect(j,G,J,q,b,Ie),q.side=li):E.renderBufferDirect(j,G,J,q,b,Ie),b.onAfterRender(E,G,j,J,q,Ie)}function bn(b,G,j){G.isScene!==!0&&(G=At);let J=$e.get(b),q=g.state.lights,Ie=g.state.shadowsArray,Ke=q.state.version,Je=ut.getParameters(b,q.state,Ie,G,j),ot=ut.getProgramCacheKey(Je),mt=J.programs;J.environment=b.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(b.isMeshStandardMaterial?Y:M).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,mt===void 0&&(b.addEventListener("dispose",Ut),mt=new Map,J.programs=mt);let yt=mt.get(ot);if(yt!==void 0){if(J.currentProgram===yt&&J.lightsStateVersion===Ke)return et(b,Je),yt}else Je.uniforms=ut.getUniforms(b),b.onBeforeCompile(Je,E),yt=ut.acquireProgram(Je,ot),mt.set(ot,yt),J.uniforms=Je.uniforms;let ht=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ht.clippingPlanes=we.uniform),et(b,Je),J.needsLights=_i(b),J.lightsStateVersion=Ke,J.needsLights&&(ht.ambientLightColor.value=q.state.ambient,ht.lightProbe.value=q.state.probe,ht.directionalLights.value=q.state.directional,ht.directionalLightShadows.value=q.state.directionalShadow,ht.spotLights.value=q.state.spot,ht.spotLightShadows.value=q.state.spotShadow,ht.rectAreaLights.value=q.state.rectArea,ht.ltc_1.value=q.state.rectAreaLTC1,ht.ltc_2.value=q.state.rectAreaLTC2,ht.pointLights.value=q.state.point,ht.pointLightShadows.value=q.state.pointShadow,ht.hemisphereLights.value=q.state.hemi,ht.directionalShadowMap.value=q.state.directionalShadowMap,ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ht.spotShadowMap.value=q.state.spotShadowMap,ht.spotLightMatrix.value=q.state.spotLightMatrix,ht.spotLightMap.value=q.state.spotLightMap,ht.pointShadowMap.value=q.state.pointShadowMap,ht.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=yt,J.uniformsList=null,yt}function Rt(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=to.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function et(b,G){let j=$e.get(b);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function as(b,G,j,J,q){G.isScene!==!0&&(G=At),T.resetTextureUnits();let Ie=G.fog,Ke=J.isMeshStandardMaterial?G.environment:null,Je=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Wr,ot=(J.isMeshStandardMaterial?Y:M).get(J.envMap||Ke),mt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,yt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ht=!!j.morphAttributes.position,Wt=!!j.morphAttributes.normal,un=!!j.morphAttributes.color,Kn=Ys;J.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Kn=E.toneMapping);let Ln=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=Ln!==void 0?Ln.length:0,vt=$e.get(J),xn=g.state.lights;if(Ue===!0&&(ft===!0||b!==w)){let ni=b===w&&J.id===R;we.setState(J,b,ni)}let Qt=!1;J.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==xn.state.version||vt.outputColorSpace!==Je||q.isBatchedMesh&&vt.batching===!1||!q.isBatchedMesh&&vt.batching===!0||q.isBatchedMesh&&vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&vt.instancing===!1||!q.isInstancedMesh&&vt.instancing===!0||q.isSkinnedMesh&&vt.skinning===!1||!q.isSkinnedMesh&&vt.skinning===!0||q.isInstancedMesh&&vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&vt.instancingMorph===!1&&q.morphTexture!==null||vt.envMap!==ot||J.fog===!0&&vt.fog!==Ie||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==we.numPlanes||vt.numIntersection!==we.numIntersection)||vt.vertexAlphas!==mt||vt.vertexTangents!==yt||vt.morphTargets!==ht||vt.morphNormals!==Wt||vt.morphColors!==un||vt.toneMapping!==Kn||vt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,vt.__version=J.version);let Hi=vt.currentProgram;Qt===!0&&(Hi=bn(J,G,q));let Ps=!1,hi=!1,Dn=!1,Re=Hi.getUniforms(),Rn=vt.uniforms;if(De.useProgram(Hi.program)&&(Ps=!0,hi=!0,Dn=!0),J.id!==R&&(R=J.id,hi=!0),Ps||w!==b){De.buffers.depth.getReversed()?(Te.copy(b.projectionMatrix),e0(Te),t0(Te),Re.setValue(I,"projectionMatrix",Te)):Re.setValue(I,"projectionMatrix",b.projectionMatrix),Re.setValue(I,"viewMatrix",b.matrixWorldInverse);let ii=Re.map.cameraPosition;ii!==void 0&&ii.setValue(I,dt.setFromMatrixPosition(b.matrixWorld)),He.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Re.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,hi=!0,Dn=!0)}if(q.isSkinnedMesh){Re.setOptional(I,q,"bindMatrix"),Re.setOptional(I,q,"bindMatrixInverse");let ni=q.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),Re.setValue(I,"boneTexture",ni.boneTexture,T))}q.isBatchedMesh&&(Re.setOptional(I,q,"batchingTexture"),Re.setValue(I,"batchingTexture",q._matricesTexture,T),Re.setOptional(I,q,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",q._indirectTexture,T),Re.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",q._colorsTexture,T));let Ai=j.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&Mt.update(q,j,Hi),(hi||vt.receiveShadow!==q.receiveShadow)&&(vt.receiveShadow=q.receiveShadow,Re.setValue(I,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Rn.envMap.value=ot,Rn.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Rn.envMapIntensity.value=G.environmentIntensity),hi&&(Re.setValue(I,"toneMappingExposure",E.toneMappingExposure),vt.needsLights&&Yn(Rn,Dn),Ie&&J.fog===!0&&Be.refreshFogUniforms(Rn,Ie),Be.refreshMaterialUniforms(Rn,J,ee,Pe,g.state.transmissionRenderTarget[b.id]),to.upload(I,Rt(vt),Rn,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(to.upload(I,Rt(vt),Rn,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Re.setValue(I,"center",q.center),Re.setValue(I,"modelViewMatrix",q.modelViewMatrix),Re.setValue(I,"normalMatrix",q.normalMatrix),Re.setValue(I,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ni=J.uniformsGroups;for(let ii=0,la=ni.length;ii<la;ii++){let os=ni[ii];O.update(os,Hi),O.bind(os,Hi)}}return Hi}function Yn(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function _i(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,G,j){$e.get(b.texture).__webglTexture=G,$e.get(b.depthTexture).__webglTexture=j;let J=$e.get(b);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let j=$e.get(b);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,j=0){Z=b,N=G,z=j;let J=!0,q=null,Ie=!1,Ke=!1;if(b){let ot=$e.get(b);if(ot.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(ot.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(ot.__hasExternalTextures)T.rebindTextures(b,$e.get(b.texture).__webglTexture,$e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ht=b.depthTexture;if(ot.__boundDepthTexture!==ht){if(ht!==null&&$e.has(ht)&&(b.width!==ht.image.width||b.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let mt=b.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Ke=!0);let yt=$e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(yt[G])?q=yt[G][j]:q=yt[G],Ie=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?q=$e.get(b).__webglMultisampledFramebuffer:Array.isArray(yt)?q=yt[j]:q=yt,P.copy(b.viewport),de.copy(b.scissor),ie=b.scissorTest}else P.copy(at).multiplyScalar(ee).floor(),de.copy(Nt).multiplyScalar(ee).floor(),ie=ln;if(De.bindFramebuffer(I.FRAMEBUFFER,q)&&J&&De.drawBuffers(b,q),De.viewport(P),De.scissor(de),De.setScissorTest(ie),Ie){let ot=$e.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,ot.__webglTexture,j)}else if(Ke){let ot=$e.get(b.texture),mt=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.__webglTexture,j||0,mt)}R=-1},this.readRenderTargetPixels=function(b,G,j,J,q,Ie,Ke){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ke!==void 0&&(Je=Je[Ke]),Je){De.bindFramebuffer(I.FRAMEBUFFER,Je);try{let ot=b.texture,mt=ot.format,yt=ot.type;if(!He.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-J&&j>=0&&j<=b.height-q&&I.readPixels(G,j,J,q,kt.convert(mt),kt.convert(yt),Ie)}finally{let ot=Z!==null?$e.get(Z).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(b,G,j,J,q,Ie,Ke){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ke!==void 0&&(Je=Je[Ke]),Je){let ot=b.texture,mt=ot.format,yt=ot.type;if(!He.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-J&&j>=0&&j<=b.height-q){De.bindFramebuffer(I.FRAMEBUFFER,Je);let ht=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ht),I.bufferData(I.PIXEL_PACK_BUFFER,Ie.byteLength,I.STREAM_READ),I.readPixels(G,j,J,q,kt.convert(mt),kt.convert(yt),0);let Wt=Z!==null?$e.get(Z).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,Wt);let un=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await jm(I,un,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ht),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ie),I.deleteBuffer(ht),I.deleteSync(un),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,j=0){b.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let J=Math.pow(2,-j),q=Math.floor(b.image.width*J),Ie=Math.floor(b.image.height*J),Ke=G!==null?G.x:0,Je=G!==null?G.y:0;T.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Ke,Je,q,Ie),De.unbindTexture()};let Ar=I.createFramebuffer(),oa=I.createFramebuffer();this.copyTextureToTexture=function(b,G,j=null,J=null,q=0,Ie=null){b.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,b=arguments[1],G=arguments[2],Ie=arguments[3]||0,j=null),Ie===null&&(q!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=q,q=0):Ie=0);let Ke,Je,ot,mt,yt,ht,Wt,un,Kn,Ln=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(j!==null)Ke=j.max.x-j.min.x,Je=j.max.y-j.min.y,ot=j.isBox3?j.max.z-j.min.z:1,mt=j.min.x,yt=j.min.y,ht=j.isBox3?j.min.z:0;else{let Ai=Math.pow(2,-q);Ke=Math.floor(Ln.width*Ai),Je=Math.floor(Ln.height*Ai),b.isDataArrayTexture?ot=Ln.depth:b.isData3DTexture?ot=Math.floor(Ln.depth*Ai):ot=1,mt=0,yt=0,ht=0}J!==null?(Wt=J.x,un=J.y,Kn=J.z):(Wt=0,un=0,Kn=0);let Jt=kt.convert(G.format),vt=kt.convert(G.type),xn;G.isData3DTexture?(T.setTexture3D(G,0),xn=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),xn=I.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),xn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Qt=I.getParameter(I.UNPACK_ROW_LENGTH),Hi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ps=I.getParameter(I.UNPACK_SKIP_PIXELS),hi=I.getParameter(I.UNPACK_SKIP_ROWS),Dn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ln.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ln.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,mt),I.pixelStorei(I.UNPACK_SKIP_ROWS,yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ht);let Re=b.isDataArrayTexture||b.isData3DTexture,Rn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Ai=$e.get(b),ni=$e.get(G),ii=$e.get(Ai.__renderTarget),la=$e.get(ni.__renderTarget);De.bindFramebuffer(I.READ_FRAMEBUFFER,ii.__webglFramebuffer),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,la.__webglFramebuffer);for(let os=0;os<ot;os++)Re&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$e.get(b).__webglTexture,q,ht+os),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$e.get(G).__webglTexture,Ie,Kn+os)),I.blitFramebuffer(mt,yt,Ke,Je,Wt,un,Ke,Je,I.DEPTH_BUFFER_BIT,I.NEAREST);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||$e.has(b)){let Ai=$e.get(b),ni=$e.get(G);De.bindFramebuffer(I.READ_FRAMEBUFFER,Ar),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,oa);for(let ii=0;ii<ot;ii++)Re?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ai.__webglTexture,q,ht+ii):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ai.__webglTexture,q),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ni.__webglTexture,Ie,Kn+ii):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ni.__webglTexture,Ie),q!==0?I.blitFramebuffer(mt,yt,Ke,Je,Wt,un,Ke,Je,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(xn,Ie,Wt,un,Kn+ii,mt,yt,Ke,Je):I.copyTexSubImage2D(xn,Ie,Wt,un,mt,yt,Ke,Je);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(xn,Ie,Wt,un,Kn,Ke,Je,ot,Jt,vt,Ln.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(xn,Ie,Wt,un,Kn,Ke,Je,ot,Jt,Ln.data):I.texSubImage3D(xn,Ie,Wt,un,Kn,Ke,Je,ot,Jt,vt,Ln):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ie,Wt,un,Ke,Je,Jt,vt,Ln.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ie,Wt,un,Ln.width,Ln.height,Jt,Ln.data):I.texSubImage2D(I.TEXTURE_2D,Ie,Wt,un,Ke,Je,Jt,vt,Ln);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Hi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ps),I.pixelStorei(I.UNPACK_SKIP_ROWS,hi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Dn),Ie===0&&G.generateMipmaps&&I.generateMipmap(xn),De.unbindTexture()},this.copyTextureToTexture3D=function(b,G,j=null,J=null,q=0){return b.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,b=arguments[2],G=arguments[3],q=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,j,J,q)},this.initRenderTarget=function(b){$e.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),De.unbindTexture()},this.resetState=function(){N=0,z=0,Z=null,De.reset(),yn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};var ih={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sM=new Ka(-1,1,1,-1,0,1),Fd=class extends Tn{constructor(){super(),this.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new In([0,2,0,0,2,0],2))}},rM=new Fd,Tr=class{constructor(e){this._mesh=new fn(rM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var io=class extends Ki{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$s.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Tr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yl=class extends Ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sh=class extends Ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new io(ih),this.copyPass.material.blending=ms,this.clock=new Kr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yl!==void 0&&(a instanceof yl?n=!0:a instanceof sh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ah=class extends Ki{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var F0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var so=class i extends Ki{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(r,a,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let d=new oi(r,a,{type:Li});d.texture.name="UnrealBloomPass.h"+m,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new oi(r,a,{type:Li});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=F0;this.highPassUniforms=$s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ih;this.copyUniforms=$s.clone(h.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Sr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new zt,this.oldClearAlpha=1,this.basic=new Xr,this.fsQuad=new Tr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};so.BlurDirectionX=new Le(1,0);so.BlurDirectionY=new Le(0,1);var N0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var oh=class extends Ki{constructor(){super();let e=N0;this.uniforms=$s.clone(e.uniforms),this.material=new ol({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Tr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},an.getTransfer(this._outputColorSpace)===vn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===du?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$a&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=V,h=(c,p,x)=>new u(c,p,x),m=Math.PI*2,d=(c,p,x)=>Math.min(x,Math.max(p,c)),f=(c,p,x)=>{let y=d((x-c)/(p-c),0,1);return y*y*(3-2*y)},_=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let p=0;p<4;p++)c+=_();return(c-2)*.87},v=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new zt().setRGB(c[0],c[1],c[2],vi));function g(c,p){c=d(c,0,1)*6;let x=Math.min(5,Math.floor(c));return(p||new zt).copy(v[x]).lerp(v[x+1],c-x)}let D=new zt(1,.97,.92),A=c=>1.47+.15*c,E=1.05,H={x:0,z:.34};function N(c){let p=[];for(let x=0;x<3;x++){let y=c+x*m/3;p.push([H.x+E*Math.cos(y),H.z+E*Math.sin(y)])}return p}function z(c,p,x,y,C,k){let W=-(c*x+p*y),B=C/k,K=1-B*B*(1-W*W);if(K<0)return null;let Q=B*W-Math.sqrt(K);return[B*c+Q*x,B*p+Q*y]}function Z(c,p){let x=N(c),y=-50,C=0,k=1,W=0,B=!1,K=[];for(let Q=0;Q<6;Q++){let te=null;for(let me=0;me<3;me++){let he=x[me],ye=x[(me+1)%3],Fe=ye[0]-he[0],Qe=ye[1]-he[1],ct=k*Qe-W*Fe;if(Math.abs(ct)<1e-9)continue;let tt=((he[0]-y)*Qe-(he[1]-C)*Fe)/ct,Ft=((he[0]-y)*W-(he[1]-C)*k)/ct;if(tt>1e-6&&Ft>=0&&Ft<=1&&(!te||tt<te.t)){let nt=Qe,_t=-Fe,gt=Math.hypot(nt,_t);nt/=gt,_t/=gt;let rn=(he[0]+ye[0])/2-H.x,dn=(he[1]+ye[1])/2-H.z;nt*rn+_t*dn<0&&(nt=-nt,_t=-_t),te={t:tt,nx:nt,nz:_t,s:Ft,k:me}}}if(!te)return null;if(y+=k*te.t,C+=W*te.t,K.push([y,C,te.s,te.k]),B){let me=z(k,W,-te.nx,-te.nz,p,1);if(me)return{ein:K[0],aus:[y,C],d:me};let he=k*te.nx+W*te.nz;k-=2*he*te.nx,W-=2*he*te.nz}else{let me=z(k,W,te.nx,te.nz,1,p);if(!me)return null;k=me[0],W=me[1],B=!0}}return null}let R=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let p=Z(c,A(.5));if(!p)continue;let x=Math.atan2(p.d[1],p.d[0]);x>.2&&x<w&&p.ein[2]>.3&&p.ein[2]<.7&&(w=x,R=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},de=c=>d((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),ie=P.bruch,se=P.ideen[1]+8e-4,_e={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},X=7,Pe=l?.4:.25,ee=-22,Oe=[28,45],ze=60,at=-18.5,Nt=-4.6,ln=-8.6,pe=3.6,Ue=1.1,ft=c=>pe*(1-.93*f(ln,Nt,c)),Te=ee+.8,st=at-.75,dt=st+.3,St=2.6,At=8,Me=1.26,Ae=l?1.4:1.9,I=.55,pt=dt+St+2.45,Ee=c=>pt+c*Me,He=8.6,De=1,wt=.35,$e=1.5,T=9.4,M=1,Y=T+(X-1)*M,ce=c=>He+(c-3)*De,Se=c=>$e*(c-3)*(c-3)/9,ue=c=>2*$e*(c-3)/(9*De),ut=c=>T+c*M,Be=Math.ceil(ze/Pe)+1,it=Math.ceil((Y+2)/Pe)+1,Zt=c=>c/(X-1),we=[];for(let c=0;c<X;c++)we.push(Z(R,A(Zt(c))));let Ge=we[0].ein[0],Ve=[{s:Oe[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Oe[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ve.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Mt=new Float32Array(X),je=l?Y+1.05:Y+.15;function jt(c,p,x){let y=Ve[c];return p!==y.leit?0:c===Ve.length-1?1-f(y.unten_s+.6,y.unten_s+3,x):1}let kt=h(),yn=h(),O=[0,0,0,0];function We(c,p,x){let y=p.d[1]/p.d[0],C=p.aus[1],k=p.aus[0],W=ce(c),B=ut(c),K=2*(k+(W-C)/y)-B,Q=Math.max(B-K,.5),te=d((x-K)/Q,0,1);return x<=K?(O[0]=C+y*(x-k),O[1]=y):x>=B?(O[0]=W,O[1]=0):(O[0]=C+y*(K-k)+y*(x-K-Q*te*te*te*(1-.5*te)),O[1]=y*(1-te*te*(3-2*te))),O[2]=te,O[3]=Se(c)*f(K,B+1.5,x),O}function ae(c,p,x,y,C){let k=x[c],W=f(1.5,6,p),B=(k.aus[0]+k.d[0]*p)*(1-W)+p*W,K=We(c,k,B),Q=K[0],te=K[1],me=K[2],he=K[3],ye=c===3?0:he/Se(c);y.set(Q,-B,he),C.set(1,te,ue(c)*ye+.42*Math.sin(Math.PI*me)).normalize();let Fe=c<X-1?c+1:c-1;K=We(Fe,x[Fe],B);let Qe=Math.max(.012,Math.hypot(K[0]-Q,K[3]-he)/Math.sqrt(1+te*te)*.52),ct=Math.min(Qe,wt)*(1+(c===Ve[0].leit?.78:.55)*Mt[c]*f(T-1.2,T-.2,p)),tt=1-f(.8,1.15,Qe/wt);for(let _t=0;_t<Ve.length;_t++){let gt=Ve[_t],rn=_t===Ve.length-1;if(p<gt.oben_s-7||!rn&&p>gt.unten_s+6.4)continue;let dn=f(gt.oben_s-7,gt.oben_s-.8,p)*(rn?1:1-f(gt.unten_s+.8,gt.unten_s+6.4,p)),Ze=0,Kt=0;for(let Ce=0;Ce<X;Ce++){let Tt=1+1.4*jt(_t,Ce,p);Ze+=Tt,Ce<c&&(Kt+=Tt)}let Bt=1+1.4*jt(_t,c,p);kt.set(He+((Kt+Bt/2)/Ze-.5)*gt.b,-p,-.06),y.lerp(kt,dn),yn.set(1,0,0),C.lerp(yn,dn).normalize(),ct+=(Bt/Ze*gt.b/2*1.02-ct)*dn,tt=Math.max(tt,dn)}let Ft=Ve[1].unten_s+.8,nt=d((p-Ft)/(ze-.15-Ft),0,1);return nt>0&&(y.x+=(He-y.x)*nt,y.z*=1-nt,ct=Math.max(.012,ct*(1-nt)*(1+1.8*nt))),[ct,tt]}let xe=new Float32Array(Be*X*4),qe=new Float32Array(Be*X*4),Xe=h(),Ut=h(),Mn=we;function Qn(c,p){Mn=c;for(let x=0;x<X;x++)for(let y=0;y<p;y++){let C=ae(x,y*Pe,c,Xe,Ut),k=(x*Be+y)*4;xe[k]=Xe.x,xe[k+1]=Xe.y,xe[k+2]=Xe.z,xe[k+3]=C[0],qe[k]=Ut.x,qe[k+1]=Ut.y,qe[k+2]=Ut.z,qe[k+3]=C[1]}}Qn(we,Be);function cn(c){let p=new qa(c,Be,X,Oi,ss);return p.minFilter=p.magFilter=Si,p.needsUpdate=!0,p}let Ti=cn(xe),zi=cn(qe),ro=!1;function Ml(c,p){let[x,y]=Ve,C=1-Math.exp(-p*7),k=[f(je,je+.6,c)*(1-f(x.unten_s+2,x.unten_s+4,c)),f(x.unten_s+5.15,x.unten_s+5.75,c)*(1-f(y.unten_s+2,y.unten_s+4,c))],W=!1;[x.leit,y.leit].forEach((B,K)=>{let Q=Mt[B]+(k[K]-Mt[B])*C;Math.abs(k[K]-Q)<.002&&(Q=k[K]),Q!==Mt[B]&&(Mt[B]=Q,W=!0)}),et.uLeitA.value=Mt[x.leit],et.uLeitB.value=Mt[y.leit],(W||!ro)&&(ro=!0,Qn(Mn,Be),Ti.needsUpdate=!0,zi.needsUpdate=!0)}let Zn=new th({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),ra=window.devicePixelRatio||1,bl=Math.min(ra,l?1.5:2),Sl=Math.min(ra,l?1:1.25),ki=(function(){let c=[bl];[1.5,1.25,1].forEach(y=>{y<c[c.length-1]-.01&&y>=Sl-.01&&c.push(y)});let p=c.map(y=>({pr:y,schein:1,menge:1})),x=c[c.length-1];return p.push({pr:x,schein:.62,menge:1},{pr:x,schein:.62,menge:.55}),p})(),aa=1;Zn.setPixelRatio(ki[0].pr),Zn.setClearColor(0,1);let bn=new Zo,Rt=new bi(45,1,.05,300),et={uFront:{value:ee},uZeit:{value:0},uMaus:{value:new Le(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:v},tC:{value:Ti},tB:{value:zi},uWelle0:{value:new _n(0,0,0,-99)},uWelle1:{value:new _n(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uFunkeL:{value:new _n(0,22,0,0)},uStrahlL:{value:new _n(0,0,0,0)},uRingL:{value:new _n(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},as=(c,p)=>{let x={};return c.forEach(y=>{x[y]=et[y]}),Object.assign(x,p||{})},Yn={blending:Sr,depthWrite:!1,depthTest:!1,transparent:!0},_i=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ar=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,oa=`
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
      return mix(scharf, unscharf, w); }`,G=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Be}.0; const float NB = ${X}.0; const float DS = ${Pe.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ve[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ve[1].leit}.0))) * uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(T-1.2).toFixed(2)}, ${(T-.2).toFixed(2)}, s); }`;(function(){let c=X*Be*2,p=new Float32Array(c),x=new Float32Array(c),y=new Float32Array(c),C=[];for(let nt=0,_t=0;nt<X;nt++)for(let gt=0;gt<Be;gt++)for(let rn=0;rn<2;rn++,_t++)p[_t]=gt*Pe,x[_t]=rn?1:-1,y[_t]=nt;for(let nt=0;nt<X;nt++)for(let _t=0;_t<Be-1;_t++){let gt=(nt*Be+_t)*2;C.push(gt,gt+1,gt+2,gt+1,gt+3,gt+2)}let k=new Tn;k.setAttribute("position",new bt(new Float32Array(c*3),3)),k.setAttribute("aS",new bt(p,1)),k.setAttribute("aU",new bt(x,1)),k.setAttribute("aI",new bt(y,1)),k.setIndex(C);let W=new fn(k,new Ht(Object.assign({side:li,uniforms:as(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:_i+Ar+G+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:_i+`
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
          gl_FragColor = vec4(c, 1.0); }`},Yn)));W.frustumCulled=!1,W.renderOrder=3,bn.add(W),et.bandHell=W.material.uniforms.uHell;let B=l?900:2600,K=B*2,Q=new Float32Array(K),te=new Float32Array(K),me=new Float32Array(K),he=new Float32Array(K),ye=new Float32Array(K),Fe=new Float32Array(K);for(let nt=0;nt<B;nt++){let _t=Math.floor(_()*X),gt=_()*ze,rn=(_()*2-1)*.95,dn=1.6+_()*3.4,Ze=_()*100;for(let Kt=0;Kt<2;Kt++){let Bt=nt*2+Kt;Q[Bt]=_t,te[Bt]=gt,me[Bt]=rn,he[Bt]=dn,ye[Bt]=Ze,Fe[Bt]=Kt}}let Qe=new Tn;Qe.setAttribute("position",new bt(new Float32Array(K*3),3)),[["aI",Q],["aS0",te],["aU",me],["aV",he],["aK",ye],["aEnde",Fe]].forEach(nt=>Qe.setAttribute(nt[0],new bt(nt[1],1)));let ct=nt=>new Ht(Object.assign({uniforms:as(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:_i+Ar+G+oa+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${ze.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${nt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:nt?b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},Yn)),tt=new Zs(Qe,ct(!1)),Ft=new yr(Qe,ct(!0));tt.frustumCulled=Ft.frustumCulled=!1,tt.renderOrder=Ft.renderOrder=4,bn.add(tt,Ft),et.flussGroesse=Ft.material.uniforms.uGroesse})();let j=(function(){let c=l?240:420,p=c*2,x=new Float32Array(p),y=new Float32Array(p),C=[],k=dt-.3,W=Ge+.02;for(let te=0;te<c;te++)for(let me=0;me<2;me++)x[te*2+me]=k+(W-k)*te/(c-1),y[te*2+me]=me?1:-1;for(let te=0;te<c-1;te++){let me=te*2;C.push(me,me+1,me+2,me+1,me+3,me+2)}let B=new Tn;B.setAttribute("position",new bt(new Float32Array(p*3),3)),B.setAttribute("aS",new bt(x,1)),B.setAttribute("aSeite",new bt(y,1)),B.setIndex(C);let K=[];for(let te=0;te<At;te++)K.push(new _n(99,0,99,0));let Q=new fn(B,new Ht(Object.assign({side:li,uniforms:as(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:K}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:_i+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${At}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${At}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(dt-.06).toFixed(3)}, ${(dt+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Yn)));return Q.frustumCulled=!1,Q.renderOrder=6,Q.visible=!1,bn.add(Q),Q})(),J=.46,q=h(1,0,0),Ie=h(0,Math.sin(J),-Math.cos(J)),Ke=h(0,Math.cos(J),Math.sin(J)),Je=l?.7:1.02,ot=.085,mt=new fn(new Bi(2*Je+1.8,2*Je+1.8),new Ht(Object.assign({side:li,uniforms:{uZeit:et.uZeit,uR:{value:Je},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Je+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_i+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Yn)));mt.rotation.x=-Math.PI/2+J,mt.renderOrder=5,mt.frustumCulled=!1,mt.visible=!1,bn.add(mt);let yt=new fn(new Bi(1,1),new Ht(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Yn)));yt.renderOrder=11,yt.frustumCulled=!1,yt.visible=!1,bn.add(yt);let ht=new fn(new Bi(16,16),new Ht(Object.assign({side:li,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Yn)));ht.rotation.x=-Math.PI/2+J,ht.renderOrder=8,ht.frustumCulled=!1,ht.visible=!1,bn.add(ht);let Wt=_e.linie.map((c,p)=>({text:c,j:p,seite:p%2?-1:1,p:[h(),h(),h(),h()],z:new _n,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),un=(function(){let c=l?56:90,p=At*c*2,x=new Float32Array(p),y=new Float32Array(p),C=new Float32Array(p),k=[];for(let Q=0,te=0;Q<At;Q++)for(let me=0;me<c;me++)for(let he=0;he<2;he++,te++)x[te]=Q,y[te]=me/(c-1),C[te]=he?1:-1;for(let Q=0;Q<At;Q++)for(let te=0;te<c-1;te++){let me=(Q*c+te)*2;k.push(me,me+1,me+2,me+1,me+3,me+2)}let W=new Tn;W.setAttribute("position",new bt(new Float32Array(p*3),3)),W.setAttribute("aJ",new bt(x,1)),W.setAttribute("aT",new bt(y,1)),W.setAttribute("aSeite",new bt(C,1)),W.setIndex(k);let B=Q=>Wt.map(te=>te.p[Q]),K=new fn(W,new Ht(Object.assign({side:li,uniforms:as(["uFront","uZeit"],{uP0:{value:B(0)},uP1:{value:B(1)},uP2:{value:B(2)},uP3:{value:B(3)},uZ:{value:Wt.map(Q=>Q.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${At}]; uniform vec3 uP1[${At}]; uniform vec3 uP2[${At}]; uniform vec3 uP3[${At}]; uniform vec4 uZ[${At}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:_i+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Yn)));return K.frustumCulled=!1,K.renderOrder=6,K.visible=!1,bn.add(K),K})();function Kn(c,p,x){let y=1-p,[C,k,W,B]=c.p;return x.set(y*y*y*C.x+3*y*y*p*k.x+3*y*p*p*W.x+p*p*p*B.x,y*y*y*C.y+3*y*y*p*k.y+3*y*p*p*W.y+p*p*p*B.y,y*y*y*C.z+3*y*y*p*k.z+3*y*p*p*W.z+p*p*p*B.z)}function Ln(c){Wt.forEach(function(p,x){let y=Ee(x),C=(c?.98:1.5)+(c?.1:.2)*(x*7%3)/2,k=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][x]*(c?.45:1),W=(c?1.75:2.05)+.14*(x*5%3),[B,K,Q,te]=p.p;te.set(0,-(y-I),0),B.set(p.seite*C,te.y+W,k),K.set(B.x*.42,B.y-.22,B.z*.42),Q.copy(te),Q.y+=.95})}let Jt=ch();Jt.visible=!1;let vt=l?8:16,xn=14,Qt=(function(){let c=vt*(xn+1)*2,p=new Float32Array(c*3),x=new Float32Array(c*3),y=new Float32Array(c),C=new Float32Array(c),k=new Float32Array(c),W=new Float32Array(c),B=[];for(let me=0;me<vt;me++)for(let he=0;he<=xn;he++)for(let ye=0;ye<2;ye++){let Fe=(me*(xn+1)+he)*2+ye;y[Fe]=ye?1:-1,C[Fe]=he/xn}for(let me=0;me<vt;me++)for(let he=0;he<xn;he++){let ye=(me*(xn+1)+he)*2;B.push(ye,ye+1,ye+2,ye+1,ye+3,ye+2)}let K=new Tn;K.setAttribute("position",new bt(p,3).setUsage(rs)),K.setAttribute("aTan",new bt(x,3).setUsage(rs)),K.setAttribute("aSeite",new bt(y,1)),K.setAttribute("aK",new bt(C,1)),K.setAttribute("aA",new bt(k,1).setUsage(rs)),K.setAttribute("aB",new bt(W,1).setUsage(rs)),K.setIndex(B);let Q=new fn(K,new Ht(Object.assign({side:li,uniforms:as(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Yn)));Q.frustumCulled=!1,Q.renderOrder=7,Q.visible=!1,bn.add(Q);let te=[];for(let me=vt-1;me>=0;me--)te.push(me);return{m:Q,g:K,pos:p,tan:x,aa:k,bb:W,frei:te}})();function Hi(){return Qt.frei.length?Qt.frei.pop():-1}function Ps(c){c.schweif>=0&&(Qt.frei.push(c.schweif),c.schweif=-1)}let hi=[-1,-.9,1.5,1.6],Dn=l?88:156,Re=[],Rn=new Tn,Ai=new Float32Array(Dn*6),ni=new Float32Array(Dn*2),ii=new Float32Array(Dn*2),la=new Float32Array(Dn*2),os=new Float32Array(Dn*2);(function(){let c=_e.ideen,p=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],x=[.24,.36,.48,.9],y=0,C=0;for(let W=0;W<Dn;W++){let B=(W+_()*.8)/Dn,K=!1,Q=B<.55?.26+.58*B/.55:.84+.145*(B-.55)/.45,te,me,he;if(K)te=p[W][0],me=p[W][1],he=p[W][2];else{let Kt=_()*m,Bt=(.55+.45*_())*(.85+.75*Q);te=Math.cos(Kt)*Bt*(l?1:1.3),me=Math.sin(Kt)*Bt*(l?1.5:1),me<.12&&(me=.12+(.12-me)*.7),he=S()*1}let ye=Q-.25*_()*_(),Fe=_()*m,Qe=Math.acos(_()*2-1),ct=(l?1.3:1.75)+Math.pow(_(),.8)*(l?1.25:2.15),tt=h(Math.sin(Qe)*Math.cos(Fe)*ct*(l?.85:1.25),Math.cos(Qe)*ct,Math.sin(Qe)*Math.sin(Fe)*ct);tt.y<0?tt.y*=.4:l&&(tt.y*=1.4);let Ft="",nt=Q>.84?.1+.04*_():.14+.04*_(),_t=_()*100,gt=_(),rn=Math.pow(_(),2.6),dn=.62+.45*gt+1*rn,Ze=.42+1.9*rn;Re.push({g:Q,auf:Math.max(0,Q-ye),reise:nt,ab:h(te,me,he),heim:h(),weit:tt,k:_t,gr:dn,hell:Ze,text:Ft,versteckt:!K,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),la[W*2+1]=1}Re.forEach(function(W){let B=W.k*.6180339%1;W.geb=d(Math.min(.74*B,.06+1.5*(W.g-W.reise)-.1),0,.74)}),Rn.setAttribute("position",new bt(Ai,3).setUsage(rs)),Rn.setAttribute("aA",new bt(ni,1).setUsage(rs)),Rn.setAttribute("aG",new bt(ii,1)),Rn.setAttribute("aEnde",new bt(la,1)),Rn.setAttribute("aS",new bt(os,1).setUsage(rs));for(let W=0;W<Dn;W++)ii[W*2]=ii[W*2+1]=Re[W].gr;let k=new Float32Array(Dn*2);for(let W=0;W<Dn;W++)k[W*2]=k[W*2+1]=Re[W].k;Rn.setAttribute("aK",new bt(k,1))})();let lh=(function(){let c=y=>new Ht(Object.assign({uniforms:as(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:_i+Ar+oa+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${y?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${y?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:y?b+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Yn)),p=new yr(Rn,c(!0)),x=new Zs(Rn,c(!1));return p.frustumCulled=x.frustumCulled=!1,p.renderOrder=x.renderOrder=7,bn.add(p,x),et.ideenGroesse=p.material.uniforms.uGroesse,{punkte:p,striche:x}})(),ca=(function(){let c=l?3200:8200,p=new Float32Array(c*3),x=new Float32Array(c),y=new Float32Array(c),C=new Float32Array(c);for(let te=0;te<c;te++){let me=ee-12+_()*(ze-ee+26),he=me<3,ye=(he?5.2:5)+Math.pow(_(),.65)*17,Fe=_()*m;he&&Math.sin(Fe)*ye>1.2&&(Fe=-Fe),p.set([Math.cos(Fe)*ye+He*f(1,9,me),-me,Math.sin(Fe)*ye],te*3),x[te]=_()*100,y[te]=(.2+_()*.42)*(1+1.6*f(0,ze,me)),C[te]=me<0?0:f(0,20,me)*(_()<.55?1:0)}let k=new Tn;k.setAttribute("position",new bt(p,3)),k.setAttribute("aK",new bt(x,1)),k.setAttribute("aH",new bt(y,1)),k.setAttribute("aF",new bt(C,1));let W={value:1},B=()=>{let te=new yr(k,new Ht(Object.assign({uniforms:as(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:W,uDa:{value:1}}),vertexShader:_i+Ar+oa+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Yn)));return te.frustumCulled=!1,te.renderOrder=1,bn.add(te),te},K=B(),Q=B();return Q.visible=!1,et.leereGroesse=W,{a:K,b:Q}})(),ao=(function(){let c=l?1300:3400,p=l?8:20,x=l?260:620,y=c+p+x,C=new Float32Array(y*3),k=new Float32Array(y),W=new Float32Array(y),B=new Float32Array(y);for(let ye=0;ye<c;ye++){let Fe=_()<.2,Qe=Fe?ee-5+_()*(dt+5-ee+5):ee-3+_()*(Ge+.5-ee+3),ct=Fe?3.8+_()*5.4:.3+3.3*_(),tt=_()*m,Ft=Math.cos(tt)*ct,nt=Math.sin(tt)*ct;nt>.8&&Math.abs(Ft)<2.4&&(nt=-nt),C.set([Ft,-Qe,nt],ye*3),k[ye]=_()*100,W[ye]=.35+.9*Math.pow(_(),2.2)}{let ye=(Qe,ct)=>{let tt=Math.sin(Qe*12.9898+ct*78.233)*43758.5453;return tt-Math.floor(tt)},Fe=(Te+st)/2;for(let Qe=0;Qe<p;Qe++){let ct=c+Qe,tt=ye(Qe,1)*2-1,Ft=ye(Qe,2)*m,nt=Math.sqrt(1-tt*tt),_t=4.3+1.2*ye(Qe,3),gt=nt*Math.cos(Ft),rn=nt*Math.sin(Ft)*.8,dn=tt;dn>.55&&(dn=-dn),C.set([gt*_t,-Fe+rn*_t,dn*_t],ct*3),k[ct]=ye(Qe,4)*100,W[ct]=4+3*ye(Qe,5)}for(let Qe=0;Qe<x;Qe++){let ct=c+p+Qe,tt=ye(Qe,6)*m,Ft=(ye(Qe,7)<.7?.17:.5)*Math.sqrt(ye(Qe,8)),nt=dt+.2+ye(Qe,9)*(Ge+.1-dt-.2);C.set([Math.cos(tt)*Ft,-nt,Math.sin(tt)*Ft],ct*3),k[ct]=ye(Qe,10)*100,W[ct]=1,B[ct]=1}}let K=new Tn;K.setAttribute("position",new bt(C,3)),K.setAttribute("aK",new bt(k,1)),K.setAttribute("aH",new bt(W,1)),K.setAttribute("aT",new bt(B,1));let Q={value:1},te=()=>{let ye=new yr(K,new Ht(Object.assign({uniforms:as(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Q,uHell:{value:1}}),vertexShader:_i+Ar+oa+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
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
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:b+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Yn)));return ye.frustumCulled=!1,ye.renderOrder=2,bn.add(ye),ye},me=te(),he=te();return he.visible=!1,et.staubGroesse=Q,{a:me,b:he}})(),ua=new fn(new al(150,40,20),new Ht({side:xi,depthWrite:!1,depthTest:!1,blending:Sr,transparent:!0,uniforms:as(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_i+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));ua.renderOrder=0,ua.frustumCulled=!1,bn.add(ua);function ch(){let c=new fn(new Bi(1,1),new Ht(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Le(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:_i+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Yn)));return c.frustumCulled=!1,c.renderOrder=9,bn.add(c),c}function uh(c,p,x,y,C){let k=c.material.uniforms,W=2*(y*3.2+36);k.uKern.value=x,k.uHof.value=y,k.uPx.value=W,c.position.copy(p),c.scale.setScalar(W*C)}let ha=ch(),wl=ch(),Nd=h(He,-ze,0),Js=1,fa=new Ts;fa.position.set(H.z,-H.x,0);let da=N(R).map(c=>new Le(c[1]-H.z,-(c[0]-H.x))),Bd=(function(){let c=new Za(da),p=new rl(c,{depth:2*Js-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return p.translate(0,0,-Js+.07),p.computeVertexNormals(),p})(),Od=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,hh=new oi(4,4,{type:Li,depthBuffer:!1}),Rr=new Ht({transparent:!0,depthWrite:!1,depthTest:!1,side:ps,uniforms:{tHinter:{value:hh.texture},uAufl:{value:new Le(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new V},uZeit:et.uZeit,uSp:et.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:_i+Od+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),zd=new Ht(Object.assign({side:xi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Od+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Yn)),oo=new fn(Bd,Rr),fh=new fn(Bd,zd);oo.renderOrder=12,fh.renderOrder=8;let lo=(function(){let c=[],p=[],x=[];for(let B=0;B<3;B++){let K=da[B],Q=da[(B+1)%3];x.push([K.x,K.y,Js,Q.x,Q.y,Js])}for(let B=0;B<3;B++){let K=da[B];x.push([K.x,K.y,Js,K.x,K.y,-Js])}for(let B=0;B<3;B++){let K=da[B],Q=da[(B+1)%3];x.push([K.x,K.y,-Js,Q.x,Q.y,-Js])}let y=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],C=[.18,.36,.54,.7,.7,.7,.82,.91,1];x.forEach((B,K)=>{let Q=K<3?y[K]:K<6?.54:[.7,.8,.9][K-6],te=K<3?C[K]:K<6?.7:[.8,.9,1][K-6];c.push(...B),p.push(Q,te)});let k=new Tn;k.setAttribute("position",new In(c,3)),k.setAttribute("aL",new In(p,1));let W=new Zs(k,new Ht(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Yn)));return W.renderOrder=13,W})();fa.add(fh,oo,lo),bn.add(fa);let pa=new Tn,dh=new Float32Array((X+1)*2*3),ph=new Float32Array((X+1)*2*3),mh=new Float32Array((X+1)*2),El=new zt;{let c=[];for(let p=0;p<X;p++){let x=p*2;c.push(x,x+1,x+2,x+1,x+3,x+2)}pa.setIndex(c);for(let p=0;p<=X;p++)g((p-.5)/(X-1),El).lerp(D,.35),ph.set([1,.97,.92],p*6),ph.set([El.r,El.g,El.b],p*6+3),mh[p*2]=0,mh[p*2+1]=1}pa.setAttribute("position",new bt(dh,3).setUsage(rs)),pa.setAttribute("color",new bt(ph,3)),pa.setAttribute("aD",new bt(mh,1));let co=new fn(pa,new Ht(Object.assign({side:li,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:et.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Yn)));co.frustumCulled=!1,co.renderOrder=10,bn.add(co);function kd(c){for(let x=0;x<=X;x++){let y=c[Math.min(x,X-1)],C=c[Math.max(x-1,0)],k=(x/X-.5)*2*.07;dh.set([y.ein[1]+k,-y.ein[0],0],x*6);let W=(y.aus[1]+C.aus[1])/2,B=-(y.aus[0]+C.aus[0])/2,K=x===0?y.aus[1]-(c[1].aus[1]-y.aus[1])*.5:x===X?C.aus[1]+(C.aus[1]-c[X-2].aus[1])*.5:W,Q=x===0?-y.aus[0]+(c[1].aus[0]-y.aus[0])*.5:x===X?-C.aus[0]-(C.aus[0]-c[X-2].aus[0])*.5:B;dh.set([K,Q,0],x*6+3)}pa.attributes.position.needsUpdate=!0}kd(we),Rr.uniforms.uEin.value.set(we[0].ein[1],-we[0].ein[0],0);let Qs=h((we[0].aus[1]+we[X-1].aus[1])/2,-(we[0].aus[0]+we[X-1].aus[0])/2,0),Is=new fn(new Bi(15,15),new Ht(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:_i+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Yn)));Is.position.copy(Qs),Is.frustumCulled=!1,Is.renderOrder=14,bn.add(Is);let gs=new fn(new Bi(56,56),new Ht(Object.assign({side:li,uniforms:{uSp:et.uSp,uZeit:et.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_i+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Yn)));gs.position.copy(Qs),gs.frustumCulled=!1,gs.renderOrder=14,bn.add(gs);let Hd=[oo,Is,gs];function B0(c){let p=[];for(let x=0;x<X;x++)p.push(Z(c,A(Zt(x)))||we[x]);Qn(p,it),Ti.needsUpdate=!0,zi.needsUpdate=!0,kd(p)}let O0=new cl;function gh(c){let p=O0.load(c);return p.colorSpace=vi,p.anisotropy=4,p}let Tl=new qa(new Uint8Array([6,7,10,255]),1,1);Tl.needsUpdate=!0,Ve.forEach(function(c){let p=new Ts;p.position.set(He,-c.s,0),bn.add(p);let x=new fn(new Bi(c.b,c.h),new Ht({transparent:!0,depthWrite:!1,depthTest:!1,blending:tu,blendSrc:nu,blendDst:Ha,uniforms:{uBild:{value:Tl},uBild2:{value:Tl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:et.uZeit,uSp:et.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_i+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));x.renderOrder=15,x.frustumCulled=!1;let y=new fn(new Bi(c.b+5,c.h+5),new Ht(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Le(c.b/(c.b+5),c.h/(c.h+5))},uZeit:et.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Yn)));y.position.z=-.08,y.renderOrder=2,y.frustumCulled=!1,p.add(y,x);let C=new fn(gs.geometry,gs.material.clone());C.position.z=-.12,C.renderOrder=14,C.frustumCulled=!1,C.visible=!1,p.add(C),c.ring=C,c.moment=-99,c.gruppe=p,c.flaeche=x.material.uniforms,c.schein=y.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Vd=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),ma=[],Al=0,Rl=0,z0=gh(Vd[0]);Ve[0].flaeche.uBild.value=z0;let k0=gh("/assets/img/ref-golf-film.webp");Ve[1].flaeche.uBild.value=k0;let Ri=null,uo=null;function H0(){Ri||(Ri=document.createElement("video"),Ri.muted=!0,Ri.loop=!0,Ri.playsInline=!0,Ri.setAttribute("playsinline",""),Ri.preload="auto",Ri.src="/assets/img/ref-golf-film.mp4",Ri.addEventListener("playing",function(){uo||(uo=new Ko(Ri),uo.colorSpace=vi,Ve[1].flaeche.uBild2.value=uo)}))}let V0=new oi(4,4,{type:Li,samples:l?0:4}),Cr=new rh(Zn,V0);Cr.addPass(new ah(bn,Rt));let Vi=new so(new Le(256,256),.5,.6,.78);Cr.addPass(Vi),(function(){let c=[1.36,2.45,3.53,4.6,5.7];Vi.separableBlurMaterials.forEach(p=>p.dispose()),Vi.separableBlurMaterials=c.map(function(p){let x=Math.ceil(p*3)+1,y=Vi.getSeperableBlurMaterial(x),C=[];for(let k=0;k<x;k++)C.push(Math.exp(-.5*k*k/(p*p)));return y.uniforms.gaussianCoefficients.value=C,y}),Vi.threshold=.6,Vi.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=Vi.compositeMaterial;Vi.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Le(1,1))};let p=(C,k)=>`bik(blurTexture${C}, vUv, uTexel[${k}])`,x=C=>`texture2D(blurTexture${C}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${x(1)} + bloomFactors[1] * ${l?x(2):p(2,1)} + bloomFactors[2] * ${p(3,2)}
        + bloomFactors[3] * ${p(4,3)} + bloomFactors[4] * ${p(5,4)}); }`,c.needsUpdate=!0;let y=Vi.setSize.bind(Vi);Vi.setSize=function(C,k){y(Math.max(8,Math.round(C*aa)),Math.max(8,Math.round(k*aa))),Vi.renderTargetsVertical.forEach((W,B)=>{c.uniforms.uTexel.value[B].set(1/W.width,1/W.height)})}})(),Zn.toneMapping=$a,Zn.toneMappingExposure=1,Cr.addPass(new oh);let vh=new io({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Cr.addPass(vh);function G0(c){let p=c==="p",x=p?4:8,y=null,C,k,W,B,K,Q,te,me,he,ye,Fe,Qe=[],ct=!1,tt=!1,Ft=!1,nt=0,_t=0;try{ct=sessionStorage.getItem("lw-ton")==="aus"}catch{}let gt=p?.8:.5,rn=()=>ct||Ft?0:gt*(1-.8*nt)*(1-.85*_t),dn=U=>440*Math.pow(2,(U-69)/12),Ze=0,Kt=0,Bt=0,Ce=0,Tt=0,Pt=0,Xt=0,qn=0,rt=0;function Un(U,F){let L=Math.floor(y.sampleRate*U),$=y.createBuffer(2,L,y.sampleRate);for(let be=0;be<2;be++){let le=$.getChannelData(be);for(let ke=0;ke<L;ke++)le[ke]=(Math.random()*2-1)*(F?Math.pow(1-ke/L,F):1)}return $}let Fn={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},kn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],$n=["F","C","Dm","Bb"],Qi={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Wi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Pi=60/76/4,nn=0,pi=0,Jn="Dm",mi=!0,us=0,Ui=0,ws=0,ji=[],Os=[38,45,50,52,57,62,64,69],It=[38,45,50,54,57,62,64,69],pn=[38,45,50,54,57,62,66,69],on=[33,45,52,57,61,64,69,73],Sn=[pn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],on],mn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],re=0,Et=0,Nn=0,sn=2.5,Cn=-1,Hn=0,Bn=0,wn=0,An=0,Vt=0,En=0,en=p?Fn.Dm.pad:Os;function Xn(){let U=window.AudioContext||window.webkitAudioContext;if(!U)return!1;y=new U,C=y.createGain(),C.gain.value=0;let F=y.createDynamicsCompressor();F.threshold.value=-16,F.ratio.value=4,F.attack.value=.01,F.release.value=.3,W=y.createAnalyser(),W.fftSize=1024,C.connect(F),F.connect(W),W.connect(y.destination),k=y.createConvolver(),k.buffer=Un(4.2,2.4);let L=y.createGain();L.gain.value=.55,k.connect(L),L.connect(C),K=y.createBiquadFilter(),K.type="lowpass",K.frequency.value=220,K.Q.value=.4,K.connect(C),K.connect(k),B=y.createGain(),B.gain.value=1,B.connect(K),Q=y.createOscillator(),Q.frequency.value=5,te=y.createGain(),te.gain.value=0,Q.connect(te),te.connect(B.gain),Q.start();for(let le=0;le<x;le++){let ke=y.createGain();ke.gain.value=0,ke.connect(B);let Ct=[-6,7].map(function(jn){let On=y.createOscillator();return On.type="sawtooth",On.frequency.value=dn(en[le]),On.detune.value=jn+(le-x/2)*1.3,On.connect(ke),On.start(),On}),$t=y.createOscillator(),gn=y.createGain();$t.frequency.value=.05+le*.021,gn.gain.value=.008,$t.connect(gn),gn.connect(ke.gain),$t.start(),Qe.push({g:ke,os:Ct})}Fe=Un(2,0);let $=y.createBufferSource();$.buffer=Fe,$.loop=!0,he=y.createBiquadFilter(),he.type="bandpass",he.frequency.value=500,he.Q.value=.7,me=y.createGain(),me.gain.value=0,$.connect(he),he.connect(me),me.connect(C),me.connect(k);let be=y.createBiquadFilter();return be.type="highpass",be.frequency.value=4200,ye=y.createGain(),ye.gain.value=0,$.connect(be),be.connect(ye),ye.connect(C),ye.connect(k),$.start(),!0}function xt(U,F,L){en=U,Qe.forEach(($,be)=>$.os.forEach(le=>le.frequency.setTargetAtTime(dn(U[be]),L,F)))}function ne(U,F,L){Qe.forEach(($,be)=>$.g.gain.setTargetAtTime(U[be]||0,L,F))}function oe(U,F,L,$,be,le,ke){if(!tt||ct||!(F>0))return;let Ct=Math.max(y.currentTime,L||0),$t=dn(U),gn=$||1.6,jn=be||.006,On=y.createGain();On.gain.setValueAtTime(1e-4,Ct),On.gain.exponentialRampToValueAtTime(F,Ct+jn),On.gain.exponentialRampToValueAtTime(1e-4,Ct+jn+gn);let Ea=y.createBiquadFilter();Ea.type="lowpass",Ea.frequency.value=Math.min(9e3,$t*(le||4)),Ea.Q.value=.3,Ea.connect(On);let Ro=y.createOscillator();Ro.type=ke||"triangle",Ro.frequency.value=$t,Ro.connect(Ea);let Co=y.createOscillator(),lf=y.createGain();Co.type="sine",Co.frequency.value=$t*2,lf.gain.value=.16,Co.connect(lf),lf.connect(Ea);let cf=On;if(y.createStereoPanner){let hf=y.createStereoPanner();hf.pan.value=Math.random()-.5,On.connect(hf),cf=hf}let uf=y.createGain();uf.gain.value=.55,cf.connect(uf),uf.connect(C),cf.connect(k),Ro.start(Ct),Co.start(Ct),Ro.stop(Ct+jn+gn+.1),Co.stop(Ct+jn+gn+.1)}function Ne(U,F,L,$){if(!tt||ct||!(F>0))return;let be=Math.max(y.currentTime,L||0),le=y.createOscillator(),ke=y.createGain();le.type="sine",le.frequency.value=dn(U),ke.gain.setValueAtTime(1e-4,be),ke.gain.exponentialRampToValueAtTime(F,be+.012),ke.gain.exponentialRampToValueAtTime(1e-4,be+$),le.connect(ke),ke.connect(C),le.start(be),le.stop(be+$+.1)}function Ot(U,F,L,$,be,le,ke){if(!tt||ct||!(U>0))return;let Ct=Math.max(y.currentTime,F||0),$t=ke||.01,gn=y.createBufferSource(),jn=y.createBiquadFilter(),On=y.createGain();gn.buffer=Fe,gn.loop=!0,jn.type=$,jn.frequency.value=be,jn.Q.value=le||.7,On.gain.setValueAtTime(1e-4,Ct),On.gain.exponentialRampToValueAtTime(U,Ct+$t),On.gain.exponentialRampToValueAtTime(1e-4,Ct+$t+L),gn.connect(jn),jn.connect(On),On.connect(C),On.connect(k),gn.start(Ct),gn.stop(Ct+$t+L+.1)}function hn(){if(ct||!y&&!Xn())return!1;if(y.state==="suspended"&&y.resume(),!tt){tt=!0,C.gain.setTargetAtTime(rn(),y.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Ii(){return Ze<=1?"Dm":Ze===2?"As":Ze===3?kn[Bt]:Ze===4?"Cs":$n[Math.floor(Math.max(0,ws-1)/2)%4]}function ve(U){let F=pi%16;F===0&&Ze===5&&ws++;let L=Ii();(L!==Jn||mi)&&(Jn=L,mi=!1,xt(Fn[Jn].pad,.012,U));let $=Fn[Jn],be=1-Pt;if(ji.length){let le=ji.shift();oe(le[0],le[1],U,le[2]),le[3]&&oe(le[3],le[1]*.5,U+Pi,le[2])}else if(us>0&&Ze<=2){us--;let le=d(Math.floor(Kt*Wi.length)+[0,1,0,2][Ui++%4]-1,0,Wi.length-1);oe(Wi[le],.05+.04*Kt,U,1.1)}if(Ze===0)F%8===0&&Math.random()<.5&&oe($.toene[Math.floor(Math.random()*4)],.04,U,2.6);else if(Ze===1)F%8===0&&!us&&Math.random()<.5&&oe($.toene[Math.floor(Math.random()*3)]-12,.04,U,2.4);else if(Ze===2)F%4===0&&oe(F%8?69:57,.03+.05*Tt,U,.9),F%8===0&&Ne(33,.08+.1*Tt,U,.8);else if(Ze===3||Ze===4){(F===0||F===8)&&Ne($.pad[0]<34?$.pad[0]+12:$.pad[0],.12+.012*Bt,U,1.4);let le=Ze===4&&Ce>.5&&Xt>.2;if(Xt>.06?le||F%2===0:F%4===0&&Math.random()<.6){let ke=Ui++;oe($.toene[[0,1,2,3,2,1][ke%6]]+(Ze===4&&ke%12>5?12:0),(.028+.03*Xt)*(1+.5*Ce),U,1)}Ze===4&&F%4===0&&Ne(36,.05+.12*Ce,U,.5)}else{(F===0||F===8||F===14)&&Ne($.pad[0]+12,(F===14?.1:.16)*(.4+.6*be),U,1.3),(F===0||F===8)&&Xt>.05&&Ne(31,.16*Math.min(1,Xt*2)*be,U,.22);let le=Ui++;if((Xt>.06?F%2===0:F%4===0)&&oe($.toene[[0,2,1,3,2,1,3,2][le%8]]+(le%16>7?12:0),(.022+.03*Xt)*(.3+.7*be),U,1.1),F===0||F===8){let ke=Qi[Jn];ke&&oe(ke[Math.max(0,ws-1)%2*2+(F?1:0)],.05*(.5+.5*be),U,2.6,.03,3)}}pi++}function ge(U,F){if(qn+=U,qn>.15){qn=0;let L=Ze===0?240:Ze===1?240+420*Kt:Ze===2?700+500*Tt:Ze===3?900+150*Bt:Ze===4?2100+1500*Ce:500+2900*(1-.75*Pt),$=Ze<=1?.6+.3*Kt:Ze===2?.95:Ze===3?.8+.04*Bt:Ze===4?1.1+.2*Ce:1.15-.45*Pt;K.frequency.setTargetAtTime(L+2400*rt,F,.4),ne([.1,.085,.075,.065].map(be=>be*$),.6,F)}for(nn<F-.5&&(nn=F+.02);nn<F+.14;)ve(nn),nn+=Pi}function fe(U,F){let L=Ze===4?f(.93,1,Ce):0;if(En-=U,Ze===5){if(wn+=Bn,wn>1e3&&En<=0){wn=0,re=(re+1)%Sn.length;let be=1-.7*Pt;Ne(Sn[re][0]+12,.12*be,F,1.8),oe(Sn[re][7]+12,.04*be,F,3,.08,3),rt=Math.max(rt,.25*be)}}else wn=0;Ze===5||Ze===3?(An+=Bn,An>130&&(An=0,oe(en[2+[0,2,1,3,2,4,3,5][Vt++%8]]+12,(.018+.03*Xt)*(1-.6*Pt)*(Ze===3?.7:1),F,1.8,.02,3))):An=0;let $=Ze<=2?Os:Ze===3?Bt>=5?pn:Bt>=2?It:Os:Ze===4?on:Sn[re];if($!==en&&xt($,.015,F),qn+=U,qn>.12){qn=0;let be=Ze===2||Ze===4?1:.72+.6*Xt,le=[.085,.075,.07,.06,.055,.05,.045,.04],ke=le.map(function($t,gn){let jn=Ze===0?gn<2?.5:0:Ze===1?gn<2?.5+.3*Kt:d(Kt*7-(gn-2),0,1)*.9:Ze===2?1+.15*Tt:Ze===3?1+.05*Bt:Ze===4?(1.25+.35*Ce)*(1-.75*L):(1.2-.6*Pt)*(gn>5?.8:1);return $t*jn*be});ne(ke,Ze===4?.25:.4,F);let Ct=Ze===0?200:Ze===1?200+700*Kt:Ze===2?950+400*Tt:Ze===3?1100+170*Bt:Ze===4?(2400+2200*Ce)*(1-.6*L):600+2200*(1-.7*Pt);K.frequency.setTargetAtTime(Ct*.6*(.8+.55*Xt)+1300*rt,F,Ze===4?.2:.35),te.gain.setTargetAtTime(Ze===4?.3*Ce*(1-L):0,F,.2),Q.frequency.setTargetAtTime(5+5*Ce,F,.3),ye.gain.setTargetAtTime(Ze===4?.02*Ce*(1-L):Ze===5?.005*(1-Pt):0,F,.3)}Ze===4&&(Nn-=U,Nn<=0&&(Nn=.62-.36*Ce,Ne(33,(.06+.16*Ce)*(1-L),F,.28))),sn-=U,sn<=0&&Ze!==4&&Ze!==2&&(sn=Ze===5?2+Math.random()*3:3.5+Math.random()*4,oe(en[3+Math.floor(Math.random()*5)]+12,(Ze===5?.028:.018)*(1-.5*Pt),F,3.2,.12,3))}return{start:hn,laeuft:()=>tt&&!ct,aus:()=>ct,schalte(){ct=!ct;try{sessionStorage.setItem("lw-ton",ct?"aus":"an")}catch{}return ct?(y&&C.gain.setTargetAtTime(0,y.currentTime,.15),tt=!1):hn(),!ct},takt(U,F,L,$,be){if(!tt||ct)return;let le=y.currentTime;Math.abs((be||0)-nt)>.02&&(nt=be||0,Ft||C.gain.setTargetAtTime(rn(),le,2.2)),Ze=$?5:F<P.ideen[0]?0:F<P.ring[0]?1:F<P.zuend?2:F<P.linie?3:4,F<P.loesungen-.02?Bt=0:F>=P.linie&&(Bt=8),F<P.ideen[0]?Kt=0:F>=P.ring[0]&&(Kt=1),Ce=f(P.linie,ie,F),Tt=f(P.ring[0],P.zuend,F),Pt=f(.84,.97,F);let ke=Math.min(1,Math.abs(L)*9);if(Xt+=(ke-Xt)*(1-Math.exp(-U*4)),rt*=Math.exp(-U*.55),me.gain.setTargetAtTime(ke*(p?.06:.1),le,.12),he.frequency.setTargetAtTime(350+ke*1500,le,.2),!Hn){let Ct=document.querySelector(".lw-weg");Hn=Math.max(4e3,(Ct?Ct.offsetHeight:0)-innerHeight)}Bn=Cn<0?0:Math.abs(F-Cn)*Hn,Cn=F,p?ge(U,le):fe(U,le)},ereignis(U,F){if(!tt||ct)return;let L=y.currentTime;if(p)if(U==="idee")Kt=d(F,0,1);else if(U==="wunsch"){let $=d(Math.floor(Kt*Wi.length),0,Wi.length-1);Ot(.05,L,.035,"bandpass",2600,1,.003),oe(Wi[$],.095,L,2.2,.004),oe(Wi[$]+7,.045,L+.09,2.2)}else if(U==="ring")mi=!0,oe(69,.07,L,3,.05),oe(76,.04,L+.1,2.8,.05);else if(U==="enger")Ot(.035,L,1,"bandpass",1400,.8,2.2);else if(U==="zuenden2")Ze=3,Bt=0,pi=0,nn=L+.03,mi=!0,Ne(34,.42,L,2.4),Ne(46,.2,L,2),Ot(.1,L,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach(($,be)=>oe($,.07,L+.035*be,3.4)),rt=.4;else if(U==="muendung"){Bt=Math.max(Bt,Math.min(8,F+1)),mi=!0;let $=Fn[kn[Bt]];oe($.toene[3]+12,.055,L,2.6,.02),Ne($.pad[0]<34?$.pad[0]+12:$.pad[0],.14,L,1.6)}else if(U==="bruch")Ze=5,ws=0,pi=0,nn=L+.03,mi=!0,Ui=0,Ne(29,.5,L,3.2),Ne(41,.3,L,2.8),Ot(.12,L,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach(($,be)=>oe($,.075,L+.03*be,4.2)),rt=1;else if(U==="bahn")ji.length<4&&ji.push([[65,67,69,72,74,77,81][F%7],.06,2.2]);else if(U==="werk"){let $=Fn[Jn];Ne($.pad[0]+12,.25,L,2.2),Ot(.05,L,2,"highpass",2500,.5,.25),$.toene.concat([$.toene[0]+12,$.toene[2]+12]).forEach((be,le)=>oe(be+12,.055,L+.04*le,3.6)),rt=.5}else U==="welle"?ji.length<3&&ji.push([Fn[Jn].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):U==="zuenden"?(oe(74,.09,L,2.6),oe(81,.05,L+.12,2.4)):U==="funke"?(oe(62,.08,L,2.6),oe(69,.06,L+.14,2.6),oe(74,.05,L+.28,2.8)):U==="feld"?(oe(77,.04,L,2.4),oe(81,.03,L+.12,2.4)):U==="tipp"&&oe([72,74,77,79,81,84][F%6],.018,L,.7);else if(U==="idee")Kt=d(F,0,1);else if(U==="wunsch"){let $=mn[d(Math.floor(Kt*mn.length),0,mn.length-1)];Ot(.05,L,.035,"bandpass",2600,1,.003),oe($,.09,L,2.6,.006,3),oe($+7,.04,L+.08,2.4,.01,3),B.gain.setTargetAtTime(1.18,L,.03),B.gain.setTargetAtTime(1,L+.09,.22)}else U==="ring"?(oe(69,.05,L,3.6,.45,2.5),oe(76,.03,L+.1,3.4,.5,2.5)):U==="enger"?Ot(.05,L,1,"bandpass",1400,.8,2.2):U==="zuenden2"?(Ne(26,.5,L,2.6),Ne(38,.3,L,2.2),Ot(.14,L,1.2,"lowpass",500,.5,.01),[62,69,74].forEach(($,be)=>oe($,.05,L+.02*be,4,.15,2.5)),rt=.5):U==="muendung"?(Bt=Math.max(Bt,Math.min(8,F+1)),oe([62,64,66,69,71,74,76,78][F%8],.055,L,3.2,.18,2.5),Ne(38,.1,L,1.6)):U==="bruch"?(Ze=5,re=0,Et=0,Ne(26,.6,L,3.6),Ne(38,.35,L,3.2),Ot(.07,L,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach(($,be)=>oe($,.05,L+.015*be,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach($=>oe($[0],.075,L+$[1],$[2],.07,3.5)),rt=1):U==="bahn"?(re=[0,2,1,3,0,2,3][F%7],En=2.5,wn=0,Ne(Sn[re][0]+12,.16,L,2),Ot(.03,L,1.2,"highpass",2200,.5,.15),oe([62,66,69,74,78,81,86][F%7],.06,L,2.8,.05,3),oe(Sn[re][5]+12,.035,L+.12,2.6,.05,3),rt=Math.max(rt,.4)):U==="werk"?(re=0,En=4,wn=0,Ne(26,.42,L,3),Ne(38,.3,L,2.6),Ot(.05,L,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach(($,be)=>oe($,.045,L+.015*be,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach($=>oe($[0],.06,L+$[1],$[2],.07,3.5)),rt=.8):U==="welle"?oe(en[4+Math.floor(Math.random()*4)]+12,.035,L,2.6,.06,2.5):U==="zuenden"?(oe(74,.06,L,2.8,.02,3),oe(81,.03,L+.1,2.6,.02,3)):U==="funke"?(oe(62,.05,L,3,.05,3),oe(69,.04,L+.15,3,.05,3),oe(74,.035,L+.3,3,.05,3)):U==="feld"?(oe(74,.03,L,2.4,.03,3),oe(81,.02,L+.12,2.4,.03,3)):U==="tipp"&&oe([74,76,78,81,83,86][F%6],.014,L,.7,.02,2.5)},ducke(U){Ft=U,y&&tt&&C.gain.setTargetAtTime(rn(),y.currentTime,U?.25:.8)},pegel(){if(!W)return 0;let U=new Float32Array(W.fftSize);W.getFloatTimeDomainData(U);let F=0;for(let L=0;L<U.length;L++)F+=U[L]*U[L];return Math.sqrt(F/U.length)},zustand(){return y?y.state:"keiner"},leiser(){return nt},stille(U){Math.abs(U-_t)<.01||(_t=U,y&&tt&&!Ft&&C.gain.setTargetAtTime(rn(),y.currentTime,.6))},stilleWert(){return _t}}}let qt=r==="p"||r==="q"?G0(r):(function(c){let p=null,x,y,C,k,W=[],B,K,Q=!1,te=!1,me=!1,he=0,ye=0,Fe=0,Qe=0,ct=1.5;try{Q=sessionStorage.getItem("lw-ton")==="aus"}catch{}let tt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ft=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],nt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],_t=0,gt=null,rn=-1,dn=null,Ze=null,Kt=0,Bt=c==="r"||c==="s",Ce=.55,Tt=0,Pt=()=>Q||me?0:Ce*(1-.8*he)*(1-.85*Tt)*(1-.75*Kt);function Xt(ve,ge){let fe=Math.floor(p.sampleRate*ve),U=p.createBuffer(2,fe,p.sampleRate);for(let F=0;F<2;F++){let L=U.getChannelData(F);for(let $=0;$<fe;$++)L[$]=(Math.random()*2-1)*(ge?Math.pow(1-$/fe,ge):1)}return U}function qn(){let ve=window.AudioContext||window.webkitAudioContext;if(!ve)return!1;p=new ve,x=p.createGain(),x.gain.value=0;let ge=p.createDynamicsCompressor();ge.threshold.value=-16,ge.ratio.value=4,ge.attack.value=.01,ge.release.value=.3,k=p.createAnalyser(),k.fftSize=1024,x.connect(ge),ge.connect(k),k.connect(p.destination),C=p.createConvolver(),C.buffer=Xt(3.8,2.6);let fe=p.createGain();fe.gain.value=.6,C.connect(fe),fe.connect(x),y=p.createBiquadFilter(),y.type="lowpass",y.frequency.value=230,y.Q.value=.5,y.connect(x),y.connect(C),tt[0].forEach(function(F,L){let $=p.createGain();$.gain.value=0,$.connect(y);let be=[-7,6].map(function(Ct){let $t=p.createOscillator();return $t.type="sawtooth",$t.frequency.value=F,$t.detune.value=Ct+(L-2)*1.5,$t.connect($),$t.start(),$t}),le=p.createOscillator(),ke=p.createGain();le.frequency.value=.05+L*.023,ke.gain.value=.012,le.connect(ke),ke.connect($.gain),le.start(),W.push({g:$,os:be})});let U=p.createBufferSource();return U.buffer=Xt(2,0),U.loop=!0,K=p.createBiquadFilter(),K.type="bandpass",K.frequency.value=500,K.Q.value=.7,B=p.createGain(),B.gain.value=0,U.connect(K),K.connect(B),B.connect(x),B.connect(C),U.start(),gt=Xt(.05,1.5),Bt&&(dn=Xt(.3,2),Ze=Xt(2,0)),!0}function rt(ve,ge,fe,U){if(!te||Q)return;let F=p.currentTime+(fe||0),L=U||2.4,$=p.createGain();$.gain.setValueAtTime(0,F),$.gain.linearRampToValueAtTime(ge,F+.008),$.gain.exponentialRampToValueAtTime(1e-4,F+L);let be=p.createOscillator();be.type="sine",be.frequency.value=ve,be.connect($);let le=p.createOscillator(),ke=p.createGain();le.type="sine",le.frequency.value=ve*2.76,ke.gain.value=.22,le.connect(ke),ke.connect($);let Ct=$;if(p.createStereoPanner){let gn=p.createStereoPanner();gn.pan.value=Math.random()*1.4-.7,$.connect(gn),Ct=gn}let $t=p.createGain();$t.gain.value=.45,Ct.connect($t),$t.connect(x),Ct.connect(C),be.start(F),le.start(F),be.stop(F+L+.1),le.stop(F+L+.1)}function Un(ve,ge){if(!te||Q)return;let fe=p.currentTime;rt(ve,ge,0,1.1),ve<900&&rt(ve*2,ge*.5,0,.8);let U=p.createBufferSource(),F=p.createBiquadFilter(),L=p.createGain();U.buffer=gt,F.type="bandpass",F.frequency.value=2600,F.Q.value=1,L.gain.setValueAtTime(ge*1.1,fe),L.gain.exponentialRampToValueAtTime(1e-4,fe+.04),U.connect(F),F.connect(L),L.connect(x),U.start(fe)}let Fn=ve=>440*Math.pow(2,(ve-69)/12),kn=ve=>Math.max(p.currentTime,ve||0),$n=[38,34,41,36],Qi=[38,41,43,45],Wi=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],Pi=60/92/2,nn=0,pi=0,Jn=0,mi=0,us=0,Ui=0,ws=0,ji=-1,Os=0,It=0,pn=0,on=0,Sn=0,mn=-1,re=-1,Et=0,Nn=0,sn=0,Cn=0,Hn=0,Bn=0;function wn(ve,ge){Fe=ve;let fe=kn(ge);W.forEach((U,F)=>U.os.forEach(function(L){L.frequency.cancelScheduledValues(fe),L.frequency.setTargetAtTime(tt[ve][F],fe,.04)}))}function An(ve,ge,fe,U,F){if(!te||Q||!(ge>0))return;ge*=2.8;let L=kn(fe),$=Fn(ve),be=F||.07,le=Math.max(.2,U||1.2),ke=p.createGain();ke.gain.setValueAtTime(1e-4,L),ke.gain.linearRampToValueAtTime(ge,L+be),ke.gain.setTargetAtTime(ge*.7,L+be,.35),ke.gain.setTargetAtTime(1e-4,L+le,.18);let Ct=p.createBiquadFilter();Ct.type="lowpass",Ct.Q.value=.4,Ct.frequency.value=Math.min(2400,$*3.2),Ct.connect(ke),[[$,"sawtooth",.5],[$,"triangle",.6],[$/2,"triangle",.45]].forEach(function(gn){let jn=p.createOscillator(),On=p.createGain();jn.type=gn[1],jn.frequency.value=gn[0],On.gain.value=gn[2],jn.connect(On),On.connect(Ct),jn.start(L),jn.stop(L+le+1.3)});let $t=p.createGain();$t.gain.value=.5,ke.connect($t),$t.connect(x),ke.connect(C)}function Vt(ve,ge,fe){if(!te||Q||!(ge>0))return;ge*=1.3;let U=kn(fe),F=Fn(ve),L=p.createOscillator(),$=p.createOscillator(),be=p.createGain(),le=p.createGain();L.type="sine",L.frequency.value=F,$.type="sine",$.frequency.value=F*2,be.gain.value=.5,$.connect(be),be.connect(le),L.connect(le),le.gain.setValueAtTime(1e-4,U),le.gain.exponentialRampToValueAtTime(ge,U+.005),le.gain.exponentialRampToValueAtTime(1e-4,U+1.1);let ke=p.createGain();ke.gain.value=.4,le.connect(x),le.connect(ke),ke.connect(C),L.start(U),$.start(U),L.stop(U+1.2),$.stop(U+1.2);let Ct=p.createBufferSource(),$t=p.createBiquadFilter(),gn=p.createGain();Ct.buffer=dn,$t.type="lowpass",$t.frequency.value=260,$t.Q.value=.7,gn.gain.setValueAtTime(ge*1.2,U),gn.gain.exponentialRampToValueAtTime(1e-4,U+.22),Ct.connect($t),$t.connect(gn),gn.connect(x),Ct.start(U)}function En(ve,ge,fe){if(!te||Q||!(ge>0))return;ge*=2.6;let U=kn(fe),F=Fn(ve),L=p.createGain(),$=p.createBiquadFilter();L.gain.setValueAtTime(1e-4,U),L.gain.exponentialRampToValueAtTime(ge,U+.01),L.gain.exponentialRampToValueAtTime(1e-4,U+.24),$.type="lowpass",$.frequency.value=1e3,$.Q.value=.5,$.connect(L),[[F,.6],[F*2,.3]].forEach(function(le){let ke=p.createOscillator(),Ct=p.createGain();ke.type="sawtooth",ke.frequency.value=le[0],Ct.gain.value=le[1],ke.connect(Ct),Ct.connect($),ke.start(U),ke.stop(U+.3)});let be=p.createGain();be.gain.value=.6,L.connect(be),be.connect(x),L.connect(C)}function en(ve,ge){if(!te||Q||!(ve>0))return;let fe=kn(ge),U=p.createBufferSource(),F=p.createBiquadFilter(),L=p.createGain();U.buffer=gt,F.type="bandpass",F.frequency.value=1500,F.Q.value=.6,L.gain.setValueAtTime(ve,fe),L.gain.exponentialRampToValueAtTime(1e-4,fe+.045),U.connect(F),F.connect(L),L.connect(x),L.connect(C),U.start(fe)}function Xn(ve,ge,fe){if(!te||Q)return;let U=kn(ge),F=p.createBufferSource(),L=p.createBiquadFilter(),$=p.createGain();F.buffer=Ze,F.loop=!0,L.type="bandpass",L.frequency.value=2600,L.Q.value=.4,$.gain.setValueAtTime(1e-4,U),$.gain.exponentialRampToValueAtTime(ve,U+fe),$.gain.exponentialRampToValueAtTime(1e-4,U+fe+.08),F.connect(L),L.connect($),$.connect(x),$.connect(C),F.start(U),F.stop(U+fe+.2)}function xt(ve,ge,fe,U,F){Wi[ve].forEach(function(L){An(L[0],U,ge+L[1]*fe,L[2]*fe*.95),F&&rt(Fn(L[0]+12),U*.5,Math.max(0,ge+L[1]*fe-p.currentTime),2.2)})}function ne(ve,ge,fe,U,F,L){if(!Os){let $t=document.querySelector(".lw-weg");Os=Math.max(4e3,($t?$t.offsetHeight:0)-innerHeight)}let $=ji<0?0:ge-ji,be=Math.abs($)*Os,le=$>0;ji=ge,ws=ge,nn=U?5:ge<P.ideen[0]?0:ge<P.ring[0]?1:ge<P.zuend?2:ge<P.linie?3:4,ge<P.loesungen-.02?pi=0:ge>=P.linie&&(pi=8),ge<P.ideen[0]?_t=0:ge>=P.ring[0]&&(_t=1),Jn=nn===4?d((ge-P.linie)/(ie-P.linie),0,1):0,mi=f(.84,.97,ge),us+=(L-us)*(1-Math.exp(-ve*4));let ke=Math.min(1,us*1.6);Ui+=(ke-Ui)*(1-Math.exp(-ve*(ke>Ui?5:.7)));let Ct=nn===4?f(.93,.985,Jn):0;if((Math.abs(Ct-Kt)>.03||Ct===0!=(Kt===0))&&(Kt=Ct,me||x.gain.setTargetAtTime(Pt(),F,.08)),c==="r")oe(be,le,F);else for(Cn<F-.5&&(Cn=F+.02);Cn<F+.14;)Ne(Cn),Cn+=Pi}function oe(ve,ge,fe){if(nn===0||nn===2)Fe!==0&&fe>Nn&&wn(0),Et=0;else if(nn===1){let F=Math.min(3,Math.floor(_t*4));F!==Et&&(Et=F,wn(F),ge&&(An($n[F]+12,.05,0,2.8,.25),Vt($n[F],.12)))}let U=-1;if(nn===4&&Jn<.93&&(U=Math.min(31,Math.floor(Jn/.93*32))),U!==mn){if(U>=0&&ge&&fe-Sn>.05){Sn=fe;let F=U>>3;F!==re&&(re=F,wn([0,2,1,0][F]),An([69,72,74,76][F],.06+.012*F,0,2.4,.12),Vt(Qi[F],.22+.06*F)),En(Qi[F]+(U%2?12:0),(.05+.05*Jn)*(U%4===0?1.3:1)),U%4===2&&Vt(Qi[F],.08+.12*Jn),U===26&&Xn(.05,0,1.2)}mn=U}if(nn!==4&&(re=-1),(nn===3||nn===5)&&fe>Nn){It+=ve;let F=nn===3?115:95*(1+1.5*mi);if(It>=F&&(It=0,fe-Sn>.07)){Sn=fe;let L=pn%16,$=1-.65*mi;nn===5&&L===0&&pn>0&&(on=(on+1)%4,wn(on),Vt($n[on],.2*$),mi<.3&&fe-sn>1.7&&(sn=fe,xt(on,fe+.02,.36,.06,!1))),En($n[Fe]+[0,12,7,12][L%4],nn===3?.03+.03*us:(.035+.045*us)*$),pn++}}else It=0}function Ne(ve){let ge=Hn%8,fe=(Hn>>3)%4;ge===0&&fe===0&&Bn++;let U=nn===0||nn===2||nn===4&&Jn>.55,F=U?0:fe,L=$n[F],$=Ui,be=1-.7*mi;if(ge===0&&F!==Fe&&wn(F,ve),nn===0)ge===0&&Vt(38,.05,ve);else if(nn===1)ge===0&&(Vt(L,.07+.1*$,ve),An(L+12,.03+.02*_t,ve,Pi*7,.3)),$>.12&&En(L+(ge%2?12:0),.02+.035*$,ve);else if(nn===2){let le=f(P.ring[0],P.zuend,ws);ge%2===0&&Vt(ge%4?45:38,.06+.2*le,ve),En(38+(ge%2?12:0),.03+.05*le,ve),ge===0&&An(57,.04+.03*le,ve,Pi*7,.2)}else if(nn===3)ge===0?Vt(L,.16+.1*$,ve):ge===4&&Vt(L,.07+.06*$,ve),En(L+(ge%2?12:0),.03+.04*$,ve),ge===0&&pi>=[1,3,5,7][fe]&&xt(fe,ve,Pi*2,.05+.03*$+.004*pi,pi>=7);else if(nn===4){let le=Jn;Kt<.5&&((ge===0||ge===4||le>.5&&(ge===3||ge===6))&&Vt(L,(ge===0?.2:.12)+.14*le,ve),En(L+(ge%2?12:0),.045+.05*le,ve),le>.3&&(en(.012+.035*le,ve),en(.008+.025*le,ve+Pi/2)),ge===0&&An([69,72,74,76][Math.min(3,Math.floor(le*4))],.06+.04*le,ve,Pi*7.5,.12))}else{let le=(.25+.75*$)*be,ke=[.4,0,0,.16,.28,0,.2,0][ge];ke&&(mi<.6||ge===0)&&Vt(L,ke*le,ve),mi<.6&&En(L+(ge%2?12:0),(.03+.05*$)*be,ve),ge===0&&(Bn%2===1&&mi<.5?xt(fe,ve,Pi*2,(.05+.05*$)*be,!0):An(L+24,(.035+.02*$)*be,ve,Pi*7.5,.25)),Bn%2===0&&(ge===2||ge===5)&&mi<.6&&rt(Ft[4+Hn*3%6],.03*le,Math.max(0,ve-p.currentTime),2)}Hn++}function Ot(ve,ge,fe){if(ve==="ring"?(An(45,.05,0,3.2,.3),An(52,.04,0,3.2,.3),Vt(45,.22)):ve==="muendung"&&(pi=Math.max(pi,Math.min(8,ge+1))),ve==="werk"&&(Vt(38,.45),Vt(26,.25),ge===0?(wn(3),[48,55,64].forEach(U=>An(U,.06,0,3,.1))):(wn(0),[50,57,62].forEach(U=>An(U,.06,0,3,.1))),on=Fe,pn=1,sn=fe),c==="r"){if(ve==="zuenden2")pi=0,wn(0),Vt(38,.45),Vt(26,.28),xt(0,fe+.06,.3,.085,!0),sn=fe;else if(ve==="muendung"){let U=ge%4;wn(U),Vt($n[U],ge>=4?.3:.16),xt(U,fe+.03,.27,ge>=4?.08:.06,ge>=4),sn=fe,pn=0}else if(ve==="bruch"){nn=5,pn=0,on=0,It=0;let U=.7,F=4*U,L=fe+.3;Nn=L+4*F+2.5;for(let be=0;be<4;be++){let le=L+be*F;wn(be,le),xt(be,le,U,.1,!0),Vt($n[be],.42,le),Vt($n[be],.2,le+2*U),Vt($n[be],.14,le+3.5*U);for(let ke=0;ke<8;ke++)En($n[be]+(ke%2?12:0),.05,le+ke*U/2)}let $=L+4*F;wn(0,$),An(74,.11,$,3.2),An(62,.08,$,3.2),Vt(38,.5,$),Vt(26,.3,$),rt(Fn(86),.06,$-p.currentTime,4)}}else ve==="zuenden2"?(pi=0,nn=3,Hn=0,Cn=fe+.03,Vt(26,.28),xt(0,fe+.04,Pi*2,.08,!0)):ve==="muendung"?(Vt($n[Fe],.14),En($n[Fe]+12,.07)):ve==="bruch"&&(nn=5,Hn=0,Bn=0,Cn=fe+.3,Ui=Math.max(Ui,.8),Vt(26,.3,fe+.3))}function hn(){if(!p)return;let ve=p.currentTime,ge=[.17,.13,.1*ye,.085*ye,.07*ye];W.forEach((fe,U)=>{fe.g.gain.setTargetAtTime(ge[U],ve,1.4)}),y.frequency.setTargetAtTime(230+2500*Math.pow(ye,1.4),ve,1)}function Ii(){if(Q||!p&&!qn())return!1;if(p.state==="suspended"&&p.resume(),!te){te=!0,x.gain.setTargetAtTime(Pt(),p.currentTime,.9),hn();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:Ii,laeuft:()=>te&&!Q,aus:()=>Q,schalte(){Q=!Q;try{sessionStorage.setItem("lw-ton",Q?"aus":"an")}catch{}return Q?(p&&x.gain.setTargetAtTime(0,p.currentTime,.15),te=!1):Ii(),!Q},takt(ve,ge,fe,U,F){if(!te||Q)return;let L=p.currentTime;Math.abs((F||0)-he)>.02&&(he=F||0,me||x.gain.setTargetAtTime(Pt(),L,2.2));let $=U?(.35+.65*f(ie+.005,.62,ge))*(1-.72*f(.84,.97,ge)):0;Math.abs($-ye)>.02&&(ye=$,hn());let be=Math.min(1,Math.abs(fe)*9);B.gain.setTargetAtTime(be*.16,L,.12),K.frequency.setTargetAtTime(350+be*1500,L,.2),Bt&&ne(ve,ge,fe,U,L,be);{let le=ge>=P.eng[0]&&ge<P.zuend?Math.floor((ge-P.eng[0])/(P.zuend-P.eng[0])*6):-1;le>rn&&le>=0&&fe>0&&(rt([587.33,698.46,783.99,880,1046.5,1174.66][le],.03+.006*le,0,1.3),Bt&&Vt(le%2?45:38,.1+.035*le)),rn=le}if(Qe+=ve,!Bt&&Qe>13&&(Qe=0,Fe=(Fe+1)%tt.length,W.forEach((le,ke)=>le.os.forEach(Ct=>Ct.frequency.setTargetAtTime(tt[Fe][ke],L,1.3)))),ct-=ve*(1+be*2),ct<=0){ct=((U?.7:1.8)+Math.random()*(U?1.9:3.2))*(1+2.5*he);let le=U?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);rt(Ft[le]*(Fe===1&&!Bt?.943874:1),(U?.05:.035)*(1-.5*he),0,3)}},ereignis(ve,ge){if(!te||Q)return;let fe=p.currentTime;if(Bt&&Ot(ve,ge,fe),ve==="bruch"){let U=p.createOscillator(),F=p.createGain();U.type="sine",U.frequency.setValueAtTime(96,fe),U.frequency.exponentialRampToValueAtTime(30,fe+1.5),F.gain.setValueAtTime(.9,fe),F.gain.exponentialRampToValueAtTime(1e-4,fe+2),U.connect(F),F.connect(x),U.start(fe),U.stop(fe+2.1);let L=p.createBufferSource(),$=p.createBiquadFilter(),be=p.createGain();L.buffer=Xt(1.6,1.5),$.type="lowpass",$.frequency.setValueAtTime(8e3,fe),$.frequency.exponentialRampToValueAtTime(160,fe+1.4),be.gain.value=.4,L.connect($),$.connect(be),be.connect(x),be.connect(C),L.start(fe),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((le,ke)=>rt(le,.11,.03+ke*.07,4.5)),ye=.5,hn()}else if(ve==="werk"){let U=p.createOscillator(),F=p.createGain();U.type="sine",U.frequency.setValueAtTime(110,fe),U.frequency.exponentialRampToValueAtTime(41,fe+1.2),F.gain.setValueAtTime(.55,fe),F.gain.exponentialRampToValueAtTime(1e-4,fe+1.6),U.connect(F),F.connect(x),U.start(fe),U.stop(fe+1.7);let L=p.createBufferSource(),$=p.createBiquadFilter(),be=p.createGain();L.buffer=Xt(1.3,1.8),$.type="lowpass",$.frequency.setValueAtTime(400,fe),$.frequency.exponentialRampToValueAtTime(5200,fe+.5),be.gain.value=.16,L.connect($),$.connect(be),be.connect(x),be.connect(C),L.start(fe),(ge?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((le,ke)=>rt(le,.1-ke*.012,.04+ke*.09,4.2))}else if(ve==="ring"){rt(1174.66,.075,0,3.6),rt(2349.32,.04,.02,3),rt(1760,.035,.09,3.2);let U=p.createBufferSource(),F=p.createBiquadFilter(),L=p.createGain();U.buffer=Xt(1.1,1.6),F.type="bandpass",F.Q.value=1.1,F.frequency.value=1500,L.gain.setValueAtTime(1e-4,fe),L.gain.exponentialRampToValueAtTime(.04,fe+.12),L.gain.exponentialRampToValueAtTime(1e-4,fe+1),U.connect(F),F.connect(L),L.connect(x),L.connect(C),U.start(fe)}else if(ve==="enger")rt(587.33,.03,.1,2);else if(ve==="zuenden2"){let U=p.createOscillator(),F=p.createOscillator(),L=p.createGain();U.type="sine",F.type="sine",U.frequency.value=65.41,F.frequency.value=130.81;let $=p.createGain();$.gain.value=.3,F.connect($),$.connect(L),L.gain.setValueAtTime(1e-4,fe),L.gain.exponentialRampToValueAtTime(.4,fe+.02),L.gain.exponentialRampToValueAtTime(1e-4,fe+1.4),U.connect(L),L.connect(x),L.connect(C),U.start(fe),F.start(fe),U.stop(fe+1.5),F.stop(fe+1.5);let be=p.createBufferSource(),le=p.createBiquadFilter(),ke=p.createGain();be.buffer=Xt(.7,3),le.type="lowpass",le.frequency.value=1500,le.Q.value=.5,ke.gain.value=.13,be.connect(le),le.connect(ke),ke.connect(x),ke.connect(C),be.start(fe),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((Ct,$t)=>rt(Ct[0],Ct[1],.02+$t*.045,4.2))}else if(ve==="muendung"){let U=Ft[2+ge%8];rt(U,.05,0,3.4),rt(U*1.5,.018,.06,2.6);let F=p.createOscillator(),L=p.createGain();F.type="sine",F.frequency.value=U/4,L.gain.setValueAtTime(1e-4,fe),L.gain.exponentialRampToValueAtTime(.07,fe+.12),L.gain.exponentialRampToValueAtTime(1e-4,fe+1.6),F.connect(L),L.connect(x),F.start(fe),F.stop(fe+1.7)}else if(ve==="zuenden")rt(1174.66,.11,0,3.6),rt(2349.32,.035,.015,2.2),rt(1760,.045,.11,3.2);else if(ve==="welle")rt(Ft[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(ve==="tipp")rt(Ft[4+ge%9],.016,0,.8);else if(ve==="funke")rt(1174.66,.09,0,3),rt(1760,.06,.12,3.4);else if(ve==="feld")rt(1174.66,.045,0,2.6),rt(1760,.03,.12,2.8);else if(ve==="bahn")rt(Ft[2+ge%7],.04,0,2.2);else if(ve==="idee")_t=d(ge,0,1);else if(ve==="wunsch"){let U=nt[Math.min(nt.length-1,Math.floor(_t*nt.length))];Un(U,.13),rt(U*1.5,.04,.07,2.2)}},ducke(ve){me=ve,p&&te&&x.gain.setTargetAtTime(Pt(),p.currentTime,ve?.25:.8)},pegel(){if(!k)return 0;let ve=new Float32Array(k.fftSize);k.getFloatTimeDomainData(ve);let ge=0;for(let fe=0;fe<ve.length;fe++)ge+=ve[fe]*ve[fe];return Math.sqrt(ge/ve.length)},zustand(){return p?p.state:"keiner"},leiser(){return he},stille(ve){Math.abs(ve-Tt)<.01||(Tt=ve,p&&te&&!me&&x.gain.setTargetAtTime(Pt(),p.currentTime,.6))},stilleWert(){return Tt}}})(r);function Ls(c){let p=c.length,x=[];for(let y=0;y<p;y++){let C=c[Math.max(0,y-1)],k=c[Math.min(p-1,y+1)],W=(k[1]-C[1])/(k[0]-C[0]);if(y>0&&y<p-1){let B=(c[y][1]-C[1])/(c[y][0]-C[0]),K=(k[1]-c[y][1])/(k[0]-c[y][0]);W=B*K<=0?0:Math.sign(B)*Math.min(Math.abs(W),3*Math.abs(B),3*Math.abs(K))}x.push(W)}return function(y){let C=0;for(;C<p-2&&y>c[C+1][0];)C++;let k=c[C],W=c[C+1],B=W[0]-k[0],K=d((y-k[0])/B,0,1),Q=K*K,te=Q*K;return(2*te-3*Q+1)*k[1]+(te-2*Q+K)*B*x[C]+(-2*te+3*Q)*W[1]+(te-Q)*B*x[C+1]}}let W0=1.35,Gd=.25,xh=[5,5],_h=null,ho=null,Wd=null,qd=null,Xd=null,Zd=null,Yd=null,Kd=null,$d=null,ga=45,q0=112;function X0(){let c=Rt.aspect,p=Math.tan(ga*Math.PI/360),x=c<.8;xh=Ve.map(Fe=>Math.max(Fe.b/((x?.94:.7)*2*p*c),Fe.h/(.62*2*p)));let[y,C]=Ve,k=xh,W=ze,B=P,K=x?1.25:1;ho=Ls([[0,ee],[B.auftakt,ee+.1],[B.ideen[0],Te],[.106,Te+(st-Te)*.205],[.13,Te+(st-Te)*.494],[.152,Te+(st-Te)*.759],[B.ideen[1],st],[B.zuend,dt],[B.schuss,dt+St],[B.loesungen,dt+St+.55],[B.linie,Ee(At-1)+.35],[.32,-2.3],[.347,-1.15],[B.eintritt,Ge-.05],[B.bruch,0],[.378,3.4],[.392,5.2],[B.faecher,7.6],[B.lenken[0],T],[B.lenken[1],Y],[B.bahnen,Y+2.2],[.62,y.oben_s-2.8],[B.werk1[0],y.oben_s],[B.werk1[1],y.unten_s+.4],[B.werk1[2],y.unten_s+1.3],[B.andere,y.unten_s+4.8],[.762,C.oben_s-3.85],[B.werk2[0],C.oben_s],[B.werk2[1],C.unten_s+.4],[B.werk2[2],C.unten_s+1.3],[.875,C.unten_s+5],[.915,W-2.5],[B.schluss,W],[.945,W+1.5],[1,W+3]]);let Q=x?.74:1,te=[[0,.05,4.4],[B.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[B.ideen[1],.03,6.4],[.1815,-.02,5.95],[B.zuend,-.06,5],[B.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Fe=>[Fe[0],ho(Fe[0])-Fe[1]*2*Fe[2]*Q*p,Fe[2]*Q]),me=Fe=>[Fe,ho(Fe)-W0];_h=Ls(te.map(Fe=>[Fe[0],Fe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],me(.408),me(B.faecher),me(B.lenken[0]),me(B.lenken[1]),me(B.bahnen),me(.62),[.638,y.s-2.9],[B.werk1[1],y.s-.12],[B.werk1[2],y.s+.45],me(B.andere),me(.762),[.779,C.s-3],[B.werk2[1],C.s-.12],[B.werk2[2],C.s+.45],me(.875),[.915,W-3.2],[.935,W-.1],[1,W]]));let he=x?(6*De+1.6)/(2*p*c):Math.max(d(innerHeight/(224*p)*.93,6.4,9.2),4.9/(p*c)),ye=6.2;q0=x?0:112,Wd=Ls(te.map(Fe=>[Fe[1],Fe[2]]).concat([[-3.3,6.3*Q],[-1.6,(x?5.3:6)*K],[-.4,(x?5.35:5.45)*K],[1.5,5.6*K],[4.2,he*.94],[6.5,he],[y.s-6.2,he],[y.s-1.6,k[0]],[y.s+.8,k[0]],[y.s+5.5,he],[C.s-6.5,he],[C.s-1.6,k[1]],[C.s+.8,k[1]],[W-2,ye],[W,ye]])),qd=Ls([[ee-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[W,0]]),Xd=Ls([[ee-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[y.s-5.5,.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,.5],[C.s-5.5,.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,.5],[W-6,.5],[W-1,0],[W,0]]),Zd=Ls([[ee-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[y.s-5.5,1.5],[y.s-1.2,0],[y.s+.8,0],[y.s+4.5,1.5],[C.s-5.5,1.5],[C.s-1.2,0],[C.s+.8,0],[C.s+4.5,1.5],[W-6,1.5],[W-1,0],[W,0]]),Xl=kp(),Yd=Ls([[ee-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,He],[W,He]]),Kd=Ls([[ee-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,He],[W,He]]),$d=Ls([[ee-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[y.s-4,.42],[y.s-1.2,.24],[y.s+.8,.24],[y.s+5,.42],[C.s-4,.42],[C.s-1.2,.24],[C.s+.8,.24],[C.s+5,.42],[W-3,.4],[W-.5,.17],[W,.17]]),Gd=.04*2*4.5*Q*p*c,et.uRadK.value=x?.85:1,Ln(x),sg()}let $i=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(c=>{let p=c.getAttribute("data-lw-st").split(",");return{el:c,von:+p[0],bis:+p[1],ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(x=>({el:x,ab:+x.getAttribute("data-lw-ab")})),bleibt:c.querySelector(".lw-bleibt")}}),Jd=$i.find(c=>c.ort==="anfrage"),Cl=Jd?Jd.von:.935;function Qd(c){let p=$i.length?$i[0].ort:"";return $i.forEach(x=>{x.ort&&c>=x.von-.004&&(p=x.ort)}),p}let jd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Pl=e.querySelector(".lw-weg");function ep(){return Math.max(1,(Pl?Pl.offsetHeight:i.scrollHeight)-innerHeight)}function Z0(c,p){let x=innerHeight;$i.forEach((y,C)=>{let k=1/Rh(y.von),W=1/Rh(y.bis),B=y.von<=0?1:f(y.von-.004*k,y.von+.012*k,c),K=y.bis>=1?1:1-f(y.bis-.012*W,y.bis+.004*W,c),Q=Math.min(B,K);if(Q<=0&&y.sicht===0&&!(y.bleibt&&c>y.bis&&c<y.bis+.06))return;let te=Q;if(y.bleibt){let he=1-f(y.bis+.03*W,y.bis+.044*W,c),ye=Math.min(B,he);te=Math.max(Q,ye);let Fe=te>.001?Q/te:0;y.el.style.setProperty("--lw-rest",Fe.toFixed(3)),y.el.style.setProperty("--lw-glanz",d((ye-Q)*1.4,0,1).toFixed(3))}y.sicht=te,y.el.style.opacity=te.toFixed(3);let me=C===0?-f(0,P.auftakt*1.12,c)*.12*x:(K-B)*.07*x+((y.von+y.bis)/2-c)*60;y.el.style.transform="translate3d("+(y.ort==="anfrage"?0:-p*9).toFixed(1)+"px,"+me.toFixed(1)+"px,0)",y.el.classList.toggle("lw-da",Q>.6),y.spaet.forEach(he=>{he.el.style.opacity=(f(he.ab,he.ab+.014/Rh(he.ab),c)*(y.bleibt&&te>.001?Q/te:1)).toFixed(3)})}),jd.forEach(y=>{let C=+y.getAttribute("data-lw-sprung");y.setAttribute("aria-current",Math.abs(c-C)<.06?"true":"false")})}function Il(c,p){window.scrollTo({top:Ch(c)*ep(),behavior:p?"auto":"smooth"})}$i.forEach((c,p)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Il(p===0?0:(c.von+c.bis)/2,!0)})}),jd.forEach(c=>{c.addEventListener("click",function(){Il(+c.getAttribute("data-lw-sprung"))})});let tp=document.querySelector("#menue [data-kontakt]");tp&&tp.addEventListener("click",function(c){c.preventDefault(),Il(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let p=Qd(Math.max(0,Lt));p==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(p="linie"),c.href=c.getAttribute("href").split("#")[0]+(p&&p!=="anfang"?"#zu="+p:"")})});let fo=e.querySelector(".lw-weiter"),yh=fo?fo.querySelector("span"):null,np=performance.now(),Mh=!1,bh=0,aM=e.querySelector(".lw-start"),vs=null;function js(){let c=qt.laeuft();i.classList.toggle("lw-ton-an",c),vs&&(vs.setAttribute("aria-pressed",c?"true":"false"),vs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),vs.title=c?"Musik aus":"Musik an")}function Sh(){i.classList.add("lw-gewaehlt"),bh=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(vs=document.createElement("button"),vs.type="button",vs.className="rund lw-ton",vs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(vs,c.firstChild),vs.addEventListener("click",function(){qt.laeuft()||qt.aus()?qt.schalte():qt.start(),js(),Sh()}));let p=e.querySelector("[data-lw-los]"),x=e.querySelector("[data-lw-leise]");p&&p.addEventListener("click",function(){qt.aus()?qt.schalte():qt.start(),js(),Sh(),qt.ereignis("funke"),et.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),x&&x.addEventListener("click",function(){qt.aus()||qt.schalte(),js(),Sh()});let y="";try{y=sessionStorage.getItem("lw-ton")||""}catch{}if(y&&i.classList.add("lw-gewaehlt"),y==="an"){qt.start();let C=function(){qt.start(),js(),window.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",C,!0)};window.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",C,!0)}js()})();let wh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),si=e.querySelector(".lw-live"),Eh=si?si.querySelector("iframe"):null,Y0=si?si.querySelector("[data-lw-live-name]"):null,K0=si?si.querySelector("[data-lw-live-neu]"):null,Ji=!1;function ip(c){let p=Ve[c],x=wh[c];if(!si||Ji)return;let y=x.getBoundingClientRect();si.style.setProperty("--x",y.left+"px"),si.style.setProperty("--y",y.top+"px"),si.style.setProperty("--w",y.width+"px"),si.style.setProperty("--h",y.height+"px"),Y0.textContent=p.name,K0.href=p.url.split("?")[0],Eh.title="Website "+p.name,Eh.src=p.url,si.hidden=!1,si.offsetWidth,si.classList.add("lw-auf"),i.classList.add("lw-fest"),Ji=!0,qt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+p.name);let C=si.querySelector("[data-lw-live-zu]");C&&C.focus()}function Ll(c){if(Ji){if(Ji=!1,si.classList.remove("lw-auf"),i.classList.remove("lw-fest"),qt.ducke(!1),setTimeout(function(){Ji||(si.hidden=!0,Eh.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}$h.getDelta(),bh=performance.now()+7e3}}if(wh.forEach((c,p)=>{c.addEventListener("click",function(){qt.start(),js(),ip(p)})}),si){let c=si.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Ll(!1)})}window.addEventListener("popstate",function(){Ll(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&Ji&&Ll(!1)});let er=e.querySelector("form"),va=0,$0=0;function J0(){if(!er)return;let c=x=>{let y=er.querySelector('[name="'+x+'"]');return y&&y.value.trim()?1:0},p=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");p>va&&qt.ereignis("feld"),va=p,er.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}er&&(er.addEventListener("input",function(){et.uPuls.value=Math.min(1,et.uPuls.value+.5),qt.ereignis("tipp",$0++),J0()}),er.addEventListener("focusin",function(){et.uPuls.value=Math.max(et.uPuls.value,.6),qt.start(),js()}));let Th=!1,tr=0,Lt=-1,po=0,ri=0,nr=0,ir=0,Ds=0,sr=0,rr=!1,xs=null,sp=0,Pr=0,ar=0,mo=0;window.addEventListener("wheel",function(c){!Ji&&c.deltaX&&(ar=d(ar+c.deltaX*.0018,-1,1)),!Ji&&Lt>.985&&c.deltaY&&(_s=d(_s+c.deltaY*.0011,0,1))},{passive:!0});let _s=0,Dl=null;window.addEventListener("touchstart",function(c){Dl=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Dl===null||!c.touches[0]||Lt<.985)return;let p=c.touches[0].clientY;_s=d(_s+(Dl-p)*.0025,0,1),Dl=p},{passive:!0}),document.addEventListener("keydown",function(c){Lt<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?_s=d(_s+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(_s=d(_s-.15,0,1)))}),document.addEventListener("keydown",function(c){Ji||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?ar=d(ar-.55,-1,1):c.key==="ArrowRight"&&(ar=d(ar+.55,-1,1)))});let rp=1839,ap=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[1,0]],Q0=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.4],[.193,.4],[.199,.05],[.207,.05],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[1,0]],op=c=>p=>{let x=0;for(;x<c.length-2&&p>c[x+1][0];)x++;let y=c[x],C=c[x+1];return y[1]+(C[1]-y[1])*f(y[0],C[0],p)},Ah=op(l?Q0:ap),ys={r:rp/1400},Us=4e3,Ms=new Float64Array(Us+1);{let c=1/Us,p=C=>{let k=0,W=C(0);for(let B=1;B<=Us;B++){let K=C(B*c);k+=(W+K)*c/2,W=K}return k};ys.f=1+(ys.r-1)/p(op(ap));let x=0,y=Ah(0);for(let C=1;C<=Us;C++){let k=Ah(C*c);x+=(y+k)*c/2,y=k,Ms[C]=x}if(l){ys.r=1+(ys.f-1)*x;let C=ys.r*1400-rp;if(Pl&&C>.5){let k=document.createElement("div");k.style.height=C.toFixed(1)+"vh",Pl.appendChild(k)}}for(let C=0;C<=Us;C++)Ms[C]=C*c+(ys.f-1)*Ms[C]}function Rh(c){return 1+(ys.f-1)*Ah(c)}function Ch(c){let p=d(c,0,1)*Us,x=Math.min(Us-1,Math.floor(p));return d((Ms[x]+(Ms[x+1]-Ms[x])*(p-x))/ys.r,0,1)}function j0(c){let p=d(c,0,1)*ys.r,x=0,y=Us;for(;y-x>1;){let C=x+y>>1;Ms[C]<=p?x=C:y=C}return d((x+(p-Ms[x])/Math.max(1e-12,Ms[y]-Ms[x]))/Us,0,1)}function Ul(){tr=xs!==null?xs:j0(d((window.scrollY||i.scrollTop)/ep(),0,1))}window.addEventListener("scroll",function(){Ul(),np=performance.now(),(window.scrollY||0)>30&&(Mh=!0,tr>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Fs=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let p=c.clientX/innerWidth*2-1,x=c.clientY/innerHeight*2-1;if(sp+=Math.hypot(p-nr,x-ir),nr=p,ir=x,rr=!0,Th=c.pointerType==="mouse",Fs&&c.pointerType==="mouse"){Fs.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Fs.classList.add("lw-an");let y=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Fs.classList.toggle("lw-tauchen",!!(y&&y.hasAttribute("data-lw-tauch"))),Fs.classList.toggle("lw-klick",!!(y&&!y.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){rr=!1,Fs&&Fs.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(rr=!1)});let Fl=new ul,oM=h(),ls=h(),lp=new ts,xa=h();function eg(c,p,x){return Fl.setFromCamera({x:c,y:-p},Rt),Rt.getWorldDirection(ls),lp.setFromNormalAndCoplanarPoint(ls,xa),Fl.ray.intersectPlane(lp,x)}window.addEventListener("pointerdown",function(c){if(Ji)return;let p=c.target;if(p&&p.closest&&p.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let x=eg(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());x&&(et.uWelle1.value.set(x.x,x.y,x.z,et.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!qt.aus()&&(qt.start(),js()),qt.ereignis("welle"))});let cp=e.querySelector(".lw-buehne");function Ph(){let c=cp.clientWidth||innerWidth,p=cp.clientHeight||innerHeight,x=c/p;Zn.setSize(c,p,!1),Cr.setPixelRatio(Zn.getPixelRatio()),Cr.setSize(c,p);let y=Zn.getPixelRatio();hh.setSize(Math.max(2,Math.round(c*y*(l?.5:.75))),Math.max(2,Math.round(p*y*(l?.5:.75)))),Rr.uniforms.uAufl.value.set(c*y,p*y),Rt.aspect=x,ga=x>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/x)*180/Math.PI,45,92),Rt.fov=ga,Rt.updateProjectionMatrix();let C=p*y;et.uSeit.value=x,et.uTanH.value=Math.tan(ga*Math.PI/360),et.uBildPx.value=C,et.leereGroesse.value=C*.012,et.staubGroesse.value=C*.014,et.ideenGroesse.value=C*.028,et.flussGroesse.value=C*.01,X0(),Lt=-1,_a.forEach(k=>{k.breit=0})}let up=e.querySelector(".lw-schilder"),_a=[],go=h();function Nl(c,p){let x=document.createElement("span");x.className="lw-schild"+(p?" "+p:""),x.innerHTML=c,up&&up.appendChild(x);let y={el:x,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(C,k,W){let B=d(C||0,0,1),K=1;if(y.k=1,B>.004){go.copy(y.ort).applyMatrix4(Rt.matrixWorldInverse);let Q=-go.z;if(Q<.3)B=0;else{B*=f(y.nah*.5,y.nah,Q)*(1-f(y.fern*.7,y.fern,Q)),K=y.fest?1:d(5.5/Q,y.kMin||.55,y.kMax||1.3),y.zug&&(K*=1-.3*y.zug),y.k=K,go.applyMatrix4(Rt.projectionMatrix),y.breit||(y.breit=Math.max(x.offsetWidth,y.platz?y.platz.offsetWidth:0)||1);let te=y.breit*K/2;y.x=y.randX?y.randX>0?innerWidth-16-te:16+te:d((go.x*.5+.5)*innerWidth+(k||0)+y.seite*(te+y.luft),te+10,innerWidth-te-10),y.y=(-go.y*.5+.5)*innerHeight+(W||0)+y.hoch,B*=f(l?112:64,l?150:104,y.y)}}if(B<=.004){y.da&&(y.da=!1,x.style.opacity="0",x.style.visibility="hidden");return}y.da||(y.da=!0,x.style.visibility="visible"),x.style.opacity=B.toFixed(3),x.style.transform="translate3d("+y.x.toFixed(1)+"px,"+y.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+K.toFixed(3)+")"}};return _a.push(y),y}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){_a.forEach(c=>{c.breit=0})});let Bl=e.querySelector(".lw-satzpunkt"),ya=$i.length?$i[0].el:null,Gn=h(),vo=h(),lM=h(),fi=h(),Ir=0,cM=0,uM=0,hM=0,tg=-1,Lr=0,fM=0,hp=0,fp=0,dp=0,or=h(),pp=h(),dM=h(),Di=h(),mp=h(),Ma=new ti,gp=new ti;function pM(c,p){if(Ir<.3)return-1;let x=-1,y=l?38:26;for(let C=0;C<Dn;C++){let k=Re[C];if(k.sx<-900)continue;let W=Math.hypot(k.sx-c,k.sy-p);W<y&&(y=W,x=C)}return x}let ng=null,mM=6,Ol=-9,Ih=.5,Lh=2.2,zl=-1,vp=0,Dh=!1,xp=0,_p=0,gM=null,ba=-9,Uh=-99,Fh=0,yp=.8,ig=.02,Mp=.095,di=0,cs=0,Dr=0,kl=Je,Ur=null,bs=-99,Nh=-99,Bh=null,bp=new ti,Sp=new ti,Oh=h(),wp=new ti,xo=0,Sa=0,zh=-9,Ep=!1,_o=h(0,-dt,0),yo=0,Mo=0;function Tp(c,p){let x=f(ee+.05,ee+.7,c)*(1-f(Te+.9,st-.45,c));return p.set(Math.sin((c-ee)*1.9)*Gd*x,-c,0)}function vM(c,p,x){Fl.setFromCamera({x:c/innerWidth*2-1,y:-(p/innerHeight*2-1)},Rt);let y=Fl.ray;return Math.abs(y.direction.z)<1e-5?null:x.copy(y.direction).multiplyScalar(-y.origin.z/y.direction.z).add(y.origin)}function sg(){Re.forEach(function(c){Tp(Te+(st-Te)*c.g,c.heim).add(c.ab)})}let bo=Nl(_e.funke,l?"lw-marke lw-mittig":"lw-marke");l?bo.hoch=30:(bo.seite=1,bo.luft=20),bo.wo=function(){return bo.ort.copy(Gn),f(P.funke[0]+.001,P.funke[0]+.012,Lt)*(1-f(P.funke[1]-.01,P.funke[1]+.001,Lt))};function Hl(c,p){let x=Nl(c,"lw-wunsch");return x.kMin=.98,l?(x.seite=p?1:-1,x.luft=-22,x.hoch=-19,x.kMax=1):(x.seite=p?1:-1,x.luft=13,x.el.classList.add(p?"lw-nach-rechts":"lw-nach-links")),x}let Ap=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',rg=_e.fest.slice(),Vl=[];function ag(){let c=rg.shift();if(!c){let p=_e.versteckt.filter(x=>Vl.indexOf(x)<0);c=p[Math.floor(Math.random()*p.length)]||_e.versteckt[0]}return Vl.push(c),Vl.length>10&&Vl.shift(),c}let og=[];for(let c=0;c<6;c++){let p=Hl("",!0);p.el.classList.add("lw-versteckt"),p.pt=-1,p.a=0,p.ziel=0,p.rechts=null,p.wo=function(){if(p.pt<0||p.a<.004)return 0;let x=Re[p.pt];p.ort.copy(x.ort);let y=x.sx>=innerWidth/2;return y!==p.rechts&&(p.rechts=y,p.seite=y?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",y),p.el.classList.toggle("lw-nach-links",!y))),p.a},og.push(p)}let ai=Re.map((c,p)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,p)),kh=(function(){let c=_e.versteckt.slice();for(let p=c.length-1;p>0;p--){let x=Math.floor(_()*(p+1)),y=c[p];c[p]=c[x],c[x]=y}return _e.fest.concat(c).map(function(p){let x=Hl(Ap(p),!0);x.el.classList.add("lw-versteckt"),x.text=p,x.id=null,x.hoch0=x.hoch;let y=null;return x.wo=function(){let C=x.id;return!C||C.lbl<.004?(y=null,x.zug=0,0):(x.ort.copy(C.ort),y===null&&(y=C.sx>=Ci||C.sx<-900,x.seite=l?0:y?1:-1,x.breit=0,l||(x.el.classList.toggle("lw-nach-rechts",y),x.el.classList.toggle("lw-nach-links",!y)),x.el.classList.remove("lw-plopp"),x.el.offsetWidth,x.el.classList.add("lw-plopp")),x.hoch=x.hoch0+(C.schieb||0),x.zug=C.zug||0,C.lbl*(C.dimm===void 0?1:C.dimm)*f(Gi-8,Gi-34,C.sy+x.hoch+12))},x})})(),Gl=()=>kh.find(c=>!c.id)||kh.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||kh.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,p)=>(c.id.seit||0)-(p.id.seit||0))[0];function lg(c){if(c.schild)return!0;let p=Gl();return p?(p.id&&(p.id.schild=null,p.id.spruch=null),p.id=c,c.schild=p,c.spruch=p.text,!0):!1}Re.forEach(function(c){if(!c.text)return;let p=Hl(c.text,c.ab.x>0);if(!c.versteckt){p.wo=function(){return p.ort.copy(c.ort),c.sicht};return}p.el.classList.add("lw-versteckt");let x=null,y=!1;p.wo=function(){if(c.sicht<.004)return y=!1,0;y||(y=!0,p.el.innerHTML=Ap(ag()),p.breit=0),p.ort.copy(c.ort);let C=c.sx>=innerWidth/2;return C!==x&&(x=C,p.seite=C?1:-1,p.breit=0,l||(p.el.classList.toggle("lw-nach-rechts",C),p.el.classList.toggle("lw-nach-links",!C))),c.sicht}});let Ci=0,Ns=0,Hh=$i.find(c=>c.ort==="ideen")||null,Rp=Hh?Hh.el.querySelector("h2"):null,Gi=600,cg=["funke","linie","loesungen"].map(c=>$i.find(p=>p.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function ug(){let c=Rp?Rp.getBoundingClientRect().top-(Hh.sicht<.5?innerHeight*.075:0):innerHeight*.74;cg.forEach(p=>{p.s.sicht>.03&&(c=Math.min(c,p.h2.getBoundingClientRect().top))}),Gi=c}function Vh(c,p){let x=innerWidth,y=innerHeight;if(c.sx<-900)return!1;let C=c.schild||Gl(),k=(C&&(C.breit||C.el.offsetWidth)||230)*d(5.5/Math.max(.5,et.uFokus.value-c.nah),.98,1.3);if(l)return(p?c.vz<.3||c.nah<.35||c.sy<172||c.sy>Gi-60:c.vz<.1||c.sy<120||c.sy>Gi-26)?!1:!(Math.abs(c.sy-19-Ns)<32&&Math.abs(d(c.sx,k/2+10,x-k/2-10)-Ci)<k/2+22);if(p){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(y*.69,Gi-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>Gi-30||c.sx<8||c.sx>x-8)return!1;let W=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Ci;if((W?x-c.sx:c.sx)<13+k+(p?18:0))return!1;let B=W?c.sx:c.sx-13-k,K=W?c.sx+13+k:c.sx;return!(Math.abs(c.sy-Ns)<34&&Ci>B-26&&Ci<K+26)}function hg(c){let p=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=Gi-26&&c.sx>20&&c.sx<p-20;if(c.sy<80||c.sy>Gi-30||c.sx<8||c.sx>p-8)return!1;let x=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?p-c.sx:c.sx)>=13+x*.9}let Cp=new ti,Gh=h(),Pp=h(),So=h();function fg(c){let p=Lr;if(p<.05)return 1.5;Pp.set(Di.x/p,Di.y/p,0),Gh.copy(c.weit).applyQuaternion(Ma);let x=innerHeight/(2*Math.tan(Rt.fov*Math.PI/360)),y=et.uFokus.value,C=Math.max(.01,Gh.length()),k=0;for(let W=1;W<=6;W++){let B=W*.25;Cp.setFromAxisAngle(Pp,p*B),So.copy(Gh).applyQuaternion(Cp);let K=x/Math.max(1,y-So.z),Q=Ci+So.x*K,te=Ns-So.y*K;if(So.z/C<.06||te<96||te>Gi-36||Q<40||Q>innerWidth-40)break;k=B}return k}function dg(c){let p=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>Gi-56)return!1;if(l)return!0;let x=c.schild||Gl(),y=(x&&(x.breit||x.el.offsetWidth)||230)*1.06,C=c.sx>=Ci;if((C?p-c.sx:c.sx)<13+y+10)return!1;let k=C?c.sx:c.sx-13-y,W=C?c.sx+13+y:c.sx;return!(Math.abs(c.sy-Ns)<34&&Ci>k-26&&Ci<W+26)}function pg(c){let p=c.schild||Gl(),x=(p&&p.breit||230)*1.1,y=c.sx>=Ci,C=l?d(c.sx,x/2+10,innerWidth-x/2-10)-x/2:y?c.sx:c.sx-15-x,k=C+x+(l?0:15),W=c.sy+(l?-19:0);for(let B=0;B<ai.length;B++){let K=Re[ai[B]];if(K===c||!(K.zeigen&&K.t===0||K.lbl>.02)||K.sx<-900)continue;if(Math.abs(K.sy-c.sy)<26&&Math.abs(K.sx-c.sx)<70)return!1;let Q=K.schild;if(!Q)continue;let te=(Q.breit||230)*(Q.k||1)/2,me=Q.da?Q.x:K.sx+(Q.seite||0)*(te+13),he=Q.da?Q.y:K.sy;if(Math.abs(he-W)<42&&C<me+te+16&&k>me-te-16)return!1}return!0}function Ip(c){let p=c.schild;if(!p||c.sx<-900)return 0;let x=(p.breit||230)*(p.k||1)/2,y=(p.seite||0)*(x+(p.luft||13));for(let C=0;C<ai.length;C++){let k=Re[ai[C]];if(k===c||!(k.lbl>.03)||!k.schild||!k.schild.da)continue;let W=k.schild,B=W.breit*(W.k||1)/2;for(let K=1;K<=5;K++){let Q=K/6,te=c.sx+(Ci-c.sx)*Q+y,me=c.sy+(Ns-c.sy)*Q+(p.hoch||0);if(Math.abs(te-W.x)<x+B+10&&Math.abs(me-W.y)<30)return 0}}return 1}Wt.forEach(function(c,p){let x=Hl(c.text,c.seite>0),y=Ee(p),C=p===0,k=p===At-1;x.el.classList.add("lw-antwort","lw-zufluss"),c.schild=x,l?(x.randX=c.seite,x.hoch=-34,x.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(x.luft=6,x.hoch=2),x.wo=function(){let W=et.uFront.value,B=W-y;return!(Lt>P.zuend)||B<-Ae-Me||B>1.6?0:(x.ort.copy(c.p[0]),l?(C?f(-Ae+.05,-Ae+.3,B):f(-Me-.02,-Me+.08,B))*(1-(k?f(.25,.5,B):f(-.08,.02,B))):f(-Ae,-Ae+.28,B)*(1-f(.9,1.3,B)))}});let mg=1.9,Lp=.14,gg=.96,vg=2.2,Dp=.995,Wh=c=>Dp-Mp-c*ig,Up=-9,Fp=0;function xg(c,p,x){let y=Math.tan(Rt.fov*Math.PI/360),C=d(x,ee,Ge);Tp(C,vo),Rt.getWorldDirection(ls);let k=2*Math.max(.5,fi.copy(vo).sub(Rt.position).dot(ls))*y/innerHeight,W=1-f(Te+.9,st-.45,C);vo.x+=Ds*20*k*W*Pr,vo.y-=sr*12*k*W*Pr,Gn.copy(vo),Wn.copy(Gn).project(Rt),Ci=(Wn.x*.5+.5)*innerWidth,Ns=(-Wn.y*.5+.5)*innerHeight;let B=ha.material.uniforms,K=1,Q=0,te=2.4,me=p*.045/P.auftakt,he=Math.exp(-Math.pow((me-.036)/.0055,2));_p<.034&&me>=.034&&me<.05&&ri>0&&(qt.ereignis("zuenden"),Ol=lt,Ih=lt*7.31%1),_p=me,me<.05?(K=f(.031,.037,me),Q=0,te=2.4,Bl&&(Bl.style.opacity=(1-f(.016,.025,me)).toFixed(3)),ya&&(ya.style.setProperty("--lw-weg",f(.004,.026,me).toFixed(3)),ya.style.setProperty("--lw-fort",f(.002,.012,me).toFixed(3))),Dh=!1):Dh||(Dh=!0,Bl&&(Bl.style.opacity="0"),ya&&(ya.style.setProperty("--lw-weg","1"),ya.style.setProperty("--lw-fort","1")));let ye=(x-Te)/(st-Te),Fe=de(p),Qe=Fe>0&&p<se;Fh=ye;let ct=!Qe&&p>=se?Dn:0,tt=0,Ft=0,nt=0,_t=!1;{let It=d((p-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);Dr=1-(1-It)*(1-It)*(1-It)}{let It=d((p-P.eng[0])/(P.zuend-P.eng[0]),0,1);di=It*It*(.55+.45*It)}if(cs=f(P.zuend-.003,P.zuend+.0015,p),kl=(ot+(Je-ot)*Math.pow(1-di,1.25))*(.1+.9*Dr),Qe){let It=et.uZug.value*.18/(st-Te),pn=f(.03,.4,Math.abs(et.uZug.value)),on=f(.3,1,Fe)*(1-f(se-.0035,se-4e-4,p));Ir=f(hi[0],hi[1],ye)*(1-f(hi[2],hi[3],ye));{let mn=rr?nr-hp:0,re=rr?ir-fp:0;hp=nr,fp=ir;let Et=Math.abs(mn)<.4&&Math.abs(re)<.4?1:0,Nn=1-Math.exp(-c*5),sn=Math.max(c,.008),Cn=1-Math.exp(-c*9);yo+=(nr-yo)*Cn,Mo+=(ir-Mo)*Cn;let Hn=Math.max(Math.abs(yo),Math.abs(Mo)),Bn=Math.hypot(yo,Mo)||1,wn=mg*Math.pow(d((Hn-Lp)/(gg-Lp),0,1),vg)*Pr*(Th?1:0),An=(-(mn/sn)*1.35*Et-yo/Bn*wn-mo*1+(l?.3:.03))*on,Vt=(-(re/sn)*1.35*Et-Mo/Bn*wn-d(ri*22,-.5,.5)*on*(1-f(.45,.62,ye)))*on;Di.x+=(Vt-Di.x)*Nn,Di.y+=(An-Di.y)*Nn;{let en=Math.hypot(Di.x,Di.y);en>3.4&&Di.multiplyScalar(3.4/en)}let En=Math.hypot(Di.x,Di.y);En>1e-5&&(mp.set(Di.x/En,Di.y/En,0),gp.setFromAxisAngle(mp,En*c),Ma.premultiply(gp).normalize(),dp+=En*c),Lr=En}Rt.getWorldDirection(ls),pp.copy(Rt.position).sub(Gn).normalize(),Oh.set(0,-x,0),bp.copy(wp).invert().premultiply(lr),wp.copy(lr);let Sn=Qt;for(let mn=0;mn<Dn;mn++){let re=Re[mn],Et=d((ye-(re.g-re.reise))/re.reise,0,1);Et>0&&!re.los&&(re.flugMit=!!(re.zeigen&&re.schild));let Nn=Et>0&&re.flugMit,sn=Nn?Et*(.55+.45*Et):Et*Et*(.3+.7*Et);if(re.eFlug=sn,Et>0&&Et<1){(re.eAlt===null||re.eAlt===void 0)&&(re.eAlt=sn,re.ev=0,re.bew=0);let en=(sn-re.eAlt)/Math.max(c,.001),Xn=Math.sign(re.ev)*f(.05,.25,Math.abs(re.ev));re.eAlt=sn,re.ev+=(en-re.ev)*(1-Math.exp(-c*6)),re.bew+=(Xn-re.bew)*(1-Math.exp(-c*(Xn*re.bew>=0&&Math.abs(Xn)>Math.abs(re.bew)?7:4.5)))}else re.eAlt=null,re.ev=0,re.bew=0;let Cn=f(re.geb,re.geb+.26,Fe);re.eb=Cn;let Hn=.8+.2*Math.sin(lt*(.45+re.k%.9)+re.k)+.55*Math.pow(Math.max(0,Math.sin(lt*(.11+re.k*7.7%.09)+re.k*3.1)),60),Bn=Cn*(1-f(.88,1,Et)),wn=.024*(1-sn);if(or.copy(re.heim),!re.text||re.versteckt){Wn.copy(Gn).addScaledVector(re.weit,1+.6*(1-Cn)*(1-Cn)),or.lerp(Wn,Ir);let en=re.weit.dot(pp),Xn=en/Math.max(.01,re.weit.length());re.dvz=(re.dvz||0)+((Xn-(re.vz||0))/Math.max(c,.001)-(re.dvz||0))*(1-Math.exp(-c*4)),re.vz=Xn,re.nah=en}if(Et>0){if(re.los||(re.los=h().copy(or),re.tVor=Et,re.tBew=lt,Et<.7&&(re.flugMit||re.hell>1.2)&&(re.schweif=Hi())),Et>re.tVor+1e-6&&(re.tBew=lt),Nn){let en=f(0,.4,Et)*d((Et-re.tVor)/Math.max(c,.001)/.25,0,1);en>.001&&(Sp.identity().slerp(bp,en),re.los.sub(Oh).applyQuaternion(Sp).add(Oh))}re.tVor=Et,or.copy(re.los)}else re.los=null,re.flugMit=!1;if((Et<=0||Et>=1)&&re.schweif>=0){let en=re.schweif*(xn+1)*2;for(let Xn=0;Xn<(xn+1)*2;Xn++)Sn.aa[en+Xn]=0;Ps(re)}re.t=Et;let An=Math.exp(-Math.max(0,lt-re.klick)*1.6),Vt=d(Et-It/re.reise,0,1);re.ort.set(or.x+Math.sin(lt*.33+re.k)*wn,or.y+Math.sin(lt*.29+re.k*1.7)*wn,or.z).lerp(Gn,sn);{let en=Nn?Vt*(.55+.45*Vt):Vt*Vt*(.3+.7*Vt);fi.copy(or).lerp(Gn,en)}if(re.schweif>=0&&re.los){let en=Math.abs(re.bew||0),Xn=(re.bew||0)<0,xt=(Nn?.24:.17)*f(0,.7,en),ne=Bn*f(0,.09,Et)*(1-f(.8,.97,Et))*(Nn?.62:.2*Math.min(1.5,re.hell))*f(0,.45,en),oe=(Nn?7.5:4.2)*(l?.8:1);Bs.copy(Gn).sub(re.los).normalize();for(let Ne=0;Ne<=xn;Ne++){let Ot=(re.schweif*(xn+1)+Ne)*2,hn=Ne*xt/xn,Ii=Xn?Math.min(1,sn+hn):Math.max(0,sn-hn);Wn.copy(re.los).lerp(Gn,Ii),Sn.pos.set([Wn.x,Wn.y,Wn.z,Wn.x,Wn.y,Wn.z],Ot*3),Sn.tan.set([Bs.x,Bs.y,Bs.z,Bs.x,Bs.y,Bs.z],Ot*3),Sn.aa[Ot]=Sn.aa[Ot+1]=(Xn?sn+hn<1:sn>hn)?ne:0,Sn.bb[Ot]=Sn.bb[Ot+1]=oe*(1-.82*Ne/xn)}_t=!0}Bn>.05?(Wn.copy(re.ort).project(Rt),re.sx=(Wn.x*.5+.5)*innerWidth,re.sy=(-Wn.y*.5+.5)*innerHeight):re.sx=-999,re.hov=re.lbl,Ai.set([re.ort.x,re.ort.y,re.ort.z,fi.x,fi.y,fi.z],mn*6);let En=re.schweif>=0&&Et>0?f(0,.12,Et)*f(0,.5,Math.abs(re.bew||0)):0;ni[mn*2]=Bn*re.hell*(Hn+1.3*sn)*(1+1.4*re.hov+2.2*An+(Nn?.9:.5)*En),ni[mn*2+1]=Bn*re.hell*(Et>0&&Et<1?1:0)*pn*(re.schweif>=0?.35:1),ii[mn*2]=re.gr*(1+.6*re.hov+.9*An+(Nn?.35:.15)*En),os[mn*2]=os[mn*2+1]=Math.min(1,re.hov*1.6+(Nn?1:0)),re.sicht=re.versteckt?re.hov*Bn:f(re.auf,re.auf+.07,ye)*(1-f(.55,.92,Et)),ct+=f(0,.028,ye-re.g);{let en=(ye-re.g)/.06;en>0&&en<1&&(tt+=Math.sin(en*Math.PI)*(1-en))}ye>=re.g&&Ft++,Et>=.94&&nt++}tt=Math.min(tt,1.1),Sa+=(tt-Sa)*(1-Math.exp(-c*5)),tt=Sa;{let mn=l?2:6,re=1-Math.exp(-c*7),Et=ye>yp,Nn=innerWidth,sn=Lr<.5,Cn=sn?1.5:.7;ug(),ye<yp-.02&&Re.forEach(xt=>{xt.fin=!1}),ai.forEach(xt=>{let ne=Re[xt];ne.t>=.985?ne.zeigen&&(ne.zeigen=!1,ne.sperre=lt+2):ne.t>0&&ne.t<.9&&ri<0&&ne.flugMit&&!ne.zeigen&&ne.schild&&ne.schild.id===ne?(ne.zeigen=!0,ne.seit=lt,ne.dimm=1):ne.zeigen&&ne.t===0&&!(Et&&ne.fin?ne.sx>0&&ne.sx<Nn&&ne.sy>60&&ne.sy<Gi-24&&ne.vz>-.3:lt-ne.seit<Cn?hg(ne):Vh(ne,!1))&&(ne.zeigen=!1,ne.fin=!1,ne.sperre=lt+1.2)}),ye<ba-.02&&(ba=-9);let Hn=-1,Bn=9;for(let xt=0;xt<Dn;xt++){let ne=Re[xt],oe=ne.g-ne.reise;ne.t===0&&oe>ye&&oe<Bn&&(Bn=oe,Hn=xt)}let wn=(xt,ne)=>Ip(Re[ne])-Ip(Re[xt])||Re[xt].seit-Re[ne].seit,An=xt=>!ai.some(ne=>Re[ne].fin&&Re[ne].finPlatz===xt&&(Re[ne].zeigen||Re[ne].t>0&&Re[ne].t<1));if(Et){let xt=ai.filter(ne=>{let oe=Re[ne];return oe.zeigen&&oe.t===0&&!oe.fin}).sort(wn);for(let ne=xt.length-1;ne>=0;ne--){let oe=Re[xt[ne]],Ne=0;for(;Ne<mn&&!(An(Ne)&&Wh(Ne)>=ye+.003);)Ne++;let Ot=Ne<mn?Wh(Ne):ye+.003,hn=Math.min(Mp,Dp-Ot);if(hn<.03){oe.zeigen=!1;continue}oe.g=Ot+hn,oe.reise=hn,oe.fin=!0,oe.finPlatz=Ne<mn?Ne:-1}}else if(Hn>=0&&!Re[Hn].zeigen&&Bn-ye<.03&&ri>0&&Bn-ba>.055){let xt=ai.filter(oe=>Re[oe].t>0&&Re[oe].t<.985&&Re[oe].flugMit&&Re[oe].schild).map(oe=>Re[oe].schild.seite),ne=ai.filter(oe=>{let Ne=Re[oe];return Ne.zeigen&&Ne.t===0&&Ne.lbl>.5&&lt-Ne.seit>.9&&(l?!xt.length:xt.indexOf(Ne.schild.seite)<0)}).sort(wn)[0];if(ne!==void 0){let oe=Re[Hn],Ne=Re[ne];[oe.g,Ne.g]=[Ne.g,oe.g],[oe.reise,Ne.reise]=[Ne.reise,oe.reise],Ne.reise=.17,Ne.g=Bn+.17,ba=Bn}}let Vt=ai.filter(xt=>{let ne=Re[xt];return ne.zeigen&&ne.t===0||ne.lbl>.02&&(!l||ne.t===0)}).length,En=sn?Fe<.95?.4:.22:.14,en=!Et;if(Et)for(let xt=0;xt<mn;xt++)An(xt)&&Wh(xt)>=ye+.03&&(en=!0);let Xn=Et&&!en&&Vt<2;if(Xn&&(en=!0),Vt<mn&&en&&Fe>.2&&lt-zh>En){let xt=ai.filter(ne=>{let oe=Re[ne];return!oe.zeigen&&oe.t===0&&oe.eb>.55&&!(oe.sperre>lt)&&(Et&&!Xn||oe.g-oe.reise-ye>(Xn?.015:.035))&&(sn?Vh(oe,!0):dg(oe)&&(oe.dauer=fg(oe))>=(Vt<2?.5:.75))}).sort((ne,oe)=>sn?Re[oe].nah-Re[ne].nah:Re[oe].dauer-Re[ne].dauer||Re[oe].nah-Re[ne].nah);for(let ne=0;ne<xt.length&&Vt<mn&&lt-zh>En;ne++){let oe=Re[xt[ne]];if(pg(oe)&&lg(oe)&&(oe.zeigen=!0,oe.seit=lt,oe.schieb=0,oe.dimm=1,oe.fin=Xn,oe.finPlatz=-1,oe.vzMin=sn?.1:-.02,Vt++,zh=lt,Lr>.2&&lt-Up>.28&&(Up=lt,qt.ereignis("tipp",xt[ne])),!Et)){let Ne=null;for(let Ot=0;Ot<Dn;Ot++){let hn=Re[Ot];!hn.zeigen&&hn.t===0&&(!Ne||hn.g-hn.reise>Ne.g-Ne.reise)&&(Ne=hn)}Ne&&Ne.g-Ne.reise>oe.g-oe.reise&&([oe.g,Ne.g]=[Ne.g,oe.g],[oe.reise,Ne.reise]=[Ne.reise,oe.reise])}}}Re.forEach(xt=>{xt.vorn=0}),ai.forEach(xt=>{let ne=Re[xt];ne.dimmZ=1,ne.schiebZ=0});{let xt=ai.filter(ne=>Re[ne].lbl>.03&&Re[ne].schild&&Re[ne].schild.da);xt.forEach(ne=>{let oe=Re[ne],Ne=oe.schild,Ot=Ne.breit*(Ne.k||1)/2+14,hn=11*(Ne.k||1)+14;Math.abs(Ci-Ne.x)<Ot&&Math.abs(Ns-Ne.y)<hn&&(oe.dimmZ=0,oe.t>0&&(oe.wegF=!0))});for(let ne=0;ne<xt.length;ne++)for(let oe=ne+1;oe<xt.length;oe++){let Ne=Re[xt[ne]],Ot=Re[xt[oe]],hn=Ne.schild,Ii=Ot.schild,ve=hn.y-(Ne.schieb||0),ge=Ii.y-(Ot.schieb||0),fe=Ne.t>0&&lt-(Ne.tBew||-9)<.4,U=Ot.t>0&&lt-(Ot.tBew||-9)<.4,F=fe||U;if(Math.abs(hn.x-Ii.x)>(hn.breit*(hn.k||1)+Ii.breit*(Ii.k||1))/2+(F?34:12)||Math.abs(ve-ge)>=(F?62:44))continue;if(F){(fe&&U?Ne.t>Ot.t?Ne:Ot:fe?Ot:Ne).dimmZ=0;continue}let L=(44-Math.abs(ve-ge))/2,$=ve<=ge?Ne:Ot,be=$===Ne?Ot:Ne;if($.schiebZ-=L,be.schiebZ+=L,Math.abs(hn.y-Ii.y)<(sn?21:34)&&Math.abs(hn.x-Ii.x)<(hn.breit*(hn.k||1)+Ii.breit*(Ii.k||1))/2+(sn?-4:10)){let le=Ne.seit>Ot.seit?Ne:Ot;le.dimmZ=0,sn||(le.dimm=Math.min(le.dimm===void 0?1:le.dimm,.5))}}ai.forEach(ne=>{let oe=Re[ne];oe.t>0&&oe.wegF?oe.dimmZ=0:oe.t===0&&(oe.wegF=!1)})}xo=0,ai.forEach(xt=>{let ne=Re[xt];ne.dimm=(ne.dimm===void 0?1:ne.dimm)+(ne.dimmZ-(ne.dimm===void 0?1:ne.dimm))*(1-Math.exp(-c*(ne.dimmZ<ne.dimm?15:9))),ne.schieb=(ne.schieb||0)+(ne.schiebZ-(ne.schieb||0))*(1-Math.exp(-c*5));let oe=ne.zeigen?(ne.t>0?1:ne.fin?f(-.35,-.05,ne.vz):f(ne.vzMin===void 0?.1:ne.vzMin,(ne.vzMin===void 0?.1:ne.vzMin)+.2,ne.vz))*f(.3,.7,Ir):0;if(ne.lbl+=(oe-ne.lbl)*re,ne.t>0){let Ne=ne.sx>-900?Math.hypot(ne.sx-Ci,ne.sy-Ns):0;(ne.d0===null||ne.d0===void 0)&&(ne.d0=Math.max(Ne,40));let Ot=Math.min(f(.08,.26,Ne/ne.d0),f(22,58,Ne))*(1-f(.9,.975,ne.t));Ot*=1-f(.15,.5,fi.copy(ne.ort).distanceTo(Rt.position)-Gn.distanceTo(Rt.position)),ne.lbl=Math.min(ne.lbl,Ot),ne.zug=1-Ot}else ne.d0=null,ne.zug=0;ne.vorn=ne.lbl,ne.zeigen&&ne.t>0&&(ne.mit=!0),ne.mit&&ne.t<.985&&(xo=Math.max(xo,f(.8,.985,ne.t))),ne.mit&&ne.t>=.95?(ne.mit=!1,ri>0&&!ne.wTon&&(ne.wTon=!0,Uh=lt,qt.ereignis("wunsch",xt))):ne.t===0&&(ne.mit=!1,ne.wTon=!1)})}Rn.attributes.position.needsUpdate=!0,Rn.attributes.aA.needsUpdate=!0,Rn.attributes.aG.needsUpdate=!0,Rn.attributes.aS.needsUpdate=!0,lh.striche.material.uniforms.uStrich.value=pn,(_t||Sn.m.visible)&&["position","aTan","aA","aB"].forEach(mn=>{Sn.g.attributes[mn].needsUpdate=!0}),Sn.m.visible=_t,nt>zl&&zl>=0&&ri>0&&lt-vp>.075&&(vp=lt,qt.ereignis("idee",nt/Dn)),zl=nt}else zl=ye<=-.02?0:Dn,Ir=0,tg=-1,ba=-9,xo=0,Lr=0,Di.set(0,0,0),Sa*=Math.exp(-c*1.6),p<se&&(Sa=0),tt=Sa,Qt.m.visible&&(Qt.m.visible=!1,Qt.aa.fill(0),Re.forEach(Ps)),ai.forEach(It=>{let pn=Re[It];pn.zeigen=!1,pn.lbl=0,pn.mit=!1,pn.zug=0});lh.punkte.visible=lh.striche.visible=Qe;{let It=Qe&&Ir>.5&&!l;It!==Ep&&(Ep=It,i.classList.toggle("lw-o-wolke",It))}Ur!==null&&Ur<P.ring[0]&&p>=P.ring[0]&&p<P.eng[0]&&ri>0&&(Nh=lt,qt.ereignis("ring")),Ur!==null&&Ur<P.eng[0]+.003&&p>=P.eng[0]+.003&&ri>0&&qt.ereignis("enger"),Ur!==null&&Ur<P.zuend&&p>=P.zuend&&ri>0&&(bs=lt,et.uWelle0.value.set(_o.x,_o.y,_o.z,lt),qt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Ur=p;let gt=lt-bs,rn=bs>0&&gt>=0&&gt<4,dn=rn?(1-Math.exp(-gt*30))*Math.exp(-gt*3):0,Ze=lt-Nh,Kt=Nh>0&&Ze>=0&&Ze<3&&p<P.zuend?(1-Math.exp(-Ze*20))*Math.exp(-Ze*2.4):0,Bt=mt.material.uniforms;mt.visible=Dr>.002&&cs<1&&p<P.zuend+.004,mt.visible&&(mt.position.copy(Gn),Bt.uR.value=kl,Bt.uB.value=(l?.019:.0165)*(1-.4*di)+.005,Bt.uA.value=f(0,.22,Dr)*(.8+2*di*di+.55*Kt)*(1-cs),Bt.uEng.value=di,Bt.uInnen.value=.1*Dr+1.25*Math.pow(di,1.5));let Ce=yt.material.uniforms;if(yt.visible=rn||di>.02&&cs<1,yt.visible){let It=rn?_o:Gn,pn=2*Math.max(.5,fi.copy(It).sub(Rt.position).dot(ls))*y/innerHeight;yt.position.copy(It),Ce.uPx.value=l?620:900,yt.scale.setScalar(Ce.uPx.value*pn),Ce.uA.value=rn?gt:-1,Ce.uEng.value=di*di*(1-cs)}if(ht.visible=rn&&gt<1,ht.visible){let It=ht.material.uniforms;ht.position.copy(_o),It.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-gt*4.5)),It.uB.value=.012+.03*gt,It.uA.value=Math.exp(-gt*5.5)*.55*(1-Math.exp(-gt*40))}let Tt=j.material.uniforms,Pt=p>P.zuend,Xt=0,qn=-1,rt=0,Un=0;if(Wt.forEach(function(It,pn){let on=Ee(pn),Sn=Pt?d((x-(on-Ae))/Ae,0,1):0;It.z.set(Sn*Sn*(3-2*Sn)*.55+Sn*.45,f(on+.05,on+1.05,x),f(on-Ae+.3,on-.2,x)*(1-f(on+.9,on+2.7,x)),Pt?f(on-Ae,on-Ae+.32,x):0);let mn=Pt?f(on,on+.32,x):0;Xt+=mn,Bh!==null&&Bh<on&&x>=on&&ri>0&&Pt?(It.blitzZeit=lt,It.tAn=-99,qt.ereignis("muendung",pn)):x<on-.05&&(It.blitzZeit=-99,It.tAn=-99);let re=lt-It.blitzZeit,Et=It.blitzZeit>0&&re>=0&&re<4,Nn=Et?Math.exp(-re*2.1)*(1-Math.exp(-re*16)):0,sn=on-I,Cn=Et?sn+re*2.6:99;if(It.blitz=Pt?.45*Math.exp(-Math.pow((x-on)/.38,2))+.9*Nn:0,Et&&Cn>=x-.05&&It.tAn<0&&(It.tAn=lt),Tt.uKom.value[pn].set(sn,mn,Cn,Et?Math.exp(-re*.9)*(1-Math.exp(-re*25))*(1-f(x-.1,x+.3,Cn))*1.1:0),It.tAn>0){let Hn=lt-It.tAn;Hn<2.5&&(Un=Math.max(Un,(1-Math.exp(-Hn*14))*Math.exp(-Hn*2.4)))}It.blitz>rt&&(rt=It.blitz,qn=pn)}),Bh=x,un.visible=Pt&&x>Ee(0)-Ae-.05&&x<Ee(At-1)+2.8,Jt.visible=rt>.01,Jt.visible){let It=Wt[qn],pn=Jt.material.uniforms,on=2*Math.max(.5,fi.copy(It.p[3]).sub(Rt.position).dot(ls))*y/innerHeight;pn.uStark.value=Math.min(.9,.75*rt),pn.uUnruhe.value=.15,pn.uGlimm.value=0,pn.uSplit.value.set(9,0),pn.uBunt.value=0,pn.uWeich.value=1,uh(Jt,It.p[3],1.4+1.4*rt,(15+26*rt)*(l?.7:1),on)}let Fn=2*Math.max(.5,Math.hypot(Rt.position.x,Rt.position.z))*y/innerHeight;j.visible=p>=P.zuend-.001&&x>dt+.005&&x<30,j.visible&&(Tt.uKern.value=(l?1.3:1.55)*Fn,Tt.uEnde.value=x,Tt.uAn.value=1,Tt.uZuend.value=rn?Math.exp(-gt*5)*.6:0,Tt.uBreit.value=Math.min(1.8,((Tt.uKern.value*(1+At*Tt.uSchritt.value)*2.7+2*Fn)*2+4*Fn)*2.8*3.4));let kn=ct/Dn,$n=f(dt,Nt,x),Qi=1-f(.5,.9,kn),Wi=Math.abs(ri);Lh-=c,(Lh<=0||Wi>.02&&xp<=.02&&lt-Ol>.7)&&Qi>0&&K>.9&&(Ol=lt,Ih=lt*7.31%1,Lh=3+lt*3.7%1*1.4),xp=Wi;let Pi=lt-Ol;B.uSplit.value.set(Qi>0?Pi:9,Ih);let nn=lt-Uh,pi=Math.max(xo,nn>=0&&nn<3.5?Math.exp(-nn*2.3):0)*1.45;B.uGlimm.value=(Math.exp(-Pi*5)*.55+Math.min(.6,Wi*7))*(.35+.65*Qi)+tt*.7+et.uPuls.value*.5+he*1.4+pi*1.05+Kt*.9+di*di*(1-cs)*.8+dn*1.2+Un*.9,B.uGlimm.value+=.7*f(.92,1,kn)*(1-cs),B.uUnruhe.value=(1-.62*kn)*(1-.5*$n)+di*(1-cs)*.5,B.uFlach.value=Q,B.uStark.value=K*(1-f(-.2,4,x)*.85);let Jn=f(P.zuend-.0015,P.zuend+.0025,p),mi=1-.5*Math.pow(di,1.4),us=f(.92,1,kn)*(1-Jn),Ui=(me<.05?te:2.4+4.6*kn+.6*$n+tt*.9)*(1+.9*he+.36*pi+.3*Kt+.25*Un),ws=(13+37*kn+14*$n)*(1+tt*.12+1.5*he+.42*pi+.3*Kt+.18*Un)*(l?.65:1)*mi*(1+.3*us),ji=(2.2+.22*Xt)*(1+.35*Un)*(l?.85:1),Os=(13+1.6*Xt)*(1+.45*Un+.35*dn)*(l?.75:1);uh(ha,Gn,Ui+(ji-Ui)*Jn,ws+(Os-ws)*Jn,k),ha.visible=B.uStark.value>.002,B.uWarm.value=f(0,.3,kn)*(1-Jn)*(1-.6*di),et.uFunkeL.value.set(Gn.x,Gn.y,Gn.z,B.uStark.value*(.6+.9*kn+.5*Kt+.5*di*(1-cs)+1.6*dn+.6*Un)),et.uRingL.value.set(Gn.x,Gn.y,Gn.z,kl),et.uRingHell.value=mt.visible?f(0,.5,Dr)*(.35+2*di)*(1-cs):0,et.uStrahlL.value.set(dt,x,j.visible?(.42+.085*Xt)*(1+1.5*dn):0,Tt.uKern.value*(1+Tt.uSchritt.value*Xt)*2.7+2*Fn),Fp=Xt}Ve.forEach(function(c){let p=c.b/2+.04,x=c.h/2+.04,y=[],C=[];[[0,x,p,x,0,.25],[p,x,p,-x,.25,.7],[p,-x,0,-x,.7,1]].forEach(B=>{[1,-1].forEach(K=>{y.push(B[0]*K,B[1],0,B[2]*K,B[3],0),C.push(B[4],B[5])})});let k=new Tn;k.setAttribute("position",new In(y,3)),k.setAttribute("aL",new In(C,1));let W=new Zs(k,lo.material.clone());W.renderOrder=16,W.frustumCulled=!1,c.gruppe.add(W),c.rahmen=W.material.uniforms});let Np=_e.farben.map(function(c,p){let x=Nl("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");x.fest=!0,x.platz=x.el.querySelector("i"),x.platzA=-1,x.sicht=0;let y={};return g(Zt(p)).getRGB(y,vi),x.el.style.setProperty("--lw-f","rgb("+[y.r,y.g,y.b].map(C=>Math.round((C*.42+.58)*255)).join(",")+")"),x.wo=function(){return x.sicht},x}),wa=[],qh=[],Bp=new Float32Array(X),Xh=new Float32Array(X),Zh=h(),Wl=h(),Wn=h(),Bs=h();for(let c=0;c<X;c++)wa.push(h()),qh.push({x:0,y:0,w:0});let wo=new Tn,Op=new Float32Array(X*6),Yh=new Float32Array(X*2);wo.setAttribute("position",new bt(Op,3).setUsage(rs)),wo.setAttribute("aA",new bt(Yh,1).setUsage(rs));let ql=new Zs(wo,new Ht(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Yn)));ql.frustumCulled=!1,ql.renderOrder=5,bn.add(ql);let Kh=-1,zp=0,Xl=1.4,Zl=null;function kp(){let c=Math.tan(ga*Math.PI/360),p=Rt.aspect<.8;!Zl&&er&&(Zl=er.closest(".lw-text"));let x=Zl?Zl.offsetTop:0;return(x>20?1-2*Math.max(p?120:96,x-(p?26:58))/innerHeight:p?.7:.53)*6.2*c}function _g(c,p){let x=Math.tan(Rt.fov*Math.PI/360),[y,C]=Ve;if(p>4.7&&p<C.oben_s-3){Rt.getWorldDirection(ls),Zh.setFromMatrixColumn(Rt.matrixWorld,0),Wl.setFromMatrixColumn(Rt.matrixWorld,1);let Q=0;for(let he=0;he<X;he++){let ye=qh[he];ae(he,p,Mn,wa[he],Bs),ye.w=2*Math.max(.5,fi.copy(wa[he]).sub(Rt.position).dot(ls))*x/innerHeight,fi.copy(wa[he]).project(Rt),ye.x=(fi.x*.5+.5)*innerWidth,ye.y=(-fi.y*.5+.5)*innerHeight,Q=Math.max(Q,ye.y),ae(he,p+.85,Mn,Wn,Bs),Wn.project(Rt),Bp[he]=(Wn.x*.5+.5)*innerWidth}let te=Q+(l?46:70);for(let he=0;he<X;he++)Xh[he]=d(Bp[he],70,innerWidth-70);let me=1-f(Y+2.6,Y+4.2,p);for(let he=0;he<X;he++){let ye=Np[he],Fe=qh[he],Qe=ut(he),ct=l?4.9+.5*he:5+.29*he,tt,Ft;if(l)tt=f(ct-.1,ct+.05,p)*(1-f(ct+.27,ct+.39,p))+f(Qe-.83,Qe-.63,p)*(he<X-1?1-f(Qe-.05,Qe+.13,p):1-f(Qe+.35,Qe+.7,p)),Ft=f(Qe-.83,Qe-.63,p);else{tt=f(Qe-.95,Qe-.45,p)*me,Ft=f(Qe-.4,Qe-.15,p)*(he<X-1?1-f(Qe+M-.65,Qe+M-.42,p):1)*(1-f(Y+1.6,Y+2.6,p));let gt=d(Math.round((p-T)/M),0,X-1),rn=f(T-1.2,T-.7,p)*(1-f(Y+.4,Y+1.2,p));he!==gt&&(tt*=1-.55*rn)}let nt=he===y.leit?f(je+.05,je+1.05,p)*(1-f(y.oben_s-3.9,y.oben_s-2.7,p)):he===C.leit?f(y.unten_s+5.2,y.unten_s+6.2,p)*(1-f(C.oben_s-3.9,C.oben_s-2.7,p)):0;tt=Math.max(tt,nt),Ft=Math.max(Ft,f(.5,1,nt));{let gt=nt>.02?he===y.leit?y.leitText:C.leitText:_e.farben[he][1];ye.platz.textContent!==gt&&(ye.el.classList.toggle("lw-leit",nt>.02),ye.platz.textContent=gt,ye.breit=Math.max(ye.el.offsetWidth,ye.platz.offsetWidth)+8||0)}ye.sicht=tt,ye.ort.copy(wa[he]).addScaledVector(Zh,(Xh[he]-Fe.x)*Fe.w).addScaledVector(Wl,(Fe.y-te)*Fe.w),Math.abs(Ft-ye.platzA)>.004&&(ye.platzA=Ft,ye.platz.style.opacity=Ft.toFixed(3));let _t=(te-15-Fe.y-10)/Math.max(1,te-Fe.y);fi.copy(wa[he]).addScaledVector(Wl,-10*Fe.w),Wn.copy(fi).addScaledVector(Zh,(Xh[he]-Fe.x)*Fe.w*_t).addScaledVector(Wl,-(te-15-Fe.y-10)*Fe.w),Op.set([fi.x,fi.y,fi.z,Wn.x,Wn.y,Wn.z],he*6),Yh[he*2]=tt*.22,Yh[he*2+1]=tt*.8}wo.attributes.position.needsUpdate=!0,wo.attributes.aA.needsUpdate=!0}else for(let Q=0;Q<X;Q++)Np[Q].sicht=0;ql.visible=!1;let W=d(Math.floor((p-T)/M)+1,0,X);W>Kh&&Kh>=0&&ri>0&&lt-zp>.09&&(zp=lt,qt.ereignis("bahn",W-1)),Kh=W;let B=f(ze-1.5,ze+1.2,p),K=wl.material.uniforms;if(wl.visible=B>.001,wl.visible){Rt.getWorldDirection(ls);let Q=2*Math.max(.5,fi.copy(Nd).sub(Rt.position).dot(ls))*x/innerHeight;Xl+=(kp()-Xl)*(1-Math.exp(-c*5)),K.uStark.value=B,K.uGlimm.value=et.uPuls.value*.7,K.uUnruhe.value=.8-.1*va,K.uBunt.value=.6+.1*va,uh(wl,Nd,3.2+va*1.5+et.uPuls.value*1.2,(24+va*13)*(l?.7:1),Q)}}window.addEventListener("resize",Ph),Ph(),Ul();let $h=new Kr,Eo=R,Jh=!0,Qh=!document.hidden,lt=0,To=null,Yl=-99,jh=null,Kl=0,Hp=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Qh=!document.hidden,Qh&&($h.getDelta(),rf(1500),Dt.letzt=0,requestAnimationFrame(sf))}),window.addEventListener("resize",function(){rf(1500)});let ef=h(),Ss=h(),Ao=h(),tf=h(),lr=new ti,yg=new ti,Mg=new ti,bg=new ns,nf=h(),Sg=new ti;function wg(c,p){let x=1-f(-1.5,1.5,c),y=p&&Lt<P.zuend?1-f(se+.0015,P.zuend-.005,Lt):0,C=p?1-y:1;ca.a.material.uniforms.uDa.value=C,ca.b.visible=y>.002,ca.b.material.uniforms.uDa.value=y,ao.a.visible=x*C>.001,ao.a.material.uniforms.uHell.value=x*C,ao.b.visible=x*y>.002,ao.b.material.uniforms.uHell.value=x*y,y>.002&&(nf.set(0,-c,0),[ca.b,ao.b].forEach(function(k){k.quaternion.copy(Ma),k.position.copy(nf).applyQuaternion(Ma).negate().add(nf)})),ua.quaternion.copy(p?Ma:Sg)}function sf(){if(!Qh)return;requestAnimationFrame(sf);let c=Math.min($h.getDelta(),.05);if(Ji)return;lt+=c,Lt<0?(Lt=tr,po=Lt):Lt+=(tr-Lt)*(1-Math.exp(-c*6.5)),Math.abs(tr-Lt)<2e-5&&(Lt=tr),ri+=((Lt-po)/Math.max(c,.001)-ri)*(1-Math.exp(-c*8)),po=Lt;let p=_h(Lt),x=ho(Lt);Ml(x,Jh?9:c),Kl+=((x-(jh===null?x:jh))/Math.max(c,.001)-Kl)*(1-Math.exp(-c*10)),jh=x,et.uZug.value=d(Kl*.11,-1.3,1.3),et.uFront.value=x,et.uZeit.value=lt,vh.uniforms.uZeit.value=lt%10,et.uPuls.value*=Math.exp(-c*2.2),et.uFluss.value+=c*(.85+1.25*Math.max(0,Kl)),et.uNebel.value=1-f(-3,2,x),ua.visible=et.uNebel.value>.001,Ds+=(nr-Ds)*(1-Math.exp(-c*3.5)),sr+=(ir-sr)*(1-Math.exp(-c*3.5)),Pr+=((rr?1:0)-Pr)*(1-Math.exp(-c*5)),et.uMausAn.value=Pr,rr&&et.uMaus.value.set(nr,-ir),ar*=Math.exp(-c*1.4),mo+=(ar-mo)*(1-Math.exp(-c*5));let y=d(Ds+mo,-1.4,1.4);Z0(Lt,y),To===null?x>=0&&i.classList.add("lw-gebrochen"):To<0&&x>=0?(Yl=lt,i.classList.add("lw-gebrochen"),et.uWelle0.value.set(Qs.x,Qs.y,Qs.z,lt),qt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):x<-.3&&To>=-.3&&i.classList.remove("lw-gebrochen"),To=x,Hp!==null&&(Yl=lt-Hp,et.uWelle0.value.set(Qs.x,Qs.y,Qs.z,Yl));let C=lt-Yl,k=C<6?Math.exp(-C*1.7):0,W=C<2?Math.exp(-C*11):0,B=C<3?Math.exp(-C*2.4)*(1-Math.exp(-C*22)):0,K=f(-2,-1.3,x),Q=f(-1.5,-1,x)*(1-f(14,22,x)),te=.44*(1-f(-1.6,-.9,x)),me=Math.exp(-Math.pow((x+.86)/.1,2));lo.material.uniforms.uZeichne.value=K,lo.material.uniforms.uAn.value=1-f(12,20,x)*.9+me*1.5,lo.visible=K>0&&x<24,Rr.uniforms.uLicht.value=Q,zd.uniforms.uLicht.value=Q,Rr.uniforms.uBruch.value=k,Rr.uniforms.uGlut.value=f(Ge-2.5,Ge+.1,x)*(1-f(10,20,x)*.7)+k*1.2,Rr.uniforms.uFarbig.value=f(-.1,.3,x),oo.visible=fh.visible=Q>.002,co.material.uniforms.uInnen.value=d((x-Ge)/-Ge,0,1)*1.15,co.visible=x>Ge&&x<26;let he=f(-2,-1.3,x)*(1-f(.6,3.5,x)),ye=R+(Math.sin(lt*.5)*.012+Ds*.13)*he;Math.abs(ye-Eo)>1e-5&&(Eo+=(ye-Eo)*(1-Math.exp(-c*7)),B0(Eo)),fa.rotation.z=Eo-R+te,fa.rotation.x=sr*.1*he,fa.rotation.y=Math.sin(lt*.3)*.03+Ds*.06*he,Is.material.uniforms.uBruch.value=k,Is.material.uniforms.uGrell.value=W,Is.material.uniforms.uRest.value=f(-.05,.4,x)*(1-f(3,7,x)),Is.visible=x>-.1&&x<8,gs.material.uniforms.uR.value=C*.16,gs.material.uniforms.uA.value=C<5?Math.exp(-C*1.1)*1.4:0,gs.visible=C<5,et.bandHell.value=1+k*.9;let Fe=-1,Qe=-1,ct=0,tt=0;if(Ve.forEach((Ce,Tt)=>{let Pt=d((x-Ce.oben_s)/(Ce.unten_s+.4-Ce.oben_s),0,1),Xt=f(Ce.s+1,Ce.s+2.6,p),qn=f(Ce.oben_s-2.2,Ce.oben_s-.3,x);Ce.auf=Pt,Ce.fern=Xt,Ce.flaeche.uAuf.value=Pt,Ce.schein.uAn.value=f(.1,1,Pt),Ce.rahmen.uZeichne.value=qn,Ce.rahmen.uAn.value=1-.8*f(.05,.9,Pt),Ce.gruppe.visible=qn>0&&p<Ce.s+9,Pt>.985&&Xt<.03&&(Fe=Tt),Pt>.3&&Xt<.6&&(Qe=Tt),Pt>.985&&!Ce.fertig?(Ce.fertig=!0,To!==null&&ri>1e-5&&(Ce.moment=lt,et.uWelle0.value.set(He,-Ce.s,0,lt),et.uWelle1.value.set(He,-Ce.s,0,lt),qt.ereignis("werk",Tt))):Pt<.5&&(Ce.fertig=!1);let rt=lt-Ce.moment,Un=rt<3?Math.exp(-rt*3.2)*(1-Math.exp(-rt*30)):0;Ce.flaeche.uBlitz.value=Un,Ce.schein.uAn.value*=1+2.6*Un,Ce.ring.visible=rt<4.5,Ce.ring.visible&&(Ce.ring.material.uniforms.uR.value=rt*.2+.12,Ce.ring.material.uniforms.uA.value=Math.exp(-rt*1.2)*1.1),ct=Math.max(ct,Un),tt=Math.max(tt,rt<3?Math.exp(-rt*2.6)*(1-Math.exp(-rt*22)):0);let Fn=Fe===Tt?1:0;Ce.gruppe.rotation.y+=(Ds*.09*Fn-Ce.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ce.gruppe.rotation.x+=(sr*.06*Fn-Ce.gruppe.rotation.x)*(1-Math.exp(-c*4))}),x>Oe[0]-9&&!ma.length&&(ma=Vd.map(gh)),Fe===0&&ma.length){Rl+=c;let Ce=Ve[0].flaeche;Rl>4.2?(Ce.uBild.value=ma[Al],Al=(Al+1)%ma.length,Ce.uBild2.value=ma[Al],Ce.uMisch.value=0,Rl=0):Ce.uBild2.value!==Tl&&(Ce.uMisch.value=f(3,4.2,Rl))}if(x>Oe[1]-12&&H0(),Ri){let Ce=Ve[1].auf>.5&&Ve[1].fern<.6;if(Ce&&Ri.paused){let Pt=Ri.play();Pt&&Pt.catch&&Pt.catch(function(){})}else!Ce&&!Ri.paused&&Ri.pause();let Tt=Ve[1].flaeche;Tt.uMisch.value+=((uo&&Ce?1:0)-Tt.uMisch.value)*(1-Math.exp(-c*3))}let Ft=bs>0&&lt-bs>=0&&lt-bs<2?Math.exp(-(lt-bs)*9)*.6:0;Vi.strength=.5+.22*f(.3,1,Lt)+W*.9+k*.2+ct*.45+Ft*.5,vh.uniforms.uSaum.value=7e-4*f(-.5,.5,x)+k*.012+Math.min(.004,Math.abs(ri)*.02)*f(-.6,.4,x);let nt=$d(p),_t=lt-bs,gt=bs>0&&_t>=0&&_t<3?Math.exp(-_t*2.6)*(1-Math.exp(-_t*22)):0,rn=Wd(p)+B*1.3+tt*.55+gt*.45,dn=qd(p)+y*.3*nt+Math.sin(lt*.17)*.015*nt,Ze=Xd(p)-sr*.5*nt+Math.sin(lt*.23)*.03*nt;if(Ss.set(Kd(p)+Math.sin(dn)*rn,-p+Ze,Math.cos(dn)*rn),xa.set(Yd(p)+y*.42*nt,-p-Zd(p)-f(ze-6,ze-1,p)*Xl-sr*.2*nt,0),B>.001&&(Ss.x+=Math.sin(C*41)*.05*B,Ss.y+=Math.cos(C*53)*.05*B),gt>.001&&(Ss.x+=Math.sin(_t*37)*.025*gt,Ss.y+=Math.cos(_t*47)*.03*gt),l){let Ce=Ve[0],Tt=f(je-.2,je+1.3,x)*(1-f(Ce.oben_s-7,Ce.oben_s-3.2,x))*1.05;Ss.x-=Tt,xa.x-=Tt}{let Ce=f(.15,.85,de(Lt)),Tt=Lt>=se,Pt=Ce*Pr*(1-f(P.eng[0],P.zuend-.002,Lt));lr.identity(),tf.set(0,1,0),Ce>.001&&Lt<P.zuend&&(Ao.set(0,-x,0),Tt||lr.slerp(yg.copy(Ma).invert(),Ce),lr.multiply(Mg.setFromEuler(bg.set(sr*.05*Pt,Ds*.07*Pt,0))),Ss.sub(Ao).applyQuaternion(lr).add(Ao),xa.sub(Ao).applyQuaternion(lr).add(Ao),tf.applyQuaternion(lr)),wg(x,Tt)}Rt.position.copy(Ss),Rt.up.copy(tf),Rt.lookAt(xa),ua.position.copy(Ss),et.uFokus.value=Ss.distanceTo(xa);let Kt=f(P.zuend-.004,P.zuend+.004,Lt)*(1-f(ie-.01,ie+.02,Lt));Rt.rotateZ(d(ri*1.4,-.07,.07)*(1-.7*f(1,6,p))*(1-Kt)-y*.055*nt*(1-.6*Kt));let Bt=ga+d(Math.abs(ri)*70,0,7)+B*6+tt*3.5+gt*2.5;Math.abs(Rt.fov-Bt)>.01&&(Rt.fov+=(Bt-Rt.fov)*(1-Math.exp(-c*6)),Rt.updateProjectionMatrix()),Rt.updateMatrixWorld(),xg(c,Lt,x),_g(c,x);for(let Ce=0;Ce<_a.length;Ce++){let Tt=_a[Ce];Tt.wo&&Tt.zeige(Tt.wo())}if(wh.forEach((Ce,Tt)=>{let Pt=Ve[Tt],Xt=Qe===Tt;if(Xt){Pt.gruppe.updateMatrixWorld();let qn=1e9,rt=1e9,Un=-1e9,Fn=-1e9;for(let kn=0;kn<4;kn++){ef.set((kn%2?.5:-.5)*Pt.b,(kn<2?.5:-.5)*Pt.h,0).applyMatrix4(Pt.gruppe.matrixWorld).project(Rt);let $n=(ef.x*.5+.5)*innerWidth,Qi=(-ef.y*.5+.5)*innerHeight;qn=Math.min(qn,$n),rt=Math.min(rt,Qi),Un=Math.max(Un,$n),Fn=Math.max(Fn,Qi)}Ce.style.left=qn+"px",Ce.style.top=rt+"px",Ce.style.width=Un-qn+"px",Ce.style.height=Fn-rt+"px"}Ce.hidden===Xt&&(Ce.hidden=!Xt,!Xt&&Fs&&Fs.classList.remove("lw-tauchen"))}),fo){let Ce=performance.now(),Tt=Ce-np,Pt=!Mh&&Lt<.02,Xt=Ce<bh&&Tt>250,qn=Ir>.5&&Lt<se,rt=(Pt||Xt||Tt>(qn?900:1800)&&Lt<Cl-.04)&&!Ji&&Lt<Cl-.005;if(fo.classList.toggle("lw-an",rt),fo.classList.toggle("lw-gross",Pt||Xt||qn&&Tt>2600),yh){let Un=Pt?"Nach unten scrollen":Qe>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";yh.textContent!==Un&&(yh.textContent=Un)}}Lt<Cl-.01&&(_s*=Math.exp(-c*.8)),qt.stille(_s),qt.takt(c,Lt,ri,x>=0,f(.86,Cl+.02,Lt)),oo.visible&&(Hd.forEach(Ce=>{Ce.userData.s=Ce.visible,Ce.visible=!1}),Zn.setRenderTarget(hh),Zn.clear(),Zn.render(bn,Rt),Zn.setRenderTarget(null),Hd.forEach(Ce=>{Ce.visible=Ce.userData.s})),Cr.render(c),Jh&&(Jh=!1,i.classList.add("lw-bereit")),Eg()}let Dt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0};function rf(c){Dt.ruhBis=Math.max(Dt.ruhBis,performance.now()+c),Dt.t=0,Dt.n=0}function af(c){let p=Dt.stufe,x=ki[p],y=ki[c],C=performance.now();if(c>p&&C-Dt.hochZeit<2e4&&(Dt.gesperrt[p]=!0),c<p&&(Dt.hochZeit=C),Dt.stufe=c,Dt.gut=0,Dt.schlecht=0,Dt.wechsel++,i.setAttribute("data-lw-stufe",c),et.uMenge.value=y.menge,y.pr!==x.pr||y.schein!==x.schein){aa=y.schein,Zn.setPixelRatio(y.pr);let k=Lt;Ph(),Lt=k,po=k}rf(1500)}function Eg(){let c=performance.now(),p=Dt.letzt?(c-Dt.letzt)/1e3:0;if(Dt.letzt=c,!p||c<Dt.ruhBis){Dt.t=0,Dt.n=0;return}if(p>.2){Dt.t=0,Dt.n=0;return}if(Dt.t+=p,Dt.n++,Dt.t<2)return;let x=Dt.n/Dt.t;Dt.bps=x,Dt.t=0,Dt.n=0,x<30?(Dt.gut=0,++Dt.schlecht>=3&&Dt.stufe<ki.length-1&&af(Dt.stufe+1)):x>50?(Dt.schlecht=0,++Dt.gut>=(l?8:5)&&Dt.stufe>0&&!Dt.gesperrt[Dt.stufe-1]&&af(Dt.stufe-1)):(Dt.schlecht=0,Dt.gut=0)}n.has("p")&&(xs=d(parseFloat(n.get("p"))||0,0,1),tr=xs);let of=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Tg={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(of&&xs===null){let c=$i.find(p=>p.ort===of[1])||$i.find(p=>p.ort===Tg[of[1]]);c&&c.von>0&&(Il((c.von+c.bis)/2,!0),Ul(),Mh=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Lt,ort:Qd(Math.max(0,Lt)),tau:_h(Math.max(0,Lt)),front:et.uFront.value,leicht:l,abstand:xh,ton:qt.zustand(),pegel:qt.pegel(),tonAn:qt.laeuft(),leiser:qt.leiser(),neigung:Ds+mo,sEin:Ge,funke:[Gn.x,Gn.y,Gn.z],punktOk:ng}},wolke:function(){return Re.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return ai.map(c=>[+Re[c].vz.toFixed(2),+(Re[c].g-Re[c].reise).toFixed(3),+Re[c].t.toFixed(2),Math.round(Re[c].sx),Math.round(Re[c].sy),Re[c].zeigen?1:0,+Re[c].lbl.toFixed(2),+(Re[c].nah||0).toFixed(2),(Re[c].spruch||"").replace(/<[^>]+>/g,""),+(Re[c].bew||0).toFixed(2),Re[c].schweif])},wolkeStand:function(){return{g:(ho(Math.max(0,Lt))-Te)/(st-Te),geburt:de(Math.max(0,Lt)),wunschLetzt:ba,wunschAb:Uh,zeit:lt,roh:Ch(Math.max(0,Lt)),dehnF:ys.f}},roh:function(c){return Ch(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Lr.toFixed(2)};return ai.forEach(p=>{let x=Re[p];if(x.zeigen){c.zeigen++;return}if(x.t>0){c.fliegt++;return}if(x.sperre>lt){c.sperre++;return}if(!(x.g-x.reise-Fh>.035)){c.baldLos++;return}if(!Vh(x,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return ai.forEach(p=>{let x=Re[p],y=x.schild;if(!y||!y.da)return;let C=+y.el.style.opacity;if(!(C>.05))return;let k=y.el.getBoundingClientRect();c.push({text:(x.spruch||"").replace(/<[^>]+>/g,""),a:+C.toFixed(2),x0:Math.round(k.left),y0:Math.round(k.top),x1:Math.round(k.right),y1:Math.round(k.bottom),t:+x.t.toFixed(2),vz:+x.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(Gi),funke:[Math.round(Ci),Math.round(Ns)],tempo:+Lr.toFixed(3),g:+Fh.toFixed(3),winkel:+dp.toFixed(3),punkte:Re.filter(p=>p.sx>-900).length}},zuendung:function(){return{ringDa:+Dr.toFixed(3),kEng:+di.toFixed(3),koll:+cs.toFixed(3),rRing:+kl.toFixed(3),ring:mt.visible,front:+et.uFront.value.toFixed(3),sZuend:dt,zuendZeit:bs,strahl:j.visible,eingemuendet:+Fp.toFixed(2),funke:[ha.visible,+ha.material.uniforms.uStark.value.toFixed(3),+ha.scale.x.toFixed(4)],zufluesse:Wt.map(c=>[+Ee(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:j.material.uniforms.uKom.value.map(c=>c.toArray().map(p=>+p.toFixed(2))),hand:Lt>=se,umweltGedreht:ca.b.visible?+ca.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ki[Dt.stufe];return{stufe:Dt.stufe,von:ki.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Dt.bps),wechsel:Dt.wechsel,gesperrt:Object.keys(Dt.gesperrt).join(",")}},stufe:function(c){return af(d(c|0,0,ki.length-1)),ki[Dt.stufe]},szene:bn,oeffne:ip,zu:Ll,klang:qt,schild:Nl,schilder:_a,kamera:Rt,zeiger:function(c,p){nr=c,ir=p,rr=!0,Th=!0,sp+=.05},setze:function(c,p){if(c===null){xs=null,Ul();return}xs=d(+c||0,0,1),tr=xs,p&&(Lt=xs,po=xs)}},requestAnimationFrame(sf)})();
