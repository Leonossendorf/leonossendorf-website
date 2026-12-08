/* Lichtwerk, leonossendorf.de. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). Quelle: tools/lichtwerk/lichtwerk-m.src.js */
var Lp=0,mf=1,Dp=2;var gf=1,Up=2,Hi=3,vi=0,wn=1,Gn=2,Pi=0,nr=1,hr=2,vf=3,xf=4,Sc=5,Ps=100,Fp=101,Np=102,Bp=103,Op=104,zp=200,wc=201,kp=202,Hp=203,Wl=204,ta=205,Vp=206,Gp=207,Wp=208,Xp=209,qp=210,Zp=211,Yp=212,Kp=213,$p=214,Ec=0,Tc=1,Ac=2,ir=3,Rc=4,Cc=5,Pc=6,Ic=7,_f=0,Jp=1,Qp=2,ss=0,Lc=1,Dc=2,Uc=3,Fc=4,jp=5,Nc=6,ua=7;var yf=300,fr=301,dr=302,Bc=303,Oc=304,So=306,Xl=1e3,Cs=1001,ql=1002,Hn=1003,em=1004;var wo=1005;var ri=1006,zc=1007;var Fs=1008;var Vi=1009,Mf=1010,bf=1011,ha=1012,kc=1013,Ns=1014,yi=1015,Zn=1016,Hc=1017,Vc=1018,pr=1020,Sf=35902,wf=1021,Ef=1022,jn=1023,Tf=1024,Af=1025,tr=1026,sr=1027,Rf=1028,Gc=1029,Cf=1030,Wc=1031;var Xc=1033,Eo=33776,To=33777,Ao=33778,Ro=33779,qc=35840,Zc=35841,Yc=35842,Kc=35843,$c=36196,Jc=37492,Qc=37496,jc=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,au=37815,ou=37816,lu=37817,cu=37818,uu=37819,hu=37820,fu=37821,Co=36492,du=36494,pu=36495,Pf=36283,mu=36284,gu=36285,vu=36286;var Ya=2300,Zl=2301,Gl=2302,nf=2400,sf=2401,rf=2402;var tm=3200,nm=3201;var im=0,sm=1,rs="",Ln="srgb",rr="srgb-linear",Ka="linear",Yt="srgb";var er=7680;var af=519,rm=512,am=513,om=514,If=515,lm=516,cm=517,um=518,hm=519,of=35044,oi=35048;var Lf="300 es",zi=2e3,$a=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,Yl=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Lg(i,e){return(i%e+e)%e}function Ih(i,e,t){return(1-t)*i+t*e}function ka(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],p=n[5],x=n[8],y=s[0],g=s[3],m=s[6],L=s[1],R=s[4],E=s[7],F=s[2],D=s[5],U=s[8];return r[0]=a*y+o*L+l*F,r[3]=a*g+o*R+l*D,r[6]=a*m+o*E+l*U,r[1]=c*y+f*L+d*F,r[4]=c*g+f*R+d*D,r[7]=c*m+f*E+d*U,r[2]=h*y+p*L+x*F,r[5]=h*g+p*R+x*D,r[8]=h*m+p*E+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*r,p=c*r-a*l,x=t*d+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*c-f*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new Pt;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fm(){let i=na("canvas");return i.style.display="block",i}var np={};function mr(i){i in np||(np[i]=!0,console.warn(i))}function dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ip=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ka:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var Vt=Dg();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,Kl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kr===void 0&&(kr=na("canvas")),kr.width=e.width,kr.height=e.height;let n=kr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,Ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Vn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cs,s=Cs,r=ri,a=Fs,o=jn,l=Vi,c=i.DEFAULT_ANISOTROPY,f=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=fa(),this.name="",this.source=new Ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=yf;Vn.DEFAULT_ANISOTROPY=1;var jt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(p+1)/2,F=(m+1)/2,D=(f+h)/4,U=(d+y)/4,z=(x+g)/4;return R>E&&R>F?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=D/n,r=U/n):E>F?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=D/s,r=z/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=U/r,s=z/r),this.set(n,s,r,t),this}let L=Math.sqrt((g-x)*(g-x)+(d-y)*(d-y)+(h-f)*(h-f));return Math.abs(L)<.001&&(L=1),this.x=(g-x)/L,this.y=(d-y)/L,this.z=(h-f)/L,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qa=class extends Vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(d!==y||l!==h||c!==p||f!==x){let g=1-o,m=l*h+c*p+f*x+d*y,L=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let F=Math.sqrt(R),D=Math.atan2(F,m*L);g=Math.sin(g*D)/F,o=Math.sin(o*D)/F}let E=o*L;if(l=l*g+h*E,c=c*g+p*E,f=f*g+x*E,d=d*g+y*E,g===1-o){let F=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=F,c*=F,f*=F,d*=F}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+f*d+l*p-c*h,e[t+1]=l*x+f*h+c*d-o*p,e[t+2]=c*x+f*p+o*h-l*d,e[t+3]=f*x-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d-h*p*x;break;case"YXZ":this._x=h*f*d+c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d+h*p*x;break;case"ZXY":this._x=h*f*d-c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d-h*p*x;break;case"ZYX":this._x=h*f*d-c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d+h*p*x;break;case"YZX":this._x=h*f*d+c*p*x,this._y=c*p*d+h*f*x,this._z=c*f*x-h*p*d,this._w=c*f*d-h*p*x;break;case"XZY":this._x=h*f*d-c*p*x,this._y=c*p*d-h*f*x,this._z=c*f*x+h*p*d,this._w=c*f*d+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new O,rp=new Dn,Is=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),_l.subVectors(this.max,Ha),Hr.subVectors(e.a,Ha),Vr.subVectors(e.b,Ha),Gr.subVectors(e.c,Ha),bs.subVectors(Vr,Hr),Ss.subVectors(Gr,Vr),$s.subVectors(Hr,Gr);let t=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-$s.z,$s.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,$s.z,0,-$s.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-$s.y,$s.x,0];return!Fh(t,Hr,Vr,Gr,_l)||(t=[1,0,0,0,1,0,0,0,1],!Fh(t,Hr,Vr,Gr,_l))?!1:(yl.crossVectors(bs,Ss),t=[yl.x,yl.y,yl.z],Fh(t,Hr,Vr,Gr,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$i=[new O,new O,new O,new O,new O,new O,new O,new O],wi=new O,xl=new Is,Hr=new O,Vr=new O,Gr=new O,bs=new O,Ss=new O,$s=new O,Ha=new O,_l=new O,yl=new O,Js=new O;function Fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),f=n.dot(Js);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ng=new Is,Va=new O,Nh=new O,Ls=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Nh)),this.expandByPoint(Va.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new O,Bh=new O,Ml=new O,ws=new O,Oh=new O,bl=new O,zh=new O,ar=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=ws.dot(this.direction),l=-ws.dot(Ml),c=ws.lengthSq(),f=Math.abs(1-a*a),d,h,p,x;if(f>0)if(d=a*l-o,h=a*o-l,x=r*f,d>=0)if(h>=-x)if(h<=x){let y=1/f;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bh).addScaledVector(Ml,h),p}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){Oh.subVectors(t,e),bl.subVectors(n,e),zh.crossVectors(Oh,bl);let a=this.direction.dot(zh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,e);let l=o*this.direction.dot(bl.crossVectors(ws,bl));if(l<0)return null;let c=o*this.direction.dot(Oh.cross(ws));if(c<0||l+c>a)return null;let f=-o*ws.dot(zh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class i{constructor(e,t,n,s,r,a,o,l,c,f,d,h,p,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,d,h,p,x,y,g)}set(e,t,n,s,r,a,o,l,c,f,d,h,p,x,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=h,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*d,x=o*f,y=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+x*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*d,x=c*f,y=c*d;t[0]=h+y*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-x,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*d,x=c*f,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*f,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*d,x=o*f,y=o*d;t[0]=l*f,t[4]=x*c-p,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*f,t[4]=y-h*d,t[8]=x*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+y,t[5]=a*f,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*f,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,Og)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Es.crossVectors(n,ii),Es.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Es.crossVectors(n,ii)),Es.normalize(),Sl.crossVectors(ii,Es),s[0]=Es.x,s[4]=Sl.x,s[8]=ii.x,s[1]=Es.y,s[5]=Sl.y,s[9]=ii.y,s[2]=Es.z,s[6]=Sl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],p=n[13],x=n[2],y=n[6],g=n[10],m=n[14],L=n[3],R=n[7],E=n[11],F=n[15],D=s[0],U=s[4],z=s[8],T=s[12],w=s[1],I=s[5],ie=s[9],Y=s[13],J=s[2],Z=s[6],j=s[10],fe=s[14],Q=s[3],Re=s[7],qe=s[11],Ue=s[15];return r[0]=a*D+o*w+l*J+c*Q,r[4]=a*U+o*I+l*Z+c*Re,r[8]=a*z+o*ie+l*j+c*qe,r[12]=a*T+o*Y+l*fe+c*Ue,r[1]=f*D+d*w+h*J+p*Q,r[5]=f*U+d*I+h*Z+p*Re,r[9]=f*z+d*ie+h*j+p*qe,r[13]=f*T+d*Y+h*fe+p*Ue,r[2]=x*D+y*w+g*J+m*Q,r[6]=x*U+y*I+g*Z+m*Re,r[10]=x*z+y*ie+g*j+m*qe,r[14]=x*T+y*Y+g*fe+m*Ue,r[3]=L*D+R*w+E*J+F*Q,r[7]=L*U+R*I+E*Z+F*Re,r[11]=L*z+R*ie+E*j+F*qe,r[15]=L*T+R*Y+E*fe+F*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],p=e[14],x=e[3],y=e[7],g=e[11],m=e[15];return x*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*p-n*l*p)+y*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*f-r*l*f)+g*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*f-n*c*f)+m*(-s*o*f-t*l*d+t*o*h+s*a*d-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],p=e[11],x=e[12],y=e[13],g=e[14],m=e[15],L=d*g*c-y*h*c+y*l*p-o*g*p-d*l*m+o*h*m,R=x*h*c-f*g*c-x*l*p+a*g*p+f*l*m-a*h*m,E=f*y*c-x*d*c+x*o*p-a*y*p-f*o*m+a*d*m,F=x*d*l-f*y*l-x*o*h+a*y*h+f*o*g-a*d*g,D=t*L+n*R+s*E+r*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=L*U,e[1]=(y*h*r-d*g*r-y*s*p+n*g*p+d*s*m-n*h*m)*U,e[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*m+n*l*m)*U,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*p-n*l*p)*U,e[4]=R*U,e[5]=(f*g*r-x*h*r+x*s*p-t*g*p-f*s*m+t*h*m)*U,e[6]=(x*l*r-a*g*r-x*s*c+t*g*c+a*s*m-t*l*m)*U,e[7]=(a*h*r-f*l*r+f*s*c-t*h*c-a*s*p+t*l*p)*U,e[8]=E*U,e[9]=(x*d*r-f*y*r-x*n*p+t*y*p+f*n*m-t*d*m)*U,e[10]=(a*y*r-x*o*r+x*n*c-t*y*c-a*n*m+t*o*m)*U,e[11]=(f*o*r-a*d*r-f*n*c+t*d*c+a*n*p-t*o*p)*U,e[12]=F*U,e[13]=(f*y*s-x*d*s+x*n*h-t*y*h-f*n*g+t*d*g)*U,e[14]=(x*o*s-a*y*s-x*n*l+t*y*l+a*n*g-t*o*g)*U,e[15]=(a*d*s-f*o*s+f*n*l-t*d*l-a*n*h+t*o*h)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,h=r*c,p=r*f,x=r*d,y=a*f,g=a*d,m=o*d,L=l*c,R=l*f,E=l*d,F=n.x,D=n.y,U=n.z;return s[0]=(1-(y+m))*F,s[1]=(p+E)*F,s[2]=(x-R)*F,s[3]=0,s[4]=(p-E)*D,s[5]=(1-(h+m))*D,s[6]=(g+L)*D,s[7]=0,s[8]=(x+R)*U,s[9]=(g-L)*U,s[10]=(1-(h+y))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),o=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ei.copy(this);let c=1/r,f=1/a,d=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=f,Ei.elements[5]*=f,Ei.elements[6]*=f,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zi){let l=this.elements,c=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),p,x;if(o===zi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===$a)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zi){let l=this.elements,c=1/(t-e),f=1/(n-s),d=1/(a-r),h=(t+e)*c,p=(n+s)*f,x,y;if(o===zi)x=(a+r)*d,y=-2*d;else if(o===$a)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new O,Ei=new un,Bg=new O(0,0,0),Og=new O(1,1,1),Es=new O,Sl=new O,ii=new O,ap=new un,op=new Dn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,lp=new O,Xr=new Dn,Qi=new un,wl=new O,Ga=new O,kg=new O,Hg=new Dn,cp=new O(1,0,0),up=new O(0,1,0),hp=new O(0,0,1),fp={type:"added"},Vg={type:"removed"},qr={type:"childadded",child:null},kh={type:"childremoved",child:null},Qn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new xi,n=new Dn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new Pt}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wl.copy(e):wl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ga,wl,this.up):Qi.lookAt(wl,Ga,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fp),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),kh.child=e,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fp),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qn.DEFAULT_UP=new O(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new O,ji=new O,Hh=new O,es=new O,Zr=new O,Yr=new O,dp=new O,Vh=new O,Gh=new O,Wh=new O,Xh=new jt,qh=new jt,Zh=new jt,Rs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),ji.subVectors(n,t),Hh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(ji),l=Ti.dot(Hh),c=ji.dot(ji),f=ji.dot(Hh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Zh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,n),Zh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Zh,r.z),a}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),ji.subVectors(e,t),Ti.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ti.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,n),Yr.subVectors(r,n),Vh.subVectors(e,n);let l=Zr.dot(Vh),c=Yr.dot(Vh);if(l<=0&&c<=0)return t.copy(n);Gh.subVectors(e,s);let f=Zr.dot(Gh),d=Yr.dot(Gh);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Zr,a);Wh.subVectors(e,r);let p=Zr.dot(Wh),x=Yr.dot(Wh);if(x>=0&&p<=x)return t.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Yr,o);let g=f*x-p*d;if(g<=0&&d-f>=0&&p-x>=0)return dp.subVectors(r,s),o=(d-f)/(d-f+(p-x)),t.copy(s).addScaledVector(dp,o);let m=1/(g+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(Zr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},El={h:0,s:0,l:0};function Yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var wt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Vt.workingColorSpace){if(e=Lg(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yh(a,r,e+1/3),this.g=Yh(a,r,e),this.b=Yh(a,r,e-1/3)}return Vt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Vt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Nt(zn.r*255,0,255))*65536+Math.round(Nt(zn.g*255,0,255))*256+Math.round(Nt(zn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Ln){Vt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(El);let n=Ih(Ts.h,El.h,t),s=Ih(Ts.s,El.s,t),r=Ih(Ts.l,El.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new wt;wt.NAMES=gm;var Gg=0,is=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=nr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ta,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},or=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new O,Tl=new Me,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ka(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ka(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ka(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ka(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ka(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),s=Jn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),s=Jn(s,this.array),r=Jn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==of&&(e.usage=this.usage),e}};var ja=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wg=0,mi=new un,Kh=new Qn,Kr=new O,si=new Is,Wa=new Is,In=new O,$t=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?eo:ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(si.min,Wa.min),si.expandByPoint(In),In.addVectors(si.max,Wa.max),si.expandByPoint(In)):(si.expandByPoint(Wa.min),si.expandByPoint(Wa.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)In.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(e,c),In.add(Kr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new O,l[z]=new O;let c=new O,f=new O,d=new O,h=new Me,p=new Me,x=new Me,y=new O,g=new O;function m(z,T,w){c.fromBufferAttribute(n,z),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,w),h.fromBufferAttribute(r,z),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,w),f.sub(c),d.sub(c),p.sub(h),x.sub(h);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(y.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),o[z].add(y),o[T].add(y),o[w].add(y),l[z].add(g),l[T].add(g),l[w].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let z=0,T=L.length;z<T;++z){let w=L[z],I=w.start,ie=w.count;for(let Y=I,J=I+ie;Y<J;Y+=3)m(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let R=new O,E=new O,F=new O,D=new O;function U(z){F.fromBufferAttribute(s,z),D.copy(F);let T=o[z];R.copy(T),R.sub(F.multiplyScalar(F.dot(T))).normalize(),E.crossVectors(D,T);let I=E.dot(l[z])<0?-1:1;a.setXYZW(z,R.x,R.y,R.z,I)}for(let z=0,T=L.length;z<T;++z){let w=L[z],I=w.start,ie=w.count;for(let Y=I,J=I+ie;Y<J;Y+=3)U(e.getX(Y+0)),U(e.getX(Y+1)),U(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,f=new O,d=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,x=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let m=0;m<f;m++)h[x++]=c[p++]}return new _t(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pp=new un,Qs=new ar,Al=new Ls,mp=new O,Rl=new O,Cl=new O,Pl=new O,$h=new O,Il=new O,gp=new O,Ll=new O,Kt=class extends Qn{constructor(e=new $t,t=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&($h.fromBufferAttribute(d,e),a?Il.addScaledVector($h,f):Il.addScaledVector($h.sub(t),f))}t.add(Il)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Al.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Al,mp)===null||Qs.origin.distanceToSquared(mp)>(e.far-e.near)**2))&&(pp.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(pp),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=a[g.materialIndex],L=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let E=L,F=R;E<F;E+=3){let D=o.getX(E),U=o.getX(E+1),z=o.getX(E+2);s=Dl(this,m,e,n,c,f,d,D,U,z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let L=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=Dl(this,a,e,n,c,f,d,L,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=a[g.materialIndex],L=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=L,F=R;E<F;E+=3){let D=E,U=E+1,z=E+2;s=Dl(this,m,e,n,c,f,d,D,U,z),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let L=g,R=g+1,E=g+2;s=Dl(this,a,e,n,c,f,d,L,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Xg(i,e,t,n,s,r,a,o){let l;if(e.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;Ll.copy(o),Ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:i}}function Dl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Rl),i.getVertexPosition(l,Cl),i.getVertexPosition(c,Pl);let f=Xg(i,e,t,n,Rl,Cl,Pl,gp);if(f){let d=new O;Rs.getBarycoord(gp,Rl,Cl,Pl,d),s&&(f.uv=Rs.getInterpolatedAttribute(s,o,l,c,d,new Me)),r&&(f.uv1=Rs.getInterpolatedAttribute(r,o,l,c,d,new Me)),a&&(f.normal=Rs.getInterpolatedAttribute(a,o,l,c,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Rs.getNormal(Rl,Cl,Pl,h.normal),f.face=h,f.barycoord=d}return f}var sa=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(y,g,m,L,R,E,F,D,U,z,T){let w=E/U,I=F/z,ie=E/2,Y=F/2,J=D/2,Z=U+1,j=z+1,fe=0,Q=0,Re=new O;for(let qe=0;qe<j;qe++){let Ue=qe*I-Y;for(let We=0;We<Z;We++){let Bt=We*w-ie;Re[y]=Bt*L,Re[g]=Ue*R,Re[m]=J,c.push(Re.x,Re.y,Re.z),Re[y]=0,Re[g]=0,Re[m]=D>0?1:-1,f.push(Re.x,Re.y,Re.z),d.push(We/U),d.push(1-qe/z),fe+=1}}for(let qe=0;qe<z;qe++)for(let Ue=0;Ue<U;Ue++){let We=h+Ue+Z*qe,Bt=h+Ue+Z*(qe+1),le=h+(Ue+1)+Z*(qe+1),Se=h+(Ue+1)+Z*qe;l.push(We,Bt,Se),l.push(Bt,le,Se),Q+=6}o.addGroup(p,Q,T),p+=Q,h+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function qg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var as={clone:gr,merge:Wn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},to=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new O,vp=new Me,xp=new Me,kn=class extends to{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,vp,xp),t.subVectors(xp,vp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ph*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Jr=1,Ql=class extends Qn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn($r,Jr,e,t);s.layers=this.layers,this.add(s);let r=new kn($r,Jr,e,t);r.layers=this.layers,this.add(r);let a=new kn($r,Jr,e,t);a.layers=this.layers,this.add(a);let o=new kn($r,Jr,e,t);o.layers=this.layers,this.add(o);let l=new kn($r,Jr,e,t);l.layers=this.layers,this.add(l);let c=new kn($r,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},no=class extends Vn{constructor(e,t,n,s,r,a,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jl=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sa(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new Kt(s,r),o=t.minFilter;return t.minFilter===Fs&&(t.minFilter=ri),new Ql(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var io=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ra=class extends Vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Hn,f=Hn,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jh=new O,Kg=new O,$g=new Pt,gi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jh.subVectors(n,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$g.getNormalMatrix(e),s=this.coplanarPoint(Jh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new Ls,Ul=new O,so=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],h=s[7],p=s[8],x=s[9],y=s[10],g=s[11],m=s[12],L=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,h-c,g-p,E-m).normalize(),n[1].setComponents(l+r,h+c,g+p,E+m).normalize(),n[2].setComponents(l+a,h+f,g+x,E+L).normalize(),n[3].setComponents(l-a,h-f,g-x,E-L).normalize(),n[4].setComponents(l-o,h-d,g-y,E-R).normalize(),t===zi)n[5].setComponents(l+o,h+d,g+y,E+R).normalize();else if(t===$a)n[5].setComponents(o,d,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){return js.center.set(0,0,0),js.radius=.7071067811865476,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ec=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new O,nc=new O,_p=new un,Xa=new ar,Fl=new Ls,Qh=new O,yp=new O,ic=class extends Qn{constructor(e=new $t,t=new ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tc.fromBufferAttribute(t,s-1),nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;_p.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(_p);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=c){let m=f.getX(y),L=f.getX(y+1),R=Nl(this,e,Xa,l,m,L);R&&t.push(R)}if(this.isLineLoop){let y=f.getX(x-1),g=f.getX(p),m=Nl(this,e,Xa,l,y,g);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let y=p,g=x-1;y<g;y+=c){let m=Nl(this,e,Xa,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Nl(this,e,Xa,l,x-1,p);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nl(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),nc.fromBufferAttribute(a,r),t.distanceSqToSegment(tc,nc,Qh,yp)>n)return;Qh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qh);if(!(l<e.near||l>e.far))return{distance:l,point:yp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new O,bp=new O,ki=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),bp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(bp);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sc=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sp=new un,lf=new ar,Bl=new Ls,Ol=new O,Ai=class extends Qn{constructor(e=new $t,t=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;Sp.copy(s).invert(),lf.copy(e.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=h,y=p;x<y;x++){let g=c.getX(x);Ol.fromBufferAttribute(d,g),wp(Ol,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=h,y=p;x<y;x++)Ol.fromBufferAttribute(d,x),wp(Ol,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wp(i,e,t,n,s,r,a){let o=lf.distanceSqToPoint(i);if(o<t){let l=new O;lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ri=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ro=class extends Vn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:ri,this.magFilter=r!==void 0?r:ri,this.generateMipmaps=!1;let f=this;function d(){f.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var ao=class extends Vn{constructor(e,t,n,s,r,a,o,l,c,f=tr){if(f!==tr&&f!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===tr&&(n=Ns),n===void 0&&f===sr&&(n=pr),super(null,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Hn,this.minFilter=l!==void 0?l:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,p=(a-f)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],a=[],o=new O,l=new un;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*f-p*d+this.aX,c=h*d+p*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ff(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,p*=f,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var zl=new O,jh=new Ff,ef=new Ff,tf=new Ff,ac=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(zl.subVectors(s[0],s[1]).add(s[0]),c=zl);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(zl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=zl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(f),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),jh.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,x,y,g),ef.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,x,y,g),tf.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,x,y,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),ef.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),tf.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return n.set(jh.calc(l),ef.calc(l),tf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ep(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jg(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function jg(i,e){return i*i*e}function qa(i,e,t,n){return Jg(i,e)+Qg(i,t)+jg(i,n)}function e0(i,e){let t=1-i;return t*t*t*e}function t0(i,e){let t=1-i;return 3*t*t*i*e}function n0(i,e){return 3*(1-i)*i*i*e}function i0(i,e){return i*i*i*e}function Za(i,e,t,n,s){return e0(i,e)+t0(i,t)+n0(i,n)+i0(i,s)}var oo=class extends ai{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends ai{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends ai{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends ai{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends ai{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends ai{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ep(o,l.x,c.x,f.x,d.x),Ep(o,l.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:ac,CubicBezierCurve:oo,CubicBezierCurve3:oc,EllipseCurve:aa,LineCurve:lo,LineCurve3:lc,QuadraticBezierCurve:co,QuadraticBezierCurve3:cc,SplineCurve:uo}),uc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cf[s.type]().fromJSON(s))}return this}},ho=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new co(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new oo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new aa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fo=class i extends $t{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new O,h=new Me,p=new O,x=new O,y=new O,g=0,m=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:g=e[L+1].x-e[L].x,m=e[L+1].y-e[L].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[L+1].x-e[L].x,m=e[L+1].y-e[L].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let L=0;L<=t;L++){let R=n+L*f*s,E=Math.sin(R),F=Math.cos(R);for(let D=0;D<=e.length-1;D++){d.x=e[D].x*E,d.y=e[D].y,d.z=e[D].x*F,a.push(d.x,d.y,d.z),h.x=L/t,h.y=D/(e.length-1),o.push(h.x,h.y);let U=l[3*D+0]*E,z=l[3*D+1],T=l[3*D+0]*F;c.push(U,z,T)}}for(let L=0;L<t;L++)for(let R=0;R<e.length-1;R++){let E=R+L*e.length,F=E,D=E+e.length,U=E+e.length+1,z=E+1;r.push(F,D,z),r.push(U,z,D)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var po=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],p=[],x=0,y=[],g=n/2,m=0;L(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2));function L(){let E=new O,F=new O,D=0,U=(t-e)/n;for(let z=0;z<=r;z++){let T=[],w=z/r,I=w*(t-e)+e;for(let ie=0;ie<=s;ie++){let Y=ie/s,J=Y*l+o,Z=Math.sin(J),j=Math.cos(J);F.x=I*Z,F.y=-w*n+g,F.z=I*j,d.push(F.x,F.y,F.z),E.set(Z,U,j).normalize(),h.push(E.x,E.y,E.z),p.push(Y,1-w),T.push(x++)}y.push(T)}for(let z=0;z<s;z++)for(let T=0;T<r;T++){let w=y[T][z],I=y[T+1][z],ie=y[T+1][z+1],Y=y[T][z+1];(e>0||T!==0)&&(f.push(w,I,Y),D+=3),(t>0||T!==r-1)&&(f.push(I,ie,Y),D+=3)}c.addGroup(m,D,0),m+=D}function R(E){let F=x,D=new Me,U=new O,z=0,T=E===!0?e:t,w=E===!0?1:-1;for(let ie=1;ie<=s;ie++)d.push(0,g*w,0),h.push(0,w,0),p.push(.5,.5),x++;let I=x;for(let ie=0;ie<=s;ie++){let J=ie/s*l+o,Z=Math.cos(J),j=Math.sin(J);U.x=T*j,U.y=g*w,U.z=T*Z,d.push(U.x,U.y,U.z),h.push(0,w,0),D.x=Z*.5+.5,D.y=j*.5*w+.5,p.push(D.x,D.y),x++}for(let ie=0;ie<s;ie++){let Y=F+ie,J=I+ie;E===!0?f.push(J,J+1,Y):f.push(J+1,J,Y),z+=3}c.addGroup(m,z,E===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=class extends ho{constructor(e){super(e),this.uuid=fa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ho().fromJSON(s))}return this}},s0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,f,d,h,p;if(n&&(r=c0(i,e,r,t)),i.length>80*t){o=c=i[0],l=f=i[1];for(let x=t;x<s;x+=t)d=i[x],h=i[x+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>f&&(f=h);p=Math.max(c-o,f-l),p=p!==0?32767/p:0}return mo(r,a,t,o,l,p,0),a}};function vm(i,e,t,n,s){let r,a;if(s===y0(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Tp(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Tp(r,i[r],i[r+1],a);return a&&xu(a,a.next)&&(vo(a),a=a.next),a}function lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xu(t,t.next)||hn(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&p0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?a0(i,n,s,r):r0(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),vo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=o0(lr(i),e,t),mo(i,e,t,n,s,r,2)):a===2&&l0(i,e,t,n,s,r):mo(lr(i),e,t,n,s,r,1);break}}}function r0(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,f=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,x=n.next;for(;x!==e;){if(x.x>=f&&x.x<=h&&x.y>=d&&x.y<=p&&Qr(s,o,r,l,a,c,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function a0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,h=a.y,p=o<l?o<c?o:c:l<c?l:c,x=f<d?f<h?f:h:d<h?d:h,y=o>l?o>c?o:c:l>c?l:c,g=f>d?f>h?f:h:d>h?d:h,m=uf(p,x,e,t,n),L=uf(y,g,e,t,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=m&&E&&E.z<=L;){if(R.x>=p&&R.x<=y&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&Qr(o,f,l,d,c,h,R.x,R.y)&&hn(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=p&&E.x<=y&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Qr(o,f,l,d,c,h,E.x,E.y)&&hn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=y&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&Qr(o,f,l,d,c,h,R.x,R.y)&&hn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=L;){if(E.x>=p&&E.x<=y&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&Qr(o,f,l,d,c,h,E.x,E.y)&&hn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function o0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!xu(s,r)&&xm(s,n,n.next,r)&&go(s,r)&&go(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),vo(n),vo(n.next),n=i=r),n=n.next}while(n!==i);return lr(n)}function l0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v0(a,o)){let l=_m(a,o);a=lr(a,a.next),l=lr(l,l.next),mo(a,e,t,n,s,r,0),mo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function c0(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=vm(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(g0(c));for(s.sort(u0),r=0;r<s.length;r++)t=h0(s[r],t);return t}function u0(i,e){return i.x-e.x}function h0(i,e){let t=f0(i,e);if(!t)return e;let n=_m(t,i);return lr(n,n.next),lr(t,t.next)}function f0(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,f=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Qr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),go(t,i)&&(d<f||d===f&&(t.x>s.x||t.x===s.x&&d0(s,t)))&&(s=t,f=d)),t=t.next;while(t!==o);return s}function d0(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function p0(i,e,t,n){let s=i;do s.z===0&&(s.z=uf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,m0(s)}function m0(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function uf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function g0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function v0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!x0(i,e)&&(go(i,e)&&go(e,i)&&_0(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||xu(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xu(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=Hl(hn(i,e,t)),r=Hl(hn(i,e,n)),a=Hl(hn(t,n,i)),o=Hl(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&kl(i,t,e)||r===0&&kl(i,n,e)||a===0&&kl(t,i,n)||o===0&&kl(t,e,n))}function kl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hl(i){return i>0?1:i<0?-1:0}function x0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function go(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function _0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=new hf(i.i,i.x,i.y),n=new hf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tp(i,e,t,n){let s=new hf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ea=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ap(e),Rp(n,e);let a=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rp(n,t[l]);let o=s0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xo=class i extends $t{constructor(e=new oa([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:M0,R,E=!1,F,D,U,z;m&&(R=m.getSpacedPoints(f),E=!0,h=!1,F=m.computeFrenetFrames(f,!1),D=new O,U=new O,z=new O),h||(g=0,p=0,x=0,y=0);let T=o.extractPoints(c),w=T.shape,I=T.holes;if(!ea.isClockWise(w)){w=w.reverse();for(let ce=0,he=I.length;ce<he;ce++){let C=I[ce];ea.isClockWise(C)&&(I[ce]=C.reverse())}}let Y=ea.triangulateShape(w,I),J=w;for(let ce=0,he=I.length;ce<he;ce++){let C=I[ce];w=w.concat(C)}function Z(ce,he,C){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(he,C)}let j=w.length,fe=Y.length;function Q(ce,he,C){let it,me,Be,Te=ce.x-he.x,dt=ce.y-he.y,Xe=C.x-ce.x,A=C.y-ce.y,M=Te*Te+dt*dt,W=Te*A-dt*Xe;if(Math.abs(W)>Number.EPSILON){let se=Math.sqrt(M),ge=Math.sqrt(Xe*Xe+A*A),oe=he.x-dt/se,rt=he.y+Te/se,Ce=C.x-A/ge,ke=C.y+Xe/ge,vt=((Ce-oe)*A-(ke-rt)*Xe)/(Te*A-dt*Xe);it=oe+Te*vt-ce.x,me=rt+dt*vt-ce.y;let Ae=it*it+me*me;if(Ae<=2)return new Me(it,me);Be=Math.sqrt(Ae/2)}else{let se=!1;Te>Number.EPSILON?Xe>Number.EPSILON&&(se=!0):Te<-Number.EPSILON?Xe<-Number.EPSILON&&(se=!0):Math.sign(dt)===Math.sign(A)&&(se=!0),se?(it=-dt,me=Te,Be=Math.sqrt(M)):(it=Te,me=dt,Be=Math.sqrt(M/2))}return new Me(it/Be,me/Be)}let Re=[];for(let ce=0,he=J.length,C=he-1,it=ce+1;ce<he;ce++,C++,it++)C===he&&(C=0),it===he&&(it=0),Re[ce]=Q(J[ce],J[C],J[it]);let qe=[],Ue,We=Re.concat();for(let ce=0,he=I.length;ce<he;ce++){let C=I[ce];Ue=[];for(let it=0,me=C.length,Be=me-1,Te=it+1;it<me;it++,Be++,Te++)Be===me&&(Be=0),Te===me&&(Te=0),Ue[it]=Q(C[it],C[Be],C[Te]);qe.push(Ue),We=We.concat(Ue)}for(let ce=0;ce<g;ce++){let he=ce/g,C=p*Math.cos(he*Math.PI/2),it=x*Math.sin(he*Math.PI/2)+y;for(let me=0,Be=J.length;me<Be;me++){let Te=Z(J[me],Re[me],it);we(Te.x,Te.y,-C)}for(let me=0,Be=I.length;me<Be;me++){let Te=I[me];Ue=qe[me];for(let dt=0,Xe=Te.length;dt<Xe;dt++){let A=Z(Te[dt],Ue[dt],it);we(A.x,A.y,-C)}}}let Bt=x+y;for(let ce=0;ce<j;ce++){let he=h?Z(w[ce],We[ce],Bt):w[ce];E?(U.copy(F.normals[0]).multiplyScalar(he.x),D.copy(F.binormals[0]).multiplyScalar(he.y),z.copy(R[0]).add(U).add(D),we(z.x,z.y,z.z)):we(he.x,he.y,0)}for(let ce=1;ce<=f;ce++)for(let he=0;he<j;he++){let C=h?Z(w[he],We[he],Bt):w[he];E?(U.copy(F.normals[ce]).multiplyScalar(C.x),D.copy(F.binormals[ce]).multiplyScalar(C.y),z.copy(R[ce]).add(U).add(D),we(z.x,z.y,z.z)):we(C.x,C.y,d/f*ce)}for(let ce=g-1;ce>=0;ce--){let he=ce/g,C=p*Math.cos(he*Math.PI/2),it=x*Math.sin(he*Math.PI/2)+y;for(let me=0,Be=J.length;me<Be;me++){let Te=Z(J[me],Re[me],it);we(Te.x,Te.y,d+C)}for(let me=0,Be=I.length;me<Be;me++){let Te=I[me];Ue=qe[me];for(let dt=0,Xe=Te.length;dt<Xe;dt++){let A=Z(Te[dt],Ue[dt],it);E?we(A.x,A.y+R[f-1].y,R[f-1].x+C):we(A.x,A.y,d+C)}}}le(),Se();function le(){let ce=s.length/3;if(h){let he=0,C=j*he;for(let it=0;it<fe;it++){let me=Y[it];Je(me[2]+C,me[1]+C,me[0]+C)}he=f+g*2,C=j*he;for(let it=0;it<fe;it++){let me=Y[it];Je(me[0]+C,me[1]+C,me[2]+C)}}else{for(let he=0;he<fe;he++){let C=Y[he];Je(C[2],C[1],C[0])}for(let he=0;he<fe;he++){let C=Y[he];Je(C[0]+j*f,C[1]+j*f,C[2]+j*f)}}n.addGroup(ce,s.length/3-ce,0)}function Se(){let ce=s.length/3,he=0;$e(J,he),he+=J.length;for(let C=0,it=I.length;C<it;C++){let me=I[C];$e(me,he),he+=me.length}n.addGroup(ce,s.length/3-ce,1)}function $e(ce,he){let C=ce.length;for(;--C>=0;){let it=C,me=C-1;me<0&&(me=ce.length-1);for(let Be=0,Te=f+g*2;Be<Te;Be++){let dt=j*Be,Xe=j*(Be+1),A=he+it+dt,M=he+me+dt,W=he+me+Xe,se=he+it+Xe;nt(A,M,W,se)}}}function we(ce,he,C){l.push(ce),l.push(he),l.push(C)}function Je(ce,he,C){st(ce),st(he),st(C);let it=s.length/3,me=L.generateTopUV(n,s,it-3,it-2,it-1);Ft(me[0]),Ft(me[1]),Ft(me[2])}function nt(ce,he,C,it){st(ce),st(he),st(it),st(he),st(C),st(it);let me=s.length/3,Be=L.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Ft(Be[0]),Ft(Be[1]),Ft(Be[3]),Ft(Be[1]),Ft(Be[2]),Ft(Be[3])}function st(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Ft(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return b0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cf[s.type]().fromJSON(s)),new i(n,e.options)}},M0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],f=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,f)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],d=e[n*3+2],h=e[s*3],p=e[s*3+1],x=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(h,1-x),new Me(y,1-m)]:[new Me(o,1-l),new Me(f,1-d),new Me(p,1-x),new Me(g,1-m)]}};function b0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ci=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=e/o,h=t/l,p=[],x=[],y=[],g=[];for(let m=0;m<f;m++){let L=m*h-a;for(let R=0;R<c;R++){let E=R*d-r;x.push(E,-L,0),y.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let L=0;L<o;L++){let R=L+c*m,E=L+c*(m+1),F=L+1+c*(m+1),D=L+1+c*m;p.push(R,E,D),p.push(E,F,D)}this.setIndex(p),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _o=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hc=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sf:r=e,o=2*t-n;break;case rf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sf:a=e,l=2*n-t;break;case rf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,g=y*x,m=-h*g+2*h*y-h*x,L=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,R=(-1-p)*g+(1.5+p)*y+.5*x,E=p*g-p*y;for(let F=0;F!==o;++F)r[F]=m*a[f+F]+L*a[c+F]+R*a[l+F]+E*a[d+F];return r}},pc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},mc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Zl;var Ds=class extends _i{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ya;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends _i{};gc.prototype.ValueTypeName="color";var vc=class extends _i{};vc.prototype.ValueTypeName="number";var xc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends _i{InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends _i{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Ya;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends _i{};_c.prototype.ValueTypeName="vector";var ff={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null}}},ym=new yc,la=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mc=class extends la{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ff.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=na("img");function l(){f(),ff.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){f(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Mo=class extends la{constructor(e){super(e)}load(e,t,n,s){let r=new Vn,a=new Mc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ca=class extends to{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var bc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ur=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Cp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Cp(){return performance.now()}var Nf="\\[\\]\\.:\\/",w0=new RegExp("["+Nf+"]","g"),Bf="[^"+Nf+"]",E0="[^"+Nf.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Bf),A0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bf),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bf),P0=new RegExp("^"+T0+A0+R0+C0+"$"),I0=["material","materials","bones","map"],df=class{constructor(e,t,n){let s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=df;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);var Pp=new un,bo=class{constructor(e,t,n=0,s=1/0){this.ray=new ar(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,n=[]){return pf(e,this,n,t),n.sort(Ip),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pf(e[s],this,n,t);return n.sort(Ip),n}};function Ip(i,e){return i.distance-e.distance}function pf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)pf(r[a],e,t,!0)}}function Of(i,e,t,n){let s=L0(n);switch(t){case wf:return i*e;case Tf:return i*e;case Af:return i*e*2;case Rf:return i*e/s.components*s.byteLength;case Gc:return i*e/s.components*s.byteLength;case Cf:return i*e*2/s.components*s.byteLength;case Wc:return i*e*2/s.components*s.byteLength;case Ef:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Xc:return i*e*4/s.components*s.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case qc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case $c:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Co:case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pf:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gu:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L0(i){switch(i){case Vi:case Mf:return{byteLength:1,components:1};case ha:case bf:case Zn:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case Ns:case kc:case yi:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Wm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U0(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<d.length;p++){let x=d[h],y=d[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){let y=d[p];i.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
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
#endif`,Dv=`struct PhysicalMaterial {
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
}`,Uv=`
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:F0,alphahash_pars_fragment:N0,alphamap_fragment:B0,alphamap_pars_fragment:O0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Z0,iridescence_fragment:Y0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:j0,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:sv,cube_uv_reflection_fragment:rv,defaultnormal_vertex:av,displacementmap_pars_vertex:ov,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:uv,colorspace_fragment:hv,colorspace_pars_fragment:fv,envmap_fragment:dv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Av,envmap_vertex:vv,fog_vertex:xv,fog_pars_vertex:_v,fog_fragment:yv,fog_pars_fragment:Mv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:Sv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Iv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Uv,lights_fragment_maps:Fv,lights_fragment_end:Nv,logdepthbuf_fragment:Bv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:kv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Zv,morphcolor_vertex:Yv,morphnormal_vertex:Kv,morphtarget_pars_vertex:$v,morphtarget_vertex:Jv,normal_fragment_begin:Qv,normal_fragment_maps:jv,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:ux,project_vertex:hx,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:vx,shadowmap_vertex:xx,shadowmask_pars_fragment:_x,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:bx,skinnormal_vertex:Sx,specularmap_fragment:wx,specularmap_pars_fragment:Ex,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Ux,background_frag:Fx,backgroundCube_vert:Nx,backgroundCube_frag:Bx,cube_vert:Ox,cube_frag:zx,depth_vert:kx,depth_frag:Hx,distanceRGBA_vert:Vx,distanceRGBA_frag:Gx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Zx,meshbasic_vert:Yx,meshbasic_frag:Kx,meshlambert_vert:$x,meshlambert_frag:Jx,meshmatcap_vert:Qx,meshmatcap_frag:jx,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:u_,shadow_frag:h_,sprite_vert:f_,sprite_frag:d_},ze={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Gi={basic:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new wt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new wt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Wn([ze.points,ze.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Wn([ze.common,ze.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Wn([ze.sprite,ze.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Wn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Wn([ze.lights,ze.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Gi.physical={uniforms:Wn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var _u={r:0,b:0,g:0},vr=new xi,p_=new un;function m_(i,e,t,n,s,r,a){let o=new wt(0),l=r===!0?0:1,c,f,d=null,h=0,p=null;function x(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function y(R){let E=!1,F=x(R);F===null?m(o,l):F&&F.isColor&&(m(F,1),E=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,E){let F=x(E);F&&(F.isCubeTexture||F.mapping===So)?(f===void 0&&(f=new Kt(new sa(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:gr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),vr.copy(E.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),f.material.uniforms.envMap.value=F,f.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(vr)),f.material.toneMapped=Vt.getTransfer(F.colorSpace)!==Yt,(d!==F||h!==F.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,d=F,h=F.version,p=i.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new Kt(new Ci(2,2),new At({name:"BackgroundMaterial",uniforms:gr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(F.colorSpace)!==Yt,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(d!==F||h!==F.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=F,h=F.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function m(R,E){R.getRGB(_u,Uf(i)),n.buffers.color.setClear(_u.r,_u.g,_u.b,E,a)}function L(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),l=E,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,m(o,l)},render:y,addToRenderList:g,dispose:L}}function g_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,I,ie,Y,J){let Z=!1,j=d(Y,ie,I);r!==j&&(r=j,c(r.object)),Z=p(w,Y,ie,J),Z&&x(w,Y,ie,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(w,I,ie,Y),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function d(w,I,ie){let Y=ie.wireframe===!0,J=n[w.id];J===void 0&&(J={},n[w.id]=J);let Z=J[I.id];Z===void 0&&(Z={},J[I.id]=Z);let j=Z[Y];return j===void 0&&(j=h(l()),Z[Y]=j),j}function h(w){let I=[],ie=[],Y=[];for(let J=0;J<t;J++)I[J]=0,ie[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:ie,attributeDivisors:Y,object:w,attributes:{},index:null}}function p(w,I,ie,Y){let J=r.attributes,Z=I.attributes,j=0,fe=ie.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let qe=J[Q],Ue=Z[Q];if(Ue===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Ue=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Ue=w.instanceColor)),qe===void 0||qe.attribute!==Ue||Ue&&qe.data!==Ue.data)return!0;j++}return r.attributesNum!==j||r.index!==Y}function x(w,I,ie,Y){let J={},Z=I.attributes,j=0,fe=ie.getAttributes();for(let Q in fe)if(fe[Q].location>=0){let qe=Z[Q];qe===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(qe=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(qe=w.instanceColor));let Ue={};Ue.attribute=qe,qe&&qe.data&&(Ue.data=qe.data),J[Q]=Ue,j++}r.attributes=J,r.attributesNum=j,r.index=Y}function y(){let w=r.newAttributes;for(let I=0,ie=w.length;I<ie;I++)w[I]=0}function g(w){m(w,0)}function m(w,I){let ie=r.newAttributes,Y=r.enabledAttributes,J=r.attributeDivisors;ie[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),J[w]!==I&&(i.vertexAttribDivisor(w,I),J[w]=I)}function L(){let w=r.newAttributes,I=r.enabledAttributes;for(let ie=0,Y=I.length;ie<Y;ie++)I[ie]!==w[ie]&&(i.disableVertexAttribArray(ie),I[ie]=0)}function R(w,I,ie,Y,J,Z,j){j===!0?i.vertexAttribIPointer(w,I,ie,J,Z):i.vertexAttribPointer(w,I,ie,Y,J,Z)}function E(w,I,ie,Y){y();let J=Y.attributes,Z=ie.getAttributes(),j=I.defaultAttributeValues;for(let fe in Z){let Q=Z[fe];if(Q.location>=0){let Re=J[fe];if(Re===void 0&&(fe==="instanceMatrix"&&w.instanceMatrix&&(Re=w.instanceMatrix),fe==="instanceColor"&&w.instanceColor&&(Re=w.instanceColor)),Re!==void 0){let qe=Re.normalized,Ue=Re.itemSize,We=e.get(Re);if(We===void 0)continue;let Bt=We.buffer,le=We.type,Se=We.bytesPerElement,$e=le===i.INT||le===i.UNSIGNED_INT||Re.gpuType===kc;if(Re.isInterleavedBufferAttribute){let we=Re.data,Je=we.stride,nt=Re.offset;if(we.isInstancedInterleavedBuffer){for(let st=0;st<Q.locationSize;st++)m(Q.location+st,we.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let st=0;st<Q.locationSize;st++)g(Q.location+st);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let st=0;st<Q.locationSize;st++)R(Q.location+st,Ue/Q.locationSize,le,qe,Je*Se,(nt+Ue/Q.locationSize*st)*Se,$e)}else{if(Re.isInstancedBufferAttribute){for(let we=0;we<Q.locationSize;we++)m(Q.location+we,Re.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let we=0;we<Q.locationSize;we++)g(Q.location+we);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let we=0;we<Q.locationSize;we++)R(Q.location+we,Ue/Q.locationSize,le,qe,Ue*Se,Ue/Q.locationSize*we*Se,$e)}}else if(j!==void 0){let qe=j[fe];if(qe!==void 0)switch(qe.length){case 2:i.vertexAttrib2fv(Q.location,qe);break;case 3:i.vertexAttrib3fv(Q.location,qe);break;case 4:i.vertexAttrib4fv(Q.location,qe);break;default:i.vertexAttrib1fv(Q.location,qe)}}}}L()}function F(){z();for(let w in n){let I=n[w];for(let ie in I){let Y=I[ie];for(let J in Y)f(Y[J].object),delete Y[J];delete I[ie]}delete n[w]}}function D(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let ie in I){let Y=I[ie];for(let J in Y)f(Y[J].object),delete Y[J];delete I[ie]}delete n[w.id]}function U(w){for(let I in n){let ie=n[I];if(ie[w.id]===void 0)continue;let Y=ie[w.id];for(let J in Y)f(Y[J].object),delete Y[J];delete ie[w.id]}}function z(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:g,disableUnusedAttributes:L}}function v_(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];t.update(p,n,1)}function l(c,f,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],f[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let x=0;for(let y=0;y<d;y++)x+=f[y]*h[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==jn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let z=U===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Vi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==yi&&!z)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=x>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:L,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:F,maxSamples:D}}function __(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,p){let x=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?f(null):c();else{let L=r?0:n,R=L*4,E=m.clippingState||null;l.value=E,E=f(x,h,R,p);for(let F=0;F!==R;++F)E[F]=t[F];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=L}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,p,x){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,L=h.matrixWorldInverse;o.getNormalMatrix(L),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,E=p;R!==y;++R,E+=4)a.copy(d[R]).applyMatrix4(L,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function y_(i){let e=new WeakMap;function t(a,o){return o===Bc?a.mapping=fr:o===Oc&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bc||o===Oc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pa=4,Mm=[.125,.215,.35,.446,.526,.582],yr=20,zf=new ca,bm=new wt,kf=null,Hf=0,Vf=0,Gf=!1,_r=(1+Math.sqrt(5))/2,da=1/_r,Sm=[new O(-_r,da,0),new O(_r,da,0),new O(-da,0,_r),new O(da,0,_r),new O(0,_r,-da),new O(0,_r,da),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],bu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){kf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kf,Hf,Vf),this._renderer.xr.enabled=Gf,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Zn,format:jn,colorSpace:rr,depthBuffer:!1},s=wm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=b_(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,zf)}_sceneToCubeUV(e,t,n,s){let o=new kn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(bm),f.toneMapping=ss,f.autoClear=!1;let p=new or({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new Kt(new sa,p),y=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,y=!0):(p.color.copy(bm),y=!0);for(let m=0;m<6;m++){let L=m%3;L===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):L===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let R=this._cubeSize;yu(s,L*R,m>2?R:0,R,R),f.setRenderTarget(s),y&&f.render(x,o),f.render(e,o)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fr||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;yu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,zf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sm[(s-r-1)%Sm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Kt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yr-1),y=r/x,g=isFinite(r)?1+Math.floor(f*y):yr;g>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);let m=[],L=0;for(let U=0;U<yr;++U){let z=U/y,T=Math.exp(-z*z/2);m.push(T),U===0?L+=T:U<g&&(L+=2*T)}for(let U=0;U<m.length;U++)m[U]=m[U]/L;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:R}=this;h.dTheta.value=x,h.mipInt.value=R-n;let E=this._sizeLods[s],F=3*E*(s>R-pa?s-R+pa:0),D=4*(this._cubeSize-E);yu(t,F,D,3*E,2*E),l.setRenderTarget(t),l.render(d,zf)}};function M_(i){let e=[],t=[],n=[],s=i,r=i-pa+1+Mm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-pa?l=Mm[a-i+pa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,x=6,y=3,g=2,m=1,L=new Float32Array(y*x*p),R=new Float32Array(g*x*p),E=new Float32Array(m*x*p);for(let D=0;D<p;D++){let U=D%3*2/3-1,z=D>2?0:-1,T=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];L.set(T,y*x*D),R.set(h,g*x*D);let w=[D,D,D,D,D,D];E.set(w,m*x*D)}let F=new $t;F.setAttribute("position",new _t(L,y)),F.setAttribute("uv",new _t(R,g)),F.setAttribute("faceIndex",new _t(E,m)),e.push(F),s>pa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wm(i,e,t){let n=new Sn(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b_(i,e,t){let n=new Float32Array(yr),s=new O(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jf(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Em(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jf(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Tm(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function jf(){return`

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
	`}function S_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bc||l===Oc,f=l===fr||l===dr;if(c||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new bu(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new bu(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function w_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,x=d.attributes.position,y=0;if(p!==null){let L=p.array;y=p.version;for(let R=0,E=L.length;R<E;R+=3){let F=L[R+0],D=L[R+1],U=L[R+2];h.push(F,D,D,U,U,F)}}else if(x!==void 0){let L=x.array;y=x.version;for(let R=0,E=L.length/3-1;R<E;R+=3){let F=R+0,D=R+1,U=R+2;h.push(F,D,D,U,U,F)}}else return;let g=new(Df(h)?eo:ja)(h,1);g.version=y;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function T_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function c(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,h*a,x),t.update(p,n,x))}function f(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,n,1)}function d(h,p,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/a,p[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,y,0,x);let m=0;for(let L=0;L<x;L++)m+=p[L]*y[L];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function A_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function R_(i,e,t){let n=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],L=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let E=o.attributes.position.count*R,F=1;E>e.maxTextureSize&&(F=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let D=new Float32Array(E*F*4*d),U=new Qa(D,E,F,d);U.type=yi,U.needsUpdate=!0;let z=R*4;for(let w=0;w<d;w++){let I=g[w],ie=m[w],Y=L[w],J=E*F*4*w;for(let Z=0;Z<I.count;Z++){let j=Z*z;p===!0&&(s.fromBufferAttribute(I,Z),D[J+j+0]=s.x,D[J+j+1]=s.y,D[J+j+2]=s.z,D[J+j+3]=0),x===!0&&(s.fromBufferAttribute(ie,Z),D[J+j+4]=s.x,D[J+j+5]=s.y,D[J+j+6]=s.z,D[J+j+7]=0),y===!0&&(s.fromBufferAttribute(Y,Z),D[J+j+8]=s.x,D[J+j+9]=s.y,D[J+j+10]=s.z,D[J+j+11]=Y.itemSize===4?s.w:1)}}h={count:d,texture:U,size:new Me(E,F)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function C_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Xm=new Vn,Am=new ao(1,1),qm=new Qa,Zm=new Jl,Ym=new no,Rm=[],Cm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Lm=new Float32Array(4);function ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wu(i,e){let t=Cm[e];t===void 0&&(t=new Int32Array(e),Cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;Lm.set(n),i.uniformMatrix2fv(this.addr,!1,Lm),Tn(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;Im.set(n),i.uniformMatrix3fv(this.addr,!1,Im),Tn(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;Pm.set(n),i.uniformMatrix4fv(this.addr,!1,Pm),Tn(t,n)}}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function H_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Am.compareFunction=If,r=Am):r=Xm,t.setTexture2D(e||r,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zm,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ym,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qm,s)}function K_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return U_;case 35675:return F_;case 35676:return N_;case 5124:case 35670:return B_;case 35667:case 35671:return O_;case 35668:case 35672:return z_;case 35669:case 35673:return k_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return Y_}}function $_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){let t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function Q_(i,e){let t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function ey(i,e){let t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ty(i,e){let t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ny(i,e){let t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iy(i,e){i.uniform1iv(this.addr,e)}function sy(i,e){i.uniform2iv(this.addr,e)}function ry(i,e){i.uniform3iv(this.addr,e)}function ay(i,e){i.uniform4iv(this.addr,e)}function oy(i,e){i.uniform1uiv(this.addr,e)}function ly(i,e){i.uniform2uiv(this.addr,e)}function cy(i,e){i.uniform3uiv(this.addr,e)}function uy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xm,r[a])}function fy(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zm,r[a])}function dy(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ym,r[a])}function py(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qm,r[a])}function my(i){switch(i){case 5126:return $_;case 35664:return J_;case 35665:return Q_;case 35666:return j_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var Xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}},qf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},Zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wf=/(\w+)(\])?(\[|\.)?/g;function Dm(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){let n=i.name,s=n.length;for(Wf.lastIndex=0;;){let r=Wf.exec(n),a=Wf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dm(t,c===void 0?new Xf(o,i,e):new qf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Zf(o),Dm(t,d)),t=d}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);gy(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vy=37297,xy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fm=new Pt;function yy(i){Vt._getMatrix(Fm,Vt.workingColorSpace,i);let e=`mat3( ${Fm.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(e),a)}else return s}function My(i,e){let t=yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function by(i,e){let t;switch(e){case Lc:t="Linear";break;case Dc:t="Reinhard";break;case Uc:t="Cineon";break;case Fc:t="ACESFilmic";break;case Nc:t="AgX";break;case ua:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mu=new O;function Sy(){Vt.getLuminanceCoefficients(Mu);let i=Mu.x.toFixed(4),e=Mu.y.toFixed(4),t=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Po(i){return i!==""}function Bm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(i){return i.replace(Ay,Cy)}var Ry=new Map;function Cy(i,e){let t=Dt[e];if(t===void 0){let n=Ry.get(e);if(n!==void 0)t=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yf(t)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(i){return i.replace(Py,Iy)}function Iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ly(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Up?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function Fy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _f:e="ENVMAP_BLENDING_MULTIPLY";break;case Jp:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ly(t),c=Dy(t),f=Uy(t),d=Fy(t),h=Ny(t),p=wy(t),x=Ey(r),y=s.createProgram(),g,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(g=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?Dt.tonemapping_pars_fragment:"",t.toneMapping!==ss?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=Yf(a),a=Bm(a,t),a=Om(a,t),o=Yf(o),o=Bm(o,t),o=Om(o,t),a=zm(a),o=zm(o),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=L+g+a,E=L+m+o,F=Um(s,s.VERTEX_SHADER,R),D=Um(s,s.FRAGMENT_SHADER,E);s.attachShader(y,F),s.attachShader(y,D),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(I){if(i.debug.checkShaderErrors){let ie=s.getProgramInfoLog(y).trim(),Y=s.getShaderInfoLog(F).trim(),J=s.getShaderInfoLog(D).trim(),Z=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,D);else{let fe=Nm(s,F,"vertex"),Q=Nm(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ie+`
`+fe+`
`+Q)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(Y===""||J==="")&&(j=!1);j&&(I.diagnostics={runnable:Z,programLog:ie,vertexShader:{log:Y,prefix:g},fragmentShader:{log:J,prefix:m}})}s.deleteShader(F),s.deleteShader(D),z=new ma(s,y),T=Ty(s,y)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,vy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=D,this}var Oy=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $f(e),t.set(e,n)),n}},$f=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};function zy(i,e,t,n,s,r,a){let o=new ia,l=new Kf,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,w,I,ie,Y){let J=ie.fog,Z=Y.geometry,j=T.isMeshStandardMaterial?ie.environment:null,fe=(T.isMeshStandardMaterial?t:e).get(T.envMap||j),Q=fe&&fe.mapping===So?fe.image.height:null,Re=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let qe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ue=qe!==void 0?qe.length:0,We=0;Z.morphAttributes.position!==void 0&&(We=1),Z.morphAttributes.normal!==void 0&&(We=2),Z.morphAttributes.color!==void 0&&(We=3);let Bt,le,Se,$e;if(Re){let Ht=Gi[Re];Bt=Ht.vertexShader,le=Ht.fragmentShader}else Bt=T.vertexShader,le=T.fragmentShader,l.update(T),Se=l.getVertexShaderID(T),$e=l.getFragmentShaderID(T);let we=i.getRenderTarget(),Je=i.state.buffers.depth.getReversed(),nt=Y.isInstancedMesh===!0,st=Y.isBatchedMesh===!0,Ft=!!T.map,ce=!!T.matcap,he=!!fe,C=!!T.aoMap,it=!!T.lightMap,me=!!T.bumpMap,Be=!!T.normalMap,Te=!!T.displacementMap,dt=!!T.emissiveMap,Xe=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,W=T.clearcoat>0,se=T.dispersion>0,ge=T.iridescence>0,oe=T.sheen>0,rt=T.transmission>0,Ce=M&&!!T.anisotropyMap,ke=W&&!!T.clearcoatMap,vt=W&&!!T.clearcoatNormalMap,Ae=W&&!!T.clearcoatRoughnessMap,je=ge&&!!T.iridescenceMap,mt=ge&&!!T.iridescenceThicknessMap,yt=oe&&!!T.sheenColorMap,Oe=oe&&!!T.sheenRoughnessMap,zt=!!T.specularMap,Et=!!T.specularColorMap,Ut=!!T.specularIntensityMap,N=rt&&!!T.transmissionMap,ye=rt&&!!T.thicknessMap,te=!!T.gradientMap,de=!!T.alphaMap,Ve=T.alphaTest>0,He=!!T.alphaHash,gt=!!T.extensions,rn=ss;T.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(rn=i.toneMapping);let mn={shaderID:Re,shaderType:T.type,shaderName:T.name,vertexShader:Bt,fragmentShader:le,defines:T.defines,customVertexShaderID:Se,customFragmentShaderID:$e,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:st,batchingColor:st&&Y._colorsTexture!==null,instancing:nt,instancingColor:nt&&Y.instanceColor!==null,instancingMorph:nt&&Y.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:rr,alphaToCoverage:!!T.alphaToCoverage,map:Ft,matcap:ce,envMap:he,envMapMode:he&&fe.mapping,envMapCubeUVHeight:Q,aoMap:C,lightMap:it,bumpMap:me,normalMap:Be,displacementMap:h&&Te,emissiveMap:dt,normalMapObjectSpace:Be&&T.normalMapType===sm,normalMapTangentSpace:Be&&T.normalMapType===im,metalnessMap:Xe,roughnessMap:A,anisotropy:M,anisotropyMap:Ce,clearcoat:W,clearcoatMap:ke,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ae,dispersion:se,iridescence:ge,iridescenceMap:je,iridescenceThicknessMap:mt,sheen:oe,sheenColorMap:yt,sheenRoughnessMap:Oe,specularMap:zt,specularColorMap:Et,specularIntensityMap:Ut,transmission:rt,transmissionMap:N,thicknessMap:ye,gradientMap:te,opaque:T.transparent===!1&&T.blending===nr&&T.alphaToCoverage===!1,alphaMap:de,alphaTest:Ve,alphaHash:He,combine:T.combine,mapUv:Ft&&y(T.map.channel),aoMapUv:C&&y(T.aoMap.channel),lightMapUv:it&&y(T.lightMap.channel),bumpMapUv:me&&y(T.bumpMap.channel),normalMapUv:Be&&y(T.normalMap.channel),displacementMapUv:Te&&y(T.displacementMap.channel),emissiveMapUv:dt&&y(T.emissiveMap.channel),metalnessMapUv:Xe&&y(T.metalnessMap.channel),roughnessMapUv:A&&y(T.roughnessMap.channel),anisotropyMapUv:Ce&&y(T.anisotropyMap.channel),clearcoatMapUv:ke&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:vt&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&y(T.sheenRoughnessMap.channel),specularMapUv:zt&&y(T.specularMap.channel),specularColorMapUv:Et&&y(T.specularColorMap.channel),specularIntensityMapUv:Ut&&y(T.specularIntensityMap.channel),transmissionMapUv:N&&y(T.transmissionMap.channel),thicknessMapUv:ye&&y(T.thicknessMap.channel),alphaMapUv:de&&y(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Be||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Z.attributes.uv&&(Ft||de),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Je,skinning:Y.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:We,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rn,decodeVideoTexture:Ft&&T.map.isVideoTexture===!0&&Vt.getTransfer(T.map.colorSpace)===Yt,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(T.emissiveMap.colorSpace)===Yt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Gn,flipSided:T.side===wn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:gt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&T.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)w.push(I),w.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(L(w,T),R(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function L(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function R(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function E(T){let w=x[T.type],I;if(w){let ie=Gi[w];I=as.clone(ie.uniforms)}else I=T.uniforms;return I}function F(T,w){let I;for(let ie=0,Y=f.length;ie<Y;ie++){let J=f[ie];if(J.cacheKey===w){I=J,++I.usedTimes;break}}return I===void 0&&(I=new By(i,w,T,r),f.push(I)),I}function D(T){if(--T.usedTimes===0){let w=f.indexOf(T);f[w]=f[f.length-1],f.pop(),T.destroy()}}function U(T){l.remove(T)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:E,acquireProgram:F,releaseProgram:D,releaseShaderCache:U,programs:f,dispose:z}}function ky(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,p,x,y,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:p,groupOrder:x,renderOrder:d.renderOrder,z:y,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=p,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=y,m.group=g),e++,m}function o(d,h,p,x,y,g){let m=a(d,h,p,x,y,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,h,p,x,y,g){let m=a(d,h,p,x,y,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,h){t.length>1&&t.sort(d||Hy),n.length>1&&n.sort(h||Hm),s.length>1&&s.sort(h||Hm)}function f(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vm,i.set(n,[a])):s>=r.length?(a=new Vm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new wt};break;case"SpotLight":t={position:new O,direction:new O,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){let e=new Gy,t=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new un,a=new un;function o(c){let f=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,x=0,y=0,g=0,m=0,L=0,R=0,E=0,F=0,D=0,U=0;c.sort(qy);for(let T=0,w=c.length;T<w;T++){let I=c[T],ie=I.color,Y=I.intensity,J=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=ie.r*Y,d+=ie.g*Y,h+=ie.b*Y;else if(I.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(I.sh.coefficients[j],Y);U++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let fe=I.shadow,Q=t.get(I);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,L++}n.directional[p]=j,p++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(ie).multiplyScalar(Y),j.distance=J,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[y]=j;let fe=I.shadow;if(I.map&&(n.spotLightMap[F]=I.map,F++,fe.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[y]=fe.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=Z,E++}y++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(ie).multiplyScalar(Y),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=j,g++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let fe=I.shadow,Q=t.get(I);Q.shadowIntensity=fe.intensity,Q.shadowBias=fe.bias,Q.shadowNormalBias=fe.normalBias,Q.shadowRadius=fe.radius,Q.shadowMapSize=fe.mapSize,Q.shadowCameraNear=fe.camera.near,Q.shadowCameraFar=fe.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=I.shadow.matrix,R++}n.point[x]=j,x++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(Y),j.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[m]=j,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let z=n.hash;(z.directionalLength!==p||z.pointLength!==x||z.spotLength!==y||z.rectAreaLength!==g||z.hemiLength!==m||z.numDirectionalShadows!==L||z.numPointShadows!==R||z.numSpotShadows!==E||z.numSpotMaps!==F||z.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+F-D,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=U,z.directionalLength=p,z.pointLength=x,z.spotLength=y,z.rectAreaLength=g,z.hemiLength=m,z.numDirectionalShadows=L,z.numPointShadows=R,z.numSpotShadows=E,z.numSpotMaps=F,z.numLightProbes=U,n.version=Xy++)}function l(c,f){let d=0,h=0,p=0,x=0,y=0,g=f.matrixWorldInverse;for(let m=0,L=c.length;m<L;m++){let R=c[m];if(R.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(R.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),h++}else if(R.isHemisphereLight){let E=n.hemi[y];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function Gm(i){let e=new Zy(i),t=[],n=[];function s(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Yy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gm(i),e.set(s,[o])):r>=a.length?(o=new Gm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Jy(i,e,t){let n=new so,s=new Me,r=new Me,a=new jt,o=new hc({depthPacking:nm}),l=new fc,c={},f=t.maxTextureSize,d={[vi]:wn,[wn]:vi,[Gn]:Gn},h=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Ky,fragmentShader:$y}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new $t;x.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let m=this.type;this.render=function(D,U,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),ie=i.state;ie.setBlending(Pi),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let Y=m!==Hi&&this.type===Hi,J=m===Hi&&this.type!==Hi;for(let Z=0,j=D.length;Z<j;Z++){let fe=D[Z],Q=fe.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Re=Q.getFrameExtents();if(s.multiply(Re),r.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Re.x),s.x=r.x*Re.x,Q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Re.y),s.y=r.y*Re.y,Q.mapSize.y=r.y)),Q.map===null||Y===!0||J===!0){let Ue=this.type!==Hi?{minFilter:Hn,magFilter:Hn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Sn(s.x,s.y,Ue),Q.map.texture.name=fe.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let qe=Q.getViewportCount();for(let Ue=0;Ue<qe;Ue++){let We=Q.getViewport(Ue);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),ie.viewport(a),Q.updateMatrices(fe,Ue),n=Q.getFrustum(),E(U,z,Q.camera,fe,this.type)}Q.isPointLightShadow!==!0&&this.type===Hi&&L(Q,z),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,w,I)};function L(D,U){let z=e.update(y);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Sn(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(U,null,z,h,y,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(U,null,z,p,y,null)}function R(D,U,z,T){let w=null,I=z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(I!==void 0)w=I;else if(w=z.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let ie=w.uuid,Y=U.uuid,J=c[ie];J===void 0&&(J={},c[ie]=J);let Z=J[Y];Z===void 0&&(Z=w.clone(),J[Y]=Z,U.addEventListener("dispose",F)),w=Z}if(w.visible=U.visible,w.wireframe=U.wireframe,T===Hi?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:d[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let ie=i.properties.get(w);ie.light=z}return w}function E(D,U,z,T,w){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===Hi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,D.matrixWorld);let Y=e.update(D),J=D.material;if(Array.isArray(J)){let Z=Y.groups;for(let j=0,fe=Z.length;j<fe;j++){let Q=Z[j],Re=J[Q.materialIndex];if(Re&&Re.visible){let qe=R(D,Re,T,w);D.onBeforeShadow(i,D,U,z,Y,qe,Q),i.renderBufferDirect(z,null,Y,qe,D,Q),D.onAfterShadow(i,D,U,z,Y,qe,Q)}}}else if(J.visible){let Z=R(D,J,T,w);D.onBeforeShadow(i,D,U,z,Y,Z,null),i.renderBufferDirect(z,null,Y,Z,D,null),D.onAfterShadow(i,D,U,z,Y,Z,null)}}let ie=D.children;for(let Y=0,J=ie.length;Y<J;Y++)E(ie[Y],U,z,T,w)}function F(D){D.target.removeEventListener("dispose",F);for(let z in c){let T=c[z],w=D.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var Qy={[Ec]:Tc,[Ac]:Pc,[Rc]:Ic,[ir]:Cc,[Tc]:Ec,[Pc]:Ac,[Ic]:Rc,[Cc]:ir};function jy(i,e){function t(){let N=!1,ye=new jt,te=null,de=new jt(0,0,0,0);return{setMask:function(Ve){te!==Ve&&!N&&(i.colorMask(Ve,Ve,Ve,Ve),te=Ve)},setLocked:function(Ve){N=Ve},setClear:function(Ve,He,gt,rn,mn){mn===!0&&(Ve*=rn,He*=rn,gt*=rn),ye.set(Ve,He,gt,rn),de.equals(ye)===!1&&(i.clearColor(Ve,He,gt,rn),de.copy(ye))},reset:function(){N=!1,te=null,de.set(-1,0,0,0)}}}function n(){let N=!1,ye=!1,te=null,de=null,Ve=null;return{setReversed:function(He){if(ye!==He){let gt=e.get("EXT_clip_control");ye?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let rn=Ve;Ve=null,this.setClear(rn)}ye=He},getReversed:function(){return ye},setTest:function(He){He?we(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(He){te!==He&&!N&&(i.depthMask(He),te=He)},setFunc:function(He){if(ye&&(He=Qy[He]),de!==He){switch(He){case Ec:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Rc:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=He}},setLocked:function(He){N=He},setClear:function(He){Ve!==He&&(ye&&(He=1-He),i.clearDepth(He),Ve=He)},reset:function(){N=!1,te=null,de=null,Ve=null,ye=!1}}}function s(){let N=!1,ye=null,te=null,de=null,Ve=null,He=null,gt=null,rn=null,mn=null;return{setTest:function(Ht){N||(Ht?we(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Ht){ye!==Ht&&!N&&(i.stencilMask(Ht),ye=Ht)},setFunc:function(Ht,Un,Yn){(te!==Ht||de!==Un||Ve!==Yn)&&(i.stencilFunc(Ht,Un,Yn),te=Ht,de=Un,Ve=Yn)},setOp:function(Ht,Un,Yn){(He!==Ht||gt!==Un||rn!==Yn)&&(i.stencilOp(Ht,Un,Yn),He=Ht,gt=Un,rn=Yn)},setLocked:function(Ht){N=Ht},setClear:function(Ht){mn!==Ht&&(i.clearStencil(Ht),mn=Ht)},reset:function(){N=!1,ye=null,te=null,de=null,Ve=null,He=null,gt=null,rn=null,mn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,p=[],x=null,y=!1,g=null,m=null,L=null,R=null,E=null,F=null,D=null,U=new wt(0,0,0),z=0,T=!1,w=null,I=null,ie=null,Y=null,J=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,fe=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=fe>=1):Q.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=fe>=2);let Re=null,qe={},Ue=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),Bt=new jt().fromArray(Ue),le=new jt().fromArray(We);function Se(N,ye,te,de){let Ve=new Uint8Array(4),He=i.createTexture();i.bindTexture(N,He),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let gt=0;gt<te;gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(ye+gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return He}let $e={};$e[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),$e[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$e[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(ir),me(!1),Be(mf),we(i.CULL_FACE),C(Pi);function we(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Je(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function nt(N,ye){return d[N]!==ye?(i.bindFramebuffer(N,ye),d[N]=ye,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ye),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function st(N,ye){let te=p,de=!1;if(N){te=h.get(ye),te===void 0&&(te=[],h.set(ye,te));let Ve=N.textures;if(te.length!==Ve.length||te[0]!==i.COLOR_ATTACHMENT0){for(let He=0,gt=Ve.length;He<gt;He++)te[He]=i.COLOR_ATTACHMENT0+He;te.length=Ve.length,de=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,de=!0);de&&i.drawBuffers(te)}function Ft(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let ce={[Ps]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[Np]:i.FUNC_REVERSE_SUBTRACT};ce[Bp]=i.MIN,ce[Op]=i.MAX;let he={[zp]:i.ZERO,[wc]:i.ONE,[kp]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[qp]:i.SRC_ALPHA_SATURATE,[Wp]:i.DST_COLOR,[Vp]:i.DST_ALPHA,[Hp]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[Xp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Zp]:i.CONSTANT_COLOR,[Yp]:i.ONE_MINUS_CONSTANT_COLOR,[Kp]:i.CONSTANT_ALPHA,[$p]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,ye,te,de,Ve,He,gt,rn,mn,Ht){if(N===Pi){y===!0&&(Je(i.BLEND),y=!1);return}if(y===!1&&(we(i.BLEND),y=!0),N!==Sc){if(N!==g||Ht!==T){if((m!==Ps||E!==Ps)&&(i.blendEquation(i.FUNC_ADD),m=Ps,E=Ps),Ht)switch(N){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}L=null,R=null,F=null,D=null,U.set(0,0,0),z=0,g=N,T=Ht}return}Ve=Ve||ye,He=He||te,gt=gt||de,(ye!==m||Ve!==E)&&(i.blendEquationSeparate(ce[ye],ce[Ve]),m=ye,E=Ve),(te!==L||de!==R||He!==F||gt!==D)&&(i.blendFuncSeparate(he[te],he[de],he[He],he[gt]),L=te,R=de,F=He,D=gt),(rn.equals(U)===!1||mn!==z)&&(i.blendColor(rn.r,rn.g,rn.b,mn),U.copy(rn),z=mn),g=N,T=!1}function it(N,ye){N.side===Gn?Je(i.CULL_FACE):we(i.CULL_FACE);let te=N.side===wn;ye&&(te=!te),me(te),N.blending===nr&&N.transparent===!1?C(Pi):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(N){w!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),w=N)}function Be(N){N!==Lp?(we(i.CULL_FACE),N!==I&&(N===mf?i.cullFace(i.BACK):N===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),I=N}function Te(N){N!==ie&&(j&&i.lineWidth(N),ie=N)}function dt(N,ye,te){N?(we(i.POLYGON_OFFSET_FILL),(Y!==ye||J!==te)&&(i.polygonOffset(ye,te),Y=ye,J=te)):Je(i.POLYGON_OFFSET_FILL)}function Xe(N){N?we(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+Z-1),Re!==N&&(i.activeTexture(N),Re=N)}function M(N,ye,te){te===void 0&&(Re===null?te=i.TEXTURE0+Z-1:te=Re);let de=qe[te];de===void 0&&(de={type:void 0,texture:void 0},qe[te]=de),(de.type!==N||de.texture!==ye)&&(Re!==te&&(i.activeTexture(te),Re=te),i.bindTexture(N,ye||$e[N]),de.type=N,de.texture=ye)}function W(){let N=qe[Re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function je(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(N){Bt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Bt.copy(N))}function Oe(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function zt(N,ye){let te=c.get(ye);te===void 0&&(te=new WeakMap,c.set(ye,te));let de=te.get(N);de===void 0&&(de=i.getUniformBlockIndex(ye,N.name),te.set(N,de))}function Et(N,ye){let de=c.get(ye).get(N);l.get(ye)!==de&&(i.uniformBlockBinding(ye,de,N.__bindingPointIndex),l.set(ye,de))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Re=null,qe={},d={},h=new WeakMap,p=[],x=null,y=!1,g=null,m=null,L=null,R=null,E=null,F=null,D=null,U=new wt(0,0,0),z=0,T=!1,w=null,I=null,ie=null,Y=null,J=null,Bt.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Je,bindFramebuffer:nt,drawBuffers:st,useProgram:Ft,setBlending:C,setMaterial:it,setFlipSided:me,setCullFace:Be,setLineWidth:Te,setPolygonOffset:dt,setScissorTest:Xe,activeTexture:A,bindTexture:M,unbindTexture:W,compressedTexImage2D:se,compressedTexImage3D:ge,texImage2D:je,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Et,texStorage2D:vt,texStorage3D:Ae,texSubImage2D:oe,texSubImage3D:rt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ke,scissor:yt,viewport:Oe,reset:Ut}}function eM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return p?new OffscreenCanvas(A,M):na("canvas")}function y(A,M,W){let se=1,ge=Xe(A);if((ge.width>W||ge.height>W)&&(se=W/Math.max(ge.width,ge.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let oe=Math.floor(se*ge.width),rt=Math.floor(se*ge.height);d===void 0&&(d=x(oe,rt));let Ce=M?x(oe,rt):d;return Ce.width=oe,Ce.height=rt,Ce.getContext("2d").drawImage(A,0,0,oe,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+oe+"x"+rt+")."),Ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function L(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(A,M,W,se,ge=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let oe=M;if(M===i.RED&&(W===i.FLOAT&&(oe=i.R32F),W===i.HALF_FLOAT&&(oe=i.R16F),W===i.UNSIGNED_BYTE&&(oe=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.R8UI),W===i.UNSIGNED_SHORT&&(oe=i.R16UI),W===i.UNSIGNED_INT&&(oe=i.R32UI),W===i.BYTE&&(oe=i.R8I),W===i.SHORT&&(oe=i.R16I),W===i.INT&&(oe=i.R32I)),M===i.RG&&(W===i.FLOAT&&(oe=i.RG32F),W===i.HALF_FLOAT&&(oe=i.RG16F),W===i.UNSIGNED_BYTE&&(oe=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RG8UI),W===i.UNSIGNED_SHORT&&(oe=i.RG16UI),W===i.UNSIGNED_INT&&(oe=i.RG32UI),W===i.BYTE&&(oe=i.RG8I),W===i.SHORT&&(oe=i.RG16I),W===i.INT&&(oe=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),W===i.UNSIGNED_INT&&(oe=i.RGB32UI),W===i.BYTE&&(oe=i.RGB8I),W===i.SHORT&&(oe=i.RGB16I),W===i.INT&&(oe=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),W===i.UNSIGNED_INT&&(oe=i.RGBA32UI),W===i.BYTE&&(oe=i.RGBA8I),W===i.SHORT&&(oe=i.RGBA16I),W===i.INT&&(oe=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),M===i.RGBA){let rt=ge?Ka:Vt.getTransfer(se);W===i.FLOAT&&(oe=i.RGBA32F),W===i.HALF_FLOAT&&(oe=i.RGBA16F),W===i.UNSIGNED_BYTE&&(oe=rt===Yt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function E(A,M){let W;return A?M===null||M===Ns||M===pr?W=i.DEPTH24_STENCIL8:M===yi?W=i.DEPTH32F_STENCIL8:M===ha&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ns||M===pr?W=i.DEPTH_COMPONENT24:M===yi?W=i.DEPTH_COMPONENT32F:M===ha&&(W=i.DEPTH_COMPONENT16),W}function F(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Hn&&A.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){let M=A.target;M.removeEventListener("dispose",D),z(M),M.isVideoTexture&&f.delete(M)}function U(A){let M=A.target;M.removeEventListener("dispose",U),w(M)}function z(A){let M=n.get(A);if(M.__webglInit===void 0)return;let W=A.source,se=h.get(W);if(se){let ge=se[M.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&T(A),Object.keys(se).length===0&&h.delete(W)}n.remove(A)}function T(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let W=A.source,se=h.get(W);delete se[M.__cacheKey],a.memory.textures--}function w(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ge=0;ge<M.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)i.deleteFramebuffer(M.__webglFramebuffer[se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=A.textures;for(let se=0,ge=W.length;se<ge;se++){let oe=n.get(W[se]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(W[se])}n.remove(A)}let I=0;function ie(){I=0}function Y(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function J(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Z(A,M){let W=n.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let se=A.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(W,A,M);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function j(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){le(W,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function fe(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){le(W,A,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Q(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Se(W,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Re={[Xl]:i.REPEAT,[Cs]:i.CLAMP_TO_EDGE,[ql]:i.MIRRORED_REPEAT},qe={[Hn]:i.NEAREST,[em]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[zc]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},Ue={[rm]:i.NEVER,[hm]:i.ALWAYS,[am]:i.LESS,[If]:i.LEQUAL,[om]:i.EQUAL,[um]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function We(A,M){if(M.type===yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ri||M.magFilter===zc||M.magFilter===wo||M.magFilter===Fs||M.minFilter===ri||M.minFilter===zc||M.minFilter===wo||M.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Re[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Re[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Re[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,qe[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,qe[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Hn||M.minFilter!==wo&&M.minFilter!==Fs||M.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(A,M){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D));let se=M.source,ge=h.get(se);ge===void 0&&(ge={},h.set(se,ge));let oe=J(M);if(oe!==A.__cacheKey){ge[oe]===void 0&&(ge[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ge[oe].usedTimes++;let rt=ge[A.__cacheKey];rt!==void 0&&(ge[A.__cacheKey].usedTimes--,rt.usedTimes===0&&T(M)),A.__cacheKey=oe,A.__webglTexture=ge[oe].texture}return W}function le(A,M,W){let se=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=i.TEXTURE_3D);let ge=Bt(A,M),oe=M.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+W);let rt=n.get(oe);if(oe.version!==rt.__version||ge===!0){t.activeTexture(i.TEXTURE0+W);let Ce=Vt.getPrimaries(Vt.workingColorSpace),ke=M.colorSpace===rs?null:Vt.getPrimaries(M.colorSpace),vt=M.colorSpace===rs||Ce===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Ae=y(M.image,!1,s.maxTextureSize);Ae=dt(M,Ae);let je=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),yt=R(M.internalFormat,je,mt,M.colorSpace,M.isVideoTexture);We(se,M);let Oe,zt=M.mipmaps,Et=M.isVideoTexture!==!0,Ut=rt.__version===void 0||ge===!0,N=oe.dataReady,ye=F(M,Ae);if(M.isDepthTexture)yt=E(M.format===sr,M.type),Ut&&(Et?t.texStorage2D(i.TEXTURE_2D,1,yt,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,yt,Ae.width,Ae.height,0,je,mt,null));else if(M.isDataTexture)if(zt.length>0){Et&&Ut&&t.texStorage2D(i.TEXTURE_2D,ye,yt,zt[0].width,zt[0].height);for(let te=0,de=zt.length;te<de;te++)Oe=zt[te],Et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Oe.width,Oe.height,je,mt,Oe.data):t.texImage2D(i.TEXTURE_2D,te,yt,Oe.width,Oe.height,0,je,mt,Oe.data);M.generateMipmaps=!1}else Et?(Ut&&t.texStorage2D(i.TEXTURE_2D,ye,yt,Ae.width,Ae.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,je,mt,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,yt,Ae.width,Ae.height,0,je,mt,Ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Et&&Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,yt,zt[0].width,zt[0].height,Ae.depth);for(let te=0,de=zt.length;te<de;te++)if(Oe=zt[te],M.format!==jn)if(je!==null)if(Et){if(N)if(M.layerUpdates.size>0){let Ve=Of(Oe.width,Oe.height,M.format,M.type);for(let He of M.layerUpdates){let gt=Oe.data.subarray(He*Ve/Oe.data.BYTES_PER_ELEMENT,(He+1)*Ve/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,He,Oe.width,Oe.height,1,je,gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Oe.width,Oe.height,Ae.depth,je,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,yt,Oe.width,Oe.height,Ae.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Oe.width,Oe.height,Ae.depth,je,mt,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,yt,Oe.width,Oe.height,Ae.depth,0,je,mt,Oe.data)}else{Et&&Ut&&t.texStorage2D(i.TEXTURE_2D,ye,yt,zt[0].width,zt[0].height);for(let te=0,de=zt.length;te<de;te++)Oe=zt[te],M.format!==jn?je!==null?Et?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Oe.width,Oe.height,je,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,yt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Oe.width,Oe.height,je,mt,Oe.data):t.texImage2D(i.TEXTURE_2D,te,yt,Oe.width,Oe.height,0,je,mt,Oe.data)}else if(M.isDataArrayTexture)if(Et){if(Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,yt,Ae.width,Ae.height,Ae.depth),N)if(M.layerUpdates.size>0){let te=Of(Ae.width,Ae.height,M.format,M.type);for(let de of M.layerUpdates){let Ve=Ae.data.subarray(de*te/Ae.data.BYTES_PER_ELEMENT,(de+1)*te/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Ae.width,Ae.height,1,je,mt,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,je,mt,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,Ae.width,Ae.height,Ae.depth,0,je,mt,Ae.data);else if(M.isData3DTexture)Et?(Ut&&t.texStorage3D(i.TEXTURE_3D,ye,yt,Ae.width,Ae.height,Ae.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,je,mt,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,yt,Ae.width,Ae.height,Ae.depth,0,je,mt,Ae.data);else if(M.isFramebufferTexture){if(Ut)if(Et)t.texStorage2D(i.TEXTURE_2D,ye,yt,Ae.width,Ae.height);else{let te=Ae.width,de=Ae.height;for(let Ve=0;Ve<ye;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,yt,te,de,0,je,mt,null),te>>=1,de>>=1}}else if(zt.length>0){if(Et&&Ut){let te=Xe(zt[0]);t.texStorage2D(i.TEXTURE_2D,ye,yt,te.width,te.height)}for(let te=0,de=zt.length;te<de;te++)Oe=zt[te],Et?N&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,je,mt,Oe):t.texImage2D(i.TEXTURE_2D,te,yt,je,mt,Oe);M.generateMipmaps=!1}else if(Et){if(Ut){let te=Xe(Ae);t.texStorage2D(i.TEXTURE_2D,ye,yt,te.width,te.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,je,mt,Ae)}else t.texImage2D(i.TEXTURE_2D,0,yt,je,mt,Ae);g(M)&&m(se),rt.__version=oe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Se(A,M,W){if(M.image.length!==6)return;let se=Bt(A,M),ge=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let oe=n.get(ge);if(ge.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+W);let rt=Vt.getPrimaries(Vt.workingColorSpace),Ce=M.colorSpace===rs?null:Vt.getPrimaries(M.colorSpace),ke=M.colorSpace===rs||rt===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,je=[];for(let de=0;de<6;de++)!vt&&!Ae?je[de]=y(M.image[de],!0,s.maxCubemapSize):je[de]=Ae?M.image[de].image:M.image[de],je[de]=dt(M,je[de]);let mt=je[0],yt=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),zt=R(M.internalFormat,yt,Oe,M.colorSpace),Et=M.isVideoTexture!==!0,Ut=oe.__version===void 0||se===!0,N=ge.dataReady,ye=F(M,mt);We(i.TEXTURE_CUBE_MAP,M);let te;if(vt){Et&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,zt,mt.width,mt.height);for(let de=0;de<6;de++){te=je[de].mipmaps;for(let Ve=0;Ve<te.length;Ve++){let He=te[Ve];M.format!==jn?yt!==null?Et?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,He.width,He.height,yt,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,zt,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,He.width,He.height,yt,Oe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,zt,He.width,He.height,0,yt,Oe,He.data)}}}else{if(te=M.mipmaps,Et&&Ut){te.length>0&&ye++;let de=Xe(je[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,zt,de.width,de.height)}for(let de=0;de<6;de++)if(Ae){Et?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,je[de].width,je[de].height,yt,Oe,je[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,zt,je[de].width,je[de].height,0,yt,Oe,je[de].data);for(let Ve=0;Ve<te.length;Ve++){let gt=te[Ve].image[de].image;Et?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,gt.width,gt.height,yt,Oe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,zt,gt.width,gt.height,0,yt,Oe,gt.data)}}else{Et?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,yt,Oe,je[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,zt,yt,Oe,je[de]);for(let Ve=0;Ve<te.length;Ve++){let He=te[Ve];Et?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,yt,Oe,He.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,zt,yt,Oe,He.image[de])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),oe.__version=ge.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function $e(A,M,W,se,ge,oe){let rt=r.convert(W.format,W.colorSpace),Ce=r.convert(W.type),ke=R(W.internalFormat,rt,Ce,W.colorSpace),vt=n.get(M),Ae=n.get(W);if(Ae.__renderTarget=M,!vt.__hasExternalTextures){let je=Math.max(1,M.width>>oe),mt=Math.max(1,M.height>>oe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,oe,ke,je,mt,M.depth,0,rt,Ce,null):t.texImage2D(ge,oe,ke,je,mt,0,rt,Ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ge,Ae.__webglTexture,0,me(M)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ge,Ae.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(A,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let se=M.depthTexture,ge=se&&se.isDepthTexture?se.type:null,oe=E(M.stencilBuffer,ge),rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=me(M);Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,oe,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,A)}else{let se=M.textures;for(let ge=0;ge<se.length;ge++){let oe=se[ge],rt=r.convert(oe.format,oe.colorSpace),Ce=r.convert(oe.type),ke=R(oe.internalFormat,rt,Ce,oe.colorSpace),vt=me(M);W&&Be(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ke,M.width,M.height):Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ke,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ke,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let ge=se.__webglTexture,oe=me(M);if(M.depthTexture.format===tr)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(M.depthTexture.format===sr)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function nt(A){let M=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ge=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ge)};se.addEventListener("dispose",ge),M.__depthDisposeCallback=ge}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Je(M.__webglFramebuffer,A)}else if(W){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=i.createRenderbuffer(),we(M.__webglDepthbuffer[se],A,!1);else{let ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,M,W){let se=n.get(A);M!==void 0&&$e(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&nt(A)}function Ft(A){let M=A.texture,W=n.get(A),se=n.get(M);A.addEventListener("dispose",U);let ge=A.textures,oe=A.isWebGLCubeRenderTarget===!0,rt=ge.length>1;if(rt||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=M.version,a.memory.textures++),oe){W.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[Ce]=[];for(let ke=0;ke<M.mipmaps.length;ke++)W.__webglFramebuffer[Ce][ke]=i.createFramebuffer()}else W.__webglFramebuffer[Ce]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let Ce=0;Ce<M.mipmaps.length;Ce++)W.__webglFramebuffer[Ce]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(rt)for(let Ce=0,ke=ge.length;Ce<ke;Ce++){let vt=n.get(ge[Ce]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Be(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ge.length;Ce++){let ke=ge[Ce];W.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Ce]);let vt=r.convert(ke.format,ke.colorSpace),Ae=r.convert(ke.type),je=R(ke.internalFormat,vt,Ae,ke.colorSpace,A.isXRRenderTarget===!0),mt=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,je,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,W.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),we(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let Ce=0;Ce<6;Ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)$e(W.__webglFramebuffer[Ce][ke],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ke);else $e(W.__webglFramebuffer[Ce],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let Ce=0,ke=ge.length;Ce<ke;Ce++){let vt=ge[Ce],Ae=n.get(vt);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),We(i.TEXTURE_2D,vt),$e(W.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,0),g(vt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Ce=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,se.__webglTexture),We(Ce,M),M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)$e(W.__webglFramebuffer[ke],A,M,i.COLOR_ATTACHMENT0,Ce,ke);else $e(W.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Ce,0);g(M)&&m(Ce),t.unbindTexture()}A.depthBuffer&&nt(A)}function ce(A){let M=A.textures;for(let W=0,se=M.length;W<se;W++){let ge=M[W];if(g(ge)){let oe=L(A),rt=n.get(ge).__webglTexture;t.bindTexture(oe,rt),m(oe),t.unbindTexture()}}}let he=[],C=[];function it(A){if(A.samples>0){if(Be(A)===!1){let M=A.textures,W=A.width,se=A.height,ge=i.COLOR_BUFFER_BIT,oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(A),Ce=M.length>1;if(Ce)for(let ke=0;ke<M.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ke=0;ke<M.length;ke++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ke]);let vt=n.get(M[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,W,se,0,0,W,se,ge,i.NEAREST),l===!0&&(he.length=0,C.length=0,he.push(i.COLOR_ATTACHMENT0+ke),A.depthBuffer&&A.resolveDepthBuffer===!1&&(he.push(oe),C.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let ke=0;ke<M.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ke]);let vt=n.get(M[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,vt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function Be(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(A){let M=a.render.frame;f.get(A)!==M&&(f.set(A,M),A.update())}function dt(A,M){let W=A.colorSpace,se=A.format,ge=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==rr&&W!==rs&&(Vt.getTransfer(W)===Yt?(se!==jn||ge!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=ie,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=fe,this.setTextureCube=Q,this.rebindTextures=st,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=Be}function tM(i,e){function t(n,s=rs){let r,a=Vt.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.BYTE;if(n===bf)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===Ns)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===jn)return i.RGBA;if(n===Tf)return i.LUMINANCE;if(n===Af)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Rf)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===Cf)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===Eo||n===To||n===Ao||n===Ro)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Zc||n===Yc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Jc)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===uu||n===hu||n===fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ou)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===du||n===pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pf||n===mu||n===gu||n===vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nM={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,x=null,y=new Jf,g=t.getContextAttributes(),m=null,L=null,R=[],E=[],F=new Me,D=null,U=new kn;U.viewport=new jt;let z=new kn;z.viewport=new jt;let T=[U,z],w=new bc,I=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Se=R[le];return Se===void 0&&(Se=new Io,R[le]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(le){let Se=R[le];return Se===void 0&&(Se=new Io,R[le]=Se),Se.getGripSpace()},this.getHand=function(le){let Se=R[le];return Se===void 0&&(Se=new Io,R[le]=Se),Se.getHandSpace()};function Y(le){let Se=E.indexOf(le.inputSource);if(Se===-1)return;let $e=R[Se];$e!==void 0&&($e.update(le.inputSource,le.frame,c||a),$e.dispatchEvent({type:le.type,data:le.inputSource}))}function J(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",Z);for(let le=0;le<R.length;le++){let Se=E[le];Se!==null&&(E[le]=null,R[le].disconnect(Se))}I=null,ie=null,y.reset(),e.setRenderTarget(m),p=null,h=null,d=null,s=null,L=null,Bt.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",J),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),L=new Sn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Se=null,$e=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?sr:tr,$e=g.stencil?pr:Ns);let Je={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),L=new Sn(h.textureWidth,h.textureHeight,{format:jn,type:Vi,depthTexture:new ao(h.textureWidth,h.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(le){for(let Se=0;Se<le.removed.length;Se++){let $e=le.removed[Se],we=E.indexOf($e);we>=0&&(E[we]=null,R[we].disconnect($e))}for(let Se=0;Se<le.added.length;Se++){let $e=le.added[Se],we=E.indexOf($e);if(we===-1){for(let nt=0;nt<R.length;nt++)if(nt>=E.length){E.push($e),we=nt;break}else if(E[nt]===null){E[nt]=$e,we=nt;break}if(we===-1)break}let Je=R[we];Je&&Je.connect($e)}}let j=new O,fe=new O;function Q(le,Se,$e){j.setFromMatrixPosition(Se.matrixWorld),fe.setFromMatrixPosition($e.matrixWorld);let we=j.distanceTo(fe),Je=Se.projectionMatrix.elements,nt=$e.projectionMatrix.elements,st=Je[14]/(Je[10]-1),Ft=Je[14]/(Je[10]+1),ce=(Je[9]+1)/Je[5],he=(Je[9]-1)/Je[5],C=(Je[8]-1)/Je[0],it=(nt[8]+1)/nt[0],me=st*C,Be=st*it,Te=we/(-C+it),dt=Te*-C;if(Se.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(dt),le.translateZ(Te),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Je[10]===-1)le.projectionMatrix.copy(Se.projectionMatrix),le.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{let Xe=st+Te,A=Ft+Te,M=me-dt,W=Be+(we-dt),se=ce*Ft/A*Xe,ge=he*Ft/A*Xe;le.projectionMatrix.makePerspective(M,W,se,ge,Xe,A),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function Re(le,Se){Se===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Se.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Se=le.near,$e=le.far;y.texture!==null&&(y.depthNear>0&&(Se=y.depthNear),y.depthFar>0&&($e=y.depthFar)),w.near=z.near=U.near=Se,w.far=z.far=U.far=$e,(I!==w.near||ie!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,ie=w.far),U.layers.mask=le.layers.mask|2,z.layers.mask=le.layers.mask|4,w.layers.mask=U.layers.mask|z.layers.mask;let we=le.parent,Je=w.cameras;Re(w,we);for(let nt=0;nt<Je.length;nt++)Re(Je[nt],we);Je.length===2?Q(w,U,z):w.projectionMatrix.copy(U.projectionMatrix),qe(le,w,we)};function qe(le,Se,$e){$e===null?le.matrix.copy(Se.matrixWorld):(le.matrix.copy($e.matrixWorld),le.matrix.invert(),le.matrix.multiply(Se.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Se.projectionMatrix),le.projectionMatrixInverse.copy(Se.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Yl*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(le){l=le,h!==null&&(h.fixedFoveation=le),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=le)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let Ue=null;function We(le,Se){if(f=Se.getViewerPose(c||a),x=Se,f!==null){let $e=f.views;p!==null&&(e.setRenderTargetFramebuffer(L,p.framebuffer),e.setRenderTarget(L));let we=!1;$e.length!==w.cameras.length&&(w.cameras.length=0,we=!0);for(let nt=0;nt<$e.length;nt++){let st=$e[nt],Ft=null;if(p!==null)Ft=p.getViewport(st);else{let he=d.getViewSubImage(h,st);Ft=he.viewport,nt===0&&(e.setRenderTargetTextures(L,he.colorTexture,h.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(L))}let ce=T[nt];ce===void 0&&(ce=new kn,ce.layers.enable(nt),ce.viewport=new jt,T[nt]=ce),ce.matrix.fromArray(st.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(st.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),nt===0&&(w.matrix.copy(ce.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),we===!0&&w.cameras.push(ce)}let Je=s.enabledFeatures;if(Je&&Je.includes("depth-sensing")){let nt=d.getDepthInformation($e[0]);nt&&nt.isValid&&nt.texture&&y.init(e,nt,s.renderState)}}for(let $e=0;$e<R.length;$e++){let we=E[$e],Je=R[$e];we!==null&&Je!==void 0&&Je.update(we,Se,c||a)}Ue&&Ue(le,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),x=null}let Bt=new Wm;Bt.setAnimationLoop(We),this.setAnimationLoop=function(le){Ue=le},this.dispose=function(){}}},xr=new xi,rM=new un;function aM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Uf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,L,R,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,L,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let L=e.get(m),R=L.envMap,E=L.envMapRotation;R&&(g.envMap.value=R,xr.copy(E),xr.x*=-1,xr.y*=-1,xr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(xr)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,L,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*L,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,L){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let L=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oM(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,R){let E=R.program;n.uniformBlockBinding(L,E)}function c(L,R){let E=s[L.id];E===void 0&&(x(L),E=f(L),s[L.id]=E,L.addEventListener("dispose",g));let F=R.program;n.updateUBOMapping(L,F);let D=e.render.frame;r[L.id]!==D&&(h(L),r[L.id]=D)}function f(L){let R=d();L.__bindingPointIndex=R;let E=i.createBuffer(),F=L.__size,D=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,F,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function d(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(L){let R=s[L.id],E=L.uniforms,F=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let D=0,U=E.length;D<U;D++){let z=Array.isArray(E[D])?E[D]:[E[D]];for(let T=0,w=z.length;T<w;T++){let I=z[T];if(p(I,D,T,F)===!0){let ie=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value],J=0;for(let Z=0;Z<Y.length;Z++){let j=Y[Z],fe=y(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,ie+J,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,J),J+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ie,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(L,R,E,F){let D=L.value,U=R+"_"+E;if(F[U]===void 0)return typeof D=="number"||typeof D=="boolean"?F[U]=D:F[U]=D.clone(),!0;{let z=F[U];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return F[U]=D,!0}else if(z.equals(D)===!1)return z.copy(D),!0}return!1}function x(L){let R=L.uniforms,E=0,F=16;for(let U=0,z=R.length;U<z;U++){let T=Array.isArray(R[U])?R[U]:[R[U]];for(let w=0,I=T.length;w<I;w++){let ie=T[w],Y=Array.isArray(ie.value)?ie.value:[ie.value];for(let J=0,Z=Y.length;J<Z;J++){let j=Y[J],fe=y(j),Q=E%F,Re=Q%fe.boundary,qe=Q+Re;E+=Re,qe!==0&&F-qe<fe.storage&&(E+=F-qe),ie.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=E,E+=fe.storage}}}let D=E%F;return D>0&&(E+=F-D),L.__size=E,L.__cache={},this}function y(L){let R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function g(L){let R=L.target;R.removeEventListener("dispose",g);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let L in s)i.deleteBuffer(s[L]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Su=class{constructor(e={}){let{canvas:t=fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,L=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=ss,this.toneMappingExposure=1;let E=this,F=!1,D=0,U=0,z=null,T=-1,w=null,I=new jt,ie=new jt,Y=null,J=new wt(0),Z=0,j=t.width,fe=t.height,Q=1,Re=null,qe=null,Ue=new jt(0,0,j,fe),We=new jt(0,0,j,fe),Bt=!1,le=new so,Se=!1,$e=!1,we=new un,Je=new un,nt=new O,st=new jt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function he(){return z===null?Q:1}let C=n;function it(S,H){return t.getContext(S,H)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",He,!1),C===null){let H="webgl2";if(C=it(H,S),C===null)throw it(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let me,Be,Te,dt,Xe,A,M,W,se,ge,oe,rt,Ce,ke,vt,Ae,je,mt,yt,Oe,zt,Et,Ut,N;function ye(){me=new w_(C),me.init(),Et=new tM(C,me),Be=new x_(C,me,e,Et),Te=new jy(C,me),Be.reverseDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),dt=new A_(C),Xe=new ky,A=new eM(C,me,Te,Xe,Be,Et,dt),M=new y_(E),W=new S_(E),se=new U0(C),Ut=new g_(C,se),ge=new E_(C,se,dt,Ut),oe=new C_(C,ge,se,dt),yt=new R_(C,Be,A),Ae=new __(Xe),rt=new zy(E,M,W,me,Be,Ut,Ae),Ce=new aM(E,Xe),ke=new Vy,vt=new Yy(me),mt=new m_(E,M,W,Te,oe,p,l),je=new Jy(E,oe,Be),N=new oM(C,dt,Be,Te),Oe=new v_(C,me,dt),zt=new T_(C,me,dt),dt.programs=rt.programs,E.capabilities=Be,E.extensions=me,E.properties=Xe,E.renderLists=ke,E.shadowMap=je,E.state=Te,E.info=dt}ye();let te=new Qf(E,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(S){S!==void 0&&(Q=S,this.setSize(j,fe,!1))},this.getSize=function(S){return S.set(j,fe)},this.setSize=function(S,H,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,fe=H,t.width=Math.floor(S*Q),t.height=Math.floor(H*Q),$===!0&&(t.style.width=S+"px",t.style.height=H+"px"),this.setViewport(0,0,S,H)},this.getDrawingBufferSize=function(S){return S.set(j*Q,fe*Q).floor()},this.setDrawingBufferSize=function(S,H,$){j=S,fe=H,Q=$,t.width=Math.floor(S*$),t.height=Math.floor(H*$),this.setViewport(0,0,S,H)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Ue)},this.setViewport=function(S,H,$,K){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,H,$,K),Te.viewport(I.copy(Ue).multiplyScalar(Q).round())},this.getScissor=function(S){return S.copy(We)},this.setScissor=function(S,H,$,K){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,H,$,K),Te.scissor(ie.copy(We).multiplyScalar(Q).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(S){Te.setScissorTest(Bt=S)},this.setOpaqueSort=function(S){Re=S},this.setTransparentSort=function(S){qe=S},this.getClearColor=function(S){return S.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(S=!0,H=!0,$=!0){let K=0;if(S){let B=!1;if(z!==null){let X=z.texture.format;B=X===Xc||X===Wc||X===Gc}if(B){let X=z.texture.type,Pe=X===Vi||X===Ns||X===ha||X===pr||X===Hc||X===Vc,Qe=mt.getClearColor(),tt=mt.getClearAlpha(),xt=Qe.r,St=Qe.g,ut=Qe.b;Pe?(x[0]=xt,x[1]=St,x[2]=ut,x[3]=tt,C.clearBufferuiv(C.COLOR,0,x)):(y[0]=xt,y[1]=St,y[2]=ut,y[3]=tt,C.clearBufferiv(C.COLOR,0,y))}else K|=C.COLOR_BUFFER_BIT}H&&(K|=C.DEPTH_BUFFER_BIT),$&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",He,!1),mt.dispose(),ke.dispose(),vt.dispose(),Xe.dispose(),M.dispose(),W.dispose(),oe.dispose(),Ut.dispose(),N.dispose(),rt.dispose(),te.dispose(),te.removeEventListener("sessionstart",Os),te.removeEventListener("sessionend",zs),Mi.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let S=dt.autoReset,H=je.enabled,$=je.autoUpdate,K=je.needsUpdate,B=je.type;ye(),dt.autoReset=S,je.enabled=H,je.autoUpdate=$,je.needsUpdate=K,je.type=B}function He(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function gt(S){let H=S.target;H.removeEventListener("dispose",gt),rn(H)}function rn(S){mn(S),Xe.remove(S)}function mn(S){let H=Xe.get(S).programs;H!==void 0&&(H.forEach(function($){rt.releaseProgram($)}),S.isShaderMaterial&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,H,$,K,B,X){H===null&&(H=Ft);let Pe=B.isMesh&&B.matrixWorld.determinant()<0,Qe=et(S,H,$,K,B);Te.setMaterial(K,Pe);let tt=$.index,xt=1;if(K.wireframe===!0){if(tt=ge.getWireframeAttribute($),tt===void 0)return;xt=2}let St=$.drawRange,ut=$.attributes.position,Ot=St.start*xt,Wt=(St.start+St.count)*xt;X!==null&&(Ot=Math.max(Ot,X.start*xt),Wt=Math.min(Wt,(X.start+X.count)*xt)),tt!==null?(Ot=Math.max(Ot,0),Wt=Math.min(Wt,tt.count)):ut!=null&&(Ot=Math.max(Ot,0),Wt=Math.min(Wt,ut.count));let cn=Wt-Ot;if(cn<0||cn===1/0)return;Ut.setup(B,K,Qe,$,tt);let tn,kt=Oe;if(tt!==null&&(tn=se.get(tt),kt=zt,kt.setIndex(tn)),B.isMesh)K.wireframe===!0?(Te.setLineWidth(K.wireframeLinewidth*he()),kt.setMode(C.LINES)):kt.setMode(C.TRIANGLES);else if(B.isLine){let at=K.linewidth;at===void 0&&(at=1),Te.setLineWidth(at*he()),B.isLineSegments?kt.setMode(C.LINES):B.isLineLoop?kt.setMode(C.LINE_LOOP):kt.setMode(C.LINE_STRIP)}else B.isPoints?kt.setMode(C.POINTS):B.isSprite&&kt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)kt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))kt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let at=B._multiDrawStarts,dn=B._multiDrawCounts,Xt=B._multiDrawCount,gn=tt?se.get(tt).bytesPerElement:1,ei=Xe.get(K).currentProgram.getUniforms();for(let vn=0;vn<Xt;vn++)ei.setValue(C,"_gl_DrawID",vn),kt.render(at[vn]/gn,dn[vn])}else if(B.isInstancedMesh)kt.renderInstances(Ot,cn,B.count);else if($.isInstancedBufferGeometry){let at=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,dn=Math.min($.instanceCount,at);kt.renderInstances(Ot,cn,dn)}else kt.render(Ot,cn)};function Ht(S,H,$){S.transparent===!0&&S.side===Gn&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,An(S,H,$),S.side=vi,S.needsUpdate=!0,An(S,H,$),S.side=Gn):An(S,H,$)}this.compile=function(S,H,$=null){$===null&&($=S),m=vt.get($),m.init(H),R.push(m),$.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),S!==$&&S.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let K=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let X=B.material;if(X)if(Array.isArray(X))for(let Pe=0;Pe<X.length;Pe++){let Qe=X[Pe];Ht(Qe,$,B),K.add(Qe)}else Ht(X,$,B),K.add(X)}),R.pop(),m=null,K},this.compileAsync=function(S,H,$=null){let K=this.compile(S,H,$);return new Promise(B=>{function X(){if(K.forEach(function(Pe){Xe.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){B(S);return}setTimeout(X,10)}me.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let Un=null;function Yn(S){Un&&Un(S)}function Os(){Mi.stop()}function zs(){Mi.start()}let Mi=new Wm;Mi.setAnimationLoop(Yn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(S){Un=S,te.setAnimationLoop(S),S===null?Mi.stop():Mi.start()},te.addEventListener("sessionstart",Os),te.addEventListener("sessionend",zs),this.render=function(S,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,H,z),m=vt.get(S,R.length),m.init(H),R.push(m),Je.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),le.setFromProjectionMatrix(Je),$e=this.localClippingEnabled,Se=Ae.init(this.clippingPlanes,$e),g=ke.get(S,L.length),g.init(),L.push(g),te.enabled===!0&&te.isPresenting===!0){let X=E.xr.getDepthSensingMesh();X!==null&&Mr(X,H,-1/0,E.sortObjects)}Mr(S,H,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(Re,qe),ce=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ce&&mt.addToRenderList(g,S),this.info.render.frame++,Se===!0&&Ae.beginShadows();let $=m.state.shadowsArray;je.render($,S,H),Se===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,B=g.transmissive;if(m.setupLights(),H.isArrayCamera){let X=H.cameras;if(B.length>0)for(let Pe=0,Qe=X.length;Pe<Qe;Pe++){let tt=X[Pe];Sr(K,B,S,tt)}ce&&mt.render(S);for(let Pe=0,Qe=X.length;Pe<Qe;Pe++){let tt=X[Pe];br(g,S,tt,tt.viewport)}}else B.length>0&&Sr(K,B,S,H),ce&&mt.render(S),br(g,S,H);z!==null&&(A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z)),S.isScene===!0&&S.onAfterRender(E,S,H),Ut.resetDefaultState(),T=-1,w=null,R.pop(),R.length>0?(m=R[R.length-1],Se===!0&&Ae.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function Mr(S,H,$,K){if(S.visible===!1)return;if(S.layers.test(H.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(H);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||le.intersectsSprite(S)){K&&st.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Je);let Pe=oe.update(S),Qe=S.material;Qe.visible&&g.push(S,Pe,Qe,$,st.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||le.intersectsObject(S))){let Pe=oe.update(S),Qe=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),st.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),st.copy(Pe.boundingSphere.center)),st.applyMatrix4(S.matrixWorld).applyMatrix4(Je)),Array.isArray(Qe)){let tt=Pe.groups;for(let xt=0,St=tt.length;xt<St;xt++){let ut=tt[xt],Ot=Qe[ut.materialIndex];Ot&&Ot.visible&&g.push(S,Pe,Ot,$,st.z,ut)}}else Qe.visible&&g.push(S,Pe,Qe,$,st.z,null)}}let X=S.children;for(let Pe=0,Qe=X.length;Pe<Qe;Pe++)Mr(X[Pe],H,$,K)}function br(S,H,$,K){let B=S.opaque,X=S.transmissive,Pe=S.transparent;m.setupLightsView($),Se===!0&&Ae.setGlobalState(E.clippingPlanes,$),K&&Te.viewport(I.copy(K)),B.length>0&&ks(B,H,$),X.length>0&&ks(X,H,$),Pe.length>0&&ks(Pe,H,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Sr(S,H,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Zn:Vi,minFilter:Fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let X=m.state.transmissionRenderTarget[K.id],Pe=K.viewport||I;X.setSize(Pe.z,Pe.w);let Qe=E.getRenderTarget();E.setRenderTarget(X),E.getClearColor(J),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),ce&&mt.render($);let tt=E.toneMapping;E.toneMapping=ss;let xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),Se===!0&&Ae.setGlobalState(E.clippingPlanes,K),ks(S,$,K),A.updateMultisampleRenderTarget(X),A.updateRenderTargetMipmap(X),me.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ut=0,Ot=H.length;ut<Ot;ut++){let Wt=H[ut],cn=Wt.object,tn=Wt.geometry,kt=Wt.material,at=Wt.group;if(kt.side===Gn&&cn.layers.test(K.layers)){let dn=kt.side;kt.side=wn,kt.needsUpdate=!0,Do(cn,$,K,tn,kt,at),kt.side=dn,kt.needsUpdate=!0,St=!0}}St===!0&&(A.updateMultisampleRenderTarget(X),A.updateRenderTargetMipmap(X))}E.setRenderTarget(Qe),E.setClearColor(J,Z),xt!==void 0&&(K.viewport=xt),E.toneMapping=tt}function ks(S,H,$){let K=H.isScene===!0?H.overrideMaterial:null;for(let B=0,X=S.length;B<X;B++){let Pe=S[B],Qe=Pe.object,tt=Pe.geometry,xt=K===null?Pe.material:K,St=Pe.group;Qe.layers.test($.layers)&&Do(Qe,H,$,tt,xt,St)}}function Do(S,H,$,K,B,X){S.onBeforeRender(E,H,$,K,B,X),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(E,H,$,K,S,X),B.transparent===!0&&B.side===Gn&&B.forceSinglePass===!1?(B.side=wn,B.needsUpdate=!0,E.renderBufferDirect($,H,K,B,S,X),B.side=vi,B.needsUpdate=!0,E.renderBufferDirect($,H,K,B,S,X),B.side=Gn):E.renderBufferDirect($,H,K,B,S,X),S.onAfterRender(E,H,$,K,B,X)}function An(S,H,$){H.isScene!==!0&&(H=Ft);let K=Xe.get(S),B=m.state.lights,X=m.state.shadowsArray,Pe=B.state.version,Qe=rt.getParameters(S,B.state,X,H,$),tt=rt.getProgramCacheKey(Qe),xt=K.programs;K.environment=S.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(S.isMeshStandardMaterial?W:M).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?H.environmentRotation:S.envMapRotation,xt===void 0&&(S.addEventListener("dispose",gt),xt=new Map,K.programs=xt);let St=xt.get(tt);if(St!==void 0){if(K.currentProgram===St&&K.lightsStateVersion===Pe)return ct(S,Qe),St}else Qe.uniforms=rt.getUniforms(S),S.onBeforeCompile(Qe,E),St=rt.acquireProgram(Qe,tt),xt.set(tt,St),K.uniforms=Qe.uniforms;let ut=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ut.clippingPlanes=Ae.uniform),ct(S,Qe),K.needsLights=fn(S),K.lightsStateVersion=Pe,K.needsLights&&(ut.ambientLightColor.value=B.state.ambient,ut.lightProbe.value=B.state.probe,ut.directionalLights.value=B.state.directional,ut.directionalLightShadows.value=B.state.directionalShadow,ut.spotLights.value=B.state.spot,ut.spotLightShadows.value=B.state.spotShadow,ut.rectAreaLights.value=B.state.rectArea,ut.ltc_1.value=B.state.rectAreaLTC1,ut.ltc_2.value=B.state.rectAreaLTC2,ut.pointLights.value=B.state.point,ut.pointLightShadows.value=B.state.pointShadow,ut.hemisphereLights.value=B.state.hemi,ut.directionalShadowMap.value=B.state.directionalShadowMap,ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ut.spotShadowMap.value=B.state.spotShadowMap,ut.spotLightMatrix.value=B.state.spotLightMatrix,ut.spotLightMap.value=B.state.spotLightMap,ut.pointShadowMap.value=B.state.pointShadowMap,ut.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=St,K.uniformsList=null,St}function ln(S){if(S.uniformsList===null){let H=S.currentProgram.getUniforms();S.uniformsList=ma.seqWithValue(H.seq,S.uniforms)}return S.uniformsList}function ct(S,H){let $=Xe.get(S);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function et(S,H,$,K,B){H.isScene!==!0&&(H=Ft),A.resetTextureUnits();let X=H.fog,Pe=K.isMeshStandardMaterial?H.environment:null,Qe=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:rr,tt=(K.isMeshStandardMaterial?W:M).get(K.envMap||Pe),xt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,St=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ut=!!$.morphAttributes.position,Ot=!!$.morphAttributes.normal,Wt=!!$.morphAttributes.color,cn=ss;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(cn=E.toneMapping);let tn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,kt=tn!==void 0?tn.length:0,at=Xe.get(K),dn=m.state.lights;if(Se===!0&&($e===!0||S!==w)){let yn=S===w&&K.id===T;Ae.setState(K,S,yn)}let Xt=!1;K.version===at.__version?(at.needsLights&&at.lightsStateVersion!==dn.state.version||at.outputColorSpace!==Qe||B.isBatchedMesh&&at.batching===!1||!B.isBatchedMesh&&at.batching===!0||B.isBatchedMesh&&at.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&at.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&at.instancing===!1||!B.isInstancedMesh&&at.instancing===!0||B.isSkinnedMesh&&at.skinning===!1||!B.isSkinnedMesh&&at.skinning===!0||B.isInstancedMesh&&at.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&at.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&at.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&at.instancingMorph===!1&&B.morphTexture!==null||at.envMap!==tt||K.fog===!0&&at.fog!==X||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ae.numPlanes||at.numIntersection!==Ae.numIntersection)||at.vertexAlphas!==xt||at.vertexTangents!==St||at.morphTargets!==ut||at.morphNormals!==Ot||at.morphColors!==Wt||at.toneMapping!==cn||at.morphTargetsCount!==kt)&&(Xt=!0):(Xt=!0,at.__version=K.version);let gn=at.currentProgram;Xt===!0&&(gn=An(K,H,B));let ei=!1,vn=!1,os=!1,en=gn.getUniforms(),Fn=at.uniforms;if(Te.useProgram(gn.program)&&(ei=!0,vn=!0,os=!0),K.id!==T&&(T=K.id,vn=!0),ei||w!==S){Te.buffers.depth.getReversed()?(we.copy(S.projectionMatrix),pm(we),mm(we),en.setValue(C,"projectionMatrix",we)):en.setValue(C,"projectionMatrix",S.projectionMatrix),en.setValue(C,"viewMatrix",S.matrixWorldInverse);let xn=en.map.cameraPosition;xn!==void 0&&xn.setValue(C,nt.setFromMatrixPosition(S.matrixWorld)),Be.logarithmicDepthBuffer&&en.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&en.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,vn=!0,os=!0)}if(B.isSkinnedMesh){en.setOptional(C,B,"bindMatrix"),en.setOptional(C,B,"bindMatrixInverse");let yn=B.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),en.setValue(C,"boneTexture",yn.boneTexture,A))}B.isBatchedMesh&&(en.setOptional(C,B,"batchingTexture"),en.setValue(C,"batchingTexture",B._matricesTexture,A),en.setOptional(C,B,"batchingIdTexture"),en.setValue(C,"batchingIdTexture",B._indirectTexture,A),en.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&en.setValue(C,"batchingColorTexture",B._colorsTexture,A));let pn=$.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&yt.update(B,$,gn),(vn||at.receiveShadow!==B.receiveShadow)&&(at.receiveShadow=B.receiveShadow,en.setValue(C,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Fn.envMap.value=tt,Fn.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Fn.envMapIntensity.value=H.environmentIntensity),vn&&(en.setValue(C,"toneMappingExposure",E.toneMappingExposure),at.needsLights&&Ii(Fn,os),X&&K.fog===!0&&Ce.refreshFogUniforms(Fn,X),Ce.refreshMaterialUniforms(Fn,K,Q,fe,m.state.transmissionRenderTarget[S.id]),ma.upload(C,ln(at),Fn,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ma.upload(C,ln(at),Fn,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&en.setValue(C,"center",B.center),en.setValue(C,"modelViewMatrix",B.modelViewMatrix),en.setValue(C,"normalMatrix",B.normalMatrix),en.setValue(C,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let yn=K.uniformsGroups;for(let xn=0,Hs=yn.length;xn<Hs;xn++){let ti=yn[xn];N.update(ti,gn),N.bind(ti,gn)}}return gn}function Ii(S,H){S.ambientLightColor.needsUpdate=H,S.lightProbe.needsUpdate=H,S.directionalLights.needsUpdate=H,S.directionalLightShadows.needsUpdate=H,S.pointLights.needsUpdate=H,S.pointLightShadows.needsUpdate=H,S.spotLights.needsUpdate=H,S.spotLightShadows.needsUpdate=H,S.rectAreaLights.needsUpdate=H,S.hemisphereLights.needsUpdate=H}function fn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,H,$){Xe.get(S.texture).__webglTexture=H,Xe.get(S.depthTexture).__webglTexture=$;let K=Xe.get(S);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,H){let $=Xe.get(S);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(S,H=0,$=0){z=S,D=H,U=$;let K=!0,B=null,X=!1,Pe=!1;if(S){let tt=Xe.get(S);if(tt.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(C.FRAMEBUFFER,null),K=!1;else if(tt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(tt.__hasExternalTextures)A.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ut=S.depthTexture;if(tt.__boundDepthTexture!==ut){if(ut!==null&&Xe.has(ut)&&(S.width!==ut.image.width||S.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(Pe=!0);let St=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(St[H])?B=St[H][$]:B=St[H],X=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?B=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(St)?B=St[$]:B=St,I.copy(S.viewport),ie.copy(S.scissor),Y=S.scissorTest}else I.copy(Ue).multiplyScalar(Q).floor(),ie.copy(We).multiplyScalar(Q).floor(),Y=Bt;if(Te.bindFramebuffer(C.FRAMEBUFFER,B)&&K&&Te.drawBuffers(S,B),Te.viewport(I),Te.scissor(ie),Te.setScissorTest(Y),X){let tt=Xe.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,tt.__webglTexture,$)}else if(Pe){let tt=Xe.get(S.texture),xt=H||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,tt.__webglTexture,$||0,xt)}T=-1},this.readRenderTargetPixels=function(S,H,$,K,B,X,Pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Qe=Qe[Pe]),Qe){Te.bindFramebuffer(C.FRAMEBUFFER,Qe);try{let tt=S.texture,xt=tt.format,St=tt.type;if(!Be.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=S.width-K&&$>=0&&$<=S.height-B&&C.readPixels(H,$,K,B,Et.convert(xt),Et.convert(St),X)}finally{let tt=z!==null?Xe.get(z).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(S,H,$,K,B,X,Pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Qe=Qe[Pe]),Qe){let tt=S.texture,xt=tt.format,St=tt.type;if(!Be.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=S.width-K&&$>=0&&$<=S.height-B){Te.bindFramebuffer(C.FRAMEBUFFER,Qe);let ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.bufferData(C.PIXEL_PACK_BUFFER,X.byteLength,C.STREAM_READ),C.readPixels(H,$,K,B,Et.convert(xt),Et.convert(St),0);let Ot=z!==null?Xe.get(z).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Ot);let Wt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await dm(C,Wt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,X),C.deleteBuffer(ut),C.deleteSync(Wt),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,H=null,$=0){S.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1]);let K=Math.pow(2,-$),B=Math.floor(S.image.width*K),X=Math.floor(S.image.height*K),Pe=H!==null?H.x:0,Qe=H!==null?H.y:0;A.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Pe,Qe,B,X),Te.unbindTexture()};let Kn=C.createFramebuffer(),wr=C.createFramebuffer();this.copyTextureToTexture=function(S,H,$=null,K=null,B=0,X=null){S.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,S=arguments[1],H=arguments[2],X=arguments[3]||0,$=null),X===null&&(B!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X=B,B=0):X=0);let Pe,Qe,tt,xt,St,ut,Ot,Wt,cn,tn=S.isCompressedTexture?S.mipmaps[X]:S.image;if($!==null)Pe=$.max.x-$.min.x,Qe=$.max.y-$.min.y,tt=$.isBox3?$.max.z-$.min.z:1,xt=$.min.x,St=$.min.y,ut=$.isBox3?$.min.z:0;else{let pn=Math.pow(2,-B);Pe=Math.floor(tn.width*pn),Qe=Math.floor(tn.height*pn),S.isDataArrayTexture?tt=tn.depth:S.isData3DTexture?tt=Math.floor(tn.depth*pn):tt=1,xt=0,St=0,ut=0}K!==null?(Ot=K.x,Wt=K.y,cn=K.z):(Ot=0,Wt=0,cn=0);let kt=Et.convert(H.format),at=Et.convert(H.type),dn;H.isData3DTexture?(A.setTexture3D(H,0),dn=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(A.setTexture2DArray(H,0),dn=C.TEXTURE_2D_ARRAY):(A.setTexture2D(H,0),dn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let Xt=C.getParameter(C.UNPACK_ROW_LENGTH),gn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ei=C.getParameter(C.UNPACK_SKIP_PIXELS),vn=C.getParameter(C.UNPACK_SKIP_ROWS),os=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,tn.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,St),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ut);let en=S.isDataArrayTexture||S.isData3DTexture,Fn=H.isDataArrayTexture||H.isData3DTexture;if(S.isDepthTexture){let pn=Xe.get(S),yn=Xe.get(H),xn=Xe.get(pn.__renderTarget),Hs=Xe.get(yn.__renderTarget);Te.bindFramebuffer(C.READ_FRAMEBUFFER,xn.__webglFramebuffer),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let ti=0;ti<tt;ti++)en&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,B,ut+ti),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xe.get(H).__webglTexture,X,cn+ti)),C.blitFramebuffer(xt,St,Pe,Qe,Ot,Wt,Pe,Qe,C.DEPTH_BUFFER_BIT,C.NEAREST);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Xe.has(S)){let pn=Xe.get(S),yn=Xe.get(H);Te.bindFramebuffer(C.READ_FRAMEBUFFER,Kn),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,wr);for(let xn=0;xn<tt;xn++)en?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,B,ut+xn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,B),Fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,X,cn+xn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,X),B!==0?C.blitFramebuffer(xt,St,Pe,Qe,Ot,Wt,Pe,Qe,C.COLOR_BUFFER_BIT,C.NEAREST):Fn?C.copyTexSubImage3D(dn,X,Ot,Wt,cn+xn,xt,St,Pe,Qe):C.copyTexSubImage2D(dn,X,Ot,Wt,xt,St,Pe,Qe);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(dn,X,Ot,Wt,cn,Pe,Qe,tt,kt,at,tn.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(dn,X,Ot,Wt,cn,Pe,Qe,tt,kt,tn.data):C.texSubImage3D(dn,X,Ot,Wt,cn,Pe,Qe,tt,kt,at,tn):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,X,Ot,Wt,Pe,Qe,kt,at,tn.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,X,Ot,Wt,tn.width,tn.height,kt,tn.data):C.texSubImage2D(C.TEXTURE_2D,X,Ot,Wt,Pe,Qe,kt,at,tn);C.pixelStorei(C.UNPACK_ROW_LENGTH,Xt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ei),C.pixelStorei(C.UNPACK_SKIP_ROWS,vn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,os),X===0&&H.generateMipmaps&&C.generateMipmap(dn),Te.unbindTexture()},this.copyTextureToTexture3D=function(S,H,$=null,K=null,B=0){return S.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,S=arguments[2],H=arguments[3],B=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,H,$,K,B)},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){D=0,U=0,z=null,Te.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var Eu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cM=new ca(-1,1,1,-1,0,1),ed=class extends $t{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},uM=new ed,Bs=class{constructor(e){this._mesh=new Kt(uM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var va=class extends li{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=as.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Lo=class extends li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tu=class extends li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Au=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new va(Eu),this.copyPass.material.blending=Pi,this.clock=new ur}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(a instanceof Lo?n=!0:a instanceof Tu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ru=class extends li{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Km={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xa=class i extends li{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:Zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let h=new Sn(r,a,{type:Zn});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let p=new Sn(r,a,{type:Zn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Km;this.highPassUniforms=as.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=Eu;this.copyUniforms=as.clone(f.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:hr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wt,this.oldClearAlpha=1,this.basic=new or,this.fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new At({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};xa.BlurDirectionX=new Me(1,0);xa.BlurDirectionY=new Me(0,1);var $m={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cu=class extends li{constructor(){super();let e=$m;this.uniforms=as.clone(e.uniforms),this.material=new _o({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Vt.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ua&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),s=e.getAttribute("data-lw-konzept")||"";function r(u){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",u)}if(i.classList.contains("ruhig")){r("ruhig");return}let a=null;try{a=document.createElement("canvas").getContext("webgl2")}catch{}if(!a){r("kein-webgl2");return}i.classList.add("lw-3d");let o=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),l=O,c=(u,v,_)=>new l(u,v,_),f=Math.PI*2,d=(u,v,_)=>Math.min(_,Math.max(v,u)),h=(u,v,_)=>{let b=d((_-u)/(v-u),0,1);return b*b*(3-2*b)},p=(()=>{let u=20261203;return()=>(u=u*1664525+1013904223>>>0,u/4294967296)})(),x=()=>{let u=0;for(let v=0;v<4;v++)u+=p();return(u-2)*.87},y=(()=>{let u=7121207;return()=>(u=u*1664525+1013904223>>>0,u/4294967296)})(),g=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(u=>new wt().setRGB(u[0],u[1],u[2],Ln));function m(u,v){u=d(u,0,1)*6;let _=Math.min(5,Math.floor(u));return(v||new wt).copy(g[_]).lerp(g[_+1],u-_)}let L=new wt(1,.97,.92),R=u=>1.47+.15*u,E=1.05,F={x:0,z:.34};function D(u){let v=[];for(let _=0;_<3;_++){let b=u+_*f/3;v.push([F.x+E*Math.cos(b),F.z+E*Math.sin(b)])}return v}function U(u,v,_,b,P,G){let V=-(u*_+v*b),k=P/G,q=1-k*k*(1-V*V);if(q<0)return null;let ne=k*V-Math.sqrt(q);return[k*u+ne*_,k*v+ne*b]}function z(u,v){let _=D(u),b=-50,P=0,G=1,V=0,k=!1,q=[];for(let ne=0;ne<6;ne++){let ae=null;for(let re=0;re<3;re++){let pe=_[re],_e=_[(re+1)%3],Ye=_e[0]-pe[0],Ke=_e[1]-pe[1],Ie=G*Ke-V*Ye;if(Math.abs(Ie)<1e-9)continue;let Ne=((pe[0]-b)*Ke-(pe[1]-P)*Ye)/Ie,ht=((pe[0]-b)*V-(pe[1]-P)*G)/Ie;if(Ne>1e-6&&ht>=0&&ht<=1&&(!ae||Ne<ae.t)){let Ze=Ke,pt=-Ye,ft=Math.hypot(Ze,pt);Ze/=ft,pt/=ft;let Zt=(pe[0]+_e[0])/2-F.x,Tt=(pe[1]+_e[1])/2-F.z;Ze*Zt+pt*Tt<0&&(Ze=-Ze,pt=-pt),ae={t:Ne,nx:Ze,nz:pt,s:ht,k:re}}}if(!ae)return null;if(b+=G*ae.t,P+=V*ae.t,q.push([b,P,ae.s,ae.k]),k){let re=U(G,V,-ae.nx,-ae.nz,v,1);if(re)return{ein:q[0],aus:[b,P],d:re};let pe=G*ae.nx+V*ae.nz;G-=2*pe*ae.nx,V-=2*pe*ae.nz}else{let re=U(G,V,ae.nx,ae.nz,1,v);if(!re)return null;G=re[0],V=re[1],k=!0}}return null}let T=0,w=9;for(let u=-Math.PI;u<Math.PI;u+=.002){let v=z(u,R(.5));if(!v)continue;let _=Math.atan2(v.d[1],v.d[0]);_>.2&&_<w&&v.ein[2]>.3&&v.ein[2]<.7&&(w=_,T=u)}let I={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],marke:.19,ankunft:[.16,.175],linse:[.175,.189,.198],licht:[.197,.209],perlen:[.2125,.0122],tauchen:[.302,.336],linie:.298,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ie=u=>d((u-I.geburt[0])/(I.geburt[1]-I.geburt[0]),0,1),Y=I.bruch,J={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Echte <em>Bilder</em> statt Stockfotos.","Edel, aber nicht steif.","Am liebsten mit <em>Film</em>.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Auf dem <em>Handy</em> genauso stark.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Einstieg, der sofort packt.","Euer Charakter auf jeder Seite.","Bilder, die eure Welt sp\xFCrbar machen.","Werte, die man sp\xFCrt, ohne sie zu lesen.","Bewegung, die Gef\xFChl erzeugt.","Wenige Worte, starke Wirkung.","Ein Weg, der von selbst zur Anfrage f\xFChrt.","Eine Website, die f\xFCr euch arbeitet."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]},Z=7,j=o?.4:.25,fe=-7.6,Q=1.12,Re=.7,qe=.018,Ue=fe-1.2,We=fe+1.1,Bt=-.42,le=(Re-qe)/2,Se=(Q*Q+le*le)/(2*le),$e=u=>fe-Re/2+(Se-Math.sqrt(Math.max(0,Se*Se-u*u))),we=u=>fe+Re/2-(Se-Math.sqrt(Math.max(0,Se*Se-u*u))),Je=Ue-.12,nt=Je-1.95,st=nt-.8,Ft=[28,45],ce=60,he=8,C=.006,it=.0074,me=.009,Be=.0135,Te=u=>I.perlen[0]+u*I.perlen[1],dt=Te(he-1)+Be+.003,Xe=.2,A=.08,M=.06;function W(u){let v=We+Xe*h(I.licht[1],I.licht[1]+.006,u)+M*d((u-I.licht[1])/(dt-I.licht[1]),0,1);for(let _=0;_<he;_++){let b=Te(_)+Be;v+=A*h(b-4e-4,b+.0036,u)}return v}let se=8.6,ge=1,oe=.35,rt=1.5,Ce=9.4,ke=1,vt=Ce+(Z-1)*ke,Ae=u=>se+(u-3)*ge,je=u=>rt*(u-3)*(u-3)/9,mt=u=>2*rt*(u-3)/(9*ge),yt=u=>Ce+u*ke,Oe=Math.ceil(ce/j)+1,zt=Math.ceil((vt+2)/j)+1,Et=u=>u/(Z-1),Ut=[];for(let u=0;u<Z;u++)Ut.push(z(T,R(Et(u))));let N=Ut[0].ein[0],ye=[{s:Ft[0],b:5.2,h:3.25,u:.05,leit:0,leitText:"vom Entwurf bis zum Zuhause aus einer Hand",name:"Engelshove Bau",url:"https://www.engelshove.de/"},{s:Ft[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];ye.forEach(u=>{u.oben_s=u.s-u.h/2,u.unten_s=u.s+u.h/2,u.farbe=m(u.u)});let te=new Float32Array(Z);function de(u,v,_){let b=ye[u];return v!==b.leit?0:u===ye.length-1?1-h(b.unten_s+.6,b.unten_s+3,_):1}let Ve=c(),He=c(),gt=[0,0,0,0];function rn(u,v,_){let b=v.d[1]/v.d[0],P=v.aus[1],G=v.aus[0],V=Ae(u),k=yt(u),q=2*(G+(V-P)/b)-k,ne=Math.max(k-q,.5),ae=d((_-q)/ne,0,1);return _<=q?(gt[0]=P+b*(_-G),gt[1]=b):_>=k?(gt[0]=V,gt[1]=0):(gt[0]=P+b*(q-G)+b*(_-q-ne*ae*ae*ae*(1-.5*ae)),gt[1]=b*(1-ae*ae*(3-2*ae))),gt[2]=ae,gt[3]=je(u)*h(q,k+1.5,_),gt}function mn(u,v,_,b,P){let G=_[u],V=h(1.5,6,v),k=(G.aus[0]+G.d[0]*v)*(1-V)+v*V,q=rn(u,G,k),ne=q[0],ae=q[1],re=q[2],pe=q[3],_e=u===3?0:pe/je(u);b.set(ne,-k,pe),P.set(1,ae,mt(u)*_e+.42*Math.sin(Math.PI*re)).normalize();let Ye=u<Z-1?u+1:u-1;q=rn(Ye,_[Ye],k);let Ke=Math.max(.012,Math.hypot(q[0]-ne,q[3]-pe)/Math.sqrt(1+ae*ae)*.52),Ie=Math.min(Ke,oe)*(1+.55*te[u]*h(Ce-1.2,Ce-.2,v)),Ne=1-h(.8,1.15,Ke/oe);for(let pt=0;pt<ye.length;pt++){let ft=ye[pt],Zt=pt===ye.length-1;if(v<ft.oben_s-7||!Zt&&v>ft.unten_s+6.4)continue;let Tt=h(ft.oben_s-7,ft.oben_s-.8,v)*(Zt?1:1-h(ft.unten_s+.8,ft.unten_s+6.4,v)),an=0,be=0;for(let Ee=0;Ee<Z;Ee++){let xe=1+1.4*de(pt,Ee,v);an+=xe,Ee<u&&(be+=xe)}let ot=1+1.4*de(pt,u,v);Ve.set(se+((be+ot/2)/an-.5)*ft.b,-v,-.06),b.lerp(Ve,Tt),He.set(1,0,0),P.lerp(He,Tt).normalize(),Ie+=(ot/an*ft.b/2*1.02-Ie)*Tt,Ne=Math.max(Ne,Tt)}let ht=ye[1].unten_s+.8,Ze=d((v-ht)/(ce-.15-ht),0,1);return Ze>0&&(b.x+=(se-b.x)*Ze,b.z*=1-Ze,Ie=Math.max(.012,Ie*(1-Ze)*(1+1.8*Ze))),[Ie,Ne]}let Ht=new Float32Array(Oe*Z*4),Un=new Float32Array(Oe*Z*4),Yn=c(),Os=c(),zs=Ut;function Mi(u,v){zs=u;for(let _=0;_<Z;_++)for(let b=0;b<v;b++){let P=mn(_,b*j,u,Yn,Os),G=(_*Oe+b)*4;Ht[G]=Yn.x,Ht[G+1]=Yn.y,Ht[G+2]=Yn.z,Ht[G+3]=P[0],Un[G]=Os.x,Un[G+1]=Os.y,Un[G+2]=Os.z,Un[G+3]=P[1]}}Mi(Ut,Oe);function Mr(u){let v=new ra(u,Oe,Z,jn,yi);return v.minFilter=v.magFilter=Hn,v.needsUpdate=!0,v}let br=Mr(Ht),Sr=Mr(Un),ks=!1;function Do(u,v){let[_,b]=ye,P=1-Math.exp(-v*7),G=[h(vt+.15,vt+.75,u)*(1-h(_.unten_s+2,_.unten_s+4,u)),h(_.unten_s+5.15,_.unten_s+5.75,u)*(1-h(b.unten_s+2,b.unten_s+4,u))],V=!1;[_.leit,b.leit].forEach((k,q)=>{let ne=te[k]+(G[q]-te[k])*P;Math.abs(G[q]-ne)<.002&&(ne=G[q]),ne!==te[k]&&(te[k]=ne,V=!0)}),et.uLeitA.value=te[_.leit],et.uLeitB.value=te[b.leit],(V||!ks)&&(ks=!0,Mi(zs,Oe),br.needsUpdate=!0,Sr.needsUpdate=!0)}let An=new Su({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});An.setPixelRatio(Math.min(window.devicePixelRatio||1,o?1.5:2)),An.setClearColor(65794,1);let ln=new io,ct=new kn(45,1,.05,300),et={uFront:{value:st},uZeit:{value:0},uMaus:{value:new Me(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:g},tC:{value:br},tB:{value:Sr},uWelle0:{value:new jt(0,0,0,-99)},uWelle1:{value:new jt(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0}},Ii=(u,v)=>{let _={};return u.forEach(b=>{_[b]=et[b]}),Object.assign(_,v||{})},fn={blending:hr,depthWrite:!1,depthTest:!1,transparent:!0},Kn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,wr=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,S=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .15, .75 * max(s, 1.0), 2.4 * s);
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 64.0 * s);
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern) * (1.0 - smoothstep(22.0 * s, 42.0 * s, vCoc)); }`,H=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k), u = px / c;
      /* M nb (Pr\xFCfer: \u201ENahe Unsch\xE4rfekreise wirken grau und matt, eher wie Flecken auf der Linse als wie Licht\u201C): wie im Objektiv eine fast gleichm\xE4\xDFig helle
         Scheibe mit leicht hellerem Rand und weichem Saum, eine Spur heller als vorher (gleiche Lichtmenge mal 1,25) */
      float unscharf = (1.0 - smoothstep(.84, 1.0, u)) * (.82 + .45 * exp(-pow((u - .88) / .07, 2.0))) * 5.14 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,$=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Oe}.0; const float NB = ${Z}.0; const float DS = ${j.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${ye[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${ye[1].leit}.0))) * uLeitB) * smoothstep(${(Ce-1.2).toFixed(2)}, ${(Ce-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB) * smoothstep(${(Ce-1.2).toFixed(2)}, ${(Ce-.2).toFixed(2)}, s); }`;(function(){let u=Z*Oe*2,v=new Float32Array(u),_=new Float32Array(u),b=new Float32Array(u),P=[];for(let Ze=0,pt=0;Ze<Z;Ze++)for(let ft=0;ft<Oe;ft++)for(let Zt=0;Zt<2;Zt++,pt++)v[pt]=ft*j,_[pt]=Zt?1:-1,b[pt]=Ze;for(let Ze=0;Ze<Z;Ze++)for(let pt=0;pt<Oe-1;pt++){let ft=(Ze*Oe+pt)*2;P.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}let G=new $t;G.setAttribute("position",new _t(new Float32Array(u*3),3)),G.setAttribute("aS",new _t(v,1)),G.setAttribute("aU",new _t(_,1)),G.setAttribute("aI",new _t(b,1)),G.setIndex(P);let V=new Kt(G,new At(Object.assign({side:Gn,uniforms:Ii(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB"],{uHell:{value:1}}),vertexShader:Kn+wr+$+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Kn+`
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
          gl_FragColor = vec4(c, 1.0); }`},fn)));V.frustumCulled=!1,V.renderOrder=3,ln.add(V),et.bandHell=V.material.uniforms.uHell;let k=o?900:2600,q=k*2,ne=new Float32Array(q),ae=new Float32Array(q),re=new Float32Array(q),pe=new Float32Array(q),_e=new Float32Array(q),Ye=new Float32Array(q);for(let Ze=0;Ze<k;Ze++){let pt=Math.floor(p()*Z),ft=p()*ce,Zt=(p()*2-1)*.95,Tt=1.6+p()*3.4,an=p()*100;for(let be=0;be<2;be++){let ot=Ze*2+be;ne[ot]=pt,ae[ot]=ft,re[ot]=Zt,pe[ot]=Tt,_e[ot]=an,Ye[ot]=be}}let Ke=new $t;Ke.setAttribute("position",new _t(new Float32Array(q*3),3)),[["aI",ne],["aS0",ae],["aU",re],["aV",pe],["aK",_e],["aEnde",Ye]].forEach(Ze=>Ke.setAttribute(Ze[0],new _t(Ze[1],1)));let Ie=Ze=>new At(Object.assign({uniforms:Ii(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Kn+wr+$+S+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${ce.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ze?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ze?H+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(vC * vA * .8, 1.0); }"},fn)),Ne=new ki(Ke,Ie(!1)),ht=new Ai(Ke,Ie(!0));Ne.frustumCulled=ht.frustumCulled=!1,Ne.renderOrder=ht.renderOrder=4,ln.add(Ne,ht),et.flussGroesse=ht.material.uniforms.uGroesse})(),(function(){let u=o?380:800,v=-18.5,_=-4.6,b=-8.6,P=G=>(.14+.86*Math.pow((G-v)/(_-v),1.15))*(1-.82*h(b,_+.2,G));for(let G=8;G<u;G++){let V;do V=v+.05+p()*(_-v-.05);while(p()>P(V));for(let k=0;k<7;k++)p()}})();let K=[-1,-.9,1.5,1.6],B=o?56:96,X=[],Pe=new $t,Qe=new Float32Array(B*6),tt=new Float32Array(B*2),xt=new Float32Array(B*2),St=new Float32Array(B*2),ut=new Float32Array(B*2),Ot=new Float32Array(B*2);(function(){let u=J.ideen,v=o?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],_=[.24,.36,.48,.9],b=0,P=0;for(let V=0;V<B;V++){let k=(V+p()*.8)/B,q=!1,ne=.26+.72*k,ae,re,pe;if(q)ae=v[V][0],re=v[V][1],pe=v[V][2];else{let pt=p()*f,ft=(.55+.45*p())*(.85+.75*ne);ae=Math.cos(pt)*ft*(o?1:1.3),re=Math.sin(pt)*ft*(o?1.5:1),re<.12&&(re=.12+(.12-re)*.7),pe=x()*1}let _e=ne-.25*p()*p(),Ye=p()*f,Ke=Math.acos(p()*2-1),Ie=p(),Ne=o?1.5+Ie*1:1.8+2.1*Math.pow(Ie,1.4),ht=c(Math.sin(Ke)*Math.cos(Ye)*Ne*(o?.85:1.16),Math.cos(Ke)*Ne,Math.sin(Ke)*Math.sin(Ye)*Ne*(o?1:1.12));ht.y<0&&(ht.y*=.4);let Ze="";X.push({g:ne,auf:Math.max(0,ne-_e),reise:q?.14:ne>.71?.24+.08*p():.14+.04*p(),ab:c(ae,re,pe),heim:c(),weit:ht,k:p()*100,gr:q?2.3:Ze?1.6:.8+p()*.9,hell:q?2.2:Ze?1.7:.7+p()*.8,text:Ze,versteckt:!q,sicht:0,ort:c(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1}),St[V*2+1]=1}X.forEach(function(V){let k=V.k*.6180339%1;V.geb=d(Math.min(.74*k,.06+1.5*(V.g-V.reise)-.1),0,.74)}),Pe.setAttribute("position",new _t(Qe,3).setUsage(oi)),Pe.setAttribute("aA",new _t(tt,1).setUsage(oi)),Pe.setAttribute("aG",new _t(xt,1)),Pe.setAttribute("aEnde",new _t(St,1)),Pe.setAttribute("aScharf",new _t(ut,1).setUsage(oi)),Pe.setAttribute("aZug",new _t(Ot,1).setUsage(oi));for(let V=0;V<B;V++)xt[V*2]=xt[V*2+1]=X[V].gr;let G=new Float32Array(B*2);for(let V=0;V<B;V++)G[V*2]=G[V*2+1]=X[V].k;Pe.setAttribute("aK",new _t(G,1))})();let Wt=(function(){let u=b=>new At(Object.assign({uniforms:Ii(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Kn+wr+S+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aScharf; attribute float aZug; uniform float uGroesse; varying float vA; varying vec3 vFarbe; varying vec3 vBunt;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${b?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * aZug"};
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* M (Leon: \u201EDie Punkte sehen auch noch etwas billig aus\u201C): wie echte Lichter auf einem Foto: wei\xDFer Kern, der Schein darum eine Spur warm oder k\xFChl get\xF6nt;
             was weiter weg ist als der Funke, wird blasser und k\xFChler (Luftperspektive), so liest das Auge die Tiefe */
          /* M 07.12. mittags (Leon: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): Vor dem Prisma ist alles wei\xDFes bis warmwei\xDFes Licht wie in H; Farbe gibt
             es erst ab dem Prisma. Vorher waren die Ideen deutlich orange oder blau get\xF6nt (1,.86,.7 / .76,.86,1), jetzt wie in H nur ein Hauch. */
          vFarbe = mix(vec3(1.0, .93, .84), vec3(.86, .93, 1.0), fract(aK * 7.13));
          /* H 07.12. nachts (Pr\xFCfer: \u201ER\xE4umlichkeit\u201C): Tiefe staffeln; ein beschrifteter Wunsch (aScharf) steht scharf und hell im Fokus statt als blasser Unsch\xE4rfekreis */
          float luft = smoothstep(uFokus - .5, uFokus + 3.5, tief); vA *= 1.0 - .42 * luft * (1.0 - aScharf); vFarbe = mix(vFarbe, vec3(.72, .8, 1.0), .35 * luft);   /* M 07.12. mittags: Luftperspektive nur so k\xFChl wie in H (vorher .64,.76,1 zu 50 %: blaue Punkte) */
          ${b?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.5 * (1.0 - aScharf), 8.0); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* M: nahe Ideen deutlicher unscharf (Tiefe), weiterer weicher Schein */
          vBunt = mix(vec3(1.0, .95, .88), vec3(.92, .95, 1.0), smoothstep(.35, .65, fract(aK * 7.13)));   /* M 07.12. mittags: warmwei\xDF bis wei\xDF statt orange oder blau (Leon: \u201EDie farbigen Punkte passen nicht\u201C) */   /* M nb: Farbe eines nahen Unsch\xE4rfekreises: warm oder k\xFChl wie sein Punkt (hell genug, dass er auch schwach nicht braun oder grau wirkt) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:b?H+`varying float vA; varying vec3 vFarbe; varying vec3 vBunt; void main() { float l = punktLicht(); if (l < 0.0) discard;
          float px = length(gl_PointCoord - .5) * 2.0 * vR, un = smoothstep(1.4, 4.0, vCoc / vKern), kernA = exp(-.5 * px * px / (vKern * vKern * 1.6)) * (1.0 - un);   /* M: Kern wei\xDF */
          gl_FragColor = vec4(mix(mix(vFarbe, vBunt, un), vec3(1.0, .985, .96), kernA) * vA * l * (1.0 + 1.3 * un), 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},fn)),v=new Ai(Pe,u(!0)),_=new ki(Pe,u(!1));return v.frustumCulled=_.frustumCulled=!1,v.renderOrder=_.renderOrder=7,ln.add(v,_),et.ideenGroesse=v.material.uniforms.uGroesse,{punkte:v,striche:_}})();(function(){let u=o?3200:8200,v=new Float32Array(u*3),_=new Float32Array(u),b=new Float32Array(u),P=new Float32Array(u);for(let k=0;k<u;k++){let q=st-12+p()*(ce-st+26),ne=q<3,ae=(ne?5.2:5)+Math.pow(p(),.65)*17,re=p()*f;ne&&Math.sin(re)*ae>1.2&&(re=-re),v.set([Math.cos(re)*ae+se*h(1,9,q),-q,Math.sin(re)*ae],k*3),_[k]=p()*100,b[k]=(.2+p()*.42)*(1+1.6*h(0,ce,q)),P[k]=q<0?0:h(0,20,q)*(p()<.55?1:0)}let G=new $t;G.setAttribute("position",new _t(v,3)),G.setAttribute("aK",new _t(_,1)),G.setAttribute("aH",new _t(b,1)),G.setAttribute("aF",new _t(P,1));let V=new Ai(G,new At(Object.assign({uniforms:Ii(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Kn+wr+S+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; varying vec3 vC; varying float vA;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .21 + aK), sin(uZeit * .17 + aK * 1.7), cos(uZeit * .19 + aK * 2.3)) * .14;
          float r0, r1; vec3 st = stoss(p, uWelle0, 9.0, r0) * 1.6; stoss(p, uWelle1, 7.0, r1); p += st;       /* der Sto\xDF des Brechens schiebt sie; ein Klick l\xE4sst sie nur aufleuchten */
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .1 * (-mv.z) * uTanH;
          float da = smoothstep(-position.y - 6.0, -position.y + 1.0, uFront);
          float funkeln = .5 + .5 * sin(uZeit * (.7 + fract(aK) * 1.9) + aK * 6.0);
          float vorBruch = 1.0 - step(0.0, uFront);   /* M nb: vor dem Brechen keine fernen Funken dicht vor der Kamera (dort wurden sie zu blassen Flecken) */
          vA = aH * (.32 + .68 * da) * funkeln * (1.0 + 3.0 * nah + 4.0 * r0 + 2.0 * r1 + uPuls * .7) * smoothstep(mix(.3, 1.4, vorBruch), mix(1.8, 2.8, vorBruch), -mv.z) * exp(-max(-mv.z - 8.0, 0.0) * .035);
          vC = mix(mix(vec3(.74, .8, 1.0), vec3(1.0, .9, .8), step(.78, fract(aK * 3.17)) * .6), mix(spektrum(fract(aK * .37)), vec3(1.0), .35), max(aF * da, r0));   /* H 07.12.: einzelne Sterne eine Spur w\xE4rmer */
          vA *= 1.15 * punktFlaeche(min(uGroesse * (.6 + fract(aK * 7.3) * .9) * (1.0 + nah * .9 + r0) / max(-mv.z, .3), uGroesse * .42), -mv.z, 1.0, 4.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:H+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},fn)));V.frustumCulled=!1,V.renderOrder=1,ln.add(V),et.leereGroesse=V.material.uniforms.uGroesse})();let cn=(function(){let u=o?36:74,v=new Float32Array(u*3),_=new Float32Array(u),b=new Float32Array(u),P=-(nt+.55*(Je-nt));for(let k=0;k<u;k++){let q=y()*f,ne=y()*2-1,ae=Math.sqrt(1-ne*ne),re=4.4+y()*4.2;v.set([Math.cos(q)*ae*re,P+ne*re*.8,Math.sin(q)*ae*re],k*3),_[k]=y()*100,b[k]=.35+y()*.65}let G=new $t;G.setAttribute("position",new _t(v,3)),G.setAttribute("aK",new _t(_,1)),G.setAttribute("aH",new _t(b,1));let V=new Ai(G,new At(Object.assign({uniforms:Ii(["uZeit","uBildPx","uFokus"],{uGroesse:{value:1},uAn:{value:0},uNah:{value:1.2}}),vertexShader:S+`attribute float aK; attribute float aH; uniform float uZeit; uniform float uGroesse; uniform float uAn; uniform float uNah; varying float vA; varying vec3 vC;
        void main() { vec3 p = position + vec3(sin(uZeit * .11 + aK), sin(uZeit * .09 + aK * 1.7), cos(uZeit * .1 + aK * 2.3)) * .08;
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vA = aH * uAn * (.7 + .3 * sin(uZeit * (.25 + fract(aK) * .4) + aK * 3.0)) * smoothstep(uNah, uNah + 1.2, tief) * exp(-max(tief - 9.0, 0.0) * .12);   /* M nb: ganz nah vor der Kamera keine (gro\xDFe, blasse Kreise wirkten wie Flecken); uNah: an der Linse etwas weiter weg */
          vC = mix(vec3(1.0, .95, .88), vec3(.92, .95, 1.0), smoothstep(.35, .65, fract(aK * 3.7)));   /* M 07.12. mittags: auch die Schwebeteilchen warmwei\xDF bis wei\xDF statt orange oder blau (Leon: \u201EDie farbigen Punkte passen nicht\u201C) */   /* M nb: entschieden warm oder k\xFChl (vorher grau, Pr\xFCfer: \u201Ewie Flecken\u201C) */
          vA *= 1.1 * punktFlaeche(min(uGroesse * (.8 + fract(aK * 7.3) * 1.2) / max(tief, .3), uGroesse * .7), tief, .8, 4.5); gl_Position = projectionMatrix * mv; }`,fragmentShader:H+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l * (1.0 + 3.0 * smoothstep(1.4, 4.0, vCoc / vKern)), 1.0); }"},fn)));return V.frustumCulled=!1,V.renderOrder=2,V.visible=!1,ln.add(V),et.schwebGroesse=V.material.uniforms.uGroesse,V})();function tn(){let u=new Kt(new Ci(1,1),new At(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new Me(9,0)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Kn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; varying vec2 vUv;
        void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
          float flack = 1.0 + (rausch(vec2(uZeit * 12.0, 1.7)) - .5) * .8 * uUnruhe + (rausch(vec2(uZeit * 2.3, 9.1)) - .5) * .35 * uUnruhe + uGlimm;
          float kern = smoothstep(uKern + .9, uKern - .9, d);
          float hof = exp(-d / (uHof * .26)) * .62 + exp(-d * d / (uHof * uHof * .5)) * .07;      /* spitz zur Mitte hin: gl\xFChender Punkt, kein Ball */
          float licht = kern * mix(1.7, .9, uFlach) + hof * flack * (1.0 - uFlach);
          float spl = 0.0;                                                                 /* Splitter: uSplit = (Alter in Sekunden, Zufallswert) */
          if (uSplit.x < .38) { float a = uSplit.x / .38;
            for (int i = 0; i < 5; i++) { float fi = float(i); float w = hash(vec2(uSplit.y, fi + .3)) * 6.2832; vec2 r = vec2(cos(w), sin(w));
              float lang = dot(q, r), quer = abs(q.x * r.y - q.y * r.x), weite = 10.0 + 18.0 * hash(vec2(fi + 2.1, uSplit.y));
              float kopf = uKern + 3.0 + weite * (1.0 - (1.0 - a) * (1.0 - a));
              spl += smoothstep(1.0, .2, quer) * smoothstep(kopf + .8, kopf - .8, lang) * smoothstep(kopf - 5.0 - weite * .3, kopf, lang) * (1.0 - a) * step(fi, 2.5 + 2.5 * hash(vec2(uSplit.y, 7.7))); } }
          vec3 farbe = vec3(1.0, .97, .92) * (licht + spl * 1.3 * (1.0 - uFlach));
          if (uBunt > 0.0) {                                                               /* D: der Schlussfunke tr\xE4gt alle Farben (wie in Konzept C): ein Kranz, der langsam uml\xE4uft */
            float w = atan(q.y, q.x); float kranz = pow(rausch(vec2(cos(w), sin(w)) * 3.0 + uZeit * .12), 4.0) * exp(-d / (uHof * .55)) * 2.2;
            farbe += spektrum(fract(w / 6.2832 + uZeit * .03)) * (kranz * 1.6 + exp(-pow((d - uHof * .75) / (uHof * .16), 2.0)) * .3) * uBunt; }
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},fn)));return u.frustumCulled=!1,u.renderOrder=9,ln.add(u),u}function kt(u,v,_,b,P){let G=u.material.uniforms,V=2*(b*3.2+36);G.uKern.value=_,G.uHof.value=b,G.uPx.value=V,u.position.copy(v),u.scale.setScalar(V*P)}let at=tn(),dn=tn(),Xt=c(se,-ce,0),gn=1,ei=new Ri;ei.position.set(F.z,-F.x,0);let vn=D(T).map(u=>new Me(u[1]-F.z,-(u[0]-F.x))),os=(function(){let u=new oa(vn),v=new xo(u,{depth:2*gn-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return v.translate(0,0,-gn+.07),v.computeVertexNormals(),v})(),en=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Fn=new Sn(4,4,{type:Zn,depthBuffer:!1}),pn=new At({transparent:!0,depthWrite:!1,depthTest:!1,side:vi,uniforms:{tHinter:{value:Fn.texture},uAufl:{value:new Me(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new O},uZeit:et.uZeit,uSp:et.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Kn+en+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),yn=new At(Object.assign({side:wn,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:en+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},fn)),xn=new Kt(os,pn),Hs=new Kt(os,yn);xn.renderOrder=12,Hs.renderOrder=8;let ti=(function(){let u=[],v=[],_=[];for(let k=0;k<3;k++){let q=vn[k],ne=vn[(k+1)%3];_.push([q.x,q.y,gn,ne.x,ne.y,gn])}for(let k=0;k<3;k++){let q=vn[k];_.push([q.x,q.y,gn,q.x,q.y,-gn])}for(let k=0;k<3;k++){let q=vn[k],ne=vn[(k+1)%3];_.push([q.x,q.y,-gn,ne.x,ne.y,-gn])}let b=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];_.forEach((k,q)=>{let ne=q<3?b[q]:q<6?.54:[.7,.8,.9][q-6],ae=q<3?P[q]:q<6?.7:[.8,.9,1][q-6];u.push(...k),v.push(ne,ae)});let G=new $t;G.setAttribute("position",new qt(u,3)),G.setAttribute("aL",new qt(v,1));let V=new ki(G,new At(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},fn)));return V.renderOrder=13,V})();ei.add(Hs,xn,ti),ln.add(ei);let Er=new $t,Pu=new Float32Array((Z+1)*2*3),Iu=new Float32Array((Z+1)*2*3),Lu=new Float32Array((Z+1)*2),Uo=new wt;{let u=[];for(let v=0;v<Z;v++){let _=v*2;u.push(_,_+1,_+2,_+1,_+3,_+2)}Er.setIndex(u);for(let v=0;v<=Z;v++)m((v-.5)/(Z-1),Uo).lerp(L,.35),Iu.set([1,.97,.92],v*6),Iu.set([Uo.r,Uo.g,Uo.b],v*6+3),Lu[v*2]=0,Lu[v*2+1]=1}Er.setAttribute("position",new _t(Pu,3).setUsage(oi)),Er.setAttribute("color",new _t(Iu,3)),Er.setAttribute("aD",new _t(Lu,1));let _a=new Kt(Er,new At(Object.assign({side:Gn,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:et.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},fn)));_a.frustumCulled=!1,_a.renderOrder=10,ln.add(_a);function td(u){for(let _=0;_<=Z;_++){let b=u[Math.min(_,Z-1)],P=u[Math.max(_-1,0)],G=(_/Z-.5)*2*.07;Pu.set([b.ein[1]+G,-b.ein[0],0],_*6);let V=(b.aus[1]+P.aus[1])/2,k=-(b.aus[0]+P.aus[0])/2,q=_===0?b.aus[1]-(u[1].aus[1]-b.aus[1])*.5:_===Z?P.aus[1]+(P.aus[1]-u[Z-2].aus[1])*.5:V,ne=_===0?-b.aus[0]+(u[1].aus[0]-b.aus[0])*.5:_===Z?-P.aus[0]-(P.aus[0]-u[Z-2].aus[0])*.5:k;Pu.set([q,ne,0],_*6+3)}Er.attributes.position.needsUpdate=!0}td(Ut),pn.uniforms.uEin.value.set(Ut[0].ein[1],-Ut[0].ein[0],0);let ls=c((Ut[0].aus[1]+Ut[Z-1].aus[1])/2,-(Ut[0].aus[0]+Ut[Z-1].aus[0])/2,0),Wi=new Kt(new Ci(15,15),new At(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Kn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},fn)));Wi.position.copy(ls),Wi.frustumCulled=!1,Wi.renderOrder=14,ln.add(Wi);let Li=new Kt(new Ci(56,56),new At(Object.assign({side:Gn,uniforms:{uSp:et.uSp,uZeit:et.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Kn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},fn)));Li.position.copy(ls),Li.frustumCulled=!1,Li.renderOrder=14,ln.add(Li);let Du=[xn,Wi,Li];function Jm(u){let v=[];for(let _=0;_<Z;_++)v.push(z(u,R(Et(_)))||Ut[_]);Mi(v,zt),br.needsUpdate=!0,Sr.needsUpdate=!0,td(v)}let Tr=new Ri;Tr.position.set(0,-fe,0),ln.add(Tr);let nd=(function(){let u=[],v=Q-.03,_=64,b=Math.abs(we(v)-fe);for(let P=0;P<=_;P++){let G=v*P/_;u.push(new Me(Math.max(G,1e-4),-(we(G)-fe)))}for(let P=1;P<12;P++){let G=-Math.PI/2+Math.PI*P/12;u.push(new Me(v+b*.9*Math.cos(G),b*Math.sin(G)))}for(let P=_;P>=0;P--){let G=v*P/_;u.push(new Me(Math.max(G,1e-4),-($e(G)-fe)))}return new fo(u,o?72:120)})(),bi=new At({transparent:!0,depthWrite:!1,depthTest:!1,side:vi,uniforms:{tHinter:{value:Fn.texture},uAufl:pn.uniforms.uAufl,uLicht:{value:0},uGlut:{value:0},uBlitz:{value:0},uPerle:{value:new jt(0,99,0,0)},uZeit:et.uZeit,uSp:et.uSp,uFunke:{value:new jt(0,-Ue,0,0)},uRing:{value:new jt(0,0,0,-1)}},vertexShader:pn.vertexShader,fragmentShader:Kn+`
      uniform sampler2D tHinter; uniform vec2 uAufl; uniform float uLicht; uniform float uGlut; uniform float uBlitz; uniform vec4 uPerle; uniform vec4 uFunke; uniform vec4 uRing;
      varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      float linsStudio(vec3 r) {
        float ring = exp(-pow((r.y - .62) / .05, 2.0)) * .9 + exp(-pow((r.y - .9) / .035, 2.0)) * .5;      /* zwei schmale Lichtringe hoch oben: geschwungene Glanzlinien auf der Oberseite */
        float seite = exp(-pow((r.x + .78) / .06, 2.0)) * smoothstep(-.5, .3, r.y) * .55 + exp(-pow((r.x - .86) / .05, 2.0)) * smoothstep(-.2, .6, r.y) * .3;   /* zwei schmale Streifen links und rechts */
        float boden = exp(-pow((r.y + .42) / .07, 2.0)) * .16;                                                /* ein schwacher Streifen unten: Glanz auf der Unterseite */
        return ring + seite + boden; }
      void main() {
        vec3 n = normalize(vNv), v = normalize(-vPv); float ndv = max(dot(n, v), 0.0);
        vec2 uv = gl_FragCoord.xy / uAufl; float fres = .035 + .965 * pow(1.0 - ndv, 5.0);
        vec3 hinten = texture2D(tHinter, uv - n.xy * (.05 + .16 * (1.0 - ndv))).rgb;                       /* die Linse verzieht, was hinter ihr liegt (st\xE4rker als am Prisma) */
        vec3 nw = normalize(vNw), vw = normalize(cameraPosition - vPw); vec3 r = reflect(-vw, nw);
        vec3 farbe = hinten * (1.0 - fres) * vec3(.95, .97, .99) + vec3(linsStudio(r)) * fres * 1.5 + vec3(.55, .68, 1.0) * pow(1.0 - ndv, 3.0) * .08;   /* Randton wie am Prisma */
        vec2 q = vPw.xz; float rr = length(q) / ${Q.toFixed(3)}, unten = 1.0 - smoothstep(${(-(fe+Re*.5)).toFixed(3)}, ${(-(fe+.05)).toFixed(3)}, vPw.y);
        float matt = smoothstep(.5, .15, abs(normalize(vNw).y)) * smoothstep(.9, .97, rr);  /* die Kante, an der sich beide Fl\xE4chen treffen: eine feine helle Linie, die Licht f\xE4ngt */
        farbe = mix(farbe, vec3(.16, .17, .19) + hinten * .3, matt * .7);
        vec3 zf = normalize(uFunke.xyz - vPw); float gl = max(dot(r, zf), 0.0);          /* der Funke spiegelt sich im Glas: ein kleiner, scharfer Glanzpunkt, der mit dem Blick wandert */
        farbe += vec3(1.0, .97, .92) * uFunke.w * (pow(gl, 1400.0) * .55 + pow(gl, 90.0) * .02) * (.4 + 2.4 * fres);
        float dp = length(vPw - uPerle.xyz);
        float licht = smoothstep(.95, .45, rr) * (.012 + .05 * unten) + .09 * exp(-rr * rr * 9.0) * unten;   /* das Licht des Funkens im Glas: ein Hauch \xFCber der \xD6ffnung, unten zur Achse hin dichter, wo die Strahlen zusammenlaufen */
        float kegelGlanz = smoothstep(-.05, -.55, r.y) * fres * 1.6;                       /* die Unterseite spiegelt den hellen Lichtkegel unter ihr */
        farbe += vec3(1.0, .97, .92) * (uGlut * (.004 + licht + matt * .22 + kegelGlanz * .5) + uPerle.w * (exp(-dp * dp / .01) * 1.3 + exp(-dp * dp / .12) * .22));
        /* M nb (Auftrag: \u201Efallen ... durch die Linse (sie leuchtet dabei auf)\u201C): Geht eine Perle hindurch, leuchtet das Glas sichtbar auf, und vom Eintrittspunkt l\xE4uft
           ein feiner Lichtring \xFCber das Glas (wie der Ton eines angeschlagenen Glases); uRing = Eintrittspunkt und Alter 0 bis 1 (kleiner 0: keiner) */
        farbe += vec3(1.0, .97, .92) * uBlitz * (.05 + .22 * exp(-rr * rr * 4.0) * (.5 + .5 * unten));
        if (uRing.w >= 0.0) { float dr = length(vPw - uRing.xyz) - uRing.w * 2.3; farbe += vec3(1.0, .97, .92) * exp(-dr * dr / .004) * (1.0 - uRing.w) * (1.0 - uRing.w) * .4 * (.4 + 1.6 * fres); }
        gl_FragColor = vec4(farbe * (1.0 + uBlitz * .5), uLicht); }`}),Uu=new At(Object.assign({side:wn,uniforms:{uLicht:{value:0},uGlut:{value:0}},vertexShader:yn.vertexShader,fragmentShader:`uniform float uLicht; uniform float uGlut; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = pow(1.0 - ndv, 4.0);   /* M nb: innen nur ein Hauch Kante */
        gl_FragColor = vec4((vec3(.7, .8, 1.0) * f * .06 + vec3(1.0, .97, .92) * uGlut * .012) * uLicht, 1.0); }`},fn)),Fo=new Kt(nd,bi),Fu=new Kt(nd,Uu);Fo.renderOrder=12,Fu.renderOrder=8,Fo.frustumCulled=Fu.frustumCulled=!1,Tr.add(Fu,Fo);let No=(function(){let u=[],v=[],_=[],P=Q-.03,G=P+.9*Math.abs(we(P)-fe)+.002,V=Math.PI/2-Bt;for(let ne of[1,-1])for(let ae=0;ae<64;ae++){let re=V+ne*Math.PI*ae/64,pe=V+ne*Math.PI*(ae+1)/64;u.push(Math.cos(re)*G,0,Math.sin(re)*G,Math.cos(pe)*G,0,Math.sin(pe)*G),v.push(.45*ae/64,.45*(ae+1)/64),_.push(0,0)}for(let ne of[-Bt,Math.PI-Bt])for(let ae of[!0,!1])for(let re=0;re<32;re++){let pe=G*(1-re/32),_e=G*(1-(re+1)/32),Ye=Ke=>{let Ie=ae?-($e(Math.min(Ke,P))-fe):-(we(Math.min(Ke,P))-fe),Ne=Ke>P?Math.sqrt(Math.max(0,1-Math.pow((Ke-P)/(G-P),2))):1;return Ie*Ne+(ae?.003:-.003)};u.push(Math.cos(ne)*pe,Ye(pe),Math.sin(ne)*pe,Math.cos(ne)*_e,Ye(_e),Math.sin(ne)*_e),v.push(.45+.4*re/32,.45+.4*(re+1)/32),_.push(1,1)}let k=new $t;k.setAttribute("position",new qt(u,3)),k.setAttribute("aL",new qt(v,1)),k.setAttribute("aArt",new qt(_,1));let q=new ki(k,new At(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1},uBogen:{value:1}},vertexShader:"attribute float aL; attribute float aArt; varying float vL; varying float vArt; void main() { vL = aL; vArt = aArt; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; uniform float uBogen; varying float vL; varying float vArt;
        void main() { float da = step(vL, uZeichne), spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999), an = mix(uAn, uAn * uBogen, vArt);
          gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * an + spitze * 3.0 * mix(1.0, uBogen, vArt)), 1.0); }`},fn)));return q.renderOrder=13,q.frustumCulled=!1,Tr.add(q),q})();function id(u,v,_,b,P){let G=b*_,V=new Kt(new po(G*1.05,G*1.05,_,40,1,!1),new At(Object.assign({side:wn,uniforms:{uSpitze:{value:c(0,-u,0)},uRicht:{value:v},uK:{value:b},uH:{value:_},uHell:{value:0},uVon:{value:-1},uBis:{value:2},uEps:{value:.1},uZeit:et.uZeit,uWeich:{value:.5},uHuelle:{value:0},uPunkt:{value:0},uAbf:{value:1},uHL:{value:1},uBasis:{value:.62}},vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSpitze; uniform float uRicht; uniform float uK; uniform float uH; uniform float uHell; uniform float uVon; uniform float uBis; uniform float uEps; uniform float uZeit;
        uniform float uWeich; uniform float uHuelle; uniform float uPunkt; uniform float uAbf; uniform float uHL; uniform float uBasis; varying vec3 vW;
        void main() {
          vec3 D = normalize(vW - cameraPosition), O = cameraPosition - uSpitze; float R = uK * uH;
          float a = D.x * D.x + D.z * D.z, b = O.x * D.x + O.z * D.z, c = O.x * O.x + O.z * O.z - R * R, disc = b * b - a * c;
          if (a < 1e-7 || disc <= 0.0) discard;
          float sq = sqrt(disc), t0 = (-b - sq) / a, t1 = (-b + sq) / a, dy = uRicht * D.y, oy = uRicht * O.y;
          if (abs(dy) > 1e-6) { float ta = -oy / dy, tb = (uH - oy) / dy; t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb)); } else if (oy < 0.0 || oy > uH) discard;
          t0 = max(t0, 0.0); if (t1 <= t0) discard;
          float dt = (t1 - t0) / ${P}.0, j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453), summe = 0.0;   /* M nb: zuf\xE4llig je Bildpunkt (feines Korn statt eines schr\xE4gen Gitters an der Spitze) */
          for (int i = 0; i < ${P}; i++) {
            vec3 P = O + D * (t0 + (float(i) + j) * dt); float h = uRicht * P.y, rad = uK * h, x = length(P.xz) / max(rad, 1e-4), hq = h / uH;
            float rand = 1.0 - smoothstep(uWeich, 1.0, x), huelle = smoothstep(.6, .93, x) * (1.0 - smoothstep(.93, 1.0, x)) * uHuelle * mix(1.0, (1.0 - hq) * (1.0 - hq), uHL);
            float d2 = mix(rad * rad, dot(P, P), uPunkt);   /* unten dr\xE4ngt sich das Licht im Querschnitt, oben strahlt es von einem Punkt aus */
            summe += (rand * .6 + huelle) * smoothstep(uVon - .07, uVon + .02, hq) * (1.0 - smoothstep(uBis - .02, uBis + .07, hq)) * (1.0 - smoothstep(uBasis, 1.0, hq)) / (pow(d2, uAbf) + uEps * uEps); }
          gl_FragColor = vec4(vec3(1.0, .97, .92) * summe * dt * uHell, 1.0); }`},fn)));return V.position.set(0,-u+v*_/2,0),V.frustumCulled=!1,V.visible=!1,ln.add(V),V}let ci=Q*.9,Ar=$e(ci)-Ue,Rr=We-we(ci),Cr=id(Ue,-1,Ar,ci/Ar,o?16:28),ya=id(We,1,Rr,ci/Rr,o?20:44);Cr.renderOrder=14,ya.renderOrder=6,Object.assign(Cr.material.uniforms,{uEps:{value:.3},uWeich:{value:.3},uPunkt:{value:1},uAbf:{value:.5},uHL:{value:0},uHuelle:{value:.55},uBasis:{value:.86}}),Object.assign(ya.material.uniforms,{uEps:{value:.13},uWeich:{value:.42},uHuelle:{value:.75},uHL:{value:.4},uBasis:{value:.8}});let Bo=tn(),sd=c(0,-We,0),Ma=(function(){let u=o?170:320,v=u*2,_=new Float32Array(v),b=new Float32Array(v),P=[],G=We-.3,V=N+.02;for(let ne=0;ne<u;ne++)for(let ae=0;ae<2;ae++)_[ne*2+ae]=G+(V-G)*ne/(u-1),b[ne*2+ae]=ae?1:-1;for(let ne=0;ne<u-1;ne++){let ae=ne*2;P.push(ae,ae+1,ae+2,ae+1,ae+3,ae+2)}let k=new $t;k.setAttribute("position",new _t(new Float32Array(v*3),3)),k.setAttribute("aS",new _t(_,1)),k.setAttribute("aSeite",new _t(b,1)),k.setIndex(P);let q=new Kt(k,new At(Object.assign({side:Gn,uniforms:Ii(["uFront","uZeit","uSp","uBildPx","uTanH","uPuls"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.32},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uPerlS:{value:new Float32Array(he).fill(-99)},uPerlA:{value:new Float32Array(he)}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Kn+`uniform float uFront; uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uPerlS[${he}]; uniform float uPerlA[${he}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* M nb: uEnde = wo der Strahl im Bild endet (h\xF6chstens bis \xFCber den Satz, sonst die Spitze des Lichts) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${he}; j++) { float ps = uPerlS[j]; n += smoothstep(ps + .3, ps - .05, vS); float dd = (vS - ps) / .11; stoss += uPerlA[j] * exp(-dd * dd); }
          float rc = max(uKern * (1.0 + uSchritt * n), .7 * vWpp), x = abs(vX);
          float kern = exp(-x * x / (rc * rc));                                            /* heller Kern */
          float rb = rc * 2.7 + 2.0 * vWpp, koerper = exp(-x * x / (rb * rb));             /* K\xF6rper: weich wie ein echter Lichtstrahl, kein harter Rand */
          float rh = rb * 2.0 + 4.0 * vWpp, schein = exp(-x / rh), weit = exp(-x / (rh * 2.8));   /* Streulicht in der Luft */
          float a = vX / rb;                                                               /* quer im K\xF6rper gemessen */
          vec2 q = vec2(a * 1.5 + .07 * sin(vS * .8 - uZeit * .35), vS * .85 - uZeit * .7);   /* lang gestreckt: F\xE4den l\xE4ngs des Strahls, kein Schl\xE4ngeln */
          float f1 = 1.0 - abs(2.0 * rausch(q) - 1.0), f2 = 1.0 - abs(2.0 * rausch(vec2(a * 2.3 + 5.3, vS * 1.3 - uZeit * 1.15)) - 1.0);
          float kaustik = pow(f1, 16.0) + .6 * pow(f2, 20.0);                              /* feine Lichtf\xE4den, die langsam nach unten flie\xDFen */
          float leben = .9 + .07 * sin(vS * 2.3 - uZeit * 1.9) + .14 * pow(rausch(vec2(vS * .8 - uZeit * .65, 4.0)), 3.0);
          float I = kern * (.78 + .04 * n) + koerper * (.11 + .014 * n + 1.0 * kaustik) + schein * (.03 + .004 * n) + weit * .01;
          float ende = smoothstep(uEnde + .04, uEnde - .4, vS), kopf = exp(-pow((vS - uEnde) / .22, 2.0));
          I = I * leben * ende + kopf * (kern * .6 + schein * .18);
          I += stoss * (kern * 1.1 + koerper * .45 + schein * .12) * smoothstep(uEnde + .1, uEnde - .25, vS);   /* eine Perle l\xE4uft als feines Lichtpaket hinunter */
          I *= smoothstep(${(We-.06).toFixed(3)}, ${(We+.2).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},fn)));return q.frustumCulled=!1,q.renderOrder=6,q.visible=!1,ln.add(q),q})(),rd=(function(){let u=o?380:820,v=o?110:240,_=new Float32Array(u*3),b=new Float32Array(u),P=we(0)-.1,G=N+.15;for(let q=0;q<u;q++){let ne,ae,re=y()*f;if(q<v){let pe=y()<.45,_e=Math.pow(y(),.7);ne=pe?Ue+.08+_e*($e(ci)-Ue-.1):We-.04-_e*(We-we(ci)-.06),ae=(pe?(ne-Ue)*ci/Ar:(We-ne)*ci/Rr)*Math.sqrt(y())*1.02}else ne=P+y()*(G-P),ae=(y()<.7?.16:.5)*Math.sqrt(y());_.set([Math.cos(re)*ae,-ne,Math.sin(re)*ae],q*3),b[q]=y()*100}let V=new $t;V.setAttribute("position",new _t(_,3)),V.setAttribute("aK",new _t(b,1));let k=new Ai(V,new At(Object.assign({uniforms:Ii(["uZeit","uFront","uBildPx","uFokus"],{uGroesse:{value:1},uRc:{value:.05},uStrahl:{value:0},uKegel:{value:0},uKegelO:{value:0}}),vertexShader:S+`attribute float aK; uniform float uZeit; uniform float uFront; uniform float uGroesse; uniform float uRc; uniform float uStrahl; uniform float uKegel; uniform float uKegelO; varying float vA;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .1 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * .045;
          float s = -p.y, r = length(p.xz), rb = uRc * 2.7 + .012;
          float imStrahl = (exp(-r * r / (rb * rb)) + .25 * exp(-r / (rb * 2.5))) * smoothstep(${We.toFixed(3)}, ${(We+.25).toFixed(3)}, s) * smoothstep(uFront + .05, uFront - .3, s) * uStrahl;
          float h = ${We.toFixed(3)} - s, rad = ${(ci/Rr).toFixed(4)} * h;
          float imKegel = step(0.0, h) * step(h, ${Rr.toFixed(3)}) * (1.0 - smoothstep(rad * .8, rad * 1.04, r)) * min(1.6, .05 / (rad * rad + .03)) * smoothstep(1.0 - uKegel - .06, 1.0 - uKegel, h / ${Rr.toFixed(3)});
          float ho = s - ${Ue.toFixed(3)}, rado = ${(ci/Ar).toFixed(4)} * ho;
          float imOben = step(0.0, ho) * step(ho, ${Ar.toFixed(3)}) * (1.0 - smoothstep(rado * .8, rado * 1.04, r)) * min(1.4, .16 / (ho + .08)) * smoothstep(uKegelO + .06, uKegelO, ho / ${Ar.toFixed(3)});   /* M nb: nur, wo das Licht schon angekommen ist */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vA = (imStrahl * 1.9 + imKegel * 1.3 + imOben * .9) * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0)) * smoothstep(.4, 1.5, tief);
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3)) / max(tief, .3), uGroesse * .4), tief, .5, 4.0);
          gl_Position = projectionMatrix * mv; }`,fragmentShader:H+"varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vec3(1.0, .97, .92) * vA * l, 1.0); }"},fn)));return k.frustumCulled=!1,k.renderOrder=7,k.visible=!1,ln.add(k),et.staubGroesse=k.material.uniforms.uGroesse,k})(),Oo=J.linie.map(function(u,v){let _=[.5,2.66,.78,2.9,.3,2.42,1.02,2.2][v],b=_-Bt,P=Q*[.66,.74,.56,.8,.7,.6,.84,.64][v],G=c(0,-Ue,0),V=c(Math.cos(b)*P,-$e(P),Math.sin(b)*P),k=V.clone().sub(G).normalize(),q=G.clone().addScaledVector(k,.16),ne=V.clone().sub(c(0,-(fe-Re/2+Se),0)).normalize(),ae=1/1.9,re=-ne.dot(k),pe=1-ae*ae*(1-re*re),_e=k.clone().multiplyScalar(ae).addScaledVector(ne,ae*re-Math.sqrt(Math.max(0,pe))).normalize(),Ye=0,Ke=Re*2.5,Ie=c();for(let Zt=0;Zt<40;Zt++){let Tt=(Ye+Ke)/2;Ie.copy(V).addScaledVector(_e,Tt),-Ie.y<we(Math.hypot(Ie.x,Ie.z))?Ye=Tt:Ke=Tt}let Ne=V.clone().addScaledVector(_e,(Ye+Ke)/2),ht=c(0,-We,0),Ze=q.distanceTo(V),pt=V.distanceTo(Ne),ft=Ne.distanceTo(ht);return{text:u,j:v,C:G,start:q,ein:V,aus:Ne,F:ht,L:[Ze,Ze+pt,Ze+pt+ft],ort:c(),bogen:0,kopf:0,schildA:0,oben:0,innen:0,ton:!1,rechts:Math.cos(_)>0}});function Qm(u,v){if(v<0){let b=h(-.0022,0,v);return u.ort.copy(u.C).lerp(u.start,b),0}if(v<C){let b=v/C,P=b*b*(3-2*b)*.75+b*.25;return u.ort.copy(u.start).lerp(u.ein,P),u.L[0]*P}if(v<it){let b=(v-C)/(it-C);return u.ort.copy(u.ein).lerp(u.aus,b),u.L[0]+(u.L[1]-u.L[0])*b}let _=Math.pow(d((v-it)/(me-it),0,1),.8);return u.ort.copy(u.aus).lerp(u.F,_),u.L[1]+(u.L[2]-u.L[1])*_}let zo=new Float32Array(he*3),Nu=new Float32Array(he),Bu=new Float32Array(he),ad=new Float32Array(he).fill(3.4),Di=new $t;Di.setAttribute("position",new _t(zo,3).setUsage(oi)),Di.setAttribute("aOben",new _t(Nu,1).setUsage(oi)),Di.setAttribute("aInnen",new _t(Bu,1).setUsage(oi)),Di.setAttribute("aGr",new _t(ad,1).setUsage(oi));let od=u=>new At(Object.assign({uniforms:Ii(["uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:S+`attribute float aOben; attribute float aInnen; attribute float aGr; uniform float uGroesse; varying float vA;
      void main() { vec4 mv = viewMatrix * vec4(position, 1.0); float tief = -mv.z; vA = ${u?"aInnen":"aOben"} * smoothstep(.3, 1.2, tief);
        vA *= 2.2 * punktFlaeche(min(uGroesse * aGr / max(tief, .3), uGroesse * .7), tief, .6, 7.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:H+"varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vec3(1.0, .975, .93) * vA * l, 1.0); }"},fn)),Vs=new Ai(Di,od(!1)),Pr=new Ai(Di,od(!0));Vs.renderOrder=14,Pr.renderOrder=7,Vs.frustumCulled=Pr.frustumCulled=!1,Vs.visible=Pr.visible=!1,ln.add(Vs,Pr),et.perlGroesse=Vs.material.uniforms.uGroesse,Pr.material.uniforms.uGroesse=et.perlGroesse;let ld=(function(){let u=[],v=[],_=[],b=[],P=[],G=[],V=[],k=[],q=[];function ne(re,pe,_e,Ye,Ke,Ie){let Ne=_.length;for(let ht of[0,1])for(let Ze of[-1,1])u.push(re.x,re.y,re.z),v.push(pe.x,pe.y,pe.z),_.push(ht),b.push(Ze),P.push(_e),G.push(Ye),V.push(Ke),k.push(Ie);q.push(Ne,Ne+1,Ne+2,Ne+1,Ne+3,Ne+2)}Oo.forEach(re=>{ne(re.start,re.ein,0,re.L[0],re.j,0),ne(re.ein,re.aus,re.L[0],re.L[1],re.j,1),ne(re.aus,re.F,re.L[1],re.L[2],re.j,1)});for(let re=0;re<2;re++)for(let pe=0;pe<5;pe++){let _e=(pe+re*.5)/5*f+.3,Ye=Q*(re?.82:.5),Ke=c(0,-Ue,0),Ie=c(Math.cos(_e)*Ye,-$e(Ye),Math.sin(_e)*Ye),Ne=Ie.clone().sub(Ke).normalize(),ht=Ie.clone().sub(c(0,-(fe-Re/2+Se),0)).normalize(),Ze=1/1.9,pt=-ht.dot(Ne),ft=1-Ze*Ze*(1-pt*pt),Zt=Ne.clone().multiplyScalar(Ze).addScaledVector(ht,Ze*pt-Math.sqrt(Math.max(0,ft))).normalize(),Tt=0,an=Re*2.5,be=c();for(let ee=0;ee<40;ee++){let De=(Tt+an)/2;be.copy(Ie).addScaledVector(Zt,De),-be.y<we(Math.hypot(be.x,be.z))?Tt=De:an=De}let ot=Ie.clone().addScaledVector(Zt,(Tt+an)/2),Ee=c(0,-We,0),xe=Ke.distanceTo(Ie)*.35,Le=Ke.distanceTo(Ie),ve=Le+Ie.distanceTo(ot),Ge=ve+ot.distanceTo(Ee);ne(Ie,ot,Le,ve,he,1)}let ae=new $t;return ae.setAttribute("position",new _t(new Float32Array(_.length*3),3)),[["aA",u,3],["aB",v,3],["aEnde",_,1],["aSeite",b,1],["aLa",P,1],["aLb",G,1],["aJ",V,1],["aTeil",k,1]].forEach(re=>ae.setAttribute(re[0],new qt(re[1],re[2]))),ae.setIndex(q),ae})(),cd=u=>new At(Object.assign({side:Gn,uniforms:{uBild:{value:new Me(1,1)},uBreitPx:{value:1.6},uPerlL:{value:new Float32Array(he+1)},uPerlH:{value:new Float32Array(he+1)},uFaecher:{value:0},uZeit:et.uZeit},vertexShader:`attribute vec3 aA; attribute vec3 aB; attribute float aEnde; attribute float aSeite; attribute float aLa; attribute float aLb; attribute float aJ; attribute float aTeil;
      uniform vec2 uBild; uniform float uBreitPx; varying float vL; varying float vQ; varying float vJ; varying float vLa; varying float vLb;
      void main() {
        vec4 ca = projectionMatrix * viewMatrix * vec4(aA, 1.0), cb = projectionMatrix * viewMatrix * vec4(aB, 1.0);
        vec2 sa = ca.xy / max(ca.w, 1e-4) * uBild, sb = cb.xy / max(cb.w, 1e-4) * uBild, dir = normalize(sb - sa + vec2(1e-5, 0.0)), nrm = vec2(-dir.y, dir.x);
        vec4 c = aEnde > .5 ? cb : ca; c.xy += nrm * aSeite * uBreitPx * 2.6 * (aJ > ${he-.5} ? 2.4 : 1.0) / uBild * c.w;   /* M nb: die F\xE4cherstrahlen breiter und weicher */
        vL = mix(aLa, aLb, aEnde); vQ = aSeite; vJ = aJ; vLa = aLa; vLb = aLb;
        gl_Position = ${u?"aTeil > .5":"aTeil < .5"} ? c : vec4(0.0, 0.0, 2.0, 1.0); }`,fragmentShader:`uniform float uPerlL[${he+1}]; uniform float uPerlH[${he+1}]; uniform float uFaecher; uniform float uZeit; varying float vL; varying float vQ; varying float vJ; varying float vLa; varying float vLb;
      void main() {
        int j = int(vJ + .5); float quer = exp(-vQ * vQ * 3.2);
        float I;
        /* M nb (Pr\xFCfer: Die Spur \u201Ewirkt wie eine Stecknadel oder ein Streichholz am Funken\u201C): ein kurzer Schweif, der gut 30 Bildpunkte hinter der Perle ausl\xE4uft und dabei schmaler wird */
        if (j < ${he}) { float hinter = uPerlL[j] - vL; if (hinter < -.01 || hinter > .3) discard; quer = exp(-vQ * vQ * 3.2 * (1.0 + max(hinter, 0.0) * 12.0));
          I = exp(-max(hinter, 0.0) / .085) * uPerlH[j] * .75 * (1.0 + 1.2 * exp(-hinter * hinter / .002)); }
        else { quer = exp(-vQ * vQ * 2.2); I = uFaecher * pow(.5 + .5 * sin(vL * 7.0 - uZeit * 2.2), 3.0) * smoothstep(.2, 1.6, vL) * ${u?"1.0":".25"}; }   /* Licht l\xE4uft in ihnen zum Brennpunkt, dort dichter */                 /* der F\xE4cher leuchtet im Glas, dar\xFCber nur schwach */
        gl_FragColor = vec4(vec3(1.0, .97, .92) * I * quer, 1.0); }`},fn)),cs=new Kt(ld,cd(!1)),Ir=new Kt(ld,cd(!0));cs.renderOrder=14,Ir.renderOrder=7,cs.frustumCulled=Ir.frustumCulled=!1,cs.visible=Ir.visible=!1,ln.add(cs,Ir),["uBild","uBreitPx","uPerlL","uPerlH","uFaecher"].forEach(u=>{Ir.material.uniforms[u]=cs.material.uniforms[u]});let Gs=cs.material.uniforms;Du.push(Fo,No,Cr,Vs,cs,at),at.renderOrder=14;let jm=new Mo;function Ou(u){let v=jm.load(u);return v.colorSpace=Ln,v.anisotropy=4,v}let ko=new ra(new Uint8Array([6,7,10,255]),1,1);ko.needsUpdate=!0,ye.forEach(function(u){let v=new Ri;v.position.set(se,-u.s,0),ln.add(v);let _=new Kt(new Ci(u.b,u.h),new At({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sc,blendSrc:wc,blendDst:ta,uniforms:{uBild:{value:ko},uBild2:{value:ko},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:et.uZeit,uSp:et.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Kn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));_.renderOrder=15,_.frustumCulled=!1;let b=new Kt(new Ci(u.b+5,u.h+5),new At(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:u.farbe},uB:{value:new Me(u.b/(u.b+5),u.h/(u.h+5))},uZeit:et.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},fn)));b.position.z=-.08,b.renderOrder=2,b.frustumCulled=!1,v.add(b,_);let P=new Kt(Li.geometry,Li.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,v.add(P),u.ring=P,u.moment=-99,u.gruppe=v,u.flaeche=_.material.uniforms,u.schein=b.material.uniforms,u.auf=0,u.fern=0,u.fertig=!1});let ud=["hero",1,2,4,5].map(u=>"/assets/img/ref-eh-"+u+".webp"),Lr=[],Ho=0,Vo=0,eg=Ou(ud[0]);ye[0].flaeche.uBild.value=eg;let tg=Ou("/assets/img/ref-golf-film.webp");ye[1].flaeche.uBild.value=tg;let Xn=null,ba=null;function ng(){Xn||(Xn=document.createElement("video"),Xn.muted=!0,Xn.loop=!0,Xn.playsInline=!0,Xn.setAttribute("playsinline",""),Xn.preload="auto",Xn.src="/assets/img/ref-golf-film.mp4",Xn.addEventListener("playing",function(){ba||(ba=new ro(Xn),ba.colorSpace=Ln,ye[1].flaeche.uBild2.value=ba)}))}let ig=new Sn(4,4,{type:Zn,samples:o?0:4}),Dr=new Au(An,ig);Dr.addPass(new Ru(ln,ct));let us=new xa(new Me(256,256),.5,.6,.78);Dr.addPass(us),(function(){let u=[1.36,2.45,3.53,4.6,5.7];us.separableBlurMaterials.forEach(v=>v.dispose()),us.separableBlurMaterials=u.map(function(v){let _=Math.ceil(v*3)+1,b=us.getSeperableBlurMaterial(_),P=[];for(let G=0;G<_;G++)P.push(Math.exp(-.5*G*G/(v*v)));return b.uniforms.gaussianCoefficients.value=P,b}),us.threshold=.6,us.highPassUniforms.smoothWidth.value=.38})(),An.toneMapping=ua,An.toneMappingExposure=1,Dr.addPass(new Cu);let zu=new va({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float z(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uZeit) * 43758.5453); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; c += (z(vUv * 900.0) - .5) * .024; gl_FragColor = vec4(c, 1.0); }`});Dr.addPass(zu);let It=(function(){let u=null,v,_,b,P,G=[],V,k,q=!1,ne=!1,ae=!1,re=0,pe=0,_e=0,Ye=0,Ke=1.5;try{q=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ie=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Ne=[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],ht=.55,Ze=0,pt=()=>q||ae?0:ht*(1-.8*re)*(1-.85*Ze);function ft(Ee,xe){let Le=Math.floor(u.sampleRate*Ee),ve=u.createBuffer(2,Le,u.sampleRate);for(let Ge=0;Ge<2;Ge++){let ee=ve.getChannelData(Ge);for(let De=0;De<Le;De++)ee[De]=(Math.random()*2-1)*(xe?Math.pow(1-De/Le,xe):1)}return ve}function Zt(){let Ee=window.AudioContext||window.webkitAudioContext;if(!Ee)return!1;u=new Ee,v=u.createGain(),v.gain.value=0;let xe=u.createDynamicsCompressor();xe.threshold.value=-16,xe.ratio.value=4,xe.attack.value=.01,xe.release.value=.3,P=u.createAnalyser(),P.fftSize=1024,v.connect(xe),xe.connect(P),P.connect(u.destination),b=u.createConvolver(),b.buffer=ft(3.8,2.6);let Le=u.createGain();Le.gain.value=.6,b.connect(Le),Le.connect(v),_=u.createBiquadFilter(),_.type="lowpass",_.frequency.value=230,_.Q.value=.5,_.connect(v),_.connect(b),Ie[0].forEach(function(Ge,ee){let De=u.createGain();De.gain.value=0,De.connect(_);let Ct=[-7,6].map(function(Jt){let sn=u.createOscillator();return sn.type="sawtooth",sn.frequency.value=Ge,sn.detune.value=Jt+(ee-2)*1.5,sn.connect(De),sn.start(),sn}),Lt=u.createOscillator(),Gt=u.createGain();Lt.frequency.value=.05+ee*.023,Gt.gain.value=.012,Lt.connect(Gt),Gt.connect(De.gain),Lt.start(),G.push({g:De,os:Ct})});let ve=u.createBufferSource();return ve.buffer=ft(2,0),ve.loop=!0,k=u.createBiquadFilter(),k.type="bandpass",k.frequency.value=500,k.Q.value=.7,V=u.createGain(),V.gain.value=0,ve.connect(k),k.connect(V),V.connect(v),V.connect(b),ve.start(),!0}function Tt(Ee,xe,Le,ve){if(!ne||q)return;let Ge=u.currentTime+(Le||0),ee=ve||2.4,De=u.createGain();De.gain.setValueAtTime(0,Ge),De.gain.linearRampToValueAtTime(xe,Ge+.008),De.gain.exponentialRampToValueAtTime(1e-4,Ge+ee);let Ct=u.createOscillator();Ct.type="sine",Ct.frequency.value=Ee,Ct.connect(De);let Lt=u.createOscillator(),Gt=u.createGain();Lt.type="sine",Lt.frequency.value=Ee*2.76,Gt.gain.value=.22,Lt.connect(Gt),Gt.connect(De);let Jt=De;if(u.createStereoPanner){let Cn=u.createStereoPanner();Cn.pan.value=Math.random()*1.4-.7,De.connect(Cn),Jt=Cn}let sn=u.createGain();sn.gain.value=.45,Jt.connect(sn),sn.connect(v),Jt.connect(b),Ct.start(Ge),Lt.start(Ge),Ct.stop(Ge+ee+.1),Lt.stop(Ge+ee+.1)}function an(Ee,xe,Le,ve,Ge){if(!ne||q)return;let ee=u.currentTime+(Le||0),De=ve||.5,Ct=Ge||3,Lt=u.createGain();Lt.gain.setValueAtTime(1e-4,ee),Lt.gain.exponentialRampToValueAtTime(xe,ee+De),Lt.gain.setTargetAtTime(1e-4,ee+De+.25,Ct/4.5);let Gt=u.createOscillator(),Jt=u.createGain();Gt.frequency.value=4.6+Math.random()*.8,Jt.gain.value=Ee*.0016,Gt.connect(Jt),[[1,1],[1.0018,.7],[2,.12]].forEach(function(ue){let Fe=u.createOscillator(),lt=u.createGain();Fe.type="sine",Fe.frequency.value=Ee*ue[0],Jt.connect(Fe.frequency),lt.gain.value=ue[1],Fe.connect(lt),lt.connect(Lt),Fe.start(ee),Fe.stop(ee+De+Ct+.3)});let sn=u.createBufferSource(),Cn=u.createBiquadFilter(),pi=u.createGain();sn.buffer=ft(De+Ct*.5,1.2),Cn.type="bandpass",Cn.frequency.value=Ee*2,Cn.Q.value=14,pi.gain.value=.12,sn.connect(Cn),Cn.connect(pi),pi.connect(Lt),sn.start(ee);let $n=Lt;if(u.createStereoPanner){let ue=u.createStereoPanner();ue.pan.value=Math.random()*.9-.45,Lt.connect(ue),$n=ue}let bt=u.createGain();bt.gain.value=.5,$n.connect(bt),bt.connect(v),$n.connect(b),Gt.start(ee),Gt.stop(ee+De+Ct+.3)}function be(){if(!u)return;let Ee=u.currentTime,xe=[.17,.13,.1*pe,.085*pe,.07*pe];G.forEach((Le,ve)=>{Le.g.gain.setTargetAtTime(xe[ve],Ee,1.4)}),_.frequency.setTargetAtTime(230+2500*Math.pow(pe,1.4),Ee,1)}function ot(){if(q||!u&&!Zt())return!1;if(u.state==="suspended"&&u.resume(),!ne){ne=!0,v.gain.setTargetAtTime(pt(),u.currentTime,.9),be();try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}return{start:ot,laeuft:()=>ne&&!q,aus:()=>q,schalte(){q=!q;try{sessionStorage.setItem("lw-ton",q?"aus":"an")}catch{}return q?(u&&v.gain.setTargetAtTime(0,u.currentTime,.15),ne=!1):ot(),!q},takt(Ee,xe,Le,ve,Ge){if(!ne||q)return;let ee=u.currentTime;Math.abs((Ge||0)-re)>.02&&(re=Ge||0,ae||v.gain.setTargetAtTime(pt(),ee,2.2));let De=ve?(.35+.65*h(Y+.005,.62,xe))*(1-.72*h(.84,.97,xe)):0;Math.abs(De-pe)>.02&&(pe=De,be());let Ct=Math.min(1,Math.abs(Le)*9);if(V.gain.setTargetAtTime(Ct*.16,ee,.12),k.frequency.setTargetAtTime(350+Ct*1500,ee,.2),Ye+=Ee,Ye>13&&(Ye=0,_e=(_e+1)%Ie.length,G.forEach((Lt,Gt)=>Lt.os.forEach(Jt=>Jt.frequency.setTargetAtTime(Ie[_e][Gt],ee,1.3)))),Ke-=Ee*(1+Ct*2),Ke<=0){Ke=((ve?.7:1.8)+Math.random()*(ve?1.9:3.2))*(1+2.5*re);let Lt=ve?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);Tt(Ne[Lt]*(_e===1?.943874:1),(ve?.05:.035)*(1-.5*re),0,3)}},ereignis(Ee,xe){if(!ne||q)return;let Le=u.currentTime;if(Ee==="bruch"){let ve=u.createOscillator(),Ge=u.createGain();ve.type="sine",ve.frequency.setValueAtTime(96,Le),ve.frequency.exponentialRampToValueAtTime(30,Le+1.5),Ge.gain.setValueAtTime(.9,Le),Ge.gain.exponentialRampToValueAtTime(1e-4,Le+2),ve.connect(Ge),Ge.connect(v),ve.start(Le),ve.stop(Le+2.1);let ee=u.createBufferSource(),De=u.createBiquadFilter(),Ct=u.createGain();ee.buffer=ft(1.6,1.5),De.type="lowpass",De.frequency.setValueAtTime(8e3,Le),De.frequency.exponentialRampToValueAtTime(160,Le+1.4),Ct.gain.value=.4,ee.connect(De),De.connect(Ct),Ct.connect(v),Ct.connect(b),ee.start(Le),[587.33,880,1174.66,1318.51,1396.91,2093,2349.32].forEach((Lt,Gt)=>Tt(Lt,.11,.03+Gt*.07,4.5)),pe=.5,be()}else if(Ee==="werk"){let ve=u.createOscillator(),Ge=u.createGain();ve.type="sine",ve.frequency.setValueAtTime(110,Le),ve.frequency.exponentialRampToValueAtTime(41,Le+1.2),Ge.gain.setValueAtTime(.55,Le),Ge.gain.exponentialRampToValueAtTime(1e-4,Le+1.6),ve.connect(Ge),Ge.connect(v),ve.start(Le),ve.stop(Le+1.7);let ee=u.createBufferSource(),De=u.createBiquadFilter(),Ct=u.createGain();ee.buffer=ft(1.3,1.8),De.type="lowpass",De.frequency.setValueAtTime(400,Le),De.frequency.exponentialRampToValueAtTime(5200,Le+.5),Ct.gain.value=.16,ee.connect(De),De.connect(Ct),Ct.connect(v),Ct.connect(b),ee.start(Le),(xe?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((Lt,Gt)=>Tt(Lt,.1-Gt*.012,.04+Gt*.09,4.2))}else if(Ee==="linse")[[587.33,0],[880,.35],[698.46,.7],[1318.51,1.15]].forEach(ve=>an(ve[0],.032,ve[1],.9,4.2));else if(Ee==="brenn"){let ve=u.createOscillator(),Ge=u.createGain();ve.type="sine",ve.frequency.setValueAtTime(146.83,Le),Ge.gain.setValueAtTime(1e-4,Le),Ge.gain.exponentialRampToValueAtTime(.16,Le+.35),Ge.gain.exponentialRampToValueAtTime(1e-4,Le+2.6),ve.connect(Ge),Ge.connect(v),Ge.connect(b),ve.start(Le),ve.stop(Le+2.7),an(1174.66,.03,.05,.25,3.4),Tt(1760,.05,.08,3.2)}else if(Ee==="perle"){let ve=Ne[[4,5,6,7,8,9,10,11][xe%8]];Tt(ve,.05,0,2.8),an(ve*2,.011,.02,.18,1.8)}else if(Ee==="zuenden")Tt(1174.66,.11,0,3.6),Tt(2349.32,.035,.015,2.2),Tt(1760,.045,.11,3.2);else if(Ee==="welle")Tt(Ne[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(Ee==="tipp")Tt(Ne[4+xe%9],.016,0,.8);else if(Ee==="funke")Tt(1174.66,.09,0,3),Tt(1760,.06,.12,3.4);else if(Ee==="feld")Tt(1174.66,.045,0,2.6),Tt(1760,.03,.12,2.8);else if(Ee==="bahn")Tt(Ne[2+xe%7],.04,0,2.2);else if(Ee==="idee")Tt(Ne[[4,6,7,9,5][xe%5]],.026,0,1.5);else if(Ee==="wunsch"){let ve=Ne[[4,6,5,7][xe%4]];Tt(ve,.048,0,3.2),Tt(ve*1.5,.02,.07,2.6)}},ducke(Ee){ae=Ee,u&&ne&&v.gain.setTargetAtTime(pt(),u.currentTime,Ee?.25:.8)},pegel(){if(!P)return 0;let Ee=new Float32Array(P.fftSize);P.getFloatTimeDomainData(Ee);let xe=0;for(let Le=0;Le<Ee.length;Le++)xe+=Ee[Le]*Ee[Le];return Math.sqrt(xe/Ee.length)},zustand(){return u?u.state:"keiner"},leiser(){return re},stille(Ee){Math.abs(Ee-Ze)<.01||(Ze=Ee,u&&ne&&!ae&&v.gain.setTargetAtTime(pt(),u.currentTime,.6))},stilleWert(){return Ze}}})();function Xi(u){let v=u.length,_=[];for(let b=0;b<v;b++){let P=u[Math.max(0,b-1)],G=u[Math.min(v-1,b+1)],V=(G[1]-P[1])/(G[0]-P[0]);if(b>0&&b<v-1){let k=(u[b][1]-P[1])/(u[b][0]-P[0]),q=(G[1]-u[b][1])/(G[0]-u[b][0]);V=k*q<=0?0:Math.sign(k)*Math.min(Math.abs(V),3*Math.abs(k),3*Math.abs(q))}_.push(V)}return function(b){let P=0;for(;P<v-2&&b>u[P+1][0];)P++;let G=u[P],V=u[P+1],k=V[0]-G[0],q=d((b-G[0])/k,0,1),ne=q*q,ae=ne*q;return(2*ae-3*ne+1)*G[1]+(ae-2*ne+q)*k*_[P]+(-2*ae+3*ne)*V[1]+(ae-ne)*k*_[P+1]}}let sg=1.35,hd=.25,ku=[5,5],Go=null,hs=null,Hu=null,Vu=null,Gu=null,Wu=null,Xu=null,qu=null,fd=null,Ur=45,rg=112;function ag(){let u=ct.aspect,v=Math.tan(Ur*Math.PI/360),_=u<.8;ku=ye.map(Ie=>Math.max(Ie.b/((_?.94:.7)*2*v*u),Ie.h/(.62*2*v)));let[b,P]=ye,G=ku,V=ce,k=I,q=_?1.25:1;hs=Xi([[0,st],[k.auftakt,st+.1],[k.ideen[0],nt],[.106,nt+(Je-nt)*.205],[.13,nt+(Je-nt)*.494],[.152,nt+(Je-nt)*.759],[k.ideen[1],Je],[.178,Ue],[k.licht[0],Ue+.015],[k.licht[1],We],[dt,W(dt)],[.322,-4.2],[.329,-2.55],[.338,-1.6],[.347,-1.12],[k.eintritt,N-.05],[k.bruch,0],[.378,3.4],[.392,5.2],[k.faecher,7.6],[k.lenken[0],Ce],[k.lenken[1],vt],[k.bahnen,vt+2.2],[.62,b.oben_s-2.8],[k.werk1[0],b.oben_s],[k.werk1[1],b.unten_s+.4],[k.werk1[2],b.unten_s+1.3],[k.andere,b.unten_s+4.8],[.762,P.oben_s-3.85],[k.werk2[0],P.oben_s],[k.werk2[1],P.unten_s+.4],[k.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,V-2.5],[k.schluss,V],[.945,V+1.5],[1,V+3]]);{let Ie=hs;hs=Ne=>Ne>k.licht[1]&&Ne<dt?W(Ne):Ie(Ne)}let ne=_?.74:1,ae=[[0,.05,4.4],[k.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.155,.03,6.4]].map(Ie=>[Ie[0],hs(Ie[0])-Ie[1]*2*Ie[2]*ne*v,Ie[2]*ne]),re=_?3.95:7,pe=fe+(_?.6:.74);Zu=Math.atan((pe-fe+re*Math.tan(7*Math.PI/180))/re),ae.push([k.ankunft[0],hs(k.ankunft[0])-.03*2*6.4*ne*v,6.4*ne],[k.ankunft[1],pe,re],[k.licht[1],pe+.02,re],[k.tauchen[0],pe+.08,re*1.01]);let _e=Ie=>[Ie,hs(Ie)-sg];Go=Xi(ae.map(Ie=>[Ie[0],Ie[1]]).concat([[.31,-6.05],[.318,-4.6],[.327,-2.95],[k.tauchen[1],-1.55],[.342,-1.12],[.3467,-.72],[.376,.2],[.392,3],_e(.408),_e(k.faecher),_e(k.lenken[0]),_e(k.lenken[1]),_e(k.bahnen),_e(.62),[.638,b.s-2.9],[k.werk1[1],b.s-.12],[k.werk1[2],b.s+.45],_e(k.andere),_e(.762),[.779,P.s-3],[k.werk2[1],P.s-.12],[k.werk2[2],P.s+.45],_e(.875),[.915,V-3.2],[.935,V-.1],[1,V]]));let Ye=_?(6*ge+1.6)/(2*v*u):Math.max(d(innerHeight/(224*v)*.93,6.4,9.2),4.9/(v*u)),Ke=6.2;rg=_?0:112,Hu=Xi(ae.map(Ie=>[Ie[1],Ie[2]]).concat([[-3.3,6.3*ne],[-1.6,(_?5.3:6)*q],[-.4,(_?5.35:5.45)*q],[1.5,5.6*q],[4.2,Ye*.94],[6.5,Ye],[b.s-6.2,Ye],[b.s-1.6,G[0]],[b.s+.8,G[0]],[b.s+5.5,Ye],[P.s-6.5,Ye],[P.s-1.6,G[1]],[P.s+.8,G[1]],[V-2,Ke],[V,Ke]])),Vu=Xi([[st-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[V,0]]),Gu=Xi([[st-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[b.s-5.5,.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[V-6,.5],[V-1,0],[V,0]]),Wu=Xi([[st-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[b.s-5.5,1.5],[b.s-1.2,0],[b.s+.8,0],[b.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[V-6,1.5],[V-1,0],[V,0]]),fl=Jd(),Xu=Xi([[st-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,se],[V,se]]),qu=Xi([[st-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,se],[V,se]]),fd=Xi([[st-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[b.s-4,.42],[b.s-1.2,.24],[b.s+.8,.24],[b.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[V-3,.4],[V-.5,.17],[V,.17]]),hd=.04*2*4.5*ne*v*u,et.uRadK.value=_?.85:1,vg();{let Ie=Go(k.tauchen[1]),Ne=Hu(Ie),ht=Vu(Ie),Ze=qu(Ie)+Math.sin(ht)*Ne-Xu(Ie),pt=Gu(Ie)+Wu(Ie),ft=Math.cos(ht)*Ne;Wo.a=Math.atan2(Ze,ft),Wo.e=Math.asin(d(pt/Math.hypot(Ze,pt,ft),-1,1))}}let Wo={a:0,e:0},Zu=.2,ui=[].slice.call(e.querySelectorAll("[data-lw-st]")).map(u=>{let v=u.getAttribute("data-lw-st").split(",");return{el:u,von:+v[0],bis:+v[1],ort:u.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(u.querySelectorAll("[data-lw-ab]")).map(_=>({el:_,ab:+_.getAttribute("data-lw-ab")})),bleibt:u.querySelector(".lw-bleibt")}}),dd=ui.find(u=>u.ort==="anfrage"),Xo=dd?dd.von:.935,qo=ui.find(u=>u.ort==="linie")||null,pd=qo?qo.el.querySelector("h2"):null;function md(u){let v=ui.length?ui[0].ort:"";return ui.forEach(_=>{_.ort&&u>=_.von-.004&&(v=_.ort)}),v}let gd=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),vd=e.querySelector(".lw-weg");function Yu(){return Math.max(1,(vd?vd.offsetHeight:i.scrollHeight)-innerHeight)}let Ku=[.34,.52];function og(u,v){let _=innerHeight;ui.forEach((b,P)=>{let G=1/sh(b.von),V=1/sh(b.bis),k=b.von<=0?1:h(b.von-.004*G,b.von+.012*G,u),q=b.bis>=1?1:1-h(b.bis-.012*V,b.bis+.004*V,u),ne=Math.min(k,q),ae=!b.bleibt||u<=b.bis?0:u<b.bis+.06?(Jo(u)-Jo(b.bis))*Yu()/_:9;if(ne<=0&&b.sicht===0&&!(ae>0&&ae<Ku[1]))return;let re=ne;if(b.bleibt){let _e=1-h(Ku[0],Ku[1],ae),Ye=Math.min(k,_e);re=Math.max(ne,Ye);let Ke=re>.001?ne/re:0;b.el.style.setProperty("--lw-rest",Ke.toFixed(3)),b.el.style.setProperty("--lw-glanz",d((Ye-ne)*1.4,0,1).toFixed(3))}b.sicht=re,b.rest=ne,b.el.style.opacity=re.toFixed(3);let pe=P===0?-h(0,I.auftakt*1.12,u)*.12*_:(q-k)*.07*_+((b.von+b.bis)/2-u)*60;b.el.style.transform="translate3d("+(b.ort==="anfrage"?0:-v*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",b.el.classList.toggle("lw-da",ne>.6),b.spaet.forEach(_e=>{_e.el.style.opacity=(h(_e.ab,_e.ab+.014/sh(_e.ab),u)*(b.bleibt&&re>.001?ne/re:1)).toFixed(3)})}),gd.forEach(b=>{let P=+b.getAttribute("data-lw-sprung");b.setAttribute("aria-current",Math.abs(u-P)<.06?"true":"false")})}function Zo(u,v){window.scrollTo({top:Jo(u)*Yu(),behavior:v?"auto":"smooth"})}ui.forEach((u,v)=>{u.el.addEventListener("focusin",function(){u.el.classList.contains("lw-da")||Zo(v===0?0:(u.von+u.bis)/2,!0)})}),gd.forEach(u=>{u.addEventListener("click",function(){Zo(+u.getAttribute("data-lw-sprung"))})});let xd=document.querySelector("#menue [data-kontakt]");xd&&xd.addEventListener("click",function(u){u.preventDefault(),Zo(1)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(u=>{u.addEventListener("click",function(){let v=md(Math.max(0,Rt));u.href=u.getAttribute("href").split("#")[0]+(v&&v!=="anfang"?"#zu="+v:"")})});let Sa=e.querySelector(".lw-weiter"),$u=Sa?Sa.querySelector("span"):null,_d=performance.now(),Ju=!1,Qu=0,hM=e.querySelector(".lw-start"),Ui=null;function fs(){let u=It.laeuft();i.classList.toggle("lw-ton-an",u),Ui&&(Ui.setAttribute("aria-pressed",u?"true":"false"),Ui.setAttribute("aria-label",u?"Musik ausschalten":"Musik einschalten"),Ui.title=u?"Musik aus":"Musik an")}function ju(){i.classList.add("lw-gewaehlt"),Qu=performance.now()+6e3}(function(){let u=document.querySelector(".kopf-rechts");u&&(Ui=document.createElement("button"),Ui.type="button",Ui.className="rund lw-ton",Ui.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',u.insertBefore(Ui,u.firstChild),Ui.addEventListener("click",function(){It.laeuft()||It.aus()?It.schalte():It.start(),fs(),ju()}));let v=e.querySelector("[data-lw-los]"),_=e.querySelector("[data-lw-leise]");v&&v.addEventListener("click",function(){It.aus()?It.schalte():It.start(),fs(),ju(),It.ereignis("funke"),et.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),_&&_.addEventListener("click",function(){It.aus()||It.schalte(),fs(),ju()});let b="";try{b=sessionStorage.getItem("lw-ton")||""}catch{}if(b&&i.classList.add("lw-gewaehlt"),b==="an"){It.start();let P=function(){It.start(),fs(),window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0)};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}fs()})();let eh=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Mn=e.querySelector(".lw-live"),th=Mn?Mn.querySelector("iframe"):null,lg=Mn?Mn.querySelector("[data-lw-live-name]"):null,cg=Mn?Mn.querySelector("[data-lw-live-neu]"):null,hi=!1;function yd(u){let v=ye[u],_=eh[u];if(!Mn||hi)return;let b=_.getBoundingClientRect();Mn.style.setProperty("--x",b.left+"px"),Mn.style.setProperty("--y",b.top+"px"),Mn.style.setProperty("--w",b.width+"px"),Mn.style.setProperty("--h",b.height+"px"),lg.textContent=v.name,cg.href=v.url.split("?")[0],th.title="Website "+v.name,th.src=v.url,Mn.hidden=!1,Mn.offsetWidth,Mn.classList.add("lw-auf"),i.classList.add("lw-fest"),hi=!0,It.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+v.name);let P=Mn.querySelector("[data-lw-live-zu]");P&&P.focus()}function Yo(u){if(hi){if(hi=!1,Mn.classList.remove("lw-auf"),i.classList.remove("lw-fest"),It.ducke(!1),setTimeout(function(){hi||(Mn.hidden=!0,th.src="about:blank")},520),!u)try{history.state&&history.state.lwLive&&history.back()}catch{}_h.getDelta(),Qu=performance.now()+7e3}}if(eh.forEach((u,v)=>{u.addEventListener("click",function(){It.start(),fs(),yd(v)})}),Mn){let u=Mn.querySelector("[data-lw-live-zu]");u&&u.addEventListener("click",function(){Yo(!1)})}window.addEventListener("popstate",function(){Yo(!0)}),document.addEventListener("keydown",function(u){u.key==="Escape"&&hi&&Yo(!1)});let ds=e.querySelector("form"),Fr=0,ug=0;function hg(){if(!ds)return;let u=_=>{let b=ds.querySelector('[name="'+_+'"]');return b&&b.value.trim()?1:0},v=u("name")+Math.min(1,u("email")+u("telefon"))+u("betrieb")+u("nachricht");v>Fr&&It.ereignis("feld"),Fr=v,ds.classList.toggle("lw-kann",!!(u("name")&&(u("email")||u("telefon"))))}ds&&(ds.addEventListener("input",function(){et.uPuls.value=Math.min(1,et.uPuls.value+.5),It.ereignis("tipp",ug++),hg()}),ds.addEventListener("focusin",function(){et.uPuls.value=Math.max(et.uPuls.value,.6),It.start(),fs()}));let ps=0,Rt=-1,Ko=0,Rn=0,Ws=0,Xs=0,ni=0,fi=0,ms=!1,Fi=null,Md=0,Ni=0,gs=0,wa=0;window.addEventListener("wheel",function(u){!hi&&u.deltaX&&(gs=d(gs+u.deltaX*.0018,-1,1)),!hi&&Rt>.985&&u.deltaY&&(Bi=d(Bi+u.deltaY*.0011,0,1))},{passive:!0});let Bi=0,$o=null;window.addEventListener("touchstart",function(u){$o=u.touches[0]?u.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(u){if($o===null||!u.touches[0]||Rt<.985)return;let v=u.touches[0].clientY;Bi=d(Bi+($o-v)*.0025,0,1),$o=v},{passive:!0}),document.addEventListener("keydown",function(u){Rt<.985||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(u.key)?Bi=d(Bi+.15,0,1):/^(ArrowUp|PageUp)$/.test(u.key)&&(Bi=d(Bi-.15,0,1)))}),document.addEventListener("keydown",function(u){hi||u.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName)||(u.key==="ArrowLeft"?gs=d(gs-.55,-1,1):u.key==="ArrowRight"&&(gs=d(gs+.55,-1,1)))});let bn={a0:.07,a1:.084,b0:.148,b1:.162,c0:.332,c1:.346,r:2140/1400},qi=4e3,Oi=new Float64Array(qi+1),nh=u=>h(bn.a0,bn.a1,u)*(1-h(bn.b0,bn.b1,u)),ih=u=>h(bn.b0,bn.b1,u)*(1-h(bn.c0,bn.c1,u));{let u=1/qi,v=new Float64Array(qi+1),_=0,b=0,P=nh(0),G=ih(0);for(let V=1;V<=qi;V++){let k=nh(V*u),q=ih(V*u);_+=(P+k)*u/2,b+=(G+q)*u/2,P=k,G=q,v[V]=_,Oi[V]=b}bn.f=1+(1620/1400-1)/_,bn.f2=1+(bn.r-1-(bn.f-1)*_)/b;for(let V=0;V<=qi;V++)Oi[V]=V*u+(bn.f-1)*v[V]+(bn.f2-1)*Oi[V]}function sh(u){return 1+(bn.f-1)*nh(u)+(bn.f2-1)*ih(u)}function Jo(u){let v=d(u,0,1)*qi,_=Math.min(qi-1,Math.floor(v));return d((Oi[_]+(Oi[_+1]-Oi[_])*(v-_))/bn.r,0,1)}function fg(u){let v=d(u,0,1)*bn.r,_=0,b=qi;for(;b-_>1;){let P=_+b>>1;Oi[P]<=v?_=P:b=P}return d((_+(v-Oi[_])/Math.max(1e-12,Oi[b]-Oi[_]))/qi,0,1)}function Qo(){ps=Fi!==null?Fi:fg(d((window.scrollY||i.scrollTop)/Yu(),0,1))}window.addEventListener("scroll",function(){Qo(),_d=performance.now(),(window.scrollY||0)>30&&(Ju=!0,ps>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Zi=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(u){let v=u.clientX/innerWidth*2-1,_=u.clientY/innerHeight*2-1;if(Md+=Math.hypot(v-Ws,_-Xs),Ws=v,Xs=_,ms=!0,Zi&&u.pointerType==="mouse"){Zi.style.transform="translate3d("+u.clientX+"px,"+u.clientY+"px,0)",Zi.classList.add("lw-an");let b=u.target&&u.target.closest?u.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Zi.classList.toggle("lw-tauchen",!!(b&&b.hasAttribute("data-lw-tauch"))),Zi.classList.toggle("lw-klick",!!(b&&!b.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){ms=!1,Zi&&Zi.classList.remove("lw-an")}),window.addEventListener("pointerup",function(u){u.pointerType!=="mouse"&&(ms=!1)});let jo=new bo,fM=c(),Nn=c(),bd=new gi,Yi=c();function dg(u,v,_){return jo.setFromCamera({x:u,y:-v},ct),ct.getWorldDirection(Nn),bd.setFromNormalAndCoplanarPoint(Nn,Yi),jo.ray.intersectPlane(bd,_)}window.addEventListener("pointerdown",function(u){if(hi)return;let v=u.target;if(v&&v.closest&&v.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let _=dg(u.clientX/innerWidth*2-1,u.clientY/innerHeight*2-1,c());_&&(et.uWelle1.value.set(_.x,_.y,_.z,et.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!It.aus()&&(It.start(),fs()),It.ereignis("welle"))});let Sd=e.querySelector(".lw-buehne");function rh(){let u=Sd.clientWidth||innerWidth,v=Sd.clientHeight||innerHeight,_=u/v;An.setSize(u,v,!1),Dr.setSize(u,v);let b=An.getPixelRatio();Fn.setSize(Math.max(2,Math.round(u*b*(o?.5:.75))),Math.max(2,Math.round(v*b*(o?.5:.75)))),pn.uniforms.uAufl.value.set(u*b,v*b),ct.aspect=_,Ur=_>=1.25?45:d(2*Math.atan(Math.tan(27*Math.PI/180)/_)*180/Math.PI,45,92),ct.fov=Ur,ct.updateProjectionMatrix();let P=v*b;et.uSeit.value=_,et.uTanH.value=Math.tan(Ur*Math.PI/360),et.uBildPx.value=P,et.leereGroesse.value=P*.012,et.ideenGroesse.value=P*.028,et.flussGroesse.value=P*.01,et.perlGroesse.value=P*.03,et.staubGroesse.value=P*.009,et.schwebGroesse.value=P*.022,Gs.uBild.value.set(u*b/2,v*b/2),Gs.uBreitPx.value=1.5*b,ag(),Rt=-1,Nr.forEach(G=>{G.breit=0})}let wd=e.querySelector(".lw-schilder"),Nr=[],Ea=c();function el(u,v){let _=document.createElement("span");_.className="lw-schild"+(v?" "+v:""),_.innerHTML=u,wd&&wd.appendChild(_);let b={el:_,ort:c(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,G,V){let k=d(P||0,0,1),q=1;if(b.k=1,k>.004){Ea.copy(b.ort).applyMatrix4(ct.matrixWorldInverse);let ne=-Ea.z;if(ne<.3)k=0;else{k*=h(b.nah*.5,b.nah,ne)*(1-h(b.fern*.7,b.fern,ne)),q=b.fest?1:d(5.5/ne,b.kMin||.55,b.kMax||1.3),b.zug&&(q*=1-.3*b.zug),b.k=q,Ea.applyMatrix4(ct.projectionMatrix),b.breit||(b.breit=Math.max(_.offsetWidth,b.platz?b.platz.offsetWidth:0)||1);let ae=b.breit*q/2;b.x=d((Ea.x*.5+.5)*innerWidth+(G||0)+b.seite*(ae+b.luft),ae+10,innerWidth-ae-10),b.y=(-Ea.y*.5+.5)*innerHeight+(V||0)+b.hoch,k*=h(o?112:64,o?150:104,b.y)}}if(k<=.004){b.da&&(b.da=!1,_.style.opacity="0",_.style.visibility="hidden");return}b.da||(b.da=!0,_.style.visibility="visible"),_.style.opacity=k.toFixed(3),_.style.transform="translate3d("+b.x.toFixed(1)+"px,"+b.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+q.toFixed(3)+")"}};return Nr.push(b),b}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Nr.forEach(u=>{u.breit=0})});let tl=e.querySelector(".lw-satzpunkt"),Br=ui.length?ui[0].el:null,qn=c(),Ta=c(),dM=c(),Bn=c(),qs=0,pM=0,mM=0,gM=0,pg=-1,Or=0,vM=0,Ed=0,Td=0,mg=0,vs=c(),Ad=c(),xM=c(),Si=c(),Rd=c(),ah=new Dn,Cd=new Dn;function _M(u,v){if(qs<.3)return-1;let _=-1,b=o?38:26;for(let P=0;P<B;P++){let G=X[P];if(G.sx<-900)continue;let V=Math.hypot(G.sx-u,G.sy-v);V<b&&(b=V,_=P)}return _}let gg=null,yM=6,nl=-9,oh=.5,lh=2.2,il=-1,Pd=0,ch=!1,Id=0,Ld=0,xs=-9,uh=-99,Dd=.6,Ud=new Dn,Fd=new Dn,hh=c(),Nd=new Dn,Aa=0,sl=0,fh=-9,Bd=-9,Od=!1;function zd(u,v){let _=h(st+.05,st+.7,u)*(1-h(Je-.9,Je-.05,u));return v.set(Math.sin((u-st)*1.9)*hd*_,-u,0)}function MM(u,v,_){jo.setFromCamera({x:u/innerWidth*2-1,y:-(v/innerHeight*2-1)},ct);let b=jo.ray;return Math.abs(b.direction.z)<1e-5?null:_.copy(b.direction).multiplyScalar(-b.origin.z/b.direction.z).add(b.origin)}function vg(){X.forEach(function(u){zd(nt+(Je-nt)*u.g,u.heim).add(u.ab)})}let Ra=el(J.funke,o?"lw-marke lw-mittig":"lw-marke");o?Ra.hoch=30:(Ra.seite=1,Ra.luft=20),Ra.wo=function(){return Ra.ort.copy(qn),h(I.funke[0]+.001,I.funke[0]+.012,Rt)*(1-h(I.funke[1]-.01,I.funke[1]+.001,Rt))};function rl(u,v){let _=el(u,"lw-wunsch");return _.kMin=.98,o?(_.seite=v?1:-1,_.luft=-22,_.hoch=-19,_.kMax=1):(_.seite=v?1:-1,_.luft=13,_.el.classList.add(v?"lw-nach-rechts":"lw-nach-links")),_}let xg=J.fest.slice(),al=[];function _g(){let u=xg.shift();if(!u){let v=J.versteckt.filter(_=>al.indexOf(_)<0);u=v[Math.floor(Math.random()*v.length)]||J.versteckt[0]}return al.push(u),al.length>10&&al.shift(),u}let yg=[];for(let u=0;u<6;u++){let v=rl("",!0);v.el.classList.add("lw-versteckt"),v.pt=-1,v.a=0,v.ziel=0,v.rechts=null,v.wo=function(){if(v.pt<0||v.a<.004)return 0;let _=X[v.pt];v.ort.copy(_.ort);let b=_.sx>=innerWidth/2;return b!==v.rechts&&(v.rechts=b,v.seite=b?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",b),v.el.classList.toggle("lw-nach-links",!b))),v.a},yg.push(v)}let di=X.map((u,v)=>(u.spruch=null,u.schild=null,u.lbl=0,u.zeigen=!1,u.vz=0,v)),kd=(function(){let u=J.versteckt.slice();for(let v=u.length-1;v>0;v--){let _=Math.floor(p()*(v+1)),b=u[v];u[v]=u[_],u[_]=b}return J.fest.concat(u).map(function(v){let _=rl(v,!0);_.el.classList.add("lw-versteckt"),_.text=v,_.id=null,_.hoch0=_.hoch;let b=null;return _.wo=function(){let P=_.id;return!P||P.lbl<.004?(b=null,_.zug=0,0):(_.ort.copy(P.ort),b===null&&(b=P.sx>=_s||P.sx<-900,_.seite=o?0:b?1:-1,_.breit=0,o||(_.el.classList.toggle("lw-nach-rechts",b),_.el.classList.toggle("lw-nach-links",!b)),_.el.classList.remove("lw-plopp"),_.el.offsetWidth,_.el.classList.add("lw-plopp")),_.hoch=_.hoch0+(P.schieb||0),_.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*h(Ki-8,Ki-34,P.sy+_.hoch+12))},_})})(),Hd=()=>kd.find(u=>!u.id)||kd.find(u=>u.id.t>=1&&!u.id.zeigen&&u.id.lbl<.004);function Mg(u){if(u.schild)return!0;let v=Hd();return v?(v.id&&(v.id.schild=null,v.id.spruch=null),v.id=u,u.schild=v,u.spruch=v.text,!0):!1}X.forEach(function(u){if(!u.text)return;let v=rl(u.text,u.ab.x>0);if(!u.versteckt){v.wo=function(){return v.ort.copy(u.ort),u.sicht};return}v.el.classList.add("lw-versteckt");let _=null,b=!1;v.wo=function(){if(u.sicht<.004)return b=!1,0;b||(b=!0,v.el.innerHTML=_g(),v.breit=0),v.ort.copy(u.ort);let P=u.sx>=innerWidth/2;return P!==_&&(_=P,v.seite=P?1:-1,v.breit=0,o||(v.el.classList.toggle("lw-nach-rechts",P),v.el.classList.toggle("lw-nach-links",!P))),u.sicht}});let _s=0,Zs=0,ol=ui.find(u=>u.ort==="ideen")||null,Vd=ol?ol.el.querySelector("h2"):null,Ki=600;function Gd(u,v){let _=innerWidth,b=innerHeight;if(u.sx<-900)return!1;if(o)return v?u.vz>=.3&&u.nah>=.45&&u.sy>=170&&u.sy<=Zs-40:u.vz>=.1&&u.sy>=120&&u.sy<=Zs-8;if(v){if(u.vz<.3||u.nah<.45||u.sy<130||u.sy>Math.min(b*.66,Ki-80))return!1}else if(u.vz<.1||u.sy<90||u.sy>Ki-30||u.sx<8||u.sx>_-8)return!1;let P=u.schild||Hd(),G=(P&&(P.breit||P.el.offsetWidth)||230)*d(5.5/Math.max(.5,et.uFokus.value-u.nah),.98,1.3),V=u.zeigen&&u.schild?u.schild.seite>0:u.sx>=_s;if((V?_-u.sx:u.sx)<13+G+(v?18:0))return!1;let k=V?u.sx:u.sx-13-G,q=V?u.sx+13+G:u.sx;return!(Math.abs(u.sy-Zs)<34&&_s>k-26&&_s<q+26)}function bg(u){let v=innerWidth;if(u.sx<-900||u.vz<-.2)return!1;if(o)return u.sy>=110&&u.sy<=Zs-8&&u.sx>20&&u.sx<v-20;if(u.sy<80||u.sy>Ki-30||u.sx<8||u.sx>v-8)return!1;let _=u.schild&&u.schild.breit||230;return(u.schild&&u.schild.seite>0?v-u.sx:u.sx)>=13+_*.9}let ll=c();Oo.forEach(function(u){let v=rl(u.text,!0);v.el.classList.add("lw-antwort","lw-perle"),u.schild=v,o?(v.seite=0,v.luft=0,v.hoch=-58):(v.seite=u.rechts?1:-1,v.luft=22,v.el.classList.toggle("lw-nach-rechts",u.rechts),v.el.classList.toggle("lw-nach-links",!u.rechts)),v.wo=function(){return u.schildA<.004?0:o?(v.ort.copy(qn),u.schildA):(ll.setFromMatrixColumn(ct.matrixWorld,0),ll.y=0,ll.normalize(),v.ort.set(0,-(fe-Re*.3),0).addScaledVector(ll,(u.rechts?1:-1)*(Q+.04)),u.schildA)}});function Sg(u,v,_){let b=Math.tan(ct.fov*Math.PI/360),P=d(_,st,Ue);zd(P,Ta),ct.getWorldDirection(Nn);let G=2*Math.max(.5,Bn.copy(Ta).sub(ct.position).dot(Nn))*b/innerHeight,V=1-h(Je-.9,Je-.05,P);Ta.x+=ni*20*G*V*Ni,Ta.y-=fi*12*G*V*Ni,qn.copy(Ta),nn.copy(qn).project(ct),_s=(nn.x*.5+.5)*innerWidth,Zs=(-nn.y*.5+.5)*innerHeight;let k=at.material.uniforms,q=1,ne=0,ae=2.4,re=v*.045/I.auftakt,pe=Math.exp(-Math.pow((re-.036)/.0055,2));Ld<.034&&re>=.034&&re<.05&&Rn>0&&(It.ereignis("zuenden"),nl=Mt,oh=Mt*7.31%1),Ld=re,re<.05?(q=h(.031,.037,re),ne=0,ae=2.4,tl&&(tl.style.opacity=(1-h(.016,.025,re)).toFixed(3)),Br&&(Br.style.setProperty("--lw-weg",h(.004,.026,re).toFixed(3)),Br.style.setProperty("--lw-fort",h(.002,.012,re).toFixed(3))),ch=!1):ch||(ch=!0,tl&&(tl.style.opacity="0"),Br&&(Br.style.setProperty("--lw-weg","1"),Br.style.setProperty("--lw-fort","1")));let _e=(_-nt)/(Je-nt),Ye=ie(v),Ke=Ye>0&&_e<1.2,Ie=_e>=1.2?B:0,Ne=0,ht=0;if(Ke){let xe=et.uZug.value*.18/(Je-nt),Le=h(.03,.4,Math.abs(et.uZug.value)),ve=h(.3,1,Ye);qs=h(K[0],K[1],_e)*(1-h(K[2],K[3],_e));{let De=o?.5:1.85,Ct=Math.max(Math.abs(ni),Math.abs(fi)),Lt=d((Ct-.1)/(.88-.1),0,1),Gt=De*Lt*Lt/Math.max(.05,Math.hypot(ni,fi))*Ni*h(.8,1,Ye),Jt=1-h(.48,.56,_e),sn=ve*Jt,Cn=ms?Ws-Ed:0,pi=ms?Xs-Td:0;Ed=Ws,Td=Xs;let $n=Math.abs(Cn)<.4&&Math.abs(pi)<.4?1:0,bt=1-Math.exp(-u*3.2),ue=Math.max(u,.008),Fe=(-(Cn/ue)*.8*$n-ni*Gt-wa*1+(o?.3:.03))*sn,lt=(-(pi/ue)*.8*$n-fi*Gt-d(Rn*22,-.5,.5)*ve*(1-h(.45,.62,_e)))*sn;Si.x+=(lt-Si.x)*bt,Si.y+=(Fe-Si.y)*bt;{let Ks=Math.hypot(Si.x,Si.y);Ks>2.4&&Si.multiplyScalar(2.4/Ks)}let Qt=Math.hypot(Si.x,Si.y),Pn=Qt*Jt;Pn>1e-5&&(Rd.set(Si.x/Qt,Si.y/Qt,0),Cd.setFromAxisAngle(Rd,Pn*u),ah.premultiply(Cd).normalize(),mg+=Pn*u),Or=Pn}ct.getWorldDirection(Nn),Ad.copy(ct.position).sub(qn).normalize(),hh.set(0,-_,0),Ud.copy(Nd).invert().premultiply(Ms),Nd.copy(Ms);for(let Ge=0;Ge<B;Ge++){let ee=X[Ge],De=d((_e-(ee.g-ee.reise))/ee.reise,0,1);De>0&&!ee.los&&(ee.flugMit=!!(ee.zeigen&&ee.schild));let Ct=De>0&&ee.flugMit,Lt=Ct?De*(.55+.45*De):De*De*(.3+.7*De),Gt=h(ee.geb,ee.geb+.26,Ye),Jt=Gt*(1-h(.88,1,De)),sn=.024*(1-Lt),Cn=.7+.3*Math.sin(Mt*(.8+ee.k%1.3)+ee.k);if(vs.copy(ee.heim),!ee.text||ee.versteckt){nn.copy(qn).addScaledVector(ee.weit,1+.6*(1-Gt)*(1-Gt)),vs.lerp(nn,qs);let Fe=ee.weit.dot(Ad),lt=Fe/Math.max(.01,ee.weit.length());ee.dvz=(ee.dvz||0)+((lt-(ee.vz||0))/Math.max(u,.001)-(ee.dvz||0))*(1-Math.exp(-u*4)),ee.vz=lt,ee.nah=Fe}if(De>0){if(ee.los||(ee.los=c().copy(vs),ee.tVor=De),Ct){let Fe=h(0,.4,De)*d((De-ee.tVor)/Math.max(u,.001)/.25,0,1);Fe>.001&&(Fd.identity().slerp(Ud,Fe),ee.los.sub(hh).applyQuaternion(Fd).add(hh))}ee.tVor=De,vs.copy(ee.los)}else ee.los=null,ee.flugMit=!1;ee.t=De;let pi=Math.exp(-Math.max(0,Mt-ee.klick)*1.6);ee.ort.set(vs.x+Math.sin(Mt*.33+ee.k)*sn,vs.y+Math.sin(Mt*.29+ee.k*1.7)*sn,vs.z).lerp(qn,Lt);let $n=d(De-xe/ee.reise,0,1),bt=Ct?$n*(.55+.45*$n):$n*$n*(.3+.7*$n);if(Bn.copy(vs).lerp(qn,bt),Jt>.05){nn.copy(ee.ort).project(ct);let Fe=(nn.x*.5+.5)*innerWidth,lt=(-nn.y*.5+.5)*innerHeight,Qt=1-Math.exp(-u*6),Pn=Math.max(u,.004);ee.sx>-900?(ee.vx=(ee.vx||0)+((Fe-ee.sx)/Pn-(ee.vx||0))*Qt,ee.vy=(ee.vy||0)+((lt-ee.sy)/Pn-(ee.vy||0))*Qt):ee.vx=ee.vy=0,ee.sx=Fe,ee.sy=lt}else ee.sx=-999;ee.hov=ee.lbl,Qe.set([ee.ort.x,ee.ort.y,ee.ort.z,Bn.x,Bn.y,Bn.z],Ge*6),tt[Ge*2]=Jt*ee.hell*(Cn+1.3*Lt)*(1+1.4*ee.hov+2.2*pi),tt[Ge*2+1]=0,Ot[Ge*2]=Ot[Ge*2+1]=De>0&&De<1?Le:0,ee.scharf=Math.max(ee.lbl,Ct?1-h(.9,1,De):0),ut[Ge*2]=ut[Ge*2+1]=ee.scharf,xt[Ge*2]=ee.gr*(1+.6*ee.hov+.9*pi),ee.sicht=ee.versteckt?ee.hov*Jt:h(ee.auf,ee.auf+.07,_e)*(1-h(.55,.92,De)),Ie+=h(0,.028,_e-ee.g);let ue=(_e-ee.g)/.06;ue>0&&ue<1&&(Ne+=Math.sin(ue*Math.PI)*(1-ue)),_e>=ee.g&&ht++}Ne=Math.min(Ne,1.1),sl+=(Ne-sl)*(1-Math.exp(-u*5)),Ne=sl;{let Ge=o?1:3,ee=1-Math.exp(-u*(7+9*h(.4,1.1,Or))),De=_e>Dd,Ct=innerWidth;Vd&&(Ki=Vd.getBoundingClientRect().top);let Lt=!ol||ol.sicht>.9;di.forEach(bt=>{let ue=X[bt];ue.t>=.985?ue.zeigen&&(ue.zeigen=!1,ue.sperre=Mt+2):ue.zeigen&&ue.t===0&&!(De?ue.sx>0&&ue.sx<Ct&&ue.sy>60&&ue.sy<Ki-24:Mt-ue.seit<1.5&&(Or<.5||ue.vz>=.1)?bg(ue):Gd(ue,!1))&&(ue.zeigen=!1,ue.sperre=Mt+1.6)}),_e<xs-.02&&(xs=-9);let Gt=-1,Jt=9;for(let bt=0;bt<B;bt++){let ue=X[bt],Fe=ue.g-ue.reise;ue.t===0&&Fe>_e&&Fe<Jt&&(Jt=Fe,Gt=bt)}if(De&&Rn>0&&_e-xs>.045){let bt=di.filter(ue=>{let Fe=X[ue];return Fe.zeigen&&Fe.t===0&&Fe.lbl>.3}).sort((ue,Fe)=>X[ue].seit-X[Fe].seit)[0];if(bt!==void 0){let ue=X[bt];ue.reise=.17,ue.g=_e+.171,xs=_e}}else if(Gt>=0&&!X[Gt].zeigen&&Jt-_e<.03&&Rn>0&&Jt-xs>.06){let bt=di.filter(Fe=>X[Fe].t>0&&X[Fe].t<.985&&X[Fe].flugMit&&X[Fe].schild).map(Fe=>X[Fe].schild.seite),ue=di.filter(Fe=>{let lt=X[Fe];return lt.zeigen&&lt.t===0&&lt.lbl>.5&&(De||Mt-lt.seit>.9)&&(_e>Dd+.12||bt.indexOf(lt.schild.seite)<0)}).sort((Fe,lt)=>X[Fe].seit-X[lt].seit)[0];if(ue!==void 0){let Fe=X[Gt],lt=X[ue];[Fe.g,lt.g]=[lt.g,Fe.g],[Fe.reise,lt.reise]=[lt.reise,Fe.reise],lt.reise=.17,lt.g=Jt+.17,xs=Jt}}let sn=di.filter(bt=>{let ue=X[bt];return ue.zeigen&&ue.t<.985||ue.lbl>.02}).length,Cn=h(.4,1.1,Or),pi=.5-.28*Cn,$n=bt=>{let Fe=bt.sx+(bt.vx||0)*.55,lt=bt.sy+(bt.vy||0)*.55;return bt.vz+(bt.dvz||0)*.55>.2&&Fe>40&&Fe<Ct-40&&lt>110&&lt<Ki-40&&!(Math.abs(lt-Zs)<40&&(bt.sx-_s)*(bt.sx+(bt.vx||0)*.55*1.6-_s)<0)};if(sn<Ge&&!De&&Ye>.62&&Lt&&Mt-fh>pi){let bt=di.filter(ue=>{let Fe=X[ue];return!Fe.zeigen&&Fe.t===0&&!(Fe.sperre>Mt)&&Fe.g-Fe.reise-_e>.035&&Gd(Fe,!0)&&(Cn<.3||$n(Fe))}).sort((ue,Fe)=>(Cn>.3?((X[Fe].dvz||0)>0)-((X[ue].dvz||0)>0):0)||X[Fe].nah-X[ue].nah);for(let ue=0;ue<bt.length&&sn<Ge&&Mt-fh>pi;ue++){let Fe=X[bt[ue]];if(di.some(Qt=>X[Qt].zeigen&&X[Qt].sx>-900&&Math.abs(X[Qt].sy-Fe.sy)<48&&Math.abs(X[Qt].sx-Fe.sx)<330))continue;if(!Mg(Fe))break;Fe.zeigen=!0,Fe.seit=Mt,Fe.schieb=0,Fe.dimm=1,sn++,fh=Mt,Or>.2&&Mt-Bd>.45&&(Bd=Mt,It.ereignis("tipp",bt[ue]));let lt=null;for(let Qt=0;Qt<B;Qt++){let Pn=X[Qt];!Pn.zeigen&&Pn.t===0&&(!lt||Pn.g-Pn.reise>lt.g-lt.reise)&&(lt=Pn)}lt&&lt.g-lt.reise>Fe.g-Fe.reise&&([Fe.g,lt.g]=[lt.g,Fe.g],[Fe.reise,lt.reise]=[lt.reise,Fe.reise])}}X.forEach(bt=>{bt.vorn=0}),di.forEach(bt=>{let ue=X[bt];ue.dimmZ=1,ue.schiebZ=0});{let bt=di.filter(ue=>X[ue].lbl>.03&&X[ue].schild&&X[ue].schild.da);for(let ue=0;ue<bt.length;ue++)for(let Fe=ue+1;Fe<bt.length;Fe++){let lt=X[bt[ue]],Qt=X[bt[Fe]],Pn=lt.schild,Ks=Qt.schild,Rh=Pn.y-(lt.schieb||0),Ch=Ks.y-(Qt.schieb||0);if(Math.abs(Pn.x-Ks.x)>(Pn.breit*(Pn.k||1)+Ks.breit*(Ks.k||1))/2+12||Math.abs(Rh-Ch)>=46)continue;if(lt.t>0||Qt.t>0){(lt.t>0&&Qt.t>0?lt.t>Qt.t?Qt:lt:lt.t>0?lt:Qt).dimmZ=.18;continue}let ep=(46-Math.abs(Rh-Ch))/2,tp=Rh<=Ch?lt:Qt,Ig=tp===lt?Qt:lt;tp.schiebZ-=ep,Ig.schiebZ+=ep}}Aa=0,di.forEach(bt=>{let ue=X[bt];ue.dimm=(ue.dimm===void 0?1:ue.dimm)+(ue.dimmZ-(ue.dimm===void 0?1:ue.dimm))*(1-Math.exp(-u*9)),ue.schieb=(ue.schieb||0)+(ue.schiebZ-(ue.schieb||0))*(1-Math.exp(-u*5));let Fe=ue.zeigen?(ue.t>0?1:h(.1,.3,ue.vz))*h(.3,.7,qs):0;if(ue.lbl+=(Fe-ue.lbl)*ee,ue.t>0){let lt=ue.sx>-900?Math.hypot(ue.sx-_s,ue.sy-Zs):0;(ue.d0===null||ue.d0===void 0)&&(ue.d0=Math.max(lt,40));let Qt=Math.min(h(.08,.26,lt/ue.d0),h(22,58,lt))*(1-h(.9,.975,ue.t));ue.lbl=Math.min(ue.lbl,Qt),ue.zug=1-Qt}else ue.d0=null,ue.zug=0;ue.vorn=ue.lbl,ue.zeigen&&ue.t>0&&(ue.mit=!0),ue.mit&&ue.t<.985&&(Aa=Math.max(Aa,h(.8,.985,ue.t))),ue.mit&&ue.t>=.985?(ue.mit=!1,Rn>0&&(uh=Mt,It.ereignis("wunsch",bt))):ue.t===0&&(ue.mit=!1)})}Pe.attributes.position.needsUpdate=!0,Pe.attributes.aA.needsUpdate=!0,Pe.attributes.aG.needsUpdate=!0,Pe.attributes.aScharf.needsUpdate=!0,Pe.attributes.aZug.needsUpdate=!0,ht>il&&il>=0&&Rn>0&&Mt-Pd>.11&&(Pd=Mt,It.ereignis("idee",ht)),il=ht}else il=_e<=-.02?0:B,qs=0,pg=-1,xs=-9,Aa=0,sl=0,di.forEach(xe=>{X[xe].zeigen=!1,X[xe].lbl=0,X[xe].mit=!1,X[xe].zug=0});Wt.punkte.visible=Wt.striche.visible=Ke;{let xe=Ke&&qs>.5&&_e<.9&&!o;xe!==Od&&(Od=xe,i.classList.toggle("lw-m-wolke",xe))}{let xe=Math.max(Ke?h(.25,.75,Ye)*(1-h(.88,1.12,_e)):0,.75*h(.165,.19,v)*(1-h(I.tauchen[0],I.tauchen[0]+.014,v)));cn.material.uniforms.uAn.value=xe,cn.material.uniforms.uNah.value=1.2+1.6*h(.165,.19,v),cn.visible=xe>.002}let Ze=Ie/B,pt=h(.172,.195,v),ft=1-h(.5,.9,Ze),Zt=0,Tt=0;for(let xe=0;xe<he;xe++){let Le=v-Te(xe);Zt=Math.max(Zt,Math.exp(-Math.pow((Le+.0011)/.0012,2))),Tt+=h(-.0022,0,Le)/he}let an=Math.abs(Rn);lh-=u,(lh<=0||an>.02&&Id<=.02&&Mt-nl>.7)&&ft>0&&q>.9&&(nl=Mt,oh=Mt*7.31%1,lh=3+Mt*3.7%1*1.4),Id=an;let be=Mt-nl;k.uSplit.value.set(ft>0?be:9,oh);let ot=Mt-uh,Ee=Math.max(Aa,ot>=0&&ot<3.5?Math.exp(-ot*2.3):0)*1.45;k.uGlimm.value=(Math.exp(-be*5)*.55+Math.min(.6,an*7))*(.35+.65*ft)+Ne*.7+et.uPuls.value*.5+pe*1.4+Ee*1.05+Zt*.9,k.uUnruhe.value=(1-.62*Ze)*(1-.5*pt),k.uFlach.value=ne,k.uStark.value=q*(1-h(-3.6,-1.8,_)),kt(at,qn,(re<.05?ae:(2.4+4.6*Ze+Ne*.9)*(1-.16*Tt))*(1+.9*pe+.36*Ee+.3*Zt),(13+37*Ze)*(1-.14*Tt)*(1+Ne*.12+1.5*pe+.42*Ee+.25*Zt)*(o?.65:1),G),at.visible=k.uStark.value>.002,wg(u,v,_)}let dh=null,Wd=-99,ph=null,Xd=-99,Ys={cx:0,cy:-999,ax:0,ay:0},cl=c();function wg(u,v,_){let b=I,P=v>b.linse[0]-.004&&v<b.tauchen[1]+.01,G=1-h(b.tauchen[0]+.008,b.tauchen[1],v);Tr.visible=P,P&&(nn.set(0,-fe,0).project(ct),Ys.cx=(nn.x*.5+.5)*innerWidth,Ys.cy=(-nn.y*.5+.5)*innerHeight,Ca.setFromMatrixColumn(ct.matrixWorld,0),nn.set(0,-fe,0).addScaledVector(Ca,Q).project(ct),Ys.ax=Math.abs((nn.x*.5+.5)*innerWidth-Ys.cx),ct.getWorldDirection(Nn),Nn.y=0,Nn.normalize(),nn.set(0,-fe-Re/2,0).addScaledVector(Nn,Q).project(ct),Ys.ay=Math.abs((-nn.y*.5+.5)*innerHeight-Ys.cy)+4),P&&ph!==null&&ph<b.linse[0]&&v>=b.linse[0]&&Rn>0&&It.ereignis("linse"),ph=v;let V=h(b.linse[0],b.linse[1],v),k=h(b.linse[1]-.007,b.linse[2],v),q=$e(0),ne=d((_-Ue)/(q+.05-Ue),0,1),ae=d((_-q)/Re,0,1),re=d((_-we(ci))/(We-we(ci)),0,1);dh!==null&&dh<We-.02&&_>=We-.02&&Rn>0&&(Wd=Mt,It.ereignis("brenn")),dh=_;let pe=Mt-Wd,_e=(pe>=0&&pe<4?Math.exp(-pe*1.6)*(1-Math.exp(-pe*18)):0)+.6*Math.exp(-Math.pow((v-b.licht[1])/.003,2)),Ye=null,Ke=0,Ie=0,Ne=0,ht=0,Ze=Ma.material.uniforms.uPerlS.value,pt=Ma.material.uniforms.uPerlA.value;for(let xe=0;xe<he;xe++){let Le=Oo[xe],ve=v-Te(xe),Ge=ve>=C,ee=b.perlen[1];if(P&&Ge&&!Le.ton&&Rn>0&&(It.ereignis("perle",xe),Xd=Mt,cl.copy(Le.ein)),Le.ton=Ge,ht+=h(me,Be,ve),Le.schildA=P?o?h(-.0015,-3e-4,ve)*(1-(xe<he-1?h(ee-.0029,ee-.0017,ve):h(.0098,.0112,ve))):h(-.0026,-8e-4,ve)*(1-(xe<he-1?h(ee-.0026,ee-8e-4,ve):h(.0098,.0118,ve))):0,ve<=-.0025||ve>=Be+.003){Nu[xe]=Bu[xe]=0,Gs.uPerlH.value[xe]=0,Ze[xe]=ve>=Be?999:-99,pt[xe]=0;continue}let De=Qm(Le,ve);zo[xe*3]=Le.ort.x,zo[xe*3+1]=Le.ort.y,zo[xe*3+2]=Le.ort.z;let Ct=h(-.0022,-6e-4,ve)*(1-h(me-4e-4,me+7e-4,ve)),Lt=h(C-4e-4,C+2e-4,ve);Nu[xe]=Ct*(1-Lt),Bu[xe]=Ct*Lt,ad[xe]=3.4*(1+.45*Math.exp(-Math.pow((ve-C)/8e-4,2))),Gs.uPerlL.value[xe]=De,Gs.uPerlH.value[xe]=h(-.001,5e-4,ve)*(1-h(me,me+.0016,ve));let Gt=h(C-4e-4,C,ve)*(1-h(it,it+6e-4,ve));Gt>Ke&&(Ke=Gt,Ye=Le),Ie=Math.max(Ie,Math.exp(-Math.pow((ve-C-6e-4)/.0012,2))),Ne=Math.max(Ne,Math.exp(-Math.pow((ve-me)/.001,2)));let Jt=d((ve-me)/(Be-me),0,1),sn=W(Te(xe)+Be-4e-4);Ze[xe]=ve<me?-99:We+(sn-We)*(1-(1-Jt)*(1-Jt)),pt[xe]=h(me,me+7e-4,ve)*(1-h(Be-.0012,Be+3e-4,ve))}Di.attributes.position.needsUpdate=Di.attributes.aOben.needsUpdate=Di.attributes.aInnen.needsUpdate=Di.attributes.aGr.needsUpdate=!0;let ft=P&&v>Te(0)-.003&&v<dt+.002;Vs.visible=Pr.visible=ft,No.material.uniforms.uZeichne.value=V,No.material.uniforms.uBogen.value=1-h(b.linse[1]-.002,b.linse[2]+.004,v),No.material.uniforms.uAn.value=(.95-.93*k+.02*ae+.1*Ie)*G,bi.uniforms.uLicht.value=k,Uu.uniforms.uLicht.value=k,bi.uniforms.uFunke.value.set(qn.x,qn.y,qn.z,at.material.uniforms.uStark.value*(1+.3*at.material.uniforms.uGlimm.value));let Zt=(h(0,.7,ae)*(.62+.5*_e)+.5*Ie)*G;bi.uniforms.uGlut.value=Zt,Uu.uniforms.uGlut.value=Zt,bi.uniforms.uBlitz.value=Ie*.5+_e*.25,Ye?bi.uniforms.uPerle.value.set(Ye.ort.x,Ye.ort.y,Ye.ort.z,Ke):bi.uniforms.uPerle.value.w=0;{let xe=(Mt-Xd)/1.3;bi.uniforms.uRing.value.set(cl.x,cl.y,cl.z,xe>=0&&xe<1&&P?xe:-1)}let Tt=1+.5*Ie+.25*ht/he;Cr.visible=P&&ne>.001,Cr.material.uniforms.uBis.value=ne*1.05,Cr.material.uniforms.uHell.value=.085*Tt*(1+.15*at.material.uniforms.uGlimm.value)*G,ya.visible=P&&re>.001,ya.material.uniforms.uVon.value=1-re*1.05,ya.material.uniforms.uHell.value=.05*Tt*(1+.6*_e)*G;let an=Bo.material.uniforms,be=h(.5,1,re)*G;if(Bo.visible=P&&be>.002,Bo.visible){ct.getWorldDirection(Nn);let xe=2*Math.max(.5,Bn.copy(sd).sub(ct.position).dot(Nn))*Math.tan(ct.fov*Math.PI/360)/innerHeight;an.uStark.value=be,an.uUnruhe.value=.22,an.uGlimm.value=_e*1.6+Ne*1.3,an.uSplit.value.set(9,0),kt(Bo,sd,(1.7+1.3*ht/he)*(1+.7*Ne+.5*_e),(9+7*ht/he)*(1+.8*Ne+1.2*_e)*(o?.75:1),xe)}let ot=Ma.material.uniforms;Ma.visible=_>We-.03&&_<32;{let xe=_;if(pd&&qo.rest>.02&&Ma.visible){let Le=pd.getBoundingClientRect().top-(o?16:24);nn.set(0,-We,0).project(ct);let ve=(-nn.y*.5+.5)*innerHeight;nn.set(0,-(We+1.5),0).project(ct);let Ge=(-nn.y*.5+.5)*innerHeight;if(Ge-ve>1){let ee=We+1.5*(Le-ve)/(Ge-ve);xe=Math.min(_,_+(ee-_)*d(qo.rest*1.2,0,1))}}ot.uEnde.value=xe}ot.uAn.value=h(We-.03,We+.1,_),ot.uZuend.value=_e,ot.uKern.value=o?.008:.006;{ct.getWorldDirection(Nn);let xe=2*Math.max(.5,Bn.set(0,ct.position.y,0).sub(ct.position).dot(Nn))*Math.tan(ct.fov*Math.PI/360)/(innerHeight*An.getPixelRatio());ot.uBreit.value=Math.min(1.6,((ot.uKern.value*(1+he*ot.uSchritt.value)*2.7+2*xe)*2+4*xe)*2.8*3.4)}rd.visible=P&&(ne>0||_>We);let Ee=rd.material.uniforms;Ee.uRc.value=ot.uKern.value*(1+ot.uSchritt.value*ht),Ee.uStrahl.value=ot.uAn.value*(1+.5*_e),Ee.uKegel.value=re*G,Ee.uKegelO.value=ne*G,Gs.uFaecher.value=h(.2,1,ae)*(.05+.07*_e+.2*Ie)*(1-.35*h(b.licht[1],b.licht[1]+.012,v))*G,cs.visible=Ir.visible=P&&(ft||Gs.uFaecher.value>.002)}ye.forEach(function(u){let v=u.b/2+.04,_=u.h/2+.04,b=[],P=[];[[0,_,v,_,0,.25],[v,_,v,-_,.25,.7],[v,-_,0,-_,.7,1]].forEach(k=>{[1,-1].forEach(q=>{b.push(k[0]*q,k[1],0,k[2]*q,k[3],0),P.push(k[4],k[5])})});let G=new $t;G.setAttribute("position",new qt(b,3)),G.setAttribute("aL",new qt(P,1));let V=new ki(G,ti.material.clone());V.renderOrder=16,V.frustumCulled=!1,u.gruppe.add(V),u.rahmen=V.material.uniforms});let qd=J.farben.map(function(u,v){let _=el("<b>"+u[0]+"</b><i>"+u[1]+"</i>","lw-farbe");_.fest=!0,_.platz=_.el.querySelector("i"),_.platzA=-1,_.sicht=0;let b={};return m(Et(v)).getRGB(b,Ln),_.el.style.setProperty("--lw-f","rgb("+[b.r,b.g,b.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),_.wo=function(){return _.sicht},_}),zr=[],mh=[],Zd=new Float32Array(Z),gh=new Float32Array(Z),Ca=c(),ul=c(),nn=c(),Yd=c();for(let u=0;u<Z;u++)zr.push(c()),mh.push({x:0,y:0,w:0});let Pa=new $t,Kd=new Float32Array(Z*6),vh=new Float32Array(Z*2);Pa.setAttribute("position",new _t(Kd,3).setUsage(oi)),Pa.setAttribute("aA",new _t(vh,1).setUsage(oi));let hl=new ki(Pa,new At(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},fn)));hl.frustumCulled=!1,hl.renderOrder=5,ln.add(hl);let xh=-1,$d=0,fl=1.4,dl=null;function Jd(){let u=Math.tan(Ur*Math.PI/360),v=ct.aspect<.8;!dl&&ds&&(dl=ds.closest(".lw-text"));let _=dl?dl.offsetTop:0;return(_>20?1-2*Math.max(v?120:96,_-(v?26:58))/innerHeight:v?.7:.53)*6.2*u}function Eg(u,v){let _=Math.tan(ct.fov*Math.PI/360),[b,P]=ye;if(v>4.7&&v<P.oben_s-3){ct.getWorldDirection(Nn),Ca.setFromMatrixColumn(ct.matrixWorld,0),ul.setFromMatrixColumn(ct.matrixWorld,1);let ne=0;for(let pe=0;pe<Z;pe++){let _e=mh[pe];mn(pe,v,zs,zr[pe],Yd),_e.w=2*Math.max(.5,Bn.copy(zr[pe]).sub(ct.position).dot(Nn))*_/innerHeight,Bn.copy(zr[pe]).project(ct),_e.x=(Bn.x*.5+.5)*innerWidth,_e.y=(-Bn.y*.5+.5)*innerHeight,ne=Math.max(ne,_e.y),mn(pe,v+.85,zs,nn,Yd),nn.project(ct),Zd[pe]=(nn.x*.5+.5)*innerWidth}let ae=ne+(o?46:70);for(let pe=0;pe<Z;pe++)gh[pe]=d(Zd[pe],70,innerWidth-70);let re=1-h(vt+2.6,vt+4.2,v);for(let pe=0;pe<Z;pe++){let _e=qd[pe],Ye=mh[pe],Ke=yt(pe),Ie=o?4.9+.5*pe:5+.29*pe,Ne,ht;if(o)Ne=h(Ie-.1,Ie+.05,v)*(1-h(Ie+.27,Ie+.39,v))+h(Ke-.83,Ke-.63,v)*(pe<Z-1?1-h(Ke-.05,Ke+.13,v):1-h(Ke+.5,Ke+.9,v)),ht=h(Ke-.83,Ke-.63,v);else{Ne=h(Ke-.95,Ke-.45,v)*re,ht=h(Ke-.75,Ke-.3,v)*(pe<Z-1?1-h(Ke+ke-.55,Ke+ke-.2,v):1)*(1-h(vt+1.6,vt+2.6,v));let ft=d(Math.round((v-Ce)/ke),0,Z-1),Zt=h(Ce-1.2,Ce-.7,v)*(1-h(vt+.4,vt+1.2,v));pe!==ft&&(Ne*=1-.55*Zt)}let Ze=pe===b.leit?h(vt+.2,vt+1.2,v)*(1-h(b.oben_s-4.6,b.oben_s-3.4,v)):pe===P.leit?h(b.unten_s+5.2,b.unten_s+6.2,v)*(1-h(P.oben_s-4.6,P.oben_s-3.4,v)):0;Ne=Math.max(Ne,Ze),ht=Math.max(ht,h(.5,1,Ze));{let ft=Ze>.02?pe===b.leit?b.leitText:P.leitText:J.farben[pe][1];_e.platz.textContent!==ft&&(_e.el.classList.toggle("lw-leit",Ze>.02),_e.platz.textContent=ft,_e.breit=Math.max(_e.el.offsetWidth,_e.platz.offsetWidth)+8||0)}_e.sicht=Ne,_e.ort.copy(zr[pe]).addScaledVector(Ca,(gh[pe]-Ye.x)*Ye.w).addScaledVector(ul,(Ye.y-ae)*Ye.w),Math.abs(ht-_e.platzA)>.004&&(_e.platzA=ht,_e.platz.style.opacity=ht.toFixed(3));let pt=(ae-15-Ye.y-10)/Math.max(1,ae-Ye.y);Bn.copy(zr[pe]).addScaledVector(ul,-10*Ye.w),nn.copy(Bn).addScaledVector(Ca,(gh[pe]-Ye.x)*Ye.w*pt).addScaledVector(ul,-(ae-15-Ye.y-10)*Ye.w),Kd.set([Bn.x,Bn.y,Bn.z,nn.x,nn.y,nn.z],pe*6),vh[pe*2]=Ne*.22,vh[pe*2+1]=Ne*.8}Pa.attributes.position.needsUpdate=!0,Pa.attributes.aA.needsUpdate=!0}else for(let ne=0;ne<Z;ne++)qd[ne].sicht=0;hl.visible=!1;let V=d(Math.floor((v-Ce)/ke)+1,0,Z);V>xh&&xh>=0&&Rn>0&&Mt-$d>.09&&($d=Mt,It.ereignis("bahn",V-1)),xh=V;let k=h(ce-1.5,ce+1.2,v),q=dn.material.uniforms;if(dn.visible=k>.001,dn.visible){ct.getWorldDirection(Nn);let ne=2*Math.max(.5,Bn.copy(Xt).sub(ct.position).dot(Nn))*_/innerHeight;fl+=(Jd()-fl)*(1-Math.exp(-u*5)),q.uStark.value=k,q.uGlimm.value=et.uPuls.value*.7,q.uUnruhe.value=.8-.1*Fr,q.uBunt.value=.6+.1*Fr,kt(dn,Xt,3.2+Fr*1.5+et.uPuls.value*1.2,(24+Fr*13)*(o?.7:1),ne)}}window.addEventListener("resize",rh),rh(),Qo();let _h=new ur,Ia=T,yh=!0,Mh=!document.hidden,Mt=0,La=0,pl=0,ml=0,Da=null,gl=-99,bh=null,Sh=0,Qd=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){Mh=!document.hidden,Mh&&(_h.getDelta(),La=0,pl=0,requestAnimationFrame(Th))});let wh=c(),ys=c(),Ua=c(),Eh=c(),Ms=new Dn,Tg=new Dn,Ag=new Dn,Rg=new xi,Fa=c(),jd=.52,vl=[.167,.198],Cg=u=>h(vl[0],vl[1],u)*(1-h(I.tauchen[0],I.tauchen[1],u)),Na=0,Ba=0,Oa=!0,za=-1;function Th(){if(!Mh)return;requestAnimationFrame(Th);let u=Math.min(_h.getDelta(),.05);if(hi)return;Mt+=u,Rt<0?(Rt=ps,Ko=Rt,Oa=!0):Rt+=(ps-Rt)*(1-Math.exp(-u*6.5)),Math.abs(ps-Rt)<2e-5&&(Rt=ps),Rn+=((Rt-Ko)/Math.max(u,.001)-Rn)*(1-Math.exp(-u*8)),Ko=Rt;let v=Go(Rt),_=hs(Rt);Do(_,yh?9:u),Sh+=((_-(bh===null?_:bh))/Math.max(u,.001)-Sh)*(1-Math.exp(-u*10)),bh=_,et.uZug.value=d(Sh*.11,-1.3,1.3),et.uFront.value=_,et.uZeit.value=Mt,zu.uniforms.uZeit.value=Mt%10,et.uPuls.value*=Math.exp(-u*2.2),ni+=(Ws-ni)*(1-Math.exp(-u*3.5)),fi+=(Xs-fi)*(1-Math.exp(-u*3.5)),Ni+=((ms?1:0)-Ni)*(1-Math.exp(-u*5)),et.uMausAn.value=Ni,ms&&et.uMaus.value.set(Ws,-Xs),gs*=Math.exp(-u*1.4),wa+=(gs-wa)*(1-Math.exp(-u*5));let b=d(ni+wa,-1.4,1.4);og(Rt,b),Da===null?_>=0&&i.classList.add("lw-gebrochen"):Da<0&&_>=0?(gl=Mt,i.classList.add("lw-gebrochen"),et.uWelle0.value.set(ls.x,ls.y,ls.z,Mt),It.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):_<-.3&&Da>=-.3&&i.classList.remove("lw-gebrochen"),Da=_,Qd!==null&&(gl=Mt-Qd,et.uWelle0.value.set(ls.x,ls.y,ls.z,gl));let P=Mt-gl,G=P<6?Math.exp(-P*1.7):0,V=P<2?Math.exp(-P*11):0,k=P<3?Math.exp(-P*2.4)*(1-Math.exp(-P*22)):0,q=h(-2,-1.3,_),ne=h(-1.5,-1,_)*(1-h(14,22,_)),ae=.44*(1-h(-1.6,-.9,_)),re=Math.exp(-Math.pow((_+.86)/.1,2));ti.material.uniforms.uZeichne.value=q,ti.material.uniforms.uAn.value=1-h(12,20,_)*.9+re*1.5,ti.visible=q>0&&_<24,pn.uniforms.uLicht.value=ne,yn.uniforms.uLicht.value=ne,pn.uniforms.uBruch.value=G,pn.uniforms.uGlut.value=h(N-2.5,N+.1,_)*(1-h(10,20,_)*.7)+G*1.2,pn.uniforms.uFarbig.value=h(-.1,.3,_),xn.visible=Hs.visible=ne>.002,_a.material.uniforms.uInnen.value=d((_-N)/-N,0,1)*1.15,_a.visible=_>N&&_<26;let pe=h(-2,-1.3,_)*(1-h(.6,3.5,_)),_e=T+(Math.sin(Mt*.5)*.012+ni*.13)*pe;Math.abs(_e-Ia)>1e-5&&(Ia+=(_e-Ia)*(1-Math.exp(-u*7)),Jm(Ia)),ei.rotation.z=Ia-T+ae,ei.rotation.x=fi*.1*pe,ei.rotation.y=Math.sin(Mt*.3)*.03+ni*.06*pe,Wi.material.uniforms.uBruch.value=G,Wi.material.uniforms.uGrell.value=V,Wi.material.uniforms.uRest.value=h(-.05,.4,_)*(1-h(3,7,_)),Wi.visible=_>-.1&&_<8,Li.material.uniforms.uR.value=P*.16,Li.material.uniforms.uA.value=P<5?Math.exp(-P*1.1)*1.4:0,Li.visible=P<5,et.bandHell.value=1+G*.9;let Ye=-1,Ke=-1,Ie=0,Ne=0;if(ye.forEach((be,ot)=>{let Ee=d((_-be.oben_s)/(be.unten_s+.4-be.oben_s),0,1),xe=h(be.s+1,be.s+2.6,v),Le=h(be.oben_s-2.2,be.oben_s-.3,_);be.auf=Ee,be.fern=xe,be.flaeche.uAuf.value=Ee,be.schein.uAn.value=h(.1,1,Ee),be.rahmen.uZeichne.value=Le,be.rahmen.uAn.value=1-.8*h(.05,.9,Ee),be.gruppe.visible=Le>0&&v<be.s+9,Ee>.985&&xe<.03&&(Ye=ot),Ee>.3&&xe<.6&&(Ke=ot),Ee>.985&&!be.fertig?(be.fertig=!0,Da!==null&&Rn>1e-5&&(be.moment=Mt,et.uWelle0.value.set(se,-be.s,0,Mt),et.uWelle1.value.set(se,-be.s,0,Mt),It.ereignis("werk",ot))):Ee<.5&&(be.fertig=!1);let ve=Mt-be.moment,Ge=ve<3?Math.exp(-ve*3.2)*(1-Math.exp(-ve*30)):0;be.flaeche.uBlitz.value=Ge,be.schein.uAn.value*=1+2.6*Ge,be.ring.visible=ve<4.5,be.ring.visible&&(be.ring.material.uniforms.uR.value=ve*.2+.12,be.ring.material.uniforms.uA.value=Math.exp(-ve*1.2)*1.1),Ie=Math.max(Ie,Ge),Ne=Math.max(Ne,ve<3?Math.exp(-ve*2.6)*(1-Math.exp(-ve*22)):0);let ee=Ye===ot?1:0;be.gruppe.rotation.y+=(ni*.09*ee-be.gruppe.rotation.y)*(1-Math.exp(-u*4)),be.gruppe.rotation.x+=(fi*.06*ee-be.gruppe.rotation.x)*(1-Math.exp(-u*4))}),_>Ft[0]-9&&!Lr.length&&(Lr=ud.map(Ou)),Ye===0&&Lr.length){Vo+=u;let be=ye[0].flaeche;Vo>4.2?(be.uBild.value=Lr[Ho],Ho=(Ho+1)%Lr.length,be.uBild2.value=Lr[Ho],be.uMisch.value=0,Vo=0):be.uBild2.value!==ko&&(be.uMisch.value=h(3,4.2,Vo))}if(_>Ft[1]-12&&ng(),Xn){let be=ye[1].auf>.5&&ye[1].fern<.6;if(be&&Xn.paused){let Ee=Xn.play();Ee&&Ee.catch&&Ee.catch(function(){})}else!be&&!Xn.paused&&Xn.pause();let ot=ye[1].flaeche;ot.uMisch.value+=((ba&&be?1:0)-ot.uMisch.value)*(1-Math.exp(-u*3))}us.strength=.5+.22*h(.3,1,Rt)+V*.9+G*.2+Ie*.45,zu.uniforms.uSaum.value=7e-4*h(-.5,.5,_)+G*.012+Math.min(.004,Math.abs(Rn)*.02)*h(-.6,.4,_);let ht=fd(v),Ze=Cg(Rt),pt=Hu(v)+k*1.3+Ne*.55,ft=Vu(v)+b*.3*ht+Math.sin(Mt*.17)*.015*ht,Zt=Gu(v)-fi*.5*ht+Math.sin(Mt*.23)*.03*ht;ys.set(qu(v)+Math.sin(ft)*pt,-v+Zt,Math.cos(ft)*pt),Yi.set(Xu(v)+b*.42*ht*(1-Ze),-v-Wu(v)-h(ce-6,ce-1,v)*fl-fi*.2*ht,0),k>.001&&(ys.x+=Math.sin(P*41)*.05*k,ys.y+=Math.cos(P*53)*.05*k);let Tt=Oa;{Fa.copy(ys).sub(Yi);let be=Fa.length(),ot=Math.atan2(Fa.x,Fa.z),Ee=Math.asin(d(Fa.y/be,-1,1)),xe=ot,Le=Ee;if(Rt<I.tauchen[1]){let ee=h(vl[0],vl[1],Rt),De=h(I.tauchen[0],I.tauchen[1],Rt);xe=ot+(Bt+(Wo.a-Bt)*De-ot)*ee,Le=Ee+(Zu+(Wo.e-Zu)*De-Ee)*ee}let ve=xe-ot+ni*.17*Ni*Ze,Ge=Le-Ee-fi*.09*Ni*Ze;if(Oa)Na=ve,Ba=Ge,Oa=!1;else{let ee=jd*u;Na+=d(ve-Na,-ee,ee),Ba+=d(Ge-Ba,-ee,ee)}if(Math.abs(Na)>1e-5||Math.abs(Ba)>1e-5){let ee=ot+Na,De=Ee+Ba;ys.set(Yi.x+Math.sin(ee)*Math.cos(De)*be,Yi.y+Math.sin(De)*be,Yi.z+Math.cos(ee)*Math.cos(De)*be)}}{let be=(_-nt)/(Je-nt),ot=h(.15,.85,ie(Rt))*(1-h(.56,.86,be)),Ee=2*Math.acos(Math.min(1,Math.abs(ah.w))),xe=jd*u/Math.max(Ee,.05);za=Tt||za<0?ot:za+d(ot-za,-xe,xe);let Le=za;Ms.identity(),Le>.001?(Ua.set(0,-_,0),Ms.slerp(Tg.copy(ah).invert(),Le),Ms.multiply(Ag.setFromEuler(Rg.set(fi*.05*Le*Ni,ni*.07*Le*Ni,0))),ys.sub(Ua).applyQuaternion(Ms).add(Ua),Yi.sub(Ua).applyQuaternion(Ms).add(Ua),Eh.set(0,1,0).applyQuaternion(Ms)):Eh.set(0,1,0)}ct.position.copy(ys),ct.up.copy(Eh),ct.lookAt(Yi),et.uFokus.value=ys.distanceTo(Yi),ct.rotateZ((d(Rn*1.4,-.07,.07)*(1-.7*h(1,6,v))-b*.055*ht)*(1-.95*h(.155,.17,Rt)*(1-h(-.5,.3,_))));let an=Ur+d(Math.abs(Rn)*70,0,7)+k*6+Ne*3.5;Math.abs(ct.fov-an)>.01&&(ct.fov+=(an-ct.fov)*(1-Math.exp(-u*6)),ct.updateProjectionMatrix()),ct.updateMatrixWorld(),Sg(u,Rt,_),Eg(u,_);for(let be=0;be<Nr.length;be++){let ot=Nr[be];ot.wo&&ot.zeige(ot.wo())}if(eh.forEach((be,ot)=>{let Ee=ye[ot],xe=Ke===ot;if(xe){Ee.gruppe.updateMatrixWorld();let Le=1e9,ve=1e9,Ge=-1e9,ee=-1e9;for(let De=0;De<4;De++){wh.set((De%2?.5:-.5)*Ee.b,(De<2?.5:-.5)*Ee.h,0).applyMatrix4(Ee.gruppe.matrixWorld).project(ct);let Ct=(wh.x*.5+.5)*innerWidth,Lt=(-wh.y*.5+.5)*innerHeight;Le=Math.min(Le,Ct),ve=Math.min(ve,Lt),Ge=Math.max(Ge,Ct),ee=Math.max(ee,Lt)}be.style.left=Le+"px",be.style.top=ve+"px",be.style.width=Ge-Le+"px",be.style.height=ee-ve+"px"}be.hidden===xe&&(be.hidden=!xe,!xe&&Zi&&Zi.classList.remove("lw-tauchen"))}),Sa){let be=performance.now(),ot=be-_d,Ee=!Ju&&Rt<.02,xe=be<Qu&&ot>250,Le=qs>.5&&Rt<.16,ve=(Ee||xe||ot>(Le?900:1800)&&Rt<Xo-.04)&&!hi&&Rt<Xo-.005;if(Sa.classList.toggle("lw-an",ve),Sa.classList.toggle("lw-gross",Ee||xe||Le&&ot>2600),$u){let Ge=Ee?"Nach unten scrollen":Ke>=0?o?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";$u.textContent!==Ge&&($u.textContent=Ge)}}if(Rt<Xo-.01&&(Bi*=Math.exp(-u*.8)),It.stille(Bi),It.takt(u,Rt,Rn,_>=0,h(.86,Xo+.02,Rt)),(xn.visible||Tr.visible&&bi.uniforms.uLicht.value>.002)&&(Du.forEach(be=>{be.userData.s=be.visible,be.visible=!1}),An.setRenderTarget(Fn),An.clear(),An.render(ln,ct),An.setRenderTarget(null),Du.forEach(be=>{be.visible=be.userData.s})),Dr.render(u),yh&&(yh=!1,i.classList.add("lw-bereit")),La+=u,pl++,La>2.5){let be=pl/La;La=0,pl=0,be<30&&ml<2&&(ml++,ml===1?(An.setPixelRatio(1),rh()):us.enabled=!1,i.setAttribute("data-lw-stufe",ml))}}n.has("p")&&(Fi=d(parseFloat(n.get("p"))||0,0,1),ps=Fi);let Ah=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Pg={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2"};if(Ah&&Fi===null){let u=ui.find(v=>v.ort===Ah[1])||ui.find(v=>v.ort===Pg[Ah[1]]);u&&u.von>0&&(Zo((u.von+u.bis)/2,!0),Qo(),Ju=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:s,p:Rt,ort:md(Math.max(0,Rt)),tau:Go(Math.max(0,Rt)),front:et.uFront.value,leicht:o,abstand:ku,ton:It.zustand(),pegel:It.pegel(),tonAn:It.laeuft(),leiser:It.leiser(),neigung:ni+wa,sEin:N,funke:[qn.x,qn.y,qn.z],punktOk:gg}},wolke:function(){return X.filter(u=>u.versteckt&&u.sx>-900).map(u=>[Math.round(u.sx),Math.round(u.sy),u.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return di.map(u=>[+X[u].vz.toFixed(2),+(X[u].g-X[u].reise).toFixed(3),+X[u].t.toFixed(2),Math.round(X[u].sx),Math.round(X[u].sy),X[u].zeigen?1:0,+X[u].lbl.toFixed(2),+(X[u].nah||0).toFixed(2),(X[u].spruch||"").replace(/<[^>]+>/g,"")])},linse:function(){let u=Math.max(0,Rt);return{p:u,front:et.uFront.value,perlen:Oo.map((v,_)=>+(u-Te(_)).toFixed(4)),glas:bi.uniforms.uLicht.value,glut:bi.uniforms.uGlut.value,linsBild:Ys}},wolkeStand:function(){return{g:(hs(Math.max(0,Rt))-nt)/(Je-nt),geburt:ie(Math.max(0,Rt)),wunschLetzt:xs,wunschAb:uh,zeit:Mt,roh:Jo(Math.max(0,Rt)),dehnF:bn.f,dreh:Or,satzOben:Ki}},szene:ln,oeffne:yd,zu:Yo,klang:It,schild:el,schilder:Nr,kamera:ct,zeiger:function(u,v){Ws=u,Xs=v,ms=!0,Md+=.05},setze:function(u,v){if(u===null){Fi=null,Qo();return}Fi=d(+u||0,0,1),ps=Fi,v&&(Rt=Fi,Ko=Fi,Oa=!0)}},requestAnimationFrame(Th)})();
