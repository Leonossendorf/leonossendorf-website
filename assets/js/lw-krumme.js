/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var c1=0,b0=1,u1=2;var S0=1,Sf=2,da=3,Qs=0,cr=1,Gi=2,ea=0,Go=1,Fs=2,E0=3,w0=4,Ef=5,po=100,h1=101,f1=102,d1=103,p1=104,m1=200,wf=201,g1=202,v1=203,Xh=204,ql=205,x1=206,_1=207,y1=208,M1=209,b1=210,S1=211,E1=212,w1=213,T1=214,Tf=0,Af=1,Rf=2,Wo=3,Cf=4,Pf=5,If=6,Lf=7,T0=0,A1=1,R1=2,za=0,Df=1,Uf=2,Ff=3,Nf=4,C1=5,Bf=6,rc=7;var A0=300,nl=301,il=302,zf=303,kf=304,Tu=306,Xl=1e3,ca=1001,Zl=1002,qr=1003,P1=1004;var Au=1005;var Rs=1006,Of=1007;var So=1008;var pa=1009,R0=1010,C0=1011,sc=1012,Hf=1013,Eo=1014,Ns=1015,Zr=1016,Vf=1017,Gf=1018,rl=1020,P0=35902,I0=1021,L0=1022,xs=1023,D0=1024,U0=1025,Vo=1026,qo=1027,F0=1028,Wf=1029,N0=1030,qf=1031;var Xf=1033,Ru=33776,Cu=33777,Pu=33778,Iu=33779,Zf=35840,Yf=35841,Kf=35842,$f=35843,Jf=36196,Qf=37492,jf=37496,ed=37808,td=37809,nd=37810,id=37811,rd=37812,sd=37813,ad=37814,od=37815,ld=37816,cd=37817,ud=37818,hd=37819,fd=37820,dd=37821,Lu=36492,pd=36494,md=36495,B0=36283,gd=36284,vd=36285,xd=36286;var Qc=2300,Zh=2301,qh=2302,c0=2400,u0=2401,h0=2402;var I1=3200,L1=3201;var z0=0,D1=1,ka="",Zi="srgb",Xo="srgb-linear",jc="linear",vi="srgb";var Ho=7680;var f0=519,U1=512,F1=513,N1=514,k0=515,B1=516,z1=517,k1=518,O1=519,d0=35044,Bs=35048;var O0="300 es",ua=2e3,eu=2001,Na=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Vr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fp=Math.PI/180,Yh=180/Math.PI;function ac(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vr[i&255]+Vr[i>>8&255]+Vr[i>>16&255]+Vr[i>>24&255]+"-"+Vr[e&255]+Vr[e>>8&255]+"-"+Vr[e>>16&15|64]+Vr[e>>24&255]+"-"+Vr[t&63|128]+Vr[t>>8&255]+"-"+Vr[t>>16&255]+Vr[t>>24&255]+Vr[n&255]+Vr[n>>8&255]+Vr[n>>16&255]+Vr[n>>24&255]).toLowerCase()}function ei(i,e,t){return Math.max(e,Math.min(t,i))}function l_(i,e){return(i%e+e)%e}function Np(i,e,t){return(1-t)*i+t*e}function Gc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ei(this.x,e.x,t.x),this.y=ei(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ei(this.x,e,t),this.y=ei(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class i{constructor(e,t,n,r,s,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c)}set(e,t,n,r,s,a,o,u,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],p=n[4],g=n[7],_=n[2],x=n[5],v=n[8],A=r[0],E=r[3],y=r[6],W=r[1],B=r[4],L=r[7],ee=r[2],X=r[5],j=r[8];return s[0]=a*A+o*W+u*ee,s[3]=a*E+o*B+u*X,s[6]=a*y+o*L+u*j,s[1]=c*A+p*W+g*ee,s[4]=c*E+p*B+g*X,s[7]=c*y+p*L+g*j,s[2]=_*A+x*W+v*ee,s[5]=_*E+x*B+v*X,s[8]=_*y+x*L+v*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8];return t*a*p-t*o*c-n*s*p+n*o*u+r*s*c-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=p*a-o*c,_=o*u-p*s,x=c*s-a*u,v=t*g+n*_+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=g*A,e[1]=(r*c-p*n)*A,e[2]=(o*n-r*a)*A,e[3]=_*A,e[4]=(p*t-r*u)*A,e[5]=(r*s-o*t)*A,e[6]=x*A,e[7]=(n*u-c*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-r*c,r*u,-r*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bp.makeScale(e,t)),this}rotate(e){return this.premultiply(Bp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bp=new kn;function H0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H1(){let i=Yl("canvas");return i.style.display="block",i}var Pg={};function sl(i){i in Pg||(Pg[i]=!0,console.warn(i))}function V1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function G1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ig=new kn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lg=new kn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let i={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vi&&(r.r=Fa(r.r),r.g=Fa(r.g),r.b=Fa(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vi&&(r.r=Gl(r.r),r.g=Gl(r.g),r.b=Gl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ka?jc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xo]:{primaries:e,whitePoint:n,transfer:jc,toXYZ:Ig,fromXYZ:Lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zi},outputColorSpaceConfig:{drawingBufferColorSpace:Zi}},[Zi]:{primaries:e,whitePoint:n,transfer:vi,toXYZ:Ig,fromXYZ:Lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zi}}}),i}var oi=c_();function Fa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pl,Kh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pl===void 0&&(Pl=Yl("canvas")),Pl.width=e.width,Pl.height=e.height;let n=Pl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fa(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fa(t[n]/255)*255):t[n]=Fa(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,tu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=ac(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zp(r[a].image)):s.push(zp(r[a]))}else s=zp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h_=0,gr=class i extends Na{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ca,r=ca,s=Rs,a=So,o=xs,u=pa,c=i.DEFAULT_ANISOTROPY,p=ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ac(),this.name="",this.source=new tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case ca:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case ca:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null;gr.DEFAULT_MAPPING=A0;gr.DEFAULT_ANISOTROPY=1;var ii=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,c=u[0],p=u[4],g=u[8],_=u[1],x=u[5],v=u[9],A=u[2],E=u[6],y=u[10];if(Math.abs(p-_)<.01&&Math.abs(g-A)<.01&&Math.abs(v-E)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+A)<.1&&Math.abs(v+E)<.1&&Math.abs(c+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,L=(x+1)/2,ee=(y+1)/2,X=(p+_)/4,j=(g+A)/4,te=(v+E)/4;return B>L&&B>ee?B<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(B),r=X/n,s=j/n):L>ee?L<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(L),n=X/r,s=te/r):ee<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(ee),n=j/s,r=te/s),this.set(n,r,s,t),this}let W=Math.sqrt((E-v)*(E-v)+(g-A)*(g-A)+(_-p)*(_-p));return Math.abs(W)<.001&&(W=1),this.x=(E-v)/W,this.y=(g-A)/W,this.z=(_-p)/W,this.w=Math.acos((c+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ei(this.x,e.x,t.x),this.y=ei(this.y,e.y,t.y),this.z=ei(this.z,e.z,t.z),this.w=ei(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ei(this.x,e,t),this.y=ei(this.y,e,t),this.z=ei(this.z,e,t),this.w=ei(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends Na{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new gr(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new tu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class extends $h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nu=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qr,this.minFilter=qr,this.wrapR=ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qr,this.minFilter=qr,this.wrapR=ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let u=n[r+0],c=n[r+1],p=n[r+2],g=n[r+3],_=s[a+0],x=s[a+1],v=s[a+2],A=s[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=x,e[t+2]=v,e[t+3]=A;return}if(g!==A||u!==_||c!==x||p!==v){let E=1-o,y=u*_+c*x+p*v+g*A,W=y>=0?1:-1,B=1-y*y;if(B>Number.EPSILON){let ee=Math.sqrt(B),X=Math.atan2(ee,y*W);E=Math.sin(E*X)/ee,o=Math.sin(o*X)/ee}let L=o*W;if(u=u*E+_*L,c=c*E+x*L,p=p*E+v*L,g=g*E+A*L,E===1-o){let ee=1/Math.sqrt(u*u+c*c+p*p+g*g);u*=ee,c*=ee,p*=ee,g*=ee}}e[t]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],u=n[r+1],c=n[r+2],p=n[r+3],g=s[a],_=s[a+1],x=s[a+2],v=s[a+3];return e[t]=o*v+p*g+u*x-c*_,e[t+1]=u*v+p*_+c*g-o*x,e[t+2]=c*v+p*x+o*_-u*g,e[t+3]=p*v-o*g-u*_-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),p=o(r/2),g=o(s/2),_=u(n/2),x=u(r/2),v=u(s/2);switch(a){case"XYZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"YXZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"ZXY":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"ZYX":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"YZX":this._x=_*p*g+c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g-_*x*v;break;case"XZY":this._x=_*p*g-c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g+_*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],c=t[2],p=t[6],g=t[10],_=n+o+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-u)*x,this._y=(s-c)*x,this._z=(a-r)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(p-u)/x,this._x=.25*x,this._y=(r+a)/x,this._z=(s+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(s-c)/x,this._x=(r+a)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-r)/x,this._x=(s+c)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ei(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,c=t._z,p=t._w;return this._x=n*p+a*o+r*c-s*u,this._y=r*p+a*u+s*o-n*c,this._z=s*p+a*c+n*u-r*o,this._w=a*p-n*o-r*u-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let u=1-o*o;if(u<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let c=Math.sqrt(u),p=Math.atan2(c,o),g=Math.sin((1-t)*p)/c,_=Math.sin(t*p)/c;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=r*g+this._y*_,this._z=s*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*r-o*n),p=2*(o*t-s*r),g=2*(s*n-a*t);return this.x=t+u*c+a*g-o*p,this.y=n+u*p+o*c-s*g,this.z=r+u*g+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ei(this.x,e.x,t.x),this.y=ei(this.y,e.y,t.y),this.z=ei(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ei(this.x,e,t),this.y=ei(this.y,e,t),this.z=ei(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kp.copy(this).projectOnVector(e),this.sub(kp)}reflect(e){return this.sub(kp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kp=new Z,Dg=new Vi,mo=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ks.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ks.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ks.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ks):Ks.fromBufferAttribute(s,a),Ks.applyMatrix4(e.matrixWorld),this.expandByPoint(Ks);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yh.copy(n.boundingBox)),yh.applyMatrix4(e.matrixWorld),this.union(yh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ks),Ks.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wc),Mh.subVectors(this.max,Wc),Il.subVectors(e.a,Wc),Ll.subVectors(e.b,Wc),Dl.subVectors(e.c,Wc),ao.subVectors(Ll,Il),oo.subVectors(Dl,Ll),Bo.subVectors(Il,Dl);let t=[0,-ao.z,ao.y,0,-oo.z,oo.y,0,-Bo.z,Bo.y,ao.z,0,-ao.x,oo.z,0,-oo.x,Bo.z,0,-Bo.x,-ao.y,ao.x,0,-oo.y,oo.x,0,-Bo.y,Bo.x,0];return!Op(t,Il,Ll,Dl,Mh)||(t=[1,0,0,0,1,0,0,0,1],!Op(t,Il,Ll,Dl,Mh))?!1:(bh.crossVectors(ao,oo),t=[bh.x,bh.y,bh.z],Op(t,Il,Ll,Dl,Mh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ks).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ks).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pa=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ks=new Z,yh=new mo,Il=new Z,Ll=new Z,Dl=new Z,ao=new Z,oo=new Z,Bo=new Z,Wc=new Z,Mh=new Z,bh=new Z,zo=new Z;function Op(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zo.fromArray(i,s);let o=r.x*Math.abs(zo.x)+r.y*Math.abs(zo.y)+r.z*Math.abs(zo.z),u=e.dot(zo),c=t.dot(zo),p=n.dot(zo);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>o)return!1}return!0}var f_=new mo,qc=new Z,Hp=new Z,go=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qc.subVectors(e,this.center);let t=qc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qc.copy(e.center).add(Hp)),this.expandByPoint(qc.copy(e.center).sub(Hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ia=new Z,Vp=new Z,Sh=new Z,lo=new Z,Gp=new Z,Eh=new Z,Wp=new Z,Zo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ia.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,t),Ia.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vp.copy(e).add(t).multiplyScalar(.5),Sh.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Vp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Sh),o=lo.dot(this.direction),u=-lo.dot(Sh),c=lo.lengthSq(),p=Math.abs(1-a*a),g,_,x,v;if(p>0)if(g=a*u-o,_=a*o-u,v=s*p,g>=0)if(_>=-v)if(_<=v){let A=1/p;g*=A,_*=A,x=g*(g+a*_+2*o)+_*(a*g+_+2*u)+c}else _=s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _=-s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _<=-v?(g=Math.max(0,-(-a*s+o)),_=g>0?-s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c):_<=v?(g=0,_=Math.min(Math.max(-s,-u),s),x=_*(_+2*u)+c):(g=Math.max(0,-(a*s+o)),_=g>0?s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c);else _=a>0?-s:s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Vp).addScaledVector(Sh,_),x}intersectSphere(e,t){Ia.subVectors(e.center,this.origin);let n=Ia.dot(this.direction),r=Ia.dot(Ia)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,u,c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,r=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,r=(e.min.x-_.x)*c),p>=0?(s=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(s=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,t,n,r,s){Gp.subVectors(t,e),Eh.subVectors(n,e),Wp.crossVectors(Gp,Eh);let a=this.direction.dot(Wp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;lo.subVectors(this.origin,e);let u=o*this.direction.dot(Eh.crossVectors(lo,Eh));if(u<0)return null;let c=o*this.direction.dot(Gp.cross(lo));if(c<0||u+c>a)return null;let p=-o*lo.dot(Wp);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class i{constructor(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E)}set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=p,y[10]=g,y[14]=_,y[3]=x,y[7]=v,y[11]=A,y[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ul.setFromMatrixColumn(e,0).length(),s=1/Ul.setFromMatrixColumn(e,1).length(),a=1/Ul.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),c=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=-u*g,t[8]=c,t[1]=x+v*c,t[5]=_-A*c,t[9]=-o*u,t[2]=A-_*c,t[6]=v+x*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*p,x=u*g,v=c*p,A=c*g;t[0]=_+A*o,t[4]=v*o-x,t[8]=a*c,t[1]=a*g,t[5]=a*p,t[9]=-o,t[2]=x*o-v,t[6]=A+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*p,x=u*g,v=c*p,A=c*g;t[0]=_-A*o,t[4]=-a*g,t[8]=v+x*o,t[1]=x+v*o,t[5]=a*p,t[9]=A-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=v*c-x,t[8]=_*c+A,t[1]=u*g,t[5]=A*c+_,t[9]=x*c-v,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,x=a*c,v=o*u,A=o*c;t[0]=u*p,t[4]=A-_*g,t[8]=v*g+x,t[1]=g,t[5]=a*p,t[9]=-o*p,t[2]=-c*p,t[6]=x*g+v,t[10]=_-A*g}else if(e.order==="XZY"){let _=a*u,x=a*c,v=o*u,A=o*c;t[0]=u*p,t[4]=-g,t[8]=c*p,t[1]=_*g+A,t[5]=a*p,t[9]=x*g-v,t[2]=v*g-x,t[6]=o*p,t[10]=A*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d_,e,p_)}lookAt(e,t,n){let r=this.elements;return Ts.subVectors(e,t),Ts.lengthSq()===0&&(Ts.z=1),Ts.normalize(),co.crossVectors(n,Ts),co.lengthSq()===0&&(Math.abs(n.z)===1?Ts.x+=1e-4:Ts.z+=1e-4,Ts.normalize(),co.crossVectors(n,Ts)),co.normalize(),wh.crossVectors(Ts,co),r[0]=co.x,r[4]=wh.x,r[8]=Ts.x,r[1]=co.y,r[5]=wh.y,r[9]=Ts.y,r[2]=co.z,r[6]=wh.z,r[10]=Ts.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],p=n[1],g=n[5],_=n[9],x=n[13],v=n[2],A=n[6],E=n[10],y=n[14],W=n[3],B=n[7],L=n[11],ee=n[15],X=r[0],j=r[4],te=r[8],N=r[12],U=r[1],Q=r[5],G=r[9],de=r[13],xe=r[2],ze=r[6],ve=r[10],et=r[14],fe=r[3],St=r[7],ht=r[11],At=r[15];return s[0]=a*X+o*U+u*xe+c*fe,s[4]=a*j+o*Q+u*ze+c*St,s[8]=a*te+o*G+u*ve+c*ht,s[12]=a*N+o*de+u*et+c*At,s[1]=p*X+g*U+_*xe+x*fe,s[5]=p*j+g*Q+_*ze+x*St,s[9]=p*te+g*G+_*ve+x*ht,s[13]=p*N+g*de+_*et+x*At,s[2]=v*X+A*U+E*xe+y*fe,s[6]=v*j+A*Q+E*ze+y*St,s[10]=v*te+A*G+E*ve+y*ht,s[14]=v*N+A*de+E*et+y*At,s[3]=W*X+B*U+L*xe+ee*fe,s[7]=W*j+B*Q+L*ze+ee*St,s[11]=W*te+B*G+L*ve+ee*ht,s[15]=W*N+B*de+L*et+ee*At,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],c=e[13],p=e[2],g=e[6],_=e[10],x=e[14],v=e[3],A=e[7],E=e[11],y=e[15];return v*(+s*u*g-r*c*g-s*o*_+n*c*_+r*o*x-n*u*x)+A*(+t*u*x-t*c*_+s*a*_-r*a*x+r*c*p-s*u*p)+E*(+t*c*g-t*o*x-s*a*g+n*a*x+s*o*p-n*c*p)+y*(-r*o*p-t*u*g+t*o*_+r*a*g-n*a*_+n*u*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=e[9],_=e[10],x=e[11],v=e[12],A=e[13],E=e[14],y=e[15],W=g*E*c-A*_*c+A*u*x-o*E*x-g*u*y+o*_*y,B=v*_*c-p*E*c-v*u*x+a*E*x+p*u*y-a*_*y,L=p*A*c-v*g*c+v*o*x-a*A*x-p*o*y+a*g*y,ee=v*g*u-p*A*u-v*o*_+a*A*_+p*o*E-a*g*E,X=t*W+n*B+r*L+s*ee;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/X;return e[0]=W*j,e[1]=(A*_*s-g*E*s-A*r*x+n*E*x+g*r*y-n*_*y)*j,e[2]=(o*E*s-A*u*s+A*r*c-n*E*c-o*r*y+n*u*y)*j,e[3]=(g*u*s-o*_*s-g*r*c+n*_*c+o*r*x-n*u*x)*j,e[4]=B*j,e[5]=(p*E*s-v*_*s+v*r*x-t*E*x-p*r*y+t*_*y)*j,e[6]=(v*u*s-a*E*s-v*r*c+t*E*c+a*r*y-t*u*y)*j,e[7]=(a*_*s-p*u*s+p*r*c-t*_*c-a*r*x+t*u*x)*j,e[8]=L*j,e[9]=(v*g*s-p*A*s-v*n*x+t*A*x+p*n*y-t*g*y)*j,e[10]=(a*A*s-v*o*s+v*n*c-t*A*c-a*n*y+t*o*y)*j,e[11]=(p*o*s-a*g*s-p*n*c+t*g*c+a*n*x-t*o*x)*j,e[12]=ee*j,e[13]=(p*A*r-v*g*r+v*n*_-t*A*_-p*n*E+t*g*E)*j,e[14]=(v*o*r-a*A*r-v*n*u+t*A*u+a*n*E-t*o*E)*j,e[15]=(a*g*r-p*o*r+p*n*u-t*g*u-a*n*_+t*o*_)*j,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,c=s*a,p=s*o;return this.set(c*a+n,c*o-r*u,c*u+r*o,0,c*o+r*u,p*o+n,p*u-r*a,0,c*u-r*o,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,c=s+s,p=a+a,g=o+o,_=s*c,x=s*p,v=s*g,A=a*p,E=a*g,y=o*g,W=u*c,B=u*p,L=u*g,ee=n.x,X=n.y,j=n.z;return r[0]=(1-(A+y))*ee,r[1]=(x+L)*ee,r[2]=(v-B)*ee,r[3]=0,r[4]=(x-L)*X,r[5]=(1-(_+y))*X,r[6]=(E+W)*X,r[7]=0,r[8]=(v+B)*j,r[9]=(E-W)*j,r[10]=(1-(_+A))*j,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ul.set(r[0],r[1],r[2]).length(),a=Ul.set(r[4],r[5],r[6]).length(),o=Ul.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$s.copy(this);let c=1/s,p=1/a,g=1/o;return $s.elements[0]*=c,$s.elements[1]*=c,$s.elements[2]*=c,$s.elements[4]*=p,$s.elements[5]*=p,$s.elements[6]*=p,$s.elements[8]*=g,$s.elements[9]*=g,$s.elements[10]*=g,t.setFromRotationMatrix($s),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ua){let u=this.elements,c=2*s/(t-e),p=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),x,v;if(o===ua)x=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===eu)x=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ua){let u=this.elements,c=1/(t-e),p=1/(n-r),g=1/(a-s),_=(t+e)*c,x=(n+r)*p,v,A;if(o===ua)v=(a+s)*g,A=-2*g;else if(o===eu)v=s*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-x,u[2]=0,u[6]=0,u[10]=A,u[14]=-v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ul=new Z,$s=new Mi,d_=new Z(0,0,0),p_=new Z(1,1,1),co=new Z,wh=new Z,Ts=new Z,Ug=new Mi,Fg=new Vi,rs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],c=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(ei(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ei(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(ei(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-ei(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ei(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ei(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ug.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ug,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fg.setFromEuler(this),this.setFromQuaternion(Fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Kl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m_=0,Ng=new Z,Fl=new Vi,La=new Mi,Th=new Z,Xc=new Z,g_=new Z,v_=new Vi,Bg=new Z(1,0,0),zg=new Z(0,1,0),kg=new Z(0,0,1),Og={type:"added"},x_={type:"removed"},Nl={type:"childadded",child:null},qp={type:"childremoved",child:null},Pr=class i extends Na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=ac(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new rs,n=new Vi,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mi},normalMatrix:{value:new kn}}),this.matrix=new Mi,this.matrixWorld=new Mi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fl.setFromAxisAngle(e,t),this.quaternion.multiply(Fl),this}rotateOnWorldAxis(e,t){return Fl.setFromAxisAngle(e,t),this.quaternion.premultiply(Fl),this}rotateX(e){return this.rotateOnAxis(Bg,e)}rotateY(e){return this.rotateOnAxis(zg,e)}rotateZ(e){return this.rotateOnAxis(kg,e)}translateOnAxis(e,t){return Ng.copy(e).applyQuaternion(this.quaternion),this.position.add(Ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bg,e)}translateY(e){return this.translateOnAxis(zg,e)}translateZ(e){return this.translateOnAxis(kg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(La.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Th.copy(e):Th.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?La.lookAt(Xc,Th,this.up):La.lookAt(Th,Xc,this.up),this.quaternion.setFromRotationMatrix(La),r&&(La.extractRotation(r.matrixWorld),Fl.setFromRotationMatrix(La),this.quaternion.premultiply(Fl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Og),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),qp.child=e,this.dispatchEvent(qp),qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),La.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),La.multiply(e.parent.matrixWorld)),e.applyMatrix4(La),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Og),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xc,e,g_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xc,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){let g=u[c];s(e.shapes,g)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),p=a(e.images),g=a(e.shapes),_=a(e.skeletons),x=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let u=[];for(let c in o){let p=o[c];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pr.DEFAULT_UP=new Z(0,1,0);Pr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Js=new Z,Da=new Z,Xp=new Z,Ua=new Z,Bl=new Z,zl=new Z,Hg=new Z,Zp=new Z,Yp=new Z,Kp=new Z,$p=new ii,Jp=new ii,Qp=new ii,fo=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Js.subVectors(e,t),r.cross(Js);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Js.subVectors(r,t),Da.subVectors(n,t),Xp.subVectors(e,t);let a=Js.dot(Js),o=Js.dot(Da),u=Js.dot(Xp),c=Da.dot(Da),p=Da.dot(Xp),g=a*c-o*o;if(g===0)return s.set(0,0,0),null;let _=1/g,x=(c*u-o*p)*_,v=(a*p-o*u)*_;return s.set(1-x-v,v,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ua)===null?!1:Ua.x>=0&&Ua.y>=0&&Ua.x+Ua.y<=1}static getInterpolation(e,t,n,r,s,a,o,u){return this.getBarycoord(e,t,n,r,Ua)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Ua.x),u.addScaledVector(a,Ua.y),u.addScaledVector(o,Ua.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return $p.setScalar(0),Jp.setScalar(0),Qp.setScalar(0),$p.fromBufferAttribute(e,t),Jp.fromBufferAttribute(e,n),Qp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($p,s.x),a.addScaledVector(Jp,s.y),a.addScaledVector(Qp,s.z),a}static isFrontFacing(e,t,n,r){return Js.subVectors(n,t),Da.subVectors(e,t),Js.cross(Da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Js.subVectors(this.c,this.b),Da.subVectors(this.a,this.b),Js.cross(Da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Bl.subVectors(r,n),zl.subVectors(s,n),Zp.subVectors(e,n);let u=Bl.dot(Zp),c=zl.dot(Zp);if(u<=0&&c<=0)return t.copy(n);Yp.subVectors(e,r);let p=Bl.dot(Yp),g=zl.dot(Yp);if(p>=0&&g<=p)return t.copy(r);let _=u*g-p*c;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Bl,a);Kp.subVectors(e,s);let x=Bl.dot(Kp),v=zl.dot(Kp);if(v>=0&&x<=v)return t.copy(s);let A=x*c-u*v;if(A<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(zl,o);let E=p*v-x*g;if(E<=0&&g-p>=0&&x-v>=0)return Hg.subVectors(s,r),o=(g-p)/(g-p+(x-v)),t.copy(r).addScaledVector(Hg,o);let y=1/(E+A+_);return a=A*y,o=_*y,t.copy(n).addScaledVector(Bl,a).addScaledVector(zl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},uo={h:0,s:0,l:0},Ah={h:0,s:0,l:0};function jp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var fn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=oi.workingColorSpace){if(e=l_(e,1),t=ei(t,0,1),n=ei(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=jp(a,s,e+1/3),this.g=jp(a,s,e),this.b=jp(a,s,e-1/3)}return oi.toWorkingColorSpace(this,r),this}setStyle(e,t=Zi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zi){let n=q1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}copyLinearToSRGB(e){return this.r=Gl(e.r),this.g=Gl(e.g),this.b=Gl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zi){return oi.fromWorkingColorSpace(Gr.copy(this),e),Math.round(ei(Gr.r*255,0,255))*65536+Math.round(ei(Gr.g*255,0,255))*256+Math.round(ei(Gr.b*255,0,255))}getHexString(e=Zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.fromWorkingColorSpace(Gr.copy(this),t);let n=Gr.r,r=Gr.g,s=Gr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),u,c,p=(o+a)/2;if(o===a)u=0,c=0;else{let g=a-o;switch(c=p<=.5?g/(a+o):g/(2-a-o),a){case n:u=(r-s)/g+(r<s?6:0);break;case r:u=(s-n)/g+2;break;case s:u=(n-r)/g+4;break}u/=6}return e.h=u,e.s=c,e.l=p,e}getRGB(e,t=oi.workingColorSpace){return oi.fromWorkingColorSpace(Gr.copy(this),t),e.r=Gr.r,e.g=Gr.g,e.b=Gr.b,e}getStyle(e=Zi){oi.fromWorkingColorSpace(Gr.copy(this),e);let t=Gr.r,n=Gr.g,r=Gr.b;return e!==Zi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(uo),this.setHSL(uo.h+e,uo.s+t,uo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uo),e.getHSL(Ah);let n=Np(uo.h,Ah.h,t),r=Np(uo.s,Ah.s,t),s=Np(uo.l,Ah.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gr=new fn;fn.NAMES=q1;var __=0,ha=class extends Na{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ac(),this.name="",this.type="Material",this.blending=Go,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=ql,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fn(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(n.blending=this.blending),this.side!==Qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xh&&(n.blendSrc=this.blendSrc),this.blendDst!==ql&&(n.blendDst=this.blendDst),this.blendEquation!==po&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ho&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ho&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ho&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let u=s[o];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xr=class extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=T0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var or=new Z,Rh=new lt,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=Ns,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rh.fromBufferAttribute(this,t),Rh.applyMatrix3(e),this.setXY(t,Rh.x,Rh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix4(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyNormalMatrix(e),this.setXYZ(t,or.x,or.y,or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.transformDirection(e),this.setXYZ(t,or.x,or.y,or.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gc(t,this.array)),t}setX(e,t){return this.normalized&&(t=vs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gc(t,this.array)),t}setY(e,t){return this.normalized&&(t=vs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gc(t,this.array)),t}setW(e,t){return this.normalized&&(t=vs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vs(t,this.array),n=vs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vs(t,this.array),n=vs(n,this.array),r=vs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=vs(t,this.array),n=vs(n,this.array),r=vs(r,this.array),s=vs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d0&&(e.usage=this.usage),e}};var iu=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ru=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var li=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},y_=0,Ds=new Mi,e0=new Pr,kl=new Z,As=new mo,Zc=new mo,Cr=new Z,hi=class i extends Na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ac(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?ru:iu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ds.makeRotationFromQuaternion(e),this.applyMatrix4(Ds),this}rotateX(e){return Ds.makeRotationX(e),this.applyMatrix4(Ds),this}rotateY(e){return Ds.makeRotationY(e),this.applyMatrix4(Ds),this}rotateZ(e){return Ds.makeRotationZ(e),this.applyMatrix4(Ds),this}translate(e,t,n){return Ds.makeTranslation(e,t,n),this.applyMatrix4(Ds),this}scale(e,t,n){return Ds.makeScale(e,t,n),this.applyMatrix4(Ds),this}lookAt(e){return e0.lookAt(e),e0.updateMatrix(),this.applyMatrix4(e0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kl).negate(),this.translate(kl.x,kl.y,kl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];As.setFromBufferAttribute(s),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,As.min),this.boundingBox.expandByPoint(Cr),Cr.addVectors(this.boundingBox.max,As.max),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint(As.min),this.boundingBox.expandByPoint(As.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(As.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Zc.setFromBufferAttribute(o),this.morphTargetsRelative?(Cr.addVectors(As.min,Zc.min),As.expandByPoint(Cr),Cr.addVectors(As.max,Zc.max),As.expandByPoint(Cr)):(As.expandByPoint(Zc.min),As.expandByPoint(Zc.max))}As.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Cr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Cr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],u=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)Cr.fromBufferAttribute(o,c),u&&(kl.fromBufferAttribute(e,c),Cr.add(kl)),r=Math.max(r,n.distanceToSquared(Cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let te=0;te<n.count;te++)o[te]=new Z,u[te]=new Z;let c=new Z,p=new Z,g=new Z,_=new lt,x=new lt,v=new lt,A=new Z,E=new Z;function y(te,N,U){c.fromBufferAttribute(n,te),p.fromBufferAttribute(n,N),g.fromBufferAttribute(n,U),_.fromBufferAttribute(s,te),x.fromBufferAttribute(s,N),v.fromBufferAttribute(s,U),p.sub(c),g.sub(c),x.sub(_),v.sub(_);let Q=1/(x.x*v.y-v.x*x.y);isFinite(Q)&&(A.copy(p).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(Q),E.copy(g).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(Q),o[te].add(A),o[N].add(A),o[U].add(A),u[te].add(E),u[N].add(E),u[U].add(E))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let te=0,N=W.length;te<N;++te){let U=W[te],Q=U.start,G=U.count;for(let de=Q,xe=Q+G;de<xe;de+=3)y(e.getX(de+0),e.getX(de+1),e.getX(de+2))}let B=new Z,L=new Z,ee=new Z,X=new Z;function j(te){ee.fromBufferAttribute(r,te),X.copy(ee);let N=o[te];B.copy(N),B.sub(ee.multiplyScalar(ee.dot(N))).normalize(),L.crossVectors(X,N);let Q=L.dot(u[te])<0?-1:1;a.setXYZW(te,B.x,B.y,B.z,Q)}for(let te=0,N=W.length;te<N;++te){let U=W[te],Q=U.start,G=U.count;for(let de=Q,xe=Q+G;de<xe;de+=3)j(e.getX(de+0)),j(e.getX(de+1)),j(e.getX(de+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,x=n.count;_<x;_++)n.setXYZ(_,0,0,0);let r=new Z,s=new Z,a=new Z,o=new Z,u=new Z,c=new Z,p=new Z,g=new Z;if(e)for(let _=0,x=e.count;_<x;_+=3){let v=e.getX(_+0),A=e.getX(_+1),E=e.getX(_+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,E),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,A),c.fromBufferAttribute(n,E),o.add(p),u.add(p),c.add(p),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(E,c.x,c.y,c.z)}else for(let _=0,x=t.count;_<x;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cr.fromBufferAttribute(e,t),Cr.normalize(),e.setXYZ(t,Cr.x,Cr.y,Cr.z)}toNonIndexed(){function e(o,u){let c=o.array,p=o.itemSize,g=o.normalized,_=new c.constructor(u.length*p),x=0,v=0;for(let A=0,E=u.length;A<E;A++){o.isInterleavedBufferAttribute?x=u[A]*o.data.stride+o.offset:x=u[A]*p;for(let y=0;y<p;y++)_[v++]=c[x++]}return new tn(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let u=r[o],c=e(u,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let u=[],c=s[o];for(let p=0,g=c.length;p<g;p++){let _=c[p],x=e(_,n);u.push(x)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],p=[];for(let g=0,_=c.length;g<_;g++){let x=c[g];p.push(x.toJSON(e.data))}p.length>0&&(r[u]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],g=s[c];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vg=new Mi,ko=new Zo,Ch=new go,Gg=new Z,Ph=new Z,Ih=new Z,Lh=new Z,t0=new Z,Dh=new Z,Wg=new Z,Uh=new Z,On=class extends Pr{constructor(e=new hi,t=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Dh.set(0,0,0);for(let u=0,c=s.length;u<c;u++){let p=o[u],g=s[u];p!==0&&(t0.fromBufferAttribute(g,e),a?Dh.addScaledVector(t0,p):Dh.addScaledVector(t0.sub(t),p))}t.add(Dh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ch.copy(n.boundingSphere),Ch.applyMatrix4(s),ko.copy(e.ray).recast(e.near),!(Ch.containsPoint(ko.origin)===!1&&(ko.intersectSphere(Ch,Gg)===null||ko.origin.distanceToSquared(Gg)>(e.far-e.near)**2))&&(Vg.copy(s).invert(),ko.copy(e.ray).applyMatrix4(Vg),!(n.boundingBox!==null&&ko.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,_=s.groups,x=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],W=Math.max(E.start,x.start),B=Math.min(o.count,Math.min(E.start+E.count,x.start+x.count));for(let L=W,ee=B;L<ee;L+=3){let X=o.getX(L),j=o.getX(L+1),te=o.getX(L+2);r=Fh(this,y,e,n,c,p,g,X,j,te),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(o.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let W=o.getX(E),B=o.getX(E+1),L=o.getX(E+2);r=Fh(this,a,e,n,c,p,g,W,B,L),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],W=Math.max(E.start,x.start),B=Math.min(u.count,Math.min(E.start+E.count,x.start+x.count));for(let L=W,ee=B;L<ee;L+=3){let X=L,j=L+1,te=L+2;r=Fh(this,y,e,n,c,p,g,X,j,te),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(u.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let W=E,B=E+1,L=E+2;r=Fh(this,a,e,n,c,p,g,W,B,L),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}}};function M_(i,e,t,n,r,s,a,o){let u;if(e.side===cr?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,e.side===Qs,o),u===null)return null;Uh.copy(o),Uh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uh);return c<t.near||c>t.far?null:{distance:c,point:Uh.clone(),object:i}}function Fh(i,e,t,n,r,s,a,o,u,c){i.getVertexPosition(o,Ph),i.getVertexPosition(u,Ih),i.getVertexPosition(c,Lh);let p=M_(i,e,t,n,Ph,Ih,Lh,Wg);if(p){let g=new Z;fo.getBarycoord(Wg,Ph,Ih,Lh,g),r&&(p.uv=fo.getInterpolatedAttribute(r,o,u,c,g,new lt)),s&&(p.uv1=fo.getInterpolatedAttribute(s,o,u,c,g,new lt)),a&&(p.normal=fo.getInterpolatedAttribute(a,o,u,c,g,new Z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new Z,materialIndex:0};fo.getNormal(Ph,Ih,Lh,_.normal),p.face=_,p.barycoord=g}return p}var fa=class i extends hi{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],c=[],p=[],g=[],_=0,x=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(p,3)),this.setAttribute("uv",new li(g,2));function v(A,E,y,W,B,L,ee,X,j,te,N){let U=L/j,Q=ee/te,G=L/2,de=ee/2,xe=X/2,ze=j+1,ve=te+1,et=0,fe=0,St=new Z;for(let ht=0;ht<ve;ht++){let At=ht*Q-de;for(let Zt=0;Zt<ze;Zt++){let Cn=Zt*U-G;St[A]=Cn*W,St[E]=At*B,St[y]=xe,c.push(St.x,St.y,St.z),St[A]=0,St[E]=0,St[y]=X>0?1:-1,p.push(St.x,St.y,St.z),g.push(Zt/j),g.push(1-ht/te),et+=1}}for(let ht=0;ht<te;ht++)for(let At=0;At<j;At++){let Zt=_+At+ze*ht,Cn=_+At+ze*(ht+1),Be=_+(At+1)+ze*(ht+1),ke=_+(At+1)+ze*ht;u.push(Zt,Cn,ke),u.push(Cn,Be,ke),fe+=6}o.addGroup(x,fe,N),x+=fe,_+=et}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function al(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Yr(i){let e={};for(let t=0;t<i.length;t++){let n=al(i[t]);for(let r in n)e[r]=n[r]}return e}function b_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function V0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:oi.workingColorSpace}var Oa={clone:al,merge:Yr},S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=E_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=al(e.uniforms),this.uniformsGroups=b_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},su=class extends Pr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mi,this.projectionMatrix=new Mi,this.projectionMatrixInverse=new Mi,this.coordinateSystem=ua}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ho=new Z,qg=new lt,Xg=new lt,Ur=class extends su{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(Fp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ho.x,ho.y).multiplyScalar(-e/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-e/ho.z)}getViewSize(e,t){return this.getViewBounds(e,qg,Xg),t.subVectors(Xg,qg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/c,r*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=-90,Hl=1,Qh=class extends Pr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ur(Ol,Hl,e,t);r.layers=this.layers,this.add(r);let s=new Ur(Ol,Hl,e,t);s.layers=this.layers,this.add(s);let a=new Ur(Ol,Hl,e,t);a.layers=this.layers,this.add(a);let o=new Ur(Ol,Hl,e,t);o.layers=this.layers,this.add(o);let u=new Ur(Ol,Hl,e,t);u.layers=this.layers,this.add(u);let c=new Ur(Ol,Hl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,u]=t;for(let c of t)this.remove(c);if(e===ua)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===eu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,u,c,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(g,_,x),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},au=class extends gr{constructor(e,t,n,r,s,a,o,u,c,p){e=e!==void 0?e:[],t=t!==void 0?t:nl,super(e,t,n,r,s,a,o,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jh=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new au(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fa(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:al(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cr,blending:ea});s.uniforms.tEquirect.value=t;let a=new On(r,s),o=t.minFilter;return t.minFilter===So&&(t.minFilter=Rs),new Qh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Yo=class extends Pr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $l=class extends gr{constructor(e=null,t=1,n=1,r,s,a,o,u,c=qr,p=qr,g,_){super(null,a,o,u,c,p,r,s,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var n0=new Z,w_=new Z,T_=new kn,Wr=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=n0.subVectors(n,t).cross(w_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(n0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T_.getNormalMatrix(e),r=this.coplanarPoint(n0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oo=new go,Nh=new Z,Jl=class{constructor(e=new Wr,t=new Wr,n=new Wr,r=new Wr,s=new Wr,a=new Wr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ua){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],u=r[3],c=r[4],p=r[5],g=r[6],_=r[7],x=r[8],v=r[9],A=r[10],E=r[11],y=r[12],W=r[13],B=r[14],L=r[15];if(n[0].setComponents(u-s,_-c,E-x,L-y).normalize(),n[1].setComponents(u+s,_+c,E+x,L+y).normalize(),n[2].setComponents(u+a,_+p,E+v,L+W).normalize(),n[3].setComponents(u-a,_-p,E-v,L-W).normalize(),n[4].setComponents(u-o,_-g,E-A,L-B).normalize(),t===ua)n[5].setComponents(u+o,_+g,E+A,L+B).normalize();else if(t===eu)n[5].setComponents(o,g,A,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oo)}intersectsSprite(e){return Oo.center.set(0,0,0),Oo.radius=.7071067811865476,Oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Nh.x=r.normal.x>0?e.max.x:e.min.x,Nh.y=r.normal.y>0?e.max.y:e.min.y,Nh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ql=class extends ha{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ef=new Z,tf=new Z,Zg=new Mi,Yc=new Zo,Bh=new go,i0=new Z,Yg=new Z,nf=class extends Pr{constructor(e=new hi,t=new Ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ef.fromBufferAttribute(t,r-1),tf.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ef.distanceTo(tf);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(r),Bh.radius+=s,e.ray.intersectsSphere(Bh)===!1)return;Zg.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(Zg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let x=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=c){let y=p.getX(A),W=p.getX(A+1),B=zh(this,e,Yc,u,y,W);B&&t.push(B)}if(this.isLineLoop){let A=p.getX(v-1),E=p.getX(x),y=zh(this,e,Yc,u,A,E);y&&t.push(y)}}else{let x=Math.max(0,a.start),v=Math.min(_.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=c){let y=zh(this,e,Yc,u,A,A+1);y&&t.push(y)}if(this.isLineLoop){let A=zh(this,e,Yc,u,v-1,x);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function zh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(ef.fromBufferAttribute(a,r),tf.fromBufferAttribute(a,s),t.distanceSqToSegment(ef,tf,i0,Yg)>n)return;i0.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(i0);if(!(u<e.near||u>e.far))return{distance:u,point:Yg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Kg=new Z,$g=new Z,js=class extends nf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Kg.fromBufferAttribute(t,r),$g.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Kg.distanceTo($g);e.setAttribute("lineDistance",new li(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rf=class extends ha{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jg=new Mi,p0=new Zo,kh=new go,Oh=new Z,vo=class extends Pr{constructor(e=new hi,t=new rf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kh.copy(n.boundingSphere),kh.applyMatrix4(r),kh.radius+=s,e.ray.intersectsSphere(kh)===!1)return;Jg.copy(r).invert(),p0.copy(e.ray).applyMatrix4(Jg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,g=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let v=_,A=x;v<A;v++){let E=c.getX(v);Oh.fromBufferAttribute(g,E),Qg(Oh,E,u,r,e,t,this)}}else{let _=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=_,A=x;v<A;v++)Oh.fromBufferAttribute(g,v),Qg(Oh,v,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qg(i,e,t,n,r,s,a){let o=p0.distanceSqToPoint(i);if(o<t){let u=new Z;p0.closestPointToPoint(i,u),u.applyMatrix4(n);let c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ss=class extends Pr{constructor(){super(),this.isGroup=!0,this.type="Group"}},ou=class extends gr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Rs,this.magFilter=s!==void 0?s:Rs,this.generateMipmaps=!1;let p=this;function g(){p.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var lu=class extends gr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends gr{constructor(e,t,n,r,s,a,o,u,c,p=Vo){if(p!==Vo&&p!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Vo&&(n=Eo),n===void 0&&p===qo&&(n=rl),super(null,r,s,a,o,u,p,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:qr,this.minFilter=u!==void 0?u:qr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,u=s-1,c;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let p=n[r],_=n[r+1]-p,x=(a-p)/_;return(r+x)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new lt:new Z);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Z,r=[],s=[],a=[],o=new Z,u=new Mi;for(let x=0;x<=e;x++){let v=x/e;r[x]=this.getTangentAt(v,new Z)}s[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=c&&(c=p,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let x=1;x<=e;x++){if(s[x]=s[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(r[x-1],r[x]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ei(r[x-1].dot(r[x]),-1,1));s[x].applyMatrix4(u.makeRotationAxis(o,v))}a[x].crossVectors(r[x],s[x])}if(t===!0){let x=Math.acos(ei(s[0].dot(s[e]),-1,1));x/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(x=-x);for(let v=1;v<=e;v++)s[v].applyMatrix4(u.makeRotationAxis(r[v],x*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jl=class extends Cs{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new lt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,x=c-this.aY;u=_*p-x*g+this.aX,c=_*g+x*p+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sf=class extends jl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function G0(){let i=0,e=0,t=0,n=0;function r(s,a,o,u){i=s,e=o,t=-3*s+3*a-2*o-u,n=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,c){r(a,o,c*(o-s),c*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,c,p,g){let _=(a-s)/c-(o-s)/(c+p)+(o-a)/p,x=(o-a)/p-(u-a)/(p+g)+(u-o)/g;_*=p,x*=p,r(a,o,_,x)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Hh=new Z,r0=new G0,s0=new G0,a0=new G0,ec=class extends Cs{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let c,p;this.closed||o>0?c=r[(o-1)%s]:(Hh.subVectors(r[0],r[1]).add(r[0]),c=Hh);let g=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?p=r[(o+2)%s]:(Hh.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(g),x),A=Math.pow(g.distanceToSquared(_),x),E=Math.pow(_.distanceToSquared(p),x);A<1e-4&&(A=1),v<1e-4&&(v=A),E<1e-4&&(E=A),r0.initNonuniformCatmullRom(c.x,g.x,_.x,p.x,v,A,E),s0.initNonuniformCatmullRom(c.y,g.y,_.y,p.y,v,A,E),a0.initNonuniformCatmullRom(c.z,g.z,_.z,p.z,v,A,E)}else this.curveType==="catmullrom"&&(r0.initCatmullRom(c.x,g.x,_.x,p.x,this.tension),s0.initCatmullRom(c.y,g.y,_.y,p.y,this.tension),a0.initCatmullRom(c.z,g.z,_.z,p.z,this.tension));return n.set(r0.calc(u),s0.calc(u),a0.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,u=i*o;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*o+s*i+t}function A_(i,e){let t=1-i;return t*t*e}function R_(i,e){return 2*(1-i)*i*e}function C_(i,e){return i*i*e}function $c(i,e,t,n){return A_(i,e)+R_(i,t)+C_(i,n)}function P_(i,e){let t=1-i;return t*t*t*e}function I_(i,e){let t=1-i;return 3*t*t*i*e}function L_(i,e){return 3*(1-i)*i*i*e}function D_(i,e){return i*i*i*e}function Jc(i,e,t,n,r){return P_(i,e)+I_(i,t)+L_(i,n)+D_(i,r)}var uu=class extends Cs{constructor(e=new lt,t=new lt,n=new lt,r=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Jc(e,r.x,s.x,a.x,o.x),Jc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends Cs{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Jc(e,r.x,s.x,a.x,o.x),Jc(e,r.y,s.y,a.y,o.y),Jc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends Cs{constructor(e=new lt,t=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new lt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new lt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},of=class extends Cs{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends Cs{constructor(e=new lt,t=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set($c(e,r.x,s.x,a.x),$c(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends Cs{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set($c(e,r.x,s.x,a.x),$c(e,r.y,s.y,a.y),$c(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Cs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new lt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],c=r[a],p=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(jg(o,u.x,c.x,p.x,g.x),jg(o,u.y,c.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new lt().fromArray(r))}return this}},lf=Object.freeze({__proto__:null,ArcCurve:sf,CatmullRomCurve3:ec,CubicBezierCurve:uu,CubicBezierCurve3:af,EllipseCurve:jl,LineCurve:hu,LineCurve3:of,QuadraticBezierCurve:fu,QuadraticBezierCurve3:du,SplineCurve:pu}),cf=class extends Cs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let p=u[c];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new lf[r.type]().fromJSON(r))}return this}},Ko=class extends cf{constructor(e){super(),this.type="Path",this.currentPoint=new lt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hu(this.currentPoint.clone(),new lt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new fu(this.currentPoint.clone(),new lt(e,t),new lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new uu(this.currentPoint.clone(),new lt(e,t),new lt(n,r),new lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,u){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,n,r,s,a,o,u),this}absellipse(e,t,n,r,s,a,o,u){let c=new jl(e,t,n,r,s,a,o,u);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var xo=class i extends hi{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],g=[],_=[],x=[],v=0,A=[],E=n/2,y=0;W(),a===!1&&(e>0&&B(!0),t>0&&B(!1)),this.setIndex(p),this.setAttribute("position",new li(g,3)),this.setAttribute("normal",new li(_,3)),this.setAttribute("uv",new li(x,2));function W(){let L=new Z,ee=new Z,X=0,j=(t-e)/n;for(let te=0;te<=s;te++){let N=[],U=te/s,Q=U*(t-e)+e;for(let G=0;G<=r;G++){let de=G/r,xe=de*u+o,ze=Math.sin(xe),ve=Math.cos(xe);ee.x=Q*ze,ee.y=-U*n+E,ee.z=Q*ve,g.push(ee.x,ee.y,ee.z),L.set(ze,j,ve).normalize(),_.push(L.x,L.y,L.z),x.push(de,1-U),N.push(v++)}A.push(N)}for(let te=0;te<r;te++)for(let N=0;N<s;N++){let U=A[N][te],Q=A[N+1][te],G=A[N+1][te+1],de=A[N][te+1];(e>0||N!==0)&&(p.push(U,Q,de),X+=3),(t>0||N!==s-1)&&(p.push(Q,G,de),X+=3)}c.addGroup(y,X,0),y+=X}function B(L){let ee=v,X=new lt,j=new Z,te=0,N=L===!0?e:t,U=L===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,E*U,0),_.push(0,U,0),x.push(.5,.5),v++;let Q=v;for(let G=0;G<=r;G++){let xe=G/r*u+o,ze=Math.cos(xe),ve=Math.sin(xe);j.x=N*ve,j.y=E*U,j.z=N*ze,g.push(j.x,j.y,j.z),_.push(0,U,0),X.x=ze*.5+.5,X.y=ve*.5*U+.5,x.push(X.x,X.y),v++}for(let G=0;G<r;G++){let de=ee+G,xe=Q+G;L===!0?p.push(xe,xe+1,de):p.push(xe+1,xe,de),te+=3}c.addGroup(y,te,L===!0?1:2),y+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _o=class extends Ko{constructor(e){super(e),this.uuid=ac(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ko().fromJSON(r))}return this}},U_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=X1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,u,c,p,g,_,x;if(n&&(s=k_(i,e,s,t)),i.length>80*t){o=c=i[0],u=p=i[1];for(let v=t;v<r;v+=t)g=i[v],_=i[v+1],g<o&&(o=g),_<u&&(u=_),g>c&&(c=g),_>p&&(p=_);x=Math.max(c-o,p-u),x=x!==0?32767/x:0}return mu(s,a,t,o,u,x,0),a}};function X1(i,e,t,n,r){let s,a;if(r===$_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=e1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=e1(s,i[s],i[s+1],a);return a&&_d(a,a.next)&&(vu(a),a=a.next),a}function $o(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_d(t,t.next)||Yi(t.prev,t,t.next)===0)){if(vu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mu(i,e,t,n,r,s,a){if(!i)return;!a&&s&&W_(i,n,r,s);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,s?N_(i,n,r,s):F_(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),vu(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=B_($o(i),e,t),mu(i,e,t,n,r,s,2)):a===2&&z_(i,e,t,n,r,s):mu($o(i),e,t,n,r,s,1);break}}}function F_(i){let e=i.prev,t=i,n=i.next;if(Yi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,u=t.y,c=n.y,p=r<s?r<a?r:a:s<a?s:a,g=o<u?o<c?o:c:u<c?u:c,_=r>s?r>a?r:a:s>a?s:a,x=o>u?o>c?o:c:u>c?u:c,v=n.next;for(;v!==e;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&Vl(r,o,s,u,a,c,v.x,v.y)&&Yi(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function N_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Yi(r,s,a)>=0)return!1;let o=r.x,u=s.x,c=a.x,p=r.y,g=s.y,_=a.y,x=o<u?o<c?o:c:u<c?u:c,v=p<g?p<_?p:_:g<_?g:_,A=o>u?o>c?o:c:u>c?u:c,E=p>g?p>_?p:_:g>_?g:_,y=m0(x,v,e,t,n),W=m0(A,E,e,t,n),B=i.prevZ,L=i.nextZ;for(;B&&B.z>=y&&L&&L.z<=W;){if(B.x>=x&&B.x<=A&&B.y>=v&&B.y<=E&&B!==r&&B!==a&&Vl(o,p,u,g,c,_,B.x,B.y)&&Yi(B.prev,B,B.next)>=0||(B=B.prevZ,L.x>=x&&L.x<=A&&L.y>=v&&L.y<=E&&L!==r&&L!==a&&Vl(o,p,u,g,c,_,L.x,L.y)&&Yi(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;B&&B.z>=y;){if(B.x>=x&&B.x<=A&&B.y>=v&&B.y<=E&&B!==r&&B!==a&&Vl(o,p,u,g,c,_,B.x,B.y)&&Yi(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;L&&L.z<=W;){if(L.x>=x&&L.x<=A&&L.y>=v&&L.y<=E&&L!==r&&L!==a&&Vl(o,p,u,g,c,_,L.x,L.y)&&Yi(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function B_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!_d(r,s)&&Z1(r,n,n.next,s)&&gu(r,s)&&gu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),vu(n),vu(n.next),n=i=s),n=n.next}while(n!==i);return $o(n)}function z_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z_(a,o)){let u=Y1(a,o);a=$o(a,a.next),u=$o(u,u.next),mu(a,e,t,n,r,s,0),mu(u,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function k_(i,e,t,n){let r=[],s,a,o,u,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,u=s<a-1?e[s+1]*n:i.length,c=X1(i,o,u,n,!1),c===c.next&&(c.steiner=!0),r.push(X_(c));for(r.sort(O_),s=0;s<r.length;s++)t=H_(r[s],t);return t}function O_(i,e){return i.x-e.x}function H_(i,e){let t=V_(i,e);if(!t)return e;let n=Y1(t,i);return $o(n,n.next),$o(t,t.next)}function V_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,u=r.x,c=r.y,p=1/0,g;t=r;do s>=t.x&&t.x>=u&&s!==t.x&&Vl(a<c?s:n,a,u,c,a<c?n:s,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(s-t.x),gu(t,i)&&(g<p||g===p&&(t.x>r.x||t.x===r.x&&G_(r,t)))&&(r=t,p=g)),t=t.next;while(t!==o);return r}function G_(i,e){return Yi(i.prev,i,e.prev)<0&&Yi(e.next,i,i.next)<0}function W_(i,e,t,n){let r=i;do r.z===0&&(r.z=m0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,q_(r)}function q_(i){let e,t,n,r,s,a,o,u,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function m0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function X_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Z_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Y_(i,e)&&(gu(i,e)&&gu(e,i)&&K_(i,e)&&(Yi(i.prev,i,e.prev)||Yi(i,e.prev,e))||_d(i,e)&&Yi(i.prev,i,i.next)>0&&Yi(e.prev,e,e.next)>0)}function Yi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _d(i,e){return i.x===e.x&&i.y===e.y}function Z1(i,e,t,n){let r=Gh(Yi(i,e,t)),s=Gh(Yi(i,e,n)),a=Gh(Yi(t,n,i)),o=Gh(Yi(t,n,e));return!!(r!==s&&a!==o||r===0&&Vh(i,t,e)||s===0&&Vh(i,n,e)||a===0&&Vh(t,i,n)||o===0&&Vh(t,e,n))}function Vh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gh(i){return i>0?1:i<0?-1:0}function Y_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Z1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function gu(i,e){return Yi(i.prev,i,i.next)<0?Yi(i,e,i.next)>=0&&Yi(i,i.prev,e)>=0:Yi(i,e,i.prev)<0||Yi(i,i.next,e)<0}function K_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Y1(i,e){let t=new g0(i.i,i.x,i.y),n=new g0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function e1(i,e,t,n){let r=new g0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function vu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function g0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Wl=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];t1(e),n1(n,e);let a=e.length;t.forEach(t1);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,n1(n,t[u]);let o=U_.triangulate(n,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}};function t1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function n1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jo=class i extends hi{constructor(e=new _o([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new li(r,3)),this.setAttribute("uv",new li(s,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:x-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,W=t.UVGenerator!==void 0?t.UVGenerator:J_,B,L=!1,ee,X,j,te;y&&(B=y.getSpacedPoints(p),L=!0,_=!1,ee=y.computeFrenetFrames(p,!1),X=new Z,j=new Z,te=new Z),_||(E=0,x=0,v=0,A=0);let N=o.extractPoints(c),U=N.shape,Q=N.holes;if(!Wl.isClockWise(U)){U=U.reverse();for(let Oe=0,pt=Q.length;Oe<pt;Oe++){let D=Q[Oe];Wl.isClockWise(D)&&(Q[Oe]=D.reverse())}}let de=Wl.triangulateShape(U,Q),xe=U;for(let Oe=0,pt=Q.length;Oe<pt;Oe++){let D=Q[Oe];U=U.concat(D)}function ze(Oe,pt,D){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Oe.clone().addScaledVector(pt,D)}let ve=U.length,et=de.length;function fe(Oe,pt,D){let Kt,st,zt,yt=Oe.x-pt.x,kt=Oe.y-pt.y,bt=D.x-Oe.x,k=D.y-Oe.y,C=yt*yt+kt*kt,Y=yt*k-kt*bt;if(Math.abs(Y)>Number.EPSILON){let Fe=Math.sqrt(C),Ge=Math.sqrt(bt*bt+k*k),Ie=pt.x-kt/Fe,Yt=pt.y+yt/Fe,Ne=D.x-k/Ge,ft=D.y+bt/Ge,Ln=((Ne-Ie)*k-(ft-Yt)*bt)/(yt*k-kt*bt);Kt=Ie+yt*Ln-Oe.x,st=Yt+kt*Ln-Oe.y;let ot=Kt*Kt+st*st;if(ot<=2)return new lt(Kt,st);zt=Math.sqrt(ot/2)}else{let Fe=!1;yt>Number.EPSILON?bt>Number.EPSILON&&(Fe=!0):yt<-Number.EPSILON?bt<-Number.EPSILON&&(Fe=!0):Math.sign(kt)===Math.sign(k)&&(Fe=!0),Fe?(Kt=-kt,st=yt,zt=Math.sqrt(C)):(Kt=yt,st=kt,zt=Math.sqrt(C/2))}return new lt(Kt/zt,st/zt)}let St=[];for(let Oe=0,pt=xe.length,D=pt-1,Kt=Oe+1;Oe<pt;Oe++,D++,Kt++)D===pt&&(D=0),Kt===pt&&(Kt=0),St[Oe]=fe(xe[Oe],xe[D],xe[Kt]);let ht=[],At,Zt=St.concat();for(let Oe=0,pt=Q.length;Oe<pt;Oe++){let D=Q[Oe];At=[];for(let Kt=0,st=D.length,zt=st-1,yt=Kt+1;Kt<st;Kt++,zt++,yt++)zt===st&&(zt=0),yt===st&&(yt=0),At[Kt]=fe(D[Kt],D[zt],D[yt]);ht.push(At),Zt=Zt.concat(At)}for(let Oe=0;Oe<E;Oe++){let pt=Oe/E,D=x*Math.cos(pt*Math.PI/2),Kt=v*Math.sin(pt*Math.PI/2)+A;for(let st=0,zt=xe.length;st<zt;st++){let yt=ze(xe[st],St[st],Kt);gt(yt.x,yt.y,-D)}for(let st=0,zt=Q.length;st<zt;st++){let yt=Q[st];At=ht[st];for(let kt=0,bt=yt.length;kt<bt;kt++){let k=ze(yt[kt],At[kt],Kt);gt(k.x,k.y,-D)}}}let Cn=v+A;for(let Oe=0;Oe<ve;Oe++){let pt=_?ze(U[Oe],Zt[Oe],Cn):U[Oe];L?(j.copy(ee.normals[0]).multiplyScalar(pt.x),X.copy(ee.binormals[0]).multiplyScalar(pt.y),te.copy(B[0]).add(j).add(X),gt(te.x,te.y,te.z)):gt(pt.x,pt.y,0)}for(let Oe=1;Oe<=p;Oe++)for(let pt=0;pt<ve;pt++){let D=_?ze(U[pt],Zt[pt],Cn):U[pt];L?(j.copy(ee.normals[Oe]).multiplyScalar(D.x),X.copy(ee.binormals[Oe]).multiplyScalar(D.y),te.copy(B[Oe]).add(j).add(X),gt(te.x,te.y,te.z)):gt(D.x,D.y,g/p*Oe)}for(let Oe=E-1;Oe>=0;Oe--){let pt=Oe/E,D=x*Math.cos(pt*Math.PI/2),Kt=v*Math.sin(pt*Math.PI/2)+A;for(let st=0,zt=xe.length;st<zt;st++){let yt=ze(xe[st],St[st],Kt);gt(yt.x,yt.y,g+D)}for(let st=0,zt=Q.length;st<zt;st++){let yt=Q[st];At=ht[st];for(let kt=0,bt=yt.length;kt<bt;kt++){let k=ze(yt[kt],At[kt],Kt);L?gt(k.x,k.y+B[p-1].y,B[p-1].x+D):gt(k.x,k.y,g+D)}}}Be(),ke();function Be(){let Oe=r.length/3;if(_){let pt=0,D=ve*pt;for(let Kt=0;Kt<et;Kt++){let st=de[Kt];Lt(st[2]+D,st[1]+D,st[0]+D)}pt=p+E*2,D=ve*pt;for(let Kt=0;Kt<et;Kt++){let st=de[Kt];Lt(st[0]+D,st[1]+D,st[2]+D)}}else{for(let pt=0;pt<et;pt++){let D=de[pt];Lt(D[2],D[1],D[0])}for(let pt=0;pt<et;pt++){let D=de[pt];Lt(D[0]+ve*p,D[1]+ve*p,D[2]+ve*p)}}n.addGroup(Oe,r.length/3-Oe,0)}function ke(){let Oe=r.length/3,pt=0;qt(xe,pt),pt+=xe.length;for(let D=0,Kt=Q.length;D<Kt;D++){let st=Q[D];qt(st,pt),pt+=st.length}n.addGroup(Oe,r.length/3-Oe,1)}function qt(Oe,pt){let D=Oe.length;for(;--D>=0;){let Kt=D,st=D-1;st<0&&(st=Oe.length-1);for(let zt=0,yt=p+E*2;zt<yt;zt++){let kt=ve*zt,bt=ve*(zt+1),k=pt+Kt+kt,C=pt+st+kt,Y=pt+st+bt,Fe=pt+Kt+bt;xn(k,C,Y,Fe)}}}function gt(Oe,pt,D){u.push(Oe),u.push(pt),u.push(D)}function Lt(Oe,pt,D){_n(Oe),_n(pt),_n(D);let Kt=r.length/3,st=W.generateTopUV(n,r,Kt-3,Kt-2,Kt-1);Hn(st[0]),Hn(st[1]),Hn(st[2])}function xn(Oe,pt,D,Kt){_n(Oe),_n(pt),_n(Kt),_n(pt),_n(D),_n(Kt);let st=r.length/3,zt=W.generateSideWallUV(n,r,st-6,st-3,st-2,st-1);Hn(zt[0]),Hn(zt[1]),Hn(zt[3]),Hn(zt[1]),Hn(zt[2]),Hn(zt[3])}function _n(Oe){r.push(u[Oe*3+0]),r.push(u[Oe*3+1]),r.push(u[Oe*3+2])}function Hn(Oe){s.push(Oe.x),s.push(Oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new lf[r.type]().fromJSON(r)),new i(n,e.options)}},J_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[r*3],p=e[r*3+1];return[new lt(s,a),new lt(o,u),new lt(c,p)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[r*3],x=e[r*3+1],v=e[r*3+2],A=e[s*3],E=e[s*3+1],y=e[s*3+2];return Math.abs(o-p)<Math.abs(a-c)?[new lt(a,1-u),new lt(c,1-g),new lt(_,1-v),new lt(A,1-y)]:[new lt(o,1-u),new lt(p,1-g),new lt(x,1-v),new lt(E,1-y)]}};function Q_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class i extends hi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(r),c=o+1,p=u+1,g=e/o,_=t/u,x=[],v=[],A=[],E=[];for(let y=0;y<p;y++){let W=y*_-a;for(let B=0;B<c;B++){let L=B*g-s;v.push(L,-W,0),A.push(0,0,1),E.push(B/o),E.push(1-y/u)}}for(let y=0;y<u;y++)for(let W=0;W<o;W++){let B=W+c*y,L=W+c*(y+1),ee=W+1+c*(y+1),X=W+1+c*y;x.push(B,L,X),x.push(L,ee,X)}this.setIndex(x),this.setAttribute("position",new li(v,3)),this.setAttribute("normal",new li(A,3)),this.setAttribute("uv",new li(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yo=class i extends hi{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,p=[],g=new Z,_=new Z,x=[],v=[],A=[],E=[];for(let y=0;y<=n;y++){let W=[],B=y/n,L=0;y===0&&a===0?L=.5/t:y===n&&u===Math.PI&&(L=-.5/t);for(let ee=0;ee<=t;ee++){let X=ee/t;g.x=-e*Math.cos(r+X*s)*Math.sin(a+B*o),g.y=e*Math.cos(a+B*o),g.z=e*Math.sin(r+X*s)*Math.sin(a+B*o),v.push(g.x,g.y,g.z),_.copy(g).normalize(),A.push(_.x,_.y,_.z),E.push(X+L,1-B),W.push(c++)}p.push(W)}for(let y=0;y<n;y++)for(let W=0;W<t;W++){let B=p[y][W+1],L=p[y][W],ee=p[y+1][W],X=p[y+1][W+1];(y!==0||a>0)&&x.push(B,L,X),(y!==n-1||u<Math.PI)&&x.push(L,ee,X)}this.setIndex(x),this.setAttribute("position",new li(v,3)),this.setAttribute("normal",new li(A,3)),this.setAttribute("uv",new li(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xu=class i extends hi{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],u=[],c=[],p=new Z,g=new Z,_=new Z;for(let x=0;x<=n;x++)for(let v=0;v<=r;v++){let A=v/r*s,E=x/n*Math.PI*2;g.x=(e+t*Math.cos(E))*Math.cos(A),g.y=(e+t*Math.cos(E))*Math.sin(A),g.z=t*Math.sin(E),o.push(g.x,g.y,g.z),p.x=e*Math.cos(A),p.y=e*Math.sin(A),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),c.push(v/r),c.push(x/n)}for(let x=1;x<=n;x++)for(let v=1;v<=r;v++){let A=(r+1)*x+v-1,E=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,W=(r+1)*x+v;a.push(A,E,W),a.push(E,y,W)}this.setIndex(a),this.setAttribute("position",new li(o,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _u=class i extends hi{constructor(e=new du(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,u=new Z,c=new lt,p=new Z,g=[],_=[],x=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new li(g,3)),this.setAttribute("normal",new li(_,3)),this.setAttribute("uv",new li(x,2));function A(){for(let B=0;B<t;B++)E(B);E(s===!1?t:0),W(),y()}function E(B){p=e.getPointAt(B/t,p);let L=a.normals[B],ee=a.binormals[B];for(let X=0;X<=r;X++){let j=X/r*Math.PI*2,te=Math.sin(j),N=-Math.cos(j);u.x=N*L.x+te*ee.x,u.y=N*L.y+te*ee.y,u.z=N*L.z+te*ee.z,u.normalize(),_.push(u.x,u.y,u.z),o.x=p.x+n*u.x,o.y=p.y+n*u.y,o.z=p.z+n*u.z,g.push(o.x,o.y,o.z)}}function y(){for(let B=1;B<=t;B++)for(let L=1;L<=r;L++){let ee=(r+1)*(B-1)+(L-1),X=(r+1)*B+(L-1),j=(r+1)*B+L,te=(r+1)*(B-1)+L;v.push(ee,X,te),v.push(X,j,te)}}function W(){for(let B=0;B<=t;B++)for(let L=0;L<=r;L++)c.x=B/t,c.y=L/r,x.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new lf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yu=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ba=class extends ha{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=z0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mu=class extends Ba{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ei(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uf=class extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hf=class extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function j_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ff=class extends Qo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],u=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case u0:s=e,o=2*t-n;break;case h0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case u0:a=e,u=2*n-t;break;case h0:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,v=(n-t)/(r-t),A=v*v,E=A*v,y=-_*E+2*_*A-_*v,W=(1+_)*E+(-1.5-2*_)*A+(-.5+_)*v+1,B=(-1-x)*E+(1.5+x)*A+.5*v,L=x*E-x*A;for(let ee=0;ee!==o;++ee)s[ee]=y*a[p+ee]+W*a[c+ee]+B*a[u+ee]+L*a[g+ee];return s}},df=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=(n-t)/(r-t),g=1-p;for(let _=0;_!==o;++_)s[_]=a[c+_]*g+a[u+_]*p;return s}},pf=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Us=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wh(t,this.TimeBufferType),this.values=Wh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wh(e.times,Array),values:Wh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qc:t=this.InterpolantFactoryMethodDiscrete;break;case Zh:t=this.InterpolantFactoryMethodLinear;break;case qh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qc;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(r!==void 0&&j_(r))for(let o=0,u=r.length;o!==u;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qh,s=e.length-1,a=1;for(let o=1;o<s;++o){let u=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(r)u=!0;else{let g=o*n,_=g-n,x=g+n;for(let v=0;v!==n;++v){let A=t[g+v];if(A!==t[_+v]||A!==t[x+v]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let x=0;x!==n;++x)t[_+x]=t[g+x]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Us.prototype.TimeBufferType=Float32Array;Us.prototype.ValueBufferType=Float32Array;Us.prototype.DefaultInterpolation=Zh;var Mo=class extends Us{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName="bool";Mo.prototype.ValueBufferType=Array;Mo.prototype.DefaultInterpolation=Qc;Mo.prototype.InterpolantFactoryMethodLinear=void 0;Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends Us{};mf.prototype.ValueTypeName="color";var gf=class extends Us{};gf.prototype.ValueTypeName="number";var vf=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(r-t),c=e*o;for(let p=c+o;c!==p;c+=4)Vi.slerpFlat(s,0,a,c-o,a,c,u);return s}},bu=class extends Us{InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName="quaternion";bu.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Us{constructor(e,t,n){super(e,t,n)}};bo.prototype.ValueTypeName="string";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=Qc;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends Us{};xf.prototype.ValueTypeName="vector";var v0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_f=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return c.push(p,g),this},this.removeHandler=function(p){let g=c.indexOf(p);return g!==-1&&c.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=c.length;g<_;g+=2){let x=c[g],v=c[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return v}return null}}},K1=new _f,tc=class{constructor(e){this.manager=e!==void 0?e:K1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yf=class extends tc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=v0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Yl("img");function u(){p(),v0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(g){p(),r&&r(g),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Su=class extends tc{constructor(e){super(e)}load(e,t,n,r){let s=new gr,a=new yf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},nc=class extends Pr{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Eu=class extends nc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},o0=new Mi,i1=new Z,r1=new Z,Mf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Mi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ii(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;i1.setFromMatrixPosition(e.matrixWorld),t.position.copy(i1),r1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r1),t.updateMatrixWorld(),o0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var s1=new Mi,Kc=new Z,l0=new Z,x0=class extends Mf{constructor(){super(new Ur(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ii(2,1,1,1),new ii(0,1,1,1),new ii(3,1,1,1),new ii(1,1,1,1),new ii(3,0,1,1),new ii(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Kc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kc),l0.copy(n.position),l0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(l0),n.updateMatrixWorld(),r.makeTranslation(-Kc.x,-Kc.y,-Kc.z),s1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(s1)}},jo=class extends nc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new x0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},el=class extends su{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_0=class extends Mf{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pr.DEFAULT_UP),this.updateMatrix(),this.target=new Pr,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bf=class extends Ur{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=a1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=a1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function a1(){return performance.now()}var W0="\\[\\]\\.:\\/",ey=new RegExp("["+W0+"]","g"),q0="[^"+W0+"]",ty="[^"+W0.replace("\\.","")+"]",ny=/((?:WC+[\/:])*)/.source.replace("WC",q0),iy=/(WCOD+)?/.source.replace("WCOD",ty),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",q0),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",q0),ay=new RegExp("^"+ny+iy+ry+sy+"$"),oy=["material","materials","bones","map"],y0=class{constructor(e,t,n){let r=n||ki.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ki=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ey,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ki.Composite=y0;ki.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ki.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ki.prototype.GetterByBindingType=[ki.prototype._getValue_direct,ki.prototype._getValue_array,ki.prototype._getValue_arrayElement,ki.prototype._getValue_toArray];ki.prototype.SetterByBindingTypeAndVersioning=[[ki.prototype._setValue_direct,ki.prototype._setValue_direct_setNeedsUpdate,ki.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_array,ki.prototype._setValue_array_setNeedsUpdate,ki.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_arrayElement,ki.prototype._setValue_arrayElement_setNeedsUpdate,ki.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ki.prototype._setValue_fromArray,ki.prototype._setValue_fromArray_setNeedsUpdate,ki.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oE=new Float32Array(1);var o1=new Mi,wu=class{constructor(e,t,n=0,r=1/0){this.ray=new Zo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return o1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(o1),this}intersectObject(e,t=!0,n=[]){return M0(e,this,n,t),n.sort(l1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)M0(e[r],this,n,t);return n.sort(l1),n}};function l1(i,e){return i.distance-e.distance}function M0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)M0(s[a],e,t,!0)}}function X0(i,e,t,n){let r=ly(n);switch(t){case I0:return i*e;case D0:return i*e;case U0:return i*e*2;case F0:return i*e/r.components*r.byteLength;case Wf:return i*e/r.components*r.byteLength;case N0:return i*e*2/r.components*r.byteLength;case qf:return i*e*2/r.components*r.byteLength;case L0:return i*e*3/r.components*r.byteLength;case xs:return i*e*4/r.components*r.byteLength;case Xf:return i*e*4/r.components*r.byteLength;case Ru:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pu:case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yf:case $f:return Math.max(i,16)*Math.max(e,8)/4;case Zf:case Kf:return Math.max(i,8)*Math.max(e,8)/2;case Jf:case Qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ed:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case id:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case od:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ld:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lu:case pd:case md:return Math.ceil(i/4)*Math.ceil(e/4)*16;case B0:case gd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vd:case xd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ly(i){switch(i){case pa:case R0:return{byteLength:1,components:1};case sc:case C0:case Zr:return{byteLength:2,components:1};case Vf:case Gf:return{byteLength:2,components:4};case Eo:case Hf:case Ns:return{byteLength:4,components:1};case P0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function _v(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function gy(i){let e=new WeakMap;function t(o,u){let c=o.array,p=o.usage,g=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,p),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,c){let p=u.array,g=u.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,p);else{g.sort((x,v)=>x.start-v.start);let _=0;for(let x=1;x<g.length;x++){let v=g[_],A=g[x];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++_,g[_]=A)}g.length=_+1;for(let x=0,v=g.length;x<v;x++){let A=g[x];i.bufferSubData(c,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:r,remove:s,update:a}}var vy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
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
#endif`,_y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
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
#endif`,Ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wy=`#ifdef USE_BATCHING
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
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Py=`#ifdef USE_IRIDESCENCE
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
#endif`,Iy=`#ifdef USE_BUMPMAP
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oy=`#define PI 3.141592653589793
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
} // validated`,Hy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vy=`vec3 transformedNormal = objectNormal;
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
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ky=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,e2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r2=`#ifdef USE_GRADIENTMAP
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
}`,s2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l2=`uniform bool receiveShadow;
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
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,u2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p2=`PhysicalMaterial material;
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
#endif`,m2=`struct PhysicalMaterial {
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
}`,g2=`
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
#endif`,v2=`#if defined( RE_IndirectDiffuse )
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
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T2=`#if defined( USE_POINTS_UV )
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
#endif`,A2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k2=`#ifdef USE_NORMALMAP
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
#endif`,O2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,rM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,wM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,UM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,BM=`#define NORMAL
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
}`,zM=`#define PHONG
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
}`,kM=`#define PHONG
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
}`,OM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
}`,VM=`#define TOON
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
}`,GM=`#define TOON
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
}`,WM=`uniform float size;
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
}`,qM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,ZM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,Gn={alphahash_fragment:vy,alphahash_pars_fragment:xy,alphamap_fragment:_y,alphamap_pars_fragment:yy,alphatest_fragment:My,alphatest_pars_fragment:by,aomap_fragment:Sy,aomap_pars_fragment:Ey,batching_pars_vertex:wy,batching_vertex:Ty,begin_vertex:Ay,beginnormal_vertex:Ry,bsdfs:Cy,iridescence_fragment:Py,bumpmap_pars_fragment:Iy,clipping_planes_fragment:Ly,clipping_planes_pars_fragment:Dy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Fy,color_fragment:Ny,color_pars_fragment:By,color_pars_vertex:zy,color_vertex:ky,common:Oy,cube_uv_reflection_fragment:Hy,defaultnormal_vertex:Vy,displacementmap_pars_vertex:Gy,displacementmap_vertex:Wy,emissivemap_fragment:qy,emissivemap_pars_fragment:Xy,colorspace_fragment:Zy,colorspace_pars_fragment:Yy,envmap_fragment:Ky,envmap_common_pars_fragment:$y,envmap_pars_fragment:Jy,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:c2,envmap_vertex:jy,fog_vertex:e2,fog_pars_vertex:t2,fog_fragment:n2,fog_pars_fragment:i2,gradientmap_pars_fragment:r2,lightmap_pars_fragment:s2,lights_lambert_fragment:a2,lights_lambert_pars_fragment:o2,lights_pars_begin:l2,lights_toon_fragment:u2,lights_toon_pars_fragment:h2,lights_phong_fragment:f2,lights_phong_pars_fragment:d2,lights_physical_fragment:p2,lights_physical_pars_fragment:m2,lights_fragment_begin:g2,lights_fragment_maps:v2,lights_fragment_end:x2,logdepthbuf_fragment:_2,logdepthbuf_pars_fragment:y2,logdepthbuf_pars_vertex:M2,logdepthbuf_vertex:b2,map_fragment:S2,map_pars_fragment:E2,map_particle_fragment:w2,map_particle_pars_fragment:T2,metalnessmap_fragment:A2,metalnessmap_pars_fragment:R2,morphinstance_vertex:C2,morphcolor_vertex:P2,morphnormal_vertex:I2,morphtarget_pars_vertex:L2,morphtarget_vertex:D2,normal_fragment_begin:U2,normal_fragment_maps:F2,normal_pars_fragment:N2,normal_pars_vertex:B2,normal_vertex:z2,normalmap_pars_fragment:k2,clearcoat_normal_fragment_begin:O2,clearcoat_normal_fragment_maps:H2,clearcoat_pars_fragment:V2,iridescence_pars_fragment:G2,opaque_fragment:W2,packing:q2,premultiplied_alpha_fragment:X2,project_vertex:Z2,dithering_fragment:Y2,dithering_pars_fragment:K2,roughnessmap_fragment:$2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:Q2,shadowmap_pars_vertex:j2,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:rM,skinnormal_vertex:sM,specularmap_fragment:aM,specularmap_pars_fragment:oM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:hM,uv_pars_fragment:fM,uv_pars_vertex:dM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:vM,backgroundCube_vert:xM,backgroundCube_frag:_M,cube_vert:yM,cube_frag:MM,depth_vert:bM,depth_frag:SM,distanceRGBA_vert:EM,distanceRGBA_frag:wM,equirect_vert:TM,equirect_frag:AM,linedashed_vert:RM,linedashed_frag:CM,meshbasic_vert:PM,meshbasic_frag:IM,meshlambert_vert:LM,meshlambert_frag:DM,meshmatcap_vert:UM,meshmatcap_frag:FM,meshnormal_vert:NM,meshnormal_frag:BM,meshphong_vert:zM,meshphong_frag:kM,meshphysical_vert:OM,meshphysical_frag:HM,meshtoon_vert:VM,meshtoon_frag:GM,points_vert:WM,points_frag:qM,shadow_vert:XM,shadow_frag:ZM,sprite_vert:YM,sprite_frag:KM},Ut={common:{diffuse:{value:new fn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kn}},envmap:{envMap:{value:null},envMapRotation:{value:new kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kn},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0},uvTransform:{value:new kn}},sprite:{diffuse:{value:new fn(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}}},ma={basic:{uniforms:Yr([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Gn.meshbasic_vert,fragmentShader:Gn.meshbasic_frag},lambert:{uniforms:Yr([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new fn(0)}}]),vertexShader:Gn.meshlambert_vert,fragmentShader:Gn.meshlambert_frag},phong:{uniforms:Yr([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new fn(0)},specular:{value:new fn(1118481)},shininess:{value:30}}]),vertexShader:Gn.meshphong_vert,fragmentShader:Gn.meshphong_frag},standard:{uniforms:Yr([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag},toon:{uniforms:Yr([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new fn(0)}}]),vertexShader:Gn.meshtoon_vert,fragmentShader:Gn.meshtoon_frag},matcap:{uniforms:Yr([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Gn.meshmatcap_vert,fragmentShader:Gn.meshmatcap_frag},points:{uniforms:Yr([Ut.points,Ut.fog]),vertexShader:Gn.points_vert,fragmentShader:Gn.points_frag},dashed:{uniforms:Yr([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gn.linedashed_vert,fragmentShader:Gn.linedashed_frag},depth:{uniforms:Yr([Ut.common,Ut.displacementmap]),vertexShader:Gn.depth_vert,fragmentShader:Gn.depth_frag},normal:{uniforms:Yr([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Gn.meshnormal_vert,fragmentShader:Gn.meshnormal_frag},sprite:{uniforms:Yr([Ut.sprite,Ut.fog]),vertexShader:Gn.sprite_vert,fragmentShader:Gn.sprite_frag},background:{uniforms:{uvTransform:{value:new kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gn.background_vert,fragmentShader:Gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kn}},vertexShader:Gn.backgroundCube_vert,fragmentShader:Gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gn.cube_vert,fragmentShader:Gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gn.equirect_vert,fragmentShader:Gn.equirect_frag},distanceRGBA:{uniforms:Yr([Ut.common,Ut.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gn.distanceRGBA_vert,fragmentShader:Gn.distanceRGBA_frag},shadow:{uniforms:Yr([Ut.lights,Ut.fog,{color:{value:new fn(0)},opacity:{value:1}}]),vertexShader:Gn.shadow_vert,fragmentShader:Gn.shadow_frag}};ma.physical={uniforms:Yr([ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kn},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kn},sheen:{value:0},sheenColor:{value:new fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kn},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kn},attenuationDistance:{value:0},attenuationColor:{value:new fn(0)},specularColor:{value:new fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kn},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kn}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag};var yd={r:0,b:0,g:0},ol=new rs,$M=new Mi;function JM(i,e,t,n,r,s,a){let o=new fn(0),u=s===!0?0:1,c,p,g=null,_=0,x=null;function v(B){let L=B.isScene===!0?B.background:null;return L&&L.isTexture&&(L=(B.backgroundBlurriness>0?t:e).get(L)),L}function A(B){let L=!1,ee=v(B);ee===null?y(o,u):ee&&ee.isColor&&(y(ee,1),L=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(B,L){let ee=v(L);ee&&(ee.isCubeTexture||ee.mapping===Tu)?(p===void 0&&(p=new On(new fa(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:al(ma.backgroundCube.uniforms),vertexShader:ma.backgroundCube.vertexShader,fragmentShader:ma.backgroundCube.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(X,j,te){this.matrixWorld.copyPosition(te.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),ol.copy(L.backgroundRotation),ol.x*=-1,ol.y*=-1,ol.z*=-1,ee.isCubeTexture&&ee.isRenderTargetTexture===!1&&(ol.y*=-1,ol.z*=-1),p.material.uniforms.envMap.value=ee,p.material.uniforms.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4($M.makeRotationFromEuler(ol)),p.material.toneMapped=oi.getTransfer(ee.colorSpace)!==vi,(g!==ee||_!==ee.version||x!==i.toneMapping)&&(p.material.needsUpdate=!0,g=ee,_=ee.version,x=i.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null)):ee&&ee.isTexture&&(c===void 0&&(c=new On(new nr(2,2),new Dn({name:"BackgroundMaterial",uniforms:al(ma.background.uniforms),vertexShader:ma.background.vertexShader,fragmentShader:ma.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=ee,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=oi.getTransfer(ee.colorSpace)!==vi,ee.matrixAutoUpdate===!0&&ee.updateMatrix(),c.material.uniforms.uvTransform.value.copy(ee.matrix),(g!==ee||_!==ee.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,g=ee,_=ee.version,x=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null))}function y(B,L){B.getRGB(yd,V0(i)),n.buffers.color.setClear(yd.r,yd.g,yd.b,L,a)}function W(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(B,L=1){o.set(B),u=L,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(B){u=B,y(o,u)},render:A,addToRenderList:E,dispose:W}}function QM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(U,Q,G,de,xe){let ze=!1,ve=g(de,G,Q);s!==ve&&(s=ve,c(s.object)),ze=x(U,de,G,xe),ze&&v(U,de,G,xe),xe!==null&&e.update(xe,i.ELEMENT_ARRAY_BUFFER),(ze||a)&&(a=!1,L(U,Q,G,de),xe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(xe).buffer))}function u(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function p(U){return i.deleteVertexArray(U)}function g(U,Q,G){let de=G.wireframe===!0,xe=n[U.id];xe===void 0&&(xe={},n[U.id]=xe);let ze=xe[Q.id];ze===void 0&&(ze={},xe[Q.id]=ze);let ve=ze[de];return ve===void 0&&(ve=_(u()),ze[de]=ve),ve}function _(U){let Q=[],G=[],de=[];for(let xe=0;xe<t;xe++)Q[xe]=0,G[xe]=0,de[xe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:G,attributeDivisors:de,object:U,attributes:{},index:null}}function x(U,Q,G,de){let xe=s.attributes,ze=Q.attributes,ve=0,et=G.getAttributes();for(let fe in et)if(et[fe].location>=0){let ht=xe[fe],At=ze[fe];if(At===void 0&&(fe==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),fe==="instanceColor"&&U.instanceColor&&(At=U.instanceColor)),ht===void 0||ht.attribute!==At||At&&ht.data!==At.data)return!0;ve++}return s.attributesNum!==ve||s.index!==de}function v(U,Q,G,de){let xe={},ze=Q.attributes,ve=0,et=G.getAttributes();for(let fe in et)if(et[fe].location>=0){let ht=ze[fe];ht===void 0&&(fe==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),fe==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let At={};At.attribute=ht,ht&&ht.data&&(At.data=ht.data),xe[fe]=At,ve++}s.attributes=xe,s.attributesNum=ve,s.index=de}function A(){let U=s.newAttributes;for(let Q=0,G=U.length;Q<G;Q++)U[Q]=0}function E(U){y(U,0)}function y(U,Q){let G=s.newAttributes,de=s.enabledAttributes,xe=s.attributeDivisors;G[U]=1,de[U]===0&&(i.enableVertexAttribArray(U),de[U]=1),xe[U]!==Q&&(i.vertexAttribDivisor(U,Q),xe[U]=Q)}function W(){let U=s.newAttributes,Q=s.enabledAttributes;for(let G=0,de=Q.length;G<de;G++)Q[G]!==U[G]&&(i.disableVertexAttribArray(G),Q[G]=0)}function B(U,Q,G,de,xe,ze,ve){ve===!0?i.vertexAttribIPointer(U,Q,G,xe,ze):i.vertexAttribPointer(U,Q,G,de,xe,ze)}function L(U,Q,G,de){A();let xe=de.attributes,ze=G.getAttributes(),ve=Q.defaultAttributeValues;for(let et in ze){let fe=ze[et];if(fe.location>=0){let St=xe[et];if(St===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(St=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(St=U.instanceColor)),St!==void 0){let ht=St.normalized,At=St.itemSize,Zt=e.get(St);if(Zt===void 0)continue;let Cn=Zt.buffer,Be=Zt.type,ke=Zt.bytesPerElement,qt=Be===i.INT||Be===i.UNSIGNED_INT||St.gpuType===Hf;if(St.isInterleavedBufferAttribute){let gt=St.data,Lt=gt.stride,xn=St.offset;if(gt.isInstancedInterleavedBuffer){for(let _n=0;_n<fe.locationSize;_n++)y(fe.location+_n,gt.meshPerAttribute);U.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let _n=0;_n<fe.locationSize;_n++)E(fe.location+_n);i.bindBuffer(i.ARRAY_BUFFER,Cn);for(let _n=0;_n<fe.locationSize;_n++)B(fe.location+_n,At/fe.locationSize,Be,ht,Lt*ke,(xn+At/fe.locationSize*_n)*ke,qt)}else{if(St.isInstancedBufferAttribute){for(let gt=0;gt<fe.locationSize;gt++)y(fe.location+gt,St.meshPerAttribute);U.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let gt=0;gt<fe.locationSize;gt++)E(fe.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Cn);for(let gt=0;gt<fe.locationSize;gt++)B(fe.location+gt,At/fe.locationSize,Be,ht,At*ke,At/fe.locationSize*gt*ke,qt)}}else if(ve!==void 0){let ht=ve[et];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(fe.location,ht);break;case 3:i.vertexAttrib3fv(fe.location,ht);break;case 4:i.vertexAttrib4fv(fe.location,ht);break;default:i.vertexAttrib1fv(fe.location,ht)}}}}W()}function ee(){te();for(let U in n){let Q=n[U];for(let G in Q){let de=Q[G];for(let xe in de)p(de[xe].object),delete de[xe];delete Q[G]}delete n[U]}}function X(U){if(n[U.id]===void 0)return;let Q=n[U.id];for(let G in Q){let de=Q[G];for(let xe in de)p(de[xe].object),delete de[xe];delete Q[G]}delete n[U.id]}function j(U){for(let Q in n){let G=n[Q];if(G[U.id]===void 0)continue;let de=G[U.id];for(let xe in de)p(de[xe].object),delete de[xe];delete G[U.id]}}function te(){N(),a=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:te,resetDefaultState:N,dispose:ee,releaseStatesOfGeometry:X,releaseStatesOfProgram:j,initAttributes:A,enableAttribute:E,disableUnusedAttributes:W}}function jM(i,e,t){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,g){g!==0&&(i.drawArraysInstanced(n,c,p,g),t.update(p,n,g))}function o(c,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,g);let x=0;for(let v=0;v<g;v++)x+=p[v];t.update(x,n,1)}function u(c,p,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)a(c[v],p[v],_[v]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,p,0,_,0,g);let v=0;for(let A=0;A<g;A++)v+=p[A]*_[A];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function eb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(j){return!(j!==xs&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(j){let te=j===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==pa&&n.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==Ns&&!te)}function u(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),W=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ee=v>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:E,maxAttributes:y,maxVertexUniforms:W,maxVaryings:B,maxFragmentUniforms:L,vertexTextures:ee,maxSamples:X}}function tb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Wr,o=new kn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||n!==0||r;return r=_,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,x){let v=g.clippingPlanes,A=g.clipIntersection,E=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!E)s?p(null):c();else{let W=s?0:n,B=W*4,L=y.clippingState||null;u.value=L,L=p(v,_,B,x);for(let ee=0;ee!==B;++ee)L[ee]=t[ee];y.clippingState=L,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=W}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,x,v){let A=g!==null?g.length:0,E=null;if(A!==0){if(E=u.value,v!==!0||E===null){let y=x+A*4,W=_.matrixWorldInverse;o.getNormalMatrix(W),(E===null||E.length<y)&&(E=new Float32Array(y));for(let B=0,L=x;B!==A;++B,L+=4)a.copy(g[B]).applyMatrix4(W,o),a.normal.toArray(E,L),E[L+3]=a.constant}u.value=E,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,E}}function nb(i){let e=new WeakMap;function t(a,o){return o===zf?a.mapping=nl:o===kf&&(a.mapping=il),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zf||o===kf)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new jh(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var lc=4,$1=[.125,.215,.35,.446,.526,.582],ul=20,Z0=new el,J1=new fn,Y0=null,K0=0,$0=0,J0=!1,cl=(1+Math.sqrt(5))/2,oc=1/cl,Q1=[new Z(-cl,oc,0),new Z(cl,oc,0),new Z(-oc,0,cl),new Z(oc,0,cl),new Z(0,cl,-oc),new Z(0,cl,oc),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Y0=this._renderer.getRenderTarget(),K0=this._renderer.getActiveCubeFace(),$0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Y0,K0,$0),this._renderer.xr.enabled=J0,e.scissorTest=!1,Md(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nl||e.mapping===il?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Y0=this._renderer.getRenderTarget(),K0=this._renderer.getActiveCubeFace(),$0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rs,minFilter:Rs,generateMipmaps:!1,type:Zr,format:xs,colorSpace:Xo,depthBuffer:!1},r=j1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(s)),this._blurMaterial=rb(s,e,t)}return r}_compileMaterial(e){let t=new On(this._lodPlanes[0],e);this._renderer.compile(t,Z0)}_sceneToCubeUV(e,t,n,r){let o=new Ur(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(J1),p.toneMapping=za,p.autoClear=!1;let x=new Xr({name:"PMREM.Background",side:cr,depthWrite:!1,depthTest:!1}),v=new On(new fa,x),A=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,A=!0):(x.color.copy(J1),A=!0);for(let y=0;y<6;y++){let W=y%3;W===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):W===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let B=this._cubeSize;Md(r,W*B,y>2?B:0,B,B),p.setRenderTarget(r),A&&p.render(v,o),p.render(e,o)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===nl||e.mapping===il;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ev());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new On(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let u=this._cubeSize;Md(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Z0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Q1[(r-s-1)%Q1.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new On(this._lodPlanes[r],c),_=c.uniforms,x=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*ul-1),A=s/v,E=isFinite(s)?1+Math.floor(p*A):ul;E>ul&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${ul}`);let y=[],W=0;for(let j=0;j<ul;++j){let te=j/A,N=Math.exp(-te*te/2);y.push(N),j===0?W+=N:j<E&&(W+=2*N)}for(let j=0;j<y.length;j++)y[j]=y[j]/W;_.envMap.value=e.texture,_.samples.value=E,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:B}=this;_.dTheta.value=v,_.mipInt.value=B-n;let L=this._sizeLods[r],ee=3*L*(r>B-lc?r-B+lc:0),X=4*(this._cubeSize-L);Md(t,ee,X,3*L,2*L),u.setRenderTarget(t),u.render(g,Z0)}};function ib(i){let e=[],t=[],n=[],r=i,s=i-lc+1+$1.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let u=1/o;a>i-lc?u=$1[a-i+lc-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),p=-c,g=1+c,_=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,v=6,A=3,E=2,y=1,W=new Float32Array(A*v*x),B=new Float32Array(E*v*x),L=new Float32Array(y*v*x);for(let X=0;X<x;X++){let j=X%3*2/3-1,te=X>2?0:-1,N=[j,te,0,j+2/3,te,0,j+2/3,te+1,0,j,te,0,j+2/3,te+1,0,j,te+1,0];W.set(N,A*v*X),B.set(_,E*v*X);let U=[X,X,X,X,X,X];L.set(U,y*v*X)}let ee=new hi;ee.setAttribute("position",new tn(W,A)),ee.setAttribute("uv",new tn(B,E)),ee.setAttribute("faceIndex",new tn(L,y)),e.push(ee),r>lc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function j1(i,e,t){let n=new lr(i,e,t);return n.texture.mapping=Tu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Md(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function rb(i,e,t){let n=new Float32Array(ul),r=new Z(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ul,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:om(),fragmentShader:`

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
		`,blending:ea,depthTest:!1,depthWrite:!1})}function ev(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:ea,depthTest:!1,depthWrite:!1})}function tv(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ea,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function sb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===zf||u===kf,p=u===nl||u===il;if(c||p){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new uc(i)),g=c?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let x=o.image;return c&&x&&x.height>0||p&&x&&r(x)?(t===null&&(t=new uc(i)),g=c?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",s),g.texture):null}}}return o}function r(o){let u=0,c=6;for(let p=0;p<c;p++)o[p]!==void 0&&u++;return u===c}function s(o){let u=o.target;u.removeEventListener("dispose",s);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ab(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&sl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ob(i,e,t,n){let r={},s=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id];let x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function c(g){let _=[],x=g.index,v=g.attributes.position,A=0;if(x!==null){let W=x.array;A=x.version;for(let B=0,L=W.length;B<L;B+=3){let ee=W[B+0],X=W[B+1],j=W[B+2];_.push(ee,X,X,j,j,ee)}}else if(v!==void 0){let W=v.array;A=v.version;for(let B=0,L=W.length/3-1;B<L;B+=3){let ee=B+0,X=B+1,j=B+2;_.push(ee,X,X,j,j,ee)}}else return;let E=new(H0(_)?ru:iu)(_,1);E.version=A;let y=s.get(g);y&&e.remove(y),s.set(g,E)}function p(g){let _=s.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&c(g)}else c(g);return s.get(g)}return{get:o,update:u,getWireframeAttribute:p}}function lb(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function u(_,x){i.drawElements(n,x,s,_*a),t.update(x,n,1)}function c(_,x,v){v!==0&&(i.drawElementsInstanced(n,x,s,_*a,v),t.update(x,n,v))}function p(_,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,_,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,n,1)}function g(_,x,v,A){if(v===0)return;let E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<_.length;y++)c(_[y]/a,x[y],A[y]);else{E.multiDrawElementsInstancedWEBGL(n,x,0,s,_,0,A,0,v);let y=0;for(let W=0;W<v;W++)y+=x[W]*A[W];t.update(y,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function cb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ub(i,e,t){let n=new WeakMap,r=new ii;function s(a,o,u){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==g){let N=function(){j.dispose(),n.delete(o),o.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],W=o.morphAttributes.color||[],B=0;x===!0&&(B=1),v===!0&&(B=2),A===!0&&(B=3);let L=o.attributes.position.count*B,ee=1;L>e.maxTextureSize&&(ee=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let X=new Float32Array(L*ee*4*g),j=new nu(X,L,ee,g);j.type=Ns,j.needsUpdate=!0;let te=B*4;for(let U=0;U<g;U++){let Q=E[U],G=y[U],de=W[U],xe=L*ee*4*U;for(let ze=0;ze<Q.count;ze++){let ve=ze*te;x===!0&&(r.fromBufferAttribute(Q,ze),X[xe+ve+0]=r.x,X[xe+ve+1]=r.y,X[xe+ve+2]=r.z,X[xe+ve+3]=0),v===!0&&(r.fromBufferAttribute(G,ze),X[xe+ve+4]=r.x,X[xe+ve+5]=r.y,X[xe+ve+6]=r.z,X[xe+ve+7]=0),A===!0&&(r.fromBufferAttribute(de,ze),X[xe+ve+8]=r.x,X[xe+ve+9]=r.y,X[xe+ve+10]=r.z,X[xe+ve+11]=de.itemSize===4?r.w:1)}}_={count:g,texture:j,size:new lt(L,ee)},n.set(o,_),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let A=0;A<c.length;A++)x+=c[A];let v=o.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function hb(i,e,t,n){let r=new WeakMap;function s(u){let c=n.render.frame,p=u.geometry,g=e.get(u,p);if(r.get(g)!==c&&(e.update(g),r.set(g,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;r.get(_)!==c&&(_.update(),r.set(_,c))}return g}function a(){r=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var yv=new gr,nv=new cu(1,1),Mv=new nu,bv=new Jh,Sv=new au,iv=[],rv=[],sv=new Float32Array(16),av=new Float32Array(9),ov=new Float32Array(4);function hc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=iv[r];if(s===void 0&&(s=new Float32Array(r),iv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function vr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xr(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ed(i,e){let t=rv[e];t===void 0&&(t=new Int32Array(e),rv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vr(t,e))return;i.uniform2fv(this.addr,e),xr(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vr(t,e))return;i.uniform3fv(this.addr,e),xr(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vr(t,e))return;i.uniform4fv(this.addr,e),xr(t,e)}}function gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xr(t,e)}else{if(vr(t,n))return;ov.set(n),i.uniformMatrix2fv(this.addr,!1,ov),xr(t,n)}}function vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xr(t,e)}else{if(vr(t,n))return;av.set(n),i.uniformMatrix3fv(this.addr,!1,av),xr(t,n)}}function xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xr(t,e)}else{if(vr(t,n))return;sv.set(n),i.uniformMatrix4fv(this.addr,!1,sv),xr(t,n)}}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vr(t,e))return;i.uniform2iv(this.addr,e),xr(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vr(t,e))return;i.uniform3iv(this.addr,e),xr(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vr(t,e))return;i.uniform4iv(this.addr,e),xr(t,e)}}function Sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vr(t,e))return;i.uniform2uiv(this.addr,e),xr(t,e)}}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vr(t,e))return;i.uniform3uiv(this.addr,e),xr(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vr(t,e))return;i.uniform4uiv(this.addr,e),xr(t,e)}}function Ab(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(nv.compareFunction=k0,s=nv):s=yv,t.setTexture2D(e||s,r)}function Rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||bv,r)}function Cb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Sv,r)}function Pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mv,r)}function Ib(i){switch(i){case 5126:return fb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return vb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return yb;case 35668:case 35672:return Mb;case 35669:case 35673:return bb;case 5125:return Sb;case 36294:return Eb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(i,e){i.uniform1fv(this.addr,e)}function Db(i,e){let t=hc(e,this.size,2);i.uniform2fv(this.addr,t)}function Ub(i,e){let t=hc(e,this.size,3);i.uniform3fv(this.addr,t)}function Fb(i,e){let t=hc(e,this.size,4);i.uniform4fv(this.addr,t)}function Nb(i,e){let t=hc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bb(i,e){let t=hc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zb(i,e){let t=hc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kb(i,e){i.uniform1iv(this.addr,e)}function Ob(i,e){i.uniform2iv(this.addr,e)}function Hb(i,e){i.uniform3iv(this.addr,e)}function Vb(i,e){i.uniform4iv(this.addr,e)}function Gb(i,e){i.uniform1uiv(this.addr,e)}function Wb(i,e){i.uniform2uiv(this.addr,e)}function qb(i,e){i.uniform3uiv(this.addr,e)}function Xb(i,e){i.uniform4uiv(this.addr,e)}function Zb(i,e,t){let n=this.cache,r=e.length,s=Ed(t,r);vr(n,s)||(i.uniform1iv(this.addr,s),xr(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yv,s[a])}function Yb(i,e,t){let n=this.cache,r=e.length,s=Ed(t,r);vr(n,s)||(i.uniform1iv(this.addr,s),xr(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||bv,s[a])}function Kb(i,e,t){let n=this.cache,r=e.length,s=Ed(t,r);vr(n,s)||(i.uniform1iv(this.addr,s),xr(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Sv,s[a])}function $b(i,e,t){let n=this.cache,r=e.length,s=Ed(t,r);vr(n,s)||(i.uniform1iv(this.addr,s),xr(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Mv,s[a])}function Jb(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Ub;case 35666:return Fb;case 35674:return Nb;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return kb;case 35667:case 35671:return Ob;case 35668:case 35672:return Hb;case 35669:case 35673:return Vb;case 5125:return Gb;case 36294:return Wb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return $b}}var j0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}},em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jb(t.type)}},tm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Q0=/(\w+)(\])?(\[|\.)?/g;function lv(i,e){i.seq.push(e),i.map[e.id]=e}function Qb(i,e,t){let n=i.name,r=n.length;for(Q0.lastIndex=0;;){let s=Q0.exec(n),a=Q0.lastIndex,o=s[1],u=s[2]==="]",c=s[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===r){lv(t,c===void 0?new j0(o,i,e):new em(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new tm(o),lv(t,g)),t=g}}}var cc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Qb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function cv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jb=37297,eS=0;function tS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var uv=new kn;function nS(i){oi._getMatrix(uv,oi.workingColorSpace,i);let e=`mat3( ${uv.elements.map(t=>t.toFixed(4))} )`;switch(oi.getTransfer(i)){case jc:return[e,"LinearTransferOETF"];case vi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+tS(i.getShaderSource(e),a)}else return r}function iS(i,e){let t=nS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rS(i,e){let t;switch(e){case Df:t="Linear";break;case Uf:t="Reinhard";break;case Ff:t="Cineon";break;case Nf:t="ACESFilmic";break;case Bf:t="AgX";break;case rc:t="Neutral";break;case C1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bd=new Z;function sS(){oi.getLuminanceCoefficients(bd);let i=bd.x.toFixed(4),e=bd.y.toFixed(4),t=bd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Du).join(`
`)}function oS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Du(i){return i!==""}function fv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function nm(i){return i.replace(cS,hS)}var uS=new Map;function hS(i,e){let t=Gn[e];if(t===void 0){let n=uS.get(e);if(n!==void 0)t=Gn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nm(t)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(i){return i.replace(fS,dS)}function dS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function pS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===da&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nl:case il:e="ENVMAP_TYPE_CUBE";break;case Tu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===il&&(e="ENVMAP_MODE_REFRACTION"),e}function vS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case T0:e="ENVMAP_BLENDING_MULTIPLY";break;case A1:e="ENVMAP_BLENDING_MIX";break;case R1:e="ENVMAP_BLENDING_ADD";break}return e}function xS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _S(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,u=pS(t),c=mS(t),p=gS(t),g=vS(t),_=xS(t),x=aS(t),v=oS(s),A=r.createProgram(),E,y,W=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Du).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Du).join(`
`),y.length>0&&(y+=`
`)):(E=[mv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Du).join(`
`),y=[mv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==za?"#define TONE_MAPPING":"",t.toneMapping!==za?Gn.tonemapping_pars_fragment:"",t.toneMapping!==za?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gn.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),sS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Du).join(`
`)),a=nm(a),a=fv(a,t),a=dv(a,t),o=nm(o),o=fv(o,t),o=dv(o,t),a=pv(a),o=pv(o),t.isRawShaderMaterial!==!0&&(W=`#version 300 es
`,E=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let B=W+E+a,L=W+y+o,ee=cv(r,r.VERTEX_SHADER,B),X=cv(r,r.FRAGMENT_SHADER,L);r.attachShader(A,ee),r.attachShader(A,X),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function j(Q){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(A).trim(),de=r.getShaderInfoLog(ee).trim(),xe=r.getShaderInfoLog(X).trim(),ze=!0,ve=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(ze=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,ee,X);else{let et=hv(r,ee,"vertex"),fe=hv(r,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+G+`
`+et+`
`+fe)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(de===""||xe==="")&&(ve=!1);ve&&(Q.diagnostics={runnable:ze,programLog:G,vertexShader:{log:de,prefix:E},fragmentShader:{log:xe,prefix:y}})}r.deleteShader(ee),r.deleteShader(X),te=new cc(r,A),N=lS(r,A)}let te;this.getUniforms=function(){return te===void 0&&j(this),te};let N;this.getAttributes=function(){return N===void 0&&j(this),N};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(A,jb)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=ee,this.fragmentShader=X,this}var yS=0,im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rm(e),t.set(e,n)),n}},rm=class{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}};function MS(i,e,t,n,r,s,a){let o=new Kl,u=new im,c=new Set,p=[],g=r.logarithmicDepthBuffer,_=r.vertexTextures,x=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(N){return c.add(N),N===0?"uv":`uv${N}`}function E(N,U,Q,G,de){let xe=G.fog,ze=de.geometry,ve=N.isMeshStandardMaterial?G.environment:null,et=(N.isMeshStandardMaterial?t:e).get(N.envMap||ve),fe=et&&et.mapping===Tu?et.image.height:null,St=v[N.type];N.precision!==null&&(x=r.getMaxPrecision(N.precision),x!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",x,"instead."));let ht=ze.morphAttributes.position||ze.morphAttributes.normal||ze.morphAttributes.color,At=ht!==void 0?ht.length:0,Zt=0;ze.morphAttributes.position!==void 0&&(Zt=1),ze.morphAttributes.normal!==void 0&&(Zt=2),ze.morphAttributes.color!==void 0&&(Zt=3);let Cn,Be,ke,qt;if(St){let qn=ma[St];Cn=qn.vertexShader,Be=qn.fragmentShader}else Cn=N.vertexShader,Be=N.fragmentShader,u.update(N),ke=u.getVertexShaderID(N),qt=u.getFragmentShaderID(N);let gt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),xn=de.isInstancedMesh===!0,_n=de.isBatchedMesh===!0,Hn=!!N.map,Oe=!!N.matcap,pt=!!et,D=!!N.aoMap,Kt=!!N.lightMap,st=!!N.bumpMap,zt=!!N.normalMap,yt=!!N.displacementMap,kt=!!N.emissiveMap,bt=!!N.metalnessMap,k=!!N.roughnessMap,C=N.anisotropy>0,Y=N.clearcoat>0,Fe=N.dispersion>0,Ge=N.iridescence>0,Ie=N.sheen>0,Yt=N.transmission>0,Ne=C&&!!N.anisotropyMap,ft=Y&&!!N.clearcoatMap,Ln=Y&&!!N.clearcoatNormalMap,ot=Y&&!!N.clearcoatRoughnessMap,Ht=Ge&&!!N.iridescenceMap,Gt=Ge&&!!N.iridescenceThicknessMap,an=Ie&&!!N.sheenColorMap,nt=Ie&&!!N.sheenRoughnessMap,Un=!!N.specularMap,yn=!!N.specularColorMap,bn=!!N.specularIntensityMap,ce=Yt&&!!N.transmissionMap,mt=Yt&&!!N.thicknessMap,we=!!N.gradientMap,Xe=!!N.alphaMap,vt=N.alphaTest>0,dt=!!N.alphaHash,Nt=!!N.extensions,nn=za;N.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(nn=i.toneMapping);let Wn={shaderID:St,shaderType:N.type,shaderName:N.name,vertexShader:Cn,fragmentShader:Be,defines:N.defines,customVertexShaderID:ke,customFragmentShaderID:qt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:x,batching:_n,batchingColor:_n&&de._colorsTexture!==null,instancing:xn,instancingColor:xn&&de.instanceColor!==null,instancingMorph:xn&&de.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Xo,alphaToCoverage:!!N.alphaToCoverage,map:Hn,matcap:Oe,envMap:pt,envMapMode:pt&&et.mapping,envMapCubeUVHeight:fe,aoMap:D,lightMap:Kt,bumpMap:st,normalMap:zt,displacementMap:_&&yt,emissiveMap:kt,normalMapObjectSpace:zt&&N.normalMapType===D1,normalMapTangentSpace:zt&&N.normalMapType===z0,metalnessMap:bt,roughnessMap:k,anisotropy:C,anisotropyMap:Ne,clearcoat:Y,clearcoatMap:ft,clearcoatNormalMap:Ln,clearcoatRoughnessMap:ot,dispersion:Fe,iridescence:Ge,iridescenceMap:Ht,iridescenceThicknessMap:Gt,sheen:Ie,sheenColorMap:an,sheenRoughnessMap:nt,specularMap:Un,specularColorMap:yn,specularIntensityMap:bn,transmission:Yt,transmissionMap:ce,thicknessMap:mt,gradientMap:we,opaque:N.transparent===!1&&N.blending===Go&&N.alphaToCoverage===!1,alphaMap:Xe,alphaTest:vt,alphaHash:dt,combine:N.combine,mapUv:Hn&&A(N.map.channel),aoMapUv:D&&A(N.aoMap.channel),lightMapUv:Kt&&A(N.lightMap.channel),bumpMapUv:st&&A(N.bumpMap.channel),normalMapUv:zt&&A(N.normalMap.channel),displacementMapUv:yt&&A(N.displacementMap.channel),emissiveMapUv:kt&&A(N.emissiveMap.channel),metalnessMapUv:bt&&A(N.metalnessMap.channel),roughnessMapUv:k&&A(N.roughnessMap.channel),anisotropyMapUv:Ne&&A(N.anisotropyMap.channel),clearcoatMapUv:ft&&A(N.clearcoatMap.channel),clearcoatNormalMapUv:Ln&&A(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&A(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&A(N.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&A(N.iridescenceThicknessMap.channel),sheenColorMapUv:an&&A(N.sheenColorMap.channel),sheenRoughnessMapUv:nt&&A(N.sheenRoughnessMap.channel),specularMapUv:Un&&A(N.specularMap.channel),specularColorMapUv:yn&&A(N.specularColorMap.channel),specularIntensityMapUv:bn&&A(N.specularIntensityMap.channel),transmissionMapUv:ce&&A(N.transmissionMap.channel),thicknessMapUv:mt&&A(N.thicknessMap.channel),alphaMapUv:Xe&&A(N.alphaMap.channel),vertexTangents:!!ze.attributes.tangent&&(zt||C),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ze.attributes.color&&ze.attributes.color.itemSize===4,pointsUvs:de.isPoints===!0&&!!ze.attributes.uv&&(Hn||Xe),fog:!!xe,useFog:N.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Lt,skinning:de.isSkinnedMesh===!0,morphTargets:ze.morphAttributes.position!==void 0,morphNormals:ze.morphAttributes.normal!==void 0,morphColors:ze.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Zt,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:N.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:Hn&&N.map.isVideoTexture===!0&&oi.getTransfer(N.map.colorSpace)===vi,decodeVideoTextureEmissive:kt&&N.emissiveMap.isVideoTexture===!0&&oi.getTransfer(N.emissiveMap.colorSpace)===vi,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Gi,flipSided:N.side===cr,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Nt&&N.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&N.extensions.multiDraw===!0||_n)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Wn.vertexUv1s=c.has(1),Wn.vertexUv2s=c.has(2),Wn.vertexUv3s=c.has(3),c.clear(),Wn}function y(N){let U=[];if(N.shaderID?U.push(N.shaderID):(U.push(N.customVertexShaderID),U.push(N.customFragmentShaderID)),N.defines!==void 0)for(let Q in N.defines)U.push(Q),U.push(N.defines[Q]);return N.isRawShaderMaterial===!1&&(W(U,N),B(U,N),U.push(i.outputColorSpace)),U.push(N.customProgramCacheKey),U.join()}function W(N,U){N.push(U.precision),N.push(U.outputColorSpace),N.push(U.envMapMode),N.push(U.envMapCubeUVHeight),N.push(U.mapUv),N.push(U.alphaMapUv),N.push(U.lightMapUv),N.push(U.aoMapUv),N.push(U.bumpMapUv),N.push(U.normalMapUv),N.push(U.displacementMapUv),N.push(U.emissiveMapUv),N.push(U.metalnessMapUv),N.push(U.roughnessMapUv),N.push(U.anisotropyMapUv),N.push(U.clearcoatMapUv),N.push(U.clearcoatNormalMapUv),N.push(U.clearcoatRoughnessMapUv),N.push(U.iridescenceMapUv),N.push(U.iridescenceThicknessMapUv),N.push(U.sheenColorMapUv),N.push(U.sheenRoughnessMapUv),N.push(U.specularMapUv),N.push(U.specularColorMapUv),N.push(U.specularIntensityMapUv),N.push(U.transmissionMapUv),N.push(U.thicknessMapUv),N.push(U.combine),N.push(U.fogExp2),N.push(U.sizeAttenuation),N.push(U.morphTargetsCount),N.push(U.morphAttributeCount),N.push(U.numDirLights),N.push(U.numPointLights),N.push(U.numSpotLights),N.push(U.numSpotLightMaps),N.push(U.numHemiLights),N.push(U.numRectAreaLights),N.push(U.numDirLightShadows),N.push(U.numPointLightShadows),N.push(U.numSpotLightShadows),N.push(U.numSpotLightShadowsWithMaps),N.push(U.numLightProbes),N.push(U.shadowMapType),N.push(U.toneMapping),N.push(U.numClippingPlanes),N.push(U.numClipIntersection),N.push(U.depthPacking)}function B(N,U){o.disableAll(),U.supportsVertexTextures&&o.enable(0),U.instancing&&o.enable(1),U.instancingColor&&o.enable(2),U.instancingMorph&&o.enable(3),U.matcap&&o.enable(4),U.envMap&&o.enable(5),U.normalMapObjectSpace&&o.enable(6),U.normalMapTangentSpace&&o.enable(7),U.clearcoat&&o.enable(8),U.iridescence&&o.enable(9),U.alphaTest&&o.enable(10),U.vertexColors&&o.enable(11),U.vertexAlphas&&o.enable(12),U.vertexUv1s&&o.enable(13),U.vertexUv2s&&o.enable(14),U.vertexUv3s&&o.enable(15),U.vertexTangents&&o.enable(16),U.anisotropy&&o.enable(17),U.alphaHash&&o.enable(18),U.batching&&o.enable(19),U.dispersion&&o.enable(20),U.batchingColor&&o.enable(21),N.push(o.mask),o.disableAll(),U.fog&&o.enable(0),U.useFog&&o.enable(1),U.flatShading&&o.enable(2),U.logarithmicDepthBuffer&&o.enable(3),U.reverseDepthBuffer&&o.enable(4),U.skinning&&o.enable(5),U.morphTargets&&o.enable(6),U.morphNormals&&o.enable(7),U.morphColors&&o.enable(8),U.premultipliedAlpha&&o.enable(9),U.shadowMapEnabled&&o.enable(10),U.doubleSided&&o.enable(11),U.flipSided&&o.enable(12),U.useDepthPacking&&o.enable(13),U.dithering&&o.enable(14),U.transmission&&o.enable(15),U.sheen&&o.enable(16),U.opaque&&o.enable(17),U.pointsUvs&&o.enable(18),U.decodeVideoTexture&&o.enable(19),U.decodeVideoTextureEmissive&&o.enable(20),U.alphaToCoverage&&o.enable(21),N.push(o.mask)}function L(N){let U=v[N.type],Q;if(U){let G=ma[U];Q=Oa.clone(G.uniforms)}else Q=N.uniforms;return Q}function ee(N,U){let Q;for(let G=0,de=p.length;G<de;G++){let xe=p[G];if(xe.cacheKey===U){Q=xe,++Q.usedTimes;break}}return Q===void 0&&(Q=new _S(i,U,N,s),p.push(Q)),Q}function X(N){if(--N.usedTimes===0){let U=p.indexOf(N);p[U]=p[p.length-1],p.pop(),N.destroy()}}function j(N){u.remove(N)}function te(){u.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:L,acquireProgram:ee,releaseProgram:X,releaseShaderCache:j,programs:p,dispose:te}}function bS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function SS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(g,_,x,v,A,E){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:v,renderOrder:g.renderOrder,z:A,group:E},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=v,y.renderOrder=g.renderOrder,y.z=A,y.group=E),e++,y}function o(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.push(y):x.transparent===!0?r.push(y):t.push(y)}function u(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function c(g,_){t.length>1&&t.sort(g||SS),n.length>1&&n.sort(_||gv),r.length>1&&r.sort(_||gv)}function p(){for(let g=e,_=i.length;g<_;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:u,finish:p,sort:c}}function ES(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new vv,i.set(n,[a])):r>=s.length?(a=new vv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function wS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new fn};break;case"SpotLight":t={position:new Z,direction:new Z,color:new fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new fn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new fn,groundColor:new fn};break;case"RectAreaLight":t={color:new fn,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function TS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var AS=0;function RS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CS(i){let e=new wS,t=TS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let r=new Z,s=new Mi,a=new Mi;function o(c){let p=0,g=0,_=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let x=0,v=0,A=0,E=0,y=0,W=0,B=0,L=0,ee=0,X=0,j=0;c.sort(RS);for(let N=0,U=c.length;N<U;N++){let Q=c[N],G=Q.color,de=Q.intensity,xe=Q.distance,ze=Q.shadow&&Q.shadow.map?Q.shadow.map.texture:null;if(Q.isAmbientLight)p+=G.r*de,g+=G.g*de,_+=G.b*de;else if(Q.isLightProbe){for(let ve=0;ve<9;ve++)n.probe[ve].addScaledVector(Q.sh.coefficients[ve],de);j++}else if(Q.isDirectionalLight){let ve=e.get(Q);if(ve.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let et=Q.shadow,fe=t.get(Q);fe.shadowIntensity=et.intensity,fe.shadowBias=et.bias,fe.shadowNormalBias=et.normalBias,fe.shadowRadius=et.radius,fe.shadowMapSize=et.mapSize,n.directionalShadow[x]=fe,n.directionalShadowMap[x]=ze,n.directionalShadowMatrix[x]=Q.shadow.matrix,W++}n.directional[x]=ve,x++}else if(Q.isSpotLight){let ve=e.get(Q);ve.position.setFromMatrixPosition(Q.matrixWorld),ve.color.copy(G).multiplyScalar(de),ve.distance=xe,ve.coneCos=Math.cos(Q.angle),ve.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),ve.decay=Q.decay,n.spot[A]=ve;let et=Q.shadow;if(Q.map&&(n.spotLightMap[ee]=Q.map,ee++,et.updateMatrices(Q),Q.castShadow&&X++),n.spotLightMatrix[A]=et.matrix,Q.castShadow){let fe=t.get(Q);fe.shadowIntensity=et.intensity,fe.shadowBias=et.bias,fe.shadowNormalBias=et.normalBias,fe.shadowRadius=et.radius,fe.shadowMapSize=et.mapSize,n.spotShadow[A]=fe,n.spotShadowMap[A]=ze,L++}A++}else if(Q.isRectAreaLight){let ve=e.get(Q);ve.color.copy(G).multiplyScalar(de),ve.halfWidth.set(Q.width*.5,0,0),ve.halfHeight.set(0,Q.height*.5,0),n.rectArea[E]=ve,E++}else if(Q.isPointLight){let ve=e.get(Q);if(ve.color.copy(Q.color).multiplyScalar(Q.intensity),ve.distance=Q.distance,ve.decay=Q.decay,Q.castShadow){let et=Q.shadow,fe=t.get(Q);fe.shadowIntensity=et.intensity,fe.shadowBias=et.bias,fe.shadowNormalBias=et.normalBias,fe.shadowRadius=et.radius,fe.shadowMapSize=et.mapSize,fe.shadowCameraNear=et.camera.near,fe.shadowCameraFar=et.camera.far,n.pointShadow[v]=fe,n.pointShadowMap[v]=ze,n.pointShadowMatrix[v]=Q.shadow.matrix,B++}n.point[v]=ve,v++}else if(Q.isHemisphereLight){let ve=e.get(Q);ve.skyColor.copy(Q.color).multiplyScalar(de),ve.groundColor.copy(Q.groundColor).multiplyScalar(de),n.hemi[y]=ve,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;let te=n.hash;(te.directionalLength!==x||te.pointLength!==v||te.spotLength!==A||te.rectAreaLength!==E||te.hemiLength!==y||te.numDirectionalShadows!==W||te.numPointShadows!==B||te.numSpotShadows!==L||te.numSpotMaps!==ee||te.numLightProbes!==j)&&(n.directional.length=x,n.spot.length=A,n.rectArea.length=E,n.point.length=v,n.hemi.length=y,n.directionalShadow.length=W,n.directionalShadowMap.length=W,n.pointShadow.length=B,n.pointShadowMap.length=B,n.spotShadow.length=L,n.spotShadowMap.length=L,n.directionalShadowMatrix.length=W,n.pointShadowMatrix.length=B,n.spotLightMatrix.length=L+ee-X,n.spotLightMap.length=ee,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=j,te.directionalLength=x,te.pointLength=v,te.spotLength=A,te.rectAreaLength=E,te.hemiLength=y,te.numDirectionalShadows=W,te.numPointShadows=B,te.numSpotShadows=L,te.numSpotMaps=ee,te.numLightProbes=j,n.version=AS++)}function u(c,p){let g=0,_=0,x=0,v=0,A=0,E=p.matrixWorldInverse;for(let y=0,W=c.length;y<W;y++){let B=c[y];if(B.isDirectionalLight){let L=n.directional[g];L.direction.setFromMatrixPosition(B.matrixWorld),r.setFromMatrixPosition(B.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(E),g++}else if(B.isSpotLight){let L=n.spot[x];L.position.setFromMatrixPosition(B.matrixWorld),L.position.applyMatrix4(E),L.direction.setFromMatrixPosition(B.matrixWorld),r.setFromMatrixPosition(B.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(E),x++}else if(B.isRectAreaLight){let L=n.rectArea[v];L.position.setFromMatrixPosition(B.matrixWorld),L.position.applyMatrix4(E),a.identity(),s.copy(B.matrixWorld),s.premultiply(E),a.extractRotation(s),L.halfWidth.set(B.width*.5,0,0),L.halfHeight.set(0,B.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),v++}else if(B.isPointLight){let L=n.point[_];L.position.setFromMatrixPosition(B.matrixWorld),L.position.applyMatrix4(E),_++}else if(B.isHemisphereLight){let L=n.hemi[A];L.direction.setFromMatrixPosition(B.matrixWorld),L.direction.transformDirection(E),A++}}}return{setup:o,setupView:u,state:n}}function xv(i){let e=new CS(i),t=[],n=[];function r(p){c.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function PS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new xv(i),e.set(r,[o])):s>=a.length?(o=new xv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LS=`uniform sampler2D shadow_pass;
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
}`;function DS(i,e,t){let n=new Jl,r=new lt,s=new lt,a=new ii,o=new uf({depthPacking:L1}),u=new hf,c={},p=t.maxTextureSize,g={[Qs]:cr,[cr]:Qs,[Gi]:Gi},_=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:IS,fragmentShader:LS}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let v=new hi;v.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new On(v,_),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let y=this.type;this.render=function(X,j,te){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||X.length===0)return;let N=i.getRenderTarget(),U=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ea),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let de=y!==da&&this.type===da,xe=y===da&&this.type!==da;for(let ze=0,ve=X.length;ze<ve;ze++){let et=X[ze],fe=et.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;r.copy(fe.mapSize);let St=fe.getFrameExtents();if(r.multiply(St),s.copy(fe.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/St.x),r.x=s.x*St.x,fe.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/St.y),r.y=s.y*St.y,fe.mapSize.y=s.y)),fe.map===null||de===!0||xe===!0){let At=this.type!==da?{minFilter:qr,magFilter:qr}:{};fe.map!==null&&fe.map.dispose(),fe.map=new lr(r.x,r.y,At),fe.map.texture.name=et.name+".shadowMap",fe.camera.updateProjectionMatrix()}i.setRenderTarget(fe.map),i.clear();let ht=fe.getViewportCount();for(let At=0;At<ht;At++){let Zt=fe.getViewport(At);a.set(s.x*Zt.x,s.y*Zt.y,s.x*Zt.z,s.y*Zt.w),G.viewport(a),fe.updateMatrices(et,At),n=fe.getFrustum(),L(j,te,fe.camera,et,this.type)}fe.isPointLightShadow!==!0&&this.type===da&&W(fe,te),fe.needsUpdate=!1}y=this.type,E.needsUpdate=!1,i.setRenderTarget(N,U,Q)};function W(X,j){let te=e.update(A);_.defines.VSM_SAMPLES!==X.blurSamples&&(_.defines.VSM_SAMPLES=X.blurSamples,x.defines.VSM_SAMPLES=X.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new lr(r.x,r.y)),_.uniforms.shadow_pass.value=X.map.texture,_.uniforms.resolution.value=X.mapSize,_.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(j,null,te,_,A,null),x.uniforms.shadow_pass.value=X.mapPass.texture,x.uniforms.resolution.value=X.mapSize,x.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(j,null,te,x,A,null)}function B(X,j,te,N){let U=null,Q=te.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(Q!==void 0)U=Q;else if(U=te.isPointLight===!0?u:o,i.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0){let G=U.uuid,de=j.uuid,xe=c[G];xe===void 0&&(xe={},c[G]=xe);let ze=xe[de];ze===void 0&&(ze=U.clone(),xe[de]=ze,j.addEventListener("dispose",ee)),U=ze}if(U.visible=j.visible,U.wireframe=j.wireframe,N===da?U.side=j.shadowSide!==null?j.shadowSide:j.side:U.side=j.shadowSide!==null?j.shadowSide:g[j.side],U.alphaMap=j.alphaMap,U.alphaTest=j.alphaTest,U.map=j.map,U.clipShadows=j.clipShadows,U.clippingPlanes=j.clippingPlanes,U.clipIntersection=j.clipIntersection,U.displacementMap=j.displacementMap,U.displacementScale=j.displacementScale,U.displacementBias=j.displacementBias,U.wireframeLinewidth=j.wireframeLinewidth,U.linewidth=j.linewidth,te.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let G=i.properties.get(U);G.light=te}return U}function L(X,j,te,N,U){if(X.visible===!1)return;if(X.layers.test(j.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&U===da)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,X.matrixWorld);let de=e.update(X),xe=X.material;if(Array.isArray(xe)){let ze=de.groups;for(let ve=0,et=ze.length;ve<et;ve++){let fe=ze[ve],St=xe[fe.materialIndex];if(St&&St.visible){let ht=B(X,St,N,U);X.onBeforeShadow(i,X,j,te,de,ht,fe),i.renderBufferDirect(te,null,de,ht,X,fe),X.onAfterShadow(i,X,j,te,de,ht,fe)}}}else if(xe.visible){let ze=B(X,xe,N,U);X.onBeforeShadow(i,X,j,te,de,ze,null),i.renderBufferDirect(te,null,de,ze,X,null),X.onAfterShadow(i,X,j,te,de,ze,null)}}let G=X.children;for(let de=0,xe=G.length;de<xe;de++)L(G[de],j,te,N,U)}function ee(X){X.target.removeEventListener("dispose",ee);for(let te in c){let N=c[te],U=X.target.uuid;U in N&&(N[U].dispose(),delete N[U])}}}var US={[Tf]:Af,[Rf]:If,[Cf]:Lf,[Wo]:Pf,[Af]:Tf,[If]:Rf,[Lf]:Cf,[Pf]:Wo};function FS(i,e){function t(){let ce=!1,mt=new ii,we=null,Xe=new ii(0,0,0,0);return{setMask:function(vt){we!==vt&&!ce&&(i.colorMask(vt,vt,vt,vt),we=vt)},setLocked:function(vt){ce=vt},setClear:function(vt,dt,Nt,nn,Wn){Wn===!0&&(vt*=nn,dt*=nn,Nt*=nn),mt.set(vt,dt,Nt,nn),Xe.equals(mt)===!1&&(i.clearColor(vt,dt,Nt,nn),Xe.copy(mt))},reset:function(){ce=!1,we=null,Xe.set(-1,0,0,0)}}}function n(){let ce=!1,mt=!1,we=null,Xe=null,vt=null;return{setReversed:function(dt){if(mt!==dt){let Nt=e.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let nn=vt;vt=null,this.setClear(nn)}mt=dt},getReversed:function(){return mt},setTest:function(dt){dt?gt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(dt){we!==dt&&!ce&&(i.depthMask(dt),we=dt)},setFunc:function(dt){if(mt&&(dt=US[dt]),Xe!==dt){switch(dt){case Tf:i.depthFunc(i.NEVER);break;case Af:i.depthFunc(i.ALWAYS);break;case Rf:i.depthFunc(i.LESS);break;case Wo:i.depthFunc(i.LEQUAL);break;case Cf:i.depthFunc(i.EQUAL);break;case Pf:i.depthFunc(i.GEQUAL);break;case If:i.depthFunc(i.GREATER);break;case Lf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xe=dt}},setLocked:function(dt){ce=dt},setClear:function(dt){vt!==dt&&(mt&&(dt=1-dt),i.clearDepth(dt),vt=dt)},reset:function(){ce=!1,we=null,Xe=null,vt=null,mt=!1}}}function r(){let ce=!1,mt=null,we=null,Xe=null,vt=null,dt=null,Nt=null,nn=null,Wn=null;return{setTest:function(qn){ce||(qn?gt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(qn){mt!==qn&&!ce&&(i.stencilMask(qn),mt=qn)},setFunc:function(qn,Ki,ir){(we!==qn||Xe!==Ki||vt!==ir)&&(i.stencilFunc(qn,Ki,ir),we=qn,Xe=Ki,vt=ir)},setOp:function(qn,Ki,ir){(dt!==qn||Nt!==Ki||nn!==ir)&&(i.stencilOp(qn,Ki,ir),dt=qn,Nt=Ki,nn=ir)},setLocked:function(qn){ce=qn},setClear:function(qn){Wn!==qn&&(i.clearStencil(qn),Wn=qn)},reset:function(){ce=!1,mt=null,we=null,Xe=null,vt=null,dt=null,Nt=null,nn=null,Wn=null}}}let s=new t,a=new n,o=new r,u=new WeakMap,c=new WeakMap,p={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,W=null,B=null,L=null,ee=null,X=null,j=new fn(0,0,0),te=0,N=!1,U=null,Q=null,G=null,de=null,xe=null,ze=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ve=!1,et=0,fe=i.getParameter(i.VERSION);fe.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(fe)[1]),ve=et>=1):fe.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),ve=et>=2);let St=null,ht={},At=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Cn=new ii().fromArray(At),Be=new ii().fromArray(Zt);function ke(ce,mt,we,Xe){let vt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(ce,dt),i.texParameteri(ce,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ce,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<we;Nt++)ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Xe,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(mt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return dt}let qt={};qt[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(Wo),st(!1),zt(b0),gt(i.CULL_FACE),D(ea);function gt(ce){p[ce]!==!0&&(i.enable(ce),p[ce]=!0)}function Lt(ce){p[ce]!==!1&&(i.disable(ce),p[ce]=!1)}function xn(ce,mt){return g[ce]!==mt?(i.bindFramebuffer(ce,mt),g[ce]=mt,ce===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=mt),ce===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function _n(ce,mt){let we=x,Xe=!1;if(ce){we=_.get(mt),we===void 0&&(we=[],_.set(mt,we));let vt=ce.textures;if(we.length!==vt.length||we[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Nt=vt.length;dt<Nt;dt++)we[dt]=i.COLOR_ATTACHMENT0+dt;we.length=vt.length,Xe=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Xe=!0);Xe&&i.drawBuffers(we)}function Hn(ce){return v!==ce?(i.useProgram(ce),v=ce,!0):!1}let Oe={[po]:i.FUNC_ADD,[h1]:i.FUNC_SUBTRACT,[f1]:i.FUNC_REVERSE_SUBTRACT};Oe[d1]=i.MIN,Oe[p1]=i.MAX;let pt={[m1]:i.ZERO,[wf]:i.ONE,[g1]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[b1]:i.SRC_ALPHA_SATURATE,[y1]:i.DST_COLOR,[x1]:i.DST_ALPHA,[v1]:i.ONE_MINUS_SRC_COLOR,[ql]:i.ONE_MINUS_SRC_ALPHA,[M1]:i.ONE_MINUS_DST_COLOR,[_1]:i.ONE_MINUS_DST_ALPHA,[S1]:i.CONSTANT_COLOR,[E1]:i.ONE_MINUS_CONSTANT_COLOR,[w1]:i.CONSTANT_ALPHA,[T1]:i.ONE_MINUS_CONSTANT_ALPHA};function D(ce,mt,we,Xe,vt,dt,Nt,nn,Wn,qn){if(ce===ea){A===!0&&(Lt(i.BLEND),A=!1);return}if(A===!1&&(gt(i.BLEND),A=!0),ce!==Ef){if(ce!==E||qn!==N){if((y!==po||L!==po)&&(i.blendEquation(i.FUNC_ADD),y=po,L=po),qn)switch(ce){case Go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case w0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ce);break}else switch(ce){case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case w0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ce);break}W=null,B=null,ee=null,X=null,j.set(0,0,0),te=0,E=ce,N=qn}return}vt=vt||mt,dt=dt||we,Nt=Nt||Xe,(mt!==y||vt!==L)&&(i.blendEquationSeparate(Oe[mt],Oe[vt]),y=mt,L=vt),(we!==W||Xe!==B||dt!==ee||Nt!==X)&&(i.blendFuncSeparate(pt[we],pt[Xe],pt[dt],pt[Nt]),W=we,B=Xe,ee=dt,X=Nt),(nn.equals(j)===!1||Wn!==te)&&(i.blendColor(nn.r,nn.g,nn.b,Wn),j.copy(nn),te=Wn),E=ce,N=!1}function Kt(ce,mt){ce.side===Gi?Lt(i.CULL_FACE):gt(i.CULL_FACE);let we=ce.side===cr;mt&&(we=!we),st(we),ce.blending===Go&&ce.transparent===!1?D(ea):D(ce.blending,ce.blendEquation,ce.blendSrc,ce.blendDst,ce.blendEquationAlpha,ce.blendSrcAlpha,ce.blendDstAlpha,ce.blendColor,ce.blendAlpha,ce.premultipliedAlpha),a.setFunc(ce.depthFunc),a.setTest(ce.depthTest),a.setMask(ce.depthWrite),s.setMask(ce.colorWrite);let Xe=ce.stencilWrite;o.setTest(Xe),Xe&&(o.setMask(ce.stencilWriteMask),o.setFunc(ce.stencilFunc,ce.stencilRef,ce.stencilFuncMask),o.setOp(ce.stencilFail,ce.stencilZFail,ce.stencilZPass)),kt(ce.polygonOffset,ce.polygonOffsetFactor,ce.polygonOffsetUnits),ce.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(ce){U!==ce&&(ce?i.frontFace(i.CW):i.frontFace(i.CCW),U=ce)}function zt(ce){ce!==c1?(gt(i.CULL_FACE),ce!==Q&&(ce===b0?i.cullFace(i.BACK):ce===u1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),Q=ce}function yt(ce){ce!==G&&(ve&&i.lineWidth(ce),G=ce)}function kt(ce,mt,we){ce?(gt(i.POLYGON_OFFSET_FILL),(de!==mt||xe!==we)&&(i.polygonOffset(mt,we),de=mt,xe=we)):Lt(i.POLYGON_OFFSET_FILL)}function bt(ce){ce?gt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function k(ce){ce===void 0&&(ce=i.TEXTURE0+ze-1),St!==ce&&(i.activeTexture(ce),St=ce)}function C(ce,mt,we){we===void 0&&(St===null?we=i.TEXTURE0+ze-1:we=St);let Xe=ht[we];Xe===void 0&&(Xe={type:void 0,texture:void 0},ht[we]=Xe),(Xe.type!==ce||Xe.texture!==mt)&&(St!==we&&(i.activeTexture(we),St=we),i.bindTexture(ce,mt||qt[ce]),Xe.type=ce,Xe.texture=mt)}function Y(){let ce=ht[St];ce!==void 0&&ce.type!==void 0&&(i.bindTexture(ce.type,null),ce.type=void 0,ce.texture=void 0)}function Fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ie(){try{i.texSubImage2D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Yt(){try{i.texSubImage3D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ln(){try{i.texStorage2D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ht(){try{i.texImage2D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function an(ce){Cn.equals(ce)===!1&&(i.scissor(ce.x,ce.y,ce.z,ce.w),Cn.copy(ce))}function nt(ce){Be.equals(ce)===!1&&(i.viewport(ce.x,ce.y,ce.z,ce.w),Be.copy(ce))}function Un(ce,mt){let we=c.get(mt);we===void 0&&(we=new WeakMap,c.set(mt,we));let Xe=we.get(ce);Xe===void 0&&(Xe=i.getUniformBlockIndex(mt,ce.name),we.set(ce,Xe))}function yn(ce,mt){let Xe=c.get(mt).get(ce);u.get(mt)!==Xe&&(i.uniformBlockBinding(mt,Xe,ce.__bindingPointIndex),u.set(mt,Xe))}function bn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},St=null,ht={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,W=null,B=null,L=null,ee=null,X=null,j=new fn(0,0,0),te=0,N=!1,U=null,Q=null,G=null,de=null,xe=null,Cn.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:gt,disable:Lt,bindFramebuffer:xn,drawBuffers:_n,useProgram:Hn,setBlending:D,setMaterial:Kt,setFlipSided:st,setCullFace:zt,setLineWidth:yt,setPolygonOffset:kt,setScissorTest:bt,activeTexture:k,bindTexture:C,unbindTexture:Y,compressedTexImage2D:Fe,compressedTexImage3D:Ge,texImage2D:Ht,texImage3D:Gt,updateUBOMapping:Un,uniformBlockBinding:yn,texStorage2D:Ln,texStorage3D:ot,texSubImage2D:Ie,texSubImage3D:Yt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ft,scissor:an,viewport:nt,reset:bn}}function NS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,p=new WeakMap,g,_=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,C){return x?new OffscreenCanvas(k,C):Yl("canvas")}function A(k,C,Y){let Fe=1,Ge=bt(k);if((Ge.width>Y||Ge.height>Y)&&(Fe=Y/Math.max(Ge.width,Ge.height)),Fe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Ie=Math.floor(Fe*Ge.width),Yt=Math.floor(Fe*Ge.height);g===void 0&&(g=v(Ie,Yt));let Ne=C?v(Ie,Yt):g;return Ne.width=Ie,Ne.height=Yt,Ne.getContext("2d").drawImage(k,0,0,Ie,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ge.width+"x"+Ge.height+") to ("+Ie+"x"+Yt+")."),Ne}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ge.width+"x"+Ge.height+")."),k;return k}function E(k){return k.generateMipmaps}function y(k){i.generateMipmap(k)}function W(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(k,C,Y,Fe,Ge=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ie=C;if(C===i.RED&&(Y===i.FLOAT&&(Ie=i.R32F),Y===i.HALF_FLOAT&&(Ie=i.R16F),Y===i.UNSIGNED_BYTE&&(Ie=i.R8)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(Ie=i.R16UI),Y===i.UNSIGNED_INT&&(Ie=i.R32UI),Y===i.BYTE&&(Ie=i.R8I),Y===i.SHORT&&(Ie=i.R16I),Y===i.INT&&(Ie=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(Ie=i.RG32F),Y===i.HALF_FLOAT&&(Ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(Ie=i.RG8)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(Ie=i.RG16UI),Y===i.UNSIGNED_INT&&(Ie=i.RG32UI),Y===i.BYTE&&(Ie=i.RG8I),Y===i.SHORT&&(Ie=i.RG16I),Y===i.INT&&(Ie=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(Ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(Ie=i.RGB32UI),Y===i.BYTE&&(Ie=i.RGB8I),Y===i.SHORT&&(Ie=i.RGB16I),Y===i.INT&&(Ie=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(Ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(Ie=i.RGBA32UI),Y===i.BYTE&&(Ie=i.RGBA8I),Y===i.SHORT&&(Ie=i.RGBA16I),Y===i.INT&&(Ie=i.RGBA32I)),C===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(Ie=i.RGB9_E5),C===i.RGBA){let Yt=Ge?jc:oi.getTransfer(Fe);Y===i.FLOAT&&(Ie=i.RGBA32F),Y===i.HALF_FLOAT&&(Ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(Ie=Yt===vi?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(Ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(Ie=i.RGB5_A1)}return(Ie===i.R16F||Ie===i.R32F||Ie===i.RG16F||Ie===i.RG32F||Ie===i.RGBA16F||Ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ie}function L(k,C){let Y;return k?C===null||C===Eo||C===rl?Y=i.DEPTH24_STENCIL8:C===Ns?Y=i.DEPTH32F_STENCIL8:C===sc&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Eo||C===rl?Y=i.DEPTH_COMPONENT24:C===Ns?Y=i.DEPTH_COMPONENT32F:C===sc&&(Y=i.DEPTH_COMPONENT16),Y}function ee(k,C){return E(k)===!0||k.isFramebufferTexture&&k.minFilter!==qr&&k.minFilter!==Rs?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function X(k){let C=k.target;C.removeEventListener("dispose",X),te(C),C.isVideoTexture&&p.delete(C)}function j(k){let C=k.target;C.removeEventListener("dispose",j),U(C)}function te(k){let C=n.get(k);if(C.__webglInit===void 0)return;let Y=k.source,Fe=_.get(Y);if(Fe){let Ge=Fe[C.__cacheKey];Ge.usedTimes--,Ge.usedTimes===0&&N(k),Object.keys(Fe).length===0&&_.delete(Y)}n.remove(k)}function N(k){let C=n.get(k);i.deleteTexture(C.__webglTexture);let Y=k.source,Fe=_.get(Y);delete Fe[C.__cacheKey],a.memory.textures--}function U(k){let C=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Fe=0;Fe<6;Fe++){if(Array.isArray(C.__webglFramebuffer[Fe]))for(let Ge=0;Ge<C.__webglFramebuffer[Fe].length;Ge++)i.deleteFramebuffer(C.__webglFramebuffer[Fe][Ge]);else i.deleteFramebuffer(C.__webglFramebuffer[Fe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let Fe=0;Fe<C.__webglFramebuffer.length;Fe++)i.deleteFramebuffer(C.__webglFramebuffer[Fe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Fe=0;Fe<C.__webglColorRenderbuffer.length;Fe++)C.__webglColorRenderbuffer[Fe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Fe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=k.textures;for(let Fe=0,Ge=Y.length;Fe<Ge;Fe++){let Ie=n.get(Y[Fe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(Y[Fe])}n.remove(k)}let Q=0;function G(){Q=0}function de(){let k=Q;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),Q+=1,k}function xe(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function ze(k,C){let Y=n.get(k);if(k.isVideoTexture&&yt(k),k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){let Fe=k.image;if(Fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Be(Y,k,C);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function ve(k,C){let Y=n.get(k);if(k.version>0&&Y.__version!==k.version){Be(Y,k,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function et(k,C){let Y=n.get(k);if(k.version>0&&Y.__version!==k.version){Be(Y,k,C);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function fe(k,C){let Y=n.get(k);if(k.version>0&&Y.__version!==k.version){ke(Y,k,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let St={[Xl]:i.REPEAT,[ca]:i.CLAMP_TO_EDGE,[Zl]:i.MIRRORED_REPEAT},ht={[qr]:i.NEAREST,[P1]:i.NEAREST_MIPMAP_NEAREST,[Au]:i.NEAREST_MIPMAP_LINEAR,[Rs]:i.LINEAR,[Of]:i.LINEAR_MIPMAP_NEAREST,[So]:i.LINEAR_MIPMAP_LINEAR},At={[U1]:i.NEVER,[O1]:i.ALWAYS,[F1]:i.LESS,[k0]:i.LEQUAL,[N1]:i.EQUAL,[k1]:i.GEQUAL,[B1]:i.GREATER,[z1]:i.NOTEQUAL};function Zt(k,C){if(C.type===Ns&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Rs||C.magFilter===Of||C.magFilter===Au||C.magFilter===So||C.minFilter===Rs||C.minFilter===Of||C.minFilter===Au||C.minFilter===So)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,St[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,St[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,St[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ht[C.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ht[C.minFilter]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,At[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qr||C.minFilter!==Au&&C.minFilter!==So||C.type===Ns&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Cn(k,C){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",X));let Fe=C.source,Ge=_.get(Fe);Ge===void 0&&(Ge={},_.set(Fe,Ge));let Ie=xe(C);if(Ie!==k.__cacheKey){Ge[Ie]===void 0&&(Ge[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),Ge[Ie].usedTimes++;let Yt=Ge[k.__cacheKey];Yt!==void 0&&(Ge[k.__cacheKey].usedTimes--,Yt.usedTimes===0&&N(C)),k.__cacheKey=Ie,k.__webglTexture=Ge[Ie].texture}return Y}function Be(k,C,Y){let Fe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Fe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Fe=i.TEXTURE_3D);let Ge=Cn(k,C),Ie=C.source;t.bindTexture(Fe,k.__webglTexture,i.TEXTURE0+Y);let Yt=n.get(Ie);if(Ie.version!==Yt.__version||Ge===!0){t.activeTexture(i.TEXTURE0+Y);let Ne=oi.getPrimaries(oi.workingColorSpace),ft=C.colorSpace===ka?null:oi.getPrimaries(C.colorSpace),Ln=C.colorSpace===ka||Ne===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ln);let ot=A(C.image,!1,r.maxTextureSize);ot=kt(C,ot);let Ht=s.convert(C.format,C.colorSpace),Gt=s.convert(C.type),an=B(C.internalFormat,Ht,Gt,C.colorSpace,C.isVideoTexture);Zt(Fe,C);let nt,Un=C.mipmaps,yn=C.isVideoTexture!==!0,bn=Yt.__version===void 0||Ge===!0,ce=Ie.dataReady,mt=ee(C,ot);if(C.isDepthTexture)an=L(C.format===qo,C.type),bn&&(yn?t.texStorage2D(i.TEXTURE_2D,1,an,ot.width,ot.height):t.texImage2D(i.TEXTURE_2D,0,an,ot.width,ot.height,0,Ht,Gt,null));else if(C.isDataTexture)if(Un.length>0){yn&&bn&&t.texStorage2D(i.TEXTURE_2D,mt,an,Un[0].width,Un[0].height);for(let we=0,Xe=Un.length;we<Xe;we++)nt=Un[we],yn?ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,nt.width,nt.height,Ht,Gt,nt.data):t.texImage2D(i.TEXTURE_2D,we,an,nt.width,nt.height,0,Ht,Gt,nt.data);C.generateMipmaps=!1}else yn?(bn&&t.texStorage2D(i.TEXTURE_2D,mt,an,ot.width,ot.height),ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Ht,Gt,ot.data)):t.texImage2D(i.TEXTURE_2D,0,an,ot.width,ot.height,0,Ht,Gt,ot.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){yn&&bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,an,Un[0].width,Un[0].height,ot.depth);for(let we=0,Xe=Un.length;we<Xe;we++)if(nt=Un[we],C.format!==xs)if(Ht!==null)if(yn){if(ce)if(C.layerUpdates.size>0){let vt=X0(nt.width,nt.height,C.format,C.type);for(let dt of C.layerUpdates){let Nt=nt.data.subarray(dt*vt/nt.data.BYTES_PER_ELEMENT,(dt+1)*vt/nt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,dt,nt.width,nt.height,1,Ht,Nt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,nt.width,nt.height,ot.depth,Ht,nt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,an,nt.width,nt.height,ot.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yn?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,nt.width,nt.height,ot.depth,Ht,Gt,nt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,an,nt.width,nt.height,ot.depth,0,Ht,Gt,nt.data)}else{yn&&bn&&t.texStorage2D(i.TEXTURE_2D,mt,an,Un[0].width,Un[0].height);for(let we=0,Xe=Un.length;we<Xe;we++)nt=Un[we],C.format!==xs?Ht!==null?yn?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,nt.width,nt.height,Ht,nt.data):t.compressedTexImage2D(i.TEXTURE_2D,we,an,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yn?ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,nt.width,nt.height,Ht,Gt,nt.data):t.texImage2D(i.TEXTURE_2D,we,an,nt.width,nt.height,0,Ht,Gt,nt.data)}else if(C.isDataArrayTexture)if(yn){if(bn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,an,ot.width,ot.height,ot.depth),ce)if(C.layerUpdates.size>0){let we=X0(ot.width,ot.height,C.format,C.type);for(let Xe of C.layerUpdates){let vt=ot.data.subarray(Xe*we/ot.data.BYTES_PER_ELEMENT,(Xe+1)*we/ot.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ot.width,ot.height,1,Ht,Gt,vt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ht,Gt,ot.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,an,ot.width,ot.height,ot.depth,0,Ht,Gt,ot.data);else if(C.isData3DTexture)yn?(bn&&t.texStorage3D(i.TEXTURE_3D,mt,an,ot.width,ot.height,ot.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ht,Gt,ot.data)):t.texImage3D(i.TEXTURE_3D,0,an,ot.width,ot.height,ot.depth,0,Ht,Gt,ot.data);else if(C.isFramebufferTexture){if(bn)if(yn)t.texStorage2D(i.TEXTURE_2D,mt,an,ot.width,ot.height);else{let we=ot.width,Xe=ot.height;for(let vt=0;vt<mt;vt++)t.texImage2D(i.TEXTURE_2D,vt,an,we,Xe,0,Ht,Gt,null),we>>=1,Xe>>=1}}else if(Un.length>0){if(yn&&bn){let we=bt(Un[0]);t.texStorage2D(i.TEXTURE_2D,mt,an,we.width,we.height)}for(let we=0,Xe=Un.length;we<Xe;we++)nt=Un[we],yn?ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Ht,Gt,nt):t.texImage2D(i.TEXTURE_2D,we,an,Ht,Gt,nt);C.generateMipmaps=!1}else if(yn){if(bn){let we=bt(ot);t.texStorage2D(i.TEXTURE_2D,mt,an,we.width,we.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Gt,ot)}else t.texImage2D(i.TEXTURE_2D,0,an,Ht,Gt,ot);E(C)&&y(Fe),Yt.__version=Ie.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ke(k,C,Y){if(C.image.length!==6)return;let Fe=Cn(k,C),Ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Y);let Ie=n.get(Ge);if(Ge.version!==Ie.__version||Fe===!0){t.activeTexture(i.TEXTURE0+Y);let Yt=oi.getPrimaries(oi.workingColorSpace),Ne=C.colorSpace===ka?null:oi.getPrimaries(C.colorSpace),ft=C.colorSpace===ka||Yt===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ln=C.isCompressedTexture||C.image[0].isCompressedTexture,ot=C.image[0]&&C.image[0].isDataTexture,Ht=[];for(let Xe=0;Xe<6;Xe++)!Ln&&!ot?Ht[Xe]=A(C.image[Xe],!0,r.maxCubemapSize):Ht[Xe]=ot?C.image[Xe].image:C.image[Xe],Ht[Xe]=kt(C,Ht[Xe]);let Gt=Ht[0],an=s.convert(C.format,C.colorSpace),nt=s.convert(C.type),Un=B(C.internalFormat,an,nt,C.colorSpace),yn=C.isVideoTexture!==!0,bn=Ie.__version===void 0||Fe===!0,ce=Ge.dataReady,mt=ee(C,Gt);Zt(i.TEXTURE_CUBE_MAP,C);let we;if(Ln){yn&&bn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Un,Gt.width,Gt.height);for(let Xe=0;Xe<6;Xe++){we=Ht[Xe].mipmaps;for(let vt=0;vt<we.length;vt++){let dt=we[vt];C.format!==xs?an!==null?yn?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt,0,0,dt.width,dt.height,an,dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt,Un,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yn?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt,0,0,dt.width,dt.height,an,nt,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt,Un,dt.width,dt.height,0,an,nt,dt.data)}}}else{if(we=C.mipmaps,yn&&bn){we.length>0&&mt++;let Xe=bt(Ht[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Un,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(ot){yn?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Ht[Xe].width,Ht[Xe].height,an,nt,Ht[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Un,Ht[Xe].width,Ht[Xe].height,0,an,nt,Ht[Xe].data);for(let vt=0;vt<we.length;vt++){let Nt=we[vt].image[Xe].image;yn?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt+1,0,0,Nt.width,Nt.height,an,nt,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt+1,Un,Nt.width,Nt.height,0,an,nt,Nt.data)}}else{yn?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,an,nt,Ht[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Un,an,nt,Ht[Xe]);for(let vt=0;vt<we.length;vt++){let dt=we[vt];yn?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt+1,0,0,an,nt,dt.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,vt+1,Un,an,nt,dt.image[Xe])}}}E(C)&&y(i.TEXTURE_CUBE_MAP),Ie.__version=Ge.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function qt(k,C,Y,Fe,Ge,Ie){let Yt=s.convert(Y.format,Y.colorSpace),Ne=s.convert(Y.type),ft=B(Y.internalFormat,Yt,Ne,Y.colorSpace),Ln=n.get(C),ot=n.get(Y);if(ot.__renderTarget=C,!Ln.__hasExternalTextures){let Ht=Math.max(1,C.width>>Ie),Gt=Math.max(1,C.height>>Ie);Ge===i.TEXTURE_3D||Ge===i.TEXTURE_2D_ARRAY?t.texImage3D(Ge,Ie,ft,Ht,Gt,C.depth,0,Yt,Ne,null):t.texImage2D(Ge,Ie,ft,Ht,Gt,0,Yt,Ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,Ge,ot.__webglTexture,0,st(C)):(Ge===i.TEXTURE_2D||Ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Fe,Ge,ot.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(k,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){let Fe=C.depthTexture,Ge=Fe&&Fe.isDepthTexture?Fe.type:null,Ie=L(C.stencilBuffer,Ge),Yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=st(C);zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ie,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,k)}else{let Fe=C.textures;for(let Ge=0;Ge<Fe.length;Ge++){let Ie=Fe[Ge],Yt=s.convert(Ie.format,Ie.colorSpace),Ne=s.convert(Ie.type),ft=B(Ie.internalFormat,Yt,Ne,Ie.colorSpace),Ln=st(C);Y&&zt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ln,ft,C.width,C.height):zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ln,ft,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ft,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(k,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Fe=n.get(C.depthTexture);Fe.__renderTarget=C,(!Fe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ze(C.depthTexture,0);let Ge=Fe.__webglTexture,Ie=st(C);if(C.depthTexture.format===Vo)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ge,0);else if(C.depthTexture.format===qo)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ge,0);else throw new Error("Unknown depthTexture format")}function xn(k){let C=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let Fe=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Fe){let Ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Fe.removeEventListener("dispose",Ge)};Fe.addEventListener("dispose",Ge),C.__depthDisposeCallback=Ge}C.__boundDepthTexture=Fe}if(k.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Lt(C.__webglFramebuffer,k)}else if(Y){C.__webglDepthbuffer=[];for(let Fe=0;Fe<6;Fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Fe]),C.__webglDepthbuffer[Fe]===void 0)C.__webglDepthbuffer[Fe]=i.createRenderbuffer(),gt(C.__webglDepthbuffer[Fe],k,!1);else{let Ge=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=C.__webglDepthbuffer[Fe];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,Ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),gt(C.__webglDepthbuffer,k,!1);else{let Fe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,Ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(k,C,Y){let Fe=n.get(k);C!==void 0&&qt(Fe.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&xn(k)}function Hn(k){let C=k.texture,Y=n.get(k),Fe=n.get(C);k.addEventListener("dispose",j);let Ge=k.textures,Ie=k.isWebGLCubeRenderTarget===!0,Yt=Ge.length>1;if(Yt||(Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture()),Fe.__version=C.version,a.memory.textures++),Ie){Y.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[Ne]=[];for(let ft=0;ft<C.mipmaps.length;ft++)Y.__webglFramebuffer[Ne][ft]=i.createFramebuffer()}else Y.__webglFramebuffer[Ne]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ne=0;Ne<C.mipmaps.length;Ne++)Y.__webglFramebuffer[Ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let Ne=0,ft=Ge.length;Ne<ft;Ne++){let Ln=n.get(Ge[Ne]);Ln.__webglTexture===void 0&&(Ln.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&zt(k)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ne=0;Ne<Ge.length;Ne++){let ft=Ge[Ne];Y.__webglColorRenderbuffer[Ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ne]);let Ln=s.convert(ft.format,ft.colorSpace),ot=s.convert(ft.type),Ht=B(ft.internalFormat,Ln,ot,ft.colorSpace,k.isXRRenderTarget===!0),Gt=st(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ht,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Fe.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,C);for(let Ne=0;Ne<6;Ne++)if(C.mipmaps&&C.mipmaps.length>0)for(let ft=0;ft<C.mipmaps.length;ft++)qt(Y.__webglFramebuffer[Ne][ft],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,ft);else qt(Y.__webglFramebuffer[Ne],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);E(C)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Yt){for(let Ne=0,ft=Ge.length;Ne<ft;Ne++){let Ln=Ge[Ne],ot=n.get(Ln);t.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Zt(i.TEXTURE_2D,Ln),qt(Y.__webglFramebuffer,k,Ln,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,0),E(Ln)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Ne=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ne=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Fe.__webglTexture),Zt(Ne,C),C.mipmaps&&C.mipmaps.length>0)for(let ft=0;ft<C.mipmaps.length;ft++)qt(Y.__webglFramebuffer[ft],k,C,i.COLOR_ATTACHMENT0,Ne,ft);else qt(Y.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,Ne,0);E(C)&&y(Ne),t.unbindTexture()}k.depthBuffer&&xn(k)}function Oe(k){let C=k.textures;for(let Y=0,Fe=C.length;Y<Fe;Y++){let Ge=C[Y];if(E(Ge)){let Ie=W(k),Yt=n.get(Ge).__webglTexture;t.bindTexture(Ie,Yt),y(Ie),t.unbindTexture()}}}let pt=[],D=[];function Kt(k){if(k.samples>0){if(zt(k)===!1){let C=k.textures,Y=k.width,Fe=k.height,Ge=i.COLOR_BUFFER_BIT,Ie=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(k),Ne=C.length>1;if(Ne)for(let ft=0;ft<C.length;ft++)t.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let ft=0;ft<C.length;ft++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Ge|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Ge|=i.STENCIL_BUFFER_BIT)),Ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[ft]);let Ln=n.get(C[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ln,0)}i.blitFramebuffer(0,0,Y,Fe,0,0,Y,Fe,Ge,i.NEAREST),u===!0&&(pt.length=0,D.length=0,pt.push(i.COLOR_ATTACHMENT0+ft),k.depthBuffer&&k.resolveDepthBuffer===!1&&(pt.push(Ie),D.push(Ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ne)for(let ft=0;ft<C.length;ft++){t.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[ft]);let Ln=n.get(C[ft]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ln,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&u){let C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function st(k){return Math.min(r.maxSamples,k.samples)}function zt(k){let C=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function yt(k){let C=a.render.frame;p.get(k)!==C&&(p.set(k,C),k.update())}function kt(k,C){let Y=k.colorSpace,Fe=k.format,Ge=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==Xo&&Y!==ka&&(oi.getTransfer(Y)===vi?(Fe!==xs||Ge!==pa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function bt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=G,this.setTexture2D=ze,this.setTexture2DArray=ve,this.setTexture3D=et,this.setTextureCube=fe,this.rebindTextures=_n,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=zt}function BS(i,e){function t(n,r=ka){let s,a=oi.getTransfer(r);if(n===pa)return i.UNSIGNED_BYTE;if(n===Vf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===P0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===R0)return i.BYTE;if(n===C0)return i.SHORT;if(n===sc)return i.UNSIGNED_SHORT;if(n===Hf)return i.INT;if(n===Eo)return i.UNSIGNED_INT;if(n===Ns)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===I0)return i.ALPHA;if(n===L0)return i.RGB;if(n===xs)return i.RGBA;if(n===D0)return i.LUMINANCE;if(n===U0)return i.LUMINANCE_ALPHA;if(n===Vo)return i.DEPTH_COMPONENT;if(n===qo)return i.DEPTH_STENCIL;if(n===F0)return i.RED;if(n===Wf)return i.RED_INTEGER;if(n===N0)return i.RG;if(n===qf)return i.RG_INTEGER;if(n===Xf)return i.RGBA_INTEGER;if(n===Ru||n===Cu||n===Pu||n===Iu)if(a===vi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ru)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ru)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Iu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zf||n===Yf||n===Kf||n===$f)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$f)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jf||n===Qf||n===jf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jf||n===Qf)return a===vi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jf)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===ad||n===od||n===ld||n===cd||n===ud||n===hd||n===fd||n===dd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ed)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===td)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===id)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ad)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===od)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ld)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ud)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dd)return a===vi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lu||n===pd||n===md)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Lu)return a===vi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===md)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===B0||n===gd||n===vd||n===xd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Lu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zS={type:"move"},Uu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let E=t.getJointPose(A,n),y=this._getHandJoint(c,A);E!==null&&(y.matrix.fromArray(E.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=E.radius),y.visible=E!==null}let p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,v=.005;c.inputState.pinching&&_>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zS)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ss;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OS=`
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

}`,sm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new gr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:kS,fragmentShader:OS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},am=class extends Na{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",u=1,c=null,p=null,g=null,_=null,x=null,v=null,A=new sm,E=t.getContextAttributes(),y=null,W=null,B=[],L=[],ee=new lt,X=null,j=new Ur;j.viewport=new ii;let te=new Ur;te.viewport=new ii;let N=[j,te],U=new bf,Q=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Be){let ke=B[Be];return ke===void 0&&(ke=new Uu,B[Be]=ke),ke.getTargetRaySpace()},this.getControllerGrip=function(Be){let ke=B[Be];return ke===void 0&&(ke=new Uu,B[Be]=ke),ke.getGripSpace()},this.getHand=function(Be){let ke=B[Be];return ke===void 0&&(ke=new Uu,B[Be]=ke),ke.getHandSpace()};function de(Be){let ke=L.indexOf(Be.inputSource);if(ke===-1)return;let qt=B[ke];qt!==void 0&&(qt.update(Be.inputSource,Be.frame,c||a),qt.dispatchEvent({type:Be.type,data:Be.inputSource}))}function xe(){r.removeEventListener("select",de),r.removeEventListener("selectstart",de),r.removeEventListener("selectend",de),r.removeEventListener("squeeze",de),r.removeEventListener("squeezestart",de),r.removeEventListener("squeezeend",de),r.removeEventListener("end",xe),r.removeEventListener("inputsourceschange",ze);for(let Be=0;Be<B.length;Be++){let ke=L[Be];ke!==null&&(L[Be]=null,B[Be].disconnect(ke))}Q=null,G=null,A.reset(),e.setRenderTarget(y),x=null,_=null,g=null,r=null,W=null,Cn.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Be){s=Be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Be){o=Be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Be){c=Be},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Be){if(r=Be,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",de),r.addEventListener("selectstart",de),r.addEventListener("selectend",de),r.addEventListener("squeeze",de),r.addEventListener("squeezestart",de),r.addEventListener("squeezeend",de),r.addEventListener("end",xe),r.addEventListener("inputsourceschange",ze),E.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(ee),r.renderState.layers===void 0){let ke={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),W=new lr(x.framebufferWidth,x.framebufferHeight,{format:xs,type:pa,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let ke=null,qt=null,gt=null;E.depth&&(gt=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=E.stencil?qo:Vo,qt=E.stencil?rl:Eo);let Lt={colorFormat:t.RGBA8,depthFormat:gt,scaleFactor:s};g=new XRWebGLBinding(r,t),_=g.createProjectionLayer(Lt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),W=new lr(_.textureWidth,_.textureHeight,{format:xs,type:pa,depthTexture:new cu(_.textureWidth,_.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}W.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await r.requestReferenceSpace(o),Cn.setContext(r),Cn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ze(Be){for(let ke=0;ke<Be.removed.length;ke++){let qt=Be.removed[ke],gt=L.indexOf(qt);gt>=0&&(L[gt]=null,B[gt].disconnect(qt))}for(let ke=0;ke<Be.added.length;ke++){let qt=Be.added[ke],gt=L.indexOf(qt);if(gt===-1){for(let xn=0;xn<B.length;xn++)if(xn>=L.length){L.push(qt),gt=xn;break}else if(L[xn]===null){L[xn]=qt,gt=xn;break}if(gt===-1)break}let Lt=B[gt];Lt&&Lt.connect(qt)}}let ve=new Z,et=new Z;function fe(Be,ke,qt){ve.setFromMatrixPosition(ke.matrixWorld),et.setFromMatrixPosition(qt.matrixWorld);let gt=ve.distanceTo(et),Lt=ke.projectionMatrix.elements,xn=qt.projectionMatrix.elements,_n=Lt[14]/(Lt[10]-1),Hn=Lt[14]/(Lt[10]+1),Oe=(Lt[9]+1)/Lt[5],pt=(Lt[9]-1)/Lt[5],D=(Lt[8]-1)/Lt[0],Kt=(xn[8]+1)/xn[0],st=_n*D,zt=_n*Kt,yt=gt/(-D+Kt),kt=yt*-D;if(ke.matrixWorld.decompose(Be.position,Be.quaternion,Be.scale),Be.translateX(kt),Be.translateZ(yt),Be.matrixWorld.compose(Be.position,Be.quaternion,Be.scale),Be.matrixWorldInverse.copy(Be.matrixWorld).invert(),Lt[10]===-1)Be.projectionMatrix.copy(ke.projectionMatrix),Be.projectionMatrixInverse.copy(ke.projectionMatrixInverse);else{let bt=_n+yt,k=Hn+yt,C=st-kt,Y=zt+(gt-kt),Fe=Oe*Hn/k*bt,Ge=pt*Hn/k*bt;Be.projectionMatrix.makePerspective(C,Y,Fe,Ge,bt,k),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert()}}function St(Be,ke){ke===null?Be.matrixWorld.copy(Be.matrix):Be.matrixWorld.multiplyMatrices(ke.matrixWorld,Be.matrix),Be.matrixWorldInverse.copy(Be.matrixWorld).invert()}this.updateCamera=function(Be){if(r===null)return;let ke=Be.near,qt=Be.far;A.texture!==null&&(A.depthNear>0&&(ke=A.depthNear),A.depthFar>0&&(qt=A.depthFar)),U.near=te.near=j.near=ke,U.far=te.far=j.far=qt,(Q!==U.near||G!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),Q=U.near,G=U.far),j.layers.mask=Be.layers.mask|2,te.layers.mask=Be.layers.mask|4,U.layers.mask=j.layers.mask|te.layers.mask;let gt=Be.parent,Lt=U.cameras;St(U,gt);for(let xn=0;xn<Lt.length;xn++)St(Lt[xn],gt);Lt.length===2?fe(U,j,te):U.projectionMatrix.copy(j.projectionMatrix),ht(Be,U,gt)};function ht(Be,ke,qt){qt===null?Be.matrix.copy(ke.matrixWorld):(Be.matrix.copy(qt.matrixWorld),Be.matrix.invert(),Be.matrix.multiply(ke.matrixWorld)),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.updateMatrixWorld(!0),Be.projectionMatrix.copy(ke.projectionMatrix),Be.projectionMatrixInverse.copy(ke.projectionMatrixInverse),Be.isPerspectiveCamera&&(Be.fov=Yh*2*Math.atan(1/Be.projectionMatrix.elements[5]),Be.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&x===null))return u},this.setFoveation=function(Be){u=Be,_!==null&&(_.fixedFoveation=Be),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Be)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(U)};let At=null;function Zt(Be,ke){if(p=ke.getViewerPose(c||a),v=ke,p!==null){let qt=p.views;x!==null&&(e.setRenderTargetFramebuffer(W,x.framebuffer),e.setRenderTarget(W));let gt=!1;qt.length!==U.cameras.length&&(U.cameras.length=0,gt=!0);for(let xn=0;xn<qt.length;xn++){let _n=qt[xn],Hn=null;if(x!==null)Hn=x.getViewport(_n);else{let pt=g.getViewSubImage(_,_n);Hn=pt.viewport,xn===0&&(e.setRenderTargetTextures(W,pt.colorTexture,_.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(W))}let Oe=N[xn];Oe===void 0&&(Oe=new Ur,Oe.layers.enable(xn),Oe.viewport=new ii,N[xn]=Oe),Oe.matrix.fromArray(_n.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(_n.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Hn.x,Hn.y,Hn.width,Hn.height),xn===0&&(U.matrix.copy(Oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),gt===!0&&U.cameras.push(Oe)}let Lt=r.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let xn=g.getDepthInformation(qt[0]);xn&&xn.isValid&&xn.texture&&A.init(e,xn,r.renderState)}}for(let qt=0;qt<B.length;qt++){let gt=L[qt],Lt=B[qt];gt!==null&&Lt!==void 0&&Lt.update(gt,ke,c||a)}At&&At(Be,ke),ke.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ke}),v=null}let Cn=new _v;Cn.setAnimationLoop(Zt),this.setAnimationLoop=function(Be){At=Be},this.dispose=function(){}}},ll=new rs,HS=new Mi;function VS(i,e){function t(E,y){E.matrixAutoUpdate===!0&&E.updateMatrix(),y.value.copy(E.matrix)}function n(E,y){y.color.getRGB(E.fogColor.value,V0(i)),y.isFog?(E.fogNear.value=y.near,E.fogFar.value=y.far):y.isFogExp2&&(E.fogDensity.value=y.density)}function r(E,y,W,B,L){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(E,y):y.isMeshToonMaterial?(s(E,y),g(E,y)):y.isMeshPhongMaterial?(s(E,y),p(E,y)):y.isMeshStandardMaterial?(s(E,y),_(E,y),y.isMeshPhysicalMaterial&&x(E,y,L)):y.isMeshMatcapMaterial?(s(E,y),v(E,y)):y.isMeshDepthMaterial?s(E,y):y.isMeshDistanceMaterial?(s(E,y),A(E,y)):y.isMeshNormalMaterial?s(E,y):y.isLineBasicMaterial?(a(E,y),y.isLineDashedMaterial&&o(E,y)):y.isPointsMaterial?u(E,y,W,B):y.isSpriteMaterial?c(E,y):y.isShadowMaterial?(E.color.value.copy(y.color),E.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(E,y){E.opacity.value=y.opacity,y.color&&E.diffuse.value.copy(y.color),y.emissive&&E.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.bumpMap&&(E.bumpMap.value=y.bumpMap,t(y.bumpMap,E.bumpMapTransform),E.bumpScale.value=y.bumpScale,y.side===cr&&(E.bumpScale.value*=-1)),y.normalMap&&(E.normalMap.value=y.normalMap,t(y.normalMap,E.normalMapTransform),E.normalScale.value.copy(y.normalScale),y.side===cr&&E.normalScale.value.negate()),y.displacementMap&&(E.displacementMap.value=y.displacementMap,t(y.displacementMap,E.displacementMapTransform),E.displacementScale.value=y.displacementScale,E.displacementBias.value=y.displacementBias),y.emissiveMap&&(E.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,E.emissiveMapTransform)),y.specularMap&&(E.specularMap.value=y.specularMap,t(y.specularMap,E.specularMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest);let W=e.get(y),B=W.envMap,L=W.envMapRotation;B&&(E.envMap.value=B,ll.copy(L),ll.x*=-1,ll.y*=-1,ll.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(ll.y*=-1,ll.z*=-1),E.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(ll)),E.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=y.reflectivity,E.ior.value=y.ior,E.refractionRatio.value=y.refractionRatio),y.lightMap&&(E.lightMap.value=y.lightMap,E.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,E.lightMapTransform)),y.aoMap&&(E.aoMap.value=y.aoMap,E.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,E.aoMapTransform))}function a(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform))}function o(E,y){E.dashSize.value=y.dashSize,E.totalSize.value=y.dashSize+y.gapSize,E.scale.value=y.scale}function u(E,y,W,B){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.size.value=y.size*W,E.scale.value=B*.5,y.map&&(E.map.value=y.map,t(y.map,E.uvTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function c(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.rotation.value=y.rotation,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function p(E,y){E.specular.value.copy(y.specular),E.shininess.value=Math.max(y.shininess,1e-4)}function g(E,y){y.gradientMap&&(E.gradientMap.value=y.gradientMap)}function _(E,y){E.metalness.value=y.metalness,y.metalnessMap&&(E.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,E.metalnessMapTransform)),E.roughness.value=y.roughness,y.roughnessMap&&(E.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,E.roughnessMapTransform)),y.envMap&&(E.envMapIntensity.value=y.envMapIntensity)}function x(E,y,W){E.ior.value=y.ior,y.sheen>0&&(E.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),E.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(E.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,E.sheenColorMapTransform)),y.sheenRoughnessMap&&(E.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,E.sheenRoughnessMapTransform))),y.clearcoat>0&&(E.clearcoat.value=y.clearcoat,E.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(E.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,E.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(E.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===cr&&E.clearcoatNormalScale.value.negate())),y.dispersion>0&&(E.dispersion.value=y.dispersion),y.iridescence>0&&(E.iridescence.value=y.iridescence,E.iridescenceIOR.value=y.iridescenceIOR,E.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(E.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,E.iridescenceMapTransform)),y.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),y.transmission>0&&(E.transmission.value=y.transmission,E.transmissionSamplerMap.value=W.texture,E.transmissionSamplerSize.value.set(W.width,W.height),y.transmissionMap&&(E.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,E.transmissionMapTransform)),E.thickness.value=y.thickness,y.thicknessMap&&(E.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=y.attenuationDistance,E.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(E.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(E.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=y.specularIntensity,E.specularColor.value.copy(y.specularColor),y.specularColorMap&&(E.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,E.specularColorMapTransform)),y.specularIntensityMap&&(E.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,E.specularIntensityMapTransform))}function v(E,y){y.matcap&&(E.matcap.value=y.matcap)}function A(E,y){let W=e.get(y).light;E.referencePosition.value.setFromMatrixPosition(W.matrixWorld),E.nearDistance.value=W.shadow.camera.near,E.farDistance.value=W.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function GS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(W,B){let L=B.program;n.uniformBlockBinding(W,L)}function c(W,B){let L=r[W.id];L===void 0&&(v(W),L=p(W),r[W.id]=L,W.addEventListener("dispose",E));let ee=B.program;n.updateUBOMapping(W,ee);let X=e.render.frame;s[W.id]!==X&&(_(W),s[W.id]=X)}function p(W){let B=g();W.__bindingPointIndex=B;let L=i.createBuffer(),ee=W.__size,X=W.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,ee,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,B,L),L}function g(){for(let W=0;W<o;W++)if(a.indexOf(W)===-1)return a.push(W),W;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(W){let B=r[W.id],L=W.uniforms,ee=W.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let X=0,j=L.length;X<j;X++){let te=Array.isArray(L[X])?L[X]:[L[X]];for(let N=0,U=te.length;N<U;N++){let Q=te[N];if(x(Q,X,N,ee)===!0){let G=Q.__offset,de=Array.isArray(Q.value)?Q.value:[Q.value],xe=0;for(let ze=0;ze<de.length;ze++){let ve=de[ze],et=A(ve);typeof ve=="number"||typeof ve=="boolean"?(Q.__data[0]=ve,i.bufferSubData(i.UNIFORM_BUFFER,G+xe,Q.__data)):ve.isMatrix3?(Q.__data[0]=ve.elements[0],Q.__data[1]=ve.elements[1],Q.__data[2]=ve.elements[2],Q.__data[3]=0,Q.__data[4]=ve.elements[3],Q.__data[5]=ve.elements[4],Q.__data[6]=ve.elements[5],Q.__data[7]=0,Q.__data[8]=ve.elements[6],Q.__data[9]=ve.elements[7],Q.__data[10]=ve.elements[8],Q.__data[11]=0):(ve.toArray(Q.__data,xe),xe+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,Q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(W,B,L,ee){let X=W.value,j=B+"_"+L;if(ee[j]===void 0)return typeof X=="number"||typeof X=="boolean"?ee[j]=X:ee[j]=X.clone(),!0;{let te=ee[j];if(typeof X=="number"||typeof X=="boolean"){if(te!==X)return ee[j]=X,!0}else if(te.equals(X)===!1)return te.copy(X),!0}return!1}function v(W){let B=W.uniforms,L=0,ee=16;for(let j=0,te=B.length;j<te;j++){let N=Array.isArray(B[j])?B[j]:[B[j]];for(let U=0,Q=N.length;U<Q;U++){let G=N[U],de=Array.isArray(G.value)?G.value:[G.value];for(let xe=0,ze=de.length;xe<ze;xe++){let ve=de[xe],et=A(ve),fe=L%ee,St=fe%et.boundary,ht=fe+St;L+=St,ht!==0&&ee-ht<et.storage&&(L+=ee-ht),G.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=L,L+=et.storage}}}let X=L%ee;return X>0&&(L+=ee-X),W.__size=L,W.__cache={},this}function A(W){let B={boundary:0,storage:0};return typeof W=="number"||typeof W=="boolean"?(B.boundary=4,B.storage=4):W.isVector2?(B.boundary=8,B.storage=8):W.isVector3||W.isColor?(B.boundary=16,B.storage=12):W.isVector4?(B.boundary=16,B.storage=16):W.isMatrix3?(B.boundary=48,B.storage=48):W.isMatrix4?(B.boundary=64,B.storage=64):W.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",W),B}function E(W){let B=W.target;B.removeEventListener("dispose",E);let L=a.indexOf(B.__bindingPointIndex);a.splice(L,1),i.deleteBuffer(r[B.id]),delete r[B.id],delete s[B.id]}function y(){for(let W in r)i.deleteBuffer(r[W]);a=[],r={},s={}}return{bind:u,update:c,dispose:y}}var Sd=class{constructor(e={}){let{canvas:t=H1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=new Uint32Array(4),A=new Int32Array(4),E=null,y=null,W=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zi,this.toneMapping=za,this.toneMappingExposure=1;let L=this,ee=!1,X=0,j=0,te=null,N=-1,U=null,Q=new ii,G=new ii,de=null,xe=new fn(0),ze=0,ve=t.width,et=t.height,fe=1,St=null,ht=null,At=new ii(0,0,ve,et),Zt=new ii(0,0,ve,et),Cn=!1,Be=new Jl,ke=!1,qt=!1,gt=new Mi,Lt=new Mi,xn=new Z,_n=new ii,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function pt(){return te===null?fe:1}let D=n;function Kt(I,re){return t.getContext(I,re)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",dt,!1),D===null){let re="webgl2";if(D=Kt(re,I),D===null)throw Kt(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let st,zt,yt,kt,bt,k,C,Y,Fe,Ge,Ie,Yt,Ne,ft,Ln,ot,Ht,Gt,an,nt,Un,yn,bn,ce;function mt(){st=new ab(D),st.init(),yn=new BS(D,st),zt=new eb(D,st,e,yn),yt=new FS(D,st),zt.reverseDepthBuffer&&_&&yt.buffers.depth.setReversed(!0),kt=new cb(D),bt=new bS,k=new NS(D,st,yt,bt,zt,yn,kt),C=new nb(L),Y=new sb(L),Fe=new gy(D),bn=new QM(D,Fe),Ge=new ob(D,Fe,kt,bn),Ie=new hb(D,Ge,Fe,kt),an=new ub(D,zt,k),ot=new tb(bt),Yt=new MS(L,C,Y,st,zt,bn,ot),Ne=new VS(L,bt),ft=new ES,Ln=new PS(st),Gt=new JM(L,C,Y,yt,Ie,x,u),Ht=new DS(L,Ie,zt),ce=new GS(D,kt,zt,yt),nt=new jM(D,st,kt),Un=new lb(D,st,kt),kt.programs=Yt.programs,L.capabilities=zt,L.extensions=st,L.properties=bt,L.renderLists=ft,L.shadowMap=Ht,L.state=yt,L.info=kt}mt();let we=new am(L,D);this.xr=we,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=st.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=st.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(I){I!==void 0&&(fe=I,this.setSize(ve,et,!1))},this.getSize=function(I){return I.set(ve,et)},this.setSize=function(I,re,be=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ve=I,et=re,t.width=Math.floor(I*fe),t.height=Math.floor(re*fe),be===!0&&(t.style.width=I+"px",t.style.height=re+"px"),this.setViewport(0,0,I,re)},this.getDrawingBufferSize=function(I){return I.set(ve*fe,et*fe).floor()},this.setDrawingBufferSize=function(I,re,be){ve=I,et=re,fe=be,t.width=Math.floor(I*be),t.height=Math.floor(re*be),this.setViewport(0,0,I,re)},this.getCurrentViewport=function(I){return I.copy(Q)},this.getViewport=function(I){return I.copy(At)},this.setViewport=function(I,re,be,ye){I.isVector4?At.set(I.x,I.y,I.z,I.w):At.set(I,re,be,ye),yt.viewport(Q.copy(At).multiplyScalar(fe).round())},this.getScissor=function(I){return I.copy(Zt)},this.setScissor=function(I,re,be,ye){I.isVector4?Zt.set(I.x,I.y,I.z,I.w):Zt.set(I,re,be,ye),yt.scissor(G.copy(Zt).multiplyScalar(fe).round())},this.getScissorTest=function(){return Cn},this.setScissorTest=function(I){yt.setScissorTest(Cn=I)},this.setOpaqueSort=function(I){St=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(I=!0,re=!0,be=!0){let ye=0;if(I){let he=!1;if(te!==null){let Ye=te.texture.format;he=Ye===Xf||Ye===qf||Ye===Wf}if(he){let Ye=te.texture.type,wt=Ye===pa||Ye===Eo||Ye===sc||Ye===rl||Ye===Vf||Ye===Gf,ct=Gt.getClearColor(),Ze=Gt.getClearAlpha(),We=ct.r,ln=ct.g,Pt=ct.b;wt?(v[0]=We,v[1]=ln,v[2]=Pt,v[3]=Ze,D.clearBufferuiv(D.COLOR,0,v)):(A[0]=We,A[1]=ln,A[2]=Pt,A[3]=Ze,D.clearBufferiv(D.COLOR,0,A))}else ye|=D.COLOR_BUFFER_BIT}re&&(ye|=D.DEPTH_BUFFER_BIT),be&&(ye|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Gt.dispose(),ft.dispose(),Ln.dispose(),bt.dispose(),C.dispose(),Y.dispose(),Ie.dispose(),bn.dispose(),ce.dispose(),Yt.dispose(),we.dispose(),we.removeEventListener("sessionstart",ga),we.removeEventListener("sessionend",_s),xi.stop()};function Xe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ee=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),ee=!1;let I=kt.autoReset,re=Ht.enabled,be=Ht.autoUpdate,ye=Ht.needsUpdate,he=Ht.type;mt(),kt.autoReset=I,Ht.enabled=re,Ht.autoUpdate=be,Ht.needsUpdate=ye,Ht.type=he}function dt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Nt(I){let re=I.target;re.removeEventListener("dispose",Nt),nn(re)}function nn(I){Wn(I),bt.remove(I)}function Wn(I){let re=bt.get(I).programs;re!==void 0&&(re.forEach(function(be){Yt.releaseProgram(be)}),I.isShaderMaterial&&Yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,re,be,ye,he,Ye){re===null&&(re=Hn);let wt=he.isMesh&&he.matrixWorld.determinant()<0,ct=Ha(I,re,be,ye,he);yt.setMaterial(ye,wt);let Ze=be.index,We=1;if(ye.wireframe===!0){if(Ze=Ge.getWireframeAttribute(be),Ze===void 0)return;We=2}let ln=be.drawRange,Pt=be.attributes.position,mn=ln.start*We,Zn=(ln.start+ln.count)*We;Ye!==null&&(mn=Math.max(mn,Ye.start*We),Zn=Math.min(Zn,(Ye.start+Ye.count)*We)),Ze!==null?(mn=Math.max(mn,0),Zn=Math.min(Zn,Ze.count)):Pt!=null&&(mn=Math.max(mn,0),Zn=Math.min(Zn,Pt.count));let bi=Zn-mn;if(bi<0||bi===1/0)return;bn.setup(he,ye,ct,be,Ze);let Si,Jn=nt;if(Ze!==null&&(Si=Fe.get(Ze),Jn=Un,Jn.setIndex(Si)),he.isMesh)ye.wireframe===!0?(yt.setLineWidth(ye.wireframeLinewidth*pt()),Jn.setMode(D.LINES)):Jn.setMode(D.TRIANGLES);else if(he.isLine){let $t=ye.linewidth;$t===void 0&&($t=1),yt.setLineWidth($t*pt()),he.isLineSegments?Jn.setMode(D.LINES):he.isLineLoop?Jn.setMode(D.LINE_LOOP):Jn.setMode(D.LINE_STRIP)}else he.isPoints?Jn.setMode(D.POINTS):he.isSprite&&Jn.setMode(D.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)Jn.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Jn.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let $t=he._multiDrawStarts,Ei=he._multiDrawCounts,ui=he._multiDrawCount,yr=Ze?Fe.get(Ze).bytesPerElement:1,Ms=bt.get(ye).currentProgram.getUniforms();for(let Oi=0;Oi<ui;Oi++)Ms.setValue(D,"_gl_DrawID",Oi),Jn.render($t[Oi]/yr,Ei[Oi])}else if(he.isInstancedMesh)Jn.renderInstances(mn,bi,he.count);else if(be.isInstancedBufferGeometry){let $t=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Ei=Math.min(be.instanceCount,$t);Jn.renderInstances(mn,bi,Ei)}else Jn.render(mn,bi)};function qn(I,re,be){I.transparent===!0&&I.side===Gi&&I.forceSinglePass===!1?(I.side=cr,I.needsUpdate=!0,ci(I,re,be),I.side=Qs,I.needsUpdate=!0,ci(I,re,be),I.side=Gi):ci(I,re,be)}this.compile=function(I,re,be=null){be===null&&(be=I),y=Ln.get(be),y.init(re),B.push(y),be.traverseVisible(function(he){he.isLight&&he.layers.test(re.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),I!==be&&I.traverseVisible(function(he){he.isLight&&he.layers.test(re.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),y.setupLights();let ye=new Set;return I.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Ye=he.material;if(Ye)if(Array.isArray(Ye))for(let wt=0;wt<Ye.length;wt++){let ct=Ye[wt];qn(ct,be,he),ye.add(ct)}else qn(Ye,be,he),ye.add(Ye)}),B.pop(),y=null,ye},this.compileAsync=function(I,re,be=null){let ye=this.compile(I,re,be);return new Promise(he=>{function Ye(){if(ye.forEach(function(wt){bt.get(wt).currentProgram.isReady()&&ye.delete(wt)}),ye.size===0){he(I);return}setTimeout(Ye,10)}st.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Ki=null;function ir(I){Ki&&Ki(I)}function ga(){xi.stop()}function _s(){xi.start()}let xi=new _v;xi.setAnimationLoop(ir),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(I){Ki=I,we.setAnimationLoop(I),I===null?xi.stop():xi.start()},we.addEventListener("sessionstart",ga),we.addEventListener("sessionend",_s),this.render=function(I,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(re),re=we.getCamera()),I.isScene===!0&&I.onBeforeRender(L,I,re,te),y=Ln.get(I,B.length),y.init(re),B.push(y),Lt.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Be.setFromProjectionMatrix(Lt),qt=this.localClippingEnabled,ke=ot.init(this.clippingPlanes,qt),E=ft.get(I,W.length),E.init(),W.push(E),we.enabled===!0&&we.isPresenting===!0){let Ye=L.xr.getDepthSensingMesh();Ye!==null&&_r(Ye,re,-1/0,L.sortObjects)}_r(I,re,0,L.sortObjects),E.finish(),L.sortObjects===!0&&E.sort(St,ht),Oe=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Oe&&Gt.addToRenderList(E,I),this.info.render.frame++,ke===!0&&ot.beginShadows();let be=y.state.shadowsArray;Ht.render(be,I,re),ke===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=E.opaque,he=E.transmissive;if(y.setupLights(),re.isArrayCamera){let Ye=re.cameras;if(he.length>0)for(let wt=0,ct=Ye.length;wt<ct;wt++){let Ze=Ye[wt];ys(ye,he,I,Ze)}Oe&&Gt.render(I);for(let wt=0,ct=Ye.length;wt<ct;wt++){let Ze=Ye[wt];$n(E,I,Ze,Ze.viewport)}}else he.length>0&&ys(ye,he,I,re),Oe&&Gt.render(I),$n(E,I,re);te!==null&&(k.updateMultisampleRenderTarget(te),k.updateRenderTargetMipmap(te)),I.isScene===!0&&I.onAfterRender(L,I,re),bn.resetDefaultState(),N=-1,U=null,B.pop(),B.length>0?(y=B[B.length-1],ke===!0&&ot.setGlobalState(L.clippingPlanes,y.state.camera)):y=null,W.pop(),W.length>0?E=W[W.length-1]:E=null};function _r(I,re,be,ye){if(I.visible===!1)return;if(I.layers.test(re.layers)){if(I.isGroup)be=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(re);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Be.intersectsSprite(I)){ye&&_n.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Lt);let wt=Ie.update(I),ct=I.material;ct.visible&&E.push(I,wt,ct,be,_n.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Be.intersectsObject(I))){let wt=Ie.update(I),ct=I.material;if(ye&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),_n.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),_n.copy(wt.boundingSphere.center)),_n.applyMatrix4(I.matrixWorld).applyMatrix4(Lt)),Array.isArray(ct)){let Ze=wt.groups;for(let We=0,ln=Ze.length;We<ln;We++){let Pt=Ze[We],mn=ct[Pt.materialIndex];mn&&mn.visible&&E.push(I,wt,mn,be,_n.z,Pt)}}else ct.visible&&E.push(I,wt,ct,be,_n.z,null)}}let Ye=I.children;for(let wt=0,ct=Ye.length;wt<ct;wt++)_r(Ye[wt],re,be,ye)}function $n(I,re,be,ye){let he=I.opaque,Ye=I.transmissive,wt=I.transparent;y.setupLightsView(be),ke===!0&&ot.setGlobalState(L.clippingPlanes,be),ye&&yt.viewport(Q.copy(ye)),he.length>0&&Ct(he,re,be),Ye.length>0&&Ct(Ye,re,be),wt.length>0&&Ct(wt,re,be),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ys(I,re,be,ye){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ye.id]===void 0&&(y.state.transmissionRenderTarget[ye.id]=new lr(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Zr:pa,minFilter:So,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oi.workingColorSpace}));let Ye=y.state.transmissionRenderTarget[ye.id],wt=ye.viewport||Q;Ye.setSize(wt.z,wt.w);let ct=L.getRenderTarget();L.setRenderTarget(Ye),L.getClearColor(xe),ze=L.getClearAlpha(),ze<1&&L.setClearColor(16777215,.5),L.clear(),Oe&&Gt.render(be);let Ze=L.toneMapping;L.toneMapping=za;let We=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),y.setupLightsView(ye),ke===!0&&ot.setGlobalState(L.clippingPlanes,ye),Ct(I,be,ye),k.updateMultisampleRenderTarget(Ye),k.updateRenderTargetMipmap(Ye),st.has("WEBGL_multisampled_render_to_texture")===!1){let ln=!1;for(let Pt=0,mn=re.length;Pt<mn;Pt++){let Zn=re[Pt],bi=Zn.object,Si=Zn.geometry,Jn=Zn.material,$t=Zn.group;if(Jn.side===Gi&&bi.layers.test(ye.layers)){let Ei=Jn.side;Jn.side=cr,Jn.needsUpdate=!0,Li(bi,be,ye,Si,Jn,$t),Jn.side=Ei,Jn.needsUpdate=!0,ln=!0}}ln===!0&&(k.updateMultisampleRenderTarget(Ye),k.updateRenderTargetMipmap(Ye))}L.setRenderTarget(ct),L.setClearColor(xe,ze),We!==void 0&&(ye.viewport=We),L.toneMapping=Ze}function Ct(I,re,be){let ye=re.isScene===!0?re.overrideMaterial:null;for(let he=0,Ye=I.length;he<Ye;he++){let wt=I[he],ct=wt.object,Ze=wt.geometry,We=ye===null?wt.material:ye,ln=wt.group;ct.layers.test(be.layers)&&Li(ct,re,be,Ze,We,ln)}}function Li(I,re,be,ye,he,Ye){I.onBeforeRender(L,re,be,ye,he,Ye),I.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),he.onBeforeRender(L,re,be,ye,I,Ye),he.transparent===!0&&he.side===Gi&&he.forceSinglePass===!1?(he.side=cr,he.needsUpdate=!0,L.renderBufferDirect(be,re,ye,he,I,Ye),he.side=Qs,he.needsUpdate=!0,L.renderBufferDirect(be,re,ye,he,I,Ye),he.side=Gi):L.renderBufferDirect(be,re,ye,he,I,Ye),I.onAfterRender(L,re,be,ye,he,Ye)}function ci(I,re,be){re.isScene!==!0&&(re=Hn);let ye=bt.get(I),he=y.state.lights,Ye=y.state.shadowsArray,wt=he.state.version,ct=Yt.getParameters(I,he.state,Ye,re,be),Ze=Yt.getProgramCacheKey(ct),We=ye.programs;ye.environment=I.isMeshStandardMaterial?re.environment:null,ye.fog=re.fog,ye.envMap=(I.isMeshStandardMaterial?Y:C).get(I.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&I.envMap===null?re.environmentRotation:I.envMapRotation,We===void 0&&(I.addEventListener("dispose",Nt),We=new Map,ye.programs=We);let ln=We.get(Ze);if(ln!==void 0){if(ye.currentProgram===ln&&ye.lightsStateVersion===wt)return Fr(I,ct),ln}else ct.uniforms=Yt.getUniforms(I),I.onBeforeCompile(ct,L),ln=Yt.acquireProgram(ct,Ze),We.set(Ze,ln),ye.uniforms=ct.uniforms;let Pt=ye.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),Fr(I,ct),ye.needsLights=Wi(I),ye.lightsStateVersion=wt,ye.needsLights&&(Pt.ambientLightColor.value=he.state.ambient,Pt.lightProbe.value=he.state.probe,Pt.directionalLights.value=he.state.directional,Pt.directionalLightShadows.value=he.state.directionalShadow,Pt.spotLights.value=he.state.spot,Pt.spotLightShadows.value=he.state.spotShadow,Pt.rectAreaLights.value=he.state.rectArea,Pt.ltc_1.value=he.state.rectAreaLTC1,Pt.ltc_2.value=he.state.rectAreaLTC2,Pt.pointLights.value=he.state.point,Pt.pointLightShadows.value=he.state.pointShadow,Pt.hemisphereLights.value=he.state.hemi,Pt.directionalShadowMap.value=he.state.directionalShadowMap,Pt.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Pt.spotShadowMap.value=he.state.spotShadowMap,Pt.spotLightMatrix.value=he.state.spotLightMatrix,Pt.spotLightMap.value=he.state.spotLightMap,Pt.pointShadowMap.value=he.state.pointShadowMap,Pt.pointShadowMatrix.value=he.state.pointShadowMatrix),ye.currentProgram=ln,ye.uniformsList=null,ln}function ri(I){if(I.uniformsList===null){let re=I.currentProgram.getUniforms();I.uniformsList=cc.seqWithValue(re.seq,I.uniforms)}return I.uniformsList}function Fr(I,re){let be=bt.get(I);be.outputColorSpace=re.outputColorSpace,be.batching=re.batching,be.batchingColor=re.batchingColor,be.instancing=re.instancing,be.instancingColor=re.instancingColor,be.instancingMorph=re.instancingMorph,be.skinning=re.skinning,be.morphTargets=re.morphTargets,be.morphNormals=re.morphNormals,be.morphColors=re.morphColors,be.morphTargetsCount=re.morphTargetsCount,be.numClippingPlanes=re.numClippingPlanes,be.numIntersection=re.numClipIntersection,be.vertexAlphas=re.vertexAlphas,be.vertexTangents=re.vertexTangents,be.toneMapping=re.toneMapping}function Ha(I,re,be,ye,he){re.isScene!==!0&&(re=Hn),k.resetTextureUnits();let Ye=re.fog,wt=ye.isMeshStandardMaterial?re.environment:null,ct=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xo,Ze=(ye.isMeshStandardMaterial?Y:C).get(ye.envMap||wt),We=ye.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,ln=!!be.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Pt=!!be.morphAttributes.position,mn=!!be.morphAttributes.normal,Zn=!!be.morphAttributes.color,bi=za;ye.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(bi=L.toneMapping);let Si=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Jn=Si!==void 0?Si.length:0,$t=bt.get(ye),Ei=y.state.lights;if(ke===!0&&(qt===!0||I!==U)){let Ui=I===U&&ye.id===N;ot.setState(ye,I,Ui)}let ui=!1;ye.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ei.state.version||$t.outputColorSpace!==ct||he.isBatchedMesh&&$t.batching===!1||!he.isBatchedMesh&&$t.batching===!0||he.isBatchedMesh&&$t.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&$t.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&$t.instancing===!1||!he.isInstancedMesh&&$t.instancing===!0||he.isSkinnedMesh&&$t.skinning===!1||!he.isSkinnedMesh&&$t.skinning===!0||he.isInstancedMesh&&$t.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&$t.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&$t.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&$t.instancingMorph===!1&&he.morphTexture!==null||$t.envMap!==Ze||ye.fog===!0&&$t.fog!==Ye||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ot.numPlanes||$t.numIntersection!==ot.numIntersection)||$t.vertexAlphas!==We||$t.vertexTangents!==ln||$t.morphTargets!==Pt||$t.morphNormals!==mn||$t.morphColors!==Zn||$t.toneMapping!==bi||$t.morphTargetsCount!==Jn)&&(ui=!0):(ui=!0,$t.__version=ye.version);let yr=$t.currentProgram;ui===!0&&(yr=ci(ye,re,he));let Ms=!1,Oi=!1,Nr=!1,Bn=yr.getUniforms(),Di=$t.uniforms;if(yt.useProgram(yr.program)&&(Ms=!0,Oi=!0,Nr=!0),ye.id!==N&&(N=ye.id,Oi=!0),Ms||U!==I){yt.buffers.depth.getReversed()?(gt.copy(I.projectionMatrix),G1(gt),W1(gt),Bn.setValue(D,"projectionMatrix",gt)):Bn.setValue(D,"projectionMatrix",I.projectionMatrix),Bn.setValue(D,"viewMatrix",I.matrixWorldInverse);let ji=Bn.map.cameraPosition;ji!==void 0&&ji.setValue(D,xn.setFromMatrixPosition(I.matrixWorld)),zt.logarithmicDepthBuffer&&Bn.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&Bn.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),U!==I&&(U=I,Oi=!0,Nr=!0)}if(he.isSkinnedMesh){Bn.setOptional(D,he,"bindMatrix"),Bn.setOptional(D,he,"bindMatrixInverse");let Ui=he.skeleton;Ui&&(Ui.boneTexture===null&&Ui.computeBoneTexture(),Bn.setValue(D,"boneTexture",Ui.boneTexture,k))}he.isBatchedMesh&&(Bn.setOptional(D,he,"batchingTexture"),Bn.setValue(D,"batchingTexture",he._matricesTexture,k),Bn.setOptional(D,he,"batchingIdTexture"),Bn.setValue(D,"batchingIdTexture",he._indirectTexture,k),Bn.setOptional(D,he,"batchingColorTexture"),he._colorsTexture!==null&&Bn.setValue(D,"batchingColorTexture",he._colorsTexture,k));let Ri=be.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&an.update(he,be,yr),(Oi||$t.receiveShadow!==he.receiveShadow)&&($t.receiveShadow=he.receiveShadow,Bn.setValue(D,"receiveShadow",he.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Di.envMap.value=Ze,Di.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&re.environment!==null&&(Di.envMapIntensity.value=re.environmentIntensity),Oi&&(Bn.setValue(D,"toneMappingExposure",L.toneMappingExposure),$t.needsLights&&fl(Di,Nr),Ye&&ye.fog===!0&&Ne.refreshFogUniforms(Di,Ye),Ne.refreshMaterialUniforms(Di,ye,fe,et,y.state.transmissionRenderTarget[I.id]),cc.upload(D,ri($t),Di,k)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(cc.upload(D,ri($t),Di,k),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&Bn.setValue(D,"center",he.center),Bn.setValue(D,"modelViewMatrix",he.modelViewMatrix),Bn.setValue(D,"normalMatrix",he.normalMatrix),Bn.setValue(D,"modelMatrix",he.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let Ui=ye.uniformsGroups;for(let ji=0,ur=Ui.length;ji<ur;ji++){let Mr=Ui[ji];ce.update(Mr,yr),ce.bind(Mr,yr)}}return yr}function fl(I,re){I.ambientLightColor.needsUpdate=re,I.lightProbe.needsUpdate=re,I.directionalLights.needsUpdate=re,I.directionalLightShadows.needsUpdate=re,I.pointLights.needsUpdate=re,I.pointLightShadows.needsUpdate=re,I.spotLights.needsUpdate=re,I.spotLightShadows.needsUpdate=re,I.rectAreaLights.needsUpdate=re,I.hemisphereLights.needsUpdate=re}function Wi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(I,re,be){bt.get(I.texture).__webglTexture=re,bt.get(I.depthTexture).__webglTexture=be;let ye=bt.get(I);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=be===void 0,ye.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,re){let be=bt.get(I);be.__webglFramebuffer=re,be.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(I,re=0,be=0){te=I,X=re,j=be;let ye=!0,he=null,Ye=!1,wt=!1;if(I){let Ze=bt.get(I);if(Ze.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),ye=!1;else if(Ze.__webglFramebuffer===void 0)k.setupRenderTarget(I);else if(Ze.__hasExternalTextures)k.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Pt=I.depthTexture;if(Ze.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(I.width!==Pt.image.width||I.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(wt=!0);let ln=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ln[re])?he=ln[re][be]:he=ln[re],Ye=!0):I.samples>0&&k.useMultisampledRTT(I)===!1?he=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(ln)?he=ln[be]:he=ln,Q.copy(I.viewport),G.copy(I.scissor),de=I.scissorTest}else Q.copy(At).multiplyScalar(fe).floor(),G.copy(Zt).multiplyScalar(fe).floor(),de=Cn;if(yt.bindFramebuffer(D.FRAMEBUFFER,he)&&ye&&yt.drawBuffers(I,he),yt.viewport(Q),yt.scissor(G),yt.setScissorTest(de),Ye){let Ze=bt.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ze.__webglTexture,be)}else if(wt){let Ze=bt.get(I.texture),We=re||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.__webglTexture,be||0,We)}N=-1},this.readRenderTargetPixels=function(I,re,be,ye,he,Ye,wt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(ct=ct[wt]),ct){yt.bindFramebuffer(D.FRAMEBUFFER,ct);try{let Ze=I.texture,We=Ze.format,ln=Ze.type;if(!zt.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ln)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=I.width-ye&&be>=0&&be<=I.height-he&&D.readPixels(re,be,ye,he,yn.convert(We),yn.convert(ln),Ye)}finally{let Ze=te!==null?bt.get(te).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,re,be,ye,he,Ye,wt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(ct=ct[wt]),ct){let Ze=I.texture,We=Ze.format,ln=Ze.type;if(!zt.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ln))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=I.width-ye&&be>=0&&be<=I.height-he){yt.bindFramebuffer(D.FRAMEBUFFER,ct);let Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,Ye.byteLength,D.STREAM_READ),D.readPixels(re,be,ye,he,yn.convert(We),yn.convert(ln),0);let mn=te!==null?bt.get(te).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,mn);let Zn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await V1(D,Zn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ye),D.deleteBuffer(Pt),D.deleteSync(Zn),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,re=null,be=0){I.isTexture!==!0&&(sl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,I=arguments[1]);let ye=Math.pow(2,-be),he=Math.floor(I.image.width*ye),Ye=Math.floor(I.image.height*ye),wt=re!==null?re.x:0,ct=re!==null?re.y:0;k.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,be,0,0,wt,ct,he,Ye),yt.unbindTexture()};let qi=D.createFramebuffer(),Xn=D.createFramebuffer();this.copyTextureToTexture=function(I,re,be=null,ye=null,he=0,Ye=null){I.isTexture!==!0&&(sl("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,I=arguments[1],re=arguments[2],Ye=arguments[3]||0,be=null),Ye===null&&(he!==0?(sl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ye=he,he=0):Ye=0);let wt,ct,Ze,We,ln,Pt,mn,Zn,bi,Si=I.isCompressedTexture?I.mipmaps[Ye]:I.image;if(be!==null)wt=be.max.x-be.min.x,ct=be.max.y-be.min.y,Ze=be.isBox3?be.max.z-be.min.z:1,We=be.min.x,ln=be.min.y,Pt=be.isBox3?be.min.z:0;else{let Ri=Math.pow(2,-he);wt=Math.floor(Si.width*Ri),ct=Math.floor(Si.height*Ri),I.isDataArrayTexture?Ze=Si.depth:I.isData3DTexture?Ze=Math.floor(Si.depth*Ri):Ze=1,We=0,ln=0,Pt=0}ye!==null?(mn=ye.x,Zn=ye.y,bi=ye.z):(mn=0,Zn=0,bi=0);let Jn=yn.convert(re.format),$t=yn.convert(re.type),Ei;re.isData3DTexture?(k.setTexture3D(re,0),Ei=D.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(k.setTexture2DArray(re,0),Ei=D.TEXTURE_2D_ARRAY):(k.setTexture2D(re,0),Ei=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,re.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,re.unpackAlignment);let ui=D.getParameter(D.UNPACK_ROW_LENGTH),yr=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ms=D.getParameter(D.UNPACK_SKIP_PIXELS),Oi=D.getParameter(D.UNPACK_SKIP_ROWS),Nr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Si.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Si.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);let Bn=I.isDataArrayTexture||I.isData3DTexture,Di=re.isDataArrayTexture||re.isData3DTexture;if(I.isDepthTexture){let Ri=bt.get(I),Ui=bt.get(re),ji=bt.get(Ri.__renderTarget),ur=bt.get(Ui.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,ji.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let Mr=0;Mr<Ze;Mr++)Bn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,he,Pt+Mr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(re).__webglTexture,Ye,bi+Mr)),D.blitFramebuffer(We,ln,wt,ct,mn,Zn,wt,ct,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(he!==0||I.isRenderTargetTexture||bt.has(I)){let Ri=bt.get(I),Ui=bt.get(re);yt.bindFramebuffer(D.READ_FRAMEBUFFER,qi),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xn);for(let ji=0;ji<Ze;ji++)Bn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ri.__webglTexture,he,Pt+ji):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ri.__webglTexture,he),Di?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ui.__webglTexture,Ye,bi+ji):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ui.__webglTexture,Ye),he!==0?D.blitFramebuffer(We,ln,wt,ct,mn,Zn,wt,ct,D.COLOR_BUFFER_BIT,D.NEAREST):Di?D.copyTexSubImage3D(Ei,Ye,mn,Zn,bi+ji,We,ln,wt,ct):D.copyTexSubImage2D(Ei,Ye,mn,Zn,We,ln,wt,ct);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Di?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Ei,Ye,mn,Zn,bi,wt,ct,Ze,Jn,$t,Si.data):re.isCompressedArrayTexture?D.compressedTexSubImage3D(Ei,Ye,mn,Zn,bi,wt,ct,Ze,Jn,Si.data):D.texSubImage3D(Ei,Ye,mn,Zn,bi,wt,ct,Ze,Jn,$t,Si):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ye,mn,Zn,wt,ct,Jn,$t,Si.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ye,mn,Zn,Si.width,Si.height,Jn,Si.data):D.texSubImage2D(D.TEXTURE_2D,Ye,mn,Zn,wt,ct,Jn,$t,Si);D.pixelStorei(D.UNPACK_ROW_LENGTH,ui),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yr),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ms),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nr),Ye===0&&re.generateMipmaps&&D.generateMipmap(Ei),yt.unbindTexture()},this.copyTextureToTexture3D=function(I,re,be=null,ye=null,he=0){return I.isTexture!==!0&&(sl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,ye=arguments[1]||null,I=arguments[2],re=arguments[3],he=arguments[4]||0),sl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,re,be,ye,he)},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&k.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?k.setTextureCube(I,0):I.isData3DTexture?k.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?k.setTexture2DArray(I,0):k.setTexture2D(I,0),yt.unbindTexture()},this.resetState=function(){X=0,j=0,te=null,yt.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}};var wd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ps=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},WS=new el(-1,1,1,-1,0,1),lm=class extends hi{constructor(){super(),this.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new li([0,2,0,0,2,0],2))}},qS=new lm,wo=class{constructor(e){this._mesh=new On(qS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,WS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fc=class extends Ps{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oa.clone(e.uniforms),this.material=new Dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fu=class extends Ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Td=class extends Ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ad=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new lt);this._width=n.width,this._height=n.height,t=new lr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fc(wd),this.copyPass.material.blending=ea,this.clock=new tl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fu!==void 0&&(a instanceof Fu?n=!0:a instanceof Td&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rd=class extends Ps{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var wv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dc=class i extends Ps{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new fn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new lr(s,a,{type:Zr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new lr(s,a,{type:Zr});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let x=new lr(s,a,{type:Zr});x.texture.name="UnrealBloomPass.v"+g,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),s=Math.round(s/2),a=Math.round(a/2)}let o=wv;this.highPassUniforms=Oa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new lt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=wd;this.copyUniforms=Oa.clone(p.uniforms),this.blendMaterial=new Dn({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fn,this.oldClearAlpha=1,this.basic=new Xr,this.fsQuad=new wo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};dc.BlurDirectionX=new lt(1,0);dc.BlurDirectionY=new lt(0,1);var Tv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cd=class extends Ps{constructor(){super();let e=Tv;this.uniforms=Oa.clone(e.uniforms),this.material=new yu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},oi.getTransfer(this._outputColorSpace)===vi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Df?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ir={name:"Krumme",ort:"Stadtlohn",pfad:"krumme",spektrum:{"1":["#c98a4e",.45]},worte:{funke:"eure neue Website",fest:["Zeigen, was eine Krumme-K\xFCche <em>kann</em>.","Die sch\xF6nsten K\xFCchen <em>ganz oben</em>.","Echte <em>K\xFCchen</em> statt Musterbilder.","Die eigene <em>Schreinerei</em> zeigen.","<em>Material</em>, das man fast anfasst.","Auch in <em>Ahaus</em> und Vreden zu finden.","Zeigen, in welchen <em>H\xE4usern</em> sie stehen.","Schnell zum <em>Termin</em> im Studio.","Einen <em>Monteur</em> f\xFCrs Team finden.","Man soll die <em>Familie</em> dahinter sehen.","Von der Idee bis zur <em>Montage</em>.","Auf dem <em>Handy</em> genauso sch\xF6n."],versteckt:["Griffmulden statt <em>Griffe</em>.","<em>Keramik</em>, die man sp\xFCrt.","Stolz auf <em>Stadtlohn</em>.","Die <em>Ausstellung</em> zeigen.","K\xFCchen seit <em>1969</em>.","Die <em>3D-Planung</em> zeigen.","<em>Sonderma\xDFe</em> sind Alltag.","Nicht wie jedes <em>K\xFCchenstudio</em>.","Kunden kommen <em>wieder</em>.","<em>Landhaus</em> kann auch modern.","Marken, die man <em>kennt</em>.","W\xE4rme durch <em>Holz</em>.","Vom <em>Aufma\xDF</em> bis zur \xDCbergabe.","<em>Bewertungen</em> zeigen.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure besten K\xFCchen gro\xDF auf der Startseite.","Jede K\xFCche mit Ort, Material und Geschichte.","Die Schreinerei bekommt ihren eigenen Platz.","Keramik, Glas und Nussbaum ganz nah.","Eigene Seiten f\xFCr Ahaus, Vreden und Borken.","Eure K\xFCchen in den H\xE4usern von Engelshove.","Ein Knopf \xFCberall: Beratungstermin.","Bewerben in einer Minute, auch per WhatsApp."],allgemeineDazu:14},konzept:null,station:{breite:3.2,hinweis:"Scrollen: Die K\xFCche entsteht",schild:"F\xFCr Krumme inszeniert",mass:"Breite der Insel",leitText:"eure K\xFCchen, zum Greifen nah"},leit:["der Referenz Engelshove: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove","Golfclub Euregio"]};var Nu=new Z;function zs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),u=Math.PI/4;Nu.copy(e),Nu[n]=0,Nu.normalize();let c=.5*a/(a+o),p=1-Nu.angleTo(i)/u;return Math.sign(Nu[t])===1?p*c:o/(a+o)+c+c*(1-p)}var Pd=class extends fa{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Z,u=new Z,c=new Z(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,x=p.length/6,v=new Z,A=.5/r;for(let E=0,y=0;E<p.length;E+=3,y+=2)switch(o.fromArray(p,E),u.copy(o),u.x-=Math.sign(u.x)*A,u.y-=Math.sign(u.y)*A,u.z-=Math.sign(u.z)*A,u.normalize(),p[E+0]=c.x*Math.sign(o.x)+u.x*s,p[E+1]=c.y*Math.sign(o.y)+u.y*s,p[E+2]=c.z*Math.sign(o.z)+u.z*s,g[E+0]=u.x,g[E+1]=u.y,g[E+2]=u.z,Math.floor(E/x)){case 0:v.set(1,0,0),_[y+0]=zs(v,u,"z","y",s,n),_[y+1]=1-zs(v,u,"y","z",s,t);break;case 1:v.set(-1,0,0),_[y+0]=1-zs(v,u,"z","y",s,n),_[y+1]=1-zs(v,u,"y","z",s,t);break;case 2:v.set(0,1,0),_[y+0]=1-zs(v,u,"x","z",s,e),_[y+1]=zs(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),_[y+0]=1-zs(v,u,"x","z",s,e),_[y+1]=1-zs(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),_[y+0]=1-zs(v,u,"x","y",s,e),_[y+1]=1-zs(v,u,"y","x",s,t);break;case 5:v.set(0,0,-1),_[y+0]=zs(v,u,"x","y",s,e),_[y+1]=1-zs(v,u,"y","x",s,t);break}}};function Bu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,u=new hi,c=0;for(let p=0;p<i.length;++p){let g=i[p],_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in g.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(g.attributes[x]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in g.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[x]===void 0&&(a[x]=[]),a[x].push(g.morphAttributes[x])}if(e){let x;if(t)x=g.index.count;else if(g.attributes.position!==void 0)x=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,x,p),c+=x}}if(t){let p=0,g=[];for(let _=0;_<i.length;++_){let x=i[_].index;for(let v=0;v<x.count;++v)g.push(x.getX(v)+p);p+=i[_].attributes.position.count}u.setIndex(g)}for(let p in s){let g=Av(s[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let _=0;_<g;++_){let x=[];for(let A=0;A<a[p].length;++A)x.push(a[p][A][_]);let v=Av(x);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(v)}}return u}function Av(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let p=i[c];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*t}let a=new e(s),o=new tn(a,t,n),u=0;for(let c=0;c<i.length;++c){let p=i[c];if(p.isInterleavedBufferAttribute){let g=u/t;for(let _=0,x=p.count;_<x;_++)for(let v=0;v<t;v++){let A=p.getComponent(_,v);o.setComponent(_+g,v,A)}}else a.set(p.array,u);u+=p.count*t}return r!==void 0&&(o.gpuType=r),o}function Rv(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,a=new Z,o=new Z,u=new Z;function c(A){let E=~~(A.x*n),y=~~(A.y*n),W=~~(A.z*n);return`${E},${y},${W}`}let p=i.index?i.toNonIndexed():i,g=p.attributes.position,_={};for(let A=0,E=g.count/3;A<E;A++){let y=3*A,W=r[0].fromBufferAttribute(g,y+0),B=r[1].fromBufferAttribute(g,y+1),L=r[2].fromBufferAttribute(g,y+2);s.subVectors(L,B),a.subVectors(W,B);let ee=new Z().crossVectors(s,a).normalize();for(let X=0;X<3;X++){let j=r[X],te=c(j);te in _||(_[te]=[]),_[te].push(ee)}}let x=new Float32Array(g.count*3),v=new tn(x,3,!1);for(let A=0,E=g.count/3;A<E;A++){let y=3*A,W=r[0].fromBufferAttribute(g,y+0),B=r[1].fromBufferAttribute(g,y+1),L=r[2].fromBufferAttribute(g,y+2);s.subVectors(L,B),a.subVectors(W,B),o.crossVectors(s,a).normalize();for(let ee=0;ee<3;ee++){let X=r[ee],j=c(X),te=_[j];u.set(0,0,0);for(let N=0,U=te.length;N<U;N++){let Q=te[N];o.dot(Q)>t&&u.add(Q)}u.normalize(),v.setXYZ(y+ee,u.x,u.y,u.z)}}return p.setAttribute("normal",v),p}var T3=Math.PI/180,as=Math.PI,cm=12.2,hl=i=>i/cm,zu=8.5,Id=.4,on={l:3.2,t:1.2,h:.93,platte:.012,sockel:.09},Cv=21,Ni={an:[.6,1.75],stein:[1.5,2.7],raum:[3.25,3.75],hub:[3.78,4.55],hahn:[4.45,4.8],zug:[4.75,5.4],theke:[5.3,6.15],tisch:[5.5,6.1],tuer:[7.35,7.8],schub:[7.8,8.12],auszug:[8.1,8.45],dunkel:[10.4,10.85],fort:[10.85,11.15],schmelze:[11.05,11.75],raus:[11.2,12.2]},um=[[1.75,0,-2.9,1.5,0,1.3,.86],[2.7,-1.75,-.85,1.27,0,1.65,.62],[3.7,-2.25,-1.55,1.52,.1,1.5,.34],[5,-2.45,-1.95,1.6,.2,1.5,.3],[6.1,-2.4,-2.2,1.62,.3,1.42,.4],[6.9,-2.4,-2.2,1.62,.3,1.42,.4],[7.6,1.1,3.25,1.6,-2.9,3.85,.82],[8.55,1,3.35,1.58,-2.9,3.85,.8],[9.25,1.75,-3.1,2.05,-.75,2.4,.2],[10.35,1.85,-3.25,2.1,-.75,2.4,.2],[11,0,-3.5,1.72,0,1.9,.7],[11.75,0,-.6,1.62,0,5.2,.8],[12.2,0,1.6,1.9,0,8.5,.8]],ZS=um.map(i=>[i[0],i[4]+(i[1]-i[4])*1.22,i[5]+(i[2]-i[5])*1.22,i[6]+(i[3]-i[6])*1.22+.1,i[4],i[5],i[6]-.22]),Ld={weg:cm,laenge:Cv,zone:[zu,zu+Id+on.l+.3],breite:on.t,leit:2,licht:[[0,0],[hl(.55),2.6],[hl(.95),6.6],[hl(Ni.stein[0]),zu+Id],[hl(Ni.stein[1]),zu+Id+on.l],[hl(3.4),14.6],[hl(10.9),16.2],[hl(11.7),18.2],[1,Cv]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:u,LEICHT:c,KUNDE:p,spektrum:g,param:_}=i,x=p.station||{},v=_&&_.get("kk")?_.get("kk").split("_").map(Number):null,A=u+zu+Id,E=-.045,y=E-on.h,W=(P,q,oe)=>P+(q-P)*oe,B=(P,q,oe)=>new Z(P,q,oe),L=(P,q)=>r(P[0],P[1],q);function ee(P,q){let oe=P.length,ge=P.map(Ke=>Ke[0]),Pe=P.map(Ke=>Ke[q]),Qe=[],Ee=new Array(oe);for(let Ke=0;Ke<oe-1;Ke++)Qe.push((Pe[Ke+1]-Pe[Ke])/(ge[Ke+1]-ge[Ke]));Ee[0]=0,Ee[oe-1]=0;for(let Ke=1;Ke<oe-1;Ke++)Ee[Ke]=Qe[Ke-1]*Qe[Ke]<=0?0:2*Qe[Ke-1]*Qe[Ke]/(Qe[Ke-1]+Qe[Ke]);return Ke=>{if(Ke<=ge[0])return Pe[0];if(Ke>=ge[oe-1])return Pe[oe-1];let Ot=0;for(;Ke>ge[Ot+1];)Ot++;let Jt=ge[Ot+1]-ge[Ot],rn=(Ke-ge[Ot])/Jt,An=rn*rn,ti=An*rn;return(2*ti-3*An+1)*Pe[Ot]+(ti-2*An+rn)*Jt*Ee[Ot]+(-2*ti+3*An)*Pe[Ot+1]+(ti-An)*Jt*Ee[Ot+1]}}let X=[1,2,3,4,5,6].map(P=>ee(um,P)),j=[1,2,3,4,5,6].map(P=>ee(ZS,P)),te=23,N=()=>(te=te*16807%2147483647,te/2147483647);function U(P,q,oe,ge){let Pe=document.createElement("canvas");Pe.width=P,Pe.height=q,oe(Pe.getContext("2d"),P,q);let Qe=new lu(Pe);return ge!==!1&&(Qe.colorSpace=Zi),Qe.anisotropy=8,Qe}function Q(){let P=new Yo,q=new yo(60,40,24),oe=q.attributes.position,ge=new Float32Array(oe.count*3);for(let Ke=0;Ke<oe.count;Ke++){let Ot=oe.getZ(Ke)/60,Jt=r(-.1,.9,Ot),rn=Math.exp(-Math.pow(Ot/.22,2));ge[Ke*3]=.012+Jt*.085+rn*.035,ge[Ke*3+1]=.012+Jt*.075+rn*.034,ge[Ke*3+2]=.014+Jt*.062+rn*.04}q.setAttribute("color",new tn(ge,3)),P.add(new On(q,new Xr({vertexColors:!0,side:cr,toneMapped:!1})));let Pe=(Ke,Ot,Jt,rn,An,ti,si,Ci,Xi)=>{let di=new On(new nr(Ke,Ot),new Xr({color:new fn(Jt,rn,An),side:Gi,toneMapped:!1}));di.position.set(ti,si,Ci),di.up.set(0,Xi?1:0,Xi?0:1),di.lookAt(0,0,0),P.add(di)};Pe(5.2,5,3.6,3.25,2.7,.9,1.5,16,!0),Pe(5.2,5,3.6,3.25,2.7,.9,-5,16,!0),[-13,-6.5,0,6.5,13].forEach(Ke=>Pe(5.2,8,.42,.45,.5,22,Ke,5)),Pe(17,9,3.3,3,2.6,-13,-17,5),Pe(11,8,2,1.85,1.6,12,17,5),Pe(10,8,1.9,1.7,1.4,-16,15,9),Pe(9,7,1.5,1.45,1.4,3,-22,6);let Qe=new uc(n),Ee=Qe.fromScene(P,.025);return Qe.dispose(),P.traverse(Ke=>{Ke.geometry&&Ke.geometry.dispose(),Ke.material&&Ke.material.dispose()}),Ee.texture}let G=Q(),de=new ic(16771538,0),xe=new ic(13622527,0),ze=new Eu(12167314,2762274,0),ve=new jo(16770760,0,9,1.6),et=new jo(16763274,0,6,1.8),fe=new jo(16767406,0,3.2,1.6),St=B(-.42,.5,.76).normalize();xe.position.set(.8,-.5,.45),ze.position.set(0,0,1),[de,de.target,xe,ze].forEach(P=>e.add(P));let ht=!c;if(ht){n.shadowMap.enabled=!0,n.shadowMap.type=Sf,de.castShadow=!0;let P=de.shadow;P.mapSize.set(2048,2048),P.bias=-4e-4,P.normalBias=.012,P.radius=3.5,P.autoUpdate=!1;let q=P.camera;q.left=-6,q.right=6,q.top=6,q.bottom=-6,q.near=2,q.far=30,q.updateProjectionMatrix()}n.localClippingEnabled=!0;let At=new Wr(B(0,-1,0),1e6),Zt=new Wr(B(0,1,0),0),Cn={p:{mats:[],koerper:[],vor:[],wert:-1},r:{mats:[],koerper:[],vor:[],wert:-1},b:{mats:[],koerper:[],vor:[],wert:-1}},Be=(P,q,oe)=>(q.envMap=G,q.envMapIntensity=oe??1,q.transparent=!0,Cn[P].mats.push(q),q),ke=(P,q,oe,ge,Pe)=>Be(P,new Ba({color:q,roughness:oe,metalness:ge||0}),Pe),qt=(P,q,oe,ge,Pe)=>Be(P,c?new Ba({color:q,roughness:oe,metalness:0}):new Mu({color:q,roughness:oe,metalness:0,clearcoat:Pe??.5,clearcoatRoughness:.12}),ge),gt=P=>{let q=new Xr({color:0,transparent:!0});return Cn[P].mats.push(q),q},Lt=new Xr({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),xn=(function(){let P=c?1024:2048,q=c?256:512,oe=(Ee,Ke)=>{let Ot=Ee.createLinearGradient(0,0,0,q);Ot.addColorStop(0,Ke?"#7b7b7b":"#674732"),Ot.addColorStop(.35,Ke?"#8a8a8a":"#735039"),Ot.addColorStop(.7,Ke?"#787878":"#61422d"),Ot.addColorStop(1,Ke?"#858585":"#6d4c37"),Ee.fillStyle=Ot,Ee.fillRect(0,0,P,q);for(let Jt=0;Jt<46;Jt++){let rn=N()*q,An=q*(.02+.09*N()),ti=N()<.6;Ee.fillStyle=Ke?ti?"rgba(40,40,40,.16)":"rgba(200,200,200,.12)":ti?"rgba(52,30,16,.13)":"rgba(168,118,74,.10)",Ee.beginPath();let si=-20,Ci=rn;Ee.moveTo(si,Ci);let Xi=N()*9,di=q*(.004+.02*N()),rr=.002+.004*N();for(;si<=P+20;si+=24)Ee.lineTo(si,rn+Math.sin(si*rr+Xi)*di+Math.sin(si*rr*2.7+Xi*2)*di*.35);for(si=P+20;si>=-20;si-=24)Ee.lineTo(si,rn+An*(.6+.4*Math.sin(si*rr*.7+Xi))+Math.sin(si*rr+Xi+.4)*di);Ee.closePath(),Ee.fill()}for(let Jt=0;Jt<7;Jt++){let rn=N()*P,An=N()*q,ti=P*(.08+.12*N()),si=q*(.05+.07*N());for(let Ci=1;Ci<9;Ci++)Ee.strokeStyle=Ke?"rgba(30,30,30,"+(.05+.05*N()).toFixed(3)+")":"rgba(44,24,12,"+(.07+.08*N()).toFixed(3)+")",Ee.lineWidth=1+N()*2.4,Ee.beginPath(),Ee.ellipse(rn,An,ti*Ci/8,si*Ci/8,0,as*.5,as*1.5),Ee.stroke()}for(let Jt=0;Jt<(c?900:2400);Jt++){let rn=N()*q,An=N()*P,ti=P*(.03+.2*N()),si=N()<.62,Ci=(.04+.1*N()).toFixed(3);Ee.strokeStyle=Ke?si?"rgba(20,20,20,"+Ci+")":"rgba(235,235,235,"+Ci+")":si?"rgba(38,20,10,"+Ci+")":"rgba(196,144,96,"+Ci+")",Ee.lineWidth=.6+N()*1.3,Ee.beginPath(),Ee.moveTo(An,rn),Ee.bezierCurveTo(An+ti*.33,rn+(N()-.5)*5,An+ti*.66,rn+(N()-.5)*5,An+ti,rn+(N()-.5)*4),Ee.stroke()}for(let Jt=0;Jt<(c?2500:8e3);Jt++){let rn=N()*P,An=N()*q;Ee.fillStyle=Ke?"rgba(10,10,10,.22)":"rgba(30,16,8,.28)",Ee.fillRect(rn,An,2+N()*7,1)}},ge=te,Pe=U(P,q,Ee=>oe(Ee,!1));te=ge;let Qe=U(P,q,Ee=>oe(Ee,!0),!1);return[Pe,Qe].forEach(Ee=>{Ee.wrapS=Ee.wrapT=Zl}),{farbe:Pe,hoehe:Qe}})(),_n=P=>Be(P,new Ba({map:xn.farbe,bumpMap:xn.hoehe,bumpScale:c?.6:.9,roughness:.62,metalness:0,color:15130070}),.4),Hn=U(c?1024:2048,c?1024:2048,(P,q)=>{let oe=q/4;P.fillStyle="#b9b3aa",P.fillRect(0,0,q,q);for(let ge=0;ge<4;ge++)for(let Pe=0;Pe<4;Pe++){let Qe=178+Math.round(N()*7);P.fillStyle="rgb("+(Qe+5)+","+(Qe+1)+","+(Qe-6)+")",P.fillRect(ge*oe,Pe*oe,oe,oe)}for(let ge=0;ge<260;ge++){let Pe=N()*q,Qe=N()*q,Ee=q*(.08+.2*N()),Ke=P.createRadialGradient(Pe,Qe,0,Pe,Qe,Ee),Ot=N()<.5;Ke.addColorStop(0,Ot?"rgba(214,208,198,.035)":"rgba(120,114,106,.035)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=Ke,P.fillRect(Pe-Ee,Qe-Ee,2*Ee,2*Ee)}for(let ge=0;ge<9e3;ge++)P.fillStyle=N()<.5?"rgba(90,86,80,.05)":"rgba(235,230,222,.05)",P.fillRect(N()*q,N()*q,1+N()*2,1+N()*2);P.strokeStyle="rgba(112,107,100,.85)",P.lineWidth=Math.max(1.5,q/900);for(let ge=0;ge<=4;ge++)P.beginPath(),P.moveTo(ge*oe,0),P.lineTo(ge*oe,q),P.stroke(),P.beginPath(),P.moveTo(0,ge*oe),P.lineTo(q,ge*oe),P.stroke()});Hn.wrapS=Hn.wrapT=Xl;let Oe=U(128,128,(P,q)=>{let oe=P.createRadialGradient(q/2,q/2,0,q/2,q/2,q/2);oe.addColorStop(0,"rgba(255,255,255,1)"),oe.addColorStop(.25,"rgba(255,255,255,.35)"),oe.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=oe,P.fillRect(0,0,q,q)}),pt=U(128,128,(P,q)=>{let oe=P.createRadialGradient(q/2,q/2,q*.12,q/2,q/2,q/2);oe.addColorStop(0,"rgba(0,0,0,.9)"),oe.addColorStop(.55,"rgba(0,0,0,.5)"),oe.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=oe,P.fillRect(0,0,q,q)}),D={};D.p={keramik:ke("p","#2b2b2d",.58,0,1),kochfeld:qt("p","#060607",.06,.24,.6),becken:ke("p","#3a3c40",.34,.85,.8),weiss:ke("p","#e4e2dc",.4,0,.6),dunkel:ke("p","#0b0b0c",.8,0,.3)},D.r={keramik:ke("r","#2b2b2d",.58,0,1),glas:ke("r","#313236",.34,0,1.05),korpus:ke("r","#0c0c0d",.8,0,.35),mulde:ke("r","#050506",.9,0,.2),lippe:ke("r","#4a4c50",.4,.2,.9),stahl:ke("r","#a3a7ae",.3,1,.6),grafit:ke("r","#1b1c1f",.14,.1,1.1),alu:ke("r","#1d1e21",.45,.7,.8),scheibe:ke("r","#030405",.3,0,.7),kupfer:ke("r","#4e3828",.4,.8,.7),birne:gt("r"),kasten:ke("r","#2e2f33",.55,.1,.6),boden:null,innen:ke("r","#4b4744",.6,0,.5),led:gt("r"),feld:gt("r"),spot:gt("r"),rahmen:ke("r","#b9bcc1",.32,1,.9)};let Kt=new Wr(B(0,0,1),0);D.k={glas:ke("r","#313236",.34,0,1.05),korpus:ke("r","#0c0c0d",.8,0,.35),mulde:ke("r","#050506",.9,0,.2),lippe:ke("r","#4a4c50",.4,.2,.9),stahl:ke("r","#a3a7ae",.3,1,.6),kasten:ke("r","#2e2f33",.55,.1,.6)},Object.keys(D.k).forEach(P=>{D.k[P].clippingPlanes=[Kt]}),D.b={nuss:_n("b"),leder:ke("b","#1f1612",.7,0,.2),chrom:ke("b","#d9dbdf",.12,1,1)},[D.p.keramik,D.p.kochfeld,D.p.becken,D.p.weiss,D.p.dunkel].forEach(P=>{P.clippingPlanes=[Zt,At]});let st=[],zt=B(0,0,0),yt=new Vi,kt=new rs,bt=B(1,1,1),k=new Mi;function C(P,q,oe,ge,Pe){let Qe=new ss;return Qe.position.set(oe||0,-(ge||0),Pe||0),Qe.userData.teile=new Map,Qe.userData.f=q,P.add(Qe),st.push(Qe),Qe}function Y(P,q,oe,ge,Pe,Qe,Ee,Ke,Ot){let Jt=q.index?q.toNonIndexed():q;for(let An in Jt.attributes)An!=="position"&&An!=="normal"&&An!=="uv"&&Jt.deleteAttribute(An);Jt.applyMatrix4(k.compose(zt.set(ge||0,-(Pe||0),Qe||0),yt.setFromEuler(kt.set(Ee||0,Ke||0,Ot||0)),bt));let rn=P.userData.teile.get(oe);return rn||P.userData.teile.set(oe,rn=[]),rn.push(Jt),Jt}let Fe=new Map,Ge=P=>{let q=P.clippingPlanes&&P.clippingPlanes[0];if(!q)return Lt;let oe=Fe.get(q);return oe||(oe=Lt.clone(),oe.clippingPlanes=P.clippingPlanes,Fe.set(q,oe)),oe};function Ie(P,q,oe,ge,Pe){let Qe=new On(q,oe);Qe.renderOrder=Pe||40,Qe.castShadow=Qe.receiveShadow=ht,P.add(Qe),Cn[ge].koerper.push(Qe);let Ee=new On(q,Ge(oe));return Ee.visible=!1,Ee.renderOrder=39,P.add(Ee),Cn[ge].vor.push(Ee),Qe}function Yt(){st.forEach(P=>{P.userData.teile&&(P.userData.teile.forEach((q,oe)=>{let ge=q.length>1?Bu(q,!1):q[0];q.length>1&&q.forEach(Pe=>Pe.dispose()),Ie(P,ge,oe,P.userData.f)}),P.userData.teile=null)})}let Ne=(P,q,oe,ge,Pe)=>new Pd(P,q,oe,Pe??(c?1:2),ge??.002),ft=(P,q,oe)=>new xo(P,P,q,oe||20).rotateX(as/2),Ln=(P,q,oe)=>new xo(P,P,q,oe||16),ot=(P,q,oe)=>new xo(P,P,q,oe||16).rotateZ(as/2),Ht=P=>Rv(P,.6);function Gt(P,q,oe,ge,Pe,Qe){let Ee=Qe||new _o;return Ee.moveTo(P+Pe,q),Ee.lineTo(oe-Pe,q),Ee.quadraticCurveTo(oe,q,oe,q+Pe),Ee.lineTo(oe,ge-Pe),Ee.quadraticCurveTo(oe,ge,oe-Pe,ge),Ee.lineTo(P+Pe,ge),Ee.quadraticCurveTo(P,ge,P,ge-Pe),Ee.lineTo(P,q+Pe),Ee.quadraticCurveTo(P,q,P+Pe,q),Ee}function an(P,q,oe){let ge=P.index?P.toNonIndexed():P,Pe=ge.attributes.position,Qe=ge.attributes.normal,Ee=new Float32Array(Pe.count*2),Ke=2.6,Ot=.62,Jt=oe||0;for(let rn=0;rn<Pe.count;rn++){let An=Pe.getX(rn),ti=Pe.getY(rn),si=Pe.getZ(rn),Ci=Math.abs(Qe.getX(rn)),Xi=Math.abs(Qe.getY(rn)),di=Math.abs(Qe.getZ(rn)),rr,Bi;q==="z"?(rr=si,Bi=Ci>=Xi?ti:An,di>Ci&&di>Xi&&(rr=An*.25,Bi=ti)):(rr=ti,Bi=di>=Ci?An:si+.31,Xi>Ci&&Xi>di&&(rr=An*.22+si*.5,Bi=si)),Ee[rn*2]=rr/Ke+Jt,Ee[rn*2+1]=Bi/Ot+Jt*.7}return ge.setAttribute("uv",new tn(Ee,2)),ge}let nt=new ss;nt.position.set(o,-A,y),nt.visible=!1,e.add(nt),nt.add(ve,et,fe);let Un=C(nt,"p",0,0,0),yn=on.t/2,bn={u0:2.14,u1:2.66,x0:-.44,x1:-.04,tief:.2};{let P=Gt(-yn-.004,-on.l-.004,yn+.004,.004,.003);P.holes.push(Gt(bn.x0,-bn.u1,bn.x1,-bn.u0,.018,new Ko));let q=new Jo(P,{depth:on.platte-.002,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:1,curveSegments:6});q.translate(0,0,on.h-on.platte+.001),Y(Un,Ht(q),D.p.keramik,0,0,0);let oe=(bn.x0+bn.x1)/2,ge=(bn.u0+bn.u1)/2,Pe=bn.x1-bn.x0,Qe=bn.u1-bn.u0,Ee=on.h-on.platte,Ke=.012;Y(Un,Ne(Pe+.02,Qe+.02,Ke,.002,1),D.p.becken,oe,ge,Ee-bn.tief),[[oe,bn.u0-Ke/2,Pe+.02,Ke],[oe,bn.u1+Ke/2,Pe+.02,Ke]].forEach(Ot=>Y(Un,Ne(Ot[2],Ot[3],bn.tief,.002,1),D.p.becken,Ot[0],Ot[1],Ee-bn.tief/2)),[[bn.x0-Ke/2,ge],[bn.x1+Ke/2,ge]].forEach(Ot=>Y(Un,Ne(Ke,Qe+.04,bn.tief,.002,1),D.p.becken,Ot[0],Ot[1],Ee-bn.tief/2)),Y(Un,ft(.045,.004,24),D.p.dunkel,oe,ge,Ee-bn.tief+.008),Y(Un,Ne(.52,.9,.003,.001,1),D.p.kochfeld,-.2,.7,on.h+.0012),Y(Un,ft(.052,.006,28),D.p.weiss,.16,1.78,on.h+.002)}let ce=(function(){let q=[],oe=new fn,ge=0;for(let Pe=0;Pe<7;Pe++)q.push(Pe===2?2.4:1),ge+=q[Pe];return U(512,4,(Pe,Qe,Ee)=>{let Ke=0;for(let Ot=0;Ot<7;Ot++){g(Ot/6,oe);let Jt=q[Ot]/ge*Qe;Pe.fillStyle="#"+oe.clone().convertLinearToSRGB().getHexString(),Pe.fillRect(Math.floor(Ke),0,Math.ceil(Jt)+1,Ee),Ke+=Jt}})})();ce.wrapS=ce.wrapT=ca,ce.anisotropy=1;let mt={uVorn:{value:0},uAn:{value:0},uHinten:{value:-9},uAn2:{value:0},uFarben:{value:ce}},we=new On(new nr(on.t+.008,on.l+.008),new Dn({transparent:!0,blending:Fs,depthWrite:!1,depthTest:!0,uniforms:mt,vertexShader:"varying vec2 vUv; varying float vU; void main() { vUv = uv; vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uVorn, uAn, uHinten, uAn2; uniform sampler2D uFarben; varying vec2 vUv; varying float vU;
        void main() { float d = uVorn - vU, e = vU - uHinten; if (d < 0.0 || e < 0.0) discard; vec3 f = texture2D(uFarben, vec2(vUv.x, .5)).rgb;
          float glut = exp(-d / .62) * 1.25 + exp(-d / .09) * 1.1; vec3 c = (f * glut + vec3(1.0, .97, .9) * exp(-d / .03) * 1.6) * uAn;
          c += (f * (exp(-e / .7) * 1.3 + exp(-e / .1) * 1.1) + vec3(1.0, .97, .9) * exp(-e / .03) * 1.6) * uAn2;      /* beim Schmelzen gl\xFCht die Kante, an der der Stein wieder Licht wird */
          gl_FragColor = vec4(clamp(c, 0.0, 20.0), 1.0); }`}));we.geometry.translate(0,-on.l/2,0),we.position.set(0,0,on.h+.004),we.renderOrder=46,we.visible=!1,nt.add(we);let Xe=new On(new nr(.52,.9),new Xr({transparent:!0,opacity:0,depthWrite:!1,clippingPlanes:[Zt,At],map:U(256,512,(P,q,oe)=>{P.clearRect(0,0,q,oe),P.strokeStyle="rgba(150,152,158,.55)",P.lineWidth=1.5,[[.3,.2,.16],[.3,.56,.16],[.72,.22,.12],[.72,.52,.15]].forEach(ge=>{P.beginPath(),P.arc(ge[0]*q,ge[1]*oe,ge[2]*q,0,as*2),P.stroke()}),P.fillStyle="rgba(150,152,158,.5)";for(let ge=0;ge<7;ge++)P.fillRect(q*(.2+ge*.09),oe*.9,q*.05,2)})}));Xe.position.set(-.2,-.7,on.h+.0031),Xe.renderOrder=41,nt.add(Xe);let vt=C(nt,"r",0,0,0),dt=on.h-on.platte-on.sockel,Nt=on.sockel+dt/2,nn=.019,Wn=.003;Y(vt,Ne(on.t-.12,on.l-.1,on.sockel,.002,1),D.k.korpus,0,on.l/2,on.sockel/2),Y(vt,Ne(on.t-2*nn-.004,on.l-2*nn-.004,dt-.004,.002,1),D.k.korpus,0,on.l/2,Nt),[0+nn/2,on.l-nn/2].forEach(P=>Y(vt,Ne(on.t,nn,dt,.0025),D.k.glas,0,P,Nt)),Y(vt,Ne(nn,on.l-2*nn-2*Wn,dt,.0025),D.k.glas,yn-nn/2,on.l/2,Nt);let qn=[[nn+Wn,1.2,3],[1.2,1.8,1],[1.8,2.6,3],[2.6,on.l-nn-Wn,3]],Ki=[.135,(dt-.135)/2,(dt-.135)/2],ir=[];qn.forEach((P,q)=>{let oe=P[0]+(q?Wn/2:0),ge=P[1]-(q<3?Wn/2:0),Pe=ge-oe,Qe=(oe+ge)/2,Ee=on.sockel+dt;(P[2]===1?[dt]:Ki).forEach((Ke,Ot)=>{let Jt=Ke-Wn,rn=Ee-Ke/2;Ee-=Ke;let An=C(vt,"r",-yn+nn/2,Qe,rn);if(Y(An,Ne(nn,Pe,Jt,.0025),D.k.glas,0,0,0),P[2]===1)Y(An,Ln(.008,Pe-.08,14),D.k.stahl,-nn/2-.034,0,Jt/2-.05),[-1,1].forEach(ti=>Y(An,ot(.006,.034,10),D.k.stahl,-nn/2-.017,ti*(Pe/2-.09),Jt/2-.05));else{let ti=Jt/2-.034;Y(An,Ne(.004,.15,.024,.0019,2),D.k.mulde,-nn/2+.0012,0,ti),Y(An,Ne(.004,.146,.004,.0015,1),D.k.lippe,-nn/2+6e-4,0,ti-.0125),Y(An,Ne(.46,Pe-.05,Math.max(.06,Jt-.06),.003,1),D.k.kasten,nn/2+.23,0,-.012)}P[2]!==1&&Ot===0&&ir.push({g:An,x0:-yn+nn/2,nr:ir.length})})});let ga=(function(){let P=[],q=on.t+.012,oe=on.l+.012,ge=.008,Pe=(Ee,Ke,Ot,Jt)=>{let rn=new fa(Ee,Ke,ge).toNonIndexed();rn.translate(Ot,Jt,0),P.push(rn)};Pe(q,.004,0,.006),Pe(q,.004,0,-on.l-.006),Pe(.004,oe,-yn-.006,-on.l/2),Pe(.004,oe,yn+.006,-on.l/2);let Qe=new On(Bu(P,!1),new Xr({color:0,transparent:!0,blending:Fs,depthWrite:!1,depthTest:!0}));return Qe.renderOrder=46,Qe.visible=!1,nt.add(Qe),Qe})(),_s=C(nt,"r",.06,2.4,on.h);Y(_s,ft(.027,.035,24),D.r.stahl,0,0,.0175),Y(_s,ft(.0135,.27,18),D.r.stahl,0,0,.17);{let P=new ec([B(0,0,.3),B(-.006,0,.355),B(-.05,0,.405),B(-.13,0,.415),B(-.2,0,.385),B(-.225,0,.33)]);Y(_s,new _u(P,c?14:28,.0125,c?8:14,!1),D.r.stahl,0,0,0),Y(_s,ft(.015,.03,16),D.r.stahl,-.226,0,.318),Y(_s,Ne(.012,.07,.012,.004,1),D.r.stahl,0,-.045,.075)}let xi={x0:.31,x1:.87,u0:-.2,u1:2.3,d:.11},_r=C(nt,"b",0,0,0);Y(_r,an(Ne(xi.x1-xi.x0,xi.u1-xi.u0,xi.d,.004),"u"),D.b.nuss,(xi.x0+xi.x1)/2,(xi.u0+xi.u1)/2,on.h+xi.d/2+5e-4),Y(_r,an(Ne(xi.x1-xi.x0-.01,.1,on.h,.004),"z",.37),D.b.nuss,(xi.x0+xi.x1)/2,xi.u0+.055,on.h/2);let $n={x:2.5,u:1.3,l:2.4,b:.98,h:.76,d:.075},ys=C(nt,"b",0,0,0);Y(ys,an(Ne($n.b,$n.l,$n.d,.004),"u",.21),D.b.nuss,$n.x,$n.u,$n.h-$n.d/2),[-1,1].forEach(P=>Y(ys,an(Ne($n.b-.2,.075,$n.h-$n.d,.004),"z",.5+P*.13),D.b.nuss,$n.x,$n.u+P*($n.l/2-.32),($n.h-$n.d)/2));{let q=(Ee,Ke,Ot,Jt,rn,An,ti,si,Ci)=>{let Xi=Ot.index?Ot.toNonIndexed():Ot;for(let di in Xi.attributes)di!=="position"&&di!=="normal"&&di!=="uv"&&Xi.deleteAttribute(di);Xi.applyMatrix4(k.compose(zt.set(Jt,rn,An),yt.setFromEuler(kt.set(ti||0,si||0,Ci||0)),bt)),Ee.push(Xi)},oe=[],ge=[];[-1,1].forEach(Ee=>{q(oe,0,ot(.011,.46,10),.01,Ee*.215,.011),q(oe,0,ft(.011,.45,10),.235,Ee*.215,.235),q(oe,0,ot(.011,.45,10),.015,Ee*.215,.455),q(oe,0,ft(.011,.47,10),-.215,Ee*.215,.69,0,-.12,0)}),q(oe,0,Ln(.011,.43,10),-.215,0,.011),q(oe,0,Ln(.011,.43,10),.235,0,.011),q(ge,0,Ne(.44,.43,.05,.015),.01,0,.485),q(ge,0,Ne(.04,.43,.4,.015),-.235,0,.74,0,-.12,0);let Pe=Bu(oe,!1),Qe=Bu(ge,!1);[[-1,-.78],[-1,0],[-1,.78],[1,-.78],[1,0],[1,.78]].forEach(Ee=>{let Ke=new ss;Ke.position.set($n.x+Ee[0]*($n.b/2+.13),-($n.u+Ee[1]),0),Ke.rotation.z=Ee[0]<0?0:as,ys.add(Ke),Ie(Ke,Pe,D.b.chrom,"b"),Ie(Ke,Qe,D.b.leder,"b")})}let Ct={x:-2.78,t:.62,u0:2,h:2.2,so:.09},Li=C(nt,"r",0,0,0),ci=[Ct.u0,Ct.u0+.6,Ct.u0+1.2,Ct.u0+2.4,Ct.u0+3],ri={u0:ci[2],u1:ci[3],z0:on.h,z1:2.02};Y(Li,Ne(Ct.t-.06,3-.02,Ct.so,.002,1),D.r.korpus,Ct.x-Ct.t/2-.03,Ct.u0+1.5,Ct.so/2),[[ci[0],ci[2]],[ci[3],ci[4]]].forEach(P=>Y(Li,Ne(Ct.t-nn,P[1]-P[0]-.002,Ct.h-Ct.so,.002,1),D.r.korpus,Ct.x-nn-(Ct.t-nn)/2,(P[0]+P[1])/2,Ct.so+(Ct.h-Ct.so)/2)),[ci[0]+nn/2-.001,ci[4]-nn/2+.001].forEach(P=>Y(Li,Ne(Ct.t,nn,Ct.h-Ct.so,.0025),D.r.glas,Ct.x-Ct.t/2,P,Ct.so+(Ct.h-Ct.so)/2));let Fr=(P,q,oe,ge,Pe,Qe)=>{let Ee=q-P-Wn,Ke=ge-oe-Wn;Y(Li,Ne(nn,Ee,Ke,.0025),Pe||D.r.glas,Ct.x-nn/2,(P+q)/2,(oe+ge)/2),Qe&&(Y(Li,Ne(.004,.024,.15,.0019,2),D.r.mulde,Ct.x+.0012,Qe>0?q-.04:P+.04,1.06),Y(Li,Ne(.004,.004,.146,.0015,1),D.r.lippe,Ct.x+6e-4,(Qe>0?q-.04:P+.04)+.0125,1.06))};Fr(ci[0],ci[1],Ct.so,1.42,null,1),Fr(ci[0],ci[1],1.42,Ct.h,null,0),Fr(ci[1],ci[2],Ct.so,.58,null,0),Fr(ci[1],ci[2],.58,1.175,D.r.grafit,0),Fr(ci[1],ci[2],1.175,1.63,D.r.grafit,0),Fr(ci[1],ci[2],1.63,Ct.h,null,0),[[.58,1.175],[1.175,1.63]].forEach(P=>Y(Li,Ln(.007,.5,12),D.r.stahl,Ct.x+.03,(ci[1]+ci[2])/2,P[1]-.06)),Fr(ci[3],ci[4],Ct.so,Ct.h,null,-1);{let P=(ri.u0+ri.u1)/2,q=ri.u1-ri.u0,oe=Ct.x-Ct.t/2;Y(Li,Ne(Ct.t-.04,q-.002,ri.z0-.014-Ct.so,.002,1),D.r.korpus,oe-.02,P,Ct.so+(ri.z0-.014-Ct.so)/2),[.3,.62].forEach(ge=>Y(Li,Ne(.002,q-.09,.003,5e-4,1),D.r.lippe,Ct.x-.0395,P,ge)),Y(Li,Ne(.02,q,ri.z1-ri.z0+.04,.002,1),D.r.innen,Ct.x-Ct.t+.01,P,(ri.z0+ri.z1)/2),[ri.u0+.045,ri.u1-.045].forEach(ge=>Y(Li,Ne(Ct.t-.05,.018,ri.z1-ri.z0,.002,1),D.r.innen,oe-.02,ge,(ri.z0+ri.z1)/2)),Y(Li,Ne(Ct.t,q-.002,Ct.h-ri.z1,.002,1),D.r.korpus,oe,P,(ri.z1+Ct.h)/2),Y(Li,Ne(Ct.t-.07,q-.13,.02,.002,1),D.r.innen,oe-.03,P,1.5),Y(Li,Ne(.02,q-.16,.012,.003,1),D.r.led,Ct.x-Ct.t+.06,P,ri.z1-.012),fe.position.set(Ct.x-.28,-P,1.72)}let Ha=C(Li,"r",0,0,0);Y(Ha,Ne(Ct.t-.045,ri.u1-ri.u0-.135,on.platte,.0015,1),D.r.keramik,Ct.x-(Ct.t-.045)/2-.012,(ri.u0+ri.u1)/2,ri.z0-on.platte/2);let fl=[[ri.u0,1],[ri.u1,-1]].map(P=>{let q=new ss;q.position.set(Ct.x-nn/2,-P[0],0),Li.add(q);let oe=C(q,"r",0,0,0),ge=(ri.u1-ri.u0)/2-Wn,Pe=Ct.h-Ct.so-Wn;return Y(oe,Ne(nn,ge,Pe,.0025),D.r.glas,0,P[1]*(ge/2+Wn/2),Ct.so+(Ct.h-Ct.so)/2),Y(oe,Ne(.004,.024,.15,.0019,2),D.r.mulde,nn/2+.0012,P[1]*(ge-.035),1.06),Y(oe,Ne(.004,.004,.146,.0015,1),D.r.lippe,nn/2+6e-4,P[1]*(ge-.035)+.0125,1.06),{dreh:q,s:P[1]}}),Wi={x:-.05,u:1.05,bx:.78,lu:1.52},qi=C(nt,"r",0,0,0),Xn={x0:-3.4,x1:4.7,u0:-4.2,u1:7.7},I=2.62,re=[.4,1.6],be=P=>r(-4,-.6,P);{let P=new nr(Xn.x1-Xn.x0+8,20,48,80),q=P.attributes.position,oe=new Float32Array(q.count*3),ge=P.attributes.uv;P.translate((Xn.x0+Xn.x1)/2,-1.7,0);for(let Qe=0;Qe<q.count;Qe++){let Ee=q.getX(Qe),Ke=q.getY(Qe),Ot=-Ke,Jt=Math.hypot((Ee-re[0])/1.1,(Ot-re[1])*.8),rn=(.16+.84*Math.pow(1-r(1.2,7.5,Jt),1.5))*r(-8.2,-2.2,Ot)*(1-r(Xn.x1+.2,Xn.x1+3.5,Ee))*(1-r(-Xn.x0+.2,-Xn.x0+3.5,-Ee));oe[Qe*3]=rn*.8,oe[Qe*3+1]=rn*.775,oe[Qe*3+2]=rn*.74,ge.setXY(Qe,(Ee+.37)/3.2,(Ke+.11)/3.2)}P.setAttribute("color",new tn(oe,3)),D.r.boden=Be("r",new Ba({map:Hn,vertexColors:!0,roughness:.62,metalness:0}),.1);let Pe=Ie(qi,P,D.r.boden,"r");Pe.castShadow=Pe.receiveShadow=!1}let ye=(P,q,oe,ge)=>{let Pe=U(Math.round(P*oe),Math.round(q*oe),(Ee,Ke,Ot)=>ge(Ee,Ke,Ot,oe)),Qe=new Xr({map:Pe,transparent:!0,side:Gi});return Cn.r.mats.push(Qe),[new nr(P,q),Qe]},he=(P,q,oe,ge,Pe,Qe)=>{P.save(),P.translate(q,oe),P.scale(ge,Pe);let Ee=P.createRadialGradient(0,0,0,0,0,1);Ee.addColorStop(0,"rgba(255,232,198,"+Qe+")"),Ee.addColorStop(.5,"rgba(255,232,198,"+(Qe*.42).toFixed(3)+")"),Ee.addColorStop(1,"rgba(255,232,198,0)"),P.fillStyle=Ee,P.fillRect(-1,-1,2,2),P.restore()},Ye=(P,q,oe,ge,Pe,Qe,Ee)=>{let Ke=P.createLinearGradient(q,oe,ge,Pe);Ke.addColorStop(0,"rgba(0,0,0,"+Qe+")"),Ke.addColorStop(1,"rgba(0,0,0,"+Ee+")"),P.fillStyle=Ke,P.fillRect(0,0,P.canvas.width,P.canvas.height)},wt=c?64:128,ct=Xn.x1-Xn.x0,Ze=Xn.u1-Xn.u0;{let[P,q]=ye(ct,I,wt,(ge,Pe,Qe,Ee)=>{ge.fillStyle="#9a9086",ge.fillRect(0,0,Pe,Qe),[1,2.9,4.8,6.7].forEach(Ke=>he(ge,Ke*Ee,-.1*Ee,.95*Ee,2.3*Ee,.5)),Ye(ge,0,0,0,Qe,0,.38),Ye(ge,0,0,.9*Ee,0,.42,0),Ye(ge,Pe,0,Pe-.9*Ee,0,.42,0),Ye(ge,0,Qe,0,Qe-.35*Ee,.3,0)});P.rotateX(as/2),P.translate((Xn.x0+Xn.x1)/2,-Xn.u1,I/2);let oe=Ie(qi,P,q,"r");oe.castShadow=oe.receiveShadow=!1}{let[P,q]=ye(Ze,I,wt,(ge,Pe,Qe,Ee)=>{ge.fillStyle="#8f867c",ge.fillRect(0,0,Pe,Qe),[.9,2.6,4.3,9.6,11].forEach(Ot=>he(ge,Pe-Ot*Ee,-.1*Ee,.9*Ee,2.2*Ee,.42)),Ye(ge,0,0,0,Qe,0,.4),Ye(ge,Pe,0,Pe-.9*Ee,0,.42,0),Ye(ge,0,Qe,0,Qe-.35*Ee,.3,0);let Ke=ge.createLinearGradient(0,0,3.6*Ee,0);Ke.addColorStop(0,"rgba(0,0,0,1)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),ge.fillStyle=Ke,ge.fillRect(0,0,Pe,Qe)});P.rotateX(as/2),P.rotateZ(-as/2),P.translate(Xn.x0,-(Xn.u0+Xn.u1)/2,I/2);let oe=Ie(qi,P,q,"r");oe.castShadow=oe.receiveShadow=!1}{let[P,q]=ye(ct,Ze,c?32:64,(ge,Pe,Qe,Ee)=>{ge.fillStyle="#6f685f",ge.fillRect(0,0,Pe,Qe),he(ge,(Wi.x-Xn.x0)*Ee,(Wi.u-Xn.u0)*Ee,3.2*Ee,3.6*Ee,.34),he(ge,($n.x-Xn.x0)*Ee,($n.u-Xn.u0)*Ee,1.8*Ee,1.8*Ee,.22),Ye(ge,0,0,1.1*Ee,0,.3,0),Ye(ge,Pe,0,Pe-1.1*Ee,0,.3,0),Ye(ge,0,Qe,0,Qe-1.1*Ee,.3,0);let Ke=ge.createLinearGradient(0,0,0,4*Ee);Ke.addColorStop(0,"rgba(0,0,0,1)"),Ke.addColorStop(1,"rgba(0,0,0,0)"),ge.fillStyle=Ke,ge.fillRect(0,0,Pe,Qe)});P.rotateX(as),P.rotateZ(as),P.scale(-1,1,1),P.translate((Xn.x0+Xn.x1)/2,-(Xn.u0+Xn.u1)/2,I);let oe=Ie(qi,P,q,"r");oe.material.side=Gi,oe.castShadow=oe.receiveShadow=!1}[-1.75,.15,2.05,3.95,5.85,Xn.u1-.04].forEach(oe=>Y(qi,Ne(.09,.075,I,.003,1),D.r.alu,Xn.x1-.045,oe,I/2)),[.04,I-.04].forEach(oe=>Y(qi,Ne(.09,Xn.u1- -1.75,.08,.003,1),D.r.alu,Xn.x1-.045,(-1.75+Xn.u1)/2,oe)),Y(qi,Ne(.012,Xn.u1- -1.75,I,.001,1),D.r.scheibe,Xn.x1-.03,(-1.75+Xn.u1)/2,I/2);{let P=I-.02;[[-1,0],[1,0]].forEach(q=>Y(qi,Ne(.035,Wi.lu,.045,.003,1),D.r.rahmen,Wi.x+q[0]*(Wi.bx/2-.0175),Wi.u,P)),[-1,0,1].forEach(q=>Y(qi,Ne(Wi.bx-.07,.035,.045,.003,1),D.r.rahmen,Wi.x,Wi.u+q*(Wi.lu/2-.0175),P)),[-1,1].forEach(q=>Y(qi,Ne(Wi.bx-.075,Wi.lu/2-.058,.006,.001,1),D.r.feld,Wi.x,Wi.u+q*(Wi.lu/4-.0045),P+.012)),ve.position.set(Wi.x,-Wi.u,I-.35)}[[-1.6,-.4],[-1.6,1.1],[-1.6,2.6],[-1.6,4.1],[-1.6,5.6],[1.45,-.7],[1.45,.6],[1.45,1.9],[1.45,3.2],[1.45,4.5],[3.75,-.4],[3.75,1.3],[3.75,3],[3.75,4.7],[-2.4,7.1],[-.5,7.1],[1.4,7.1],[3.3,7.1],[-.05,3.6],[-.05,5.2]].forEach(P=>{Y(qi,ft(.04,.004,20),D.r.spot,P[0],P[1],I-.004),Y(qi,new xu(.046,.006,6,24),D.r.rahmen,P[0],P[1],I-.004)}),Y(qi,ft(.004,I-1.62-.3,6),D.r.korpus,$n.x,$n.u,(I+1.62+.3)/2),Y(qi,ft(.05,.03,16),D.r.kupfer,$n.x,$n.u,I-.015),[[.07,.17,.3],[.12,.235,.21],[.15,.255,.12],[.14,.225,.03],[.1,.17,-.05]].forEach(q=>{let oe=new xo(q[0],q[1],.12,c?18:30,1,!0).rotateX(as/2);Y(qi,oe,D.r.kupfer,$n.x,$n.u,1.62+q[2])}),Y(qi,new yo(.06,16,10),D.r.birne,$n.x,$n.u,1.62+.08),D.r.kupfer.side=Gi,et.position.set($n.x,-$n.u,1.62-.12),Yt(),nt.traverse(P=>{let q=P;for(;q&&q!==Li&&q!==qi;)q=q.parent;q&&P.isMesh&&(P.castShadow=!1)});let ln=[[0,1.6,2.5,4.9,"k"],[Ct.x-.25,Ct.u0+1.5,1.9,4.6,"h"],[(xi.x0+xi.x1)/2,1.05,1.5,3.9,"t"],[$n.x,$n.u,2.6,3.9,"ti"]].map(P=>{let q=new On(new nr(P[2],P[3]),new Xr({map:pt,transparent:!0,depthWrite:!1,color:0,opacity:0}));return q.position.set(P[0],-P[1],.004),q.renderOrder=41,q.userData.art=P[4],nt.add(q),q}),Pt=new hi;Pt.setAttribute("position",new tn(new Float32Array(18),3));let mn=new js(Pt,new Ql({color:16777215,transparent:!0,opacity:0,blending:Fs,depthWrite:!1,depthTest:!1}));mn.renderOrder=48,mn.frustumCulled=!1,nt.add(mn);let Zn=document.querySelector("main.lw"),bi=(P,q,oe)=>{let ge=document.createElement(P);return ge.className=q,ge.setAttribute("aria-hidden","true"),ge.innerHTML=oe,Zn&&Zn.appendChild(ge),ge},Si=bi("p","kr-schild","<i></i>"+(x.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),Jn=bi("p","kr-hinweis","<i></i>"+(x.hinweis||"Scrollen: Die K\xFCche entsteht")),$t=bi("p","kr-mass","<b>0,00 m</b><span>"+(x.mass||"Breite der Insel")+"</span>"),Ei=$t.querySelector("b"),ui="",yr=a(),Ms=a(),Oi=a(),Nr=a(),Bn=new Vi,Di=new Vi,Ri=new Mi,Ui=1.78,ji={zu:"aus",wirbel:-1},ur=-1,Mr=-1,Va=-1;["r","b"].forEach(P=>Cn[P].mats.forEach(q=>{q.userData.env0=q.envMapIntensity,q.userData.gemalt=!!(q.isMeshBasicMaterial&&q.map)}));let Ga=a(),Kr=a(),ks=a(),pc=a(),To=a();function Wa(P,q){let oe=Cn[P];if(q===oe.wert)return;oe.wert=q,oe.mats.forEach(Pe=>{Pe.opacity=q});let ge=q>.001&&q<.999;oe.vor.forEach(Pe=>{Pe.visible=ge}),oe.koerper.forEach(Pe=>{Pe.visible=q>.001})}let _i=P=>P*P*(3-2*P);return{groesse(P){Ui=P},bild(P){let q=P.t,oe=q*cm,ge=oe>.45&&q<.9995;nt.visible=ge;let Pe=_i(L(Ni.an,oe)),Qe=Pe*(1-_i(L(Ni.raus,oe))),Ee=1-L(Ni.fort,oe),Ke=1;if(P.ton&&P.ton.ereignis){let wi=oe<=.13||oe>Ni.dunkel[1]?"aus":oe<6.95?"ruhe":oe<Ni.tuer[1]-.08?"wirbel":oe<Ni.schub[0]+.06?"stopp":"finale",Yn=Math.round(s((oe-6.95)/(Ni.tuer[1]-.08-6.95),0,1)*16)/16;Yn!==ji.wirbel&&(ji.wirbel=Yn,P.ton.ereignis("station-wirbel",Yn)),wi!==ji.zu&&(ji.zu=wi,P.ton.ereignis("station",wi))}if(Si.style.opacity=(r(2,2.4,oe)*(1-r(10.3,10.6,oe))).toFixed(3),!ge){$t.style.opacity=0,Jn.style.opacity=0;return}let Ot=P.front-A,Jt=L(Ni.schmelze,oe),rn=Jt<=0?-9:W(-.15,on.l+.25,Jt);Zt.constant=P.front,At.constant=Jt<=0?1e6:-(A+rn),Wa("p",Jt<1?1:0),mt.uVorn.value=Ot,mt.uAn.value=1-r(on.l+.2,on.l+4.5,Ot),mt.uHinten.value=rn,mt.uAn2.value=Jt>0&&Jt<1?1:0,we.visible=Jt<1&&(Ot>0&&Ot<on.l+6||Jt>0);let An=L(Ni.raum,oe)*Ee;Wa("r",An);let ti=1-.97*L(Ni.dunkel,oe);ti!==Va&&(Va=ti,["r","b"].forEach(wi=>Cn[wi].mats.forEach(Yn=>{Yn.userData.gemalt?Yn.color.setScalar(ti):Yn.userData.env0!=null&&Yn.envMap&&(Yn.envMapIntensity=Yn.userData.env0*ti)}))),Xe.material.opacity=.8*(Jt<1?1:0);let si=L(Ni.hub,oe),Ci=P.dt>.25||ur<0?1:1-Math.exp(-P.dt*6);ur=ur<0?si:ur+(si-ur)*Ci;let Xi=(on.h-on.platte)*(1-ur)-.004*ur;Kt.constant=-(y+Xi),vt.visible=An>.001&&ur>.002;let di=r(0,.06,ur)*(1-r(.93,.995,ur))*An;ga.visible=di>.001,ga.position.z=Xi,ga.material.color.setRGB(2.4*di,2.1*di,1.6*di);let rr=_i(L(Ni.hahn,oe));_s.scale.z=Math.max(.001,rr),_s.visible=rr>.002&&An>.001,ir.forEach(wi=>{let Yn=(oe-Ni.zug[0])/(Ni.zug[1]-Ni.zug[0])*1.9-wi.nr*.3,Br=Yn>0&&Yn<1?Math.sin(Yn*as):0;wi.g.position.x=wi.x0-.26*Br*Br});let Bi=L(Ni.raum,oe)*(1-L(Ni.dunkel,oe)),dl=(c?1.25:1.7)*Bi;D.r.feld.color.setRGB(dl,dl*.93,dl*.8),D.r.spot.color.setRGB(2*Bi,1.75*Bi,1.35*Bi),ve.intensity=20*Bi,de.intensity=2.3*(.25+.75*Bi)*(.35+.65*ti),xe.intensity=.7*ti,ze.intensity=.75*Bi+.12*Ke,D.r.birne.color.setRGB(3*Bi,2.2*Bi,1.3*Bi);let mc=L(Ni.theke,oe),gc=P.dt>.25||Mr<0?1:1-Math.exp(-P.dt*6);Mr=Mr<0?mc:Mr+(mc-Mr)*gc;let Os=_i(Mr),pl=L(Ni.tisch,oe);_r.position.x=(1-Os)*1.5,_r.visible=Mr>.002,ys.visible=pl>.002,ys.position.z=-(1-_i(pl))*0,Wa("b",Math.min(r(0,.35,Mr),1)*Ee),et.intensity=4*Bi;let va=_i(L(Ni.tuer,oe)),vc=_i(L(Ni.schub,oe)),Ao=_i(L(Ni.auszug,oe));fl.forEach(wi=>{wi.dreh.rotation.z=wi.s*va*as/2*.995,wi.dreh.position.x=Ct.x-nn/2-vc*(Ct.t-.05)+va*.004}),Ha.position.x=Ao*.34;let Hs=r(.25,1,va)*Ke*Bi;D.r.led.color.setRGB(3.6*Hs,2.9*Hs,2.1*Hs),fe.intensity=5.5*Hs,ln.forEach(wi=>{let Yn=wi.userData.art;wi.material.opacity=(Yn==="k"?_i(ur)*.62:Yn==="h"?_i(ur)*.5:Yn==="t"?Os*.4:_i(pl)*.5)*An,Yn==="t"&&(wi.position.x=(xi.x0+xi.x1)/2+(1-Os)*1.5)}),de.target.position.set(o,-A-1.6,y+.6),de.position.copy(de.target.position).addScaledVector(St,14),ht&&(de.shadow.needsUpdate=!0);let qa=s(Ot,0,on.l),xc=Pt.attributes.position.array,ta=-yn-.012,Vs=on.h+.004;xc.set([ta,0,Vs,ta,-qa,Vs,ta-.1,0,Vs,ta+.1,0,Vs,ta-.1,-qa,Vs,ta+.1,-qa,Vs]),Pt.attributes.position.needsUpdate=!0;let Xa=r(Ni.stein[0]+.1,Ni.stein[0]+.3,oe)*(1-r(3.3,3.6,oe));mn.material.opacity=Xa*.8;let ml=(qa/on.l*(x.breite||3.2)).toFixed(2).replace(".",",")+" m";if(ml!==ui&&(ui=ml,Ei.textContent=ml),$t.style.opacity=Xa.toFixed(3),Jn.style.opacity=(r(3.3,3.6,oe)*(1-r(5,5.4,oe))).toFixed(3),Qe>0){let wi=Ui<1,Yn=wi?j:X,Br=P.zx*.22,_c=-P.zy*.12+Math.sin(P.zeit*.31)*.012,gl=um[0][0];if(oe<gl){let xa=Math.min(Yn[1](gl),Ot-3.4),Is=r(-2.9,-7.5,xa);yr.set(o+Br,-A-xa,y+Yn[2](gl)+.55*Is+_c),Ms.set(o,-A-(xa+W(4.2,3.1,Is)),y+Yn[5](gl)+.05*Is)}else yr.set(o+Yn[0](oe)+Br,-A-Yn[1](oe),y+Yn[2](oe)+_c),Ms.set(o+Yn[3](oe),-A-Yn[4](oe),y+Yn[5](oe));if(Oi.set(0,0,1),v&&(yr.set(o+v[0],-A-v[1],y+v[2]),Ms.set(o+v[3],-A-v[4],y+v[5])),Nr.copy(t.position),Bn.copy(t.quaternion),Ri.lookAt(yr,Ms,Oi),Di.setFromRotationMatrix(Ri),_&&_.has("kdebug")){let xa=B(0,0,-1).applyQuaternion(Bn),Is=B(0,1,0).applyQuaternion(Bn);window.__kern={h:+oe.toFixed(2),p:[Nr.x-o,-Nr.y-A,Nr.z-y].map(Ro=>+Ro.toFixed(2)),f:[xa.x,-xa.y,xa.z].map(Ro=>+Ro.toFixed(2)),u:[Is.x,-Is.y,Is.z].map(Ro=>+Ro.toFixed(2)),vornU:+Ot.toFixed(2)}}To.set(0,0,-1).applyQuaternion(Bn),pc.set(0,1,0).applyQuaternion(Bn),Kr.copy(Nr).addScaledVector(To,To.z<-.05?Math.min(40,(E-Nr.z)/To.z):9),Ga.copy(Nr).lerp(yr,Qe),ks.copy(Kr).lerp(Ms,Qe),ks.y+=1.7*Math.sin(as*Qe),pc.lerp(Oi,Qe).normalize(),Ri.lookAt(Ga,ks,pc),Di.setFromRotationMatrix(Ri),t.position.copy(Ga),t.quaternion.copy(Bn).slerp(Di,r(0,.12,Qe))}}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=Z,g=(l,M,w)=>new p(l,M,w),_=Math.PI*2,x=(l,M,w)=>Math.min(w,Math.max(M,l)),v=(l,M,w)=>{let f=x((w-l)/(M-l),0,1);return f*f*(3-2*f)},A=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),E=()=>{let l=0;for(let M=0;M<4;M++)l+=A();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new fn().setRGB(l[0],l[1],l[2],Zi));function W(l,M){l=x(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new fn).copy(y[w]).lerp(y[w+1],l-w)}Object.keys(Ir.spektrum||{}).forEach(function(l){let M=Ir.spektrum[l],w=new fn().setStyle(M[0],Zi),f={};w.getRGB(f,Zi);let F=Math.max(f.r,f.g,f.b,.001);w.setRGB(f.r/F,f.g/F,f.b/F,Zi),y[+l]&&y[+l].lerp(w,x(+M[1],0,1))});let B=new fn(1,.97,.92),L=l=>1.47+.15*l,ee=1.05,X={x:0,z:.34};function j(l){let M=[];for(let w=0;w<3;w++){let f=l+w*_/3;M.push([X.x+ee*Math.cos(f),X.z+ee*Math.sin(f)])}return M}function te(l,M,w,f,F,K){let $=-(l*w+M*f),ue=F/K,ne=1-ue*ue*(1-$*$);if(ne<0)return null;let Se=ue*$-Math.sqrt(ne);return[ue*l+Se*w,ue*M+Se*f]}function N(l,M){let w=j(l),f=-50,F=0,K=1,$=0,ue=!1,ne=[];for(let Se=0;Se<6;Se++){let pe=null;for(let me=0;me<3;me++){let qe=w[me],Ve=w[(me+1)%3],it=Ve[0]-qe[0],tt=Ve[1]-qe[1],Te=K*tt-$*it;if(Math.abs(Te)<1e-9)continue;let xt=((qe[0]-f)*tt-(qe[1]-F)*it)/Te,Fn=((qe[0]-f)*$-(qe[1]-F)*K)/Te;if(xt>1e-6&&Fn>=0&&Fn<=1&&(!pe||xt<pe.t)){let Ft=tt,ut=-it,Mt=Math.hypot(Ft,ut);Ft/=Mt,ut/=Mt;let Bt=(qe[0]+Ve[0])/2-X.x,Tt=(qe[1]+Ve[1])/2-X.z;Ft*Bt+ut*Tt<0&&(Ft=-Ft,ut=-ut),pe={t:xt,nx:Ft,nz:ut,s:Fn,k:me}}}if(!pe)return null;if(f+=K*pe.t,F+=$*pe.t,ne.push([f,F,pe.s,pe.k]),ue){let me=te(K,$,-pe.nx,-pe.nz,M,1);if(me)return{ein:ne[0],aus:[f,F],d:me};let qe=K*pe.nx+$*pe.nz;K-=2*qe*pe.nx,$-=2*qe*pe.nz}else{let me=te(K,$,pe.nx,pe.nz,1,M);if(!me)return null;K=me[0],$=me[1],ue=!0}}return null}let U=0,Q=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=N(l,L(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<Q&&M.ein[2]>.3&&M.ein[2]<.7&&(Q=w,U=l)}let G={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Ir.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},de=l=>x((l-G.geburt[0])/(G.geburt[1]-G.geburt[0]),0,1),xe=G.bruch,ze=G.ideen[1]+8e-4,ve={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Ir.worte){let l=Ir.worte;l.funke&&(ve.funke=l.funke),l.fest&&l.fest.length&&(ve.fest=l.fest),l.linie&&l.linie.length===8&&(ve.linie=l.linie),l.versteckt&&l.versteckt.length&&(ve.versteckt=l.versteckt.concat(ve.versteckt.slice(0,l.allgemeineDazu||0)))}let et=Ir.konzept&&Ir.konzept.length===7?Ir.konzept:null,fe=7,St=c?.4:.25,ht=Ld&&Ld.baue?Ld:null,At=.875,Zt=ht?ht.weg*100/1400:0,Cn=1+Zt,Be=l=>l>At?l+Zt:l,ke=l=>l<=At?l:l<=At+Zt?At:l-Zt,qt=l=>Zt?x((l-At)/Zt,0,1):0,gt=l=>/^s3:/.test(l)?At+parseFloat(l.slice(3))*Zt:Be(+l),Lt=-22,xn=[28,45],_n=60,Hn=ht?ht.laenge:0,Oe=_n+Hn,pt=-18.5,D=-4.6,Kt=-8.6,st=3.6,zt=1.1,yt=l=>st*(1-.93*v(Kt,D,l)),kt=Lt+.8,bt=pt-.75,k=bt+.3,C=2.6,Y=8,Fe=1.26,Ge=c?1.4:1.9,Ie=.55,Yt=k+C+2.45,Ne=l=>Yt+l*Fe,ft=8.6,Ln=1,ot=.35,Ht=1.5,Gt=9.4,an=1,nt=Gt+(fe-1)*an,Un=l=>ft+(l-3)*Ln,yn=l=>Ht*(l-3)*(l-3)/9,bn=l=>2*Ht*(l-3)/(9*Ln),ce=l=>Gt+l*an,mt=Math.ceil(Oe/St)+1,we=Math.ceil((nt+2)/St)+1,Xe=l=>l/(fe-1),vt=[];for(let l=0;l<fe;l++)vt.push(N(U,L(Xe(l))));let dt=vt[0].ein[0],Nt=[{s:xn[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Ir.leit&&Ir.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:Ir.werkNamen&&Ir.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:xn[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Ir.leit&&Ir.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Nt.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=W(l.u)});let nn=Nt[1].unten_s+5,Wn=Nt.slice(),qn=ht?{s:nn+(ht.zone[0]+ht.zone[1])/2,b:ht.breite,h:ht.zone[1]-ht.zone[0],oben_s:nn+ht.zone[0],unten_s:nn+ht.zone[1],leit:ht.leit,leitText:Ir.station&&Ir.station.leitText||""}:null;qn&&Wn.push(qn);let Ki=new Float32Array(fe),ir=c?nt+1.05:nt+(et?2.3:.15);function ga(l,M,w){let f=Wn[l];return M!==f.leit?0:l===Wn.length-1?1-v(f.unten_s+.6,f.unten_s+3,w):1}let _s=g(),xi=g(),_r=[0,0,0,0];function $n(l,M,w){let f=M.d[1]/M.d[0],F=M.aus[1],K=M.aus[0],$=Un(l),ue=ce(l),ne=2*(K+($-F)/f)-ue,Se=Math.max(ue-ne,.5),pe=x((w-ne)/Se,0,1);return w<=ne?(_r[0]=F+f*(w-K),_r[1]=f):w>=ue?(_r[0]=$,_r[1]=0):(_r[0]=F+f*(ne-K)+f*(w-ne-Se*pe*pe*pe*(1-.5*pe)),_r[1]=f*(1-pe*pe*(3-2*pe))),_r[2]=pe,_r[3]=yn(l)*v(ne,ue+1.5,w),_r}function ys(l,M,w,f,F){let K=w[l],$=v(1.5,6,M),ue=(K.aus[0]+K.d[0]*M)*(1-$)+M*$,ne=$n(l,K,ue),Se=ne[0],pe=ne[1],me=ne[2],qe=ne[3],Ve=l===3?0:qe/yn(l);f.set(Se,-ue,qe),F.set(1,pe,bn(l)*Ve+.42*Math.sin(Math.PI*me)).normalize();let it=l<fe-1?l+1:l-1;ne=$n(it,w[it],ue);let tt=Math.max(.012,Math.hypot(ne[0]-Se,ne[3]-qe)/Math.sqrt(1+pe*pe)*.52),Te=Math.min(tt,ot)*(1+(l===Nt[0].leit?.78:.55)*Ki[l]*v(Gt-1.2,Gt-.2,M)),xt=1-v(.8,1.15,tt/ot);for(let ut=0;ut<Wn.length;ut++){let Mt=Wn[ut],Bt=ut===Wn.length-1;if(M<Mt.oben_s-7||!Bt&&M>Mt.unten_s+6.4)continue;let Tt=v(Mt.oben_s-7,Mt.oben_s-.8,M)*(Bt?1:1-v(Mt.unten_s+.8,Mt.unten_s+6.4,M)),_e=0,dn=0;for(let zn=0;zn<fe;zn++){let Je=1+1.4*ga(ut,zn,M);_e+=Je,zn<l&&(dn+=Je)}let It=1+1.4*ga(ut,l,M);_s.set(ft+((dn+It/2)/_e-.5)*Mt.b,-M,-.06),f.lerp(_s,Tt),xi.set(1,0,0),F.lerp(xi,Tt).normalize(),Te+=(It/_e*Mt.b/2*1.02-Te)*Tt,xt=Math.max(xt,Tt)}let Fn=Wn[Wn.length-1].unten_s+.8,Ft=x((M-Fn)/(Oe-.15-Fn),0,1);return Ft>0&&(f.x+=(ft-f.x)*Ft,f.z*=1-Ft,Te=Math.max(.012,Te*(1-Ft)*(1+1.8*Ft))),[Te,xt]}let Ct=new Float32Array(mt*fe*4),Li=new Float32Array(mt*fe*4),ci=g(),ri=g(),Fr=vt;function Ha(l,M){Fr=l;for(let w=0;w<fe;w++)for(let f=0;f<M;f++){let F=ys(w,f*St,l,ci,ri),K=(w*mt+f)*4;Ct[K]=ci.x,Ct[K+1]=ci.y,Ct[K+2]=ci.z,Ct[K+3]=F[0],Li[K]=ri.x,Li[K+1]=ri.y,Li[K+2]=ri.z,Li[K+3]=F[1]}}Ha(vt,mt);function fl(l){let M=new $l(l,mt,fe,xs,Ns);return M.minFilter=M.magFilter=qr,M.needsUpdate=!0,M}let Wi=fl(Ct),qi=fl(Li),Xn=!1;function I(l,M){let[w,f]=Nt,F=qn,K=1-Math.exp(-M*7),$=[v(ir,ir+.6,l)*(1-v(w.unten_s+2,w.unten_s+4,l)),v(w.unten_s+5.15,w.unten_s+5.75,l)*(1-v(f.unten_s+2,f.unten_s+4,l))];F&&$.push(v(f.unten_s+5.15,f.unten_s+5.75,l)*(1-v(F.unten_s+2,F.unten_s+4,l)));let ue=!1,ne=new Float32Array(fe);Wn.forEach((Se,pe)=>{ne[Se.leit]=Math.max(ne[Se.leit],$[pe])}),Wn.map(Se=>Se.leit).filter((Se,pe,me)=>me.indexOf(Se)===pe).forEach(Se=>{let pe=Ki[Se]+(ne[Se]-Ki[Se])*K;Math.abs(ne[Se]-pe)<.002&&(pe=ne[Se]),pe!==Ki[Se]&&(Ki[Se]=pe,ue=!0)}),We.uLeitA.value=Ki[w.leit],We.uLeitB.value=Ki[f.leit],We.uLeitC.value=F&&F.leit!==w.leit&&F.leit!==f.leit?Ki[F.leit]:0,(ue||!Xn)&&(Xn=!0,Ha(Fr,mt),Wi.needsUpdate=!0,qi.needsUpdate=!0)}let re=new Sd({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),be=window.devicePixelRatio||1,ye=Math.min(be,c?1.5:2),he=Math.min(be,c?1:1.25),Ye=(function(){let l=[ye];[1.5,1.25,1].forEach(f=>{f<l[l.length-1]-.01&&f>=he-.01&&l.push(f)});let M=l.map(f=>({pr:f,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),wt=1;re.setPixelRatio(Ye[0].pr),re.setClearColor(0,1);let ct=new Yo,Ze=new Ur(45,1,.05,300),We={uFront:{value:Lt},uZeit:{value:0},uMaus:{value:new lt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:Wi},tB:{value:qi},uWelle0:{value:new ii(0,0,0,-99)},uWelle1:{value:new ii(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ii(0,22,0,0)},uStrahlL:{value:new ii(0,0,0,0)},uRingL:{value:new ii(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ln=(l,M)=>{let w={};return l.forEach(f=>{w[f]=We[f]}),Object.assign(w,M||{})},Pt={blending:Fs,depthWrite:!1,depthTest:!1,transparent:!0},mn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Zn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,bi=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Si=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Jn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${mt}.0; const float NB = ${fe}.0; const float DS = ${St.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Nt[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Nt[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${qn?qn.leit:99}.0))) * uLeitC) * smoothstep(${(Gt-1.2).toFixed(2)}, ${(Gt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Gt-1.2).toFixed(2)}, ${(Gt-.2).toFixed(2)}, s); }`;(function(){let l=fe*mt*2,M=new Float32Array(l),w=new Float32Array(l),f=new Float32Array(l),F=[];for(let Ft=0,ut=0;Ft<fe;Ft++)for(let Mt=0;Mt<mt;Mt++)for(let Bt=0;Bt<2;Bt++,ut++)M[ut]=Mt*St,w[ut]=Bt?1:-1,f[ut]=Ft;for(let Ft=0;Ft<fe;Ft++)for(let ut=0;ut<mt-1;ut++){let Mt=(Ft*mt+ut)*2;F.push(Mt,Mt+1,Mt+2,Mt+1,Mt+3,Mt+2)}let K=new hi;K.setAttribute("position",new tn(new Float32Array(l*3),3)),K.setAttribute("aS",new tn(M,1)),K.setAttribute("aU",new tn(w,1)),K.setAttribute("aI",new tn(f,1)),K.setIndex(F);let $=new On(K,new Dn(Object.assign({side:Gi,uniforms:ln(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:mn+Zn+Jn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:mn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},Pt)));$.frustumCulled=!1,$.renderOrder=3,ct.add($),We.bandHell=$.material.uniforms.uHell;let ue=c?900:2600,ne=ue*2,Se=new Float32Array(ne),pe=new Float32Array(ne),me=new Float32Array(ne),qe=new Float32Array(ne),Ve=new Float32Array(ne),it=new Float32Array(ne);for(let Ft=0;Ft<ue;Ft++){let ut=Math.floor(A()*fe),Mt=A()*Oe,Bt=(A()*2-1)*.95,Tt=1.6+A()*3.4,_e=A()*100;for(let dn=0;dn<2;dn++){let It=Ft*2+dn;Se[It]=ut,pe[It]=Mt,me[It]=Bt,qe[It]=Tt,Ve[It]=_e,it[It]=dn}}let tt=new hi;tt.setAttribute("position",new tn(new Float32Array(ne*3),3)),[["aI",Se],["aS0",pe],["aU",me],["aV",qe],["aK",Ve],["aEnde",it]].forEach(Ft=>tt.setAttribute(Ft[0],new tn(Ft[1],1)));let Te=Ft=>new Dn(Object.assign({uniforms:ln(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:mn+Zn+Jn+bi+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Oe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ft?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ft?Si+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},Pt)),xt=new js(tt,Te(!1)),Fn=new vo(tt,Te(!0));xt.frustumCulled=Fn.frustumCulled=!1,xt.renderOrder=Fn.renderOrder=4,ct.add(xt,Fn),We.flussGroesse=Fn.material.uniforms.uGroesse})();let $t=(function(){let l=c?240:420,M=l*2,w=new Float32Array(M),f=new Float32Array(M),F=[],K=k-.3,$=dt+.02;for(let pe=0;pe<l;pe++)for(let me=0;me<2;me++)w[pe*2+me]=K+($-K)*pe/(l-1),f[pe*2+me]=me?1:-1;for(let pe=0;pe<l-1;pe++){let me=pe*2;F.push(me,me+1,me+2,me+1,me+3,me+2)}let ue=new hi;ue.setAttribute("position",new tn(new Float32Array(M*3),3)),ue.setAttribute("aS",new tn(w,1)),ue.setAttribute("aSeite",new tn(f,1)),ue.setIndex(F);let ne=[];for(let pe=0;pe<Y;pe++)ne.push(new ii(99,0,99,0));let Se=new On(ue,new Dn(Object.assign({side:Gi,uniforms:ln(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ne}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:mn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Y}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Y}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(k-.06).toFixed(3)}, ${(k+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Pt)));return Se.frustumCulled=!1,Se.renderOrder=6,Se.visible=!1,ct.add(Se),Se})(),Ei=.46,ui=g(1,0,0),yr=g(0,Math.sin(Ei),-Math.cos(Ei)),Ms=g(0,Math.cos(Ei),Math.sin(Ei)),Oi=c?.7:1.02,Nr=.085,Bn=new On(new nr(2*Oi+1.8,2*Oi+1.8),new Dn(Object.assign({side:Gi,uniforms:{uZeit:We.uZeit,uR:{value:Oi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Oi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Pt)));Bn.rotation.x=-Math.PI/2+Ei,Bn.renderOrder=5,Bn.frustumCulled=!1,Bn.visible=!1,ct.add(Bn);let Di=new On(new nr(1,1),new Dn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Pt)));Di.renderOrder=11,Di.frustumCulled=!1,Di.visible=!1,ct.add(Di);let Ri=new On(new nr(16,16),new Dn(Object.assign({side:Gi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Pt)));Ri.rotation.x=-Math.PI/2+Ei,Ri.renderOrder=8,Ri.frustumCulled=!1,Ri.visible=!1,ct.add(Ri);let Ui=ve.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new ii,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),ji=(function(){let l=c?56:90,M=Y*l*2,w=new Float32Array(M),f=new Float32Array(M),F=new Float32Array(M),K=[];for(let Se=0,pe=0;Se<Y;Se++)for(let me=0;me<l;me++)for(let qe=0;qe<2;qe++,pe++)w[pe]=Se,f[pe]=me/(l-1),F[pe]=qe?1:-1;for(let Se=0;Se<Y;Se++)for(let pe=0;pe<l-1;pe++){let me=(Se*l+pe)*2;K.push(me,me+1,me+2,me+1,me+3,me+2)}let $=new hi;$.setAttribute("position",new tn(new Float32Array(M*3),3)),$.setAttribute("aJ",new tn(w,1)),$.setAttribute("aT",new tn(f,1)),$.setAttribute("aSeite",new tn(F,1)),$.setIndex(K);let ue=Se=>Ui.map(pe=>pe.p[Se]),ne=new On($,new Dn(Object.assign({side:Gi,uniforms:ln(["uFront","uZeit"],{uP0:{value:ue(0)},uP1:{value:ue(1)},uP2:{value:ue(2)},uP3:{value:ue(3)},uZ:{value:Ui.map(Se=>Se.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${Y}]; uniform vec3 uP1[${Y}]; uniform vec3 uP2[${Y}]; uniform vec3 uP3[${Y}]; uniform vec4 uZ[${Y}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:mn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Pt)));return ne.frustumCulled=!1,ne.renderOrder=6,ne.visible=!1,ct.add(ne),ne})();function ur(l,M,w){let f=1-M,[F,K,$,ue]=l.p;return w.set(f*f*f*F.x+3*f*f*M*K.x+3*f*M*M*$.x+M*M*M*ue.x,f*f*f*F.y+3*f*f*M*K.y+3*f*M*M*$.y+M*M*M*ue.y,f*f*f*F.z+3*f*f*M*K.z+3*f*M*M*$.z+M*M*M*ue.z)}function Mr(l){Ui.forEach(function(M,w){let f=Ne(w),F=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,K=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),$=(l?1.75:2.05)+.14*(w*5%3),[ue,ne,Se,pe]=M.p;if(pe.set(0,-(f-Ie),0),ue.set(M.seite*F,pe.y+$,K),ne.set(ue.x*.42,ue.y-.22,ue.z*.42),Se.copy(pe),Se.y+=.95,a){let me=new Z,qe=0,Ve=1;for(let Te=0;Te<22;Te++){let xt=(qe+Ve)/2;ur(M,xt,me),Math.hypot(me.x,me.z)>.09?qe=xt:Ve=xt}ur(M,Ve,me),M.pT=(M.pT||new Z).copy(me);let it=0,tt=1;for(let Te=0;Te<22;Te++){let xt=(it+tt)/2;xt*xt*(3-2*xt)*.55+xt*.45<Ve?it=xt:tt=xt}M.vor=(1-tt)*Ge}})}let Va=An();Va.visible=!1;let Ga=c?8:16,Kr=14,ks=(function(){let l=Ga*(Kr+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),f=new Float32Array(l),F=new Float32Array(l),K=new Float32Array(l),$=new Float32Array(l),ue=[];for(let me=0;me<Ga;me++)for(let qe=0;qe<=Kr;qe++)for(let Ve=0;Ve<2;Ve++){let it=(me*(Kr+1)+qe)*2+Ve;f[it]=Ve?1:-1,F[it]=qe/Kr}for(let me=0;me<Ga;me++)for(let qe=0;qe<Kr;qe++){let Ve=(me*(Kr+1)+qe)*2;ue.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}let ne=new hi;ne.setAttribute("position",new tn(M,3).setUsage(Bs)),ne.setAttribute("aTan",new tn(w,3).setUsage(Bs)),ne.setAttribute("aSeite",new tn(f,1)),ne.setAttribute("aK",new tn(F,1)),ne.setAttribute("aA",new tn(K,1).setUsage(Bs)),ne.setAttribute("aB",new tn($,1).setUsage(Bs)),ne.setIndex(ue);let Se=new On(ne,new Dn(Object.assign({side:Gi,uniforms:ln(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Pt)));Se.frustumCulled=!1,Se.renderOrder=7,Se.visible=!1,ct.add(Se);let pe=[];for(let me=Ga-1;me>=0;me--)pe.push(me);return{m:Se,g:ne,pos:M,tan:w,aa:K,bb:$,frei:pe}})();function pc(){return ks.frei.length?ks.frei.pop():-1}function To(l){l.schweif>=0&&(ks.frei.push(l.schweif),l.schweif=-1)}let Wa=[-1,-.9,1.5,1.6],_i=c?88:156,P=[],q=new hi,oe=new Float32Array(_i*6),ge=new Float32Array(_i*2),Pe=new Float32Array(_i*2),Qe=new Float32Array(_i*2),Ee=new Float32Array(_i*2);(function(){let l=ve.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],f=0,F=0;for(let $=0;$<_i;$++){let ue=($+A()*.8)/_i,ne=!1,Se=ue<.55?.26+.58*ue/.55:.84+.145*(ue-.55)/.45,pe,me,qe;if(ne)pe=M[$][0],me=M[$][1],qe=M[$][2];else{let dn=A()*_,It=(.55+.45*A())*(.85+.75*Se);pe=Math.cos(dn)*It*(c?1:1.3),me=Math.sin(dn)*It*(c?1.5:1),me<.12&&(me=.12+(.12-me)*.7),qe=E()*1}let Ve=Se-.25*A()*A(),it=A()*_,tt=Math.acos(A()*2-1),Te=(c?1.3:1.75)+Math.pow(A(),.8)*(c?1.25:2.15),xt=g(Math.sin(tt)*Math.cos(it)*Te*(c?.85:1.25),Math.cos(tt)*Te,Math.sin(tt)*Math.sin(it)*Te);xt.y<0?xt.y*=.4:c&&(xt.y*=1.4);let Fn="",Ft=Se>.84?.1+.04*A():.14+.04*A(),ut=A()*100,Mt=A(),Bt=Math.pow(A(),2.6),Tt=.62+.45*Mt+1*Bt,_e=.42+1.9*Bt;P.push({g:Se,auf:Math.max(0,Se-Ve),reise:Ft,ab:g(pe,me,qe),heim:g(),weit:xt,k:ut,gr:Tt,hell:_e,text:Fn,versteckt:!ne,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),Qe[$*2+1]=1}P.forEach(function($){let ue=$.k*.6180339%1;$.geb=x(Math.min(.74*ue,.06+1.5*($.g-$.reise)-.1),0,.74)}),q.setAttribute("position",new tn(oe,3).setUsage(Bs)),q.setAttribute("aA",new tn(ge,1).setUsage(Bs)),q.setAttribute("aG",new tn(Pe,1)),q.setAttribute("aEnde",new tn(Qe,1)),q.setAttribute("aS",new tn(Ee,1).setUsage(Bs));for(let $=0;$<_i;$++)Pe[$*2]=Pe[$*2+1]=P[$].gr;let K=new Float32Array(_i*2);for(let $=0;$<_i;$++)K[$*2]=K[$*2+1]=P[$].k;q.setAttribute("aK",new tn(K,1))})();let Ke=(function(){let l=f=>new Dn(Object.assign({uniforms:ln(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:mn+Zn+bi+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?Si+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Pt)),M=new vo(q,l(!0)),w=new js(q,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,ct.add(M,w),We.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Ot=(function(){let l=c?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),f=new Float32Array(l),F=new Float32Array(l);for(let pe=0;pe<l;pe++){let me=Lt-12+A()*(Oe-Lt+26),qe=me<3,Ve=(qe?5.2:5)+Math.pow(A(),.65)*17,it=A()*_;qe&&Math.sin(it)*Ve>1.2&&(it=-it),M.set([Math.cos(it)*Ve+ft*v(1,9,me),-me,Math.sin(it)*Ve],pe*3),w[pe]=A()*100,f[pe]=(.2+A()*.42)*(1+1.6*v(0,Oe,me)),F[pe]=me<0?0:v(0,20,me)*(A()<.55?1:0)}let K=new hi;K.setAttribute("position",new tn(M,3)),K.setAttribute("aK",new tn(w,1)),K.setAttribute("aH",new tn(f,1)),K.setAttribute("aF",new tn(F,1));let $={value:1},ue=()=>{let pe=new vo(K,new Dn(Object.assign({uniforms:ln(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:$,uDa:{value:1}}),vertexShader:mn+Zn+bi+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Si+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},Pt)));return pe.frustumCulled=!1,pe.renderOrder=1,ct.add(pe),pe},ne=ue(),Se=ue();return Se.visible=!1,We.leereGroesse=$,{a:ne,b:Se}})(),Jt=(function(){let l=c?1300:3400,M=c?8:20,w=c?260:620,f=l+M+w,F=new Float32Array(f*3),K=new Float32Array(f),$=new Float32Array(f),ue=new Float32Array(f);for(let Ve=0;Ve<l;Ve++){let it=A()<.2,tt=it?Lt-5+A()*(k+5-Lt+5):Lt-3+A()*(dt+.5-Lt+3),Te=it?3.8+A()*5.4:.3+3.3*A(),xt=A()*_,Fn=Math.cos(xt)*Te,Ft=Math.sin(xt)*Te;Ft>.8&&Math.abs(Fn)<2.4&&(Ft=-Ft),F.set([Fn,-tt,Ft],Ve*3),K[Ve]=A()*100,$[Ve]=.35+.9*Math.pow(A(),2.2)}{let Ve=(tt,Te)=>{let xt=Math.sin(tt*12.9898+Te*78.233)*43758.5453;return xt-Math.floor(xt)},it=(kt+bt)/2;for(let tt=0;tt<M;tt++){let Te=l+tt,xt=Ve(tt,1)*2-1,Fn=Ve(tt,2)*_,Ft=Math.sqrt(1-xt*xt),ut=4.3+1.2*Ve(tt,3),Mt=Ft*Math.cos(Fn),Bt=Ft*Math.sin(Fn)*.8,Tt=xt;Tt>.55&&(Tt=-Tt),F.set([Mt*ut,-it+Bt*ut,Tt*ut],Te*3),K[Te]=Ve(tt,4)*100,$[Te]=4+3*Ve(tt,5)}for(let tt=0;tt<w;tt++){let Te=l+M+tt,xt=Ve(tt,6)*_,Fn=(Ve(tt,7)<.7?.17:.5)*Math.sqrt(Ve(tt,8)),Ft=k+.2+Ve(tt,9)*(dt+.1-k-.2);F.set([Math.cos(xt)*Fn,-Ft,Math.sin(xt)*Fn],Te*3),K[Te]=Ve(tt,10)*100,$[Te]=1,ue[Te]=1}}let ne=new hi;ne.setAttribute("position",new tn(F,3)),ne.setAttribute("aK",new tn(K,1)),ne.setAttribute("aH",new tn($,1)),ne.setAttribute("aT",new tn(ue,1));let Se={value:1},pe=()=>{let Ve=new vo(ne,new Dn(Object.assign({uniforms:ln(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Se,uHell:{value:1}}),vertexShader:mn+Zn+bi+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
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
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Si+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Pt)));return Ve.frustumCulled=!1,Ve.renderOrder=2,ct.add(Ve),Ve},me=pe(),qe=pe();return qe.visible=!1,We.staubGroesse=Se,{a:me,b:qe}})(),rn=new On(new yo(150,40,20),new Dn({side:cr,depthWrite:!1,depthTest:!1,blending:Fs,transparent:!0,uniforms:ln(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));rn.renderOrder=0,rn.frustumCulled=!1,ct.add(rn);function An(){let l=new On(new nr(1,1),new Dn(Object.assign({uniforms:{uZeit:We.uZeit,uSp:We.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new lt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:mn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Pt)));return l.frustumCulled=!1,l.renderOrder=9,ct.add(l),l}function ti(l,M,w,f,F){let K=l.material.uniforms,$=2*(f*3.2+36);K.uKern.value=w,K.uHof.value=f,K.uPx.value=$,l.position.copy(M),l.scale.setScalar($*F)}let si=An(),Ci=An(),Xi=g(ft,-Oe,0),di=1,rr=new ss;rr.position.set(X.z,-X.x,0);let Bi=j(U).map(l=>new lt(l[1]-X.z,-(l[0]-X.x))),dl=(function(){let l=new _o(Bi),M=new Jo(l,{depth:2*di-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-di+.07),M.computeVertexNormals(),M})(),mc=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,gc=new lr(4,4,{type:Zr,depthBuffer:!1}),Os=new Dn({transparent:!0,depthWrite:!1,depthTest:!1,side:Qs,uniforms:{tHinter:{value:gc.texture},uAufl:{value:new lt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new Z},uZeit:We.uZeit,uSp:We.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:mn+mc+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),pl=new Dn(Object.assign({side:cr,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:mc+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Pt)),va=new On(dl,Os),vc=new On(dl,pl);va.renderOrder=12,vc.renderOrder=8;let Ao=(function(){let l=[],M=[],w=[];for(let ue=0;ue<3;ue++){let ne=Bi[ue],Se=Bi[(ue+1)%3];w.push([ne.x,ne.y,di,Se.x,Se.y,di])}for(let ue=0;ue<3;ue++){let ne=Bi[ue];w.push([ne.x,ne.y,di,ne.x,ne.y,-di])}for(let ue=0;ue<3;ue++){let ne=Bi[ue],Se=Bi[(ue+1)%3];w.push([ne.x,ne.y,-di,Se.x,Se.y,-di])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],F=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((ue,ne)=>{let Se=ne<3?f[ne]:ne<6?.54:[.7,.8,.9][ne-6],pe=ne<3?F[ne]:ne<6?.7:[.8,.9,1][ne-6];l.push(...ue),M.push(Se,pe)});let K=new hi;K.setAttribute("position",new li(l,3)),K.setAttribute("aL",new li(M,1));let $=new js(K,new Dn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Pt)));return $.renderOrder=13,$})();rr.add(vc,va,Ao),ct.add(rr);let Hs=new hi,qa=new Float32Array((fe+1)*2*3),xc=new Float32Array((fe+1)*2*3),ta=new Float32Array((fe+1)*2),Vs=new fn;{let l=[];for(let M=0;M<fe;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}Hs.setIndex(l);for(let M=0;M<=fe;M++)W((M-.5)/(fe-1),Vs).lerp(B,.35),xc.set([1,.97,.92],M*6),xc.set([Vs.r,Vs.g,Vs.b],M*6+3),ta[M*2]=0,ta[M*2+1]=1}Hs.setAttribute("position",new tn(qa,3).setUsage(Bs)),Hs.setAttribute("color",new tn(xc,3)),Hs.setAttribute("aD",new tn(ta,1));let Xa=new On(Hs,new Dn(Object.assign({side:Gi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:We.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Pt)));Xa.frustumCulled=!1,Xa.renderOrder=10,ct.add(Xa);function ml(l){for(let w=0;w<=fe;w++){let f=l[Math.min(w,fe-1)],F=l[Math.max(w-1,0)],K=(w/fe-.5)*2*.07;qa.set([f.ein[1]+K,-f.ein[0],0],w*6);let $=(f.aus[1]+F.aus[1])/2,ue=-(f.aus[0]+F.aus[0])/2,ne=w===0?f.aus[1]-(l[1].aus[1]-f.aus[1])*.5:w===fe?F.aus[1]+(F.aus[1]-l[fe-2].aus[1])*.5:$,Se=w===0?-f.aus[0]+(l[1].aus[0]-f.aus[0])*.5:w===fe?-F.aus[0]-(F.aus[0]-l[fe-2].aus[0])*.5:ue;qa.set([ne,Se,0],w*6+3)}Hs.attributes.position.needsUpdate=!0}ml(vt),Os.uniforms.uEin.value.set(vt[0].ein[1],-vt[0].ein[0],0);let wi=g((vt[0].aus[1]+vt[fe-1].aus[1])/2,-(vt[0].aus[0]+vt[fe-1].aus[0])/2,0),Yn=new On(new nr(15,15),new Dn(Object.assign({uniforms:{uZeit:We.uZeit,uSp:We.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:mn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Pt)));Yn.position.copy(wi),Yn.frustumCulled=!1,Yn.renderOrder=14,ct.add(Yn);let Br=new On(new nr(56,56),new Dn(Object.assign({side:Gi,uniforms:{uSp:We.uSp,uZeit:We.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Pt)));Br.position.copy(wi),Br.frustumCulled=!1,Br.renderOrder=14,ct.add(Br);let _c=[va,Yn,Br];function gl(l){let M=[];for(let w=0;w<fe;w++)M.push(N(l,L(Xe(w)))||vt[w]);Ha(M,we),Wi.needsUpdate=!0,qi.needsUpdate=!0,ml(M)}let xa=new Su,Is=null;function Ro(){return Is||(Is=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),f=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&f<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(F){let K=document.createElement("canvas");K.width=1,K.height=2;let $=K.getContext("2d");$.drawImage(F,0,0);let ue=$.getImageData(0,0,1,1).data;l(ue[2]>200&&ue[0]<50)},function(){l(!1)})}catch{l(!1)}}),Is)}function ku(l,M){let w=new gr;w.colorSpace=Zi,w.anisotropy=4;let f=function(){let $=function(){try{re.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback($,{timeout:1500}):setTimeout($,60)},F=function(){xa.load(l,function($){w.image=$.image,w.flipY=!0,w.needsUpdate=!0,f()})},K=function(){Ro().then(function($){if(!$){F();return}fetch(l).then(function(ue){if(!ue.ok)throw new Error(ue.status);return ue.blob()}).then(function(ue){return createImageBitmap(ue,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(ue){w.image=ue,w.flipY=!1,w.needsUpdate=!0,f()}).catch(F)})};return M>0?setTimeout(K,M):K(),w}let Ou=new $l(new Uint8Array([6,7,10,255]),1,1);Ou.needsUpdate=!0,Nt.forEach(function(l){let M=new ss;M.position.set(ft,-l.s,0),ct.add(M);let w=new On(new nr(l.b,l.h),new Dn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ef,blendSrc:wf,blendDst:ql,uniforms:{uBild:{value:Ou},uBild2:{value:Ou},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:We.uZeit,uSp:We.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:mn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let f=new On(new nr(l.b+5,l.h+5),new Dn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new lt(l.b/(l.b+5),l.h/(l.h+5))},uZeit:We.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Pt)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,w);let F=new On(Br.geometry,Br.material.clone());F.position.z=-.12,F.renderOrder=14,F.frustumCulled=!1,F.visible=!1,M.add(F),l.ring=F,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=f.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Dd=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Za=[],Hu=0,Vu=0,Pv=ku(Dd[0]);Nt[0].flaeche.uBild.value=Pv;let Iv=ku("/assets/img/ref-golf-film.webp");Nt[1].flaeche.uBild.value=Iv;let $r=null,yc=null;function Lv(){$r||($r=document.createElement("video"),$r.muted=!0,$r.loop=!0,$r.playsInline=!0,$r.setAttribute("playsinline",""),$r.preload="auto",$r.src="/assets/img/ref-golf-film.mp4",$r.addEventListener("playing",function(){yc||(yc=new ou($r),yc.colorSpace=Zi,Nt[1].flaeche.uBild2.value=yc)}))}let Dv=new lr(4,4,{type:Zr,samples:c?0:4}),Co=new Ad(re,Dv);Co.addPass(new Rd(ct,Ze));let os=new dc(new lt(256,256),.5,.6,.78);Co.addPass(os),(function(){let l=[1.36,2.45,3.53,4.6,5.7];os.separableBlurMaterials.forEach(M=>M.dispose()),os.separableBlurMaterials=l.map(function(M){let w=Math.ceil(M*3)+1,f=os.getSeperableBlurMaterial(w),F=[];for(let K=0;K<w;K++)F.push(Math.exp(-.5*K*K/(M*M)));return f.uniforms.gaussianCoefficients.value=F,f}),os.threshold=.6,os.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=os.compositeMaterial;os.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new lt(1,1))};let M=(F,K)=>`bik(blurTexture${F}, vUv, uTexel[${K}])`,w=F=>`texture2D(blurTexture${F}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${c?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let f=os.setSize.bind(os);os.setSize=function(F,K){f(Math.max(8,Math.round(F*wt)),Math.max(8,Math.round(K*wt))),os.renderTargetsVertical.forEach(($,ue)=>{l.uniforms.uTexel.value[ue].set(1/$.width,1/$.height)})}})(),re.toneMapping=rc,re.toneMappingExposure=1,Co.addPass(new Cd);let Gu=new fc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Co.addPass(Gu);function Uv(l){let M=l==="p",w=M?4:8,f=null,F,K,$,ue,ne,Se,pe,me,qe,Ve,it,tt=[],Te=!1,xt=!1,Fn=!1,Ft=0,ut=0;try{Te=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Mt=M?.8:.5,Bt=()=>Te||Fn?0:Mt*(1-.8*Ft)*(1-.85*ut),Tt=He=>440*Math.pow(2,(He-69)/12),_e=0,dn=0,It=0,zn=0,Je=0,wn=0,Sn=0,yi=0,En=0;function Tn(He,$e){let Ue=Math.floor(f.sampleRate*He),rt=f.createBuffer(2,Ue,f.sampleRate);for(let Rt=0;Rt<2;Rt++){let at=rt.getChannelData(Rt);for(let ie=0;ie<Ue;ie++)at[ie]=(Math.random()*2-1)*($e?Math.pow(1-ie/Ue,$e):1)}return rt}let Ti={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Qi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],jr=["F","C","Dm","Bb"],es={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Ai=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],us=60/76/4,Er=0,sn=0,hs="Dm",Es=!0,dr=0,Zs=0,sr=0,la=[],jt=[38,45,50,52,57,62,64,69],cn=[38,45,50,54,57,62,64,69],un=[38,45,50,54,57,62,66,69],Nn=[33,45,52,57,61,64,69,73],Xt=[un,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Nn],jn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],De=0,z=0,Ae=0,je=2.5,Kn=-1,pn=0,pi=0,Vt=0,Fi=0,ar=0,tr=0,Vn=M?Ti.Dm.pad:jt;function Pi(){let He=window.AudioContext||window.webkitAudioContext;if(!He)return!1;f=(function(){try{return new He(c?{latencyHint:"playback"}:{})}catch{return new He}})(),F=f.createGain(),F.gain.value=0;let $e=f.createDynamicsCompressor();$e.threshold.value=-16,$e.ratio.value=4,$e.attack.value=.01,$e.release.value=.3,$=f.createAnalyser(),$.fftSize=1024,F.connect($e),$e.connect($),$.connect(f.destination),K=f.createConvolver(),K.buffer=Tn(4.2,2.4);let Ue=f.createGain();Ue.gain.value=.55,K.connect(Ue),Ue.connect(F),ne=f.createBiquadFilter(),ne.type="lowpass",ne.frequency.value=220,ne.Q.value=.4,ne.connect(F),ne.connect(K),ue=f.createGain(),ue.gain.value=1,ue.connect(ne),Se=f.createOscillator(),Se.frequency.value=5,pe=f.createGain(),pe.gain.value=0,Se.connect(pe),pe.connect(ue.gain),Se.start();for(let at=0;at<w;at++){let ie=f.createGain();ie.gain.value=0,ie.connect(ue);let Pn=[-6,7].map(function(Lr){let Hi=f.createOscillator();return Hi.type="sawtooth",Hi.frequency.value=Tt(Vn[at]),Hi.detune.value=Lr+(at-w/2)*1.3,Hi.connect(ie),Hi.start(),Hi}),ts=f.createOscillator(),zi=f.createGain();ts.frequency.value=.05+at*.021,zi.gain.value=.008,ts.connect(zi),zi.connect(ie.gain),ts.start(),tt.push({g:ie,os:Pn})}it=Tn(2,0);let rt=f.createBufferSource();rt.buffer=it,rt.loop=!0,qe=f.createBiquadFilter(),qe.type="bandpass",qe.frequency.value=500,qe.Q.value=.7,me=f.createGain(),me.gain.value=0,rt.connect(qe),qe.connect(me),me.connect(F),me.connect(K);let Rt=f.createBiquadFilter();return Rt.type="highpass",Rt.frequency.value=4200,Ve=f.createGain(),Ve.gain.value=0,rt.connect(Rt),Rt.connect(Ve),Ve.connect(F),Ve.connect(K),rt.start(),!0}function hn(He,$e,Ue){Vn=He,tt.forEach((rt,Rt)=>rt.os.forEach(at=>at.frequency.setTargetAtTime(Tt(He[Rt]),Ue,$e)))}function Me(He,$e,Ue){tt.forEach((rt,Rt)=>rt.g.gain.setTargetAtTime(He[Rt]||0,Ue,$e))}function Re(He,$e,Ue,rt,Rt,at,ie){if(!xt||Te||!($e>0))return;let Pn=Math.max(f.currentTime,Ue||0),ts=Tt(He),zi=rt||1.6,Lr=Rt||.006,Hi=f.createGain();Hi.gain.setValueAtTime(1e-4,Pn),Hi.gain.exponentialRampToValueAtTime($e,Pn+Lr),Hi.gain.exponentialRampToValueAtTime(1e-4,Pn+Lr+zi);let Tr=f.createBiquadFilter();Tr.type="lowpass",Tr.frequency.value=Math.min(9e3,ts*(at||4)),Tr.Q.value=.3,Tr.connect(Hi);let fi=f.createOscillator();fi.type=ie||"triangle",fi.frequency.value=ts,fi.connect(Tr);let wa=f.createOscillator(),ae=f.createGain();wa.type="sine",wa.frequency.value=ts*2,ae.gain.value=.16,wa.connect(ae),ae.connect(Tr);let Et=Hi;if(f.createStereoPanner){let ws=f.createStereoPanner();ws.pan.value=Math.random()-.5,Hi.connect(ws),Et=ws}let ai=f.createGain();ai.gain.value=.55,Et.connect(ai),ai.connect(F),Et.connect(K),fi.start(Pn),wa.start(Pn),fi.stop(Pn+Lr+zi+.1),wa.stop(Pn+Lr+zi+.1)}function Ce(He,$e,Ue,rt){if(!xt||Te||!($e>0))return;let Rt=Math.max(f.currentTime,Ue||0),at=f.createOscillator(),ie=f.createGain();at.type="sine",at.frequency.value=Tt(He),ie.gain.setValueAtTime(1e-4,Rt),ie.gain.exponentialRampToValueAtTime($e,Rt+.012),ie.gain.exponentialRampToValueAtTime(1e-4,Rt+rt),at.connect(ie),ie.connect(F),at.start(Rt),at.stop(Rt+rt+.1)}function Rn(He,$e,Ue,rt,Rt,at,ie){if(!xt||Te||!(He>0))return;let Pn=Math.max(f.currentTime,$e||0),ts=ie||.01,zi=f.createBufferSource(),Lr=f.createBiquadFilter(),Hi=f.createGain();zi.buffer=it,zi.loop=!0,Lr.type=rt,Lr.frequency.value=Rt,Lr.Q.value=at||.7,Hi.gain.setValueAtTime(1e-4,Pn),Hi.gain.exponentialRampToValueAtTime(He,Pn+ts),Hi.gain.exponentialRampToValueAtTime(1e-4,Pn+ts+Ue),zi.connect(Lr),Lr.connect(Hi),Hi.connect(F),Hi.connect(K),zi.start(Pn),zi.stop(Pn+ts+Ue+.1)}function mi(){if(Te||!f&&!Pi())return!1;if(f.state==="suspended"&&f.resume(),!xt){xt=!0,F.gain.setTargetAtTime(Bt(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function wr(){return _e<=1?"Dm":_e===2?"As":_e===3?Qi[It]:_e===4?"Cs":jr[Math.floor(Math.max(0,sr-1)/2)%4]}function vn(He){let $e=sn%16;$e===0&&_e===5&&sr++;let Ue=wr();(Ue!==hs||Es)&&(hs=Ue,Es=!1,hn(Ti[hs].pad,.012,He));let rt=Ti[hs],Rt=1-wn;if(la.length){let at=la.shift();Re(at[0],at[1],He,at[2]),at[3]&&Re(at[3],at[1]*.5,He+us,at[2])}else if(dr>0&&_e<=2){dr--;let at=x(Math.floor(dn*Ai.length)+[0,1,0,2][Zs++%4]-1,0,Ai.length-1);Re(Ai[at],.05+.04*dn,He,1.1)}if(_e===0)$e%8===0&&Math.random()<.5&&Re(rt.toene[Math.floor(Math.random()*4)],.04,He,2.6);else if(_e===1)$e%8===0&&!dr&&Math.random()<.5&&Re(rt.toene[Math.floor(Math.random()*3)]-12,.04,He,2.4);else if(_e===2)$e%4===0&&Re($e%8?69:57,.03+.05*Je,He,.9),$e%8===0&&Ce(33,.08+.1*Je,He,.8);else if(_e===3||_e===4){($e===0||$e===8)&&Ce(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.12+.012*It,He,1.4);let at=_e===4&&zn>.5&&Sn>.2;if(Sn>.06?at||$e%2===0:$e%4===0&&Math.random()<.6){let ie=Zs++;Re(rt.toene[[0,1,2,3,2,1][ie%6]]+(_e===4&&ie%12>5?12:0),(.028+.03*Sn)*(1+.5*zn),He,1)}_e===4&&$e%4===0&&Ce(36,.05+.12*zn,He,.5)}else{($e===0||$e===8||$e===14)&&Ce(rt.pad[0]+12,($e===14?.1:.16)*(.4+.6*Rt),He,1.3),($e===0||$e===8)&&Sn>.05&&Ce(31,.16*Math.min(1,Sn*2)*Rt,He,.22);let at=Zs++;if((Sn>.06?$e%2===0:$e%4===0)&&Re(rt.toene[[0,2,1,3,2,1,3,2][at%8]]+(at%16>7?12:0),(.022+.03*Sn)*(.3+.7*Rt),He,1.1),$e===0||$e===8){let ie=es[hs];ie&&Re(ie[Math.max(0,sr-1)%2*2+($e?1:0)],.05*(.5+.5*Rt),He,2.6,.03,3)}}sn++}function Dt(He,$e){if(yi+=He,yi>.15){yi=0;let Ue=_e===0?240:_e===1?240+420*dn:_e===2?700+500*Je:_e===3?900+150*It:_e===4?2100+1500*zn:500+2900*(1-.75*wn),rt=_e<=1?.6+.3*dn:_e===2?.95:_e===3?.8+.04*It:_e===4?1.1+.2*zn:1.15-.45*wn;ne.frequency.setTargetAtTime(Ue+2400*En,$e,.4),Me([.1,.085,.075,.065].map(Rt=>Rt*rt),.6,$e)}for(Er<$e-.5&&(Er=$e+.02);Er<$e+.14;)vn(Er),Er+=us}function Qt(He,$e){let Ue=_e===4?v(.93,1,zn):0;if(tr-=He,_e===5){if(Vt+=pi,Vt>1e3&&tr<=0){Vt=0,De=(De+1)%Xt.length;let Rt=1-.7*wn;Ce(Xt[De][0]+12,.12*Rt,$e,1.8),Re(Xt[De][7]+12,.04*Rt,$e,3,.08,3),En=Math.max(En,.25*Rt)}}else Vt=0;_e===5||_e===3?(Fi+=pi,Fi>130&&(Fi=0,Re(Vn[2+[0,2,1,3,2,4,3,5][ar++%8]]+12,(.018+.03*Sn)*(1-.6*wn)*(_e===3?.7:1),$e,1.8,.02,3))):Fi=0;let rt=_e<=2?jt:_e===3?It>=5?un:It>=2?cn:jt:_e===4?Nn:Xt[De];if(rt!==Vn&&hn(rt,.015,$e),yi+=He,yi>.12){yi=0;let Rt=_e===2||_e===4?1:.72+.6*Sn,at=[.085,.075,.07,.06,.055,.05,.045,.04],ie=at.map(function(ts,zi){let Lr=_e===0?zi<2?.5:0:_e===1?zi<2?.5+.3*dn:x(dn*7-(zi-2),0,1)*.9:_e===2?1+.15*Je:_e===3?1+.05*It:_e===4?(1.25+.35*zn)*(1-.75*Ue):(1.2-.6*wn)*(zi>5?.8:1);return ts*Lr*Rt});Me(ie,_e===4?.25:.4,$e);let Pn=_e===0?200:_e===1?200+700*dn:_e===2?950+400*Je:_e===3?1100+170*It:_e===4?(2400+2200*zn)*(1-.6*Ue):600+2200*(1-.7*wn);ne.frequency.setTargetAtTime(Pn*.6*(.8+.55*Sn)+1300*En,$e,_e===4?.2:.35),pe.gain.setTargetAtTime(_e===4?.3*zn*(1-Ue):0,$e,.2),Se.frequency.setTargetAtTime(5+5*zn,$e,.3),Ve.gain.setTargetAtTime(_e===4?.02*zn*(1-Ue):_e===5?.005*(1-wn):0,$e,.3)}_e===4&&(Ae-=He,Ae<=0&&(Ae=.62-.36*zn,Ce(33,(.06+.16*zn)*(1-Ue),$e,.28))),je-=He,je<=0&&_e!==4&&_e!==2&&(je=_e===5?2+Math.random()*3:3.5+Math.random()*4,Re(Vn[3+Math.floor(Math.random()*5)]+12,(_e===5?.028:.018)*(1-.5*wn),$e,3.2,.12,3))}return{start:mi,laeuft:()=>xt&&!Te,aus:()=>Te,schalte(){Te=!Te;try{sessionStorage.setItem("lw-ton",Te?"aus":"an")}catch{}return Te?(f&&F.gain.setTargetAtTime(0,f.currentTime,.15),xt=!1):mi(),!Te},takt(He,$e,Ue,rt,Rt){if(!xt||Te)return;let at=f.currentTime;Math.abs((Rt||0)-Ft)>.02&&(Ft=Rt||0,Fn||F.gain.setTargetAtTime(Bt(),at,2.2)),_e=rt?5:$e<G.ideen[0]?0:$e<G.ring[0]?1:$e<G.zuend?2:$e<G.linie?3:4,$e<G.loesungen-.02?It=0:$e>=G.linie&&(It=8),$e<G.ideen[0]?dn=0:$e>=G.ring[0]&&(dn=1),zn=v(G.linie,xe,$e),Je=v(G.ring[0],G.zuend,$e),wn=v(.84,.97,$e);let ie=Math.min(1,Math.abs(Ue)*9);if(Sn+=(ie-Sn)*(1-Math.exp(-He*4)),En*=Math.exp(-He*.55),me.gain.setTargetAtTime(ie*(M?.06:.1),at,.12),qe.frequency.setTargetAtTime(350+ie*1500,at,.2),!pn){let Pn=document.querySelector(".lw-weg");pn=Math.max(4e3,(Pn?Pn.offsetHeight:0)-innerHeight)}pi=Kn<0?0:Math.abs($e-Kn)*pn,Kn=$e,M?Dt(He,at):Qt(He,at)},ereignis(He,$e){if(!xt||Te)return;let Ue=f.currentTime;if(M)if(He==="idee")dn=x($e,0,1);else if(He==="wunsch"){let rt=x(Math.floor(dn*Ai.length),0,Ai.length-1);Rn(.05,Ue,.035,"bandpass",2600,1,.003),Re(Ai[rt],.095,Ue,2.2,.004),Re(Ai[rt]+7,.045,Ue+.09,2.2)}else if(He==="ring")Es=!0,Re(69,.07,Ue,3,.05),Re(76,.04,Ue+.1,2.8,.05);else if(He==="enger")Rn(.035,Ue,1,"bandpass",1400,.8,2.2);else if(He==="zuenden2")_e=3,It=0,sn=0,Er=Ue+.03,Es=!0,Ce(34,.42,Ue,2.4),Ce(46,.2,Ue,2),Rn(.1,Ue,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((rt,Rt)=>Re(rt,.07,Ue+.035*Rt,3.4)),En=.4;else if(He==="muendung"){It=Math.max(It,Math.min(8,$e+1)),Es=!0;let rt=Ti[Qi[It]];Re(rt.toene[3]+12,.055,Ue,2.6,.02),Ce(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.14,Ue,1.6)}else if(He==="bruch")_e=5,sr=0,sn=0,Er=Ue+.03,Es=!0,Zs=0,Ce(29,.5,Ue,3.2),Ce(41,.3,Ue,2.8),Rn(.12,Ue,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((rt,Rt)=>Re(rt,.075,Ue+.03*Rt,4.2)),En=1;else if(He==="bahn")la.length<4&&la.push([[65,67,69,72,74,77,81][$e%7],.06,2.2]);else if(He==="werk"){let rt=Ti[hs];Ce(rt.pad[0]+12,.25,Ue,2.2),Rn(.05,Ue,2,"highpass",2500,.5,.25),rt.toene.concat([rt.toene[0]+12,rt.toene[2]+12]).forEach((Rt,at)=>Re(Rt+12,.055,Ue+.04*at,3.6)),En=.5}else He==="welle"?la.length<3&&la.push([Ti[hs].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):He==="zuenden"?(Re(74,.09,Ue,2.6),Re(81,.05,Ue+.12,2.4)):He==="funke"?(Re(62,.08,Ue,2.6),Re(69,.06,Ue+.14,2.6),Re(74,.05,Ue+.28,2.8)):He==="feld"?(Re(77,.04,Ue,2.4),Re(81,.03,Ue+.12,2.4)):He==="tipp"&&Re([72,74,77,79,81,84][$e%6],.018,Ue,.7);else if(He==="idee")dn=x($e,0,1);else if(He==="wunsch"){let rt=jn[x(Math.floor(dn*jn.length),0,jn.length-1)];Rn(.05,Ue,.035,"bandpass",2600,1,.003),Re(rt,.09,Ue,2.6,.006,3),Re(rt+7,.04,Ue+.08,2.4,.01,3),ue.gain.setTargetAtTime(1.18,Ue,.03),ue.gain.setTargetAtTime(1,Ue+.09,.22)}else He==="ring"?(Re(69,.05,Ue,3.6,.45,2.5),Re(76,.03,Ue+.1,3.4,.5,2.5)):He==="enger"?Rn(.05,Ue,1,"bandpass",1400,.8,2.2):He==="zuenden2"?(Ce(26,.5,Ue,2.6),Ce(38,.3,Ue,2.2),Rn(.14,Ue,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((rt,Rt)=>Re(rt,.05,Ue+.02*Rt,4,.15,2.5)),En=.5):He==="muendung"?(It=Math.max(It,Math.min(8,$e+1)),Re([62,64,66,69,71,74,76,78][$e%8],.055,Ue,3.2,.18,2.5),Ce(38,.1,Ue,1.6)):He==="bruch"?(_e=5,De=0,z=0,Ce(26,.6,Ue,3.6),Ce(38,.35,Ue,3.2),Rn(.07,Ue,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,Rt)=>Re(rt,.05,Ue+.015*Rt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(rt=>Re(rt[0],.075,Ue+rt[1],rt[2],.07,3.5)),En=1):He==="bahn"?(De=[0,2,1,3,0,2,3][$e%7],tr=2.5,Vt=0,Ce(Xt[De][0]+12,.16,Ue,2),Rn(.03,Ue,1.2,"highpass",2200,.5,.15),Re([62,66,69,74,78,81,86][$e%7],.06,Ue,2.8,.05,3),Re(Xt[De][5]+12,.035,Ue+.12,2.6,.05,3),En=Math.max(En,.4)):He==="werk"?(De=0,tr=4,Vt=0,Ce(26,.42,Ue,3),Ce(38,.3,Ue,2.6),Rn(.05,Ue,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,Rt)=>Re(rt,.045,Ue+.015*Rt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(rt=>Re(rt[0],.06,Ue+rt[1],rt[2],.07,3.5)),En=.8):He==="welle"?Re(Vn[4+Math.floor(Math.random()*4)]+12,.035,Ue,2.6,.06,2.5):He==="zuenden"?(Re(74,.06,Ue,2.8,.02,3),Re(81,.03,Ue+.1,2.6,.02,3)):He==="funke"?(Re(62,.05,Ue,3,.05,3),Re(69,.04,Ue+.15,3,.05,3),Re(74,.035,Ue+.3,3,.05,3)):He==="feld"?(Re(74,.03,Ue,2.4,.03,3),Re(81,.02,Ue+.12,2.4,.03,3)):He==="tipp"&&Re([74,76,78,81,83,86][$e%6],.014,Ue,.7,.02,2.5)},ducke(He){Fn=He,f&&xt&&F.gain.setTargetAtTime(Bt(),f.currentTime,He?.25:.8)},pegel(){if(!$)return 0;let He=new Float32Array($.fftSize);$.getFloatTimeDomainData(He);let $e=0;for(let Ue=0;Ue<He.length;Ue++)$e+=He[Ue]*He[Ue];return Math.sqrt($e/He.length)},zustand(){return f?f.state:"keiner"},leiser(){return Ft},stille(He){Math.abs(He-ut)<.01||(ut=He,f&&xt&&!Fn&&F.gain.setTargetAtTime(Bt(),f.currentTime,.6))},stilleWert(){return ut}}}let Mn=s==="p"||s==="q"?Uv(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let f=null,F,K,$,ue,ne=[],Se,pe,me=!1,qe=!1,Ve=!1,it=0,tt=0,Te=0,xt=0,Fn=1.5;try{me=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ft=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ut=l==="x"||l==="y",Mt=l==="v"||l==="w"||ut,Bt=l==="z"||l==="zz",Tt=l==="zz",_e=/^z[1-4]$/.test(l),dn=_e?+l[1]:0,It=l==="x"||Bt?"t":l==="y"?"w":_e?["t","u","w","v"][dn-1]:l,zn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:It==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:It==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:It==="t"?[Ft[2],Ft[3],Ft[0],Ft[1]]:It==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Ft,Je=It==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:It==="u"||It==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],wn=It==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:It==="u"||It==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Sn=It==="t"?41:It==="w"?40:38,yi=It==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:It==="u"||It==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],En=1,Tn=0,Ti=null,Qi=-1,jr=null,es=null,Ai=0,us=l==="s"||l==="t"||l==="u"||Mt||Bt||_e,Er=l==="r"||us,sn=1,hs=.55,Es=0,dr=()=>me||Ve?0:hs*(1-.8*it)*(1-.85*Es)*(1-.75*Ai),Zs={};function sr(h,m){let d=h+"/"+(m||0);if(Zs[d])return Zs[d];let b=Math.floor(f.sampleRate*h),S=Zs[d]=f.createBuffer(2,b,f.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let O=0;O<b;O++)R[O]=(Math.random()*2-1)*(m?Math.pow(1-O/b,m):1)}return S}function la(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),F=f.createGain(),F.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,ue=f.createAnalyser(),ue.fftSize=1024,F.connect(m),m.connect(ue),ue.connect(f.destination),$=f.createConvolver(),$.buffer=sr(c?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,$.connect(d),d.connect(F),K=f.createBiquadFilter(),K.type="lowpass",K.frequency.value=230,K.Q.value=.5,K.connect(F),K.connect($),zn[0].forEach(function(S,T){let R=f.createGain();R.gain.value=0,R.connect(K);let O=[-7,6].map(function(se){let le=f.createOscillator();return le.type="sawtooth",le.frequency.value=S,le.detune.value=se+(T-2)*1.5,le.connect(R),le.start(),le}),V=f.createOscillator(),J=f.createGain();V.frequency.value=.05+T*.023,J.gain.value=.012,V.connect(J),J.connect(R.gain),V.start(),ne.push({g:R,os:O})});let b=f.createBufferSource();return b.buffer=sr(2,0),b.loop=!0,pe=f.createBiquadFilter(),pe.type="bandpass",pe.frequency.value=500,pe.Q.value=.7,Se=f.createGain(),Se.gain.value=0,b.connect(pe),pe.connect(Se),Se.connect(F),Se.connect($),b.start(),Ti=sr(.05,1.5),Er&&(jr=sr(.3,2),es=sr(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>sr(S[0],S[1])),!0}function jt(h,m,d,b,S){if(!qe||me)return;let T=f.currentTime+(d||0),R=b||2.4;h*=sn;let O=f.createGain();O.gain.setValueAtTime(0,T),O.gain.linearRampToValueAtTime(m,T+.008),O.gain.exponentialRampToValueAtTime(1e-4,T+R);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(O);let J=f.createOscillator(),se=f.createGain();J.type="sine",J.frequency.value=h*2.76,se.gain.value=.22,J.connect(se),se.connect(O);let le=O;S&&(le=f.createGain(),O.connect(le),S.push({g:le,von:T,bis:T+R}));let H=le;if(f.createStereoPanner){let _t=f.createStereoPanner();_t.pan.value=Math.random()*1.4-.7,le.connect(_t),H=_t}let Le=f.createGain();Le.gain.value=.45,H.connect(Le),Le.connect(F),H.connect($),V.start(T),J.start(T),V.stop(T+R+.1),J.stop(T+R+.1)}function cn(h,m){if(!qe||me)return;let d=f.currentTime;jt(h,m,0,1.1),h<900&&jt(h*2,m*.5,0,.8);let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Ti,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.04),b.connect(S),S.connect(T),T.connect(F),b.start(d)}let un=h=>440*Math.pow(2,(h-69)/12)*sn,Nn=h=>Math.max(f.currentTime,h||0),Xt=_e?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][dn-1]:It==="v"?[43,40,36,38]:It==="w"?[45,49,50,52]:It==="t"?[41,36,38,34]:It==="u"?[38,36,43,45]:[38,34,41,36],jn=[38,41,43,45],De=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],z=60/(_e?[92,100,112,76][dn-1]:It==="u"?104:It==="w"?80:92)/2,Ae=0,je=0,Kn=0,pn=0,pi=0,Vt=0,Fi=0,ar=-1,tr=0,Vn=0,Pi=0,hn=0,Me=0,Re=-1,Ce=-1,Rn=0,mi=0,wr=0,vn=0,Dt=0,Qt=0,He=0,$e=0,Ue=0,rt=[],Rt=!1;function at(h,m){Te=h;let d=Nn(m);ne.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(d),T.frequency.setTargetAtTime(zn[h][S]*sn,d,.04)}))}function ie(h,m,d,b,S,T){if(rt.length>40){let _t=f?f.currentTime:0;rt=rt.filter(en=>en.bis>_t)}if(!qe||me||!(m>0))return;m*=2.8;let R=Nn(d),O=un(h),V=S||.07,J=Math.max(.2,b||1.2),se=f.createGain();se.gain.setValueAtTime(1e-4,R),se.gain.linearRampToValueAtTime(m,R+V),se.gain.setTargetAtTime(m*.7,R+V,.35),se.gain.setTargetAtTime(1e-4,R+J,.18);let le=f.createBiquadFilter();le.type="lowpass",le.Q.value=.4,le.frequency.value=Math.min(T?3200:2400,O*(T||3.2)),le.connect(se),[[O,"sawtooth",.5],[O,"triangle",.6],[O/2,"triangle",.45]].forEach(function(_t){let en=f.createOscillator(),In=f.createGain();en.type=_t[1],en.frequency.value=_t[0],In.gain.value=_t[2],en.connect(In),In.connect(le),en.start(R),en.stop(R+J+1.3)});let H=f.createGain();se.connect(H),rt.push({g:H,von:R,bis:R+J+1.4});let Le=f.createGain();Le.gain.value=.5,H.connect(Le),Le.connect(F),H.connect($)}function Pn(h){rt.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),rt=[]}let ts=c?.45:.25,zi=[],Lr=0,Hi=-9;function Tr(h,m,d){if(!(m<f.currentTime+.03)&&(zi.push({g:h,von:m,bis:d}),zi.length>120)){let b=f.currentTime;zi=zi.filter(S=>S.von>b)}}function fi(h){zi.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),zi=[],rt=rt.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function wa(h){for(vn<h-.5&&(vn=h+.02);vn<h-.06;)Dt%8===0&&(Dt>>3)%4===0&&Qt++,Dt++,vn+=z;for(;vn<h+ts;)(_e?Zx:Bt?kx:ut?Nx:Mt?Dx:l==="t"?Rx:l==="u"?Px:w?e_:wx)(vn),vn+=z}function ae(h,m,d){if(!qe||me||!(m>0))return;m*=1.3;let b=Nn(d),S=un(h),T=f.createOscillator(),R=f.createOscillator(),O=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,O.gain.value=.5,R.connect(O),O.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,b),V.gain.exponentialRampToValueAtTime(m,b+.005),V.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let J=f.createGain();J.gain.value=.4,V.connect(F),V.connect(J),J.connect($),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let se=f.createBufferSource(),le=f.createBiquadFilter(),H=f.createGain();se.buffer=jr,le.type="lowpass",le.frequency.value=260,le.Q.value=.7,H.gain.setValueAtTime(m*1.2,b),H.gain.exponentialRampToValueAtTime(1e-4,b+.22),se.connect(le),le.connect(H),H.connect(F),se.start(b),Tr(V,b,b+1.2),Tr(H,b,b+.3)}function Et(h,m,d){if(!qe||me||!(m>0))return;m*=2.6;let b=Nn(d),S=un(h),T=f.createGain(),R=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(V){let J=f.createOscillator(),se=f.createGain();J.type="sawtooth",J.frequency.value=V[0],se.gain.value=V[1],J.connect(se),se.connect(R),J.start(b),J.stop(b+.3)});let O=f.createGain();O.gain.value=.6,T.connect(O),O.connect(F),T.connect($),Tr(T,b,b+.3)}function ai(h,m){if(!qe||me||!(h>0))return;let d=Nn(m),b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Ti,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.045),b.connect(S),S.connect(T),T.connect(F),T.connect($),b.start(d),Tr(T,d,d+.1)}function ws(h,m,d){if(!qe||me)return;let b=Nn(m),S=f.createBufferSource(),T=f.createBiquadFilter(),R=f.createGain();S.buffer=es,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+d),R.gain.exponentialRampToValueAtTime(1e-4,b+d+.08),S.connect(T),T.connect(R),R.connect(F),R.connect($),S.start(b),S.stop(b+d+.2)}function Dr(h,m,d,b,S,T,R){(R||De)[h].forEach(function(O){ie(O[0],b,m+O[1]*d,O[2]*d*.95),T&&ie(O[0]-12,b*.55,m+O[1]*d,O[2]*d*.95,.06,4.2),S&&jt(un(O[0]+12)/sn,b*.5,Math.max(0,m+O[1]*d-f.currentTime),2.2,rt)})}function yx(h,m,d,b,S,T){if(!tr){let le=document.querySelector(".lw-weg");tr=Math.max(4e3,(le?le.offsetHeight:0)-innerHeight)}let R=ar<0?0:m-ar,O=Math.abs(R)*tr,V=R>0;ar=m,Fi=m,Ae=b?5:m<G.ideen[0]?0:m<G.ring[0]?1:m<G.zuend?2:m<G.linie?3:4,m<G.loesungen-.02?je=0:m>=G.linie&&(je=8),m<G.ideen[0]?Tn=0:m>=G.ring[0]&&(Tn=1),Kn=Ae===4?x((m-G.linie)/(xe-G.linie),0,1):0,pn=v(.84,.97,m),pi+=(T-pi)*(1-Math.exp(-h*4));let J=Math.min(1,pi*1.6);Vt+=(J-Vt)*(1-Math.exp(-h*(J>Vt?5:.7))),us&&S<He&&(Vt=Math.max(Vt,.7));let se=Ae===4&&!us?v(.93,.985,Kn):0;(Math.abs(se-Ai)>.03||se===0!=(Ai===0))&&(Ai=se,Ve||F.gain.setTargetAtTime(dr(),S,.08)),w&&Qx(h,S,T),l==="r"?Mx(O,V,S):wa(S)}function Mx(h,m,d){if(Ae===0||Ae===2)Te!==0&&d>mi&&at(0),Rn=0;else if(Ae===1){let S=Math.min(3,Math.floor(Tn*4));S!==Rn&&(Rn=S,at(S),m&&(ie(Xt[S]+12,.05,0,2.8,.25),ae(Xt[S],.12)))}let b=-1;if(Ae===4&&Kn<.93&&(b=Math.min(31,Math.floor(Kn/.93*32))),b!==Re){if(b>=0&&m&&d-Me>.05){Me=d;let S=b>>3;S!==Ce&&(Ce=S,at([0,2,1,0][S]),ie([69,72,74,76][S],.06+.012*S,0,2.4,.12),ae(jn[S],.22+.06*S)),Et(jn[S]+(b%2?12:0),(.05+.05*Kn)*(b%4===0?1.3:1)),b%4===2&&ae(jn[S],.08+.12*Kn),b===26&&ws(.05,0,1.2)}Re=b}if(Ae!==4&&(Ce=-1),(Ae===3||Ae===5)&&d>mi){Vn+=h;let S=Ae===3?115:95*(1+1.5*pn);if(Vn>=S&&(Vn=0,d-Me>.07)){Me=d;let T=Pi%16,R=1-.65*pn;Ae===5&&T===0&&Pi>0&&(hn=(hn+1)%4,at(hn),ae(Xt[hn],.2*R),pn<.3&&d-wr>1.7&&(wr=d,Dr(hn,d+.02,.36,.06,!1))),Et(Xt[Te]+[0,12,7,12][T%4],Ae===3?.03+.03*pi:(.035+.045*pi)*R),Pi++}}else Vn=0}let Ta="aus",Mp=0,bp=1;function bx(h){if(!qe||me)return;let m=Nn(h),d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=Ti,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),d.connect(b),b.connect(S),S.connect(F),d.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=f.createOscillator(),O=f.createGain();R.type="triangle",R.frequency.value=T[0],O.gain.setValueAtTime(T[1],m),O.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(O),O.connect(F),R.start(m),R.stop(m+.1)})}function Sx(h){let m=0;for(let d=vn-z;d>h+.012;d-=z)m++;for(let d=1;d<=m;d++)(Dt-d)%32===0&&Qt--;Dt=Math.max(0,Dt-m),vn-=m*z}function xg(h,m,d){if(Ta==="ruhe")return m===0&&Te!==0&&at(0,h),(m===0||m===4)&&ae(38,m?.035:.06,h),m===0&&d%2===0&&(ie(57,.02,h,z*11,.5),ie(62,.014,h,z*11,.5)),!0;if(Ta==="wirbel"){let b=Mp;m===0&&Te!==3&&at(3,h),m===0||m===4||b>.5&&(m===3||m===6)?ae(36,(m===0?.18:.11)+.14*b,h):b>.7&&ae(36,.05+.5*(b-.7),h),b>.84&&ae(36,.04+.42*(b-.7),h+z/2),Et(36+(m%2?12:0),.04+.05*b,h),b>.25&&(ai(.012+.035*b,h),ai(.008+.025*b,h+z/2));let S=Math.min(3,Math.floor(b*4));if(S!==Ce||m===0&&h-Ue>z*3.5){let T=S!==Ce;Ce=S,Ue=h,ie([67,69,70,72][S],.055+.04*b,h,z*(T&&m?5:7.5),.1),S===3&&(ie(60,.045,h,z*7.5,.12),ie(55,.045,h,z*7.5,.12))}return!0}if(Ta==="stopp")return m===0&&ae(36,.035,h),!0;if(Ta==="finale"){let b=[2,3,0,1][d],S=Xt[b],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==Te&&at(b,h),R&&Math.abs(h-Hi)>.05&&ae(S,R*T,h),m===0&&ae(S-12,.16*T,h),Et(S+(m%2?12:0),.075*T,h),m===0&&(Dr(b,h,z*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(O){ie(O,.04,h,z*7.6,.08,4)})),!0}return!1}function Ex(h,m){let d=Ta;if(h!==d){Ta=h,Ce=-1;{let b=h==="aus"?1:.16;b!==bp&&(bp=b,Hr())}if(h==="finale"&&(d==="stopp"||d==="wirbel")){let b=z*2,S=m+2*b;fi(m),Pn(m),Dt=0,Qt=0,Rt=!1,vn=S,Vt=Math.max(Vt,.8),He=S+8*b,at(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ie(T[0],T[1],m+.015,b*2.3,.045,T[2])}),ae(41,.42,m+.015),ae(29,.22,m+.015),bx(m+.015),ae(41,.15,m+b),Et(41,.07,m+b),ae(36,.2,m+1.5*b),Et(36,.08,m+1.5*b),ae(36,.25,m+1.75*b),Et(48,.09,m+1.75*b)}else fi(m),(h!=="aus"||d!=="finale")&&Pn(m),Sx(m)}}function wx(h){let m=Dt%8,d=(Dt>>3)%4;if(m===0&&d===0&&Qt++,Ta!=="aus"&&Ae===5&&xg(h,m,d)){Dt++;return}let b=Ae===0||Ae===2||Ae===4&&Kn>.55,S=b?0:d,T=Xt[S],R=Vt,O=1-.7*pn;if(m===0&&S!==Te&&at(S,h),Ae===0)m===0&&ae(38,.04,h);else if(Ae===1)m===0&&(ae(T,.07+.1*R,h),ie(T+12,.023+.016*Tn,h,z*7,.3)),R>.12&&Et(T+(m%2?12:0),.02+.035*R,h);else if(Ae===2){let V=v(G.ring[0],G.zuend,Fi);m%2===0&&ae(m%4?45:38,.06+.2*V,h),Et(38+(m%2?12:0),.03+.05*V,h),m===0&&ie(57,.04+.03*V,h,z*7,.2)}else if(Ae===3)m===0?ae(T,.16+.1*R,h):m===4&&ae(T,.07+.06*R,h),Et(T+(m%2?12:0),.03+.04*R,h),m===0&&je>=[1,3,5,7][d]&&Dr(d,h,z*2,.05+.03*R+.004*je,je>=7);else if(Ae===4){let V=Kn;if(Ai<.5){m===0||m===4||V>.5&&(m===3||m===6)?ae(T,(m===0?.2:.12)+.14*V,h):V>.72&&ae(38,.05+.5*(V-.72),h),V>.84&&ae(38,.04+.45*(V-.72),h+z/2),Et(T+(m%2?12:0),.045+.05*V,h),V>.3&&(ai(.012+.035*V,h),ai(.008+.025*V,h+z/2));let J=Math.min(3,Math.floor(V*4));if(J!==Ce||m===0&&h-Ue>z*3.5){let se=J!==Ce;Ce=J,Ue=h,ie([69,72,74,76][J],.06+.04*V,h,z*(se&&m?5:7.5),.1),J===3&&(ie(64,.05,h,z*7.5,.12),ie(57,.05,h,z*7.5,.12))}}}else{let V=(.25+.75*R)*O,J=[.4,0,0,.16,.28,0,.2,0][m],se=Qt===1&&Rt,le=Math.abs(h-Hi)>.05;J&&le&&(pn<.6||m===0)&&ae(T,J*V,h),se&&m===0&&ae(T-12,.19*V,h),pn<.6&&le&&Et(T+(m%2?12:0),(.03+.05*R)*O,h),m===0&&(Qt%2===1&&pn<.5?Dr(d,h,z*2,(.05+.05*R)*O,!0,se):ie(T+24,(.035+.02*R)*O,h,z*7.5,.25)),Qt%2===0&&(m===2||m===5)&&pn<.6&&jt(Je[4+Dt*3%6],.03*V,Math.max(0,h-f.currentTime),2)}Ae!==4&&(Ce=-1),Dt++}let Aa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Rl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Tx=[69,67,74,76],Ax=[[66,67,71,74],[69,72,74,76]],mh=[0,7,12,0,7,12,0,7],Sp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],gh=0;function Ep(h){let m=Math.max(h,vn);for(;m-z>h+.01;)m-=z;if(m-$e>z*.9){$e=m;let d=Xt[Te]||Xt[0];ae(d>46?d-12:d,.14,m),Et(d+12,.07,m)}}function fs(h,m){let d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=sr(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(b),b.connect(S),S.connect(F),S.connect($),d.start(h)}function Rx(h){let m=Dt%8,d=(Dt>>3)%4;m===0&&d===0&&Qt++,sn!==1&&Ae!==5&&m===0&&(sn=1,Te=-1);let b=Ae===0||Ae===2?0:Ae===4&&Kn>.55?1:d,S=Xt[b],T=Vt,R=1-.7*pn;if(m===0&&b!==Te&&at(b,h),Ae===0)m===0&&ae(41,.04,h);else if(Ae===1)m===0&&(ae(S,.07+.1*T,h),ie(S+12,.023+.016*Tn,h,z*7,.3),ie(S+19,.011+.01*Tn,h,z*7,.4)),T>.12&&Et(S+(m%2?12:0),.02+.035*T,h);else if(Ae===2){let O=v(G.ring[0],G.zuend,Fi);m%2===0&&ae(m%4?36:41,.06+.2*O,h),Et(41+(m%2?12:0),.03+.05*O,h),m===0&&ie(60,.04+.03*O,h,z*7,.2)}else if(Ae===3)m===0?ae(S,.16+.1*T,h):m===4&&ae(S,.07+.06*T,h),Et(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&je>=[1,3,5,7][d]&&Dr(d,h,z*2,.05+.03*T+.004*je,je>=7,!1,Aa);else if(Ae===4){let O=Kn;m===0||m===4||O>.5&&(m===3||m===6)?ae(S,(m===0?.2:.12)+.14*O,h):O>.72&&ae(36,.05+.5*(O-.72),h),O>.84&&ae(36,.04+.45*(O-.72),h+z/2),Et(S+(m%2?12:0),.045+.05*O,h),O>.3&&(ai(.012+.035*O,h),ai(.008+.025*O,h+z/2));let V=Math.min(3,Math.floor(O*4));if(V!==Ce||m===0&&h-Ue>z*3.5){let J=V!==Ce;Ce=V,Ue=h,ie([67,72,74,76][V],.06+.04*O,h,z*(J&&m?5:7.5),.1),V===3&&(ie(72,.042,h,z*7.5,.12),ie(67,.042,h,z*7.5,.12),ie(60,.036,h,z*7.5,.12))}}else{let O=(.25+.75*T)*R,V=[.42,0,0,.14,.28,0,.2,.1][m],J=Qt===1&&Rt,se=Qt%2===1;V&&(pn<.6||m===0)&&ae(S,V*O,h),J&&m===0&&ae(S-12,.19*O,h),pn<.6&&Et(S+[0,12,7,12][m%4],(.03+.05*T)*R,h),m===0&&(pn<.5?(ie(S+12,(.026+.02*T)*R,h,z*7.5,.2,4.5),Dr(d,h,z*2,(.05+.05*T)*R,se||J,!se||J,se?Aa:Rl)):ie(S+24,(.035+.02*T)*R,h,z*7.5,.25))}Ae!==4&&(Ce=-1),Dt++}function Cx(h,m,d){let b=z*2;if(h==="ring")ie(48,.05,0,3.2,.3),ie(55,.04,0,3.2,.3),ae(48,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),Ep(d);else if(h==="zuenden2")sn=1,fi(d),je=0,Ae=3,Dt=0,vn=d+.03,ae(29,.28),Dr(0,d+.04,b,.08,!0,!1,Aa);else if(h==="bruch"){let S=d+2*b;sn=1,fi(d),Pn(d),Ae=5,Dt=0,Qt=0,Rt=!0,vn=S,Vt=Math.max(Vt,.8),He=S+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Et(41,.07,d+b),ae(48,.2,d+1.5*b),Et(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Et(53,.09,d+1.75*b),ws(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;fi(d),Pn(d),sn=m?Math.pow(2,2/12):1,Dt=0,Qt=0,Rt=!0,vn=S,Vt=Math.max(Vt,.7),He=S+8*b,at(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ie(T[0],T[1],d+.012,b*2.2,.04,T[2])),ae(41,.4,d+.012),ae(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>jt(un(T[0])/sn,T[1],.015,4.5)),fs(d,.06),ae(36,.14,d+b),ae(36,.19,d+1.5*b),Et(48,.07,d+1.5*b),ae(36,.25,d+1.75*b),Et(48,.09,d+1.75*b),ws(.03,d+.9*b,1.05*b)}}function Px(h){let m=Dt%8,d=(Dt>>3)%4;m===0&&d===0&&Qt++;let b=Ae===0||Ae===2||Ae===4&&Kn>.55,S=b?0:d,T=Xt[S],R=Vt,O=1-.7*pn,V=m===0||m===3||m===6;if(m===0&&S!==Te&&at(S,h),Ae===0)m===0&&ae(38,.04,h);else if(Ae===1)m===0&&(ae(T,.07+.1*R,h),ie(T+12,.022+.015*Tn,h,z*7,.3),ie(T+19,.013+.012*Tn,h,z*7,.4)),R>.12&&ro(T,.018+.03*R,h,m);else if(Ae===2){let J=v(G.ring[0],G.zuend,Fi);V&&ae(38,.06+.2*J,h),ro(38,.03+.045*J,h,m),m===0&&(ie(57,.04+.03*J,h,z*7,.2),ie(50,.03+.02*J,h,z*7,.2))}else if(Ae===3){if(m===0?ae(T,.16+.1*R,h):V&&ae(T,.06+.06*R,h),ro(T,.028+.038*R,h,m,je>=5),m===0&&je>=[1,3,5,7][d]){let J=Tx[d];ie(J,.045+.03*R+.004*je,h,z*7.5,.2,4),ie(J-12,.03+.015*R,h,z*7.5,.25,4),je>=7&&jt(un(J+12)/sn,.03,Math.max(0,h-f.currentTime),2.6,rt)}}else if(Ae===4){let J=Kn;V?ae(T,(m===0?.2:.11)+.14*J,h):J>.72&&ae(38,.05+.5*(J-.72),h),J>.84&&ae(38,.04+.45*(J-.72),h+z/2),ro(T,.04+.045*J,h,m,J>.4),J>.3&&(ai(.012+.035*J,h),ai(.008+.025*J,h+z/2));let se=Math.min(3,Math.floor(J*4));if(se!==Ce||m===0&&h-Ue>z*3.5){let le=se!==Ce;Ce=se,Ue=h,ie([69,71,74,76][se],.06+.04*J,h,z*(le&&m?5:7.5),.1),se===3&&(ie(69,.05,h,z*7.5,.12),ie(62,.05,h,z*7.5,.12))}}else{let J=(.25+.75*R)*O,se=[.44,0,0,.24,0,0,.3,0][m],le=Qt===1&&Rt,H=le||gh>0;if(se&&(pn<.6||m===0)&&ae(T,se*J,h),m===0&&(le||R>.5)&&ae(T-12,.17*J,h),pn<.6&&(ro(T,(.03+.045*R)*O,h,m,H||R>.35),R>.3&&m%2&&ai(.008+.02*R,h)),m===0){let Le=Ax[(Qt+1)%2][d],_t=(.05+.045*R)*O;pn<.5?(ie(Le,_t,h,z*7.6,.16,4),ie(Le-12,_t*.6,h,z*7.6,.2,4.2),ie(T+12,_t*.5,h,z*7.6,.25,4.5),(H||Qt%2===0)&&jt(un(Le+12)/sn,_t*.5,Math.max(0,h-f.currentTime),3,rt)):ie(T+24,(.035+.02*R)*O,h,z*7.5,.25)}}Ae!==4&&(Ce=-1),Dt++}function Ix(h,m,d){let b=z*2;if(h==="ring")ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),ae(45,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),Ep(d);else if(h==="zuenden2")fi(d),je=0,Ae=3,Dt=0,vn=d+.03,gh=0,ae(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ie(S[0],S[1],d+.04,b*3.4,.08,4));else if(h==="bruch"){let S=d+2*b;fi(d),Pn(d),Ae=5,Dt=0,Qt=0,Rt=!0,gh=0,vn=S,Vt=Math.max(Vt,.8),He=S+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),Et(50,.06,d+b),Et(57,.075,d+1.5*b),Et(62,.09,d+1.75*b),ai(.03,d+1.5*b),ai(.04,d+1.75*b),ws(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;fi(d),Pn(d),Dt=0,Qt=0,Rt=!0,gh=m?1:0,vn=S,Vt=Math.max(Vt,.7),He=S+8*b,at(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ie(T[0],T[1],d+.012,b*2.6,.03,T[2])),ae(38,.42,d+.012),ae(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>jt(un(T[0])/sn,T[1],.015,5)),fs(d,.055),ai(.025,d+1.5*b),ai(.035,d+1.75*b),ws(.03,d+.8*b,1.15*b)}}let Ii=Mt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ii&&!Ii.episch&&(Ii.episch=Ii.sanft);let wp=G.werk1[0]+.68*(G.werk1[1]-G.werk1[0]),Tp=G.werk2[0]+.68*(G.werk2[1]-G.werk2[0]),ni=0,pr=h=>h>46?h-12:h,Lx=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function Ap(){let h=Fi;if(h<G.werk1[0]-.01?ni=0:h>G.werk2[1]+.012?ni=2:h>G.werk1[1]+.012?ni=h<G.werk2[0]-.01?1:Math.max(1,ni):ni=Math.min(1,ni),Ae<2)return{m:Ae,e:0};if(Ae<4)return{m:2,e:0};if(Ae===4)return{m:3,e:Kn,halt:Kn>.86};if(ni===0){let m=x((h-xe)/(wp-xe),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(ni===1){let m=x((h-G.werk1[2])/(Tp-G.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function ns(h,m,d,b){if(rt.length>60){let le=f?f.currentTime:0;rt=rt.filter(H=>H.bis>le)}if(!qe||me||!(m>0))return;m*=2.2;let S=Nn(d),T=un(h),R=Math.max(.3,b||1.2),O=f.createGain(),V=f.createBiquadFilter();O.gain.setValueAtTime(1e-4,S),O.gain.linearRampToValueAtTime(m,S+.014),O.gain.setTargetAtTime(m*.28,S+.014,.32),O.gain.setTargetAtTime(1e-4,S+R,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(O),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(le){let H=f.createOscillator(),Le=f.createGain();H.type=le[1],H.frequency.value=le[0],Le.gain.value=le[2],H.connect(Le),Le.connect(V),H.start(S),H.stop(S+R+1.4)});let J=f.createGain();O.connect(J),rt.push({g:J,von:S,bis:S+R+1.4});let se=f.createGain();se.gain.value=.55,J.connect(se),se.connect(F),J.connect($)}function ds(h,m,d,b,S,T,R){let O=z*2;h.forEach(function(V){let J=m+V[1]*O,se=V[2]*O*.95;b===1?ns(V[0],d,J,se+.4):ie(V[0],d,J,se,.07,R),S&&ie(V[0]-12,d*S,J,se,.06,4.2),T&&jt(un(V[0]+12)/sn,d*T,Math.max(0,J-f.currentTime),2.2,rt)})}function Dx(h){let m=Dt%8,d=(Dt>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Vt,R=1-.7*pn,O=l==="v",V=Ae===5?Ii.hub:1;sn!==V&&m===0&&(sn=V,Te=-1);let J=S.m<2?0:S.halt?Ii.dom:(S.m===4||S.m===3&&S.e>.6?Ii.epischF:Ii.sanftF)[b],se=Xt[J],le=pr(se);if(m===0&&J!==Te&&at(J,h),m===0){let H=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(H-En)>.04&&(En=H,Hr(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(le,.04,h);else if(S.m===1)m===0&&(ae(le,.06+.08*T,h),ie(se+12,.02+.014*Tn,h,z*7,.3),ie(se+19,.01+.01*Tn,h,z*7,.4));else if(S.m===2||S.m===5){let H=S.m===2&&Ae===3,Le=S.m===5?.5*R:Ae===2?1.1:.74+.035*je,_t=(.5+.5*T)*Le;m===0&&(ie(se+12,.022*_t,h,z*7.6,.3,3.6),H&&ae(le,(.05+.07*T)*Le,h),O?ds(Ii.sanft[d],h,(.044+.03*T)*Le,0,0,H&&je>=4?.4:0,3.2):ds(Ii.sanft[d],h,(.052+.03*T)*Le,1,0,0)),O?(T>.1||H)&&Et(se+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Le,h):(m%2===0&&Ii.tasten[J].forEach(en=>ns(en,(.014+.012*T)*Le*(m===0?1.2:.85),h,z*1.8)),H&&je>=4&&T>.1&&Et(se+(m%2?12:0),(.008+.02*T)*Le,h))}else if(S.m===3){let H=S.e,Le=(.5+.5*T)*(1.15+.5*H),_t=1-v(.15,.55,H);m===0||m===4||H>.6&&(m===3||m===6)?ae(le,((m===0?.1:.06)+.16*H)*Le,h):S.halt&&ae(le,(.05+.5*(H-.72))*Le,h),H>.93&&ae(le,(.04+.45*(H-.72))*Le,h+z/2),Et(se+(m%2?12:0),(.028+.06*H)*Le,h),H>.5&&(ai((.008+.03*H)*Le,h),H>.8&&ai((.006+.02*H)*Le,h+z/2)),!O&&m%2===0&&!S.halt&&Ii.tasten[J].forEach(en=>ns(en,.02*Le*(m===0?1.2:.85),h,z*1.8)),m===0&&(ie(se+12,(.03+.03*H)*Le,h,z*7.6,.25,4),S.halt?Ii.halt.forEach((en,In)=>ie(en,(.045+.04*H)*Le*(In===2?1:.8),h,z*7.6,.1)):O?(_t>.05&&ds(Ii.sanft[d],h,(.04+.025*T)*_t,0,0,0,3.2),H>.6?ds(Ii.episch[b],h,(.03+.05*H)*Le,0,.5,0):H>.3?ds(Lx(Ii.episch[b%2]),h,(.036+.04*H)*Le,0,0,0,4):b%2===0&&ds([[50,0,1],[55,1,3]],h,(.034+.03*H)*Le,0,0,0,4)):(ds(Ii.sanft[d],h,.056*Le,1,0,0),H>.45?ds(Ii.sanft[d],h,(.02+.05*H)*Le,0,H>.7?.5:0,0):H>.12&&ds([[Ii.sanft[d][0][0]-12,0,2]],h,(.03+.03*H)*Le,0,0,0,4)))}else{let H=S.e,Le=Qt===1&&Rt,_t=(.3+.7*T)*(.6+H),en=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(ae(le,(m===0?.2:.06+.3*(H-.5))*_t,h),H>.93&&ae(le,(.05+.3*(H-.5))*_t,h+z/2)):en&&ae(le,.34*en*_t,h),m===0&&(Le||H>.7)&&le-12>=28&&ae(le-12,.16*_t,h),Et(se+(m%2?12:0),(.03+.05*H)*_t,h),H>.55&&Et(se+12+[0,7,12,7][m%4],(.018+.03*H)*_t,h),H>.8&&Et(se+(m%2?0:12),(.02+.03*H)*_t,h+z/2),H>.6&&(m%2&&ai((.01+.03*H)*_t,h),H>.85&&ai((.008+.02*H)*_t,h+z/2)),!O&&m%2===0&&Ii.tasten[J].forEach(In=>ns(In,.02*_t,h,z*1.8)),m===0&&(ie(se+12,(.026+.02*H)*_t,h,z*7.6,.2,4.5),S.halt?Ii.halt.forEach((In,mr)=>{ie(In,(.045+.035*H)*_t,h,z*7.6,.1),mr===2&&ie(In+12,(.03+.03*H)*_t,h,z*7.6,.1)}):ds(Ii.episch[d],h,(.05+.05*H)*_t,0,Le||H>.5?.55:0,Le||H>.66?.5:0))}Dt++}function Ux(h,m,d){let b=z*2,S=Ii.klang,T=pr(Xt[0]);h==="ring"?(fi(d),Pn(d),Dt=0,Qt=0,vn=d+.03,at(0,d),Ii.tasten&&S.slice(0,6).forEach((R,O)=>ns(R,.034,d+.03+O*.09,3)),S.slice(0,6).forEach((R,O)=>ie(R,(.06-.004*O)*(Ii.tasten?.6:1),d+.02+O*.06,b*4.5,.35,3.8)),ae(T,.28,d+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),Ep(d)):h==="zuenden2"?(sn=1,fi(d),Pn(d),je=0,Ae=3,Dt=0,Qt=0,vn=d+.03,at(0,d),ae(T,.24,d+.02),ie(S[0],.042,d+.02,b*4,.12,4),ie(S[1],.03,d+.02,b*4,.12,4)):h==="bruch"?(fi(d),Pn(d),sn=Ii.hub,Ae=5,ni=0,Dt=0,Qt=0,Rt=!0,vn=d+.02,Vt=Math.max(Vt,.8),He=d+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>ie(R[0],R[1],d+.015,b*3.2,.045,R[2])),T-12>=28&&ae(T-12,.2,d+.015),fs(d,.04)):h==="werk"&&(fi(d),Pn(d),ni=m+1,Dt=0,Qt=0,Rt=!1,vn=d+4*b,He=0,En=.42,Hr(.45),at(0,d),S.forEach((R,O)=>ie(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][O],d+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][O])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),Ii.glocken.forEach((R,O)=>jt(un(R)/sn,[.09,.075,.065,.05][O],.015,5)),fs(d,.065))}let gi=!ut&&!Bt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Aa.concat(Rl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Rp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],io=-99;function Cp(h,m,d,b,S){let T=gi.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],O=d*(m===0?1.25:m===4?1.1:.8);ns(R,O,b,z*2.4),S>0&&ns(R+12,O*S*.7,b,z*2)}function _g(h,m,d,b,S){let T=Rp[m%4][d];if(T<0||!(b>0))return;let R=gi.tasten[h],O=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];jt(un(O)/sn,b,Math.max(0,S-f.currentTime),2.6,rt),ns(O-12,b*(d%4===0?.55:.4),S,z*3)}function Fx(h,m){let d=Math.max(m,vn);for(;d-z>m+.01;)d-=z;if(d<$e+z*.9&&(d=$e+z),d>m+z*6)return;$e=d;let b=gi.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);ns(b,.09,d,1.7),ns(b-12,.04,d,1.5),jt(un(b+12)/sn,.075,S,3.2),jt(un(b+19)/sn,.028,S+z,2.4),h>=7&&jt(un(b+24)/sn,.03,S+2*z,3.2),ae(pr(Xt[Te]||Xt[0]),.06,d)}function Nx(h){let m=Dt%8,d=(Dt>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Vt,R=1-.7*pn,O=Ae===5?gi.hub:1;sn!==O&&m===0&&(sn=O,Te=-1);let V=S.m===3&&S.e>.55,J=S.m<2?0:S.halt||V?gi.dom:gi.folge[b],se=Xt[J],le=pr(se);if(m===0&&J!==Te&&at(J,h),m===0){let H=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(H-En)>.03&&(En=H,Hr(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(le,.04,h);else if(S.m===1)m===0&&(ae(le,.05+.07*T,h),ie(se+12,.018+.012*Tn,h,z*7,.3,3.4)),m%2===0&&Tn>.3&&ns(gi.tasten[0][(m>>1)%3],.01+.014*Tn,h,z*2.4);else if(S.m===2){let H=Ae===3,Le=H?.82+.04*je:.9,_t=(.6+.4*T)*Le;Cp(J,m,(.02+.012*T)*Le,h,0),m===0&&(ie(se+12,.02*_t,h,z*7.6,.3,3.4),H&&ae(le,(.05+.06*T)*Le,h),ds(gi.mel[d],h,(.056+.028*T)*Le,gi.wie,gi.wie?H&&je>=4?.35:0:H&&je>=6?.4:0,gi.wie||H&&je>=3?.4:.22,3.2)),H&&je>=2&&Et(se+(m%2?12:0),(.006+.004*je+.016*T)*Le,h),H&&je>=5&&m===4&&ae(le,.045*Le,h)}else if(S.m===3){let H=S.e,Le=(.55+.45*T)*(1.15+.75*H)*(gi.wie?1.35:1);if(m===0||m===4||H>.5&&(m===3||m===6)?ae(le,((m===0?.12:.07)+.16*H)*Le,h):H>.72&&ae(le,(.04+.5*(H-.72))*Le,h),H>.86&&ae(le,(.04+.45*(H-.72))*Le,h+z/2),Et(se+(m%2?12:0),(.03+.06*H)*Le,h),H>.4&&Et(se+12+[0,7,12,7][m%4],(.012+.035*H)*Le,h),H>.82&&Et(se+(m%2?0:12),(.02+.03*H)*Le,h+z/2),H>.3&&(ai((.01+.03*H)*Le,h),H>.6&&ai((.006+.022*H)*Le,h+z/2)),Cp(J,m,(.022+.014*H)*Le,h,H>.3?H:0),!V)m===0&&(ie(se+12,(.03+.03*H)*Le,h,z*7.6,.25,3.8),ds(gi.mel[d],h,(.06+.04*H)*Le,gi.wie,gi.wie?0:.3+.5*H,.4,3.4),gi.wie&&H>.15&&ds(gi.mel[d],h,(.02+.07*H)*Le,0,H>.35?.5:0,0,3.4));else{let _t=Math.min(3,Math.floor((H-.55)/.45*4));if(_t!==Ce||m===0&&h-Ue>z*3.5){let en=_t!==Ce,In=z*(en&&m?5:7.5),mr=gi.steig[_t];Ce=_t,Ue=h,ie(mr,(.065+.045*H)*Le,h,In,.1),ie(mr-12,(.04+.03*H)*Le,h,In,.1,4.2),en&&jt(un(mr+12)/sn,.04,Math.max(0,h-f.currentTime),2.4,rt),_t>=2&&ie(gi.halt[0]-12,.04*Le,h,In,.12,4),_t===3&&gi.halt.forEach(o_=>ie(o_,.044*Le,h,In,.12))}}}else if(S.m===4){let H=S.e,Le=Qt===1&&Rt,_t=(.3+.7*T)*(.75+1.25*H),en=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(ae(le,(m===0?.2:.06+.3*(H-.5))*_t,h),H>.93&&ae(le,(.05+.3*(H-.5))*_t,h+z/2)):en&&ae(le,.34*en*_t,h),m===0&&(Le||H>.7)&&le-12>=28&&ae(le-12,.16*_t,h),Et(se+(m%2?12:0),(.03+.05*H)*_t,h),H>.55&&Et(se+12+[0,7,12,7][m%4],(.018+.03*H)*_t,h),H>.8&&Et(se+(m%2?0:12),(.02+.03*H)*_t,h+z/2),H>.6&&(m%2&&ai((.01+.03*H)*_t,h),H>.85&&ai((.008+.02*H)*_t,h+z/2)),S.halt||Cp(J,m,.026*_t,h,.7),m===0&&(ie(se+12,(.02+.014*H)*_t,h,z*7.6,.2,3.6),S.halt?gi.halt.forEach((In,mr)=>{ie(In,(.045+.035*H)*_t,h,z*7.6,.1),mr===2&&ie(In+12,(.03+.03*H)*_t,h,z*7.6,.1)}):ds(gi.mel[d],h,(.052+.05*H)*_t,0,Le||H>.5?.55:.25,Le||H>.66?.5:.28))}else{let H=v(0,8*z,h-io),Le=(.62+.38*T)*R*(.4+.6*H);_g(J,d,m,.085*Le,h),m===0&&(ie(se+12,.019*Le,h,z*7.6,.4,3.2),ns(gi.tasten[J][0],.032*Le,h,z*6),ns(gi.tasten[J][2],.022*Le,h,z*6))}V||(Ce=-1),Dt++}function Bx(h,m,d){let b=z*2,S=gi.klang,T=pr(Xt[0]);h==="ring"?(fi(d),Pn(d),Dt=0,Qt=0,vn=d+2*b,at(0,d),S.slice(1,8).forEach((R,O)=>ns(R,(gi.wie?.05:.04)+.003*O,d+.03+O*.085,3.2)),jt(un(S[8])/sn,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,O)=>ie(R,.034-.003*O,d+.02+O*.06,b*4,.35,3.6)),ae(T,.26,d+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),Fx(m,d)):h==="zuenden2"?(sn=1,fi(d),Pn(d),je=0,Ae=3,Dt=0,Qt=0,vn=d+.03,at(0,d),ae(T,.22,d+.02),ie(S[0],.036,d+.02,b*4,.12,3.8),ie(S[1],.026,d+.02,b*4,.12,3.8)):h==="bruch"?(fi(d),Pn(d),sn=gi.hub,Ae=5,ni=0,Dt=0,Qt=0,Rt=!0,vn=d+.02,Vt=Math.max(Vt,.8),He=d+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>ie(R[0],R[1],d+.015,b*3.2,.045,R[2])),T-12>=28&&ae(T-12,.2,d+.015),fs(d,.04)):h==="werk"&&(fi(d),Pn(d),ni=m+1,Dt=0,Qt=0,Rt=!1,vn=d+2*b,He=0,io=d,En=.1,Hr(.45),at(0,d),S.forEach((R,O)=>ie(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][O],d+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][O])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),gi.glocken.forEach((R,O)=>jt(un(R)/sn,[.09,.075,.065,.05][O],.015,5)),fs(d,.065))}let yg=Math.pow(2,2/12);function zx(h,m){let d=Math.max(m,vn);for(;d-z>m+.01;)d-=z;if(d<$e+z*.9&&(d=$e+z),d>m+z*6)return;$e=d;let b=gi.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);ie(b,.062,d,.9,.025,5),ie(b-12,.03,d,.8,.03,4.4),jt(un(b+12)/sn,.07,S,2.8),h>=7&&jt(un(b+19)/sn,.03,S+z,2.6),ae(pr(Xt[Te]||Xt[0]),.09,d)}function kx(h){let m=Dt%8,d=(Dt>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Vt,R=1-.7*pn,O=Ae===5&&ni>=2?yg:1;sn!==O&&m===0&&(sn=O,Te=-1);let V=Ae===4&&Kn>.55,J=Ae===5&&S.m===4&&S.halt,se=Ae===0||Ae===2?0:V||J?1:b,le=Xt[se];if(m===0&&se!==Te&&at(se,h),m===0){let H=Ae<4?.45:Ae===4?.4+.22*Kn:S.m===4?.34+(Tt?.32:.22)*S.e:.12;Math.abs(H-En)>.03&&(En=H,Hr(S.m===5?.5:1.1))}if(Ae===0)m===0&&ae(41,.04,h);else if(Ae===1)m===0&&(ae(le,.07+.1*T,h),ie(le+12,.023+.016*Tn,h,z*7,.3),ie(le+19,.011+.01*Tn,h,z*7,.4)),T>.12&&Et(le+(m%2?12:0),.02+.035*T,h);else if(Ae===2){let H=v(G.ring[0],G.zuend,Fi);m%2===0&&ae(m%4?36:41,.06+.2*H,h),Et(41+(m%2?12:0),.03+.05*H,h),m===0&&ie(60,.04+.03*H,h,z*7,.2)}else if(Ae===3){let H=.86+.035*je;m===0?ae(le,(.14+.1*T)*H,h):m===4&&ae(le,(.06+.06*T)*H,h),Et(le+[0,12,7,12][m%4],(.028+.04*T)*H,h),m===0&&(ie(le+12,.02*H,h,z*7.5,.25,3.6),Dr(b,h,z*2,(.056+.03*T)*H,d===0||je>=3,Tt&&je>=6,Aa))}else if(Ae===4){let H=Kn,Le=Tt?1.08+.32*H:1;m===0||m===4||H>.5&&(m===3||m===6)?ae(le,((m===0?.2:.12)+.14*H)*Le,h):H>.72&&ae(36,(.05+.5*(H-.72))*Le,h),H>.84&&ae(36,(.04+.45*(H-.72))*Le,h+z/2),Et(le+(m%2?12:0),(.045+.05*H)*Le,h),H>.3&&(ai(.012+.035*H,h),ai(.008+.025*H,h+z/2)),Tt&&H>.4&&Et(le+12+[0,7,12,7][m%4],(.018+.04*H)*Le,h+z/2);let _t=Math.min(3,Math.floor(H*4));if(_t!==Ce||m===0&&h-Ue>z*3.5){let en=_t!==Ce,In=z*(en&&m?5:7.5),mr=[67,72,74,76][_t];Ce=_t,Ue=h,ie(mr,(.06+.04*H)*Le,h,In,.1),Tt&&(ie(mr-12,(.04+.03*H)*Le,h,In,.1,4.4),_t>=1&&ie(48,.04*Le,h,In,.12,4.6),en&&ae(36,.3*Le,h)),_t===3&&(ie(72,.042*Le,h,In,.12),ie(67,.042*Le,h,In,.12),ie(60,.036*Le,h,In,.12),Tt&&ie(79,.03*Le,h,In,.12))}}else if(S.m===4){let H=S.e,Le=Qt===1&&Rt&&d<4,_t=d<4,en=(.3+.7*T)*R*(Tt?.82+.78*H:.72+.62*H),In=[.42,0,0,H>.5?.22:.14,.28,0,.2,H>.7?.24:.1][m];J?(ae(36,(m===0?.22:.06+.34*(H-.5))*en,h),(H>.93||Tt)&&ae(36,(.04+.3*(H-.5))*en,h+z/2)):In&&ae(le,In*1.1*en,h),m===0&&!J&&(Le||H>.7||Tt)&&ae(le-12,.17*en,h),Et(le+[0,12,7,12][m%4],(.03+.05*H)*en,h),H>(Tt?.5:.62)&&Et(le+12+[0,7,12,7][m%4],(.016+.03*H)*en,h+z/2),H>.6&&(m%2&&ai((.01+.03*H)*en,h),H>.85&&ai((.008+.02*H)*en,h+z/2)),m===0&&(ie(le+12,(.026+.02*H)*en,h,z*7.5,.2,4.5),Tt&&ie(le+19,(.014+.014*H)*en,h,z*7.5,.25,4.2),J?([60,64,67].forEach(mr=>ie(mr,(.045+.035*H)*en,h,z*7.5,.1)),ie(76,(.03+.03*H)*en,h,z*7.5,.1),Tt&&ie(79,(.024+.02*H)*en,h,z*7.5,.1)):Dr(b,h,z*2,(.05+.042*H)*en,_t||Le,!_t||Le||Tt&&H>.5,_t?Aa:Rl))}else{let H=v(0,8*z,h-io),Le=(.62+.38*T)*R*(.4+.6*H);_g(se,d,m,(Tt?.078:.068)*Le,h),m===0&&(ie(le+12,.021*Le,h,z*7.6,.4,3.2),ie(le+24,.011*Le,h,z*7.6,.5,3.2))}Ae!==4&&(Ce=-1),Dt++}function Ox(h,m,d){let b=z*2;if(h==="ring")gi.klang.slice(0,6).forEach((S,T)=>ns(S,.034,d+.03+T*.09,3)),gi.klang.slice(0,6).forEach((S,T)=>ie(S,(.05-.004*T)*.7,d+.02+T*.06,b*4,.35,3.8)),ae(41,.26,d+.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),zx(m,d);else if(h==="zuenden2")sn=1,fi(d),Pn(d),je=0,Ae=3,Dt=0,Qt=0,vn=d+.03,Vt=Math.max(Vt,.7),He=d+4*b,ae(29,.28,d+.02);else if(h==="bruch"){let S=d+(Tt?4:2)*b;if(sn=1,fi(d),Pn(d),Ae=5,ni=0,Dt=0,Qt=0,Rt=!0,vn=S,Vt=Math.max(Vt,Tt?.85:.8),He=S+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),!Tt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Et(41,.07,d+b),ae(48,.2,d+1.5*b),Et(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Et(53,.09,d+1.75*b),ws(.035,d+.9*b,1.05*b);else{En=.66,Hr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ie(R[0],R[1],d+.015,b*1.8,.045,R[2])),ae(41,.34,d+.015),ae(29,.22,d+.015),fs(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let O=d+R[1]*b;ie(R[0],R[3],O,R[2]*b*.95,.04,4.6),ie(R[0]-12,R[3]*.6,O,R[2]*b*.95,.05,4.6),ae(R[0]===60?36:41,.2+.06*R[1],O),Et(R[0]-24,.07,O)}),ie(53,.04,d+2*b,b*.95,.05,5),ie(41,.04,d+2*b,b*.95,.05,5.5);let T=d+3*b;at(1,T),ie(72,.09,T,b*.98,.04,4.4),ie(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>ie(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ae(36,.14+.07*R,T+R*z/2),Et(36+(R%2?12:0),.06+.012*R,T+R*z/2);ws(.04,T+.05,b*.9)}}else h==="werk"&&(fi(d),Pn(d),ni=m+1,sn=m?yg:1,Dt=0,Qt=0,Rt=!1,vn=d+2*b,He=0,io=d,En=.12,Hr(.45),at(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ie(S[0],S[1]*(Tt?1.12:1),d+.012,b*2.6,.04,S[2])),ae(41,.42,d+.012),ae(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>jt(un(S[0])/sn,S[1],.015,4.5)),fs(d,.06))}let Ar=_e?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Aa.concat(Rl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][dn-1]:null;function Or(h,m,d){let b=Ar.pc[h],S=[];for(let T=m;T<=d;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function Mg(h,m,d,b){let S=Ar.pc[h];return Or(h,m,d).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function ps(h,m,d,b,S){if(rt.length>80){let en=f?f.currentTime:0;rt=rt.filter(In=>In.bis>en)}if(!qe||me||!(m>0))return;m*=1.5;let T=Nn(d),R=un(h),O=S||.25,V=Math.max(.4,b||2),J=f.createGain();J.gain.setValueAtTime(1e-4,T),J.gain.linearRampToValueAtTime(m,T+O),J.gain.setTargetAtTime(1e-4,T+V,.4);let se=f.createBiquadFilter();se.type="lowpass",se.frequency.value=Math.min(2800,R*5),se.Q.value=.3;let le=f.createBiquadFilter();le.type="peaking",le.frequency.value=780,le.Q.value=1.4,le.gain.value=7;let H=f.createBiquadFilter();H.type="peaking",H.frequency.value=1180,H.Q.value=1.8,H.gain.value=5,se.connect(le),le.connect(H),H.connect(J),(c?[-7,7]:[-10,0,10]).forEach(function(en){let In=f.createOscillator(),mr=f.createGain();In.type="sawtooth",In.frequency.value=R,In.detune.value=en,mr.gain.value=c?.5:.36,In.connect(mr),mr.connect(se),In.start(T),In.stop(T+V+1.8)});let Le=f.createGain();J.connect(Le),rt.push({g:Le,von:T,bis:T+V+1.8});let _t=f.createGain();_t.gain.value=.45,Le.connect(_t),_t.connect(F),Le.connect($)}function Rr(h,m){if(!qe||me||!(h>0))return;h*=1.5;let d=Nn(m),b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.value=un(Ar?Ar.tr:29),S.gain.setValueAtTime(1e-4,d),S.gain.exponentialRampToValueAtTime(h,d+.006),S.gain.exponentialRampToValueAtTime(1e-4,d+.95);let T=f.createGain();T.gain.value=.3,b.connect(S),S.connect(F),S.connect(T),T.connect($),b.start(d),b.stop(d+1);let R=f.createBufferSource(),O=f.createBiquadFilter(),V=f.createGain();R.buffer=jr,O.type="lowpass",O.frequency.value=520,O.Q.value=.6,V.gain.setValueAtTime(h*.9,d),V.gain.exponentialRampToValueAtTime(1e-4,d+.28),R.connect(O),O.connect(V),V.connect(F),V.connect(T),R.start(d),Tr(S,d,d+1),Tr(V,d,d+.3)}function is(h,m,d,b){if(!qe||me||!(h>0))return;let S=Nn(m),T=d||2.6,R=f.createBufferSource(),O=f.createBiquadFilter(),V=f.createBiquadFilter(),J=f.createGain();R.buffer=es,R.loop=!0,O.type="highpass",O.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,J.gain.setValueAtTime(1e-4,S),b?(J.gain.exponentialRampToValueAtTime(h,S+b),J.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):(J.gain.exponentialRampToValueAtTime(h,S+.012),J.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(O),O.connect(V),V.connect(J),J.connect(F),J.connect($),R.start(S),R.stop(S+(b?b+.2:T+.1)),Tr(J,S,S+(b||T))}function Ra(h,m,d,b){if(!qe||me||!(m>0))return;m*=2;let S=Nn(d),T=un(h),R=f.createGain(),O=f.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(m,S+.006),R.gain.exponentialRampToValueAtTime(m*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+z*.9),O.type="lowpass",O.Q.value=2,O.frequency.value=Math.min(3e3,500+2400*(b||.3)),O.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(se){let le=f.createOscillator(),H=f.createGain();le.type=se[0],le.frequency.value=T,le.detune.value=se[1],H.gain.value=se[2],le.connect(H),H.connect(O),le.start(S),le.stop(S+z+.1)});let V=f.createGain();V.gain.value=.5,R.connect(V),V.connect(F);let J=f.createGain();J.gain.value=.5,R.connect(J),J.connect($),Tr(R,S,S+z)}function bg(h,m,d){let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=es,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(d,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(S),S.connect(T),T.connect(F),T.connect($),b.start(h),b.stop(m+.15)}function Hx(h,m){let d=vn;for(;d-z>m+.14;)d-=z;for(;d<m+.14;)d+=z;if(d<$e+2*z&&(d=$e+2*z),d>m+6*z)return;$e=d;let b=Math.max(0,Dt+Math.round((d-vn)/z)),S=Ae===3?(b>>3)%4:Te>=0&&Te<4?Te:0,T=Or(S,55,86),R=T[Math.min(T.length-1,h)],O=Xt[S],V=Ar.stil;bg(m,d,.028+.004*h),ae(pr(O),.1+.01*h,d),V!=="weite"&&Rr(.08+.012*h,d),ps(R,.05+.004*h,d,z*6,.03),ps(R-12,.024,d,z*6,.05),ie(R,.03+.003*h,d,z*3,.05,3),V==="trailer"&&ie(pr(O)+12,.05,d,z*2.5,.03,3.4),V==="puls"&&(Ra(R,.05,d,.6),Ra(R-12,.035,d+z,.4)),fs(d,.012+.002*h)}function ro(h,m,d,b,S,T){let R=Ar.stil;if(R==="trailer")Et(b+12+mh[m],S*Sp[m],h),T&&Et(b+12+mh[m],S*.5,h+z/2);else if(R==="puls"){let O=Or(d,57,76),V=.25+Math.min(.45,S*8);Ra(O[[0,1,2,1,3,2,1,2][m]%O.length],S*(m%4===0?1.25:1),h,V),T&&Ra(O[[2,3,1,3,4,3,2,0][m]%O.length],S*.7,h+z/2,V)}else R==="weite"?(Et(b+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&Et(b+24,S*.4,h+z/2)):(Et(b+[0,12,7,12][m%4],S,h),T&&Et(b+12+[0,7,12,7][m%4],S*.55,h+z/2))}function Sg(h,m,d,b,S){let T=z*2;Ar.mel[h%8].forEach(function(R){let O=m+R[1]*T,V=R[2]*T*.95,J=R[0]+Ar.okt;ie(J,d,O,V,.06,Ar.hf),b&&ie(J-12,d*b,O,V,.06,4.2),S&&ie(J+12,d*S,O,V,.08,3),Ar.stil==="puls"&&S&&Ra(R[0],d*.5,O,.5)})}function Vx(h,m,d,b,S,T){let R=.8+.03*je,O=pr(S);if(m===0?ae(O,(.12+.08*T)*R,h):m===4&&je>=2&&ae(O,(.05+.05*T)*R,h),je>=4&&m===0&&Rr(.08*R,h),je>=6&&m===4&&Rr(.05*R,h),ro(h,m,b,S,(.012+.0035*je+.014*T)*R,je>=5),je>=6&&m%2&&ai(.008+.002*je,h),m===0){let V=Or(b,55,86),J=Math.min(je,c?3:6);for(let se=Math.max(0,je-J);se<je;se++)ps(V[Math.min(V.length-1,se)],.012+.0015*je,h,z*7.6,.2);ie(S+12,.018*R,h,z*7.5,.25,3.4),Sg(d,h,(.042+.022*T)*R,je>=7?.4:0,0)}}function Gx(h,m,d){let b=Ar.dom,S=Xt[b],T=pr(S),R=1+.7*d,O=Ar.stil;if((m%2===0||d>.35)&&ae(T,((m===0?.16:m%2?.05:.09)+.14*d)*R,h),d>.62&&ae(T,(.03+.3*(d-.62))*R,h+z/2),d>.86&&(ae(T,(.03+.3*(d-.62))*R,h+z/4),ae(T,(.03+.3*(d-.62))*R,h+3*z/4)),(m===0||d>.3&&m===4||d>.7&&m%2===0)&&Rr((.1+.14*d)*R,h),Et(S+(m%2?12:0),(.03+.05*d)*R,h),d>.3&&Et(S+12+[0,7,12,7][m%4],(.014+.035*d)*R,h+z/2),O==="puls"){let J=Or(b,57,76);Ra(J[m%J.length],(.02+.04*d)*R,h,.3+.6*d),d>.4&&Ra(J[(m+2)%J.length],(.015+.03*d)*R,h+z/2,.3+.6*d)}d>.25&&(ai((.008+.03*d)*R,h),d>.55&&ai((.006+.022*d)*R,h+z/2));let V=Math.min(3,Math.floor(d*4));if(V!==Ce||m===0&&h-Ue>z*3.5){let J=V!==Ce,se=z*(J&&m?5:7.5),le=Ar.steig[V];Ce=V,Ue=h,ie(le,(.055+.04*d)*R,h,se,.08,3.6),ie(le-12,(.035+.03*d)*R,h,se,.08,4),J&&(ae(T,.22*R,h),Rr(.16*R,h))}m===0&&(Or(b,55,84).slice(0,c?3:6).forEach((J,se)=>ps(J,(.014+.03*d)*(1-.06*se),h,z*7.8,.15)),ie(S,(.03+.03*d)*R,h,z*7.6,.1,4.2),d>.5&&is(.008+.045*(d-.5),h,0,z*7.9))}function Wx(h,m,d,b,S,T){let R=Xt[b],O=pr(R),V=Ar.stil,J=(.6+.4*Vt)*(1.05+.6*S)*(T?1.2:1),se=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];se[m]&&Rr(.16*se[m]*J,h),V==="trailer"&&S>.7&&m===7&&(Rr(.07*J,h),Rr(.1*J,h+z/2));let le=[.32,0,0,.12,.22,0,.16,.1][m];V==="puls"?m%4===2&&ae(O,.12*J,h):le&&ae(O,le*J,h),m===0&&O-12>=28&&ae(O-12,(T?.2:.12)*J,h),ro(h,m,b,R,(.03+.03*S)*J,!0),(V==="puls"||S>.6)&&m%2&&ai((.01+.02*S)*J,h),m===0&&(Or(b,55,84).slice(0,c?3:6).forEach((H,Le)=>ps(H,(.018+.022*S)*J*(1-.06*Le),h,z*7.8,.12)),ie(R,(.035+.02*S)*J,h,z*7.6,.1,4.4),ie(R+7,(.02+.012*S)*J,h,z*7.6,.12,4),V==="trailer"&&d%2===0&&ie(O,.05*J,h,z*3,.03,3.2),Sg(d,h,(.055+.035*S)*J,.55,S>.55||T?.3:0),d%4===0&&is((T&&d===0?.045:.02)*J,h,2.4)),m===6&&d%4===3&&is(.012+.02*S,h,0,z*1.9)}function qx(h,m,d,b,S){let T=v(0,8*z,h-io),R=(.62+.38*Vt)*(1-.7*pn)*(.4+.6*T),O=Rp[d%4][m];if(O>=0){let V=Or(b,74,92);jt(un(V[O%V.length])/sn,.055*R,Math.max(0,h-f.currentTime),2.6,rt)}m===0&&(ie(S+12,.018*R,h,z*7.6,.4,3.2),Or(b,60,72).slice(0,3).forEach(V=>ps(V,.011*R,h,z*7.6,.5))),Ar.stil==="puls"&&m%2===0&&Ra(Or(b,57,70)[(m>>1)%3],.012*R,h,.2)}function Xx(){let h=Fi;if(h<G.werk1[0]-.01?ni=0:h>G.werk2[1]+.012?ni=2:h>G.werk1[1]+.012?ni=h<G.werk2[0]-.01?1:Math.max(1,ni):ni=Math.min(1,ni),Ae<4)return{m:Ae,e:0,bau:-1};if(Ae===4)return{m:3,e:Kn,bau:Kn};if(ni===0){let m=x((h-xe)/(wp-xe),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(ni===1&&h>G.werk1[2]){let m=x((h-G.werk1[2])/(Tp-G.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Pp=-1;function Zx(h){let m=Xx();Dt%8===0&&m.m===6&&Pp===5&&(Dt=0,Qt=0,Rr(.2,h),ae(pr(Xt[0]),.2,h),is(.03,h,2.4)),Pp=m.m;let d=Dt%8,b=(Dt>>3)%8,S=b%4,T=Vt;d===0&&b===0&&Qt++,sn!==1&&d===0&&(sn=1,Te=-1);let R=Ae===0||Ae===2?0:m.bau>=0?Ar.dom:S,O=Xt[R];if(d===0){let V=Ae<3?.4:Ae===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(V-En)>.03&&(En=V,Hr(m.m===5?.5:1.1))}if(d===0&&R!==Te&&at(R,h),Ae===0)d===0&&ae(pr(Xt[0]),.04,h);else if(Ae===1)d===0&&(ae(pr(O),.06+.08*T,h),ie(O+12,.02+.014*Tn,h,z*7,.3,3.2),ps(O+24,.008+.01*Tn,h,z*7.6,.5)),T>.12&&d%2===0&&Et(O+12,.015+.025*T,h);else if(Ae===2){let V=v(G.ring[0],G.zuend,Fi),J=Xt[Ar.dom];d%2===0&&ae(pr(d%4?J:O),.06+.18*V,h),Et(O+(d%2?12:0),.025+.045*V,h),d===0&&(ie(O+19,.035+.03*V,h,z*7,.2,3.2),ps(O+24,.012+.015*V,h,z*7.6,.4))}else Ae===3?Vx(h,d,b,R,O,T):m.bau>=0?Gx(h,d,m.bau):m.m===4||m.m===6?Wx(h,d,b,R,m.e,Qt===1&&Rt&&b<4):qx(h,d,b,R,O);m.bau<0&&(Ce=-1),Dt++}function Yx(h,m,d){let b=z*2,S=Ar.stil,T=Xt[0],R=pr(T),O=R-12>=28?R-12:R;if(h==="ring")Or(0,T+12,T+36).slice(0,6).forEach((V,J)=>{ie(V,.032-.003*J,d+.02+J*.07,b*3.5,.3,3.4),ps(V+12,.022,d+.05+J*.09,b*3.5,.4)}),ae(R,.24,d+.02),fs(d+.02,.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),Hx(Math.min(7,m),d);else if(h==="zuenden2")sn=1,fi(d),Pn(d),je=0,Ae=3,Dt=0,Qt=0,vn=d+.03,Vt=Math.max(Vt,.7),He=d+4*b,ae(O,.28,d+.02),Rr(.16,d+.02);else if(h==="bruch"){let V=S==="puls"?1:S==="trailer"?2:4,J=d+V*b,se=d+.015;if(sn=1,fi(d),Pn(d),Ae=5,ni=0,Dt=0,Qt=0,Rt=!0,vn=J,Vt=Math.max(Vt,.85),He=J+8*b,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),En=.6,Hr(.25),Mg(0,O,T+40,c?7:10).forEach((le,H)=>ie(le,H<2?.042:.03,se,b*Math.max(1.6,V*.95),.04,le<50?5:4)),Or(0,T+12,T+40).slice(0,c?4:7).forEach(le=>ps(le,.03,se,b*Math.max(1.5,V*.95),.04)),Rr(.5,se),ae(R,.36,se),O!==R&&ae(O,.24,se),is(.07,se,3.4),fs(d,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(H){let Le=d+H[1]*b;ie(H[0],H[3],Le,H[2]*b*.95,.04,4.6),ie(H[0]-12,H[3]*.6,Le,H[2]*b*.95,.05,4.6),ae(H[0]===60?36:41,.2+.06*H[1],Le),Rr(.12+.04*H[1],Le)});let le=d+3*b;at(1,le),ie(72,.09,le,b*.98,.04,4.4),ie(60,.05,le,b*.98,.05,4.6),[36,48,55,64].forEach(H=>ie(H,.04,le,b*.98,.05,5)),Or(1,55,79).forEach(H=>ps(H,.022,le,b*.98,.06));for(let H=0;H<4;H++)ae(36,.14+.07*H,le+H*z/2),Et(36+(H%2?12:0),.06+.012*H,le+H*z/2);is(.05,le+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(le=>ie(le,.06,se,b*1.9,.05,3));for(let le=0;le<4;le++)Rr(.1+.05*le,d+b+le*z/2),ae(R,.1+.05*le,d+b+le*z/2);is(.05,d+b,0,b*.97)}else if(S==="puls")Or(0,57,76).slice(0,2).forEach((le,H)=>Ra(le,.05,d+b/2+H*z/2,.7)),Rr(.14,d+b/2),is(.035,d+.1,0,b*.85);else{for(let le=0;le<18;le++)ae(R,.05+.016*le,d+b+le*z/3);ie(T+12,.05,d+b,b*3,.3,4),ie(T+19,.04,d+b,b*3,.3,4),is(.06,d+b,0,b*2.97)}}else if(h==="werk"){fi(d),Pn(d),ni=m+1,sn=1,Dt=0,Qt=0,Rt=!1,vn=d+2*b,He=0,io=d,En=.12,Hr(.45),Ce=-1,Pp=5,at(0,d);let V=d+.012;Mg(0,T,T+40,c?7:10).forEach(J=>ie(J,.03,V,b*2.6,.04,J<50?5:3.8)),Or(0,T+12,T+36).slice(0,c?3:5).forEach(J=>ps(J,.022,V,b*2.2,.04)),Rr(.42,V),ae(R,.36,V),O!==R&&ae(O,.2,V),is(.05,V,3),Or(0,76,92).slice(0,4).forEach((J,se)=>jt(un(J)/sn,[.08,.066,.056,.045][se],.015,4.5)),fs(d,.06)}}let ms=1,Vc=0,Ys=null,Ip=0,vh=null,xh=null,Lp=0,Dp=0,Eg=0,gs=0,so=0,Fo=-1,No=0,Kx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],wg=.585,$x=2,Tg=.5,_h=.65;function Up(h,m,d){let b=Kx[h],S=[];for(let T=m;T<=d;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function Jx(){let h=f.createBufferSource(),m=f.createBiquadFilter(),d=f.createBiquadFilter(),b=f.createGain();Ys=f.createGain(),Ys.gain.value=0,h.buffer=es,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(m),m.connect(d),d.connect(Ys);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Ys),b.gain.value=.3,Ys.connect(F),Ys.connect(b),b.connect($),h.start();let R=O=>{let V=f.createGain(),J=f.createBiquadFilter(),se=f.createGain();return V.gain.value=0,J.type="lowpass",J.frequency.value=420,J.Q.value=.4,J.connect(V),O.forEach((le,H)=>(c?[0]:[-6,6]).forEach(Le=>{let _t=f.createOscillator(),en=f.createGain();_t.type="sawtooth",_t.frequency.value=le,_t.detune.value=Le,en.gain.value=[.5,.42,.3][H]*(c?1.6:1),_t.connect(en),en.connect(J),_t.start()})),se.gain.value=.5,V.connect(se),se.connect(F),V.connect($),V.tp=J,V};vh=R([73.42,110,146.83]),xh=R([65.41,98,130.81])}function Qx(h,m,d){d>.03?Vc=0:Vc+=h;let b=Vc<.7||m<He?1:0;ms+=(b-ms)*(1-Math.exp(-h*(b>ms?14:2.2))),!b&&ms<.02&&(ms=0);let S=Fi;S<G.werk1[0]-.01?ni=0:S>G.werk2[1]+.012?ni=2:S>G.werk1[1]+.012?ni=S<G.werk2[0]-.01?1:Math.max(1,ni):ni=Math.min(1,ni);let T=0;if(gs=0,so=0,Ae===3?T=je>=6?.1*(je-5):0:Ae===4?T=.3+.7*Kn:Ae===5&&(ni===0?(so=x((S-wg)/(wp-wg),0,1),so>0&&(gs=1)):ni===1?S<=G.werk1[2]?gs=2:(gs=1,so=x((S-G.werk1[2])/(Tp-G.werk1[2]),0,1)):gs=2,gs===1&&(T=.8*so)),Eg=T,!Ys&&es&&Jx(),Ys){let O=Math.pow(T,1.4)*ms;Math.abs(O-Ip)>.006&&(Ip=O,Ys.gain.setTargetAtTime($x*O*(M>=3?.35:1),m,.1));let V=M>=3?0:1,J=Ae===4?Math.pow(x((Kn-.15)/.85,0,1),1.2)*ms*V:0,se=gs===1?Math.pow(so,1.3)*ms*V:0;Math.abs(J-Lp)>.006&&(Lp=J,vh.gain.setTargetAtTime(Tg*J,m,.09),vh.tp.frequency.setTargetAtTime(420+830*J,m,.09)),Math.abs(se-Dp)>.006&&(Dp=se,xh.gain.setTargetAtTime(Tg*.85*se,m,.09),xh.tp.frequency.setTargetAtTime(420+700*se,m,.09))}let R=gs===2?.5:.4+.6*ms;Math.abs(R-En)>.04&&(En=R,Hr(.8))}function jx(h,m,d){let b=z/2;vn<d-.5&&wa(d);let S=vn+Math.round((d+m-vn)/b)*b;for(;S<d+.004;)S+=b;S<$e+z&&(S=$e+z),$e=S,je=Math.max(je,Math.min(8,h+1));let T=Math.max(0,Dt+Math.round((S-vn)/z)),R=Ae===3?(T>>3)%4:Te>=0&&Te<4?Te:0,O=Up(R,55,86),V=O[Math.min(O.length-1,h)],J=Xt[R];return S-d>.07&&bg(d,S,.02+.003*h),ae(pr(J),.1+.01*h,S),Rr(.08+.012*h,S),ps(V,.05+.004*h,S,z*6,.03),ps(V-12,.024,S,z*6,.05),ie(V,.03+.003*h,S,z*3,.05,3),fs(S,.012+.002*h),S-d}function e_(h){let m=Dt%8,d=(Dt>>3)%4;m===0&&d===0&&Qt++;let b=h<He?1:ms;if(Ta!=="aus"&&Ae===5&&(b<=.08||xg(h,m,d))){Dt++;return}if(Ae===5&&gs){t_(h,m,b),Dt++;return}Fo=-1,No=0;let S=Kn,T=Ae===0||Ae===2||Ae===4&&S>.2,R=T?0:d,O=Xt[R],V=Vt,J=1-.7*pn;if(b<.03){Ae!==4&&(Ce=-1),Dt++;return}if(m===0&&R!==Te&&at(R,h),Ae===0)m===0&&ae(38,.04*b,h);else if(Ae===1)m===0&&(ae(O,(.07+.1*V)*b,h),ie(O+12,(.023+.016*Tn)*b,h,z*7,.3)),V>.12&&Et(O+(m%2?12:0),(.02+.035*V)*b,h);else if(Ae===2){let se=v(G.ring[0],G.zuend,Fi);m%2===0&&ae(m%4?45:38,(.06+.2*se)*b,h),Et(38+(m%2?12:0),(.03+.05*se)*b,h),m===0&&ie(57,(.04+.03*se)*b,h,z*7,.2)}else if(Ae===3)m===0?ae(O,(.16+.1*V)*b,h):m===4?ae(O,(.07+.06*V)*b,h):(je>=6&&m===6||je>=7&&m===3||je>=8&&(m===2||m===7))&&ae(O,(.045+.012*(je-5)+.04*V)*b,h),Et(O+(m%2?12:0),(.03+.04*V)*b,h),m===0&&je>=3&&ie(O+12,(.01+.002*je)*b,h,z*7.5,.3),m===0&&je>=[1,3,5,7][d]&&Dr(d,h,z*2,(.05+.03*V+.004*je)*b,je>=7);else if(Ae===4){let se=(.9+.7*S)*b;m===0||m===4||S>.15&&(m===3||m===6)?ae(O,((m===0?.2:.12)+.14*S)*se,h):S>.3&&ae(38,_h*(.05+.3*(S-.3))*se,h),S>.55&&ae(38,_h*(.04+.4*(S-.55))*se,h+z/2),Et(O+(m%2?12:0),(.045+.05*S)*se,h),S>.45&&Et(O+12+(m%2?0:7),(.012+.03*S)*se,h+z/2),M>=3&&(Rg(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Ca(50,(.03+.3*(S-.45))*b,h+z/2)),S>.3&&(ai((.008+.02*S)*b,h),ai((.005+.015*S)*b,h+z/2));let le=Math.min(3,Math.floor(S*4));if(le!==Ce||m===0&&h-Ue>z*3.5){let H=le!==Ce;Ce=le,Ue=h,ie([69,72,74,76][le],(.06+.04*S)*se,h,z*(H&&m?5:7.5),.1),ie([57,60,62,64][le],(.03+.025*S)*se,h,z*(H&&m?5:7.5),.1,4),le===3&&(ie(64,.05*se,h,z*7.5,.12),ie(57,.05*se,h,z*7.5,.12))}}else if(M>=3)s_(h,m,d,b);else{let se=(.25+.75*V)*J*b,le=[.4,0,0,.16,.28,0,.2,0][m],H=Qt===1&&Rt;le&&(pn<.6||m===0)&&ae(O,le*se,h),H&&m===0&&ae(O-12,.19*se,h),pn<.6&&Et(O+(m%2?12:0),(.03+.05*V)*J*b,h),m===0&&(Qt%2===1&&pn<.5?Dr(d,h,z*2,(.05+.05*V)*J*b,!0,H):ie(O+24,(.035+.02*V)*J*b,h,z*7.5,.25)),Qt%2===0&&(m===2||m===5)&&pn<.6&&jt(Je[4+Dt*3%6],.03*se,Math.max(0,h-f.currentTime),2)}Ae!==4&&(Ce=-1),Dt++}function t_(h,m,d){let b=Dt>>3,S=Vt;if(gs===1){if(No=0,d<.03)return;let le=so;d*=.85+.75*le,Fo<0&&(Pn(h),at(3,h)),m%4===0?ae(36,((m===0?.15:.09)+.13*le)*d,h):(m%2===0?le>.15:le>.4)&&ae(36,_h*(.035+.15*le)*d,h),le>.55&&ae(36,_h*(.035+.4*(le-.55))*d,h+z/2),Et(36+(m%2?12:0),(.035+.05*le)*d,h),le>.35&&Et(48+(m%2?0:7),(.012+.03*le)*d,h+z/2),M>=3&&(Rg(le>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(le,1.2))*d,h),M===5&&le>.45&&Ca(50,(.03+.25*(le-.45))*d,h+z/2));let H=ni?[67,69,70,72]:[62,64,65,67],Le=Math.min(3,Math.floor(le*4));if(Le!==Fo||m===0&&h-Ue>z*3.5){let _t=Le!==Fo,en=z*(_t&&m?5:7.5);Fo=Le,Ue=h,ie(H[Le],(.05+.035*le)*d,h,en,.1),ie(H[Le]-12,(.03+.02*le)*d,h,en,.1,4),ie(48,(.03+.02*le)*d,h,en,.15,4)}return}Fo=-1,m===0&&(ms<.5&&h>=He?No++:No=0);let T=Math.max(d,1-v(8,16,No)),R=v(0,8*z,h-io),O=1.35*(.7+.3*S)*(1-.6*pn)*(.45+.55*R)*T;if(O<.02)return;let V=[2,3,0,1][b%4],J=Xt[V],se=(b>>2)%4;if(m===0&&(V!==Te&&at(V,h),ie(J+12,.02*O,h,z*7.6,.4,3.2),ie(J+19,.011*O,h,z*7.6,.5,3),b%2===0&&ae(pr(J),.045*O,h)),se%2===0){let le=Rp[(b+se)%4][m];if(le>=0){let H=Up(V,74,92);jt(un(H[le%H.length])/sn,.05*O,Math.max(0,h-f.currentTime),2.6,rt)}}else m===0&&(se===1?Aa:Rl)[b%4].forEach(le=>jt(un(le[0]+12)/sn,.055*O,Math.max(0,h+le[1]*z*2-f.currentTime),3,rt))}function n_(h,m,d){if((h==="bruch"||h==="werk")&&(Ys&&([Ys,vh,xh].forEach(R=>{R.gain.cancelScheduledValues(d),R.gain.setTargetAtTime(0,d,.025)}),Ip=Lp=Dp=0),Fo=-1,Vc=0),h==="muendung")return je=Math.max(je,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let R=z*2,O=d+2*R,V=d+.015,J=M===4;if(fi(d),Pn(d),Ae=5,Dt=0,Qt=0,Rt=!0,vn=O,Vt=Math.max(Vt,.8),He=O+8*R,Ce=-1,Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(J?2:0,d),(J?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((se,le)=>ie(se,.052-.003*le,V,R*1.3,.03,3.6)),ae(J?41:38,.34,V),Rr(.4,V),is(.05,V,3),M===3)[62,64,65,67,69,70,72,74].forEach((se,le)=>Et(se,.045+.006*le,d+R+le*z/4)),ae(45,.2,d+1.5*R),ae(45,.25,d+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(se=>{ie(se[0],.06,d+se[1]*R,z*.9,.03,3.4),Ca(48,.12+.05*se[1],d+se[1]*R)});else for(let se=0;se<8;se++)Ca(se<4?43:50,.07+.025*se,d+R+se*z/4);return ws(.03,d+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=z*2,S=d+.012,T=m?.95:.87;return fi(d),Pn(d),ni=m+1,gs=2,Dt=0,Qt=0,Rt=!1,vn=d+2*b,Vt=Math.max(Vt,.6),He=d+6*b,io=d,No=0,at(2,d),En=.5,Hr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ie(R[0],R[1]*T,S,b*(M>=3?1.5:2.6),.04,R[2])),ae(41,.4*T,S),M<3&&ae(29,.22*T,S),Rr(.4*T,S),M>=3&&is(.04*T,S,2.6),[77,81,84,89].forEach((R,O)=>jt(un(R)/sn,[.085,.07,.06,.045][O]*T,.015,4.5)),fs(d,.055),!0}function Ca(h,m,d){if(!qe||me||!(m>0))return;m*=1.4;let b=Nn(d),S=un(h),T=f.createOscillator(),R=f.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let O=f.createGain();O.gain.value=.35,T.connect(R),R.connect(F),R.connect(O),O.connect($),T.start(b),T.stop(b+.45);let V=f.createBufferSource(),J=f.createBiquadFilter(),se=f.createGain();V.buffer=jr,J.type="bandpass",J.frequency.value=Math.min(1400,S*4),J.Q.value=.8,se.gain.setValueAtTime(m*.8,b),se.gain.exponentialRampToValueAtTime(1e-4,b+.12),V.connect(J),J.connect(se),se.connect(F),se.connect(O),V.start(b),Tr(R,b,b+.45),Tr(se,b,b+.15)}function Cl(h,m,d){if(!qe||me||!(m>0))return;m*=3;let b=Nn(d),S=un(h),T=f.createGain(),R=f.createBiquadFilter(),O=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,O.type="highpass",O.frequency.value=140,R.connect(O),O.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(se){let le=f.createOscillator(),H=f.createGain();le.type="sawtooth",le.frequency.value=se[0],le.detune.value=se[2],H.gain.value=se[1],le.connect(H),H.connect(R),le.start(b),le.stop(b+.22)});let V=f.createGain();V.gain.value=.6,T.connect(V),V.connect(F);let J=f.createGain();J.gain.value=.5,T.connect(J),J.connect($),Tr(T,b,b+.22)}function Ag(h,m,d){h.forEach((b,S)=>ie(b,m*(1-.08*S),d,z*.9,.02,3.4))}function Rg(h,m,d){m>.002&&h.forEach(b=>{Cl(b,m,d),Cl(b,m*.85,d+z/2)})}let i_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],r_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function s_(h,m,d,b){let S=Vt,T=1.25*(1-.7*pn),R=1.4*(.4+.6*S)*T*b,O=Qt===1&&Rt,V=O?1.2:1;if(R<.02)return;let J=M===4?[2,3,0,1][d]:d,se=Xt[J],le=pr(se),H=Up(J,se+12,se+26);if(m===0&&J!==Te&&at(J,h),M===3){let Le=[se+12,se+12,se+24,se+12,se+19,se+12,se+24,se+19];pn<.7&&(Cl(Le[2*m%8],(.03+.03*S)*T*b*(m%4===0?1.3:1),h),Cl(Le[(2*m+1)%8],(.022+.024*S)*T*b,h+z/2)),(m===0||m===3||m===6)&&Ca(m===0?le+7:le+12,(m===0?.2:.13)*R*V,h),m===0?ae(le,.28*R*V,h):m===4&&ae(le,.12*R,h),Qt%2===1&&pn<.5?m===0&&Dr(d,h,z*2,(.05+.045*S)*T*b*V,!0):((m===0||m===3)&&pn<.6&&Ag(H.slice(0,3),(.04+.03*S)*R,h),m===0&&ie(se+24,(.03+.02*S)*T*b,h,z*7.5,.25)),d===3&&m===4&&pn<.6&&is(.012+.02*S,h,0,z*3.9)}else if(M===4){if(pn<.7&&(Et(se+12+(m%2?12:0),(.028+.03*S)*T*b,h),Cl(se+24+(m%2?7:0),(.014+.022*S)*T*b,h+z/2)),m===0?ae(le,.26*R*V,h):m===4?ae(le,.14*R,h):(m===2||m===6)&&Ca(43,.07*R,h),d%2===1&&m>=6&&pn<.6&&(Ca(m===6?43:47,.12*R,h),Ca(m===6?45:50,.14*R,h+z/2)),m===0&&d===0&&is((O?.035:.02)*R,h,2.4),m===0){let Le=Qt%2?Aa:Rl,_t=(.05+.04*S)*T*b*V;Le[d].forEach(en=>{let In=h+en[1]*z*2,mr=en[2]*z*2*.95;ie(en[0],_t,In,mr,.05,3.4),ie(en[0]+12,_t*.3,In,mr,.07,2.6),Qt%2&&jt(un(en[0]+12)/sn,_t*.4,Math.max(0,In-f.currentTime),2,rt)}),ie(se+19,(.016+.01*S)*T*b,h,z*7.5,.3,3)}}else{let Le=i_[d];[Le[2*m],Le[2*m+1]].forEach((_t,en)=>{let In=r_[_t];In&&(pn<.6||_t==="X")&&Ca(In[0],In[1]*R*V,h+en*z/2)}),m===0&&ae(le,.2*R*V,h),pn<.7&&(Et(se+12+(m%2?7:0),(.03+.03*S)*T*b,h),Cl(se+24,(.014+.02*S)*T*b,h+z/2)),Qt%2===1&&pn<.5?m===0&&Dr(d,h,z*2,(.05+.04*S)*T*b*V,!0):pn<.6&&d%2===0&&m<2&&Ag([se+(m?31:24),se+(m?24:19)],(.05+.03*S)*R,h),m===0&&d===0&&Qt%2===1&&is(.025*R,h,2.4)}}function a_(h,m,d){if(h==="station-wirbel"){Mp=+m||0;return}if(h==="station"){l==="s"&&(Ex(m,d),w&&m!=="aus"&&(gs=0));return}if(_e){Yx(h,m,d);return}if(Bt){Ox(h,m,d);return}if(ut){Bx(h,m,d);return}if(Mt){Ux(h,m,d);return}if(l==="t"){Cx(h,m,d);return}if(l==="u"){Ix(h,m,d);return}if(!(w&&n_(h,m,d))){if(h==="ring"?(ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),ae(45,.22)):h==="muendung"&&(je=Math.max(je,Math.min(8,m+1))),h==="werk"&&l==="r"&&(ae(38,.45),ae(26,.25),m===0?(at(3),[48,55,64].forEach(b=>ie(b,.06,0,3,.1))):(at(0),[50,57,62].forEach(b=>ie(b,.06,0,3,.1))),hn=Te,Pi=1,wr=d),l==="r"){if(h==="zuenden2")je=0,at(0),ae(38,.45),ae(26,.28),Dr(0,d+.06,.3,.085,!0),wr=d;else if(h==="muendung"){let b=m%4;at(b),ae(Xt[b],m>=4?.3:.16),Dr(b,d+.03,.27,m>=4?.08:.06,m>=4),wr=d,Pi=0}else if(h==="bruch"){Ae=5,Pi=0,hn=0,Vn=0;let b=.7,S=4*b,T=d+.3;mi=T+4*S+2.5;for(let O=0;O<4;O++){let V=T+O*S;at(O,V),Dr(O,V,b,.1,!0),ae(Xt[O],.42,V),ae(Xt[O],.2,V+2*b),ae(Xt[O],.14,V+3.5*b);for(let J=0;J<8;J++)Et(Xt[O]+(J%2?12:0),.05,V+J*b/2)}let R=T+4*S;at(0,R),ie(74,.11,R,3.2),ie(62,.08,R,3.2),ae(38,.5,R),ae(26,.3,R),jt(un(86),.06,R-f.currentTime,4)}}else if(h==="zuenden2")fi(d),je=0,Ae=3,Dt=0,vn=d+.03,ae(26,.28),Dr(0,d+.04,z*2,.08,!0);else if(h==="muendung"){let b=Math.max(d,vn);for(;b-z>d+.01;)b-=z;b-$e>z*.9&&($e=b,ae(Xt[Te],.14,b),Et(Xt[Te]+12,.07,b))}else if(h==="bruch"){let b=z*2,S=d+2*b;fi(d),Ae=5,Dt=0,Qt=0,Rt=!0,vn=S,Vt=Math.max(Vt,.8),He=S+8*b,Ce=-1,Pn(d),Ai=0,Ve||F.gain.setTargetAtTime(dr(),d,.015),at(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),ae(38,.15,d+b),Et(38,.07,d+b),ae(45,.2,d+1.5*b),Et(45,.08,d+1.5*b),ae(45,.25,d+1.75*b),Et(50,.09,d+1.75*b),ws(.035,d+.9*b,1.05*b)}else if(h==="werk"){let b=z*2,S=Xt[Te]||38,T=0;for(let R=vn-z;R>d+.012;R-=z)T++;fi(d),Pn(d);for(let R=1;R<=T;R++)(Dt-R)%32===0&&Qt--;Dt=Math.max(0,Dt-T),vn=d+.012,Hi=vn,Rt=!1,Vt=Math.max(Vt,.6),He=d+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>ie(R[0],R[1],d+.012,b*2.1,.04,R[2])),ae(S,.4,d+.012),ae(S-12,.2,d+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,O)=>jt(un(R[0]),R[1],.015+O*.012,4.2));{let R=f.createBufferSource(),O=f.createBiquadFilter(),V=f.createGain();R.buffer=sr(1.3,1.8),O.type="highpass",O.frequency.value=2600,O.Q.value=.5,V.gain.setValueAtTime(1e-4,d),V.gain.exponentialRampToValueAtTime(.055,d+.03),V.gain.exponentialRampToValueAtTime(1e-4,d+1.2),R.connect(O),O.connect(V),V.connect(F),V.connect($),R.start(d)}}}}function Hr(h){if(!f)return;let m=f.currentTime,d=M>=3?1-.5*x(tt/.5,0,1):1,b=[.17*d,.13*d,.1*tt,.085*tt,.07*tt];ne.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*En*bp,m,h||1.4)}),K.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(tt,1.4),m,1)}function Cg(){if(me||!f&&!la())return!1;if(f.state==="suspended"&&f.resume(),!qe){qe=!0,F.gain.setTargetAtTime(dr(),f.currentTime,.9),Hr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return us&&!Lr&&(Lr=setInterval(function(){qe&&!me&&!Ve&&!document.hidden&&f.state==="running"&&ar>=0&&wa(f.currentTime)},90)),!0}return{start:Cg,laeuft:()=>qe&&!me,aus:()=>me,voraus:()=>f&&us?+(vn-f.currentTime).toFixed(3):null,schalte(){me=!me;try{sessionStorage.setItem("lw-ton",me?"aus":"an")}catch{}return me?(f&&F.gain.setTargetAtTime(0,f.currentTime,.15),qe=!1):Cg(),!me},takt(h,m,d,b,S){if(!qe||me)return;let T=f.currentTime;Math.abs((S||0)-it)>.02&&(it=S||0,Ve||F.gain.setTargetAtTime(dr(),T,2.2));let R=(ut?.55:Bt||_e?.62:1)*(b?(.35+.65*v(xe+.005,.62,m))*(1-.72*v(.84,.97,m))*((Mt||Bt||_e)&&ni?.5:1):Mt&&m>=G.ring[0]?.2+.12*v(G.linie,xe,m):0);Math.abs(R-tt)>.02&&(tt=R,Hr());let O=Math.min(1,Math.abs(d)*9);Se.gain.setTargetAtTime(O*.16,T,.12),pe.frequency.setTargetAtTime(350+O*1500,T,.2),Er&&yx(h,m,d,b,T,O);{let V=m>=G.eng[0]&&m<G.zuend?Math.floor((m-G.eng[0])/(G.zuend-G.eng[0])*6):-1;V>Qi&&V>=0&&d>0&&(jt(wn[V],.03+.006*V,0,1.3),Er&&ae(V%2?Sn+7:Sn,.1+.035*V)),Qi=V}if(xt+=h,!Er&&xt>13&&(xt=0,Te=(Te+1)%zn.length,ne.forEach((V,J)=>V.os.forEach(se=>se.frequency.setTargetAtTime(zn[Te][J],T,1.3)))),Fn-=h*(1+O*2)*(w?.35+.65*ms:1),Fn<=0){Fn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*it);let V=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Mt||Bt||_e)&&m>=G.ring[0])&&!(w&&gs===2)&&jt(Je[V]*(Te===1&&!Er?.943874:1),(b?.05:.035)*(1-.5*it)*(w?.6+.4*ms:1),0,3)}},ereignis(h,m){if(!qe||me)return;let d=f.currentTime;if(Er&&a_(h,m,d),h==="bruch"){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,d),b.frequency.exponentialRampToValueAtTime(30,d+1.5);let T=Mt||_e?.36:us?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,d),S.gain.exponentialRampToValueAtTime(1e-4,d+2),b.connect(S),S.connect(F),b.start(d),b.stop(d+2.1);let R=f.createBufferSource(),O=f.createBiquadFilter(),V=f.createGain();R.buffer=sr(1.6,1.5),O.type="lowpass",O.frequency.setValueAtTime(8e3,d),O.frequency.exponentialRampToValueAtTime(160,d+1.4),V.gain.value=.4*T,R.connect(O),O.connect(V),V.connect(F),V.connect($),R.start(d),(It==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:It==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((J,se)=>jt(J,(Mt?.07:.11)*(T<1?.7:1),.03+se*.07,4.5)),tt=.5,Hr()}else if(h==="werk"&&!us){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,d),b.frequency.exponentialRampToValueAtTime(41,d+1.2),S.gain.setValueAtTime(.55,d),S.gain.exponentialRampToValueAtTime(1e-4,d+1.6),b.connect(S),S.connect(F),b.start(d),b.stop(d+1.7);let T=f.createBufferSource(),R=f.createBiquadFilter(),O=f.createGain();T.buffer=sr(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,d),R.frequency.exponentialRampToValueAtTime(5200,d+.5),O.gain.value=.16,T.connect(R),R.connect(O),O.connect(F),O.connect($),T.start(d),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,J)=>jt(V,.1-J*.012,.04+J*.09,4.2))}else if(h==="ring"){It==="w"?(jt(1318.51,.075,0,3.6),jt(2637.02,.03,.02,3),jt(1760,.035,.09,3.2)):(jt(1174.66,.075,0,3.6),jt(2349.32,.04,.02,3),jt(1760,.035,.09,3.2));let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=sr(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.04,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1),b.connect(S),S.connect(T),T.connect(F),T.connect($),b.start(d)}else if(h==="enger")jt(It==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),S=f.createOscillator(),T=f.createGain();b.type="sine",S.type="sine",b.frequency.value=It==="v"?98:It==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=f.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.4,d+.02),T.gain.exponentialRampToValueAtTime(1e-4,d+1.4),b.connect(T),T.connect(F),T.connect($),b.start(d),S.start(d),b.stop(d+1.5),S.stop(d+1.5);let O=f.createBufferSource(),V=f.createBiquadFilter(),J=f.createGain();O.buffer=sr(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,J.gain.value=.13,O.connect(V),V.connect(J),J.connect(F),J.connect($),O.start(d),(It==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((se,le)=>jt(se[0],se[1],.02+le*.045,4.2))}else if(h==="muendung"&&!ut&&!Bt&&!_e&&!w){let b=Je[2+m%8];jt(b,.05,0,3.4),jt(b*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.07,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1.6),S.connect(T),T.connect(F),S.start(d),S.stop(d+1.7)}else if(h==="zuenden")jt(1174.66,.11,0,3.6),jt(2349.32,.035,.015,2.2),jt(1760,.045,.11,3.2);else if(h==="welle")jt(Je[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")jt(Je[4+m%9],.016,0,.8);else if(h==="funke")jt(1174.66,.09,0,3),jt(1760,.06,.12,3.4);else if(h==="feld")jt(1174.66,.045,0,2.6),jt(1760,.03,.12,2.8);else if(h==="bahn")jt(Je[2+m%7],.04,0,2.2);else if(h==="idee")Tn=x(m,0,1);else if(h==="wunsch"){let b=yi[Math.min(yi.length-1,Math.floor(Tn*yi.length))];cn(b,.13),jt(b*1.5,.04,.07,2.2)}},ducke(h){Ve=h,f&&qe&&F.gain.setTargetAtTime(dr(),f.currentTime,h?us?.7:.25:.8)},pegel(){if(!ue)return 0;let h=new Float32Array(ue.fftSize);ue.getFloatTimeDomainData(h);let m=0;for(let d=0;d<h.length;d++)m+=h[d]*h[d];return Math.sqrt(m/h.length)},muendung(h,m){return w&&qe&&!me&&f?jx(h,m,f.currentTime):null},s2(){return w?{wach:+ms.toFixed(2),mod:gs,bau:+so.toFixed(2),spann:+Eg.toFixed(2),zu:je,teil:Ae,nachWerk:ni,steh:+Vc.toFixed(1),ruhTakte:No,st:Ta,stAn:+Mp.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},messer(){return ue},leiser(){return it},stille(h){Math.abs(h-Es)<.01||(Es=h,f&&qe&&!Ve&&F.gain.setTargetAtTime(dr(),f.currentTime,.6))},stilleWert(){return Es}}})(s);function Gs(l){let M=l.length,w=[];for(let f=0;f<M;f++){let F=l[Math.max(0,f-1)],K=l[Math.min(M-1,f+1)],$=(K[1]-F[1])/(K[0]-F[0]);if(f>0&&f<M-1){let ue=(l[f][1]-F[1])/(l[f][0]-F[0]),ne=(K[1]-l[f][1])/(K[0]-l[f][0]);$=ue*ne<=0?0:Math.sign(ue)*Math.min(Math.abs($),3*Math.abs(ue),3*Math.abs(ne))}w.push($)}return function(f){let F=0;for(;F<M-2&&f>l[F+1][0];)F++;let K=l[F],$=l[F+1],ue=$[0]-K[0],ne=x((f-K[0])/ue,0,1),Se=ne*ne,pe=Se*ne;return(2*pe-3*Se+1)*K[1]+(pe-2*Se+ne)*ue*w[F]+(-2*pe+3*Se)*$[1]+(pe-Se)*ue*w[F+1]}}let Fv=1.35,hm=.25,Ud=[5,5],Fd=null,Mc=null,fm=null,dm=null,pm=null,mm=null,gm=null,vm=null,xm=null,vl=45,Nv=112;function Bv(){let l=Ze.aspect,M=Math.tan(vl*Math.PI/360),w=l<.8;Ud=Nt.map(tt=>Math.max(tt.b/((w?.94:.7)*2*M*l),tt.h/(.62*2*M)));let[f,F]=Nt,K=Ud,$=Oe,ue=_n,ne=G,Se=w?1.25:1;Mc=Gs([[0,Lt],[ne.auftakt,Lt+.1],[ne.ideen[0],kt],[.106,kt+(bt-kt)*.205],[.13,kt+(bt-kt)*.494],[.152,kt+(bt-kt)*.759],[ne.ideen[1],bt],[ne.zuend,k],[ne.schuss,k+C],[ne.loesungen,k+C+.55],[ne.linie,Ne(Y-1)+.35],[.32,-2.3],[.347,-1.15],[ne.eintritt,dt-.05],[ne.bruch,0],[.378,3.4],[.392,5.2],[ne.faecher,7.6],[ne.lenken[0],Gt],[ne.lenken[1],nt],[ne.bahnen,nt+2.2],[.62,f.oben_s-2.8],[ne.werk1[0],f.oben_s],[ne.werk1[1],f.unten_s+.4],[ne.werk1[2],f.unten_s+1.3],[ne.andere,f.unten_s+4.8],[.762,F.oben_s-3.85],[ne.werk2[0],F.oben_s],[ne.werk2[1],F.unten_s+.4],[ne.werk2[2],F.unten_s+1.3],[.875,F.unten_s+5],[.915,ue-2.5],[ne.schluss,ue],[.945,ue+1.5],[1,ue+3]]);let pe=w?.74:1,me=[[0,.05,4.4],[ne.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[ne.ideen[1],.03,6.4],[.1815,-.02,5.95],[ne.zuend,-.06,5],[ne.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(tt=>[tt[0],Mc(tt[0])-tt[1]*2*tt[2]*pe*M,tt[2]*pe]),qe=tt=>[tt,Mc(tt)-Fv];Fd=Gs(me.map(tt=>[tt[0],tt[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],qe(.408),qe(ne.faecher),qe(ne.lenken[0]),qe(ne.lenken[1]),qe(ne.bahnen),qe(.62),[.638,f.s-2.9],[ne.werk1[1],f.s-.12],[ne.werk1[2],f.s+.45],qe(ne.andere),qe(.762),[.779,F.s-3],[ne.werk2[1],F.s-.12],[ne.werk2[2],F.s+.45],qe(.875),[.915,ue-3.2],[.935,ue-.1],[1,ue]]));let Ve=w?(6*Ln+1.6)/(2*M*l):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),it=6.2;Nv=w?0:112,fm=Gs(me.map(tt=>[tt[1],tt[2]]).concat([[-3.3,6.3*pe],[-1.6,(w?5.3:6)*Se],[-.4,(w?5.35:5.45)*Se],[1.5,5.6*Se],[4.2,Ve*.94],[6.5,Ve],[f.s-6.2,Ve],[f.s-1.6,K[0]],[f.s+.8,K[0]],[f.s+5.5,Ve],[F.s-6.5,Ve],[F.s-1.6,K[1]],[F.s+.8,K[1]]].concat(ht?[[F.s+5.5,Ve],[$-14,Ve]]:[]).concat([[$-2,it],[$,it]]))),dm=Gs([[Lt-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[$,0]]),pm=Gs([[Lt-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[F.s-5.5,.5],[F.s-1.2,0],[F.s+.8,0],[F.s+4.5,.5],[$-6,.5],[$-1,0],[$,0]]),mm=Gs([[Lt-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[F.s-5.5,1.5],[F.s-1.2,0],[F.s+.8,0],[F.s+4.5,1.5],[$-6,1.5],[$-1,0],[$,0]]),ch=mg(),gm=Gs([[Lt-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,ft],[$,ft]]),vm=Gs([[Lt-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,ft],[$,ft]]),xm=Gs([[Lt-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[F.s-4,.42],[F.s-1.2,.24],[F.s+.8,.24],[F.s+5,.42],[$-3,.4],[$-.5,.17],[$,.17]]),hm=.04*2*4.5*pe*M*l,We.uRadK.value=w?.85:1,Mr(w),Jv()}let zr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),w=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=F=>M?At+F*Zt:Be(F);return{el:l,von:f(+w[0]),bis:f(+w[1]),vonP:+w[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(F=>({el:F,ab:f(+F.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),_m=zr.find(l=>l.ort==="anfrage"),Wu=_m?_m.vonP:.935;function ym(l){let M=zr.length?zr[0].ort:"";return zr.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}c&&zr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Mm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),qu=e.querySelector(".lw-weg"),xl=0;function bm(){return xl||(xl=Math.max(1,(qu?qu.offsetHeight:i.scrollHeight)-innerHeight)),xl}window.addEventListener("resize",function(){xl=0}),window.addEventListener("load",function(){xl=0});let bc=1,zv=0;function kv(){if(bc>zr.length||zv++%3)return;let l=bc>1?zr[bc-1]:null,M=zr[bc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),bc++}let Sm=-9,Em=-9,wm=0;function Ov(l,M){let w=innerHeight;Math.abs(l-Sm)<1e-6&&Math.abs(M-Em)<.004&&w===wm||(Sm=l,Em=M,wm=w,zr.forEach((f,F)=>{let K=f.dv||(f.dv=1/Gd(ke(f.von))),$=f.db||(f.db=1/Gd(ke(f.bis))),ue=f.von<=0?1:v(f.von-.004*K,f.von+.012*K,l),ne=f.bis>=Cn-1e-6?1:1-v(f.bis-.012*$,f.bis+.004*$,l),Se=Math.min(ue,ne);if(Se<=0&&f.sicht===0&&!(f.bleibt&&l>f.bis&&l<f.bis+.06))return;let pe=Se;if(f.bleibt){let qe=1-v(f.bis+.03*$,f.bis+.044*$,l),Ve=Math.min(ue,qe);pe=Math.max(Se,Ve);let it=pe>.001?Se/pe:0;f.el.style.setProperty("--lw-rest",it.toFixed(3)),f.el.style.setProperty("--lw-glanz",x((Ve-Se)*1.4,0,1).toFixed(3))}if(f.sicht=pe,f.el.style.opacity=pe.toFixed(3),c){let qe=pe>.001;qe!==f.daV&&(f.daV=qe,f.el.style.visibility=qe?"":"hidden")}let me=F===0?-v(0,G.auftakt*1.12,l)*.12*w:(ne-ue)*.07*w+((f.von+f.bis)/2-l)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+me.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",Se>.6),f.spaet.forEach(qe=>{qe.el.style.opacity=(v(qe.ab,qe.ab+.014/Gd(ke(qe.ab)),l)*(f.bleibt&&pe>.001?Se/pe:1)).toFixed(3)})}),Mm.forEach(f=>{let F=gt(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(l-F)<.06?"true":"false")}))}function Xu(l,M){window.scrollTo({top:Fm(l)*bm(),behavior:M?"auto":"smooth"})}zr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Xu(M===0?0:(l.von+l.bis)/2,!0)})}),Mm.forEach(l=>{l.addEventListener("click",function(){Xu(gt(l.getAttribute("data-lw-sprung")))})});let Tm=document.querySelector("#menue [data-kontakt]");Tm&&Tm.addEventListener("click",function(l){l.preventDefault(),Xu(Cn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=ym(Math.max(0,kr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Sc=e.querySelector(".lw-weiter"),Nd=Sc?Sc.querySelector("span"):null,Am=performance.now(),Bd=!1,zd=0,YS=e.querySelector(".lw-start"),na=null;function _a(){let l=Mn.laeuft();i.classList.toggle("lw-ton-an",l),na&&(na.setAttribute("aria-pressed",l?"true":"false"),na.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),na.title=l?"Musik aus":"Musik an")}function Zu(){i.classList.add("lw-gewaehlt"),zd=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(na=document.createElement("button"),na.type="button",na.className="rund lw-ton",na.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(na,l.firstChild),na.addEventListener("click",function(){Mn.laeuft()||Mn.aus()?Mn.schalte():Mn.start(),_a(),Zu()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){Mn.aus()?Mn.schalte():Mn.start(),_a(),Zu(),Mn.ereignis("funke"),We.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){Mn.aus()||Mn.schalte(),_a(),Zu()});let f="";try{f=sessionStorage.getItem("lw-ton")||""}catch{}if(f&&i.classList.add("lw-gewaehlt"),f==="an"){Mn.start();let $=function(){Mn.start(),_a(),window.removeEventListener("pointerdown",$,!0),window.removeEventListener("keydown",$,!0)};window.addEventListener("pointerdown",$,!0),window.addEventListener("keydown",$,!0)}let F=["pointerdown","pointerup","touchend","keydown","click"],K=function(){if(Mn.aus())return;let $=Mn.laeuft();Mn.start(),_a(),!$&&Mn.laeuft()&&Zu(),Mn.zustand()==="running"&&F.forEach(ue=>window.removeEventListener(ue,K,!0))};F.forEach($=>window.addEventListener($,K,!0)),_a()})();let kd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),hr=e.querySelector(".lw-live"),Od=hr?hr.querySelector("iframe"):null,Hv=hr?hr.querySelector("[data-lw-live-name]"):null,Vv=hr?hr.querySelector("[data-lw-live-neu]"):null,bs=!1;function Rm(l){let M=Nt[l],w=kd[l];if(!hr||bs)return;let f=w.getBoundingClientRect();hr.style.setProperty("--x",f.left+"px"),hr.style.setProperty("--y",f.top+"px"),hr.style.setProperty("--w",f.width+"px"),hr.style.setProperty("--h",f.height+"px"),Hv.textContent=M.name,Vv.href=M.url.split("?")[0],Od.title="Website "+M.name,Od.src=M.url,hr.hidden=!1,hr.offsetWidth,hr.classList.add("lw-auf"),i.classList.add("lw-fest"),bs=!0,Mn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let F=hr.querySelector("[data-lw-live-zu]");F&&F.focus()}function Yu(l){if(bs){if(bs=!1,hr.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Mn.ducke(!1),setTimeout(function(){bs||(hr.hidden=!0,Od.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}hp.getDelta(),zd=performance.now()+7e3}}if(kd.forEach((l,M)=>{l.addEventListener("click",function(){Mn.start(),_a(),Rm(M)})}),hr){let l=hr.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Yu(!1)})}window.addEventListener("popstate",function(){Yu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&bs&&Yu(!1)});let Ya=e.querySelector("form"),_l=0,Gv=0;function Wv(){if(!Ya)return;let l=w=>{let f=Ya.querySelector('[name="'+w+'"]');return f&&f.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>_l&&Mn.ereignis("feld"),_l=M,Ya.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ya&&(Ya.addEventListener("input",function(){We.uPuls.value=Math.min(1,We.uPuls.value+.5),Mn.ereignis("tipp",Gv++),Wv()}),Ya.addEventListener("focusin",function(){We.uPuls.value=Math.max(We.uPuls.value,.6),Mn.start(),_a()}));let Hd=!1,Ka=0,kr=0,Ku=0,Ec=0,Qn=-1,wc=0,er=0,$a=0,Ja=0,ia=0,ya=0,Qa=!1,Ls=null,Cm=0,Po=0,ja=0,Tc=0;window.addEventListener("wheel",function(l){!bs&&l.deltaX&&(ja=x(ja+l.deltaX*.0018,-1,1)),!bs&&Qn>.985&&l.deltaY&&(ra=x(ra+l.deltaY*.0011,0,1))},{passive:!0});let ra=0,$u=null;window.addEventListener("touchstart",function(l){$u=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if($u===null||!l.touches[0]||Qn<.985)return;let M=l.touches[0].clientY;ra=x(ra+($u-M)*.0025,0,1),$u=M},{passive:!0}),document.addEventListener("keydown",function(l){Qn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?ra=x(ra+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(ra=x(ra-.15,0,1)))}),document.addEventListener("keydown",function(l){bs||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?ja=x(ja-.55,-1,1):l.key==="ArrowRight"&&(ja=x(ja+.55,-1,1)))});let Pm=1960,Im=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],qv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Lm=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let f=l[w],F=l[w+1];return f[1]+(F[1]-f[1])*v(f[0],F[0],M)},Ju=et?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Vd=Lm((l=>{if(!Ju)return l;let M=l.findIndex(w=>w[0]>=Ju[0][0]);return l.slice(0,M).concat(Ju,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(c?qv:Im)),Ws={r:Pm/1400},Ma=4e3,sa=new Float64Array(Ma+1);{let l=1/Ma,M=F=>{let K=0,$=F(0);for(let ue=1;ue<=Ma;ue++){let ne=F(ue*l);K+=($+ne)*l/2,$=ne}return K};Ws.f=1+(Ws.r-1)/M(Lm(Im));let w=0,f=Vd(0);for(let F=1;F<=Ma;F++){let K=Vd(F*l);w+=(f+K)*l/2,f=K,sa[F]=w}if(c||Ju||Zt){Ws.r=1+(Ws.f-1)*w;let F=(Ws.r+Zt)*1400-Pm;if(qu&&F>.5){let K=document.createElement("div");K.style.height=F.toFixed(1)+"vh",qu.appendChild(K),xl=0}}for(let F=0;F<=Ma;F++)sa[F]=F*l+(Ws.f-1)*sa[F]}function Gd(l){return 1+(Ws.f-1)*Vd(l)}function Dm(l){let M=x(l,0,1)*Ma,w=Math.min(Ma-1,Math.floor(M));return sa[w]+(sa[w+1]-sa[w])*(M-w)}function Um(l){l=x(l,0,Ws.r);let M=0,w=Ma;for(;w-M>1;){let f=M+w>>1;sa[f]<=l?M=f:w=f}return x((M+(l-sa[M])/Math.max(1e-12,sa[w]-sa[M]))/Ma,0,1)}function Fm(l){return l=x(l,0,Cn),x((Dm(ke(l))+(l>At?Math.min(l-At,Zt):0))/(Ws.r+Zt),0,1)}function Xv(l){let M=x(l,0,1)*(Ws.r+Zt),w=Dm(At);return M<=w?Um(M):M<=w+Zt?At+(M-w):Um(M-Zt)+Zt}function Nm(l){return Fm(Be(l))}function Qu(){Ka=Ls!==null?Ls:Xv(x((window.scrollY||i.scrollTop)/bm(),0,1)),Ec=ke(Ka)}window.addEventListener("scroll",function(){Qu(),Am=performance.now(),(window.scrollY||0)>30&&(Bd=!0,Ec>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let ba=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(Cm+=Math.hypot(M-$a,w-Ja),$a=M,Ja=w,Qa=!0,Hd=l.pointerType==="mouse",ba&&l.pointerType==="mouse"){ba.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",ba.classList.add("lw-an");let f=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ba.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),ba.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Qa=!1,ba&&ba.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Qa=!1)});let ju=new wu,$S=g(),qs=g(),Bm=new Wr,yl=g();function Zv(l,M,w){return ju.setFromCamera({x:l,y:-M},Ze),Ze.getWorldDirection(qs),Bm.setFromNormalAndCoplanarPoint(qs,yl),ju.ray.intersectPlane(Bm,w)}window.addEventListener("pointerdown",function(l){if(bs)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Zv(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,g());w&&(We.uWelle1.value.set(w.x,w.y,w.z,We.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Mn.aus()&&(Mn.start(),_a()),Mn.ereignis("welle"))});let zm=e.querySelector(".lw-buehne"),ls={w:0,h:0,pr:0,sch:0};function Wd(){let l=zm.clientWidth||innerWidth,M=zm.clientHeight||innerHeight,w=l/M,f=re.getPixelRatio(),F=M;c&&ls.w===l&&ls.pr===f&&ls.sch===wt&&Math.abs(M-ls.h)<ls.h*.22&&(F=ls.h),(ls.w!==l||ls.h!==F||ls.pr!==f||ls.sch!==wt)&&(ls.w=l,ls.h=F,ls.pr=f,ls.sch=wt,re.setSize(l,F,!1),Co.setPixelRatio(f),Co.setSize(l,F),gc.setSize(Math.max(2,Math.round(l*f*(c?.5:.75))),Math.max(2,Math.round(F*f*(c?.5:.75))))),Os.uniforms.uAufl.value.set(l*f,F*f),Ze.aspect=w,vl=w>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Ze.fov=vl,Ze.updateProjectionMatrix();let K=F*f;We.uSeit.value=w,We.uTanH.value=Math.tan(vl*Math.PI/360),We.uBildPx.value=K,We.leereGroesse.value=K*.012,We.staubGroesse.value=K*.014,We.ideenGroesse.value=K*.028,We.flussGroesse.value=K*.01,Bv(),Qn=-1,Ml.forEach($=>{$.breit=0}),typeof Al<"u"&&Al&&Al.groesse&&Al.groesse(w)}let km=e.querySelector(".lw-schilder"),Ml=[],Ac=g();function Rc(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,km&&km.appendChild(w);let f={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(F,K,$){let ue=x(F||0,0,1),ne=1;if(f.k=1,ue>.004){Ac.copy(f.ort).applyMatrix4(Ze.matrixWorldInverse);let Se=-Ac.z;if(Se<.3)ue=0;else{ue*=v(f.nah*.5,f.nah,Se)*(1-v(f.fern*.7,f.fern,Se)),ne=f.fest?1:x(5.5/Se,f.kMin||.55,f.kMax||1.3),f.zug&&(ne*=1-.3*f.zug),f.k=ne,Ac.applyMatrix4(Ze.projectionMatrix),f.breit||(f.breit=Math.max(w.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let pe=f.breit*ne/2;f.x=f.randX?f.randX>0?innerWidth-16-pe:16+pe:x((Ac.x*.5+.5)*innerWidth+(K||0)+f.seite*(pe+f.luft),pe+10,innerWidth-pe-10),f.y=(-Ac.y*.5+.5)*innerHeight+($||0)+f.hoch,ue*=v(c?112:64,c?150:104,f.y)}}if(ue<=.004){f.da&&(f.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}f.da||(f.da=!0,w.style.visibility="visible"),w.style.opacity=ue.toFixed(3),w.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ne.toFixed(3)+")"}};return Ml.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ml.forEach(l=>{l.breit=0})});let eh=e.querySelector(".lw-satzpunkt"),bl=zr.length?zr[0].el:null,$i=g(),Cc=g(),JS=g(),br=g(),Io=0,QS=0,jS=0,eE=0,Yv=-1,Lo=0,tE=0,Om=0,Hm=0,Vm=0,eo=g(),Gm=g(),nE=g(),cs=g(),Wm=g(),Sl=new Vi,qm=new Vi;function iE(l,M){if(Io<.3)return-1;let w=-1,f=c?38:26;for(let F=0;F<_i;F++){let K=P[F];if(K.sx<-900)continue;let $=Math.hypot(K.sx-l,K.sy-M);$<f&&(f=$,w=F)}return w}let Kv=null,rE=6,th=-9,qd=.5,Xd=2.2,nh=-1,Xm=0,Zd=!1,Zm=0,Ym=0,sE=null,El=-9,Yd=-99,Kd=0,Km=.8,$v=.02,$m=.095,Sr=0,Xs=0,Do=0,ih=Oi,Uo=null,aa=-99,$d=-99,to=null,Jd=0,Jm=new Vi,Qm=new Vi,Qd=g(),jm=new Vi,Pc=0,wl=0,jd=-9,eg=!1,Ic=g(0,-k,0),Lc=0,Dc=0;function tg(l,M){let w=v(Lt+.05,Lt+.7,l)*(1-v(kt+.9,bt-.45,l));return M.set(Math.sin((l-Lt)*1.9)*hm*w,-l,0)}function aE(l,M,w){ju.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},Ze);let f=ju.ray;return Math.abs(f.direction.z)<1e-5?null:w.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function Jv(){P.forEach(function(l){tg(kt+(bt-kt)*l.g,l.heim).add(l.ab)})}let Uc=Rc(ve.funke,c?"lw-marke lw-mittig":"lw-marke");c?Uc.hoch=30:(Uc.seite=1,Uc.luft=20),Uc.wo=function(){return Uc.ort.copy($i),v(G.funke[0]+.001,G.funke[0]+.012,Qn)*(1-v(G.funke[1]-.01,G.funke[1]+.001,Qn))};function rh(l,M){let w=Rc(l,"lw-wunsch");return w.kMin=.98,c?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let ng=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Qv=ve.fest.slice(),sh=[];function jv(){let l=Qv.shift();if(!l){let M=ve.versteckt.filter(w=>sh.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||ve.versteckt[0]}return sh.push(l),sh.length>10&&sh.shift(),l}let ex=[];for(let l=0;l<6;l++){let M=rh("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=P[M.pt];M.ort.copy(w.ort);let f=w.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},ex.push(M)}let fr=P.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),ep=(function(){let l=ve.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(A()*(M+1)),f=l[M];l[M]=l[w],l[w]=f}return ve.fest.concat(l).map(function(M){let w=rh(ng(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let f=null;return w.wo=function(){let F=w.id;return!F||F.lbl<.004?(f=null,w.zug=0,0):(w.ort.copy(F.ort),f===null&&(f=F.sx>=Jr||F.sx<-900,w.seite=c?0:f?1:-1,w.breit=0,c||(w.el.classList.toggle("lw-nach-rechts",f),w.el.classList.toggle("lw-nach-links",!f)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(F.schieb||0),w.zug=F.zug||0,F.lbl*(F.dimm===void 0?1:F.dimm)*v(Ss-8,Ss-34,F.sy+w.hoch+12))},w})})(),ah=()=>ep.find(l=>!l.id)||ep.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||ep.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function tx(l){if(l.schild)return!0;let M=ah();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}P.forEach(function(l){if(!l.text)return;let M=rh(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,f=!1;M.wo=function(){if(l.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=ng(jv()),M.breit=0),M.ort.copy(l.ort);let F=l.sx>=innerWidth/2;return F!==w&&(w=F,M.seite=F?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",F),M.el.classList.toggle("lw-nach-links",!F))),l.sicht}});let Jr=0,Sa=0,tp=zr.find(l=>l.ort==="ideen")||null,ig=tp?tp.el.querySelector("h2"):null,Ss=600,nx=["funke","linie","loesungen"].map(l=>zr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function ix(){let l=ig?ig.getBoundingClientRect().top-(tp.sicht<.5?innerHeight*.075:0):innerHeight*.74;nx.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),Ss=l}function np(l,M){let w=innerWidth,f=innerHeight;if(l.sx<-900)return!1;let F=l.schild||ah(),K=(F&&(F.breit||F.el.offsetWidth)||230)*x(5.5/Math.max(.5,We.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>Ss-60:l.vz<.1||l.sy<120||l.sy>Ss-26)?!1:!(Math.abs(l.sy-19-Sa)<32&&Math.abs(x(l.sx,K/2+10,w-K/2-10)-Jr)<K/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(f*.69,Ss-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>Ss-30||l.sx<8||l.sx>w-8)return!1;let $=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Jr;if(($?w-l.sx:l.sx)<13+K+(M?18:0))return!1;let ue=$?l.sx:l.sx-13-K,ne=$?l.sx+13+K:l.sx;return!(Math.abs(l.sy-Sa)<34&&Jr>ue-26&&Jr<ne+26)}function rx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=Ss-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>Ss-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let rg=new Vi,ip=g(),sg=g(),Fc=g();function sx(l){let M=Lo;if(M<.05)return 1.5;sg.set(cs.x/M,cs.y/M,0),ip.copy(l.weit).applyQuaternion(Sl);let w=innerHeight/(2*Math.tan(Ze.fov*Math.PI/360)),f=We.uFokus.value,F=Math.max(.01,ip.length()),K=0;for(let $=1;$<=6;$++){let ue=$*.25;rg.setFromAxisAngle(sg,M*ue),Fc.copy(ip).applyQuaternion(rg);let ne=w/Math.max(1,f-Fc.z),Se=Jr+Fc.x*ne,pe=Sa-Fc.y*ne;if(Fc.z/F<.06||pe<96||pe>Ss-36||Se<40||Se>innerWidth-40)break;K=ue}return K}function ax(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>Ss-56)return!1;if(c)return!0;let w=l.schild||ah(),f=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,F=l.sx>=Jr;if((F?M-l.sx:l.sx)<13+f+10)return!1;let K=F?l.sx:l.sx-13-f,$=F?l.sx+13+f:l.sx;return!(Math.abs(l.sy-Sa)<34&&Jr>K-26&&Jr<$+26)}function ox(l){let M=l.schild||ah(),w=(M&&M.breit||230)*1.1,f=l.sx>=Jr,F=c?x(l.sx,w/2+10,innerWidth-w/2-10)-w/2:f?l.sx:l.sx-15-w,K=F+w+(c?0:15),$=l.sy+(c?-19:0);for(let ue=0;ue<fr.length;ue++){let ne=P[fr[ue]];if(ne===l||!(ne.zeigen&&ne.t===0||ne.lbl>.02)||ne.sx<-900)continue;if(Math.abs(ne.sy-l.sy)<26&&Math.abs(ne.sx-l.sx)<70)return!1;let Se=ne.schild;if(!Se)continue;let pe=(Se.breit||230)*(Se.k||1)/2,me=Se.da?Se.x:ne.sx+(Se.seite||0)*(pe+13),qe=Se.da?Se.y:ne.sy;if(Math.abs(qe-$)<42&&F<me+pe+16&&K>me-pe-16)return!1}return!0}function ag(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(w+(M.luft||13));for(let F=0;F<fr.length;F++){let K=P[fr[F]];if(K===l||!(K.lbl>.03)||!K.schild||!K.schild.da)continue;let $=K.schild,ue=$.breit*($.k||1)/2;for(let ne=1;ne<=5;ne++){let Se=ne/6,pe=l.sx+(Jr-l.sx)*Se+f,me=l.sy+(Sa-l.sy)*Se+(M.hoch||0);if(Math.abs(pe-$.x)<w+ue+10&&Math.abs(me-$.y)<30)return 0}}return 1}Ui.forEach(function(l,M){let w=rh(l.text,l.seite>0),f=Ne(M),F=M===0,K=M===Y-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,c?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let $=We.uFront.value,ue=$-f;return!(Qn>G.zuend)||ue<-Ge-Fe||ue>1.6?0:(w.ort.copy(l.p[0]),c?(F?v(-Ge+.05,-Ge+.3,ue):v(-Fe-.02,-Fe+.08,ue))*(1-(K?v(.25,.5,ue):v(-.08,.02,ue))):v(-Ge,-Ge+.28,ue)*(1-v(.9,1.3,ue)))}});let lx=1.9,og=.14,cx=.96,ux=2.2,lg=.995,rp=l=>lg-$m-l*$v,cg=-9,ug=0;function hx(l,M,w){let f=Math.tan(Ze.fov*Math.PI/360),F=x(w,Lt,dt);tg(F,Cc),Ze.getWorldDirection(qs);let K=2*Math.max(.5,br.copy(Cc).sub(Ze.position).dot(qs))*f/innerHeight,$=1-v(kt+.9,bt-.45,F);Cc.x+=ia*20*K*$*Po,Cc.y-=ya*12*K*$*Po,$i.copy(Cc),Ji.copy($i).project(Ze),Jr=(Ji.x*.5+.5)*innerWidth,Sa=(-Ji.y*.5+.5)*innerHeight;let ue=si.material.uniforms,ne=1,Se=0,pe=2.4,me=M*.045/G.auftakt,qe=Math.exp(-Math.pow((me-.036)/.0055,2));Ym<.034&&me>=.034&&me<.05&&er>0&&(Mn.ereignis("zuenden"),th=Wt,qd=Wt*7.31%1),Ym=me,me<.05?(ne=v(.031,.037,me),Se=0,pe=2.4,eh&&(eh.style.opacity=(1-v(.016,.025,me)).toFixed(3)),bl&&(bl.style.setProperty("--lw-weg",v(.004,.026,me).toFixed(3)),bl.style.setProperty("--lw-fort",v(.002,.012,me).toFixed(3))),Zd=!1):Zd||(Zd=!0,eh&&(eh.style.opacity="0"),bl&&(bl.style.setProperty("--lw-weg","1"),bl.style.setProperty("--lw-fort","1")));let Ve=(w-kt)/(bt-kt),it=de(M),tt=it>0&&M<ze;Kd=Ve;let Te=!tt&&M>=ze?_i:0,xt=0,Fn=0,Ft=0,ut=!1;{let cn=x((M-G.ring[0])/(G.ring[1]-G.ring[0]),0,1);Do=1-(1-cn)*(1-cn)*(1-cn)}{let cn=x((M-G.eng[0])/(G.zuend-G.eng[0]),0,1);Sr=cn*cn*(.55+.45*cn)}if(Xs=v(G.zuend-.003,G.zuend+.0015,M),ih=(Nr+(Oi-Nr)*Math.pow(1-Sr,1.25))*(.1+.9*Do),tt){let cn=We.uZug.value*.18/(bt-kt),un=v(.03,.4,Math.abs(We.uZug.value)),Nn=v(.3,1,it)*(1-v(ze-.0035,ze-4e-4,M));Io=v(Wa[0],Wa[1],Ve)*(1-v(Wa[2],Wa[3],Ve));{let jn=Qa?$a-Om:0,De=Qa?Ja-Hm:0;Om=$a,Hm=Ja;let z=Math.abs(jn)<.4&&Math.abs(De)<.4?1:0,Ae=1-Math.exp(-l*5),je=Math.max(l,.008),Kn=1-Math.exp(-l*9);Lc+=($a-Lc)*Kn,Dc+=(Ja-Dc)*Kn;let pn=Math.max(Math.abs(Lc),Math.abs(Dc)),pi=Math.hypot(Lc,Dc)||1,Vt=lx*Math.pow(x((pn-og)/(cx-og),0,1),ux)*Po*(Hd?1:0),Fi=(-(jn/je)*1.35*z-Lc/pi*Vt-Tc*1+(c?.3:.03))*Nn,ar=(-(De/je)*1.35*z-Dc/pi*Vt-x(er*22,-.5,.5)*Nn*(1-v(.45,.62,Ve)))*Nn;cs.x+=(ar-cs.x)*Ae,cs.y+=(Fi-cs.y)*Ae;{let Vn=Math.hypot(cs.x,cs.y);Vn>3.4&&cs.multiplyScalar(3.4/Vn)}let tr=Math.hypot(cs.x,cs.y);tr>1e-5&&(Wm.set(cs.x/tr,cs.y/tr,0),qm.setFromAxisAngle(Wm,tr*l),Sl.premultiply(qm).normalize(),Vm+=tr*l),Lo=tr}Ze.getWorldDirection(qs),Gm.copy(Ze.position).sub($i).normalize(),Qd.set(0,-w,0),Jm.copy(jm).invert().premultiply(no),jm.copy(no);let Xt=ks;for(let jn=0;jn<_i;jn++){let De=P[jn],z=x((Ve-(De.g-De.reise))/De.reise,0,1);z>0&&!De.los&&(De.flugMit=!!(De.zeigen&&De.schild));let Ae=z>0&&De.flugMit,je=Ae?z*(.55+.45*z):z*z*(.3+.7*z);if(De.eFlug=je,z>0&&z<1){(De.eAlt===null||De.eAlt===void 0)&&(De.eAlt=je,De.ev=0,De.bew=0);let Vn=(je-De.eAlt)/Math.max(l,.001),Pi=Math.sign(De.ev)*v(.05,.25,Math.abs(De.ev));De.eAlt=je,De.ev+=(Vn-De.ev)*(1-Math.exp(-l*6)),De.bew+=(Pi-De.bew)*(1-Math.exp(-l*(Pi*De.bew>=0&&Math.abs(Pi)>Math.abs(De.bew)?7:4.5)))}else De.eAlt=null,De.ev=0,De.bew=0;let Kn=v(De.geb,De.geb+.26,it);De.eb=Kn;let pn=.8+.2*Math.sin(Wt*(.45+De.k%.9)+De.k)+.55*Math.pow(Math.max(0,Math.sin(Wt*(.11+De.k*7.7%.09)+De.k*3.1)),60),pi=Kn*(1-v(.88,1,z)),Vt=.024*(1-je);if(eo.copy(De.heim),!De.text||De.versteckt){Ji.copy($i).addScaledVector(De.weit,1+.6*(1-Kn)*(1-Kn)),eo.lerp(Ji,Io);let Vn=De.weit.dot(Gm),Pi=Vn/Math.max(.01,De.weit.length());De.dvz=(De.dvz||0)+((Pi-(De.vz||0))/Math.max(l,.001)-(De.dvz||0))*(1-Math.exp(-l*4)),De.vz=Pi,De.nah=Vn}if(z>0){if(De.los||(De.los=g().copy(eo),De.tVor=z,De.tBew=Wt,z<.7&&(De.flugMit||De.hell>1.2)&&(De.schweif=pc())),z>De.tVor+1e-6&&(De.tBew=Wt),Ae){let Vn=v(0,.4,z)*x((z-De.tVor)/Math.max(l,.001)/.25,0,1);Vn>.001&&(Qm.identity().slerp(Jm,Vn),De.los.sub(Qd).applyQuaternion(Qm).add(Qd))}De.tVor=z,eo.copy(De.los)}else De.los=null,De.flugMit=!1;if((z<=0||z>=1)&&De.schweif>=0){let Vn=De.schweif*(Kr+1)*2;for(let Pi=0;Pi<(Kr+1)*2;Pi++)Xt.aa[Vn+Pi]=0;To(De)}De.t=z;let Fi=Math.exp(-Math.max(0,Wt-De.klick)*1.6),ar=x(z-cn/De.reise,0,1);De.ort.set(eo.x+Math.sin(Wt*.33+De.k)*Vt,eo.y+Math.sin(Wt*.29+De.k*1.7)*Vt,eo.z).lerp($i,je);{let Vn=Ae?ar*(.55+.45*ar):ar*ar*(.3+.7*ar);br.copy(eo).lerp($i,Vn)}if(De.schweif>=0&&De.los){let Vn=Math.abs(De.bew||0),Pi=(De.bew||0)<0,hn=(Ae?.24:.17)*v(0,.7,Vn),Me=pi*v(0,.09,z)*(1-v(.8,.97,z))*(Ae?.62:.2*Math.min(1.5,De.hell))*v(0,.45,Vn),Re=(Ae?7.5:4.2)*(c?.8:1);Ea.copy($i).sub(De.los).normalize();for(let Ce=0;Ce<=Kr;Ce++){let Rn=(De.schweif*(Kr+1)+Ce)*2,mi=Ce*hn/Kr,wr=Pi?Math.min(1,je+mi):Math.max(0,je-mi);Ji.copy(De.los).lerp($i,wr),Xt.pos.set([Ji.x,Ji.y,Ji.z,Ji.x,Ji.y,Ji.z],Rn*3),Xt.tan.set([Ea.x,Ea.y,Ea.z,Ea.x,Ea.y,Ea.z],Rn*3),Xt.aa[Rn]=Xt.aa[Rn+1]=(Pi?je+mi<1:je>mi)?Me:0,Xt.bb[Rn]=Xt.bb[Rn+1]=Re*(1-.82*Ce/Kr)}ut=!0}pi>.05?(Ji.copy(De.ort).project(Ze),De.sx=(Ji.x*.5+.5)*innerWidth,De.sy=(-Ji.y*.5+.5)*innerHeight):De.sx=-999,De.hov=De.lbl,oe.set([De.ort.x,De.ort.y,De.ort.z,br.x,br.y,br.z],jn*6);let tr=De.schweif>=0&&z>0?v(0,.12,z)*v(0,.5,Math.abs(De.bew||0)):0;ge[jn*2]=pi*De.hell*(pn+1.3*je)*(1+1.4*De.hov+2.2*Fi+(Ae?.9:.5)*tr),ge[jn*2+1]=pi*De.hell*(z>0&&z<1?1:0)*un*(De.schweif>=0?.35:1),Pe[jn*2]=De.gr*(1+.6*De.hov+.9*Fi+(Ae?.35:.15)*tr),Ee[jn*2]=Ee[jn*2+1]=Math.min(1,De.hov*1.6+(Ae?1:0)),De.sicht=De.versteckt?De.hov*pi:v(De.auf,De.auf+.07,Ve)*(1-v(.55,.92,z)),Te+=v(0,.028,Ve-De.g);{let Vn=(Ve-De.g)/.06;Vn>0&&Vn<1&&(xt+=Math.sin(Vn*Math.PI)*(1-Vn))}Ve>=De.g&&Fn++,z>=.94&&Ft++}xt=Math.min(xt,1.1),wl+=(xt-wl)*(1-Math.exp(-l*5)),xt=wl;{let jn=c?2:6,De=1-Math.exp(-l*7),z=Ve>Km,Ae=innerWidth,je=Lo<.5,Kn=je?1.5:.7;ix(),Ve<Km-.02&&P.forEach(hn=>{hn.fin=!1}),fr.forEach(hn=>{let Me=P[hn];Me.t>=.985?Me.zeigen&&(Me.zeigen=!1,Me.sperre=Wt+2):Me.t>0&&Me.t<.9&&er<0&&Me.flugMit&&!Me.zeigen&&Me.schild&&Me.schild.id===Me?(Me.zeigen=!0,Me.seit=Wt,Me.dimm=1):Me.zeigen&&Me.t===0&&!(z&&Me.fin?Me.sx>0&&Me.sx<Ae&&Me.sy>60&&Me.sy<Ss-24&&Me.vz>-.3:Wt-Me.seit<Kn?rx(Me):np(Me,!1))&&(Me.zeigen=!1,Me.fin=!1,Me.sperre=Wt+1.2)}),Ve<El-.02&&(El=-9);let pn=-1,pi=9;for(let hn=0;hn<_i;hn++){let Me=P[hn],Re=Me.g-Me.reise;Me.t===0&&Re>Ve&&Re<pi&&(pi=Re,pn=hn)}let Vt=(hn,Me)=>ag(P[Me])-ag(P[hn])||P[hn].seit-P[Me].seit,Fi=hn=>!fr.some(Me=>P[Me].fin&&P[Me].finPlatz===hn&&(P[Me].zeigen||P[Me].t>0&&P[Me].t<1));if(z){let hn=fr.filter(Me=>{let Re=P[Me];return Re.zeigen&&Re.t===0&&!Re.fin}).sort(Vt);for(let Me=hn.length-1;Me>=0;Me--){let Re=P[hn[Me]],Ce=0;for(;Ce<jn&&!(Fi(Ce)&&rp(Ce)>=Ve+.003);)Ce++;let Rn=Ce<jn?rp(Ce):Ve+.003,mi=Math.min($m,lg-Rn);if(mi<.03){Re.zeigen=!1;continue}Re.g=Rn+mi,Re.reise=mi,Re.fin=!0,Re.finPlatz=Ce<jn?Ce:-1}}else if(pn>=0&&!P[pn].zeigen&&pi-Ve<.03&&er>0&&pi-El>.055){let hn=fr.filter(Re=>P[Re].t>0&&P[Re].t<.985&&P[Re].flugMit&&P[Re].schild).map(Re=>P[Re].schild.seite),Me=fr.filter(Re=>{let Ce=P[Re];return Ce.zeigen&&Ce.t===0&&Ce.lbl>.5&&Wt-Ce.seit>.9&&(c?!hn.length:hn.indexOf(Ce.schild.seite)<0)}).sort(Vt)[0];if(Me!==void 0){let Re=P[pn],Ce=P[Me];[Re.g,Ce.g]=[Ce.g,Re.g],[Re.reise,Ce.reise]=[Ce.reise,Re.reise],Ce.reise=.17,Ce.g=pi+.17,El=pi}}let ar=fr.filter(hn=>{let Me=P[hn];return Me.zeigen&&Me.t===0||Me.lbl>.02&&(!c||Me.t===0)}).length,tr=je?it<.95?.4:.22:.14,Vn=!z;if(z)for(let hn=0;hn<jn;hn++)Fi(hn)&&rp(hn)>=Ve+.03&&(Vn=!0);let Pi=z&&!Vn&&ar<2;if(Pi&&(Vn=!0),ar<jn&&Vn&&it>.2&&Wt-jd>tr){let hn=fr.filter(Me=>{let Re=P[Me];return!Re.zeigen&&Re.t===0&&Re.eb>.55&&!(Re.sperre>Wt)&&(z&&!Pi||Re.g-Re.reise-Ve>(Pi?.015:.035))&&(je?np(Re,!0):ax(Re)&&(Re.dauer=sx(Re))>=(ar<2?.5:.75))}).sort((Me,Re)=>je?P[Re].nah-P[Me].nah:P[Re].dauer-P[Me].dauer||P[Re].nah-P[Me].nah);for(let Me=0;Me<hn.length&&ar<jn&&Wt-jd>tr;Me++){let Re=P[hn[Me]];if(ox(Re)&&tx(Re)&&(Re.zeigen=!0,Re.seit=Wt,Re.schieb=0,Re.dimm=1,Re.fin=Pi,Re.finPlatz=-1,Re.vzMin=je?.1:-.02,ar++,jd=Wt,Lo>.2&&Wt-cg>.28&&(cg=Wt,Mn.ereignis("tipp",hn[Me])),!z)){let Ce=null;for(let Rn=0;Rn<_i;Rn++){let mi=P[Rn];!mi.zeigen&&mi.t===0&&(!Ce||mi.g-mi.reise>Ce.g-Ce.reise)&&(Ce=mi)}Ce&&Ce.g-Ce.reise>Re.g-Re.reise&&([Re.g,Ce.g]=[Ce.g,Re.g],[Re.reise,Ce.reise]=[Ce.reise,Re.reise])}}}P.forEach(hn=>{hn.vorn=0}),fr.forEach(hn=>{let Me=P[hn];Me.dimmZ=1,Me.schiebZ=0});{let hn=fr.filter(Me=>P[Me].lbl>.03&&P[Me].schild&&P[Me].schild.da);hn.forEach(Me=>{let Re=P[Me],Ce=Re.schild,Rn=Ce.breit*(Ce.k||1)/2+14,mi=11*(Ce.k||1)+14;Math.abs(Jr-Ce.x)<Rn&&Math.abs(Sa-Ce.y)<mi&&(Re.dimmZ=0,Re.t>0&&(Re.wegF=!0))});for(let Me=0;Me<hn.length;Me++)for(let Re=Me+1;Re<hn.length;Re++){let Ce=P[hn[Me]],Rn=P[hn[Re]],mi=Ce.schild,wr=Rn.schild,vn=mi.y-(Ce.schieb||0),Dt=wr.y-(Rn.schieb||0),Qt=Ce.t>0&&Wt-(Ce.tBew||-9)<.4,He=Rn.t>0&&Wt-(Rn.tBew||-9)<.4,$e=Qt||He;if(Math.abs(mi.x-wr.x)>(mi.breit*(mi.k||1)+wr.breit*(wr.k||1))/2+($e?34:12)||Math.abs(vn-Dt)>=($e?62:44))continue;if($e){(Qt&&He?Ce.t>Rn.t?Ce:Rn:Qt?Rn:Ce).dimmZ=0;continue}let Ue=(44-Math.abs(vn-Dt))/2,rt=vn<=Dt?Ce:Rn,Rt=rt===Ce?Rn:Ce;if(rt.schiebZ-=Ue,Rt.schiebZ+=Ue,Math.abs(mi.y-wr.y)<(je?21:34)&&Math.abs(mi.x-wr.x)<(mi.breit*(mi.k||1)+wr.breit*(wr.k||1))/2+(je?-4:10)){let at=Ce.seit>Rn.seit?Ce:Rn;at.dimmZ=0,je||(at.dimm=Math.min(at.dimm===void 0?1:at.dimm,.5))}}fr.forEach(Me=>{let Re=P[Me];Re.t>0&&Re.wegF?Re.dimmZ=0:Re.t===0&&(Re.wegF=!1)})}Pc=0,fr.forEach(hn=>{let Me=P[hn];Me.dimm=(Me.dimm===void 0?1:Me.dimm)+(Me.dimmZ-(Me.dimm===void 0?1:Me.dimm))*(1-Math.exp(-l*(Me.dimmZ<Me.dimm?15:9))),Me.schieb=(Me.schieb||0)+(Me.schiebZ-(Me.schieb||0))*(1-Math.exp(-l*5));let Re=Me.zeigen?(Me.t>0?1:Me.fin?v(-.35,-.05,Me.vz):v(Me.vzMin===void 0?.1:Me.vzMin,(Me.vzMin===void 0?.1:Me.vzMin)+.2,Me.vz))*v(.3,.7,Io):0;if(Me.lbl+=(Re-Me.lbl)*De,Me.t>0){let Ce=Me.sx>-900?Math.hypot(Me.sx-Jr,Me.sy-Sa):0;(Me.d0===null||Me.d0===void 0)&&(Me.d0=Math.max(Ce,40));let Rn=Math.min(v(.08,.26,Ce/Me.d0),v(22,58,Ce))*(1-v(.9,.975,Me.t));Rn*=1-v(.15,.5,br.copy(Me.ort).distanceTo(Ze.position)-$i.distanceTo(Ze.position)),Me.lbl=Math.min(Me.lbl,Rn),Me.zug=1-Rn}else Me.d0=null,Me.zug=0;Me.vorn=Me.lbl,Me.zeigen&&Me.t>0&&(Me.mit=!0),Me.mit&&Me.t<.985&&(Pc=Math.max(Pc,v(.8,.985,Me.t))),Me.mit&&Me.t>=.95?(Me.mit=!1,er>0&&!Me.wTon&&(Me.wTon=!0,Yd=Wt,Mn.ereignis("wunsch",hn))):Me.t===0&&(Me.mit=!1,Me.wTon=!1)})}q.attributes.position.needsUpdate=!0,q.attributes.aA.needsUpdate=!0,q.attributes.aG.needsUpdate=!0,q.attributes.aS.needsUpdate=!0,Ke.striche.material.uniforms.uStrich.value=un,(ut||Xt.m.visible)&&["position","aTan","aA","aB"].forEach(jn=>{Xt.g.attributes[jn].needsUpdate=!0}),Xt.m.visible=ut,Ft>nh&&nh>=0&&er>0&&Wt-Xm>.075&&(Xm=Wt,Mn.ereignis("idee",Ft/_i)),nh=Ft}else nh=Ve<=-.02?0:_i,Io=0,Yv=-1,El=-9,Pc=0,Lo=0,cs.set(0,0,0),wl*=Math.exp(-l*1.6),M<ze&&(wl=0),xt=wl,ks.m.visible&&(ks.m.visible=!1,ks.aa.fill(0),P.forEach(To)),fr.forEach(cn=>{let un=P[cn];un.zeigen=!1,un.lbl=0,un.mit=!1,un.zug=0});Ke.punkte.visible=Ke.striche.visible=tt;{let cn=tt&&Io>.5&&!c;cn!==eg&&(eg=cn,i.classList.toggle("lw-o-wolke",cn))}Uo!==null&&Uo<G.ring[0]&&M>=G.ring[0]&&M<G.eng[0]&&er>0&&($d=Wt,Mn.ereignis("ring")),Uo!==null&&Uo<G.eng[0]+.003&&M>=G.eng[0]+.003&&er>0&&Mn.ereignis("enger"),Uo!==null&&Uo<G.zuend&&M>=G.zuend&&er>0&&(aa=Wt,We.uWelle0.value.set(Ic.x,Ic.y,Ic.z,Wt),Mn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Uo=M;let Mt=Wt-aa,Bt=aa>0&&Mt>=0&&Mt<4,Tt=Bt?(1-Math.exp(-Mt*30))*Math.exp(-Mt*3):0,_e=Wt-$d,dn=$d>0&&_e>=0&&_e<3&&M<G.zuend?(1-Math.exp(-_e*20))*Math.exp(-_e*2.4):0,It=Bn.material.uniforms;Bn.visible=Do>.002&&Xs<1&&M<G.zuend+.004,Bn.visible&&(Bn.position.copy($i),It.uR.value=ih,It.uB.value=(c?.019:.0165)*(1-.4*Sr)+.005,It.uA.value=v(0,.22,Do)*(.8+2*Sr*Sr+.55*dn)*(1-Xs),It.uEng.value=Sr,It.uInnen.value=.1*Do+1.25*Math.pow(Sr,1.5));let zn=Di.material.uniforms;if(Di.visible=Bt||Sr>.02&&Xs<1,Di.visible){let cn=Bt?Ic:$i,un=2*Math.max(.5,br.copy(cn).sub(Ze.position).dot(qs))*f/innerHeight;Di.position.copy(cn),zn.uPx.value=c?620:900,Di.scale.setScalar(zn.uPx.value*un),zn.uA.value=Bt?Mt:-1,zn.uEng.value=Sr*Sr*(1-Xs)}if(Ri.visible=Bt&&Mt<1,Ri.visible){let cn=Ri.material.uniforms;Ri.position.copy(Ic),cn.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-Mt*4.5)),cn.uB.value=.012+.03*Mt,cn.uA.value=Math.exp(-Mt*5.5)*.55*(1-Math.exp(-Mt*40))}let Je=$t.material.uniforms,wn=M>G.zuend,Sn=0,yi=-1,En=0,Tn=0;if(a&&(Jd+=((to===null?0:(w-to)/Math.max(l,.004))-Jd)*(1-Math.exp(-l*9))),Ui.forEach(function(cn,un){let Nn=Ne(un),Xt=wn?x((w-(Nn-Ge))/Ge,0,1):0;cn.z.set(Xt*Xt*(3-2*Xt)*.55+Xt*.45,v(Nn+.05,Nn+1.05,w),v(Nn-Ge+.3,Nn-.2,w)*(1-v(Nn+.9,Nn+2.7,w)),wn?v(Nn-Ge,Nn-Ge+.32,w):0);let jn=a?Nn-(cn.vor||0):Nn,De=wn?v(jn,jn+.32,w):0;if(Sn+=De,a){if(w<jn-.3||!wn)cn.tonDa=!1,cn.blitzZeit=-99,cn.tAn=-99;else if(!cn.tonDa)if(to!==null&&to<jn&&er>0){let pi=Math.min(Jd,(w-to)/Math.max(l,.004)*1.5),Vt=w>=jn?0:pi>1e-4?(jn-w)/pi:9;if(Vt<.11){let Fi=Mn.muendung?Mn.muendung(un,Vt):null;(Fi!==null||Vt===0)&&(cn.tonDa=!0,cn.blitzZeit=Wt+(Fi||0),cn.tAn=-99)}}else w>=jn&&(cn.tonDa=!0)}else to!==null&&to<Nn&&w>=Nn&&er>0&&wn?(cn.blitzZeit=Wt,cn.tAn=-99,Mn.ereignis("muendung",un)):w<Nn-.05&&(cn.blitzZeit=-99,cn.tAn=-99);let z=Wt-cn.blitzZeit,Ae=cn.blitzZeit>0&&z>=0&&z<4,je=Ae?Math.exp(-z*2.1)*(1-Math.exp(-z*16)):0,Kn=a&&cn.pT?-cn.pT.y:Nn-Ie,pn=Ae?Kn+z*2.6:99;if(cn.blitz=wn?.45*Math.exp(-Math.pow((w-jn)/.38,2))+.9*je:0,Ae&&pn>=w-.05&&cn.tAn<0&&(cn.tAn=Wt),Je.uKom.value[un].set(Kn,De,pn,Ae?Math.exp(-z*.9)*(1-Math.exp(-z*25))*(1-v(w-.1,w+.3,pn))*1.1:0),cn.tAn>0){let pi=Wt-cn.tAn;pi<2.5&&(Tn=Math.max(Tn,(1-Math.exp(-pi*14))*Math.exp(-pi*2.4)))}cn.blitz>En&&(En=cn.blitz,yi=un)}),to=w,ji.visible=wn&&w>Ne(0)-Ge-.05&&w<Ne(Y-1)+2.8,Va.visible=En>.01,Va.visible){let cn=Ui[yi],un=a&&cn.pT?cn.pT:cn.p[3],Nn=Va.material.uniforms,Xt=2*Math.max(.5,br.copy(un).sub(Ze.position).dot(qs))*f/innerHeight;Nn.uStark.value=Math.min(.9,.75*En),Nn.uUnruhe.value=.15,Nn.uGlimm.value=0,Nn.uSplit.value.set(9,0),Nn.uBunt.value=0,Nn.uWeich.value=1,ti(Va,un,1.4+1.4*En,(15+26*En)*(c?.7:1),Xt)}let Ti=2*Math.max(.5,Math.hypot(Ze.position.x,Ze.position.z))*f/innerHeight;$t.visible=M>=G.zuend-.001&&w>k+.005&&w<30,$t.visible&&(Je.uKern.value=(c?1.3:1.55)*Ti,Je.uEnde.value=w,Je.uAn.value=1,Je.uZuend.value=Bt?Math.exp(-Mt*5)*.6:0,Je.uBreit.value=Math.min(1.8,((Je.uKern.value*(1+Y*Je.uSchritt.value)*2.7+2*Ti)*2+4*Ti)*2.8*3.4));let Qi=Te/_i,jr=v(k,D,w),es=1-v(.5,.9,Qi),Ai=Math.abs(er);Xd-=l,(Xd<=0||Ai>.02&&Zm<=.02&&Wt-th>.7)&&es>0&&ne>.9&&(th=Wt,qd=Wt*7.31%1,Xd=3+Wt*3.7%1*1.4),Zm=Ai;let us=Wt-th;ue.uSplit.value.set(es>0?us:9,qd);let Er=Wt-Yd,sn=Math.max(Pc,Er>=0&&Er<3.5?Math.exp(-Er*2.3):0)*1.45;ue.uGlimm.value=(Math.exp(-us*5)*.55+Math.min(.6,Ai*7))*(.35+.65*es)+xt*.7+We.uPuls.value*.5+qe*1.4+sn*1.05+dn*.9+Sr*Sr*(1-Xs)*.8+Tt*1.2+Tn*.9,ue.uGlimm.value+=.7*v(.92,1,Qi)*(1-Xs),ue.uUnruhe.value=(1-.62*Qi)*(1-.5*jr)+Sr*(1-Xs)*.5,ue.uFlach.value=Se,ue.uStark.value=ne*(1-v(-.2,4,w)*.85);let hs=v(G.zuend-.0015,G.zuend+.0025,M),Es=1-.5*Math.pow(Sr,1.4),dr=v(.92,1,Qi)*(1-hs),Zs=(me<.05?pe:2.4+4.6*Qi+.6*jr+xt*.9)*(1+.9*qe+.36*sn+.3*dn+.25*Tn),sr=(13+37*Qi+14*jr)*(1+xt*.12+1.5*qe+.42*sn+.3*dn+.18*Tn)*(c?.65:1)*Es*(1+.3*dr),la=(2.2+.22*Sn)*(1+.35*Tn)*(c?.85:1),jt=(13+1.6*Sn)*(1+.45*Tn+.35*Tt)*(c?.75:1);ti(si,$i,Zs+(la-Zs)*hs,sr+(jt-sr)*hs,K),si.visible=ue.uStark.value>.002,ue.uWarm.value=v(0,.3,Qi)*(1-hs)*(1-.6*Sr),We.uFunkeL.value.set($i.x,$i.y,$i.z,ue.uStark.value*(.6+.9*Qi+.5*dn+.5*Sr*(1-Xs)+1.6*Tt+.6*Tn)),We.uRingL.value.set($i.x,$i.y,$i.z,ih),We.uRingHell.value=Bn.visible?v(0,.5,Do)*(.35+2*Sr)*(1-Xs):0,We.uStrahlL.value.set(k,w,$t.visible?(.42+.085*Sn)*(1+1.5*Tt):0,Je.uKern.value*(1+Je.uSchritt.value*Sn)*2.7+2*Ti),ug=Sn}Nt.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,f=[],F=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(ue=>{[1,-1].forEach(ne=>{f.push(ue[0]*ne,ue[1],0,ue[2]*ne,ue[3],0),F.push(ue[4],ue[5])})});let K=new hi;K.setAttribute("position",new li(f,3)),K.setAttribute("aL",new li(F,1));let $=new js(K,Ao.material.clone());$.renderOrder=16,$.frustumCulled=!1,l.gruppe.add($),l.rahmen=$.material.uniforms});let hg=ve.farben.map(function(l,M){let w=Rc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let f={};return W(Xe(M)).getRGB(f,Zi),w.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(F=>Math.round((F*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Tl=[],sp=[],fg=new Float32Array(fe),ap=new Float32Array(fe),op=g(),oh=g(),Ji=g(),Ea=g();for(let l=0;l<fe;l++)Tl.push(g()),sp.push({x:0,y:0,w:0});let Nc=new hi,dg=new Float32Array(fe*6),lp=new Float32Array(fe*2);Nc.setAttribute("position",new tn(dg,3).setUsage(Bs)),Nc.setAttribute("aA",new tn(lp,1).setUsage(Bs));let lh=new js(Nc,new Dn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Pt)));lh.frustumCulled=!1,lh.renderOrder=5,ct.add(lh);let cp=-1,pg=0,ch=1.4,uh=null;function mg(){let l=Math.tan(vl*Math.PI/360),M=Ze.aspect<.8;!uh&&Ya&&(uh=Ya.closest(".lw-text"));let w=uh?uh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function fx(l,M){let w=Math.tan(Ze.fov*Math.PI/360),[f,F]=Nt,K=qn,$=M>4.7&&M<F.oben_s-3||!!K&&M>F.unten_s+4.6&&M<K.oben_s-2.4,ue=et&&!c?v(nt+.62,nt+.9,M)*(1-v(nt+1.9,nt+2.3,M)):0;if($){Ze.getWorldDirection(qs),op.setFromMatrixColumn(Ze.matrixWorld,0),oh.setFromMatrixColumn(Ze.matrixWorld,1);let me=0;for(let it=0;it<fe;it++){let tt=sp[it];ys(it,M,Fr,Tl[it],Ea),tt.w=2*Math.max(.5,br.copy(Tl[it]).sub(Ze.position).dot(qs))*w/innerHeight,br.copy(Tl[it]).project(Ze),tt.x=(br.x*.5+.5)*innerWidth,tt.y=(-br.y*.5+.5)*innerHeight,me=Math.max(me,tt.y),ys(it,M+.85,Fr,Ji,Ea),Ji.project(Ze),fg[it]=(Ji.x*.5+.5)*innerWidth}let qe=me+(c?46:70);for(let it=0;it<fe;it++)ap[it]=x(fg[it],70,innerWidth-70);let Ve=1-v(nt+2.6,nt+4.2,M);for(let it=0;it<fe;it++){let tt=hg[it],Te=sp[it],xt=ce(it),Fn=c?4.9+.5*it:5+.29*it,Ft,ut;if(c)Ft=v(xt-.83,xt-.63,M)*(it<fe-1?1-v(xt-.05,xt+.13,M):1-v(xt+.35,xt+.7,M)),ut=v(xt-.83,xt-.63,M);else{Ft=v(xt-.95,xt-.45,M)*Ve,ut=v(xt-.4,xt-.15,M)*(it<fe-1?1-v(xt+an-.65,xt+an-.42,M):et?1-v(nt+.3,nt+.5,M):1)*(1-v(nt+1.6,nt+2.6,M)),ut=Math.max(ut,ue);let _e=x(Math.round((M-Gt)/an),0,fe-1),dn=v(Gt-1.2,Gt-.7,M)*(1-v(nt+(et?.3:.4),nt+(et?.7:1.2),M));it!==_e&&(Ft*=1-.55*dn)}let Mt=it===f.leit?f:F,Bt=it===f.leit?v(ir+.05,ir+1.05,M)*(1-v(f.oben_s-3.9,f.oben_s-2.7,M)):it===F.leit?v(f.unten_s+5.2,f.unten_s+6.2,M)*(1-v(F.oben_s-3.9,F.oben_s-2.7,M)):0;if(K&&it===K.leit){let _e=v(F.unten_s+5.2,F.unten_s+6.2,M)*(1-v(K.oben_s-3.9,K.oben_s-2.7,M));_e>Bt&&(Bt=_e,Mt=K)}Ft=Math.max(Ft,Bt),ut=Math.max(ut,v(.5,1,Bt));{let _e=Bt>.02?Mt.leitText:et&&(c||M>nt+.56)?et[it]:ve.farben[it][1];tt.platz.textContent!==_e&&(tt.el.classList.toggle("lw-leit",Bt>.02),tt.el.classList.toggle("lw-konz",!!et&&_e===et[it]),tt.platz.textContent=_e,tt.breit=Math.max(tt.el.offsetWidth,tt.platz.offsetWidth)+8||0)}tt.sicht=Ft,tt.ort.copy(Tl[it]).addScaledVector(op,(ap[it]-Te.x)*Te.w).addScaledVector(oh,(Te.y-qe)*Te.w),Math.abs(ut-tt.platzA)>.004&&(tt.platzA=ut,tt.platz.style.opacity=ut.toFixed(3));let Tt=(qe-15-Te.y-10)/Math.max(1,qe-Te.y);br.copy(Tl[it]).addScaledVector(oh,-10*Te.w),Ji.copy(br).addScaledVector(op,(ap[it]-Te.x)*Te.w*Tt).addScaledVector(oh,-(qe-15-Te.y-10)*Te.w),dg.set([br.x,br.y,br.z,Ji.x,Ji.y,Ji.z],it*6),lp[it*2]=Ft*.22,lp[it*2+1]=Ft*.8}Nc.attributes.position.needsUpdate=!0,Nc.attributes.aA.needsUpdate=!0}else for(let me=0;me<fe;me++)hg[me].sicht=0;lh.visible=!1;let ne=x(Math.floor((M-Gt)/an)+1,0,fe);ne>cp&&cp>=0&&er>0&&Wt-pg>.09&&(pg=Wt,Mn.ereignis("bahn",ne-1)),cp=ne;let Se=v(Oe-1.5,Oe+1.2,M),pe=Ci.material.uniforms;if(Ci.visible=Se>.001,Ci.visible){Ze.getWorldDirection(qs);let me=2*Math.max(.5,br.copy(Xi).sub(Ze.position).dot(qs))*w/innerHeight;ch+=(mg()-ch)*(1-Math.exp(-l*5)),pe.uStark.value=Se,pe.uGlimm.value=We.uPuls.value*.7,pe.uUnruhe.value=.8-.1*_l,pe.uBunt.value=.6+.1*_l,ti(Ci,Xi,3.2+_l*1.5+We.uPuls.value*1.2,(24+_l*13)*(c?.7:1),me)}}let gg=ht?Gs(ht.licht):null,Qr={t:0},Al=ht?ht.baue({szene:ct,kamera:Ze,renderer:re,U:We,KUNDE:Ir,LEICHT:c,ADD:Pt,weich:v,klemme:x,tafel:Gs,v3:g,spektrum:W,zuf:A,BAHN_X:ft,S_ST:nn,ZONE:qn,L3:Hn,wurzel:e,html:i,Klang:Mn,schild:Rc,leuchten:os,korn:Gu,param:n,bandOrt:(l,M,w,f)=>ys(l,M,Fr,w,f)}):null;window.addEventListener("resize",Wd),Wd(),Qu();let Bc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,zc=null,hh=-1,up=Bc?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],F=f.map(function(ut){let Mt=document.createElement("canvas"),Bt=96,Tt=Bt/2,_e=Mt.getContext("2d");Mt.width=Mt.height=Bt;let dn=function(It,zn,Je,wn,Sn){let yi=_e.createRadialGradient(0,0,0,0,0,Je);yi.addColorStop(0,wn),yi.addColorStop(.3,Sn),yi.addColorStop(1,"rgba(0,0,0,0)"),_e.save(),_e.translate(Tt,Tt),_e.scale(It,zn),_e.fillStyle=yi,_e.beginPath(),_e.arc(0,0,Je,0,6.2832),_e.fill(),_e.restore()};return _e.globalCompositeOperation="lighter",dn(1,1,Tt*.5,"#ffffff",ut),dn(1,.085,Tt,"#ffffff",ut),dn(.085,1,Tt,"#ffffff",ut),Mt}),K=[],$=1,ue=0,ne=0,Se=!0,pe=0,me=Math.random(),qe=0,Ve=0,it=0,tt=function(){$=Math.min(c?1.25:1.5,window.devicePixelRatio||1),ue=innerWidth,ne=innerHeight,l.width=Math.round(ue*$),l.height=Math.round(ne*$),Se=!0};tt(),window.addEventListener("resize",tt);let Te=(ut,Mt)=>ut+(Mt-ut)*Math.random(),xt=(Bc===2?120:64)*(c?.6:1),Fn=Bc===2?1.3:1;function Ft(ut,Mt){let Bt=ut[2]-ut[0],Tt=ut[3]-ut[1],_e=Mt%1*2*(Bt+Tt);return _e<Bt?[_e-Bt/2,-Tt/2]:_e<Bt+Tt?[Bt/2,_e-Bt-Tt/2]:_e<2*Bt+Tt?[Bt/2-(_e-Bt-Tt),Tt/2]:[-Bt/2,Tt/2-(_e-2*Bt-Tt)]}return{stoss(ut){let Mt=ut[2]-ut[0],Bt=ut[3]-ut[1],Tt=Math.hypot(Mt,Bt)/2;Ve=(ut[0]+ut[2])/2,it=(ut[1]+ut[3])/2;for(let _e=0;_e<xt;_e++){let dn=Math.random()*6.2832,It=Te(.42,1.12)*Tt*(Math.random()<.2?1.2:1),zn=Te(1.7,2.6);K.push({x:Math.cos(dn)*Mt*.04,y:Math.sin(dn)*Bt*.04,vx:Math.cos(dn)*It*zn,vy:Math.sin(dn)*It*zn*.8-Te(0,30),zug:zn,fall:Te(18,46)*Fn,r:Te(8,17)*(Math.random()<.14?1.6:1)*Fn*(c?.8:1),alt:-Te(0,.12),leben:Te(1.3,2.5),f:_e%f.length,ph:Math.random()*6.28,fl:Te(7,15),a:Te(.65,1)})}},bild(ut,Mt,Bt){if(Mt&&(Ve=(Mt[0]+Mt[2])/2,it=(Mt[1]+Mt[3])/2),Mt&&Bt){if(pe-=ut,pe<=0){pe=(Bc===2?.1:.2)*Te(.5,1.5);let Tt;if(Math.random()<.45){let _e=Math.random()*6.2832,dn=c?12.5:14.4,It=Math.min(Mt[2]-Mt[0],dn*22)/2+Te(6,22),zn=dn*1.25+Te(6,16);Tt=[Math.cos(_e)*It,(Mt[3]-Mt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-dn*1.25+Math.sin(_e)*zn]}else Tt=Ft(Mt,Math.random());K.push({x:Tt[0],y:Tt[1],vx:Tt[0]*.012,vy:Tt[1]*.012-4,zug:1,fall:0,r:Te(8,15)*Fn*(c?.8:1),alt:0,leben:Te(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:Te(5,9),a:Te(.6,.95)})}if(Bc===2&&(me=(me+ut/4.4)%1,qe-=ut,qe<=0)){qe=.014;let Tt=Ft(Mt,me);K.push({x:Tt[0],y:Tt[1],vx:0,vy:0,zug:1,fall:0,r:Te(9,15),alt:0,leben:Te(.4,.7),f:Math.random()<.5?7:Math.floor(me*7),ph:0,fl:0,a:.85})}}if(!K.length){Se||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),Se=!0);return}Se=!1,M.setTransform($,0,0,$,0,0),M.clearRect(0,0,ue,ne),M.globalCompositeOperation="lighter",K.length>320&&K.splice(0,K.length-320);for(let Tt=K.length-1;Tt>=0;Tt--){let _e=K[Tt];if(_e.alt+=ut,_e.alt>=_e.leben){K.splice(Tt,1);continue}if(_e.alt<0)continue;let dn=Math.exp(-ut*_e.zug);_e.vx*=dn,_e.vy=_e.vy*dn+_e.fall*ut,_e.x+=_e.vx*ut,_e.y+=_e.vy*ut;let It=_e.alt/_e.leben,zn=_e.a*Math.min(1,_e.alt*14)*(It>.55?1-(It-.55)/.45:1)*(_e.fl?.62+.38*Math.sin(_e.ph+_e.alt*_e.fl):1),Je=_e.r*(1-.35*It);zn<=.01||(M.globalAlpha=zn,M.drawImage(F[_e.f],Ve+_e.x-Je,it+_e.y-Je,Je*2,Je*2))}M.globalAlpha=1}}})():null,hp=new tl,kc=U,fp=!0,dp=!document.hidden,Wt=0,Oc=null,fh=-99,pp=null,dh=0,vg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){dp=!document.hidden,dp&&(hp.getDelta(),ph(1500),gn.letzt=0,requestAnimationFrame(xp))}),window.addEventListener("resize",function(){ph(1500)});let mp=g(),oa=g(),Hc=g(),gp=g(),no=new Vi,dx=new Vi,px=new Vi,mx=new rs,vp=g(),gx=new Vi;function vx(l,M){let w=1-v(-1.5,1.5,l),f=M&&Qn<G.zuend?1-v(ze+.0015,G.zuend-.005,Qn):0,F=M?1-f:1;Ot.a.material.uniforms.uDa.value=F,Ot.b.visible=f>.002,Ot.b.material.uniforms.uDa.value=f,Jt.a.visible=w*F>.001,Jt.a.material.uniforms.uHell.value=w*F,Jt.b.visible=w*f>.002,Jt.b.material.uniforms.uHell.value=w*f,f>.002&&(vp.set(0,-l,0),[Ot.b,Jt.b].forEach(function(K){K.quaternion.copy(Sl),K.position.copy(vp).applyQuaternion(Sl).negate().add(vp)})),rn.quaternion.copy(M?Sl:gx)}function xp(){if(!dp)return;requestAnimationFrame(xp);let l=Math.min(hp.getDelta(),.05);if(bs)return;Wt+=l,Qn<0?(kr=Ka,wc=kr):kr+=(Ka-kr)*(1-Math.exp(-l*6.5)),Math.abs(Ka-kr)<2e-5&&(kr=Ka),Qn=ke(kr),Ku=qt(kr),er+=((kr-wc)/Math.max(l,.001)-er)*(1-Math.exp(-l*8)),wc=kr;let M=gg?gg(Ku):0,w=Fd(Qn)+M,f=Mc(Qn)+M;I(f,fp?9:l),dh+=((f-(pp===null?f:pp))/Math.max(l,.001)-dh)*(1-Math.exp(-l*10)),pp=f,We.uZug.value=x(dh*.11,-1.3,1.3),We.uFront.value=f,We.uZeit.value=Wt,Gu.uniforms.uZeit.value=Wt%10,We.uPuls.value*=Math.exp(-l*2.2),We.uFluss.value+=l*(.85+1.25*Math.max(0,dh)),We.uNebel.value=1-v(-3,2,f),rn.visible=We.uNebel.value>.001,ia+=($a-ia)*(1-Math.exp(-l*3.5)),ya+=(Ja-ya)*(1-Math.exp(-l*3.5)),Po+=((Qa?1:0)-Po)*(1-Math.exp(-l*5)),We.uMausAn.value=Po,Qa&&We.uMaus.value.set($a,-Ja),ja*=Math.exp(-l*1.4),Tc+=(ja-Tc)*(1-Math.exp(-l*5));let F=x(ia+Tc,-1.4,1.4);Ov(kr,F),kv(),Oc===null?f>=0&&i.classList.add("lw-gebrochen"):Oc<0&&f>=0?(fh=Wt,i.classList.add("lw-gebrochen"),We.uWelle0.value.set(wi.x,wi.y,wi.z,Wt),Mn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&Oc>=-.3&&i.classList.remove("lw-gebrochen"),Oc=f,vg!==null&&(fh=Wt-vg,We.uWelle0.value.set(wi.x,wi.y,wi.z,fh));let K=Wt-fh,$=K<6?Math.exp(-K*1.7):0,ue=K<2?Math.exp(-K*11):0,ne=K<3?Math.exp(-K*2.4)*(1-Math.exp(-K*22)):0,Se=v(-2,-1.3,f),pe=v(-1.5,-1,f)*(1-v(14,22,f)),me=.44*(1-v(-1.6,-.9,f)),qe=Math.exp(-Math.pow((f+.86)/.1,2));Ao.material.uniforms.uZeichne.value=Se,Ao.material.uniforms.uAn.value=1-v(12,20,f)*.9+qe*1.5,Ao.visible=Se>0&&f<24,Os.uniforms.uLicht.value=pe,pl.uniforms.uLicht.value=pe,Os.uniforms.uBruch.value=$,Os.uniforms.uGlut.value=v(dt-2.5,dt+.1,f)*(1-v(10,20,f)*.7)+$*1.2,Os.uniforms.uFarbig.value=v(-.1,.3,f),va.visible=vc.visible=pe>.002,Xa.material.uniforms.uInnen.value=x((f-dt)/-dt,0,1)*1.15,Xa.visible=f>dt&&f<26;let Ve=v(-2,-1.3,f)*(1-v(.6,3.5,f)),it=U+(Math.sin(Wt*.5)*.012+ia*.13)*Ve;Math.abs(it-kc)>1e-5&&(kc+=(it-kc)*(1-Math.exp(-l*7)),gl(kc)),rr.rotation.z=kc-U+me,rr.rotation.x=ya*.1*Ve,rr.rotation.y=Math.sin(Wt*.3)*.03+ia*.06*Ve,Yn.material.uniforms.uBruch.value=$,Yn.material.uniforms.uGrell.value=ue,Yn.material.uniforms.uRest.value=v(-.05,.4,f)*(1-v(3,7,f)),Yn.visible=f>-.1&&f<8,Br.material.uniforms.uR.value=K*.16,Br.material.uniforms.uA.value=K<5?Math.exp(-K*1.1)*1.4:0,Br.visible=K<5,We.bandHell.value=1+$*.9;let tt=-1,Te=-1,xt=0,Fn=0;if(Nt.forEach((Je,wn)=>{let Sn=x((f-Je.oben_s)/(Je.unten_s+.4-Je.oben_s),0,1),yi=v(Je.s+1,Je.s+2.6,w),En=v(Je.oben_s-2.2,Je.oben_s-.3,f);Je.auf=Sn,Je.fern=yi,Je.flaeche.uAuf.value=Sn,Je.schein.uAn.value=v(.1,1,Sn),Je.rahmen.uZeichne.value=En,Je.rahmen.uAn.value=1-.8*v(.05,.9,Sn),Je.gruppe.visible=En>0&&w<Je.s+9,Sn>.985&&yi<.03&&(tt=wn),Sn>.3&&yi<.6&&(Te=wn),Sn>.805&&!Je.fertig?(Je.fertig=!0,Oc!==null&&er>1e-5&&(Je.moment=Wt,We.uWelle0.value.set(ft,-Je.s,0,Wt),We.uWelle1.value.set(ft,-Je.s,0,Wt),Mn.ereignis("werk",wn),hh=wn)):Sn<.5&&(Je.fertig=!1);let Tn=Wt-Je.moment,Ti=Tn<3?Math.exp(-Tn*3.2)*(1-Math.exp(-Tn*30)):0;Je.flaeche.uBlitz.value=Ti,Je.schein.uAn.value*=1+2.6*Ti,Je.ring.visible=Tn<4.5,Je.ring.visible&&(Je.ring.material.uniforms.uR.value=Tn*.2+.12,Je.ring.material.uniforms.uA.value=Math.exp(-Tn*1.2)*1.1),xt=Math.max(xt,Ti),Fn=Math.max(Fn,Tn<3?Math.exp(-Tn*2.6)*(1-Math.exp(-Tn*22)):0);let Qi=tt===wn?1:0;Je.gruppe.rotation.y+=(ia*.09*Qi-Je.gruppe.rotation.y)*(1-Math.exp(-l*4)),Je.gruppe.rotation.x+=(ya*.06*Qi-Je.gruppe.rotation.x)*(1-Math.exp(-l*4))}),f>xn[0]-9&&!Za.length&&(Za=Dd.map(Je=>ku(Je,0))),tt===0&&Za.length){Vu+=l;let Je=Nt[0].flaeche;Vu>4.2?(Je.uBild.value=Za[Hu],Hu=(Hu+1)%Za.length,Je.uBild2.value=Za[Hu],Je.uMisch.value=0,Vu=0):Je.uBild2.value!==Ou&&(Je.uMisch.value=v(3,4.2,Vu))}if(f>xn[1]-12&&Lv(),$r){let Je=Nt[1].auf>.5&&Nt[1].fern<.6;if(Je&&$r.paused){let Sn=$r.play();Sn&&Sn.catch&&Sn.catch(function(){})}else!Je&&!$r.paused&&$r.pause();let wn=Nt[1].flaeche;wn.uMisch.value+=((yc&&Je?1:0)-wn.uMisch.value)*(1-Math.exp(-l*3))}let Ft=aa>0&&Wt-aa>=0&&Wt-aa<2?Math.exp(-(Wt-aa)*9)*.6:0;os.strength=.5+.22*v(.3,1,Qn)+ue*.9+$*.2+xt*.45+Ft*.5,Gu.uniforms.uSaum.value=7e-4*v(-.5,.5,f)+$*.012+Math.min(.004,Math.abs(er)*.02)*v(-.6,.4,f);let ut=xm(w),Mt=Wt-aa,Bt=aa>0&&Mt>=0&&Mt<3?Math.exp(-Mt*2.6)*(1-Math.exp(-Mt*22)):0,Tt=fm(w)+ne*1.3+Fn*.55+Bt*.45,_e=dm(w)+F*.3*ut+Math.sin(Wt*.17)*.015*ut,dn=pm(w)-ya*.5*ut+Math.sin(Wt*.23)*.03*ut;if(oa.set(vm(w)+Math.sin(_e)*Tt,-w+dn,Math.cos(_e)*Tt),yl.set(gm(w)+F*.42*ut,-w-mm(w)-v(Oe-6,Oe-1,w)*ch-ya*.2*ut,0),ne>.001&&(oa.x+=Math.sin(K*41)*.05*ne,oa.y+=Math.cos(K*53)*.05*ne),Bt>.001&&(oa.x+=Math.sin(Mt*37)*.025*Bt,oa.y+=Math.cos(Mt*47)*.03*Bt),c){let Je=Nt[0],wn=v(ir-.2,ir+1.3,f)*(1-v(Je.oben_s-7,Je.oben_s-3.2,f))*1.05;oa.x-=wn,yl.x-=wn}{let Je=v(.15,.85,de(Qn)),wn=Qn>=ze,Sn=Je*Po*(1-v(G.eng[0],G.zuend-.002,Qn));no.identity(),gp.set(0,1,0),Je>.001&&Qn<G.zuend&&(Hc.set(0,-f,0),wn||no.slerp(dx.copy(Sl).invert(),Je),no.multiply(px.setFromEuler(mx.set(ya*.05*Sn,ia*.07*Sn,0))),oa.sub(Hc).applyQuaternion(no).add(Hc),yl.sub(Hc).applyQuaternion(no).add(Hc),gp.applyQuaternion(no)),vx(f,wn)}Ze.position.copy(oa),Ze.up.copy(gp),Ze.lookAt(yl),rn.position.copy(oa),We.uFokus.value=oa.distanceTo(yl);let It=v(G.zuend-.004,G.zuend+.004,Qn)*(1-v(xe-.01,xe+.02,Qn));Ze.rotateZ(x(er*1.4,-.07,.07)*(1-.7*v(1,6,w))*(1-It)-F*.055*ut*(1-.6*It));let zn=vl+x(Math.abs(er)*70,0,7)+ne*6+Fn*3.5+Bt*2.5;Math.abs(Ze.fov-zn)>.01&&(Ze.fov+=(zn-Ze.fov)*(1-Math.exp(-l*6)),Ze.updateProjectionMatrix()),Al&&(Qr.t=Ku,Qr.dt=l,Qr.zeit=Wt,Qr.front=f,Qr.tau=w,Qr.neig=F,Qr.zx=ia,Qr.zy=ya,Qr.tempo=er,Qr.pp=kr,Qr.p=Qn,Qr.hoch=Ze.aspect<.8,Qr.seit=Ze.aspect,Qr.ton=Mn,Al.bild(Qr)),Ze.updateMatrixWorld(),hx(l,Qn,f),fx(l,f);for(let Je=0;Je<Ml.length;Je++){let wn=Ml[Je];wn.wo&&wn.zeige(wn.wo())}if(zc=null,kd.forEach((Je,wn)=>{let Sn=Nt[wn],yi=Te===wn;if(yi){Sn.gruppe.updateMatrixWorld();let En=1e9,Tn=1e9,Ti=-1e9,Qi=-1e9;for(let jr=0;jr<4;jr++){mp.set((jr%2?.5:-.5)*Sn.b,(jr<2?.5:-.5)*Sn.h,0).applyMatrix4(Sn.gruppe.matrixWorld).project(Ze);let es=(mp.x*.5+.5)*innerWidth,Ai=(-mp.y*.5+.5)*innerHeight;En=Math.min(En,es),Tn=Math.min(Tn,Ai),Ti=Math.max(Ti,es),Qi=Math.max(Qi,Ai)}Je.style.left=En+"px",Je.style.top=Tn+"px",Je.style.width=Ti-En+"px",Je.style.height=Qi-Tn+"px",zc=[En,Tn,Ti,Qi]}Je.hidden===yi&&(Je.hidden=!yi,!yi&&ba&&ba.classList.remove("lw-tauchen"))}),up&&(hh>=0&&(zc&&Te===hh&&up.stoss(zc),hh=-1),up.bild(l,zc,Te>=0&&Nt[Te].fertig&&!bs)),Sc){let Je=performance.now(),wn=Je-Am,Sn=!Bd&&Qn<.02,yi=Je<zd&&wn>250,En=Io>.5&&Qn<ze,Tn=(Sn||yi||wn>(En?900:1800)&&Qn<Wu-.04)&&!bs&&Qn<Wu-.005;if(Sc.classList.toggle("lw-an",Tn),Sc.classList.toggle("lw-gross",Sn||yi||En&&wn>2600),Nd){let Ti=Sn?"Nach unten scrollen":Te>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Nd.textContent!==Ti&&(Nd.textContent=Ti)}}Qn<Wu-.01&&(ra*=Math.exp(-l*.8)),Mn.stille(ra),Mn.takt(l,Qn,er,f>=0,v(.86,Wu+.02,Qn)),va.visible&&(_c.forEach(Je=>{Je.userData.s=Je.visible,Je.visible=!1}),re.setRenderTarget(gc),re.clear(),re.render(ct,Ze),re.setRenderTarget(null),_c.forEach(Je=>{Je.visible=Je.userData.s})),Co.render(l),fp&&(fp=!1,i.classList.add("lw-bereit"),ph(c?5e3:3500),setTimeout(function(){Za.length||(Za=Dd.map((wn,Sn)=>ku(wn,Sn*450)))},3200)),xx()}let gn={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function ph(l){gn.ruhBis=Math.max(gn.ruhBis,performance.now()+l),gn.t=0,gn.n=0}function _p(l){let M=gn.stufe,w=Ye[M],f=Ye[l],F=performance.now();if(l>M&&F-gn.hochZeit<2e4&&(gn.gesperrt[M]=!0),l<M&&(gn.hochZeit=F),gn.stufe=l,gn.gut=0,gn.schlecht=0,gn.wechsel++,i.setAttribute("data-lw-stufe",l),We.uMenge.value=f.menge,f.pr!==w.pr||f.schein!==w.schein){wt=f.schein,re.setPixelRatio(f.pr);let K=Qn;Wd(),Qn=K,wc=K}ph(1500)}function xx(){let l=performance.now(),M=gn.letzt?(l-gn.letzt)/1e3:0;if(gn.letzt=l,!M||l<gn.ruhBis){gn.t=0,gn.n=0;return}if(M>.2){gn.t=0,gn.n=0;return}if(gn.t+=M,gn.n++,gn.t<2)return;let w=gn.n/gn.t;gn.bps=w,gn.t=0,gn.n=0,gn.pruef&&(w<gn.pruef*1.1&&(gn.fest=!0),gn.pruef=0),w<(c?42:30)?(gn.gut=0,++gn.schlecht>=(c?2:3)&&gn.stufe<Ye.length-1&&!gn.fest&&(_p(gn.stufe+1),gn.pruef=w)):w>50?(gn.schlecht=0,++gn.gut>=(c?8:5)&&gn.stufe>0&&!gn.gesperrt[gn.stufe-1]&&(gn.fest=!1,_p(gn.stufe-1))):(gn.schlecht=0,gn.gut=0)}n.has("p")&&(Ls=x(parseFloat(n.get("p"))||0,0,Cn),Ka=Ls,Ec=ke(Ls));let yp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),_x={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(yp&&Ls===null){let l=zr.find(M=>M.ort===yp[1])||zr.find(M=>M.ort===_x[yp[1]]);l&&l.von>0&&(Xu((l.von+l.bis)/2,!0),Qu(),Bd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Qn,pp:kr,t3:Ku,ppMax:Cn,pS:At,ort:ym(Math.max(0,kr)),tau:Fd(Math.max(0,Qn)),front:We.uFront.value,leicht:c,abstand:Ud,ton:Mn.zustand(),pegel:Mn.pegel(),voraus:Mn.voraus?Mn.voraus():null,tonAn:Mn.laeuft(),leiser:Mn.leiser(),neigung:ia+Tc,sEin:dt,funke:[$i.x,$i.y,$i.z],punktOk:Kv}},wolke:function(){return P.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return fr.map(l=>[+P[l].vz.toFixed(2),+(P[l].g-P[l].reise).toFixed(3),+P[l].t.toFixed(2),Math.round(P[l].sx),Math.round(P[l].sy),P[l].zeigen?1:0,+P[l].lbl.toFixed(2),+(P[l].nah||0).toFixed(2),(P[l].spruch||"").replace(/<[^>]+>/g,""),+(P[l].bew||0).toFixed(2),P[l].schweif])},wolkeStand:function(){return{g:(Mc(Math.max(0,Qn))-kt)/(bt-kt),geburt:de(Math.max(0,Qn)),wunschLetzt:El,wunschAb:Yd,zeit:Wt,roh:Nm(Math.max(0,Qn)),dehnF:Ws.f}},roh:function(l){return Nm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Lo.toFixed(2)};return fr.forEach(M=>{let w=P[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Wt){l.sperre++;return}if(!(w.g-w.reise-Kd>.035)){l.baldLos++;return}if(!np(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return fr.forEach(M=>{let w=P[M],f=w.schild;if(!f||!f.da)return;let F=+f.el.style.opacity;if(!(F>.05))return;let K=f.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+F.toFixed(2),x0:Math.round(K.left),y0:Math.round(K.top),x1:Math.round(K.right),y1:Math.round(K.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(Ss),funke:[Math.round(Jr),Math.round(Sa)],tempo:+Lo.toFixed(3),g:+Kd.toFixed(3),winkel:+Vm.toFixed(3),punkte:P.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Do.toFixed(3),kEng:+Sr.toFixed(3),koll:+Xs.toFixed(3),rRing:+ih.toFixed(3),ring:Bn.visible,front:+We.uFront.value.toFixed(3),sZuend:k,zuendZeit:aa,strahl:$t.visible,eingemuendet:+ug.toFixed(2),funke:[si.visible,+si.material.uniforms.uStark.value.toFixed(3),+si.scale.x.toFixed(4)],zufluesse:Ui.map(l=>[+Ne(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:$t.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:Qn>=ze,umweltGedreht:Ot.b.visible?+Ot.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Ye[gn.stufe];return{stufe:gn.stufe,von:Ye.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(gn.bps),wechsel:gn.wechsel,gesperrt:Object.keys(gn.gesperrt).join(",")}},stufe:function(l){return _p(x(l|0,0,Ye.length-1)),Ye[gn.stufe]},szene:ct,oeffne:Rm,zu:Yu,klang:Mn,schild:Rc,schilder:Ml,kamera:Ze,zeiger:function(l,M){$a=l,Ja=M,Qa=!0,Hd=!0,Cm+=.05},setze:function(l,M){if(l===null){Ls=null,Qu();return}Ls=x(+l||0,0,Cn),Ka=Ls,Ec=ke(Ls),M&&(kr=Ls,Qn=Ec,wc=Ls)}},(function(){let M=[],w=[],f=null;try{ct.traverse(function(F){F.visible||(M.push(F),F.visible=!0),F.frustumCulled&&(w.push(F),F.frustumCulled=!1)}),f=new lr(32,32,{type:Zr}),re.setRenderTarget(f),re.render(ct,Ze)}catch(F){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",F)}finally{try{re.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(F){F.visible=!1}),w.forEach(function(F){F.frustumCulled=!0})}})(),requestAnimationFrame(xp)})();
