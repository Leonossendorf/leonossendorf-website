/* Für Leon, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/fuer-leon/fuer-leon.src.js */
var Gh=0,Zl=1,Wh=2;var Kl=1,Xh=2,li=3,vi=0,ln=1,Hn=2,Dn=0,ns=1,Pr=2,Jl=3,$l=4,qh=5,Ni=100,Yh=101,Zh=102,Kh=103,Jh=104,$h=200,Qh=201,jh=202,eu=203,wa=204,Ea=205,tu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,Ka=0,Ja=1,$a=2,is=3,Qa=4,ja=5,eo=6,to=7,Ql=0,hu=1,uu=2,Zn=0,fu=1,du=2,pu=3,mu=4,gu=5,_u=6,xu=7;var jl=300,hs=301,us=302,no=303,io=304,Ir=306,Aa=1e3,Fi=1001,Ta=1002,kn=1003,vu=1004;var Lr=1005;var gn=1006,so=1007;var Hi=1008;var Un=1009,ec=1010,tc=1011,Xs=1012,ro=1013,Gi=1014,ci=1015,bi=1016,ao=1017,oo=1018,fs=1020,nc=35902,ic=1021,sc=1022,Gn=1023,rc=1024,ac=1025,ts=1026,ss=1027,oc=1028,lo=1029,lc=1030,co=1031;var ho=1033,Dr=33776,Ur=33777,Fr=33778,Nr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,xo=37496,vo=37808,yo=37809,Mo=37810,So=37811,bo=37812,wo=37813,Eo=37814,Ao=37815,To=37816,Co=37817,Ro=37818,Po=37819,Io=37820,Lo=37821,Br=36492,Do=36494,Uo=36495,cc=36283,Fo=36284,No=36285,Bo=36286;var fr=2300,Ca=2301,ba=2302,kl=2400,Vl=2401,Hl=2402;var yu=3200,Mu=3201;var Su=0,bu=1,wi="",Mn="srgb",yi="srgb-linear",dr="linear",Ct="srgb";var es=7680;var Gl=519,wu=512,Eu=513,Au=514,hc=515,Tu=516,Cu=517,Ru=518,Pu=519,Wl=35044,Oo=35048;var uc="300 es",ri=2e3,pr=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Ra=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function gl(i,e,t){return(1-t)*i+t*e}function or(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class i{constructor(e,t,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],f=n[7],p=n[2],m=n[5],_=n[8],M=s[0],g=s[3],d=s[6],R=s[1],C=s[4],T=s[7],L=s[2],P=s[5],D=s[8];return r[0]=a*M+o*R+c*L,r[3]=a*g+o*C+c*P,r[6]=a*d+o*T+c*D,r[1]=h*M+l*R+f*L,r[4]=h*g+l*C+f*P,r[7]=h*d+l*T+f*D,r[2]=p*M+m*R+_*L,r[5]=p*g+m*C+_*P,r[8]=p*d+m*T+_*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-n*r*l+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],f=l*a-o*h,p=o*c-l*r,m=h*r-a*c,_=t*f+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=f*M,e[1]=(s*h-l*n)*M,e[2]=(o*n-s*a)*M,e[3]=p*M,e[4]=(l*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-h*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new ot;function fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=Vs("canvas");return i.style.display="block",i}var wh={};function ds(i){i in wh||(wh[i]=!0,console.warn(i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Du(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Eh=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?dr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var xt=Bf();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Pa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=Vs("canvas")),Cs.width=e.width,Cs.height=e.height;let n=Cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Of=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zf=0,En=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=gn,a=Hi,o=Gn,c=Un,h=i.DEFAULT_ANISOTROPY,l=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Or(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=jl;En.DEFAULT_ANISOTROPY=1;var Xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],l=c[4],f=c[8],p=c[1],m=c[5],_=c[9],M=c[2],g=c[6],d=c[10];if(Math.abs(l-p)<.01&&Math.abs(f-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(l+p)<.1&&Math.abs(f+M)<.1&&Math.abs(_+g)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(h+1)/2,T=(m+1)/2,L=(d+1)/2,P=(l+p)/4,D=(f+M)/4,V=(_+g)/4;return C>T&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=P/n,r=D/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=P/s,r=V/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=D/r,s=V/r),this.set(n,s,r,t),this}let R=Math.sqrt((g-_)*(g-_)+(f-M)*(f-M)+(p-l)*(p-l));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(f-M)/R,this.z=(p-l)/R,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],l=n[s+2],f=n[s+3],p=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=M;return}if(f!==M||c!==p||h!==m||l!==_){let g=1-o,d=c*p+h*m+l*_+f*M,R=d>=0?1:-1,C=1-d*d;if(C>Number.EPSILON){let L=Math.sqrt(C),P=Math.atan2(L,d*R);g=Math.sin(g*P)/L,o=Math.sin(o*P)/L}let T=o*R;if(c=c*g+p*T,h=h*g+m*T,l=l*g+_*T,f=f*g+M*T,g===1-o){let L=1/Math.sqrt(c*c+h*h+l*l+f*f);c*=L,h*=L,l*=L,f*=L}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],l=n[s+3],f=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+l*f+c*m-h*p,e[t+1]=c*_+l*p+h*f-o*m,e[t+2]=h*_+l*m+o*p-c*f,e[t+3]=l*_-o*f-c*p-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(s/2),f=o(r/2),p=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=p*l*f+h*m*_,this._y=h*m*f-p*l*_,this._z=h*l*_+p*m*f,this._w=h*l*f-p*m*_;break;case"YXZ":this._x=p*l*f+h*m*_,this._y=h*m*f-p*l*_,this._z=h*l*_-p*m*f,this._w=h*l*f+p*m*_;break;case"ZXY":this._x=p*l*f-h*m*_,this._y=h*m*f+p*l*_,this._z=h*l*_+p*m*f,this._w=h*l*f-p*m*_;break;case"ZYX":this._x=p*l*f-h*m*_,this._y=h*m*f+p*l*_,this._z=h*l*_-p*m*f,this._w=h*l*f+p*m*_;break;case"YZX":this._x=p*l*f+h*m*_,this._y=h*m*f+p*l*_,this._z=h*l*_-p*m*f,this._w=h*l*f-p*m*_;break;case"XZY":this._x=p*l*f-h*m*_,this._y=h*m*f-p*l*_,this._z=h*l*_+p*m*f,this._w=h*l*f+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],f=t[10],p=n+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-s*o,this._w=a*l-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),f=Math.sin((1-t)*l)/h,p=Math.sin(t*l)/h;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),l=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*h+a*f-o*l,this.y=n+c*l+o*h-r*f,this.z=s+c*f+r*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new F,Th=new Si,Bi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ia.subVectors(this.max,lr),Rs.subVectors(e.a,lr),Ps.subVectors(e.b,lr),Is.subVectors(e.c,lr),Ci.subVectors(Ps,Rs),Ri.subVectors(Is,Ps),Ji.subVectors(Rs,Is);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!yl(t,Rs,Ps,Is,ia)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Rs,Ps,Is,ia))?!1:(sa.crossVectors(Ci,Ri),t=[sa.x,sa.y,sa.z],yl(t,Rs,Ps,Is,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Xn=new F,na=new Bi,Rs=new F,Ps=new F,Is=new F,Ci=new F,Ri=new F,Ji=new F,lr=new F,ia=new F,sa=new F,$i=new F;function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),h=t.dot($i),l=n.dot($i);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var kf=new Bi,cr=new F,Ml=new F,rs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Ml)),this.expandByPoint(cr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new F,Sl=new F,ra=new F,Pi=new F,bl=new F,aa=new F,wl=new F,_r=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=Pi.dot(this.direction),c=-Pi.dot(ra),h=Pi.lengthSq(),l=Math.abs(1-a*a),f,p,m,_;if(l>0)if(f=a*c-o,p=a*o-c,_=r*l,f>=0)if(p>=-_)if(p<=_){let M=1/l;f*=M,p*=M,m=f*(f+a*p+2*o)+p*(a*f+p+2*c)+h}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+h;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+h;else p<=-_?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+h):p<=_?(f=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+h):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+h);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sl).addScaledVector(ra,p),m}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),l>=0?(r=(e.min.y-p.y)*l,a=(e.max.y-p.y)*l):(r=(e.max.y-p.y)*l,a=(e.min.y-p.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){bl.subVectors(t,e),aa.subVectors(n,e),wl.crossVectors(bl,aa);let a=this.direction.dot(wl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(aa.crossVectors(Pi,aa));if(c<0)return null;let h=o*this.direction.dot(bl.cross(Pi));if(h<0||c+h>a)return null;let l=-o*Pi.dot(wl);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(e,t,n,s,r,a,o,c,h,l,f,p,m,_,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,l,f,p,m,_,M,g)}set(e,t,n,s,r,a,o,c,h,l,f,p,m,_,M,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=h,d[6]=l,d[10]=f,d[14]=p,d[3]=m,d[7]=_,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*l,m=a*f,_=o*l,M=o*f;t[0]=c*l,t[4]=-c*f,t[8]=h,t[1]=m+_*h,t[5]=p-M*h,t[9]=-o*c,t[2]=M-p*h,t[6]=_+m*h,t[10]=a*c}else if(e.order==="YXZ"){let p=c*l,m=c*f,_=h*l,M=h*f;t[0]=p+M*o,t[4]=_*o-m,t[8]=a*h,t[1]=a*f,t[5]=a*l,t[9]=-o,t[2]=m*o-_,t[6]=M+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*l,m=c*f,_=h*l,M=h*f;t[0]=p-M*o,t[4]=-a*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*l,t[9]=M-p*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*l,m=a*f,_=o*l,M=o*f;t[0]=c*l,t[4]=_*h-m,t[8]=p*h+M,t[1]=c*f,t[5]=M*h+p,t[9]=m*h-_,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*h,_=o*c,M=o*h;t[0]=c*l,t[4]=M-p*f,t[8]=_*f+m,t[1]=f,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=m*f+_,t[10]=p-M*f}else if(e.order==="XZY"){let p=a*c,m=a*h,_=o*c,M=o*h;t[0]=c*l,t[4]=-f,t[8]=h*l,t[1]=p*f+M,t[5]=a*l,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*l,t[10]=M*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vf,e,Hf)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(n,Cn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(n,Cn)),Ii.normalize(),oa.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=oa.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=oa.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=oa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],f=n[5],p=n[9],m=n[13],_=n[2],M=n[6],g=n[10],d=n[14],R=n[3],C=n[7],T=n[11],L=n[15],P=s[0],D=s[4],V=s[8],E=s[12],b=s[1],N=s[5],j=s[9],W=s[13],Z=s[2],ne=s[6],J=s[10],ue=s[14],Y=s[3],_e=s[7],Ie=s[11],ke=s[15];return r[0]=a*P+o*b+c*Z+h*Y,r[4]=a*D+o*N+c*ne+h*_e,r[8]=a*V+o*j+c*J+h*Ie,r[12]=a*E+o*W+c*ue+h*ke,r[1]=l*P+f*b+p*Z+m*Y,r[5]=l*D+f*N+p*ne+m*_e,r[9]=l*V+f*j+p*J+m*Ie,r[13]=l*E+f*W+p*ue+m*ke,r[2]=_*P+M*b+g*Z+d*Y,r[6]=_*D+M*N+g*ne+d*_e,r[10]=_*V+M*j+g*J+d*Ie,r[14]=_*E+M*W+g*ue+d*ke,r[3]=R*P+C*b+T*Z+L*Y,r[7]=R*D+C*N+T*ne+L*_e,r[11]=R*V+C*j+T*J+L*Ie,r[15]=R*E+C*W+T*ue+L*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],f=e[6],p=e[10],m=e[14],_=e[3],M=e[7],g=e[11],d=e[15];return _*(+r*c*f-s*h*f-r*o*p+n*h*p+s*o*m-n*c*m)+M*(+t*c*m-t*h*p+r*a*p-s*a*m+s*h*l-r*c*l)+g*(+t*h*f-t*o*m-r*a*f+n*a*m+r*o*l-n*h*l)+d*(-s*o*l-t*c*f+t*o*p+s*a*f-n*a*p+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],f=e[9],p=e[10],m=e[11],_=e[12],M=e[13],g=e[14],d=e[15],R=f*g*h-M*p*h+M*c*m-o*g*m-f*c*d+o*p*d,C=_*p*h-l*g*h-_*c*m+a*g*m+l*c*d-a*p*d,T=l*M*h-_*f*h+_*o*m-a*M*m-l*o*d+a*f*d,L=_*f*c-l*M*c-_*o*p+a*M*p+l*o*g-a*f*g,P=t*R+n*C+s*T+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=R*D,e[1]=(M*p*r-f*g*r-M*s*m+n*g*m+f*s*d-n*p*d)*D,e[2]=(o*g*r-M*c*r+M*s*h-n*g*h-o*s*d+n*c*d)*D,e[3]=(f*c*r-o*p*r-f*s*h+n*p*h+o*s*m-n*c*m)*D,e[4]=C*D,e[5]=(l*g*r-_*p*r+_*s*m-t*g*m-l*s*d+t*p*d)*D,e[6]=(_*c*r-a*g*r-_*s*h+t*g*h+a*s*d-t*c*d)*D,e[7]=(a*p*r-l*c*r+l*s*h-t*p*h-a*s*m+t*c*m)*D,e[8]=T*D,e[9]=(_*f*r-l*M*r-_*n*m+t*M*m+l*n*d-t*f*d)*D,e[10]=(a*M*r-_*o*r+_*n*h-t*M*h-a*n*d+t*o*d)*D,e[11]=(l*o*r-a*f*r-l*n*h+t*f*h+a*n*m-t*o*m)*D,e[12]=L*D,e[13]=(l*M*s-_*f*s+_*n*p-t*M*p-l*n*g+t*f*g)*D,e[14]=(_*o*s-a*M*s-_*n*c+t*M*c+a*n*g-t*o*g)*D,e[15]=(a*f*s-l*o*s+l*n*c-t*f*c-a*n*p+t*o*p)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+n,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,l=a+a,f=o+o,p=r*h,m=r*l,_=r*f,M=a*l,g=a*f,d=o*f,R=c*h,C=c*l,T=c*f,L=n.x,P=n.y,D=n.z;return s[0]=(1-(M+d))*L,s[1]=(m+T)*L,s[2]=(_-C)*L,s[3]=0,s[4]=(m-T)*P,s[5]=(1-(p+d))*P,s[6]=(g+R)*P,s[7]=0,s[8]=(_+C)*D,s[9]=(g-R)*D,s[10]=(1-(p+M))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let h=1/r,l=1/a,f=1/o;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=l,qn.elements[5]*=l,qn.elements[6]*=l,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ri){let c=this.elements,h=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,_;if(o===ri)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri){let c=this.elements,h=1/(t-e),l=1/(n-s),f=1/(a-r),p=(t+e)*h,m=(n+s)*l,_,M;if(o===ri)_=(a+r)*f,M=-2*f;else if(o===pr)_=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new F,qn=new Wt,Vf=new F(0,0,0),Hf=new F(1,1,1),Ii=new F,oa=new F,Cn=new F,Ch=new Wt,Rh=new Si,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gf=0,Ph=new F,Ds=new Si,mi=new Wt,la=new F,hr=new F,Wf=new F,Xf=new Si,Ih=new F(1,0,0),Lh=new F(0,1,0),Dh=new F(0,0,1),Uh={type:"added"},qf={type:"removed"},Us={type:"childadded",child:null},El={type:"childremoved",child:null},Ln=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ai,n=new Si,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ot}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(hr,la,this.up):mi.lookAt(la,hr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(mi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let f=c[h];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new F(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new F,gi=new F,Al=new F,_i=new F,Fs=new F,Ns=new F,Fh=new F,Tl=new F,Cl=new F,Rl=new F,Pl=new Xt,Il=new Xt,Ll=new Xt,Ui=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),gi.subVectors(n,t),Al.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(gi),c=Yn.dot(Al),h=gi.dot(gi),l=gi.dot(Al),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(h*c-o*l)*p,_=(a*l-o*c)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pl.setScalar(0),Il.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),gi.subVectors(e,t),Yn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Yn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,n),Ns.subVectors(r,n),Tl.subVectors(e,n);let c=Fs.dot(Tl),h=Ns.dot(Tl);if(c<=0&&h<=0)return t.copy(n);Cl.subVectors(e,s);let l=Fs.dot(Cl),f=Ns.dot(Cl);if(l>=0&&f<=l)return t.copy(s);let p=c*f-l*h;if(p<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(Fs,a);Rl.subVectors(e,r);let m=Fs.dot(Rl),_=Ns.dot(Rl);if(_>=0&&m<=_)return t.copy(r);let M=m*h-c*_;if(M<=0&&h>=0&&_<=0)return o=h/(h-_),t.copy(n).addScaledVector(Ns,o);let g=l*_-m*f;if(g<=0&&f-l>=0&&m-_>=0)return Fh.subVectors(r,s),o=(f-l)/(f-l+(m-_)),t.copy(s).addScaledVector(Fh,o);let d=1/(g+M+p);return a=M*d,o=p*d,t.copy(n).addScaledVector(Fs,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Nf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return xt.fromWorkingColorSpace(pn.copy(this),e),Math.round(pt(pn.r*255,0,255))*65536+Math.round(pt(pn.g*255,0,255))*256+Math.round(pt(pn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let f=a-o;switch(h=l<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Mn){xt.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ca);let n=gl(Li.h,ca.h,t),s=gl(Li.s,ca.s,t),r=gl(Li.l,ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Mt;Mt.NAMES=Fu;var Yf=0,Oi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=ns,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ea,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vr=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new F,ha=new tt,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=or(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=or(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=or(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=or(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}};var yr=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pn=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zf=0,zn=new Wt,Ul=new Ln,Bs=new F,Rn=new Bi,ur=new Bi,nn=new F,Yt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?Mr:yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Rn.min,ur.min),Rn.expandByPoint(nn),nn.addVectors(Rn.max,ur.max),Rn.expandByPoint(nn)):(Rn.expandByPoint(ur.min),Rn.expandByPoint(ur.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)nn.fromBufferAttribute(o,h),c&&(Bs.fromBufferAttribute(e,h),nn.add(Bs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let V=0;V<n.count;V++)o[V]=new F,c[V]=new F;let h=new F,l=new F,f=new F,p=new tt,m=new tt,_=new tt,M=new F,g=new F;function d(V,E,b){h.fromBufferAttribute(n,V),l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,V),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,b),l.sub(h),f.sub(h),m.sub(p),_.sub(p);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(M.copy(l).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(l,-_.x).multiplyScalar(N),o[V].add(M),o[E].add(M),o[b].add(M),c[V].add(g),c[E].add(g),c[b].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let V=0,E=R.length;V<E;++V){let b=R[V],N=b.start,j=b.count;for(let W=N,Z=N+j;W<Z;W+=3)d(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let C=new F,T=new F,L=new F,P=new F;function D(V){L.fromBufferAttribute(s,V),P.copy(L);let E=o[V];C.copy(E),C.sub(L.multiplyScalar(L.dot(E))).normalize(),T.crossVectors(P,E);let N=T.dot(c[V])<0?-1:1;a.setXYZW(V,C.x,C.y,C.z,N)}for(let V=0,E=R.length;V<E;++V){let b=R[V],N=b.start,j=b.count;for(let W=N,Z=N+j;W<Z;W+=3)D(e.getX(W+0)),D(e.getX(W+1)),D(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,h=new F,l=new F,f=new F;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),M=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(l),c.add(l),h.add(l),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,f=o.normalized,p=new h.constructor(c.length*l),m=0,_=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*l;for(let d=0;d<l;d++)p[_++]=h[m++]}return new nt(p,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,f=h.length;l<f;l++){let p=h[l],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let f=0,p=h.length;f<p;f++){let m=h[f];l.push(m.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],f=r[h];for(let p=0,m=f.length;p<m;p++)l.push(f[p].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new Wt,Qi=new _r,ua=new rs,Bh=new F,fa=new F,da=new F,pa=new F,Fl=new F,ma=new F,Oh=new F,ga=new F,Gt=class extends Ln{constructor(e=new Yt,t=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=o[c],f=r[c];l!==0&&(Fl.fromBufferAttribute(f,e),a?ma.addScaledVector(Fl,l):ma.addScaledVector(Fl.sub(t),l))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(ua.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ua,Bh)===null||Qi.origin.distanceToSquared(Bh)>(e.far-e.near)**2))&&(Nh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let g=p[_],d=a[g.materialIndex],R=Math.max(g.start,m.start),C=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let T=R,L=C;T<L;T+=3){let P=o.getX(T),D=o.getX(T+1),V=o.getX(T+2);s=_a(this,d,e,n,h,l,f,P,D,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,d=M;g<d;g+=3){let R=o.getX(g),C=o.getX(g+1),T=o.getX(g+2);s=_a(this,a,e,n,h,l,f,R,C,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let g=p[_],d=a[g.materialIndex],R=Math.max(g.start,m.start),C=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=R,L=C;T<L;T+=3){let P=T,D=T+1,V=T+2;s=_a(this,d,e,n,h,l,f,P,D,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=_,d=M;g<d;g+=3){let R=g,C=g+1,T=g+2;s=_a(this,a,e,n,h,l,f,R,C,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kf(i,e,t,n,s,r,a,o){let c;if(e.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===vi,o),c===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ga);return h<t.near||h>t.far?null:{distance:h,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,fa),i.getVertexPosition(c,da),i.getVertexPosition(h,pa);let l=Kf(i,e,t,n,fa,da,pa,Oh);if(l){let f=new F;Ui.getBarycoord(Oh,fa,da,pa,f),s&&(l.uv=Ui.getInterpolatedAttribute(s,o,c,h,f,new tt)),r&&(l.uv1=Ui.getInterpolatedAttribute(r,o,c,h,f,new tt)),a&&(l.normal=Ui.getInterpolatedAttribute(a,o,c,h,f,new F),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new F,materialIndex:0};Ui.getNormal(fa,da,pa,p.normal),l.face=p,l.barycoord=f}return l}var Hs=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],f=[],p=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pn(h,3)),this.setAttribute("normal",new Pn(l,3)),this.setAttribute("uv",new Pn(f,2));function _(M,g,d,R,C,T,L,P,D,V,E){let b=T/D,N=L/V,j=T/2,W=L/2,Z=P/2,ne=D+1,J=V+1,ue=0,Y=0,_e=new F;for(let Ie=0;Ie<J;Ie++){let ke=Ie*N-W;for(let it=0;it<ne;it++){let Rt=it*b-j;_e[M]=Rt*R,_e[g]=ke*C,_e[d]=Z,h.push(_e.x,_e.y,_e.z),_e[M]=0,_e[g]=0,_e[d]=P>0?1:-1,l.push(_e.x,_e.y,_e.z),f.push(it/D),f.push(1-Ie/V),ue+=1}}for(let Ie=0;Ie<V;Ie++)for(let ke=0;ke<D;ke++){let it=p+ke+ne*Ie,Rt=p+ke+ne*(Ie+1),$=p+(ke+1)+ne*(Ie+1),fe=p+(ke+1)+ne*Ie;c.push(it,Rt,fe),c.push(Rt,$,fe),Y+=6}o.addGroup(m,Y,E),m+=Y,p+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Jf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Nu={clone:ps,merge:_n},$f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new F,zh=new tt,kh=new tt,mn=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,zs=1,Da=class extends Ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Os,zs,e,t);s.layers=this.layers,this.add(s);let r=new mn(Os,zs,e,t);r.layers=this.layers,this.add(r);let a=new mn(Os,zs,e,t);a.layers=this.layers,this.add(a);let o=new mn(Os,zs,e,t);o.layers=this.layers,this.add(o);let c=new mn(Os,zs,e,t);c.layers=this.layers,this.add(c);let h=new mn(Os,zs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(f,p,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},br=class extends En{constructor(e,t,n,s,r,a,o,c,h,l){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hs(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Dn});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=gn),new Da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Gs=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jt=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Nl=new F,jf=new F,ed=new ot,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nl.subVectors(n,t).cross(jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ed.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new rs,xa=new F,wr=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],l=s[5],f=s[6],p=s[7],m=s[8],_=s[9],M=s[10],g=s[11],d=s[12],R=s[13],C=s[14],T=s[15];if(n[0].setComponents(c-r,p-h,g-m,T-d).normalize(),n[1].setComponents(c+r,p+h,g+m,T+d).normalize(),n[2].setComponents(c+a,p+l,g+_,T+R).normalize(),n[3].setComponents(c-a,p-l,g-_,T-R).normalize(),n[4].setComponents(c-o,p-f,g-M,T-C).normalize(),t===ri)n[5].setComponents(c+o,p+f,g+M,T+C).normalize();else if(t===pr)n[5].setComponents(o,f,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fa=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vh=new Wt,Xl=new _r,va=new rs,ya=new F,oi=class extends Ln{constructor(e=new Yt,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Vh.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(Vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,M=m;_<M;_++){let g=h.getX(_);ya.fromBufferAttribute(f,g),Hh(ya,g,c,s,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=p,M=m;_<M;_++)ya.fromBufferAttribute(f,_),Hh(ya,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(i,e,t,n,s,r,a){let o=Xl.distanceSqToPoint(i);if(o<t){let c=new F;Xl.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var as=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Er=class extends En{constructor(e,t,n,s,r,a,o,c,h,l=ts){if(l!==ts&&l!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ts&&(n=Gi),n===void 0&&l===ss&&(n=fs),super(null,s,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kn,this.minFilter=c!==void 0?c:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Na=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let l=n[s],p=n[s+1]-l,m=(a-l)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new tt:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,c=new Wt;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(pt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(pt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function pc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,f){let p=(a-r)/h-(o-r)/(h+l)+(o-a)/l,m=(o-a)/l-(c-a)/(l+f)+(c-o)/f;p*=l,m*=l,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ma=new F,Bl=new pc,Ol=new pc,zl=new pc,Ar=class extends Na{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,l;this.closed||o>0?h=s[(o-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),h=Ma);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(l),m);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),Bl.initNonuniformCatmullRom(h.x,f.x,p.x,l.x,_,M,g),Ol.initNonuniformCatmullRom(h.y,f.y,p.y,l.y,_,M,g),zl.initNonuniformCatmullRom(h.z,f.z,p.z,l.z,_,M,g)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(h.x,f.x,p.x,l.x,this.tension),Ol.initCatmullRom(h.y,f.y,p.y,l.y,this.tension),zl.initCatmullRom(h.z,f.z,p.z,l.z,this.tension));return n.set(Bl.calc(c),Ol.calc(c),zl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var os=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,l=c+1,f=e/o,p=t/c,m=[],_=[],M=[],g=[];for(let d=0;d<l;d++){let R=d*p-a;for(let C=0;C<h;C++){let T=C*f-r;_.push(T,-R,0),M.push(0,0,1),g.push(C/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let R=0;R<o;R++){let C=R+h*d,T=R+h*(d+1),L=R+1+h*(d+1),P=R+1+h*d;m.push(C,T,P),m.push(T,L,P)}this.setIndex(m),this.setAttribute("position",new Pn(_,3)),this.setAttribute("normal",new Pn(M,3)),this.setAttribute("uv",new Pn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Tr=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,l=[],f=new F,p=new F,m=[],_=[],M=[],g=[];for(let d=0;d<=n;d++){let R=[],C=d/n,T=0;d===0&&a===0?T=.5/t:d===n&&c===Math.PI&&(T=-.5/t);for(let L=0;L<=t;L++){let P=L/t;f.x=-e*Math.cos(s+P*r)*Math.sin(a+C*o),f.y=e*Math.cos(a+C*o),f.z=e*Math.sin(s+P*r)*Math.sin(a+C*o),_.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),g.push(P+T,1-C),R.push(h++)}l.push(R)}for(let d=0;d<n;d++)for(let R=0;R<t;R++){let C=l[d][R+1],T=l[d][R],L=l[d+1][R],P=l[d+1][R+1];(d!==0||a>0)&&m.push(C,T,P),(d!==n-1||c<Math.PI)&&m.push(T,L,P)}this.setIndex(m),this.setAttribute("position",new Pn(_,3)),this.setAttribute("normal",new Pn(M,3)),this.setAttribute("uv",new Pn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ba=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,o=2*t-n;break;case Hl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vl:a=e,c=2*n-t;break;case Hl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),M=_*_,g=M*_,d=-p*g+2*p*M-p*_,R=(1+p)*g+(-1.5-2*p)*M+(-.5+p)*_+1,C=(-1-m)*g+(1.5+m)*M+.5*_,T=m*g-m*M;for(let L=0;L!==o;++L)r[L]=d*a[l+L]+R*a[h+L]+C*a[c+L]+T*a[f+L];return r}},ka=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(n-t)/(s-t),f=1-l;for(let p=0;p!==o;++p)r[p]=a[h+p]*f+a[c+p]*l;return r}},Va=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&td(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],l=e[o+1];if(h!==l&&(o!==1||h!==e[0]))if(s)c=!0;else{let f=o*n,p=f-n,m=f+n;for(let _=0;_!==n;++_){let M=t[f+_];if(M!==t[p+_]||M!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Ca;var zi=class extends Vn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Vn{};Ha.prototype.ValueTypeName="color";var Ga=class extends Vn{};Ga.prototype.ValueTypeName="number";var Wa=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let l=h+o;h!==l;h+=4)Si.slerpFlat(r,0,a,h-o,a,h,c);return r}},Cr=class extends Vn{InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Vn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Vn{};Xa.prototype.ValueTypeName="vector";var ql={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return h.push(l,f),this},this.removeHandler=function(l){let f=h.indexOf(l);return f!==-1&&h.splice(f,2),this},this.getHandler=function(l){for(let f=0,p=h.length;f<p;f+=2){let m=h[f],_=h[f+1];if(m.global&&(m.lastIndex=0),m.test(l))return _}return null}}},Bu=new qa,Ws=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ql.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Vs("img");function c(){l(),ql.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(f){l(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Rr=class extends Ws{constructor(e){super(e)}load(e,t,n,s){let r=new En,a=new Ya(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var cs=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Vi=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Za=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var mc="\\[\\]\\.:\\/",nd=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",id="[^"+mc.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",gc),rd=/(WCOD+)?/.source.replace("WCOD",id),ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),ld=new RegExp("^"+sd+rd+ad+od+"$"),cd=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Yl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H0=new Float32Array(1);function _c(i,e,t,n){let s=hd(n);switch(t){case ic:return i*e;case rc:return i*e;case ac:return i*e*2;case oc:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case lc:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case sc:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Br:case Do:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hd(i){switch(i){case Un:case ec:return{byteLength:1,components:1};case Xs:case tc:case bi:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Gi:case ro:case ci:return{byteLength:4,components:1};case nc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function lf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fd(i){let e=new WeakMap;function t(o,c){let h=o.array,l=o.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,l),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,h){let l=c.array,f=c.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,l);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){let _=f[p],M=f[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,f[p]=M)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){let M=f[m];i.bufferSubData(h,M.start*l.BYTES_PER_ELEMENT,l,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:yd,batching_pars_vertex:Md,batching_vertex:Sd,begin_vertex:bd,beginnormal_vertex:wd,bsdfs:Ed,iridescence_fragment:Ad,bumpmap_pars_fragment:Td,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Id,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Ud,color_vertex:Fd,common:Nd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Od,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:rp,envmap_vertex:Kd,fog_vertex:Jd,fog_pars_vertex:$d,fog_fragment:Qd,fog_pars_fragment:jd,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ep,morphcolor_vertex:Ap,morphnormal_vertex:Tp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:$p,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:xm,depth_frag:vm,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Em,meshbasic_vert:Am,meshbasic_frag:Tm,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Nm,meshphysical_frag:Bm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},Se={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},hi={basic:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:_n([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:_n([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:_n([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:_n([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:_n([Se.points,Se.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:_n([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:_n([Se.common,Se.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:_n([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:_n([Se.sprite,Se.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:_n([Se.common,Se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:_n([Se.lights,Se.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};hi.physical={uniforms:_n([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var zo={r:0,b:0,g:0},ms=new ai,qm=new Wt;function Ym(i,e,t,n,s,r,a){let o=new Mt(0),c=r===!0?0:1,h,l,f=null,p=0,m=null;function _(C){let T=C.isScene===!0?C.background:null;return T&&T.isTexture&&(T=(C.backgroundBlurriness>0?t:e).get(T)),T}function M(C){let T=!1,L=_(C);L===null?d(o,c):L&&L.isColor&&(d(L,1),T=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,T){let L=_(T);L&&(L.isCubeTexture||L.mapping===Ir)?(l===void 0&&(l=new Gt(new Hs(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ps(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,D,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),ms.copy(T.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),l.material.uniforms.envMap.value=L,l.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(ms)),l.material.toneMapped=xt.getTransfer(L.colorSpace)!==Ct,(f!==L||p!==L.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=L,p=L.version,m=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):L&&L.isTexture&&(h===void 0&&(h=new Gt(new os(2,2),new Ut({name:"BackgroundMaterial",uniforms:ps(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=L,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=xt.getTransfer(L.colorSpace)!==Ct,L.matrixAutoUpdate===!0&&L.updateMatrix(),h.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=L,p=L.version,m=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function d(C,T){C.getRGB(zo,dc(i)),n.buffers.color.setClear(zo.r,zo.g,zo.b,T,a)}function R(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(C,T=1){o.set(C),c=T,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,d(o,c)},render:M,addToRenderList:g,dispose:R}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(b,N,j,W,Z){let ne=!1,J=f(W,j,N);r!==J&&(r=J,h(r.object)),ne=m(b,W,j,Z),ne&&_(b,W,j,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,T(b,N,j,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function f(b,N,j){let W=j.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let ne=Z[N.id];ne===void 0&&(ne={},Z[N.id]=ne);let J=ne[W];return J===void 0&&(J=p(c()),ne[W]=J),J}function p(b){let N=[],j=[],W=[];for(let Z=0;Z<t;Z++)N[Z]=0,j[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:j,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,N,j,W){let Z=r.attributes,ne=N.attributes,J=0,ue=j.getAttributes();for(let Y in ue)if(ue[Y].location>=0){let Ie=Z[Y],ke=ne[Y];if(ke===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ke=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ke=b.instanceColor)),Ie===void 0||Ie.attribute!==ke||ke&&Ie.data!==ke.data)return!0;J++}return r.attributesNum!==J||r.index!==W}function _(b,N,j,W){let Z={},ne=N.attributes,J=0,ue=j.getAttributes();for(let Y in ue)if(ue[Y].location>=0){let Ie=ne[Y];Ie===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Ie=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Ie=b.instanceColor));let ke={};ke.attribute=Ie,Ie&&Ie.data&&(ke.data=Ie.data),Z[Y]=ke,J++}r.attributes=Z,r.attributesNum=J,r.index=W}function M(){let b=r.newAttributes;for(let N=0,j=b.length;N<j;N++)b[N]=0}function g(b){d(b,0)}function d(b,N){let j=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;j[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),Z[b]!==N&&(i.vertexAttribDivisor(b,N),Z[b]=N)}function R(){let b=r.newAttributes,N=r.enabledAttributes;for(let j=0,W=N.length;j<W;j++)N[j]!==b[j]&&(i.disableVertexAttribArray(j),N[j]=0)}function C(b,N,j,W,Z,ne,J){J===!0?i.vertexAttribIPointer(b,N,j,Z,ne):i.vertexAttribPointer(b,N,j,W,Z,ne)}function T(b,N,j,W){M();let Z=W.attributes,ne=j.getAttributes(),J=N.defaultAttributeValues;for(let ue in ne){let Y=ne[ue];if(Y.location>=0){let _e=Z[ue];if(_e===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),_e!==void 0){let Ie=_e.normalized,ke=_e.itemSize,it=e.get(_e);if(it===void 0)continue;let Rt=it.buffer,$=it.type,fe=it.bytesPerElement,Ae=$===i.INT||$===i.UNSIGNED_INT||_e.gpuType===ro;if(_e.isInterleavedBufferAttribute){let xe=_e.data,Re=xe.stride,Oe=_e.offset;if(xe.isInstancedInterleavedBuffer){for(let Ye=0;Ye<Y.locationSize;Ye++)d(Y.location+Ye,xe.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ye=0;Ye<Y.locationSize;Ye++)g(Y.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let Ye=0;Ye<Y.locationSize;Ye++)C(Y.location+Ye,ke/Y.locationSize,$,Ie,Re*fe,(Oe+ke/Y.locationSize*Ye)*fe,Ae)}else{if(_e.isInstancedBufferAttribute){for(let xe=0;xe<Y.locationSize;xe++)d(Y.location+xe,_e.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let xe=0;xe<Y.locationSize;xe++)g(Y.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let xe=0;xe<Y.locationSize;xe++)C(Y.location+xe,ke/Y.locationSize,$,Ie,ke*fe,ke/Y.locationSize*xe*fe,Ae)}}else if(J!==void 0){let Ie=J[ue];if(Ie!==void 0)switch(Ie.length){case 2:i.vertexAttrib2fv(Y.location,Ie);break;case 3:i.vertexAttrib3fv(Y.location,Ie);break;case 4:i.vertexAttrib4fv(Y.location,Ie);break;default:i.vertexAttrib1fv(Y.location,Ie)}}}}R()}function L(){V();for(let b in n){let N=n[b];for(let j in N){let W=N[j];for(let Z in W)l(W[Z].object),delete W[Z];delete N[j]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;let N=n[b.id];for(let j in N){let W=N[j];for(let Z in W)l(W[Z].object),delete W[Z];delete N[j]}delete n[b.id]}function D(b){for(let N in n){let j=n[N];if(j[b.id]===void 0)continue;let W=j[b.id];for(let Z in W)l(W[Z].object),delete W[Z];delete j[b.id]}}function V(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:M,enableAttribute:g,disableUnusedAttributes:R}}function Km(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function a(h,l,f){f!==0&&(i.drawArraysInstanced(n,h,l,f),t.update(l,n,f))}function o(h,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,f);let m=0;for(let _=0;_<f;_++)m+=l[_];t.update(m,n,1)}function c(h,l,f,p){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<h.length;_++)a(h[_],l[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,l,0,p,0,f);let _=0;for(let M=0;M<f;M++)_+=l[M]*p[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Gn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let V=D===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Un&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ci&&!V)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:L,maxSamples:P}}function $m(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=l(f,p,0)},this.setState=function(f,p,m){let _=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?l(null):h();else{let R=r?0:n,C=R*4,T=d.clippingState||null;c.value=T,T=l(_,p,C,m);for(let L=0;L!==C;++L)T[L]=t[L];d.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(f,p,m,_){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=c.value,_!==!0||g===null){let d=m+M*4,R=p.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<d)&&(g=new Float32Array(d));for(let C=0,T=m;C!==M;++C,T+=4)a.copy(f[C]).applyMatrix4(R,o),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function Qm(i){let e=new WeakMap;function t(a,o){return o===no?a.mapping=hs:o===io&&(a.mapping=us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===no||o===io)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ua(c.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ys=4,Ou=[.125,.215,.35,.446,.526,.582],xs=20,xc=new cs,zu=new Mt,vc=null,yc=0,Mc=0,Sc=!1,_s=(1+Math.sqrt(5))/2,qs=1/_s,ku=[new F(-_s,qs,0),new F(_s,qs,0),new F(-qs,0,_s),new F(qs,0,_s),new F(0,_s,-qs),new F(0,_s,qs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,yc,Mc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:bi,format:Gn,colorSpace:yi,depthBuffer:!1},s=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=eg(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,xc)}_sceneToCubeUV(e,t,n,s){let o=new mn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,p=l.toneMapping;l.getClearColor(zu),l.toneMapping=Zn,l.autoClear=!1;let m=new vr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),_=new Gt(new Hs,m),M=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,M=!0):(m.color.copy(zu),M=!0);for(let d=0;d<6;d++){let R=d%3;R===0?(o.up.set(0,c[d],0),o.lookAt(h[d],0,0)):R===1?(o.up.set(0,0,c[d]),o.lookAt(0,h[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,h[d]));let C=this._cubeSize;ko(s,R*C,d>2?C:0,C,C),l.setRenderTarget(s),M&&l.render(_,o),l.render(e,o)}_.geometry.dispose(),_.material.dispose(),l.toneMapping=p,l.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hs||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ko(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,xc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ku[(s-r-1)%ku.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,f=new Gt(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xs-1),M=r/_,g=isFinite(r)?1+Math.floor(l*M):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let d=[],R=0;for(let D=0;D<xs;++D){let V=D/M,E=Math.exp(-V*V/2);d.push(E),D===0?R+=E:D<g&&(R+=2*E)}for(let D=0;D<d.length;D++)d[D]=d[D]/R;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:C}=this;p.dTheta.value=_,p.mipInt.value=C-n;let T=this._sizeLods[s],L=3*T*(s>C-Ys?s-C+Ys:0),P=4*(this._cubeSize-T);ko(t,L,P,3*T,2*T),c.setRenderTarget(t),c.render(f,xc)}};function jm(i){let e=[],t=[],n=[],s=i,r=i-Ys+1+Ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ys?c=Ou[a-i+Ys-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),l=-h,f=1+h,p=[l,l,f,l,f,f,l,l,f,f,l,f],m=6,_=6,M=3,g=2,d=1,R=new Float32Array(M*_*m),C=new Float32Array(g*_*m),T=new Float32Array(d*_*m);for(let P=0;P<m;P++){let D=P%3*2/3-1,V=P>2?0:-1,E=[D,V,0,D+2/3,V,0,D+2/3,V+1,0,D,V,0,D+2/3,V+1,0,D,V+1,0];R.set(E,M*_*P),C.set(p,g*_*P);let b=[P,P,P,P,P,P];T.set(b,d*_*P)}let L=new Yt;L.setAttribute("position",new nt(R,M)),L.setAttribute("uv",new nt(C,g)),L.setAttribute("faceIndex",new nt(T,d)),e.push(L),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function eg(i,e,t){let n=new Float32Array(xs),s=new F(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Hu(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Gu(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function tg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===no||c===io,l=c===hs||c===us;if(h||l){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Ho(i)),f=h?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return h&&m&&m.height>0||l&&m&&s(m)?(t===null&&(t=new Ho(i)),f=h?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,h=6;for(let l=0;l<h;l++)o[l]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,e,t,n){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function h(f){let p=[],m=f.index,_=f.attributes.position,M=0;if(m!==null){let R=m.array;M=m.version;for(let C=0,T=R.length;C<T;C+=3){let L=R[C+0],P=R[C+1],D=R[C+2];p.push(L,P,P,D,D,L)}}else if(_!==void 0){let R=_.array;M=_.version;for(let C=0,T=R.length/3-1;C<T;C+=3){let L=C+0,P=C+1,D=C+2;p.push(L,P,P,D,D,L)}}else return;let g=new(fc(p)?Mr:yr)(p,1);g.version=M;let d=r.get(f);d&&e.remove(d),r.set(f,g)}function l(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:l}}function sg(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function h(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*a,_),t.update(m,n,_))}function l(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let g=0;for(let d=0;d<_;d++)g+=m[d];t.update(g,n,1)}function f(p,m,_,M){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)h(p[d]/a,m[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,M,0,_);let d=0;for(let R=0;R<_;R++)d+=m[R]*M[R];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new Xt;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0,p=n.get(o);if(p===void 0||p.count!==f){let E=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],C=0;m===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let T=o.attributes.position.count*C,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let P=new Float32Array(T*L*4*f),D=new gr(P,T,L,f);D.type=ci,D.needsUpdate=!0;let V=C*4;for(let b=0;b<f;b++){let N=g[b],j=d[b],W=R[b],Z=T*L*4*b;for(let ne=0;ne<N.count;ne++){let J=ne*V;m===!0&&(s.fromBufferAttribute(N,ne),P[Z+J+0]=s.x,P[Z+J+1]=s.y,P[Z+J+2]=s.z,P[Z+J+3]=0),_===!0&&(s.fromBufferAttribute(j,ne),P[Z+J+4]=s.x,P[Z+J+5]=s.y,P[Z+J+6]=s.z,P[Z+J+7]=0),M===!0&&(s.fromBufferAttribute(W,ne),P[Z+J+8]=s.x,P[Z+J+9]=s.y,P[Z+J+10]=s.z,P[Z+J+11]=W.itemSize===4?s.w:1)}}p={count:f,texture:D,size:new tt(T,L)},n.set(o,p),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<h.length;M++)m+=h[M];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function og(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,f=e.get(c,l);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var cf=new En,Wu=new Er(1,1),hf=new gr,uf=new La,ff=new br,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),jt(t,n)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),jt(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),jt(t,n)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=hc,r=Wu):r=cf,t.setTexture2D(e||r,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uf,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ff,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hf,s)}function Tg(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(i,e){i.uniform1fv(this.addr,e)}function Rg(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Ig(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dg(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fg(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function Og(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Vg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||cf,r[a])}function Wg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uf,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ff,r[a])}function qg(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Ng;case 35668:case 35672:return Bg;case 35669:case 35673:return Og;case 5125:return zg;case 36294:return kg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function Zg(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Ju(t,h===void 0?new wc(o,i,e):new Ec(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ac(o),Ju(t,f)),t=f}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Zg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kg=37297,Jg=0;function $g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qu=new ot;function Qg(i){xt._getMatrix(Qu,xt.workingColorSpace,i);let e=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+$g(i.getShaderSource(e),a)}else return s}function jg(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,e){let t;switch(e){case fu:t="Linear";break;case du:t="Reinhard";break;case pu:t="Cineon";break;case mu:t="ACESFilmic";break;case _u:t="AgX";break;case xu:t="Neutral";break;case gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new F;function t0(){xt.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function i0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(r0,o0)}var a0=new Map;function o0(i,e){let t=ht[e];if(t===void 0){let n=a0.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tc(t)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(l0,c0)}function c0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function h0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function u0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case us:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===us&&(e="ENVMAP_MODE_REFRACTION"),e}function d0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case hu:e="ENVMAP_BLENDING_MIX";break;case uu:e="ENVMAP_BLENDING_ADD";break}return e}function p0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=h0(t),h=u0(t),l=f0(t),f=d0(t),p=p0(t),m=n0(t),_=i0(r),M=s.createProgram(),g,d,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(zr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(zr).join(`
`),d.length>0&&(d+=`
`)):(g=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),d=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Zn?e0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),t0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Tc(a),a=ef(a,t),a=tf(a,t),o=Tc(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let C=R+g+a,T=R+d+o,L=$u(s,s.VERTEX_SHADER,C),P=$u(s,s.FRAGMENT_SHADER,T);s.attachShader(M,L),s.attachShader(M,P),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function D(N){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(M).trim(),W=s.getShaderInfoLog(L).trim(),Z=s.getShaderInfoLog(P).trim(),ne=!0,J=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,L,P);else{let ue=ju(s,L,"vertex"),Y=ju(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+j+`
`+ue+`
`+Y)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(W===""||Z==="")&&(J=!1);J&&(N.diagnostics={runnable:ne,programLog:j,vertexShader:{log:W,prefix:g},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(L),s.deleteShader(P),V=new Zs(s,M),E=s0(s,M)}let V;this.getUniforms=function(){return V===void 0&&D(this),V};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,Kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=P,this}var g0=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rc(e),t.set(e,n)),n}},Rc=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function _0(i,e,t,n,s,r,a){let o=new xr,c=new Cc,h=new Set,l=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return h.add(E),E===0?"uv":`uv${E}`}function g(E,b,N,j,W){let Z=j.fog,ne=W.geometry,J=E.isMeshStandardMaterial?j.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||J),Y=ue&&ue.mapping===Ir?ue.image.height:null,_e=_[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Ie=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ke=Ie!==void 0?Ie.length:0,it=0;ne.morphAttributes.position!==void 0&&(it=1),ne.morphAttributes.normal!==void 0&&(it=2),ne.morphAttributes.color!==void 0&&(it=3);let Rt,$,fe,Ae;if(_e){let je=hi[_e];Rt=je.vertexShader,$=je.fragmentShader}else Rt=E.vertexShader,$=E.fragmentShader,c.update(E),fe=c.getVertexShaderID(E),Ae=c.getFragmentShaderID(E);let xe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Oe=W.isInstancedMesh===!0,Ye=W.isBatchedMesh===!0,vt=!!E.map,ce=!!E.matcap,qe=!!ue,U=!!E.aoMap,Bt=!!E.lightMap,lt=!!E.bumpMap,ct=!!E.normalMap,Ve=!!E.displacementMap,Pt=!!E.emissiveMap,me=!!E.metalnessMap,A=!!E.roughnessMap,v=E.anisotropy>0,G=E.clearcoat>0,ee=E.dispersion>0,se=E.iridescence>0,Q=E.sheen>0,De=E.transmission>0,ve=v&&!!E.anisotropyMap,Pe=G&&!!E.clearcoatMap,gt=G&&!!E.clearcoatNormalMap,ae=G&&!!E.clearcoatRoughnessMap,Ne=se&&!!E.iridescenceMap,Ke=se&&!!E.iridescenceThicknessMap,Qe=Q&&!!E.sheenColorMap,Ue=Q&&!!E.sheenRoughnessMap,et=!!E.specularMap,rt=!!E.specularColorMap,wt=!!E.specularIntensityMap,B=De&&!!E.transmissionMap,ye=De&&!!E.thicknessMap,K=!!E.gradientMap,ie=!!E.alphaMap,we=E.alphaTest>0,be=!!E.alphaHash,st=!!E.extensions,Ot=Zn;E.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let Ft={shaderID:_e,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:$,defines:E.defines,customVertexShaderID:fe,customFragmentShaderID:Ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Ye,batchingColor:Ye&&W._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&W.instanceColor!==null,instancingMorph:Oe&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:yi,alphaToCoverage:!!E.alphaToCoverage,map:vt,matcap:ce,envMap:qe,envMapMode:qe&&ue.mapping,envMapCubeUVHeight:Y,aoMap:U,lightMap:Bt,bumpMap:lt,normalMap:ct,displacementMap:p&&Ve,emissiveMap:Pt,normalMapObjectSpace:ct&&E.normalMapType===bu,normalMapTangentSpace:ct&&E.normalMapType===Su,metalnessMap:me,roughnessMap:A,anisotropy:v,anisotropyMap:ve,clearcoat:G,clearcoatMap:Pe,clearcoatNormalMap:gt,clearcoatRoughnessMap:ae,dispersion:ee,iridescence:se,iridescenceMap:Ne,iridescenceThicknessMap:Ke,sheen:Q,sheenColorMap:Qe,sheenRoughnessMap:Ue,specularMap:et,specularColorMap:rt,specularIntensityMap:wt,transmission:De,transmissionMap:B,thicknessMap:ye,gradientMap:K,opaque:E.transparent===!1&&E.blending===ns&&E.alphaToCoverage===!1,alphaMap:ie,alphaTest:we,alphaHash:be,combine:E.combine,mapUv:vt&&M(E.map.channel),aoMapUv:U&&M(E.aoMap.channel),lightMapUv:Bt&&M(E.lightMap.channel),bumpMapUv:lt&&M(E.bumpMap.channel),normalMapUv:ct&&M(E.normalMap.channel),displacementMapUv:Ve&&M(E.displacementMap.channel),emissiveMapUv:Pt&&M(E.emissiveMap.channel),metalnessMapUv:me&&M(E.metalnessMap.channel),roughnessMapUv:A&&M(E.roughnessMap.channel),anisotropyMapUv:ve&&M(E.anisotropyMap.channel),clearcoatMapUv:Pe&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&M(E.sheenRoughnessMap.channel),specularMapUv:et&&M(E.specularMap.channel),specularColorMapUv:rt&&M(E.specularColorMap.channel),specularIntensityMapUv:wt&&M(E.specularIntensityMap.channel),transmissionMapUv:B&&M(E.transmissionMap.channel),thicknessMapUv:ye&&M(E.thicknessMap.channel),alphaMapUv:ie&&M(E.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(ct||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!ne.attributes.uv&&(vt||ie),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Re,skinning:W.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:it,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:vt&&E.map.isVideoTexture===!0&&xt.getTransfer(E.map.colorSpace)===Ct,decodeVideoTextureEmissive:Pt&&E.emissiveMap.isVideoTexture===!0&&xt.getTransfer(E.emissiveMap.colorSpace)===Ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Hn,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:st&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&E.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ft.vertexUv1s=h.has(1),Ft.vertexUv2s=h.has(2),Ft.vertexUv3s=h.has(3),h.clear(),Ft}function d(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)b.push(N),b.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(R(b,E),C(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function R(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function C(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function T(E){let b=_[E.type],N;if(b){let j=hi[b];N=Nu.clone(j.uniforms)}else N=E.uniforms;return N}function L(E,b){let N;for(let j=0,W=l.length;j<W;j++){let Z=l[j];if(Z.cacheKey===b){N=Z,++N.usedTimes;break}}return N===void 0&&(N=new m0(i,b,E,r),l.push(N)),N}function P(E){if(--E.usedTimes===0){let b=l.indexOf(E);l[b]=l[l.length-1],l.pop(),E.destroy()}}function D(E){c.remove(E)}function V(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:T,acquireProgram:L,releaseProgram:P,releaseShaderCache:D,programs:l,dispose:V}}function x0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,p,m,_,M,g){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:_,renderOrder:f.renderOrder,z:M,group:g},i[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=M,d.group=g),e++,d}function o(f,p,m,_,M,g){let d=a(f,p,m,_,M,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(f,p,m,_,M,g){let d=a(f,p,m,_,M,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function h(f,p){t.length>1&&t.sort(f||v0),n.length>1&&n.sort(p||rf),s.length>1&&s.sort(p||rf)}function l(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:h}}function y0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function M0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Mt};break;case"SpotLight":t={position:new F,direction:new F,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function S0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b0=0;function w0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new M0,t=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);let s=new F,r=new Wt,a=new Wt;function o(h){let l=0,f=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,_=0,M=0,g=0,d=0,R=0,C=0,T=0,L=0,P=0,D=0;h.sort(w0);for(let E=0,b=h.length;E<b;E++){let N=h[E],j=N.color,W=N.intensity,Z=N.distance,ne=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=j.r*W,f+=j.g*W,p+=j.b*W;else if(N.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(N.sh.coefficients[J],W);D++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ue=N.shadow,Y=t.get(N);Y.shadowIntensity=ue.intensity,Y.shadowBias=ue.bias,Y.shadowNormalBias=ue.normalBias,Y.shadowRadius=ue.radius,Y.shadowMapSize=ue.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=J,m++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(j).multiplyScalar(W),J.distance=Z,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[M]=J;let ue=N.shadow;if(N.map&&(n.spotLightMap[L]=N.map,L++,ue.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[M]=ue.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=ue.intensity,Y.shadowBias=ue.bias,Y.shadowNormalBias=ue.normalBias,Y.shadowRadius=ue.radius,Y.shadowMapSize=ue.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=ne,T++}M++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(j).multiplyScalar(W),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=J,g++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let ue=N.shadow,Y=t.get(N);Y.shadowIntensity=ue.intensity,Y.shadowBias=ue.bias,Y.shadowNormalBias=ue.normalBias,Y.shadowRadius=ue.radius,Y.shadowMapSize=ue.mapSize,Y.shadowCameraNear=ue.camera.near,Y.shadowCameraFar=ue.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=ne,n.pointShadowMatrix[_]=N.shadow.matrix,C++}n.point[_]=J,_++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(W),J.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[d]=J,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=f,n.ambient[2]=p;let V=n.hash;(V.directionalLength!==m||V.pointLength!==_||V.spotLength!==M||V.rectAreaLength!==g||V.hemiLength!==d||V.numDirectionalShadows!==R||V.numPointShadows!==C||V.numSpotShadows!==T||V.numSpotMaps!==L||V.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=T+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,V.directionalLength=m,V.pointLength=_,V.spotLength=M,V.rectAreaLength=g,V.hemiLength=d,V.numDirectionalShadows=R,V.numPointShadows=C,V.numSpotShadows=T,V.numSpotMaps=L,V.numLightProbes=D,n.version=b0++)}function c(h,l){let f=0,p=0,m=0,_=0,M=0,g=l.matrixWorldInverse;for(let d=0,R=h.length;d<R;d++){let C=h[d];if(C.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(C.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(C.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),p++}else if(C.isHemisphereLight){let T=n.hemi[M];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(g),M++}}}return{setup:o,setupView:c,state:n}}function of(i){let e=new E0(i),t=[],n=[];function s(l){h.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function A0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new of(i),e.set(s,[o])):r>=a.length?(o=new of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`;function R0(i,e,t){let n=new wr,s=new tt,r=new tt,a=new Xt,o=new Ba({depthPacking:Mu}),c=new Oa,h={},l=t.maxTextureSize,f={[vi]:ln,[ln]:vi,[Hn]:Hn},p=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:T0,fragmentShader:C0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Yt;_.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Gt(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(P,D,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Dn),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let W=d!==li&&this.type===li,Z=d===li&&this.type!==li;for(let ne=0,J=P.length;ne<J;ne++){let ue=P[ne],Y=ue.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let _e=Y.getFrameExtents();if(s.multiply(_e),r.copy(Y.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/_e.x),s.x=r.x*_e.x,Y.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/_e.y),s.y=r.y*_e.y,Y.mapSize.y=r.y)),Y.map===null||W===!0||Z===!0){let ke=this.type!==li?{minFilter:kn,magFilter:kn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new In(s.x,s.y,ke),Y.map.texture.name=ue.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Ie=Y.getViewportCount();for(let ke=0;ke<Ie;ke++){let it=Y.getViewport(ke);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),j.viewport(a),Y.updateMatrices(ue,ke),n=Y.getFrustum(),T(D,V,Y.camera,ue,this.type)}Y.isPointLightShadow!==!0&&this.type===li&&R(Y,V),Y.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,N)};function R(P,D){let V=e.update(M);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new In(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(D,null,V,p,M,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(D,null,V,m,M,null)}function C(P,D,V,E){let b=null,N=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)b=N;else if(b=V.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let j=b.uuid,W=D.uuid,Z=h[j];Z===void 0&&(Z={},h[j]=Z);let ne=Z[W];ne===void 0&&(ne=b.clone(),Z[W]=ne,D.addEventListener("dispose",L)),b=ne}if(b.visible=D.visible,b.wireframe=D.wireframe,E===li?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:f[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,V.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let j=i.properties.get(b);j.light=V}return b}function T(P,D,V,E,b){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===li)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let W=e.update(P),Z=P.material;if(Array.isArray(Z)){let ne=W.groups;for(let J=0,ue=ne.length;J<ue;J++){let Y=ne[J],_e=Z[Y.materialIndex];if(_e&&_e.visible){let Ie=C(P,_e,E,b);P.onBeforeShadow(i,P,D,V,W,Ie,Y),i.renderBufferDirect(V,null,W,Ie,P,Y),P.onAfterShadow(i,P,D,V,W,Ie,Y)}}}else if(Z.visible){let ne=C(P,Z,E,b);P.onBeforeShadow(i,P,D,V,W,ne,null),i.renderBufferDirect(V,null,W,ne,P,null),P.onAfterShadow(i,P,D,V,W,ne,null)}}let j=P.children;for(let W=0,Z=j.length;W<Z;W++)T(j[W],D,V,E,b)}function L(P){P.target.removeEventListener("dispose",L);for(let V in h){let E=h[V],b=P.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var P0={[Ka]:Ja,[$a]:eo,[Qa]:to,[is]:ja,[Ja]:Ka,[eo]:$a,[to]:Qa,[ja]:is};function I0(i,e){function t(){let B=!1,ye=new Xt,K=null,ie=new Xt(0,0,0,0);return{setMask:function(we){K!==we&&!B&&(i.colorMask(we,we,we,we),K=we)},setLocked:function(we){B=we},setClear:function(we,be,st,Ot,Ft){Ft===!0&&(we*=Ot,be*=Ot,st*=Ot),ye.set(we,be,st,Ot),ie.equals(ye)===!1&&(i.clearColor(we,be,st,Ot),ie.copy(ye))},reset:function(){B=!1,K=null,ie.set(-1,0,0,0)}}}function n(){let B=!1,ye=!1,K=null,ie=null,we=null;return{setReversed:function(be){if(ye!==be){let st=e.get("EXT_clip_control");ye?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);let Ot=we;we=null,this.setClear(Ot)}ye=be},getReversed:function(){return ye},setTest:function(be){be?xe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(be){K!==be&&!B&&(i.depthMask(be),K=be)},setFunc:function(be){if(ye&&(be=P0[be]),ie!==be){switch(be){case Ka:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=be}},setLocked:function(be){B=be},setClear:function(be){we!==be&&(ye&&(be=1-be),i.clearDepth(be),we=be)},reset:function(){B=!1,K=null,ie=null,we=null,ye=!1}}}function s(){let B=!1,ye=null,K=null,ie=null,we=null,be=null,st=null,Ot=null,Ft=null;return{setTest:function(je){B||(je?xe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(je){ye!==je&&!B&&(i.stencilMask(je),ye=je)},setFunc:function(je,An,Fn){(K!==je||ie!==An||we!==Fn)&&(i.stencilFunc(je,An,Fn),K=je,ie=An,we=Fn)},setOp:function(je,An,Fn){(be!==je||st!==An||Ot!==Fn)&&(i.stencilOp(je,An,Fn),be=je,st=An,Ot=Fn)},setLocked:function(je){B=je},setClear:function(je){Ft!==je&&(i.clearStencil(je),Ft=je)},reset:function(){B=!1,ye=null,K=null,ie=null,we=null,be=null,st=null,Ot=null,Ft=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,h=new WeakMap,l={},f={},p=new WeakMap,m=[],_=null,M=!1,g=null,d=null,R=null,C=null,T=null,L=null,P=null,D=new Mt(0,0,0),V=0,E=!1,b=null,N=null,j=null,W=null,Z=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=ue>=1):Y.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=ue>=2);let _e=null,Ie={},ke=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),Rt=new Xt().fromArray(ke),$=new Xt().fromArray(it);function fe(B,ye,K,ie){let we=new Uint8Array(4),be=i.createTexture();i.bindTexture(B,be),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<K;st++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(ye+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return be}let Ae={};Ae[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(is),lt(!1),ct(Zl),xe(i.CULL_FACE),U(Dn);function xe(B){l[B]!==!0&&(i.enable(B),l[B]=!0)}function Re(B){l[B]!==!1&&(i.disable(B),l[B]=!1)}function Oe(B,ye){return f[B]!==ye?(i.bindFramebuffer(B,ye),f[B]=ye,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ye(B,ye){let K=m,ie=!1;if(B){K=p.get(ye),K===void 0&&(K=[],p.set(ye,K));let we=B.textures;if(K.length!==we.length||K[0]!==i.COLOR_ATTACHMENT0){for(let be=0,st=we.length;be<st;be++)K[be]=i.COLOR_ATTACHMENT0+be;K.length=we.length,ie=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ie=!0);ie&&i.drawBuffers(K)}function vt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let ce={[Ni]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ce[Kh]=i.MIN,ce[Jh]=i.MAX;let qe={[$h]:i.ZERO,[Qh]:i.ONE,[jh]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(B,ye,K,ie,we,be,st,Ot,Ft,je){if(B===Dn){M===!0&&(Re(i.BLEND),M=!1);return}if(M===!1&&(xe(i.BLEND),M=!0),B!==qh){if(B!==g||je!==E){if((d!==Ni||T!==Ni)&&(i.blendEquation(i.FUNC_ADD),d=Ni,T=Ni),je)switch(B){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}R=null,C=null,L=null,P=null,D.set(0,0,0),V=0,g=B,E=je}return}we=we||ye,be=be||K,st=st||ie,(ye!==d||we!==T)&&(i.blendEquationSeparate(ce[ye],ce[we]),d=ye,T=we),(K!==R||ie!==C||be!==L||st!==P)&&(i.blendFuncSeparate(qe[K],qe[ie],qe[be],qe[st]),R=K,C=ie,L=be,P=st),(Ot.equals(D)===!1||Ft!==V)&&(i.blendColor(Ot.r,Ot.g,Ot.b,Ft),D.copy(Ot),V=Ft),g=B,E=!1}function Bt(B,ye){B.side===Hn?Re(i.CULL_FACE):xe(i.CULL_FACE);let K=B.side===ln;ye&&(K=!K),lt(K),B.blending===ns&&B.transparent===!1?U(Dn):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ie=B.stencilWrite;o.setTest(ie),ie&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Pt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function ct(B){B!==Gh?(xe(i.CULL_FACE),B!==N&&(B===Zl?i.cullFace(i.BACK):B===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),N=B}function Ve(B){B!==j&&(J&&i.lineWidth(B),j=B)}function Pt(B,ye,K){B?(xe(i.POLYGON_OFFSET_FILL),(W!==ye||Z!==K)&&(i.polygonOffset(ye,K),W=ye,Z=K)):Re(i.POLYGON_OFFSET_FILL)}function me(B){B?xe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function A(B){B===void 0&&(B=i.TEXTURE0+ne-1),_e!==B&&(i.activeTexture(B),_e=B)}function v(B,ye,K){K===void 0&&(_e===null?K=i.TEXTURE0+ne-1:K=_e);let ie=Ie[K];ie===void 0&&(ie={type:void 0,texture:void 0},Ie[K]=ie),(ie.type!==B||ie.texture!==ye)&&(_e!==K&&(i.activeTexture(K),_e=K),i.bindTexture(B,ye||Ae[B]),ie.type=B,ie.texture=ye)}function G(){let B=Ie[_e];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(B){Rt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Rt.copy(B))}function Ue(B){$.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function et(B,ye){let K=h.get(ye);K===void 0&&(K=new WeakMap,h.set(ye,K));let ie=K.get(B);ie===void 0&&(ie=i.getUniformBlockIndex(ye,B.name),K.set(B,ie))}function rt(B,ye){let ie=h.get(ye).get(B);c.get(ye)!==ie&&(i.uniformBlockBinding(ye,ie,B.__bindingPointIndex),c.set(ye,ie))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},_e=null,Ie={},f={},p=new WeakMap,m=[],_=null,M=!1,g=null,d=null,R=null,C=null,T=null,L=null,P=null,D=new Mt(0,0,0),V=0,E=!1,b=null,N=null,j=null,W=null,Z=null,Rt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Re,bindFramebuffer:Oe,drawBuffers:Ye,useProgram:vt,setBlending:U,setMaterial:Bt,setFlipSided:lt,setCullFace:ct,setLineWidth:Ve,setPolygonOffset:Pt,setScissorTest:me,activeTexture:A,bindTexture:v,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:Ne,texImage3D:Ke,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:gt,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:De,compressedTexSubImage2D:ve,compressedTexSubImage3D:Pe,scissor:Qe,viewport:Ue,reset:wt}}function L0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,l=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):Vs("canvas")}function M(A,v,G){let ee=1,se=me(A);if((se.width>G||se.height>G)&&(ee=G/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(ee*se.width),De=Math.floor(ee*se.height);f===void 0&&(f=_(Q,De));let ve=v?_(Q,De):f;return ve.width=Q,ve.height=De,ve.getContext("2d").drawImage(A,0,0,Q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+De+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function g(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,v,G,ee,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=v;if(v===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),v===i.RGBA){let De=se?dr:xt.getTransfer(ee);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=De===Ct?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function T(A,v){let G;return A?v===null||v===Gi||v===fs?G=i.DEPTH24_STENCIL8:v===ci?G=i.DEPTH32F_STENCIL8:v===Xs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gi||v===fs?G=i.DEPTH_COMPONENT24:v===ci?G=i.DEPTH_COMPONENT32F:v===Xs&&(G=i.DEPTH_COMPONENT16),G}function L(A,v){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==kn&&A.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){let v=A.target;v.removeEventListener("dispose",P),V(v),v.isVideoTexture&&l.delete(v)}function D(A){let v=A.target;v.removeEventListener("dispose",D),b(v)}function V(A){let v=n.get(A);if(v.__webglInit===void 0)return;let G=A.source,ee=p.get(G);if(ee){let se=ee[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(A),Object.keys(ee).length===0&&p.delete(G)}n.remove(A)}function E(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let G=A.source,ee=p.get(G);delete ee[v.__cacheKey],a.memory.textures--}function b(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let se=0;se<v.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[ee]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=A.textures;for(let ee=0,se=G.length;ee<se;ee++){let Q=n.get(G[ee]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(A)}let N=0;function j(){N=0}function W(){let A=N;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),N+=1,A}function Z(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ne(A,v){let G=n.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,A,v);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function J(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){$(G,A,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function ue(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){$(G,A,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function Y(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){fe(G,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let _e={[Aa]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},Ie={[kn]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},ke={[wu]:i.NEVER,[Pu]:i.ALWAYS,[Eu]:i.LESS,[hc]:i.LEQUAL,[Au]:i.EQUAL,[Ru]:i.GEQUAL,[Tu]:i.GREATER,[Cu]:i.NOTEQUAL};function it(A,v){if(v.type===ci&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===gn||v.magFilter===so||v.magFilter===Lr||v.magFilter===Hi||v.minFilter===gn||v.minFilter===so||v.minFilter===Lr||v.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,_e[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,_e[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,_e[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ie[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ie[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kn||v.minFilter!==Lr&&v.minFilter!==Hi||v.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Rt(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P));let ee=v.source,se=p.get(ee);se===void 0&&(se={},p.set(ee,se));let Q=Z(v);if(Q!==A.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[Q].usedTimes++;let De=se[A.__cacheKey];De!==void 0&&(se[A.__cacheKey].usedTimes--,De.usedTimes===0&&E(v)),A.__cacheKey=Q,A.__webglTexture=se[Q].texture}return G}function $(A,v,G){let ee=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=i.TEXTURE_3D);let se=Rt(A,v),Q=v.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+G);let De=n.get(Q);if(Q.version!==De.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let ve=xt.getPrimaries(xt.workingColorSpace),Pe=v.colorSpace===wi?null:xt.getPrimaries(v.colorSpace),gt=v.colorSpace===wi||ve===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ae=M(v.image,!1,s.maxTextureSize);ae=Pt(v,ae);let Ne=r.convert(v.format,v.colorSpace),Ke=r.convert(v.type),Qe=C(v.internalFormat,Ne,Ke,v.colorSpace,v.isVideoTexture);it(ee,v);let Ue,et=v.mipmaps,rt=v.isVideoTexture!==!0,wt=De.__version===void 0||se===!0,B=Q.dataReady,ye=L(v,ae);if(v.isDepthTexture)Qe=T(v.format===ss,v.type),wt&&(rt?t.texStorage2D(i.TEXTURE_2D,1,Qe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Qe,ae.width,ae.height,0,Ne,Ke,null));else if(v.isDataTexture)if(et.length>0){rt&&wt&&t.texStorage2D(i.TEXTURE_2D,ye,Qe,et[0].width,et[0].height);for(let K=0,ie=et.length;K<ie;K++)Ue=et[K],rt?B&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ue.width,Ue.height,Ne,Ke,Ue.data):t.texImage2D(i.TEXTURE_2D,K,Qe,Ue.width,Ue.height,0,Ne,Ke,Ue.data);v.generateMipmaps=!1}else rt?(wt&&t.texStorage2D(i.TEXTURE_2D,ye,Qe,ae.width,ae.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Ne,Ke,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Qe,ae.width,ae.height,0,Ne,Ke,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){rt&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Qe,et[0].width,et[0].height,ae.depth);for(let K=0,ie=et.length;K<ie;K++)if(Ue=et[K],v.format!==Gn)if(Ne!==null)if(rt){if(B)if(v.layerUpdates.size>0){let we=_c(Ue.width,Ue.height,v.format,v.type);for(let be of v.layerUpdates){let st=Ue.data.subarray(be*we/Ue.data.BYTES_PER_ELEMENT,(be+1)*we/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,be,Ue.width,Ue.height,1,Ne,st)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ue.width,Ue.height,ae.depth,Ne,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Qe,Ue.width,Ue.height,ae.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ue.width,Ue.height,ae.depth,Ne,Ke,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Qe,Ue.width,Ue.height,ae.depth,0,Ne,Ke,Ue.data)}else{rt&&wt&&t.texStorage2D(i.TEXTURE_2D,ye,Qe,et[0].width,et[0].height);for(let K=0,ie=et.length;K<ie;K++)Ue=et[K],v.format!==Gn?Ne!==null?rt?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Qe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?B&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ue.width,Ue.height,Ne,Ke,Ue.data):t.texImage2D(i.TEXTURE_2D,K,Qe,Ue.width,Ue.height,0,Ne,Ke,Ue.data)}else if(v.isDataArrayTexture)if(rt){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Qe,ae.width,ae.height,ae.depth),B)if(v.layerUpdates.size>0){let K=_c(ae.width,ae.height,v.format,v.type);for(let ie of v.layerUpdates){let we=ae.data.subarray(ie*K/ae.data.BYTES_PER_ELEMENT,(ie+1)*K/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ae.width,ae.height,1,Ne,Ke,we)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ne,Ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,ae.width,ae.height,ae.depth,0,Ne,Ke,ae.data);else if(v.isData3DTexture)rt?(wt&&t.texStorage3D(i.TEXTURE_3D,ye,Qe,ae.width,ae.height,ae.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ne,Ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,ae.width,ae.height,ae.depth,0,Ne,Ke,ae.data);else if(v.isFramebufferTexture){if(wt)if(rt)t.texStorage2D(i.TEXTURE_2D,ye,Qe,ae.width,ae.height);else{let K=ae.width,ie=ae.height;for(let we=0;we<ye;we++)t.texImage2D(i.TEXTURE_2D,we,Qe,K,ie,0,Ne,Ke,null),K>>=1,ie>>=1}}else if(et.length>0){if(rt&&wt){let K=me(et[0]);t.texStorage2D(i.TEXTURE_2D,ye,Qe,K.width,K.height)}for(let K=0,ie=et.length;K<ie;K++)Ue=et[K],rt?B&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ne,Ke,Ue):t.texImage2D(i.TEXTURE_2D,K,Qe,Ne,Ke,Ue);v.generateMipmaps=!1}else if(rt){if(wt){let K=me(ae);t.texStorage2D(i.TEXTURE_2D,ye,Qe,K.width,K.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,Qe,Ne,Ke,ae);g(v)&&d(ee),De.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function fe(A,v,G){if(v.image.length!==6)return;let ee=Rt(A,v),se=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let Q=n.get(se);if(se.version!==Q.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let De=xt.getPrimaries(xt.workingColorSpace),ve=v.colorSpace===wi?null:xt.getPrimaries(v.colorSpace),Pe=v.colorSpace===wi||De===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let gt=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,Ne=[];for(let ie=0;ie<6;ie++)!gt&&!ae?Ne[ie]=M(v.image[ie],!0,s.maxCubemapSize):Ne[ie]=ae?v.image[ie].image:v.image[ie],Ne[ie]=Pt(v,Ne[ie]);let Ke=Ne[0],Qe=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type),et=C(v.internalFormat,Qe,Ue,v.colorSpace),rt=v.isVideoTexture!==!0,wt=Q.__version===void 0||ee===!0,B=se.dataReady,ye=L(v,Ke);it(i.TEXTURE_CUBE_MAP,v);let K;if(gt){rt&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,et,Ke.width,Ke.height);for(let ie=0;ie<6;ie++){K=Ne[ie].mipmaps;for(let we=0;we<K.length;we++){let be=K[we];v.format!==Gn?Qe!==null?rt?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,be.width,be.height,Qe,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,et,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,be.width,be.height,Qe,Ue,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,et,be.width,be.height,0,Qe,Ue,be.data)}}}else{if(K=v.mipmaps,rt&&wt){K.length>0&&ye++;let ie=me(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,et,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ae){rt?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ne[ie].width,Ne[ie].height,Qe,Ue,Ne[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,Ne[ie].width,Ne[ie].height,0,Qe,Ue,Ne[ie].data);for(let we=0;we<K.length;we++){let st=K[we].image[ie].image;rt?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,st.width,st.height,Qe,Ue,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,et,st.width,st.height,0,Qe,Ue,st.data)}}else{rt?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Qe,Ue,Ne[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,et,Qe,Ue,Ne[ie]);for(let we=0;we<K.length;we++){let be=K[we];rt?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,Qe,Ue,be.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,et,Qe,Ue,be.image[ie])}}}g(v)&&d(i.TEXTURE_CUBE_MAP),Q.__version=se.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ae(A,v,G,ee,se,Q){let De=r.convert(G.format,G.colorSpace),ve=r.convert(G.type),Pe=C(G.internalFormat,De,ve,G.colorSpace),gt=n.get(v),ae=n.get(G);if(ae.__renderTarget=v,!gt.__hasExternalTextures){let Ne=Math.max(1,v.width>>Q),Ke=Math.max(1,v.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Pe,Ne,Ke,v.depth,0,De,ve,null):t.texImage2D(se,Q,Pe,Ne,Ke,0,De,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,ae.__webglTexture,0,lt(v)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,ae.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(A,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let ee=v.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,Q=T(v.stencilBuffer,se),De=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=lt(v);ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Q,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,A)}else{let ee=v.textures;for(let se=0;se<ee.length;se++){let Q=ee[se],De=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Pe=C(Q.internalFormat,De,ve,Q.colorSpace),gt=lt(v);G&&ct(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Pe,v.width,v.height):ct(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(v.depthTexture);ee.__renderTarget=v,(!ee.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ne(v.depthTexture,0);let se=ee.__webglTexture,Q=lt(v);if(v.depthTexture.format===ts)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(v.depthTexture.format===ss)ct(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Oe(A){let v=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=ee}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Re(v.__webglFramebuffer,A)}else if(G){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=i.createRenderbuffer(),xe(v.__webglDepthbuffer[ee],A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),xe(v.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(A,v,G){let ee=n.get(A);v!==void 0&&Ae(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Oe(A)}function vt(A){let v=A.texture,G=n.get(A),ee=n.get(v);A.addEventListener("dispose",D);let se=A.textures,Q=A.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=v.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ve]=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)G.__webglFramebuffer[ve][Pe]=i.createFramebuffer()}else G.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ve=0;ve<v.mipmaps.length;ve++)G.__webglFramebuffer[ve]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(De)for(let ve=0,Pe=se.length;ve<Pe;ve++){let gt=n.get(se[ve]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ve=0;ve<se.length;ve++){let Pe=se[ve];G.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ve]);let gt=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),Ne=C(Pe.internalFormat,gt,ae,Pe.colorSpace,A.isXRRenderTarget===!0),Ke=lt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,G.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)Ae(G.__webglFramebuffer[ve][Pe],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe);else Ae(G.__webglFramebuffer[ve],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ve=0,Pe=se.length;ve<Pe;ve++){let gt=se[ve],ae=n.get(gt);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),it(i.TEXTURE_2D,gt),Ae(G.__webglFramebuffer,A,gt,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),g(gt)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ee.__webglTexture),it(ve,v),v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)Ae(G.__webglFramebuffer[Pe],A,v,i.COLOR_ATTACHMENT0,ve,Pe);else Ae(G.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,ve,0);g(v)&&d(ve),t.unbindTexture()}A.depthBuffer&&Oe(A)}function ce(A){let v=A.textures;for(let G=0,ee=v.length;G<ee;G++){let se=v[G];if(g(se)){let Q=R(A),De=n.get(se).__webglTexture;t.bindTexture(Q,De),d(Q),t.unbindTexture()}}}let qe=[],U=[];function Bt(A){if(A.samples>0){if(ct(A)===!1){let v=A.textures,G=A.width,ee=A.height,se=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(A),ve=v.length>1;if(ve)for(let Pe=0;Pe<v.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<v.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let gt=n.get(v[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,se,i.NEAREST),c===!0&&(qe.length=0,U.length=0,qe.push(i.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(qe.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Pe=0;Pe<v.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let gt=n.get(v[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,gt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function lt(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ve(A){let v=a.render.frame;l.get(A)!==v&&(l.set(A,v),A.update())}function Pt(A,v){let G=A.colorSpace,ee=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==yi&&G!==wi&&(xt.getTransfer(G)===Ct?(ee!==Gn||se!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=j,this.setTexture2D=ne,this.setTexture2DArray=J,this.setTexture3D=ue,this.setTextureCube=Y,this.rebindTextures=Ye,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ct}function D0(i,e){function t(n,s=wi){let r,a=xt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.BYTE;if(n===tc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Gn)return i.RGBA;if(n===rc)return i.LUMINANCE;if(n===ac)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===lc)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Dr||n===Ur||n===Fr||n===Nr)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===Ao||n===To||n===Co||n===Ro||n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Do||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===Fo||n===No||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var U0={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),d=this._getHandJoint(h,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let l=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=l.position.distanceTo(f.position),m=.02,_=.005;h.inputState.pinching&&p>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new as;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new En,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:F0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,f=null,p=null,m=null,_=null,M=new Pc,g=t.getContextAttributes(),d=null,R=null,C=[],T=[],L=new tt,P=null,D=new mn;D.viewport=new Xt;let V=new mn;V.viewport=new Xt;let E=[D,V],b=new Za,N=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=C[$];return fe===void 0&&(fe=new kr,C[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=C[$];return fe===void 0&&(fe=new kr,C[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=C[$];return fe===void 0&&(fe=new kr,C[$]=fe),fe.getHandSpace()};function W($){let fe=T.indexOf($.inputSource);if(fe===-1)return;let Ae=C[fe];Ae!==void 0&&(Ae.update($.inputSource,$.frame,h||a),Ae.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ne);for(let $=0;$<C.length;$++){let fe=T[$];fe!==null&&(T[$]=null,C[$].disconnect(fe))}N=null,j=null,M.reset(),e.setRenderTarget(d),m=null,p=null,f=null,s=null,R=null,Rt.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ne),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new In(m.framebufferWidth,m.framebufferHeight,{format:Gn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,Ae=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?ss:ts,Ae=g.stencil?fs:Gi);let Re={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(Re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),R=new In(p.textureWidth,p.textureHeight,{format:Gn,type:Un,depthTexture:new Er(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ne($){for(let fe=0;fe<$.removed.length;fe++){let Ae=$.removed[fe],xe=T.indexOf(Ae);xe>=0&&(T[xe]=null,C[xe].disconnect(Ae))}for(let fe=0;fe<$.added.length;fe++){let Ae=$.added[fe],xe=T.indexOf(Ae);if(xe===-1){for(let Oe=0;Oe<C.length;Oe++)if(Oe>=T.length){T.push(Ae),xe=Oe;break}else if(T[Oe]===null){T[Oe]=Ae,xe=Oe;break}if(xe===-1)break}let Re=C[xe];Re&&Re.connect(Ae)}}let J=new F,ue=new F;function Y($,fe,Ae){J.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Ae.matrixWorld);let xe=J.distanceTo(ue),Re=fe.projectionMatrix.elements,Oe=Ae.projectionMatrix.elements,Ye=Re[14]/(Re[10]-1),vt=Re[14]/(Re[10]+1),ce=(Re[9]+1)/Re[5],qe=(Re[9]-1)/Re[5],U=(Re[8]-1)/Re[0],Bt=(Oe[8]+1)/Oe[0],lt=Ye*U,ct=Ye*Bt,Ve=xe/(-U+Bt),Pt=Ve*-U;if(fe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pt),$.translateZ(Ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let me=Ye+Ve,A=vt+Ve,v=lt-Pt,G=ct+(xe-Pt),ee=ce*vt/A*me,se=qe*vt/A*me;$.projectionMatrix.makePerspective(v,G,ee,se,me,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _e($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let fe=$.near,Ae=$.far;M.texture!==null&&(M.depthNear>0&&(fe=M.depthNear),M.depthFar>0&&(Ae=M.depthFar)),b.near=V.near=D.near=fe,b.far=V.far=D.far=Ae,(N!==b.near||j!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,j=b.far),D.layers.mask=$.layers.mask|2,V.layers.mask=$.layers.mask|4,b.layers.mask=D.layers.mask|V.layers.mask;let xe=$.parent,Re=b.cameras;_e(b,xe);for(let Oe=0;Oe<Re.length;Oe++)_e(Re[Oe],xe);Re.length===2?Y(b,D,V):b.projectionMatrix.copy(D.projectionMatrix),Ie($,b,xe)};function Ie($,fe,Ae){Ae===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(Ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ra*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let ke=null;function it($,fe){if(l=fe.getViewerPose(h||a),_=fe,l!==null){let Ae=l.views;m!==null&&(e.setRenderTargetFramebuffer(R,m.framebuffer),e.setRenderTarget(R));let xe=!1;Ae.length!==b.cameras.length&&(b.cameras.length=0,xe=!0);for(let Oe=0;Oe<Ae.length;Oe++){let Ye=Ae[Oe],vt=null;if(m!==null)vt=m.getViewport(Ye);else{let qe=f.getViewSubImage(p,Ye);vt=qe.viewport,Oe===0&&(e.setRenderTargetTextures(R,qe.colorTexture,p.ignoreDepthValues?void 0:qe.depthStencilTexture),e.setRenderTarget(R))}let ce=E[Oe];ce===void 0&&(ce=new mn,ce.layers.enable(Oe),ce.viewport=new Xt,E[Oe]=ce),ce.matrix.fromArray(Ye.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ye.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(vt.x,vt.y,vt.width,vt.height),Oe===0&&(b.matrix.copy(ce.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xe===!0&&b.cameras.push(ce)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Oe=f.getDepthInformation(Ae[0]);Oe&&Oe.isValid&&Oe.texture&&M.init(e,Oe,s.renderState)}}for(let Ae=0;Ae<C.length;Ae++){let xe=T[Ae],Re=C[Ae];xe!==null&&Re!==void 0&&Re.update(xe,fe,h||a)}ke&&ke($,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}let Rt=new lf;Rt.setAnimationLoop(it),this.setAnimationLoop=function($){ke=$},this.dispose=function(){}}},gs=new ai,B0=new Wt;function O0(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,dc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,R,C,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),l(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&m(g,d,T)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,R,C):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===ln&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===ln&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let R=e.get(d),C=R.envMap,T=R.envMapRotation;C&&(g.envMap.value=C,gs.copy(T),gs.x*=-1,gs.y*=-1,gs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),g.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(gs)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,R,C){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*R,g.scale.value=C*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,R){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let R=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,C){let T=C.program;n.uniformBlockBinding(R,T)}function h(R,C){let T=s[R.id];T===void 0&&(_(R),T=l(R),s[R.id]=T,R.addEventListener("dispose",g));let L=C.program;n.updateUBOMapping(R,L);let P=e.render.frame;r[R.id]!==P&&(p(R),r[R.id]=P)}function l(R){let C=f();R.__bindingPointIndex=C;let T=i.createBuffer(),L=R.__size,P=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,T),T}function f(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let C=s[R.id],T=R.uniforms,L=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let P=0,D=T.length;P<D;P++){let V=Array.isArray(T[P])?T[P]:[T[P]];for(let E=0,b=V.length;E<b;E++){let N=V[E];if(m(N,P,E,L)===!0){let j=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],Z=0;for(let ne=0;ne<W.length;ne++){let J=W[ne],ue=M(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,j+Z,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,Z),Z+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,C,T,L){let P=R.value,D=C+"_"+T;if(L[D]===void 0)return typeof P=="number"||typeof P=="boolean"?L[D]=P:L[D]=P.clone(),!0;{let V=L[D];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return L[D]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function _(R){let C=R.uniforms,T=0,L=16;for(let D=0,V=C.length;D<V;D++){let E=Array.isArray(C[D])?C[D]:[C[D]];for(let b=0,N=E.length;b<N;b++){let j=E[b],W=Array.isArray(j.value)?j.value:[j.value];for(let Z=0,ne=W.length;Z<ne;Z++){let J=W[Z],ue=M(J),Y=T%L,_e=Y%ue.boundary,Ie=Y+_e;T+=_e,Ie!==0&&L-Ie<ue.storage&&(T+=L-Ie),j.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=ue.storage}}}let P=T%L;return P>0&&(T+=L-P),R.__size=T,R.__cache={},this}function M(R){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function g(R){let C=R.target;C.removeEventListener("dispose",g);let T=a.indexOf(C.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function d(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:h,dispose:d}}var Go=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),M=new Int32Array(4),g=null,d=null,R=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Zn,this.toneMappingExposure=1;let T=this,L=!1,P=0,D=0,V=null,E=-1,b=null,N=new Xt,j=new Xt,W=null,Z=new Mt(0),ne=0,J=t.width,ue=t.height,Y=1,_e=null,Ie=null,ke=new Xt(0,0,J,ue),it=new Xt(0,0,J,ue),Rt=!1,$=new wr,fe=!1,Ae=!1,xe=new Wt,Re=new Wt,Oe=new F,Ye=new Xt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function qe(){return V===null?Y:1}let U=n;function Bt(y,z){return t.getContext(y,z)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let z="webgl2";if(U=Bt(z,y),U===null)throw Bt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let lt,ct,Ve,Pt,me,A,v,G,ee,se,Q,De,ve,Pe,gt,ae,Ne,Ke,Qe,Ue,et,rt,wt,B;function ye(){lt=new ng(U),lt.init(),rt=new D0(U,lt),ct=new Jm(U,lt,e,rt),Ve=new I0(U,lt),ct.reverseDepthBuffer&&p&&Ve.buffers.depth.setReversed(!0),Pt=new rg(U),me=new x0,A=new L0(U,lt,Ve,me,ct,rt,Pt),v=new Qm(T),G=new tg(T),ee=new fd(U),wt=new Zm(U,ee),se=new ig(U,ee,Pt,wt),Q=new og(U,se,ee,Pt),Qe=new ag(U,ct,A),ae=new $m(me),De=new _0(T,v,G,lt,ct,wt,ae),ve=new O0(T,me),Pe=new y0,gt=new A0(lt),Ke=new Ym(T,v,G,Ve,Q,m,c),Ne=new R0(T,Q,ct),B=new z0(U,Pt,ct,Ve),Ue=new Km(U,lt,Pt),et=new sg(U,lt,Pt),Pt.programs=De.programs,T.capabilities=ct,T.extensions=lt,T.properties=me,T.renderLists=Pe,T.shadowMap=Ne,T.state=Ve,T.info=Pt}ye();let K=new Ic(T,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(y){y!==void 0&&(Y=y,this.setSize(J,ue,!1))},this.getSize=function(y){return y.set(J,ue)},this.setSize=function(y,z,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=y,ue=z,t.width=Math.floor(y*Y),t.height=Math.floor(z*Y),X===!0&&(t.style.width=y+"px",t.style.height=z+"px"),this.setViewport(0,0,y,z)},this.getDrawingBufferSize=function(y){return y.set(J*Y,ue*Y).floor()},this.setDrawingBufferSize=function(y,z,X){J=y,ue=z,Y=X,t.width=Math.floor(y*X),t.height=Math.floor(z*X),this.setViewport(0,0,y,z)},this.getCurrentViewport=function(y){return y.copy(N)},this.getViewport=function(y){return y.copy(ke)},this.setViewport=function(y,z,X,q){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,z,X,q),Ve.viewport(N.copy(ke).multiplyScalar(Y).round())},this.getScissor=function(y){return y.copy(it)},this.setScissor=function(y,z,X,q){y.isVector4?it.set(y.x,y.y,y.z,y.w):it.set(y,z,X,q),Ve.scissor(j.copy(it).multiplyScalar(Y).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(y){Ve.setScissorTest(Rt=y)},this.setOpaqueSort=function(y){_e=y},this.setTransparentSort=function(y){Ie=y},this.getClearColor=function(y){return y.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(y=!0,z=!0,X=!0){let q=0;if(y){let O=!1;if(V!==null){let oe=V.texture.format;O=oe===ho||oe===co||oe===lo}if(O){let oe=V.texture.type,de=oe===Un||oe===Gi||oe===Xs||oe===fs||oe===ao||oe===oo,Te=Ke.getClearColor(),Fe=Ke.getClearAlpha(),Je=Te.r,$e=Te.g,We=Te.b;de?(_[0]=Je,_[1]=$e,_[2]=We,_[3]=Fe,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=Je,M[1]=$e,M[2]=We,M[3]=Fe,U.clearBufferiv(U.COLOR,0,M))}else q|=U.COLOR_BUFFER_BIT}z&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ke.dispose(),Pe.dispose(),gt.dispose(),me.dispose(),v.dispose(),G.dispose(),Q.dispose(),wt.dispose(),B.dispose(),De.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ei),K.removeEventListener("sessionend",Js),Sn.stop()};function ie(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let y=Pt.autoReset,z=Ne.enabled,X=Ne.autoUpdate,q=Ne.needsUpdate,O=Ne.type;ye(),Pt.autoReset=y,Ne.enabled=z,Ne.autoUpdate=X,Ne.needsUpdate=q,Ne.type=O}function be(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function st(y){let z=y.target;z.removeEventListener("dispose",st),Ot(z)}function Ot(y){Ft(y),me.remove(y)}function Ft(y){let z=me.get(y).programs;z!==void 0&&(z.forEach(function(X){De.releaseProgram(X)}),y.isShaderMaterial&&De.releaseShaderCache(y))}this.renderBufferDirect=function(y,z,X,q,O,oe){z===null&&(z=vt);let de=O.isMesh&&O.matrixWorld.determinant()<0,Te=Jn(y,z,X,q,O);Ve.setMaterial(q,de);let Fe=X.index,Je=1;if(q.wireframe===!0){if(Fe=se.getWireframeAttribute(X),Fe===void 0)return;Je=2}let $e=X.drawRange,We=X.attributes.position,mt=$e.start*Je,_t=($e.start+$e.count)*Je;oe!==null&&(mt=Math.max(mt,oe.start*Je),_t=Math.min(_t,(oe.start+oe.count)*Je)),Fe!==null?(mt=Math.max(mt,0),_t=Math.min(_t,Fe.count)):We!=null&&(mt=Math.max(mt,0),_t=Math.min(_t,We.count));let kt=_t-mt;if(kt<0||kt===1/0)return;wt.setup(O,q,Te,X,Fe);let Et,ut=Ue;if(Fe!==null&&(Et=ee.get(Fe),ut=et,ut.setIndex(Et)),O.isMesh)q.wireframe===!0?(Ve.setLineWidth(q.wireframeLinewidth*qe()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(O.isLine){let He=q.linewidth;He===void 0&&(He=1),Ve.setLineWidth(He*qe()),O.isLineSegments?ut.setMode(U.LINES):O.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else O.isPoints?ut.setMode(U.POINTS):O.isSprite&&ut.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let He=O._multiDrawStarts,Vt=O._multiDrawCounts,yt=O._multiDrawCount,sn=Fe?ee.get(Fe).bytesPerElement:1,$n=me.get(q).currentProgram.getUniforms();for(let rn=0;rn<yt;rn++)$n.setValue(U,"_gl_DrawID",rn),ut.render(He[rn]/sn,Vt[rn])}else if(O.isInstancedMesh)ut.renderInstances(mt,kt,O.count);else if(X.isInstancedBufferGeometry){let He=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Vt=Math.min(X.instanceCount,He);ut.renderInstances(mt,kt,Vt)}else ut.render(mt,kt)};function je(y,z,X){y.transparent===!0&&y.side===Hn&&y.forceSinglePass===!1?(y.side=ln,y.needsUpdate=!0,en(y,z,X),y.side=vi,y.needsUpdate=!0,en(y,z,X),y.side=Hn):en(y,z,X)}this.compile=function(y,z,X=null){X===null&&(X=y),d=gt.get(X),d.init(z),C.push(d),X.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),y!==X&&y.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let q=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let de=0;de<oe.length;de++){let Te=oe[de];je(Te,X,O),q.add(Te)}else je(oe,X,O),q.add(oe)}),C.pop(),d=null,q},this.compileAsync=function(y,z,X=null){let q=this.compile(y,z,X);return new Promise(O=>{function oe(){if(q.forEach(function(de){me.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){O(y);return}setTimeout(oe,10)}lt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let An=null;function Fn(y){An&&An(y)}function Ei(){Sn.stop()}function Js(){Sn.start()}let Sn=new lf;Sn.setAnimationLoop(Fn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(y){An=y,K.setAnimationLoop(y),y===null?Sn.stop():Sn.start()},K.addEventListener("sessionstart",Ei),K.addEventListener("sessionend",Js),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,z,V),d=gt.get(y,C.length),d.init(z),C.push(d),Re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(Re),Ae=this.localClippingEnabled,fe=ae.init(this.clippingPlanes,Ae),g=Pe.get(y,R.length),g.init(),R.push(g),K.enabled===!0&&K.isPresenting===!0){let oe=T.xr.getDepthSensingMesh();oe!==null&&vs(oe,z,-1/0,T.sortObjects)}vs(y,z,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(_e,Ie),ce=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ce&&Ke.addToRenderList(g,y),this.info.render.frame++,fe===!0&&ae.beginShadows();let X=d.state.shadowsArray;Ne.render(X,y,z),fe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,O=g.transmissive;if(d.setupLights(),z.isArrayCamera){let oe=z.cameras;if(O.length>0)for(let de=0,Te=oe.length;de<Te;de++){let Fe=oe[de];Vr(q,O,y,Fe)}ce&&Ke.render(y);for(let de=0,Te=oe.length;de<Te;de++){let Fe=oe[de];$s(g,y,Fe,Fe.viewport)}}else O.length>0&&Vr(q,O,y,z),ce&&Ke.render(y),$s(g,y,z);V!==null&&(A.updateMultisampleRenderTarget(V),A.updateRenderTargetMipmap(V)),y.isScene===!0&&y.onAfterRender(T,y,z),wt.resetDefaultState(),E=-1,b=null,C.pop(),C.length>0?(d=C[C.length-1],fe===!0&&ae.setGlobalState(T.clippingPlanes,d.state.camera)):d=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function vs(y,z,X,q){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||$.intersectsSprite(y)){q&&Ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Re);let de=Q.update(y),Te=y.material;Te.visible&&g.push(y,de,Te,X,Ye.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||$.intersectsObject(y))){let de=Q.update(y),Te=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ye.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ye.copy(de.boundingSphere.center)),Ye.applyMatrix4(y.matrixWorld).applyMatrix4(Re)),Array.isArray(Te)){let Fe=de.groups;for(let Je=0,$e=Fe.length;Je<$e;Je++){let We=Fe[Je],mt=Te[We.materialIndex];mt&&mt.visible&&g.push(y,de,mt,X,Ye.z,We)}}else Te.visible&&g.push(y,de,Te,X,Ye.z,null)}}let oe=y.children;for(let de=0,Te=oe.length;de<Te;de++)vs(oe[de],z,X,q)}function $s(y,z,X,q){let O=y.opaque,oe=y.transmissive,de=y.transparent;d.setupLightsView(X),fe===!0&&ae.setGlobalState(T.clippingPlanes,X),q&&Ve.viewport(N.copy(q)),O.length>0&&ys(O,z,X),oe.length>0&&ys(oe,z,X),de.length>0&&ys(de,z,X),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Vr(y,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?bi:Un,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let oe=d.state.transmissionRenderTarget[q.id],de=q.viewport||N;oe.setSize(de.z,de.w);let Te=T.getRenderTarget();T.setRenderTarget(oe),T.getClearColor(Z),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),ce&&Ke.render(X);let Fe=T.toneMapping;T.toneMapping=Zn;let Je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),fe===!0&&ae.setGlobalState(T.clippingPlanes,q),ys(y,X,q),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let We=0,mt=z.length;We<mt;We++){let _t=z[We],kt=_t.object,Et=_t.geometry,ut=_t.material,He=_t.group;if(ut.side===Hn&&kt.layers.test(q.layers)){let Vt=ut.side;ut.side=ln,ut.needsUpdate=!0,Hr(kt,X,q,Et,ut,He),ut.side=Vt,ut.needsUpdate=!0,$e=!0}}$e===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}T.setRenderTarget(Te),T.setClearColor(Z,ne),Je!==void 0&&(q.viewport=Je),T.toneMapping=Fe}function ys(y,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let O=0,oe=y.length;O<oe;O++){let de=y[O],Te=de.object,Fe=de.geometry,Je=q===null?de.material:q,$e=de.group;Te.layers.test(X.layers)&&Hr(Te,z,X,Fe,Je,$e)}}function Hr(y,z,X,q,O,oe){y.onBeforeRender(T,z,X,q,O,oe),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(T,z,X,q,y,oe),O.transparent===!0&&O.side===Hn&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,T.renderBufferDirect(X,z,q,O,y,oe),O.side=vi,O.needsUpdate=!0,T.renderBufferDirect(X,z,q,O,y,oe),O.side=Hn):T.renderBufferDirect(X,z,q,O,y,oe),y.onAfterRender(T,z,X,q,O,oe)}function en(y,z,X){z.isScene!==!0&&(z=vt);let q=me.get(y),O=d.state.lights,oe=d.state.shadowsArray,de=O.state.version,Te=De.getParameters(y,O.state,oe,z,X),Fe=De.getProgramCacheKey(Te),Je=q.programs;q.environment=y.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(y.isMeshStandardMaterial?G:v).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,Je===void 0&&(y.addEventListener("dispose",st),Je=new Map,q.programs=Je);let $e=Je.get(Fe);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===de)return Nn(y,Te),$e}else Te.uniforms=De.getUniforms(y),y.onBeforeCompile(Te,T),$e=De.acquireProgram(Te,Fe),Je.set(Fe,$e),q.uniforms=Te.uniforms;let We=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(We.clippingPlanes=ae.uniform),Nn(y,Te),q.needsLights=Xo(y),q.lightsStateVersion=de,q.needsLights&&(We.ambientLightColor.value=O.state.ambient,We.lightProbe.value=O.state.probe,We.directionalLights.value=O.state.directional,We.directionalLightShadows.value=O.state.directionalShadow,We.spotLights.value=O.state.spot,We.spotLightShadows.value=O.state.spotShadow,We.rectAreaLights.value=O.state.rectArea,We.ltc_1.value=O.state.rectAreaLTC1,We.ltc_2.value=O.state.rectAreaLTC2,We.pointLights.value=O.state.point,We.pointLightShadows.value=O.state.pointShadow,We.hemisphereLights.value=O.state.hemi,We.directionalShadowMap.value=O.state.directionalShadowMap,We.directionalShadowMatrix.value=O.state.directionalShadowMatrix,We.spotShadowMap.value=O.state.spotShadowMap,We.spotLightMatrix.value=O.state.spotLightMatrix,We.spotLightMap.value=O.state.spotLightMap,We.pointShadowMap.value=O.state.pointShadowMap,We.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=$e,q.uniformsList=null,$e}function cn(y){if(y.uniformsList===null){let z=y.currentProgram.getUniforms();y.uniformsList=Zs.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function Nn(y,z){let X=me.get(y);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Jn(y,z,X,q,O){z.isScene!==!0&&(z=vt),A.resetTextureUnits();let oe=z.fog,de=q.isMeshStandardMaterial?z.environment:null,Te=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:yi,Fe=(q.isMeshStandardMaterial?G:v).get(q.envMap||de),Je=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!X.morphAttributes.position,mt=!!X.morphAttributes.normal,_t=!!X.morphAttributes.color,kt=Zn;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(kt=T.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=Et!==void 0?Et.length:0,He=me.get(q),Vt=d.state.lights;if(fe===!0&&(Ae===!0||y!==b)){let Zt=y===b&&q.id===E;ae.setState(q,y,Zt)}let yt=!1;q.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Vt.state.version||He.outputColorSpace!==Te||O.isBatchedMesh&&He.batching===!1||!O.isBatchedMesh&&He.batching===!0||O.isBatchedMesh&&He.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&He.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&He.instancing===!1||!O.isInstancedMesh&&He.instancing===!0||O.isSkinnedMesh&&He.skinning===!1||!O.isSkinnedMesh&&He.skinning===!0||O.isInstancedMesh&&He.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&He.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&He.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&He.instancingMorph===!1&&O.morphTexture!==null||He.envMap!==Fe||q.fog===!0&&He.fog!==oe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==Je||He.vertexTangents!==$e||He.morphTargets!==We||He.morphNormals!==mt||He.morphColors!==_t||He.toneMapping!==kt||He.morphTargetsCount!==ut)&&(yt=!0):(yt=!0,He.__version=q.version);let sn=He.currentProgram;yt===!0&&(sn=en(q,z,O));let $n=!1,rn=!1,Qn=!1,It=sn.getUniforms(),xn=He.uniforms;if(Ve.useProgram(sn.program)&&($n=!0,rn=!0,Qn=!0),q.id!==E&&(E=q.id,rn=!0),$n||b!==y){Ve.buffers.depth.getReversed()?(xe.copy(y.projectionMatrix),Du(xe),Uu(xe),It.setValue(U,"projectionMatrix",xe)):It.setValue(U,"projectionMatrix",y.projectionMatrix),It.setValue(U,"viewMatrix",y.matrixWorldInverse);let $t=It.map.cameraPosition;$t!==void 0&&$t.setValue(U,Oe.setFromMatrixPosition(y.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),b!==y&&(b=y,rn=!0,Qn=!0)}if(O.isSkinnedMesh){It.setOptional(U,O,"bindMatrix"),It.setOptional(U,O,"bindMatrixInverse");let Zt=O.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(U,"boneTexture",Zt.boneTexture,A))}O.isBatchedMesh&&(It.setOptional(U,O,"batchingTexture"),It.setValue(U,"batchingTexture",O._matricesTexture,A),It.setOptional(U,O,"batchingIdTexture"),It.setValue(U,"batchingIdTexture",O._indirectTexture,A),It.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&It.setValue(U,"batchingColorTexture",O._colorsTexture,A));let an=X.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Qe.update(O,X,sn),(rn||He.receiveShadow!==O.receiveShadow)&&(He.receiveShadow=O.receiveShadow,It.setValue(U,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=Fe,xn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),rn&&(It.setValue(U,"toneMappingExposure",T.toneMappingExposure),He.needsLights&&Xi(xn,Qn),oe&&q.fog===!0&&ve.refreshFogUniforms(xn,oe),ve.refreshMaterialUniforms(xn,q,Y,ue,d.state.transmissionRenderTarget[y.id]),Zs.upload(U,cn(He),xn,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zs.upload(U,cn(He),xn,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(U,"center",O.center),It.setValue(U,"modelViewMatrix",O.modelViewMatrix),It.setValue(U,"normalMatrix",O.normalMatrix),It.setValue(U,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Zt=q.uniformsGroups;for(let $t=0,Ai=Zt.length;$t<Ai;$t++){let jn=Zt[$t];B.update(jn,sn),B.bind(jn,sn)}}return sn}function Xi(y,z){y.ambientLightColor.needsUpdate=z,y.lightProbe.needsUpdate=z,y.directionalLights.needsUpdate=z,y.directionalLightShadows.needsUpdate=z,y.pointLights.needsUpdate=z,y.pointLightShadows.needsUpdate=z,y.spotLights.needsUpdate=z,y.spotLightShadows.needsUpdate=z,y.rectAreaLights.needsUpdate=z,y.hemisphereLights.needsUpdate=z}function Xo(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(y,z,X){me.get(y.texture).__webglTexture=z,me.get(y.depthTexture).__webglTexture=X;let q=me.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,z){let X=me.get(y);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(y,z=0,X=0){V=y,P=z,D=X;let q=!0,O=null,oe=!1,de=!1;if(y){let Fe=me.get(y);if(Fe.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Fe.__webglFramebuffer===void 0)A.setupRenderTarget(y);else if(Fe.__hasExternalTextures)A.rebindTextures(y,me.get(y.texture).__webglTexture,me.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let We=y.depthTexture;if(Fe.__boundDepthTexture!==We){if(We!==null&&me.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(y)}}let Je=y.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(de=!0);let $e=me.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray($e[z])?O=$e[z][X]:O=$e[z],oe=!0):y.samples>0&&A.useMultisampledRTT(y)===!1?O=me.get(y).__webglMultisampledFramebuffer:Array.isArray($e)?O=$e[X]:O=$e,N.copy(y.viewport),j.copy(y.scissor),W=y.scissorTest}else N.copy(ke).multiplyScalar(Y).floor(),j.copy(it).multiplyScalar(Y).floor(),W=Rt;if(Ve.bindFramebuffer(U.FRAMEBUFFER,O)&&q&&Ve.drawBuffers(y,O),Ve.viewport(N),Ve.scissor(j),Ve.setScissorTest(W),oe){let Fe=me.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Fe.__webglTexture,X)}else if(de){let Fe=me.get(y.texture),Je=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.__webglTexture,X||0,Je)}E=-1},this.readRenderTargetPixels=function(y,z,X,q,O,oe,de){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(Te=Te[de]),Te){Ve.bindFramebuffer(U.FRAMEBUFFER,Te);try{let Fe=y.texture,Je=Fe.format,$e=Fe.type;if(!ct.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=y.width-q&&X>=0&&X<=y.height-O&&U.readPixels(z,X,q,O,rt.convert(Je),rt.convert($e),oe)}finally{let Fe=V!==null?me.get(V).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(y,z,X,q,O,oe,de){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=me.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(Te=Te[de]),Te){let Fe=y.texture,Je=Fe.format,$e=Fe.type;if(!ct.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=y.width-q&&X>=0&&X<=y.height-O){Ve.bindFramebuffer(U.FRAMEBUFFER,Te);let We=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(z,X,q,O,rt.convert(Je),rt.convert($e),0);let mt=V!==null?me.get(V).__webglFramebuffer:null;Ve.bindFramebuffer(U.FRAMEBUFFER,mt);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lu(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(We),U.deleteSync(_t),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,z=null,X=0){y.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1]);let q=Math.pow(2,-X),O=Math.floor(y.image.width*q),oe=Math.floor(y.image.height*q),de=z!==null?z.x:0,Te=z!==null?z.y:0;A.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,de,Te,O,oe),Ve.unbindTexture()};let Ms=U.createFramebuffer(),Ss=U.createFramebuffer();this.copyTextureToTexture=function(y,z,X=null,q=null,O=0,oe=null){y.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],z=arguments[2],oe=arguments[3]||0,X=null),oe===null&&(O!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=O,O=0):oe=0);let de,Te,Fe,Je,$e,We,mt,_t,kt,Et=y.isCompressedTexture?y.mipmaps[oe]:y.image;if(X!==null)de=X.max.x-X.min.x,Te=X.max.y-X.min.y,Fe=X.isBox3?X.max.z-X.min.z:1,Je=X.min.x,$e=X.min.y,We=X.isBox3?X.min.z:0;else{let an=Math.pow(2,-O);de=Math.floor(Et.width*an),Te=Math.floor(Et.height*an),y.isDataArrayTexture?Fe=Et.depth:y.isData3DTexture?Fe=Math.floor(Et.depth*an):Fe=1,Je=0,$e=0,We=0}q!==null?(mt=q.x,_t=q.y,kt=q.z):(mt=0,_t=0,kt=0);let ut=rt.convert(z.format),He=rt.convert(z.type),Vt;z.isData3DTexture?(A.setTexture3D(z,0),Vt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Vt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let yt=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),$n=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),Qn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let It=y.isDataArrayTexture||y.isData3DTexture,xn=z.isDataArrayTexture||z.isData3DTexture;if(y.isDepthTexture){let an=me.get(y),Zt=me.get(z),$t=me.get(an.__renderTarget),Ai=me.get(Zt.__renderTarget);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,$t.__webglFramebuffer),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let jn=0;jn<Fe;jn++)It&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(y).__webglTexture,O,We+jn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(z).__webglTexture,oe,kt+jn)),U.blitFramebuffer(Je,$e,de,Te,mt,_t,de,Te,U.DEPTH_BUFFER_BIT,U.NEAREST);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(O!==0||y.isRenderTargetTexture||me.has(y)){let an=me.get(y),Zt=me.get(z);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,Ms),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ss);for(let $t=0;$t<Fe;$t++)It?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,O,We+$t):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,O),xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,oe,kt+$t):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zt.__webglTexture,oe),O!==0?U.blitFramebuffer(Je,$e,de,Te,mt,_t,de,Te,U.COLOR_BUFFER_BIT,U.NEAREST):xn?U.copyTexSubImage3D(Vt,oe,mt,_t,kt+$t,Je,$e,de,Te):U.copyTexSubImage2D(Vt,oe,mt,_t,Je,$e,de,Te);Ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xn?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Vt,oe,mt,_t,kt,de,Te,Fe,ut,He,Et.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,oe,mt,_t,kt,de,Te,Fe,ut,Et.data):U.texSubImage3D(Vt,oe,mt,_t,kt,de,Te,Fe,ut,He,Et):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,mt,_t,de,Te,ut,He,Et.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,mt,_t,Et.width,Et.height,ut,Et.data):U.texSubImage2D(U.TEXTURE_2D,oe,mt,_t,de,Te,ut,He,Et);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$n),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qn),oe===0&&z.generateMipmaps&&U.generateMipmap(Vt),Ve.unbindTexture()},this.copyTextureToTexture3D=function(y,z,X=null,q=null,O=0){return y.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,y=arguments[2],z=arguments[3],O=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,z,X,q,O)},this.initRenderTarget=function(y){me.get(y).__webglFramebuffer===void 0&&A.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?A.setTextureCube(y,0):y.isData3DTexture?A.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?A.setTexture2DArray(y,0):A.setTexture2D(y,0),Ve.unbindTexture()},this.resetState=function(){P=0,D=0,V=null,Ve.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Wi={k:3,haus:[-11,9],orte:[{n:"Ochtrup",x:0,z:-0,k:37},{n:"Gronau",x:-34.17,z:-1.33,k:29},{n:"Epe",x:-31.3,z:8.34,k:10},{n:"Rheine",x:51.35,z:-23.69,k:19},{n:"Mesum",x:61.38,z:-16.35,k:1},{n:"Elte",x:70.18,z:-15.01,k:1},{n:"Wettringen",x:26.39,z:-.67,k:13},{n:"Neuenkirchen",x:36.83,z:-11.01,k:9},{n:"St. Arnold",x:40.1,z:-4.67,k:1},{n:"Heek",x:-18.62,z:30.02,k:9},{n:"Borghorst",x:45.63,z:27.02,k:9},{n:"Burgsteinfurt",x:30.28,z:19.35,k:7},{n:"Metelen",x:4.91,z:21.02,k:8},{n:"Bad Bentheim",x:-6.34,z:-31.69,k:6},{n:"Sch\xFCttorf",x:6.75,z:-38.03,k:2},{n:"Emsdetten",x:70.59,z:11.68,k:7},{n:"Ahaus",x:-37.03,z:44.04,k:6},{n:"Nordhorn",x:-24.76,z:-75.73,k:5},{n:"Stadtlohn",x:-55.86,z:71.72,k:4},{n:"Greven",x:87.36,z:38.7,k:2},{n:"Neuenhaus",x:-45.42,z:-97.41,k:2},{n:"Nordwalde",x:60.15,z:41.7,k:3},{n:"Lingen",x:27.42,z:-105.08,k:1},{n:"Velen",x:-41.12,z:105.08,k:1},{n:"Billerbeck",x:21.28,z:76.73,k:1},{n:"Havixbeck",x:46.65,z:77.06,k:1},{n:"Vreden",x:-73.86,z:57.71,k:1},{n:"Altenberge",x:56.88,z:54.38,k:1},{n:"Horstmar",x:23.73,z:42.7,k:1},{n:"Legden",x:-18.21,z:58.38,k:1},{n:"M\xFCnster",x:89.41,z:82.07,k:0}],lichter:[[31.5,-14,2,1],[4.63,-.38,1,1],[-55.9,71.7,3,1],[37,-6.5,2,1],[52.93,-21.2,0,0],[-55.09,71.72,1,1],[42.5,-2.5,3,0],[35.8,-13.71,1,1],[-39.97,43.99,1,1],[45.6,27,3,1],[-36.91,44.98,1,1],[25.13,1.62,1,1],[25.86,-104.74,1,1],[3.63,.74,1,1],[47.14,-24.56,0,0],[88.32,40.06,0,0],[-2.23,1.74,1,1],[-33.46,-2.78,1,1],[73.37,12.21,1,1],[38.26,-13.67,1,1],[49.07,-26.06,0,0],[-41.59,103.81,0,0],[25.48,-.26,1,1],[-.87,-2.63,1,1],[-.11,-2.68,0,0],[30.22,19.41,1,1],[23.02,76.72,0,0],[-45.54,-96.24,1,1],[27.57,-2.61,1,1],[44.74,28.27,1,1],[45.96,24.36,0,0],[32.21,21.39,1,1],[59.62,43.5,0,0],[-25.06,-77.72,0,0],[5.16,148.72,0,0],[-6.63,-30.85,0,0],[-36.02,46.13,0,0],[42.51,26.17,1,1],[46.9,75.21,0,0],[-53.51,71.03,0,0],[87.63,38.19,0,0],[-16.58,28.55,1,1],[26.24,-3.34,1,1],[73.38,12.81,0,0],[-37.31,42.53,0,0],[72.69,11.2,1,1],[-45.63,-98.98,0,0],[2.37,22.06,0,0],[-31.97,6.83,0,0],[51.72,-26.51,1,1],[-73.48,59.24,0,0],[-35.56,2.72,0,0],[55.87,53.32,0,0],[68.64,10.93,0,0],[-56.36,69.58,0,0],[-27.55,-75.36,0,0],[7.64,-38.28,0,0],[60.08,-15.31,0,0],[-1.91,.91,0,0],[-19.49,31.21,1,1],[52.82,-26.45,1,1],[52.4,-20.03,0,0],[-2.6,1.4,2,1],[.78,2.34,0,0],[-37.91,-4.59,1,1],[-32.43,3.54,1,1],[70.21,-14.74,1,1],[-34.89,-.93,0,0],[3.07,-2.17,0,0],[-33.12,2.48,0,0],[29.48,16.99,0,0],[2.47,1.55,1,1],[-30.18,9.44,0,0],[-39.5,-4.5,2,1],[29.86,17.2,0,0],[-38.59,45.31,0,0],[-32.94,6.64,1,1],[-30.49,9.33,0,0],[5.2,3,2,1],[-.13,1.76,1,1],[-3.99,2.91,0,0],[-31.8,-5.99,0,0],[39.29,-9.96,0,0],[-16,28.35,0,0],[-29.99,.77,0,0],[5.09,19.93,1,1],[24.94,.55,0,0],[-28.94,-1.83,1,1],[-7.54,-30.6,0,0],[49.93,-27.21,0,0],[5.05,-3.34,1,1],[52.79,-23.53,1,1],[52.67,-22.75,0,0],[-2.5,.34,0,0],[-35.6,.22,0,0],[-.2,2.14,0,0],[-21.02,28.22,1,1],[31.91,21.45,0,0],[54.22,-22.6,0,0],[-34.44,-.35,1,1],[48.35,28.24,1,1],[-35.24,42.85,1,1],[68.38,10.72,0,0],[73.43,11.85,0,0],[-35.55,-1.59,0,0],[-4.48,-3.92,0,0],[6.35,19.68,1,1],[6.31,-38.35,0,0],[60.88,41.2,0,0],[2.59,22.7,0,0],[34,-9.7,0,0],[-5.25,3.37,1,1],[7.79,20.42,0,0],[-29.68,-3.43,0,0],[48.62,-21.5,0,0],[22.43,41.25,0,0],[59.36,41.19,0,0],[3.83,3.38,0,0],[51.83,-21.64,0,0],[2.08,3.65,0,0],[4.59,.05,0,0],[2.53,.18,0,0],[-2.61,-3.24,1,1],[-16.64,28.07,0,0],[3.08,18.9,0,0],[27.13,-3.04,0,0],[-35.8,.79,0,0],[-21.83,29.86,0,0],[26.99,.77,0,0],[-25.01,-76.93,0,0],[-30.66,-.17,0,0],[-33.25,-5.96,0,0],[26.35,-2.53,1,1],[43.41,25.51,0,0],[-6.07,-30.53,0,0],[39.81,-12.45,0,0],[36.49,-8.4,1,1],[54.8,-24.45,0,0],[51.41,-24.98,0,0],[48.98,-23.08,0,0],[67.9,10.82,0,0],[47.6,-23.26,0,0],[-23.25,-73.91,0,0],[-26.55,-77.61,0,0],[-19.1,31.38,0,0],[-38.19,.91,0,0],[-5.49,-2.6,0,0],[43.07,25.68,0,0],[25.5,-2.2,2,1],[-6.3,-31.7,2,1],[113.85,97.25,1,1],[-37.87,143.24,0,0],[4.2,-6.2,2,0],[5.28,-3.45,0,0],[-3.83,-1.99,0,0],[.47,.36,0,0],[4.36,19.2,1,1],[-39.06,-3.87,0,0],[-33.8,-4.04,1,1],[-30.99,8.95,1,1],[-31.35,7.45,1,1],[-30.89,10.5,1,1],[-30.27,7.47,1,1],[-37.11,-2.97,0,0],[31,19.94,1,1],[-17.38,30.83,0,0],[-34.17,-5.24,1,1],[-7.81,-33.76,0,0],[-30.99,-4.41,0,0],[-16.76,57.07,1,1],[35.97,-13.61,0,0],[33.34,19.54,0,0],[1.41,-.53,0,0],[-1.18,-5.08,0,0],[-3.35,.82,0,0],[-18.24,30.07,0,0],[28.11,-2.47,0,0],[-37.36,-2.49,0,0],[-36.83,-3.08,0,0],[-4.16,-31.44,0,0],[-35.5,-5.18,0,0],[44.65,27.97,1,1],[51.94,-20.6,0,0],[-30.33,8.4,0,0],[-32.99,5.94,0,0],[4.77,22.9,0,0],[-30.81,-5.41,0,0],[-.63,.75,0,0],[52.83,-25.6,0,0],[-31.75,-3.08,0,0],[-3.78,.44,0,0],[50.76,-21.63,0,0],[23.57,-.25,0,0],[-4.11,1.96,0,0],[23.13,.06,0,0],[-2.9,3.5,0,0],[25.77,-3.17,0,0],[-.25,-.4,0,0],[-37.72,-4.25,0,0],[47.21,28.92,0,0],[2.54,-2.98,0,0]],team:[{n:"Ranger",a:"entwurf",p:"",i:31},{n:"Anno",a:"entwurf",p:"",i:76},{n:"Hanne",a:"entwurf",p:"",i:66},{n:"Bruno",a:"entwurf",p:"",i:19},{n:"Joost",a:"entwurf",p:"",i:65},{n:"Maserio",a:"entwurf",p:"",i:99},{n:"Sparro",a:"entwurf",p:"",i:96},{n:"Tresa",a:"entwurf",p:"",i:122},{n:"Calora",a:"entwurf",p:"",i:71},{n:"Zargo",a:"entwurf",p:"",i:106},{n:"Kronko",a:"entwurf",p:"",i:166},{n:"Pago",a:"entwurf",p:"",i:49},{n:"Pinello",a:"entwurf",p:"",i:87},{n:"Skye",a:"entwurf",p:"",i:162},{n:"Flora",a:"entwurf",p:"",i:160},{n:"Storm",a:"entwurf",p:"",i:90},{n:"Artus",a:"entwurf",p:"",i:101},{n:"Phoenix",a:"entwurf",p:"",i:111},{n:"Geppetto",a:"entwurf",p:"",i:158},{n:"Thor",a:"entwurf",p:"",i:132},{n:"Willow",a:"entwurf",p:"",i:181},{n:"Nemo",a:"entwurf",p:"",i:175},{n:"Woody",a:"entwurf",p:"",i:159},{n:"Bob",a:"entwurf",p:"",i:180},{n:"Rocky",a:"entwurf",p:"",i:169},{n:"Jade",a:"entwurf",p:"",i:100},{n:"Rosa",a:"entwurf",p:"",i:136},{n:"Atlas",a:"entwurf",p:"",i:42},{n:"Florence",a:"entwurf",p:"",i:161},{n:"Perla",a:"entwurf",p:"",i:28},{n:"Ernst",a:"kunde",p:"Engelshove",i:3},{n:"Wilma",a:"entwurf",p:"",i:22},{n:"Yoda",a:"haus",p:"",i:-1,x:-6.77,z:11.06},{n:"Themis",a:"entwurf",p:"",i:13},{n:"Galen",a:"entwurf",p:"",i:156},{n:"Portia",a:"entwurf",p:"",i:130},{n:"Titan",a:"kunde",p:"Schophuis",i:0},{n:"Birdie",a:"kunde",p:"Golfclub Euregio",i:149},{n:"Atticus",a:"entwurf",p:"",i:13},{n:"Pomona",a:"kunde",p:"Genussmanufaktur",i:152},{n:"Ivory",a:"entwurf",p:"",i:37},{n:"Solon",a:"entwurf",p:"",i:164},{n:"Balsam",a:"entwurf",p:"",i:25},{n:"Ubuntu",a:"entwurf",p:"",i:16},{n:"Murano",a:"entwurf",p:"",i:17},{n:"Pippi",a:"bald",p:"Kinder\xE4rzte",i:9},{n:"Cleo",a:"entwurf",p:"",i:8},{n:"Martin",a:"entwurf",p:"",i:11},{n:"Merkur",a:"entwurf",p:"",i:10},{n:"Domus",a:"entwurf",p:"",i:18},{n:"Bella",a:"entwurf",p:"",i:45},{n:"Molly",a:"entwurf",p:"",i:29},{n:"Eden",a:"entwurf",p:"",i:41},{n:"Campana",a:"kunde",p:"Kirchengemeinde",i:148},{n:"Lumen",a:"haus",p:"leonossendorf.de",i:-1,x:-6.12,z:13.95},{n:"Askel",a:"haus",p:"leonossendorf.de",i:-1,x:-8.94,z:12.89},{n:"Psyche",a:"haus",p:"leonossendorf.de",i:-1,x:-10.83,z:15.6},{n:"Chiron",a:"haus",p:"leonossendorf.de",i:-1,x:-11.89,z:13.23},{n:"D\xE4dalus",a:"haus",p:"leonossendorf.de",i:-1,x:-15.62,z:14.15},{n:"Cicero",a:"haus",p:"leonossendorf.de",i:-1,x:-14.5,z:11.95},{n:"Margherita",a:"entwurf",p:"",i:150},{n:"Crema",a:"kunde",p:"Caf\xE9 nyd",i:62},{n:"Kanel",a:"kunde",p:"Caf\xE9 nyd",i:62},{n:"Zapfino",a:"kunde",p:"Schophuis",i:0},{n:"Hexa",a:"haus",p:"",i:-1,x:-18.25,z:10.3},{n:"Pesto",a:"kunde",p:"M\u2019Oregano",i:78},{n:"Tomahawk",a:"kunde",p:"Villa Langenberg",i:73},{n:"Saturn",a:"entwurf",p:"",i:5},{n:"Hygieia",a:"haus",p:"leonossendorf.de",i:-1,x:-15.78,z:9.55},{n:"Panakeia",a:"haus",p:"leonossendorf.de",i:-1,x:-17.49,z:5.84},{n:"Avicenna",a:"haus",p:"leonossendorf.de",i:-1,x:-15.23,z:6.94},{n:"Vesalius",a:"haus",p:"leonossendorf.de",i:-1,x:-13.69,z:2.85},{n:"Salus",a:"haus",p:"leonossendorf.de",i:-1,x:-13.06,z:5.11},{n:"Procyon",a:"haus",p:"leonossendorf.de",i:-1,x:-8.64,z:2.75},{n:"Casper",a:"entwurf",p:"",i:12},{n:"Aurora",a:"entwurf",p:"",i:27},{n:"Angelo",a:"entwurf",p:"",i:60},{n:"Marmo",a:"bald",p:"Krumme",i:2},{n:"Onyx",a:"bald",p:"Krumme",i:2},{n:"Basalt",a:"bald",p:"Krumme",i:2},{n:"Granit",a:"bald",p:"Krumme",i:2},{n:"Radix",a:"haus",p:"f\xFCr Papa",i:-1,x:-10.11,z:4.77},{n:"Dentin",a:"bald",p:"Zahnarzt",i:6},{n:"Filo",a:"kunde",p:"Engelshove",i:3},{n:"Scintilla",a:"kunde",p:"Engelshove",i:3},{n:"Orion",a:"haus",p:"",i:-1,x:-4.69,z:5.57},{n:"Sirius",a:"haus",p:"",i:-1,x:-7.5,z:6.05},{n:"Nova",a:"haus",p:"",i:-1,x:-3.69,z:9.99},{n:"Sherlock",a:"haus",p:"",i:-1,x:-6.22,z:8.45},{n:"Clara",a:"entwurf",p:"",i:1},{n:"Hildegard",a:"entwurf",p:"",i:64}],kunden:{engelshove:3,schophuis:0,kirche:148,golf:149,genuss:152,nyd:62,moregano:78,villa:73,kinder:9,krumme:2,zahn:6},ochtrup:[1,13,16,23,24,58,62,63,68,71,78,79,80,90,93,95,105,111,117,119,120,121,122,146,152,153,154,155,172,173,174]};var Kn={takt:1.125,ende:382.5,schlaege:[130.5,288],abspann:[344.25,379.125],m:{k_fuerdich:[2.25,7.125],k_anfang:[7.875,13.875],k_entwuerfe:[14.625,20.625],k_mail:[21.375,26.25],k_still:[27,31.875],k_falk:[32.625,38.625],k_los:[39.375,44.25],k_dreizehn:[45,49.875],k_tueren:[50.625,56.625],k_rad:[57.375,63.375],k_unangenehm:[64.125,69],k_euro:[69.75,75.75],k_wieder:[76.5,80.25],k_liste:[81,87],k_ernst:[87.75,92.625],k_tisch:[93.375,99.375],k_ehrlich:[100.125,106.125],k_neu:[106.875,111.75],k_neun:[112.5,119.625],k_warten:[120.375,125.25],k_acht:[126,129.75],k_ja:[130.5,138.75],k_online:[139.5,145.5],k_empfiehlt:[146.25,152.25],k_schophuis:[153,161.25],k_kunden:[162,169.125],k_vater:[169.875,175.875],k_urteile:[176.625,183.75],k_recht:[184.5,192.75],k_weit:[193.5,198.375],k_galerie:[199.125,211.5],k_villa:[211.5,224.25],k_zahlen:[225,235.5],k_team:[236.25,242.25],k_kuemmert:[243,249],k_namen:[249.75,255.75],k_flug:[256.5,265.5],k_bayreuth:[265.5,271.5],k_faeden:[272.25,278.25],k_ganze:[280.125,286.575],k_dein:[288,296.25],k_laeufts:[297,300.75],k_bald:[301.5,307.5],k_weiter1:[308.25,313.125],k_weiter2:[313.875,318.75],k_weiter3:[319.5,325.5],k_stolz:[326.25,332.25],k_frohe:[333,343.5]},schirme:[["s1","17. Oktober","Deine erste Demo"],["s2","29. Oktober","Erster Entwurf f\xFCr Engelshove"],["s3","22. November","engelshove.de"],["s4","","Golfclub Euregio"],["s5","18. Dezember","Schophuis"],["s6","23. Dezember","Villa Langenberg"]],px:40};(function(){let i=document.documentElement,e=new URLSearchParams(location.search),t=document.querySelector(".fl-buehne"),n=t&&t.querySelector("canvas"),s=document.querySelector(".fl-weg");if(!n||!i.classList.contains("fl-3d"))return;let r=Kn.takt,a=Kn.ende,o=Kn.schlaege[0],c=Kn.schlaege[1],h=Kn.m,l=u=>u*r,f=1e6,p=u=>h[u][0],m=(u,x=0,w=1)=>Math.min(w,Math.max(x,u)),_=(u,x,w)=>{let S=m((w-u)/(x-u));return S*S*(3-2*S)},M=(u,x,w)=>u+(x-u)*w,g=(u,x)=>{if(u<=x[0][0])return x[0][1];for(let w=1;w<x.length;w++)if(u<=x[w][0]){let S=x[w-1],I=x[w];return S[1]+(I[1]-S[1])*(u-S[0])/(I[0]-S[0]||1e-9)}return x[x.length-1][1]},d=(u,x)=>g(u/r,x),R=(u,x)=>.8*Math.sin(u*.045+1.3)*Math.cos(x*.038)+.45*Math.sin(u*.11-x*.07)+.2*Math.sin(x*.19+u*.05),C="float hoehe(vec2 q) { return .8 * sin(q.x * .045 + 1.3) * cos(q.y * .038) + .45 * sin(q.x * .11 - q.y * .07) + .2 * sin(q.y * .19 + q.x * .05); }",T=20261224,L=()=>{T|=0,T=T+1831565813|0;let u=Math.imul(T^T>>>15,1|T);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},P=(u,x,w)=>new F(u,R(u,w)+x,w),D;try{D=new Go({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{i.classList.remove("fl-3d");return}D.toneMapping=Zn,D.outputColorSpace=yi,D.setClearColor(0,1),D.autoClear=!0;let V=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<700||innerWidth<700,E=window.devicePixelRatio||1,b=(function(){let u=parseFloat(e.get("dichte"));if(u>0)return[u];let x=(V?[1.5,1.25,1]:[Math.min(E,2),1.5,1.25,1]).filter((w,S,I)=>w<=E+.01&&I.indexOf(w)===S);return x.length||x.push(E),V&&x.push(.85),x})(),N=D.extensions.has("EXT_color_buffer_half_float")||D.extensions.has("EXT_color_buffer_float"),j=(function(){try{let u=D.getContext(),x=u.getExtension("WEBGL_debug_renderer_info");return x?String(u.getParameter(x.UNMASKED_RENDERER_WEBGL)):""}catch{return""}})(),W=new Gs,Z=new mn(60,1,.1,2400),ne={blending:Pr,transparent:!0,depthTest:!1,depthWrite:!1,side:Hn},J={value:0},ue={value:0},Y={value:800},_e={value:800},Ie={value:0},ke={value:0},it=[1,.6,.24],Rt=[.3,.58,1],$=[1,.88,.72],fe=[.55,.74,1],Ae=[1.5,.98,.5],xe=[.62,.86,1.3],Re=Wi.haus[0],Oe=Wi.haus[1],Ye=new tt(-.774,.634).normalize(),vt=new tt(Ye.y,-Ye.x),ce=(u,x,w)=>P(Re+Ye.x*u+vt.x*x,w,Oe+Ye.y*u+vt.y*x),qe=Wi.lichter.map(u=>({x:u[0],z:u[1],art:u[2],e:u[3],haus:null,team:[],tPunkt:f,tBau:f,tHell:f,fest:!1})),U=Wi.kunden,Bt=u=>qe[U[u]];Object.keys(U).forEach(u=>{Bt(u).fest=!0,Bt(u).kunde=u});let lt=Bt("engelshove").x,ct=Bt("engelshove").z,Ve=new tt(-1,.35).normalize(),Pt=new tt(Ve.y,-Ve.x),me=(u,x,w)=>P(lt+Ve.x*u+Pt.x*x,w,ct+Ve.y*u+Pt.y*x),A=ce(.84,.62,0);A.y=R(Re,Oe)+.8;let v=(u,x,w)=>{let S=new Ar(u.map(H=>new F(H[0],0,H[1])),!1,"centripetal"),I=S.getSpacedPoints(Math.ceil(S.getLength()/x));return I.forEach(H=>{H.y=R(H.x,H.z)+(w||.1)}),I};function G(u){let x=new Float32Array(u.length);for(let w=1;w<u.length;w++)x[w]=x[w-1]+u[w].distanceTo(u[w-1]);return{p:u,d:x,L:x[x.length-1]}}function ee(u,x,w){let S=u.d,I=0,H=S.length-1;if(x<=0)return w.copy(u.p[0]);if(x>=u.L)return w.copy(u.p[H]);for(;H-I>1;){let k=I+H>>1;S[k]<=x?I=k:H=k}return w.lerpVectors(u.p[I],u.p[H],(x-S[I])/(S[H]-S[I]))}let se=new F,Q=new F,De=new F,ve=new F,Pe=me(1.55,0,0),gt=[[ce(1,0,0).x,ce(1,0,0).z],[ce(1.9,.9,0).x,ce(1.9,.9,0).z],[ce(1.2,2.5,0).x,ce(1.2,2.5,0).z],[ce(-1.6,3,0).x,ce(-1.6,3,0).z],[ce(-5,1.4,0).x,ce(-5,1.4,0).z],[ce(-8.7,-.8,0).x,ce(-8.7,-.8,0).z],[-3.6,.2],[-1.2,-2.4],[2.6,-4],[6.2,-2.6],[8.6,.4],[12.5,1.2],[18,-.6],[25,-4.2],[31.5,-6.5],[Pe.x-1.6,Pe.z+.2],[Pe.x,Pe.z]],ae=G(v(gt,.3,.1)),Ne=(u,x)=>{let w=0,S=1e9;for(let I=0;I<ae.p.length;I++){let H=ae.p[I],k=(H.x-u)*(H.x-u)+(H.z-x)*(H.z-x);k<S&&(S=k,w=I)}return ae.d[w]},Ke=Ne(-3.6,.2)-.8,Qe=Ne(8.6,.4)+1.6,Ue=13,et=[];for(let u=0;u<Ue;u++)et.push(M(Ke,Qe,u/(Ue-1)));let rt=[[35,0],[40,et[0]-.6],[51,et[6]+.5],[52.3,et[7]-.35],[53.7,et[7]-.3],[54.7,et[8]-.35],[56.1,et[8]-.3],[62,et[10]+.4],[67.5,et[12]+.8],[70,Qe+5],[83.4,ae.L]],wt=u=>d(u,rt),B=u=>{let x=l(35),w=l(83.4);for(let S=0;S<30;S++){let I=(x+w)/2;wt(I)<u?x=I:w=I}return x},ye=Wi.ochtrup.filter(u=>!qe[u].fest),K=ye.filter(u=>qe[u].e),ie=ye.filter(u=>!qe[u].e),we=K.splice(0,3),be=[ce(-7.14,-3.9,0),ce(-8.81,-6.63,0),ce(-5.15,-8.56,0)];we.forEach((u,x)=>{let w=qe[u];w.x=be[x].x,w.z=be[x].z,w.fest=!0,w.tPunkt=l(15.2+x*1.4),w.tBau=l(15.6+x*1.4),w.typ=x===1?"wohn":"klein",w.sc=1.05+.08*x,w.malen=!0,w.blick=[ce(7.5,-5,0).x,ce(7.5,-5,0).z]});let st=qe.map((u,x)=>x).filter(u=>qe[u].e&&qe[u].art===1&&!qe[u].fest&&ye.indexOf(u)<0).sort((u,x)=>Math.hypot(qe[u].x,qe[u].z)-Math.hypot(qe[x].x,qe[x].z)),Ot=K.concat(st).slice(0,Ue);{let u=new F,x=new F;Ot.forEach((w,S)=>{let I=qe[w],H=et[S],k=S%2?1:-1;ee(ae,H,u),ee(ae,H+.6,x),x.sub(u).normalize(),I.x=u.x-x.z*k*1.12,I.z=u.z+x.x*k*1.12,I.fest=!0,I.tour=S,I.malen=!0,I.tPunkt=B(H-7),I.tBau=B(H-4.6),I.typ=S%3===1?"wohn":"klein",I.sc=.74+.16*L(),I.blick=[u.x,u.z]})}qe.forEach(u=>{if(u.fest)return;let x=Math.hypot(u.x-Re,u.z-Oe);x<9.5&&(u.x=Re+(u.x-Re)/x*9.8,u.z=Oe+(u.z-Oe)/x*9.8);for(let w=0;w<6;w++){let S=!1;for(let I=0;I<ae.p.length;I+=3){let H=ae.p[I],k=u.x-H.x,te=u.z-H.z,le=Math.hypot(k,te);le<1.5&&(u.x+=k/(le||1)*(1.6-le)+.01,u.z+=te/(le||1)*(1.6-le),S=!0)}if(!S)break}});for(let u=0;u<4;u++)qe.forEach((x,w)=>{x.fest||qe.forEach((S,I)=>{if(w===I)return;let H=x.x-S.x,k=x.z-S.z,te=Math.hypot(H,k);if(te<1.5){let le=te>.001?1:0,re=le?H/te:L()-.5,ge=le?k/te:L()-.5;x.x+=re*(1.55-te)*(S.fest?1:.5),x.z+=ge*(1.55-te)*(S.fest?1:.5)}})});let Ft=[];Wi.team.forEach(u=>{u.i>=0?qe[u.i].team.push(u.n):Ft.push(u)}),Ft.forEach((x,w)=>{let S=w<8,I=S?8:Ft.length-8,H=S?w:w-8,k=M(-1.95,1.95,I>1?H/(I-1):.5)+(S?0:.06),te=S?4.2:6.3;x.pos=ce(-Math.cos(k)*te,Math.sin(k)*te*1.08,0),x.tBau=l(210.3+5.2*(w/Ft.length))});let je=Ft.find(u=>u.n==="Radix");if(je){let u=Ft[An()],x=je.pos;je.pos=u.pos,u.pos=x,je.tBau=l(152.3)}function An(){return 7}let Fn={schophuis:[128,132,134.2],kirche:[104,144.4,145.6],golf:[118,147.2,148.1],genuss:[34,146.6,147.5],nyd:[36,147.6,148.6],moregano:[38,148.2,149.1],villa:[120,148.8,149.7],engelshove:[72.4,f,f]},Ei={schophuis:["halle",1.15],kirche:["kirche",1.1],golf:["golf",1],genuss:["gross",.95],nyd:["wohn",1],moregano:["gross",.9],villa:["villa",1.2],kinder:["gross",1],krumme:["gross",1.05],zahn:["wohn",1.05]},Js=["kinder","krumme","zahn"];Object.keys(Fn).forEach(u=>{let x=Bt(u),w=Fn[u];x.tPunkt=l(w[0]),x.tBau=w[1]<f?l(w[1]):f,x.tHell=w[2]<f?l(w[2]):f,Ei[u]&&(x.typ=Ei[u][0],x.sc=Ei[u][1],x.malen=!0)}),Js.forEach((u,x)=>{let w=Bt(u);w.tPunkt=l(150+12*x),w.tBau=l(190+2.5*x),w.tHell=l(270.2+x),w.typ=Ei[u][0],w.sc=Ei[u][1],w.malen=!0,w.bald=!0});{let u=qe.filter(w=>w.tPunkt===f).map(w=>({l:w,d:Math.hypot(w.x,w.z)+14*L()})).sort((w,S)=>w.d-S.d);u.forEach((w,S)=>{let I=S/u.length,H=w.l;H.tPunkt=w.d<12?l(30.6+9*L()):l(M(44,196,Math.pow(I,.85))+3*L())});let x=qe.filter(w=>w.e&&w.tBau===f&&!w.kunde).map(w=>({l:w,d:Math.hypot(w.x,w.z)+20*L()})).sort((w,S)=>w.d-S.d);x.forEach((w,S)=>{let I=w.l,H=L();I.tBau=l(M(86,197,S/x.length)),I.tPunkt=Math.min(I.tPunkt,I.tBau-4),I.typ=H<.55?"klein":H<.85?"wohn":"gross",I.sc=.8+.22*L(),I.malen=!0})}let Sn=p("k_zahlen"),vs=u=>m((u+62)/126);qe.forEach(u=>{u.tW1=Sn+.9+2.4*Math.pow(vs(u.x),.9)+.1*L(),u.tW2=u.e?Sn+3.9+1.8*vs(u.x)+.08*L():f});let $s=["villa","golf","nyd","genuss","moregano","kirche","schophuis","engelshove"];$s.forEach((u,x)=>{Bt(u).tW3=Sn+6.2+x*.24});let Vr=[qe.map(u=>u.tW1).sort((u,x)=>u-x),qe.filter(u=>u.e).map(u=>u.tW2).sort((u,x)=>u-x),$s.map(u=>Bt(u).tW3)],ys=(u,x)=>{let w=Vr[u],S=0;for(;S<w.length&&w[S]<=x;)S++;return S},Hr=u=>Math.max(u/2.6,9);qe.forEach(u=>{if(!u.team.length)return;let x=Math.hypot(u.x,u.z),w=Math.hypot(u.x-Re,u.z-Oe),S=w+2;u.bayreuth=u.x>100&&u.z>80,u.tFaden=x<9.5?l(216.2+4.6*L()):u.bayreuth?l(233.6):l(222.2+9.5*m(w/80)+1.2*L()),u.tDa=u.tFaden+S/(u.bayreuth?27:Hr(S)),!u.malen&&!u.kunde&&u.tBau===f&&(u.typ="huette",u.sc=1.25,u.malen=!0,u.tBau=u.tDa-.8,u.ohneEntwurf=!0)}),Ft.forEach(u=>{u.tFaden=u.tBau+.5,u.tDa=u.tFaden+.7});let en={A:[],B:[],T:[],P:[]},cn={pos:[],r:[],hh:[],z:[],f:[],k:[]},Nn={xz:[],r:[],z:[],f:[]};function Jn(u,x,w,S){cn.pos.push(u.c[0],u.c[1],u.c[2]),cn.r.push(u.rx*u.b,0,u.rz*u.b),cn.hh.push(u.h),cn.z.push(x[0],x[1],x[2],x[3]),cn.f.push(w[0],w[1],w[2]),cn.k.push(L()),S>0&&(Nn.xz.push(u.c[0]+u.fx*.9,u.c[2]+u.fz*.9),Nn.r.push(S),Nn.z.push(x[0],x[1],x[2],x[3]),Nn.f.push(w[0]*.34,w[1]*.34,w[2]*.34))}function Xi(u){let x=Math.cos(u.w),w=Math.sin(u.w),S=w,I=-x,H=u.sc,k=R(u.x,u.z)+.06,te=(he,Le,pe)=>[u.x+S*he*H+x*pe*H,k+Le*H,u.z+I*he*H+w*pe*H],le=[],re=[],ge=[],Ee=[],Xe=[],Ce=(he,Le,pe,dt,Nt,yn,bt)=>he.push([te(Le,pe,dt),te(Nt,yn,bt)]),Lt=(he,Le,pe,dt,Nt,yn)=>{let bt=[[he,Le],[he,dt],[pe,dt],[pe,Le]];for(let ft=0;ft<4&&!(ft===3&&yn);ft++){let Ge=bt[ft],at=bt[(ft+1)%4];Ce(Ee,Ge[0],Ge[1],Nt,at[0],at[1],Nt)}},Dt=(he,Le,pe,dt,Nt)=>{Lt(he-pe,Le-dt,he+pe,Le+dt,Nt),Xe.push({c:te(he,Le,Nt+.02),b:pe*H,h:dt*H,rx:S,rz:I,fx:x,fz:w})};function Ze(he,Le,pe,dt,Nt,yn){let bt=dt-he/2,ft=dt+he/2,Ge=Nt-Le/2,at=Nt+Le/2;if(Ce(le,bt,0,Ge,ft,0,Ge),Ce(le,ft,0,Ge,ft,0,at),Ce(le,ft,0,at,bt,0,at),Ce(le,bt,0,at,bt,0,Ge),Ce(re,bt,0,Ge,bt,pe,Ge),Ce(re,ft,0,Ge,ft,pe,Ge),Ce(re,ft,0,at,ft,pe,at),Ce(re,bt,0,at,bt,pe,at),Ce(ge,bt,pe,Ge,bt,pe,at),Ce(ge,ft,pe,Ge,ft,pe,at),yn){let Ht=pe+yn;Ce(ge,bt,pe,Ge,dt,Ht,Ge),Ce(ge,dt,Ht,Ge,ft,pe,Ge),Ce(ge,bt,pe,at,dt,Ht,at),Ce(ge,dt,Ht,at,ft,pe,at),Ce(ge,dt,Ht,Ge,dt,Ht,at)}else Ce(ge,bt,pe,Ge,ft,pe,Ge),Ce(ge,bt,pe,at,ft,pe,at);return{x0:bt,x1:ft,z0:Ge,z1:at,h:pe,ox:dt}}function Tt(he,Le,pe,dt,Nt){let yn=dt+(Le?1:0),bt=(he.x1-he.x0)/yn,ft=he.h/pe,Ge=Math.min(bt*.5,.34),at=Math.min(ft*.42,.3);for(let Ht=0;Ht<pe;Ht++)for(let fn=0;fn<yn;fn++){let Ki=he.x0+bt*(fn+.5),dl=ft*(Ht+.52);if(Le&&Ht===0&&fn===(Nt||0)){Lt(Ki-Ge*.42,0,Ki+Ge*.42,ft*.72,he.z1,!0);continue}Dt(Ki,dl,Ge/2,at/2,he.z1)}}let Be=u.typ;if(Be==="klein")Tt(Ze(1.2,.95,.6,0,0,.42),!0,1,1);else if(Be==="huette")Tt(Ze(.62,.5,.36,0,0,.26),!1,1,1);else if(Be==="wohn")Tt(Ze(1.4,1,.62,0,0,.46),!0,1,2),Ze(.66,.7,.42,1.03,-.1,0);else if(Be==="gross")Tt(Ze(1.9,1.05,.84,0,0,.42),!0,2,3),Tt(Ze(.8,.8,.46,1.35,-.08,0),!1,1,1);else if(Be==="leon"){let he=Ze(2.4,1.6,1.25,0,0,.8);Dt(-.62,.74,.27,.29,he.z1),Dt(.62,.74,.27,.29,he.z1),Lt(-.2,0,.2,.88,he.z1,!0);let Le=.52,pe=.78,dt=-.38,Nt=-.12,yn=ft=>2.05-ft/1.2*.8,bt=2.26;[[Le,dt],[pe,dt],[pe,Nt],[Le,Nt]].forEach((ft,Ge,at)=>{let Ht=at[(Ge+1)%4];Ce(ge,ft[0],yn(ft[0]),ft[1],ft[0],bt,ft[1]),Ce(ge,ft[0],bt,ft[1],Ht[0],bt,Ht[1])})}else if(Be==="gewerbe"){let he=Ze(4.4,1.7,1.5,0,0,0);Tt(he,!0,2,4,2),Ce(ge,he.x0+.25,1.66,he.z0+.25,he.x1-.25,1.66,he.z0+.25),Ce(ge,he.x0+.25,1.66,he.z1-.25,he.x1-.25,1.66,he.z1-.25),Ce(ge,he.x0+.25,1.66,he.z0+.25,he.x0+.25,1.66,he.z1-.25),Ce(ge,he.x1-.25,1.66,he.z0+.25,he.x1-.25,1.66,he.z1-.25);let Le=Ze(2.1,1.5,1,3.3,-.08,.34);Lt(Le.ox-.62,0,Le.ox+.62,.78,Le.z1,!0)}else if(Be==="halle"){let he=Ze(2.6,1.6,.95,0,0,.72);Tt(he,!0,1,3,1);for(let Le=1;Le<4;Le++){let pe=M(he.z0,he.z1,Le/4);Ce(Ee,he.x0,.95,pe,0,1.67,pe),Ce(Ee,0,1.67,pe,he.x1,.95,pe)}Ze(1,.9,.55,-1.85,-.2,0)}else if(Be==="kirche"){let he=Ze(1.3,2.6,1,0,-.2,.72),Le=Ze(.74,.74,2.2,0,1.47,0);[[Le.x0,Le.z0],[Le.x1,Le.z0],[Le.x1,Le.z1],[Le.x0,Le.z1]].forEach(pe=>Ce(ge,pe[0],2.2,pe[1],0,3.45,1.47)),Ce(Ee,0,3.45,1.47,0,3.86,1.47),Ce(Ee,-.13,3.7,1.47,.13,3.7,1.47),Lt(-.14,0,.14,.62,Le.z1,!0),Dt(0,1.5,.11,.2,Le.z1),[-.78,0,.78].forEach(pe=>{Ce(Ee,he.x1,.34,pe-.1,he.x1,.8,pe-.1),Ce(Ee,he.x1,.34,pe+.1,he.x1,.8,pe+.1),Ce(Ee,he.x1,.8,pe-.1,he.x1,.8,pe+.1)}),Dt(-.38,.56,.11,.2,he.z1),Dt(.38,.56,.11,.2,he.z1)}else if(Be==="golf")Tt(Ze(1.7,1,.6,0,0,.4),!0,1,3,1),Ce(Ee,1.75,0,.5,1.75,1.7,.5),Ce(Ee,1.75,1.7,.5,2.3,1.52,.5),Ce(Ee,2.3,1.52,.5,1.75,1.34,.5);else if(Be==="villa"){let he=Ze(2.6,1.15,.82,0,0,0);Tt(he,!1,2,4);let Le=.52,pe=.82+.34;Ce(ge,he.x0+Le,pe,0,he.x1-Le,pe,0),[[he.x0,he.z0,he.x0+Le],[he.x0,he.z1,he.x0+Le],[he.x1,he.z0,he.x1-Le],[he.x1,he.z1,he.x1-Le]].forEach(Nt=>Ce(ge,Nt[0],.82,Nt[1],Nt[2],pe,0));let dt=Ze(.6,.3,.58,0,.72,.18);Lt(-.13,0,.13,.44,dt.z1,!0),Tt(Ze(.95,.9,.44,1.76,-.1,0),!1,1,2)}let At=le.concat(re,ge,Ee),on=At.length,vn=Ee.length;return At.forEach((he,Le)=>{en.A.push(he[0][0],he[0][1],he[0][2]),en.B.push(he[1][0],he[1][1],he[1][2]),en.T.push(u.tBau+Le/on*u.dauer),en.P.push((Le>=on-vn?.7:1)*(u.staerke||1),u.tHell==null?f:u.tHell,u.tWelle==null?f:u.tWelle,u.tAus==null?f:u.tAus)}),Xe}let Xo=Math.atan2(Ye.y,Ye.x),Ms=Xi({x:Re,z:Oe,w:Xo,sc:1,typ:"leon",tBau:-20,dauer:1,staerke:1.15,tHell:-10}),Ss=new F().fromArray(Ms[0].c),y=new F().fromArray(Ms[1].c),z=new F().addVectors(Ss,y).multiplyScalar(.5);Jn(Ms[0],[-10,f,f,f],[Ae[0]*1.25,Ae[1]*1.25,Ae[2]*1.25],3.2),Jn(Ms[1],[l(30.2),f,f,f],[Ae[0]*1.05,Ae[1]*1.12,Ae[2]*1.3],3);let X=Math.atan2(Ve.y,Ve.x);{let u=Xi({x:lt,z:ct,w:X,sc:1.3,typ:"klein",tBau:l(78.7),dauer:2.9,staerke:.95,tAus:l(95)});Jn(u[0],[l(85.2),l(89.6),f,f],Ae,2.4);let x=Xi({x:lt,z:ct,w:X,sc:1,typ:"gewerbe",tBau:l(95.8),dauer:3.9,staerke:1.1,tHell:o,tWelle:Bt("engelshove").tW2});[5,6,1,2,7,0,3,8,4].forEach((S,I)=>{let H=I<2?l(101)+I*.375:l(103)+(I-2)*.375,k=I>=5?l(105.6)+(I-5)*.28:l(107.6)+I*.72;Jn(x[S],[H,k,o+I%3*.04,f],[Ae[0]*1.15,Ae[1]*1.15,Ae[2]*1.15],2.6/1.7)})}let q=u=>P(u.x,0,u.z);qe.forEach(u=>{if(!u.malen)return;let x=!!u.kunde&&!u.bald,w=u.blick?Math.atan2(u.blick[1]-u.z,u.blick[0]-u.x):u.kunde?Math.atan2(Oe+30-u.z,Re-u.x)+(L()-.5)*.5:L()*6.283,S=Xi({x:u.x,z:u.z,w,sc:u.sc,typ:u.typ,tBau:u.tBau,dauer:x?2.2:1.7,staerke:x||u.bald?1.05:.9,tHell:u.tHell,tWelle:u.e?u.tW2:f});u.hoch=(u.typ==="kirche"?3.9:u.typ==="gross"||u.typ==="villa"?1.35:u.typ==="halle"?1.75:u.typ==="golf"?1.8:1.1)*u.sc,S.forEach((I,H)=>{if(x||u.bald)Jn(I,[u.tHell+H*.13,f,f,f],Ae,H<3?2.3*u.sc:0);else if(H===0){let k=u.tour===7?[l(52.55),l(53.75)]:u.tour===8?[l(54.95),l(56.1)]:[f,f];u.team.length&&Jn(I,[u.tDa,f,f,f],xe,1.7),k[0]<f&&Jn(I,[k[0],k[1],f,f],Ae,1.9)}})}),Ft.forEach(u=>{let x=u.pos,w=Xi({x:x.x,z:x.z,w:Math.atan2(x.z-Oe,x.x-Re)+Math.PI,sc:u===je?1.5:1.12,typ:"huette",tBau:u.tBau,dauer:1.1,staerke:.9});Jn(w[0],[u===je?l(153.9):u.tDa,f,f,f],u===je?Ae:xe,1.5)});let O=new tt(-1,.06).normalize(),oe=new tt(O.y,-O.x),de=(function(){let u=[2.4,2.9,3.7,4.2,4.8,7.6],x=[3,3,5,3,3,2],w=[176.2,178.15,180.1,181.3,183,185.2],S=0;return Kn.schirme.map((I,H)=>{H&&(S+=u[H-1]/2+(H===5?2.2:1.05)+u[H]/2);let k=u[H],te=k*.625,le=-23+O.x*S,re=12.6+O.y*S,ge=R(le,re)+.45;return{datei:I[0],datum:I[1],name:I[2],x:le,z:re,w:k,h:te,y0:ge,n:x[H],tAn:l(w[H]),mitte:new F(le,ge+te/2,re),oben:new F(le,ge+te+.06,re)}})})();de.forEach(u=>{let x=(k,te)=>[u.x+O.x*k,te,u.z+O.y*k],w=u.w/2+.05,S=u.y0-.05,I=u.y0+u.h+.05,H=k=>R(u.x+O.x*k,u.z+O.y*k)+.04;[[x(-w,S),x(w,S)],[x(-w,S),x(-w,I)],[x(w,S),x(w,I)],[x(-w,I),x(w,I)],[x(-u.w*.3,S),x(-u.w*.3,H(-u.w*.3))],[x(u.w*.3,S),x(u.w*.3,H(u.w*.3))]].forEach((k,te)=>{en.A.push(k[0][0],k[0][1],k[0][2]),en.B.push(k[1][0],k[1][1],k[1][2]),en.T.push(u.tAn-1.4+te*.16),en.P.push(.8,f,f,f)})});let Te=(function(){let u=new Vi;u.setAttribute("position",new nt(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),u.setIndex([0,1,2,2,1,3]),u.setAttribute("iA",new Jt(new Float32Array(en.A),3)),u.setAttribute("iB",new Jt(new Float32Array(en.B),3)),u.setAttribute("iT",new Jt(new Float32Array(en.T),1)),u.setAttribute("iP",new Jt(new Float32Array(en.P),4)),u.instanceCount=en.T.length;let x=new Ut(Object.assign({uniforms:{uT:ue,uHoehePx:Y,uPuls:Ie,uFlare:ke,uM:{value:new F},uRing:{value:0},uRingS:{value:0},uFern:{value:new tt(46,130)},uFarbe:{value:new F(1,.7,.4)}},vertexShader:`attribute vec3 iA; attribute vec3 iB; attribute float iT; attribute vec4 iP; uniform float uT; uniform float uHoehePx; uniform float uPuls; uniform float uFlare; uniform vec3 uM; uniform float uRing; uniform float uRingS; uniform vec2 uFern; varying float vS; varying float vH;
        void main() { float g = clamp((uT - iT) / .5, 0.0, 1.0); vec3 P = mix(iA, mix(iA, iB, g), position.x);
          vec4 mv = modelViewMatrix * vec4(P, 1.0); vec3 t = normalize((modelViewMatrix * vec4(iB - iA, 0.0)).xyz), n = cross(t, normalize(mv.xyz)); float nl = length(n); n = nl > .0001 ? n / nl : vec3(1.0, 0.0, 0.0);
          float dist = max(abs(mv.z), .05), proEinheit = projectionMatrix[1][1] * uHoehePx * .5 / dist; mv.xyz += n * position.y * max(.02, 1.2 / proEinheit);
          float dM = distance(iA.xz, uM.xz), wx = (dM - uRing) / (5.0 + uRing * .04), welle = exp(-wx * wx) * uRingS;
          float frisch = exp(-max(uT - iT - .5, 0.0) / 2.4), hell = smoothstep(iP.y, iP.y + 1.0, uT), zaehl = uT >= iP.z ? exp(-(uT - iP.z) / .9) : 0.0, weg = 1.0 - smoothstep(iP.w, iP.w + 1.4, uT);
          vS = position.y; vH = iP.x * (mix(.36, 1.0, hell) * (1.0 + uPuls * .1) + 2.3 * (1.0 - g) * step(.001, g) + .75 * frisch * g + welle * 3.0 + zaehl * 2.4 + uFlare * (.5 + hell)) * weg * (1.0 - smoothstep(uFern.x, uFern.y, dist));
          gl_Position = g > 0.0 && weg > .002 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:"uniform vec3 uFarbe; varying float vS; varying float vH; void main() { gl_FragColor = vec4(uFarbe * (exp(-vS * vS * 5.0) * vH), 1.0); }"},ne)),w=new Gt(u,x);return w.frustumCulled=!1,W.add(w),w})(),Fe=(function(){let u=new Vi;u.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),u.setIndex([0,1,2,2,1,3]),u.setAttribute("iPos",new Jt(new Float32Array(cn.pos),3)),u.setAttribute("iR",new Jt(new Float32Array(cn.r),3)),u.setAttribute("iHh",new Jt(new Float32Array(cn.hh),1)),u.setAttribute("iZ",new Jt(new Float32Array(cn.z),4)),u.setAttribute("iF",new Jt(new Float32Array(cn.f),3)),u.setAttribute("iK",new Jt(new Float32Array(cn.k),1)),u.instanceCount=cn.k.length;let x=new Ut(Object.assign({uniforms:{uT:ue,uZeit:J,uHoehePx:Y,uPuls:Ie,uFlare:ke,uFalk:{value:1},uFern:{value:new tt(1e4,2e4)}},vertexShader:`attribute vec3 iPos; attribute vec3 iR; attribute float iHh; attribute vec4 iZ; attribute vec3 iF; attribute float iK; uniform float uT; uniform float uZeit; uniform float uHoehePx; uniform float uPuls; uniform float uFlare; uniform float uFalk; uniform vec2 uFern; varying vec2 vQ; varying vec3 vF;
        void main() { float e1 = smoothstep(iZ.x, iZ.x + .12, uT) * (1.0 - smoothstep(iZ.y, iZ.y + .35, uT)), e2 = smoothstep(iZ.z, iZ.z + .12, uT) * (1.0 - smoothstep(iZ.w, iZ.w + .35, uT));
          float an = max(e1, e2), blitz = max(exp(-max(uT - iZ.x, 0.0) / .45) * e1, exp(-max(uT - iZ.z, 0.0) / .45) * e2);
          vec4 mv = viewMatrix * vec4(iPos, 1.0); float dist = max(-mv.z, .05), proEinheit = projectionMatrix[1][1] * uHoehePx * .5 / dist, skal = max(1.0, 1.6 / (max(length(iR), iHh) * proEinheit));
          vec3 P = iPos + (iR * position.x + vec3(0.0, iHh, 0.0) * position.y) * skal; vQ = position.xy;
          float falk = gl_InstanceID == 1 ? uFalk : 1.0;
          vF = iF * (an * falk * (1.0 + 1.5 * blitz + uFlare * 1.3 + uPuls * .1) * (1.0 + .06 * sin(uZeit * (1.3 + iK * 2.1) + iK * 40.0)) * min(1.0, 1.7 / skal + .3) * (1.0 - smoothstep(uFern.x, uFern.y, dist)));
          gl_Position = an > .003 ? projectionMatrix * viewMatrix * vec4(P, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying vec2 vQ; varying vec3 vF; void main() { float kreuz = smoothstep(0.0, .1, abs(vQ.x)) * smoothstep(0.0, .08, abs(vQ.y - .06)), rand = (1.0 - smoothstep(.8, 1.0, abs(vQ.x))) * (1.0 - smoothstep(.84, 1.0, abs(vQ.y)));
        vec2 d = vQ - vec2(0.0, -.3); gl_FragColor = vec4(vF * (rand * (.6 + .4 * exp(-dot(d, d) * 1.3)) * (.32 + .68 * kreuz)), 1.0); }`},ne)),w=new Gt(u,x);return w.frustumCulled=!1,W.add(w),w})(),Je=(function(){let u=qe.length,x=new Float32Array(u*3),w=new Float32Array(u*4),S=new Float32Array(u*2),I=new Float32Array(u*3);qe.forEach((le,re)=>{x[re*3]=le.x,x[re*3+1]=R(le.x,le.z)+.14,x[re*3+2]=le.z,w[re*4]=le.tPunkt,w[re*4+1]=le.tW1,w[re*4+2]=le.kunde==="engelshove"?o:le.kunde?le.tHell:f,w[re*4+3]=le.kunde&&!le.bald?le.tW3:f,S[re*2]=L(),S[re*2+1]=le.kunde==="engelshove"?l(78.7):le.malen?le.tBau:f;let ge=le.kunde?it:le.e?[.95,.76,.56]:[.5,.66,1],Ee=le.kunde?1:le.e?.8:.62;I[re*3]=ge[0]*Ee,I[re*3+1]=ge[1]*Ee,I[re*3+2]=ge[2]*Ee});let H=new Yt;H.setAttribute("position",new nt(x,3)),H.setAttribute("aZ",new nt(w,4)),H.setAttribute("aK",new nt(S,2)),H.setAttribute("aFarbe",new nt(I,3));let k=new Ut(Object.assign({uniforms:{uPx:_e,uZeit:J,uT:ue,uFlare:ke,uM:{value:new F},uRing:{value:0},uRingS:{value:0},uHell:{value:1},uZaehl:{value:0}},vertexShader:`attribute vec4 aZ; attribute vec2 aK; attribute vec3 aFarbe; uniform float uPx; uniform float uZeit; uniform float uT; uniform float uFlare; uniform vec3 uM; uniform float uRing; uniform float uRingS; uniform float uHell; uniform float uZaehl; varying vec3 vF;
        void main() { float g = uT - aZ.x, an = smoothstep(0.0, .25, g), blitz = exp(-max(g, 0.0) / .9) * an;
          float z1 = uT >= aZ.y ? exp(-(uT - aZ.y) / .5) : 0.0, z3 = uT >= aZ.w ? exp(-(uT - aZ.w) / .8) : 0.0, kunde = smoothstep(aZ.z, aZ.z + 1.0, uT), haus = smoothstep(aK.y, aK.y + 1.5, uT);
          float dM = distance(position.xz, uM.xz), wx = (dM - uRing) / (5.0 + uRing * .04), welle = exp(-wx * wx) * uRingS;
          vec4 mv = viewMatrix * vec4(position, 1.0); float dist = max(-mv.z, .1);
          float gez = step(aZ.y, uT) * uZaehl;
          float gr = uPx * (.085 + .06 * aK.x) * (1.0 - .35 * haus + .8 * kunde) * (1.0 + blitz * 1.4 + welle * 1.6 + z1 * 2.6 + z3 * 2.4 + gez * 1.1) / dist, gz = max(gr, 2.7 + 1.4 * gez + 2.6 * z1);
          gl_PointSize = min(gz, 34.0); gl_Position = an > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
          float funkeln = 1.0 + .2 * sin(uZeit * (1.1 + aK.x * 2.3) + aK.x * 51.0);
          vF = aFarbe * (an * ((.8 - .5 * haus + .7 * kunde) * uHell * (1.0 + 2.3 * gez) + blitz * 2.4 + welle * 3.0 + z1 * 3.4 + z3 * 3.0 + uFlare * .6) * funkeln * min(1.0, .3 + gr / gz * 1.25) * 1.5); }`,fragmentShader:"varying vec3 vF; void main() { vec2 q = gl_PointCoord - .5; float r2 = dot(q, q) * 4.0; float a = (exp(-r2 * 15.0) * 1.7 + exp(-r2 * 3.6) * .2) * (1.0 - smoothstep(.5, 1.0, r2)); gl_FragColor = vec4(vF * a, 1.0); }"},ne)),te=new oi(H,k);return te.frustumCulled=!1,W.add(te),te})(),$e=16,We=new Float32Array($e*3),mt=new Float32Array($e),_t=new Float32Array($e*3),kt=(function(){let u=new Vi;u.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),u.setIndex([0,1,2,2,1,3]),[["iPos",We,3],["iGr",mt,1],["iF",_t,3]].forEach(S=>{let I=new Jt(S[1],S[2]);I.setUsage(Oo),u.setAttribute(S[0],I)}),u.instanceCount=$e;let x=new Ut(Object.assign({uniforms:{},vertexShader:`attribute vec3 iPos; attribute float iGr; attribute vec3 iF; varying vec2 vQ; varying vec3 vF;
        void main() { vec4 mv = viewMatrix * vec4(iPos, 1.0); mv.xy += position.xy * iGr; vQ = position.xy; vF = iF; gl_Position = iGr > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying vec2 vQ; varying vec3 vF; void main() { float r2 = dot(vQ, vQ); float a = (exp(-r2 * 60.0) * 1.9 + exp(-r2 * 14.0) * .3 + exp(-r2 * 3.2) * .055) * (1.0 - smoothstep(.45, 1.0, r2));
        float kreuz = (exp(-abs(vQ.y) * 90.0) + exp(-abs(vQ.x) * 90.0)) * exp(-r2 * 9.0) * .16; gl_FragColor = vec4(vF * (a + kreuz), 1.0); }`},ne)),w=new Gt(u,x);return w.frustumCulled=!1,W.add(w),w})();function Et(u,x,w,S,I){We[u*3]=x.x,We[u*3+1]=x.y,We[u*3+2]=x.z,mt[u]=I>.002?w:0,_t[u*3]=S[0]*I,_t[u*3+1]=S[1]*I,_t[u*3+2]=S[2]*I}let ut=qe.find(u=>u.x>100&&u.z>80)||qe[0],He=P(ut.x,1.2,ut.z),Vt=(function(){let u=[],x=(Be,At,on)=>{let vn=Be.distanceTo(At),he=Math.max(8,Math.min(90,Math.ceil(vn/1.15))),Le=[];for(let pe=0;pe<=he;pe++){let dt=pe/he,Nt=new F().lerpVectors(Be,At,dt);Nt.y+=on*4*dt*(1-dt),Le.push(Nt)}return G(Le)},w=(Be,At,on,vn,he,Le,pe)=>{let dt=x(Be,At,on);u.push({s:dt,t0:vn,tempo:dt.L/he,art:Le,t1:pe??f,k:L()})};qe.forEach(Be=>{if(!Be.team.length)return;let At=Be.bayreuth?He:P(Be.x,.5,Be.z),on=A.distanceTo(At);w(A,At,Math.min(1.2+on*.075,10),Be.tFaden,Be.tDa-Be.tFaden,0)}),Ft.forEach(Be=>{let At=Be.pos.clone();At.y+=.3,Be===je&&(Be.tFaden=l(215.4),Be.tDa=Be.tFaden+.7),w(A,At,1.5,Be.tFaden,Be.tDa-Be.tFaden,0)}),[0,1].forEach(Be=>{let At=qe[we[Be]];w(Ss,P(At.x,.5,At.z),1.35,l(Be?21.6:19.6),1.7,1,l(24.3))});{let Be=Bt("schophuis");w(me(0,0,1.75),P(Be.x,.9,Be.z),1.9,l(130.6),1.9,2)}let S=0,I=0;u.forEach(Be=>{S+=Be.s.p.length,I+=Be.s.p.length-1});let H=new Float32Array(S*6),k=new Float32Array(S*6),te=new Float32Array(S*2),le=new Float32Array(S*2),re=new Float32Array(S*8),ge=new Float32Array(S*4),Ee=new Uint32Array(I*6),Xe=new F,Ce=0,Lt=0;u.forEach(Be=>{let At=Be.s,on=At.p.length;for(let vn=0;vn<on;vn++,Ce++){let he=At.p[vn];Xe.subVectors(At.p[Math.min(vn+1,on-1)],At.p[Math.max(vn-1,0)]).normalize();for(let Le=0;Le<2;Le++){let pe=Ce*2+Le;H[pe*3]=he.x,H[pe*3+1]=he.y,H[pe*3+2]=he.z,k[pe*3]=Xe.x,k[pe*3+1]=Xe.y,k[pe*3+2]=Xe.z,te[pe]=Le?1:-1,le[pe]=At.d[vn],re[pe*4]=Be.t0,re[pe*4+1]=Be.tempo,re[pe*4+2]=At.L,re[pe*4+3]=Be.t1,ge[pe*2]=Be.art,ge[pe*2+1]=Be.k}if(vn<on-1){let Le=Ce*2;Ee[Lt++]=Le,Ee[Lt++]=Le+1,Ee[Lt++]=Le+2,Ee[Lt++]=Le+1,Ee[Lt++]=Le+3,Ee[Lt++]=Le+2}}});let Dt=new Yt;Dt.setAttribute("position",new nt(H,3)),Dt.setAttribute("aTan",new nt(k,3)),Dt.setAttribute("aSeite",new nt(te,1)),Dt.setAttribute("aD",new nt(le,1)),Dt.setAttribute("aP",new nt(re,4)),Dt.setAttribute("aQ",new nt(ge,2)),Dt.setIndex(new nt(Ee,1));let Ze=new Ut(Object.assign({uniforms:{uT:ue,uZeit:J,uHoehePx:Y,uFlare:ke,uMinPx:{value:1},uMaxPx:{value:2.6},uWelle:{value:-1},uStark:{value:1}},vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aD; attribute vec4 aP; attribute vec2 aQ; uniform float uT; uniform float uZeit; uniform float uHoehePx; uniform float uFlare; uniform float uMinPx; uniform float uMaxPx; uniform float uWelle; uniform float uStark; varying float vS; varying vec3 vF;
        void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 t = normalize((modelViewMatrix * vec4(aTan, 0.0)).xyz);
          vec3 n = cross(t, normalize(mv.xyz)); float nl = length(n); n = nl > .0001 ? n / nl : vec3(1.0, 0.0, 0.0);
          float proEinheit = projectionMatrix[1][1] * uHoehePx * .5 / max(abs(mv.z), .05);
          float front = (uT - aP.x) * aP.y, hinter = front - aD, da = smoothstep(0.0, .6, hinter), seitAn = uT - (aP.x + aP.z / aP.y);
          float kopf = exp(-max(hinter, 0.0) / (1.2 + aP.z * .02)) * (1.0 - smoothstep(0.0, .7, seitAn)), ank = seitAn > 0.0 ? exp(-seitAn / .9) : 0.0;
          float weg = 1.0 - smoothstep(aP.w, aP.w + 1.6, uT), nahe = .22 + .78 * smoothstep(0.0, 3.2, aD);
          float fluss = 1.0 + .3 * sin(aD * .7 - uZeit * 2.6 + aQ.y * 40.0), wx = (aD - uWelle) / (4.0 + uWelle * .05), welle = uWelle >= 0.0 ? exp(-wx * wx) : 0.0;
          float grund = aQ.x < .5 ? .34 : aQ.x < 1.5 ? .5 : .55; vec3 farbe = aQ.x < .5 ? vec3(.5, .72, 1.0) : aQ.x < 1.5 ? vec3(1.0, .78, .5) : vec3(1.0, .6, .24);
          vF = farbe * (da * weg * nahe * (grund * fluss + kopf * 2.6 + ank * 1.1 + welle * 1.5 + uFlare * .5) * uStark);
          mv.xyz += n * aSeite * clamp(.05, uMinPx / proEinheit, uMaxPx / proEinheit); vS = aSeite;
          gl_Position = hinter < -.5 || weg < .003 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; }`,fragmentShader:"varying float vS; varying vec3 vF; void main() { gl_FragColor = vec4(vF * exp(-vS * vS * 4.0), 1.0); }"},ne)),Tt=new Gt(Dt,Ze);return Tt.frustumCulled=!1,W.add(Tt),Tt})();function yt(u){let x=u.p.length,w=new Float32Array(x*6),S=new Float32Array(x*6),I=new Float32Array(x*2),H=new Float32Array(x*2),k=new Uint32Array((x-1)*6),te=new F;for(let re=0;re<x;re++){let ge=u.p[re];te.subVectors(u.p[Math.min(re+1,x-1)],u.p[Math.max(re-1,0)]).normalize();for(let Ee=0;Ee<2;Ee++){let Xe=(re*2+Ee)*3;w[Xe]=ge.x,w[Xe+1]=ge.y,w[Xe+2]=ge.z,S[Xe]=te.x,S[Xe+1]=te.y,S[Xe+2]=te.z,I[re*2+Ee]=Ee?1:-1,H[re*2+Ee]=u.d[re]}if(re<x-1){let Ee=re*2,Xe=re*6;k[Xe]=Ee,k[Xe+1]=Ee+1,k[Xe+2]=Ee+2,k[Xe+3]=Ee+1,k[Xe+4]=Ee+3,k[Xe+5]=Ee+2}}let le=new Yt;return le.setAttribute("position",new nt(w,3)),le.setAttribute("aTan",new nt(S,3)),le.setAttribute("aSeite",new nt(I,1)),le.setAttribute("aD",new nt(H,1)),le.setIndex(new nt(k,1)),le}let sn=(function(){let u=new Ut(Object.assign({uniforms:{uFarbe:{value:new F().fromArray(it)},uBreite:{value:.2},uMinPx:{value:1.9},uMaxPx:{value:16},uHoehePx:Y,uFront:{value:0},uKopf:{value:2.2},uKopfLen:{value:2},uZeit:J,uStaerke:{value:0},uAlt:{value:.4},uKern:{value:1.7}},vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aD; uniform float uBreite; uniform float uMinPx; uniform float uMaxPx; uniform float uHoehePx; uniform float uFront; varying float vS; varying float vD;
        void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 t = normalize((modelViewMatrix * vec4(aTan, 0.0)).xyz);
          vec3 n = cross(t, normalize(mv.xyz)); float nl = length(n); n = nl > .0001 ? n / nl : vec3(1.0, 0.0, 0.0);
          float proEinheit = projectionMatrix[1][1] * uHoehePx * .5 / max(abs(mv.z), .05);
          mv.xyz += n * aSeite * clamp(uBreite, uMinPx / proEinheit, uMaxPx / proEinheit); vS = aSeite; vD = aD;
          gl_Position = aD > uFront + 1.5 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uFarbe; uniform float uFront; uniform float uKopf; uniform float uKopfLen; uniform float uZeit; uniform float uStaerke; uniform float uAlt; uniform float uKern; varying float vS; varying float vD;
        void main() { float q = vS * vS, hinter = uFront - vD, h = max(hinter, 0.0);
          float profil = exp(-q * 5.5) * .55 + exp(-q * 46.0) * uKern;
          float da = smoothstep(0.0, .4, hinter) * smoothstep(0.0, .7, vD), kopf = 1.0 + uKopf * exp(-h / uKopfLen), alt = mix(uAlt, 1.0, exp(-h / 26.0));
          float fluss = 1.0 + .16 * sin(vD * .9 - uZeit * 2.2) + .07 * sin(vD * 3.1 - uZeit * 5.0);
          gl_FragColor = vec4(uFarbe * (profil * da * kopf * alt * fluss * uStaerke), 1.0); }`},ne)),x=new Gt(yt(ae),u);return x.frustumCulled=!1,W.add(x),x})(),$n=V?384:512,rn=230,Qn=16,It=new Float32Array(Qn*2),xn=new Float32Array(Qn),an=new Float32Array(Qn*3),Zt=(function(){let u=new In($n,$n,{type:N?bi:Un,depthBuffer:!1,stencilBuffer:!1,minFilter:gn,magFilter:gn,generateMipmaps:!1}),x=new Gs,w=new cs(-1,1,1,-1,0,1),S={value:new tt},I={value:rn},H=()=>{let Ce=new Vi;return Ce.setAttribute("position",new nt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),Ce.setIndex([0,1,2,2,1,3]),Ce},k="varying vec2 vQ; varying vec3 vF; void main() { float r2 = dot(vQ, vQ); gl_FragColor = vec4(vF * (exp(-r2 * 3.4) * (1.0 - smoothstep(.7, 1.0, r2))), 1.0); }",te=H();te.setAttribute("iXZ",new Jt(new Float32Array(Nn.xz),2)),te.setAttribute("iR",new Jt(new Float32Array(Nn.r),1)),te.setAttribute("iZ",new Jt(new Float32Array(Nn.z),4)),te.setAttribute("iF",new Jt(new Float32Array(Nn.f),3)),te.instanceCount=Nn.r.length;let le=new Ut(Object.assign({uniforms:{uT:ue,uMitte:S,uW:I,uFlare:ke,uFalk:Fe.material.uniforms.uFalk},vertexShader:`attribute vec2 iXZ; attribute float iR; attribute vec4 iZ; attribute vec3 iF; uniform float uT; uniform vec2 uMitte; uniform float uW; uniform float uFlare; uniform float uFalk; varying vec2 vQ; varying vec3 vF;
        void main() { float e1 = smoothstep(iZ.x, iZ.x + .2, uT) * (1.0 - smoothstep(iZ.y, iZ.y + .4, uT)), e2 = smoothstep(iZ.z, iZ.z + .2, uT) * (1.0 - smoothstep(iZ.w, iZ.w + .4, uT)), an = max(e1, e2);
          vQ = position.xy; vF = iF * (an * (1.0 + uFlare * 1.6) * (gl_InstanceID == 1 ? uFalk : 1.0));
          gl_Position = an > .002 ? vec4((iXZ + position.xy * (iR * 2.1 * (1.0 + uFlare * .5)) - uMitte) / (uW * .5), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:k},ne)),re=new Gt(te,le);re.frustumCulled=!1,x.add(re);let ge=H();[["iXZ",It,2],["iR",xn,1],["iF",an,3]].forEach(Ce=>{let Lt=new Jt(Ce[1],Ce[2]);Lt.setUsage(Oo),ge.setAttribute(Ce[0],Lt)}),ge.instanceCount=Qn;let Ee=new Ut(Object.assign({uniforms:{uMitte:S,uW:I},vertexShader:`attribute vec2 iXZ; attribute float iR; attribute vec3 iF; uniform vec2 uMitte; uniform float uW; varying vec2 vQ; varying vec3 vF;
        void main() { vQ = position.xy; vF = iF; gl_Position = iR > 0.0 ? vec4((iXZ + position.xy * iR - uMitte) / (uW * .5), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:k},ne)),Xe=new Gt(ge,Ee);return Xe.frustumCulled=!1,x.add(Xe),{rt:u,uMitte:S,g2:ge,male(Ce,Lt){let Dt=rn/$n;S.value.set(Math.round(Ce/Dt)*Dt,Math.round(Lt/Dt)*Dt),["iXZ","iR","iF"].forEach(Ze=>{ge.attributes[Ze].needsUpdate=!0}),D.setRenderTarget(u),D.render(x,w)}}})();function $t(u,x,w,S,I,H){It[u*2]=x,It[u*2+1]=w,xn[u]=H>.002?S:0,an[u*3]=I[0]*H,an[u*3+1]=I[1]*H,an[u*3+2]=I[2]*H}let Ai={uPx:_e,uZeit:J,uM:{value:new F},uRing:{value:0},uRingS:{value:0},uNebel:{value:new tt(80,260)},tLK:{value:Zt.rt.texture},uLKM:Zt.uMitte,uLKW:{value:rn},uHell:{value:1}},jn=`uniform float uPx; uniform float uZeit; uniform vec3 uM; uniform float uRing; uniform float uRingS; uniform vec2 uNebel; uniform sampler2D tLK; uniform vec2 uLKM; uniform float uLKW; uniform float uHell; ${C}
    float welleBei(float dM) { float x = (dM - uRing) / (3.0 + uRing * .03); return exp(-x * x) * uRingS; }
    vec3 lichtBei(vec3 P, float dM, float welle) { vec2 q = (P.xz - uLKM) / uLKW, e = abs(q) * 2.0; float maske = 1.0 - smoothstep(.86, 1.0, max(e.x, e.y));
      vec3 c = texture2D(tLK, q + .5).rgb * maske;
      c += vec3(1.0, .74, .46) * (welle * 1.5 + .1 * uRingS * exp(-dM / 70.0) * step(dM, uRing)); return c; }`,Dc=(function(){let u=V?46e3:84e3,x=new Float32Array(u*3),w=new Float32Array(u*2),S=340,I=.68,H=6.2832*Math.pow(S,1/I)/(u/I);for(let re=0;re<u;re++){let ge=Math.max(.3,S*Math.pow(L(),I)),Ee=L()*6.2832;x[re*3]=6+Math.cos(Ee)*ge,x[re*3+1]=0,x[re*3+2]=6+Math.sin(Ee)*ge,w[re*2]=L(),w[re*2+1]=m(Math.sqrt(H*Math.pow(ge,2-1/I)/1.32),.55,2.1)}let k=new Yt;k.setAttribute("position",new nt(x,3)),k.setAttribute("aK",new nt(w,2));let te=new Ut(Object.assign({uniforms:Ai,vertexShader:`attribute vec2 aK; varying vec3 vF; ${jn}
        void main() { vec3 P = vec3(position.x, hoehe(position.xz), position.z); float dM = distance(P.xz, uM.xz), welle = welleBei(dM); P.y += welle * 1.2;
          vec4 mv = viewMatrix * vec4(P, 1.0); float dist = max(-mv.z, .1), gr = uPx * (.028 + .03 * aK.x) * aK.y / dist, gz = max(gr, 1.3);
          gl_PointSize = min(gz, 7.0); gl_Position = projectionMatrix * mv;
          float nebel = 1.0 - smoothstep(uNebel.x, uNebel.y, length(mv.xyz));
          vec3 c = vec3(.085, .12, .2) * (.5 + .9 * aK.x) * uHell + lichtBei(P, dM, welle) * .8;
          vF = c * nebel * min(1.0, gr * gr / (gz * gz) * 1.6); }`,fragmentShader:"varying vec3 vF; void main() { vec2 q = gl_PointCoord - .5; float a = 1.0 - smoothstep(.04, .25, dot(q, q)); gl_FragColor = vec4(vF * a, 1.0); }"},ne)),le=new oi(k,te);return le.frustumCulled=!1,W.add(le),le})(),Uc=46,qo=Object.assign({uMitte:{value:new tt},uFeld:{value:1}},Ai),Fc=(function(){let u=V?.37:.28,x=Math.floor(Uc/u),w=new Float32Array(x*x*3);for(let k=0,te=0;k<x;k++)for(let le=0;le<x;le++,te++)w[te*3]=(le+L())/x,w[te*3+1]=L(),w[te*3+2]=(k+L())/x;let S=new Yt;S.setAttribute("position",new nt(w,3));let I=new Ut(Object.assign({uniforms:qo,vertexShader:`uniform vec2 uMitte; uniform float uFeld; varying vec3 vF; ${jn}
        void main() { float K = ${Uc.toFixed(1)}, aK = position.y; vec2 xz = mod(position.xz * K - uMitte, K) - K * .5 + uMitte; vec3 P = vec3(xz.x, hoehe(xz), xz.y);
          float dM = distance(P.xz, uM.xz), welle = welleBei(dM); P.y += welle * 1.2;
          vec4 mv = viewMatrix * vec4(P, 1.0); float dist = max(-mv.z, .1), gr = uPx * (.011 + .018 * aK) / dist, gz = max(gr, 1.15);
          gl_PointSize = min(gz, 6.0); float rand = 1.0 - smoothstep(K * .32, K * .5, distance(xz, uMitte));
          gl_Position = uFeld * rand > .002 && -mv.z > .2 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
          float glitzer = .35 + 2.6 * pow(max(sin(uZeit * (.7 + aK * 2.6) + aK * 97.0), 0.0), 10.0);
          vec3 licht = lichtBei(P, dM, welle);
          vec3 c = vec3(.05, .072, .125) * (.4 + aK) * (.6 + .4 * glitzer) * uHell + licht * (.5 + .5 * glitzer);
          vF = c * (uFeld * rand * min(1.0, gr * gr / (gz * gz) * 1.5)); }`,fragmentShader:"varying vec3 vF; void main() { vec2 q = gl_PointCoord - .5; float a = 1.0 - smoothstep(.03, .25, dot(q, q)); gl_FragColor = vec4(vF * a, 1.0); }"},ne)),H=new oi(S,I);return H.frustumCulled=!1,W.add(H),H})(),Gr=(function(){let u=new Ut({uniforms:{uMR:{value:new tt(.77,.64)},uFern:{value:0},uHell:{value:0}},side:ln,depthTest:!1,depthWrite:!1,blending:Dn,vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec2 uMR; uniform float uFern; uniform float uHell; varying vec3 vR;
        void main() { vec3 d = normalize(vR); float h = d.y; vec3 c = vec3(.011, .021, .05) * exp(-abs(h) * (h > 0.0 ? 4.6 : 26.0)) * (1.0 + uHell);
          float az = max(dot(d.xz / max(length(d.xz), .0001), uMR), 0.0), hoch = exp(-abs(h) * (h > 0.0 ? 13.0 : 46.0));
          c += vec3(1.0, .6, .28) * (pow(az, 120.0) * .3 + pow(az, 16.0) * .05) * hoch * uFern; gl_FragColor = vec4(c, 1.0); }`}),x=new Gt(new Tr(1500,32,16),u);return x.frustumCulled=!1,x.renderOrder=-10,W.add(x),x})(),Wr=(function(){let u=V?420:700,x=new Float32Array(u*3),w=new Float32Array(u);for(let k=0;k<u;k++){let te=L()*Math.PI*2,le=.04+.96*Math.pow(L(),1.25),re=Math.sqrt(1-le*le);x[k*3]=Math.cos(te)*re*1400,x[k*3+1]=le*1400,x[k*3+2]=Math.sin(te)*re*1400,w[k]=L()}let S=new Yt;S.setAttribute("position",new nt(x,3)),S.setAttribute("aK",new nt(w,1));let I=new Ut(Object.assign({uniforms:{uZeit:J,uDichte:{value:1}},vertexShader:`attribute float aK; uniform float uZeit; uniform float uDichte; varying float vH; void main() { gl_PointSize = (1.3 + 2.0 * aK * aK) * uDichte; vH = (.25 + .75 * aK * aK) * (.82 + .18 * sin(uZeit * (.6 + aK * 1.7) + aK * 90.0)) * smoothstep(0.0, .12, position.y / 1400.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:"varying float vH; void main() { vec2 q = gl_PointCoord - .5; gl_FragColor = vec4(vec3(.8, .88, 1.0) * (vH * (1.0 - smoothstep(0.0, .25, dot(q, q))) * 1.1), 1.0); }"},ne)),H=new oi(S,I);return H.frustumCulled=!1,W.add(H),H})();function Nc(u,x,w,S){let I=new Float32Array(u*3);for(let le=0;le<u*3;le++)I[le]=L();let H=new Yt;H.setAttribute("position",new nt(I,3));let k=new Ut(Object.assign({uniforms:{uPx:_e,uZeit:J,uKam:{value:new F},uLicht:{value:new F},uK:{value:new F(x[0],x[1],x[2])},uAn:{value:1},uTempo:{value:w},uGr:{value:S}},vertexShader:`uniform float uPx; uniform float uZeit; uniform vec3 uKam; uniform vec3 uLicht; uniform vec3 uK; uniform float uAn; uniform float uTempo; uniform float uGr; varying vec3 vF;
        void main() { vec3 K = uK, q = position * K; q.y -= uZeit * uTempo * (.55 + position.x * .8); q.x += sin(uZeit * .45 + position.z * 31.0) * .7; q.z += cos(uZeit * .3 + position.y * 17.0) * .4;
          vec3 P = mod(q - uKam, K) - K * .5 + uKam; vec4 mv = viewMatrix * vec4(P, 1.0); float dist = -mv.z, gr = uPx * uGr * (.03 + .045 * position.y) / max(dist, .3), gz = clamp(gr, 1.3, 30.0);
          gl_PointSize = gz; gl_Position = dist > .3 && uAn > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
          float a = (1.0 - smoothstep(K.x * .28, K.x * .5, dist)) * smoothstep(.4, 2.2, dist) * min(1.0, 20.0 / (gz * gz) + .1);
          vF = (vec3(.34, .42, .56) + uLicht) * a * uAn; }`,fragmentShader:"varying vec3 vF; void main() { vec2 q = gl_PointCoord - .5; gl_FragColor = vec4(vF * (1.0 - smoothstep(.02, .25, dot(q, q))), 1.0); }"},ne)),te=new oi(H,k);return te.frustumCulled=!1,W.add(te),te}let Yo=Nc(V?900:1500,[46,30,46],1,1),Zo=Nc(V?1100:1700,[34,24,34],1.7,1.25),Ko=de.map(u=>{let x=new Rr().load("/assets/img/fuer-leon/"+u.datei+(V?"-k":"")+".jpg",()=>{u.da=!0;try{D.initTexture(x)}catch{}});x.colorSpace=Mn,x.anisotropy=Math.min(4,D.capabilities.getMaxAnisotropy());let w=new Ut({uniforms:{tBild:{value:x},uN:{value:u.n},uA:{value:0},uB:{value:0},uF:{value:0},uHell:{value:0}},transparent:!0,blending:Dn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tBild; uniform float uN; uniform float uA; uniform float uB; uniform float uF; uniform float uHell; varying vec2 vUv;
        vec3 bild(float i) { return texture2D(tBild, vec2(vUv.x, 1.0 - (i + 1.0 - clamp(vUv.y, .004, .996)) / uN)).rgb; }
        void main() { vec3 c = mix(bild(uA), bild(uB), uF);
          vec2 q = abs(vUv - .5) * 2.0; gl_FragColor = vec4(c * (uHell * (1.0 - .22 * pow(max(q.x, q.y), 6.0))), 1.0); }`}),S=new Gt(new os(1,1),w);return S.position.copy(u.mitte),S.rotation.y=Math.atan2(oe.x,oe.y),S.scale.set(u.w,u.h,1),S.visible=!1,S.frustumCulled=!1,W.add(S),S}),Bc=(function(){let u=[],x=(ge,Ee,Xe)=>{for(let Ce=0;Ce<Xe;Ce++){let Lt=(Ce+.5)/Xe;u.push([M(ge[0],Ee[0],Lt),M(ge[1],Ee[1],Lt)-.05*Math.sin(Lt*Math.PI),M(ge[2],Ee[2],Lt)])}},w=R(Re,Oe)+.06,S=(ge,Ee,Xe)=>[Re+vt.x*ge+Ye.x*Xe,w+Ee,Oe+vt.y*ge+Ye.y*Xe];x(S(-1.2,1.25,.83),S(0,2.05,.83),9),x(S(0,2.05,.83),S(1.2,1.25,.83),9),x(S(-1.2,1.25,.83),S(-1.2,1.25,-.8),7),x(S(1.2,1.25,.83),S(1.2,1.25,-.8),7);let I=u.length,H=new Float32Array(I*3),k=new Float32Array(I*2);u.forEach((ge,Ee)=>{H[Ee*3]=ge[0],H[Ee*3+1]=ge[1],H[Ee*3+2]=ge[2],k[Ee*2]=Ee/I,k[Ee*2+1]=L()});let te=new Yt;te.setAttribute("position",new nt(H,3)),te.setAttribute("aK",new nt(k,2));let le=new Ut(Object.assign({uniforms:{uPx:_e,uZeit:J,uT:ue,uAb:{value:l(291)}},vertexShader:`attribute vec2 aK; uniform float uPx; uniform float uZeit; uniform float uT; uniform float uAb; varying vec3 vF;
        void main() { float an = smoothstep(0.0, .3, uT - uAb - aK.x * 4.2); vec4 mv = viewMatrix * vec4(position, 1.0); float dist = max(-mv.z, .1), gr = uPx * .085 / dist, gz = max(gr, 1.8);
          gl_PointSize = min(gz, 22.0); gl_Position = an > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
          float atmen = .78 + .22 * sin(uZeit * 1.6 + aK.y * 6.2832 * 3.0); vec3 f = mix(vec3(1.3, .82, .4), vec3(1.2, 1.0, .74), step(.5, fract(aK.x * 17.0 + .25)));
          vF = f * (an * atmen * min(1.0, gr / gz * 1.5) * 1.25); }`,fragmentShader:"varying vec3 vF; void main() { vec2 q = gl_PointCoord - .5; float r2 = dot(q, q) * 4.0; gl_FragColor = vec4(vF * ((exp(-r2 * 12.0) * 1.6 + exp(-r2 * 3.0) * .2) * (1.0 - smoothstep(.5, 1.0, r2))), 1.0); }"},ne)),re=new oi(te,le);return re.frustumCulled=!1,W.add(re),re})();[[Wr,-5],[Dc,0],[Fc,1],[sn,2],[Te,3],[Je,4],[Fe,5],[Bc,6],[Vt,20],[kt,21],[Yo,23],[Zo,24]].forEach(u=>{u[0].renderOrder=u[1]}),Ko.forEach(u=>{u.renderOrder=10});let Xr=(function(){let u=new cs(-1,1,1,-1,0,1),x=new Yt;x.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),x.setAttribute("uv",new nt(new Float32Array([0,0,2,0,0,2]),2));let w=new Gt(x,null);w.frustumCulled=!1;let S="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",I=(Ze,Tt)=>new Ut({uniforms:Ze,vertexShader:S,fragmentShader:Tt,depthTest:!1,depthWrite:!1,blending:Dn,toneMapped:!1}),H=()=>new In(4,4,{type:N?bi:Un,depthBuffer:!1,stencilBuffer:!1,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k=H(),te=5,le=[1.243,0,.597,.044,.277],re=[],ge=[];for(let Ze=0;Ze<te;Ze++)re.push(H()),Ze<te-1&&ge.push(H());let Ee=I({tBild:{value:k.texture},uSchwelle:{value:N?.62:.42},uWeich:{value:.4},uT:{value:new tt}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4(min((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, vec3(24.0)), 1.0); }`),Xe=I({tBild:{value:null},uT:{value:new tt}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Ce=I({tKlein:{value:null},tEbene:{value:null},uT:{value:new tt},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Lt=I({tBild:{value:k.texture},tSchein:{value:ge[0].texture},uStaerke:{value:.55},uZeit:J,uHell:{value:0},uDunkel:{value:0}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform float uStaerke; uniform float uZeit; uniform float uHell; uniform float uDunkel; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      vec3 neutral(vec3 color) { float x = min(color.r, min(color.g, color.b)), offset = x < .08 ? x - 6.25 * x * x : .04; color -= offset;
        float peak = max(color.r, max(color.g, color.b)); if (peak < .76) return color;
        float d = .24, newPeak = 1.0 - d * d / (peak + d - .76); color *= newPeak / peak;
        float g = 1.0 - 1.0 / (.15 * (peak - newPeak) + 1.0); return mix(color, vec3(newPeak), g); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q);
        vec3 c = texture2D(tBild, vUv).rgb + uStaerke * texture2D(tSchein, vUv).rgb; c *= (1.0 + uHell) * (1.0 - uDunkel);
        c = max(neutral(c), 0.0); c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * .7; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);function Dt(Ze,Tt){w.material=Ze,D.setRenderTarget(Tt),D.render(w,u)}return{ende:Lt.uniforms,groesse(Ze,Tt){k.setSize(Ze,Tt),Ee.uniforms.uT.value.set(1/Ze,1/Tt);for(let Be=0;Be<te;Be++){let At=Math.max(2,Math.round(Ze/(4<<Be))),on=Math.max(2,Math.round(Tt/(4<<Be)));re[Be].setSize(At,on),ge[Be]&&ge[Be].setSize(At,on)}},bild(){D.setRenderTarget(k),D.render(W,Z),Dt(Ee,re[0]);for(let Ze=1;Ze<te;Ze++)Xe.uniforms.tBild.value=re[Ze-1].texture,Xe.uniforms.uT.value.set(1/re[Ze-1].width,1/re[Ze-1].height),Dt(Xe,re[Ze]);for(let Ze=te-2;Ze>=0;Ze--){let Tt=Ze===te-2?re[te-1]:ge[Ze+1],Be=Ce.uniforms;Be.tKlein.value=Tt.texture,Be.tEbene.value=re[Ze].texture,Be.uT.value.set(.5/Tt.width,.5/Tt.height),Be.uGew.value=le[Ze],Be.uGewKlein.value=Ze===te-2?le[te-1]:1,Dt(Ce,ge[Ze])}Dt(Lt,null)}}})(),qi=0,ei=0,ui=0,ti=1,Yi=1,qr=null,df=.27;function Qs(u){let x=t.clientWidth,w=t.clientHeight;if(!x||!w||!u&&x===ei&&w===ui)return;ei=x,ui=w,Yi=(parseFloat(getComputedStyle(i).fontSize)||16)/16;let S=b[qi];D.setPixelRatio(S),D.setSize(x,w,!1);let I=Math.max(2,Math.round(x*S)),H=Math.max(2,Math.round(w*S));Xr.groesse(I,H),Z.aspect=x/w,ti=m((1.3-Z.aspect)/(1.3-.62)),qr&&qr(),Z.fov=M(44,64,ti),Z.updateProjectionMatrix(),Z.projectionMatrix.elements[9]=df,Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Y.value=H,_e.value=H*.5*Z.projectionMatrix.elements[5],Wr.material.uniforms.uDichte.value=S,sn.material.uniforms.uMinPx.value=1.9*S/1.5,sn.material.uniforms.uMaxPx.value=16*S/1.5,Vt.material.uniforms.uMinPx.value=1*S/1.5,Vt.material.uniforms.uMaxPx.value=2.6*S/1.5}addEventListener("resize",()=>Qs(!1)),window.visualViewport&&visualViewport.addEventListener("resize",()=>Qs(!1));let Oc=(u,x)=>parseFloat(u.getAttribute(x)),js=Array.prototype.map.call(document.querySelectorAll(".fl-s"),u=>({el:u,von:Oc(u,"data-von"),bis:Oc(u,"data-bis"),marke:u.getAttribute("data-marke"),a:-1})),bs=js.find(u=>u.marke==="k_zahlen"),Jo=bs?Array.prototype.slice.call(bs.el.querySelectorAll("[data-zahl]")):[],zc=[-1,-1,-1],kc=bs?bs.el.querySelector("[data-spaet]"):null;Jo.forEach(u=>{u.style.minWidth=u.getAttribute("data-zahl").length+"ch",u.style.textAlign="center",u.style.marginInline="auto"});let Yr=js.find(u=>u.marke==="k_urteile"),$o=Yr?Array.prototype.slice.call(Yr.el.querySelectorAll("span")):[],Vc=159,Zr=document.querySelector(".fl-schilder"),ws=[];function Tn(u,x,w,S,I,H){if(!Zr||!u)return;let k=document.createElement("div");k.className="fl-schild"+(H?" "+H:"");let te=document.createElement("span");if(te.appendChild(document.createTextNode(u)),x){let re=document.createElement("small");re.textContent=x,te.appendChild(re)}k.appendChild(te),Zr.appendChild(k);let le={el:k,pos:w,zeiten:S.filter(re=>re[1]>re[0]).map(re=>[l(re[0]),l(re[1])]),prio:I,a:0,ziel:0,an:!1,sicht:!1,x:0,y:0,dx:0,dxAlt:0,lang:Math.max(u.length,(x||"").length),zwei:!!x,lage:/wand/.test(H||"")?2:/unten/.test(H||"")?1:0};return ws.push(le),le}let Hc={engelshove:"Engelshove",schophuis:"Schophuis",kirche:"Kirchengemeinde",golf:"Golfclub Euregio",genuss:"Genussmanufaktur",nyd:"Caf\xE9 nyd",moregano:"M\u2019Oregano",villa:"Villa Langenberg",kinder:"Kinder\xE4rzte Borghorst",krumme:"Krumme",zahn:"Zahnarzt"};{let u=(S,I)=>P(S.x,(S.hoch||.6)+(I||.35),S.z),x=(S,I)=>new F(S.x,S.y+I,S.z),w=S=>S/r;Tn("Leon","",x(Ss,.42),[[8.4,28.4]],0),Tn("Falk","",x(y,.42),[[30.7,34.6]],0);{let S=I=>new F(I.x,R(I.x,I.z)+.215,I.z);Tn("Falk","Gesch\xE4ftsf\xFChrer",S(y),[[250.6,255.6]],0,"wand"),Tn("Leon","Eigent\xFCmer",S(Ss),[[250.6,255.6]],0,"wand")}Tn("Engelshove","Neuenkirchen",me(0,1,2.15),[[73.2,83.4],[96.5,100.2]],1),Tn("F\xFCr Papa","",P(je?je.pos.x:Re,1.05,je?je.pos.z:Oe),[[153.4,156.6]],0),Tn("Bayreuth","400 km",new F(He.x,He.y+5,He.z),[[238.7,243.4]],0),Object.keys(U).forEach(S=>{let I=Bt(S),H=I.team.join(" \xB7 "),k=S==="engelshove"?me(0,1,2.15):u(I);S!=="engelshove"&&!I.bald&&Tn(Hc[S],"",k,[[S==="schophuis"?133:w(I.tHell)-.6,S==="schophuis"?143.6:151.3]],1),Tn(Hc[S],H,k,(I.bald?[[w(I.tHell)-.4,277]]:[[205.4,209.6]]).concat([[I.tDa?w(I.tDa):999,247.4],[257.6,268]]),I.bald?1.5:2)}),qe.forEach(S=>{S.kunde||!S.team.length||Tn(S.team.join(" \xB7 "),"",S.bayreuth?new F(He.x,He.y+2,He.z):u(S),[[w(S.tDa),S.bayreuth?239.4:247.4],[257.6,268]],5+L())}),Ft.forEach(S=>{Tn(S.n,S===je?"f\xFCr Papa":"",P(S.pos.x,.8,S.pos.z),[[w(S.tDa),221.6],[257.6,268]],S.n==="Yoda"?2.5:4+L())}),de.forEach((S,I)=>Tn(S.datum||S.name,S.datum?S.name:"",S.oben,[[w(S.tAn)+.5,I===5?189.4:189]],1)),Wi.orte.forEach(S=>{S.k<5&&S.n!=="Neuenkirchen"&&S.n!=="Wettringen"||Tn(S.n,"",P(S.x,3,S.z),(S.n==="Neuenkirchen"?[]:[[70.6,82.6]]).concat([[201.6,209.6],[222.6,233.6],[262,268],[271,280.4]]),8-S.k/40,"ort")})}let Gc=0,er=[],Kr=[];for(let u=0;u<80;u++)Kr.push([0,0,0,0]);function pf(u,x){er.length=0;let w=(ei<900?8.4:9.4)*Yi;for(let H=0;H<ws.length;H++){let k=ws[H],te=!1;for(let le=0;le<k.zeiten.length;le++){let re=k.zeiten[le];if(u>=re[0]&&u<=re[1]){te=!0;break}}if(k.ziel=0,!!te&&(se.copy(k.pos).project(Z),se.z<1&&Math.abs(se.x)<.96&&se.y>-.8&&(k.x=(se.x*.5+.5)*ei,k.y=(-se.y*.5+.5)*ui,!(k.y-(k.lage?k.lage===2?24:-4:k.zwei?50:36)*Yi<Gc)))){{let le=(k.lang*w+20*Yi)/2,re=0;if(k.x-le<6?re=6-(k.x-le):k.x+le>ei-6&&(re=ei-6-(k.x+le)),re&&(k.prio>2||Math.abs(re)>le-16))continue;k.dx=re}er.push(k)}}er.sort((H,k)=>H.prio-(H.an?.7:0)-(k.prio-(k.an?.7:0)));let S=0;for(let H=0;H<er.length;H++){let k=er[H],te=k.lage===2?k.lang*(ui<520?6.6:ei<900?7.9:9.4)*Yi+8:k.lang*w+20*Yi,le=(k.zwei?46:32)*Yi,re=k.x+k.dx-te/2,ge=k.lage===2?k.y-le/2:k.lage===1?k.y+4:k.y-le-4,Ee=S<Kr.length;for(let Xe=0;Xe<S&&Ee;Xe++){let Ce=Kr[Xe];re<Ce[2]&&re+te>Ce[0]&&ge<Ce[3]&&ge+le>Ce[1]&&(Ee=!1)}if(Ee){k.ziel=1;let Xe=Kr[S++];Xe[0]=re,Xe[1]=ge,Xe[2]=re+te,Xe[3]=ge+le}}let I=1-Math.exp(-x*8);for(let H=0;H<ws.length;H++){let k=ws[H];if(!k.ziel&&!k.a)continue;k.an=k.ziel>0,k.a+=(k.ziel-k.a)*I,k.a<.012&&!k.ziel?k.a=0:k.a>.988&&(k.a=1);let te=k.el.style;k.a>0?(te.transform="translate3d("+k.x.toFixed(1)+"px,"+k.y.toFixed(1)+"px,0)",te.opacity=k.a.toFixed(2),Math.abs(k.dx-k.dxAlt)>.4&&(k.dxAlt=k.dx,te.setProperty("--dx",k.dx.toFixed(1)+"px")),k.sicht||(te.visibility="visible",k.sicht=!0)):k.sicht&&(te.visibility="hidden",te.opacity="0",k.sicht=!1)}}let Jr=document.querySelector(".fl-abspann"),Qo=Jr&&Jr.querySelector(".fl-rolle"),jo=0,Wc=-1;function mf(u){if(!Qo)return;let x=Kn.abspann,w=Math.round(_(x[0]-.2,x[0]+.5,u)*(1-_(x[1]-.1,x[1]+.5,u))*100)/100;if(w>0){jo||(jo=Qo.offsetHeight);let S=m((u-x[0])/(x[1]-x[0]),-.02,1.02);Qo.style.transform="translate3d(0,"+(-S*(jo+ui)).toFixed(1)+"px,0)"}w!==Wc&&(Wc=w,Jr.style.opacity=w,Jr.style.visibility=w>0?"visible":"hidden")}function gf(u,x){let w=0;for(let S=0;S<js.length;S++){let I=js[S],H=I.von<0?1:_(I.von,I.von+.55,u),k=_(I.bis-.5,I.bis,u),te=Math.round(H*(1-k)*100)/100;if(te!==I.a){I.a=te;let le=I.el.style;le.opacity=te,le.transform="translate3d(0,"+((1-H)*14-k*10).toFixed(1)+"px,0)",le.visibility=te>0?"visible":"hidden"}te>.12&&((I.mB!==ei||I.mH!==ui)&&(I.mB=ei,I.mH=ui,I.unten=I.el.offsetTop+I.el.offsetHeight),I.unten>w&&(w=I.unten))}if(Gc=w+12,bs&&bs.a>0){for(let S=0;S<Jo.length;S++){let I=ys(S,u);I!==zc[S]&&(zc[S]=I,Jo[S].textContent=I)}kc&&kc.classList.toggle("an",u>=Sn+8)}if(Yr&&Yr.a>0)for(let S=0;S<$o.length;S++)$o[S].classList.toggle("an",u>=l(Vc+S));pf(u,x),mf(u)}let ze=(u,x,w)=>new F(u,x,w),el=(u,x)=>new F(u.x,u.y+x,u.z),tr=de[5],Es=je?[(je.pos.x-Re)*Ye.x+(je.pos.z-Oe)*Ye.y,(je.pos.x-Re)*vt.x+(je.pos.z-Oe)*vt.y]:[1.5,4.2],Ti=ce(.84,0,.98),tl=ze(Re+Ye.x*46,54,Oe+Ye.y*46),Xc=ze(Re-Ye.x*6,0,Oe-Ye.y*6),qc=(u,x)=>ze(tr.x+oe.x*u,tr.y0+x,tr.z+oe.y*u),Yc=(u,x)=>new F().subVectors(u,Ti).multiplyScalar(x).add(Ti),Zc=[[0,1,ce(9.2,-2.3,1.8),ce(.84,-.2,1)],[13,1,ce(6.5,-1.4,1.5),ce(.84,-.15,.98)],[16,1,ce(7.5,-5,2.2),ce(-3.5,-2.4,.9),[ce(5.94,5.37,7),ce(-2.4,-2.2,.6)]],[28.6,1,ce(6.9,-4.5,2.05),ce(-3.5,-2.4,.9),[ce(5.5,5,6.6),ce(-2.4,-2.2,.6)]],[31.4,1,ce(7.4,.5,1.6),Ti],[35,1,ce(7,.3,1.55),Ti],[63.2,1,ze(2,15.5,16.5),ze(2.4,0,-2.6)],[68,1,ze(3.4,14.5,15.5),ze(3.2,0,-2.8)],[84.6,1,me(5.1,-1.8,1.3),me(0,.15,1)],[94.8,1,me(4.7,-1.4,1.25),me(0,.15,1)],[97.6,1,me(9.8,-.9,2.4),me(0,1.1,.9),[me(16.5,-2.27,3.42),me(0,1.1,.9)]],[106.8,1,me(9,-.4,2.2),me(0,1.1,.9),[me(15.6,-1.5,3.16),me(0,1.1,.9)]],[116,2,me(7,.6,1.7),me(0,.95,.9),[me(13.5,.27,2.44),me(0,.95,.9)]],[117.9,1,me(13.2,-3.8,5),me(0,1,1)],[124,0,me(15,-1.5,5.8),me(0,1,1.2)],[130,0,ze(17.9,5.4,-8.3),ze(34.3,1.9,-10.4)],[136,0,ze(20.5,3.6,-14.5),ze(31.5,1.4,-14)],[140,0,ze(31,3,-24.5),ze(31.5,1.4,-14)],[143.6,1,ze(38.5,2.6,-21),ze(31.5,1.4,-14)],[146,0,ze(34,5.5,-14),ze(10,0,2),[ze(52,22,-17),ze(14,0,-4)]],[148.8,0,ze(24,10,5),ze(-8,0,-9),[ze(66,42,-13),ze(-10,0,-12)]],[151,0,ze(6,9,15),ze(-9,.5,8),[ze(14,16,12),ze(-9,.5,8)]],[152.6,1,ce(8.6,Es[1]+1.4,1.9),ce(Es[0]-.6,Es[1]-1.5,.75),[ce(9.3,7.9,2.3),ce(.8,1.9,.8)]],[156.8,1,ce(8,Es[1]+.9,1.8),ce(Es[0]-.6,Es[1]-1.5,.75),[ce(8.7,7.3,2.15),ce(.8,1.9,.8)]],[159,1,ce(6.2,1.9,1.45),ce(.84,.45,.98)],[171.4,1,ce(5.8,1.3,1.4),ce(.84,.35,.98)],[176.5,0,P(-18.5,1.6,19.8),P(-24.5,1.3,12.8)],[178.6,0,P(-21.5,1.7,20),P(-27.6,1.45,12.9)],[181,0,P(-26.5,1.8,20.4),P(-33,1.7,13.2)],[184,0,P(-33,2,21.2),P(-40,1.95,13.6)],[187.2,0,P(-41.5,2.3,23),P(-47.5,2.5,14.1)],[190.2,1,qc(11.8,2.25),el(tr.mitte,-.3)],[198.6,1,qc(10.8,2.25),el(tr.mitte,-.3)],[202,0,ze(-58,26,34),ze(-6,0,6)],[206,0,ze(-60,44,40),ze(4,0,2)],[210,0,ze(-52,50,44),ze(8,0,0)],[212.4,1,ce(12.5,1.6,8.2),ce(-1.4,.3,.7)],[215.8,1,ce(12,.6,7.6),ce(-1.4,.3,.7)],[219,0,ze(-25,9,21),ze(-2,0,2)],[222,0,ze(-27,9,25),ze(4,0,-1)],[225.5,0,ze(-17,10,30),ze(14,0,-3)],[229,0,ze(2,13,30),ze(26,0,-7)],[232.5,0,ze(18,18,24),ze(36,0,-9)],[235.4,0,ze(16,14,28),ze(62,6,58)],[238.8,1,ze(24,12,36),ze(114,7,97)],[242,1,ze(26,12,37.5),ze(114,7,97)],[245.4,0,ze(-2,11,26),ce(0,0,1.2)],[248.4,1,ce(12.5,3.2,3.3),ce(.6,.4,1.4)],[251,1,ce(6.5,0,1.5),Ti,[Yc(ce(6.5,0,1.5),.9),Ti]],[256,2,ce(6.1,0,1.45),Ti,[Yc(ce(6.1,0,1.45),.9),Ti]],[258.2,1,tl,Xc],[264,1,ze(tl.x+vt.x*8,58,tl.z+vt.y*8),Xc],[269.6,1,ze(-4,190,110),ze(-4,0,46)],[274,1,ze(-3,184,107),ze(-3,0,45)],[279,0,ze(30,62,54),ze(22,0,0)],[284,0,ze(22,25,31),ze(4,0,0)],[288.5,0,ze(-2,12,31),ze(-9,.8,9)],[292,0,ce(17.5,-3.6,5.4),ce(.6,0,1.1)],[296,1,ce(9.6,-.5,1.95),ce(.84,0,1.08)],[340,1,ce(7.8,-.2,1.65),ce(.84,0,1.02)]],Kc=(u,x,w)=>{let S=de[u];return P(S.x+oe.x*x*.97-O.x*x*.25,S.y0-R(S.x,S.z)+S.h/2+.25+(w||0),S.z+oe.y*x*.97-O.y*x*.25)},nr=(u,x,w,S)=>[[w,1,Kc(u,x),de[u].mitte],[S,1,Kc(u,x*.96,-.03).add(new F(O.x*.35,0,O.y*.35)),de[u].mitte]],Jc=[[171.4,190.2,[].concat(nr(0,5.8,176.4,177.3),nr(1,7,178.3,179.3),nr(2,8.9,180.2,180.7),nr(3,10.1,181.5,182.2),nr(4,11.5,183.2,184.3),[[185.7,1,P(de[5].x+5.5,3,de[5].z+17.5),el(de[5].mitte,-.25)]])]],Bn=[],ni=[];qr=function(){let u=ti>.5,x=Zc;u&&(x=Zc.filter(w=>!Jc.some(S=>w[0]>S[0]&&w[0]<S[1])),Jc.forEach(w=>{x=x.concat(w[2].map(S=>[S[0],S[1],S[2],S[3],null,!0]))}),x.sort((w,S)=>w[0]-S[0])),Bn.length=0,ni.length=0,x.forEach(w=>{let S=w[2].clone(),I=w[3].clone();w[5]?S.sub(I).multiplyScalar(1/1.38).add(I):w[4]&&ti>0&&(I.lerp(w[4][1],ti),De.subVectors(w[4][0],w[4][1]).multiplyScalar(1/1.38).add(w[4][1]),S.lerp(De,ti)),Bn.push([w[0],w[1],S,I]),ni.push(l(w[0]))})},qr();function $r(u,x,w,S){let I=Bn[u],H=I[1],k=Bn.length;return H===2&&w&&u<k-1?S.subVectors(Bn[u+1][x],I[x]).multiplyScalar(2.2/(ni[u+1]-ni[u])):H!==0||u===0||u===k-1?S.set(0,0,0):S.subVectors(Bn[u+1][x],Bn[u-1][x]).multiplyScalar(1/(ni[u+1]-ni[u-1]))}function _f(u,x,w){let S=0;for(;S<Bn.length-2&&u>=ni[S+1];)S++;let I=ni[S+1]-ni[S],H=m((u-ni[S])/I),k=H*H,te=k*H,le=2*te-3*k+1,re=(te-2*k+H)*I,ge=-2*te+3*k,Ee=(te-k)*I;x.copy(Bn[S][2]).multiplyScalar(le).addScaledVector($r(S,2,!0,De),re).addScaledVector(Bn[S+1][2],ge).addScaledVector($r(S+1,2,!1,De),Ee),w.copy(Bn[S][3]).multiplyScalar(le).addScaledVector($r(S,3,!0,De),re).addScaledVector(Bn[S+1][3],ge).addScaledVector($r(S+1,3,!1,De),Ee)}let xf=[[35,5.6],[40,5.4],[61,5.6],[68.5,6.5],[72,8],[79,8.4],[83,7]],vf=[[35,2],[40,1.9],[61,2],[68.5,2.2],[72,1.8],[79,1.8],[83,1.9]],yf=[[35,1.2],[61,1.2],[70,4],[73,11],[80,9],[83,3]],Mf=[[35,.45],[68,.45],[73,.95],[80,.9],[83,.7]];function Sf(u,x,w){let S=wt(u);ee(ae,Math.max(S-d(u,xf)*M(1,1.3,ti),0),x);{let I=x.x-Re,H=x.z-Oe,k=Math.max(Math.hypot(I,H),.01),te=Math.hypot(k,4.4)/k;x.x=Re+I*te,x.z=Oe+H*te}x.y=Math.max(R(x.x,x.z)+d(u,vf),R(x.x,x.z)+1.1),ee(ae,Math.min(S+d(u,yf),ae.L),w),w.y+=d(u,Mf);for(let I=7;I<=8;I++){let H=qe[Ot[I]],k=I===7?52.3:54.7,te=_(l(k-.5),l(k+.4),u)*(1-_(l(k+1.4),l(k+2.2),u));te>0&&(De.set(H.x,R(H.x,H.z)+.6,H.z),w.lerp(De,te*.8))}}let hn=new F,Wn=new F,$c=new F,Qc=new F;function bf(u){_f(u,hn,Wn);let x=_(l(35.3),l(40),u)*(1-_(l(60.6),l(63),u))+_(l(68),l(70.8),u)*(1-_(l(82),l(84.6),u));x>0&&(Sf(u,$c,Qc),hn.lerp($c,x),Wn.lerp(Qc,x)),ti>0&&x<1&&(De.subVectors(hn,Wn).multiplyScalar(1+.38*ti*(1-x)),hn.addVectors(Wn,De));let w=J.value,S=hn.distanceTo(Wn)*.004;hn.x+=Math.sin(w*.23)*S,hn.y+=Math.sin(w*.31+1.3)*S*.6,hn.z+=Math.cos(w*.19)*S,hn.y=Math.max(hn.y,R(hn.x,hn.z)+.7),Z.position.copy(hn),Z.lookAt(Wn),Z.updateMatrixWorld()}let jc=document.querySelector(".fl-mass"),eh=document.querySelector(".fl-schleier"),ii=document.querySelector("[data-fl-start]"),As=document.querySelector("[data-fl-lauf]"),th=document.querySelector("[data-fl-lauf-wort]"),Qr=document.querySelector("[data-fl-nochmal]"),nh=document.querySelector(".fl-fuss"),St=window.__fl=window.__fl||{},Me=0,un=!1,On=!1,Zi=!1,nl=0,ih=2500,il=!1,sl=1,rl=-1,jr=!0,sh="",rh=null,ah=()=>{sl=Math.max(1,s.offsetHeight-(jc?jc.offsetHeight:innerHeight))},al=()=>window.scrollY||i.scrollTop||0,ir=u=>{let x=m(u/a)*sl;window.scrollTo(0,x),rl=al()},oh=()=>m(al()/sl)*a;function sr(u){!As||u===sh||(sh=u,As.classList.toggle("selbst",u==="selbst"),As.classList.toggle("hand",u==="hand"),As.classList.toggle("weg",u==="weg"),th&&u!=="weg"&&(th.textContent=u==="selbst"?"L\xE4uft von selbst \xB7 Scrollen \xFCbernimmt":"Weiter von selbst"))}function ea(u){u!=null&&(Me=m(u,0,a)),un=!0,ir(Me),sr("selbst"),St.tonLauf&&St.tonLauf(Me)}function Ts(){un&&(un=!1,sr("hand"),St.tonHalt&&St.tonHalt(Me))}let ol=()=>{if(St.tonAn)St.tonAn();else if(window.KW)try{window.KW.stumm(!1),window.KW.start()}catch{}};function lh(){On||(On=!0,i.classList.remove("fl-wahl"),ii&&ii.classList.add("weg"),ol(),Zi=!0,nl=performance.now())}function ll(){if(!(!On||Zi))if(un)Ts();else{let u=oh();ea(u>=a-.6?0:u)}}let ch=0;addEventListener("wheel",()=>{un&&Ts()},{passive:!0}),addEventListener("touchstart",u=>{u.touches[0]&&(ch=u.touches[0].clientY)},{passive:!0}),addEventListener("touchmove",u=>{un&&u.touches[0]&&Math.abs(u.touches[0].clientY-ch)>10&&Ts()},{passive:!0}),addEventListener("keydown",u=>{let x=u.target;x&&x.closest&&x.closest("button, a, input, textarea, select")||(u.key===" "||u.code==="Space"?(u.preventDefault(),On?ll():lh()):un&&["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"].indexOf(u.key)>=0&&Ts())}),document.addEventListener("click",u=>{!On||u.target.closest&&u.target.closest("button, a")||ll()}),ii&&ii.addEventListener("click",lh);{let u=document.querySelector("[data-fl-wort]");u&&matchMedia("(hover: hover) and (pointer: fine)").matches&&(u.textContent="Klicken",ii&&ii.setAttribute("aria-label","Klicken und starten"))}As&&As.addEventListener("click",ll),Qr&&Qr.addEventListener("click",()=>{ol(),ea(0)}),addEventListener("resize",()=>{ah(),un&&ir(Me)});try{history.scrollRestoration="manual"}catch{}ah();let hh=parseFloat(e.get("takt")),uh=parseFloat(e.get("t")),cl=hh>=0?l(hh):uh>=0?uh:-1;cl>=0?(On=!0,ii&&ii.classList.add("weg"),Me=Math.min(cl,a),ir(Me),e.get("lauf")?(Zi=!0,nl=performance.now(),il=!!e.get("ton"),il&&(ih=15e3)):sr("hand")):(i.classList.add("fl-wahl"),window.scrollTo(0,0));function wf(u,x){if(Zi){(St.tonBereit&&St.tonBereit()||x-nl>ih)&&(Zi=!1,il&&ol(),ea(cl>=0?Me:0));return}if(un)if(rl>=0&&Math.abs(al()-rl)>4)Ts();else{if(!(St.tonAnlauf&&St.tonAnlauf())){Me+=u;let S=St.tonUhr?St.tonUhr():null;if(S!=null){let I=S-Me;Math.abs(I)>.25?Me=S:Me+=I*(1-Math.exp(-u*2))}}Me>=a&&(Me=a,un=!1,St.tonHalt&&St.tonHalt(Me,!0)),ir(Me)}if(!un&&On){let S=oh();Me+=(S-Me)*(jr?1:1-Math.exp(-u*7.5)),Math.abs(S-Me)<5e-4&&(Me=S)}let w=Me>=a-.05;w!==rh&&(rh=w,Qr&&Qr.classList.toggle("an",w),nh&&nh.classList.toggle("an",w)),On&&sr(w?"weg":un?"selbst":"hand")}let hl=me(0,.4,.95),Ef=new F(z.x,z.y+.35,z.z),ul=new F,rr=new F,Af=[[0,0],[70,0],[72,.3],[106,.3],[108,0],[115.99,0],[116,1.2],[124,.7],[143,.6],[144,.9],[156,.6],[172,.8],[200,1],[210,.8],[228,1],[242,.6],[255.99,.5],[256,1.6],[268,1.1],[276,.7],[296,.4],[340,.25]],Tf=[[35,1],[84,1],[100,.55],[150,.34],[255,.34],[258,.55],[300,.3]],Cf=[[0,1],[255.9,1],[256.5,1.4],[268,1.1],[276,.8],[296,.55],[340,.45]],Rf=[[0,1,2],[0,1,2],[0,1,2,3,4],[0,1,2],[0,2],[0,1]],Pf=[.55,.66,.95],If=[1,.8,.55],fh=Kn.abspann[0],dh=Kn.abspann[1],ph=-1;function Lf(u){ue.value=Me;let x=Me/r;Ie.value=Math.exp(-(x-Math.floor(x))*4.2)*g(x,Af);let w=Me-o,S=Me-c,I=Me-l(124),H=w>=0?Math.exp(-w/1.1):0,k=S>=0?Math.exp(-S/1.4):0,te=Math.max(H,k)>.003?Math.max(H,k):0;ke.value=te;let le=lt,re=ct,ge=0,Ee=0;S>=0?(le=Re,re=Oe,ge=S*58,Ee=Math.exp(-S/2.6)*(1-_(5,8,S))):I>=0?(ge=I*40,Ee=.6*Math.exp(-I/2.8)*(1-_(6,9,I))):w>=0&&(ge=w*52,Ee=Math.exp(-w/2.4)*(1-_(5,7.5,w))),[Ai,Je.material.uniforms,Te.material.uniforms].forEach(Ge=>{Ge.uM.value.set(le,0,re),Ge.uRing.value=ge,Ge.uRingS.value=Ee}),bf(Me);let Xe=Z.position,Ce=Xe.y-R(Xe.x,Xe.z),Lt=hn.distanceTo(Wn),Dt=wt(Me),Ze=_(l(35),l(35.6),Me),Tt=_(l(83.2),l(84.6),Me);ee(ae,Dt,rr),rr.y+=.26;let Be=Ze*M(1,.6,Tt)*(1-_(o+.8,o+9,Me));if(Me>l(107.5)&&Me<l(113.5)){let Ge=(Me-l(108))/r;Ge>0&&Ge<4&&(Be*=1+.3*Math.pow(Math.sin(Math.PI*(Ge-Math.floor(Ge))),2))}Et(0,rr,.62,it,Be*1.5),$t(0,rr.x,rr.z,3.4,it,Be*.85);let At=sn.material.uniforms;At.uFront.value=Dt,At.uStaerke.value=Ze*g(x,Tf),At.uKopf.value=2.2*(1-Tt);{let Ge=_(l(73.4),l(75.2),Me)*(1-_(l(80.4),l(83),Me)),at=Xe.distanceTo(hl);w>=0?Et(1,hl,4,$,1.15*Math.exp(-w/.4)+(I>=0?.5*Math.exp(-I/.7):0)):Et(1,hl,.9+at*.035,it,Ge*.9)}$t(7,lt,ct,17,$,H*1.7+(I>=0?.8*Math.exp(-I/1.2):0)),Et(3,Ef,4.6,$,S>=0?1.15*Math.exp(-S/.45):0),$t(8,Re,Oe,22,$,k*1.7);let on=_(ut.tDa-.3,ut.tDa+.5,Me),vn=on*(.5+.9*Math.exp(-Math.max(Me-ut.tDa,0)/1.6))*M(1,.4,_(l(244),l(248),Me));Et(2,He,5.5,xe,vn),Gr.material.uniforms.uFern.value=_(l(235.6),ut.tDa,Me)*(1-_(l(243),l(248),Me))*.7,Et(4,A,1.5,xe,.55*_(l(216),l(217.5),Me)*(1-_(l(270),l(280),Me))*m((Xe.distanceTo(A)-9)/16)),Js.forEach((Ge,at)=>{let Ht=Bt(Ge),fn=Me-Ht.tHell;Et(5+at,Q.set(Ht.x,R(Ht.x,Ht.z)+1,Ht.z),2.2+Xe.distanceTo(Q)*.055,it,fn>-.2?_(-.2,.3,fn)*(.35+1*Math.exp(-Math.max(fn,0)/1.3))*(1-_(l(277),l(283),Me)):0)}),Je.material.uniforms.uZaehl.value=_(Sn,Sn+.5,Me)*(1-_(l(210.5),l(213.5),Me)),["iPos","iGr","iF"].forEach(Ge=>{kt.geometry.attributes[Ge].needsUpdate=!0});let he=1;for(let Ge=0;Ge<$o.length;Ge++){let at=l(Vc+Ge);Me>=at&&Me<at+4&&(he=Math.min(he,1-.62*Math.exp(-(Me-at)/.42)))}Fe.material.uniforms.uFalk.value=he*(1+.16*_(l(164),l(166),Me));let Le=Vt.material.uniforms;Le.uWelle.value=S>=0&&Me<l(268)?S%(2*r)*62:-1,Le.uStark.value=g(x,Cf);let pe=M(1,.5,_(l(199),l(203),Me));for(let Ge=0;Ge<Ko.length;Ge++){let at=de[Ge],Ht=Ko[Ge],fn=Ht.material.uniforms,Ki=_(at.tAn,at.tAn+.9,Me),dl=1+.9*Math.exp(-Math.max(Me-at.tAn,0)/.5);Ht.visible=Ki>.003&&!!at.da&&!mh;let yh=.7,Mh=.55,Sh=Pf;if(Ge===5){let fi=_(l(192.5),l(194),Me);fn.uA.value=0,fn.uB.value=1,fn.uF.value=fi,yh=M(.66,1.04,fi),Mh=M(.5,.85,fi),fi>.5&&(Sh=If)}else{let fi=Rf[Ge],bh=Math.max(0,(Me-at.tAn-.6)/(2*r)),pl=Math.floor(bh);fn.uA.value=fi[pl%fi.length],fn.uB.value=fi[(pl+1)%fi.length],fn.uF.value=_(.7,1,bh-pl)}fn.uHell.value=Ki*dl*yh*pe,$t(1+Ge,at.x+oe.x*1.3,at.z+oe.y*1.3,at.w*.95,Sh,Ki*Mh*pe)}{let Ge=_(l(210.8),l(212.6),Me)*(1-_(l(217.6),l(220),Me));Ai.uNebel.value.set(80+Ce*2.4,260+Ce*4.5),Te.material.uniforms.uFern.value.set(M(46+Ce*2,23,Ge),M(130+Ce*4.2,33,Ge)),Fe.material.uniforms.uFern.value.set(M(1e4,23,Ge),M(2e4,33,Ge))}ul.subVectors(Wn,hn).multiplyScalar(Math.min(1,15/Math.max(Lt,.01))).add(hn),qo.uMitte.value.set(ul.x,ul.z),qo.uFeld.value=1-_(9,24,Ce),Gr.position.copy(Xe),Wr.position.copy(Xe),Gr.material.uniforms.uHell.value=te*1.5;let dt=Yo.material.uniforms,Nt=Zo.material.uniforms,yn=1-m((Math.hypot(Xe.x-Re,Xe.z-Oe)-6)/10);dt.uKam.value.copy(Xe),Nt.uKam.value.copy(Xe),dt.uAn.value=M(1,.55,m((Ce-14)/30)),Nt.uAn.value=Math.max(1-_(l(12),l(17),Me),.85*_(l(105),l(108),Me)*(1-_(o+.2,o+2.5,Me)),_(l(287),l(294),Me)),dt.uLicht.value.set(.42*yn,.24*yn,.09*yn),Nt.uLicht.value.copy(dt.uLicht.value);let bt=Xr.ende;bt.uStaerke.value=.55+.22*te,bt.uHell.value=.5*Math.max(w>=0?Math.exp(-w/.35):0,S>=0?Math.exp(-S/.4):0),bt.uDunkel.value=0;let ft=Math.round(.52*_(fh-1,fh+2.5,Me)*(1-_(dh-1,dh+1.5,Me))*100)/100;ft!==ph&&eh&&(ph=ft,eh.style.setProperty("--dunkel",ft)),gf(Me,jr?10:u),Zt.male(Wn.x,Wn.z),Xr.bild()}let qt={t:0,n:0,mx:0,bps:0,laengstes:0,tief:999},bn={start:0,t:0,n:0,schlecht:0},ar=null;e.has("mess")&&(ar=document.createElement("pre"),ar.style.cssText="position:fixed;left:8px;bottom:8px;z-index:9;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Consolas,monospace;color:#9fd;background:rgba(0,0,0,.6);pointer-events:none;white-space:pre",document.body.appendChild(ar));function Df(u,x){if(u<=0||u>.25)return;if(qt.t+=u,qt.n++,u>qt.mx&&(qt.mx=u),qt.t>=.5){if(qt.bps=qt.n/qt.t,qt.laengstes=qt.mx*1e3,x-bn.start>2500&&qt.bps<qt.tief&&(qt.tief=qt.bps),ar){let S=St.tonUhr?St.tonUhr():null;ar.textContent=Math.round(qt.bps)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(qt.laengstes)+` ms
Stufe `+(qi+1)+"/"+b.length+" \xB7 Dichte "+b[qi]+" von "+Math.round(E*100)/100+`
tiefster Wert `+(qt.tief<999?Math.round(qt.tief):"\u2013")+`
Takt `+(Me/r).toFixed(2)+" \xB7 "+Me.toFixed(2)+" s \xB7 "+(un?"von selbst":"Hand")+(S!=null?" \xB7 Ton "+((S-Me)*1e3).toFixed(0)+" ms":" \xB7 ohne Tonuhr")+`
`+j.replace(/^ANGLE \(|\)$/g,"").slice(0,44)}qt.t=0,qt.n=0,qt.mx=0}let w=x-bn.start<1e4;if(!(x-bn.start<700)&&(bn.t+=u,bn.n++,bn.t>=(w?.6:1))){let S=bn.n/bn.t;bn.t=0,bn.n=0,S<(w?48:42)?++bn.schlecht>=2&&qi<b.length-1&&(qi++,bn.schlecht=0,i.setAttribute("data-fl-stufe",qi),Qs(!0)):bn.schlecht=0}}let mh=!1;{let u={boden:Dc,feld:Fc,band:sn,haeuser:Te,punkte:Je,fenster:Fe,faeden:Vt,schein:kt,schnee:Yo,dicht:Zo,sterne:Wr,himmel:Gr,kette:Bc};(e.get("aus")||"").split(",").forEach(x=>{u[x]&&(u[x].visible=!1),x==="schirme"&&(mh=!0),x==="texte"&&(s.style.opacity="0"),x==="schilder"&&Zr&&(Zr.style.display="none")}),e.has("lk")&&(Xr.ende.tBild.value=Zt.rt.texture)}let tn={an:!1,i:0,n:0,da:[],liste:js.filter(u=>u.von>=0)},Uf=Math.max(1,parseInt(e.get("warmje"))||3);function gh(){for(let u=0;u<tn.da.length;u++){let x=tn.da[u].el.style;x.opacity="0",x.visibility="hidden"}tn.da.length=0}let _h=[13.4,6.6,0,0];function Ff(){if(On){gh(),tn.an=!1;return}let u=tn.n++%_h.length;if(!u){if(gh(),tn.i>=tn.liste.length){tn.an=!1,i.setAttribute("data-fl-warm","1");return}for(let x=0;x<Uf&&tn.i<tn.liste.length;x++,tn.i++){let w=tn.liste[tn.i],S=w.el.style;S.opacity=".01",S.visibility="visible",tn.da.push(w)}}for(let x=0;x<tn.da.length;x++)tn.da[x].el.style.transform="translate3d(0,"+(Math.round(x*ui*.27)+_h[u])+"px,0)"}let ta=0,fl=!0,xh=!0;document.addEventListener("visibilitychange",()=>{xh=!document.hidden,ta=0});function vh(u){if(requestAnimationFrame(vh),!xh)return;let x=ta?(u-ta)/1e3:0,w=Math.min(x,.1);if(ta=u,fl?bn.start=u:Df(x,u),J.value+=w,Qs(!1),wf(w,u),Lf(w),jr=!1,St.ton&&St.ton(Me,un,w),tn.an&&Ff(),fl&&(fl=!1,i.classList.add("fl-bereit"),!On&&!e.has("kalt"))){let S=()=>{tn.an=!0};document.fonts&&document.fonts.ready?document.fonts.ready.then(S,S):S()}}St.plan=Kn,St.takt=r,St.ende=a,St.hit1=o,St.hit2=c,St.zeit=()=>Me,St.auto=()=>un,St.laeuft=()=>On&&!Zi,St.stufe=()=>qi,St.wo=(u,x,w)=>(ve.set(u,x,w).project(Z),[Math.round((ve.x*.5+.5)*100),Math.round((-ve.y*.5+.5)*100),ve.z<1?1:0]),St.setze=(u,x)=>(On=!0,Zi=!1,i.classList.remove("fl-wahl"),ii&&ii.classList.add("weg"),un&&Ts(),Me=m(u,0,a),jr=!0,ir(Me),x?ea(Me):sr("hand"),Me),St.kamera=()=>({ort:Z.position.toArray(),ziel:Wn.toArray(),hochkant:ti,breite:ei,hoch:ui}),St.schilder=()=>ws.filter(u=>u.a>.5).map(u=>u.el.textContent),Qs(!0);try{D.compile(W,Z)}catch{}requestAnimationFrame(vh)})();
