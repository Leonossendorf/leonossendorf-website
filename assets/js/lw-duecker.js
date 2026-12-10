/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var U0=0,tp=1,N0=2;var np=1,B0=2,ur=3,Ks=0,Bi=1,wi=2,Js=0,La=1,Fs=2,ip=3,sp=4,ch=5,ta=100,z0=101,O0=102,k0=103,H0=104,V0=200,uh=201,G0=202,W0=203,Cu=204,Fo=205,q0=206,X0=207,Z0=208,Y0=209,K0=210,J0=211,$0=212,Q0=213,j0=214,hh=0,fh=1,dh=2,Da=3,ph=4,mh=5,gh=6,vh=7,rp=0,eg=1,tg=2,Cr=0,xh=1,_h=2,yh=3,Mh=4,ng=5,bh=6,Go=7;var ap=300,Ha=301,Va=302,Sh=303,wh=304,cc=306,Pu=1e3,ea=1001,Iu=1002,$i=1003,ig=1004;var uc=1005;var bs=1006,Eh=1007;var la=1008;var hr=1009,op=1010,lp=1011,Wo=1012,Th=1013,ca=1014,Us=1015,Qi=1016,Ah=1017,Rh=1018,Ga=1020,cp=35902,up=1021,hp=1022,ms=1023,fp=1024,dp=1025,Ia=1026,Fa=1027,pp=1028,Ch=1029,mp=1030,Ph=1031;var Ih=1033,hc=33776,fc=33777,dc=33778,pc=33779,Lh=35840,Dh=35841,Fh=35842,Uh=35843,Nh=36196,Bh=37492,zh=37496,Oh=37808,kh=37809,Hh=37810,Vh=37811,Gh=37812,Wh=37813,qh=37814,Xh=37815,Zh=37816,Yh=37817,Kh=37818,Jh=37819,$h=37820,Qh=37821,mc=36492,jh=36494,ef=36495,gp=36283,tf=36284,nf=36285,sf=36286;var Ll=2300,Lu=2301,Ru=2302,Wd=2400,qd=2401,Xd=2402;var sg=3200,rg=3201;var ag=0,og=1,Pr="",ti="srgb",Ua="srgb-linear",Dl="linear",Nn="srgb";var Pa=7680;var Zd=519,lg=512,cg=513,ug=514,vp=515,hg=516,fg=517,dg=518,pg=519,Du=35044,Ns=35048;var xp="300 es",or=2e3,Fl=2001,Rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vd=Math.PI/180,Fu=180/Math.PI;function Tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yi[i&255]+Yi[i>>8&255]+Yi[i>>16&255]+Yi[i>>24&255]+"-"+Yi[e&255]+Yi[e>>8&255]+"-"+Yi[e>>16&15|64]+Yi[e>>24&255]+"-"+Yi[t&63|128]+Yi[t>>8&255]+"-"+Yi[t>>16&255]+Yi[t>>24&255]+Yi[n&255]+Yi[n>>8&255]+Yi[n>>16&255]+Yi[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Jv(i,e){return(i%e+e)%e}function xd(i,e,t){return(1-t)*i+t*e}function ar(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],m=n[7],p=n[2],f=n[5],y=n[8],S=s[0],x=s[3],g=s[6],F=s[1],R=s[4],E=s[7],D=s[2],L=s[5],N=s[8];return r[0]=a*S+o*F+l*D,r[3]=a*x+o*R+l*L,r[6]=a*g+o*E+l*N,r[1]=u*S+h*F+m*D,r[4]=u*x+h*R+m*L,r[7]=u*g+h*E+m*N,r[2]=p*S+f*F+y*D,r[5]=p*x+f*R+y*L,r[8]=p*g+f*E+y*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=h*a-o*u,p=o*l-h*r,f=u*r-a*l,y=t*m+n*p+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=m*S,e[1]=(s*u-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_d.makeScale(e,t)),this}rotate(e){return this.premultiply(_d.makeRotation(-e)),this}translate(e,t){return this.premultiply(_d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_d=new nn;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mg(){let i=Uo("canvas");return i.style.display="block",i}var i0={};function Wa(i){i in i0||(i0[i]=!0,console.warn(i))}function gg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function vg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var s0=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $v(){let i={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nn&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nn&&(s.r=Lo(s.r),s.g=Lo(s.g),s.b=Lo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pr?Dl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ua]:{primaries:e,whitePoint:n,transfer:Dl,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:n,transfer:Nn,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),i}var xn=$v();function Ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mo,Uu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mo===void 0&&(mo=Uo("canvas")),mo.width=e.width,mo.height=e.height;let n=mo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ar(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ar(t[n]/255)*255):t[n]=Ar(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qv=0,Ul=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yd(s[a].image)):r.push(yd(s[a]))}else r=yd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jv=0,Si=class i extends Rr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ea,s=ea,r=bs,a=la,o=ms,l=hr,u=i.DEFAULT_ANISOTROPY,h=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Tr(),this.name="",this.source=new Ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pu:e.x=e.x-Math.floor(e.x);break;case ea:e.x=e.x<0?0:1;break;case Iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pu:e.y=e.y-Math.floor(e.y);break;case ea:e.y=e.y<0?0:1;break;case Iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=ap;Si.DEFAULT_ANISOTROPY=1;var On=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],m=l[8],p=l[1],f=l[5],y=l[9],S=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-S)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+S)<.1&&Math.abs(y+x)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(u+1)/2,E=(f+1)/2,D=(g+1)/2,L=(h+p)/4,N=(m+S)/4,H=(y+x)/4;return R>E&&R>D?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=N/n):E>D?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=L/s,r=H/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=N/r,s=H/r),this.set(n,s,r,t),this}let F=Math.sqrt((x-y)*(x-y)+(m-S)*(m-S)+(p-h)*(p-h));return Math.abs(F)<.001&&(F=1),this.x=(x-y)/F,this.y=(m-S)/F,this.z=(p-h)/F,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this.w=pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this.w=pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nu=class extends Rr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new On(0,0,e,t),this.scissorTest=!1,this.viewport=new On(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Si(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ul(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nl=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$i,this.minFilter=$i,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends Si{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$i,this.minFilter=$i,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],y=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(m!==S||l!==p||u!==f||h!==y){let x=1-o,g=l*p+u*f+h*y+m*S,F=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let D=Math.sqrt(R),L=Math.atan2(D,g*F);x=Math.sin(x*L)/D,o=Math.sin(o*L)/D}let E=o*F;if(l=l*x+p*E,u=u*x+f*E,h=h*x+y*E,m=m*x+S*E,x===1-o){let D=1/Math.sqrt(l*l+u*u+h*h+m*m);l*=D,u*=D,h*=D,m*=D}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*m+l*f-u*p,e[t+1]=l*y+h*p+u*m-o*f,e[t+2]=u*y+h*f+o*p-l*m,e[t+3]=h*y-o*m-l*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"YXZ":this._x=p*h*m+u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"ZXY":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m-p*f*y;break;case"ZYX":this._x=p*h*m-u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m+p*f*y;break;case"YZX":this._x=p*h*m+u*f*y,this._y=u*f*m+p*h*y,this._z=u*h*y-p*f*m,this._w=u*h*m-p*f*y;break;case"XZY":this._x=p*h*m-u*f*y,this._y=u*f*m-p*h*y,this._z=u*h*y+p*f*m,this._w=u*h*m+p*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],m=t[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,o),m=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*u+a*m-o*h,this.y=n+l*h+o*u-r*m,this.z=s+l*m+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pn(this.x,e.x,t.x),this.y=pn(this.y,e.y,t.y),this.z=pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pn(this.x,e,t),this.y=pn(this.y,e,t),this.z=pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Md.copy(this).projectOnVector(e),this.sub(Md)}reflect(e){return this.sub(Md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Md=new O,a0=new ii,na=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xs):Xs.fromBufferAttribute(r,a),Xs.applyMatrix4(e.matrixWorld),this.expandByPoint(Xs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xs),Xs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bl),tu.subVectors(this.max,bl),go.subVectors(e.a,bl),vo.subVectors(e.b,bl),xo.subVectors(e.c,bl),Yr.subVectors(vo,go),Kr.subVectors(xo,vo),Ta.subVectors(go,xo);let t=[0,-Yr.z,Yr.y,0,-Kr.z,Kr.y,0,-Ta.z,Ta.y,Yr.z,0,-Yr.x,Kr.z,0,-Kr.x,Ta.z,0,-Ta.x,-Yr.y,Yr.x,0,-Kr.y,Kr.x,0,-Ta.y,Ta.x,0];return!bd(t,go,vo,xo,tu)||(t=[1,0,0,0,1,0,0,0,1],!bd(t,go,vo,xo,tu))?!1:(nu.crossVectors(Yr,Kr),t=[nu.x,nu.y,nu.z],bd(t,go,vo,xo,tu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yr=[new O,new O,new O,new O,new O,new O,new O,new O],Xs=new O,eu=new na,go=new O,vo=new O,xo=new O,Yr=new O,Kr=new O,Ta=new O,bl=new O,tu=new O,nu=new O,Aa=new O;function bd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Aa.fromArray(i,r);let o=s.x*Math.abs(Aa.x)+s.y*Math.abs(Aa.y)+s.z*Math.abs(Aa.z),l=e.dot(Aa),u=t.dot(Aa),h=n.dot(Aa);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var ex=new na,Sl=new O,Sd=new O,ia=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sl.subVectors(e,this.center);let t=Sl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sl.copy(e.center).add(Sd)),this.expandByPoint(Sl.copy(e.center).sub(Sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mr=new O,wd=new O,iu=new O,Jr=new O,Ed=new O,su=new O,Td=new O,Na=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wd.copy(e).add(t).multiplyScalar(.5),iu.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(wd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(iu),o=Jr.dot(this.direction),l=-Jr.dot(iu),u=Jr.lengthSq(),h=Math.abs(1-a*a),m,p,f,y;if(h>0)if(m=a*l-o,p=a*o-l,y=r*h,m>=0)if(p>=-y)if(p<=y){let S=1/h;m*=S,p*=S,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+u}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;else p<=-y?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u):p<=y?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+u):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+u);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wd).addScaledVector(iu,p),f}intersectSphere(e,t){Mr.subVectors(e.center,this.origin);let n=Mr.dot(this.direction),s=Mr.dot(Mr)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,n,s,r){Ed.subVectors(t,e),su.subVectors(n,e),Td.crossVectors(Ed,su);let a=this.direction.dot(Td),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jr.subVectors(this.origin,e);let l=o*this.direction.dot(su.crossVectors(Jr,su));if(l<0)return null;let u=o*this.direction.dot(Ed.cross(Jr));if(u<0||l+u>a)return null;let h=-o*Jr.dot(Td);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class i{constructor(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x)}set(e,t,n,s,r,a,o,l,u,h,m,p,f,y,S,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=y,g[11]=S,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_o.setFromMatrixColumn(e,0).length(),r=1/_o.setFromMatrixColumn(e,1).length(),a=1/_o.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=u,t[1]=f+y*u,t[5]=p-S*u,t[9]=-o*l,t[2]=S-p*u,t[6]=y+f*u,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p+S*o,t[4]=y*o-f,t[8]=a*u,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*m,y=u*h,S=u*m;t[0]=p-S*o,t[4]=-a*m,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=S-p*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*m,y=o*h,S=o*m;t[0]=l*h,t[4]=y*u-f,t[8]=p*u+S,t[1]=l*m,t[5]=S*u+p,t[9]=f*u-y,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=S-p*m,t[8]=y*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=f*m+y,t[10]=p-S*m}else if(e.order==="XZY"){let p=a*l,f=a*u,y=o*l,S=o*u;t[0]=l*h,t[4]=-m,t[8]=u*h,t[1]=p*m+S,t[5]=a*h,t[9]=f*m-y,t[2]=y*m-f,t[6]=o*h,t[10]=S*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tx,e,nx)}lookAt(e,t,n){let s=this.elements;return ys.subVectors(e,t),ys.lengthSq()===0&&(ys.z=1),ys.normalize(),$r.crossVectors(n,ys),$r.lengthSq()===0&&(Math.abs(n.z)===1?ys.x+=1e-4:ys.z+=1e-4,ys.normalize(),$r.crossVectors(n,ys)),$r.normalize(),ru.crossVectors(ys,$r),s[0]=$r.x,s[4]=ru.x,s[8]=ys.x,s[1]=$r.y,s[5]=ru.y,s[9]=ys.y,s[2]=$r.z,s[6]=ru.z,s[10]=ys.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],m=n[5],p=n[9],f=n[13],y=n[2],S=n[6],x=n[10],g=n[14],F=n[3],R=n[7],E=n[11],D=n[15],L=s[0],N=s[4],H=s[8],T=s[12],w=s[1],P=s[5],ae=s[9],Y=s[13],ie=s[2],ge=s[6],ee=s[10],oe=s[14],le=s[3],Le=s[7],ze=s[11],Qe=s[15];return r[0]=a*L+o*w+l*ie+u*le,r[4]=a*N+o*P+l*ge+u*Le,r[8]=a*H+o*ae+l*ee+u*ze,r[12]=a*T+o*Y+l*oe+u*Qe,r[1]=h*L+m*w+p*ie+f*le,r[5]=h*N+m*P+p*ge+f*Le,r[9]=h*H+m*ae+p*ee+f*ze,r[13]=h*T+m*Y+p*oe+f*Qe,r[2]=y*L+S*w+x*ie+g*le,r[6]=y*N+S*P+x*ge+g*Le,r[10]=y*H+S*ae+x*ee+g*ze,r[14]=y*T+S*Y+x*oe+g*Qe,r[3]=F*L+R*w+E*ie+D*le,r[7]=F*N+R*P+E*ge+D*Le,r[11]=F*H+R*ae+E*ee+D*ze,r[15]=F*T+R*Y+E*oe+D*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],m=e[6],p=e[10],f=e[14],y=e[3],S=e[7],x=e[11],g=e[15];return y*(+r*l*m-s*u*m-r*o*p+n*u*p+s*o*f-n*l*f)+S*(+t*l*f-t*u*p+r*a*p-s*a*f+s*u*h-r*l*h)+x*(+t*u*m-t*o*f-r*a*m+n*a*f+r*o*h-n*u*h)+g*(-s*o*h-t*l*m+t*o*p+s*a*m-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],m=e[9],p=e[10],f=e[11],y=e[12],S=e[13],x=e[14],g=e[15],F=m*x*u-S*p*u+S*l*f-o*x*f-m*l*g+o*p*g,R=y*p*u-h*x*u-y*l*f+a*x*f+h*l*g-a*p*g,E=h*S*u-y*m*u+y*o*f-a*S*f-h*o*g+a*m*g,D=y*m*l-h*S*l-y*o*p+a*S*p+h*o*x-a*m*x,L=t*F+n*R+s*E+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=F*N,e[1]=(S*p*r-m*x*r-S*s*f+n*x*f+m*s*g-n*p*g)*N,e[2]=(o*x*r-S*l*r+S*s*u-n*x*u-o*s*g+n*l*g)*N,e[3]=(m*l*r-o*p*r-m*s*u+n*p*u+o*s*f-n*l*f)*N,e[4]=R*N,e[5]=(h*x*r-y*p*r+y*s*f-t*x*f-h*s*g+t*p*g)*N,e[6]=(y*l*r-a*x*r-y*s*u+t*x*u+a*s*g-t*l*g)*N,e[7]=(a*p*r-h*l*r+h*s*u-t*p*u-a*s*f+t*l*f)*N,e[8]=E*N,e[9]=(y*m*r-h*S*r-y*n*f+t*S*f+h*n*g-t*m*g)*N,e[10]=(a*S*r-y*o*r+y*n*u-t*S*u-a*n*g+t*o*g)*N,e[11]=(h*o*r-a*m*r-h*n*u+t*m*u+a*n*f-t*o*f)*N,e[12]=D*N,e[13]=(h*S*s-y*m*s+y*n*p-t*S*p-h*n*x+t*m*x)*N,e[14]=(y*o*s-a*S*s-y*n*l+t*S*l+a*n*x-t*o*x)*N,e[15]=(a*m*s-h*o*s+h*n*l-t*m*l-a*n*p+t*o*p)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,m=o+o,p=r*u,f=r*h,y=r*m,S=a*h,x=a*m,g=o*m,F=l*u,R=l*h,E=l*m,D=n.x,L=n.y,N=n.z;return s[0]=(1-(S+g))*D,s[1]=(f+E)*D,s[2]=(y-R)*D,s[3]=0,s[4]=(f-E)*L,s[5]=(1-(p+g))*L,s[6]=(x+F)*L,s[7]=0,s[8]=(y+R)*N,s[9]=(x-F)*N,s[10]=(1-(p+S))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),o=_o.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zs.copy(this);let u=1/r,h=1/a,m=1/o;return Zs.elements[0]*=u,Zs.elements[1]*=u,Zs.elements[2]*=u,Zs.elements[4]*=h,Zs.elements[5]*=h,Zs.elements[6]*=h,Zs.elements[8]*=m,Zs.elements[9]*=m,Zs.elements[10]*=m,t.setFromRotationMatrix(Zs),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=or){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),p=(n+s)/(n-s),f,y;if(o===or)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Fl)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=or){let l=this.elements,u=1/(t-e),h=1/(n-s),m=1/(a-r),p=(t+e)*u,f=(n+s)*h,y,S;if(o===or)y=(a+r)*m,S=-2*m;else if(o===Fl)y=r*m,S=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_o=new O,Zs=new Wn,tx=new O(0,0,0),nx=new O(1,1,1),$r=new O,ru=new O,ys=new O,o0=new Wn,l0=new ii,Ls=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ix=0,c0=new O,yo=new ii,br=new Wn,au=new O,wl=new O,sx=new O,rx=new ii,u0=new O(1,0,0),h0=new O(0,1,0),f0=new O(0,0,1),d0={type:"added"},ax={type:"removed"},Mo={type:"childadded",child:null},Ad={type:"childremoved",child:null},ls=class i extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Ls,n=new ii,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wn},normalMatrix:{value:new nn}}),this.matrix=new Wn,this.matrixWorld=new Wn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(f0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(f0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?au.copy(e):au.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(wl,au,this.up):br.lookAt(au,wl,this.up),this.quaternion.setFromRotationMatrix(br),s&&(br.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(br),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wl,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wl,rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let m=l[u];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ls.DEFAULT_UP=new O(0,1,0);ls.DEFAULT_MATRIX_AUTO_UPDATE=!0;ls.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ys=new O,Sr=new O,Rd=new O,wr=new O,bo=new O,So=new O,p0=new O,Cd=new O,Pd=new O,Id=new O,Ld=new On,Dd=new On,Fd=new On,Er=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ys.subVectors(e,t),s.cross(Ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ys.subVectors(s,t),Sr.subVectors(n,t),Rd.subVectors(e,t);let a=Ys.dot(Ys),o=Ys.dot(Sr),l=Ys.dot(Rd),u=Sr.dot(Sr),h=Sr.dot(Rd),m=a*u-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(u*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wr.x),l.addScaledVector(a,wr.y),l.addScaledVector(o,wr.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ld.setScalar(0),Dd.setScalar(0),Fd.setScalar(0),Ld.fromBufferAttribute(e,t),Dd.fromBufferAttribute(e,n),Fd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ld,r.x),a.addScaledVector(Dd,r.y),a.addScaledVector(Fd,r.z),a}static isFrontFacing(e,t,n,s){return Ys.subVectors(n,t),Sr.subVectors(e,t),Ys.cross(Sr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ys.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Ys.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bo.subVectors(s,n),So.subVectors(r,n),Cd.subVectors(e,n);let l=bo.dot(Cd),u=So.dot(Cd);if(l<=0&&u<=0)return t.copy(n);Pd.subVectors(e,s);let h=bo.dot(Pd),m=So.dot(Pd);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*u;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(bo,a);Id.subVectors(e,r);let f=bo.dot(Id),y=So.dot(Id);if(y>=0&&f<=y)return t.copy(r);let S=f*u-l*y;if(S<=0&&u>=0&&y<=0)return o=u/(u-y),t.copy(n).addScaledVector(So,o);let x=h*y-f*m;if(x<=0&&m-h>=0&&f-y>=0)return p0.subVectors(r,s),o=(m-h)/(m-h+(f-y)),t.copy(s).addScaledVector(p0,o);let g=1/(x+S+p);return a=S*g,o=p*g,t.copy(n).addScaledVector(bo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},ou={h:0,s:0,l:0};function Ud(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xn.workingColorSpace){if(e=Jv(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ud(a,r,e+1/3),this.g=Ud(a,r,e),this.b=Ud(a,r,e-1/3)}return xn.toWorkingColorSpace(this,s),this}setStyle(e,t=ti){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let n=_g[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return xn.fromWorkingColorSpace(Ki.copy(this),e),Math.round(pn(Ki.r*255,0,255))*65536+Math.round(pn(Ki.g*255,0,255))*256+Math.round(pn(Ki.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.fromWorkingColorSpace(Ki.copy(this),t);let n=Ki.r,s=Ki.g,r=Ki.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let m=a-o;switch(u=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=xn.workingColorSpace){return xn.fromWorkingColorSpace(Ki.copy(this),t),e.r=Ki.r,e.g=Ki.g,e.b=Ki.b,e}getStyle(e=ti){xn.fromWorkingColorSpace(Ki.copy(this),e);let t=Ki.r,n=Ki.g,s=Ki.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qr),this.setHSL(Qr.h+e,Qr.s+t,Qr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qr),e.getHSL(ou);let n=xd(Qr.h,ou.h,t),s=xd(Qr.s,ou.s,t),r=xd(Qr.l,ou.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new Bt;Bt.NAMES=_g;var ox=0,lr=class extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=La,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Fo,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==La&&(n.blending=this.blending),this.side!==Ks&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cu&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==ta&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cr=class extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vi=new O,lu=new Be,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=Us,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lu.fromBufferAttribute(this,t),lu.applyMatrix3(e),this.setXY(t,lu.x,lu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix3(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Du&&(e.usage=this.usage),e}};var Bl=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zl=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gn=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,Ps=new Wn,Nd=new ls,wo=new O,Ms=new na,El=new na,Ni=new O,In=class i extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?zl:Bl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ps.makeRotationFromQuaternion(e),this.applyMatrix4(Ps),this}rotateX(e){return Ps.makeRotationX(e),this.applyMatrix4(Ps),this}rotateY(e){return Ps.makeRotationY(e),this.applyMatrix4(Ps),this}rotateZ(e){return Ps.makeRotationZ(e),this.applyMatrix4(Ps),this}translate(e,t,n){return Ps.makeTranslation(e,t,n),this.applyMatrix4(Ps),this}scale(e,t,n){return Ps.makeScale(e,t,n),this.applyMatrix4(Ps),this}lookAt(e){return Nd.lookAt(e),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Ni.addVectors(this.boundingBox.min,Ms.min),this.boundingBox.expandByPoint(Ni),Ni.addVectors(this.boundingBox.max,Ms.max),this.boundingBox.expandByPoint(Ni)):(this.boundingBox.expandByPoint(Ms.min),this.boundingBox.expandByPoint(Ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Ms.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];El.setFromBufferAttribute(o),this.morphTargetsRelative?(Ni.addVectors(Ms.min,El.min),Ms.expandByPoint(Ni),Ni.addVectors(Ms.max,El.max),Ms.expandByPoint(Ni)):(Ms.expandByPoint(El.min),Ms.expandByPoint(El.max))}Ms.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Ni.fromBufferAttribute(o,u),l&&(wo.fromBufferAttribute(e,u),Ni.add(wo)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new O,l[H]=new O;let u=new O,h=new O,m=new O,p=new Be,f=new Be,y=new Be,S=new O,x=new O;function g(H,T,w){u.fromBufferAttribute(n,H),h.fromBufferAttribute(n,T),m.fromBufferAttribute(n,w),p.fromBufferAttribute(r,H),f.fromBufferAttribute(r,T),y.fromBufferAttribute(r,w),h.sub(u),m.sub(u),f.sub(p),y.sub(p);let P=1/(f.x*y.y-y.x*f.y);isFinite(P)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(m,-f.y).multiplyScalar(P),x.copy(m).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(P),o[H].add(S),o[T].add(S),o[w].add(S),l[H].add(x),l[T].add(x),l[w].add(x))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let H=0,T=F.length;H<T;++H){let w=F[H],P=w.start,ae=w.count;for(let Y=P,ie=P+ae;Y<ie;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let R=new O,E=new O,D=new O,L=new O;function N(H){D.fromBufferAttribute(s,H),L.copy(D);let T=o[H];R.copy(T),R.sub(D.multiplyScalar(D.dot(T))).normalize(),E.crossVectors(L,T);let P=E.dot(l[H])<0?-1:1;a.setXYZW(H,R.x,R.y,R.z,P)}for(let H=0,T=F.length;H<T;++H){let w=F[H],P=w.start,ae=w.count;for(let Y=P,ie=P+ae;Y<ie;Y+=3)N(e.getX(Y+0)),N(e.getX(Y+1)),N(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,u=new O,h=new O,m=new O;if(e)for(let p=0,f=e.count;p<f;p+=3){let y=e.getX(p+0),S=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,x),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),o.add(h),l.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,m=o.normalized,p=new u.constructor(l.length*h),f=0,y=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)p[y++]=u[f++]}return new At(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,m=u.length;h<m;h++){let p=u[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let m=0,p=u.length;m<p;m++){let f=u[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],m=r[u];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let m=a[u];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=new Wn,Ra=new Na,cu=new ia,g0=new O,uu=new O,hu=new O,fu=new O,Bd=new O,du=new O,v0=new O,pu=new O,_n=class extends ls{constructor(e=new In,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){du.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=o[l],m=r[l];h!==0&&(Bd.fromBufferAttribute(m,e),a?du.addScaledVector(Bd,h):du.addScaledVector(Bd.sub(t),h))}t.add(du)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(r),Ra.copy(e.ray).recast(e.near),!(cu.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(cu,g0)===null||Ra.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(m0),!(n.boundingBox!==null&&Ra.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],F=Math.max(x.start,f.start),R=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let E=F,D=R;E<D;E+=3){let L=o.getX(E),N=o.getX(E+1),H=o.getX(E+2);s=mu(this,g,e,n,u,h,m,L,N,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let F=o.getX(x),R=o.getX(x+1),E=o.getX(x+2);s=mu(this,a,e,n,u,h,m,F,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=p.length;y<S;y++){let x=p[y],g=a[x.materialIndex],F=Math.max(x.start,f.start),R=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let E=F,D=R;E<D;E+=3){let L=E,N=E+1,H=E+2;s=mu(this,g,e,n,u,h,m,L,N,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let x=y,g=S;x<g;x+=3){let F=x,R=x+1,E=x+2;s=mu(this,a,e,n,u,h,m,F,R,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function cx(i,e,t,n,s,r,a,o){let l;if(e.side===Bi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ks,o),l===null)return null;pu.copy(o),pu.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(pu);return u<t.near||u>t.far?null:{distance:u,point:pu.clone(),object:i}}function mu(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,uu),i.getVertexPosition(l,hu),i.getVertexPosition(u,fu);let h=cx(i,e,t,n,uu,hu,fu,v0);if(h){let m=new O;Er.getBarycoord(v0,uu,hu,fu,m),s&&(h.uv=Er.getInterpolatedAttribute(s,o,l,u,m,new Be)),r&&(h.uv1=Er.getInterpolatedAttribute(r,o,l,u,m,new Be)),a&&(h.normal=Er.getInterpolatedAttribute(a,o,l,u,m,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c:u,normal:new O,materialIndex:0};Er.getNormal(uu,hu,fu,p.normal),h.face=p,h.barycoord=m}return h}var sa=class i extends In{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],m=[],p=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gn(u,3)),this.setAttribute("normal",new Gn(h,3)),this.setAttribute("uv",new Gn(m,2));function y(S,x,g,F,R,E,D,L,N,H,T){let w=E/N,P=D/H,ae=E/2,Y=D/2,ie=L/2,ge=N+1,ee=H+1,oe=0,le=0,Le=new O;for(let ze=0;ze<ee;ze++){let Qe=ze*P-Y;for(let zt=0;zt<ge;zt++){let mn=zt*w-ae;Le[S]=mn*F,Le[x]=Qe*R,Le[g]=ie,u.push(Le.x,Le.y,Le.z),Le[S]=0,Le[x]=0,Le[g]=L>0?1:-1,h.push(Le.x,Le.y,Le.z),m.push(zt/N),m.push(1-ze/H),oe+=1}}for(let ze=0;ze<H;ze++)for(let Qe=0;Qe<N;Qe++){let zt=p+Qe+ge*ze,mn=p+Qe+ge*(ze+1),de=p+(Qe+1)+ge*(ze+1),Ue=p+(Qe+1)+ge*ze;l.push(zt,mn,Ue),l.push(mn,de,Ue),le+=6}o.addGroup(f,le,T),f+=le,p+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ji(i){let e={};for(let t=0;t<i.length;t++){let n=qa(i[t]);for(let s in n)e[s]=n[s]}return e}function ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xn.workingColorSpace}var Ir={clone:qa,merge:ji},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ol=class extends ls{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wn,this.projectionMatrix=new Wn,this.projectionMatrixInverse=new Wn,this.coordinateSystem=or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jr=new O,x0=new Be,_0=new Be,Ji=class extends Ol{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fu*2*Math.atan(Math.tan(vd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,x0,_0),t.subVectors(_0,x0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eo=-90,To=1,zu=class extends ls{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Eo,To,e,t);s.layers=this.layers,this.add(s);let r=new Ji(Eo,To,e,t);r.layers=this.layers,this.add(r);let a=new Ji(Eo,To,e,t);a.layers=this.layers,this.add(a);let o=new Ji(Eo,To,e,t);o.layers=this.layers,this.add(o);let l=new Ji(Eo,To,e,t);l.layers=this.layers,this.add(l);let u=new Ji(Eo,To,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===or)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(m,p,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},kl=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Ha,super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ou=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sa(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:qa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:Js});r.uniforms.tEquirect.value=t;let a=new _n(s,r),o=t.minFilter;return t.minFilter===la&&(t.minFilter=bs),new zu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Hl=class extends ls{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ku=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},os=new O,Vl=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix4(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyNormalMatrix(e),this.setXYZ(t,os.x,os.y,os.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.transformDirection(e),this.setXYZ(t,os.x,os.y,os.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ar(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ar(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ar(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ar(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bo=class extends lr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ao,Tl=new O,Ro=new O,Co=new O,Po=new Be,Al=new Be,yg=new Wn,gu=new O,Rl=new O,vu=new O,y0=new Be,zd=new Be,M0=new Be,Gl=class extends ls{constructor(e=new Bo){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new In;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ku(t,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Vl(n,3,0,!1)),Ao.setAttribute("uv",new Vl(n,2,3,!1))}this.geometry=Ao,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),yg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xu(gu.set(-.5,-.5,0),Co,a,Ro,s,r),xu(Rl.set(.5,-.5,0),Co,a,Ro,s,r),xu(vu.set(.5,.5,0),Co,a,Ro,s,r),y0.set(0,0),zd.set(1,0),M0.set(1,1);let o=e.ray.intersectTriangle(gu,Rl,vu,!1,Tl);if(o===null&&(xu(Rl.set(-.5,.5,0),Co,a,Ro,s,r),zd.set(0,1),o=e.ray.intersectTriangle(gu,vu,Rl,!1,Tl),o===null))return;let l=e.ray.origin.distanceTo(Tl);l<e.near||l>e.far||t.push({distance:l,point:Tl.clone(),uv:Er.getInterpolation(Tl,gu,Rl,vu,y0,zd,M0,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function xu(i,e,t,n,s,r){Po.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Al.x=r*Po.x-s*Po.y,Al.y=s*Po.x+r*Po.y):Al.copy(Po),i.copy(e),i.x+=Al.x,i.y+=Al.y,i.applyMatrix4(yg)}var zo=class extends Si{constructor(e=null,t=1,n=1,s,r,a,o,l,u=$i,h=$i,m,p){super(null,a,o,l,u,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Od=new O,dx=new O,px=new nn,Is=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Od.subVectors(n,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Od),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(Od).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ca=new ia,_u=new O,Wl=class{constructor(e=new Is,t=new Is,n=new Is,s=new Is,r=new Is,a=new Is){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=or){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],u=s[4],h=s[5],m=s[6],p=s[7],f=s[8],y=s[9],S=s[10],x=s[11],g=s[12],F=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,p-u,x-f,E-g).normalize(),n[1].setComponents(l+r,p+u,x+f,E+g).normalize(),n[2].setComponents(l+a,p+h,x+y,E+F).normalize(),n[3].setComponents(l-a,p-h,x-y,E-F).normalize(),n[4].setComponents(l-o,p-m,x-S,E-R).normalize(),t===or)n[5].setComponents(l+o,p+m,x+S,E+R).normalize();else if(t===Fl)n[5].setComponents(o,m,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ca)}intersectsSprite(e){return Ca.center.set(0,0,0),Ca.radius=.7071067811865476,Ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ca)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_u.x=s.normal.x>0?e.max.x:e.min.x,_u.y=s.normal.y>0?e.max.y:e.min.y,_u.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ba=class extends lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hu=new O,Vu=new O,b0=new Wn,Cl=new Na,yu=new ia,kd=new O,S0=new O,Gu=class extends ls{constructor(e=new In,t=new Ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hu.fromBufferAttribute(t,s-1),Vu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hu.distanceTo(Vu);e.setAttribute("lineDistance",new Gn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yu.copy(n.boundingSphere),yu.applyMatrix4(s),yu.radius+=r,e.ray.intersectsSphere(yu)===!1)return;b0.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(b0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=h.getX(S),F=h.getX(S+1),R=Mu(this,e,Cl,l,g,F);R&&t.push(R)}if(this.isLineLoop){let S=h.getX(y-1),x=h.getX(f),g=Mu(this,e,Cl,l,S,x);g&&t.push(g)}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let S=f,x=y-1;S<x;S+=u){let g=Mu(this,e,Cl,l,S,S+1);g&&t.push(g)}if(this.isLineLoop){let S=Mu(this,e,Cl,l,y-1,f);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Hu.fromBufferAttribute(a,s),Vu.fromBufferAttribute(a,r),t.distanceSqToSegment(Hu,Vu,kd,S0)>n)return;kd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kd);if(!(l<e.near||l>e.far))return{distance:l,point:S0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var w0=new O,E0=new O,Ss=class extends Gu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)w0.fromBufferAttribute(t,s),E0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+w0.distanceTo(E0);e.setAttribute("lineDistance",new Gn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wu=class extends lr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new Wn,Yd=new Na,bu=new ia,Su=new O,ra=class extends ls{constructor(e=new In,t=new Wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bu.copy(n.boundingSphere),bu.applyMatrix4(s),bu.radius+=r,e.ray.intersectsSphere(bu)===!1)return;T0.copy(s).invert(),Yd.copy(e.ray).applyMatrix4(T0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=n.index,m=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=p,S=f;y<S;y++){let x=u.getX(y);Su.fromBufferAttribute(m,x),A0(Su,x,l,s,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let y=p,S=f;y<S;y++)Su.fromBufferAttribute(m,y),A0(Su,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function A0(i,e,t,n,s,r,a){let o=Yd.distanceSqToPoint(i);if(o<t){let l=new O;Yd.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Hi=class extends ls{constructor(){super(),this.isGroup=!0,this.type="Group"}},ql=class extends Si{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:bs,this.magFilter=r!==void 0?r:bs,this.generateMipmaps=!1;let h=this;function m(){h.needsUpdate=!0,e.requestVideoFrameCallback(m)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(m)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Xl=class extends Si{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zl=class extends Si{constructor(e,t,n,s,r,a,o,l,u,h=Ia){if(h!==Ia&&h!==Fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ia&&(n=ca),n===void 0&&h===Fa&&(n=Ga),super(null,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$i,this.minFilter=l!==void 0?l:$i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ws=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Be:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],a=[],o=new O,l=new Wn;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new O)}r[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),m<=u&&(u=m,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(pn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends ws{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=u-this.aY;l=p*h-f*m+this.aX,u=p*m+f*h+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qu=class extends Oo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mp(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,h,m){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var wu=new O,Hd=new Mp,Vd=new Mp,Gd=new Mp,Xu=class extends ws{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),u=wu);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);S<1e-4&&(S=1),y<1e-4&&(y=S),x<1e-4&&(x=S),Hd.initNonuniformCatmullRom(u.x,m.x,p.x,h.x,y,S,x),Vd.initNonuniformCatmullRom(u.y,m.y,p.y,h.y,y,S,x),Gd.initNonuniformCatmullRom(u.z,m.z,p.z,h.z,y,S,x)}else this.curveType==="catmullrom"&&(Hd.initCatmullRom(u.x,m.x,p.x,h.x,this.tension),Vd.initCatmullRom(u.y,m.y,p.y,h.y,this.tension),Gd.initCatmullRom(u.z,m.z,p.z,h.z,this.tension));return n.set(Hd.calc(l),Vd.calc(l),Gd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function mx(i,e){let t=1-i;return t*t*e}function gx(i,e){return 2*(1-i)*i*e}function vx(i,e){return i*i*e}function Pl(i,e,t,n){return mx(i,e)+gx(i,t)+vx(i,n)}function xx(i,e){let t=1-i;return t*t*t*e}function _x(i,e){let t=1-i;return 3*t*t*i*e}function yx(i,e){return 3*(1-i)*i*i*e}function Mx(i,e){return i*i*i*e}function Il(i,e,t,n,s){return xx(i,e)+_x(i,t)+yx(i,n)+Mx(i,s)}var Yl=class extends ws{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Il(e,s.x,r.x,a.x,o.x),Il(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zu=class extends ws{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Il(e,s.x,r.x,a.x,o.x),Il(e,s.y,r.y,a.y,o.y),Il(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends ws{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yu=class extends ws{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends ws{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pl(e,s.x,r.x,a.x),Pl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ku=class extends ws{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pl(e,s.x,r.x,a.x),Pl(e,s.y,r.y,a.y),Pl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ws{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(R0(o,l.x,u.x,h.x,m.x),R0(o,l.y,u.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},Kd=Object.freeze({__proto__:null,ArcCurve:qu,CatmullRomCurve3:Xu,CubicBezierCurve:Yl,CubicBezierCurve3:Zu,EllipseCurve:Oo,LineCurve:Kl,LineCurve3:Yu,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Ku,SplineCurve:$l}),Ju=class extends ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kd[s.type]().fromJSON(s))}return this}},Ql=class extends Ju{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kl(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jl(this.currentPoint.clone(),new Be(e,t),new Be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yl(this.currentPoint.clone(),new Be(e,t),new Be(n,s),new Be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $l(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new Oo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=u.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var jl=class i extends In{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],p=[],f=[],y=0,S=[],x=n/2,g=0;F(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Gn(m,3)),this.setAttribute("normal",new Gn(p,3)),this.setAttribute("uv",new Gn(f,2));function F(){let E=new O,D=new O,L=0,N=(t-e)/n;for(let H=0;H<=r;H++){let T=[],w=H/r,P=w*(t-e)+e;for(let ae=0;ae<=s;ae++){let Y=ae/s,ie=Y*l+o,ge=Math.sin(ie),ee=Math.cos(ie);D.x=P*ge,D.y=-w*n+x,D.z=P*ee,m.push(D.x,D.y,D.z),E.set(ge,N,ee).normalize(),p.push(E.x,E.y,E.z),f.push(Y,1-w),T.push(y++)}S.push(T)}for(let H=0;H<s;H++)for(let T=0;T<r;T++){let w=S[T][H],P=S[T+1][H],ae=S[T+1][H+1],Y=S[T][H+1];(e>0||T!==0)&&(h.push(w,P,Y),L+=3),(t>0||T!==r-1)&&(h.push(P,ae,Y),L+=3)}u.addGroup(g,L,0),g+=L}function R(E){let D=y,L=new Be,N=new O,H=0,T=E===!0?e:t,w=E===!0?1:-1;for(let ae=1;ae<=s;ae++)m.push(0,x*w,0),p.push(0,w,0),f.push(.5,.5),y++;let P=y;for(let ae=0;ae<=s;ae++){let ie=ae/s*l+o,ge=Math.cos(ie),ee=Math.sin(ie);N.x=T*ee,N.y=x*w,N.z=T*ge,m.push(N.x,N.y,N.z),p.push(0,w,0),L.x=ge*.5+.5,L.y=ee*.5*w+.5,f.push(L.x,L.y),y++}for(let ae=0;ae<s;ae++){let Y=D+ae,ie=P+ae;E===!0?h.push(ie,ie+1,Y):h.push(ie+1,ie,Y),H+=3}u.addGroup(g,H,E===!0?1:2),g+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ko=class extends Ql{constructor(e){super(e),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ql().fromJSON(s))}return this}},bx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u,h,m,p,f;if(n&&(r=Ax(i,e,r,t)),i.length>80*t){o=u=i[0],l=h=i[1];for(let y=t;y<s;y+=t)m=i[y],p=i[y+1],m<o&&(o=m),p<l&&(l=p),m>u&&(u=m),p>h&&(h=p);f=Math.max(u-o,h-l),f=f!==0?32767/f:0}return ec(r,a,t,o,l,f,0),a}};function Mg(i,e,t,n,s){let r,a;if(s===zx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=C0(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=C0(r,i[r],i[r+1],a);return a&&rf(a,a.next)&&(nc(a),a=a.next),a}function za(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rf(t,t.next)||ni(t.prev,t,t.next)===0)){if(nc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ec(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lx(i,n,s,r);let o=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?wx(i,n,s,r):Sx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(u.i/t|0),nc(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=Ex(za(i),e,t),ec(i,e,t,n,s,r,2)):a===2&&Tx(i,e,t,n,s,r):ec(za(i),e,t,n,s,r,1);break}}}function Sx(i){let e=i.prev,t=i,n=i.next;if(ni(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<u?o:u:l<u?l:u,p=s>r?s>a?s:a:r>a?r:a,f=o>l?o>u?o:u:l>u?l:u,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=p&&y.y>=m&&y.y<=f&&Io(s,o,r,l,a,u,y.x,y.y)&&ni(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function wx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(ni(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,h=s.y,m=r.y,p=a.y,f=o<l?o<u?o:u:l<u?l:u,y=h<m?h<p?h:p:m<p?m:p,S=o>l?o>u?o:u:l>u?l:u,x=h>m?h>p?h:p:m>p?m:p,g=Jd(f,y,e,t,n),F=Jd(S,x,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=g&&E&&E.z<=F;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&Io(o,h,l,m,u,p,R.x,R.y)&&ni(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&Io(o,h,l,m,u,p,E.x,E.y)&&ni(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=g;){if(R.x>=f&&R.x<=S&&R.y>=y&&R.y<=x&&R!==s&&R!==a&&Io(o,h,l,m,u,p,R.x,R.y)&&ni(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=F;){if(E.x>=f&&E.x<=S&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&Io(o,h,l,m,u,p,E.x,E.y)&&ni(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ex(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!rf(s,r)&&bg(s,n,n.next,r)&&tc(s,r)&&tc(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),nc(n),nc(n.next),n=i=r),n=n.next}while(n!==i);return za(n)}function Tx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ux(a,o)){let l=Sg(a,o);a=za(a,a.next),l=za(l,l.next),ec(a,e,t,n,s,r,0),ec(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ax(i,e,t,n){let s=[],r,a,o,l,u;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=Mg(i,o,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Fx(u));for(s.sort(Rx),r=0;r<s.length;r++)t=Cx(s[r],t);return t}function Rx(i,e){return i.x-e.x}function Cx(i,e){let t=Px(i,e);if(!t)return e;let n=Sg(t,i);return za(n,n.next),za(t,t.next)}function Px(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,u=s.y,h=1/0,m;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Io(a<u?r:n,a,l,u,a<u?n:r,a,t.x,t.y)&&(m=Math.abs(a-t.y)/(r-t.x),tc(t,i)&&(m<h||m===h&&(t.x>s.x||t.x===s.x&&Ix(s,t)))&&(s=t,h=m)),t=t.next;while(t!==o);return s}function Ix(i,e){return ni(i.prev,i,e.prev)<0&&ni(e.next,i,i.next)<0}function Lx(i,e,t,n){let s=i;do s.z===0&&(s.z=Jd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dx(s)}function Dx(i){let e,t,n,s,r,a,o,l,u=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<u&&(o++,n=n.nextZ,!!n);e++);for(l=u;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,u*=2}while(a>1);return i}function Jd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Io(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ux(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nx(i,e)&&(tc(i,e)&&tc(e,i)&&Bx(i,e)&&(ni(i.prev,i,e.prev)||ni(i,e.prev,e))||rf(i,e)&&ni(i.prev,i,i.next)>0&&ni(e.prev,e,e.next)>0)}function ni(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rf(i,e){return i.x===e.x&&i.y===e.y}function bg(i,e,t,n){let s=Tu(ni(i,e,t)),r=Tu(ni(i,e,n)),a=Tu(ni(t,n,i)),o=Tu(ni(t,n,e));return!!(s!==r&&a!==o||s===0&&Eu(i,t,e)||r===0&&Eu(i,n,e)||a===0&&Eu(t,i,n)||o===0&&Eu(t,e,n))}function Eu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tu(i){return i>0?1:i<0?-1:0}function Nx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tc(i,e){return ni(i.prev,i,i.next)<0?ni(i,e,i.next)>=0&&ni(i,i.prev,e)>=0:ni(i,e,i.prev)<0||ni(i,i.next,e)<0}function Bx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sg(i,e){let t=new $d(i.i,i.x,i.y),n=new $d(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function C0(i,e,t,n){let s=new $d(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $d(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Do=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];P0(e),I0(n,e);let a=e.length;t.forEach(P0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,I0(n,t[l]);let o=bx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function P0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function I0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ic=class i extends In{constructor(e=new ko([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Gn(s,3)),this.setAttribute("uv",new Gn(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,F=t.UVGenerator!==void 0?t.UVGenerator:Ox,R,E=!1,D,L,N,H;g&&(R=g.getSpacedPoints(h),E=!0,p=!1,D=g.computeFrenetFrames(h,!1),L=new O,N=new O,H=new O),p||(x=0,f=0,y=0,S=0);let T=o.extractPoints(u),w=T.shape,P=T.holes;if(!Do.isClockWise(w)){w=w.reverse();for(let Se=0,Oe=P.length;Se<Oe;Se++){let I=P[Se];Do.isClockWise(I)&&(P[Se]=I.reverse())}}let Y=Do.triangulateShape(w,P),ie=w;for(let Se=0,Oe=P.length;Se<Oe;Se++){let I=P[Se];w=w.concat(I)}function ge(Se,Oe,I){return Oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(Oe,I)}let ee=w.length,oe=Y.length;function le(Se,Oe,I){let St,ke,ct,Ae=Se.x-Oe.x,vt=Se.y-Oe.y,He=I.x-Se.x,C=I.y-Se.y,M=Ae*Ae+vt*vt,J=Ae*C-vt*He;if(Math.abs(J)>Number.EPSILON){let he=Math.sqrt(M),we=Math.sqrt(He*He+C*C),ve=Oe.x-vt/he,rt=Oe.y+Ae/he,Ve=I.x-C/we,ot=I.y+He/we,sn=((Ve-ve)*C-(ot-rt)*He)/(Ae*C-vt*He);St=ve+Ae*sn-Se.x,ke=rt+vt*sn-Se.y;let Ne=St*St+ke*ke;if(Ne<=2)return new Be(St,ke);ct=Math.sqrt(Ne/2)}else{let he=!1;Ae>Number.EPSILON?He>Number.EPSILON&&(he=!0):Ae<-Number.EPSILON?He<-Number.EPSILON&&(he=!0):Math.sign(vt)===Math.sign(C)&&(he=!0),he?(St=-vt,ke=Ae,ct=Math.sqrt(M)):(St=Ae,ke=vt,ct=Math.sqrt(M/2))}return new Be(St/ct,ke/ct)}let Le=[];for(let Se=0,Oe=ie.length,I=Oe-1,St=Se+1;Se<Oe;Se++,I++,St++)I===Oe&&(I=0),St===Oe&&(St=0),Le[Se]=le(ie[Se],ie[I],ie[St]);let ze=[],Qe,zt=Le.concat();for(let Se=0,Oe=P.length;Se<Oe;Se++){let I=P[Se];Qe=[];for(let St=0,ke=I.length,ct=ke-1,Ae=St+1;St<ke;St++,ct++,Ae++)ct===ke&&(ct=0),Ae===ke&&(Ae=0),Qe[St]=le(I[St],I[ct],I[Ae]);ze.push(Qe),zt=zt.concat(Qe)}for(let Se=0;Se<x;Se++){let Oe=Se/x,I=f*Math.cos(Oe*Math.PI/2),St=y*Math.sin(Oe*Math.PI/2)+S;for(let ke=0,ct=ie.length;ke<ct;ke++){let Ae=ge(ie[ke],Le[ke],St);Te(Ae.x,Ae.y,-I)}for(let ke=0,ct=P.length;ke<ct;ke++){let Ae=P[ke];Qe=ze[ke];for(let vt=0,He=Ae.length;vt<He;vt++){let C=ge(Ae[vt],Qe[vt],St);Te(C.x,C.y,-I)}}}let mn=y+S;for(let Se=0;Se<ee;Se++){let Oe=p?ge(w[Se],zt[Se],mn):w[Se];E?(N.copy(D.normals[0]).multiplyScalar(Oe.x),L.copy(D.binormals[0]).multiplyScalar(Oe.y),H.copy(R[0]).add(N).add(L),Te(H.x,H.y,H.z)):Te(Oe.x,Oe.y,0)}for(let Se=1;Se<=h;Se++)for(let Oe=0;Oe<ee;Oe++){let I=p?ge(w[Oe],zt[Oe],mn):w[Oe];E?(N.copy(D.normals[Se]).multiplyScalar(I.x),L.copy(D.binormals[Se]).multiplyScalar(I.y),H.copy(R[Se]).add(N).add(L),Te(H.x,H.y,H.z)):Te(I.x,I.y,m/h*Se)}for(let Se=x-1;Se>=0;Se--){let Oe=Se/x,I=f*Math.cos(Oe*Math.PI/2),St=y*Math.sin(Oe*Math.PI/2)+S;for(let ke=0,ct=ie.length;ke<ct;ke++){let Ae=ge(ie[ke],Le[ke],St);Te(Ae.x,Ae.y,m+I)}for(let ke=0,ct=P.length;ke<ct;ke++){let Ae=P[ke];Qe=ze[ke];for(let vt=0,He=Ae.length;vt<He;vt++){let C=ge(Ae[vt],Qe[vt],St);E?Te(C.x,C.y+R[h-1].y,R[h-1].x+I):Te(C.x,C.y,m+I)}}}de(),Ue();function de(){let Se=s.length/3;if(p){let Oe=0,I=ee*Oe;for(let St=0;St<oe;St++){let ke=Y[St];ft(ke[2]+I,ke[1]+I,ke[0]+I)}Oe=h+x*2,I=ee*Oe;for(let St=0;St<oe;St++){let ke=Y[St];ft(ke[0]+I,ke[1]+I,ke[2]+I)}}else{for(let Oe=0;Oe<oe;Oe++){let I=Y[Oe];ft(I[2],I[1],I[0])}for(let Oe=0;Oe<oe;Oe++){let I=Y[Oe];ft(I[0]+ee*h,I[1]+ee*h,I[2]+ee*h)}}n.addGroup(Se,s.length/3-Se,0)}function Ue(){let Se=s.length/3,Oe=0;gt(ie,Oe),Oe+=ie.length;for(let I=0,St=P.length;I<St;I++){let ke=P[I];gt(ke,Oe),Oe+=ke.length}n.addGroup(Se,s.length/3-Se,1)}function gt(Se,Oe){let I=Se.length;for(;--I>=0;){let St=I,ke=I-1;ke<0&&(ke=Se.length-1);for(let ct=0,Ae=h+x*2;ct<Ae;ct++){let vt=ee*ct,He=ee*(ct+1),C=Oe+St+vt,M=Oe+ke+vt,J=Oe+ke+He,he=Oe+St+He;Ot(C,M,J,he)}}}function Te(Se,Oe,I){l.push(Se),l.push(Oe),l.push(I)}function ft(Se,Oe,I){Lt(Se),Lt(Oe),Lt(I);let St=s.length/3,ke=F.generateTopUV(n,s,St-3,St-2,St-1);kt(ke[0]),kt(ke[1]),kt(ke[2])}function Ot(Se,Oe,I,St){Lt(Se),Lt(Oe),Lt(St),Lt(Oe),Lt(I),Lt(St);let ke=s.length/3,ct=F.generateSideWallUV(n,s,ke-6,ke-3,ke-2,ke-1);kt(ct[0]),kt(ct[1]),kt(ct[3]),kt(ct[1]),kt(ct[2]),kt(ct[3])}function Lt(Se){s.push(l[Se*3+0]),s.push(l[Se*3+1]),s.push(l[Se*3+2])}function kt(Se){r.push(Se.x),r.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kd[s.type]().fromJSON(s)),new i(n,e.options)}},Ox={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],h=e[s*3+1];return[new Be(r,a),new Be(o,l),new Be(u,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],h=e[n*3+1],m=e[n*3+2],p=e[s*3],f=e[s*3+1],y=e[s*3+2],S=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new Be(a,1-l),new Be(u,1-m),new Be(p,1-y),new Be(S,1-g)]:[new Be(o,1-l),new Be(h,1-m),new Be(f,1-y),new Be(x,1-g)]}};function kx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vi=class i extends In{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,m=e/o,p=t/l,f=[],y=[],S=[],x=[];for(let g=0;g<h;g++){let F=g*p-a;for(let R=0;R<u;R++){let E=R*m-r;y.push(E,-F,0),S.push(0,0,1),x.push(R/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let F=0;F<o;F++){let R=F+u*g,E=F+u*(g+1),D=F+1+u*(g+1),L=F+1+u*g;f.push(R,E,L),f.push(E,D,L)}this.setIndex(f),this.setAttribute("position",new Gn(y,3)),this.setAttribute("normal",new Gn(S,3)),this.setAttribute("uv",new Gn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sc=class i extends In{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],m=new O,p=new O,f=[],y=[],S=[],x=[];for(let g=0;g<=n;g++){let F=[],R=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){let L=D/t;m.x=-e*Math.cos(s+L*r)*Math.sin(a+R*o),m.y=e*Math.cos(a+R*o),m.z=e*Math.sin(s+L*r)*Math.sin(a+R*o),y.push(m.x,m.y,m.z),p.copy(m).normalize(),S.push(p.x,p.y,p.z),x.push(L+E,1-R),F.push(u++)}h.push(F)}for(let g=0;g<n;g++)for(let F=0;F<t;F++){let R=h[g][F+1],E=h[g][F],D=h[g+1][F],L=h[g+1][F+1];(g!==0||a>0)&&f.push(R,E,L),(g!==n-1||l<Math.PI)&&f.push(E,D,L)}this.setIndex(f),this.setAttribute("position",new Gn(y,3)),this.setAttribute("normal",new Gn(S,3)),this.setAttribute("uv",new Gn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rc=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $u=class extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qu=class extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Au(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oa=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends Oa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qd:r=e,o=2*t-n;break;case Xd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:a=e,l=2*n-t;break;case Xd:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),S=y*y,x=S*y,g=-p*x+2*p*S-p*y,F=(1+p)*x+(-1.5-2*p)*S+(-.5+p)*y+1,R=(-1-f)*x+(1.5+f)*S+.5*y,E=f*x-f*S;for(let D=0;D!==o;++D)r[D]=g*a[h+D]+F*a[u+D]+R*a[l+D]+E*a[m+D];return r}},eh=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*m+a[l+p]*h;return r}},th=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ds=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Au(t,this.TimeBufferType),this.values=Au(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Au(e.times,Array),values:Au(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ll:t=this.InterpolantFactoryMethodDiscrete;break;case Lu:t=this.InterpolantFactoryMethodLinear;break;case Ru:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return Lu;case this.InterpolantFactoryMethodSmooth:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Hx(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ru,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let y=0;y!==n;++y){let S=t[m+y];if(S!==t[p+y]||S!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ds.prototype.TimeBufferType=Float32Array;Ds.prototype.ValueBufferType=Float32Array;Ds.prototype.DefaultInterpolation=Lu;var aa=class extends Ds{constructor(e,t,n){super(e,t,n)}};aa.prototype.ValueTypeName="bool";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=Ll;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Ds{};nh.prototype.ValueTypeName="color";var ih=class extends Ds{};ih.prototype.ValueTypeName="number";var sh=class extends Oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)ii.slerpFlat(r,0,a,u-o,a,u,l);return r}},ac=class extends Ds{InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};ac.prototype.ValueTypeName="quaternion";ac.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Ds{constructor(e,t,n){super(e,t,n)}};oa.prototype.ValueTypeName="string";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=Ll;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Ds{};rh.prototype.ValueTypeName="vector";var Qd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return u.push(h,m),this},this.removeHandler=function(h){let m=u.indexOf(h);return m!==-1&&u.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=u.length;m<p;m+=2){let f=u[m],y=u[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},wg=new ah,Ho=class{constructor(e){this.manager=e!==void 0?e:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var oh=class extends Ho{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qd.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Uo("img");function l(){h(),Qd.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(m){h(),s&&s(m),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var oc=class extends Ho{constructor(e){super(e)}load(e,t,n,s){let r=new Si,a=new oh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Vo=class extends Ol{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lh=class extends Ji{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ka=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=L0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=L0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function L0(){return performance.now()}var bp="\\[\\]\\.:\\/",Vx=new RegExp("["+bp+"]","g"),Sp="[^"+bp+"]",Gx="[^"+bp.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",Sp),qx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sp),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sp),Yx=new RegExp("^"+Wx+qx+Xx+Zx+"$"),Kx=["material","materials","bones","map"],jd=class{constructor(e,t,n){let s=n||Jn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jn.Composite=jd;Jn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jn.prototype.GetterByBindingType=[Jn.prototype._getValue_direct,Jn.prototype._getValue_array,Jn.prototype._getValue_arrayElement,Jn.prototype._getValue_toArray];Jn.prototype.SetterByBindingTypeAndVersioning=[[Jn.prototype._setValue_direct,Jn.prototype._setValue_direct_setNeedsUpdate,Jn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_array,Jn.prototype._setValue_array_setNeedsUpdate,Jn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_arrayElement,Jn.prototype._setValue_arrayElement_setNeedsUpdate,Jn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jn.prototype._setValue_fromArray,Jn.prototype._setValue_fromArray_setNeedsUpdate,Jn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var D0=new Wn,lc=class{constructor(e,t,n=0,s=1/0){this.ray=new Na(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new No,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return D0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(e,t=!0,n=[]){return ep(e,this,n,t),n.sort(F0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ep(e[s],this,n,t);return n.sort(F0),n}};function F0(i,e){return i.distance-e.distance}function ep(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ep(r[a],e,t,!0)}}function wp(i,e,t,n){let s=Jx(n);switch(t){case up:return i*e;case fp:return i*e;case dp:return i*e*2;case pp:return i*e/s.components*s.byteLength;case Ch:return i*e/s.components*s.byteLength;case mp:return i*e*2/s.components*s.byteLength;case Ph:return i*e*2/s.components*s.byteLength;case hp:return i*e*3/s.components*s.byteLength;case ms:return i*e*4/s.components*s.byteLength;case Ih:return i*e*4/s.components*s.byteLength;case hc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dh:case Uh:return Math.max(i,16)*Math.max(e,8)/4;case Lh:case Fh:return Math.max(i,8)*Math.max(e,8)/2;case Nh:case Bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case jh:case ef:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gp:case tf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nf:case sf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case hr:case op:return{byteLength:1,components:1};case Wo:case lp:case Qi:return{byteLength:2,components:1};case Ah:case Rh:return{byteLength:2,components:4};case ca:case Th:case Us:return{byteLength:4,components:1};case cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Yg(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qx(i){let e=new WeakMap;function t(o,l){let u=o.array,h=o.usage,m=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,u){let h=l.array,m=l.updateRanges;if(i.bindBuffer(u,o),m.length===0)i.bufferSubData(u,0,h);else{m.sort((f,y)=>f.start-y.start);let p=0;for(let f=1;f<m.length;f++){let y=m[p],S=m[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++p,m[p]=S)}m.length=p+1;for(let f=0,y=m.length;f<y;f++){let S=m[f];i.bufferSubData(u,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var jx=`#ifdef USE_ALPHAHASH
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
#endif`,F_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,$_=`struct PhysicalMaterial {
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ln={alphahash_fragment:jx,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:u_,bsdfs:h_,iridescence_fragment:f_,bumpmap_pars_fragment:d_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:v_,color_fragment:x_,color_pars_fragment:__,color_pars_vertex:y_,color_vertex:M_,common:b_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:w_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:R_,colorspace_fragment:C_,colorspace_pars_fragment:P_,envmap_fragment:I_,envmap_common_pars_fragment:L_,envmap_pars_fragment:D_,envmap_pars_vertex:F_,envmap_physical_pars_fragment:q_,envmap_vertex:U_,fog_vertex:N_,fog_pars_vertex:B_,fog_fragment:z_,fog_pars_fragment:O_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:H_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:G_,lights_pars_begin:W_,lights_toon_fragment:X_,lights_toon_pars_fragment:Z_,lights_phong_fragment:Y_,lights_phong_pars_fragment:K_,lights_physical_fragment:J_,lights_physical_pars_fragment:$_,lights_fragment_begin:Q_,lights_fragment_maps:j_,lights_fragment_end:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:ay,map_particle_fragment:oy,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:uy,morphinstance_vertex:hy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:xy,normal_pars_vertex:_y,normal_vertex:yy,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ey,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ry,project_vertex:Cy,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:Uy,shadowmap_vertex:Ny,shadowmask_pars_fragment:By,skinbase_vertex:zy,skinning_pars_vertex:Oy,skinning_vertex:ky,skinnormal_vertex:Hy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Wy,tonemapping_pars_fragment:qy,transmission_fragment:Xy,transmission_pars_fragment:Zy,uv_pars_fragment:Yy,uv_pars_vertex:Ky,uv_vertex:Jy,worldpos_vertex:$y,background_vert:Qy,background_frag:jy,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distanceRGBA_vert:a1,distanceRGBA_frag:o1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:h1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:v1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:b1,meshphysical_frag:S1,meshtoon_vert:w1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},st={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},fr={basic:{uniforms:ji([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:ln.meshbasic_vert,fragmentShader:ln.meshbasic_frag},lambert:{uniforms:ji([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ln.meshlambert_vert,fragmentShader:ln.meshlambert_frag},phong:{uniforms:ji([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ln.meshphong_vert,fragmentShader:ln.meshphong_frag},standard:{uniforms:ji([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ln.meshphysical_vert,fragmentShader:ln.meshphysical_frag},toon:{uniforms:ji([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ln.meshtoon_vert,fragmentShader:ln.meshtoon_frag},matcap:{uniforms:ji([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:ln.meshmatcap_vert,fragmentShader:ln.meshmatcap_frag},points:{uniforms:ji([st.points,st.fog]),vertexShader:ln.points_vert,fragmentShader:ln.points_frag},dashed:{uniforms:ji([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ln.linedashed_vert,fragmentShader:ln.linedashed_frag},depth:{uniforms:ji([st.common,st.displacementmap]),vertexShader:ln.depth_vert,fragmentShader:ln.depth_frag},normal:{uniforms:ji([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:ln.meshnormal_vert,fragmentShader:ln.meshnormal_frag},sprite:{uniforms:ji([st.sprite,st.fog]),vertexShader:ln.sprite_vert,fragmentShader:ln.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ln.background_vert,fragmentShader:ln.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:ln.backgroundCube_vert,fragmentShader:ln.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ln.cube_vert,fragmentShader:ln.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ln.equirect_vert,fragmentShader:ln.equirect_frag},distanceRGBA:{uniforms:ji([st.common,st.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ln.distanceRGBA_vert,fragmentShader:ln.distanceRGBA_frag},shadow:{uniforms:ji([st.lights,st.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ln.shadow_vert,fragmentShader:ln.shadow_frag}};fr.physical={uniforms:ji([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:ln.meshphysical_vert,fragmentShader:ln.meshphysical_frag};var af={r:0,b:0,g:0},Xa=new Ls,L1=new Wn;function D1(i,e,t,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,u,h,m=null,p=0,f=null;function y(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function S(R){let E=!1,D=y(R);D===null?g(o,l):D&&D.isColor&&(g(D,1),E=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,E){let D=y(E);D&&(D.isCubeTexture||D.mapping===cc)?(h===void 0&&(h=new _n(new sa(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:qa(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,N,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xa.copy(E.backgroundRotation),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Xa)),h.material.toneMapped=xn.getTransfer(D.colorSpace)!==Nn,(m!==D||p!==D.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=D,p=D.version,f=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(u===void 0&&(u=new _n(new Vi(2,2),new Yt({name:"BackgroundMaterial",uniforms:qa(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=D,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=xn.getTransfer(D.colorSpace)!==Nn,D.matrixAutoUpdate===!0&&D.updateMatrix(),u.material.uniforms.uvTransform.value.copy(D.matrix),(m!==D||p!==D.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,m=D,p=D.version,f=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null))}function g(R,E){R.getRGB(af,yp(i)),n.buffers.color.setClear(af.r,af.g,af.b,E,a)}function F(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),l=E,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(o,l)},render:S,addToRenderList:x,dispose:F}}function F1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(w,P,ae,Y,ie){let ge=!1,ee=m(Y,ae,P);r!==ee&&(r=ee,u(r.object)),ge=f(w,Y,ae,ie),ge&&y(w,Y,ae,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ge||a)&&(a=!1,E(w,P,ae,Y),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return i.createVertexArray()}function u(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function m(w,P,ae){let Y=ae.wireframe===!0,ie=n[w.id];ie===void 0&&(ie={},n[w.id]=ie);let ge=ie[P.id];ge===void 0&&(ge={},ie[P.id]=ge);let ee=ge[Y];return ee===void 0&&(ee=p(l()),ge[Y]=ee),ee}function p(w){let P=[],ae=[],Y=[];for(let ie=0;ie<t;ie++)P[ie]=0,ae[ie]=0,Y[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:ae,attributeDivisors:Y,object:w,attributes:{},index:null}}function f(w,P,ae,Y){let ie=r.attributes,ge=P.attributes,ee=0,oe=ae.getAttributes();for(let le in oe)if(oe[le].location>=0){let ze=ie[le],Qe=ge[le];if(Qe===void 0&&(le==="instanceMatrix"&&w.instanceMatrix&&(Qe=w.instanceMatrix),le==="instanceColor"&&w.instanceColor&&(Qe=w.instanceColor)),ze===void 0||ze.attribute!==Qe||Qe&&ze.data!==Qe.data)return!0;ee++}return r.attributesNum!==ee||r.index!==Y}function y(w,P,ae,Y){let ie={},ge=P.attributes,ee=0,oe=ae.getAttributes();for(let le in oe)if(oe[le].location>=0){let ze=ge[le];ze===void 0&&(le==="instanceMatrix"&&w.instanceMatrix&&(ze=w.instanceMatrix),le==="instanceColor"&&w.instanceColor&&(ze=w.instanceColor));let Qe={};Qe.attribute=ze,ze&&ze.data&&(Qe.data=ze.data),ie[le]=Qe,ee++}r.attributes=ie,r.attributesNum=ee,r.index=Y}function S(){let w=r.newAttributes;for(let P=0,ae=w.length;P<ae;P++)w[P]=0}function x(w){g(w,0)}function g(w,P){let ae=r.newAttributes,Y=r.enabledAttributes,ie=r.attributeDivisors;ae[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),ie[w]!==P&&(i.vertexAttribDivisor(w,P),ie[w]=P)}function F(){let w=r.newAttributes,P=r.enabledAttributes;for(let ae=0,Y=P.length;ae<Y;ae++)P[ae]!==w[ae]&&(i.disableVertexAttribArray(ae),P[ae]=0)}function R(w,P,ae,Y,ie,ge,ee){ee===!0?i.vertexAttribIPointer(w,P,ae,ie,ge):i.vertexAttribPointer(w,P,ae,Y,ie,ge)}function E(w,P,ae,Y){S();let ie=Y.attributes,ge=ae.getAttributes(),ee=P.defaultAttributeValues;for(let oe in ge){let le=ge[oe];if(le.location>=0){let Le=ie[oe];if(Le===void 0&&(oe==="instanceMatrix"&&w.instanceMatrix&&(Le=w.instanceMatrix),oe==="instanceColor"&&w.instanceColor&&(Le=w.instanceColor)),Le!==void 0){let ze=Le.normalized,Qe=Le.itemSize,zt=e.get(Le);if(zt===void 0)continue;let mn=zt.buffer,de=zt.type,Ue=zt.bytesPerElement,gt=de===i.INT||de===i.UNSIGNED_INT||Le.gpuType===Th;if(Le.isInterleavedBufferAttribute){let Te=Le.data,ft=Te.stride,Ot=Le.offset;if(Te.isInstancedInterleavedBuffer){for(let Lt=0;Lt<le.locationSize;Lt++)g(le.location+Lt,Te.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Lt=0;Lt<le.locationSize;Lt++)x(le.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,mn);for(let Lt=0;Lt<le.locationSize;Lt++)R(le.location+Lt,Qe/le.locationSize,de,ze,ft*Ue,(Ot+Qe/le.locationSize*Lt)*Ue,gt)}else{if(Le.isInstancedBufferAttribute){for(let Te=0;Te<le.locationSize;Te++)g(le.location+Te,Le.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Te=0;Te<le.locationSize;Te++)x(le.location+Te);i.bindBuffer(i.ARRAY_BUFFER,mn);for(let Te=0;Te<le.locationSize;Te++)R(le.location+Te,Qe/le.locationSize,de,ze,Qe*Ue,Qe/le.locationSize*Te*Ue,gt)}}else if(ee!==void 0){let ze=ee[oe];if(ze!==void 0)switch(ze.length){case 2:i.vertexAttrib2fv(le.location,ze);break;case 3:i.vertexAttrib3fv(le.location,ze);break;case 4:i.vertexAttrib4fv(le.location,ze);break;default:i.vertexAttrib1fv(le.location,ze)}}}}F()}function D(){H();for(let w in n){let P=n[w];for(let ae in P){let Y=P[ae];for(let ie in Y)h(Y[ie].object),delete Y[ie];delete P[ae]}delete n[w]}}function L(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let ae in P){let Y=P[ae];for(let ie in Y)h(Y[ie].object),delete Y[ie];delete P[ae]}delete n[w.id]}function N(w){for(let P in n){let ae=n[P];if(ae[w.id]===void 0)continue;let Y=ae[w.id];for(let ie in Y)h(Y[ie].object),delete Y[ie];delete ae[w.id]}}function H(){T(),a=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:T,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:S,enableAttribute:x,disableUnusedAttributes:F}}function U1(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,m){m!==0&&(i.drawArraysInstanced(n,u,h,m),t.update(h,n,m))}function o(u,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,m);let f=0;for(let y=0;y<m;y++)f+=h[y];t.update(f,n,1)}function l(u,h,m,p){if(m===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u.length;y++)a(u[y],h[y],p[y]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,p,0,m);let y=0;for(let S=0;S<m;S++)y+=h[S]*p[S];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==ms&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let H=N===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==hr&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Us&&!H)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let m=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),F=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:F,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:D,maxSamples:L}}function B1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Is,o=new nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,f){let y=m.clippingPlanes,S=m.clipIntersection,x=m.clipShadows,g=i.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{let F=r?0:n,R=F*4,E=g.clippingState||null;l.value=E,E=h(y,p,R,f);for(let D=0;D!==R;++D)E[D]=t[D];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=F}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,p,f,y){let S=m!==null?m.length:0,x=null;if(S!==0){if(x=l.value,y!==!0||x===null){let g=f+S*4,F=p.matrixWorldInverse;o.getNormalMatrix(F),(x===null||x.length<g)&&(x=new Float32Array(g));for(let R=0,E=f;R!==S;++R,E+=4)a.copy(m[R]).applyMatrix4(F,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}function z1(i){let e=new WeakMap;function t(a,o){return o===Sh?a.mapping=Ha:o===wh&&(a.mapping=Va),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sh||o===wh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Ou(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xo=4,Eg=[.125,.215,.35,.446,.526,.582],Ka=20,Ep=new Vo,Tg=new Bt,Tp=null,Ap=0,Rp=0,Cp=!1,Ya=(1+Math.sqrt(5))/2,qo=1/Ya,Ag=[new O(-Ya,qo,0),new O(Ya,qo,0),new O(-qo,0,Ya),new O(qo,0,Ya),new O(0,Ya,-qo),new O(0,Ya,qo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],cf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tp,Ap,Rp),this._renderer.xr.enabled=Cp,e.scissorTest=!1,of(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ha||e.mapping===Va?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bs,minFilter:bs,generateMipmaps:!1,type:Qi,format:ms,colorSpace:Ua,depthBuffer:!1},s=Rg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O1(r)),this._blurMaterial=k1(r,e,t)}return s}_compileMaterial(e){let t=new _n(this._lodPlanes[0],e);this._renderer.compile(t,Ep)}_sceneToCubeUV(e,t,n,s){let o=new Ji(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(Tg),h.toneMapping=Cr,h.autoClear=!1;let f=new cr({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),y=new _n(new sa,f),S=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,S=!0):(f.color.copy(Tg),S=!0);for(let g=0;g<6;g++){let F=g%3;F===0?(o.up.set(0,l[g],0),o.lookAt(u[g],0,0)):F===1?(o.up.set(0,0,l[g]),o.lookAt(0,u[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,u[g]));let R=this._cubeSize;of(s,F*R,g>2?R:0,R,R),h.setRenderTarget(s),S&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ha||e.mapping===Va;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _n(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;of(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ep)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ag[(s-r-1)%Ag.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new _n(this._lodPlanes[s],u),p=u.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ka-1),S=r/y,x=isFinite(r)?1+Math.floor(h*S):Ka;x>Ka&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ka}`);let g=[],F=0;for(let N=0;N<Ka;++N){let H=N/S,T=Math.exp(-H*H/2);g.push(T),N===0?F+=T:N<x&&(F+=2*T)}for(let N=0;N<g.length;N++)g[N]=g[N]/F;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:R}=this;p.dTheta.value=y,p.mipInt.value=R-n;let E=this._sizeLods[s],D=3*E*(s>R-Xo?s-R+Xo:0),L=4*(this._cubeSize-E);of(t,D,L,3*E,2*E),l.setRenderTarget(t),l.render(m,Ep)}};function O1(i){let e=[],t=[],n=[],s=i,r=i-Xo+1+Eg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Xo?l=Eg[a-i+Xo-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),h=-u,m=1+u,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,y=6,S=3,x=2,g=1,F=new Float32Array(S*y*f),R=new Float32Array(x*y*f),E=new Float32Array(g*y*f);for(let L=0;L<f;L++){let N=L%3*2/3-1,H=L>2?0:-1,T=[N,H,0,N+2/3,H,0,N+2/3,H+1,0,N,H,0,N+2/3,H+1,0,N,H+1,0];F.set(T,S*y*L),R.set(p,x*y*L);let w=[L,L,L,L,L,L];E.set(w,g*y*L)}let D=new In;D.setAttribute("position",new At(F,S)),D.setAttribute("uv",new At(R,x)),D.setAttribute("faceIndex",new At(E,g)),e.push(D),s>Xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rg(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function of(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function k1(i,e,t){let n=new Float32Array(Ka),s=new O(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Op(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Cg(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Op(),fragmentShader:`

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
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Pg(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Js,depthTest:!1,depthWrite:!1})}function Op(){return`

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
	`}function H1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Sh||l===wh,h=l===Ha||l===Va;if(u||h){let m=e.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new cf(i)),m=u?t.fromEquirectangular(o,m):t.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return u&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new cf(i)),m=u?t.fromEquirectangular(o):t.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,e.set(o,m),o.addEventListener("dispose",r),m.texture):null}}}return o}function s(o){let l=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function V1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,e,t,n){let s={},r=new WeakMap;function a(m){let p=m.target;p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(m,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function u(m){let p=[],f=m.index,y=m.attributes.position,S=0;if(f!==null){let F=f.array;S=f.version;for(let R=0,E=F.length;R<E;R+=3){let D=F[R+0],L=F[R+1],N=F[R+2];p.push(D,L,L,N,N,D)}}else if(y!==void 0){let F=y.array;S=y.version;for(let R=0,E=F.length/3-1;R<E;R+=3){let D=R+0,L=R+1,N=R+2;p.push(D,L,L,N,N,D)}}else return;let x=new(_p(p)?zl:Bl)(p,1);x.version=S;let g=r.get(m);g&&e.remove(g),r.set(m,x)}function h(m){let p=r.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&u(m)}else u(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function W1(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,p*a,y),t.update(f,n,y))}function h(p,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,y);let x=0;for(let g=0;g<y;g++)x+=f[g];t.update(x,n,1)}function m(p,f,y,S){if(y===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)u(p[g]/a,f[g],S[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,S,0,y);let g=0;for(let F=0;F<y;F++)g+=f[F]*S[F];t.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function q1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X1(i,e,t){let n=new WeakMap,s=new On;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let T=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],F=o.morphAttributes.color||[],R=0;f===!0&&(R=1),y===!0&&(R=2),S===!0&&(R=3);let E=o.attributes.position.count*R,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let L=new Float32Array(E*D*4*m),N=new Nl(L,E,D,m);N.type=Us,N.needsUpdate=!0;let H=R*4;for(let w=0;w<m;w++){let P=x[w],ae=g[w],Y=F[w],ie=E*D*4*w;for(let ge=0;ge<P.count;ge++){let ee=ge*H;f===!0&&(s.fromBufferAttribute(P,ge),L[ie+ee+0]=s.x,L[ie+ee+1]=s.y,L[ie+ee+2]=s.z,L[ie+ee+3]=0),y===!0&&(s.fromBufferAttribute(ae,ge),L[ie+ee+4]=s.x,L[ie+ee+5]=s.y,L[ie+ee+6]=s.z,L[ie+ee+7]=0),S===!0&&(s.fromBufferAttribute(Y,ge),L[ie+ee+8]=s.x,L[ie+ee+9]=s.y,L[ie+ee+10]=s.z,L[ie+ee+11]=Y.itemSize===4?s.w:1)}}p={count:m,texture:N,size:new Be(E,D)},n.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<u.length;S++)f+=u[S];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Z1(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,m=e.get(l,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return m}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Kg=new Si,Ig=new Zl(1,1),Jg=new Nl,$g=new Bu,Qg=new kl,Lg=[],Dg=[],Fg=new Float32Array(16),Ug=new Float32Array(9),Ng=new Float32Array(4);function Yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lg[s];if(r===void 0&&(r=new Float32Array(s),Lg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ei(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ti(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hf(i,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2fv(this.addr,e),Ti(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ei(t,e))return;i.uniform3fv(this.addr,e),Ti(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4fv(this.addr,e),Ti(t,e)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ti(t,e)}else{if(Ei(t,n))return;Ng.set(n),i.uniformMatrix2fv(this.addr,!1,Ng),Ti(t,n)}}function j1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ti(t,e)}else{if(Ei(t,n))return;Ug.set(n),i.uniformMatrix3fv(this.addr,!1,Ug),Ti(t,n)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ei(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ti(t,e)}else{if(Ei(t,n))return;Fg.set(n),i.uniformMatrix4fv(this.addr,!1,Fg),Ti(t,n)}}function tM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2iv(this.addr,e),Ti(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;i.uniform3iv(this.addr,e),Ti(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4iv(this.addr,e),Ti(t,e)}}function rM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;i.uniform2uiv(this.addr,e),Ti(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;i.uniform3uiv(this.addr,e),Ti(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;i.uniform4uiv(this.addr,e),Ti(t,e)}}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ig.compareFunction=vp,r=Ig):r=Kg,t.setTexture2D(e||r,s)}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$g,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qg,s)}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jg,s)}function dM(i){switch(i){case 5126:return Y1;case 35664:return K1;case 35665:return J1;case 35666:return $1;case 35674:return Q1;case 35675:return j1;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return aM;case 36295:return oM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return fM}}function pM(i,e){i.uniform1fv(this.addr,e)}function mM(i,e){let t=Yo(e,this.size,2);i.uniform2fv(this.addr,t)}function gM(i,e){let t=Yo(e,this.size,3);i.uniform3fv(this.addr,t)}function vM(i,e){let t=Yo(e,this.size,4);i.uniform4fv(this.addr,t)}function xM(i,e){let t=Yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _M(i,e){let t=Yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yM(i,e){let t=Yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function MM(i,e){i.uniform1iv(this.addr,e)}function bM(i,e){i.uniform2iv(this.addr,e)}function SM(i,e){i.uniform3iv(this.addr,e)}function wM(i,e){i.uniform4iv(this.addr,e)}function EM(i,e){i.uniform1uiv(this.addr,e)}function TM(i,e){i.uniform2uiv(this.addr,e)}function AM(i,e){i.uniform3uiv(this.addr,e)}function RM(i,e){i.uniform4uiv(this.addr,e)}function CM(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ti(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kg,r[a])}function PM(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ti(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$g,r[a])}function IM(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ti(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qg,r[a])}function LM(i,e,t){let n=this.cache,s=e.length,r=hf(t,s);Ei(n,r)||(i.uniform1iv(this.addr,r),Ti(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jg,r[a])}function DM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return vM;case 35674:return xM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return MM;case 35667:case 35671:return bM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return EM;case 36294:return TM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return LM}}var Ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dM(t.type)}},Lp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DM(t.type)}},Dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Pp=/(\w+)(\])?(\[|\.)?/g;function Bg(i,e){i.seq.push(e),i.map[e.id]=e}function FM(i,e,t){let n=i.name,s=n.length;for(Pp.lastIndex=0;;){let r=Pp.exec(n),a=Pp.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Bg(t,u===void 0?new Ip(o,i,e):new Lp(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Dp(o),Bg(t,m)),t=m}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);FM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function zg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var UM=37297,NM=0;function BM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Og=new nn;function zM(i){xn._getMatrix(Og,xn.workingColorSpace,i);let e=`mat3( ${Og.elements.map(t=>t.toFixed(4))} )`;switch(xn.getTransfer(i)){case Dl:return[e,"LinearTransferOETF"];case Nn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+BM(i.getShaderSource(e),a)}else return s}function OM(i,e){let t=zM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kM(i,e){let t;switch(e){case xh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="Cineon";break;case Mh:t="ACESFilmic";break;case bh:t="AgX";break;case Go:t="Neutral";break;case ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lf=new O;function HM(){xn.getLuminanceCoefficients(lf);let i=lf.x.toFixed(4),e=lf.y.toFixed(4),t=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function GM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gc(i){return i!==""}function Hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(i){return i.replace(qM,ZM)}var XM=new Map;function ZM(i,e){let t=ln[e];if(t===void 0){let n=XM.get(e);if(n!==void 0)t=ln[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fp(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(i){return i.replace(YM,KM)}function KM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function JM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===np?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===B0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ur&&(e="SHADOWMAP_TYPE_VSM"),e}function $M(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ha:case Va:e="ENVMAP_TYPE_CUBE";break;case cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Va&&(e="ENVMAP_MODE_REFRACTION"),e}function jM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rp:e="ENVMAP_BLENDING_MULTIPLY";break;case eg:e="ENVMAP_BLENDING_MIX";break;case tg:e="ENVMAP_BLENDING_ADD";break}return e}function eb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=JM(t),u=$M(t),h=QM(t),m=jM(t),p=eb(t),f=VM(t),y=GM(r),S=s.createProgram(),x,g,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(gc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(gc).join(`
`),g.length>0&&(g+=`
`)):(x=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),g=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?ln.tonemapping_pars_fragment:"",t.toneMapping!==Cr?kM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ln.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),HM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),a=Fp(a),a=Hg(a,t),a=Vg(a,t),o=Fp(o),o=Hg(o,t),o=Vg(o,t),a=Gg(a),o=Gg(o),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=F+x+a,E=F+g+o,D=zg(s,s.VERTEX_SHADER,R),L=zg(s,s.FRAGMENT_SHADER,E);s.attachShader(S,D),s.attachShader(S,L),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function N(P){if(i.debug.checkShaderErrors){let ae=s.getProgramInfoLog(S).trim(),Y=s.getShaderInfoLog(D).trim(),ie=s.getShaderInfoLog(L).trim(),ge=!0,ee=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ge=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,D,L);else{let oe=kg(s,D,"vertex"),le=kg(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+ae+`
`+oe+`
`+le)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(Y===""||ie==="")&&(ee=!1);ee&&(P.diagnostics={runnable:ge,programLog:ae,vertexShader:{log:Y,prefix:x},fragmentShader:{log:ie,prefix:g}})}s.deleteShader(D),s.deleteShader(L),H=new Zo(s,S),T=WM(s,S)}let H;this.getUniforms=function(){return H===void 0&&N(this),H};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,UM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NM++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=D,this.fragmentShader=L,this}var nb=0,Up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Np(e),t.set(e,n)),n}},Np=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ib(i,e,t,n,s,r,a){let o=new No,l=new Up,u=new Set,h=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return u.add(T),T===0?"uv":`uv${T}`}function x(T,w,P,ae,Y){let ie=ae.fog,ge=Y.geometry,ee=T.isMeshStandardMaterial?ae.environment:null,oe=(T.isMeshStandardMaterial?t:e).get(T.envMap||ee),le=oe&&oe.mapping===cc?oe.image.height:null,Le=y[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let ze=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Qe=ze!==void 0?ze.length:0,zt=0;ge.morphAttributes.position!==void 0&&(zt=1),ge.morphAttributes.normal!==void 0&&(zt=2),ge.morphAttributes.color!==void 0&&(zt=3);let mn,de,Ue,gt;if(Le){let rn=fr[Le];mn=rn.vertexShader,de=rn.fragmentShader}else mn=T.vertexShader,de=T.fragmentShader,l.update(T),Ue=l.getVertexShaderID(T),gt=l.getFragmentShaderID(T);let Te=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Ot=Y.isInstancedMesh===!0,Lt=Y.isBatchedMesh===!0,kt=!!T.map,Se=!!T.matcap,Oe=!!oe,I=!!T.aoMap,St=!!T.lightMap,ke=!!T.bumpMap,ct=!!T.normalMap,Ae=!!T.displacementMap,vt=!!T.emissiveMap,He=!!T.metalnessMap,C=!!T.roughnessMap,M=T.anisotropy>0,J=T.clearcoat>0,he=T.dispersion>0,we=T.iridescence>0,ve=T.sheen>0,rt=T.transmission>0,Ve=M&&!!T.anisotropyMap,ot=J&&!!T.clearcoatMap,sn=J&&!!T.clearcoatNormalMap,Ne=J&&!!T.clearcoatRoughnessMap,je=we&&!!T.iridescenceMap,Rt=we&&!!T.iridescenceThicknessMap,dt=ve&&!!T.sheenColorMap,ut=ve&&!!T.sheenRoughnessMap,on=!!T.specularMap,Kt=!!T.specularColorMap,Ln=!!T.specularIntensityMap,z=rt&&!!T.transmissionMap,tt=rt&&!!T.thicknessMap,fe=!!T.gradientMap,xe=!!T.alphaMap,$e=T.alphaTest>0,Pe=!!T.alphaHash,Ft=!!T.extensions,hn=Cr;T.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(hn=i.toneMapping);let qn={shaderID:Le,shaderType:T.type,shaderName:T.name,vertexShader:mn,fragmentShader:de,defines:T.defines,customVertexShaderID:Ue,customFragmentShaderID:gt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&Y._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&Y.instanceColor!==null,instancingMorph:Ot&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ua,alphaToCoverage:!!T.alphaToCoverage,map:kt,matcap:Se,envMap:Oe,envMapMode:Oe&&oe.mapping,envMapCubeUVHeight:le,aoMap:I,lightMap:St,bumpMap:ke,normalMap:ct,displacementMap:p&&Ae,emissiveMap:vt,normalMapObjectSpace:ct&&T.normalMapType===og,normalMapTangentSpace:ct&&T.normalMapType===ag,metalnessMap:He,roughnessMap:C,anisotropy:M,anisotropyMap:Ve,clearcoat:J,clearcoatMap:ot,clearcoatNormalMap:sn,clearcoatRoughnessMap:Ne,dispersion:he,iridescence:we,iridescenceMap:je,iridescenceThicknessMap:Rt,sheen:ve,sheenColorMap:dt,sheenRoughnessMap:ut,specularMap:on,specularColorMap:Kt,specularIntensityMap:Ln,transmission:rt,transmissionMap:z,thicknessMap:tt,gradientMap:fe,opaque:T.transparent===!1&&T.blending===La&&T.alphaToCoverage===!1,alphaMap:xe,alphaTest:$e,alphaHash:Pe,combine:T.combine,mapUv:kt&&S(T.map.channel),aoMapUv:I&&S(T.aoMap.channel),lightMapUv:St&&S(T.lightMap.channel),bumpMapUv:ke&&S(T.bumpMap.channel),normalMapUv:ct&&S(T.normalMap.channel),displacementMapUv:Ae&&S(T.displacementMap.channel),emissiveMapUv:vt&&S(T.emissiveMap.channel),metalnessMapUv:He&&S(T.metalnessMap.channel),roughnessMapUv:C&&S(T.roughnessMap.channel),anisotropyMapUv:Ve&&S(T.anisotropyMap.channel),clearcoatMapUv:ot&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:sn&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:ut&&S(T.sheenRoughnessMap.channel),specularMapUv:on&&S(T.specularMap.channel),specularColorMapUv:Kt&&S(T.specularColorMap.channel),specularIntensityMapUv:Ln&&S(T.specularIntensityMap.channel),transmissionMapUv:z&&S(T.transmissionMap.channel),thicknessMapUv:tt&&S(T.thicknessMap.channel),alphaMapUv:xe&&S(T.alphaMap.channel),vertexTangents:!!ge.attributes.tangent&&(ct||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ge.attributes.uv&&(kt||xe),fog:!!ie,useFog:T.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ft,skinning:Y.isSkinnedMesh===!0,morphTargets:ge.morphAttributes.position!==void 0,morphNormals:ge.morphAttributes.normal!==void 0,morphColors:ge.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:kt&&T.map.isVideoTexture===!0&&xn.getTransfer(T.map.colorSpace)===Nn,decodeVideoTextureEmissive:vt&&T.emissiveMap.isVideoTexture===!0&&xn.getTransfer(T.emissiveMap.colorSpace)===Nn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===wi,flipSided:T.side===Bi,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ft&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&T.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qn.vertexUv1s=u.has(1),qn.vertexUv2s=u.has(2),qn.vertexUv3s=u.has(3),u.clear(),qn}function g(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)w.push(P),w.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(F(w,T),R(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function F(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function R(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function E(T){let w=y[T.type],P;if(w){let ae=fr[w];P=Ir.clone(ae.uniforms)}else P=T.uniforms;return P}function D(T,w){let P;for(let ae=0,Y=h.length;ae<Y;ae++){let ie=h[ae];if(ie.cacheKey===w){P=ie,++P.usedTimes;break}}return P===void 0&&(P=new tb(i,w,T,r),h.push(P)),P}function L(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function N(T){l.remove(T)}function H(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:D,releaseProgram:L,releaseShaderCache:N,programs:h,dispose:H}}function sb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m,p,f,y,S,x){let g=i[e];return g===void 0?(g={id:m.id,object:m,geometry:p,material:f,groupOrder:y,renderOrder:m.renderOrder,z:S,group:x},i[e]=g):(g.id=m.id,g.object=m,g.geometry=p,g.material=f,g.groupOrder=y,g.renderOrder=m.renderOrder,g.z=S,g.group=x),e++,g}function o(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(m,p,f,y,S,x){let g=a(m,p,f,y,S,x);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function u(m,p){t.length>1&&t.sort(m||rb),n.length>1&&n.sort(p||qg),s.length>1&&s.sort(p||qg)}function h(){for(let m=e,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:u}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xg,i.set(n,[a])):s>=r.length?(a=new Xg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Bt};break;case"SpotLight":t={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cb=0;function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hb(i){let e=new ob,t=lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);let s=new O,r=new Wn,a=new Wn;function o(u){let h=0,m=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,y=0,S=0,x=0,g=0,F=0,R=0,E=0,D=0,L=0,N=0;u.sort(ub);for(let T=0,w=u.length;T<w;T++){let P=u[T],ae=P.color,Y=P.intensity,ie=P.distance,ge=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=ae.r*Y,m+=ae.g*Y,p+=ae.b*Y;else if(P.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(P.sh.coefficients[ee],Y);N++}else if(P.isDirectionalLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,le=t.get(P);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,n.directionalShadow[f]=le,n.directionalShadowMap[f]=ge,n.directionalShadowMatrix[f]=P.shadow.matrix,F++}n.directional[f]=ee,f++}else if(P.isSpotLight){let ee=e.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(ae).multiplyScalar(Y),ee.distance=ie,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,n.spot[S]=ee;let oe=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,oe.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[S]=oe.matrix,P.castShadow){let le=t.get(P);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,n.spotShadow[S]=le,n.spotShadowMap[S]=ge,E++}S++}else if(P.isRectAreaLight){let ee=e.get(P);ee.color.copy(ae).multiplyScalar(Y),ee.halfWidth.set(P.width*.5,0,0),ee.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=ee,x++}else if(P.isPointLight){let ee=e.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let oe=P.shadow,le=t.get(P);le.shadowIntensity=oe.intensity,le.shadowBias=oe.bias,le.shadowNormalBias=oe.normalBias,le.shadowRadius=oe.radius,le.shadowMapSize=oe.mapSize,le.shadowCameraNear=oe.camera.near,le.shadowCameraFar=oe.camera.far,n.pointShadow[y]=le,n.pointShadowMap[y]=ge,n.pointShadowMatrix[y]=P.shadow.matrix,R++}n.point[y]=ee,y++}else if(P.isHemisphereLight){let ee=e.get(P);ee.skyColor.copy(P.color).multiplyScalar(Y),ee.groundColor.copy(P.groundColor).multiplyScalar(Y),n.hemi[g]=ee,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let H=n.hash;(H.directionalLength!==f||H.pointLength!==y||H.spotLength!==S||H.rectAreaLength!==x||H.hemiLength!==g||H.numDirectionalShadows!==F||H.numPointShadows!==R||H.numSpotShadows!==E||H.numSpotMaps!==D||H.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=x,n.point.length=y,n.hemi.length=g,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=F,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+D-L,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=N,H.directionalLength=f,H.pointLength=y,H.spotLength=S,H.rectAreaLength=x,H.hemiLength=g,H.numDirectionalShadows=F,H.numPointShadows=R,H.numSpotShadows=E,H.numSpotMaps=D,H.numLightProbes=N,n.version=cb++)}function l(u,h){let m=0,p=0,f=0,y=0,S=0,x=h.matrixWorldInverse;for(let g=0,F=u.length;g<F;g++){let R=u[g];if(R.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(R.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(R.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(R.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(x),p++}else if(R.isHemisphereLight){let E=n.hemi[S];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(x),S++}}}return{setup:o,setupView:l,state:n}}function Zg(i){let e=new hb(i),t=[],n=[];function s(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zg(i),e.set(s,[o])):r>=a.length?(o=new Zg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var db=`void main() {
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
}`;function mb(i,e,t){let n=new Wl,s=new Be,r=new Be,a=new On,o=new $u({depthPacking:rg}),l=new Qu,u={},h=t.maxTextureSize,m={[Ks]:Bi,[Bi]:Ks,[wi]:wi},p=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:db,fragmentShader:pb}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let y=new In;y.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _n(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let g=this.type;this.render=function(L,N,H){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),ae=i.state;ae.setBlending(Js),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);let Y=g!==ur&&this.type===ur,ie=g===ur&&this.type!==ur;for(let ge=0,ee=L.length;ge<ee;ge++){let oe=L[ge],le=oe.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let Le=le.getFrameExtents();if(s.multiply(Le),r.copy(le.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Le.x),s.x=r.x*Le.x,le.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Le.y),s.y=r.y*Le.y,le.mapSize.y=r.y)),le.map===null||Y===!0||ie===!0){let Qe=this.type!==ur?{minFilter:$i,magFilter:$i}:{};le.map!==null&&le.map.dispose(),le.map=new xi(s.x,s.y,Qe),le.map.texture.name=oe.name+".shadowMap",le.camera.updateProjectionMatrix()}i.setRenderTarget(le.map),i.clear();let ze=le.getViewportCount();for(let Qe=0;Qe<ze;Qe++){let zt=le.getViewport(Qe);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),ae.viewport(a),le.updateMatrices(oe,Qe),n=le.getFrustum(),E(N,H,le.camera,oe,this.type)}le.isPointLightShadow!==!0&&this.type===ur&&F(le,H),le.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(T,w,P)};function F(L,N){let H=e.update(S);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new xi(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(N,null,H,p,S,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(N,null,H,f,S,null)}function R(L,N,H,T){let w=null,P=H.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)w=P;else if(w=H.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let ae=w.uuid,Y=N.uuid,ie=u[ae];ie===void 0&&(ie={},u[ae]=ie);let ge=ie[Y];ge===void 0&&(ge=w.clone(),ie[Y]=ge,N.addEventListener("dispose",D)),w=ge}if(w.visible=N.visible,w.wireframe=N.wireframe,T===ur?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:m[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ae=i.properties.get(w);ae.light=H}return w}function E(L,N,H,T,w){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===ur)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld);let Y=e.update(L),ie=L.material;if(Array.isArray(ie)){let ge=Y.groups;for(let ee=0,oe=ge.length;ee<oe;ee++){let le=ge[ee],Le=ie[le.materialIndex];if(Le&&Le.visible){let ze=R(L,Le,T,w);L.onBeforeShadow(i,L,N,H,Y,ze,le),i.renderBufferDirect(H,null,Y,ze,L,le),L.onAfterShadow(i,L,N,H,Y,ze,le)}}}else if(ie.visible){let ge=R(L,ie,T,w);L.onBeforeShadow(i,L,N,H,Y,ge,null),i.renderBufferDirect(H,null,Y,ge,L,null),L.onAfterShadow(i,L,N,H,Y,ge,null)}}let ae=L.children;for(let Y=0,ie=ae.length;Y<ie;Y++)E(ae[Y],N,H,T,w)}function D(L){L.target.removeEventListener("dispose",D);for(let H in u){let T=u[H],w=L.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var gb={[hh]:fh,[dh]:gh,[ph]:vh,[Da]:mh,[fh]:hh,[gh]:dh,[vh]:ph,[mh]:Da};function vb(i,e){function t(){let z=!1,tt=new On,fe=null,xe=new On(0,0,0,0);return{setMask:function($e){fe!==$e&&!z&&(i.colorMask($e,$e,$e,$e),fe=$e)},setLocked:function($e){z=$e},setClear:function($e,Pe,Ft,hn,qn){qn===!0&&($e*=hn,Pe*=hn,Ft*=hn),tt.set($e,Pe,Ft,hn),xe.equals(tt)===!1&&(i.clearColor($e,Pe,Ft,hn),xe.copy(tt))},reset:function(){z=!1,fe=null,xe.set(-1,0,0,0)}}}function n(){let z=!1,tt=!1,fe=null,xe=null,$e=null;return{setReversed:function(Pe){if(tt!==Pe){let Ft=e.get("EXT_clip_control");tt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let hn=$e;$e=null,this.setClear(hn)}tt=Pe},getReversed:function(){return tt},setTest:function(Pe){Pe?Te(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!z&&(i.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(tt&&(Pe=gb[Pe]),xe!==Pe){switch(Pe){case hh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Pe}},setLocked:function(Pe){z=Pe},setClear:function(Pe){$e!==Pe&&(tt&&(Pe=1-Pe),i.clearDepth(Pe),$e=Pe)},reset:function(){z=!1,fe=null,xe=null,$e=null,tt=!1}}}function s(){let z=!1,tt=null,fe=null,xe=null,$e=null,Pe=null,Ft=null,hn=null,qn=null;return{setTest:function(rn){z||(rn?Te(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(rn){tt!==rn&&!z&&(i.stencilMask(rn),tt=rn)},setFunc:function(rn,ui,Ai){(fe!==rn||xe!==ui||$e!==Ai)&&(i.stencilFunc(rn,ui,Ai),fe=rn,xe=ui,$e=Ai)},setOp:function(rn,ui,Ai){(Pe!==rn||Ft!==ui||hn!==Ai)&&(i.stencilOp(rn,ui,Ai),Pe=rn,Ft=ui,hn=Ai)},setLocked:function(rn){z=rn},setClear:function(rn){qn!==rn&&(i.clearStencil(rn),qn=rn)},reset:function(){z=!1,tt=null,fe=null,xe=null,$e=null,Pe=null,Ft=null,hn=null,qn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,h={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,F=null,R=null,E=null,D=null,L=null,N=new Bt(0,0,0),H=0,T=!1,w=null,P=null,ae=null,Y=null,ie=null,ge=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,oe=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(le)[1]),ee=oe>=1):le.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ee=oe>=2);let Le=null,ze={},Qe=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),mn=new On().fromArray(Qe),de=new On().fromArray(zt);function Ue(z,tt,fe,xe){let $e=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(z,Pe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<fe;Ft++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,$e):i.texImage2D(tt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$e);return Pe}let gt={};gt[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Da),ke(!1),ct(tp),Te(i.CULL_FACE),I(Js);function Te(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ft(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ot(z,tt){return m[z]!==tt?(i.bindFramebuffer(z,tt),m[z]=tt,z===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=tt),z===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Lt(z,tt){let fe=f,xe=!1;if(z){fe=p.get(tt),fe===void 0&&(fe=[],p.set(tt,fe));let $e=z.textures;if(fe.length!==$e.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ft=$e.length;Pe<Ft;Pe++)fe[Pe]=i.COLOR_ATTACHMENT0+Pe;fe.length=$e.length,xe=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,xe=!0);xe&&i.drawBuffers(fe)}function kt(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let Se={[ta]:i.FUNC_ADD,[z0]:i.FUNC_SUBTRACT,[O0]:i.FUNC_REVERSE_SUBTRACT};Se[k0]=i.MIN,Se[H0]=i.MAX;let Oe={[V0]:i.ZERO,[uh]:i.ONE,[G0]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[K0]:i.SRC_ALPHA_SATURATE,[Z0]:i.DST_COLOR,[q0]:i.DST_ALPHA,[W0]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Y0]:i.ONE_MINUS_DST_COLOR,[X0]:i.ONE_MINUS_DST_ALPHA,[J0]:i.CONSTANT_COLOR,[$0]:i.ONE_MINUS_CONSTANT_COLOR,[Q0]:i.CONSTANT_ALPHA,[j0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,tt,fe,xe,$e,Pe,Ft,hn,qn,rn){if(z===Js){S===!0&&(ft(i.BLEND),S=!1);return}if(S===!1&&(Te(i.BLEND),S=!0),z!==ch){if(z!==x||rn!==T){if((g!==ta||E!==ta)&&(i.blendEquation(i.FUNC_ADD),g=ta,E=ta),rn)switch(z){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case ip:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ip:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}F=null,R=null,D=null,L=null,N.set(0,0,0),H=0,x=z,T=rn}return}$e=$e||tt,Pe=Pe||fe,Ft=Ft||xe,(tt!==g||$e!==E)&&(i.blendEquationSeparate(Se[tt],Se[$e]),g=tt,E=$e),(fe!==F||xe!==R||Pe!==D||Ft!==L)&&(i.blendFuncSeparate(Oe[fe],Oe[xe],Oe[Pe],Oe[Ft]),F=fe,R=xe,D=Pe,L=Ft),(hn.equals(N)===!1||qn!==H)&&(i.blendColor(hn.r,hn.g,hn.b,qn),N.copy(hn),H=qn),x=z,T=!1}function St(z,tt){z.side===wi?ft(i.CULL_FACE):Te(i.CULL_FACE);let fe=z.side===Bi;tt&&(fe=!fe),ke(fe),z.blending===La&&z.transparent===!1?I(Js):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let xe=z.stencilWrite;o.setTest(xe),xe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function ct(z){z!==U0?(Te(i.CULL_FACE),z!==P&&(z===tp?i.cullFace(i.BACK):z===N0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),P=z}function Ae(z){z!==ae&&(ee&&i.lineWidth(z),ae=z)}function vt(z,tt,fe){z?(Te(i.POLYGON_OFFSET_FILL),(Y!==tt||ie!==fe)&&(i.polygonOffset(tt,fe),Y=tt,ie=fe)):ft(i.POLYGON_OFFSET_FILL)}function He(z){z?Te(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+ge-1),Le!==z&&(i.activeTexture(z),Le=z)}function M(z,tt,fe){fe===void 0&&(Le===null?fe=i.TEXTURE0+ge-1:fe=Le);let xe=ze[fe];xe===void 0&&(xe={type:void 0,texture:void 0},ze[fe]=xe),(xe.type!==z||xe.texture!==tt)&&(Le!==fe&&(i.activeTexture(fe),Le=fe),i.bindTexture(z,tt||gt[z]),xe.type=z,xe.texture=tt)}function J(){let z=ze[Le];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function sn(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function je(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(z){mn.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),mn.copy(z))}function ut(z){de.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),de.copy(z))}function on(z,tt){let fe=u.get(tt);fe===void 0&&(fe=new WeakMap,u.set(tt,fe));let xe=fe.get(z);xe===void 0&&(xe=i.getUniformBlockIndex(tt,z.name),fe.set(z,xe))}function Kt(z,tt){let xe=u.get(tt).get(z);l.get(tt)!==xe&&(i.uniformBlockBinding(tt,xe,z.__bindingPointIndex),l.set(tt,xe))}function Ln(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Le=null,ze={},m={},p=new WeakMap,f=[],y=null,S=!1,x=null,g=null,F=null,R=null,E=null,D=null,L=null,N=new Bt(0,0,0),H=0,T=!1,w=null,P=null,ae=null,Y=null,ie=null,mn.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:ft,bindFramebuffer:Ot,drawBuffers:Lt,useProgram:kt,setBlending:I,setMaterial:St,setFlipSided:ke,setCullFace:ct,setLineWidth:Ae,setPolygonOffset:vt,setScissorTest:He,activeTexture:C,bindTexture:M,unbindTexture:J,compressedTexImage2D:he,compressedTexImage3D:we,texImage2D:je,texImage3D:Rt,updateUBOMapping:on,uniformBlockBinding:Kt,texStorage2D:sn,texStorage3D:Ne,texSubImage2D:ve,texSubImage3D:rt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:ot,scissor:dt,viewport:ut,reset:Ln}}function xb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Be,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,M){return f?new OffscreenCanvas(C,M):Uo("canvas")}function S(C,M,J){let he=1,we=He(C);if((we.width>J||we.height>J)&&(he=J/Math.max(we.width,we.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ve=Math.floor(he*we.width),rt=Math.floor(he*we.height);m===void 0&&(m=y(ve,rt));let Ve=M?y(ve,rt):m;return Ve.width=ve,Ve.height=rt,Ve.getContext("2d").drawImage(C,0,0,ve,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ve+"x"+rt+")."),Ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),C;return C}function x(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function F(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,M,J,he,we=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve=M;if(M===i.RED&&(J===i.FLOAT&&(ve=i.R32F),J===i.HALF_FLOAT&&(ve=i.R16F),J===i.UNSIGNED_BYTE&&(ve=i.R8)),M===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ve=i.R8UI),J===i.UNSIGNED_SHORT&&(ve=i.R16UI),J===i.UNSIGNED_INT&&(ve=i.R32UI),J===i.BYTE&&(ve=i.R8I),J===i.SHORT&&(ve=i.R16I),J===i.INT&&(ve=i.R32I)),M===i.RG&&(J===i.FLOAT&&(ve=i.RG32F),J===i.HALF_FLOAT&&(ve=i.RG16F),J===i.UNSIGNED_BYTE&&(ve=i.RG8)),M===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ve=i.RG8UI),J===i.UNSIGNED_SHORT&&(ve=i.RG16UI),J===i.UNSIGNED_INT&&(ve=i.RG32UI),J===i.BYTE&&(ve=i.RG8I),J===i.SHORT&&(ve=i.RG16I),J===i.INT&&(ve=i.RG32I)),M===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),J===i.UNSIGNED_INT&&(ve=i.RGB32UI),J===i.BYTE&&(ve=i.RGB8I),J===i.SHORT&&(ve=i.RGB16I),J===i.INT&&(ve=i.RGB32I)),M===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),J===i.UNSIGNED_INT&&(ve=i.RGBA32UI),J===i.BYTE&&(ve=i.RGBA8I),J===i.SHORT&&(ve=i.RGBA16I),J===i.INT&&(ve=i.RGBA32I)),M===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),M===i.RGBA){let rt=we?Dl:xn.getTransfer(he);J===i.FLOAT&&(ve=i.RGBA32F),J===i.HALF_FLOAT&&(ve=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ve=rt===Nn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function E(C,M){let J;return C?M===null||M===ca||M===Ga?J=i.DEPTH24_STENCIL8:M===Us?J=i.DEPTH32F_STENCIL8:M===Wo&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ca||M===Ga?J=i.DEPTH_COMPONENT24:M===Us?J=i.DEPTH_COMPONENT32F:M===Wo&&(J=i.DEPTH_COMPONENT16),J}function D(C,M){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==$i&&C.minFilter!==bs?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){let M=C.target;M.removeEventListener("dispose",L),H(M),M.isVideoTexture&&h.delete(M)}function N(C){let M=C.target;M.removeEventListener("dispose",N),w(M)}function H(C){let M=n.get(C);if(M.__webglInit===void 0)return;let J=C.source,he=p.get(J);if(he){let we=he[M.__cacheKey];we.usedTimes--,we.usedTimes===0&&T(C),Object.keys(he).length===0&&p.delete(J)}n.remove(C)}function T(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let J=C.source,he=p.get(J);delete he[M.__cacheKey],a.memory.textures--}function w(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(M.__webglFramebuffer[he]))for(let we=0;we<M.__webglFramebuffer[he].length;we++)i.deleteFramebuffer(M.__webglFramebuffer[he][we]);else i.deleteFramebuffer(M.__webglFramebuffer[he]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[he])}else{if(Array.isArray(M.__webglFramebuffer))for(let he=0;he<M.__webglFramebuffer.length;he++)i.deleteFramebuffer(M.__webglFramebuffer[he]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let he=0;he<M.__webglColorRenderbuffer.length;he++)M.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[he]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let J=C.textures;for(let he=0,we=J.length;he<we;he++){let ve=n.get(J[he]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(J[he])}n.remove(C)}let P=0;function ae(){P=0}function Y(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function ie(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ge(C,M){let J=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let he=C.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(J,C,M);return}}t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+M)}function ee(C,M){let J=n.get(C);if(C.version>0&&J.__version!==C.version){de(J,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+M)}function oe(C,M){let J=n.get(C);if(C.version>0&&J.__version!==C.version){de(J,C,M);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+M)}function le(C,M){let J=n.get(C);if(C.version>0&&J.__version!==C.version){Ue(J,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+M)}let Le={[Pu]:i.REPEAT,[ea]:i.CLAMP_TO_EDGE,[Iu]:i.MIRRORED_REPEAT},ze={[$i]:i.NEAREST,[ig]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[bs]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[la]:i.LINEAR_MIPMAP_LINEAR},Qe={[lg]:i.NEVER,[pg]:i.ALWAYS,[cg]:i.LESS,[vp]:i.LEQUAL,[ug]:i.EQUAL,[dg]:i.GEQUAL,[hg]:i.GREATER,[fg]:i.NOTEQUAL};function zt(C,M){if(M.type===Us&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===bs||M.magFilter===Eh||M.magFilter===uc||M.magFilter===la||M.minFilter===bs||M.minFilter===Eh||M.minFilter===uc||M.minFilter===la)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ze[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ze[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$i||M.minFilter!==uc&&M.minFilter!==la||M.type===Us&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function mn(C,M){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L));let he=M.source,we=p.get(he);we===void 0&&(we={},p.set(he,we));let ve=ie(M);if(ve!==C.__cacheKey){we[ve]===void 0&&(we[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),we[ve].usedTimes++;let rt=we[C.__cacheKey];rt!==void 0&&(we[C.__cacheKey].usedTimes--,rt.usedTimes===0&&T(M)),C.__cacheKey=ve,C.__webglTexture=we[ve].texture}return J}function de(C,M,J){let he=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(he=i.TEXTURE_3D);let we=mn(C,M),ve=M.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+J);let rt=n.get(ve);if(ve.version!==rt.__version||we===!0){t.activeTexture(i.TEXTURE0+J);let Ve=xn.getPrimaries(xn.workingColorSpace),ot=M.colorSpace===Pr?null:xn.getPrimaries(M.colorSpace),sn=M.colorSpace===Pr||Ve===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,sn);let Ne=S(M.image,!1,s.maxTextureSize);Ne=vt(M,Ne);let je=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),dt=R(M.internalFormat,je,Rt,M.colorSpace,M.isVideoTexture);zt(he,M);let ut,on=M.mipmaps,Kt=M.isVideoTexture!==!0,Ln=rt.__version===void 0||we===!0,z=ve.dataReady,tt=D(M,Ne);if(M.isDepthTexture)dt=E(M.format===Fa,M.type),Ln&&(Kt?t.texStorage2D(i.TEXTURE_2D,1,dt,Ne.width,Ne.height):t.texImage2D(i.TEXTURE_2D,0,dt,Ne.width,Ne.height,0,je,Rt,null));else if(M.isDataTexture)if(on.length>0){Kt&&Ln&&t.texStorage2D(i.TEXTURE_2D,tt,dt,on[0].width,on[0].height);for(let fe=0,xe=on.length;fe<xe;fe++)ut=on[fe],Kt?z&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ut.width,ut.height,je,Rt,ut.data):t.texImage2D(i.TEXTURE_2D,fe,dt,ut.width,ut.height,0,je,Rt,ut.data);M.generateMipmaps=!1}else Kt?(Ln&&t.texStorage2D(i.TEXTURE_2D,tt,dt,Ne.width,Ne.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne.width,Ne.height,je,Rt,Ne.data)):t.texImage2D(i.TEXTURE_2D,0,dt,Ne.width,Ne.height,0,je,Rt,Ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Kt&&Ln&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,dt,on[0].width,on[0].height,Ne.depth);for(let fe=0,xe=on.length;fe<xe;fe++)if(ut=on[fe],M.format!==ms)if(je!==null)if(Kt){if(z)if(M.layerUpdates.size>0){let $e=wp(ut.width,ut.height,M.format,M.type);for(let Pe of M.layerUpdates){let Ft=ut.data.subarray(Pe*$e/ut.data.BYTES_PER_ELEMENT,(Pe+1)*$e/ut.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Pe,ut.width,ut.height,1,je,Ft)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ut.width,ut.height,Ne.depth,je,ut.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,dt,ut.width,ut.height,Ne.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ut.width,ut.height,Ne.depth,je,Rt,ut.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,dt,ut.width,ut.height,Ne.depth,0,je,Rt,ut.data)}else{Kt&&Ln&&t.texStorage2D(i.TEXTURE_2D,tt,dt,on[0].width,on[0].height);for(let fe=0,xe=on.length;fe<xe;fe++)ut=on[fe],M.format!==ms?je!==null?Kt?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ut.width,ut.height,je,ut.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,dt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ut.width,ut.height,je,Rt,ut.data):t.texImage2D(i.TEXTURE_2D,fe,dt,ut.width,ut.height,0,je,Rt,ut.data)}else if(M.isDataArrayTexture)if(Kt){if(Ln&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,dt,Ne.width,Ne.height,Ne.depth),z)if(M.layerUpdates.size>0){let fe=wp(Ne.width,Ne.height,M.format,M.type);for(let xe of M.layerUpdates){let $e=Ne.data.subarray(xe*fe/Ne.data.BYTES_PER_ELEMENT,(xe+1)*fe/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ne.width,Ne.height,1,je,Rt,$e)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,Rt,Ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,Ne.width,Ne.height,Ne.depth,0,je,Rt,Ne.data);else if(M.isData3DTexture)Kt?(Ln&&t.texStorage3D(i.TEXTURE_3D,tt,dt,Ne.width,Ne.height,Ne.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,Rt,Ne.data)):t.texImage3D(i.TEXTURE_3D,0,dt,Ne.width,Ne.height,Ne.depth,0,je,Rt,Ne.data);else if(M.isFramebufferTexture){if(Ln)if(Kt)t.texStorage2D(i.TEXTURE_2D,tt,dt,Ne.width,Ne.height);else{let fe=Ne.width,xe=Ne.height;for(let $e=0;$e<tt;$e++)t.texImage2D(i.TEXTURE_2D,$e,dt,fe,xe,0,je,Rt,null),fe>>=1,xe>>=1}}else if(on.length>0){if(Kt&&Ln){let fe=He(on[0]);t.texStorage2D(i.TEXTURE_2D,tt,dt,fe.width,fe.height)}for(let fe=0,xe=on.length;fe<xe;fe++)ut=on[fe],Kt?z&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,je,Rt,ut):t.texImage2D(i.TEXTURE_2D,fe,dt,je,Rt,ut);M.generateMipmaps=!1}else if(Kt){if(Ln){let fe=He(Ne);t.texStorage2D(i.TEXTURE_2D,tt,dt,fe.width,fe.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,je,Rt,Ne)}else t.texImage2D(i.TEXTURE_2D,0,dt,je,Rt,Ne);x(M)&&g(he),rt.__version=ve.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ue(C,M,J){if(M.image.length!==6)return;let he=mn(C,M),we=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let ve=n.get(we);if(we.version!==ve.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let rt=xn.getPrimaries(xn.workingColorSpace),Ve=M.colorSpace===Pr?null:xn.getPrimaries(M.colorSpace),ot=M.colorSpace===Pr||rt===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let sn=M.isCompressedTexture||M.image[0].isCompressedTexture,Ne=M.image[0]&&M.image[0].isDataTexture,je=[];for(let xe=0;xe<6;xe++)!sn&&!Ne?je[xe]=S(M.image[xe],!0,s.maxCubemapSize):je[xe]=Ne?M.image[xe].image:M.image[xe],je[xe]=vt(M,je[xe]);let Rt=je[0],dt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),on=R(M.internalFormat,dt,ut,M.colorSpace),Kt=M.isVideoTexture!==!0,Ln=ve.__version===void 0||he===!0,z=we.dataReady,tt=D(M,Rt);zt(i.TEXTURE_CUBE_MAP,M);let fe;if(sn){Kt&&Ln&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,on,Rt.width,Rt.height);for(let xe=0;xe<6;xe++){fe=je[xe].mipmaps;for(let $e=0;$e<fe.length;$e++){let Pe=fe[$e];M.format!==ms?dt!==null?Kt?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Pe.width,Pe.height,dt,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,on,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Pe.width,Pe.height,dt,ut,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,on,Pe.width,Pe.height,0,dt,ut,Pe.data)}}}else{if(fe=M.mipmaps,Kt&&Ln){fe.length>0&&tt++;let xe=He(je[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,on,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ne){Kt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,je[xe].width,je[xe].height,dt,ut,je[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,on,je[xe].width,je[xe].height,0,dt,ut,je[xe].data);for(let $e=0;$e<fe.length;$e++){let Ft=fe[$e].image[xe].image;Kt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Ft.width,Ft.height,dt,ut,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,on,Ft.width,Ft.height,0,dt,ut,Ft.data)}}else{Kt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,dt,ut,je[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,on,dt,ut,je[xe]);for(let $e=0;$e<fe.length;$e++){let Pe=fe[$e];Kt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,dt,ut,Pe.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,on,dt,ut,Pe.image[xe])}}}x(M)&&g(i.TEXTURE_CUBE_MAP),ve.__version=we.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function gt(C,M,J,he,we,ve){let rt=r.convert(J.format,J.colorSpace),Ve=r.convert(J.type),ot=R(J.internalFormat,rt,Ve,J.colorSpace),sn=n.get(M),Ne=n.get(J);if(Ne.__renderTarget=M,!sn.__hasExternalTextures){let je=Math.max(1,M.width>>ve),Rt=Math.max(1,M.height>>ve);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,ve,ot,je,Rt,M.depth,0,rt,Ve,null):t.texImage2D(we,ve,ot,je,Rt,0,rt,Ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,we,Ne.__webglTexture,0,ke(M)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,we,Ne.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(C,M,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let he=M.depthTexture,we=he&&he.isDepthTexture?he.type:null,ve=E(M.stencilBuffer,we),rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=ke(M);ct(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,ve,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,C)}else{let he=M.textures;for(let we=0;we<he.length;we++){let ve=he[we],rt=r.convert(ve.format,ve.colorSpace),Ve=r.convert(ve.type),ot=R(ve.internalFormat,rt,Ve,ve.colorSpace),sn=ke(M);J&&ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn,ot,M.width,M.height):ct(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn,ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(M.depthTexture);he.__renderTarget=M,(!he.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ge(M.depthTexture,0);let we=he.__webglTexture,ve=ke(M);if(M.depthTexture.format===Ia)ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(M.depthTexture.format===Fa)ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let M=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),he){let we=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,he.removeEventListener("dispose",we)};he.addEventListener("dispose",we),M.__depthDisposeCallback=we}M.__boundDepthTexture=he}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ft(M.__webglFramebuffer,C)}else if(J){M.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[he]),M.__webglDepthbuffer[he]===void 0)M.__webglDepthbuffer[he]=i.createRenderbuffer(),Te(M.__webglDepthbuffer[he],C,!1);else{let we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Te(M.__webglDepthbuffer,C,!1);else{let he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,M,J){let he=n.get(C);M!==void 0&&gt(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ot(C)}function kt(C){let M=C.texture,J=n.get(C),he=n.get(M);C.addEventListener("dispose",N);let we=C.textures,ve=C.isWebGLCubeRenderTarget===!0,rt=we.length>1;if(rt||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=M.version,a.memory.textures++),ve){J.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer[Ve]=[];for(let ot=0;ot<M.mipmaps.length;ot++)J.__webglFramebuffer[Ve][ot]=i.createFramebuffer()}else J.__webglFramebuffer[Ve]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ve=0;Ve<M.mipmaps.length;Ve++)J.__webglFramebuffer[Ve]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(rt)for(let Ve=0,ot=we.length;Ve<ot;Ve++){let sn=n.get(we[Ve]);sn.__webglTexture===void 0&&(sn.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ve=0;Ve<we.length;Ve++){let ot=we[Ve];J.__webglColorRenderbuffer[Ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ve]);let sn=r.convert(ot.format,ot.colorSpace),Ne=r.convert(ot.type),je=R(ot.internalFormat,sn,Ne,ot.colorSpace,C.isXRRenderTarget===!0),Rt=ke(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,je,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),zt(i.TEXTURE_CUBE_MAP,M);for(let Ve=0;Ve<6;Ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let ot=0;ot<M.mipmaps.length;ot++)gt(J.__webglFramebuffer[Ve][ot],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,ot);else gt(J.__webglFramebuffer[Ve],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);x(M)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let Ve=0,ot=we.length;Ve<ot;Ve++){let sn=we[Ve],Ne=n.get(sn);t.bindTexture(i.TEXTURE_2D,Ne.__webglTexture),zt(i.TEXTURE_2D,sn),gt(J.__webglFramebuffer,C,sn,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,0),x(sn)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ve,he.__webglTexture),zt(Ve,M),M.mipmaps&&M.mipmaps.length>0)for(let ot=0;ot<M.mipmaps.length;ot++)gt(J.__webglFramebuffer[ot],C,M,i.COLOR_ATTACHMENT0,Ve,ot);else gt(J.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Ve,0);x(M)&&g(Ve),t.unbindTexture()}C.depthBuffer&&Ot(C)}function Se(C){let M=C.textures;for(let J=0,he=M.length;J<he;J++){let we=M[J];if(x(we)){let ve=F(C),rt=n.get(we).__webglTexture;t.bindTexture(ve,rt),g(ve),t.unbindTexture()}}}let Oe=[],I=[];function St(C){if(C.samples>0){if(ct(C)===!1){let M=C.textures,J=C.width,he=C.height,we=i.COLOR_BUFFER_BIT,ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(C),Ve=M.length>1;if(Ve)for(let ot=0;ot<M.length;ot++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ot=0;ot<M.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),Ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let sn=n.get(M[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,sn,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,we,i.NEAREST),l===!0&&(Oe.length=0,I.length=0,Oe.push(i.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(ve),I.push(ve),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ve)for(let ot=0;ot<M.length;ot++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let sn=n.get(M[ot]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,sn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ke(C){return Math.min(s.maxSamples,C.samples)}function ct(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function vt(C,M){let J=C.colorSpace,he=C.format,we=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Ua&&J!==Pr&&(xn.getTransfer(J)===Nn?(he!==ms||we!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),M}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=ae,this.setTexture2D=ge,this.setTexture2DArray=ee,this.setTexture3D=oe,this.setTextureCube=le,this.rebindTextures=Lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct}function _b(i,e){function t(n,s=Pr){let r,a=xn.getTransfer(s);if(n===hr)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===op)return i.BYTE;if(n===lp)return i.SHORT;if(n===Wo)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===ca)return i.UNSIGNED_INT;if(n===Us)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===up)return i.ALPHA;if(n===hp)return i.RGB;if(n===ms)return i.RGBA;if(n===fp)return i.LUMINANCE;if(n===dp)return i.LUMINANCE_ALPHA;if(n===Ia)return i.DEPTH_COMPONENT;if(n===Fa)return i.DEPTH_STENCIL;if(n===pp)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===mp)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===hc||n===fc||n===dc||n===pc)if(a===Nn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Fh||n===Uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nh||n===Bh||n===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nh||n===Bh)return a===Nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===qh||n===Xh||n===Zh||n===Yh||n===Kh||n===Jh||n===$h||n===Qh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$h)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qh)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===jh||n===ef)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===Nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gp||n===tf||n===nf||n===sf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yb={type:"move"},vc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let x=t.getJointPose(S,n),g=this._getHandJoint(u,S);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,y=.005;u.inputState.pinching&&p>f+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mb=`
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

}`,Bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Si,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Mb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _n(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zp=class extends Rr{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,m=null,p=null,f=null,y=null,S=new Bp,x=t.getContextAttributes(),g=null,F=null,R=[],E=[],D=new Be,L=null,N=new Ji;N.viewport=new On;let H=new Ji;H.viewport=new On;let T=[N,H],w=new lh,P=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ue=R[de];return Ue===void 0&&(Ue=new vc,R[de]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(de){let Ue=R[de];return Ue===void 0&&(Ue=new vc,R[de]=Ue),Ue.getGripSpace()},this.getHand=function(de){let Ue=R[de];return Ue===void 0&&(Ue=new vc,R[de]=Ue),Ue.getHandSpace()};function Y(de){let Ue=E.indexOf(de.inputSource);if(Ue===-1)return;let gt=R[Ue];gt!==void 0&&(gt.update(de.inputSource,de.frame,u||a),gt.dispatchEvent({type:de.type,data:de.inputSource}))}function ie(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",ge);for(let de=0;de<R.length;de++){let Ue=E[de];Ue!==null&&(E[de]=null,R[de].disconnect(Ue))}P=null,ae=null,S.reset(),e.setRenderTarget(g),f=null,p=null,m=null,s=null,F=null,mn.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(de){u=de},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",ge),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let Ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),F=new xi(f.framebufferWidth,f.framebufferHeight,{format:ms,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Ue=null,gt=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=x.stencil?Fa:Ia,gt=x.stencil?Ga:ca);let ft={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};m=new XRWebGLBinding(s,t),p=m.createProjectionLayer(ft),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),F=new xi(p.textureWidth,p.textureHeight,{format:ms,type:hr,depthTexture:new Zl(p.textureWidth,p.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),mn.setContext(s),mn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ge(de){for(let Ue=0;Ue<de.removed.length;Ue++){let gt=de.removed[Ue],Te=E.indexOf(gt);Te>=0&&(E[Te]=null,R[Te].disconnect(gt))}for(let Ue=0;Ue<de.added.length;Ue++){let gt=de.added[Ue],Te=E.indexOf(gt);if(Te===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=E.length){E.push(gt),Te=Ot;break}else if(E[Ot]===null){E[Ot]=gt,Te=Ot;break}if(Te===-1)break}let ft=R[Te];ft&&ft.connect(gt)}}let ee=new O,oe=new O;function le(de,Ue,gt){ee.setFromMatrixPosition(Ue.matrixWorld),oe.setFromMatrixPosition(gt.matrixWorld);let Te=ee.distanceTo(oe),ft=Ue.projectionMatrix.elements,Ot=gt.projectionMatrix.elements,Lt=ft[14]/(ft[10]-1),kt=ft[14]/(ft[10]+1),Se=(ft[9]+1)/ft[5],Oe=(ft[9]-1)/ft[5],I=(ft[8]-1)/ft[0],St=(Ot[8]+1)/Ot[0],ke=Lt*I,ct=Lt*St,Ae=Te/(-I+St),vt=Ae*-I;if(Ue.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(vt),de.translateZ(Ae),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),ft[10]===-1)de.projectionMatrix.copy(Ue.projectionMatrix),de.projectionMatrixInverse.copy(Ue.projectionMatrixInverse);else{let He=Lt+Ae,C=kt+Ae,M=ke-vt,J=ct+(Te-vt),he=Se*kt/C*He,we=Oe*kt/C*He;de.projectionMatrix.makePerspective(M,J,he,we,He,C),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Le(de,Ue){Ue===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ue.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Ue=de.near,gt=de.far;S.texture!==null&&(S.depthNear>0&&(Ue=S.depthNear),S.depthFar>0&&(gt=S.depthFar)),w.near=H.near=N.near=Ue,w.far=H.far=N.far=gt,(P!==w.near||ae!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,ae=w.far),N.layers.mask=de.layers.mask|2,H.layers.mask=de.layers.mask|4,w.layers.mask=N.layers.mask|H.layers.mask;let Te=de.parent,ft=w.cameras;Le(w,Te);for(let Ot=0;Ot<ft.length;Ot++)Le(ft[Ot],Te);ft.length===2?le(w,N,H):w.projectionMatrix.copy(N.projectionMatrix),ze(de,w,Te)};function ze(de,Ue,gt){gt===null?de.matrix.copy(Ue.matrixWorld):(de.matrix.copy(gt.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ue.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ue.projectionMatrix),de.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Fu*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(de){l=de,p!==null&&(p.fixedFoveation=de),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=de)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Qe=null;function zt(de,Ue){if(h=Ue.getViewerPose(u||a),y=Ue,h!==null){let gt=h.views;f!==null&&(e.setRenderTargetFramebuffer(F,f.framebuffer),e.setRenderTarget(F));let Te=!1;gt.length!==w.cameras.length&&(w.cameras.length=0,Te=!0);for(let Ot=0;Ot<gt.length;Ot++){let Lt=gt[Ot],kt=null;if(f!==null)kt=f.getViewport(Lt);else{let Oe=m.getViewSubImage(p,Lt);kt=Oe.viewport,Ot===0&&(e.setRenderTargetTextures(F,Oe.colorTexture,p.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(F))}let Se=T[Ot];Se===void 0&&(Se=new Ji,Se.layers.enable(Ot),Se.viewport=new On,T[Ot]=Se),Se.matrix.fromArray(Lt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Lt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(kt.x,kt.y,kt.width,kt.height),Ot===0&&(w.matrix.copy(Se.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Te===!0&&w.cameras.push(Se)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")){let Ot=m.getDepthInformation(gt[0]);Ot&&Ot.isValid&&Ot.texture&&S.init(e,Ot,s.renderState)}}for(let gt=0;gt<R.length;gt++){let Te=E[gt],ft=R[gt];Te!==null&&ft!==void 0&&ft.update(Te,Ue,u||a)}Qe&&Qe(de,Ue),Ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ue}),y=null}let mn=new Yg;mn.setAnimationLoop(zt),this.setAnimationLoop=function(de){Qe=de},this.dispose=function(){}}},Za=new Ls,Sb=new Wn;function wb(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,yp(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,F,R,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),m(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&f(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),y(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),S(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,F,R):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Bi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Bi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let F=e.get(g),R=F.envMap,E=F.envMapRotation;R&&(x.envMap.value=R,Za.copy(E),Za.x*=-1,Za.y*=-1,Za.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Za.y*=-1,Za.z*=-1),x.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(Za)),x.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,F,R){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*F,x.scale.value=R*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function m(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,F){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=F.texture,x.transmissionSamplerSize.value.set(F.width,F.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,g){g.matcap&&(x.matcap.value=g.matcap)}function S(x,g){let F=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(F.matrixWorld),x.nearDistance.value=F.shadow.camera.near,x.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(F,R){let E=R.program;n.uniformBlockBinding(F,E)}function u(F,R){let E=s[F.id];E===void 0&&(y(F),E=h(F),s[F.id]=E,F.addEventListener("dispose",x));let D=R.program;n.updateUBOMapping(F,D);let L=e.render.frame;r[F.id]!==L&&(p(F),r[F.id]=L)}function h(F){let R=m();F.__bindingPointIndex=R;let E=i.createBuffer(),D=F.__size,L=F.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,D,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function m(){for(let F=0;F<o;F++)if(a.indexOf(F)===-1)return a.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(F){let R=s[F.id],E=F.uniforms,D=F.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,N=E.length;L<N;L++){let H=Array.isArray(E[L])?E[L]:[E[L]];for(let T=0,w=H.length;T<w;T++){let P=H[T];if(f(P,L,T,D)===!0){let ae=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value],ie=0;for(let ge=0;ge<Y.length;ge++){let ee=Y[ge],oe=S(ee);typeof ee=="number"||typeof ee=="boolean"?(P.__data[0]=ee,i.bufferSubData(i.UNIFORM_BUFFER,ae+ie,P.__data)):ee.isMatrix3?(P.__data[0]=ee.elements[0],P.__data[1]=ee.elements[1],P.__data[2]=ee.elements[2],P.__data[3]=0,P.__data[4]=ee.elements[3],P.__data[5]=ee.elements[4],P.__data[6]=ee.elements[5],P.__data[7]=0,P.__data[8]=ee.elements[6],P.__data[9]=ee.elements[7],P.__data[10]=ee.elements[8],P.__data[11]=0):(ee.toArray(P.__data,ie),ie+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ae,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(F,R,E,D){let L=F.value,N=R+"_"+E;if(D[N]===void 0)return typeof L=="number"||typeof L=="boolean"?D[N]=L:D[N]=L.clone(),!0;{let H=D[N];if(typeof L=="number"||typeof L=="boolean"){if(H!==L)return D[N]=L,!0}else if(H.equals(L)===!1)return H.copy(L),!0}return!1}function y(F){let R=F.uniforms,E=0,D=16;for(let N=0,H=R.length;N<H;N++){let T=Array.isArray(R[N])?R[N]:[R[N]];for(let w=0,P=T.length;w<P;w++){let ae=T[w],Y=Array.isArray(ae.value)?ae.value:[ae.value];for(let ie=0,ge=Y.length;ie<ge;ie++){let ee=Y[ie],oe=S(ee),le=E%D,Le=le%oe.boundary,ze=le+Le;E+=Le,ze!==0&&D-ze<oe.storage&&(E+=D-ze),ae.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=E,E+=oe.storage}}}let L=E%D;return L>0&&(E+=D-L),F.__size=E,F.__cache={},this}function S(F){let R={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(R.boundary=4,R.storage=4):F.isVector2?(R.boundary=8,R.storage=8):F.isVector3||F.isColor?(R.boundary=16,R.storage=12):F.isVector4?(R.boundary=16,R.storage=16):F.isMatrix3?(R.boundary=48,R.storage=48):F.isMatrix4?(R.boundary=64,R.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),R}function x(F){let R=F.target;R.removeEventListener("dispose",x);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let F in s)i.deleteBuffer(s[F]);a=[],s={},r={}}return{bind:l,update:u,dispose:g}}var uf=class{constructor(e={}){let{canvas:t=mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=new Uint32Array(4),S=new Int32Array(4),x=null,g=null,F=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=Cr,this.toneMappingExposure=1;let E=this,D=!1,L=0,N=0,H=null,T=-1,w=null,P=new On,ae=new On,Y=null,ie=new Bt(0),ge=0,ee=t.width,oe=t.height,le=1,Le=null,ze=null,Qe=new On(0,0,ee,oe),zt=new On(0,0,ee,oe),mn=!1,de=new Wl,Ue=!1,gt=!1,Te=new Wn,ft=new Wn,Ot=new O,Lt=new On,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Oe(){return H===null?le:1}let I=n;function St(b,G){return t.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),I===null){let G="webgl2";if(I=St(G,b),I===null)throw St(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ke,ct,Ae,vt,He,C,M,J,he,we,ve,rt,Ve,ot,sn,Ne,je,Rt,dt,ut,on,Kt,Ln,z;function tt(){ke=new V1(I),ke.init(),Kt=new _b(I,ke),ct=new N1(I,ke,e,Kt),Ae=new vb(I,ke),ct.reverseDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),vt=new q1(I),He=new sb,C=new xb(I,ke,Ae,He,ct,Kt,vt),M=new z1(E),J=new H1(E),he=new Qx(I),Ln=new F1(I,he),we=new G1(I,he,vt,Ln),ve=new Z1(I,we,he,vt),dt=new X1(I,ct,C),Ne=new B1(He),rt=new ib(E,M,J,ke,ct,Ln,Ne),Ve=new wb(E,He),ot=new ab,sn=new fb(ke),Rt=new D1(E,M,J,Ae,ve,f,l),je=new mb(E,ve,ct),z=new Eb(I,vt,ct,Ae),ut=new U1(I,ke,vt),on=new W1(I,ke,vt),vt.programs=rt.programs,E.capabilities=ct,E.extensions=ke,E.properties=He,E.renderLists=ot,E.shadowMap=je,E.state=Ae,E.info=vt}tt();let fe=new zp(E,I);this.xr=fe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(b){b!==void 0&&(le=b,this.setSize(ee,oe,!1))},this.getSize=function(b){return b.set(ee,oe)},this.setSize=function(b,G,te=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,oe=G,t.width=Math.floor(b*le),t.height=Math.floor(G*le),te===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ee*le,oe*le).floor()},this.setDrawingBufferSize=function(b,G,te){ee=b,oe=G,le=te,t.width=Math.floor(b*te),t.height=Math.floor(G*te),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Qe)},this.setViewport=function(b,G,te,ne){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,G,te,ne),Ae.viewport(P.copy(Qe).multiplyScalar(le).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,G,te,ne){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,G,te,ne),Ae.scissor(ae.copy(zt).multiplyScalar(le).round())},this.getScissorTest=function(){return mn},this.setScissorTest=function(b){Ae.setScissorTest(mn=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(b=!0,G=!0,te=!0){let ne=0;if(b){let W=!1;if(H!==null){let Ce=H.texture.format;W=Ce===Ih||Ce===Ph||Ce===Ch}if(W){let Ce=H.texture.type,Re=Ce===hr||Ce===ca||Ce===Wo||Ce===Ga||Ce===Ah||Ce===Rh,ye=Rt.getClearColor(),ce=Rt.getClearAlpha(),Ct=ye.r,ht=ye.g,Ge=ye.b;Re?(y[0]=Ct,y[1]=ht,y[2]=Ge,y[3]=ce,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=Ct,S[1]=ht,S[2]=Ge,S[3]=ce,I.clearBufferiv(I.COLOR,0,S))}else ne|=I.COLOR_BUFFER_BIT}G&&(ne|=I.DEPTH_BUFFER_BIT),te&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Rt.dispose(),ot.dispose(),sn.dispose(),He.dispose(),M.dispose(),J.dispose(),ve.dispose(),Ln.dispose(),z.dispose(),rt.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ze),fe.removeEventListener("sessionend",We),yt.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let b=vt.autoReset,G=je.enabled,te=je.autoUpdate,ne=je.needsUpdate,W=je.type;tt(),vt.autoReset=b,je.enabled=G,je.autoUpdate=te,je.needsUpdate=ne,je.type=W}function Pe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ft(b){let G=b.target;G.removeEventListener("dispose",Ft),hn(G)}function hn(b){qn(b),He.remove(b)}function qn(b){let G=He.get(b).programs;G!==void 0&&(G.forEach(function(te){rt.releaseProgram(te)}),b.isShaderMaterial&&rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,te,ne,W,Ce){G===null&&(G=kt);let Re=W.isMesh&&W.matrixWorld.determinant()<0,ye=Dr(b,G,te,ne,W);Ae.setMaterial(ne,Re);let ce=te.index,Ct=1;if(ne.wireframe===!0){if(ce=we.getWireframeAttribute(te),ce===void 0)return;Ct=2}let ht=te.drawRange,Ge=te.attributes.position,wt=ht.start*Ct,qt=(ht.start+ht.count)*Ct;Ce!==null&&(wt=Math.max(wt,Ce.start*Ct),qt=Math.min(qt,(Ce.start+Ce.count)*Ct)),ce!==null?(wt=Math.max(wt,0),qt=Math.min(qt,ce.count)):Ge!=null&&(wt=Math.max(wt,0),qt=Math.min(qt,Ge.count));let un=qt-wt;if(un<0||un===1/0)return;Ln.setup(W,ne,ye,te,ce);let yn,Qt=ut;if(ce!==null&&(yn=he.get(ce),Qt=on,Qt.setIndex(yn)),W.isMesh)ne.wireframe===!0?(Ae.setLineWidth(ne.wireframeLinewidth*Oe()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(W.isLine){let bt=ne.linewidth;bt===void 0&&(bt=1),Ae.setLineWidth(bt*Oe()),W.isLineSegments?Qt.setMode(I.LINES):W.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else W.isPoints?Qt.setMode(I.POINTS):W.isSprite&&Qt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let bt=W._multiDrawStarts,fi=W._multiDrawCounts,Tn=W._multiDrawCount,us=ce?he.get(ce).bytesPerElement:1,ts=He.get(ne).currentProgram.getUniforms();for(let _i=0;_i<Tn;_i++)ts.setValue(I,"_gl_DrawID",_i),Qt.render(bt[_i]/us,fi[_i])}else if(W.isInstancedMesh)Qt.renderInstances(wt,un,W.count);else if(te.isInstancedBufferGeometry){let bt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,fi=Math.min(te.instanceCount,bt);Qt.renderInstances(wt,un,fi)}else Qt.render(wt,un)};function rn(b,G,te){b.transparent===!0&&b.side===wi&&b.forceSinglePass===!1?(b.side=Bi,b.needsUpdate=!0,es(b,G,te),b.side=Ks,b.needsUpdate=!0,es(b,G,te),b.side=wi):es(b,G,te)}this.compile=function(b,G,te=null){te===null&&(te=b),g=sn.get(te),g.init(G),R.push(g),te.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),b!==te&&b.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let ne=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ce=W.material;if(Ce)if(Array.isArray(Ce))for(let Re=0;Re<Ce.length;Re++){let ye=Ce[Re];rn(ye,te,W),ne.add(ye)}else rn(Ce,te,W),ne.add(Ce)}),R.pop(),g=null,ne},this.compileAsync=function(b,G,te=null){let ne=this.compile(b,G,te);return new Promise(W=>{function Ce(){if(ne.forEach(function(Re){He.get(Re).currentProgram.isReady()&&ne.delete(Re)}),ne.size===0){W(b);return}setTimeout(Ce,10)}ke.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ui=null;function Ai(b){ui&&ui(b)}function Ze(){yt.stop()}function We(){yt.start()}let yt=new Yg;yt.setAnimationLoop(Ai),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(b){ui=b,fe.setAnimationLoop(b),b===null?yt.stop():yt.start()},fe.addEventListener("sessionstart",Ze),fe.addEventListener("sessionend",We),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,G,H),g=sn.get(b,R.length),g.init(G),R.push(g),ft.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),de.setFromProjectionMatrix(ft),gt=this.localClippingEnabled,Ue=Ne.init(this.clippingPlanes,gt),x=ot.get(b,F.length),x.init(),F.push(x),fe.enabled===!0&&fe.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&Vt(Ce,G,-1/0,E.sortObjects)}Vt(b,G,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(Le,ze),Se=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Se&&Rt.addToRenderList(x,b),this.info.render.frame++,Ue===!0&&Ne.beginShadows();let te=g.state.shadowsArray;je.render(te,b,G),Ue===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=x.opaque,W=x.transmissive;if(g.setupLights(),G.isArrayCamera){let Ce=G.cameras;if(W.length>0)for(let Re=0,ye=Ce.length;Re<ye;Re++){let ce=Ce[Re];Xn(ne,W,b,ce)}Se&&Rt.render(b);for(let Re=0,ye=Ce.length;Re<ye;Re++){let ce=Ce[Re];cn(x,b,ce,ce.viewport)}}else W.length>0&&Xn(ne,W,b,G),Se&&Rt.render(b),cn(x,b,G);H!==null&&(C.updateMultisampleRenderTarget(H),C.updateRenderTargetMipmap(H)),b.isScene===!0&&b.onAfterRender(E,b,G),Ln.resetDefaultState(),T=-1,w=null,R.pop(),R.length>0?(g=R[R.length-1],Ue===!0&&Ne.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,F.pop(),F.length>0?x=F[F.length-1]:x=null};function Vt(b,G,te,ne){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)te=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||de.intersectsSprite(b)){ne&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ft);let Re=ve.update(b),ye=b.material;ye.visible&&x.push(b,Re,ye,te,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||de.intersectsObject(b))){let Re=ve.update(b),ye=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Lt.copy(Re.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(ft)),Array.isArray(ye)){let ce=Re.groups;for(let Ct=0,ht=ce.length;Ct<ht;Ct++){let Ge=ce[Ct],wt=ye[Ge.materialIndex];wt&&wt.visible&&x.push(b,Re,wt,te,Lt.z,Ge)}}else ye.visible&&x.push(b,Re,ye,te,Lt.z,null)}}let Ce=b.children;for(let Re=0,ye=Ce.length;Re<ye;Re++)Vt(Ce[Re],G,te,ne)}function cn(b,G,te,ne){let W=b.opaque,Ce=b.transmissive,Re=b.transparent;g.setupLightsView(te),Ue===!0&&Ne.setGlobalState(E.clippingPlanes,te),ne&&Ae.viewport(P.copy(ne)),W.length>0&&En(W,G,te),Ce.length>0&&En(Ce,G,te),Re.length>0&&En(Re,G,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Xn(b,G,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new xi(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Qi:hr,minFilter:la,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xn.workingColorSpace}));let Ce=g.state.transmissionRenderTarget[ne.id],Re=ne.viewport||P;Ce.setSize(Re.z,Re.w);let ye=E.getRenderTarget();E.setRenderTarget(Ce),E.getClearColor(ie),ge=E.getClearAlpha(),ge<1&&E.setClearColor(16777215,.5),E.clear(),Se&&Rt.render(te);let ce=E.toneMapping;E.toneMapping=Cr;let Ct=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),Ue===!0&&Ne.setGlobalState(E.clippingPlanes,ne),En(b,te,ne),C.updateMultisampleRenderTarget(Ce),C.updateRenderTargetMipmap(Ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ge=0,wt=G.length;Ge<wt;Ge++){let qt=G[Ge],un=qt.object,yn=qt.geometry,Qt=qt.material,bt=qt.group;if(Qt.side===wi&&un.layers.test(ne.layers)){let fi=Qt.side;Qt.side=Bi,Qt.needsUpdate=!0,gs(un,te,ne,yn,Qt,bt),Qt.side=fi,Qt.needsUpdate=!0,ht=!0}}ht===!0&&(C.updateMultisampleRenderTarget(Ce),C.updateRenderTargetMipmap(Ce))}E.setRenderTarget(ye),E.setClearColor(ie,ge),Ct!==void 0&&(ne.viewport=Ct),E.toneMapping=ce}function En(b,G,te){let ne=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Ce=b.length;W<Ce;W++){let Re=b[W],ye=Re.object,ce=Re.geometry,Ct=ne===null?Re.material:ne,ht=Re.group;ye.layers.test(te.layers)&&gs(ye,G,te,ce,Ct,ht)}}function gs(b,G,te,ne,W,Ce){b.onBeforeRender(E,G,te,ne,W,Ce),b.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(E,G,te,ne,b,Ce),W.transparent===!0&&W.side===wi&&W.forceSinglePass===!1?(W.side=Bi,W.needsUpdate=!0,E.renderBufferDirect(te,G,ne,W,b,Ce),W.side=Ks,W.needsUpdate=!0,E.renderBufferDirect(te,G,ne,W,b,Ce),W.side=wi):E.renderBufferDirect(te,G,ne,W,b,Ce),b.onAfterRender(E,G,te,ne,W,Ce)}function es(b,G,te){G.isScene!==!0&&(G=kt);let ne=He.get(b),W=g.state.lights,Ce=g.state.shadowsArray,Re=W.state.version,ye=rt.getParameters(b,W.state,Ce,G,te),ce=rt.getProgramCacheKey(ye),Ct=ne.programs;ne.environment=b.isMeshStandardMaterial?G.environment:null,ne.fog=G.fog,ne.envMap=(b.isMeshStandardMaterial?J:M).get(b.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",Ft),Ct=new Map,ne.programs=Ct);let ht=Ct.get(ce);if(ht!==void 0){if(ne.currentProgram===ht&&ne.lightsStateVersion===Re)return cs(b,ye),ht}else ye.uniforms=rt.getUniforms(b),b.onBeforeCompile(ye,E),ht=rt.acquireProgram(ye,ce),Ct.set(ce,ht),ne.uniforms=ye.uniforms;let Ge=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=Ne.uniform),cs(b,ye),ne.needsLights=Ci(b),ne.lightsStateVersion=Re,ne.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),ne.currentProgram=ht,ne.uniformsList=null,ht}function zs(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=Zo.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function cs(b,G){let te=He.get(b);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function Dr(b,G,te,ne,W){G.isScene!==!0&&(G=kt),C.resetTextureUnits();let Ce=G.fog,Re=ne.isMeshStandardMaterial?G.environment:null,ye=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ua,ce=(ne.isMeshStandardMaterial?J:M).get(ne.envMap||Re),Ct=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ht=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!te.morphAttributes.position,wt=!!te.morphAttributes.normal,qt=!!te.morphAttributes.color,un=Cr;ne.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(un=E.toneMapping);let yn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Qt=yn!==void 0?yn.length:0,bt=He.get(ne),fi=g.state.lights;if(Ue===!0&&(gt===!0||b!==w)){let zi=b===w&&ne.id===T;Ne.setState(ne,b,zi)}let Tn=!1;ne.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==fi.state.version||bt.outputColorSpace!==ye||W.isBatchedMesh&&bt.batching===!1||!W.isBatchedMesh&&bt.batching===!0||W.isBatchedMesh&&bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&bt.instancing===!1||!W.isInstancedMesh&&bt.instancing===!0||W.isSkinnedMesh&&bt.skinning===!1||!W.isSkinnedMesh&&bt.skinning===!0||W.isInstancedMesh&&bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&bt.instancingMorph===!1&&W.morphTexture!==null||bt.envMap!==ce||ne.fog===!0&&bt.fog!==Ce||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Ne.numPlanes||bt.numIntersection!==Ne.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==ht||bt.morphTargets!==Ge||bt.morphNormals!==wt||bt.morphColors!==qt||bt.toneMapping!==un||bt.morphTargetsCount!==Qt)&&(Tn=!0):(Tn=!0,bt.__version=ne.version);let us=bt.currentProgram;Tn===!0&&(us=es(ne,G,W));let ts=!1,_i=!1,yi=!1,Mn=us.getUniforms(),si=bt.uniforms;if(Ae.useProgram(us.program)&&(ts=!0,_i=!0,yi=!0),ne.id!==T&&(T=ne.id,_i=!0),ts||w!==b){Ae.buffers.depth.getReversed()?(Te.copy(b.projectionMatrix),vg(Te),xg(Te),Mn.setValue(I,"projectionMatrix",Te)):Mn.setValue(I,"projectionMatrix",b.projectionMatrix),Mn.setValue(I,"viewMatrix",b.matrixWorldInverse);let ns=Mn.map.cameraPosition;ns!==void 0&&ns.setValue(I,Ot.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&Mn.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Mn.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,_i=!0,yi=!0)}if(W.isSkinnedMesh){Mn.setOptional(I,W,"bindMatrix"),Mn.setOptional(I,W,"bindMatrixInverse");let zi=W.skeleton;zi&&(zi.boneTexture===null&&zi.computeBoneTexture(),Mn.setValue(I,"boneTexture",zi.boneTexture,C))}W.isBatchedMesh&&(Mn.setOptional(I,W,"batchingTexture"),Mn.setValue(I,"batchingTexture",W._matricesTexture,C),Mn.setOptional(I,W,"batchingIdTexture"),Mn.setValue(I,"batchingIdTexture",W._indirectTexture,C),Mn.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Mn.setValue(I,"batchingColorTexture",W._colorsTexture,C));let di=te.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&dt.update(W,te,us),(_i||bt.receiveShadow!==W.receiveShadow)&&(bt.receiveShadow=W.receiveShadow,Mn.setValue(I,"receiveShadow",W.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(si.envMap.value=ce,si.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&G.environment!==null&&(si.envMapIntensity.value=G.environmentIntensity),_i&&(Mn.setValue(I,"toneMappingExposure",E.toneMappingExposure),bt.needsLights&&Ri(si,yi),Ce&&ne.fog===!0&&Ve.refreshFogUniforms(si,Ce),Ve.refreshMaterialUniforms(si,ne,le,oe,g.state.transmissionRenderTarget[b.id]),Zo.upload(I,zs(bt),si,C)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Zo.upload(I,zs(bt),si,C),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Mn.setValue(I,"center",W.center),Mn.setValue(I,"modelViewMatrix",W.modelViewMatrix),Mn.setValue(I,"normalMatrix",W.normalMatrix),Mn.setValue(I,"modelMatrix",W.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let zi=ne.uniformsGroups;for(let ns=0,$o=zi.length;ns<$o;ns++){let vs=zi[ns];z.update(vs,us),z.bind(vs,us)}}return us}function Ri(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Ci(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,G,te){He.get(b.texture).__webglTexture=G,He.get(b.depthTexture).__webglTexture=te;let ne=He.get(b);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let te=He.get(b);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,te=0){H=b,L=G,N=te;let ne=!0,W=null,Ce=!1,Re=!1;if(b){let ce=He.get(b);if(ce.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(ce.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(ce.__hasExternalTextures)C.rebindTextures(b,He.get(b.texture).__webglTexture,He.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(ce.__boundDepthTexture!==Ge){if(Ge!==null&&He.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Re=!0);let ht=He.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ht[G])?W=ht[G][te]:W=ht[G],Ce=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?W=He.get(b).__webglMultisampledFramebuffer:Array.isArray(ht)?W=ht[te]:W=ht,P.copy(b.viewport),ae.copy(b.scissor),Y=b.scissorTest}else P.copy(Qe).multiplyScalar(le).floor(),ae.copy(zt).multiplyScalar(le).floor(),Y=mn;if(Ae.bindFramebuffer(I.FRAMEBUFFER,W)&&ne&&Ae.drawBuffers(b,W),Ae.viewport(P),Ae.scissor(ae),Ae.setScissorTest(Y),Ce){let ce=He.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,ce.__webglTexture,te)}else if(Re){let ce=He.get(b.texture),Ct=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.__webglTexture,te||0,Ct)}T=-1},this.readRenderTargetPixels=function(b,G,te,ne,W,Ce,Re){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=He.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(ye=ye[Re]),ye){Ae.bindFramebuffer(I.FRAMEBUFFER,ye);try{let ce=b.texture,Ct=ce.format,ht=ce.type;if(!ct.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ne&&te>=0&&te<=b.height-W&&I.readPixels(G,te,ne,W,Kt.convert(Ct),Kt.convert(ht),Ce)}finally{let ce=H!==null?He.get(H).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(b,G,te,ne,W,Ce,Re){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=He.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(ye=ye[Re]),ye){let ce=b.texture,Ct=ce.format,ht=ce.type;if(!ct.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-ne&&te>=0&&te<=b.height-W){Ae.bindFramebuffer(I.FRAMEBUFFER,ye);let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(G,te,ne,W,Kt.convert(Ct),Kt.convert(ht),0);let wt=H!==null?He.get(H).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,wt);let qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await gg(I,qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(Ge),I.deleteSync(qt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,te=0){b.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let ne=Math.pow(2,-te),W=Math.floor(b.image.width*ne),Ce=Math.floor(b.image.height*ne),Re=G!==null?G.x:0,ye=G!==null?G.y:0;C.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,te,0,0,Re,ye,W,Ce),Ae.unbindTexture()};let Os=I.createFramebuffer(),ha=I.createFramebuffer();this.copyTextureToTexture=function(b,G,te=null,ne=null,W=0,Ce=null){b.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,b=arguments[1],G=arguments[2],Ce=arguments[3]||0,te=null),Ce===null&&(W!==0?(Wa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=W,W=0):Ce=0);let Re,ye,ce,Ct,ht,Ge,wt,qt,un,yn=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(te!==null)Re=te.max.x-te.min.x,ye=te.max.y-te.min.y,ce=te.isBox3?te.max.z-te.min.z:1,Ct=te.min.x,ht=te.min.y,Ge=te.isBox3?te.min.z:0;else{let di=Math.pow(2,-W);Re=Math.floor(yn.width*di),ye=Math.floor(yn.height*di),b.isDataArrayTexture?ce=yn.depth:b.isData3DTexture?ce=Math.floor(yn.depth*di):ce=1,Ct=0,ht=0,Ge=0}ne!==null?(wt=ne.x,qt=ne.y,un=ne.z):(wt=0,qt=0,un=0);let Qt=Kt.convert(G.format),bt=Kt.convert(G.type),fi;G.isData3DTexture?(C.setTexture3D(G,0),fi=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),fi=I.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),fi=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Tn=I.getParameter(I.UNPACK_ROW_LENGTH),us=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ts=I.getParameter(I.UNPACK_SKIP_PIXELS),_i=I.getParameter(I.UNPACK_SKIP_ROWS),yi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,yn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);let Mn=b.isDataArrayTexture||b.isData3DTexture,si=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let di=He.get(b),zi=He.get(G),ns=He.get(di.__renderTarget),$o=He.get(zi.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,ns.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,$o.__webglFramebuffer);for(let vs=0;vs<ce;vs++)Mn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.get(b).__webglTexture,W,Ge+vs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.get(G).__webglTexture,Ce,un+vs)),I.blitFramebuffer(Ct,ht,Re,ye,wt,qt,Re,ye,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||He.has(b)){let di=He.get(b),zi=He.get(G);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Os),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,ha);for(let ns=0;ns<ce;ns++)Mn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,di.__webglTexture,W,Ge+ns):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,di.__webglTexture,W),si?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zi.__webglTexture,Ce,un+ns):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zi.__webglTexture,Ce),W!==0?I.blitFramebuffer(Ct,ht,Re,ye,wt,qt,Re,ye,I.COLOR_BUFFER_BIT,I.NEAREST):si?I.copyTexSubImage3D(fi,Ce,wt,qt,un+ns,Ct,ht,Re,ye):I.copyTexSubImage2D(fi,Ce,wt,qt,Ct,ht,Re,ye);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else si?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(fi,Ce,wt,qt,un,Re,ye,ce,Qt,bt,yn.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(fi,Ce,wt,qt,un,Re,ye,ce,Qt,yn.data):I.texSubImage3D(fi,Ce,wt,qt,un,Re,ye,ce,Qt,bt,yn):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,wt,qt,Re,ye,Qt,bt,yn.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,wt,qt,yn.width,yn.height,Qt,yn.data):I.texSubImage2D(I.TEXTURE_2D,Ce,wt,qt,Re,ye,Qt,bt,yn);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,us),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ts),I.pixelStorei(I.UNPACK_SKIP_ROWS,_i),I.pixelStorei(I.UNPACK_SKIP_IMAGES,yi),Ce===0&&G.generateMipmaps&&I.generateMipmap(fi),Ae.unbindTexture()},this.copyTextureToTexture3D=function(b,G,te=null,ne=null,W=0){return b.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,b=arguments[2],G=arguments[3],W=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,te,ne,W)},this.initRenderTarget=function(b){He.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){L=0,N=0,H=null,Ae.reset(),Ln.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}};var ff={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Es=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Tb=new Vo(-1,1,1,-1,0,1),kp=class extends In{constructor(){super(),this.setAttribute("position",new Gn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gn([0,2,0,0,2,0],2))}},Ab=new kp,ua=class{constructor(e){this._mesh=new _n(Ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Tb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ko=class extends Es{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ir.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ua(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xc=class extends Es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},df=class extends Es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Be);this._width=n.width,this._height=n.height,t=new xi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ko(ff),this.copyPass.material.blending=Js,this.clock=new ka}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xc!==void 0&&(a instanceof xc?n=!0:a instanceof df&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mf=class extends Es{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ev={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Jo=class i extends Es{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xi(r,a,{type:Qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new xi(r,a,{type:Qi});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new xi(r,a,{type:Qi});f.texture.name="UnrealBloomPass.v"+m,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=ev;this.highPassUniforms=Ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new Be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ff;this.copyUniforms=Ir.clone(h.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Bt,this.oldClearAlpha=1,this.basic=new cr,this.fsQuad=new ua(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Jo.BlurDirectionX=new Be(1,0);Jo.BlurDirectionY=new Be(0,1);var tv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gf=class extends Es{constructor(){super();let e=tv;this.uniforms=Ir.clone(e.uniforms),this.material=new rc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ua(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xn.getTransfer(this._outputColorSpace)===Nn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bs={name:"D\xFCcker",ort:"Stadtlohn",pfad:"duecker",spektrum:{"0":["#c92a15",.7],"3":["#6ab023",.65]},worte:{funke:"Stadtlohn, 1904",fest:["Zeigen, was ein D\xFCcker <em>aush\xE4lt</em>.","Unser <em>Film</em> geh\xF6rt nach ganz oben.","Die Maschine von <em>allen Seiten</em> zeigen.","Unsere <em>Reichweite</em> zeigen.","<em>Technik</em> einfach erkl\xE4ren.","Schnell sehen, was ans Fahrzeug <em>passt</em>.","120 Jahre, die man <em>sp\xFCrt</em>.","Wissen, wo man uns <em>trifft</em>.","Eine Vorf\xFChrung <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auch im <em>Ausland</em> verstanden werden.","Neue <em>Leute</em> f\xFCrs Werk finden."],versteckt:["Drei Arme <em>gleichzeitig</em> zeigen.","Zeigen, dass wir selbst <em>entwickeln</em>.","<em>Service</em>, der erreichbar ist.","Kommunen sollen uns <em>vertrauen</em>.","Neuheiten <em>zuerst</em> bei uns sehen.","Zeigen, dass wir an <em>Insekten</em> denken.","Ersatzteile <em>schnell</em> finden.","Unser <em>Rot</em> soll leuchten.","Stolz auf <em>Stadtlohn</em>.","H\xE4ndler sollen uns gern <em>zeigen</em>.","Stark wie unsere <em>Maschinen</em>.","Nicht wie jeder <em>Katalog</em>.","Man soll die Maschinen <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],allgemeineDazu:14,linie:["Euer Film 2026 l\xE4uft ganz oben.","Euer M\xE4harm in 3D zum Drehen.","Der Arm f\xE4hrt aus: 7,80 m quer durchs Bild.","Punkte am Arm erkl\xE4ren die Technik.","Fahrzeug w\xE4hlen, passenden Arm sehen.","Eure Geschichte als Stra\xDFe: 1904 bis heute.","H\xE4ndler und Vorf\xFChrungen auf einer Karte.","Ein Knopf \xFCberall: Vorf\xFChrung anfragen."]},konzept:["Kraft und Reichweite","Stadtlohn, seit 1904","Rot am Stra\xDFenrand","der Arm f\xE4hrt aus","das wird schon gehen","die k\xF6nnen das","zur Vorf\xFChrung"],station:{weite:7.8,hinweis:"Scrollen: den Arm selbst ausfahren",knopf:"Vorf\xFChrung anfragen",rot:"#c92a15",gruen:"#6ab023",leitText:"eure Maschinen in Bewegung, zum Anfassen"}};var Lr=Math.PI/180,mt={sx:.55,sy:1.05,sz:1.6,l1:2.2,l2:2.3,l3:1,tele:1.78,kopf:1.2},_c=[[0,104,-100,-52,0],[.3,62,-96,-30,0],[.6,38,-30,-40,0],[.76,24,-11,-48,0],[1,24,-11,-48,1]],Cb=[20,-15.2,-50,1],hi={schwenk:[.12,.3],rot:[.25,.4],arm:[.4,.65],senken:[.655,.7],fahrt:[.695,.845],raus:[.925,.995]},vf={weg:6.4,laenge:51,zone:[8.5,46],breite:5.2,leit:3,licht:[[0,0],[.085,2.6],[.13,8],[.3,44],[.92,46],[1,51]],baue(i){let{szene:e,kamera:t,weich:n,klemme:s,v3:r,BAHN_X:a,S_ST:o,LEICHT:l,ADD:u,KUNDE:h}=i,m=h.station||{},p=o+20.5,f=a-1.3,y=a-2.6,S=m.weite||7.8,x=new Bt(m.rot||"#c92a15"),g=new Bt(m.gruen||"#6ab023"),F={uFuell:{value:0},uGlimm:{value:0},uTag:{value:0}},R=(Ze,We,yt)=>Ze+(We-Ze)*yt;function E(Ze,We,yt,Vt){return new Yt({transparent:!0,uniforms:{uF:{value:new Bt(Ze)},uRot:{value:x},uFuell:F.uFuell,uGlimm:F.uGlimm,uTag:F.uTag,uRand:{value:y},uL:{value:new O(We??-1,yt??-1,Vt||1)}},vertexShader:`varying vec3 vN; varying vec3 vW; varying float vX;
          void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vX = position.x; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform vec3 uF; uniform vec3 uRot; uniform float uFuell; uniform float uGlimm; uniform float uTag; uniform vec3 uL; uniform float uRand;
          varying vec3 vN; varying vec3 vW; varying float vX;
          void main() {
            vec3 n = normalize(vN), v = normalize(cameraPosition - vW), f = uF; float kante = 0.0;
            if (uL.x >= 0.0) { float l = mix(uL.x, uL.y, clamp(vX / uL.z + .5, 0.0, 1.0)); f = mix(uF, uRot, smoothstep(uFuell + .012, uFuell - .012, l));
              kante = exp(-abs(l - uFuell) * 70.0) * smoothstep(0.0, .02, uFuell) * (1.0 - smoothstep(.985, 1.0, uFuell)); }
            vec3 L = normalize(vec3(-.62, -.34, .7)); float licht = max(dot(n, L), 0.0), himmel = .5 + .5 * n.z, unten = .5 - .5 * n.z, glanz = pow(max(dot(reflect(-L, n), v), 0.0), 22.0);
            vec3 boden = mix(vec3(.30, .62, .22) * .45, vec3(1.0, .42, .13), smoothstep(uRand - 1.2, uRand + .4, vW.x)) * exp(-max(vW.z - .3, 0.0) * .28);
            float saum = pow(1.0 - max(dot(n, v), 0.0), 3.0);
            vec3 c = f * uTag * (.05 + .74 * licht + .16 * himmel) + (f * .85 + .03) * boden * unten * uGlimm * 1.5 + vec3(.5, .62, .9) * saum * .16 * uTag + vec3(1.0, .93, .85) * glanz * .16 * uTag + vec3(1.0, .5, .28) * kante * 1.6;
            gl_FragColor = vec4(c, 1.0); }`})}let D=(Ze,We,yt,Vt,cn,Xn)=>{let En=new _n(We,yt);return En.position.set(Vt||0,cn||0,Xn||0),En.renderOrder=40,Ze.add(En),En},L=(Ze,We,yt)=>new sa(Ze,We,yt),N=(Ze,We,yt)=>{let Vt=new jl(Ze,Ze,We,yt||20);return Vt.rotateZ(Math.PI/2),Vt};function H(Ze,We,yt){let Vt=document.createElement("canvas");Vt.width=Ze,Vt.height=We,yt(Vt.getContext("2d"),Ze,We);let cn=new Xl(Vt);return cn.colorSpace=ti,cn}let T=new Hi;T.rotation.z=Math.PI,T.position.set(f,-p,0),T.visible=!1,e.add(T);let w=E("#171b22"),P=E("#090a0e"),ae=E("#22344a"),Y=E("#2a2f37");D(T,L(2,4.6,.45),w,0,-2.6,.8),D(T,L(2.15,1.7,1.5),w,0,-1.45,1.85),D(T,L(1.86,.04,.78),ae,0,-.585,2.12),D(T,L(1.85,.95,.62),w,0,-.2,1.36),D(T,L(1.2,.03,.4),Y,0,.285,1.38),D(T,L(2.2,.22,.3),Y,0,.3,.78),D(T,L(2.2,2.5,.5),w,0,-3.65,1.4),D(T,L(.04,1,.62),ae,1.08,-1.4,2.16),D(T,L(.04,1,.62),ae,-1.08,-1.4,2.16),D(T,L(.5,1.5,.1),Y,.92,-1,1.2),D(T,L(.5,1.5,.1),Y,-.92,-1,1.2),D(T,L(.3,.06,.2),Y,1.3,-.62,2.2),D(T,L(.3,.06,.2),Y,-1.3,-.62,2.2),D(T,L(1.5,.3,.08),Y,0,-1.2,2.64);let ie=[[.92,-1],[-.92,-1],[.92,-3.9],[-.92,-3.9]].map(Ze=>{let We=new Hi;return We.position.set(Ze[0],Ze[1],.56),T.add(We),D(We,N(.56,.42,28),P),D(We,N(.3,.44,16),Y),D(We,L(.46,.07,.5),Y),We}),ge=H(128,128,(Ze,We)=>{let yt=Ze.createRadialGradient(We/2,We/2,0,We/2,We/2,We/2);yt.addColorStop(0,"rgba(255,255,255,1)"),yt.addColorStop(.25,"rgba(255,255,255,.35)"),yt.addColorStop(1,"rgba(255,255,255,0)"),Ze.fillStyle=yt,Ze.fillRect(0,0,We,We)}),ee=(Ze,We,yt,Vt)=>{let cn=new Gl(new Bo({map:ge,blending:Fs,depthWrite:!1,transparent:!0}));return cn.position.set(Ze,We,yt),cn.scale.setScalar(Vt),cn.renderOrder=47,T.add(cn),cn},oe=[ee(.72,.34,1.2,.5),ee(-.72,.34,1.2,.5)],le=[ee(.68,-1.2,2.74,.42),ee(-.68,-1.2,2.74,.42)],Le=new _n(new Vi(3.6,7.2),new cr({transparent:!0,depthTest:!1,depthWrite:!1,color:0,map:H(64,128,(Ze,We,yt)=>{let Vt=Ze.createRadialGradient(We/2,yt/2,0,We/2,yt/2,yt/2);Vt.addColorStop(0,"rgba(0,0,0,.92)"),Vt.addColorStop(.55,"rgba(0,0,0,.8)"),Vt.addColorStop(1,"rgba(0,0,0,0)"),Ze.save(),Ze.scale(1,1),Ze.fillStyle=Vt,Ze.fillRect(0,0,We,yt),Ze.restore()})}));Le.position.set(0,-2.4,.02),Le.renderOrder=30,T.add(Le);let ze="#5d626a";D(T,L(2.5,.3,.34),E(ze,.005,.005),0,.62,.67),D(T,L(2.5,.22,.16),E(ze,.005,.005),0,.62,.36),D(T,L(.32,.34,.3),E(ze,.01,.01),mt.sx,.86,.68);let Qe=H(64,128,(Ze,We,yt)=>{Ze.fillStyle="#f2f2ee",Ze.fillRect(0,0,We,yt),Ze.fillStyle="#c4161c";for(let Vt=-4;Vt<8;Vt+=2)Ze.beginPath(),Ze.moveTo(0,Vt*32),Ze.lineTo(We,Vt*32+64),Ze.lineTo(We,Vt*32+96),Ze.lineTo(0,Vt*32+32),Ze.fill()}),zt=[1.09,-1.09].map(Ze=>{let We=new Vi(.28,.56);return We.rotateX(-Math.PI/2),D(T,We,new cr({map:Qe,transparent:!0}),Ze,.775,.74)}),mn=D(T,L(1.05,.3,.3),E(ze,.01,.06,1.05),mt.sx,mt.sy,1.075);mn.rotation.y=-Math.PI/2;let de=new Hi;de.position.set(mt.sx,mt.sy,mt.sz),T.add(de),D(de,L(mt.l1,.2,.26),E(ze,.06,.36,mt.l1),mt.l1/2,0,0),D(de,L(.46,.26,.34),E(ze,.06,.08,.46),.2,0,0),D(de,L(.5,.27,.32),E(ze,.34,.36,.5),mt.l1-.2,0,0),D(de,L(mt.l1-.7,.05,.035),P,mt.l1/2,.06,.148),D(de,N(.13,.3,16).rotateZ(Math.PI/2),Y,0,0,0);let Ue=new Hi;Ue.position.set(mt.l1,0,0),de.add(Ue),D(Ue,L(mt.l2,.19,.22),E(ze,.37,.62,mt.l2),mt.l2/2,0,0),D(Ue,L(.44,.25,.3),E(ze,.37,.39,.44),.2,0,0),D(Ue,L(.16,.23,.27),E(ze,.61,.62,.16),mt.l2-.08,0,0),D(Ue,L(mt.l2-.7,.05,.035),P,mt.l2/2,.06,.128),D(Ue,N(.12,.3,16).rotateZ(Math.PI/2),Y,0,0,0);let gt=D(Ue,L(mt.l2,.13,.15),E(ze,.5,.76,mt.l2),mt.l2/2,0,0),Te=new Hi;Te.position.set(mt.l2,0,0),Ue.add(Te),D(Te,L(mt.l3,.13,.16),E(ze,.76,.87,mt.l3),mt.l3/2,0,0),D(Te,N(.1,.26,16).rotateZ(Math.PI/2),Y,0,0,0);let ft=new Hi;ft.position.set(mt.l3,0,0),Te.add(ft),D(ft,L(mt.kopf,.62,.3),E(ze,.87,1,mt.kopf),0,0,-.3),D(ft,L(.9,.4,.1),E(ze,.88,.99,.9),0,.02,-.11),D(ft,L(.18,.18,.22),Y,0,0,-.02),D(ft,L(.04,.66,.36),P,mt.kopf/2+.02,0,-.32),D(ft,L(.04,.66,.36),P,-mt.kopf/2-.02,0,-.32),D(ft,N(.085,mt.kopf,14),Y,0,-.36,-.43),D(ft,L(mt.kopf,.03,.14),P,0,.32,-.43);let Ot=[0,1,2].map(()=>({rohr:D(T,L(1,.12,.12),Y),stange:D(T,L(1,.055,.055),E("#8b9098"))}));function Lt(Ze,We,yt,Vt,cn,Xn){let En=Math.hypot(Vt-We,cn-yt),gs=-Math.atan2(cn-yt,Vt-We),es=Math.min(En*.62,1.15);Ze.stange.position.set((We+Vt)/2,Xn,(yt+cn)/2),Ze.stange.rotation.y=gs,Ze.stange.scale.x=En,Ze.rohr.position.set(We+(Vt-We)/En*es/2,Xn,yt+(cn-yt)/En*es/2),Ze.rohr.rotation.y=gs,Ze.rohr.scale.x=es}let kt=new In;kt.setAttribute("position",new At(new Float32Array(18),3));let Se=new Ss(kt,new Ba({color:16777215,transparent:!0,opacity:0,blending:Fs,depthWrite:!1}));Se.renderOrder=46,Se.frustumCulled=!1,T.add(Se);let Oe=2.25,I=l?9e3:24e3,St=new Float32Array(I*6),ke=new Float32Array(I*2),ct=new Float32Array(I*2),Ae=new Float32Array(I*2),vt=7,He=()=>(vt=vt*16807%2147483647,vt/2147483647);for(let Ze=0;Ze<I;Ze++){let We=He()<.38,yt=We?f-(S-.6)+(He()-.5)*3.6:y-.15-He()*10.5,Vt=-p+(He()<.68?-24+He()*38:14+He()*50),cn=.42+.5*He()*He(),Xn=He();St.set([yt,Vt,0,yt,Vt,0],Ze*6),ke[Ze*2+1]=1,ct[Ze*2]=ct[Ze*2+1]=cn,Ae[Ze*2]=Ae[Ze*2+1]=Xn}let C=new In;C.setAttribute("position",new At(St,3)),C.setAttribute("aT",new At(ke,1)),C.setAttribute("aH",new At(ct,1)),C.setAttribute("aK",new At(Ae,1));let M={uZeit:{value:0},uKopfY:{value:0},uStartY:{value:-p-mt.sy},uSchnitt:{value:0},uX0:{value:f-S},uX1:{value:f-S+mt.kopf},uDa:{value:0},uFrontY:{value:0},uGruen:{value:g}},J=new Ss(C,new Yt(Object.assign({},u,{depthTest:!0,uniforms:M,vertexShader:`attribute float aT; attribute float aH; attribute float aK;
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA, 0.0, 20.0), 1.0); }"})));J.renderOrder=45,J.frustumCulled=!1,J.visible=!1,e.add(J);let he=new In;he.setAttribute("position",new At(new Float32Array(12),3));let we=new Ss(he,new Ba({color:new Bt(.75,1,.6),transparent:!0,opacity:0,blending:Fs,depthWrite:!1}));we.renderOrder=46,we.frustumCulled=!1,we.visible=!1,e.add(we);let ve=document.querySelector("main.lw"),rt=document.createElement("div");rt.className="dk-seite",rt.setAttribute("aria-hidden","true"),rt.innerHTML='<div class="dk-leiste"><b>'+(h.name||"")+'</b><span class="dk-nav"><i>Maschinen</i><i>Vorf\xFChrung</i><i>Unternehmen</i></span><span class="dk-knopf">'+(m.knopf||"Vorf\xFChrung anfragen")+'</span></div><p class="dk-hinweis"><i></i>'+(m.hinweis||"Scrollen: den Arm selbst ausfahren")+"</p>";let Ve=document.createElement("p");Ve.className="dk-mass",Ve.setAttribute("aria-hidden","true"),Ve.innerHTML="<b>0,00 m</b><span>Arbeitsweite ab Fahrzeugmitte</span>",ve&&(ve.appendChild(rt),ve.appendChild(Ve));let ot=Ve.querySelector("b"),sn=rt.querySelector(".dk-hinweis"),Ne=document.querySelector("[data-lw-zahl]"),je=Ne?+Ne.getAttribute("data-lw-zahl"):0,Rt="",dt="",ut=r(),on=r(),Kt=r(),Ln=r(),z=new ii,tt=new ii,fe=new Wn,xe=r(),$e=[0,0,0,0],Pe=-1,Ft=0,hn={zu:"aus",wirbel:-1};function qn(Ze){let We=0;for(;We<_c.length-2&&Ze>_c[We+1][0];)We++;let yt=_c[We],Vt=_c[We+1],cn=s((Ze-yt[0])/(Vt[0]-yt[0]),0,1),Xn=cn*cn*(3-2*cn);for(let En=0;En<4;En++)$e[En]=R(yt[En+1],Vt[En+1],En===3?cn:R(cn,Xn,.6));return $e}function rn(Ze){let We=Ze[0]*Lr,yt=Ze[1]*Lr,Vt=Ze[2]*Lr,cn=mt.l2+Ze[3]*mt.tele;return[mt.sx+mt.l1*Math.cos(We)+cn*Math.cos(yt)+mt.l3*Math.cos(Vt),mt.sz+mt.l1*Math.sin(We)+cn*Math.sin(yt)+mt.l3*Math.sin(Vt)]}let ui=rn(_c[0].slice(1))[0]+mt.kopf/2,Ai=1.78;return{groesse(Ze){Ai=Ze},bild(Ze){let We=Ze.t,yt=We>.09&&We<.999;T.visible=J.visible=we.visible=yt;let Vt=n(.115,.165,We)*(1-n(hi.raus[0],hi.raus[1],We)),cn=n(.93,.995,We);if(Ze.ton&&Ze.ton.ereignis){let Ge=We<=.02||We>.93?"aus":We<hi.arm[0]?"ruhe":We<hi.senken[0]?"wirbel":We<hi.senken[1]?"stopp":"finale",wt=Math.round(s((We-hi.arm[0])/(hi.arm[1]-hi.arm[0]),0,1)*16)/16;wt!==hn.wirbel&&(hn.wirbel=wt,Ze.ton.ereignis("station-wirbel",wt)),Ge!==hn.zu&&(hn.zu=Ge,Ze.ton.ereignis("station",Ge))}if(rt.style.opacity=(n(.27,.33,We)*(1-n(.895,.93,We))).toFixed(3),!yt){Ve.style.opacity=0;return}F.uGlimm.value=n(p-4,p+6,Ze.front)*(1-cn),F.uTag.value=.85*n(.15,.34,We)*(1-cn),F.uFuell.value=s((We-hi.rot[0])/(hi.rot[1]-hi.rot[0]),0,1);let Xn=F.uTag.value,En=F.uGlimm.value;oe.forEach(Ge=>Ge.material.color.setRGB(1.05*Xn+.12*En,.97*Xn+.1*En,.78*Xn+.08*En)),le.forEach((Ge,wt)=>{let qt=Math.pow(Math.max(0,Math.sin(Ze.zeit*5.2+wt*Math.PI)),6);Ge.material.color.setRGB(1.6*qt*Xn,.75*qt*Xn,.08*qt*Xn)}),zt.forEach(Ge=>Ge.material.color.setScalar(.06+.5*Xn+.2*En)),Le.material.opacity=En*.9;let gs=s((We-hi.arm[0])/(hi.arm[1]-hi.arm[0]),0,1),es=n(hi.senken[0],hi.senken[1],We),zs=Ze.dt>.25||Pe<0?1:1-Math.exp(-Ze.dt*5.5);Pe=Pe<0?gs:Pe+(gs-Pe)*zs,Ft+=(es-Ft)*zs;let cs=qn(Pe),Dr=Ft*Ft*(3-2*Ft);for(let Ge=0;Ge<4;Ge++)cs[Ge]=R(cs[Ge],Cb[Ge],Dr);let Ri=cs[0]*Lr,Ci=cs[1]*Lr,Os=cs[2]*Lr,ha=cs[3]*mt.tele;de.rotation.y=-Ri,Ue.rotation.y=-(Ci-Ri),gt.position.x=mt.l2/2+ha,Te.position.x=mt.l2+ha,Te.rotation.y=-(Os-Ci),ft.rotation.y=Os;let b=mt.sx+mt.l1*Math.cos(Ri),G=mt.sz+mt.l1*Math.sin(Ri);Lt(Ot[0],mt.sx+.2,mt.sz-.82,mt.sx+.95*Math.cos(Ri)+.12*Math.sin(Ri),mt.sz+.95*Math.sin(Ri)-.12*Math.cos(Ri),mt.sy+0),Lt(Ot[1],mt.sx+1.15*Math.cos(Ri)-.15*Math.sin(Ri),mt.sz+1.15*Math.sin(Ri)+.15*Math.cos(Ri),b+.8*Math.cos(Ci)-.13*Math.sin(Ci),G+.8*Math.sin(Ci)+.13*Math.cos(Ci),mt.sy);{let Ge=mt.l2+ha,wt=b+Ge*Math.cos(Ci),qt=G+Ge*Math.sin(Ci);Lt(Ot[2],wt-.85*Math.cos(Ci)-.12*Math.sin(Ci),qt-.85*Math.sin(Ci)+.12*Math.cos(Ci),wt+.34*Math.cos(Os)-.1*Math.sin(Os),qt+.34*Math.sin(Os)+.1*Math.cos(Os),mt.sy)}let te=rn(cs),ne=te[0]+mt.kopf/2,W=S*s((ne-ui)/(S-ui),0,1),Ce=7.2*n(hi.fahrt[0],hi.fahrt[1],We)+.9*n(hi.fahrt[1],1,We),Re=-p-Ce;T.position.y=Re,ie.forEach(Ge=>{Ge.rotation.x=Ce/.56});{let Ge=he.attributes.position.array,wt=M.uStartY.value+.4,qt=Math.min(wt,Re-mt.sy+.3),un=M.uX0.value,yn=M.uX1.value;Ge.set([un,wt,.15,un,qt,.15,yn,wt,.15,yn,qt,.15]),he.attributes.position.needsUpdate=!0,we.material.opacity=.85*Dr*n(.3,1.2,wt-qt)*(1-cn)}M.uZeit.value=Ze.zeit,M.uKopfY.value=Re-mt.sy,M.uSchnitt.value=Dr,M.uFrontY.value=-Ze.front,M.uDa.value=(l?.7:.55)*n(.14,.3,We)*(1-cn);let ye=kt.attributes.position.array,ce=Math.max(ne,.02);ye.set([0,Oe,.04,ce,Oe,.04,0,Oe-.28,.04,0,Oe+.28,.04,ce,Oe-.28,.04,ce,Oe+.28,.04]),kt.attributes.position.needsUpdate=!0;let Ct=n(.385,.42,We)*(1-n(.86,.9,We));Se.material.opacity=Ct*.75;let ht=W.toFixed(2).replace(".",",")+" m";if(ht!==Rt&&(Rt=ht,ot.textContent=ht),sn.style.opacity=(n(.36,.4,We)*(1-n(.58,.64,We))).toFixed(3),Ne){let Ge=Math.round(je*n(.845,.885,We)),wt=Ge.toLocaleString("de-DE");wt!==dt&&(dt=wt,Ne.textContent=wt)}if(Vt>0){let Ge=Ai>=1.25?45:s(2*Math.atan(Math.tan(27*Lr)/Ai)/Lr,45,92),wt=Ai<1,qt=s((wt?9.5:10.9)/(2*Math.tan(Ge*Lr/2)*Ai),7.4,15.5),un=n(hi.schwenk[0],hi.schwenk[1],We),yn=n(.37,.6,We),Qt=n(.67,.82,We),bt=n(.845,.96,We),fi=qt*R(.84,1,yn),Tn=-p-mt.sy-fi-.93*Ce-1.4*Qt-2.2*bt,us=f-R(.9,wt?4:3.45,yn)-1.3*Qt+Ze.zx*.35,ts=R(1.8,1.95,yn)+1.2*Qt+.8*bt-Ze.zy*.2+Math.sin(Ze.zeit*.31)*.03,_i=-(o+5.5),yi=un*un*(3-2*un);ut.set(R(a,us,un),R(_i,Tn,un),R(8.5,ts,yi)),on.set(R(a,f-R(.7,wt?4.1:3.55,yn),un),R(_i-1.5,Re-mt.sy,un),R(0,R(2,1.5,yn)-.45*Qt,un)),Kt.set(0,1-un,un).normalize(),Ln.copy(t.position),z.copy(t.quaternion),fe.lookAt(ut,on,Kt),tt.setFromRotationMatrix(fe),t.position.copy(Ln).lerp(ut,Vt),t.quaternion.copy(z).slerp(tt,Vt)}Ve.style.opacity=Ct.toFixed(3)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"",r=e.getAttribute("data-lw-klang")||"o";function a(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){a("ruhig");return}let o=null;try{o=document.createElement("canvas").getContext("webgl2")}catch{}if(!o){a("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),u=O,h=(c,d,_)=>new u(c,d,_),m=Math.PI*2,p=(c,d,_)=>Math.min(_,Math.max(d,c)),f=(c,d,_)=>{let v=p((_-c)/(d-c),0,1);return v*v*(3-2*v)},y=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),S=()=>{let c=0;for(let d=0;d<4;d++)c+=y();return(c-2)*.87},x=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new Bt().setRGB(c[0],c[1],c[2],ti));function g(c,d){c=p(c,0,1)*6;let _=Math.min(5,Math.floor(c));return(d||new Bt).copy(x[_]).lerp(x[_+1],c-_)}Object.keys(Bs.spektrum||{}).forEach(function(c){let d=Bs.spektrum[c],_=new Bt().setStyle(d[0],ti),v={};_.getRGB(v,ti);let A=Math.max(v.r,v.g,v.b,.001);_.setRGB(v.r/A,v.g/A,v.b/A,ti),x[+c]&&x[+c].lerp(_,p(+d[1],0,1))});let F=new Bt(1,.97,.92),R=c=>1.47+.15*c,E=1.05,D={x:0,z:.34};function L(c){let d=[];for(let _=0;_<3;_++){let v=c+_*m/3;d.push([D.x+E*Math.cos(v),D.z+E*Math.sin(v)])}return d}function N(c,d,_,v,A,U){let V=-(c*_+d*v),X=A/U,B=1-X*X*(1-V*V);if(B<0)return null;let j=X*V-Math.sqrt(B);return[X*c+j*_,X*d+j*v]}function H(c,d){let _=L(c),v=-50,A=0,U=1,V=0,X=!1,B=[];for(let j=0;j<6;j++){let Q=null;for(let _e=0;_e<3;_e++){let Xe=_[_e],De=_[(_e+1)%3],Ie=De[0]-Xe[0],qe=De[1]-Xe[1],lt=U*qe-V*Ie;if(Math.abs(lt)<1e-9)continue;let nt=((Xe[0]-v)*qe-(Xe[1]-A)*Ie)/lt,en=((Xe[0]-v)*V-(Xe[1]-A)*U)/lt;if(nt>1e-6&&en>=0&&en<=1&&(!Q||nt<Q.t)){let pt=qe,Mt=-Ie,Pt=Math.hypot(pt,Mt);pt/=Pt,Mt/=Pt;let tn=(Xe[0]+De[0])/2-D.x,An=(Xe[1]+De[1])/2-D.z;pt*tn+Mt*An<0&&(pt=-pt,Mt=-Mt),Q={t:nt,nx:pt,nz:Mt,s:en,k:_e}}}if(!Q)return null;if(v+=U*Q.t,A+=V*Q.t,B.push([v,A,Q.s,Q.k]),X){let _e=N(U,V,-Q.nx,-Q.nz,d,1);if(_e)return{ein:B[0],aus:[v,A],d:_e};let Xe=U*Q.nx+V*Q.nz;U-=2*Xe*Q.nx,V-=2*Xe*Q.nz}else{let _e=N(U,V,Q.nx,Q.nz,1,d);if(!_e)return null;U=_e[0],V=_e[1],X=!0}}return null}let T=0,w=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let d=H(c,R(.5));if(!d)continue;let _=Math.atan2(d.d[1],d.d[0]);_>.2&&_<w&&d.ein[2]>.3&&d.ein[2]<.7&&(w=_,T=c)}let P={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Bs.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ae=c=>p((c-P.geburt[0])/(P.geburt[1]-P.geburt[0]),0,1),Y=P.bruch,ie=P.ideen[1]+8e-4,ge={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Bs.worte){let c=Bs.worte;c.funke&&(ge.funke=c.funke),c.fest&&(ge.fest=c.fest),c.linie&&c.linie.length===8&&(ge.linie=c.linie),c.versteckt&&(ge.versteckt=c.versteckt.concat(ge.versteckt.slice(0,c.allgemeineDazu||0)))}let ee=Bs.konzept&&Bs.konzept.length===7?Bs.konzept:null,oe=7,le=l?.4:.25,Le=vf&&vf.baue?vf:null,ze=.875,Qe=Le?Le.weg*100/1400:0,zt=1+Qe,mn=c=>c>ze?c+Qe:c,de=c=>c<=ze?c:c<=ze+Qe?ze:c-Qe,Ue=c=>Qe?p((c-ze)/Qe,0,1):0,gt=c=>/^s3:/.test(c)?ze+parseFloat(c.slice(3))*Qe:mn(+c),Te=-22,ft=[28,45],Ot=60,Lt=Le?Le.laenge:0,kt=Ot+Lt,Se=-18.5,Oe=-4.6,I=-8.6,St=3.6,ke=1.1,ct=c=>St*(1-.93*f(I,Oe,c)),Ae=Te+.8,vt=Se-.75,He=vt+.3,C=2.6,M=8,J=1.26,he=l?1.4:1.9,we=.55,ve=He+C+2.45,rt=c=>ve+c*J,Ve=8.6,ot=1,sn=.35,Ne=1.5,je=9.4,Rt=1,dt=je+(oe-1)*Rt,ut=c=>Ve+(c-3)*ot,on=c=>Ne*(c-3)*(c-3)/9,Kt=c=>2*Ne*(c-3)/(9*ot),Ln=c=>je+c*Rt,z=Math.ceil(kt/le)+1,tt=Math.ceil((dt+2)/le)+1,fe=c=>c/(oe-1),xe=[];for(let c=0;c<oe;c++)xe.push(H(T,R(fe(c))));let $e=xe[0].ein[0],Pe=[{s:ft[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ft[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Pe.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=g(c.u)});let Ft=Pe[1].unten_s+5,hn=Pe.slice(),qn=Le?{s:Ft+(Le.zone[0]+Le.zone[1])/2,b:Le.breite,h:Le.zone[1]-Le.zone[0],oben_s:Ft+Le.zone[0],unten_s:Ft+Le.zone[1],leit:Le.leit,leitText:Bs.station&&Bs.station.leitText||""}:null;qn&&hn.push(qn);let rn=new Float32Array(oe),ui=l?dt+1.05:dt+(ee?2.3:.15);function Ai(c,d,_){let v=hn[c];return d!==v.leit?0:c===hn.length-1?1-f(v.unten_s+.6,v.unten_s+3,_):1}let Ze=h(),We=h(),yt=[0,0,0,0];function Vt(c,d,_){let v=d.d[1]/d.d[0],A=d.aus[1],U=d.aus[0],V=ut(c),X=Ln(c),B=2*(U+(V-A)/v)-X,j=Math.max(X-B,.5),Q=p((_-B)/j,0,1);return _<=B?(yt[0]=A+v*(_-U),yt[1]=v):_>=X?(yt[0]=V,yt[1]=0):(yt[0]=A+v*(B-U)+v*(_-B-j*Q*Q*Q*(1-.5*Q)),yt[1]=v*(1-Q*Q*(3-2*Q))),yt[2]=Q,yt[3]=on(c)*f(B,X+1.5,_),yt}function cn(c,d,_,v,A){let U=_[c],V=f(1.5,6,d),X=(U.aus[0]+U.d[0]*d)*(1-V)+d*V,B=Vt(c,U,X),j=B[0],Q=B[1],_e=B[2],Xe=B[3],De=c===3?0:Xe/on(c);v.set(j,-X,Xe),A.set(1,Q,Kt(c)*De+.42*Math.sin(Math.PI*_e)).normalize();let Ie=c<oe-1?c+1:c-1;B=Vt(Ie,_[Ie],X);let qe=Math.max(.012,Math.hypot(B[0]-j,B[3]-Xe)/Math.sqrt(1+Q*Q)*.52),lt=Math.min(qe,sn)*(1+(c===Pe[0].leit?.78:.55)*rn[c]*f(je-1.2,je-.2,d)),nt=1-f(.8,1.15,qe/sn);for(let Mt=0;Mt<hn.length;Mt++){let Pt=hn[Mt],tn=Mt===hn.length-1;if(d<Pt.oben_s-7||!tn&&d>Pt.unten_s+6.4)continue;let An=f(Pt.oben_s-7,Pt.oben_s-.8,d)*(tn?1:1-f(Pt.unten_s+.8,Pt.unten_s+6.4,d)),Je=0,an=0;for(let kn=0;kn<oe;kn++){let Fe=1+1.4*Ai(Mt,kn,d);Je+=Fe,kn<c&&(an+=Fe)}let $t=1+1.4*Ai(Mt,c,d);Ze.set(Ve+((an+$t/2)/Je-.5)*Pt.b,-d,-.06),v.lerp(Ze,An),We.set(1,0,0),A.lerp(We,An).normalize(),lt+=($t/Je*Pt.b/2*1.02-lt)*An,nt=Math.max(nt,An)}let en=hn[hn.length-1].unten_s+.8,pt=p((d-en)/(kt-.15-en),0,1);return pt>0&&(v.x+=(Ve-v.x)*pt,v.z*=1-pt,lt=Math.max(.012,lt*(1-pt)*(1+1.8*pt))),[lt,nt]}let Xn=new Float32Array(z*oe*4),En=new Float32Array(z*oe*4),gs=h(),es=h(),zs=xe;function cs(c,d){zs=c;for(let _=0;_<oe;_++)for(let v=0;v<d;v++){let A=cn(_,v*le,c,gs,es),U=(_*z+v)*4;Xn[U]=gs.x,Xn[U+1]=gs.y,Xn[U+2]=gs.z,Xn[U+3]=A[0],En[U]=es.x,En[U+1]=es.y,En[U+2]=es.z,En[U+3]=A[1]}}cs(xe,z);function Dr(c){let d=new zo(c,z,oe,ms,Us);return d.minFilter=d.magFilter=$i,d.needsUpdate=!0,d}let Ri=Dr(Xn),Ci=Dr(En),Os=!1;function ha(c,d){let[_,v]=Pe,A=qn,U=1-Math.exp(-d*7),V=[f(ui,ui+.6,c)*(1-f(_.unten_s+2,_.unten_s+4,c)),f(_.unten_s+5.15,_.unten_s+5.75,c)*(1-f(v.unten_s+2,v.unten_s+4,c))];A&&V.push(f(v.unten_s+5.15,v.unten_s+5.75,c)*(1-f(A.unten_s+2,A.unten_s+4,c)));let X=!1,B=new Float32Array(oe);hn.forEach((j,Q)=>{B[j.leit]=Math.max(B[j.leit],V[Q])}),hn.map(j=>j.leit).filter((j,Q,_e)=>_e.indexOf(j)===Q).forEach(j=>{let Q=rn[j]+(B[j]-rn[j])*U;Math.abs(B[j]-Q)<.002&&(Q=B[j]),Q!==rn[j]&&(rn[j]=Q,X=!0)}),ce.uLeitA.value=rn[_.leit],ce.uLeitB.value=rn[v.leit],ce.uLeitC.value=A&&A.leit!==_.leit&&A.leit!==v.leit?rn[A.leit]:0,(X||!Os)&&(Os=!0,cs(zs,z),Ri.needsUpdate=!0,Ci.needsUpdate=!0)}let b=new uf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),G=window.devicePixelRatio||1,te=Math.min(G,l?1.5:2),ne=Math.min(G,l?1:1.25),W=(function(){let c=[te];[1.5,1.25,1].forEach(v=>{v<c[c.length-1]-.01&&v>=ne-.01&&c.push(v)});let d=c.map(v=>({pr:v,schein:1,menge:1})),_=c[c.length-1];return d.push({pr:_,schein:.62,menge:1},{pr:_,schein:.62,menge:.55}),d})(),Ce=1;b.setPixelRatio(W[0].pr),b.setClearColor(0,1);let Re=new Hl,ye=new Ji(45,1,.05,300),ce={uFront:{value:Te},uZeit:{value:0},uMaus:{value:new Be(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:x},tC:{value:Ri},tB:{value:Ci},uWelle0:{value:new On(0,0,0,-99)},uWelle1:{value:new On(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new On(0,22,0,0)},uStrahlL:{value:new On(0,0,0,0)},uRingL:{value:new On(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Ct=(c,d)=>{let _={};return c.forEach(v=>{_[v]=ce[v]}),Object.assign(_,d||{})},ht={blending:Fs,depthWrite:!1,depthTest:!1,transparent:!0},Ge=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,wt=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,qt=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,un=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,yn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${z}.0; const float NB = ${oe}.0; const float DS = ${le.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Pe[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Pe[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${qn?qn.leit:99}.0))) * uLeitC) * smoothstep(${(je-1.2).toFixed(2)}, ${(je-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(je-1.2).toFixed(2)}, ${(je-.2).toFixed(2)}, s); }`;(function(){let c=oe*z*2,d=new Float32Array(c),_=new Float32Array(c),v=new Float32Array(c),A=[];for(let pt=0,Mt=0;pt<oe;pt++)for(let Pt=0;Pt<z;Pt++)for(let tn=0;tn<2;tn++,Mt++)d[Mt]=Pt*le,_[Mt]=tn?1:-1,v[Mt]=pt;for(let pt=0;pt<oe;pt++)for(let Mt=0;Mt<z-1;Mt++){let Pt=(pt*z+Mt)*2;A.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}let U=new In;U.setAttribute("position",new At(new Float32Array(c*3),3)),U.setAttribute("aS",new At(d,1)),U.setAttribute("aU",new At(_,1)),U.setAttribute("aI",new At(v,1)),U.setIndex(A);let V=new _n(U,new Yt(Object.assign({side:wi,uniforms:Ct(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Ge+wt+yn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ge+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},ht)));V.frustumCulled=!1,V.renderOrder=3,Re.add(V),ce.bandHell=V.material.uniforms.uHell;let X=l?900:2600,B=X*2,j=new Float32Array(B),Q=new Float32Array(B),_e=new Float32Array(B),Xe=new Float32Array(B),De=new Float32Array(B),Ie=new Float32Array(B);for(let pt=0;pt<X;pt++){let Mt=Math.floor(y()*oe),Pt=y()*kt,tn=(y()*2-1)*.95,An=1.6+y()*3.4,Je=y()*100;for(let an=0;an<2;an++){let $t=pt*2+an;j[$t]=Mt,Q[$t]=Pt,_e[$t]=tn,Xe[$t]=An,De[$t]=Je,Ie[$t]=an}}let qe=new In;qe.setAttribute("position",new At(new Float32Array(B*3),3)),[["aI",j],["aS0",Q],["aU",_e],["aV",Xe],["aK",De],["aEnde",Ie]].forEach(pt=>qe.setAttribute(pt[0],new At(pt[1],1)));let lt=pt=>new Yt(Object.assign({uniforms:Ct(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ge+wt+yn+qt+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${kt.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${pt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:pt?un+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},ht)),nt=new Ss(qe,lt(!1)),en=new ra(qe,lt(!0));nt.frustumCulled=en.frustumCulled=!1,nt.renderOrder=en.renderOrder=4,Re.add(nt,en),ce.flussGroesse=en.material.uniforms.uGroesse})();let Qt=(function(){let c=l?240:420,d=c*2,_=new Float32Array(d),v=new Float32Array(d),A=[],U=He-.3,V=$e+.02;for(let Q=0;Q<c;Q++)for(let _e=0;_e<2;_e++)_[Q*2+_e]=U+(V-U)*Q/(c-1),v[Q*2+_e]=_e?1:-1;for(let Q=0;Q<c-1;Q++){let _e=Q*2;A.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}let X=new In;X.setAttribute("position",new At(new Float32Array(d*3),3)),X.setAttribute("aS",new At(_,1)),X.setAttribute("aSeite",new At(v,1)),X.setIndex(A);let B=[];for(let Q=0;Q<M;Q++)B.push(new On(99,0,99,0));let j=new _n(X,new Yt(Object.assign({side:wi,uniforms:Ct(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:B}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ge+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${M}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${M}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(He-.06).toFixed(3)}, ${(He+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},ht)));return j.frustumCulled=!1,j.renderOrder=6,j.visible=!1,Re.add(j),j})(),bt=.46,fi=h(1,0,0),Tn=h(0,Math.sin(bt),-Math.cos(bt)),us=h(0,Math.cos(bt),Math.sin(bt)),ts=l?.7:1.02,_i=.085,yi=new _n(new Vi(2*ts+1.8,2*ts+1.8),new Yt(Object.assign({side:wi,uniforms:{uZeit:ce.uZeit,uR:{value:ts},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:ts+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ge+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},ht)));yi.rotation.x=-Math.PI/2+bt,yi.renderOrder=5,yi.frustumCulled=!1,yi.visible=!1,Re.add(yi);let Mn=new _n(new Vi(1,1),new Yt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ht)));Mn.renderOrder=11,Mn.frustumCulled=!1,Mn.visible=!1,Re.add(Mn);let si=new _n(new Vi(16,16),new Yt(Object.assign({side:wi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},ht)));si.rotation.x=-Math.PI/2+bt,si.renderOrder=8,si.frustumCulled=!1,si.visible=!1,Re.add(si);let di=ge.linie.map((c,d)=>({text:c,j:d,seite:d%2?-1:1,p:[h(),h(),h(),h()],z:new On,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),zi=(function(){let c=l?56:90,d=M*c*2,_=new Float32Array(d),v=new Float32Array(d),A=new Float32Array(d),U=[];for(let j=0,Q=0;j<M;j++)for(let _e=0;_e<c;_e++)for(let Xe=0;Xe<2;Xe++,Q++)_[Q]=j,v[Q]=_e/(c-1),A[Q]=Xe?1:-1;for(let j=0;j<M;j++)for(let Q=0;Q<c-1;Q++){let _e=(j*c+Q)*2;U.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}let V=new In;V.setAttribute("position",new At(new Float32Array(d*3),3)),V.setAttribute("aJ",new At(_,1)),V.setAttribute("aT",new At(v,1)),V.setAttribute("aSeite",new At(A,1)),V.setIndex(U);let X=j=>di.map(Q=>Q.p[j]),B=new _n(V,new Yt(Object.assign({side:wi,uniforms:Ct(["uFront","uZeit"],{uP0:{value:X(0)},uP1:{value:X(1)},uP2:{value:X(2)},uP3:{value:X(3)},uZ:{value:di.map(j=>j.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${M}]; uniform vec3 uP1[${M}]; uniform vec3 uP2[${M}]; uniform vec3 uP3[${M}]; uniform vec4 uZ[${M}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ge+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},ht)));return B.frustumCulled=!1,B.renderOrder=6,B.visible=!1,Re.add(B),B})();function ns(c,d,_){let v=1-d,[A,U,V,X]=c.p;return _.set(v*v*v*A.x+3*v*v*d*U.x+3*v*d*d*V.x+d*d*d*X.x,v*v*v*A.y+3*v*v*d*U.y+3*v*d*d*V.y+d*d*d*X.y,v*v*v*A.z+3*v*v*d*U.z+3*v*d*d*V.z+d*d*d*X.z)}function $o(c){di.forEach(function(d,_){let v=rt(_),A=(c?.98:1.5)+(c?.1:.2)*(_*7%3)/2,U=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][_]*(c?.45:1),V=(c?1.75:2.05)+.14*(_*5%3),[X,B,j,Q]=d.p;Q.set(0,-(v-we),0),X.set(d.seite*A,Q.y+V,U),B.set(X.x*.42,X.y-.22,X.z*.42),j.copy(Q),j.y+=.95})}let vs=Mf();vs.visible=!1;let yc=l?8:16,Ts=14,fa=(function(){let c=yc*(Ts+1)*2,d=new Float32Array(c*3),_=new Float32Array(c*3),v=new Float32Array(c),A=new Float32Array(c),U=new Float32Array(c),V=new Float32Array(c),X=[];for(let _e=0;_e<yc;_e++)for(let Xe=0;Xe<=Ts;Xe++)for(let De=0;De<2;De++){let Ie=(_e*(Ts+1)+Xe)*2+De;v[Ie]=De?1:-1,A[Ie]=Xe/Ts}for(let _e=0;_e<yc;_e++)for(let Xe=0;Xe<Ts;Xe++){let De=(_e*(Ts+1)+Xe)*2;X.push(De,De+1,De+2,De+1,De+3,De+2)}let B=new In;B.setAttribute("position",new At(d,3).setUsage(Ns)),B.setAttribute("aTan",new At(_,3).setUsage(Ns)),B.setAttribute("aSeite",new At(v,1)),B.setAttribute("aK",new At(A,1)),B.setAttribute("aA",new At(U,1).setUsage(Ns)),B.setAttribute("aB",new At(V,1).setUsage(Ns)),B.setIndex(X);let j=new _n(B,new Yt(Object.assign({side:wi,uniforms:Ct(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},ht)));j.frustumCulled=!1,j.renderOrder=7,j.visible=!1,Re.add(j);let Q=[];for(let _e=yc-1;_e>=0;_e--)Q.push(_e);return{m:j,g:B,pos:d,tan:_,aa:U,bb:V,frei:Q}})();function nv(){return fa.frei.length?fa.frei.pop():-1}function Hp(c){c.schweif>=0&&(fa.frei.push(c.schweif),c.schweif=-1)}let Mc=[-1,-.9,1.5,1.6],Pi=l?88:156,at=[],As=new In,Vp=new Float32Array(Pi*6),xf=new Float32Array(Pi*2),bc=new Float32Array(Pi*2),Gp=new Float32Array(Pi*2),_f=new Float32Array(Pi*2);(function(){let c=ge.ideen,d=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],_=[.24,.36,.48,.9],v=0,A=0;for(let V=0;V<Pi;V++){let X=(V+y()*.8)/Pi,B=!1,j=X<.55?.26+.58*X/.55:.84+.145*(X-.55)/.45,Q,_e,Xe;if(B)Q=d[V][0],_e=d[V][1],Xe=d[V][2];else{let an=y()*m,$t=(.55+.45*y())*(.85+.75*j);Q=Math.cos(an)*$t*(l?1:1.3),_e=Math.sin(an)*$t*(l?1.5:1),_e<.12&&(_e=.12+(.12-_e)*.7),Xe=S()*1}let De=j-.25*y()*y(),Ie=y()*m,qe=Math.acos(y()*2-1),lt=(l?1.3:1.75)+Math.pow(y(),.8)*(l?1.25:2.15),nt=h(Math.sin(qe)*Math.cos(Ie)*lt*(l?.85:1.25),Math.cos(qe)*lt,Math.sin(qe)*Math.sin(Ie)*lt);nt.y<0?nt.y*=.4:l&&(nt.y*=1.4);let en="",pt=j>.84?.1+.04*y():.14+.04*y(),Mt=y()*100,Pt=y(),tn=Math.pow(y(),2.6),An=.62+.45*Pt+1*tn,Je=.42+1.9*tn;at.push({g:j,auf:Math.max(0,j-De),reise:pt,ab:h(Q,_e,Xe),heim:h(),weit:nt,k:Mt,gr:An,hell:Je,text:en,versteckt:!B,sicht:0,ort:h(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Gp[V*2+1]=1}at.forEach(function(V){let X=V.k*.6180339%1;V.geb=p(Math.min(.74*X,.06+1.5*(V.g-V.reise)-.1),0,.74)}),As.setAttribute("position",new At(Vp,3).setUsage(Ns)),As.setAttribute("aA",new At(xf,1).setUsage(Ns)),As.setAttribute("aG",new At(bc,1)),As.setAttribute("aEnde",new At(Gp,1)),As.setAttribute("aS",new At(_f,1).setUsage(Ns));for(let V=0;V<Pi;V++)bc[V*2]=bc[V*2+1]=at[V].gr;let U=new Float32Array(Pi*2);for(let V=0;V<Pi;V++)U[V*2]=U[V*2+1]=at[V].k;As.setAttribute("aK",new At(U,1))})();let yf=(function(){let c=v=>new Yt(Object.assign({uniforms:Ct(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ge+wt+qt+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${v?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${v?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:v?un+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},ht)),d=new ra(As,c(!0)),_=new Ss(As,c(!1));return d.frustumCulled=_.frustumCulled=!1,d.renderOrder=_.renderOrder=7,Re.add(d,_),ce.ideenGroesse=d.material.uniforms.uGroesse,{punkte:d,striche:_}})(),Ja=(function(){let c=l?3200:8200,d=new Float32Array(c*3),_=new Float32Array(c),v=new Float32Array(c),A=new Float32Array(c);for(let Q=0;Q<c;Q++){let _e=Te-12+y()*(kt-Te+26),Xe=_e<3,De=(Xe?5.2:5)+Math.pow(y(),.65)*17,Ie=y()*m;Xe&&Math.sin(Ie)*De>1.2&&(Ie=-Ie),d.set([Math.cos(Ie)*De+Ve*f(1,9,_e),-_e,Math.sin(Ie)*De],Q*3),_[Q]=y()*100,v[Q]=(.2+y()*.42)*(1+1.6*f(0,kt,_e)),A[Q]=_e<0?0:f(0,20,_e)*(y()<.55?1:0)}let U=new In;U.setAttribute("position",new At(d,3)),U.setAttribute("aK",new At(_,1)),U.setAttribute("aH",new At(v,1)),U.setAttribute("aF",new At(A,1));let V={value:1},X=()=>{let Q=new ra(U,new Yt(Object.assign({uniforms:Ct(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:V,uDa:{value:1}}),vertexShader:Ge+wt+qt+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:un+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},ht)));return Q.frustumCulled=!1,Q.renderOrder=1,Re.add(Q),Q},B=X(),j=X();return j.visible=!1,ce.leereGroesse=V,{a:B,b:j}})(),Qo=(function(){let c=l?1300:3400,d=l?8:20,_=l?260:620,v=c+d+_,A=new Float32Array(v*3),U=new Float32Array(v),V=new Float32Array(v),X=new Float32Array(v);for(let De=0;De<c;De++){let Ie=y()<.2,qe=Ie?Te-5+y()*(He+5-Te+5):Te-3+y()*($e+.5-Te+3),lt=Ie?3.8+y()*5.4:.3+3.3*y(),nt=y()*m,en=Math.cos(nt)*lt,pt=Math.sin(nt)*lt;pt>.8&&Math.abs(en)<2.4&&(pt=-pt),A.set([en,-qe,pt],De*3),U[De]=y()*100,V[De]=.35+.9*Math.pow(y(),2.2)}{let De=(qe,lt)=>{let nt=Math.sin(qe*12.9898+lt*78.233)*43758.5453;return nt-Math.floor(nt)},Ie=(Ae+vt)/2;for(let qe=0;qe<d;qe++){let lt=c+qe,nt=De(qe,1)*2-1,en=De(qe,2)*m,pt=Math.sqrt(1-nt*nt),Mt=4.3+1.2*De(qe,3),Pt=pt*Math.cos(en),tn=pt*Math.sin(en)*.8,An=nt;An>.55&&(An=-An),A.set([Pt*Mt,-Ie+tn*Mt,An*Mt],lt*3),U[lt]=De(qe,4)*100,V[lt]=4+3*De(qe,5)}for(let qe=0;qe<_;qe++){let lt=c+d+qe,nt=De(qe,6)*m,en=(De(qe,7)<.7?.17:.5)*Math.sqrt(De(qe,8)),pt=He+.2+De(qe,9)*($e+.1-He-.2);A.set([Math.cos(nt)*en,-pt,Math.sin(nt)*en],lt*3),U[lt]=De(qe,10)*100,V[lt]=1,X[lt]=1}}let B=new In;B.setAttribute("position",new At(A,3)),B.setAttribute("aK",new At(U,1)),B.setAttribute("aH",new At(V,1)),B.setAttribute("aT",new At(X,1));let j={value:1},Q=()=>{let De=new ra(B,new Yt(Object.assign({uniforms:Ct(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:j,uHell:{value:1}}),vertexShader:Ge+wt+qt+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(bt).toFixed(4)}, ${Math.sin(bt).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:un+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},ht)));return De.frustumCulled=!1,De.renderOrder=2,Re.add(De),De},_e=Q(),Xe=Q();return Xe.visible=!1,ce.staubGroesse=j,{a:_e,b:Xe}})(),$a=new _n(new sc(150,40,20),new Yt({side:Bi,depthWrite:!1,depthTest:!1,blending:Fs,transparent:!0,uniforms:Ct(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ge+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));$a.renderOrder=0,$a.frustumCulled=!1,Re.add($a);function Mf(){let c=new _n(new Vi(1,1),new Yt(Object.assign({uniforms:{uZeit:ce.uZeit,uSp:ce.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Be(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ge+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},ht)));return c.frustumCulled=!1,c.renderOrder=9,Re.add(c),c}function bf(c,d,_,v,A){let U=c.material.uniforms,V=2*(v*3.2+36);U.uKern.value=_,U.uHof.value=v,U.uPx.value=V,c.position.copy(d),c.scale.setScalar(V*A)}let Qa=Mf(),Sc=Mf(),Wp=h(Ve,-kt,0),Fr=1,ja=new Hi;ja.position.set(D.z,-D.x,0);let eo=L(T).map(c=>new Be(c[1]-D.z,-(c[0]-D.x))),qp=(function(){let c=new ko(eo),d=new ic(c,{depth:2*Fr-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return d.translate(0,0,-Fr+.07),d.computeVertexNormals(),d})(),Xp=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Sf=new xi(4,4,{type:Qi,depthBuffer:!1}),da=new Yt({transparent:!0,depthWrite:!1,depthTest:!1,side:Ks,uniforms:{tHinter:{value:Sf.texture},uAufl:{value:new Be(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new O},uZeit:ce.uZeit,uSp:ce.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ge+Xp+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),Zp=new Yt(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Xp+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},ht)),jo=new _n(qp,da),wf=new _n(qp,Zp);jo.renderOrder=12,wf.renderOrder=8;let el=(function(){let c=[],d=[],_=[];for(let X=0;X<3;X++){let B=eo[X],j=eo[(X+1)%3];_.push([B.x,B.y,Fr,j.x,j.y,Fr])}for(let X=0;X<3;X++){let B=eo[X];_.push([B.x,B.y,Fr,B.x,B.y,-Fr])}for(let X=0;X<3;X++){let B=eo[X],j=eo[(X+1)%3];_.push([B.x,B.y,-Fr,j.x,j.y,-Fr])}let v=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],A=[.18,.36,.54,.7,.7,.7,.82,.91,1];_.forEach((X,B)=>{let j=B<3?v[B]:B<6?.54:[.7,.8,.9][B-6],Q=B<3?A[B]:B<6?.7:[.8,.9,1][B-6];c.push(...X),d.push(j,Q)});let U=new In;U.setAttribute("position",new Gn(c,3)),U.setAttribute("aL",new Gn(d,1));let V=new Ss(U,new Yt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},ht)));return V.renderOrder=13,V})();ja.add(wf,jo,el),Re.add(ja);let to=new In,Ef=new Float32Array((oe+1)*2*3),Tf=new Float32Array((oe+1)*2*3),Af=new Float32Array((oe+1)*2),wc=new Bt;{let c=[];for(let d=0;d<oe;d++){let _=d*2;c.push(_,_+1,_+2,_+1,_+3,_+2)}to.setIndex(c);for(let d=0;d<=oe;d++)g((d-.5)/(oe-1),wc).lerp(F,.35),Tf.set([1,.97,.92],d*6),Tf.set([wc.r,wc.g,wc.b],d*6+3),Af[d*2]=0,Af[d*2+1]=1}to.setAttribute("position",new At(Ef,3).setUsage(Ns)),to.setAttribute("color",new At(Tf,3)),to.setAttribute("aD",new At(Af,1));let tl=new _n(to,new Yt(Object.assign({side:wi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ce.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},ht)));tl.frustumCulled=!1,tl.renderOrder=10,Re.add(tl);function Yp(c){for(let _=0;_<=oe;_++){let v=c[Math.min(_,oe-1)],A=c[Math.max(_-1,0)],U=(_/oe-.5)*2*.07;Ef.set([v.ein[1]+U,-v.ein[0],0],_*6);let V=(v.aus[1]+A.aus[1])/2,X=-(v.aus[0]+A.aus[0])/2,B=_===0?v.aus[1]-(c[1].aus[1]-v.aus[1])*.5:_===oe?A.aus[1]+(A.aus[1]-c[oe-2].aus[1])*.5:V,j=_===0?-v.aus[0]+(c[1].aus[0]-v.aus[0])*.5:_===oe?-A.aus[0]-(A.aus[0]-c[oe-2].aus[0])*.5:X;Ef.set([B,j,0],_*6+3)}to.attributes.position.needsUpdate=!0}Yp(xe),da.uniforms.uEin.value.set(xe[0].ein[1],-xe[0].ein[0],0);let Ur=h((xe[0].aus[1]+xe[oe-1].aus[1])/2,-(xe[0].aus[0]+xe[oe-1].aus[0])/2,0),dr=new _n(new Vi(15,15),new Yt(Object.assign({uniforms:{uZeit:ce.uZeit,uSp:ce.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ge+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},ht)));dr.position.copy(Ur),dr.frustumCulled=!1,dr.renderOrder=14,Re.add(dr);let $s=new _n(new Vi(56,56),new Yt(Object.assign({side:wi,uniforms:{uSp:ce.uSp,uZeit:ce.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ge+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},ht)));$s.position.copy(Ur),$s.frustumCulled=!1,$s.renderOrder=14,Re.add($s);let Kp=[jo,dr,$s];function iv(c){let d=[];for(let _=0;_<oe;_++)d.push(H(c,R(fe(_)))||xe[_]);cs(d,tt),Ri.needsUpdate=!0,Ci.needsUpdate=!0,Yp(d)}let sv=new oc,Ec=null;function rv(){return Ec||(Ec=new Promise(function(c){try{let d=navigator.userAgent,_=/^((?!chrome|android).)*safari/i.test(d),v=_?+(d.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||_&&v<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(A){let U=document.createElement("canvas");U.width=1,U.height=2;let V=U.getContext("2d");V.drawImage(A,0,0);let X=V.getImageData(0,0,1,1).data;c(X[2]>200&&X[0]<50)},function(){c(!1)})}catch{c(!1)}}),Ec)}function Tc(c,d){let _=new Si;_.colorSpace=ti,_.anisotropy=4;let v=function(){let V=function(){try{b.initTexture(_)}catch{}};window.requestIdleCallback?requestIdleCallback(V,{timeout:1500}):setTimeout(V,60)},A=function(){sv.load(c,function(V){_.image=V.image,_.flipY=!0,_.needsUpdate=!0,v()})},U=function(){rv().then(function(V){if(!V){A();return}fetch(c).then(function(X){if(!X.ok)throw new Error(X.status);return X.blob()}).then(function(X){return createImageBitmap(X,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(X){_.image=X,_.flipY=!1,_.needsUpdate=!0,v()}).catch(A)})};return d>0?setTimeout(U,d):U(),_}let Ac=new zo(new Uint8Array([6,7,10,255]),1,1);Ac.needsUpdate=!0,Pe.forEach(function(c){let d=new Hi;d.position.set(Ve,-c.s,0),Re.add(d);let _=new _n(new Vi(c.b,c.h),new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ch,blendSrc:uh,blendDst:Fo,uniforms:{uBild:{value:Ac},uBild2:{value:Ac},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ce.uZeit,uSp:ce.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ge+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));_.renderOrder=15,_.frustumCulled=!1;let v=new _n(new Vi(c.b+5,c.h+5),new Yt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new Be(c.b/(c.b+5),c.h/(c.h+5))},uZeit:ce.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},ht)));v.position.z=-.08,v.renderOrder=2,v.frustumCulled=!1,d.add(v,_);let A=new _n($s.geometry,$s.material.clone());A.position.z=-.12,A.renderOrder=14,A.frustumCulled=!1,A.visible=!1,d.add(A),c.ring=A,c.moment=-99,c.gruppe=d,c.flaeche=_.material.uniforms,c.schein=v.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Rf=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),Nr=[],Rc=0,Cc=0,av=Tc(Rf[0]);Pe[0].flaeche.uBild.value=av;let ov=Tc("/assets/img/ref-golf-film.webp");Pe[1].flaeche.uBild.value=ov;let is=null,nl=null;function lv(){is||(is=document.createElement("video"),is.muted=!0,is.loop=!0,is.playsInline=!0,is.setAttribute("playsinline",""),is.preload="auto",is.src="/assets/img/ref-golf-film.mp4",is.addEventListener("playing",function(){nl||(nl=new ql(is),nl.colorSpace=ti,Pe[1].flaeche.uBild2.value=nl)}))}let cv=new xi(4,4,{type:Qi,samples:l?0:4}),pa=new pf(b,cv);pa.addPass(new mf(Re,ye));let hs=new Jo(new Be(256,256),.5,.6,.78);pa.addPass(hs),(function(){let c=[1.36,2.45,3.53,4.6,5.7];hs.separableBlurMaterials.forEach(d=>d.dispose()),hs.separableBlurMaterials=c.map(function(d){let _=Math.ceil(d*3)+1,v=hs.getSeperableBlurMaterial(_),A=[];for(let U=0;U<_;U++)A.push(Math.exp(-.5*U*U/(d*d)));return v.uniforms.gaussianCoefficients.value=A,v}),hs.threshold=.6,hs.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=hs.compositeMaterial;hs.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new Be(1,1))};let d=(A,U)=>`bik(blurTexture${A}, vUv, uTexel[${U}])`,_=A=>`texture2D(blurTexture${A}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${_(1)} + bloomFactors[1] * ${l?_(2):d(2,1)} + bloomFactors[2] * ${d(3,2)}
        + bloomFactors[3] * ${d(4,3)} + bloomFactors[4] * ${d(5,4)}); }`,c.needsUpdate=!0;let v=hs.setSize.bind(hs);hs.setSize=function(A,U){v(Math.max(8,Math.round(A*Ce)),Math.max(8,Math.round(U*Ce))),hs.renderTargetsVertical.forEach((V,X)=>{c.uniforms.uTexel.value[X].set(1/V.width,1/V.height)})}})(),b.toneMapping=Go,b.toneMappingExposure=1,pa.addPass(new gf);let Pc=new Ko({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});pa.addPass(Pc);function uv(c){let d=c==="p",_=d?4:8,v=null,A,U,V,X,B,j,Q,_e,Xe,De,Ie,qe=[],lt=!1,nt=!1,en=!1,pt=0,Mt=0;try{lt=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Pt=d?.8:.5,tn=()=>lt||en?0:Pt*(1-.8*pt)*(1-.85*Mt),An=se=>440*Math.pow(2,(se-69)/12),Je=0,an=0,$t=0,kn=0,Fe=0,Ht=0,Gt=0,Rn=0,Cn=0;function It(se,be){let Ee=Math.floor(v.sampleRate*se),it=v.createBuffer(2,Ee,v.sampleRate);for(let Et=0;Et<2;Et++){let Ut=it.getChannelData(Et);for(let wn=0;wn<Ee;wn++)Ut[wn]=(Math.random()*2-1)*(be?Math.pow(1-wn/Ee,be):1)}return it}let $n={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Zn=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Di=["F","C","Dm","Bb"],jn={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Fi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],ya=60/76/4,Xt=0,vn=0,oi="Dm",Oi=!0,as=0,_s=0,mi=0,Ws=[],sr=[38,45,50,52,57,62,64,69],Zt=[38,45,50,54,57,62,64,69],Bn=[38,45,50,54,57,62,66,69],Dn=[33,45,52,57,61,64,69,73],zn=[Bn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Dn],Pn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],me=0,Tt=0,Qn=0,bn=2.5,ei=-1,Sn=0,dn=0,Yn=0,ki=0,Ui=0,li=0,jt=d?$n.Dm.pad:sr;function Kn(){let se=window.AudioContext||window.webkitAudioContext;if(!se)return!1;v=(function(){try{return new se(l?{latencyHint:"playback"}:{})}catch{return new se}})(),A=v.createGain(),A.gain.value=0;let be=v.createDynamicsCompressor();be.threshold.value=-16,be.ratio.value=4,be.attack.value=.01,be.release.value=.3,V=v.createAnalyser(),V.fftSize=1024,A.connect(be),be.connect(V),V.connect(v.destination),U=v.createConvolver(),U.buffer=It(4.2,2.4);let Ee=v.createGain();Ee.gain.value=.55,U.connect(Ee),Ee.connect(A),B=v.createBiquadFilter(),B.type="lowpass",B.frequency.value=220,B.Q.value=.4,B.connect(A),B.connect(U),X=v.createGain(),X.gain.value=1,X.connect(B),j=v.createOscillator(),j.frequency.value=5,Q=v.createGain(),Q.gain.value=0,j.connect(Q),Q.connect(X.gain),j.start();for(let Ut=0;Ut<_;Ut++){let wn=v.createGain();wn.gain.value=0,wn.connect(X);let Hn=[-6,7].map(function(Zi){let ci=v.createOscillator();return ci.type="sawtooth",ci.frequency.value=An(jt[Ut]),ci.detune.value=Zi+(Ut-_/2)*1.3,ci.connect(wn),ci.start(),ci}),Xi=v.createOscillator(),gi=v.createGain();Xi.frequency.value=.05+Ut*.021,gi.gain.value=.008,Xi.connect(gi),gi.connect(wn.gain),Xi.start(),qe.push({g:wn,os:Hn})}Ie=It(2,0);let it=v.createBufferSource();it.buffer=Ie,it.loop=!0,Xe=v.createBiquadFilter(),Xe.type="bandpass",Xe.frequency.value=500,Xe.Q.value=.7,_e=v.createGain(),_e.gain.value=0,it.connect(Xe),Xe.connect(_e),_e.connect(A),_e.connect(U);let Et=v.createBiquadFilter();return Et.type="highpass",Et.frequency.value=4200,De=v.createGain(),De.gain.value=0,it.connect(Et),Et.connect(De),De.connect(A),De.connect(U),it.start(),!0}function _t(se,be,Ee){jt=se,qe.forEach((it,Et)=>it.os.forEach(Ut=>Ut.frequency.setTargetAtTime(An(se[Et]),Ee,be)))}function K(se,be,Ee){qe.forEach((it,Et)=>it.g.gain.setTargetAtTime(se[Et]||0,Ee,be))}function pe(se,be,Ee,it,Et,Ut,wn){if(!nt||lt||!(be>0))return;let Hn=Math.max(v.currentTime,Ee||0),Xi=An(se),gi=it||1.6,Zi=Et||.006,ci=v.createGain();ci.gain.setValueAtTime(1e-4,Hn),ci.gain.exponentialRampToValueAtTime(be,Hn+Zi),ci.gain.exponentialRampToValueAtTime(1e-4,Hn+Zi+gi);let Zr=v.createBiquadFilter();Zr.type="lowpass",Zr.frequency.value=Math.min(9e3,Xi*(Ut||4)),Zr.Q.value=.3,Zr.connect(ci);let Ma=v.createOscillator();Ma.type=wn||"triangle",Ma.frequency.value=Xi,Ma.connect(Zr);let ba=v.createOscillator(),Sa=v.createGain();ba.type="sine",ba.frequency.value=Xi*2,Sa.gain.value=.16,ba.connect(Sa),Sa.connect(Zr);let po=ci;if(v.createStereoPanner){let k=v.createStereoPanner();k.pan.value=Math.random()-.5,ci.connect(k),po=k}let Z=v.createGain();Z.gain.value=.55,po.connect(Z),Z.connect(A),po.connect(U),Ma.start(Hn),ba.start(Hn),Ma.stop(Hn+Zi+gi+.1),ba.stop(Hn+Zi+gi+.1)}function Ye(se,be,Ee,it){if(!nt||lt||!(be>0))return;let Et=Math.max(v.currentTime,Ee||0),Ut=v.createOscillator(),wn=v.createGain();Ut.type="sine",Ut.frequency.value=An(se),wn.gain.setValueAtTime(1e-4,Et),wn.gain.exponentialRampToValueAtTime(be,Et+.012),wn.gain.exponentialRampToValueAtTime(1e-4,Et+it),Ut.connect(wn),wn.connect(A),Ut.start(Et),Ut.stop(Et+it+.1)}function Wt(se,be,Ee,it,Et,Ut,wn){if(!nt||lt||!(se>0))return;let Hn=Math.max(v.currentTime,be||0),Xi=wn||.01,gi=v.createBufferSource(),Zi=v.createBiquadFilter(),ci=v.createGain();gi.buffer=Ie,gi.loop=!0,Zi.type=it,Zi.frequency.value=Et,Zi.Q.value=Ut||.7,ci.gain.setValueAtTime(1e-4,Hn),ci.gain.exponentialRampToValueAtTime(se,Hn+Xi),ci.gain.exponentialRampToValueAtTime(1e-4,Hn+Xi+Ee),gi.connect(Zi),Zi.connect(ci),ci.connect(A),ci.connect(U),gi.start(Hn),gi.stop(Hn+Xi+Ee+.1)}function Un(){if(lt||!v&&!Kn())return!1;if(v.state==="suspended"&&v.resume(),!nt){nt=!0,A.gain.setTargetAtTime(tn(),v.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function qi(){return Je<=1?"Dm":Je===2?"As":Je===3?Zn[$t]:Je===4?"Cs":Di[Math.floor(Math.max(0,mi-1)/2)%4]}function rr(se){let be=vn%16;be===0&&Je===5&&mi++;let Ee=qi();(Ee!==oi||Oi)&&(oi=Ee,Oi=!1,_t($n[oi].pad,.012,se));let it=$n[oi],Et=1-Ht;if(Ws.length){let Ut=Ws.shift();pe(Ut[0],Ut[1],se,Ut[2]),Ut[3]&&pe(Ut[3],Ut[1]*.5,se+ya,Ut[2])}else if(as>0&&Je<=2){as--;let Ut=p(Math.floor(an*Fi.length)+[0,1,0,2][_s++%4]-1,0,Fi.length-1);pe(Fi[Ut],.05+.04*an,se,1.1)}if(Je===0)be%8===0&&Math.random()<.5&&pe(it.toene[Math.floor(Math.random()*4)],.04,se,2.6);else if(Je===1)be%8===0&&!as&&Math.random()<.5&&pe(it.toene[Math.floor(Math.random()*3)]-12,.04,se,2.4);else if(Je===2)be%4===0&&pe(be%8?69:57,.03+.05*Fe,se,.9),be%8===0&&Ye(33,.08+.1*Fe,se,.8);else if(Je===3||Je===4){(be===0||be===8)&&Ye(it.pad[0]<34?it.pad[0]+12:it.pad[0],.12+.012*$t,se,1.4);let Ut=Je===4&&kn>.5&&Gt>.2;if(Gt>.06?Ut||be%2===0:be%4===0&&Math.random()<.6){let wn=_s++;pe(it.toene[[0,1,2,3,2,1][wn%6]]+(Je===4&&wn%12>5?12:0),(.028+.03*Gt)*(1+.5*kn),se,1)}Je===4&&be%4===0&&Ye(36,.05+.12*kn,se,.5)}else{(be===0||be===8||be===14)&&Ye(it.pad[0]+12,(be===14?.1:.16)*(.4+.6*Et),se,1.3),(be===0||be===8)&&Gt>.05&&Ye(31,.16*Math.min(1,Gt*2)*Et,se,.22);let Ut=_s++;if((Gt>.06?be%2===0:be%4===0)&&pe(it.toene[[0,2,1,3,2,1,3,2][Ut%8]]+(Ut%16>7?12:0),(.022+.03*Gt)*(.3+.7*Et),se,1.1),be===0||be===8){let wn=jn[oi];wn&&pe(wn[Math.max(0,mi-1)%2*2+(be?1:0)],.05*(.5+.5*Et),se,2.6,.03,3)}}vn++}function qs(se,be){if(Rn+=se,Rn>.15){Rn=0;let Ee=Je===0?240:Je===1?240+420*an:Je===2?700+500*Fe:Je===3?900+150*$t:Je===4?2100+1500*kn:500+2900*(1-.75*Ht),it=Je<=1?.6+.3*an:Je===2?.95:Je===3?.8+.04*$t:Je===4?1.1+.2*kn:1.15-.45*Ht;B.frequency.setTargetAtTime(Ee+2400*Cn,be,.4),K([.1,.085,.075,.065].map(Et=>Et*it),.6,be)}for(Xt<be-.5&&(Xt=be+.02);Xt<be+.14;)rr(Xt),Xt+=ya}function Xr(se,be){let Ee=Je===4?f(.93,1,kn):0;if(li-=se,Je===5){if(Yn+=dn,Yn>1e3&&li<=0){Yn=0,me=(me+1)%zn.length;let Et=1-.7*Ht;Ye(zn[me][0]+12,.12*Et,be,1.8),pe(zn[me][7]+12,.04*Et,be,3,.08,3),Cn=Math.max(Cn,.25*Et)}}else Yn=0;Je===5||Je===3?(ki+=dn,ki>130&&(ki=0,pe(jt[2+[0,2,1,3,2,4,3,5][Ui++%8]]+12,(.018+.03*Gt)*(1-.6*Ht)*(Je===3?.7:1),be,1.8,.02,3))):ki=0;let it=Je<=2?sr:Je===3?$t>=5?Bn:$t>=2?Zt:sr:Je===4?Dn:zn[me];if(it!==jt&&_t(it,.015,be),Rn+=se,Rn>.12){Rn=0;let Et=Je===2||Je===4?1:.72+.6*Gt,Ut=[.085,.075,.07,.06,.055,.05,.045,.04],wn=Ut.map(function(Xi,gi){let Zi=Je===0?gi<2?.5:0:Je===1?gi<2?.5+.3*an:p(an*7-(gi-2),0,1)*.9:Je===2?1+.15*Fe:Je===3?1+.05*$t:Je===4?(1.25+.35*kn)*(1-.75*Ee):(1.2-.6*Ht)*(gi>5?.8:1);return Xi*Zi*Et});K(wn,Je===4?.25:.4,be);let Hn=Je===0?200:Je===1?200+700*an:Je===2?950+400*Fe:Je===3?1100+170*$t:Je===4?(2400+2200*kn)*(1-.6*Ee):600+2200*(1-.7*Ht);B.frequency.setTargetAtTime(Hn*.6*(.8+.55*Gt)+1300*Cn,be,Je===4?.2:.35),Q.gain.setTargetAtTime(Je===4?.3*kn*(1-Ee):0,be,.2),j.frequency.setTargetAtTime(5+5*kn,be,.3),De.gain.setTargetAtTime(Je===4?.02*kn*(1-Ee):Je===5?.005*(1-Ht):0,be,.3)}Je===4&&(Qn-=se,Qn<=0&&(Qn=.62-.36*kn,Ye(33,(.06+.16*kn)*(1-Ee),be,.28))),bn-=se,bn<=0&&Je!==4&&Je!==2&&(bn=Je===5?2+Math.random()*3:3.5+Math.random()*4,pe(jt[3+Math.floor(Math.random()*5)]+12,(Je===5?.028:.018)*(1-.5*Ht),be,3.2,.12,3))}return{start:Un,laeuft:()=>nt&&!lt,aus:()=>lt,schalte(){lt=!lt;try{sessionStorage.setItem("lw-ton",lt?"aus":"an")}catch{}return lt?(v&&A.gain.setTargetAtTime(0,v.currentTime,.15),nt=!1):Un(),!lt},takt(se,be,Ee,it,Et){if(!nt||lt)return;let Ut=v.currentTime;Math.abs((Et||0)-pt)>.02&&(pt=Et||0,en||A.gain.setTargetAtTime(tn(),Ut,2.2)),Je=it?5:be<P.ideen[0]?0:be<P.ring[0]?1:be<P.zuend?2:be<P.linie?3:4,be<P.loesungen-.02?$t=0:be>=P.linie&&($t=8),be<P.ideen[0]?an=0:be>=P.ring[0]&&(an=1),kn=f(P.linie,Y,be),Fe=f(P.ring[0],P.zuend,be),Ht=f(.84,.97,be);let wn=Math.min(1,Math.abs(Ee)*9);if(Gt+=(wn-Gt)*(1-Math.exp(-se*4)),Cn*=Math.exp(-se*.55),_e.gain.setTargetAtTime(wn*(d?.06:.1),Ut,.12),Xe.frequency.setTargetAtTime(350+wn*1500,Ut,.2),!Sn){let Hn=document.querySelector(".lw-weg");Sn=Math.max(4e3,(Hn?Hn.offsetHeight:0)-innerHeight)}dn=ei<0?0:Math.abs(be-ei)*Sn,ei=be,d?qs(se,Ut):Xr(se,Ut)},ereignis(se,be){if(!nt||lt)return;let Ee=v.currentTime;if(d)if(se==="idee")an=p(be,0,1);else if(se==="wunsch"){let it=p(Math.floor(an*Fi.length),0,Fi.length-1);Wt(.05,Ee,.035,"bandpass",2600,1,.003),pe(Fi[it],.095,Ee,2.2,.004),pe(Fi[it]+7,.045,Ee+.09,2.2)}else if(se==="ring")Oi=!0,pe(69,.07,Ee,3,.05),pe(76,.04,Ee+.1,2.8,.05);else if(se==="enger")Wt(.035,Ee,1,"bandpass",1400,.8,2.2);else if(se==="zuenden2")Je=3,$t=0,vn=0,Xt=Ee+.03,Oi=!0,Ye(34,.42,Ee,2.4),Ye(46,.2,Ee,2),Wt(.1,Ee,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((it,Et)=>pe(it,.07,Ee+.035*Et,3.4)),Cn=.4;else if(se==="muendung"){$t=Math.max($t,Math.min(8,be+1)),Oi=!0;let it=$n[Zn[$t]];pe(it.toene[3]+12,.055,Ee,2.6,.02),Ye(it.pad[0]<34?it.pad[0]+12:it.pad[0],.14,Ee,1.6)}else if(se==="bruch")Je=5,mi=0,vn=0,Xt=Ee+.03,Oi=!0,_s=0,Ye(29,.5,Ee,3.2),Ye(41,.3,Ee,2.8),Wt(.12,Ee,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((it,Et)=>pe(it,.075,Ee+.03*Et,4.2)),Cn=1;else if(se==="bahn")Ws.length<4&&Ws.push([[65,67,69,72,74,77,81][be%7],.06,2.2]);else if(se==="werk"){let it=$n[oi];Ye(it.pad[0]+12,.25,Ee,2.2),Wt(.05,Ee,2,"highpass",2500,.5,.25),it.toene.concat([it.toene[0]+12,it.toene[2]+12]).forEach((Et,Ut)=>pe(Et+12,.055,Ee+.04*Ut,3.6)),Cn=.5}else se==="welle"?Ws.length<3&&Ws.push([$n[oi].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):se==="zuenden"?(pe(74,.09,Ee,2.6),pe(81,.05,Ee+.12,2.4)):se==="funke"?(pe(62,.08,Ee,2.6),pe(69,.06,Ee+.14,2.6),pe(74,.05,Ee+.28,2.8)):se==="feld"?(pe(77,.04,Ee,2.4),pe(81,.03,Ee+.12,2.4)):se==="tipp"&&pe([72,74,77,79,81,84][be%6],.018,Ee,.7);else if(se==="idee")an=p(be,0,1);else if(se==="wunsch"){let it=Pn[p(Math.floor(an*Pn.length),0,Pn.length-1)];Wt(.05,Ee,.035,"bandpass",2600,1,.003),pe(it,.09,Ee,2.6,.006,3),pe(it+7,.04,Ee+.08,2.4,.01,3),X.gain.setTargetAtTime(1.18,Ee,.03),X.gain.setTargetAtTime(1,Ee+.09,.22)}else se==="ring"?(pe(69,.05,Ee,3.6,.45,2.5),pe(76,.03,Ee+.1,3.4,.5,2.5)):se==="enger"?Wt(.05,Ee,1,"bandpass",1400,.8,2.2):se==="zuenden2"?(Ye(26,.5,Ee,2.6),Ye(38,.3,Ee,2.2),Wt(.14,Ee,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((it,Et)=>pe(it,.05,Ee+.02*Et,4,.15,2.5)),Cn=.5):se==="muendung"?($t=Math.max($t,Math.min(8,be+1)),pe([62,64,66,69,71,74,76,78][be%8],.055,Ee,3.2,.18,2.5),Ye(38,.1,Ee,1.6)):se==="bruch"?(Je=5,me=0,Tt=0,Ye(26,.6,Ee,3.6),Ye(38,.35,Ee,3.2),Wt(.07,Ee,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Et)=>pe(it,.05,Ee+.015*Et,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(it=>pe(it[0],.075,Ee+it[1],it[2],.07,3.5)),Cn=1):se==="bahn"?(me=[0,2,1,3,0,2,3][be%7],li=2.5,Yn=0,Ye(zn[me][0]+12,.16,Ee,2),Wt(.03,Ee,1.2,"highpass",2200,.5,.15),pe([62,66,69,74,78,81,86][be%7],.06,Ee,2.8,.05,3),pe(zn[me][5]+12,.035,Ee+.12,2.6,.05,3),Cn=Math.max(Cn,.4)):se==="werk"?(me=0,li=4,Yn=0,Ye(26,.42,Ee,3),Ye(38,.3,Ee,2.6),Wt(.05,Ee,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Et)=>pe(it,.045,Ee+.015*Et,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(it=>pe(it[0],.06,Ee+it[1],it[2],.07,3.5)),Cn=.8):se==="welle"?pe(jt[4+Math.floor(Math.random()*4)]+12,.035,Ee,2.6,.06,2.5):se==="zuenden"?(pe(74,.06,Ee,2.8,.02,3),pe(81,.03,Ee+.1,2.6,.02,3)):se==="funke"?(pe(62,.05,Ee,3,.05,3),pe(69,.04,Ee+.15,3,.05,3),pe(74,.035,Ee+.3,3,.05,3)):se==="feld"?(pe(74,.03,Ee,2.4,.03,3),pe(81,.02,Ee+.12,2.4,.03,3)):se==="tipp"&&pe([74,76,78,81,83,86][be%6],.014,Ee,.7,.02,2.5)},ducke(se){en=se,v&&nt&&A.gain.setTargetAtTime(tn(),v.currentTime,se?.25:.8)},pegel(){if(!V)return 0;let se=new Float32Array(V.fftSize);V.getFloatTimeDomainData(se);let be=0;for(let Ee=0;Ee<se.length;Ee++)be+=se[Ee]*se[Ee];return Math.sqrt(be/se.length)},zustand(){return v?v.state:"keiner"},leiser(){return pt},stille(se){Math.abs(se-Mt)<.01||(Mt=se,v&&nt&&!en&&A.gain.setTargetAtTime(tn(),v.currentTime,.6))},stilleWert(){return Mt}}}let Jt=r==="p"||r==="q"?uv(r):(function(c){let d=null,_,v,A,U,V=[],X,B,j=!1,Q=!1,_e=!1,Xe=0,De=0,Ie=0,qe=0,lt=1.5;try{j=sessionStorage.getItem("lw-ton")==="aus"}catch{}let nt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],en=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],pt=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Mt=0,Pt=null,tn=-1,An=null,Je=null,an=0,$t=c==="r"||c==="s",kn=.55,Fe=0,Ht=()=>j||_e?0:kn*(1-.8*Xe)*(1-.85*Fe)*(1-.75*an),Gt={};function Rn(Z,k){let $=Z+"/"+(k||0);if(Gt[$])return Gt[$];let q=Math.floor(d.sampleRate*Z),re=Gt[$]=d.createBuffer(2,q,d.sampleRate);for(let ue=0;ue<2;ue++){let Me=re.getChannelData(ue);for(let et=0;et<q;et++)Me[et]=(Math.random()*2-1)*(k?Math.pow(1-et/q,k):1)}return re}function Cn(){let Z=window.AudioContext||window.webkitAudioContext;if(!Z)return!1;d=(function(){try{return new Z(l?{latencyHint:"playback"}:{})}catch{return new Z}})(),_=d.createGain(),_.gain.value=0;let k=d.createDynamicsCompressor();k.threshold.value=-16,k.ratio.value=4,k.attack.value=.01,k.release.value=.3,U=d.createAnalyser(),U.fftSize=1024,_.connect(k),k.connect(U),U.connect(d.destination),A=d.createConvolver(),A.buffer=Rn(l?2.4:3.8,2.6);let $=d.createGain();$.gain.value=.6,A.connect($),$.connect(_),v=d.createBiquadFilter(),v.type="lowpass",v.frequency.value=230,v.Q.value=.5,v.connect(_),v.connect(A),nt[0].forEach(function(re,ue){let Me=d.createGain();Me.gain.value=0,Me.connect(v);let et=[-7,6].map(function(gn){let Fn=d.createOscillator();return Fn.type="sawtooth",Fn.frequency.value=re,Fn.detune.value=gn+(ue-2)*1.5,Fn.connect(Me),Fn.start(),Fn}),Ke=d.createOscillator(),Nt=d.createGain();Ke.frequency.value=.05+ue*.023,Nt.gain.value=.012,Ke.connect(Nt),Nt.connect(Me.gain),Ke.start(),V.push({g:Me,os:et})});let q=d.createBufferSource();return q.buffer=Rn(2,0),q.loop=!0,B=d.createBiquadFilter(),B.type="bandpass",B.frequency.value=500,B.Q.value=.7,X=d.createGain(),X.gain.value=0,q.connect(B),B.connect(X),X.connect(_),X.connect(A),q.start(),Pt=Rn(.05,1.5),$t&&(An=Rn(.3,2),Je=Rn(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(re=>Rn(re[0],re[1])),!0}function It(Z,k,$,q,re){if(!Q||j)return;let ue=d.currentTime+($||0),Me=q||2.4,et=d.createGain();et.gain.setValueAtTime(0,ue),et.gain.linearRampToValueAtTime(k,ue+.008),et.gain.exponentialRampToValueAtTime(1e-4,ue+Me);let Ke=d.createOscillator();Ke.type="sine",Ke.frequency.value=Z,Ke.connect(et);let Nt=d.createOscillator(),gn=d.createGain();Nt.type="sine",Nt.frequency.value=Z*2.76,gn.gain.value=.22,Nt.connect(gn),gn.connect(et);let Fn=et;re&&(Fn=d.createGain(),et.connect(Fn),re.push({g:Fn,von:ue,bis:ue+Me}));let ps=Fn;if(d.createStereoPanner){let _r=d.createStereoPanner();_r.pan.value=Math.random()*1.4-.7,Fn.connect(_r),ps=_r}let wa=d.createGain();wa.gain.value=.45,ps.connect(wa),wa.connect(_),ps.connect(A),Ke.start(ue),Nt.start(ue),Ke.stop(ue+Me+.1),Nt.stop(ue+Me+.1)}function $n(Z,k){if(!Q||j)return;let $=d.currentTime;It(Z,k,0,1.1),Z<900&&It(Z*2,k*.5,0,.8);let q=d.createBufferSource(),re=d.createBiquadFilter(),ue=d.createGain();q.buffer=Pt,re.type="bandpass",re.frequency.value=2600,re.Q.value=1,ue.gain.setValueAtTime(k*1.1,$),ue.gain.exponentialRampToValueAtTime(1e-4,$+.04),q.connect(re),re.connect(ue),ue.connect(_),q.start($)}let Zn=Z=>440*Math.pow(2,(Z-69)/12),Di=Z=>Math.max(d.currentTime,Z||0),jn=[38,34,41,36],Fi=[38,41,43,45],ya=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],Xt=60/92/2,vn=0,oi=0,Oi=0,as=0,_s=0,mi=0,Ws=0,sr=-1,Zt=0,Bn=0,Dn=0,zn=0,Pn=0,me=-1,Tt=-1,Qn=0,bn=0,ei=0,Sn=0,dn=0,Yn=0,ki=0,Ui=0,li=0,jt=[],Kn=!1;function _t(Z,k){Ie=Z;let $=Di(k);V.forEach((q,re)=>q.os.forEach(function(ue){ue.frequency.cancelScheduledValues($),ue.frequency.setTargetAtTime(nt[Z][re],$,.04)}))}function K(Z,k,$,q,re,ue){if(jt.length>40){let _r=d?d.currentTime:0;jt=jt.filter(Ea=>Ea.bis>_r)}if(!Q||j||!(k>0))return;k*=2.8;let Me=Di($),et=Zn(Z),Ke=re||.07,Nt=Math.max(.2,q||1.2),gn=d.createGain();gn.gain.setValueAtTime(1e-4,Me),gn.gain.linearRampToValueAtTime(k,Me+Ke),gn.gain.setTargetAtTime(k*.7,Me+Ke,.35),gn.gain.setTargetAtTime(1e-4,Me+Nt,.18);let Fn=d.createBiquadFilter();Fn.type="lowpass",Fn.Q.value=.4,Fn.frequency.value=Math.min(ue?3200:2400,et*(ue||3.2)),Fn.connect(gn),[[et,"sawtooth",.5],[et,"triangle",.6],[et/2,"triangle",.45]].forEach(function(_r){let Ea=d.createOscillator(),gd=d.createGain();Ea.type=_r[1],Ea.frequency.value=_r[0],gd.gain.value=_r[2],Ea.connect(gd),gd.connect(Fn),Ea.start(Me),Ea.stop(Me+Nt+1.3)});let ps=d.createGain();gn.connect(ps),jt.push({g:ps,von:Me,bis:Me+Nt+1.4});let wa=d.createGain();wa.gain.value=.5,ps.connect(wa),wa.connect(_),ps.connect(A)}function pe(Z){jt.forEach(k=>{k.bis>Z&&k.g.gain.setTargetAtTime(0,Z,.045)}),jt=[]}let Ye=l?.45:.25,Wt=[],Un=0,qi=-9;function rr(Z,k,$){if(!(k<d.currentTime+.03)&&(Wt.push({g:Z,von:k,bis:$}),Wt.length>120)){let q=d.currentTime;Wt=Wt.filter(re=>re.von>q)}}function qs(Z){Wt.forEach(function(k){k.von>Z+.012&&(k.g.gain.cancelScheduledValues(Z),k.g.gain.setValueAtTime(0,Z))}),Wt=[],jt=jt.filter(function(k){return k.von>Z+.012?(k.g.gain.cancelScheduledValues(Z),k.g.gain.setValueAtTime(0,Z),!1):!0})}function Xr(Z){for(Sn<Z-.5&&(Sn=Z+.02);Sn<Z-.06;)dn%8===0&&(dn>>3)%4===0&&Yn++,dn++,Sn+=Xt;for(;Sn<Z+Ye;)Ma(Sn),Sn+=Xt}function se(Z,k,$){if(!Q||j||!(k>0))return;k*=1.3;let q=Di($),re=Zn(Z),ue=d.createOscillator(),Me=d.createOscillator(),et=d.createGain(),Ke=d.createGain();ue.type="sine",ue.frequency.value=re,Me.type="sine",Me.frequency.value=re*2,et.gain.value=.5,Me.connect(et),et.connect(Ke),ue.connect(Ke),Ke.gain.setValueAtTime(1e-4,q),Ke.gain.exponentialRampToValueAtTime(k,q+.005),Ke.gain.exponentialRampToValueAtTime(1e-4,q+1.1);let Nt=d.createGain();Nt.gain.value=.4,Ke.connect(_),Ke.connect(Nt),Nt.connect(A),ue.start(q),Me.start(q),ue.stop(q+1.2),Me.stop(q+1.2);let gn=d.createBufferSource(),Fn=d.createBiquadFilter(),ps=d.createGain();gn.buffer=An,Fn.type="lowpass",Fn.frequency.value=260,Fn.Q.value=.7,ps.gain.setValueAtTime(k*1.2,q),ps.gain.exponentialRampToValueAtTime(1e-4,q+.22),gn.connect(Fn),Fn.connect(ps),ps.connect(_),gn.start(q),rr(Ke,q,q+1.2),rr(ps,q,q+.3)}function be(Z,k,$){if(!Q||j||!(k>0))return;k*=2.6;let q=Di($),re=Zn(Z),ue=d.createGain(),Me=d.createBiquadFilter();ue.gain.setValueAtTime(1e-4,q),ue.gain.exponentialRampToValueAtTime(k,q+.01),ue.gain.exponentialRampToValueAtTime(1e-4,q+.24),Me.type="lowpass",Me.frequency.value=1e3,Me.Q.value=.5,Me.connect(ue),[[re,.6],[re*2,.3]].forEach(function(Ke){let Nt=d.createOscillator(),gn=d.createGain();Nt.type="sawtooth",Nt.frequency.value=Ke[0],gn.gain.value=Ke[1],Nt.connect(gn),gn.connect(Me),Nt.start(q),Nt.stop(q+.3)});let et=d.createGain();et.gain.value=.6,ue.connect(et),et.connect(_),ue.connect(A),rr(ue,q,q+.3)}function Ee(Z,k){if(!Q||j||!(Z>0))return;let $=Di(k),q=d.createBufferSource(),re=d.createBiquadFilter(),ue=d.createGain();q.buffer=Pt,re.type="bandpass",re.frequency.value=1500,re.Q.value=.6,ue.gain.setValueAtTime(Z,$),ue.gain.exponentialRampToValueAtTime(1e-4,$+.045),q.connect(re),re.connect(ue),ue.connect(_),ue.connect(A),q.start($),rr(ue,$,$+.1)}function it(Z,k,$){if(!Q||j)return;let q=Di(k),re=d.createBufferSource(),ue=d.createBiquadFilter(),Me=d.createGain();re.buffer=Je,re.loop=!0,ue.type="bandpass",ue.frequency.value=2600,ue.Q.value=.4,Me.gain.setValueAtTime(1e-4,q),Me.gain.exponentialRampToValueAtTime(Z,q+$),Me.gain.exponentialRampToValueAtTime(1e-4,q+$+.08),re.connect(ue),ue.connect(Me),Me.connect(_),Me.connect(A),re.start(q),re.stop(q+$+.2)}function Et(Z,k,$,q,re,ue){ya[Z].forEach(function(Me){K(Me[0],q,k+Me[1]*$,Me[2]*$*.95),ue&&K(Me[0]-12,q*.55,k+Me[1]*$,Me[2]*$*.95,.06,4.2),re&&It(Zn(Me[0]+12),q*.5,Math.max(0,k+Me[1]*$-d.currentTime),2.2,jt)})}function Ut(Z,k,$,q,re,ue){if(!Zt){let Fn=document.querySelector(".lw-weg");Zt=Math.max(4e3,(Fn?Fn.offsetHeight:0)-innerHeight)}let Me=sr<0?0:k-sr,et=Math.abs(Me)*Zt,Ke=Me>0;sr=k,Ws=k,vn=q?5:k<P.ideen[0]?0:k<P.ring[0]?1:k<P.zuend?2:k<P.linie?3:4,k<P.loesungen-.02?oi=0:k>=P.linie&&(oi=8),k<P.ideen[0]?Mt=0:k>=P.ring[0]&&(Mt=1),Oi=vn===4?p((k-P.linie)/(Y-P.linie),0,1):0,as=f(.84,.97,k),_s+=(ue-_s)*(1-Math.exp(-Z*4));let Nt=Math.min(1,_s*1.6);mi+=(Nt-mi)*(1-Math.exp(-Z*(Nt>mi?5:.7))),c==="s"&&re<ki&&(mi=Math.max(mi,.7));let gn=vn===4&&c!=="s"?f(.93,.985,Oi):0;(Math.abs(gn-an)>.03||gn===0!=(an===0))&&(an=gn,_e||_.gain.setTargetAtTime(Ht(),re,.08)),c==="r"?wn(et,Ke,re):Xr(re)}function wn(Z,k,$){if(vn===0||vn===2)Ie!==0&&$>bn&&_t(0),Qn=0;else if(vn===1){let re=Math.min(3,Math.floor(Mt*4));re!==Qn&&(Qn=re,_t(re),k&&(K(jn[re]+12,.05,0,2.8,.25),se(jn[re],.12)))}let q=-1;if(vn===4&&Oi<.93&&(q=Math.min(31,Math.floor(Oi/.93*32))),q!==me){if(q>=0&&k&&$-Pn>.05){Pn=$;let re=q>>3;re!==Tt&&(Tt=re,_t([0,2,1,0][re]),K([69,72,74,76][re],.06+.012*re,0,2.4,.12),se(Fi[re],.22+.06*re)),be(Fi[re]+(q%2?12:0),(.05+.05*Oi)*(q%4===0?1.3:1)),q%4===2&&se(Fi[re],.08+.12*Oi),q===26&&it(.05,0,1.2)}me=q}if(vn!==4&&(Tt=-1),(vn===3||vn===5)&&$>bn){Bn+=Z;let re=vn===3?115:95*(1+1.5*as);if(Bn>=re&&(Bn=0,$-Pn>.07)){Pn=$;let ue=Dn%16,Me=1-.65*as;vn===5&&ue===0&&Dn>0&&(zn=(zn+1)%4,_t(zn),se(jn[zn],.2*Me),as<.3&&$-ei>1.7&&(ei=$,Et(zn,$+.02,.36,.06,!1))),be(jn[Ie]+[0,12,7,12][ue%4],vn===3?.03+.03*_s:(.035+.045*_s)*Me),Dn++}}else Bn=0}let Hn="aus",Xi=0;function gi(Z){if(!Q||j)return;let k=Di(Z),$=d.createBufferSource(),q=d.createBiquadFilter(),re=d.createGain();$.buffer=Pt,q.type="bandpass",q.frequency.value=2300,q.Q.value=2.5,re.gain.setValueAtTime(.42,k),re.gain.exponentialRampToValueAtTime(1e-4,k+.06),$.connect(q),q.connect(re),re.connect(_),$.start(k),[[820,.08,.05],[1730,.04,.035]].forEach(function(ue){let Me=d.createOscillator(),et=d.createGain();Me.type="triangle",Me.frequency.value=ue[0],et.gain.setValueAtTime(ue[1],k),et.gain.exponentialRampToValueAtTime(1e-4,k+ue[2]),Me.connect(et),et.connect(_),Me.start(k),Me.stop(k+.1)})}function Zi(Z){let k=0;for(let $=Sn-Xt;$>Z+.012;$-=Xt)k++;for(let $=1;$<=k;$++)(dn-$)%32===0&&Yn--;dn=Math.max(0,dn-k),Sn-=k*Xt}function ci(Z,k,$){if(Hn==="ruhe")return k===0&&Ie!==0&&_t(0,Z),(k===0||k===4)&&se(38,k?.035:.06,Z),k===0&&$%2===0&&(K(57,.032,Z,Xt*15.5,.5),K(62,.022,Z,Xt*15.5,.5)),!0;if(Hn==="wirbel"){let q=Xi;k===0&&Ie!==3&&_t(3,Z),k===0||k===4||q>.5&&(k===3||k===6)?se(36,(k===0?.18:.11)+.14*q,Z):q>.7&&se(36,.05+.5*(q-.7),Z),q>.84&&se(36,.04+.42*(q-.7),Z+Xt/2),be(36+(k%2?12:0),.04+.05*q,Z),q>.25&&(Ee(.012+.035*q,Z),Ee(.008+.025*q,Z+Xt/2));let re=Math.min(3,Math.floor(q*4));if(re!==Tt||k===0&&Z-li>Xt*3.5){let ue=re!==Tt;Tt=re,li=Z,K([67,69,70,72][re],.055+.04*q,Z,Xt*(ue&&k?5:7.5),.1),re===3&&(K(60,.045,Z,Xt*7.5,.12),K(55,.045,Z,Xt*7.5,.12))}return!0}if(Hn==="stopp")return k===0&&se(36,.035,Z),!0;if(Hn==="finale"){let q=[2,3,0,1][$],re=jn[q],ue=1.2,Me=[.42,0,0,.18,.3,0,.22,.12][k];return k===0&&q!==Ie&&_t(q,Z),Me&&Math.abs(Z-qi)>.05&&se(re,Me*ue,Z),k===0&&se(re-12,.16*ue,Z),be(re+(k%2?12:0),.075*ue,Z),k===0&&(Et(q,Z,Xt*2,.1,!0,!0),[re+12,re+19,re+24].forEach(function(et){K(et,.04,Z,Xt*7.6,.08,4)})),!0}return!1}function Zr(Z,k){let $=Hn;if(Z!==$)if(Hn=Z,Tt=-1,Z==="finale"&&($==="stopp"||$==="wirbel")){let q=Xt*2,re=k+2*q;qs(k),pe(k),dn=0,Yn=0,Kn=!1,Sn=re,mi=Math.max(mi,.8),ki=re+8*q,_t(2,k),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(ue){K(ue[0],ue[1],k+.015,q*2.3,.045,ue[2])}),se(41,.42,k+.015),se(29,.22,k+.015),gi(k+.015),se(41,.15,k+q),be(41,.07,k+q),se(36,.2,k+1.5*q),be(36,.08,k+1.5*q),se(36,.25,k+1.75*q),be(48,.09,k+1.75*q)}else qs(k),(Z!=="aus"||$!=="finale")&&pe(k),Zi(k)}function Ma(Z){let k=dn%8,$=(dn>>3)%4;if(k===0&&$===0&&Yn++,Hn!=="aus"&&vn===5&&ci(Z,k,$)){dn++;return}let q=vn===0||vn===2||vn===4&&Oi>.55,re=q?0:$,ue=jn[re],Me=mi,et=1-.7*as;if(k===0&&re!==Ie&&_t(re,Z),vn===0)k===0&&se(38,.04,Z);else if(vn===1)k===0&&(se(ue,.07+.1*Me,Z),K(ue+12,.023+.016*Mt,Z,Xt*7,.3)),Me>.12&&be(ue+(k%2?12:0),.02+.035*Me,Z);else if(vn===2){let Ke=f(P.ring[0],P.zuend,Ws);k%2===0&&se(k%4?45:38,.06+.2*Ke,Z),be(38+(k%2?12:0),.03+.05*Ke,Z),k===0&&K(57,.04+.03*Ke,Z,Xt*7,.2)}else if(vn===3)k===0?se(ue,.16+.1*Me,Z):k===4&&se(ue,.07+.06*Me,Z),be(ue+(k%2?12:0),.03+.04*Me,Z),k===0&&oi>=[1,3,5,7][$]&&Et($,Z,Xt*2,.05+.03*Me+.004*oi,oi>=7);else if(vn===4){let Ke=Oi;if(an<.5){k===0||k===4||Ke>.5&&(k===3||k===6)?se(ue,(k===0?.2:.12)+.14*Ke,Z):Ke>.72&&se(38,.05+.5*(Ke-.72),Z),Ke>.84&&se(38,.04+.45*(Ke-.72),Z+Xt/2),be(ue+(k%2?12:0),.045+.05*Ke,Z),Ke>.3&&(Ee(.012+.035*Ke,Z),Ee(.008+.025*Ke,Z+Xt/2));let Nt=Math.min(3,Math.floor(Ke*4));if(Nt!==Tt||k===0&&Z-li>Xt*3.5){let gn=Nt!==Tt;Tt=Nt,li=Z,K([69,72,74,76][Nt],.06+.04*Ke,Z,Xt*(gn&&k?5:7.5),.1),Nt===3&&(K(64,.05,Z,Xt*7.5,.12),K(57,.05,Z,Xt*7.5,.12))}}}else{let Ke=(.25+.75*Me)*et,Nt=[.4,0,0,.16,.28,0,.2,0][k],gn=Yn===1&&Kn,Fn=Math.abs(Z-qi)>.05;Nt&&Fn&&(as<.6||k===0)&&se(ue,Nt*Ke,Z),gn&&k===0&&se(ue-12,.19*Ke,Z),as<.6&&Fn&&be(ue+(k%2?12:0),(.03+.05*Me)*et,Z),k===0&&(Yn%2===1&&as<.5?Et($,Z,Xt*2,(.05+.05*Me)*et,!0,gn):K(ue+24,(.035+.02*Me)*et,Z,Xt*7.5,.25)),Yn%2===0&&(k===2||k===5)&&as<.6&&It(en[4+dn*3%6],.03*Ke,Math.max(0,Z-d.currentTime),2)}vn!==4&&(Tt=-1),dn++}function ba(Z,k,$){if(Z==="station-wirbel"){Xi=+k||0;return}if(Z==="station"){c==="s"&&Zr(k,$);return}if(Z==="ring"?(K(45,.05,0,3.2,.3),K(52,.04,0,3.2,.3),se(45,.22)):Z==="muendung"&&(oi=Math.max(oi,Math.min(8,k+1))),Z==="werk"&&c==="r"&&(se(38,.45),se(26,.25),k===0?(_t(3),[48,55,64].forEach(q=>K(q,.06,0,3,.1))):(_t(0),[50,57,62].forEach(q=>K(q,.06,0,3,.1))),zn=Ie,Dn=1,ei=$),c==="r"){if(Z==="zuenden2")oi=0,_t(0),se(38,.45),se(26,.28),Et(0,$+.06,.3,.085,!0),ei=$;else if(Z==="muendung"){let q=k%4;_t(q),se(jn[q],k>=4?.3:.16),Et(q,$+.03,.27,k>=4?.08:.06,k>=4),ei=$,Dn=0}else if(Z==="bruch"){vn=5,Dn=0,zn=0,Bn=0;let q=.7,re=4*q,ue=$+.3;bn=ue+4*re+2.5;for(let et=0;et<4;et++){let Ke=ue+et*re;_t(et,Ke),Et(et,Ke,q,.1,!0),se(jn[et],.42,Ke),se(jn[et],.2,Ke+2*q),se(jn[et],.14,Ke+3.5*q);for(let Nt=0;Nt<8;Nt++)be(jn[et]+(Nt%2?12:0),.05,Ke+Nt*q/2)}let Me=ue+4*re;_t(0,Me),K(74,.11,Me,3.2),K(62,.08,Me,3.2),se(38,.5,Me),se(26,.3,Me),It(Zn(86),.06,Me-d.currentTime,4)}}else if(Z==="zuenden2")qs($),oi=0,vn=3,dn=0,Sn=$+.03,se(26,.28),Et(0,$+.04,Xt*2,.08,!0);else if(Z==="muendung"){let q=Math.max($,Sn);for(;q-Xt>$+.01;)q-=Xt;q-Ui>Xt*.9&&(Ui=q,se(jn[Ie],.14,q),be(jn[Ie]+12,.07,q))}else if(Z==="bruch"){let q=Xt*2,re=$+2*q;qs($),vn=5,dn=0,Yn=0,Kn=!0,Sn=re,mi=Math.max(mi,.8),ki=re+8*q,Tt=-1,pe($),an=0,_e||_.gain.setTargetAtTime(Ht(),$,.015),_t(0,$),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(ue=>K(ue[0],ue[1],$+.015,q*2.3,.045,ue[2])),se(38,.3,$+.015),se(38,.15,$+q),be(38,.07,$+q),se(45,.2,$+1.5*q),be(45,.08,$+1.5*q),se(45,.25,$+1.75*q),be(50,.09,$+1.75*q),it(.035,$+.9*q,1.05*q)}else if(Z==="werk"){let q=Xt*2,re=jn[Ie]||38,ue=0;for(let Me=Sn-Xt;Me>$+.012;Me-=Xt)ue++;qs($),pe($);for(let Me=1;Me<=ue;Me++)(dn-Me)%32===0&&Yn--;dn=Math.max(0,dn-ue),Sn=$+.012,qi=Sn,Kn=!1,mi=Math.max(mi,.6),ki=$+4*q,[[re,.05,5.5],[re+12,.06,5],[re+19,.05,5],[re+24,.06,4],[re+31,.045,3.4],[re+36,.05,3.2]].forEach(Me=>K(Me[0],Me[1],$+.012,q*2.1,.04,Me[2])),se(re,.4,$+.012),se(re-12,.2,$+.012),[[re+36,.085],[re+43,.07],[re+48,.055]].forEach((Me,et)=>It(Zn(Me[0]),Me[1],.015+et*.012,4.2));{let Me=d.createBufferSource(),et=d.createBiquadFilter(),Ke=d.createGain();Me.buffer=Rn(1.3,1.8),et.type="highpass",et.frequency.value=2600,et.Q.value=.5,Ke.gain.setValueAtTime(1e-4,$),Ke.gain.exponentialRampToValueAtTime(.055,$+.03),Ke.gain.exponentialRampToValueAtTime(1e-4,$+1.2),Me.connect(et),et.connect(Ke),Ke.connect(_),Ke.connect(A),Me.start($)}}}function Sa(){if(!d)return;let Z=d.currentTime,k=[.17,.13,.1*De,.085*De,.07*De];V.forEach(($,q)=>{$.g.gain.setTargetAtTime(k[q],Z,1.4)}),v.frequency.setTargetAtTime(230+2500*Math.pow(De,1.4),Z,1)}function po(){if(j||!d&&!Cn())return!1;if(d.state==="suspended"&&d.resume(),!Q){Q=!0,_.gain.setTargetAtTime(Ht(),d.currentTime,.9),Sa();try{sessionStorage.setItem("lw-ton","an")}catch{}}return c==="s"&&!Un&&(Un=setInterval(function(){Q&&!j&&!_e&&!document.hidden&&d.state==="running"&&sr>=0&&Xr(d.currentTime)},90)),!0}return{start:po,laeuft:()=>Q&&!j,aus:()=>j,voraus:()=>d&&c==="s"?+(Sn-d.currentTime).toFixed(3):null,schalte(){j=!j;try{sessionStorage.setItem("lw-ton",j?"aus":"an")}catch{}return j?(d&&_.gain.setTargetAtTime(0,d.currentTime,.15),Q=!1):po(),!j},takt(Z,k,$,q,re){if(!Q||j)return;let ue=d.currentTime;Math.abs((re||0)-Xe)>.02&&(Xe=re||0,_e||_.gain.setTargetAtTime(Ht(),ue,2.2));let Me=q?(.35+.65*f(Y+.005,.62,k))*(1-.72*f(.84,.97,k)):0;Math.abs(Me-De)>.02&&(De=Me,Sa());let et=Math.min(1,Math.abs($)*9);X.gain.setTargetAtTime(et*.16,ue,.12),B.frequency.setTargetAtTime(350+et*1500,ue,.2),$t&&Ut(Z,k,$,q,ue,et);{let Ke=k>=P.eng[0]&&k<P.zuend?Math.floor((k-P.eng[0])/(P.zuend-P.eng[0])*6):-1;Ke>tn&&Ke>=0&&$>0&&(It([587.33,698.46,783.99,880,1046.5,1174.66][Ke],.03+.006*Ke,0,1.3),$t&&se(Ke%2?45:38,.1+.035*Ke)),tn=Ke}if(qe+=Z,!$t&&qe>13&&(qe=0,Ie=(Ie+1)%nt.length,V.forEach((Ke,Nt)=>Ke.os.forEach(gn=>gn.frequency.setTargetAtTime(nt[Ie][Nt],ue,1.3)))),lt-=Z*(1+et*2),lt<=0){lt=((q?.7:1.8)+Math.random()*(q?1.9:3.2))*(1+2.5*Xe);let Ke=q?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);It(en[Ke]*(Ie===1&&!$t?.943874:1),(q?.05:.035)*(1-.5*Xe),0,3)}},ereignis(Z,k){if(!Q||j)return;let $=d.currentTime;if($t&&ba(Z,k,$),Z==="bruch"){let q=d.createOscillator(),re=d.createGain();q.type="sine",q.frequency.setValueAtTime(96,$),q.frequency.exponentialRampToValueAtTime(30,$+1.5);let ue=c==="s"?.6:1;re.gain.setValueAtTime(.9*ue,$),re.gain.exponentialRampToValueAtTime(1e-4,$+2),q.connect(re),re.connect(_),q.start($),q.stop($+2.1);let Me=d.createBufferSource(),et=d.createBiquadFilter(),Ke=d.createGain();Me.buffer=Rn(1.6,1.5),et.type="lowpass",et.frequency.setValueAtTime(8e3,$),et.frequency.exponentialRampToValueAtTime(160,$+1.4),Ke.gain.value=.4*ue,Me.connect(et),et.connect(Ke),Ke.connect(_),Ke.connect(A),Me.start($),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Nt,gn)=>It(Nt,.11*(ue<1?.7:1),.03+gn*.07,4.5)),De=.5,Sa()}else if(Z==="werk"&&c!=="s"){let q=d.createOscillator(),re=d.createGain();q.type="sine",q.frequency.setValueAtTime(110,$),q.frequency.exponentialRampToValueAtTime(41,$+1.2),re.gain.setValueAtTime(.55,$),re.gain.exponentialRampToValueAtTime(1e-4,$+1.6),q.connect(re),re.connect(_),q.start($),q.stop($+1.7);let ue=d.createBufferSource(),Me=d.createBiquadFilter(),et=d.createGain();ue.buffer=Rn(1.3,1.8),Me.type="lowpass",Me.frequency.setValueAtTime(400,$),Me.frequency.exponentialRampToValueAtTime(5200,$+.5),et.gain.value=.16,ue.connect(Me),Me.connect(et),et.connect(_),et.connect(A),ue.start($),(c==="s"?k?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:k?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Ke,Nt)=>It(Ke,.1-Nt*.012,.04+Nt*.09,4.2))}else if(Z==="ring"){It(1174.66,.075,0,3.6),It(2349.32,.04,.02,3),It(1760,.035,.09,3.2);let q=d.createBufferSource(),re=d.createBiquadFilter(),ue=d.createGain();q.buffer=Rn(1.1,1.6),re.type="bandpass",re.Q.value=1.1,re.frequency.value=1500,ue.gain.setValueAtTime(1e-4,$),ue.gain.exponentialRampToValueAtTime(.04,$+.12),ue.gain.exponentialRampToValueAtTime(1e-4,$+1),q.connect(re),re.connect(ue),ue.connect(_),ue.connect(A),q.start($)}else if(Z==="enger")It(587.33,.03,.1,2);else if(Z==="zuenden2"){let q=d.createOscillator(),re=d.createOscillator(),ue=d.createGain();q.type="sine",re.type="sine",q.frequency.value=65.41,re.frequency.value=130.81;let Me=d.createGain();Me.gain.value=.3,re.connect(Me),Me.connect(ue),ue.gain.setValueAtTime(1e-4,$),ue.gain.exponentialRampToValueAtTime(.4,$+.02),ue.gain.exponentialRampToValueAtTime(1e-4,$+1.4),q.connect(ue),ue.connect(_),ue.connect(A),q.start($),re.start($),q.stop($+1.5),re.stop($+1.5);let et=d.createBufferSource(),Ke=d.createBiquadFilter(),Nt=d.createGain();et.buffer=Rn(.7,3),Ke.type="lowpass",Ke.frequency.value=1500,Ke.Q.value=.5,Nt.gain.value=.13,et.connect(Ke),Ke.connect(Nt),Nt.connect(_),Nt.connect(A),et.start($),[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]].forEach((gn,Fn)=>It(gn[0],gn[1],.02+Fn*.045,4.2))}else if(Z==="muendung"){let q=en[2+k%8];It(q,.05,0,3.4),It(q*1.5,.018,.06,2.6);let re=d.createOscillator(),ue=d.createGain();re.type="sine",re.frequency.value=q/4,ue.gain.setValueAtTime(1e-4,$),ue.gain.exponentialRampToValueAtTime(.07,$+.12),ue.gain.exponentialRampToValueAtTime(1e-4,$+1.6),re.connect(ue),ue.connect(_),re.start($),re.stop($+1.7)}else if(Z==="zuenden")It(1174.66,.11,0,3.6),It(2349.32,.035,.015,2.2),It(1760,.045,.11,3.2);else if(Z==="welle")It(en[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Z==="tipp")It(en[4+k%9],.016,0,.8);else if(Z==="funke")It(1174.66,.09,0,3),It(1760,.06,.12,3.4);else if(Z==="feld")It(1174.66,.045,0,2.6),It(1760,.03,.12,2.8);else if(Z==="bahn")It(en[2+k%7],.04,0,2.2);else if(Z==="idee")Mt=p(k,0,1);else if(Z==="wunsch"){let q=pt[Math.min(pt.length-1,Math.floor(Mt*pt.length))];$n(q,.13),It(q*1.5,.04,.07,2.2)}},ducke(Z){_e=Z,d&&Q&&_.gain.setTargetAtTime(Ht(),d.currentTime,Z?c==="s"?.7:.25:.8)},pegel(){if(!U)return 0;let Z=new Float32Array(U.fftSize);U.getFloatTimeDomainData(Z);let k=0;for(let $=0;$<Z.length;$++)k+=Z[$]*Z[$];return Math.sqrt(k/Z.length)},zustand(){return d?d.state:"keiner"},leiser(){return Xe},stille(Z){Math.abs(Z-Fe)<.01||(Fe=Z,d&&Q&&!_e&&_.gain.setTargetAtTime(Ht(),d.currentTime,.6))},stilleWert(){return Fe}}})(r);function ks(c){let d=c.length,_=[];for(let v=0;v<d;v++){let A=c[Math.max(0,v-1)],U=c[Math.min(d-1,v+1)],V=(U[1]-A[1])/(U[0]-A[0]);if(v>0&&v<d-1){let X=(c[v][1]-A[1])/(c[v][0]-A[0]),B=(U[1]-c[v][1])/(U[0]-c[v][0]);V=X*B<=0?0:Math.sign(X)*Math.min(Math.abs(V),3*Math.abs(X),3*Math.abs(B))}_.push(V)}return function(v){let A=0;for(;A<d-2&&v>c[A+1][0];)A++;let U=c[A],V=c[A+1],X=V[0]-U[0],B=p((v-U[0])/X,0,1),j=B*B,Q=j*B;return(2*Q-3*j+1)*U[1]+(Q-2*j+B)*X*_[A]+(-2*Q+3*j)*V[1]+(Q-j)*X*_[A+1]}}let hv=1.35,Jp=.25,Cf=[5,5],Pf=null,il=null,$p=null,Qp=null,jp=null,em=null,tm=null,nm=null,im=null,no=45,fv=112;function dv(){let c=ye.aspect,d=Math.tan(no*Math.PI/360),_=c<.8;Cf=Pe.map(qe=>Math.max(qe.b/((_?.94:.7)*2*d*c),qe.h/(.62*2*d)));let[v,A]=Pe,U=Cf,V=kt,X=Ot,B=P,j=_?1.25:1;il=ks([[0,Te],[B.auftakt,Te+.1],[B.ideen[0],Ae],[.106,Ae+(vt-Ae)*.205],[.13,Ae+(vt-Ae)*.494],[.152,Ae+(vt-Ae)*.759],[B.ideen[1],vt],[B.zuend,He],[B.schuss,He+C],[B.loesungen,He+C+.55],[B.linie,rt(M-1)+.35],[.32,-2.3],[.347,-1.15],[B.eintritt,$e-.05],[B.bruch,0],[.378,3.4],[.392,5.2],[B.faecher,7.6],[B.lenken[0],je],[B.lenken[1],dt],[B.bahnen,dt+2.2],[.62,v.oben_s-2.8],[B.werk1[0],v.oben_s],[B.werk1[1],v.unten_s+.4],[B.werk1[2],v.unten_s+1.3],[B.andere,v.unten_s+4.8],[.762,A.oben_s-3.85],[B.werk2[0],A.oben_s],[B.werk2[1],A.unten_s+.4],[B.werk2[2],A.unten_s+1.3],[.875,A.unten_s+5],[.915,X-2.5],[B.schluss,X],[.945,X+1.5],[1,X+3]]);let Q=_?.74:1,_e=[[0,.05,4.4],[B.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[B.ideen[1],.03,6.4],[.1815,-.02,5.95],[B.zuend,-.06,5],[B.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(qe=>[qe[0],il(qe[0])-qe[1]*2*qe[2]*Q*d,qe[2]*Q]),Xe=qe=>[qe,il(qe)-hv];Pf=ks(_e.map(qe=>[qe[0],qe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Xe(.408),Xe(B.faecher),Xe(B.lenken[0]),Xe(B.lenken[1]),Xe(B.bahnen),Xe(.62),[.638,v.s-2.9],[B.werk1[1],v.s-.12],[B.werk1[2],v.s+.45],Xe(B.andere),Xe(.762),[.779,A.s-3],[B.werk2[1],A.s-.12],[B.werk2[2],A.s+.45],Xe(.875),[.915,X-3.2],[.935,X-.1],[1,X]]));let De=_?(6*ot+1.6)/(2*d*c):Math.max(p(innerHeight/(224*d)*.93,6.4,9.2),4.9/(d*c)),Ie=6.2;fv=_?0:112,$p=ks(_e.map(qe=>[qe[1],qe[2]]).concat([[-3.3,6.3*Q],[-1.6,(_?5.3:6)*j],[-.4,(_?5.35:5.45)*j],[1.5,5.6*j],[4.2,De*.94],[6.5,De],[v.s-6.2,De],[v.s-1.6,U[0]],[v.s+.8,U[0]],[v.s+5.5,De],[A.s-6.5,De],[A.s-1.6,U[1]],[A.s+.8,U[1]],[V-2,Ie],[V,Ie]])),Qp=ks([[Te-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),jp=ks([[Te-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[v.s-5.5,.5],[v.s-1.2,0],[v.s+.8,0],[v.s+4.5,.5],[A.s-5.5,.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),em=ks([[Te-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[v.s-5.5,1.5],[v.s-1.2,0],[v.s+.8,0],[v.s+4.5,1.5],[A.s-5.5,1.5],[A.s-1.2,0],[A.s+.8,0],[A.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),Kc=e0(),tm=ks([[Te-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Ve],[V,Ve]]),nm=ks([[Te-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Ve],[V,Ve]]),im=ks([[Te-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[v.s-4,.42],[v.s-1.2,.24],[v.s+.8,.24],[v.s+5,.42],[A.s-4,.42],[A.s-1.2,.24],[A.s+.8,.24],[A.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),Jp=.04*2*4.5*Q*d*c,ce.uRadK.value=_?.85:1,$o(_),Av()}let Gi=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let d=c.hasAttribute("data-lw-st3"),_=c.getAttribute(d?"data-lw-st3":"data-lw-st").split(","),v=A=>d?ze+A*Qe:mn(A);return{el:c,von:v(+_[0]),bis:v(+_[1]),vonP:+_[0],d3:d,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(A=>({el:A,ab:v(+A.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),sm=Gi.find(c=>c.ort==="anfrage"),Ic=sm?sm.vonP:.935;function rm(c){let d=Gi.length?Gi[0].ort:"";return Gi.forEach(_=>{_.ort&&c>=_.von-.004&&(d=_.ort)}),d}l&&Gi.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let am=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Lc=e.querySelector(".lw-weg"),io=0;function om(){return io||(io=Math.max(1,(Lc?Lc.offsetHeight:i.scrollHeight)-innerHeight)),io}window.addEventListener("resize",function(){io=0}),window.addEventListener("load",function(){io=0});let sl=1,pv=0;function mv(){if(sl>Gi.length||pv++%3)return;let c=sl>1?Gi[sl-1]:null,d=Gi[sl]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),d&&!(d.sicht>0)&&(d.el.style.visibility="visible",d.el.style.opacity=".012"),sl++}let lm=-9,cm=-9,um=0;function gv(c,d){let _=innerHeight;Math.abs(c-lm)<1e-6&&Math.abs(d-cm)<.004&&_===um||(lm=c,cm=d,um=_,Gi.forEach((v,A)=>{let U=v.dv||(v.dv=1/Of(de(v.von))),V=v.db||(v.db=1/Of(de(v.bis))),X=v.von<=0?1:f(v.von-.004*U,v.von+.012*U,c),B=v.bis>=zt-1e-6?1:1-f(v.bis-.012*V,v.bis+.004*V,c),j=Math.min(X,B);if(j<=0&&v.sicht===0&&!(v.bleibt&&c>v.bis&&c<v.bis+.06))return;let Q=j;if(v.bleibt){let Xe=1-f(v.bis+.03*V,v.bis+.044*V,c),De=Math.min(X,Xe);Q=Math.max(j,De);let Ie=Q>.001?j/Q:0;v.el.style.setProperty("--lw-rest",Ie.toFixed(3)),v.el.style.setProperty("--lw-glanz",p((De-j)*1.4,0,1).toFixed(3))}if(v.sicht=Q,v.el.style.opacity=Q.toFixed(3),l){let Xe=Q>.001;Xe!==v.daV&&(v.daV=Xe,v.el.style.visibility=Xe?"":"hidden")}let _e=A===0?-f(0,P.auftakt*1.12,c)*.12*_:(B-X)*.07*_+((v.von+v.bis)/2-c)*60;v.el.style.transform="translate3d("+(v.ort==="anfrage"?0:-d*9).toFixed(1)+"px,"+_e.toFixed(1)+"px,0)",v.el.classList.toggle("lw-da",j>.6),v.spaet.forEach(Xe=>{Xe.el.style.opacity=(f(Xe.ab,Xe.ab+.014/Of(de(Xe.ab)),c)*(v.bleibt&&Q>.001?j/Q:1)).toFixed(3)})}),am.forEach(v=>{let A=gt(v.getAttribute("data-lw-sprung"));v.setAttribute("aria-current",Math.abs(c-A)<.06?"true":"false")}))}function Dc(c,d){window.scrollTo({top:ym(c)*om(),behavior:d?"auto":"smooth"})}Gi.forEach((c,d)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Dc(d===0?0:(c.von+c.bis)/2,!0)})}),am.forEach(c=>{c.addEventListener("click",function(){Dc(gt(c.getAttribute("data-lw-sprung")))})});let hm=document.querySelector("#menue [data-kontakt]");hm&&hm.addEventListener("click",function(c){c.preventDefault(),Dc(zt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let d=rm(Math.max(0,Wi));d==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(d="linie"),c.href=c.getAttribute("href").split("#")[0]+(d&&d!=="anfang"?"#zu="+d:"")})});let rl=e.querySelector(".lw-weiter"),If=rl?rl.querySelector("span"):null,fm=performance.now(),Lf=!1,Df=0,Pb=e.querySelector(".lw-start"),Qs=null;function Br(){let c=Jt.laeuft();i.classList.toggle("lw-ton-an",c),Qs&&(Qs.setAttribute("aria-pressed",c?"true":"false"),Qs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Qs.title=c?"Musik aus":"Musik an")}function Ff(){i.classList.add("lw-gewaehlt"),Df=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Qs=document.createElement("button"),Qs.type="button",Qs.className="rund lw-ton",Qs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Qs,c.firstChild),Qs.addEventListener("click",function(){Jt.laeuft()||Jt.aus()?Jt.schalte():Jt.start(),Br(),Ff()}));let d=e.querySelector("[data-lw-los]"),_=e.querySelector("[data-lw-leise]");d&&d.addEventListener("click",function(){Jt.aus()?Jt.schalte():Jt.start(),Br(),Ff(),Jt.ereignis("funke"),ce.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),_&&_.addEventListener("click",function(){Jt.aus()||Jt.schalte(),Br(),Ff()});let v="";try{v=sessionStorage.getItem("lw-ton")||""}catch{}if(v&&i.classList.add("lw-gewaehlt"),v==="an"){Jt.start();let A=function(){Jt.start(),Br(),window.removeEventListener("pointerdown",A,!0),window.removeEventListener("keydown",A,!0)};window.addEventListener("pointerdown",A,!0),window.addEventListener("keydown",A,!0)}Br()})();let Uf=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Mi=e.querySelector(".lw-live"),Nf=Mi?Mi.querySelector("iframe"):null,vv=Mi?Mi.querySelector("[data-lw-live-name]"):null,xv=Mi?Mi.querySelector("[data-lw-live-neu]"):null,Rs=!1;function dm(c){let d=Pe[c],_=Uf[c];if(!Mi||Rs)return;let v=_.getBoundingClientRect();Mi.style.setProperty("--x",v.left+"px"),Mi.style.setProperty("--y",v.top+"px"),Mi.style.setProperty("--w",v.width+"px"),Mi.style.setProperty("--h",v.height+"px"),vv.textContent=d.name,xv.href=d.url.split("?")[0],Nf.title="Website "+d.name,Nf.src=d.url,Mi.hidden=!1,Mi.offsetWidth,Mi.classList.add("lw-auf"),i.classList.add("lw-fest"),Rs=!0,Jt.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+d.name);let A=Mi.querySelector("[data-lw-live-zu]");A&&A.focus()}function Fc(c){if(Rs){if(Rs=!1,Mi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Jt.ducke(!1),setTimeout(function(){Rs||(Mi.hidden=!0,Nf.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}ad.getDelta(),Df=performance.now()+7e3}}if(Uf.forEach((c,d)=>{c.addEventListener("click",function(){Jt.start(),Br(),dm(d)})}),Mi){let c=Mi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Fc(!1)})}window.addEventListener("popstate",function(){Fc(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&Rs&&Fc(!1)});let zr=e.querySelector("form"),so=0,_v=0;function yv(){if(!zr)return;let c=_=>{let v=zr.querySelector('[name="'+_+'"]');return v&&v.value.trim()?1:0},d=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");d>so&&Jt.ereignis("feld"),so=d,zr.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}zr&&(zr.addEventListener("input",function(){ce.uPuls.value=Math.min(1,ce.uPuls.value+.5),Jt.ereignis("tipp",_v++),yv()}),zr.addEventListener("focusin",function(){ce.uPuls.value=Math.max(ce.uPuls.value,.6),Jt.start(),Br()}));let Bf=!1,Or=0,Wi=0,Uc=0,al=0,fn=-1,ol=0,pi=0,kr=0,Hr=0,js=0,pr=0,Vr=!1,Cs=null,pm=0,ma=0,Gr=0,ll=0;window.addEventListener("wheel",function(c){!Rs&&c.deltaX&&(Gr=p(Gr+c.deltaX*.0018,-1,1)),!Rs&&fn>.985&&c.deltaY&&(er=p(er+c.deltaY*.0011,0,1))},{passive:!0});let er=0,Nc=null;window.addEventListener("touchstart",function(c){Nc=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Nc===null||!c.touches[0]||fn<.985)return;let d=c.touches[0].clientY;er=p(er+(Nc-d)*.0025,0,1),Nc=d},{passive:!0}),document.addEventListener("keydown",function(c){fn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?er=p(er+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(er=p(er-.15,0,1)))}),document.addEventListener("keydown",function(c){Rs||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Gr=p(Gr-.55,-1,1):c.key==="ArrowRight"&&(Gr=p(Gr+.55,-1,1)))});let mm=1960,gm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Mv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],vm=c=>d=>{let _=0;for(;_<c.length-2&&d>c[_+1][0];)_++;let v=c[_],A=c[_+1];return v[1]+(A[1]-v[1])*f(v[0],A[0],d)},Bc=ee?[[.528,0],[.54,.7],[.612,.7],[.622,0]]:null,zf=vm((c=>{if(!Bc)return c;let d=c.findIndex(_=>_[0]>=Bc[0][0]);return c.slice(0,d).concat(Bc,c.slice(d))})(l?Mv:gm)),Hs={r:mm/1400},mr=4e3,tr=new Float64Array(mr+1);{let c=1/mr,d=A=>{let U=0,V=A(0);for(let X=1;X<=mr;X++){let B=A(X*c);U+=(V+B)*c/2,V=B}return U};Hs.f=1+(Hs.r-1)/d(vm(gm));let _=0,v=zf(0);for(let A=1;A<=mr;A++){let U=zf(A*c);_+=(v+U)*c/2,v=U,tr[A]=_}if(l||Bc||Qe){Hs.r=1+(Hs.f-1)*_;let A=(Hs.r+Qe)*1400-mm;if(Lc&&A>.5){let U=document.createElement("div");U.style.height=A.toFixed(1)+"vh",Lc.appendChild(U),io=0}}for(let A=0;A<=mr;A++)tr[A]=A*c+(Hs.f-1)*tr[A]}function Of(c){return 1+(Hs.f-1)*zf(c)}function xm(c){let d=p(c,0,1)*mr,_=Math.min(mr-1,Math.floor(d));return tr[_]+(tr[_+1]-tr[_])*(d-_)}function _m(c){c=p(c,0,Hs.r);let d=0,_=mr;for(;_-d>1;){let v=d+_>>1;tr[v]<=c?d=v:_=v}return p((d+(c-tr[d])/Math.max(1e-12,tr[_]-tr[d]))/mr,0,1)}function ym(c){return c=p(c,0,zt),p((xm(de(c))+(c>ze?Math.min(c-ze,Qe):0))/(Hs.r+Qe),0,1)}function bv(c){let d=p(c,0,1)*(Hs.r+Qe),_=xm(ze);return d<=_?_m(d):d<=_+Qe?ze+(d-_):_m(d-Qe)+Qe}function Mm(c){return ym(mn(c))}function zc(){Or=Cs!==null?Cs:bv(p((window.scrollY||i.scrollTop)/om(),0,1)),al=de(Or)}window.addEventListener("scroll",function(){zc(),fm=performance.now(),(window.scrollY||0)>30&&(Lf=!0,al>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let gr=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let d=c.clientX/innerWidth*2-1,_=c.clientY/innerHeight*2-1;if(pm+=Math.hypot(d-kr,_-Hr),kr=d,Hr=_,Vr=!0,Bf=c.pointerType==="mouse",gr&&c.pointerType==="mouse"){gr.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",gr.classList.add("lw-an");let v=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;gr.classList.toggle("lw-tauchen",!!(v&&v.hasAttribute("data-lw-tauch"))),gr.classList.toggle("lw-klick",!!(v&&!v.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Vr=!1,gr&&gr.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(Vr=!1)});let Oc=new lc,Lb=h(),Vs=h(),bm=new Is,ro=h();function Sv(c,d,_){return Oc.setFromCamera({x:c,y:-d},ye),ye.getWorldDirection(Vs),bm.setFromNormalAndCoplanarPoint(Vs,ro),Oc.ray.intersectPlane(bm,_)}window.addEventListener("pointerdown",function(c){if(Rs)return;let d=c.target;if(d&&d.closest&&d.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let _=Sv(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,h());_&&(ce.uWelle1.value.set(_.x,_.y,_.z,ce.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Jt.aus()&&(Jt.start(),Br()),Jt.ereignis("welle"))});let Sm=e.querySelector(".lw-buehne"),fs={w:0,h:0,pr:0,sch:0};function kf(){let c=Sm.clientWidth||innerWidth,d=Sm.clientHeight||innerHeight,_=c/d,v=b.getPixelRatio(),A=d;l&&fs.w===c&&fs.pr===v&&fs.sch===Ce&&Math.abs(d-fs.h)<fs.h*.22&&(A=fs.h),(fs.w!==c||fs.h!==A||fs.pr!==v||fs.sch!==Ce)&&(fs.w=c,fs.h=A,fs.pr=v,fs.sch=Ce,b.setSize(c,A,!1),pa.setPixelRatio(v),pa.setSize(c,A),Sf.setSize(Math.max(2,Math.round(c*v*(l?.5:.75))),Math.max(2,Math.round(A*v*(l?.5:.75))))),da.uniforms.uAufl.value.set(c*v,A*v),ye.aspect=_,no=_>=1.25?45:p(2*Math.atan(Math.tan(27*Math.PI/180)/_)*180/Math.PI,45,92),ye.fov=no,ye.updateProjectionMatrix();let U=A*v;ce.uSeit.value=_,ce.uTanH.value=Math.tan(no*Math.PI/360),ce.uBildPx.value=U,ce.leereGroesse.value=U*.012,ce.staubGroesse.value=U*.014,ce.ideenGroesse.value=U*.028,ce.flussGroesse.value=U*.01,dv(),fn=-1,ao.forEach(V=>{V.breit=0}),typeof fo<"u"&&fo&&fo.groesse&&fo.groesse(_)}let wm=e.querySelector(".lw-schilder"),ao=[],cl=h();function ul(c,d){let _=document.createElement("span");_.className="lw-schild"+(d?" "+d:""),_.innerHTML=c,wm&&wm.appendChild(_);let v={el:_,ort:h(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(A,U,V){let X=p(A||0,0,1),B=1;if(v.k=1,X>.004){cl.copy(v.ort).applyMatrix4(ye.matrixWorldInverse);let j=-cl.z;if(j<.3)X=0;else{X*=f(v.nah*.5,v.nah,j)*(1-f(v.fern*.7,v.fern,j)),B=v.fest?1:p(5.5/j,v.kMin||.55,v.kMax||1.3),v.zug&&(B*=1-.3*v.zug),v.k=B,cl.applyMatrix4(ye.projectionMatrix),v.breit||(v.breit=Math.max(_.offsetWidth,v.platz?v.platz.offsetWidth:0)||1);let Q=v.breit*B/2;v.x=v.randX?v.randX>0?innerWidth-16-Q:16+Q:p((cl.x*.5+.5)*innerWidth+(U||0)+v.seite*(Q+v.luft),Q+10,innerWidth-Q-10),v.y=(-cl.y*.5+.5)*innerHeight+(V||0)+v.hoch,X*=f(l?112:64,l?150:104,v.y)}}if(X<=.004){v.da&&(v.da=!1,_.style.opacity="0",_.style.visibility="hidden");return}v.da||(v.da=!0,_.style.visibility="visible"),_.style.opacity=X.toFixed(3),_.style.transform="translate3d("+v.x.toFixed(1)+"px,"+v.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+B.toFixed(3)+")"}};return ao.push(v),v}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){ao.forEach(c=>{c.breit=0})});let kc=e.querySelector(".lw-satzpunkt"),oo=Gi.length?Gi[0].el:null,ri=h(),hl=h(),Db=h(),Ii=h(),ga=0,Fb=0,Ub=0,Nb=0,wv=-1,va=0,Bb=0,Em=0,Tm=0,Am=0,Wr=h(),Rm=h(),zb=h(),ds=h(),Cm=h(),lo=new ii,Pm=new ii;function Ob(c,d){if(ga<.3)return-1;let _=-1,v=l?38:26;for(let A=0;A<Pi;A++){let U=at[A];if(U.sx<-900)continue;let V=Math.hypot(U.sx-c,U.sy-d);V<v&&(v=V,_=A)}return _}let Ev=null,kb=6,Hc=-9,Hf=.5,Vf=2.2,Vc=-1,Im=0,Gf=!1,Lm=0,Dm=0,Hb=null,co=-9,Wf=-99,qf=0,Fm=.8,Tv=.02,Um=.095,Li=0,Gs=0,xa=0,Gc=ts,_a=null,nr=-99,Xf=-99,Zf=null,Nm=new ii,Bm=new ii,Yf=h(),zm=new ii,fl=0,uo=0,Kf=-9,Om=!1,dl=h(0,-He,0),pl=0,ml=0;function km(c,d){let _=f(Te+.05,Te+.7,c)*(1-f(Ae+.9,vt-.45,c));return d.set(Math.sin((c-Te)*1.9)*Jp*_,-c,0)}function Vb(c,d,_){Oc.setFromCamera({x:c/innerWidth*2-1,y:-(d/innerHeight*2-1)},ye);let v=Oc.ray;return Math.abs(v.direction.z)<1e-5?null:_.copy(v.direction).multiplyScalar(-v.origin.z/v.direction.z).add(v.origin)}function Av(){at.forEach(function(c){km(Ae+(vt-Ae)*c.g,c.heim).add(c.ab)})}let gl=ul(ge.funke,l?"lw-marke lw-mittig":"lw-marke");l?gl.hoch=30:(gl.seite=1,gl.luft=20),gl.wo=function(){return gl.ort.copy(ri),f(P.funke[0]+.001,P.funke[0]+.012,fn)*(1-f(P.funke[1]-.01,P.funke[1]+.001,fn))};function Wc(c,d){let _=ul(c,"lw-wunsch");return _.kMin=.98,l?(_.seite=d?1:-1,_.luft=-22,_.hoch=-19,_.kMax=1):(_.seite=d?1:-1,_.luft=13,_.el.classList.add(d?"lw-nach-rechts":"lw-nach-links")),_}let Hm=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',Rv=ge.fest.slice(),qc=[];function Cv(){let c=Rv.shift();if(!c){let d=ge.versteckt.filter(_=>qc.indexOf(_)<0);c=d[Math.floor(Math.random()*d.length)]||ge.versteckt[0]}return qc.push(c),qc.length>10&&qc.shift(),c}let Pv=[];for(let c=0;c<6;c++){let d=Wc("",!0);d.el.classList.add("lw-versteckt"),d.pt=-1,d.a=0,d.ziel=0,d.rechts=null,d.wo=function(){if(d.pt<0||d.a<.004)return 0;let _=at[d.pt];d.ort.copy(_.ort);let v=_.sx>=innerWidth/2;return v!==d.rechts&&(d.rechts=v,d.seite=v?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",v),d.el.classList.toggle("lw-nach-links",!v))),d.a},Pv.push(d)}let bi=at.map((c,d)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,d)),Jf=(function(){let c=ge.versteckt.slice();for(let d=c.length-1;d>0;d--){let _=Math.floor(y()*(d+1)),v=c[d];c[d]=c[_],c[_]=v}return ge.fest.concat(c).map(function(d){let _=Wc(Hm(d),!0);_.el.classList.add("lw-versteckt"),_.text=d,_.id=null,_.hoch0=_.hoch;let v=null;return _.wo=function(){let A=_.id;return!A||A.lbl<.004?(v=null,_.zug=0,0):(_.ort.copy(A.ort),v===null&&(v=A.sx>=ss||A.sx<-900,_.seite=l?0:v?1:-1,_.breit=0,l||(_.el.classList.toggle("lw-nach-rechts",v),_.el.classList.toggle("lw-nach-links",!v)),_.el.classList.remove("lw-plopp"),_.el.offsetWidth,_.el.classList.add("lw-plopp")),_.hoch=_.hoch0+(A.schieb||0),_.zug=A.zug||0,A.lbl*(A.dimm===void 0?1:A.dimm)*f(xs-8,xs-34,A.sy+_.hoch+12))},_})})(),Xc=()=>Jf.find(c=>!c.id)||Jf.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Jf.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,d)=>(c.id.seit||0)-(d.id.seit||0))[0];function Iv(c){if(c.schild)return!0;let d=Xc();return d?(d.id&&(d.id.schild=null,d.id.spruch=null),d.id=c,c.schild=d,c.spruch=d.text,!0):!1}at.forEach(function(c){if(!c.text)return;let d=Wc(c.text,c.ab.x>0);if(!c.versteckt){d.wo=function(){return d.ort.copy(c.ort),c.sicht};return}d.el.classList.add("lw-versteckt");let _=null,v=!1;d.wo=function(){if(c.sicht<.004)return v=!1,0;v||(v=!0,d.el.innerHTML=Hm(Cv()),d.breit=0),d.ort.copy(c.ort);let A=c.sx>=innerWidth/2;return A!==_&&(_=A,d.seite=A?1:-1,d.breit=0,l||(d.el.classList.toggle("lw-nach-rechts",A),d.el.classList.toggle("lw-nach-links",!A))),c.sicht}});let ss=0,vr=0,$f=Gi.find(c=>c.ort==="ideen")||null,Vm=$f?$f.el.querySelector("h2"):null,xs=600,Lv=["funke","linie","loesungen"].map(c=>Gi.find(d=>d.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function Dv(){let c=Vm?Vm.getBoundingClientRect().top-($f.sicht<.5?innerHeight*.075:0):innerHeight*.74;Lv.forEach(d=>{d.s.sicht>.03&&(c=Math.min(c,d.h2.getBoundingClientRect().top))}),xs=c}function Qf(c,d){let _=innerWidth,v=innerHeight;if(c.sx<-900)return!1;let A=c.schild||Xc(),U=(A&&(A.breit||A.el.offsetWidth)||230)*p(5.5/Math.max(.5,ce.uFokus.value-c.nah),.98,1.3);if(l)return(d?c.vz<.3||c.nah<.35||c.sy<172||c.sy>xs-60:c.vz<.1||c.sy<120||c.sy>xs-26)?!1:!(Math.abs(c.sy-19-vr)<32&&Math.abs(p(c.sx,U/2+10,_-U/2-10)-ss)<U/2+22);if(d){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(v*.69,xs-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>xs-30||c.sx<8||c.sx>_-8)return!1;let V=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=ss;if((V?_-c.sx:c.sx)<13+U+(d?18:0))return!1;let X=V?c.sx:c.sx-13-U,B=V?c.sx+13+U:c.sx;return!(Math.abs(c.sy-vr)<34&&ss>X-26&&ss<B+26)}function Fv(c){let d=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=xs-26&&c.sx>20&&c.sx<d-20;if(c.sy<80||c.sy>xs-30||c.sx<8||c.sx>d-8)return!1;let _=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?d-c.sx:c.sx)>=13+_*.9}let Gm=new ii,jf=h(),Wm=h(),vl=h();function Uv(c){let d=va;if(d<.05)return 1.5;Wm.set(ds.x/d,ds.y/d,0),jf.copy(c.weit).applyQuaternion(lo);let _=innerHeight/(2*Math.tan(ye.fov*Math.PI/360)),v=ce.uFokus.value,A=Math.max(.01,jf.length()),U=0;for(let V=1;V<=6;V++){let X=V*.25;Gm.setFromAxisAngle(Wm,d*X),vl.copy(jf).applyQuaternion(Gm);let B=_/Math.max(1,v-vl.z),j=ss+vl.x*B,Q=vr-vl.y*B;if(vl.z/A<.06||Q<96||Q>xs-36||j<40||j>innerWidth-40)break;U=X}return U}function Nv(c){let d=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>xs-56)return!1;if(l)return!0;let _=c.schild||Xc(),v=(_&&(_.breit||_.el.offsetWidth)||230)*1.06,A=c.sx>=ss;if((A?d-c.sx:c.sx)<13+v+10)return!1;let U=A?c.sx:c.sx-13-v,V=A?c.sx+13+v:c.sx;return!(Math.abs(c.sy-vr)<34&&ss>U-26&&ss<V+26)}function Bv(c){let d=c.schild||Xc(),_=(d&&d.breit||230)*1.1,v=c.sx>=ss,A=l?p(c.sx,_/2+10,innerWidth-_/2-10)-_/2:v?c.sx:c.sx-15-_,U=A+_+(l?0:15),V=c.sy+(l?-19:0);for(let X=0;X<bi.length;X++){let B=at[bi[X]];if(B===c||!(B.zeigen&&B.t===0||B.lbl>.02)||B.sx<-900)continue;if(Math.abs(B.sy-c.sy)<26&&Math.abs(B.sx-c.sx)<70)return!1;let j=B.schild;if(!j)continue;let Q=(j.breit||230)*(j.k||1)/2,_e=j.da?j.x:B.sx+(j.seite||0)*(Q+13),Xe=j.da?j.y:B.sy;if(Math.abs(Xe-V)<42&&A<_e+Q+16&&U>_e-Q-16)return!1}return!0}function qm(c){let d=c.schild;if(!d||c.sx<-900)return 0;let _=(d.breit||230)*(d.k||1)/2,v=(d.seite||0)*(_+(d.luft||13));for(let A=0;A<bi.length;A++){let U=at[bi[A]];if(U===c||!(U.lbl>.03)||!U.schild||!U.schild.da)continue;let V=U.schild,X=V.breit*(V.k||1)/2;for(let B=1;B<=5;B++){let j=B/6,Q=c.sx+(ss-c.sx)*j+v,_e=c.sy+(vr-c.sy)*j+(d.hoch||0);if(Math.abs(Q-V.x)<_+X+10&&Math.abs(_e-V.y)<30)return 0}}return 1}di.forEach(function(c,d){let _=Wc(c.text,c.seite>0),v=rt(d),A=d===0,U=d===M-1;_.el.classList.add("lw-antwort","lw-zufluss"),c.schild=_,l?(_.randX=c.seite,_.hoch=-34,_.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(_.luft=6,_.hoch=2),_.wo=function(){let V=ce.uFront.value,X=V-v;return!(fn>P.zuend)||X<-he-J||X>1.6?0:(_.ort.copy(c.p[0]),l?(A?f(-he+.05,-he+.3,X):f(-J-.02,-J+.08,X))*(1-(U?f(.25,.5,X):f(-.08,.02,X))):f(-he,-he+.28,X)*(1-f(.9,1.3,X)))}});let zv=1.9,Xm=.14,Ov=.96,kv=2.2,Zm=.995,ed=c=>Zm-Um-c*Tv,Ym=-9,Km=0;function Hv(c,d,_){let v=Math.tan(ye.fov*Math.PI/360),A=p(_,Te,$e);km(A,hl),ye.getWorldDirection(Vs);let U=2*Math.max(.5,Ii.copy(hl).sub(ye.position).dot(Vs))*v/innerHeight,V=1-f(Ae+.9,vt-.45,A);hl.x+=js*20*U*V*ma,hl.y-=pr*12*U*V*ma,ri.copy(hl),ai.copy(ri).project(ye),ss=(ai.x*.5+.5)*innerWidth,vr=(-ai.y*.5+.5)*innerHeight;let X=Qa.material.uniforms,B=1,j=0,Q=2.4,_e=d*.045/P.auftakt,Xe=Math.exp(-Math.pow((_e-.036)/.0055,2));Dm<.034&&_e>=.034&&_e<.05&&pi>0&&(Jt.ereignis("zuenden"),Hc=xt,Hf=xt*7.31%1),Dm=_e,_e<.05?(B=f(.031,.037,_e),j=0,Q=2.4,kc&&(kc.style.opacity=(1-f(.016,.025,_e)).toFixed(3)),oo&&(oo.style.setProperty("--lw-weg",f(.004,.026,_e).toFixed(3)),oo.style.setProperty("--lw-fort",f(.002,.012,_e).toFixed(3))),Gf=!1):Gf||(Gf=!0,kc&&(kc.style.opacity="0"),oo&&(oo.style.setProperty("--lw-weg","1"),oo.style.setProperty("--lw-fort","1")));let De=(_-Ae)/(vt-Ae),Ie=ae(d),qe=Ie>0&&d<ie;qf=De;let lt=!qe&&d>=ie?Pi:0,nt=0,en=0,pt=0,Mt=!1;{let Zt=p((d-P.ring[0])/(P.ring[1]-P.ring[0]),0,1);xa=1-(1-Zt)*(1-Zt)*(1-Zt)}{let Zt=p((d-P.eng[0])/(P.zuend-P.eng[0]),0,1);Li=Zt*Zt*(.55+.45*Zt)}if(Gs=f(P.zuend-.003,P.zuend+.0015,d),Gc=(_i+(ts-_i)*Math.pow(1-Li,1.25))*(.1+.9*xa),qe){let Zt=ce.uZug.value*.18/(vt-Ae),Bn=f(.03,.4,Math.abs(ce.uZug.value)),Dn=f(.3,1,Ie)*(1-f(ie-.0035,ie-4e-4,d));ga=f(Mc[0],Mc[1],De)*(1-f(Mc[2],Mc[3],De));{let Pn=Vr?kr-Em:0,me=Vr?Hr-Tm:0;Em=kr,Tm=Hr;let Tt=Math.abs(Pn)<.4&&Math.abs(me)<.4?1:0,Qn=1-Math.exp(-c*5),bn=Math.max(c,.008),ei=1-Math.exp(-c*9);pl+=(kr-pl)*ei,ml+=(Hr-ml)*ei;let Sn=Math.max(Math.abs(pl),Math.abs(ml)),dn=Math.hypot(pl,ml)||1,Yn=zv*Math.pow(p((Sn-Xm)/(Ov-Xm),0,1),kv)*ma*(Bf?1:0),ki=(-(Pn/bn)*1.35*Tt-pl/dn*Yn-ll*1+(l?.3:.03))*Dn,Ui=(-(me/bn)*1.35*Tt-ml/dn*Yn-p(pi*22,-.5,.5)*Dn*(1-f(.45,.62,De)))*Dn;ds.x+=(Ui-ds.x)*Qn,ds.y+=(ki-ds.y)*Qn;{let jt=Math.hypot(ds.x,ds.y);jt>3.4&&ds.multiplyScalar(3.4/jt)}let li=Math.hypot(ds.x,ds.y);li>1e-5&&(Cm.set(ds.x/li,ds.y/li,0),Pm.setFromAxisAngle(Cm,li*c),lo.premultiply(Pm).normalize(),Am+=li*c),va=li}ye.getWorldDirection(Vs),Rm.copy(ye.position).sub(ri).normalize(),Yf.set(0,-_,0),Nm.copy(zm).invert().premultiply(qr),zm.copy(qr);let zn=fa;for(let Pn=0;Pn<Pi;Pn++){let me=at[Pn],Tt=p((De-(me.g-me.reise))/me.reise,0,1);Tt>0&&!me.los&&(me.flugMit=!!(me.zeigen&&me.schild));let Qn=Tt>0&&me.flugMit,bn=Qn?Tt*(.55+.45*Tt):Tt*Tt*(.3+.7*Tt);if(me.eFlug=bn,Tt>0&&Tt<1){(me.eAlt===null||me.eAlt===void 0)&&(me.eAlt=bn,me.ev=0,me.bew=0);let jt=(bn-me.eAlt)/Math.max(c,.001),Kn=Math.sign(me.ev)*f(.05,.25,Math.abs(me.ev));me.eAlt=bn,me.ev+=(jt-me.ev)*(1-Math.exp(-c*6)),me.bew+=(Kn-me.bew)*(1-Math.exp(-c*(Kn*me.bew>=0&&Math.abs(Kn)>Math.abs(me.bew)?7:4.5)))}else me.eAlt=null,me.ev=0,me.bew=0;let ei=f(me.geb,me.geb+.26,Ie);me.eb=ei;let Sn=.8+.2*Math.sin(xt*(.45+me.k%.9)+me.k)+.55*Math.pow(Math.max(0,Math.sin(xt*(.11+me.k*7.7%.09)+me.k*3.1)),60),dn=ei*(1-f(.88,1,Tt)),Yn=.024*(1-bn);if(Wr.copy(me.heim),!me.text||me.versteckt){ai.copy(ri).addScaledVector(me.weit,1+.6*(1-ei)*(1-ei)),Wr.lerp(ai,ga);let jt=me.weit.dot(Rm),Kn=jt/Math.max(.01,me.weit.length());me.dvz=(me.dvz||0)+((Kn-(me.vz||0))/Math.max(c,.001)-(me.dvz||0))*(1-Math.exp(-c*4)),me.vz=Kn,me.nah=jt}if(Tt>0){if(me.los||(me.los=h().copy(Wr),me.tVor=Tt,me.tBew=xt,Tt<.7&&(me.flugMit||me.hell>1.2)&&(me.schweif=nv())),Tt>me.tVor+1e-6&&(me.tBew=xt),Qn){let jt=f(0,.4,Tt)*p((Tt-me.tVor)/Math.max(c,.001)/.25,0,1);jt>.001&&(Bm.identity().slerp(Nm,jt),me.los.sub(Yf).applyQuaternion(Bm).add(Yf))}me.tVor=Tt,Wr.copy(me.los)}else me.los=null,me.flugMit=!1;if((Tt<=0||Tt>=1)&&me.schweif>=0){let jt=me.schweif*(Ts+1)*2;for(let Kn=0;Kn<(Ts+1)*2;Kn++)zn.aa[jt+Kn]=0;Hp(me)}me.t=Tt;let ki=Math.exp(-Math.max(0,xt-me.klick)*1.6),Ui=p(Tt-Zt/me.reise,0,1);me.ort.set(Wr.x+Math.sin(xt*.33+me.k)*Yn,Wr.y+Math.sin(xt*.29+me.k*1.7)*Yn,Wr.z).lerp(ri,bn);{let jt=Qn?Ui*(.55+.45*Ui):Ui*Ui*(.3+.7*Ui);Ii.copy(Wr).lerp(ri,jt)}if(me.schweif>=0&&me.los){let jt=Math.abs(me.bew||0),Kn=(me.bew||0)<0,_t=(Qn?.24:.17)*f(0,.7,jt),K=dn*f(0,.09,Tt)*(1-f(.8,.97,Tt))*(Qn?.62:.2*Math.min(1.5,me.hell))*f(0,.45,jt),pe=(Qn?7.5:4.2)*(l?.8:1);xr.copy(ri).sub(me.los).normalize();for(let Ye=0;Ye<=Ts;Ye++){let Wt=(me.schweif*(Ts+1)+Ye)*2,Un=Ye*_t/Ts,qi=Kn?Math.min(1,bn+Un):Math.max(0,bn-Un);ai.copy(me.los).lerp(ri,qi),zn.pos.set([ai.x,ai.y,ai.z,ai.x,ai.y,ai.z],Wt*3),zn.tan.set([xr.x,xr.y,xr.z,xr.x,xr.y,xr.z],Wt*3),zn.aa[Wt]=zn.aa[Wt+1]=(Kn?bn+Un<1:bn>Un)?K:0,zn.bb[Wt]=zn.bb[Wt+1]=pe*(1-.82*Ye/Ts)}Mt=!0}dn>.05?(ai.copy(me.ort).project(ye),me.sx=(ai.x*.5+.5)*innerWidth,me.sy=(-ai.y*.5+.5)*innerHeight):me.sx=-999,me.hov=me.lbl,Vp.set([me.ort.x,me.ort.y,me.ort.z,Ii.x,Ii.y,Ii.z],Pn*6);let li=me.schweif>=0&&Tt>0?f(0,.12,Tt)*f(0,.5,Math.abs(me.bew||0)):0;xf[Pn*2]=dn*me.hell*(Sn+1.3*bn)*(1+1.4*me.hov+2.2*ki+(Qn?.9:.5)*li),xf[Pn*2+1]=dn*me.hell*(Tt>0&&Tt<1?1:0)*Bn*(me.schweif>=0?.35:1),bc[Pn*2]=me.gr*(1+.6*me.hov+.9*ki+(Qn?.35:.15)*li),_f[Pn*2]=_f[Pn*2+1]=Math.min(1,me.hov*1.6+(Qn?1:0)),me.sicht=me.versteckt?me.hov*dn:f(me.auf,me.auf+.07,De)*(1-f(.55,.92,Tt)),lt+=f(0,.028,De-me.g);{let jt=(De-me.g)/.06;jt>0&&jt<1&&(nt+=Math.sin(jt*Math.PI)*(1-jt))}De>=me.g&&en++,Tt>=.94&&pt++}nt=Math.min(nt,1.1),uo+=(nt-uo)*(1-Math.exp(-c*5)),nt=uo;{let Pn=l?2:6,me=1-Math.exp(-c*7),Tt=De>Fm,Qn=innerWidth,bn=va<.5,ei=bn?1.5:.7;Dv(),De<Fm-.02&&at.forEach(_t=>{_t.fin=!1}),bi.forEach(_t=>{let K=at[_t];K.t>=.985?K.zeigen&&(K.zeigen=!1,K.sperre=xt+2):K.t>0&&K.t<.9&&pi<0&&K.flugMit&&!K.zeigen&&K.schild&&K.schild.id===K?(K.zeigen=!0,K.seit=xt,K.dimm=1):K.zeigen&&K.t===0&&!(Tt&&K.fin?K.sx>0&&K.sx<Qn&&K.sy>60&&K.sy<xs-24&&K.vz>-.3:xt-K.seit<ei?Fv(K):Qf(K,!1))&&(K.zeigen=!1,K.fin=!1,K.sperre=xt+1.2)}),De<co-.02&&(co=-9);let Sn=-1,dn=9;for(let _t=0;_t<Pi;_t++){let K=at[_t],pe=K.g-K.reise;K.t===0&&pe>De&&pe<dn&&(dn=pe,Sn=_t)}let Yn=(_t,K)=>qm(at[K])-qm(at[_t])||at[_t].seit-at[K].seit,ki=_t=>!bi.some(K=>at[K].fin&&at[K].finPlatz===_t&&(at[K].zeigen||at[K].t>0&&at[K].t<1));if(Tt){let _t=bi.filter(K=>{let pe=at[K];return pe.zeigen&&pe.t===0&&!pe.fin}).sort(Yn);for(let K=_t.length-1;K>=0;K--){let pe=at[_t[K]],Ye=0;for(;Ye<Pn&&!(ki(Ye)&&ed(Ye)>=De+.003);)Ye++;let Wt=Ye<Pn?ed(Ye):De+.003,Un=Math.min(Um,Zm-Wt);if(Un<.03){pe.zeigen=!1;continue}pe.g=Wt+Un,pe.reise=Un,pe.fin=!0,pe.finPlatz=Ye<Pn?Ye:-1}}else if(Sn>=0&&!at[Sn].zeigen&&dn-De<.03&&pi>0&&dn-co>.055){let _t=bi.filter(pe=>at[pe].t>0&&at[pe].t<.985&&at[pe].flugMit&&at[pe].schild).map(pe=>at[pe].schild.seite),K=bi.filter(pe=>{let Ye=at[pe];return Ye.zeigen&&Ye.t===0&&Ye.lbl>.5&&xt-Ye.seit>.9&&(l?!_t.length:_t.indexOf(Ye.schild.seite)<0)}).sort(Yn)[0];if(K!==void 0){let pe=at[Sn],Ye=at[K];[pe.g,Ye.g]=[Ye.g,pe.g],[pe.reise,Ye.reise]=[Ye.reise,pe.reise],Ye.reise=.17,Ye.g=dn+.17,co=dn}}let Ui=bi.filter(_t=>{let K=at[_t];return K.zeigen&&K.t===0||K.lbl>.02&&(!l||K.t===0)}).length,li=bn?Ie<.95?.4:.22:.14,jt=!Tt;if(Tt)for(let _t=0;_t<Pn;_t++)ki(_t)&&ed(_t)>=De+.03&&(jt=!0);let Kn=Tt&&!jt&&Ui<2;if(Kn&&(jt=!0),Ui<Pn&&jt&&Ie>.2&&xt-Kf>li){let _t=bi.filter(K=>{let pe=at[K];return!pe.zeigen&&pe.t===0&&pe.eb>.55&&!(pe.sperre>xt)&&(Tt&&!Kn||pe.g-pe.reise-De>(Kn?.015:.035))&&(bn?Qf(pe,!0):Nv(pe)&&(pe.dauer=Uv(pe))>=(Ui<2?.5:.75))}).sort((K,pe)=>bn?at[pe].nah-at[K].nah:at[pe].dauer-at[K].dauer||at[pe].nah-at[K].nah);for(let K=0;K<_t.length&&Ui<Pn&&xt-Kf>li;K++){let pe=at[_t[K]];if(Bv(pe)&&Iv(pe)&&(pe.zeigen=!0,pe.seit=xt,pe.schieb=0,pe.dimm=1,pe.fin=Kn,pe.finPlatz=-1,pe.vzMin=bn?.1:-.02,Ui++,Kf=xt,va>.2&&xt-Ym>.28&&(Ym=xt,Jt.ereignis("tipp",_t[K])),!Tt)){let Ye=null;for(let Wt=0;Wt<Pi;Wt++){let Un=at[Wt];!Un.zeigen&&Un.t===0&&(!Ye||Un.g-Un.reise>Ye.g-Ye.reise)&&(Ye=Un)}Ye&&Ye.g-Ye.reise>pe.g-pe.reise&&([pe.g,Ye.g]=[Ye.g,pe.g],[pe.reise,Ye.reise]=[Ye.reise,pe.reise])}}}at.forEach(_t=>{_t.vorn=0}),bi.forEach(_t=>{let K=at[_t];K.dimmZ=1,K.schiebZ=0});{let _t=bi.filter(K=>at[K].lbl>.03&&at[K].schild&&at[K].schild.da);_t.forEach(K=>{let pe=at[K],Ye=pe.schild,Wt=Ye.breit*(Ye.k||1)/2+14,Un=11*(Ye.k||1)+14;Math.abs(ss-Ye.x)<Wt&&Math.abs(vr-Ye.y)<Un&&(pe.dimmZ=0,pe.t>0&&(pe.wegF=!0))});for(let K=0;K<_t.length;K++)for(let pe=K+1;pe<_t.length;pe++){let Ye=at[_t[K]],Wt=at[_t[pe]],Un=Ye.schild,qi=Wt.schild,rr=Un.y-(Ye.schieb||0),qs=qi.y-(Wt.schieb||0),Xr=Ye.t>0&&xt-(Ye.tBew||-9)<.4,se=Wt.t>0&&xt-(Wt.tBew||-9)<.4,be=Xr||se;if(Math.abs(Un.x-qi.x)>(Un.breit*(Un.k||1)+qi.breit*(qi.k||1))/2+(be?34:12)||Math.abs(rr-qs)>=(be?62:44))continue;if(be){(Xr&&se?Ye.t>Wt.t?Ye:Wt:Xr?Wt:Ye).dimmZ=0;continue}let Ee=(44-Math.abs(rr-qs))/2,it=rr<=qs?Ye:Wt,Et=it===Ye?Wt:Ye;if(it.schiebZ-=Ee,Et.schiebZ+=Ee,Math.abs(Un.y-qi.y)<(bn?21:34)&&Math.abs(Un.x-qi.x)<(Un.breit*(Un.k||1)+qi.breit*(qi.k||1))/2+(bn?-4:10)){let Ut=Ye.seit>Wt.seit?Ye:Wt;Ut.dimmZ=0,bn||(Ut.dimm=Math.min(Ut.dimm===void 0?1:Ut.dimm,.5))}}bi.forEach(K=>{let pe=at[K];pe.t>0&&pe.wegF?pe.dimmZ=0:pe.t===0&&(pe.wegF=!1)})}fl=0,bi.forEach(_t=>{let K=at[_t];K.dimm=(K.dimm===void 0?1:K.dimm)+(K.dimmZ-(K.dimm===void 0?1:K.dimm))*(1-Math.exp(-c*(K.dimmZ<K.dimm?15:9))),K.schieb=(K.schieb||0)+(K.schiebZ-(K.schieb||0))*(1-Math.exp(-c*5));let pe=K.zeigen?(K.t>0?1:K.fin?f(-.35,-.05,K.vz):f(K.vzMin===void 0?.1:K.vzMin,(K.vzMin===void 0?.1:K.vzMin)+.2,K.vz))*f(.3,.7,ga):0;if(K.lbl+=(pe-K.lbl)*me,K.t>0){let Ye=K.sx>-900?Math.hypot(K.sx-ss,K.sy-vr):0;(K.d0===null||K.d0===void 0)&&(K.d0=Math.max(Ye,40));let Wt=Math.min(f(.08,.26,Ye/K.d0),f(22,58,Ye))*(1-f(.9,.975,K.t));Wt*=1-f(.15,.5,Ii.copy(K.ort).distanceTo(ye.position)-ri.distanceTo(ye.position)),K.lbl=Math.min(K.lbl,Wt),K.zug=1-Wt}else K.d0=null,K.zug=0;K.vorn=K.lbl,K.zeigen&&K.t>0&&(K.mit=!0),K.mit&&K.t<.985&&(fl=Math.max(fl,f(.8,.985,K.t))),K.mit&&K.t>=.95?(K.mit=!1,pi>0&&!K.wTon&&(K.wTon=!0,Wf=xt,Jt.ereignis("wunsch",_t))):K.t===0&&(K.mit=!1,K.wTon=!1)})}As.attributes.position.needsUpdate=!0,As.attributes.aA.needsUpdate=!0,As.attributes.aG.needsUpdate=!0,As.attributes.aS.needsUpdate=!0,yf.striche.material.uniforms.uStrich.value=Bn,(Mt||zn.m.visible)&&["position","aTan","aA","aB"].forEach(Pn=>{zn.g.attributes[Pn].needsUpdate=!0}),zn.m.visible=Mt,pt>Vc&&Vc>=0&&pi>0&&xt-Im>.075&&(Im=xt,Jt.ereignis("idee",pt/Pi)),Vc=pt}else Vc=De<=-.02?0:Pi,ga=0,wv=-1,co=-9,fl=0,va=0,ds.set(0,0,0),uo*=Math.exp(-c*1.6),d<ie&&(uo=0),nt=uo,fa.m.visible&&(fa.m.visible=!1,fa.aa.fill(0),at.forEach(Hp)),bi.forEach(Zt=>{let Bn=at[Zt];Bn.zeigen=!1,Bn.lbl=0,Bn.mit=!1,Bn.zug=0});yf.punkte.visible=yf.striche.visible=qe;{let Zt=qe&&ga>.5&&!l;Zt!==Om&&(Om=Zt,i.classList.toggle("lw-o-wolke",Zt))}_a!==null&&_a<P.ring[0]&&d>=P.ring[0]&&d<P.eng[0]&&pi>0&&(Xf=xt,Jt.ereignis("ring")),_a!==null&&_a<P.eng[0]+.003&&d>=P.eng[0]+.003&&pi>0&&Jt.ereignis("enger"),_a!==null&&_a<P.zuend&&d>=P.zuend&&pi>0&&(nr=xt,ce.uWelle0.value.set(dl.x,dl.y,dl.z,xt),Jt.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),_a=d;let Pt=xt-nr,tn=nr>0&&Pt>=0&&Pt<4,An=tn?(1-Math.exp(-Pt*30))*Math.exp(-Pt*3):0,Je=xt-Xf,an=Xf>0&&Je>=0&&Je<3&&d<P.zuend?(1-Math.exp(-Je*20))*Math.exp(-Je*2.4):0,$t=yi.material.uniforms;yi.visible=xa>.002&&Gs<1&&d<P.zuend+.004,yi.visible&&(yi.position.copy(ri),$t.uR.value=Gc,$t.uB.value=(l?.019:.0165)*(1-.4*Li)+.005,$t.uA.value=f(0,.22,xa)*(.8+2*Li*Li+.55*an)*(1-Gs),$t.uEng.value=Li,$t.uInnen.value=.1*xa+1.25*Math.pow(Li,1.5));let kn=Mn.material.uniforms;if(Mn.visible=tn||Li>.02&&Gs<1,Mn.visible){let Zt=tn?dl:ri,Bn=2*Math.max(.5,Ii.copy(Zt).sub(ye.position).dot(Vs))*v/innerHeight;Mn.position.copy(Zt),kn.uPx.value=l?620:900,Mn.scale.setScalar(kn.uPx.value*Bn),kn.uA.value=tn?Pt:-1,kn.uEng.value=Li*Li*(1-Gs)}if(si.visible=tn&&Pt<1,si.visible){let Zt=si.material.uniforms;si.position.copy(dl),Zt.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-Pt*4.5)),Zt.uB.value=.012+.03*Pt,Zt.uA.value=Math.exp(-Pt*5.5)*.55*(1-Math.exp(-Pt*40))}let Fe=Qt.material.uniforms,Ht=d>P.zuend,Gt=0,Rn=-1,Cn=0,It=0;if(di.forEach(function(Zt,Bn){let Dn=rt(Bn),zn=Ht?p((_-(Dn-he))/he,0,1):0;Zt.z.set(zn*zn*(3-2*zn)*.55+zn*.45,f(Dn+.05,Dn+1.05,_),f(Dn-he+.3,Dn-.2,_)*(1-f(Dn+.9,Dn+2.7,_)),Ht?f(Dn-he,Dn-he+.32,_):0);let Pn=Ht?f(Dn,Dn+.32,_):0;Gt+=Pn,Zf!==null&&Zf<Dn&&_>=Dn&&pi>0&&Ht?(Zt.blitzZeit=xt,Zt.tAn=-99,Jt.ereignis("muendung",Bn)):_<Dn-.05&&(Zt.blitzZeit=-99,Zt.tAn=-99);let me=xt-Zt.blitzZeit,Tt=Zt.blitzZeit>0&&me>=0&&me<4,Qn=Tt?Math.exp(-me*2.1)*(1-Math.exp(-me*16)):0,bn=Dn-we,ei=Tt?bn+me*2.6:99;if(Zt.blitz=Ht?.45*Math.exp(-Math.pow((_-Dn)/.38,2))+.9*Qn:0,Tt&&ei>=_-.05&&Zt.tAn<0&&(Zt.tAn=xt),Fe.uKom.value[Bn].set(bn,Pn,ei,Tt?Math.exp(-me*.9)*(1-Math.exp(-me*25))*(1-f(_-.1,_+.3,ei))*1.1:0),Zt.tAn>0){let Sn=xt-Zt.tAn;Sn<2.5&&(It=Math.max(It,(1-Math.exp(-Sn*14))*Math.exp(-Sn*2.4)))}Zt.blitz>Cn&&(Cn=Zt.blitz,Rn=Bn)}),Zf=_,zi.visible=Ht&&_>rt(0)-he-.05&&_<rt(M-1)+2.8,vs.visible=Cn>.01,vs.visible){let Zt=di[Rn],Bn=vs.material.uniforms,Dn=2*Math.max(.5,Ii.copy(Zt.p[3]).sub(ye.position).dot(Vs))*v/innerHeight;Bn.uStark.value=Math.min(.9,.75*Cn),Bn.uUnruhe.value=.15,Bn.uGlimm.value=0,Bn.uSplit.value.set(9,0),Bn.uBunt.value=0,Bn.uWeich.value=1,bf(vs,Zt.p[3],1.4+1.4*Cn,(15+26*Cn)*(l?.7:1),Dn)}let $n=2*Math.max(.5,Math.hypot(ye.position.x,ye.position.z))*v/innerHeight;Qt.visible=d>=P.zuend-.001&&_>He+.005&&_<30,Qt.visible&&(Fe.uKern.value=(l?1.3:1.55)*$n,Fe.uEnde.value=_,Fe.uAn.value=1,Fe.uZuend.value=tn?Math.exp(-Pt*5)*.6:0,Fe.uBreit.value=Math.min(1.8,((Fe.uKern.value*(1+M*Fe.uSchritt.value)*2.7+2*$n)*2+4*$n)*2.8*3.4));let Zn=lt/Pi,Di=f(He,Oe,_),jn=1-f(.5,.9,Zn),Fi=Math.abs(pi);Vf-=c,(Vf<=0||Fi>.02&&Lm<=.02&&xt-Hc>.7)&&jn>0&&B>.9&&(Hc=xt,Hf=xt*7.31%1,Vf=3+xt*3.7%1*1.4),Lm=Fi;let ya=xt-Hc;X.uSplit.value.set(jn>0?ya:9,Hf);let Xt=xt-Wf,vn=Math.max(fl,Xt>=0&&Xt<3.5?Math.exp(-Xt*2.3):0)*1.45;X.uGlimm.value=(Math.exp(-ya*5)*.55+Math.min(.6,Fi*7))*(.35+.65*jn)+nt*.7+ce.uPuls.value*.5+Xe*1.4+vn*1.05+an*.9+Li*Li*(1-Gs)*.8+An*1.2+It*.9,X.uGlimm.value+=.7*f(.92,1,Zn)*(1-Gs),X.uUnruhe.value=(1-.62*Zn)*(1-.5*Di)+Li*(1-Gs)*.5,X.uFlach.value=j,X.uStark.value=B*(1-f(-.2,4,_)*.85);let oi=f(P.zuend-.0015,P.zuend+.0025,d),Oi=1-.5*Math.pow(Li,1.4),as=f(.92,1,Zn)*(1-oi),_s=(_e<.05?Q:2.4+4.6*Zn+.6*Di+nt*.9)*(1+.9*Xe+.36*vn+.3*an+.25*It),mi=(13+37*Zn+14*Di)*(1+nt*.12+1.5*Xe+.42*vn+.3*an+.18*It)*(l?.65:1)*Oi*(1+.3*as),Ws=(2.2+.22*Gt)*(1+.35*It)*(l?.85:1),sr=(13+1.6*Gt)*(1+.45*It+.35*An)*(l?.75:1);bf(Qa,ri,_s+(Ws-_s)*oi,mi+(sr-mi)*oi,U),Qa.visible=X.uStark.value>.002,X.uWarm.value=f(0,.3,Zn)*(1-oi)*(1-.6*Li),ce.uFunkeL.value.set(ri.x,ri.y,ri.z,X.uStark.value*(.6+.9*Zn+.5*an+.5*Li*(1-Gs)+1.6*An+.6*It)),ce.uRingL.value.set(ri.x,ri.y,ri.z,Gc),ce.uRingHell.value=yi.visible?f(0,.5,xa)*(.35+2*Li)*(1-Gs):0,ce.uStrahlL.value.set(He,_,Qt.visible?(.42+.085*Gt)*(1+1.5*An):0,Fe.uKern.value*(1+Fe.uSchritt.value*Gt)*2.7+2*$n),Km=Gt}Pe.forEach(function(c){let d=c.b/2+.04,_=c.h/2+.04,v=[],A=[];[[0,_,d,_,0,.25],[d,_,d,-_,.25,.7],[d,-_,0,-_,.7,1]].forEach(X=>{[1,-1].forEach(B=>{v.push(X[0]*B,X[1],0,X[2]*B,X[3],0),A.push(X[4],X[5])})});let U=new In;U.setAttribute("position",new Gn(v,3)),U.setAttribute("aL",new Gn(A,1));let V=new Ss(U,el.material.clone());V.renderOrder=16,V.frustumCulled=!1,c.gruppe.add(V),c.rahmen=V.material.uniforms});let Jm=ge.farben.map(function(c,d){let _=ul("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");_.fest=!0,_.platz=_.el.querySelector("i"),_.platzA=-1,_.sicht=0;let v={};return g(fe(d)).getRGB(v,ti),_.el.style.setProperty("--lw-f","rgb("+[v.r,v.g,v.b].map(A=>Math.round((A*.42+.58)*255)).join(",")+")"),_.wo=function(){return _.sicht},_}),ho=[],td=[],$m=new Float32Array(oe),nd=new Float32Array(oe),id=h(),Zc=h(),ai=h(),xr=h();for(let c=0;c<oe;c++)ho.push(h()),td.push({x:0,y:0,w:0});let xl=new In,Qm=new Float32Array(oe*6),sd=new Float32Array(oe*2);xl.setAttribute("position",new At(Qm,3).setUsage(Ns)),xl.setAttribute("aA",new At(sd,1).setUsage(Ns));let Yc=new Ss(xl,new Yt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},ht)));Yc.frustumCulled=!1,Yc.renderOrder=5,Re.add(Yc);let rd=-1,jm=0,Kc=1.4,Jc=null;function e0(){let c=Math.tan(no*Math.PI/360),d=ye.aspect<.8;!Jc&&zr&&(Jc=zr.closest(".lw-text"));let _=Jc?Jc.offsetTop:0;return(_>20?1-2*Math.max(d?120:96,_-(d?26:58))/innerHeight:d?.7:.53)*6.2*c}function Vv(c,d){let _=Math.tan(ye.fov*Math.PI/360),[v,A]=Pe,U=qn,V=d>4.7&&d<A.oben_s-3||!!U&&d>A.unten_s+4.6&&d<U.oben_s-2.4,X=ee&&!l?f(dt+.62,dt+.9,d)*(1-f(dt+1.9,dt+2.3,d)):0;if(V){ye.getWorldDirection(Vs),id.setFromMatrixColumn(ye.matrixWorld,0),Zc.setFromMatrixColumn(ye.matrixWorld,1);let _e=0;for(let Ie=0;Ie<oe;Ie++){let qe=td[Ie];cn(Ie,d,zs,ho[Ie],xr),qe.w=2*Math.max(.5,Ii.copy(ho[Ie]).sub(ye.position).dot(Vs))*_/innerHeight,Ii.copy(ho[Ie]).project(ye),qe.x=(Ii.x*.5+.5)*innerWidth,qe.y=(-Ii.y*.5+.5)*innerHeight,_e=Math.max(_e,qe.y),cn(Ie,d+.85,zs,ai,xr),ai.project(ye),$m[Ie]=(ai.x*.5+.5)*innerWidth}let Xe=_e+(l?46:70);for(let Ie=0;Ie<oe;Ie++)nd[Ie]=p($m[Ie],70,innerWidth-70);let De=1-f(dt+2.6,dt+4.2,d);for(let Ie=0;Ie<oe;Ie++){let qe=Jm[Ie],lt=td[Ie],nt=Ln(Ie),en=l?4.9+.5*Ie:5+.29*Ie,pt,Mt;if(l)pt=f(nt-.83,nt-.63,d)*(Ie<oe-1?1-f(nt-.05,nt+.13,d):1-f(nt+.35,nt+.7,d)),Mt=f(nt-.83,nt-.63,d);else{pt=f(nt-.95,nt-.45,d)*De,Mt=f(nt-.4,nt-.15,d)*(Ie<oe-1?1-f(nt+Rt-.65,nt+Rt-.42,d):ee?1-f(dt+.3,dt+.5,d):1)*(1-f(dt+1.6,dt+2.6,d)),Mt=Math.max(Mt,X);let Je=p(Math.round((d-je)/Rt),0,oe-1),an=f(je-1.2,je-.7,d)*(1-f(dt+(ee?.3:.4),dt+(ee?.7:1.2),d));Ie!==Je&&(pt*=1-.55*an)}let Pt=Ie===v.leit?v:A,tn=Ie===v.leit?f(ui+.05,ui+1.05,d)*(1-f(v.oben_s-3.9,v.oben_s-2.7,d)):Ie===A.leit?f(v.unten_s+5.2,v.unten_s+6.2,d)*(1-f(A.oben_s-3.9,A.oben_s-2.7,d)):0;if(U&&Ie===U.leit){let Je=f(A.unten_s+5.2,A.unten_s+6.2,d)*(1-f(U.oben_s-3.9,U.oben_s-2.7,d));Je>tn&&(tn=Je,Pt=U)}pt=Math.max(pt,tn),Mt=Math.max(Mt,f(.5,1,tn));{let Je=tn>.02?Pt.leitText:ee&&(l||d>dt+.56)?ee[Ie]:ge.farben[Ie][1];qe.platz.textContent!==Je&&(qe.el.classList.toggle("lw-leit",tn>.02),qe.el.classList.toggle("lw-konz",!!ee&&Je===ee[Ie]),qe.platz.textContent=Je,qe.breit=Math.max(qe.el.offsetWidth,qe.platz.offsetWidth)+8||0)}qe.sicht=pt,qe.ort.copy(ho[Ie]).addScaledVector(id,(nd[Ie]-lt.x)*lt.w).addScaledVector(Zc,(lt.y-Xe)*lt.w),Math.abs(Mt-qe.platzA)>.004&&(qe.platzA=Mt,qe.platz.style.opacity=Mt.toFixed(3));let An=(Xe-15-lt.y-10)/Math.max(1,Xe-lt.y);Ii.copy(ho[Ie]).addScaledVector(Zc,-10*lt.w),ai.copy(Ii).addScaledVector(id,(nd[Ie]-lt.x)*lt.w*An).addScaledVector(Zc,-(Xe-15-lt.y-10)*lt.w),Qm.set([Ii.x,Ii.y,Ii.z,ai.x,ai.y,ai.z],Ie*6),sd[Ie*2]=pt*.22,sd[Ie*2+1]=pt*.8}xl.attributes.position.needsUpdate=!0,xl.attributes.aA.needsUpdate=!0}else for(let _e=0;_e<oe;_e++)Jm[_e].sicht=0;Yc.visible=!1;let B=p(Math.floor((d-je)/Rt)+1,0,oe);B>rd&&rd>=0&&pi>0&&xt-jm>.09&&(jm=xt,Jt.ereignis("bahn",B-1)),rd=B;let j=f(kt-1.5,kt+1.2,d),Q=Sc.material.uniforms;if(Sc.visible=j>.001,Sc.visible){ye.getWorldDirection(Vs);let _e=2*Math.max(.5,Ii.copy(Wp).sub(ye.position).dot(Vs))*_/innerHeight;Kc+=(e0()-Kc)*(1-Math.exp(-c*5)),Q.uStark.value=j,Q.uGlimm.value=ce.uPuls.value*.7,Q.uUnruhe.value=.8-.1*so,Q.uBunt.value=.6+.1*so,bf(Sc,Wp,3.2+so*1.5+ce.uPuls.value*1.2,(24+so*13)*(l?.7:1),_e)}}let t0=Le?ks(Le.licht):null,rs={t:0},fo=Le?Le.baue({szene:Re,kamera:ye,renderer:b,U:ce,KUNDE:Bs,LEICHT:l,ADD:ht,weich:f,klemme:p,tafel:ks,v3:h,spektrum:g,zuf:y,BAHN_X:Ve,S_ST:Ft,ZONE:qn,L3:Lt,wurzel:e,html:i,Klang:Jt,schild:ul,leuchten:hs,korn:Pc,param:n,bandOrt:(c,d,_,v)=>cn(c,d,zs,_,v)}):null;window.addEventListener("resize",kf),kf(),zc();let ad=new ka,_l=T,od=!0,ld=!document.hidden,xt=0,yl=null,$c=-99,cd=null,Qc=0,n0=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){ld=!document.hidden,ld&&(ad.getDelta(),jc(1500),Dt.letzt=0,requestAnimationFrame(dd))}),window.addEventListener("resize",function(){jc(1500)});let ud=h(),ir=h(),Ml=h(),hd=h(),qr=new ii,Gv=new ii,Wv=new ii,qv=new Ls,fd=h(),Xv=new ii;function Zv(c,d){let _=1-f(-1.5,1.5,c),v=d&&fn<P.zuend?1-f(ie+.0015,P.zuend-.005,fn):0,A=d?1-v:1;Ja.a.material.uniforms.uDa.value=A,Ja.b.visible=v>.002,Ja.b.material.uniforms.uDa.value=v,Qo.a.visible=_*A>.001,Qo.a.material.uniforms.uHell.value=_*A,Qo.b.visible=_*v>.002,Qo.b.material.uniforms.uHell.value=_*v,v>.002&&(fd.set(0,-c,0),[Ja.b,Qo.b].forEach(function(U){U.quaternion.copy(lo),U.position.copy(fd).applyQuaternion(lo).negate().add(fd)})),$a.quaternion.copy(d?lo:Xv)}function dd(){if(!ld)return;requestAnimationFrame(dd);let c=Math.min(ad.getDelta(),.05);if(Rs)return;xt+=c,fn<0?(Wi=Or,ol=Wi):Wi+=(Or-Wi)*(1-Math.exp(-c*6.5)),Math.abs(Or-Wi)<2e-5&&(Wi=Or),fn=de(Wi),Uc=Ue(Wi),pi+=((Wi-ol)/Math.max(c,.001)-pi)*(1-Math.exp(-c*8)),ol=Wi;let d=t0?t0(Uc):0,_=Pf(fn)+d,v=il(fn)+d;ha(v,od?9:c),Qc+=((v-(cd===null?v:cd))/Math.max(c,.001)-Qc)*(1-Math.exp(-c*10)),cd=v,ce.uZug.value=p(Qc*.11,-1.3,1.3),ce.uFront.value=v,ce.uZeit.value=xt,Pc.uniforms.uZeit.value=xt%10,ce.uPuls.value*=Math.exp(-c*2.2),ce.uFluss.value+=c*(.85+1.25*Math.max(0,Qc)),ce.uNebel.value=1-f(-3,2,v),$a.visible=ce.uNebel.value>.001,js+=(kr-js)*(1-Math.exp(-c*3.5)),pr+=(Hr-pr)*(1-Math.exp(-c*3.5)),ma+=((Vr?1:0)-ma)*(1-Math.exp(-c*5)),ce.uMausAn.value=ma,Vr&&ce.uMaus.value.set(kr,-Hr),Gr*=Math.exp(-c*1.4),ll+=(Gr-ll)*(1-Math.exp(-c*5));let A=p(js+ll,-1.4,1.4);gv(Wi,A),mv(),yl===null?v>=0&&i.classList.add("lw-gebrochen"):yl<0&&v>=0?($c=xt,i.classList.add("lw-gebrochen"),ce.uWelle0.value.set(Ur.x,Ur.y,Ur.z,xt),Jt.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):v<-.3&&yl>=-.3&&i.classList.remove("lw-gebrochen"),yl=v,n0!==null&&($c=xt-n0,ce.uWelle0.value.set(Ur.x,Ur.y,Ur.z,$c));let U=xt-$c,V=U<6?Math.exp(-U*1.7):0,X=U<2?Math.exp(-U*11):0,B=U<3?Math.exp(-U*2.4)*(1-Math.exp(-U*22)):0,j=f(-2,-1.3,v),Q=f(-1.5,-1,v)*(1-f(14,22,v)),_e=.44*(1-f(-1.6,-.9,v)),Xe=Math.exp(-Math.pow((v+.86)/.1,2));el.material.uniforms.uZeichne.value=j,el.material.uniforms.uAn.value=1-f(12,20,v)*.9+Xe*1.5,el.visible=j>0&&v<24,da.uniforms.uLicht.value=Q,Zp.uniforms.uLicht.value=Q,da.uniforms.uBruch.value=V,da.uniforms.uGlut.value=f($e-2.5,$e+.1,v)*(1-f(10,20,v)*.7)+V*1.2,da.uniforms.uFarbig.value=f(-.1,.3,v),jo.visible=wf.visible=Q>.002,tl.material.uniforms.uInnen.value=p((v-$e)/-$e,0,1)*1.15,tl.visible=v>$e&&v<26;let De=f(-2,-1.3,v)*(1-f(.6,3.5,v)),Ie=T+(Math.sin(xt*.5)*.012+js*.13)*De;Math.abs(Ie-_l)>1e-5&&(_l+=(Ie-_l)*(1-Math.exp(-c*7)),iv(_l)),ja.rotation.z=_l-T+_e,ja.rotation.x=pr*.1*De,ja.rotation.y=Math.sin(xt*.3)*.03+js*.06*De,dr.material.uniforms.uBruch.value=V,dr.material.uniforms.uGrell.value=X,dr.material.uniforms.uRest.value=f(-.05,.4,v)*(1-f(3,7,v)),dr.visible=v>-.1&&v<8,$s.material.uniforms.uR.value=U*.16,$s.material.uniforms.uA.value=U<5?Math.exp(-U*1.1)*1.4:0,$s.visible=U<5,ce.bandHell.value=1+V*.9;let qe=-1,lt=-1,nt=0,en=0;if(Pe.forEach((Fe,Ht)=>{let Gt=p((v-Fe.oben_s)/(Fe.unten_s+.4-Fe.oben_s),0,1),Rn=f(Fe.s+1,Fe.s+2.6,_),Cn=f(Fe.oben_s-2.2,Fe.oben_s-.3,v);Fe.auf=Gt,Fe.fern=Rn,Fe.flaeche.uAuf.value=Gt,Fe.schein.uAn.value=f(.1,1,Gt),Fe.rahmen.uZeichne.value=Cn,Fe.rahmen.uAn.value=1-.8*f(.05,.9,Gt),Fe.gruppe.visible=Cn>0&&_<Fe.s+9,Gt>.985&&Rn<.03&&(qe=Ht),Gt>.3&&Rn<.6&&(lt=Ht),Gt>.805&&!Fe.fertig?(Fe.fertig=!0,yl!==null&&pi>1e-5&&(Fe.moment=xt,ce.uWelle0.value.set(Ve,-Fe.s,0,xt),ce.uWelle1.value.set(Ve,-Fe.s,0,xt),Jt.ereignis("werk",Ht))):Gt<.5&&(Fe.fertig=!1);let It=xt-Fe.moment,$n=It<3?Math.exp(-It*3.2)*(1-Math.exp(-It*30)):0;Fe.flaeche.uBlitz.value=$n,Fe.schein.uAn.value*=1+2.6*$n,Fe.ring.visible=It<4.5,Fe.ring.visible&&(Fe.ring.material.uniforms.uR.value=It*.2+.12,Fe.ring.material.uniforms.uA.value=Math.exp(-It*1.2)*1.1),nt=Math.max(nt,$n),en=Math.max(en,It<3?Math.exp(-It*2.6)*(1-Math.exp(-It*22)):0);let Zn=qe===Ht?1:0;Fe.gruppe.rotation.y+=(js*.09*Zn-Fe.gruppe.rotation.y)*(1-Math.exp(-c*4)),Fe.gruppe.rotation.x+=(pr*.06*Zn-Fe.gruppe.rotation.x)*(1-Math.exp(-c*4))}),v>ft[0]-9&&!Nr.length&&(Nr=Rf.map(Fe=>Tc(Fe,0))),qe===0&&Nr.length){Cc+=c;let Fe=Pe[0].flaeche;Cc>4.2?(Fe.uBild.value=Nr[Rc],Rc=(Rc+1)%Nr.length,Fe.uBild2.value=Nr[Rc],Fe.uMisch.value=0,Cc=0):Fe.uBild2.value!==Ac&&(Fe.uMisch.value=f(3,4.2,Cc))}if(v>ft[1]-12&&lv(),is){let Fe=Pe[1].auf>.5&&Pe[1].fern<.6;if(Fe&&is.paused){let Gt=is.play();Gt&&Gt.catch&&Gt.catch(function(){})}else!Fe&&!is.paused&&is.pause();let Ht=Pe[1].flaeche;Ht.uMisch.value+=((nl&&Fe?1:0)-Ht.uMisch.value)*(1-Math.exp(-c*3))}let pt=nr>0&&xt-nr>=0&&xt-nr<2?Math.exp(-(xt-nr)*9)*.6:0;hs.strength=.5+.22*f(.3,1,fn)+X*.9+V*.2+nt*.45+pt*.5,Pc.uniforms.uSaum.value=7e-4*f(-.5,.5,v)+V*.012+Math.min(.004,Math.abs(pi)*.02)*f(-.6,.4,v);let Mt=im(_),Pt=xt-nr,tn=nr>0&&Pt>=0&&Pt<3?Math.exp(-Pt*2.6)*(1-Math.exp(-Pt*22)):0,An=$p(_)+B*1.3+en*.55+tn*.45,Je=Qp(_)+A*.3*Mt+Math.sin(xt*.17)*.015*Mt,an=jp(_)-pr*.5*Mt+Math.sin(xt*.23)*.03*Mt;if(ir.set(nm(_)+Math.sin(Je)*An,-_+an,Math.cos(Je)*An),ro.set(tm(_)+A*.42*Mt,-_-em(_)-f(kt-6,kt-1,_)*Kc-pr*.2*Mt,0),B>.001&&(ir.x+=Math.sin(U*41)*.05*B,ir.y+=Math.cos(U*53)*.05*B),tn>.001&&(ir.x+=Math.sin(Pt*37)*.025*tn,ir.y+=Math.cos(Pt*47)*.03*tn),l){let Fe=Pe[0],Ht=f(ui-.2,ui+1.3,v)*(1-f(Fe.oben_s-7,Fe.oben_s-3.2,v))*1.05;ir.x-=Ht,ro.x-=Ht}{let Fe=f(.15,.85,ae(fn)),Ht=fn>=ie,Gt=Fe*ma*(1-f(P.eng[0],P.zuend-.002,fn));qr.identity(),hd.set(0,1,0),Fe>.001&&fn<P.zuend&&(Ml.set(0,-v,0),Ht||qr.slerp(Gv.copy(lo).invert(),Fe),qr.multiply(Wv.setFromEuler(qv.set(pr*.05*Gt,js*.07*Gt,0))),ir.sub(Ml).applyQuaternion(qr).add(Ml),ro.sub(Ml).applyQuaternion(qr).add(Ml),hd.applyQuaternion(qr)),Zv(v,Ht)}ye.position.copy(ir),ye.up.copy(hd),ye.lookAt(ro),$a.position.copy(ir),ce.uFokus.value=ir.distanceTo(ro);let $t=f(P.zuend-.004,P.zuend+.004,fn)*(1-f(Y-.01,Y+.02,fn));ye.rotateZ(p(pi*1.4,-.07,.07)*(1-.7*f(1,6,_))*(1-$t)-A*.055*Mt*(1-.6*$t));let kn=no+p(Math.abs(pi)*70,0,7)+B*6+en*3.5+tn*2.5;Math.abs(ye.fov-kn)>.01&&(ye.fov+=(kn-ye.fov)*(1-Math.exp(-c*6)),ye.updateProjectionMatrix()),fo&&(rs.t=Uc,rs.dt=c,rs.zeit=xt,rs.front=v,rs.tau=_,rs.neig=A,rs.zx=js,rs.zy=pr,rs.tempo=pi,rs.pp=Wi,rs.p=fn,rs.hoch=ye.aspect<.8,rs.seit=ye.aspect,rs.ton=Jt,fo.bild(rs)),ye.updateMatrixWorld(),Hv(c,fn,v),Vv(c,v);for(let Fe=0;Fe<ao.length;Fe++){let Ht=ao[Fe];Ht.wo&&Ht.zeige(Ht.wo())}if(Uf.forEach((Fe,Ht)=>{let Gt=Pe[Ht],Rn=lt===Ht;if(Rn){Gt.gruppe.updateMatrixWorld();let Cn=1e9,It=1e9,$n=-1e9,Zn=-1e9;for(let Di=0;Di<4;Di++){ud.set((Di%2?.5:-.5)*Gt.b,(Di<2?.5:-.5)*Gt.h,0).applyMatrix4(Gt.gruppe.matrixWorld).project(ye);let jn=(ud.x*.5+.5)*innerWidth,Fi=(-ud.y*.5+.5)*innerHeight;Cn=Math.min(Cn,jn),It=Math.min(It,Fi),$n=Math.max($n,jn),Zn=Math.max(Zn,Fi)}Fe.style.left=Cn+"px",Fe.style.top=It+"px",Fe.style.width=$n-Cn+"px",Fe.style.height=Zn-It+"px"}Fe.hidden===Rn&&(Fe.hidden=!Rn,!Rn&&gr&&gr.classList.remove("lw-tauchen"))}),rl){let Fe=performance.now(),Ht=Fe-fm,Gt=!Lf&&fn<.02,Rn=Fe<Df&&Ht>250,Cn=ga>.5&&fn<ie,It=(Gt||Rn||Ht>(Cn?900:1800)&&fn<Ic-.04)&&!Rs&&fn<Ic-.005;if(rl.classList.toggle("lw-an",It),rl.classList.toggle("lw-gross",Gt||Rn||Cn&&Ht>2600),If){let $n=Gt?"Nach unten scrollen":lt>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";If.textContent!==$n&&(If.textContent=$n)}}fn<Ic-.01&&(er*=Math.exp(-c*.8)),Jt.stille(er),Jt.takt(c,fn,pi,v>=0,f(.86,Ic+.02,fn)),jo.visible&&(Kp.forEach(Fe=>{Fe.userData.s=Fe.visible,Fe.visible=!1}),b.setRenderTarget(Sf),b.clear(),b.render(Re,ye),b.setRenderTarget(null),Kp.forEach(Fe=>{Fe.visible=Fe.userData.s})),pa.render(c),od&&(od=!1,i.classList.add("lw-bereit"),jc(l?5e3:3500),setTimeout(function(){Nr.length||(Nr=Rf.map((Ht,Gt)=>Tc(Ht,Gt*450)))},3200)),Yv()}let Dt={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function jc(c){Dt.ruhBis=Math.max(Dt.ruhBis,performance.now()+c),Dt.t=0,Dt.n=0}function pd(c){let d=Dt.stufe,_=W[d],v=W[c],A=performance.now();if(c>d&&A-Dt.hochZeit<2e4&&(Dt.gesperrt[d]=!0),c<d&&(Dt.hochZeit=A),Dt.stufe=c,Dt.gut=0,Dt.schlecht=0,Dt.wechsel++,i.setAttribute("data-lw-stufe",c),ce.uMenge.value=v.menge,v.pr!==_.pr||v.schein!==_.schein){Ce=v.schein,b.setPixelRatio(v.pr);let U=fn;kf(),fn=U,ol=U}jc(1500)}function Yv(){let c=performance.now(),d=Dt.letzt?(c-Dt.letzt)/1e3:0;if(Dt.letzt=c,!d||c<Dt.ruhBis){Dt.t=0,Dt.n=0;return}if(d>.2){Dt.t=0,Dt.n=0;return}if(Dt.t+=d,Dt.n++,Dt.t<2)return;let _=Dt.n/Dt.t;Dt.bps=_,Dt.t=0,Dt.n=0,Dt.pruef&&(_<Dt.pruef*1.1&&(Dt.fest=!0),Dt.pruef=0),_<(l?42:30)?(Dt.gut=0,++Dt.schlecht>=(l?2:3)&&Dt.stufe<W.length-1&&!Dt.fest&&(pd(Dt.stufe+1),Dt.pruef=_)):_>50?(Dt.schlecht=0,++Dt.gut>=(l?8:5)&&Dt.stufe>0&&!Dt.gesperrt[Dt.stufe-1]&&(Dt.fest=!1,pd(Dt.stufe-1))):(Dt.schlecht=0,Dt.gut=0)}n.has("p")&&(Cs=p(parseFloat(n.get("p"))||0,0,zt),Or=Cs,al=de(Cs));let md=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Kv={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(md&&Cs===null){let c=Gi.find(d=>d.ort===md[1])||Gi.find(d=>d.ort===Kv[md[1]]);c&&c.von>0&&(Dc((c.von+c.bis)/2,!0),zc(),Lf=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:fn,pp:Wi,t3:Uc,ppMax:zt,pS:ze,ort:rm(Math.max(0,Wi)),tau:Pf(Math.max(0,fn)),front:ce.uFront.value,leicht:l,abstand:Cf,ton:Jt.zustand(),pegel:Jt.pegel(),voraus:Jt.voraus?Jt.voraus():null,tonAn:Jt.laeuft(),leiser:Jt.leiser(),neigung:js+ll,sEin:$e,funke:[ri.x,ri.y,ri.z],punktOk:Ev}},wolke:function(){return at.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return bi.map(c=>[+at[c].vz.toFixed(2),+(at[c].g-at[c].reise).toFixed(3),+at[c].t.toFixed(2),Math.round(at[c].sx),Math.round(at[c].sy),at[c].zeigen?1:0,+at[c].lbl.toFixed(2),+(at[c].nah||0).toFixed(2),(at[c].spruch||"").replace(/<[^>]+>/g,""),+(at[c].bew||0).toFixed(2),at[c].schweif])},wolkeStand:function(){return{g:(il(Math.max(0,fn))-Ae)/(vt-Ae),geburt:ae(Math.max(0,fn)),wunschLetzt:co,wunschAb:Wf,zeit:xt,roh:Mm(Math.max(0,fn)),dehnF:Hs.f}},roh:function(c){return Mm(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+va.toFixed(2)};return bi.forEach(d=>{let _=at[d];if(_.zeigen){c.zeigen++;return}if(_.t>0){c.fliegt++;return}if(_.sperre>xt){c.sperre++;return}if(!(_.g-_.reise-qf>.035)){c.baldLos++;return}if(!Qf(_,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return bi.forEach(d=>{let _=at[d],v=_.schild;if(!v||!v.da)return;let A=+v.el.style.opacity;if(!(A>.05))return;let U=v.el.getBoundingClientRect();c.push({text:(_.spruch||"").replace(/<[^>]+>/g,""),a:+A.toFixed(2),x0:Math.round(U.left),y0:Math.round(U.top),x1:Math.round(U.right),y1:Math.round(U.bottom),t:+_.t.toFixed(2),vz:+_.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(xs),funke:[Math.round(ss),Math.round(vr)],tempo:+va.toFixed(3),g:+qf.toFixed(3),winkel:+Am.toFixed(3),punkte:at.filter(d=>d.sx>-900).length}},zuendung:function(){return{ringDa:+xa.toFixed(3),kEng:+Li.toFixed(3),koll:+Gs.toFixed(3),rRing:+Gc.toFixed(3),ring:yi.visible,front:+ce.uFront.value.toFixed(3),sZuend:He,zuendZeit:nr,strahl:Qt.visible,eingemuendet:+Km.toFixed(2),funke:[Qa.visible,+Qa.material.uniforms.uStark.value.toFixed(3),+Qa.scale.x.toFixed(4)],zufluesse:di.map(c=>[+rt(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:Qt.material.uniforms.uKom.value.map(c=>c.toArray().map(d=>+d.toFixed(2))),hand:fn>=ie,umweltGedreht:Ja.b.visible?+Ja.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=W[Dt.stufe];return{stufe:Dt.stufe,von:W.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Dt.bps),wechsel:Dt.wechsel,gesperrt:Object.keys(Dt.gesperrt).join(",")}},stufe:function(c){return pd(p(c|0,0,W.length-1)),W[Dt.stufe]},szene:Re,oeffne:dm,zu:Fc,klang:Jt,schild:ul,schilder:ao,kamera:ye,zeiger:function(c,d){kr=c,Hr=d,Vr=!0,Bf=!0,pm+=.05},setze:function(c,d){if(c===null){Cs=null,zc();return}Cs=p(+c||0,0,zt),Or=Cs,al=de(Cs),d&&(Wi=Cs,fn=al,ol=Cs)}},(function(){let d=[],_=[],v=null;try{Re.traverse(function(A){A.visible||(d.push(A),A.visible=!0),A.frustumCulled&&(_.push(A),A.frustumCulled=!1)}),v=new xi(32,32,{type:Qi}),b.setRenderTarget(v),b.render(Re,ye)}catch(A){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",A)}finally{try{b.setRenderTarget(null),v&&v.dispose()}catch{}d.forEach(function(A){A.visible=!1}),_.forEach(function(A){A.frustumCulled=!0})}})(),requestAnimationFrame(dd)})();
