/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var r2=0,Kp=1,s2=2;var $p=1,Jp=2,ia=3,Es=0,qi=1,Mi=2,Gs=0,Wo=1,Ws=2,Qp=3,jp=4,go=5,lo=100,a2=101,o2=102,l2=103,c2=104,u2=200,vo=201,h2=202,f2=203,ch=204,na=205,d2=206,p2=207,m2=208,g2=209,v2=210,x2=211,_2=212,y2=213,M2=214,Nh=0,kh=1,Oh=2,qo=3,Hh=4,Vh=5,Gh=6,Wh=7,em=0,b2=1,S2=2,qs=0,qh=1,Xh=2,Zh=3,Yh=4,w2=5,Kh=6,dc=7;var tm=300,tl=301,nl=302,$h=303,Jh=304,zu=306,ec=1e3,oo=1001,tc=1002,Pr=1003,E2=1004;var Uu=1005;var Bi=1006,Qh=1007;var As=1008;var ra=1009,nm=1010,im=1011,pc=1012,jh=1013,xo=1014,Rs=1015,Xi=1016,ef=1017,tf=1018,il=1020,rm=35902,sm=1021,am=1022,rs=1023,om=1024,lm=1025,Go=1026,Xo=1027,cm=1028,nf=1029,um=1030,rf=1031;var sf=1033,Bu=33776,Nu=33777,ku=33778,Ou=33779,af=35840,of=35841,lf=35842,cf=35843,uf=36196,hf=37492,ff=37496,df=37808,pf=37809,mf=37810,gf=37811,vf=37812,xf=37813,_f=37814,yf=37815,Mf=37816,bf=37817,Sf=37818,wf=37819,Ef=37820,Tf=37821,Hu=36492,Af=36494,Rf=36495,hm=36283,Cf=36284,Pf=36285,If=36286;var fu=2300,uh=2301,lh=2302,Bp=2400,Np=2401,kp=2402;var T2=3200,A2=3201;var R2=0,C2=1,za="",Ei="srgb",Zo="srgb-linear",du="linear",ci="srgb";var Vo=7680;var Op=519,P2=512,I2=513,L2=514,fm=515,F2=516,D2=517,z2=518,U2=519,Hp=35044,Cs=35048;var dm="300 es",ta=2e3,pu=2001,Ia=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ar=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hp=Math.PI/180,hh=180/Math.PI;function mc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ar[i&255]+Ar[i>>8&255]+Ar[i>>16&255]+Ar[i>>24&255]+"-"+Ar[e&255]+Ar[e>>8&255]+"-"+Ar[e>>16&15|64]+Ar[e>>24&255]+"-"+Ar[t&63|128]+Ar[t>>8&255]+"-"+Ar[t>>16&255]+Ar[t>>24&255]+Ar[n&255]+Ar[n>>8&255]+Ar[n>>16&255]+Ar[n>>24&255]).toLowerCase()}function Yn(i,e,t){return Math.max(e,Math.min(t,i))}function D3(i,e){return(i%e+e)%e}function fp(i,e,t){return(1-t)*i+t*e}function ru(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yn(this.x,e.x,t.x),this.y=Yn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yn(this.x,e,t),this.y=Yn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class i{constructor(e,t,n,r,s,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d)}set(e,t,n,r,s,a,o,c,d){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],v=n[7],x=n[2],_=n[5],w=n[8],A=r[0],y=r[3],p=r[6],k=r[1],z=r[4],P=r[7],J=r[2],X=r[5],Q=r[8];return s[0]=a*A+o*k+c*J,s[3]=a*y+o*z+c*X,s[6]=a*p+o*P+c*Q,s[1]=d*A+u*k+v*J,s[4]=d*y+u*z+v*X,s[7]=d*p+u*P+v*Q,s[2]=x*A+_*k+w*J,s[5]=x*y+_*z+w*X,s[8]=x*p+_*P+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*s*u+n*o*c+r*s*d-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=u*a-o*d,x=o*c-u*s,_=d*s-a*c,w=t*v+n*x+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=v*A,e[1]=(r*d-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-o*t)*A,e[6]=_*A,e[7]=(n*c-d*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-r*d,r*c,-r*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(dp.makeScale(e,t)),this}rotate(e){return this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dp=new Un;function pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B2(){let i=nc("canvas");return i.style.display="block",i}var Rg={};function rl(i){i in Rg||(Rg[i]=!0,console.warn(i))}function N2(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function k2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function O2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Cg=new Un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pg=new Un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z3(){let i={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ci&&(r.r=Pa(r.r),r.g=Pa(r.g),r.b=Pa(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ci&&(r.r=Ql(r.r),r.g=Ql(r.g),r.b=Ql(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===za?du:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zo]:{primaries:e,whitePoint:n,transfer:du,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:n,transfer:ci,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),i}var jn=z3();function Pa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ql(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kl,fh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kl===void 0&&(kl=nc("canvas")),kl.width=e.width,kl.height=e.height;let n=kl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Pa(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pa(t[n]/255)*255):t[n]=Pa(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U3=0,mu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U3++}),this.uuid=mc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pp(r[a].image)):s.push(pp(r[a]))}else s=pp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function pp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B3=0,Vi=class i extends Ia{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oo,r=oo,s=Bi,a=As,o=rs,c=ra,d=i.DEFAULT_ANISOTROPY,u=za){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B3++}),this.uuid=mc(),this.name="",this.source=new mu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Un,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case oo:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case oo:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vi.DEFAULT_IMAGE=null;Vi.DEFAULT_MAPPING=tm;Vi.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,d=c[0],u=c[4],v=c[8],x=c[1],_=c[5],w=c[9],A=c[2],y=c[6],p=c[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(w-y)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(w+y)<.1&&Math.abs(d+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let z=(d+1)/2,P=(_+1)/2,J=(p+1)/2,X=(u+x)/4,Q=(v+A)/4,ne=(w+y)/4;return z>P&&z>J?z<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(z),r=X/n,s=Q/n):P>J?P<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(P),n=X/r,s=ne/r):J<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(J),n=Q/s,r=ne/s),this.set(n,r,s,t),this}let k=Math.sqrt((y-w)*(y-w)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(k)<.001&&(k=1),this.x=(y-w)/k,this.y=(v-A)/k,this.z=(x-u)/k,this.w=Math.acos((d+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yn(this.x,e.x,t.x),this.y=Yn(this.y,e.y,t.y),this.z=Yn(this.z,e.z,t.z),this.w=Yn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yn(this.x,e,t),this.y=Yn(this.y,e,t),this.z=Yn(this.z,e,t),this.w=Yn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends Ia{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bn(0,0,e,t),this.scissorTest=!1,this.viewport=new Bn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Vi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends dh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gu=class extends Vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pr,this.minFilter=Pr,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ph=class extends Vi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pr,this.minFilter=Pr,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],d=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],_=s[a+1],w=s[a+2],A=s[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=_,e[t+2]=w,e[t+3]=A;return}if(v!==A||c!==x||d!==_||u!==w){let y=1-o,p=c*x+d*_+u*w+v*A,k=p>=0?1:-1,z=1-p*p;if(z>Number.EPSILON){let J=Math.sqrt(z),X=Math.atan2(J,p*k);y=Math.sin(y*X)/J,o=Math.sin(o*X)/J}let P=o*k;if(c=c*y+x*P,d=d*y+_*P,u=u*y+w*P,v=v*y+A*P,y===1-o){let J=1/Math.sqrt(c*c+d*d+u*u+v*v);c*=J,d*=J,u*=J,v*=J}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],d=n[r+2],u=n[r+3],v=s[a],x=s[a+1],_=s[a+2],w=s[a+3];return e[t]=o*w+u*v+c*_-d*x,e[t+1]=c*w+u*x+d*v-o*_,e[t+2]=d*w+u*_+o*x-c*v,e[t+3]=u*w-o*v-c*x-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(r/2),v=o(s/2),x=c(n/2),_=c(r/2),w=c(s/2);switch(a){case"XYZ":this._x=x*u*v+d*_*w,this._y=d*_*v-x*u*w,this._z=d*u*w+x*_*v,this._w=d*u*v-x*_*w;break;case"YXZ":this._x=x*u*v+d*_*w,this._y=d*_*v-x*u*w,this._z=d*u*w-x*_*v,this._w=d*u*v+x*_*w;break;case"ZXY":this._x=x*u*v-d*_*w,this._y=d*_*v+x*u*w,this._z=d*u*w+x*_*v,this._w=d*u*v-x*_*w;break;case"ZYX":this._x=x*u*v-d*_*w,this._y=d*_*v+x*u*w,this._z=d*u*w-x*_*v,this._w=d*u*v+x*_*w;break;case"YZX":this._x=x*u*v+d*_*w,this._y=d*_*v+x*u*w,this._z=d*u*w-x*_*v,this._w=d*u*v-x*_*w;break;case"XZY":this._x=x*u*v-d*_*w,this._y=d*_*v-x*u*w,this._z=d*u*w+x*_*v,this._w=d*u*v+x*_*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],d=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(u-c)*_,this._y=(s-d)*_,this._z=(a-r)*_}else if(n>o&&n>v){let _=2*Math.sqrt(1+n-o-v);this._w=(u-c)/_,this._x=.25*_,this._y=(r+a)/_,this._z=(s+d)/_}else if(o>v){let _=2*Math.sqrt(1+o-n-v);this._w=(s-d)/_,this._x=(r+a)/_,this._y=.25*_,this._z=(c+u)/_}else{let _=2*Math.sqrt(1+v-n-o);this._w=(a-r)/_,this._x=(s+d)/_,this._y=(c+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+r*d-s*c,this._y=r*u+a*c+s*o-n*d,this._z=s*u+a*d+n*c-r*o,this._w=a*u-n*o-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let _=1-t;return this._w=_*a+t*this._w,this._x=_*n+t*this._x,this._y=_*r+t*this._y,this._z=_*s+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),v=Math.sin((1-t)*u)/d,x=Math.sin(t*u)/d;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},re=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ig.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ig.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*d+a*v-o*u,this.y=n+c*u+o*d-s*v,this.z=r+c*v+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yn(this.x,e.x,t.x),this.y=Yn(this.y,e.y,t.y),this.z=Yn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yn(this.x,e,t),this.y=Yn(this.y,e,t),this.z=Yn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mp.copy(this).projectOnVector(e),this.sub(mp)}reflect(e){return this.sub(mp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mp=new re,Ig=new Ti,co=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ks.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ks.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ks.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ks):ks.fromBufferAttribute(s,a),ks.applyMatrix4(e.matrixWorld),this.expandByPoint(ks);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),B0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),B0.copy(n.boundingBox)),B0.applyMatrix4(e.matrixWorld),this.union(B0)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ks),ks.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(su),N0.subVectors(this.max,su),Ol.subVectors(e.a,su),Hl.subVectors(e.b,su),Vl.subVectors(e.c,su),eo.subVectors(Hl,Ol),to.subVectors(Vl,Hl),No.subVectors(Ol,Vl);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-No.z,No.y,eo.z,0,-eo.x,to.z,0,-to.x,No.z,0,-No.x,-eo.y,eo.x,0,-to.y,to.x,0,-No.y,No.x,0];return!gp(t,Ol,Hl,Vl,N0)||(t=[1,0,0,0,1,0,0,0,1],!gp(t,Ol,Hl,Vl,N0))?!1:(k0.crossVectors(eo,to),t=[k0.x,k0.y,k0.z],gp(t,Ol,Hl,Vl,N0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ks).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ks).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ea=[new re,new re,new re,new re,new re,new re,new re,new re],ks=new re,B0=new co,Ol=new re,Hl=new re,Vl=new re,eo=new re,to=new re,No=new re,su=new re,N0=new re,k0=new re,ko=new re;function gp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ko.fromArray(i,s);let o=r.x*Math.abs(ko.x)+r.y*Math.abs(ko.y)+r.z*Math.abs(ko.z),c=e.dot(ko),d=t.dot(ko),u=n.dot(ko);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var N3=new co,au=new re,vp=new re,uo=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N3.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;au.subVectors(e,this.center);let t=au.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(au,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(au.copy(e.center).add(vp)),this.expandByPoint(au.copy(e.center).sub(vp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ta=new re,xp=new re,O0=new re,no=new re,_p=new re,H0=new re,yp=new re,Yo=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ta)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ta.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ta.copy(this.origin).addScaledVector(this.direction,t),Ta.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xp.copy(e).add(t).multiplyScalar(.5),O0.copy(t).sub(e).normalize(),no.copy(this.origin).sub(xp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(O0),o=no.dot(this.direction),c=-no.dot(O0),d=no.lengthSq(),u=Math.abs(1-a*a),v,x,_,w;if(u>0)if(v=a*c-o,x=a*o-c,w=s*u,v>=0)if(x>=-w)if(x<=w){let A=1/u;v*=A,x*=A,_=v*(v+a*x+2*o)+x*(a*v+x+2*c)+d}else x=s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*c)+d;else x=-s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*c)+d;else x<=-w?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-c),s),_=-v*v+x*(x+2*c)+d):x<=w?(v=0,x=Math.min(Math.max(-s,-c),s),_=x*(x+2*c)+d):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-c),s),_=-v*v+x*(x+2*c)+d);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),_=-v*v+x*(x+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(xp).addScaledVector(O0,x),_}intersectSphere(e,t){Ta.subVectors(e.center,this.origin);let n=Ta.dot(this.direction),r=Ta.dot(Ta)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,d=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return d>=0?(n=(e.min.x-x.x)*d,r=(e.max.x-x.x)*d):(n=(e.max.x-x.x)*d,r=(e.min.x-x.x)*d),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,c=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,c=(e.min.z-x.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ta)!==null}intersectTriangle(e,t,n,r,s){_p.subVectors(t,e),H0.subVectors(n,e),yp.crossVectors(_p,H0);let a=this.direction.dot(yp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;no.subVectors(this.origin,e);let c=o*this.direction.dot(H0.crossVectors(no,H0));if(c<0)return null;let d=o*this.direction.dot(_p.cross(no));if(d<0||c+d>a)return null;let u=-o*no.dot(yp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class i{constructor(e,t,n,r,s,a,o,c,d,u,v,x,_,w,A,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d,u,v,x,_,w,A,y)}set(e,t,n,r,s,a,o,c,d,u,v,x,_,w,A,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=d,p[6]=u,p[10]=v,p[14]=x,p[3]=_,p[7]=w,p[11]=A,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Gl.setFromMatrixColumn(e,0).length(),s=1/Gl.setFromMatrixColumn(e,1).length(),a=1/Gl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,_=a*v,w=o*u,A=o*v;t[0]=c*u,t[4]=-c*v,t[8]=d,t[1]=_+w*d,t[5]=x-A*d,t[9]=-o*c,t[2]=A-x*d,t[6]=w+_*d,t[10]=a*c}else if(e.order==="YXZ"){let x=c*u,_=c*v,w=d*u,A=d*v;t[0]=x+A*o,t[4]=w*o-_,t[8]=a*d,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=_*o-w,t[6]=A+x*o,t[10]=a*c}else if(e.order==="ZXY"){let x=c*u,_=c*v,w=d*u,A=d*v;t[0]=x-A*o,t[4]=-a*v,t[8]=w+_*o,t[1]=_+w*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let x=a*u,_=a*v,w=o*u,A=o*v;t[0]=c*u,t[4]=w*d-_,t[8]=x*d+A,t[1]=c*v,t[5]=A*d+x,t[9]=_*d-w,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let x=a*c,_=a*d,w=o*c,A=o*d;t[0]=c*u,t[4]=A-x*v,t[8]=w*v+_,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=_*v+w,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*c,_=a*d,w=o*c,A=o*d;t[0]=c*u,t[4]=-v,t[8]=d*u,t[1]=x*v+A,t[5]=a*u,t[9]=_*v-w,t[2]=w*v-_,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k3,e,O3)}lookAt(e,t,n){let r=this.elements;return fs.subVectors(e,t),fs.lengthSq()===0&&(fs.z=1),fs.normalize(),io.crossVectors(n,fs),io.lengthSq()===0&&(Math.abs(n.z)===1?fs.x+=1e-4:fs.z+=1e-4,fs.normalize(),io.crossVectors(n,fs)),io.normalize(),V0.crossVectors(fs,io),r[0]=io.x,r[4]=V0.x,r[8]=fs.x,r[1]=io.y,r[5]=V0.y,r[9]=fs.y,r[2]=io.z,r[6]=V0.z,r[10]=fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],v=n[5],x=n[9],_=n[13],w=n[2],A=n[6],y=n[10],p=n[14],k=n[3],z=n[7],P=n[11],J=n[15],X=r[0],Q=r[4],ne=r[8],D=r[12],F=r[1],K=r[5],xe=r[9],ue=r[13],be=r[2],W=r[6],ye=r[10],Oe=r[14],Se=r[3],et=r[7],ft=r[11],Ge=r[15];return s[0]=a*X+o*F+c*be+d*Se,s[4]=a*Q+o*K+c*W+d*et,s[8]=a*ne+o*xe+c*ye+d*ft,s[12]=a*D+o*ue+c*Oe+d*Ge,s[1]=u*X+v*F+x*be+_*Se,s[5]=u*Q+v*K+x*W+_*et,s[9]=u*ne+v*xe+x*ye+_*ft,s[13]=u*D+v*ue+x*Oe+_*Ge,s[2]=w*X+A*F+y*be+p*Se,s[6]=w*Q+A*K+y*W+p*et,s[10]=w*ne+A*xe+y*ye+p*ft,s[14]=w*D+A*ue+y*Oe+p*Ge,s[3]=k*X+z*F+P*be+J*Se,s[7]=k*Q+z*K+P*W+J*et,s[11]=k*ne+z*xe+P*ye+J*ft,s[15]=k*D+z*ue+P*Oe+J*Ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],d=e[13],u=e[2],v=e[6],x=e[10],_=e[14],w=e[3],A=e[7],y=e[11],p=e[15];return w*(+s*c*v-r*d*v-s*o*x+n*d*x+r*o*_-n*c*_)+A*(+t*c*_-t*d*x+s*a*x-r*a*_+r*d*u-s*c*u)+y*(+t*d*v-t*o*_-s*a*v+n*a*_+s*o*u-n*d*u)+p*(-r*o*u-t*c*v+t*o*x+r*a*v-n*a*x+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=e[9],x=e[10],_=e[11],w=e[12],A=e[13],y=e[14],p=e[15],k=v*y*d-A*x*d+A*c*_-o*y*_-v*c*p+o*x*p,z=w*x*d-u*y*d-w*c*_+a*y*_+u*c*p-a*x*p,P=u*A*d-w*v*d+w*o*_-a*A*_-u*o*p+a*v*p,J=w*v*c-u*A*c-w*o*x+a*A*x+u*o*y-a*v*y,X=t*k+n*z+r*P+s*J;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/X;return e[0]=k*Q,e[1]=(A*x*s-v*y*s-A*r*_+n*y*_+v*r*p-n*x*p)*Q,e[2]=(o*y*s-A*c*s+A*r*d-n*y*d-o*r*p+n*c*p)*Q,e[3]=(v*c*s-o*x*s-v*r*d+n*x*d+o*r*_-n*c*_)*Q,e[4]=z*Q,e[5]=(u*y*s-w*x*s+w*r*_-t*y*_-u*r*p+t*x*p)*Q,e[6]=(w*c*s-a*y*s-w*r*d+t*y*d+a*r*p-t*c*p)*Q,e[7]=(a*x*s-u*c*s+u*r*d-t*x*d-a*r*_+t*c*_)*Q,e[8]=P*Q,e[9]=(w*v*s-u*A*s-w*n*_+t*A*_+u*n*p-t*v*p)*Q,e[10]=(a*A*s-w*o*s+w*n*d-t*A*d-a*n*p+t*o*p)*Q,e[11]=(u*o*s-a*v*s-u*n*d+t*v*d+a*n*_-t*o*_)*Q,e[12]=J*Q,e[13]=(u*A*r-w*v*r+w*n*x-t*A*x-u*n*y+t*v*y)*Q,e[14]=(w*o*r-a*A*r-w*n*c+t*A*c+a*n*y-t*o*y)*Q,e[15]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*x+t*o*x)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*c,d*c+r*o,0,d*o+r*c,u*o+n,u*c-r*a,0,d*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,d=s+s,u=a+a,v=o+o,x=s*d,_=s*u,w=s*v,A=a*u,y=a*v,p=o*v,k=c*d,z=c*u,P=c*v,J=n.x,X=n.y,Q=n.z;return r[0]=(1-(A+p))*J,r[1]=(_+P)*J,r[2]=(w-z)*J,r[3]=0,r[4]=(_-P)*X,r[5]=(1-(x+p))*X,r[6]=(y+k)*X,r[7]=0,r[8]=(w+z)*Q,r[9]=(y-k)*Q,r[10]=(1-(x+A))*Q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Gl.set(r[0],r[1],r[2]).length(),a=Gl.set(r[4],r[5],r[6]).length(),o=Gl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Os.copy(this);let d=1/s,u=1/a,v=1/o;return Os.elements[0]*=d,Os.elements[1]*=d,Os.elements[2]*=d,Os.elements[4]*=u,Os.elements[5]*=u,Os.elements[6]*=u,Os.elements[8]*=v,Os.elements[9]*=v,Os.elements[10]*=v,t.setFromRotationMatrix(Os),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ta){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),_,w;if(o===ta)_=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===pu)_=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ta){let c=this.elements,d=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*d,_=(n+r)*u,w,A;if(o===ta)w=(a+s)*v,A=-2*v;else if(o===pu)w=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=A,c[14]=-w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gl=new re,Os=new hi,k3=new re(0,0,0),O3=new re(1,1,1),io=new re,V0=new re,fs=new re,Lg=new hi,Fg=new Ti,ps=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],d=r[5],u=r[9],v=r[2],x=r[6],_=r[10];switch(t){case"XYZ":this._y=Math.asin(Yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Yn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fg.setFromEuler(this),this.setFromQuaternion(Fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H3=0,Dg=new re,Wl=new Ti,Aa=new hi,G0=new re,ou=new re,V3=new re,G3=new Ti,zg=new re(1,0,0),Ug=new re(0,1,0),Bg=new re(0,0,1),Ng={type:"added"},W3={type:"removed"},ql={type:"childadded",child:null},Mp={type:"childremoved",child:null},is=class i extends Ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H3++}),this.uuid=mc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new re,t=new ps,n=new Ti,r=new re(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new hi},normalMatrix:{value:new Un}}),this.matrix=new hi,this.matrixWorld=new hi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wl.setFromAxisAngle(e,t),this.quaternion.multiply(Wl),this}rotateOnWorldAxis(e,t){return Wl.setFromAxisAngle(e,t),this.quaternion.premultiply(Wl),this}rotateX(e){return this.rotateOnAxis(zg,e)}rotateY(e){return this.rotateOnAxis(Ug,e)}rotateZ(e){return this.rotateOnAxis(Bg,e)}translateOnAxis(e,t){return Dg.copy(e).applyQuaternion(this.quaternion),this.position.add(Dg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zg,e)}translateY(e){return this.translateOnAxis(Ug,e)}translateZ(e){return this.translateOnAxis(Bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?G0.copy(e):G0.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ou.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(ou,G0,this.up):Aa.lookAt(G0,ou,this.up),this.quaternion.setFromRotationMatrix(Aa),r&&(Aa.extractRotation(r.matrixWorld),Wl.setFromRotationMatrix(Aa),this.quaternion.premultiply(Wl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ng),ql.child=e,this.dispatchEvent(ql),ql.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W3),Mp.child=e,this.dispatchEvent(Mp),Mp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ng),ql.child=e,this.dispatchEvent(ql),ql.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ou,e,V3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ou,G3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let v=c[d];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),_=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),_.length>0&&(n.animations=_),w.length>0&&(n.nodes=w)}return n.object=r,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};is.DEFAULT_UP=new re(0,1,0);is.DEFAULT_MATRIX_AUTO_UPDATE=!0;is.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hs=new re,Ra=new re,bp=new re,Ca=new re,Xl=new re,Zl=new re,kg=new re,Sp=new re,wp=new re,Ep=new re,Tp=new Bn,Ap=new Bn,Rp=new Bn,ao=class i{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hs.subVectors(e,t),r.cross(Hs);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Hs.subVectors(r,t),Ra.subVectors(n,t),bp.subVectors(e,t);let a=Hs.dot(Hs),o=Hs.dot(Ra),c=Hs.dot(bp),d=Ra.dot(Ra),u=Ra.dot(bp),v=a*d-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,_=(d*c-o*u)*x,w=(a*u-o*c)*x;return s.set(1-_-w,w,_)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Ca)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ca.x),c.addScaledVector(a,Ca.y),c.addScaledVector(o,Ca.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Tp.setScalar(0),Ap.setScalar(0),Rp.setScalar(0),Tp.fromBufferAttribute(e,t),Ap.fromBufferAttribute(e,n),Rp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Tp,s.x),a.addScaledVector(Ap,s.y),a.addScaledVector(Rp,s.z),a}static isFrontFacing(e,t,n,r){return Hs.subVectors(n,t),Ra.subVectors(e,t),Hs.cross(Ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hs.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Hs.cross(Ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Xl.subVectors(r,n),Zl.subVectors(s,n),Sp.subVectors(e,n);let c=Xl.dot(Sp),d=Zl.dot(Sp);if(c<=0&&d<=0)return t.copy(n);wp.subVectors(e,r);let u=Xl.dot(wp),v=Zl.dot(wp);if(u>=0&&v<=u)return t.copy(r);let x=c*v-u*d;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Xl,a);Ep.subVectors(e,s);let _=Xl.dot(Ep),w=Zl.dot(Ep);if(w>=0&&_<=w)return t.copy(s);let A=_*d-c*w;if(A<=0&&d>=0&&w<=0)return o=d/(d-w),t.copy(n).addScaledVector(Zl,o);let y=u*w-_*v;if(y<=0&&v-u>=0&&_-w>=0)return kg.subVectors(s,r),o=(v-u)/(v-u+(_-w)),t.copy(r).addScaledVector(kg,o);let p=1/(y+A+x);return a=A*p,o=x*p,t.copy(n).addScaledVector(Xl,a).addScaledVector(Zl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},H2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ro={h:0,s:0,l:0},W0={h:0,s:0,l:0};function Cp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var In=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=jn.workingColorSpace){return this.r=e,this.g=t,this.b=n,jn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=jn.workingColorSpace){if(e=D3(e,1),t=Yn(t,0,1),n=Yn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Cp(a,s,e+1/3),this.g=Cp(a,s,e),this.b=Cp(a,s,e-1/3)}return jn.toWorkingColorSpace(this,r),this}setStyle(e,t=Ei){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ei){let n=H2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=Ql(e.r),this.g=Ql(e.g),this.b=Ql(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return jn.fromWorkingColorSpace(Rr.copy(this),e),Math.round(Yn(Rr.r*255,0,255))*65536+Math.round(Yn(Rr.g*255,0,255))*256+Math.round(Yn(Rr.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jn.workingColorSpace){jn.fromWorkingColorSpace(Rr.copy(this),t);let n=Rr.r,r=Rr.g,s=Rr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=jn.workingColorSpace){return jn.fromWorkingColorSpace(Rr.copy(this),t),e.r=Rr.r,e.g=Rr.g,e.b=Rr.b,e}getStyle(e=Ei){jn.fromWorkingColorSpace(Rr.copy(this),e);let t=Rr.r,n=Rr.g,r=Rr.b;return e!==Ei?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ro),this.setHSL(ro.h+e,ro.s+t,ro.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ro),e.getHSL(W0);let n=fp(ro.h,W0.h,t),r=fp(ro.s,W0.s,t),s=fp(ro.l,W0.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rr=new In;In.NAMES=H2;var q3=0,La=class extends Ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=mc(),this.name="",this.type="Material",this.blending=Wo,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=na,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new In(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(n.blending=this.blending),this.side!==Es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ch&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Op&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ho=class extends La{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new In(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wi=new re,q0=new it,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hp,this.updateRanges=[],this.gpuType=Rs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)q0.fromBufferAttribute(this,t),q0.applyMatrix3(e),this.setXY(t,q0.x,q0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix3(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix4(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyNormalMatrix(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.transformDirection(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ru(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ts(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ru(t,this.array)),t}setX(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ru(t,this.array)),t}setY(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ru(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ru(t,this.array)),t}setW(e,t){return this.normalized&&(t=ts(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array),r=ts(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ts(t,this.array),n=ts(n,this.array),r=ts(r,this.array),s=ts(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hp&&(e.usage=this.usage),e}};var vu=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xu=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var di=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},X3=0,ws=new hi,Pp=new is,Yl=new re,ds=new co,lu=new co,fr=new re,$n=class i extends Ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X3++}),this.uuid=mc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pm(e)?xu:vu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Un().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ws.makeRotationFromQuaternion(e),this.applyMatrix4(ws),this}rotateX(e){return ws.makeRotationX(e),this.applyMatrix4(ws),this}rotateY(e){return ws.makeRotationY(e),this.applyMatrix4(ws),this}rotateZ(e){return ws.makeRotationZ(e),this.applyMatrix4(ws),this}translate(e,t,n){return ws.makeTranslation(e,t,n),this.applyMatrix4(ws),this}scale(e,t,n){return ws.makeScale(e,t,n),this.applyMatrix4(ws),this}lookAt(e){return Pp.lookAt(e),Pp.updateMatrix(),this.applyMatrix4(Pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yl).negate(),this.translate(Yl.x,Yl.y,Yl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new di(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ds.setFromBufferAttribute(s),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,ds.min),this.boundingBox.expandByPoint(fr),fr.addVectors(this.boundingBox.max,ds.max),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(ds.min),this.boundingBox.expandByPoint(ds.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(ds.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];lu.setFromBufferAttribute(o),this.morphTargetsRelative?(fr.addVectors(ds.min,lu.min),ds.expandByPoint(fr),fr.addVectors(ds.max,lu.max),ds.expandByPoint(fr)):(ds.expandByPoint(lu.min),ds.expandByPoint(lu.max))}ds.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)fr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)fr.fromBufferAttribute(o,d),c&&(Yl.fromBufferAttribute(e,d),fr.add(Yl)),r=Math.max(r,n.distanceToSquared(fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let ne=0;ne<n.count;ne++)o[ne]=new re,c[ne]=new re;let d=new re,u=new re,v=new re,x=new it,_=new it,w=new it,A=new re,y=new re;function p(ne,D,F){d.fromBufferAttribute(n,ne),u.fromBufferAttribute(n,D),v.fromBufferAttribute(n,F),x.fromBufferAttribute(s,ne),_.fromBufferAttribute(s,D),w.fromBufferAttribute(s,F),u.sub(d),v.sub(d),_.sub(x),w.sub(x);let K=1/(_.x*w.y-w.x*_.y);isFinite(K)&&(A.copy(u).multiplyScalar(w.y).addScaledVector(v,-_.y).multiplyScalar(K),y.copy(v).multiplyScalar(_.x).addScaledVector(u,-w.x).multiplyScalar(K),o[ne].add(A),o[D].add(A),o[F].add(A),c[ne].add(y),c[D].add(y),c[F].add(y))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let ne=0,D=k.length;ne<D;++ne){let F=k[ne],K=F.start,xe=F.count;for(let ue=K,be=K+xe;ue<be;ue+=3)p(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}let z=new re,P=new re,J=new re,X=new re;function Q(ne){J.fromBufferAttribute(r,ne),X.copy(J);let D=o[ne];z.copy(D),z.sub(J.multiplyScalar(J.dot(D))).normalize(),P.crossVectors(X,D);let K=P.dot(c[ne])<0?-1:1;a.setXYZW(ne,z.x,z.y,z.z,K)}for(let ne=0,D=k.length;ne<D;++ne){let F=k[ne],K=F.start,xe=F.count;for(let ue=K,be=K+xe;ue<be;ue+=3)Q(e.getX(ue+0)),Q(e.getX(ue+1)),Q(e.getX(ue+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,_=n.count;x<_;x++)n.setXYZ(x,0,0,0);let r=new re,s=new re,a=new re,o=new re,c=new re,d=new re,u=new re,v=new re;if(e)for(let x=0,_=e.count;x<_;x+=3){let w=e.getX(x+0),A=e.getX(x+1),y=e.getX(x+2);r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,y),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,w),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,y),o.add(u),c.add(u),d.add(u),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let x=0,_=t.count;x<_;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fr.fromBufferAttribute(e,t),fr.normalize(),e.setXYZ(t,fr.x,fr.y,fr.z)}toNonIndexed(){function e(o,c){let d=o.array,u=o.itemSize,v=o.normalized,x=new d.constructor(c.length*u),_=0,w=0;for(let A=0,y=c.length;A<y;A++){o.isInterleavedBufferAttribute?_=c[A]*o.data.stride+o.offset:_=c[A]*u;for(let p=0;p<u;p++)x[w++]=d[_++]}return new Wt(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],d=e(c,n);t.setAttribute(o,d)}let s=this.morphAttributes;for(let o in s){let c=[],d=s[o];for(let u=0,v=d.length;u<v;u++){let x=d[u],_=e(x,n);c.push(_)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let v=0,x=d.length;v<x;v++){let _=d[v];u.push(_.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(t))}let s=e.morphAttributes;for(let d in s){let u=[],v=s[d];for(let x=0,_=v.length;x<_;x++)u.push(v[x].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,u=a.length;d<u;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Og=new hi,Oo=new Yo,X0=new uo,Hg=new re,Z0=new re,Y0=new re,K0=new re,Ip=new re,$0=new re,Vg=new re,J0=new re,An=class extends is{constructor(e=new $n,t=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){$0.set(0,0,0);for(let c=0,d=s.length;c<d;c++){let u=o[c],v=s[c];u!==0&&(Ip.fromBufferAttribute(v,e),a?$0.addScaledVector(Ip,u):$0.addScaledVector(Ip.sub(t),u))}t.add($0)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),X0.copy(n.boundingSphere),X0.applyMatrix4(s),Oo.copy(e.ray).recast(e.near),!(X0.containsPoint(Oo.origin)===!1&&(Oo.intersectSphere(X0,Hg)===null||Oo.origin.distanceToSquared(Hg)>(e.far-e.near)**2))&&(Og.copy(s).invert(),Oo.copy(e.ray).applyMatrix4(Og),!(n.boundingBox!==null&&Oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oo)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,_=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,A=x.length;w<A;w++){let y=x[w],p=a[y.materialIndex],k=Math.max(y.start,_.start),z=Math.min(o.count,Math.min(y.start+y.count,_.start+_.count));for(let P=k,J=z;P<J;P+=3){let X=o.getX(P),Q=o.getX(P+1),ne=o.getX(P+2);r=Q0(this,p,e,n,d,u,v,X,Q,ne),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let w=Math.max(0,_.start),A=Math.min(o.count,_.start+_.count);for(let y=w,p=A;y<p;y+=3){let k=o.getX(y),z=o.getX(y+1),P=o.getX(y+2);r=Q0(this,a,e,n,d,u,v,k,z,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,A=x.length;w<A;w++){let y=x[w],p=a[y.materialIndex],k=Math.max(y.start,_.start),z=Math.min(c.count,Math.min(y.start+y.count,_.start+_.count));for(let P=k,J=z;P<J;P+=3){let X=P,Q=P+1,ne=P+2;r=Q0(this,p,e,n,d,u,v,X,Q,ne),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let w=Math.max(0,_.start),A=Math.min(c.count,_.start+_.count);for(let y=w,p=A;y<p;y+=3){let k=y,z=y+1,P=y+2;r=Q0(this,a,e,n,d,u,v,k,z,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function Z3(i,e,t,n,r,s,a,o){let c;if(e.side===qi?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Es,o),c===null)return null;J0.copy(o),J0.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(J0);return d<t.near||d>t.far?null:{distance:d,point:J0.clone(),object:i}}function Q0(i,e,t,n,r,s,a,o,c,d){i.getVertexPosition(o,Z0),i.getVertexPosition(c,Y0),i.getVertexPosition(d,K0);let u=Z3(i,e,t,n,Z0,Y0,K0,Vg);if(u){let v=new re;ao.getBarycoord(Vg,Z0,Y0,K0,v),r&&(u.uv=ao.getInterpolatedAttribute(r,o,c,d,v,new it)),s&&(u.uv1=ao.getInterpolatedAttribute(s,o,c,d,v,new it)),a&&(u.normal=ao.getInterpolatedAttribute(a,o,c,d,v,new re),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:c,c:d,normal:new re,materialIndex:0};ao.getNormal(Z0,Y0,K0,x.normal),u.face=x,u.barycoord=v}return u}var Vs=class i extends $n{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],d=[],u=[],v=[],x=0,_=0;w("z","y","x",-1,-1,n,t,e,a,s,0),w("z","y","x",1,-1,n,t,-e,a,s,1),w("x","z","y",1,1,e,n,t,r,a,2),w("x","z","y",1,-1,e,n,-t,r,a,3),w("x","y","z",1,-1,e,t,n,r,s,4),w("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new di(d,3)),this.setAttribute("normal",new di(u,3)),this.setAttribute("uv",new di(v,2));function w(A,y,p,k,z,P,J,X,Q,ne,D){let F=P/Q,K=J/ne,xe=P/2,ue=J/2,be=X/2,W=Q+1,ye=ne+1,Oe=0,Se=0,et=new re;for(let ft=0;ft<ye;ft++){let Ge=ft*K-ue;for(let Jt=0;Jt<W;Jt++){let nn=Jt*F-xe;et[A]=nn*k,et[y]=Ge*z,et[p]=be,d.push(et.x,et.y,et.z),et[A]=0,et[y]=0,et[p]=X>0?1:-1,u.push(et.x,et.y,et.z),v.push(Jt/Q),v.push(1-ft/ne),Oe+=1}}for(let ft=0;ft<ne;ft++)for(let Ge=0;Ge<Q;Ge++){let Jt=x+Ge+W*ft,nn=x+Ge+W*(ft+1),Ce=x+(Ge+1)+W*(ft+1),Xe=x+(Ge+1)+W*ft;c.push(Jt,nn,Xe),c.push(nn,Ce,Xe),Se+=6}o.addGroup(_,Se,D),_+=Se,x+=Oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ir(i){let e={};for(let t=0;t<i.length;t++){let n=sl(i[t]);for(let r in n)e[r]=n[r]}return e}function Y3(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jn.workingColorSpace}var Ua={clone:sl,merge:Ir},K3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends La{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K3,this.fragmentShader=$3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sl(e.uniforms),this.uniformsGroups=Y3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ko=class extends is{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hi,this.projectionMatrix=new hi,this.projectionMatrixInverse=new hi,this.coordinateSystem=ta}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},so=new re,Gg=new it,Wg=new it,Cr=class extends Ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(hp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){so.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(so.x,so.y).multiplyScalar(-e/so.z),so.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(so.x,so.y).multiplyScalar(-e/so.z)}getViewSize(e,t){return this.getViewBounds(e,Gg,Wg),t.subVectors(Wg,Gg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kl=-90,$l=1,rc=class extends is{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cr(Kl,$l,e,t);r.layers=this.layers,this.add(r);let s=new Cr(Kl,$l,e,t);s.layers=this.layers,this.add(s);let a=new Cr(Kl,$l,e,t);a.layers=this.layers,this.add(a);let o=new Cr(Kl,$l,e,t);o.layers=this.layers,this.add(o);let c=new Cr(Kl,$l,e,t);c.layers=this.layers,this.add(c);let d=new Cr(Kl,$l,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let d of t)this.remove(d);if(e===ta)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,d,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,_),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},_u=class extends Vi{constructor(e,t,n,r,s,a,o,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:tl,super(e,t,n,r,s,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _u(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vs(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qi,blending:Gs});s.uniforms.tEquirect.value=t;let a=new An(r,s),o=t.minFilter;return t.minFilter===As&&(t.minFilter=Bi),new rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Fa=class extends is{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ac=class extends Vi{constructor(e=null,t=1,n=1,r,s,a,o,c,d=Pr,u=Pr,v,x){super(null,a,o,c,d,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lp=new re,J3=new re,Q3=new Un,ns=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Lp.subVectors(n,t).cross(J3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q3.getNormalMatrix(e),r=this.coplanarPoint(Lp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ho=new uo,j0=new re,yu=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,s=new ns,a=new ns){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ta){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],d=r[4],u=r[5],v=r[6],x=r[7],_=r[8],w=r[9],A=r[10],y=r[11],p=r[12],k=r[13],z=r[14],P=r[15];if(n[0].setComponents(c-s,x-d,y-_,P-p).normalize(),n[1].setComponents(c+s,x+d,y+_,P+p).normalize(),n[2].setComponents(c+a,x+u,y+w,P+k).normalize(),n[3].setComponents(c-a,x-u,y-w,P-k).normalize(),n[4].setComponents(c-o,x-v,y-A,P-z).normalize(),t===ta)n[5].setComponents(c+o,x+v,y+A,P+z).normalize();else if(t===pu)n[5].setComponents(o,v,A,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ho)}intersectsSprite(e){return Ho.center.set(0,0,0),Ho.radius=.7071067811865476,Ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ho)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(j0.x=r.normal.x>0?e.max.x:e.min.x,j0.y=r.normal.y>0?e.max.y:e.min.y,j0.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(j0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mh=class extends La{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new In(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gh=new re,vh=new re,qg=new hi,cu=new Yo,eh=new uo,Fp=new re,Xg=new re,xh=class extends is{constructor(e=new $n,t=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)gh.fromBufferAttribute(t,r-1),vh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gh.distanceTo(vh);e.setAttribute("lineDistance",new di(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(r),eh.radius+=s,e.ray.intersectsSphere(eh)===!1)return;qg.copy(r).invert(),cu.copy(e.ray).applyMatrix4(qg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let _=Math.max(0,a.start),w=Math.min(u.count,a.start+a.count);for(let A=_,y=w-1;A<y;A+=d){let p=u.getX(A),k=u.getX(A+1),z=th(this,e,cu,c,p,k);z&&t.push(z)}if(this.isLineLoop){let A=u.getX(w-1),y=u.getX(_),p=th(this,e,cu,c,A,y);p&&t.push(p)}}else{let _=Math.max(0,a.start),w=Math.min(x.count,a.start+a.count);for(let A=_,y=w-1;A<y;A+=d){let p=th(this,e,cu,c,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=th(this,e,cu,c,w-1,_);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function th(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(gh.fromBufferAttribute(a,r),vh.fromBufferAttribute(a,s),t.distanceSqToSegment(gh,vh,Fp,Xg)>n)return;Fp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fp);if(!(c<e.near||c>e.far))return{distance:c,point:Xg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Zg=new re,Yg=new re,Da=class extends xh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Zg.fromBufferAttribute(t,r),Yg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Zg.distanceTo(Yg);e.setAttribute("lineDistance",new di(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _h=class extends La{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new In(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kg=new hi,Vp=new Yo,nh=new uo,ih=new re,fo=class extends is{constructor(e=new $n,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(r),nh.radius+=s,e.ray.intersectsSphere(nh)===!1)return;Kg.copy(r).invert(),Vp.copy(e.ray).applyMatrix4(Kg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let x=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let w=x,A=_;w<A;w++){let y=d.getX(w);ih.fromBufferAttribute(v,y),$g(ih,y,c,r,e,t,this)}}else{let x=Math.max(0,a.start),_=Math.min(v.count,a.start+a.count);for(let w=x,A=_;w<A;w++)ih.fromBufferAttribute(v,w),$g(ih,w,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $g(i,e,t,n,r,s,a){let o=Vp.distanceSqToPoint(i);if(o<t){let c=new re;Vp.closestPointToPoint(i,c),c.applyMatrix4(n);let d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends is{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mu=class extends Vi{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Bi,this.magFilter=s!==void 0?s:Bi,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var bu=class extends Vi{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Su=class extends Vi{constructor(e,t,n,r,s,a,o,c,d,u=Go){if(u!==Go&&u!==Xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Go&&(n=xo),n===void 0&&u===Xo&&(n=il),super(null,r,s,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pr,this.minFilter=c!==void 0?c:Pr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ms=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,d;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),d=n[r]-a,d<0)o=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,_=(a-u)/x;return(r+_)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new it:new re);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new re,r=[],s=[],a=[],o=new re,c=new hi;for(let _=0;_<=e;_++){let w=_/e;r[_]=this.getTangentAt(w,new re)}s[0]=new re,a[0]=new re;let d=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=d&&(d=u,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),x<=d&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let _=1;_<=e;_++){if(s[_]=s[_-1].clone(),a[_]=a[_-1].clone(),o.crossVectors(r[_-1],r[_]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(Yn(r[_-1].dot(r[_]),-1,1));s[_].applyMatrix4(c.makeRotationAxis(o,w))}a[_].crossVectors(r[_],s[_])}if(t===!0){let _=Math.acos(Yn(s[0].dot(s[e]),-1,1));_/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(_=-_);for(let w=1;w<=e;w++)s[w].applyMatrix4(c.makeRotationAxis(r[w],_*w)),a[w].crossVectors(r[w],s[w])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oc=class extends ms{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new it){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,_=d-this.aY;c=x*u-_*v+this.aX,d=x*v+_*u+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yh=class extends oc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gm(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,d){r(a,o,d*(o-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,d,u,v){let x=(a-s)/d-(o-s)/(d+u)+(o-a)/u,_=(o-a)/u-(c-a)/(u+v)+(c-o)/v;x*=u,_*=u,r(a,o,x,_)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var rh=new re,Dp=new gm,zp=new gm,Up=new gm,Mh=class extends ms{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new re){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let d,u;this.closed||o>0?d=r[(o-1)%s]:(rh.subVectors(r[0],r[1]).add(r[0]),d=rh);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(rh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=rh),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,w=Math.pow(d.distanceToSquared(v),_),A=Math.pow(v.distanceToSquared(x),_),y=Math.pow(x.distanceToSquared(u),_);A<1e-4&&(A=1),w<1e-4&&(w=A),y<1e-4&&(y=A),Dp.initNonuniformCatmullRom(d.x,v.x,x.x,u.x,w,A,y),zp.initNonuniformCatmullRom(d.y,v.y,x.y,u.y,w,A,y),Up.initNonuniformCatmullRom(d.z,v.z,x.z,u.z,w,A,y)}else this.curveType==="catmullrom"&&(Dp.initCatmullRom(d.x,v.x,x.x,u.x,this.tension),zp.initCatmullRom(d.y,v.y,x.y,u.y,this.tension),Up.initCatmullRom(d.z,v.z,x.z,u.z,this.tension));return n.set(Dp.calc(c),zp.calc(c),Up.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function j3(i,e){let t=1-i;return t*t*e}function e_(i,e){return 2*(1-i)*i*e}function t_(i,e){return i*i*e}function uu(i,e,t,n){return j3(i,e)+e_(i,t)+t_(i,n)}function n_(i,e){let t=1-i;return t*t*t*e}function i_(i,e){let t=1-i;return 3*t*t*i*e}function r_(i,e){return 3*(1-i)*i*i*e}function s_(i,e){return i*i*i*e}function hu(i,e,t,n,r){return n_(i,e)+i_(i,t)+r_(i,n)+s_(i,r)}var wu=class extends ms{constructor(e=new it,t=new it,n=new it,r=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new it){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(hu(e,r.x,s.x,a.x,o.x),hu(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends ms{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(hu(e,r.x,s.x,a.x,o.x),hu(e,r.y,s.y,a.y,o.y),hu(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends ms{constructor(e=new it,t=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new it){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new it){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends ms{constructor(e=new re,t=new re){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends ms{constructor(e=new it,t=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new it){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(uu(e,r.x,s.x,a.x),uu(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends ms{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(uu(e,r.x,s.x,a.x),uu(e,r.y,s.y,a.y),uu(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends ms{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new it){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(Jg(o,c.x,d.x,u.x,v.x),Jg(o,c.y,d.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new it().fromArray(r))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:Mh,CubicBezierCurve:wu,CubicBezierCurve3:bh,EllipseCurve:oc,LineCurve:Eu,LineCurve3:Sh,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:wh,SplineCurve:Au}),Eh=class extends ms{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Gp[r.type]().fromJSON(r))}return this}},Ru=class extends Eh{constructor(e){super(),this.type="Path",this.currentPoint=new it,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Eu(this.currentPoint.clone(),new it(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Tu(this.currentPoint.clone(),new it(e,t),new it(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new wu(this.currentPoint.clone(),new it(e,t),new it(n,r),new it(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Au(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let d=new oc(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var lc=class i extends $n{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let d=this;r=Math.floor(r),s=Math.floor(s);let u=[],v=[],x=[],_=[],w=0,A=[],y=n/2,p=0;k(),a===!1&&(e>0&&z(!0),t>0&&z(!1)),this.setIndex(u),this.setAttribute("position",new di(v,3)),this.setAttribute("normal",new di(x,3)),this.setAttribute("uv",new di(_,2));function k(){let P=new re,J=new re,X=0,Q=(t-e)/n;for(let ne=0;ne<=s;ne++){let D=[],F=ne/s,K=F*(t-e)+e;for(let xe=0;xe<=r;xe++){let ue=xe/r,be=ue*c+o,W=Math.sin(be),ye=Math.cos(be);J.x=K*W,J.y=-F*n+y,J.z=K*ye,v.push(J.x,J.y,J.z),P.set(W,Q,ye).normalize(),x.push(P.x,P.y,P.z),_.push(ue,1-F),D.push(w++)}A.push(D)}for(let ne=0;ne<r;ne++)for(let D=0;D<s;D++){let F=A[D][ne],K=A[D+1][ne],xe=A[D+1][ne+1],ue=A[D][ne+1];(e>0||D!==0)&&(u.push(F,K,ue),X+=3),(t>0||D!==s-1)&&(u.push(K,xe,ue),X+=3)}d.addGroup(p,X,0),p+=X}function z(P){let J=w,X=new it,Q=new re,ne=0,D=P===!0?e:t,F=P===!0?1:-1;for(let xe=1;xe<=r;xe++)v.push(0,y*F,0),x.push(0,F,0),_.push(.5,.5),w++;let K=w;for(let xe=0;xe<=r;xe++){let be=xe/r*c+o,W=Math.cos(be),ye=Math.sin(be);Q.x=D*ye,Q.y=y*F,Q.z=D*W,v.push(Q.x,Q.y,Q.z),x.push(0,F,0),X.x=W*.5+.5,X.y=ye*.5*F+.5,_.push(X.x,X.y),w++}for(let xe=0;xe<r;xe++){let ue=J+xe,be=K+xe;P===!0?u.push(be,be+1,ue):u.push(be+1,be,ue),ne+=3}d.addGroup(p,ne,P===!0?1:2),p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $o=class extends Ru{constructor(e){super(e),this.uuid=mc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ru().fromJSON(r))}return this}},a_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=V2(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,d,u,v,x,_;if(n&&(s=h_(i,e,s,t)),i.length>80*t){o=d=i[0],c=u=i[1];for(let w=t;w<r;w+=t)v=i[w],x=i[w+1],v<o&&(o=v),x<c&&(c=x),v>d&&(d=v),x>u&&(u=x);_=Math.max(d-o,u-c),_=_!==0?32767/_:0}return Cu(s,a,t,o,c,_,0),a}};function V2(i,e,t,n,r){let s,a;if(r===b_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Qg(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Qg(s,i[s],i[s+1],a);return a&&Lf(a,a.next)&&(Iu(a),a=a.next),a}function Jo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lf(t,t.next)||Li(t.prev,t,t.next)===0)){if(Iu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cu(i,e,t,n,r,s,a){if(!i)return;!a&&s&&g_(i,n,r,s);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,s?l_(i,n,r,s):o_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),Iu(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=c_(Jo(i),e,t),Cu(i,e,t,n,r,s,2)):a===2&&u_(i,e,t,n,r,s):Cu(Jo(i),e,t,n,r,s,1);break}}}function o_(i){let e=i.prev,t=i,n=i.next;if(Li(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,d=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<c?o<d?o:d:c<d?c:d,x=r>s?r>a?r:a:s>a?s:a,_=o>c?o>d?o:d:c>d?c:d,w=n.next;for(;w!==e;){if(w.x>=u&&w.x<=x&&w.y>=v&&w.y<=_&&Jl(r,o,s,c,a,d,w.x,w.y)&&Li(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function l_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Li(r,s,a)>=0)return!1;let o=r.x,c=s.x,d=a.x,u=r.y,v=s.y,x=a.y,_=o<c?o<d?o:d:c<d?c:d,w=u<v?u<x?u:x:v<x?v:x,A=o>c?o>d?o:d:c>d?c:d,y=u>v?u>x?u:x:v>x?v:x,p=Wp(_,w,e,t,n),k=Wp(A,y,e,t,n),z=i.prevZ,P=i.nextZ;for(;z&&z.z>=p&&P&&P.z<=k;){if(z.x>=_&&z.x<=A&&z.y>=w&&z.y<=y&&z!==r&&z!==a&&Jl(o,u,c,v,d,x,z.x,z.y)&&Li(z.prev,z,z.next)>=0||(z=z.prevZ,P.x>=_&&P.x<=A&&P.y>=w&&P.y<=y&&P!==r&&P!==a&&Jl(o,u,c,v,d,x,P.x,P.y)&&Li(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;z&&z.z>=p;){if(z.x>=_&&z.x<=A&&z.y>=w&&z.y<=y&&z!==r&&z!==a&&Jl(o,u,c,v,d,x,z.x,z.y)&&Li(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;P&&P.z<=k;){if(P.x>=_&&P.x<=A&&P.y>=w&&P.y<=y&&P!==r&&P!==a&&Jl(o,u,c,v,d,x,P.x,P.y)&&Li(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function c_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Lf(r,s)&&G2(r,n,n.next,s)&&Pu(r,s)&&Pu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Iu(n),Iu(n.next),n=i=s),n=n.next}while(n!==i);return Jo(n)}function u_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&__(a,o)){let c=W2(a,o);a=Jo(a,a.next),c=Jo(c,c.next),Cu(a,e,t,n,r,s,0),Cu(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function h_(i,e,t,n){let r=[],s,a,o,c,d;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,d=V2(i,o,c,n,!1),d===d.next&&(d.steiner=!0),r.push(x_(d));for(r.sort(f_),s=0;s<r.length;s++)t=d_(r[s],t);return t}function f_(i,e){return i.x-e.x}function d_(i,e){let t=p_(i,e);if(!t)return e;let n=W2(t,i);return Jo(n,n.next),Jo(t,t.next)}function p_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,d=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Jl(a<d?s:n,a,c,d,a<d?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Pu(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&m_(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function m_(i,e){return Li(i.prev,i,e.prev)<0&&Li(e.next,i,i.next)<0}function g_(i,e,t,n){let r=i;do r.z===0&&(r.z=Wp(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,v_(r)}function v_(i){let e,t,n,r,s,a,o,c,d=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,d*=2}while(a>1);return i}function Wp(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function x_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function __(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y_(i,e)&&(Pu(i,e)&&Pu(e,i)&&M_(i,e)&&(Li(i.prev,i,e.prev)||Li(i,e.prev,e))||Lf(i,e)&&Li(i.prev,i,i.next)>0&&Li(e.prev,e,e.next)>0)}function Li(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lf(i,e){return i.x===e.x&&i.y===e.y}function G2(i,e,t,n){let r=ah(Li(i,e,t)),s=ah(Li(i,e,n)),a=ah(Li(t,n,i)),o=ah(Li(t,n,e));return!!(r!==s&&a!==o||r===0&&sh(i,t,e)||s===0&&sh(i,n,e)||a===0&&sh(t,i,n)||o===0&&sh(t,e,n))}function sh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ah(i){return i>0?1:i<0?-1:0}function y_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&G2(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pu(i,e){return Li(i.prev,i,i.next)<0?Li(i,e,i.next)>=0&&Li(i,i.prev,e)>=0:Li(i,e,i.prev)<0||Li(i,i.next,e)<0}function M_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function W2(i,e){let t=new qp(i.i,i.x,i.y),n=new qp(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qg(i,e,t,n){let r=new qp(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Iu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var jl=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];jg(e),e2(n,e);let a=e.length;t.forEach(jg);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,e2(n,t[c]);let o=a_.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function jg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function e2(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cc=class i extends $n{constructor(e=new $o([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new di(r,3)),this.setAttribute("uv",new di(s,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:_-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:S_,z,P=!1,J,X,Q,ne;p&&(z=p.getSpacedPoints(u),P=!0,x=!1,J=p.computeFrenetFrames(u,!1),X=new re,Q=new re,ne=new re),x||(y=0,_=0,w=0,A=0);let D=o.extractPoints(d),F=D.shape,K=D.holes;if(!jl.isClockWise(F)){F=F.reverse();for(let Le=0,rt=K.length;Le<rt;Le++){let O=K[Le];jl.isClockWise(O)&&(K[Le]=O.reverse())}}let ue=jl.triangulateShape(F,K),be=F;for(let Le=0,rt=K.length;Le<rt;Le++){let O=K[Le];F=F.concat(O)}function W(Le,rt,O){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Le.clone().addScaledVector(rt,O)}let ye=F.length,Oe=ue.length;function Se(Le,rt,O){let Ot,fe,We,qe=Le.x-rt.x,qt=Le.y-rt.y,mt=O.x-Le.x,B=O.y-Le.y,C=qe*qe+qt*qt,oe=qe*B-qt*mt;if(Math.abs(oe)>Number.EPSILON){let Te=Math.sqrt(C),Ve=Math.sqrt(mt*mt+B*B),He=rt.x-qt/Te,Et=rt.y+qe/Te,Mt=O.x-B/Ve,bt=O.y+mt/Ve,Sn=((Mt-He)*B-(bt-Et)*mt)/(qe*B-qt*mt);Ot=He+qe*Sn-Le.x,fe=Et+qt*Sn-Le.y;let st=Ot*Ot+fe*fe;if(st<=2)return new it(Ot,fe);We=Math.sqrt(st/2)}else{let Te=!1;qe>Number.EPSILON?mt>Number.EPSILON&&(Te=!0):qe<-Number.EPSILON?mt<-Number.EPSILON&&(Te=!0):Math.sign(qt)===Math.sign(B)&&(Te=!0),Te?(Ot=-qt,fe=qe,We=Math.sqrt(C)):(Ot=qe,fe=qt,We=Math.sqrt(C/2))}return new it(Ot/We,fe/We)}let et=[];for(let Le=0,rt=be.length,O=rt-1,Ot=Le+1;Le<rt;Le++,O++,Ot++)O===rt&&(O=0),Ot===rt&&(Ot=0),et[Le]=Se(be[Le],be[O],be[Ot]);let ft=[],Ge,Jt=et.concat();for(let Le=0,rt=K.length;Le<rt;Le++){let O=K[Le];Ge=[];for(let Ot=0,fe=O.length,We=fe-1,qe=Ot+1;Ot<fe;Ot++,We++,qe++)We===fe&&(We=0),qe===fe&&(qe=0),Ge[Ot]=Se(O[Ot],O[We],O[qe]);ft.push(Ge),Jt=Jt.concat(Ge)}for(let Le=0;Le<y;Le++){let rt=Le/y,O=_*Math.cos(rt*Math.PI/2),Ot=w*Math.sin(rt*Math.PI/2)+A;for(let fe=0,We=be.length;fe<We;fe++){let qe=W(be[fe],et[fe],Ot);tt(qe.x,qe.y,-O)}for(let fe=0,We=K.length;fe<We;fe++){let qe=K[fe];Ge=ft[fe];for(let qt=0,mt=qe.length;qt<mt;qt++){let B=W(qe[qt],Ge[qt],Ot);tt(B.x,B.y,-O)}}}let nn=w+A;for(let Le=0;Le<ye;Le++){let rt=x?W(F[Le],Jt[Le],nn):F[Le];P?(Q.copy(J.normals[0]).multiplyScalar(rt.x),X.copy(J.binormals[0]).multiplyScalar(rt.y),ne.copy(z[0]).add(Q).add(X),tt(ne.x,ne.y,ne.z)):tt(rt.x,rt.y,0)}for(let Le=1;Le<=u;Le++)for(let rt=0;rt<ye;rt++){let O=x?W(F[rt],Jt[rt],nn):F[rt];P?(Q.copy(J.normals[Le]).multiplyScalar(O.x),X.copy(J.binormals[Le]).multiplyScalar(O.y),ne.copy(z[Le]).add(Q).add(X),tt(ne.x,ne.y,ne.z)):tt(O.x,O.y,v/u*Le)}for(let Le=y-1;Le>=0;Le--){let rt=Le/y,O=_*Math.cos(rt*Math.PI/2),Ot=w*Math.sin(rt*Math.PI/2)+A;for(let fe=0,We=be.length;fe<We;fe++){let qe=W(be[fe],et[fe],Ot);tt(qe.x,qe.y,v+O)}for(let fe=0,We=K.length;fe<We;fe++){let qe=K[fe];Ge=ft[fe];for(let qt=0,mt=qe.length;qt<mt;qt++){let B=W(qe[qt],Ge[qt],Ot);P?tt(B.x,B.y+z[u-1].y,z[u-1].x+O):tt(B.x,B.y,v+O)}}}Ce(),Xe();function Ce(){let Le=r.length/3;if(x){let rt=0,O=ye*rt;for(let Ot=0;Ot<Oe;Ot++){let fe=ue[Ot];en(fe[2]+O,fe[1]+O,fe[0]+O)}rt=u+y*2,O=ye*rt;for(let Ot=0;Ot<Oe;Ot++){let fe=ue[Ot];en(fe[0]+O,fe[1]+O,fe[2]+O)}}else{for(let rt=0;rt<Oe;rt++){let O=ue[rt];en(O[2],O[1],O[0])}for(let rt=0;rt<Oe;rt++){let O=ue[rt];en(O[0]+ye*u,O[1]+ye*u,O[2]+ye*u)}}n.addGroup(Le,r.length/3-Le,0)}function Xe(){let Le=r.length/3,rt=0;pt(be,rt),rt+=be.length;for(let O=0,Ot=K.length;O<Ot;O++){let fe=K[O];pt(fe,rt),rt+=fe.length}n.addGroup(Le,r.length/3-Le,1)}function pt(Le,rt){let O=Le.length;for(;--O>=0;){let Ot=O,fe=O-1;fe<0&&(fe=Le.length-1);for(let We=0,qe=u+y*2;We<qe;We++){let qt=ye*We,mt=ye*(We+1),B=rt+Ot+qt,C=rt+fe+qt,oe=rt+fe+mt,Te=rt+Ot+mt;Ft(B,C,oe,Te)}}}function tt(Le,rt,O){c.push(Le),c.push(rt),c.push(O)}function en(Le,rt,O){un(Le),un(rt),un(O);let Ot=r.length/3,fe=k.generateTopUV(n,r,Ot-3,Ot-2,Ot-1);bn(fe[0]),bn(fe[1]),bn(fe[2])}function Ft(Le,rt,O,Ot){un(Le),un(rt),un(Ot),un(rt),un(O),un(Ot);let fe=r.length/3,We=k.generateSideWallUV(n,r,fe-6,fe-3,fe-2,fe-1);bn(We[0]),bn(We[1]),bn(We[3]),bn(We[1]),bn(We[2]),bn(We[3])}function un(Le){r.push(c[Le*3+0]),r.push(c[Le*3+1]),r.push(c[Le*3+2])}function bn(Le){s.push(Le.x),s.push(Le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gp[r.type]().fromJSON(r)),new i(n,e.options)}},S_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[r*3],u=e[r*3+1];return[new it(s,a),new it(o,c),new it(d,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],_=e[r*3+1],w=e[r*3+2],A=e[s*3],y=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new it(a,1-c),new it(d,1-v),new it(x,1-w),new it(A,1-p)]:[new it(o,1-c),new it(u,1-v),new it(_,1-w),new it(y,1-p)]}};function w_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yi=class i extends $n{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),d=o+1,u=c+1,v=e/o,x=t/c,_=[],w=[],A=[],y=[];for(let p=0;p<u;p++){let k=p*x-a;for(let z=0;z<d;z++){let P=z*v-s;w.push(P,-k,0),A.push(0,0,1),y.push(z/o),y.push(1-p/c)}}for(let p=0;p<c;p++)for(let k=0;k<o;k++){let z=k+d*p,P=k+d*(p+1),J=k+1+d*(p+1),X=k+1+d*p;_.push(z,P,X),_.push(P,J,X)}this.setIndex(_),this.setAttribute("position",new di(w,3)),this.setAttribute("normal",new di(A,3)),this.setAttribute("uv",new di(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var uc=class i extends $n{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],v=new re,x=new re,_=[],w=[],A=[],y=[];for(let p=0;p<=n;p++){let k=[],z=p/n,P=0;p===0&&a===0?P=.5/t:p===n&&c===Math.PI&&(P=-.5/t);for(let J=0;J<=t;J++){let X=J/t;v.x=-e*Math.cos(r+X*s)*Math.sin(a+z*o),v.y=e*Math.cos(a+z*o),v.z=e*Math.sin(r+X*s)*Math.sin(a+z*o),w.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),y.push(X+P,1-z),k.push(d++)}u.push(k)}for(let p=0;p<n;p++)for(let k=0;k<t;k++){let z=u[p][k+1],P=u[p][k],J=u[p+1][k],X=u[p+1][k+1];(p!==0||a>0)&&_.push(z,P,X),(p!==n-1||c<Math.PI)&&_.push(P,J,X)}this.setIndex(_),this.setAttribute("position",new di(w,3)),this.setAttribute("normal",new di(A,3)),this.setAttribute("uv",new di(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lu=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Th=class extends La{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends La{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends Qo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bp,endingEnd:Bp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Np:s=e,o=2*t-n;break;case kp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Np:a=e,c=2*n-t;break;case kp:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let d=(n-t)*.5,u=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,_=this._weightNext,w=(n-t)/(r-t),A=w*w,y=A*w,p=-x*y+2*x*A-x*w,k=(1+x)*y+(-1.5-2*x)*A+(-.5+x)*w+1,z=(-1-_)*y+(1.5+_)*A+.5*w,P=_*y-_*A;for(let J=0;J!==o;++J)s[J]=p*a[u+J]+k*a[d+J]+z*a[c+J]+P*a[v+J];return s}},Ch=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[d+x]*v+a[c+x]*u;return s}},Ph=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ts=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oh(t,this.TimeBufferType),this.values=oh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oh(e.times,Array),values:oh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fu:t=this.InterpolantFactoryMethodDiscrete;break;case uh:t=this.InterpolantFactoryMethodLinear;break;case lh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fu;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&E_(r))for(let o=0,c=r.length;o!==c;++o){let d=r[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lh,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(r)c=!0;else{let v=o*n,x=v-n,_=v+n;for(let w=0;w!==n;++w){let A=t[v+w];if(A!==t[x+w]||A!==t[_+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let _=0;_!==n;++_)t[x+_]=t[v+_]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ts.prototype.TimeBufferType=Float32Array;Ts.prototype.ValueBufferType=Float32Array;Ts.prototype.DefaultInterpolation=uh;var po=class extends Ts{constructor(e,t,n){super(e,t,n)}};po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=fu;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Ts{};Ih.prototype.ValueTypeName="color";var Lh=class extends Ts{};Lh.prototype.ValueTypeName="number";var Fh=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),d=e*o;for(let u=d+o;d!==u;d+=4)Ti.slerpFlat(s,0,a,d-o,a,d,c);return s}},Fu=class extends Ts{InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}};Fu.prototype.ValueTypeName="quaternion";Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Ts{constructor(e,t,n){super(e,t,n)}};mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=fu;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends Ts{};Dh.prototype.ValueTypeName="vector";var Xp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zh=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return d.push(u,v),this},this.removeHandler=function(u){let v=d.indexOf(u);return v!==-1&&d.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=d.length;v<x;v+=2){let _=d[v],w=d[v+1];if(_.global&&(_.lastIndex=0),_.test(u))return w}return null}}},q2=new zh,hc=class{constructor(e){this.manager=e!==void 0?e:q2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uh=class extends hc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Xp.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=nc("img");function c(){u(),Xp.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Du=class extends hc{constructor(e){super(e)}load(e,t,n,r){let s=new Vi,a=new Uh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var fc=class extends Ko{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Bh=class extends Cr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=t2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=t2();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function t2(){return performance.now()}var vm="\\[\\]\\.:\\/",T_=new RegExp("["+vm+"]","g"),xm="[^"+vm+"]",A_="[^"+vm.replace("\\.","")+"]",R_=/((?:WC+[\/:])*)/.source.replace("WC",xm),C_=/(WCOD+)?/.source.replace("WCOD",A_),P_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xm),I_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xm),L_=new RegExp("^"+R_+C_+P_+I_+"$"),F_=["material","materials","bones","map"],Zp=class{constructor(e,t,n){let r=n||wi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){let t=L_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);F_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wi.Composite=Zp;wi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wi.prototype.GetterByBindingType=[wi.prototype._getValue_direct,wi.prototype._getValue_array,wi.prototype._getValue_arrayElement,wi.prototype._getValue_toArray];wi.prototype.SetterByBindingTypeAndVersioning=[[wi.prototype._setValue_direct,wi.prototype._setValue_direct_setNeedsUpdate,wi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wi.prototype._setValue_array,wi.prototype._setValue_array_setNeedsUpdate,wi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wi.prototype._setValue_arrayElement,wi.prototype._setValue_arrayElement_setNeedsUpdate,wi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wi.prototype._setValue_fromArray,wi.prototype._setValue_fromArray_setNeedsUpdate,wi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nw=new Float32Array(1);var n2=new hi,el=class{constructor(e,t,n=0,r=1/0){this.ray=new Yo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return n2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n2),this}intersectObject(e,t=!0,n=[]){return Yp(e,this,n,t),n.sort(i2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Yp(e[r],this,n,t);return n.sort(i2),n}};function i2(i,e){return i.distance-e.distance}function Yp(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Yp(s[a],e,t,!0)}}function _m(i,e,t,n){let r=D_(n);switch(t){case sm:return i*e;case om:return i*e;case lm:return i*e*2;case cm:return i*e/r.components*r.byteLength;case nf:return i*e/r.components*r.byteLength;case um:return i*e*2/r.components*r.byteLength;case rf:return i*e*2/r.components*r.byteLength;case am:return i*e*3/r.components*r.byteLength;case rs:return i*e*4/r.components*r.byteLength;case sf:return i*e*4/r.components*r.byteLength;case Bu:case Nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ku:case Ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case of:case cf:return Math.max(i,16)*Math.max(e,8)/4;case af:case lf:return Math.max(i,8)*Math.max(e,8)/2;case uf:case hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ff:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _f:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hu:case Af:case Rf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hm:case Cf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pf:case If:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(i){switch(i){case ra:case nm:return{byteLength:1,components:1};case pc:case im:case Xi:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case xo:case jh:case Rs:return{byteLength:4,components:1};case rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function gv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Z_(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,v=d.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,d,u),o.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let u=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,u);else{v.sort((_,w)=>_.start-w.start);let x=0;for(let _=1;_<v.length;_++){let w=v[x],A=v[_];A.start<=w.start+w.count+1?w.count=Math.max(w.count,A.start+A.count-w.start):(++x,v[x]=A)}v.length=x+1;for(let _=0,w=v.length;_<w;_++){let A=v[_];i.bufferSubData(d,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:s,update:a}}var Y_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ey=`#ifdef USE_AOMAP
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
#endif`,ty=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ny=`#ifdef USE_BATCHING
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
#endif`,iy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ry=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ay=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ly=`#ifdef USE_BUMPMAP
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vy=`#define PI 3.141592653589793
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
} // validated`,xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_y=`vec3 transformedNormal = objectNormal;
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
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zy=`#ifdef USE_GRADIENTMAP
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
}`,Uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
#endif`,Oy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qy=`PhysicalMaterial material;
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
#endif`,Xy=`struct PhysicalMaterial {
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
}`,Zy=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i5=`#if defined( USE_POINTS_UV )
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
#endif`,r5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c5=`#ifdef USE_MORPHTARGETS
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
#endif`,u5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g5=`#ifdef USE_NORMALMAP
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
#endif`,v5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L5=`float getShadowMask() {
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
}`,F5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D5=`#ifdef USE_SKINNING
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
#endif`,z5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U5=`#ifdef USE_SKINNING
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
#endif`,B5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H5=`#ifdef USE_TRANSMISSION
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
#endif`,V5=`#ifdef USE_TRANSMISSION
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
#endif`,G5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y5=`uniform sampler2D t2D;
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
}`,K5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j5=`#include <common>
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
}`,eM=`#if DEPTH_PACKING == 3200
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
}`,tM=`#define DISTANCE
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
}`,nM=`#define DISTANCE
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`uniform float scale;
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
}`,aM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#define LAMBERT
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
}`,uM=`#define LAMBERT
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
}`,hM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,pM=`#define NORMAL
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
}`,mM=`#define PHONG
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
}`,gM=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,xM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,yM=`#define TOON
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
}`,MM=`uniform float size;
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,wM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,TM=`uniform vec3 diffuse;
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
}`,On={alphahash_fragment:Y_,alphahash_pars_fragment:K_,alphamap_fragment:$_,alphamap_pars_fragment:J_,alphatest_fragment:Q_,alphatest_pars_fragment:j_,aomap_fragment:ey,aomap_pars_fragment:ty,batching_pars_vertex:ny,batching_vertex:iy,begin_vertex:ry,beginnormal_vertex:sy,bsdfs:ay,iridescence_fragment:oy,bumpmap_pars_fragment:ly,clipping_planes_fragment:cy,clipping_planes_pars_fragment:uy,clipping_planes_pars_vertex:hy,clipping_planes_vertex:fy,color_fragment:dy,color_pars_fragment:py,color_pars_vertex:my,color_vertex:gy,common:vy,cube_uv_reflection_fragment:xy,defaultnormal_vertex:_y,displacementmap_pars_vertex:yy,displacementmap_vertex:My,emissivemap_fragment:by,emissivemap_pars_fragment:Sy,colorspace_fragment:wy,colorspace_pars_fragment:Ey,envmap_fragment:Ty,envmap_common_pars_fragment:Ay,envmap_pars_fragment:Ry,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:Oy,envmap_vertex:Py,fog_vertex:Iy,fog_pars_vertex:Ly,fog_fragment:Fy,fog_pars_fragment:Dy,gradientmap_pars_fragment:zy,lightmap_pars_fragment:Uy,lights_lambert_fragment:By,lights_lambert_pars_fragment:Ny,lights_pars_begin:ky,lights_toon_fragment:Hy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Gy,lights_phong_pars_fragment:Wy,lights_physical_fragment:qy,lights_physical_pars_fragment:Xy,lights_fragment_begin:Zy,lights_fragment_maps:Yy,lights_fragment_end:Ky,logdepthbuf_fragment:$y,logdepthbuf_pars_fragment:Jy,logdepthbuf_pars_vertex:Qy,logdepthbuf_vertex:jy,map_fragment:e5,map_pars_fragment:t5,map_particle_fragment:n5,map_particle_pars_fragment:i5,metalnessmap_fragment:r5,metalnessmap_pars_fragment:s5,morphinstance_vertex:a5,morphcolor_vertex:o5,morphnormal_vertex:l5,morphtarget_pars_vertex:c5,morphtarget_vertex:u5,normal_fragment_begin:h5,normal_fragment_maps:f5,normal_pars_fragment:d5,normal_pars_vertex:p5,normal_vertex:m5,normalmap_pars_fragment:g5,clearcoat_normal_fragment_begin:v5,clearcoat_normal_fragment_maps:x5,clearcoat_pars_fragment:_5,iridescence_pars_fragment:y5,opaque_fragment:M5,packing:b5,premultiplied_alpha_fragment:S5,project_vertex:w5,dithering_fragment:E5,dithering_pars_fragment:T5,roughnessmap_fragment:A5,roughnessmap_pars_fragment:R5,shadowmap_pars_fragment:C5,shadowmap_pars_vertex:P5,shadowmap_vertex:I5,shadowmask_pars_fragment:L5,skinbase_vertex:F5,skinning_pars_vertex:D5,skinning_vertex:z5,skinnormal_vertex:U5,specularmap_fragment:B5,specularmap_pars_fragment:N5,tonemapping_fragment:k5,tonemapping_pars_fragment:O5,transmission_fragment:H5,transmission_pars_fragment:V5,uv_pars_fragment:G5,uv_pars_vertex:W5,uv_vertex:q5,worldpos_vertex:X5,background_vert:Z5,background_frag:Y5,backgroundCube_vert:K5,backgroundCube_frag:$5,cube_vert:J5,cube_frag:Q5,depth_vert:j5,depth_frag:eM,distanceRGBA_vert:tM,distanceRGBA_frag:nM,equirect_vert:iM,equirect_frag:rM,linedashed_vert:sM,linedashed_frag:aM,meshbasic_vert:oM,meshbasic_frag:lM,meshlambert_vert:cM,meshlambert_frag:uM,meshmatcap_vert:hM,meshmatcap_frag:fM,meshnormal_vert:dM,meshnormal_frag:pM,meshphong_vert:mM,meshphong_frag:gM,meshphysical_vert:vM,meshphysical_frag:xM,meshtoon_vert:_M,meshtoon_frag:yM,points_vert:MM,points_frag:bM,shadow_vert:SM,shadow_frag:wM,sprite_vert:EM,sprite_frag:TM},Lt={common:{diffuse:{value:new In(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Un}},envmap:{envMap:{value:null},envMapRotation:{value:new Un},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Un},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new In(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new In(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0},uvTransform:{value:new Un}},sprite:{diffuse:{value:new In(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}}},sa={basic:{uniforms:Ir([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:On.meshbasic_vert,fragmentShader:On.meshbasic_frag},lambert:{uniforms:Ir([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new In(0)}}]),vertexShader:On.meshlambert_vert,fragmentShader:On.meshlambert_frag},phong:{uniforms:Ir([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new In(0)},specular:{value:new In(1118481)},shininess:{value:30}}]),vertexShader:On.meshphong_vert,fragmentShader:On.meshphong_frag},standard:{uniforms:Ir([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new In(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag},toon:{uniforms:Ir([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new In(0)}}]),vertexShader:On.meshtoon_vert,fragmentShader:On.meshtoon_frag},matcap:{uniforms:Ir([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:On.meshmatcap_vert,fragmentShader:On.meshmatcap_frag},points:{uniforms:Ir([Lt.points,Lt.fog]),vertexShader:On.points_vert,fragmentShader:On.points_frag},dashed:{uniforms:Ir([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:On.linedashed_vert,fragmentShader:On.linedashed_frag},depth:{uniforms:Ir([Lt.common,Lt.displacementmap]),vertexShader:On.depth_vert,fragmentShader:On.depth_frag},normal:{uniforms:Ir([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:On.meshnormal_vert,fragmentShader:On.meshnormal_frag},sprite:{uniforms:Ir([Lt.sprite,Lt.fog]),vertexShader:On.sprite_vert,fragmentShader:On.sprite_frag},background:{uniforms:{uvTransform:{value:new Un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:On.background_vert,fragmentShader:On.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Un}},vertexShader:On.backgroundCube_vert,fragmentShader:On.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:On.cube_vert,fragmentShader:On.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:On.equirect_vert,fragmentShader:On.equirect_frag},distanceRGBA:{uniforms:Ir([Lt.common,Lt.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:On.distanceRGBA_vert,fragmentShader:On.distanceRGBA_frag},shadow:{uniforms:Ir([Lt.lights,Lt.fog,{color:{value:new In(0)},opacity:{value:1}}]),vertexShader:On.shadow_vert,fragmentShader:On.shadow_frag}};sa.physical={uniforms:Ir([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Un},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Un},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Un},sheen:{value:0},sheenColor:{value:new In(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Un},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Un},attenuationDistance:{value:0},attenuationColor:{value:new In(0)},specularColor:{value:new In(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Un},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Un}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag};var Ff={r:0,b:0,g:0},al=new ps,AM=new hi;function RM(i,e,t,n,r,s,a){let o=new In(0),c=s===!0?0:1,d,u,v=null,x=0,_=null;function w(z){let P=z.isScene===!0?z.background:null;return P&&P.isTexture&&(P=(z.backgroundBlurriness>0?t:e).get(P)),P}function A(z){let P=!1,J=w(z);J===null?p(o,c):J&&J.isColor&&(p(J,1),P=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(z,P){let J=w(P);J&&(J.isCubeTexture||J.mapping===zu)?(u===void 0&&(u=new An(new Vs(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:sl(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(X,Q,ne){this.matrixWorld.copyPosition(ne.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),al.copy(P.backgroundRotation),al.x*=-1,al.y*=-1,al.z*=-1,J.isCubeTexture&&J.isRenderTargetTexture===!1&&(al.y*=-1,al.z*=-1),u.material.uniforms.envMap.value=J,u.material.uniforms.flipEnvMap.value=J.isCubeTexture&&J.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(al)),u.material.toneMapped=jn.getTransfer(J.colorSpace)!==ci,(v!==J||x!==J.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,v=J,x=J.version,_=i.toneMapping),u.layers.enableAll(),z.unshift(u,u.geometry,u.material,0,0,null)):J&&J.isTexture&&(d===void 0&&(d=new An(new yi(2,2),new an({name:"BackgroundMaterial",uniforms:sl(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=J,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.toneMapped=jn.getTransfer(J.colorSpace)!==ci,J.matrixAutoUpdate===!0&&J.updateMatrix(),d.material.uniforms.uvTransform.value.copy(J.matrix),(v!==J||x!==J.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,v=J,x=J.version,_=i.toneMapping),d.layers.enableAll(),z.unshift(d,d.geometry,d.material,0,0,null))}function p(z,P){z.getRGB(Ff,mm(i)),n.buffers.color.setClear(Ff.r,Ff.g,Ff.b,P,a)}function k(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(z,P=1){o.set(z),c=P,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(z){c=z,p(o,c)},render:A,addToRenderList:y,dispose:k}}function CM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(F,K,xe,ue,be){let W=!1,ye=v(ue,xe,K);s!==ye&&(s=ye,d(s.object)),W=_(F,ue,xe,be),W&&w(F,ue,xe,be),be!==null&&e.update(be,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,P(F,K,xe,ue),be!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(be).buffer))}function c(){return i.createVertexArray()}function d(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function v(F,K,xe){let ue=xe.wireframe===!0,be=n[F.id];be===void 0&&(be={},n[F.id]=be);let W=be[K.id];W===void 0&&(W={},be[K.id]=W);let ye=W[ue];return ye===void 0&&(ye=x(c()),W[ue]=ye),ye}function x(F){let K=[],xe=[],ue=[];for(let be=0;be<t;be++)K[be]=0,xe[be]=0,ue[be]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:xe,attributeDivisors:ue,object:F,attributes:{},index:null}}function _(F,K,xe,ue){let be=s.attributes,W=K.attributes,ye=0,Oe=xe.getAttributes();for(let Se in Oe)if(Oe[Se].location>=0){let ft=be[Se],Ge=W[Se];if(Ge===void 0&&(Se==="instanceMatrix"&&F.instanceMatrix&&(Ge=F.instanceMatrix),Se==="instanceColor"&&F.instanceColor&&(Ge=F.instanceColor)),ft===void 0||ft.attribute!==Ge||Ge&&ft.data!==Ge.data)return!0;ye++}return s.attributesNum!==ye||s.index!==ue}function w(F,K,xe,ue){let be={},W=K.attributes,ye=0,Oe=xe.getAttributes();for(let Se in Oe)if(Oe[Se].location>=0){let ft=W[Se];ft===void 0&&(Se==="instanceMatrix"&&F.instanceMatrix&&(ft=F.instanceMatrix),Se==="instanceColor"&&F.instanceColor&&(ft=F.instanceColor));let Ge={};Ge.attribute=ft,ft&&ft.data&&(Ge.data=ft.data),be[Se]=Ge,ye++}s.attributes=be,s.attributesNum=ye,s.index=ue}function A(){let F=s.newAttributes;for(let K=0,xe=F.length;K<xe;K++)F[K]=0}function y(F){p(F,0)}function p(F,K){let xe=s.newAttributes,ue=s.enabledAttributes,be=s.attributeDivisors;xe[F]=1,ue[F]===0&&(i.enableVertexAttribArray(F),ue[F]=1),be[F]!==K&&(i.vertexAttribDivisor(F,K),be[F]=K)}function k(){let F=s.newAttributes,K=s.enabledAttributes;for(let xe=0,ue=K.length;xe<ue;xe++)K[xe]!==F[xe]&&(i.disableVertexAttribArray(xe),K[xe]=0)}function z(F,K,xe,ue,be,W,ye){ye===!0?i.vertexAttribIPointer(F,K,xe,be,W):i.vertexAttribPointer(F,K,xe,ue,be,W)}function P(F,K,xe,ue){A();let be=ue.attributes,W=xe.getAttributes(),ye=K.defaultAttributeValues;for(let Oe in W){let Se=W[Oe];if(Se.location>=0){let et=be[Oe];if(et===void 0&&(Oe==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),Oe==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let ft=et.normalized,Ge=et.itemSize,Jt=e.get(et);if(Jt===void 0)continue;let nn=Jt.buffer,Ce=Jt.type,Xe=Jt.bytesPerElement,pt=Ce===i.INT||Ce===i.UNSIGNED_INT||et.gpuType===jh;if(et.isInterleavedBufferAttribute){let tt=et.data,en=tt.stride,Ft=et.offset;if(tt.isInstancedInterleavedBuffer){for(let un=0;un<Se.locationSize;un++)p(Se.location+un,tt.meshPerAttribute);F.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let un=0;un<Se.locationSize;un++)y(Se.location+un);i.bindBuffer(i.ARRAY_BUFFER,nn);for(let un=0;un<Se.locationSize;un++)z(Se.location+un,Ge/Se.locationSize,Ce,ft,en*Xe,(Ft+Ge/Se.locationSize*un)*Xe,pt)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<Se.locationSize;tt++)p(Se.location+tt,et.meshPerAttribute);F.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<Se.locationSize;tt++)y(Se.location+tt);i.bindBuffer(i.ARRAY_BUFFER,nn);for(let tt=0;tt<Se.locationSize;tt++)z(Se.location+tt,Ge/Se.locationSize,Ce,ft,Ge*Xe,Ge/Se.locationSize*tt*Xe,pt)}}else if(ye!==void 0){let ft=ye[Oe];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(Se.location,ft);break;case 3:i.vertexAttrib3fv(Se.location,ft);break;case 4:i.vertexAttrib4fv(Se.location,ft);break;default:i.vertexAttrib1fv(Se.location,ft)}}}}k()}function J(){ne();for(let F in n){let K=n[F];for(let xe in K){let ue=K[xe];for(let be in ue)u(ue[be].object),delete ue[be];delete K[xe]}delete n[F]}}function X(F){if(n[F.id]===void 0)return;let K=n[F.id];for(let xe in K){let ue=K[xe];for(let be in ue)u(ue[be].object),delete ue[be];delete K[xe]}delete n[F.id]}function Q(F){for(let K in n){let xe=n[K];if(xe[F.id]===void 0)continue;let ue=xe[F.id];for(let be in ue)u(ue[be].object),delete ue[be];delete xe[F.id]}}function ne(){D(),a=!0,s!==r&&(s=r,d(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:ne,resetDefaultState:D,dispose:J,releaseStatesOfGeometry:X,releaseStatesOfProgram:Q,initAttributes:A,enableAttribute:y,disableUnusedAttributes:k}}function PM(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,v){v!==0&&(i.drawArraysInstanced(n,d,u,v),t.update(u,n,v))}function o(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,v);let _=0;for(let w=0;w<v;w++)_+=u[w];t.update(_,n,1)}function c(d,u,v,x){if(v===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let w=0;w<d.length;w++)a(d[w],u[w],x[w]);else{_.multiDrawArraysInstancedWEBGL(n,d,0,u,0,x,0,v);let w=0;for(let A=0;A<v;A++)w+=u[A]*x[A];t.update(w,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function IM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Q){return!(Q!==rs&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let ne=Q===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==ra&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Rs&&!ne)}function c(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),J=w>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:_,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:k,maxVaryings:z,maxFragmentUniforms:P,vertexTextures:J,maxSamples:X}}function LM(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ns,o=new Un,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let _=v.length!==0||x||n!==0||r;return r=x,n=v.length,_},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,_){let w=v.clippingPlanes,A=v.clipIntersection,y=v.clipShadows,p=i.get(v);if(!r||w===null||w.length===0||s&&!y)s?u(null):d();else{let k=s?0:n,z=k*4,P=p.clippingState||null;c.value=P,P=u(w,x,z,_);for(let J=0;J!==z;++J)P[J]=t[J];p.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=k}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,_,w){let A=v!==null?v.length:0,y=null;if(A!==0){if(y=c.value,w!==!0||y===null){let p=_+A*4,k=x.matrixWorldInverse;o.getNormalMatrix(k),(y===null||y.length<p)&&(y=new Float32Array(p));for(let z=0,P=_;z!==A;++z,P+=4)a.copy(v[z]).applyMatrix4(k,o),a.normal.toArray(y,P),y[P+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function FM(i){let e=new WeakMap;function t(a,o){return o===$h?a.mapping=tl:o===Jh&&(a.mapping=nl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$h||o===Jh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new sc(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var vc=4,X2=[.125,.215,.35,.446,.526,.582],cl=20,ym=new fc,Z2=new In,Mm=null,bm=0,Sm=0,wm=!1,ll=(1+Math.sqrt(5))/2,gc=1/ll,Y2=[new re(-ll,gc,0),new re(ll,gc,0),new re(-gc,0,ll),new re(gc,0,ll),new re(0,ll,-gc),new re(0,ll,gc),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)],Wu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Mm=this._renderer.getRenderTarget(),bm=this._renderer.getActiveCubeFace(),Sm=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mm,bm,Sm),this._renderer.xr.enabled=wm,e.scissorTest=!1,Df(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tl||e.mapping===nl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mm=this._renderer.getRenderTarget(),bm=this._renderer.getActiveCubeFace(),Sm=this._renderer.getActiveMipmapLevel(),wm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Xi,format:rs,colorSpace:Zo,depthBuffer:!1},r=K2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K2(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DM(s)),this._blurMaterial=zM(s,e,t)}return r}_compileMaterial(e){let t=new An(this._lodPlanes[0],e);this._renderer.compile(t,ym)}_sceneToCubeUV(e,t,n,r){let o=new Cr(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(Z2),u.toneMapping=qs,u.autoClear=!1;let _=new ho({name:"PMREM.Background",side:qi,depthWrite:!1,depthTest:!1}),w=new An(new Vs,_),A=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,A=!0):(_.color.copy(Z2),A=!0);for(let p=0;p<6;p++){let k=p%3;k===0?(o.up.set(0,c[p],0),o.lookAt(d[p],0,0)):k===1?(o.up.set(0,0,c[p]),o.lookAt(0,d[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,d[p]));let z=this._cubeSize;Df(r,k*z,p>2?z:0,z,z),u.setRenderTarget(r),A&&u.render(w,o),u.render(e,o)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===tl||e.mapping===nl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=J2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$2());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new An(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Df(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ym)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Y2[(r-s-1)%Y2.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new An(this._lodPlanes[r],d),x=d.uniforms,_=this._sizeLods[n]-1,w=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*cl-1),A=s/w,y=isFinite(s)?1+Math.floor(u*A):cl;y>cl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${cl}`);let p=[],k=0;for(let Q=0;Q<cl;++Q){let ne=Q/A,D=Math.exp(-ne*ne/2);p.push(D),Q===0?k+=D:Q<y&&(k+=2*D)}for(let Q=0;Q<p.length;Q++)p[Q]=p[Q]/k;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=p,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:z}=this;x.dTheta.value=w,x.mipInt.value=z-n;let P=this._sizeLods[r],J=3*P*(r>z-vc?r-z+vc:0),X=4*(this._cubeSize-P);Df(t,J,X,3*P,2*P),c.setRenderTarget(t),c.render(v,ym)}};function DM(i){let e=[],t=[],n=[],r=i,s=i-vc+1+X2.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-vc?c=X2[a-i+vc-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,v=1+d,x=[u,u,v,u,v,v,u,u,v,v,u,v],_=6,w=6,A=3,y=2,p=1,k=new Float32Array(A*w*_),z=new Float32Array(y*w*_),P=new Float32Array(p*w*_);for(let X=0;X<_;X++){let Q=X%3*2/3-1,ne=X>2?0:-1,D=[Q,ne,0,Q+2/3,ne,0,Q+2/3,ne+1,0,Q,ne,0,Q+2/3,ne+1,0,Q,ne+1,0];k.set(D,A*w*X),z.set(x,y*w*X);let F=[X,X,X,X,X,X];P.set(F,p*w*X)}let J=new $n;J.setAttribute("position",new Wt(k,A)),J.setAttribute("uv",new Wt(z,y)),J.setAttribute("faceIndex",new Wt(P,p)),e.push(J),r>vc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function K2(i,e,t){let n=new Fi(i,e,t);return n.texture.mapping=zu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Df(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function zM(i,e,t){let n=new Float32Array(cl),r=new re(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:cl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function $2(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function J2(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function UM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===$h||c===Jh,u=c===tl||c===nl;if(d||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new Wu(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let _=o.image;return d&&_&&_.height>0||u&&_&&r(_)?(t===null&&(t=new Wu(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function s(o){let c=o.target;c.removeEventListener("dispose",s);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function BM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&rl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function NM(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let w in x.attributes)e.remove(x.attributes[w]);x.removeEventListener("dispose",a),delete r[x.id];let _=s.get(x);_&&(e.remove(_),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function c(v){let x=v.attributes;for(let _ in x)e.update(x[_],i.ARRAY_BUFFER)}function d(v){let x=[],_=v.index,w=v.attributes.position,A=0;if(_!==null){let k=_.array;A=_.version;for(let z=0,P=k.length;z<P;z+=3){let J=k[z+0],X=k[z+1],Q=k[z+2];x.push(J,X,X,Q,Q,J)}}else if(w!==void 0){let k=w.array;A=w.version;for(let z=0,P=k.length/3-1;z<P;z+=3){let J=z+0,X=z+1,Q=z+2;x.push(J,X,X,Q,Q,J)}}else return;let y=new(pm(x)?xu:vu)(x,1);y.version=A;let p=s.get(v);p&&e.remove(p),s.set(v,y)}function u(v){let x=s.get(v);if(x){let _=v.index;_!==null&&x.version<_.version&&d(v)}else d(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function kM(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function c(x,_){i.drawElements(n,_,s,x*a),t.update(_,n,1)}function d(x,_,w){w!==0&&(i.drawElementsInstanced(n,_,s,x*a,w),t.update(_,n,w))}function u(x,_,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,x,0,w);let y=0;for(let p=0;p<w;p++)y+=_[p];t.update(y,n,1)}function v(x,_,w,A){if(w===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<x.length;p++)d(x[p]/a,_[p],A[p]);else{y.multiDrawElementsInstancedWEBGL(n,_,0,s,x,0,A,0,w);let p=0;for(let k=0;k<w;k++)p+=_[k]*A[k];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function OM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function HM(i,e,t){let n=new WeakMap,r=new Bn;function s(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let D=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let _=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],z=0;_===!0&&(z=1),w===!0&&(z=2),A===!0&&(z=3);let P=o.attributes.position.count*z,J=1;P>e.maxTextureSize&&(J=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let X=new Float32Array(P*J*4*v),Q=new gu(X,P,J,v);Q.type=Rs,Q.needsUpdate=!0;let ne=z*4;for(let F=0;F<v;F++){let K=y[F],xe=p[F],ue=k[F],be=P*J*4*F;for(let W=0;W<K.count;W++){let ye=W*ne;_===!0&&(r.fromBufferAttribute(K,W),X[be+ye+0]=r.x,X[be+ye+1]=r.y,X[be+ye+2]=r.z,X[be+ye+3]=0),w===!0&&(r.fromBufferAttribute(xe,W),X[be+ye+4]=r.x,X[be+ye+5]=r.y,X[be+ye+6]=r.z,X[be+ye+7]=0),A===!0&&(r.fromBufferAttribute(ue,W),X[be+ye+8]=r.x,X[be+ye+9]=r.y,X[be+ye+10]=r.z,X[be+ye+11]=ue.itemSize===4?r.w:1)}}x={count:v,texture:Q,size:new it(P,J)},n.set(o,x),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let A=0;A<d.length;A++)_+=d[A];let w=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",w),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function VM(i,e,t,n){let r=new WeakMap;function s(c){let d=n.render.frame,u=c.geometry,v=e.get(c,u);if(r.get(v)!==d&&(e.update(v),r.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return v}function a(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}var vv=new Vi,Q2=new Su(1,1),xv=new gu,_v=new ph,yv=new _u,j2=[],ev=[],tv=new Float32Array(16),nv=new Float32Array(9),iv=new Float32Array(4);function _c(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=j2[r];if(s===void 0&&(s=new Float32Array(r),j2[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ji(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function er(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bf(i,e){let t=ev[e];t===void 0&&(t=new Int32Array(e),ev[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ji(t,e))return;i.uniform2fv(this.addr,e),er(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ji(t,e))return;i.uniform3fv(this.addr,e),er(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ji(t,e))return;i.uniform4fv(this.addr,e),er(t,e)}}function ZM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ji(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),er(t,e)}else{if(ji(t,n))return;iv.set(n),i.uniformMatrix2fv(this.addr,!1,iv),er(t,n)}}function YM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ji(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),er(t,e)}else{if(ji(t,n))return;nv.set(n),i.uniformMatrix3fv(this.addr,!1,nv),er(t,n)}}function KM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ji(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),er(t,e)}else{if(ji(t,n))return;tv.set(n),i.uniformMatrix4fv(this.addr,!1,tv),er(t,n)}}function $M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ji(t,e))return;i.uniform2iv(this.addr,e),er(t,e)}}function QM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ji(t,e))return;i.uniform3iv(this.addr,e),er(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ji(t,e))return;i.uniform4iv(this.addr,e),er(t,e)}}function eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ji(t,e))return;i.uniform2uiv(this.addr,e),er(t,e)}}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ji(t,e))return;i.uniform3uiv(this.addr,e),er(t,e)}}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ji(t,e))return;i.uniform4uiv(this.addr,e),er(t,e)}}function rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Q2.compareFunction=fm,s=Q2):s=vv,t.setTexture2D(e||s,r)}function sb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_v,r)}function ab(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||yv,r)}function ob(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xv,r)}function lb(i){switch(i){case 5126:return GM;case 35664:return WM;case 35665:return qM;case 35666:return XM;case 35674:return ZM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return $M;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return jM;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}}function cb(i,e){i.uniform1fv(this.addr,e)}function ub(i,e){let t=_c(e,this.size,2);i.uniform2fv(this.addr,t)}function hb(i,e){let t=_c(e,this.size,3);i.uniform3fv(this.addr,t)}function fb(i,e){let t=_c(e,this.size,4);i.uniform4fv(this.addr,t)}function db(i,e){let t=_c(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pb(i,e){let t=_c(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mb(i,e){let t=_c(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gb(i,e){i.uniform1iv(this.addr,e)}function vb(i,e){i.uniform2iv(this.addr,e)}function xb(i,e){i.uniform3iv(this.addr,e)}function _b(i,e){i.uniform4iv(this.addr,e)}function yb(i,e){i.uniform1uiv(this.addr,e)}function Mb(i,e){i.uniform2uiv(this.addr,e)}function bb(i,e){i.uniform3uiv(this.addr,e)}function Sb(i,e){i.uniform4uiv(this.addr,e)}function wb(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);ji(n,s)||(i.uniform1iv(this.addr,s),er(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||vv,s[a])}function Eb(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);ji(n,s)||(i.uniform1iv(this.addr,s),er(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_v,s[a])}function Tb(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);ji(n,s)||(i.uniform1iv(this.addr,s),er(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||yv,s[a])}function Ab(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);ji(n,s)||(i.uniform1iv(this.addr,s),er(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||xv,s[a])}function Rb(i){switch(i){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return vb;case 35668:case 35672:return xb;case 35669:case 35673:return _b;case 5125:return yb;case 36294:return Mb;case 36295:return bb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lb(t.type)}},Am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rb(t.type)}},Rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Em=/(\w+)(\])?(\[|\.)?/g;function rv(i,e){i.seq.push(e),i.map[e.id]=e}function Cb(i,e,t){let n=i.name,r=n.length;for(Em.lastIndex=0;;){let s=Em.exec(n),a=Em.lastIndex,o=s[1],c=s[2]==="]",d=s[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===r){rv(t,d===void 0?new Tm(o,i,e):new Am(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Rm(o),rv(t,v)),t=v}}}var xc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Cb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function sv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pb=37297,Ib=0;function Lb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var av=new Un;function Fb(i){jn._getMatrix(av,jn.workingColorSpace,i);let e=`mat3( ${av.elements.map(t=>t.toFixed(4))} )`;switch(jn.getTransfer(i)){case du:return[e,"LinearTransferOETF"];case ci:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ov(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Lb(i.getShaderSource(e),a)}else return r}function Db(i,e){let t=Fb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zb(i,e){let t;switch(e){case qh:t="Linear";break;case Xh:t="Reinhard";break;case Zh:t="Cineon";break;case Yh:t="ACESFilmic";break;case Kh:t="AgX";break;case dc:t="Neutral";break;case w2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zf=new re;function Ub(){jn.getLuminanceCoefficients(zf);let i=zf.x.toFixed(4),e=zf.y.toFixed(4),t=zf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vu).join(`
`)}function Nb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vu(i){return i!==""}function lv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cm(i){return i.replace(Ob,Vb)}var Hb=new Map;function Vb(i,e){let t=On[e];if(t===void 0){let n=Hb.get(e);if(n!==void 0)t=On[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cm(t)}var Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uv(i){return i.replace(Gb,Wb)}function Wb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$p?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ia&&(e="SHADOWMAP_TYPE_VSM"),e}function Xb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tl:case nl:e="ENVMAP_TYPE_CUBE";break;case zu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nl&&(e="ENVMAP_MODE_REFRACTION"),e}function Yb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case em:e="ENVMAP_BLENDING_MULTIPLY";break;case b2:e="ENVMAP_BLENDING_MIX";break;case S2:e="ENVMAP_BLENDING_ADD";break}return e}function Kb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $b(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=qb(t),d=Xb(t),u=Zb(t),v=Yb(t),x=Kb(t),_=Bb(t),w=Nb(s),A=r.createProgram(),y,p,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Vu).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Vu).join(`
`),p.length>0&&(p+=`
`)):(y=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vu).join(`
`),p=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qs?"#define TONE_MAPPING":"",t.toneMapping!==qs?On.tonemapping_pars_fragment:"",t.toneMapping!==qs?zb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",On.colorspace_pars_fragment,Db("linearToOutputTexel",t.outputColorSpace),Ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vu).join(`
`)),a=Cm(a),a=lv(a,t),a=cv(a,t),o=Cm(o),o=lv(o,t),o=cv(o,t),a=uv(a),o=uv(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===dm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let z=k+y+a,P=k+p+o,J=sv(r,r.VERTEX_SHADER,z),X=sv(r,r.FRAGMENT_SHADER,P);r.attachShader(A,J),r.attachShader(A,X),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function Q(K){if(i.debug.checkShaderErrors){let xe=r.getProgramInfoLog(A).trim(),ue=r.getShaderInfoLog(J).trim(),be=r.getShaderInfoLog(X).trim(),W=!0,ye=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,J,X);else{let Oe=ov(r,J,"vertex"),Se=ov(r,X,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+xe+`
`+Oe+`
`+Se)}else xe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",xe):(ue===""||be==="")&&(ye=!1);ye&&(K.diagnostics={runnable:W,programLog:xe,vertexShader:{log:ue,prefix:y},fragmentShader:{log:be,prefix:p}})}r.deleteShader(J),r.deleteShader(X),ne=new xc(r,A),D=kb(r,A)}let ne;this.getUniforms=function(){return ne===void 0&&Q(this),ne};let D;this.getAttributes=function(){return D===void 0&&Q(this),D};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(A,Pb)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ib++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=J,this.fragmentShader=X,this}var Jb=0,Pm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Im(e),t.set(e,n)),n}},Im=class{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}};function Qb(i,e,t,n,r,s,a){let o=new ic,c=new Pm,d=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,_=r.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return d.add(D),D===0?"uv":`uv${D}`}function y(D,F,K,xe,ue){let be=xe.fog,W=ue.geometry,ye=D.isMeshStandardMaterial?xe.environment:null,Oe=(D.isMeshStandardMaterial?t:e).get(D.envMap||ye),Se=Oe&&Oe.mapping===zu?Oe.image.height:null,et=w[D.type];D.precision!==null&&(_=r.getMaxPrecision(D.precision),_!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",_,"instead."));let ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ge=ft!==void 0?ft.length:0,Jt=0;W.morphAttributes.position!==void 0&&(Jt=1),W.morphAttributes.normal!==void 0&&(Jt=2),W.morphAttributes.color!==void 0&&(Jt=3);let nn,Ce,Xe,pt;if(et){let Fn=sa[et];nn=Fn.vertexShader,Ce=Fn.fragmentShader}else nn=D.vertexShader,Ce=D.fragmentShader,c.update(D),Xe=c.getVertexShaderID(D),pt=c.getFragmentShaderID(D);let tt=i.getRenderTarget(),en=i.state.buffers.depth.getReversed(),Ft=ue.isInstancedMesh===!0,un=ue.isBatchedMesh===!0,bn=!!D.map,Le=!!D.matcap,rt=!!Oe,O=!!D.aoMap,Ot=!!D.lightMap,fe=!!D.bumpMap,We=!!D.normalMap,qe=!!D.displacementMap,qt=!!D.emissiveMap,mt=!!D.metalnessMap,B=!!D.roughnessMap,C=D.anisotropy>0,oe=D.clearcoat>0,Te=D.dispersion>0,Ve=D.iridescence>0,He=D.sheen>0,Et=D.transmission>0,Mt=C&&!!D.anisotropyMap,bt=oe&&!!D.clearcoatMap,Sn=oe&&!!D.clearcoatNormalMap,st=oe&&!!D.clearcoatRoughnessMap,Pt=Ve&&!!D.iridescenceMap,Zt=Ve&&!!D.iridescenceThicknessMap,Mn=He&&!!D.sheenColorMap,Gt=He&&!!D.sheenRoughnessMap,It=!!D.specularMap,tn=!!D.specularColorMap,Kn=!!D.specularIntensityMap,ee=Et&&!!D.transmissionMap,Rt=Et&&!!D.thicknessMap,Fe=!!D.gradientMap,Ye=!!D.alphaMap,Dt=D.alphaTest>0,vt=!!D.alphaHash,Rn=!!D.extensions,pi=qs;D.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(pi=i.toneMapping);let ei={shaderID:et,shaderType:D.type,shaderName:D.name,vertexShader:nn,fragmentShader:Ce,defines:D.defines,customVertexShaderID:Xe,customFragmentShaderID:pt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:_,batching:un,batchingColor:un&&ue._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&ue.instanceColor!==null,instancingMorph:Ft&&ue.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Zo,alphaToCoverage:!!D.alphaToCoverage,map:bn,matcap:Le,envMap:rt,envMapMode:rt&&Oe.mapping,envMapCubeUVHeight:Se,aoMap:O,lightMap:Ot,bumpMap:fe,normalMap:We,displacementMap:x&&qe,emissiveMap:qt,normalMapObjectSpace:We&&D.normalMapType===C2,normalMapTangentSpace:We&&D.normalMapType===R2,metalnessMap:mt,roughnessMap:B,anisotropy:C,anisotropyMap:Mt,clearcoat:oe,clearcoatMap:bt,clearcoatNormalMap:Sn,clearcoatRoughnessMap:st,dispersion:Te,iridescence:Ve,iridescenceMap:Pt,iridescenceThicknessMap:Zt,sheen:He,sheenColorMap:Mn,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:tn,specularIntensityMap:Kn,transmission:Et,transmissionMap:ee,thicknessMap:Rt,gradientMap:Fe,opaque:D.transparent===!1&&D.blending===Wo&&D.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Dt,alphaHash:vt,combine:D.combine,mapUv:bn&&A(D.map.channel),aoMapUv:O&&A(D.aoMap.channel),lightMapUv:Ot&&A(D.lightMap.channel),bumpMapUv:fe&&A(D.bumpMap.channel),normalMapUv:We&&A(D.normalMap.channel),displacementMapUv:qe&&A(D.displacementMap.channel),emissiveMapUv:qt&&A(D.emissiveMap.channel),metalnessMapUv:mt&&A(D.metalnessMap.channel),roughnessMapUv:B&&A(D.roughnessMap.channel),anisotropyMapUv:Mt&&A(D.anisotropyMap.channel),clearcoatMapUv:bt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:Sn&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Mn&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&A(D.sheenRoughnessMap.channel),specularMapUv:It&&A(D.specularMap.channel),specularColorMapUv:tn&&A(D.specularColorMap.channel),specularIntensityMapUv:Kn&&A(D.specularIntensityMap.channel),transmissionMapUv:ee&&A(D.transmissionMap.channel),thicknessMapUv:Rt&&A(D.thicknessMap.channel),alphaMapUv:Ye&&A(D.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(We||C),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:ue.isPoints===!0&&!!W.attributes.uv&&(bn||Ye),fog:!!be,useFog:D.fog===!0,fogExp2:!!be&&be.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:en,skinning:ue.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ge,morphTextureStride:Jt,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:pi,decodeVideoTexture:bn&&D.map.isVideoTexture===!0&&jn.getTransfer(D.map.colorSpace)===ci,decodeVideoTextureEmissive:qt&&D.emissiveMap.isVideoTexture===!0&&jn.getTransfer(D.emissiveMap.colorSpace)===ci,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Mi,flipSided:D.side===qi,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Rn&&D.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rn&&D.extensions.multiDraw===!0||un)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return ei.vertexUv1s=d.has(1),ei.vertexUv2s=d.has(2),ei.vertexUv3s=d.has(3),d.clear(),ei}function p(D){let F=[];if(D.shaderID?F.push(D.shaderID):(F.push(D.customVertexShaderID),F.push(D.customFragmentShaderID)),D.defines!==void 0)for(let K in D.defines)F.push(K),F.push(D.defines[K]);return D.isRawShaderMaterial===!1&&(k(F,D),z(F,D),F.push(i.outputColorSpace)),F.push(D.customProgramCacheKey),F.join()}function k(D,F){D.push(F.precision),D.push(F.outputColorSpace),D.push(F.envMapMode),D.push(F.envMapCubeUVHeight),D.push(F.mapUv),D.push(F.alphaMapUv),D.push(F.lightMapUv),D.push(F.aoMapUv),D.push(F.bumpMapUv),D.push(F.normalMapUv),D.push(F.displacementMapUv),D.push(F.emissiveMapUv),D.push(F.metalnessMapUv),D.push(F.roughnessMapUv),D.push(F.anisotropyMapUv),D.push(F.clearcoatMapUv),D.push(F.clearcoatNormalMapUv),D.push(F.clearcoatRoughnessMapUv),D.push(F.iridescenceMapUv),D.push(F.iridescenceThicknessMapUv),D.push(F.sheenColorMapUv),D.push(F.sheenRoughnessMapUv),D.push(F.specularMapUv),D.push(F.specularColorMapUv),D.push(F.specularIntensityMapUv),D.push(F.transmissionMapUv),D.push(F.thicknessMapUv),D.push(F.combine),D.push(F.fogExp2),D.push(F.sizeAttenuation),D.push(F.morphTargetsCount),D.push(F.morphAttributeCount),D.push(F.numDirLights),D.push(F.numPointLights),D.push(F.numSpotLights),D.push(F.numSpotLightMaps),D.push(F.numHemiLights),D.push(F.numRectAreaLights),D.push(F.numDirLightShadows),D.push(F.numPointLightShadows),D.push(F.numSpotLightShadows),D.push(F.numSpotLightShadowsWithMaps),D.push(F.numLightProbes),D.push(F.shadowMapType),D.push(F.toneMapping),D.push(F.numClippingPlanes),D.push(F.numClipIntersection),D.push(F.depthPacking)}function z(D,F){o.disableAll(),F.supportsVertexTextures&&o.enable(0),F.instancing&&o.enable(1),F.instancingColor&&o.enable(2),F.instancingMorph&&o.enable(3),F.matcap&&o.enable(4),F.envMap&&o.enable(5),F.normalMapObjectSpace&&o.enable(6),F.normalMapTangentSpace&&o.enable(7),F.clearcoat&&o.enable(8),F.iridescence&&o.enable(9),F.alphaTest&&o.enable(10),F.vertexColors&&o.enable(11),F.vertexAlphas&&o.enable(12),F.vertexUv1s&&o.enable(13),F.vertexUv2s&&o.enable(14),F.vertexUv3s&&o.enable(15),F.vertexTangents&&o.enable(16),F.anisotropy&&o.enable(17),F.alphaHash&&o.enable(18),F.batching&&o.enable(19),F.dispersion&&o.enable(20),F.batchingColor&&o.enable(21),D.push(o.mask),o.disableAll(),F.fog&&o.enable(0),F.useFog&&o.enable(1),F.flatShading&&o.enable(2),F.logarithmicDepthBuffer&&o.enable(3),F.reverseDepthBuffer&&o.enable(4),F.skinning&&o.enable(5),F.morphTargets&&o.enable(6),F.morphNormals&&o.enable(7),F.morphColors&&o.enable(8),F.premultipliedAlpha&&o.enable(9),F.shadowMapEnabled&&o.enable(10),F.doubleSided&&o.enable(11),F.flipSided&&o.enable(12),F.useDepthPacking&&o.enable(13),F.dithering&&o.enable(14),F.transmission&&o.enable(15),F.sheen&&o.enable(16),F.opaque&&o.enable(17),F.pointsUvs&&o.enable(18),F.decodeVideoTexture&&o.enable(19),F.decodeVideoTextureEmissive&&o.enable(20),F.alphaToCoverage&&o.enable(21),D.push(o.mask)}function P(D){let F=w[D.type],K;if(F){let xe=sa[F];K=Ua.clone(xe.uniforms)}else K=D.uniforms;return K}function J(D,F){let K;for(let xe=0,ue=u.length;xe<ue;xe++){let be=u[xe];if(be.cacheKey===F){K=be,++K.usedTimes;break}}return K===void 0&&(K=new $b(i,F,D,s),u.push(K)),K}function X(D){if(--D.usedTimes===0){let F=u.indexOf(D);u[F]=u[u.length-1],u.pop(),D.destroy()}}function Q(D){c.remove(D)}function ne(){c.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:P,acquireProgram:J,releaseProgram:X,releaseShaderCache:Q,programs:u,dispose:ne}}function jb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function eS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,_,w,A,y){let p=i[e];return p===void 0?(p={id:v.id,object:v,geometry:x,material:_,groupOrder:w,renderOrder:v.renderOrder,z:A,group:y},i[e]=p):(p.id=v.id,p.object=v,p.geometry=x,p.material=_,p.groupOrder=w,p.renderOrder=v.renderOrder,p.z=A,p.group=y),e++,p}function o(v,x,_,w,A,y){let p=a(v,x,_,w,A,y);_.transmission>0?n.push(p):_.transparent===!0?r.push(p):t.push(p)}function c(v,x,_,w,A,y){let p=a(v,x,_,w,A,y);_.transmission>0?n.unshift(p):_.transparent===!0?r.unshift(p):t.unshift(p)}function d(v,x){t.length>1&&t.sort(v||eS),n.length>1&&n.sort(x||fv),r.length>1&&r.sort(x||fv)}function u(){for(let v=e,x=i.length;v<x;v++){let _=i[v];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:d}}function tS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new dv,i.set(n,[a])):r>=s.length?(a=new dv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new re,color:new In};break;case"SpotLight":t={position:new re,direction:new re,color:new In,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new In,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new In,groundColor:new In};break;case"RectAreaLight":t={color:new In,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function iS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rS=0;function sS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function aS(i){let e=new nS,t=iS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new re);let r=new re,s=new hi,a=new hi;function o(d){let u=0,v=0,x=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let _=0,w=0,A=0,y=0,p=0,k=0,z=0,P=0,J=0,X=0,Q=0;d.sort(sS);for(let D=0,F=d.length;D<F;D++){let K=d[D],xe=K.color,ue=K.intensity,be=K.distance,W=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)u+=xe.r*ue,v+=xe.g*ue,x+=xe.b*ue;else if(K.isLightProbe){for(let ye=0;ye<9;ye++)n.probe[ye].addScaledVector(K.sh.coefficients[ye],ue);Q++}else if(K.isDirectionalLight){let ye=e.get(K);if(ye.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Oe=K.shadow,Se=t.get(K);Se.shadowIntensity=Oe.intensity,Se.shadowBias=Oe.bias,Se.shadowNormalBias=Oe.normalBias,Se.shadowRadius=Oe.radius,Se.shadowMapSize=Oe.mapSize,n.directionalShadow[_]=Se,n.directionalShadowMap[_]=W,n.directionalShadowMatrix[_]=K.shadow.matrix,k++}n.directional[_]=ye,_++}else if(K.isSpotLight){let ye=e.get(K);ye.position.setFromMatrixPosition(K.matrixWorld),ye.color.copy(xe).multiplyScalar(ue),ye.distance=be,ye.coneCos=Math.cos(K.angle),ye.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),ye.decay=K.decay,n.spot[A]=ye;let Oe=K.shadow;if(K.map&&(n.spotLightMap[J]=K.map,J++,Oe.updateMatrices(K),K.castShadow&&X++),n.spotLightMatrix[A]=Oe.matrix,K.castShadow){let Se=t.get(K);Se.shadowIntensity=Oe.intensity,Se.shadowBias=Oe.bias,Se.shadowNormalBias=Oe.normalBias,Se.shadowRadius=Oe.radius,Se.shadowMapSize=Oe.mapSize,n.spotShadow[A]=Se,n.spotShadowMap[A]=W,P++}A++}else if(K.isRectAreaLight){let ye=e.get(K);ye.color.copy(xe).multiplyScalar(ue),ye.halfWidth.set(K.width*.5,0,0),ye.halfHeight.set(0,K.height*.5,0),n.rectArea[y]=ye,y++}else if(K.isPointLight){let ye=e.get(K);if(ye.color.copy(K.color).multiplyScalar(K.intensity),ye.distance=K.distance,ye.decay=K.decay,K.castShadow){let Oe=K.shadow,Se=t.get(K);Se.shadowIntensity=Oe.intensity,Se.shadowBias=Oe.bias,Se.shadowNormalBias=Oe.normalBias,Se.shadowRadius=Oe.radius,Se.shadowMapSize=Oe.mapSize,Se.shadowCameraNear=Oe.camera.near,Se.shadowCameraFar=Oe.camera.far,n.pointShadow[w]=Se,n.pointShadowMap[w]=W,n.pointShadowMatrix[w]=K.shadow.matrix,z++}n.point[w]=ye,w++}else if(K.isHemisphereLight){let ye=e.get(K);ye.skyColor.copy(K.color).multiplyScalar(ue),ye.groundColor.copy(K.groundColor).multiplyScalar(ue),n.hemi[p]=ye,p++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let ne=n.hash;(ne.directionalLength!==_||ne.pointLength!==w||ne.spotLength!==A||ne.rectAreaLength!==y||ne.hemiLength!==p||ne.numDirectionalShadows!==k||ne.numPointShadows!==z||ne.numSpotShadows!==P||ne.numSpotMaps!==J||ne.numLightProbes!==Q)&&(n.directional.length=_,n.spot.length=A,n.rectArea.length=y,n.point.length=w,n.hemi.length=p,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=z,n.pointShadowMap.length=z,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=z,n.spotLightMatrix.length=P+J-X,n.spotLightMap.length=J,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=Q,ne.directionalLength=_,ne.pointLength=w,ne.spotLength=A,ne.rectAreaLength=y,ne.hemiLength=p,ne.numDirectionalShadows=k,ne.numPointShadows=z,ne.numSpotShadows=P,ne.numSpotMaps=J,ne.numLightProbes=Q,n.version=rS++)}function c(d,u){let v=0,x=0,_=0,w=0,A=0,y=u.matrixWorldInverse;for(let p=0,k=d.length;p<k;p++){let z=d[p];if(z.isDirectionalLight){let P=n.directional[v];P.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),v++}else if(z.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(z.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),_++}else if(z.isRectAreaLight){let P=n.rectArea[w];P.position.setFromMatrixPosition(z.matrixWorld),P.position.applyMatrix4(y),a.identity(),s.copy(z.matrixWorld),s.premultiply(y),a.extractRotation(s),P.halfWidth.set(z.width*.5,0,0),P.halfHeight.set(0,z.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(z.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(z.matrixWorld),P.position.applyMatrix4(y),x++}else if(z.isHemisphereLight){let P=n.hemi[A];P.direction.setFromMatrixPosition(z.matrixWorld),P.direction.transformDirection(y),A++}}}return{setup:o,setupView:c,state:n}}function pv(i){let e=new aS(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function oS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new pv(i),e.set(r,[o])):s>=a.length?(o=new pv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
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
}`;function uS(i,e,t){let n=new yu,r=new it,s=new it,a=new Bn,o=new Th({depthPacking:A2}),c=new Ah,d={},u=t.maxTextureSize,v={[Es]:qi,[qi]:Es,[Mi]:Mi},x=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:lS,fragmentShader:cS}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let w=new $n;w.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new An(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$p;let p=this.type;this.render=function(X,Q,ne){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||X.length===0)return;let D=i.getRenderTarget(),F=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),xe=i.state;xe.setBlending(Gs),xe.buffers.color.setClear(1,1,1,1),xe.buffers.depth.setTest(!0),xe.setScissorTest(!1);let ue=p!==ia&&this.type===ia,be=p===ia&&this.type!==ia;for(let W=0,ye=X.length;W<ye;W++){let Oe=X[W],Se=Oe.shadow;if(Se===void 0){console.warn("THREE.WebGLShadowMap:",Oe,"has no shadow.");continue}if(Se.autoUpdate===!1&&Se.needsUpdate===!1)continue;r.copy(Se.mapSize);let et=Se.getFrameExtents();if(r.multiply(et),s.copy(Se.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,Se.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,Se.mapSize.y=s.y)),Se.map===null||ue===!0||be===!0){let Ge=this.type!==ia?{minFilter:Pr,magFilter:Pr}:{};Se.map!==null&&Se.map.dispose(),Se.map=new Fi(r.x,r.y,Ge),Se.map.texture.name=Oe.name+".shadowMap",Se.camera.updateProjectionMatrix()}i.setRenderTarget(Se.map),i.clear();let ft=Se.getViewportCount();for(let Ge=0;Ge<ft;Ge++){let Jt=Se.getViewport(Ge);a.set(s.x*Jt.x,s.y*Jt.y,s.x*Jt.z,s.y*Jt.w),xe.viewport(a),Se.updateMatrices(Oe,Ge),n=Se.getFrustum(),P(Q,ne,Se.camera,Oe,this.type)}Se.isPointLightShadow!==!0&&this.type===ia&&k(Se,ne),Se.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(D,F,K)};function k(X,Q){let ne=e.update(A);x.defines.VSM_SAMPLES!==X.blurSamples&&(x.defines.VSM_SAMPLES=X.blurSamples,_.defines.VSM_SAMPLES=X.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),X.mapPass===null&&(X.mapPass=new Fi(r.x,r.y)),x.uniforms.shadow_pass.value=X.map.texture,x.uniforms.resolution.value=X.mapSize,x.uniforms.radius.value=X.radius,i.setRenderTarget(X.mapPass),i.clear(),i.renderBufferDirect(Q,null,ne,x,A,null),_.uniforms.shadow_pass.value=X.mapPass.texture,_.uniforms.resolution.value=X.mapSize,_.uniforms.radius.value=X.radius,i.setRenderTarget(X.map),i.clear(),i.renderBufferDirect(Q,null,ne,_,A,null)}function z(X,Q,ne,D){let F=null,K=ne.isPointLight===!0?X.customDistanceMaterial:X.customDepthMaterial;if(K!==void 0)F=K;else if(F=ne.isPointLight===!0?c:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let xe=F.uuid,ue=Q.uuid,be=d[xe];be===void 0&&(be={},d[xe]=be);let W=be[ue];W===void 0&&(W=F.clone(),be[ue]=W,Q.addEventListener("dispose",J)),F=W}if(F.visible=Q.visible,F.wireframe=Q.wireframe,D===ia?F.side=Q.shadowSide!==null?Q.shadowSide:Q.side:F.side=Q.shadowSide!==null?Q.shadowSide:v[Q.side],F.alphaMap=Q.alphaMap,F.alphaTest=Q.alphaTest,F.map=Q.map,F.clipShadows=Q.clipShadows,F.clippingPlanes=Q.clippingPlanes,F.clipIntersection=Q.clipIntersection,F.displacementMap=Q.displacementMap,F.displacementScale=Q.displacementScale,F.displacementBias=Q.displacementBias,F.wireframeLinewidth=Q.wireframeLinewidth,F.linewidth=Q.linewidth,ne.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let xe=i.properties.get(F);xe.light=ne}return F}function P(X,Q,ne,D,F){if(X.visible===!1)return;if(X.layers.test(Q.layers)&&(X.isMesh||X.isLine||X.isPoints)&&(X.castShadow||X.receiveShadow&&F===ia)&&(!X.frustumCulled||n.intersectsObject(X))){X.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,X.matrixWorld);let ue=e.update(X),be=X.material;if(Array.isArray(be)){let W=ue.groups;for(let ye=0,Oe=W.length;ye<Oe;ye++){let Se=W[ye],et=be[Se.materialIndex];if(et&&et.visible){let ft=z(X,et,D,F);X.onBeforeShadow(i,X,Q,ne,ue,ft,Se),i.renderBufferDirect(ne,null,ue,ft,X,Se),X.onAfterShadow(i,X,Q,ne,ue,ft,Se)}}}else if(be.visible){let W=z(X,be,D,F);X.onBeforeShadow(i,X,Q,ne,ue,W,null),i.renderBufferDirect(ne,null,ue,W,X,null),X.onAfterShadow(i,X,Q,ne,ue,W,null)}}let xe=X.children;for(let ue=0,be=xe.length;ue<be;ue++)P(xe[ue],Q,ne,D,F)}function J(X){X.target.removeEventListener("dispose",J);for(let ne in d){let D=d[ne],F=X.target.uuid;F in D&&(D[F].dispose(),delete D[F])}}}var hS={[Nh]:kh,[Oh]:Gh,[Hh]:Wh,[qo]:Vh,[kh]:Nh,[Gh]:Oh,[Wh]:Hh,[Vh]:qo};function fS(i,e){function t(){let ee=!1,Rt=new Bn,Fe=null,Ye=new Bn(0,0,0,0);return{setMask:function(Dt){Fe!==Dt&&!ee&&(i.colorMask(Dt,Dt,Dt,Dt),Fe=Dt)},setLocked:function(Dt){ee=Dt},setClear:function(Dt,vt,Rn,pi,ei){ei===!0&&(Dt*=pi,vt*=pi,Rn*=pi),Rt.set(Dt,vt,Rn,pi),Ye.equals(Rt)===!1&&(i.clearColor(Dt,vt,Rn,pi),Ye.copy(Rt))},reset:function(){ee=!1,Fe=null,Ye.set(-1,0,0,0)}}}function n(){let ee=!1,Rt=!1,Fe=null,Ye=null,Dt=null;return{setReversed:function(vt){if(Rt!==vt){let Rn=e.get("EXT_clip_control");Rt?Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.ZERO_TO_ONE_EXT):Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.NEGATIVE_ONE_TO_ONE_EXT);let pi=Dt;Dt=null,this.setClear(pi)}Rt=vt},getReversed:function(){return Rt},setTest:function(vt){vt?tt(i.DEPTH_TEST):en(i.DEPTH_TEST)},setMask:function(vt){Fe!==vt&&!ee&&(i.depthMask(vt),Fe=vt)},setFunc:function(vt){if(Rt&&(vt=hS[vt]),Ye!==vt){switch(vt){case Nh:i.depthFunc(i.NEVER);break;case kh:i.depthFunc(i.ALWAYS);break;case Oh:i.depthFunc(i.LESS);break;case qo:i.depthFunc(i.LEQUAL);break;case Hh:i.depthFunc(i.EQUAL);break;case Vh:i.depthFunc(i.GEQUAL);break;case Gh:i.depthFunc(i.GREATER);break;case Wh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=vt}},setLocked:function(vt){ee=vt},setClear:function(vt){Dt!==vt&&(Rt&&(vt=1-vt),i.clearDepth(vt),Dt=vt)},reset:function(){ee=!1,Fe=null,Ye=null,Dt=null,Rt=!1}}}function r(){let ee=!1,Rt=null,Fe=null,Ye=null,Dt=null,vt=null,Rn=null,pi=null,ei=null;return{setTest:function(Fn){ee||(Fn?tt(i.STENCIL_TEST):en(i.STENCIL_TEST))},setMask:function(Fn){Rt!==Fn&&!ee&&(i.stencilMask(Fn),Rt=Fn)},setFunc:function(Fn,Vn,nr){(Fe!==Fn||Ye!==Vn||Dt!==nr)&&(i.stencilFunc(Fn,Vn,nr),Fe=Fn,Ye=Vn,Dt=nr)},setOp:function(Fn,Vn,nr){(vt!==Fn||Rn!==Vn||pi!==nr)&&(i.stencilOp(Fn,Vn,nr),vt=Fn,Rn=Vn,pi=nr)},setLocked:function(Fn){ee=Fn},setClear:function(Fn){ei!==Fn&&(i.clearStencil(Fn),ei=Fn)},reset:function(){ee=!1,Rt=null,Fe=null,Ye=null,Dt=null,vt=null,Rn=null,pi=null,ei=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,d=new WeakMap,u={},v={},x=new WeakMap,_=[],w=null,A=!1,y=null,p=null,k=null,z=null,P=null,J=null,X=null,Q=new In(0,0,0),ne=0,D=!1,F=null,K=null,xe=null,ue=null,be=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Oe=0,Se=i.getParameter(i.VERSION);Se.indexOf("WebGL")!==-1?(Oe=parseFloat(/^WebGL (\d)/.exec(Se)[1]),ye=Oe>=1):Se.indexOf("OpenGL ES")!==-1&&(Oe=parseFloat(/^OpenGL ES (\d)/.exec(Se)[1]),ye=Oe>=2);let et=null,ft={},Ge=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),nn=new Bn().fromArray(Ge),Ce=new Bn().fromArray(Jt);function Xe(ee,Rt,Fe,Ye){let Dt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(ee,vt),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rn=0;Rn<Fe;Rn++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Rt+Rn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return vt}let pt={};pt[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(qo),fe(!1),We(Kp),tt(i.CULL_FACE),O(Gs);function tt(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function en(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function Ft(ee,Rt){return v[ee]!==Rt?(i.bindFramebuffer(ee,Rt),v[ee]=Rt,ee===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Rt),ee===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function un(ee,Rt){let Fe=_,Ye=!1;if(ee){Fe=x.get(Rt),Fe===void 0&&(Fe=[],x.set(Rt,Fe));let Dt=ee.textures;if(Fe.length!==Dt.length||Fe[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Rn=Dt.length;vt<Rn;vt++)Fe[vt]=i.COLOR_ATTACHMENT0+vt;Fe.length=Dt.length,Ye=!0}}else Fe[0]!==i.BACK&&(Fe[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(Fe)}function bn(ee){return w!==ee?(i.useProgram(ee),w=ee,!0):!1}let Le={[lo]:i.FUNC_ADD,[a2]:i.FUNC_SUBTRACT,[o2]:i.FUNC_REVERSE_SUBTRACT};Le[l2]=i.MIN,Le[c2]=i.MAX;let rt={[u2]:i.ZERO,[vo]:i.ONE,[h2]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[v2]:i.SRC_ALPHA_SATURATE,[m2]:i.DST_COLOR,[d2]:i.DST_ALPHA,[f2]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[g2]:i.ONE_MINUS_DST_COLOR,[p2]:i.ONE_MINUS_DST_ALPHA,[x2]:i.CONSTANT_COLOR,[_2]:i.ONE_MINUS_CONSTANT_COLOR,[y2]:i.CONSTANT_ALPHA,[M2]:i.ONE_MINUS_CONSTANT_ALPHA};function O(ee,Rt,Fe,Ye,Dt,vt,Rn,pi,ei,Fn){if(ee===Gs){A===!0&&(en(i.BLEND),A=!1);return}if(A===!1&&(tt(i.BLEND),A=!0),ee!==go){if(ee!==y||Fn!==D){if((p!==lo||P!==lo)&&(i.blendEquation(i.FUNC_ADD),p=lo,P=lo),Fn)switch(ee){case Wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case Qp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}k=null,z=null,J=null,X=null,Q.set(0,0,0),ne=0,y=ee,D=Fn}return}Dt=Dt||Rt,vt=vt||Fe,Rn=Rn||Ye,(Rt!==p||Dt!==P)&&(i.blendEquationSeparate(Le[Rt],Le[Dt]),p=Rt,P=Dt),(Fe!==k||Ye!==z||vt!==J||Rn!==X)&&(i.blendFuncSeparate(rt[Fe],rt[Ye],rt[vt],rt[Rn]),k=Fe,z=Ye,J=vt,X=Rn),(pi.equals(Q)===!1||ei!==ne)&&(i.blendColor(pi.r,pi.g,pi.b,ei),Q.copy(pi),ne=ei),y=ee,D=!1}function Ot(ee,Rt){ee.side===Mi?en(i.CULL_FACE):tt(i.CULL_FACE);let Fe=ee.side===qi;Rt&&(Fe=!Fe),fe(Fe),ee.blending===Wo&&ee.transparent===!1?O(Gs):O(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),a.setFunc(ee.depthFunc),a.setTest(ee.depthTest),a.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let Ye=ee.stencilWrite;o.setTest(Ye),Ye&&(o.setMask(ee.stencilWriteMask),o.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),o.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),qt(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):en(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(ee){F!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),F=ee)}function We(ee){ee!==r2?(tt(i.CULL_FACE),ee!==K&&(ee===Kp?i.cullFace(i.BACK):ee===s2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):en(i.CULL_FACE),K=ee}function qe(ee){ee!==xe&&(ye&&i.lineWidth(ee),xe=ee)}function qt(ee,Rt,Fe){ee?(tt(i.POLYGON_OFFSET_FILL),(ue!==Rt||be!==Fe)&&(i.polygonOffset(Rt,Fe),ue=Rt,be=Fe)):en(i.POLYGON_OFFSET_FILL)}function mt(ee){ee?tt(i.SCISSOR_TEST):en(i.SCISSOR_TEST)}function B(ee){ee===void 0&&(ee=i.TEXTURE0+W-1),et!==ee&&(i.activeTexture(ee),et=ee)}function C(ee,Rt,Fe){Fe===void 0&&(et===null?Fe=i.TEXTURE0+W-1:Fe=et);let Ye=ft[Fe];Ye===void 0&&(Ye={type:void 0,texture:void 0},ft[Fe]=Ye),(Ye.type!==ee||Ye.texture!==Rt)&&(et!==Fe&&(i.activeTexture(Fe),et=Fe),i.bindTexture(ee,Rt||pt[ee]),Ye.type=ee,Ye.texture=Rt)}function oe(){let ee=ft[et];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function He(){try{i.texSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Sn(){try{i.texStorage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Mn(ee){nn.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),nn.copy(ee))}function Gt(ee){Ce.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),Ce.copy(ee))}function It(ee,Rt){let Fe=d.get(Rt);Fe===void 0&&(Fe=new WeakMap,d.set(Rt,Fe));let Ye=Fe.get(ee);Ye===void 0&&(Ye=i.getUniformBlockIndex(Rt,ee.name),Fe.set(ee,Ye))}function tn(ee,Rt){let Ye=d.get(Rt).get(ee);c.get(Rt)!==Ye&&(i.uniformBlockBinding(Rt,Ye,ee.__bindingPointIndex),c.set(Rt,Ye))}function Kn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,ft={},v={},x=new WeakMap,_=[],w=null,A=!1,y=null,p=null,k=null,z=null,P=null,J=null,X=null,Q=new In(0,0,0),ne=0,D=!1,F=null,K=null,xe=null,ue=null,be=null,nn.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:tt,disable:en,bindFramebuffer:Ft,drawBuffers:un,useProgram:bn,setBlending:O,setMaterial:Ot,setFlipSided:fe,setCullFace:We,setLineWidth:qe,setPolygonOffset:qt,setScissorTest:mt,activeTexture:B,bindTexture:C,unbindTexture:oe,compressedTexImage2D:Te,compressedTexImage3D:Ve,texImage2D:Pt,texImage3D:Zt,updateUBOMapping:It,uniformBlockBinding:tn,texStorage2D:Sn,texStorage3D:st,texSubImage2D:He,texSubImage3D:Et,compressedTexSubImage2D:Mt,compressedTexSubImage3D:bt,scissor:Mn,viewport:Gt,reset:Kn}}function dS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new it,u=new WeakMap,v,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(B,C){return _?new OffscreenCanvas(B,C):nc("canvas")}function A(B,C,oe){let Te=1,Ve=mt(B);if((Ve.width>oe||Ve.height>oe)&&(Te=oe/Math.max(Ve.width,Ve.height)),Te<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let He=Math.floor(Te*Ve.width),Et=Math.floor(Te*Ve.height);v===void 0&&(v=w(He,Et));let Mt=C?w(He,Et):v;return Mt.width=He,Mt.height=Et,Mt.getContext("2d").drawImage(B,0,0,He,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ve.width+"x"+Ve.height+") to ("+He+"x"+Et+")."),Mt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ve.width+"x"+Ve.height+")."),B;return B}function y(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function k(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function z(B,C,oe,Te,Ve=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let He=C;if(C===i.RED&&(oe===i.FLOAT&&(He=i.R32F),oe===i.HALF_FLOAT&&(He=i.R16F),oe===i.UNSIGNED_BYTE&&(He=i.R8)),C===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(He=i.R8UI),oe===i.UNSIGNED_SHORT&&(He=i.R16UI),oe===i.UNSIGNED_INT&&(He=i.R32UI),oe===i.BYTE&&(He=i.R8I),oe===i.SHORT&&(He=i.R16I),oe===i.INT&&(He=i.R32I)),C===i.RG&&(oe===i.FLOAT&&(He=i.RG32F),oe===i.HALF_FLOAT&&(He=i.RG16F),oe===i.UNSIGNED_BYTE&&(He=i.RG8)),C===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(He=i.RG8UI),oe===i.UNSIGNED_SHORT&&(He=i.RG16UI),oe===i.UNSIGNED_INT&&(He=i.RG32UI),oe===i.BYTE&&(He=i.RG8I),oe===i.SHORT&&(He=i.RG16I),oe===i.INT&&(He=i.RG32I)),C===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(He=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(He=i.RGB16UI),oe===i.UNSIGNED_INT&&(He=i.RGB32UI),oe===i.BYTE&&(He=i.RGB8I),oe===i.SHORT&&(He=i.RGB16I),oe===i.INT&&(He=i.RGB32I)),C===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(He=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(He=i.RGBA16UI),oe===i.UNSIGNED_INT&&(He=i.RGBA32UI),oe===i.BYTE&&(He=i.RGBA8I),oe===i.SHORT&&(He=i.RGBA16I),oe===i.INT&&(He=i.RGBA32I)),C===i.RGB&&oe===i.UNSIGNED_INT_5_9_9_9_REV&&(He=i.RGB9_E5),C===i.RGBA){let Et=Ve?du:jn.getTransfer(Te);oe===i.FLOAT&&(He=i.RGBA32F),oe===i.HALF_FLOAT&&(He=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(He=Et===ci?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT_4_4_4_4&&(He=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(He=i.RGB5_A1)}return(He===i.R16F||He===i.R32F||He===i.RG16F||He===i.RG32F||He===i.RGBA16F||He===i.RGBA32F)&&e.get("EXT_color_buffer_float"),He}function P(B,C){let oe;return B?C===null||C===xo||C===il?oe=i.DEPTH24_STENCIL8:C===Rs?oe=i.DEPTH32F_STENCIL8:C===pc&&(oe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xo||C===il?oe=i.DEPTH_COMPONENT24:C===Rs?oe=i.DEPTH_COMPONENT32F:C===pc&&(oe=i.DEPTH_COMPONENT16),oe}function J(B,C){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==Pr&&B.minFilter!==Bi?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function X(B){let C=B.target;C.removeEventListener("dispose",X),ne(C),C.isVideoTexture&&u.delete(C)}function Q(B){let C=B.target;C.removeEventListener("dispose",Q),F(C)}function ne(B){let C=n.get(B);if(C.__webglInit===void 0)return;let oe=B.source,Te=x.get(oe);if(Te){let Ve=Te[C.__cacheKey];Ve.usedTimes--,Ve.usedTimes===0&&D(B),Object.keys(Te).length===0&&x.delete(oe)}n.remove(B)}function D(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let oe=B.source,Te=x.get(oe);delete Te[C.__cacheKey],a.memory.textures--}function F(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(C.__webglFramebuffer[Te]))for(let Ve=0;Ve<C.__webglFramebuffer[Te].length;Ve++)i.deleteFramebuffer(C.__webglFramebuffer[Te][Ve]);else i.deleteFramebuffer(C.__webglFramebuffer[Te]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Te])}else{if(Array.isArray(C.__webglFramebuffer))for(let Te=0;Te<C.__webglFramebuffer.length;Te++)i.deleteFramebuffer(C.__webglFramebuffer[Te]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Te=0;Te<C.__webglColorRenderbuffer.length;Te++)C.__webglColorRenderbuffer[Te]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Te]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let oe=B.textures;for(let Te=0,Ve=oe.length;Te<Ve;Te++){let He=n.get(oe[Te]);He.__webglTexture&&(i.deleteTexture(He.__webglTexture),a.memory.textures--),n.remove(oe[Te])}n.remove(B)}let K=0;function xe(){K=0}function ue(){let B=K;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),K+=1,B}function be(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function W(B,C){let oe=n.get(B);if(B.isVideoTexture&&qe(B),B.isRenderTargetTexture===!1&&B.version>0&&oe.__version!==B.version){let Te=B.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(oe,B,C);return}}t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+C)}function ye(B,C){let oe=n.get(B);if(B.version>0&&oe.__version!==B.version){Ce(oe,B,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+C)}function Oe(B,C){let oe=n.get(B);if(B.version>0&&oe.__version!==B.version){Ce(oe,B,C);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+C)}function Se(B,C){let oe=n.get(B);if(B.version>0&&oe.__version!==B.version){Xe(oe,B,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+C)}let et={[ec]:i.REPEAT,[oo]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},ft={[Pr]:i.NEAREST,[E2]:i.NEAREST_MIPMAP_NEAREST,[Uu]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Ge={[P2]:i.NEVER,[U2]:i.ALWAYS,[I2]:i.LESS,[fm]:i.LEQUAL,[L2]:i.EQUAL,[z2]:i.GEQUAL,[F2]:i.GREATER,[D2]:i.NOTEQUAL};function Jt(B,C){if(C.type===Rs&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Bi||C.magFilter===Qh||C.magFilter===Uu||C.magFilter===As||C.minFilter===Bi||C.minFilter===Qh||C.minFilter===Uu||C.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,et[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,et[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,et[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ft[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ft[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ge[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pr||C.minFilter!==Uu&&C.minFilter!==As||C.type===Rs&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function nn(B,C){let oe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",X));let Te=C.source,Ve=x.get(Te);Ve===void 0&&(Ve={},x.set(Te,Ve));let He=be(C);if(He!==B.__cacheKey){Ve[He]===void 0&&(Ve[He]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),Ve[He].usedTimes++;let Et=Ve[B.__cacheKey];Et!==void 0&&(Ve[B.__cacheKey].usedTimes--,Et.usedTimes===0&&D(C)),B.__cacheKey=He,B.__webglTexture=Ve[He].texture}return oe}function Ce(B,C,oe){let Te=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Te=i.TEXTURE_3D);let Ve=nn(B,C),He=C.source;t.bindTexture(Te,B.__webglTexture,i.TEXTURE0+oe);let Et=n.get(He);if(He.version!==Et.__version||Ve===!0){t.activeTexture(i.TEXTURE0+oe);let Mt=jn.getPrimaries(jn.workingColorSpace),bt=C.colorSpace===za?null:jn.getPrimaries(C.colorSpace),Sn=C.colorSpace===za||Mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Sn);let st=A(C.image,!1,r.maxTextureSize);st=qt(C,st);let Pt=s.convert(C.format,C.colorSpace),Zt=s.convert(C.type),Mn=z(C.internalFormat,Pt,Zt,C.colorSpace,C.isVideoTexture);Jt(Te,C);let Gt,It=C.mipmaps,tn=C.isVideoTexture!==!0,Kn=Et.__version===void 0||Ve===!0,ee=He.dataReady,Rt=J(C,st);if(C.isDepthTexture)Mn=P(C.format===Xo,C.type),Kn&&(tn?t.texStorage2D(i.TEXTURE_2D,1,Mn,st.width,st.height):t.texImage2D(i.TEXTURE_2D,0,Mn,st.width,st.height,0,Pt,Zt,null));else if(C.isDataTexture)if(It.length>0){tn&&Kn&&t.texStorage2D(i.TEXTURE_2D,Rt,Mn,It[0].width,It[0].height);for(let Fe=0,Ye=It.length;Fe<Ye;Fe++)Gt=It[Fe],tn?ee&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Gt.width,Gt.height,Pt,Zt,Gt.data):t.texImage2D(i.TEXTURE_2D,Fe,Mn,Gt.width,Gt.height,0,Pt,Zt,Gt.data);C.generateMipmaps=!1}else tn?(Kn&&t.texStorage2D(i.TEXTURE_2D,Rt,Mn,st.width,st.height),ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Pt,Zt,st.data)):t.texImage2D(i.TEXTURE_2D,0,Mn,st.width,st.height,0,Pt,Zt,st.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){tn&&Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Mn,It[0].width,It[0].height,st.depth);for(let Fe=0,Ye=It.length;Fe<Ye;Fe++)if(Gt=It[Fe],C.format!==rs)if(Pt!==null)if(tn){if(ee)if(C.layerUpdates.size>0){let Dt=_m(Gt.width,Gt.height,C.format,C.type);for(let vt of C.layerUpdates){let Rn=Gt.data.subarray(vt*Dt/Gt.data.BYTES_PER_ELEMENT,(vt+1)*Dt/Gt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,vt,Gt.width,Gt.height,1,Pt,Rn)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Gt.width,Gt.height,st.depth,Pt,Gt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Fe,Mn,Gt.width,Gt.height,st.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tn?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Gt.width,Gt.height,st.depth,Pt,Zt,Gt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Fe,Mn,Gt.width,Gt.height,st.depth,0,Pt,Zt,Gt.data)}else{tn&&Kn&&t.texStorage2D(i.TEXTURE_2D,Rt,Mn,It[0].width,It[0].height);for(let Fe=0,Ye=It.length;Fe<Ye;Fe++)Gt=It[Fe],C.format!==rs?Pt!==null?tn?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,Fe,0,0,Gt.width,Gt.height,Pt,Gt.data):t.compressedTexImage2D(i.TEXTURE_2D,Fe,Mn,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tn?ee&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Gt.width,Gt.height,Pt,Zt,Gt.data):t.texImage2D(i.TEXTURE_2D,Fe,Mn,Gt.width,Gt.height,0,Pt,Zt,Gt.data)}else if(C.isDataArrayTexture)if(tn){if(Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Mn,st.width,st.height,st.depth),ee)if(C.layerUpdates.size>0){let Fe=_m(st.width,st.height,C.format,C.type);for(let Ye of C.layerUpdates){let Dt=st.data.subarray(Ye*Fe/st.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/st.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,st.width,st.height,1,Pt,Zt,Dt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Pt,Zt,st.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Mn,st.width,st.height,st.depth,0,Pt,Zt,st.data);else if(C.isData3DTexture)tn?(Kn&&t.texStorage3D(i.TEXTURE_3D,Rt,Mn,st.width,st.height,st.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Pt,Zt,st.data)):t.texImage3D(i.TEXTURE_3D,0,Mn,st.width,st.height,st.depth,0,Pt,Zt,st.data);else if(C.isFramebufferTexture){if(Kn)if(tn)t.texStorage2D(i.TEXTURE_2D,Rt,Mn,st.width,st.height);else{let Fe=st.width,Ye=st.height;for(let Dt=0;Dt<Rt;Dt++)t.texImage2D(i.TEXTURE_2D,Dt,Mn,Fe,Ye,0,Pt,Zt,null),Fe>>=1,Ye>>=1}}else if(It.length>0){if(tn&&Kn){let Fe=mt(It[0]);t.texStorage2D(i.TEXTURE_2D,Rt,Mn,Fe.width,Fe.height)}for(let Fe=0,Ye=It.length;Fe<Ye;Fe++)Gt=It[Fe],tn?ee&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Pt,Zt,Gt):t.texImage2D(i.TEXTURE_2D,Fe,Mn,Pt,Zt,Gt);C.generateMipmaps=!1}else if(tn){if(Kn){let Fe=mt(st);t.texStorage2D(i.TEXTURE_2D,Rt,Mn,Fe.width,Fe.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Zt,st)}else t.texImage2D(i.TEXTURE_2D,0,Mn,Pt,Zt,st);y(C)&&p(Te),Et.__version=He.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Xe(B,C,oe){if(C.image.length!==6)return;let Te=nn(B,C),Ve=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+oe);let He=n.get(Ve);if(Ve.version!==He.__version||Te===!0){t.activeTexture(i.TEXTURE0+oe);let Et=jn.getPrimaries(jn.workingColorSpace),Mt=C.colorSpace===za?null:jn.getPrimaries(C.colorSpace),bt=C.colorSpace===za||Et===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Sn=C.isCompressedTexture||C.image[0].isCompressedTexture,st=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let Ye=0;Ye<6;Ye++)!Sn&&!st?Pt[Ye]=A(C.image[Ye],!0,r.maxCubemapSize):Pt[Ye]=st?C.image[Ye].image:C.image[Ye],Pt[Ye]=qt(C,Pt[Ye]);let Zt=Pt[0],Mn=s.convert(C.format,C.colorSpace),Gt=s.convert(C.type),It=z(C.internalFormat,Mn,Gt,C.colorSpace),tn=C.isVideoTexture!==!0,Kn=He.__version===void 0||Te===!0,ee=Ve.dataReady,Rt=J(C,Zt);Jt(i.TEXTURE_CUBE_MAP,C);let Fe;if(Sn){tn&&Kn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,It,Zt.width,Zt.height);for(let Ye=0;Ye<6;Ye++){Fe=Pt[Ye].mipmaps;for(let Dt=0;Dt<Fe.length;Dt++){let vt=Fe[Dt];C.format!==rs?Mn!==null?tn?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,0,0,vt.width,vt.height,Mn,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,It,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,0,0,vt.width,vt.height,Mn,Gt,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,It,vt.width,vt.height,0,Mn,Gt,vt.data)}}}else{if(Fe=C.mipmaps,tn&&Kn){Fe.length>0&&Rt++;let Ye=mt(Pt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,It,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(st){tn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,Pt[Ye].width,Pt[Ye].height,Mn,Gt,Pt[Ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,It,Pt[Ye].width,Pt[Ye].height,0,Mn,Gt,Pt[Ye].data);for(let Dt=0;Dt<Fe.length;Dt++){let Rn=Fe[Dt].image[Ye].image;tn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,0,0,Rn.width,Rn.height,Mn,Gt,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,It,Rn.width,Rn.height,0,Mn,Gt,Rn.data)}}else{tn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,Mn,Gt,Pt[Ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,It,Mn,Gt,Pt[Ye]);for(let Dt=0;Dt<Fe.length;Dt++){let vt=Fe[Dt];tn?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,0,0,Mn,Gt,vt.image[Ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,It,Mn,Gt,vt.image[Ye])}}}y(C)&&p(i.TEXTURE_CUBE_MAP),He.__version=Ve.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function pt(B,C,oe,Te,Ve,He){let Et=s.convert(oe.format,oe.colorSpace),Mt=s.convert(oe.type),bt=z(oe.internalFormat,Et,Mt,oe.colorSpace),Sn=n.get(C),st=n.get(oe);if(st.__renderTarget=C,!Sn.__hasExternalTextures){let Pt=Math.max(1,C.width>>He),Zt=Math.max(1,C.height>>He);Ve===i.TEXTURE_3D||Ve===i.TEXTURE_2D_ARRAY?t.texImage3D(Ve,He,bt,Pt,Zt,C.depth,0,Et,Mt,null):t.texImage2D(Ve,He,bt,Pt,Zt,0,Et,Mt,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),We(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,Ve,st.__webglTexture,0,fe(C)):(Ve===i.TEXTURE_2D||Ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,Ve,st.__webglTexture,He),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(B,C,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let Te=C.depthTexture,Ve=Te&&Te.isDepthTexture?Te.type:null,He=P(C.stencilBuffer,Ve),Et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=fe(C);We(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,He,C.width,C.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,He,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,He,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,B)}else{let Te=C.textures;for(let Ve=0;Ve<Te.length;Ve++){let He=Te[Ve],Et=s.convert(He.format,He.colorSpace),Mt=s.convert(He.type),bt=z(He.internalFormat,Et,Mt,He.colorSpace),Sn=fe(C);oe&&We(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Sn,bt,C.width,C.height):We(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Sn,bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Te=n.get(C.depthTexture);Te.__renderTarget=C,(!Te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);let Ve=Te.__webglTexture,He=fe(C);if(C.depthTexture.format===Go)We(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ve,0,He):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ve,0);else if(C.depthTexture.format===Xo)We(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ve,0,He):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ve,0);else throw new Error("Unknown depthTexture format")}function Ft(B){let C=n.get(B),oe=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let Te=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Te){let Ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Te.removeEventListener("dispose",Ve)};Te.addEventListener("dispose",Ve),C.__depthDisposeCallback=Ve}C.__boundDepthTexture=Te}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");en(C.__webglFramebuffer,B)}else if(oe){C.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Te]),C.__webglDepthbuffer[Te]===void 0)C.__webglDepthbuffer[Te]=i.createRenderbuffer(),tt(C.__webglDepthbuffer[Te],B,!1);else{let Ve=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=C.__webglDepthbuffer[Te];i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,He)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),tt(C.__webglDepthbuffer,B,!1);else{let Te=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,Ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(B,C,oe){let Te=n.get(B);C!==void 0&&pt(Te.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&Ft(B)}function bn(B){let C=B.texture,oe=n.get(B),Te=n.get(C);B.addEventListener("dispose",Q);let Ve=B.textures,He=B.isWebGLCubeRenderTarget===!0,Et=Ve.length>1;if(Et||(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=C.version,a.memory.textures++),He){oe.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer[Mt]=[];for(let bt=0;bt<C.mipmaps.length;bt++)oe.__webglFramebuffer[Mt][bt]=i.createFramebuffer()}else oe.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Mt=0;Mt<C.mipmaps.length;Mt++)oe.__webglFramebuffer[Mt]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Et)for(let Mt=0,bt=Ve.length;Mt<bt;Mt++){let Sn=n.get(Ve[Mt]);Sn.__webglTexture===void 0&&(Sn.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&We(B)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Ve.length;Mt++){let bt=Ve[Mt];oe.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[Mt]);let Sn=s.convert(bt.format,bt.colorSpace),st=s.convert(bt.type),Pt=z(bt.internalFormat,Sn,st,bt.colorSpace,B.isXRRenderTarget===!0),Zt=fe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Pt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(oe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(He){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,C);for(let Mt=0;Mt<6;Mt++)if(C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)pt(oe.__webglFramebuffer[Mt][bt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,bt);else pt(oe.__webglFramebuffer[Mt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);y(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Et){for(let Mt=0,bt=Ve.length;Mt<bt;Mt++){let Sn=Ve[Mt],st=n.get(Sn);t.bindTexture(i.TEXTURE_2D,st.__webglTexture),Jt(i.TEXTURE_2D,Sn),pt(oe.__webglFramebuffer,B,Sn,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),y(Sn)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Mt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Mt,Te.__webglTexture),Jt(Mt,C),C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)pt(oe.__webglFramebuffer[bt],B,C,i.COLOR_ATTACHMENT0,Mt,bt);else pt(oe.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,Mt,0);y(C)&&p(Mt),t.unbindTexture()}B.depthBuffer&&Ft(B)}function Le(B){let C=B.textures;for(let oe=0,Te=C.length;oe<Te;oe++){let Ve=C[oe];if(y(Ve)){let He=k(B),Et=n.get(Ve).__webglTexture;t.bindTexture(He,Et),p(He),t.unbindTexture()}}}let rt=[],O=[];function Ot(B){if(B.samples>0){if(We(B)===!1){let C=B.textures,oe=B.width,Te=B.height,Ve=i.COLOR_BUFFER_BIT,He=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(B),Mt=C.length>1;if(Mt)for(let bt=0;bt<C.length;bt++)t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Ve|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Ve|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let Sn=n.get(C[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Sn,0)}i.blitFramebuffer(0,0,oe,Te,0,0,oe,Te,Ve,i.NEAREST),c===!0&&(rt.length=0,O.length=0,rt.push(i.COLOR_ATTACHMENT0+bt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(rt.push(He),O.push(He),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let bt=0;bt<C.length;bt++){t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let Sn=n.get(C[bt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Sn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function fe(B){return Math.min(r.maxSamples,B.samples)}function We(B){let C=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function qe(B){let C=a.render.frame;u.get(B)!==C&&(u.set(B,C),B.update())}function qt(B,C){let oe=B.colorSpace,Te=B.format,Ve=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||oe!==Zo&&oe!==za&&(jn.getTransfer(oe)===ci?(Te!==rs||Ve!==ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),C}function mt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(d.width=B.naturalWidth||B.width,d.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(d.width=B.displayWidth,d.height=B.displayHeight):(d.width=B.width,d.height=B.height),d}this.allocateTextureUnit=ue,this.resetTextureUnits=xe,this.setTexture2D=W,this.setTexture2DArray=ye,this.setTexture3D=Oe,this.setTextureCube=Se,this.rebindTextures=un,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=We}function pS(i,e){function t(n,r=za){let s,a=jn.getTransfer(r);if(n===ra)return i.UNSIGNED_BYTE;if(n===ef)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nm)return i.BYTE;if(n===im)return i.SHORT;if(n===pc)return i.UNSIGNED_SHORT;if(n===jh)return i.INT;if(n===xo)return i.UNSIGNED_INT;if(n===Rs)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===sm)return i.ALPHA;if(n===am)return i.RGB;if(n===rs)return i.RGBA;if(n===om)return i.LUMINANCE;if(n===lm)return i.LUMINANCE_ALPHA;if(n===Go)return i.DEPTH_COMPONENT;if(n===Xo)return i.DEPTH_STENCIL;if(n===cm)return i.RED;if(n===nf)return i.RED_INTEGER;if(n===um)return i.RG;if(n===rf)return i.RG_INTEGER;if(n===sf)return i.RGBA_INTEGER;if(n===Bu||n===Nu||n===ku||n===Ou)if(a===ci)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ku)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ku)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ou)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===af||n===of||n===lf||n===cf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===af)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===hf||n===ff)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uf||n===hf)return a===ci?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ff)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===df||n===pf||n===mf||n===gf||n===vf||n===xf||n===_f||n===yf||n===Mf||n===bf||n===Sf||n===wf||n===Ef||n===Tf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===df)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ef)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tf)return a===ci?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hu||n===Af||n===Rf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Hu)return a===ci?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Af)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hm||n===Cf||n===Pf||n===If)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===If)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===il?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mS={type:"move"},Gu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let A of e.hand.values()){let y=t.getJointPose(A,n),p=this._getHandJoint(d,A);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let u=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],x=u.position.distanceTo(v.position),_=.02,w=.005;d.inputState.pinching&&x>_+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=_-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`,Lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Vi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:gS,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new An(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fm=class extends Ia{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,d=null,u=null,v=null,x=null,_=null,w=null,A=new Lm,y=t.getContextAttributes(),p=null,k=null,z=[],P=[],J=new it,X=null,Q=new Cr;Q.viewport=new Bn;let ne=new Cr;ne.viewport=new Bn;let D=[Q,ne],F=new Bh,K=null,xe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ce){let Xe=z[Ce];return Xe===void 0&&(Xe=new Gu,z[Ce]=Xe),Xe.getTargetRaySpace()},this.getControllerGrip=function(Ce){let Xe=z[Ce];return Xe===void 0&&(Xe=new Gu,z[Ce]=Xe),Xe.getGripSpace()},this.getHand=function(Ce){let Xe=z[Ce];return Xe===void 0&&(Xe=new Gu,z[Ce]=Xe),Xe.getHandSpace()};function ue(Ce){let Xe=P.indexOf(Ce.inputSource);if(Xe===-1)return;let pt=z[Xe];pt!==void 0&&(pt.update(Ce.inputSource,Ce.frame,d||a),pt.dispatchEvent({type:Ce.type,data:Ce.inputSource}))}function be(){r.removeEventListener("select",ue),r.removeEventListener("selectstart",ue),r.removeEventListener("selectend",ue),r.removeEventListener("squeeze",ue),r.removeEventListener("squeezestart",ue),r.removeEventListener("squeezeend",ue),r.removeEventListener("end",be),r.removeEventListener("inputsourceschange",W);for(let Ce=0;Ce<z.length;Ce++){let Xe=P[Ce];Xe!==null&&(P[Ce]=null,z[Ce].disconnect(Xe))}K=null,xe=null,A.reset(),e.setRenderTarget(p),_=null,x=null,v=null,r=null,k=null,nn.stop(),n.isPresenting=!1,e.setPixelRatio(X),e.setSize(J.width,J.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ce){s=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ce){o=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Ce){d=Ce},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(Ce){if(r=Ce,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",ue),r.addEventListener("selectstart",ue),r.addEventListener("selectend",ue),r.addEventListener("squeeze",ue),r.addEventListener("squeezestart",ue),r.addEventListener("squeezeend",ue),r.addEventListener("end",be),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),X=e.getPixelRatio(),e.getSize(J),r.renderState.layers===void 0){let Xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,t,Xe),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),k=new Fi(_.framebufferWidth,_.framebufferHeight,{format:rs,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Xe=null,pt=null,tt=null;y.depth&&(tt=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=y.stencil?Xo:Go,pt=y.stencil?il:xo);let en={colorFormat:t.RGBA8,depthFormat:tt,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(en),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),k=new Fi(x.textureWidth,x.textureHeight,{format:rs,type:ra,depthTexture:new Su(x.textureWidth,x.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(o),nn.setContext(r),nn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function W(Ce){for(let Xe=0;Xe<Ce.removed.length;Xe++){let pt=Ce.removed[Xe],tt=P.indexOf(pt);tt>=0&&(P[tt]=null,z[tt].disconnect(pt))}for(let Xe=0;Xe<Ce.added.length;Xe++){let pt=Ce.added[Xe],tt=P.indexOf(pt);if(tt===-1){for(let Ft=0;Ft<z.length;Ft++)if(Ft>=P.length){P.push(pt),tt=Ft;break}else if(P[Ft]===null){P[Ft]=pt,tt=Ft;break}if(tt===-1)break}let en=z[tt];en&&en.connect(pt)}}let ye=new re,Oe=new re;function Se(Ce,Xe,pt){ye.setFromMatrixPosition(Xe.matrixWorld),Oe.setFromMatrixPosition(pt.matrixWorld);let tt=ye.distanceTo(Oe),en=Xe.projectionMatrix.elements,Ft=pt.projectionMatrix.elements,un=en[14]/(en[10]-1),bn=en[14]/(en[10]+1),Le=(en[9]+1)/en[5],rt=(en[9]-1)/en[5],O=(en[8]-1)/en[0],Ot=(Ft[8]+1)/Ft[0],fe=un*O,We=un*Ot,qe=tt/(-O+Ot),qt=qe*-O;if(Xe.matrixWorld.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.translateX(qt),Ce.translateZ(qe),Ce.matrixWorld.compose(Ce.position,Ce.quaternion,Ce.scale),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert(),en[10]===-1)Ce.projectionMatrix.copy(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Xe.projectionMatrixInverse);else{let mt=un+qe,B=bn+qe,C=fe-qt,oe=We+(tt-qt),Te=Le*bn/B*mt,Ve=rt*bn/B*mt;Ce.projectionMatrix.makePerspective(C,oe,Te,Ve,mt,B),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert()}}function et(Ce,Xe){Xe===null?Ce.matrixWorld.copy(Ce.matrix):Ce.matrixWorld.multiplyMatrices(Xe.matrixWorld,Ce.matrix),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert()}this.updateCamera=function(Ce){if(r===null)return;let Xe=Ce.near,pt=Ce.far;A.texture!==null&&(A.depthNear>0&&(Xe=A.depthNear),A.depthFar>0&&(pt=A.depthFar)),F.near=ne.near=Q.near=Xe,F.far=ne.far=Q.far=pt,(K!==F.near||xe!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),K=F.near,xe=F.far),Q.layers.mask=Ce.layers.mask|2,ne.layers.mask=Ce.layers.mask|4,F.layers.mask=Q.layers.mask|ne.layers.mask;let tt=Ce.parent,en=F.cameras;et(F,tt);for(let Ft=0;Ft<en.length;Ft++)et(en[Ft],tt);en.length===2?Se(F,Q,ne):F.projectionMatrix.copy(Q.projectionMatrix),ft(Ce,F,tt)};function ft(Ce,Xe,pt){pt===null?Ce.matrix.copy(Xe.matrixWorld):(Ce.matrix.copy(pt.matrixWorld),Ce.matrix.invert(),Ce.matrix.multiply(Xe.matrixWorld)),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.updateMatrixWorld(!0),Ce.projectionMatrix.copy(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Xe.projectionMatrixInverse),Ce.isPerspectiveCamera&&(Ce.fov=hh*2*Math.atan(1/Ce.projectionMatrix.elements[5]),Ce.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(x===null&&_===null))return c},this.setFoveation=function(Ce){c=Ce,x!==null&&(x.fixedFoveation=Ce),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Ce)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(F)};let Ge=null;function Jt(Ce,Xe){if(u=Xe.getViewerPose(d||a),w=Xe,u!==null){let pt=u.views;_!==null&&(e.setRenderTargetFramebuffer(k,_.framebuffer),e.setRenderTarget(k));let tt=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,tt=!0);for(let Ft=0;Ft<pt.length;Ft++){let un=pt[Ft],bn=null;if(_!==null)bn=_.getViewport(un);else{let rt=v.getViewSubImage(x,un);bn=rt.viewport,Ft===0&&(e.setRenderTargetTextures(k,rt.colorTexture,x.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(k))}let Le=D[Ft];Le===void 0&&(Le=new Cr,Le.layers.enable(Ft),Le.viewport=new Bn,D[Ft]=Le),Le.matrix.fromArray(un.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(un.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(bn.x,bn.y,bn.width,bn.height),Ft===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),tt===!0&&F.cameras.push(Le)}let en=r.enabledFeatures;if(en&&en.includes("depth-sensing")){let Ft=v.getDepthInformation(pt[0]);Ft&&Ft.isValid&&Ft.texture&&A.init(e,Ft,r.renderState)}}for(let pt=0;pt<z.length;pt++){let tt=P[pt],en=z[pt];tt!==null&&en!==void 0&&en.update(tt,Xe,d||a)}Ge&&Ge(Ce,Xe),Xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xe}),w=null}let nn=new gv;nn.setAnimationLoop(Jt),this.setAnimationLoop=function(Ce){Ge=Ce},this.dispose=function(){}}},ol=new ps,xS=new hi;function _S(i,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,mm(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function r(y,p,k,z,P){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(y,p):p.isMeshToonMaterial?(s(y,p),v(y,p)):p.isMeshPhongMaterial?(s(y,p),u(y,p)):p.isMeshStandardMaterial?(s(y,p),x(y,p),p.isMeshPhysicalMaterial&&_(y,p,P)):p.isMeshMatcapMaterial?(s(y,p),w(y,p)):p.isMeshDepthMaterial?s(y,p):p.isMeshDistanceMaterial?(s(y,p),A(y,p)):p.isMeshNormalMaterial?s(y,p):p.isLineBasicMaterial?(a(y,p),p.isLineDashedMaterial&&o(y,p)):p.isPointsMaterial?c(y,p,k,z):p.isSpriteMaterial?d(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===qi&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===qi&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let k=e.get(p),z=k.envMap,P=k.envMapRotation;z&&(y.envMap.value=z,ol.copy(P),ol.x*=-1,ol.y*=-1,ol.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(ol.y*=-1,ol.z*=-1),y.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(ol)),y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function a(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function o(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function c(y,p,k,z){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*k,y.scale.value=z*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function d(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function v(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function x(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function _(y,p,k){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qi&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=k.texture,y.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,p){p.matcap&&(y.matcap.value=p.matcap)}function A(y,p){let k=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(k.matrixWorld),y.nearDistance.value=k.shadow.camera.near,y.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(k,z){let P=z.program;n.uniformBlockBinding(k,P)}function d(k,z){let P=r[k.id];P===void 0&&(w(k),P=u(k),r[k.id]=P,k.addEventListener("dispose",y));let J=z.program;n.updateUBOMapping(k,J);let X=e.render.frame;s[k.id]!==X&&(x(k),s[k.id]=X)}function u(k){let z=v();k.__bindingPointIndex=z;let P=i.createBuffer(),J=k.__size,X=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,J,X),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,z,P),P}function v(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(k){let z=r[k.id],P=k.uniforms,J=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let X=0,Q=P.length;X<Q;X++){let ne=Array.isArray(P[X])?P[X]:[P[X]];for(let D=0,F=ne.length;D<F;D++){let K=ne[D];if(_(K,X,D,J)===!0){let xe=K.__offset,ue=Array.isArray(K.value)?K.value:[K.value],be=0;for(let W=0;W<ue.length;W++){let ye=ue[W],Oe=A(ye);typeof ye=="number"||typeof ye=="boolean"?(K.__data[0]=ye,i.bufferSubData(i.UNIFORM_BUFFER,xe+be,K.__data)):ye.isMatrix3?(K.__data[0]=ye.elements[0],K.__data[1]=ye.elements[1],K.__data[2]=ye.elements[2],K.__data[3]=0,K.__data[4]=ye.elements[3],K.__data[5]=ye.elements[4],K.__data[6]=ye.elements[5],K.__data[7]=0,K.__data[8]=ye.elements[6],K.__data[9]=ye.elements[7],K.__data[10]=ye.elements[8],K.__data[11]=0):(ye.toArray(K.__data,be),be+=Oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,xe,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(k,z,P,J){let X=k.value,Q=z+"_"+P;if(J[Q]===void 0)return typeof X=="number"||typeof X=="boolean"?J[Q]=X:J[Q]=X.clone(),!0;{let ne=J[Q];if(typeof X=="number"||typeof X=="boolean"){if(ne!==X)return J[Q]=X,!0}else if(ne.equals(X)===!1)return ne.copy(X),!0}return!1}function w(k){let z=k.uniforms,P=0,J=16;for(let Q=0,ne=z.length;Q<ne;Q++){let D=Array.isArray(z[Q])?z[Q]:[z[Q]];for(let F=0,K=D.length;F<K;F++){let xe=D[F],ue=Array.isArray(xe.value)?xe.value:[xe.value];for(let be=0,W=ue.length;be<W;be++){let ye=ue[be],Oe=A(ye),Se=P%J,et=Se%Oe.boundary,ft=Se+et;P+=et,ft!==0&&J-ft<Oe.storage&&(P+=J-ft),xe.__data=new Float32Array(Oe.storage/Float32Array.BYTES_PER_ELEMENT),xe.__offset=P,P+=Oe.storage}}}let X=P%J;return X>0&&(P+=J-X),k.__size=P,k.__cache={},this}function A(k){let z={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(z.boundary=4,z.storage=4):k.isVector2?(z.boundary=8,z.storage=8):k.isVector3||k.isColor?(z.boundary=16,z.storage=12):k.isVector4?(z.boundary=16,z.storage=16):k.isMatrix3?(z.boundary=48,z.storage=48):k.isMatrix4?(z.boundary=64,z.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),z}function y(k){let z=k.target;z.removeEventListener("dispose",y);let P=a.indexOf(z.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(r[z.id]),delete r[z.id],delete s[z.id]}function p(){for(let k in r)i.deleteBuffer(r[k]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}var Uf=class{constructor(e={}){let{canvas:t=B2(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let w=new Uint32Array(4),A=new Int32Array(4),y=null,p=null,k=[],z=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ei,this.toneMapping=qs,this.toneMappingExposure=1;let P=this,J=!1,X=0,Q=0,ne=null,D=-1,F=null,K=new Bn,xe=new Bn,ue=null,be=new In(0),W=0,ye=t.width,Oe=t.height,Se=1,et=null,ft=null,Ge=new Bn(0,0,ye,Oe),Jt=new Bn(0,0,ye,Oe),nn=!1,Ce=new yu,Xe=!1,pt=!1,tt=new hi,en=new hi,Ft=new re,un=new Bn,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function rt(){return ne===null?Se:1}let O=n;function Ot(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",vt,!1),O===null){let se="webgl2";if(O=Ot(se,L),O===null)throw Ot(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let fe,We,qe,qt,mt,B,C,oe,Te,Ve,He,Et,Mt,bt,Sn,st,Pt,Zt,Mn,Gt,It,tn,Kn,ee;function Rt(){fe=new BM(O),fe.init(),tn=new pS(O,fe),We=new IM(O,fe,e,tn),qe=new fS(O,fe),We.reverseDepthBuffer&&x&&qe.buffers.depth.setReversed(!0),qt=new OM(O),mt=new jb,B=new dS(O,fe,qe,mt,We,tn,qt),C=new FM(P),oe=new UM(P),Te=new Z_(O),Kn=new CM(O,Te),Ve=new NM(O,Te,qt,Kn),He=new VM(O,Ve,Te,qt),Mn=new HM(O,We,B),st=new LM(mt),Et=new Qb(P,C,oe,fe,We,Kn,st),Mt=new _S(P,mt),bt=new tS,Sn=new oS(fe),Zt=new RM(P,C,oe,qe,He,_,c),Pt=new uS(P,He,We),ee=new yS(O,qt,We,qe),Gt=new PM(O,fe,qt),It=new kM(O,fe,qt),qt.programs=Et.programs,P.capabilities=We,P.extensions=fe,P.properties=mt,P.renderLists=bt,P.shadowMap=Pt,P.state=qe,P.info=qt}Rt();let Fe=new Fm(P,O);this.xr=Fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(L){L!==void 0&&(Se=L,this.setSize(ye,Oe,!1))},this.getSize=function(L){return L.set(ye,Oe)},this.setSize=function(L,se,ve=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ye=L,Oe=se,t.width=Math.floor(L*Se),t.height=Math.floor(se*Se),ve===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(ye*Se,Oe*Se).floor()},this.setDrawingBufferSize=function(L,se,ve){ye=L,Oe=se,Se=ve,t.width=Math.floor(L*ve),t.height=Math.floor(se*ve),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(K)},this.getViewport=function(L){return L.copy(Ge)},this.setViewport=function(L,se,ve,_e){L.isVector4?Ge.set(L.x,L.y,L.z,L.w):Ge.set(L,se,ve,_e),qe.viewport(K.copy(Ge).multiplyScalar(Se).round())},this.getScissor=function(L){return L.copy(Jt)},this.setScissor=function(L,se,ve,_e){L.isVector4?Jt.set(L.x,L.y,L.z,L.w):Jt.set(L,se,ve,_e),qe.scissor(xe.copy(Jt).multiplyScalar(Se).round())},this.getScissorTest=function(){return nn},this.setScissorTest=function(L){qe.setScissorTest(nn=L)},this.setOpaqueSort=function(L){et=L},this.setTransparentSort=function(L){ft=L},this.getClearColor=function(L){return L.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(L=!0,se=!0,ve=!0){let _e=0;if(L){let le=!1;if(ne!==null){let Pe=ne.texture.format;le=Pe===sf||Pe===rf||Pe===nf}if(le){let Pe=ne.texture.type,gt=Pe===ra||Pe===xo||Pe===pc||Pe===il||Pe===ef||Pe===tf,Tt=Zt.getClearColor(),at=Zt.getClearAlpha(),zt=Tt.r,dn=Tt.g,jt=Tt.b;gt?(w[0]=zt,w[1]=dn,w[2]=jt,w[3]=at,O.clearBufferuiv(O.COLOR,0,w)):(A[0]=zt,A[1]=dn,A[2]=jt,A[3]=at,O.clearBufferiv(O.COLOR,0,A))}else _e|=O.COLOR_BUFFER_BIT}se&&(_e|=O.DEPTH_BUFFER_BIT),ve&&(_e|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",vt,!1),Zt.dispose(),bt.dispose(),Sn.dispose(),mt.dispose(),C.dispose(),oe.dispose(),He.dispose(),Kn.dispose(),ee.dispose(),Et.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Fr),Fe.removeEventListener("sessionend",xs),ir.stop()};function Ye(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),J=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),J=!1;let L=qt.autoReset,se=Pt.enabled,ve=Pt.autoUpdate,_e=Pt.needsUpdate,le=Pt.type;Rt(),qt.autoReset=L,Pt.enabled=se,Pt.autoUpdate=ve,Pt.needsUpdate=_e,Pt.type=le}function vt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Rn(L){let se=L.target;se.removeEventListener("dispose",Rn),pi(se)}function pi(L){ei(L),mt.remove(L)}function ei(L){let se=mt.get(L).programs;se!==void 0&&(se.forEach(function(ve){Et.releaseProgram(ve)}),L.isShaderMaterial&&Et.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,ve,_e,le,Pe){se===null&&(se=bn);let gt=le.isMesh&&le.matrixWorld.determinant()<0,Tt=gi(L,se,ve,_e,le);qe.setMaterial(_e,gt);let at=ve.index,zt=1;if(_e.wireframe===!0){if(at=Ve.getWireframeAttribute(ve),at===void 0)return;zt=2}let dn=ve.drawRange,jt=ve.attributes.position,Hn=dn.start*zt,Yt=(dn.start+dn.count)*zt;Pe!==null&&(Hn=Math.max(Hn,Pe.start*zt),Yt=Math.min(Yt,(Pe.start+Pe.count)*zt)),at!==null?(Hn=Math.max(Hn,0),Yt=Math.min(Yt,at.count)):jt!=null&&(Hn=Math.max(Hn,0),Yt=Math.min(Yt,jt.count));let At=Yt-Hn;if(At<0||At===1/0)return;Kn.setup(le,_e,Tt,ve,at);let ot,Dn=Gt;if(at!==null&&(ot=Te.get(at),Dn=It,Dn.setIndex(ot)),le.isMesh)_e.wireframe===!0?(qe.setLineWidth(_e.wireframeLinewidth*rt()),Dn.setMode(O.LINES)):Dn.setMode(O.TRIANGLES);else if(le.isLine){let Ct=_e.linewidth;Ct===void 0&&(Ct=1),qe.setLineWidth(Ct*rt()),le.isLineSegments?Dn.setMode(O.LINES):le.isLineLoop?Dn.setMode(O.LINE_LOOP):Dn.setMode(O.LINE_STRIP)}else le.isPoints?Dn.setMode(O.POINTS):le.isSprite&&Dn.setMode(O.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Dn.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))Dn.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ct=le._multiDrawStarts,qn=le._multiDrawCounts,Gn=le._multiDrawCount,Ai=at?Te.get(at).bytesPerElement:1,ss=mt.get(_e).currentProgram.getUniforms();for(let Ni=0;Ni<Gn;Ni++)ss.setValue(O,"_gl_DrawID",Ni),Dn.render(Ct[Ni]/Ai,qn[Ni])}else if(le.isInstancedMesh)Dn.renderInstances(Hn,At,le.count);else if(ve.isInstancedBufferGeometry){let Ct=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,qn=Math.min(ve.instanceCount,Ct);Dn.renderInstances(Hn,At,qn)}else Dn.render(Hn,At)};function Fn(L,se,ve){L.transparent===!0&&L.side===Mi&&L.forceSinglePass===!1?(L.side=qi,L.needsUpdate=!0,on(L,se,ve),L.side=Es,L.needsUpdate=!0,on(L,se,ve),L.side=Mi):on(L,se,ve)}this.compile=function(L,se,ve=null){ve===null&&(ve=L),p=Sn.get(ve),p.init(se),z.push(p),ve.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),L!==ve&&L.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights();let _e=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Pe=le.material;if(Pe)if(Array.isArray(Pe))for(let gt=0;gt<Pe.length;gt++){let Tt=Pe[gt];Fn(Tt,ve,le),_e.add(Tt)}else Fn(Pe,ve,le),_e.add(Pe)}),z.pop(),p=null,_e},this.compileAsync=function(L,se,ve=null){let _e=this.compile(L,se,ve);return new Promise(le=>{function Pe(){if(_e.forEach(function(gt){mt.get(gt).currentProgram.isReady()&&_e.delete(gt)}),_e.size===0){le(L);return}setTimeout(Pe,10)}fe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Vn=null;function nr(L){Vn&&Vn(L)}function Fr(){ir.stop()}function xs(){ir.start()}let ir=new gv;ir.setAnimationLoop(nr),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(L){Vn=L,Fe.setAnimationLoop(L),L===null?ir.stop():ir.start()},Fe.addEventListener("sessionstart",Fr),Fe.addEventListener("sessionend",xs),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(se),se=Fe.getCamera()),L.isScene===!0&&L.onBeforeRender(P,L,se,ne),p=Sn.get(L,z.length),p.init(se),z.push(p),en.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Ce.setFromProjectionMatrix(en),pt=this.localClippingEnabled,Xe=st.init(this.clippingPlanes,pt),y=bt.get(L,k.length),y.init(),k.push(y),Fe.enabled===!0&&Fe.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&_s(Pe,se,-1/0,P.sortObjects)}_s(L,se,0,P.sortObjects),y.finish(),P.sortObjects===!0&&y.sort(et,ft),Le=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Le&&Zt.addToRenderList(y,L),this.info.render.frame++,Xe===!0&&st.beginShadows();let ve=p.state.shadowsArray;Pt.render(ve,L,se),Xe===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=y.opaque,le=y.transmissive;if(p.setupLights(),se.isArrayCamera){let Pe=se.cameras;if(le.length>0)for(let gt=0,Tt=Pe.length;gt<Tt;gt++){let at=Pe[gt];Je(_e,le,L,at)}Le&&Zt.render(L);for(let gt=0,Tt=Pe.length;gt<Tt;gt++){let at=Pe[gt];So(y,L,at,at.viewport)}}else le.length>0&&Je(_e,le,L,se),Le&&Zt.render(L),So(y,L,se);ne!==null&&(B.updateMultisampleRenderTarget(ne),B.updateRenderTargetMipmap(ne)),L.isScene===!0&&L.onAfterRender(P,L,se),Kn.resetDefaultState(),D=-1,F=null,z.pop(),z.length>0?(p=z[z.length-1],Xe===!0&&st.setGlobalState(P.clippingPlanes,p.state.camera)):p=null,k.pop(),k.length>0?y=k[k.length-1]:y=null};function _s(L,se,ve,_e){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)ve=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Ce.intersectsSprite(L)){_e&&un.setFromMatrixPosition(L.matrixWorld).applyMatrix4(en);let gt=He.update(L),Tt=L.material;Tt.visible&&y.push(L,gt,Tt,ve,un.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Ce.intersectsObject(L))){let gt=He.update(L),Tt=L.material;if(_e&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),un.copy(L.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),un.copy(gt.boundingSphere.center)),un.applyMatrix4(L.matrixWorld).applyMatrix4(en)),Array.isArray(Tt)){let at=gt.groups;for(let zt=0,dn=at.length;zt<dn;zt++){let jt=at[zt],Hn=Tt[jt.materialIndex];Hn&&Hn.visible&&y.push(L,gt,Hn,ve,un.z,jt)}}else Tt.visible&&y.push(L,gt,Tt,ve,un.z,null)}}let Pe=L.children;for(let gt=0,Tt=Pe.length;gt<Tt;gt++)_s(Pe[gt],se,ve,_e)}function So(L,se,ve,_e){let le=L.opaque,Pe=L.transmissive,gt=L.transparent;p.setupLightsView(ve),Xe===!0&&st.setGlobalState(P.clippingPlanes,ve),_e&&qe.viewport(K.copy(_e)),le.length>0&&Ae(le,se,ve),Pe.length>0&&Ae(Pe,se,ve),gt.length>0&&Ae(gt,se,ve),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Je(L,se,ve,_e){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[_e.id]===void 0&&(p.state.transmissionRenderTarget[_e.id]=new Fi(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Xi:ra,minFilter:As,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jn.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[_e.id],gt=_e.viewport||K;Pe.setSize(gt.z,gt.w);let Tt=P.getRenderTarget();P.setRenderTarget(Pe),P.getClearColor(be),W=P.getClearAlpha(),W<1&&P.setClearColor(16777215,.5),P.clear(),Le&&Zt.render(ve);let at=P.toneMapping;P.toneMapping=qs;let zt=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),p.setupLightsView(_e),Xe===!0&&st.setGlobalState(P.clippingPlanes,_e),Ae(L,ve,_e),B.updateMultisampleRenderTarget(Pe),B.updateRenderTargetMipmap(Pe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let dn=!1;for(let jt=0,Hn=se.length;jt<Hn;jt++){let Yt=se[jt],At=Yt.object,ot=Yt.geometry,Dn=Yt.material,Ct=Yt.group;if(Dn.side===Mi&&At.layers.test(_e.layers)){let qn=Dn.side;Dn.side=qi,Dn.needsUpdate=!0,Qe(At,ve,_e,ot,Dn,Ct),Dn.side=qn,Dn.needsUpdate=!0,dn=!0}}dn===!0&&(B.updateMultisampleRenderTarget(Pe),B.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Tt),P.setClearColor(be,W),zt!==void 0&&(_e.viewport=zt),P.toneMapping=at}function Ae(L,se,ve){let _e=se.isScene===!0?se.overrideMaterial:null;for(let le=0,Pe=L.length;le<Pe;le++){let gt=L[le],Tt=gt.object,at=gt.geometry,zt=_e===null?gt.material:_e,dn=gt.group;Tt.layers.test(ve.layers)&&Qe(Tt,se,ve,at,zt,dn)}}function Qe(L,se,ve,_e,le,Pe){L.onBeforeRender(P,se,ve,_e,le,Pe),L.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(P,se,ve,_e,L,Pe),le.transparent===!0&&le.side===Mi&&le.forceSinglePass===!1?(le.side=qi,le.needsUpdate=!0,P.renderBufferDirect(ve,se,_e,le,L,Pe),le.side=Es,le.needsUpdate=!0,P.renderBufferDirect(ve,se,_e,le,L,Pe),le.side=Mi):P.renderBufferDirect(ve,se,_e,le,L,Pe),L.onAfterRender(P,se,ve,_e,le,Pe)}function on(L,se,ve){se.isScene!==!0&&(se=bn);let _e=mt.get(L),le=p.state.lights,Pe=p.state.shadowsArray,gt=le.state.version,Tt=Et.getParameters(L,le.state,Pe,se,ve),at=Et.getProgramCacheKey(Tt),zt=_e.programs;_e.environment=L.isMeshStandardMaterial?se.environment:null,_e.fog=se.fog,_e.envMap=(L.isMeshStandardMaterial?oe:C).get(L.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,zt===void 0&&(L.addEventListener("dispose",Rn),zt=new Map,_e.programs=zt);let dn=zt.get(at);if(dn!==void 0){if(_e.currentProgram===dn&&_e.lightsStateVersion===gt)return Qn(L,Tt),dn}else Tt.uniforms=Et.getUniforms(L),L.onBeforeCompile(Tt,P),dn=Et.acquireProgram(Tt,at),zt.set(at,dn),_e.uniforms=Tt.uniforms;let jt=_e.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(jt.clippingPlanes=st.uniform),Qn(L,Tt),_e.needsLights=Yi(L),_e.lightsStateVersion=gt,_e.needsLights&&(jt.ambientLightColor.value=le.state.ambient,jt.lightProbe.value=le.state.probe,jt.directionalLights.value=le.state.directional,jt.directionalLightShadows.value=le.state.directionalShadow,jt.spotLights.value=le.state.spot,jt.spotLightShadows.value=le.state.spotShadow,jt.rectAreaLights.value=le.state.rectArea,jt.ltc_1.value=le.state.rectAreaLTC1,jt.ltc_2.value=le.state.rectAreaLTC2,jt.pointLights.value=le.state.point,jt.pointLightShadows.value=le.state.pointShadow,jt.hemisphereLights.value=le.state.hemi,jt.directionalShadowMap.value=le.state.directionalShadowMap,jt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,jt.spotShadowMap.value=le.state.spotShadowMap,jt.spotLightMatrix.value=le.state.spotLightMatrix,jt.spotLightMap.value=le.state.spotLightMap,jt.pointShadowMap.value=le.state.pointShadowMap,jt.pointShadowMatrix.value=le.state.pointShadowMatrix),_e.currentProgram=dn,_e.uniformsList=null,dn}function ti(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=xc.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Qn(L,se){let ve=mt.get(L);ve.outputColorSpace=se.outputColorSpace,ve.batching=se.batching,ve.batchingColor=se.batchingColor,ve.instancing=se.instancing,ve.instancingColor=se.instancingColor,ve.instancingMorph=se.instancingMorph,ve.skinning=se.skinning,ve.morphTargets=se.morphTargets,ve.morphNormals=se.morphNormals,ve.morphColors=se.morphColors,ve.morphTargetsCount=se.morphTargetsCount,ve.numClippingPlanes=se.numClippingPlanes,ve.numIntersection=se.numClipIntersection,ve.vertexAlphas=se.vertexAlphas,ve.vertexTangents=se.vertexTangents,ve.toneMapping=se.toneMapping}function gi(L,se,ve,_e,le){se.isScene!==!0&&(se=bn),B.resetTextureUnits();let Pe=se.fog,gt=_e.isMeshStandardMaterial?se.environment:null,Tt=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Zo,at=(_e.isMeshStandardMaterial?oe:C).get(_e.envMap||gt),zt=_e.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,dn=!!ve.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),jt=!!ve.morphAttributes.position,Hn=!!ve.morphAttributes.normal,Yt=!!ve.morphAttributes.color,At=qs;_e.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(At=P.toneMapping);let ot=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Dn=ot!==void 0?ot.length:0,Ct=mt.get(_e),qn=p.state.lights;if(Xe===!0&&(pt===!0||L!==F)){let yr=L===F&&_e.id===D;st.setState(_e,L,yr)}let Gn=!1;_e.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==qn.state.version||Ct.outputColorSpace!==Tt||le.isBatchedMesh&&Ct.batching===!1||!le.isBatchedMesh&&Ct.batching===!0||le.isBatchedMesh&&Ct.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&Ct.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&Ct.instancing===!1||!le.isInstancedMesh&&Ct.instancing===!0||le.isSkinnedMesh&&Ct.skinning===!1||!le.isSkinnedMesh&&Ct.skinning===!0||le.isInstancedMesh&&Ct.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ct.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ct.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ct.instancingMorph===!1&&le.morphTexture!==null||Ct.envMap!==at||_e.fog===!0&&Ct.fog!==Pe||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==dn||Ct.morphTargets!==jt||Ct.morphNormals!==Hn||Ct.morphColors!==Yt||Ct.toneMapping!==At||Ct.morphTargetsCount!==Dn)&&(Gn=!0):(Gn=!0,Ct.__version=_e.version);let Ai=Ct.currentProgram;Gn===!0&&(Ai=on(_e,se,le));let ss=!1,Ni=!1,Xr=!1,Xn=Ai.getUniforms(),as=Ct.uniforms;if(qe.useProgram(Ai.program)&&(ss=!0,Ni=!0,Xr=!0),_e.id!==D&&(D=_e.id,Ni=!0),ss||F!==L){qe.buffers.depth.getReversed()?(tt.copy(L.projectionMatrix),k2(tt),O2(tt),Xn.setValue(O,"projectionMatrix",tt)):Xn.setValue(O,"projectionMatrix",L.projectionMatrix),Xn.setValue(O,"viewMatrix",L.matrixWorldInverse);let ki=Xn.map.cameraPosition;ki!==void 0&&ki.setValue(O,Ft.setFromMatrixPosition(L.matrixWorld)),We.logarithmicDepthBuffer&&Xn.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Xn.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),F!==L&&(F=L,Ni=!0,Xr=!0)}if(le.isSkinnedMesh){Xn.setOptional(O,le,"bindMatrix"),Xn.setOptional(O,le,"bindMatrixInverse");let yr=le.skeleton;yr&&(yr.boneTexture===null&&yr.computeBoneTexture(),Xn.setValue(O,"boneTexture",yr.boneTexture,B))}le.isBatchedMesh&&(Xn.setOptional(O,le,"batchingTexture"),Xn.setValue(O,"batchingTexture",le._matricesTexture,B),Xn.setOptional(O,le,"batchingIdTexture"),Xn.setValue(O,"batchingIdTexture",le._indirectTexture,B),Xn.setOptional(O,le,"batchingColorTexture"),le._colorsTexture!==null&&Xn.setValue(O,"batchingColorTexture",le._colorsTexture,B));let os=ve.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Mn.update(le,ve,Ai),(Ni||Ct.receiveShadow!==le.receiveShadow)&&(Ct.receiveShadow=le.receiveShadow,Xn.setValue(O,"receiveShadow",le.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(as.envMap.value=at,as.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&se.environment!==null&&(as.envMapIntensity.value=se.environmentIntensity),Ni&&(Xn.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ct.needsLights&&Zi(as,Xr),Pe&&_e.fog===!0&&Mt.refreshFogUniforms(as,Pe),Mt.refreshMaterialUniforms(as,_e,Se,Oe,p.state.transmissionRenderTarget[L.id]),xc.upload(O,ti(Ct),as,B)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(xc.upload(O,ti(Ct),as,B),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Xn.setValue(O,"center",le.center),Xn.setValue(O,"modelViewMatrix",le.modelViewMatrix),Xn.setValue(O,"normalMatrix",le.normalMatrix),Xn.setValue(O,"modelMatrix",le.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let yr=_e.uniformsGroups;for(let ki=0,yl=yr.length;ki<yl;ki++){let Ki=yr[ki];ee.update(Ki,Ai),ee.bind(Ki,Ai)}}return Ai}function Zi(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function Yi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(L,se,ve){mt.get(L.texture).__webglTexture=se,mt.get(L.depthTexture).__webglTexture=ve;let _e=mt.get(L);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=ve===void 0,_e.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,se){let ve=mt.get(L);ve.__webglFramebuffer=se,ve.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,ve=0){ne=L,X=se,Q=ve;let _e=!0,le=null,Pe=!1,gt=!1;if(L){let at=mt.get(L);if(at.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(O.FRAMEBUFFER,null),_e=!1;else if(at.__webglFramebuffer===void 0)B.setupRenderTarget(L);else if(at.__hasExternalTextures)B.rebindTextures(L,mt.get(L.texture).__webglTexture,mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let jt=L.depthTexture;if(at.__boundDepthTexture!==jt){if(jt!==null&&mt.has(jt)&&(L.width!==jt.image.width||L.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(L)}}let zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(gt=!0);let dn=mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dn[se])?le=dn[se][ve]:le=dn[se],Pe=!0):L.samples>0&&B.useMultisampledRTT(L)===!1?le=mt.get(L).__webglMultisampledFramebuffer:Array.isArray(dn)?le=dn[ve]:le=dn,K.copy(L.viewport),xe.copy(L.scissor),ue=L.scissorTest}else K.copy(Ge).multiplyScalar(Se).floor(),xe.copy(Jt).multiplyScalar(Se).floor(),ue=nn;if(qe.bindFramebuffer(O.FRAMEBUFFER,le)&&_e&&qe.drawBuffers(L,le),qe.viewport(K),qe.scissor(xe),qe.setScissorTest(ue),Pe){let at=mt.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+se,at.__webglTexture,ve)}else if(gt){let at=mt.get(L.texture),zt=se||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.__webglTexture,ve||0,zt)}D=-1},this.readRenderTargetPixels=function(L,se,ve,_e,le,Pe,gt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){qe.bindFramebuffer(O.FRAMEBUFFER,Tt);try{let at=L.texture,zt=at.format,dn=at.type;if(!We.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(dn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-_e&&ve>=0&&ve<=L.height-le&&O.readPixels(se,ve,_e,le,tn.convert(zt),tn.convert(dn),Pe)}finally{let at=ne!==null?mt.get(ne).__webglFramebuffer:null;qe.bindFramebuffer(O.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,se,ve,_e,le,Pe,gt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){let at=L.texture,zt=at.format,dn=at.type;if(!We.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(dn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-_e&&ve>=0&&ve<=L.height-le){qe.bindFramebuffer(O.FRAMEBUFFER,Tt);let jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.bufferData(O.PIXEL_PACK_BUFFER,Pe.byteLength,O.STREAM_READ),O.readPixels(se,ve,_e,le,tn.convert(zt),tn.convert(dn),0);let Hn=ne!==null?mt.get(ne).__webglFramebuffer:null;qe.bindFramebuffer(O.FRAMEBUFFER,Hn);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await N2(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pe),O.deleteBuffer(jt),O.deleteSync(Yt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,ve=0){L.isTexture!==!0&&(rl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1]);let _e=Math.pow(2,-ve),le=Math.floor(L.image.width*_e),Pe=Math.floor(L.image.height*_e),gt=se!==null?se.x:0,Tt=se!==null?se.y:0;B.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,ve,0,0,gt,Tt,le,Pe),qe.unbindTexture()};let gr=O.createFramebuffer(),vr=O.createFramebuffer();this.copyTextureToTexture=function(L,se,ve=null,_e=null,le=0,Pe=null){L.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,L=arguments[1],se=arguments[2],Pe=arguments[3]||0,ve=null),Pe===null&&(le!==0?(rl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=le,le=0):Pe=0);let gt,Tt,at,zt,dn,jt,Hn,Yt,At,ot=L.isCompressedTexture?L.mipmaps[Pe]:L.image;if(ve!==null)gt=ve.max.x-ve.min.x,Tt=ve.max.y-ve.min.y,at=ve.isBox3?ve.max.z-ve.min.z:1,zt=ve.min.x,dn=ve.min.y,jt=ve.isBox3?ve.min.z:0;else{let os=Math.pow(2,-le);gt=Math.floor(ot.width*os),Tt=Math.floor(ot.height*os),L.isDataArrayTexture?at=ot.depth:L.isData3DTexture?at=Math.floor(ot.depth*os):at=1,zt=0,dn=0,jt=0}_e!==null?(Hn=_e.x,Yt=_e.y,At=_e.z):(Hn=0,Yt=0,At=0);let Dn=tn.convert(se.format),Ct=tn.convert(se.type),qn;se.isData3DTexture?(B.setTexture3D(se,0),qn=O.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(B.setTexture2DArray(se,0),qn=O.TEXTURE_2D_ARRAY):(B.setTexture2D(se,0),qn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,se.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,se.unpackAlignment);let Gn=O.getParameter(O.UNPACK_ROW_LENGTH),Ai=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ss=O.getParameter(O.UNPACK_SKIP_PIXELS),Ni=O.getParameter(O.UNPACK_SKIP_ROWS),Xr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ot.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ot.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(O.UNPACK_SKIP_ROWS,dn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let Xn=L.isDataArrayTexture||L.isData3DTexture,as=se.isDataArrayTexture||se.isData3DTexture;if(L.isDepthTexture){let os=mt.get(L),yr=mt.get(se),ki=mt.get(os.__renderTarget),yl=mt.get(yr.__renderTarget);qe.bindFramebuffer(O.READ_FRAMEBUFFER,ki.__webglFramebuffer),qe.bindFramebuffer(O.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let Ki=0;Ki<at;Ki++)Xn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(L).__webglTexture,le,jt+Ki),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(se).__webglTexture,Pe,At+Ki)),O.blitFramebuffer(zt,dn,gt,Tt,Hn,Yt,gt,Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);qe.bindFramebuffer(O.READ_FRAMEBUFFER,null),qe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||mt.has(L)){let os=mt.get(L),yr=mt.get(se);qe.bindFramebuffer(O.READ_FRAMEBUFFER,gr),qe.bindFramebuffer(O.DRAW_FRAMEBUFFER,vr);for(let ki=0;ki<at;ki++)Xn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,os.__webglTexture,le,jt+ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,os.__webglTexture,le),as?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yr.__webglTexture,Pe,At+ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yr.__webglTexture,Pe),le!==0?O.blitFramebuffer(zt,dn,gt,Tt,Hn,Yt,gt,Tt,O.COLOR_BUFFER_BIT,O.NEAREST):as?O.copyTexSubImage3D(qn,Pe,Hn,Yt,At+ki,zt,dn,gt,Tt):O.copyTexSubImage2D(qn,Pe,Hn,Yt,zt,dn,gt,Tt);qe.bindFramebuffer(O.READ_FRAMEBUFFER,null),qe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else as?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(qn,Pe,Hn,Yt,At,gt,Tt,at,Dn,Ct,ot.data):se.isCompressedArrayTexture?O.compressedTexSubImage3D(qn,Pe,Hn,Yt,At,gt,Tt,at,Dn,ot.data):O.texSubImage3D(qn,Pe,Hn,Yt,At,gt,Tt,at,Dn,Ct,ot):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pe,Hn,Yt,gt,Tt,Dn,Ct,ot.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pe,Hn,Yt,ot.width,ot.height,Dn,ot.data):O.texSubImage2D(O.TEXTURE_2D,Pe,Hn,Yt,gt,Tt,Dn,Ct,ot);O.pixelStorei(O.UNPACK_ROW_LENGTH,Gn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ai),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ss),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ni),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xr),Pe===0&&se.generateMipmaps&&O.generateMipmap(qn),qe.unbindTexture()},this.copyTextureToTexture3D=function(L,se,ve=null,_e=null,le=0){return L.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,_e=arguments[1]||null,L=arguments[2],se=arguments[3],le=arguments[4]||0),rl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,ve,_e,le)},this.initRenderTarget=function(L){mt.get(L).__webglFramebuffer===void 0&&B.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?B.setTextureCube(L,0):L.isData3DTexture?B.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?B.setTexture2DArray(L,0):B.setTexture2D(L,0),qe.unbindTexture()},this.resetState=function(){X=0,Q=0,ne=null,qe.reset(),Kn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=jn._getDrawingBufferColorSpace(e),t.unpackColorSpace=jn._getUnpackColorSpace()}};var Nf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},MS=new fc(-1,1,1,-1,0,1),zm=class extends $n{constructor(){super(),this.setAttribute("position",new di([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new di([0,2,0,0,2,0],2))}},bS=new zm,aa=class{constructor(e){this._mesh=new An(bS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mc=class extends gs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ua.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new aa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qu=class extends gs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},kf=class extends gs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Of=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new it);this._width=n.width,this._height=n.height,t=new Fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mc(Nf),this.copyPass.material.blending=Gs,this.clock=new jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qu!==void 0&&(a instanceof qu?n=!0:a instanceof kf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hf=class extends gs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new In}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Mv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new In(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var bc=class i extends gs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new it(e.x,e.y):new it(256,256),this.clearColor=new In(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Fi(s,a,{type:Xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new Fi(s,a,{type:Xi});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let _=new Fi(s,a,{type:Xi});_.texture.name="UnrealBloomPass.v"+v,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),s=Math.round(s/2),a=Math.round(a/2)}let o=Mv;this.highPassUniforms=Ua.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new it(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Nf;this.copyUniforms=Ua.clone(u.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ws,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new In,this.oldClearAlpha=1,this.basic=new ho,this.fsQuad=new aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};bc.BlurDirectionX=new it(1,0);bc.BlurDirectionY=new it(0,1);var bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vf=class extends gs{constructor(){super();let e=bv;this.uniforms=Ua.clone(e.uniforms),this.material=new Lu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jn.getTransfer(this._outputColorSpace)===ci&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dr={name:"Middendorf",ort:"M\xFCnster",pfad:"middendorf-b",spektrum:{"0":["#e30613",.5]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Handwerk</em> hei\xDFt.","Die <em>Treppe</em> gro\xDF ins Bild.","Das <em>Holz</em> fast f\xFChlen k\xF6nnen.","Alle <em>Treppenarten</em> klar sortiert.","Selbst etwas <em>ausprobieren</em>.","<em>T\xFCren</em>, die sich \xF6ffnen.","Die <em>Ausstellung</em> schon mal betreten.","Die <em>Geschichte</em> des Betriebs.","Neue <em>Leute</em> f\xFCr die Werkstatt.","Schnell <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auf dem <em>Handy</em> genauso stark."],versteckt:["Aus <em>Alt</em> mach Neu.","<em>Glas</em> und St\xE4be zeigen.","Die <em>Werkstatt</em> von innen zeigen.","Stolz auf <em>M\xFCnster</em>.","Den <em>Innenausbau</em> nicht vergessen.","Das <em>Rot</em> soll leuchten.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Vorher und <em>nachher</em> zeigen.","<em>Bolzentreppen</em> erkl\xE4ren.","<em>Vertrauen</em> auf den ersten Blick.","Die <em>Maserung</em> sehen k\xF6nnen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Treppen in 3D, von allen Seiten.","Eiche ganz nah: roh, geschliffen, ge\xF6lt.","Treppenart antippen, Bilder dazu sehen.","Etwas zum Ausprobieren, mit Maus und Finger.","T\xFCren zum \xD6ffnen, mit Klang.","Ein Rundgang durch die Ausstellung.","Von der Gr\xFCndung bis heute, als Weg.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Aus Licht wird eine Stufe",schild:"F\xFCr Middendorf inszeniert",leitText:"aus Licht wird Eiche"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};function ul(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new $n,d=0;for(let u=0;u<i.length;++u){let v=i[u],x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in v.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(v.attributes[_]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in v.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[_]===void 0&&(a[_]=[]),a[_].push(v.morphAttributes[_])}if(e){let _;if(t)_=v.index.count;else if(v.attributes.position!==void 0)_=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,_,u),d+=_}}if(t){let u=0,v=[];for(let x=0;x<i.length;++x){let _=i[x].index;for(let w=0;w<_.count;++w)v.push(_.getX(w)+u);u+=i[x].attributes.position.count}c.setIndex(v)}for(let u in s){let v=Sv(s[u]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,v)}for(let u in a){let v=a[u][0].length;if(v===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let x=0;x<v;++x){let _=[];for(let A=0;A<a[u].length;++A)_.push(a[u][A][x]);let w=Sv(_);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(w)}}return c}function Sv(i){let e,t,n,r=-1,s=0;for(let d=0;d<i.length;++d){let u=i[d];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Wt(a,t,n),c=0;for(let d=0;d<i.length;++d){let u=i[d];if(u.isInterleavedBufferAttribute){let v=c/t;for(let x=0,_=u.count;x<_;x++)for(let w=0;w<t;w++){let A=u.getComponent(x,w);o.setComponent(x+v,w,A)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var vs=Math.PI/180;var _o=-.06,Ps=(i,e,t)=>Math.min(t,Math.max(e,i)),ui=(i,e,t)=>i+(e-i)*t,Um=i=>i*i*(3-2*i),Ci=(i,e,t)=>Um(Ps((t-i)/(e-i),0,1)),pr=(i,e,t)=>new re(i,e,t);function yo(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let c=0;for(;o>n[c+1];)c++;let d=n[c+1]-n[c],u=(o-n[c])/d,v=u*u,x=v*u;return(2*x-3*v+1)*r[c]+(x-2*v+u)*d*a[c]+(-2*x+3*v)*r[c+1]+(x-v)*d*a[c+1]}}function Gf(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function wv(i,{bahn:e,S0:t,an:n,raus:r,folgtBis:s,folgtAb:a,schmal:o=1}){let{kamera:c,BAHN_X:d}=i,u=[1,2,3,4,5,6].map(P=>yo(e.map(J=>J.map(X=>X===null?0:X)),P)),v=pr(0,0,0),x=pr(0,0,0),_=pr(0,0,1),w=pr(0,0,0),A=new Ti,y=new Ti,p=new hi,k=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null,z=1.6;return{groesse(P){z=P},hoehe:P=>u[0](P),flach(P){let J=Ps((P-n[0])/(n[1]-n[0]),0,1),X=Ps((P-r[0])/(r[1]-r[0]),0,1);return Ci(72,52,u[0](P))*J*(1-X)},abstand(P,J=.7){return P/(J*2*Math.tan(c.fov*vs/2)*c.aspect)},setze(P,J){let X=J.front-t,Q=Um(Ps((P-n[0])/(n[1]-n[0]),0,1))*(1-Um(Ps((P-r[0])/(r[1]-r[0]),0,1)));if(Q<=0)return 0;let ne=(u[0](P)+(J.kipp||0))*vs,D=(u[1](P)+(J.dreh||0))*vs,F=u[2](P)*(z<1?ui(1,o,Ci(100,70,ne/vs)):1)*(1+(J.weiter||0)),K=-Math.sin(D),xe=Math.cos(D),ue=1-Ci(80,95,ne/vs),be=Ps(1-Ci(s[0],s[1],P)+Ci(a[0],a[1],P),0,1);x.set(d+u[3](P),-t-ui(u[4](P),X+.16,be),u[5](P)+(J.hoeher||0)),v.set(x.x+F*K*Math.cos(ne)+J.zx*.2*ue,x.y-F*xe*Math.cos(ne),x.z+F*Math.sin(ne)-J.zy*.1*ue),_.set(-K*Math.sin(ne),xe*Math.sin(ne),Math.cos(ne));let W=k||globalThis.__ak;return W&&(v.set(d+W[0],-t-W[1],W[2]),x.set(d+W[3],-t-W[4],W[5]),_.set(0,0,1)),p.lookAt(v,x,_),y.setFromRotationMatrix(p),w.copy(c.position),A.copy(c.quaternion),c.position.copy(w).lerp(v,Q),c.quaternion.copy(A).slerp(y,Q),Q}}}function Ev(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}function Tv(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new bu(r);return n&&(s.colorSpace=Ei),s.anisotropy=8,s}var wS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Av(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:c=1,leit:d=-1,tiefe:u=!0,koerner:v=9,gleich:x=[1e6,1000001,2e6,2000001],deckt:_=0,rund:w=0,stuetzen:A=null,nah:y=[.3,2.8],kopf:p=.6,treppe:k=null}){let z=A||Array.from({length:r},(Ge,Jt)=>ui(t,n,Jt/(r-1)));r=z.length;let J=s+1,X=7*r*J,Q=new Float32Array(X*3),ne=new Float32Array(X*3),D=new Float32Array(X*3),F=[],K=pr(0,0,0),xe=pr(0,0,0),ue=pr(0,0,0),be=A?.004:(n-t)/r*.2,W=0;for(let Ge=0;Ge<7;Ge++)for(let Jt=0;Jt<r;Jt++)for(let nn=0;nn<J;nn++,W++){let Ce=z[Jt],Xe=nn/s*2-1,pt=Jt<r-1&&z[Jt+1]===Ce,tt=pt||Jt===r-1;e(Ge,Ce,Xe,K,tt?-1:1),Q.set([K.x,K.y,K.z],W*3),D.set([Ce,Xe,Ge],W*3),e(Ge,Ce+(tt?-be:be),Xe,xe,tt?-1:1),e(Ge,Ce,Xe+(Xe>.5?-.02:.02),ue,tt?-1:1),xe.sub(K),ue.sub(K),Xe>.5&&ue.negate(),tt&&xe.negate(),xe.cross(ue),xe.lengthSq()<1e-16&&xe.set(0,0,1),xe.normalize(),ne.set([xe.x,xe.y,xe.z],W*3),Jt<r-1&&nn<s&&!pt&&F.push(W,W+1,W+J,W+1,W+J+1,W+J)}let ye=new $n;ye.setAttribute("position",new Wt(Q,3)),ye.setAttribute("normal",new Wt(ne,3)),ye.setAttribute("aW",new Wt(D,3)),ye.setIndex(F);let Oe={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:c},gleich:{value:new Bn(...x)},deckt:{value:_},setz:{value:0},tritt:{value:0},welle:{value:pr(-99,0,1)},satt:{value:0},auslauf:{value:.3}},Se=k||[1e6,1,.5,1000001],et=_>0||!!k,ft=new An(ye,new an({side:Mi,transparent:!0,depthWrite:_>0,depthTest:u,...et?{blending:go,blendSrc:vo,blendDst:na}:{blending:Ws},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:d},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:Oe.vorn,uHinten:Oe.hinten,uHell:Oe.hell,uSchub:Oe.schub,uFrei:Oe.frei,uGleich:Oe.gleich,uDeckt:Oe.deckt,uSetz:Oe.setz,uTritt:Oe.tritt,uWelle:Oe.welle,uSatt:Oe.satt,uAuslauf:Oe.auslauf,uTr:{value:new Bn(...Se)}},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vec3 nv = normalMatrix * normal, bv = -mv.xyz; vNdv = abs(dot(nv / max(length(nv), 1e-6), bv / max(length(bv), 1e-6))); gl_Position = projectionMatrix * mv; }`,fragmentShader:wS+`
      uniform float uZeit, uVorn, uHinten, uHell, uSchub, uFrei, uDeckt, uSetz, uTritt, uSatt, uAuslauf; uniform vec4 uGleich, uTr; uniform vec3 uWelle; varying vec3 vW; varying float vWeit; varying float vNdv;
      /* Schleier, F\xE4den und Lichtk\xF6rner (feine Striche mit hellem Kopf, die mitflie\xDFen) an der Stelle u quer, sF l\xE4ngs */
      vec3 muster(float u, float sF, float saat, float nr, float dick) { float lauf = sF * .5 - uZeit * .75, puls = .62 + .38 * sin(sF * 1.1 - uZeit * 2.6 + saat);
        float faden = smoothstep(.58, .9, rausch_(vec2(u * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch_(vec2(u * 15.0 - saat, lauf * .33 + 9.0)));
        float x = (u * .5 + .5) * ${v.toFixed(1)}, spur = floor(x), quer = fract(x) - .5, z1 = h_(vec2(spur + nr * 31.7, 3.1)), z2 = h_(vec2(spur * 1.7 + 5.3, nr * 7.7 + 1.9)), tempo = 1.6 + z1 * 3.4;
        float hinter = mod(uZeit * tempo + z2 * 60.0 - sF, 4.0 + 5.0 * z2), lang = .25 + tempo * .2;
        return vec3(fbm_(vec2(u * 1.5 + saat, lauf)), faden * puls, step(hinter, lang) * (1.0 - hinter / lang) * smoothstep(dick, 0.0, abs(quer + (z1 - .5) * .7)) * (.35 + .65 * z1) * .9); }
      void main() { float s = vW.x, u = clamp(vW.y, -1.0, 1.0), da = smoothstep(uVorn + .05, uVorn - ${p.toFixed(3)}, s) * smoothstep(uHinten - .05, uHinten + uAuslauf, s); if (da * uHell <= 0.0) discard;
        int i = int(clamp(vW.z + .5, 0.0, 6.0)); vec3 farbe = uSp[i]; float vI = vW.z / 6.0, dick = max(fwidth(u) * ${(v/2).toFixed(2)}, .035), u4 = u * u * u * u, kante = mix(1.0, pow(max(1e-5, 1.0 - u4), 1.6), uFrei);
        vec3 bild = muster(u, s - uSchub, vI * 23.7, vW.z, dick); ${w?`float naht = smoothstep(${(w-1.5).toFixed(4)}, ${w.toFixed(4)}, s); if (naht > 0.0) bild = mix(bild, muster(u, s - uSchub - ${w.toFixed(4)}, vI * 23.7, vW.z, dick), naht);`:""}
        float schleier = bild.x, faden = bild.y, kopf = exp(-max(uVorn - s, 0.0) * mix(1.2, 2.0, uFrei)) * step(s, uVorn + .05);
        float streif = mix(2.1, mix(.55, 1.3, uFrei), smoothstep(0.0, .75, vNdv)), stark = kante * (.14 + .2 * uFrei + .6 * schleier * schleier + 1.15 * faden) * streif * (1.0 + 1.3 * kopf * uFrei);
        /* satt: gleichm\xE4\xDFiger, farbiger Grund unter Schleiern und F\xE4den (auf einer hellen Wand w\xE4ren die B\xE4nder sonst nur d\xFCnne F\xE4den) */
        stark = mix(stark, kante * (.62 + .30 * schleier + .55 * faden), uSatt);
        vec3 c = farbe * stark + vec3(1.0, .98, .95) * kante * (faden * .16 + kopf * mix(.35, .2, uFrei)) * (1.0 - .6 * uSatt);
        c *= mix(leitHell(vW.z), 1.0, smoothstep(uGleich.x, uGleich.y, s) * (1.0 - smoothstep(uGleich.z, uGleich.w, s)));
        c += mix(farbe, vec3(1.0), .55) * bild.z;
        { float wq = (s - uWelle.x) / max(uWelle.z, .01), kamm = exp(-wq * wq) * uWelle.y; c *= 1.0 + 1.6 * kamm; c += mix(farbe, vec3(1.0), .6) * kante * kamm * .55; }      /* der Kamm */
        float sicht = da * uHell * smoothstep(${y[0].toFixed(3)}, ${y[1].toFixed(3)}, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); c *= sicht;
        float zu = uDeckt; if (s > uTr.x && s < uTr.w) zu = max(zu, mod(s - uTr.x, uTr.y) < uTr.z ? uSetz : uTritt);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${et?"clamp(zu * kante * sicht, 0.0, 1.0)":"1.0"}); }`}));return ft.name="Lichtbahnen",ft.frustumCulled=!1,ft.renderOrder=o,(a||i.szene).add(ft),{netz:ft,wert:Oe}}function Rv(i,{ab:e,laenge:t=2.4}){let{szene:n,BAHN_X:r}=i,s=-(e+.3),a=s-t,o=-.03,c=new $n;c.setAttribute("position",new Wt(new Float32Array([-200,a,o,200,a,o,-200,s,o,200,s,o,-200,s,160,200,s,160]),3)),c.setAttribute("dicht",new Wt(new Float32Array([0,0,1,1,1,1]),1)),c.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let d=new An(c,new an({transparent:!0,depthTest:!1,depthWrite:!1,side:Mi,uniforms:{uAn:{value:0}},vertexShader:"attribute float dicht; varying float vD; void main() { vD = dicht; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; varying float vD; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.0, 1.0, vD) * uAn); }"}));return d.name="Vorhang",d.position.x=r,d.renderOrder=29,d.frustumCulled=!1,d.visible=!1,n.add(d),{setze(u){let v=Ps(u,0,1);d.visible=v>.001,d.material.uniforms.uAn.value=v}}}function Bm(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=Ps(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var Nm=[[.034,52.386,66.674,9.552],[16.702,35.086,50.006,9.549],[33.368,17.782,33.34,9.552],[50.039,.48,16.669,9.552]],Cv=[[[0,51.505],[66.683,51.505],[66.683,45.528],[16.7,45.528]],[[16.638,34.187],[66.667,34.187],[66.667,28.21],[33.338,28.21]],[[33.339,16.899],[66.708,16.899],[66.708,10.922],[50.039,10.922]]],Pv=["M77.511,0h7.887l7.891,16.65L101.178,0h7.888v38.057h-9.017v-16.65l-6.761,14.267l-6.763-14.267v16.65 h-9.015V0z","M113.824,0h9.515v38.144h-9.515V0z","M128.094,0h16.651c1.983,0,3.667,0.696,5.053,2.081c1.391,1.389,2.085,3.074,2.085,5.055v23.784 c0,1.982-0.695,3.666-2.085,5.053c-1.385,1.388-3.07,2.085-5.053,2.085h-16.651V0z M142.368,7.135h-4.76v23.784h4.76V7.135z","M156.637,0h16.652c1.983,0,3.665,0.696,5.053,2.081c1.385,1.389,2.08,3.074,2.08,5.055v23.784 c0,1.982-0.695,3.666-2.08,5.053c-1.388,1.388-3.07,2.085-5.053,2.085h-16.652V0z M170.909,7.135h-4.757v23.784h4.757V7.135z","M185.181,0h21.405v7.135h-11.892v7.134h11.892v7.137h-11.892v9.512h11.892v7.138h-21.405V0z","M210.011,0h8.322l8.326,16.65V0h9.514v38.057h-8.326l-8.324-16.65v16.65h-9.512V0z","M240.93,0h16.649c1.981,0,3.668,0.696,5.053,2.081c1.388,1.389,2.081,3.074,2.081,5.055v23.784 c0,1.982-0.693,3.666-2.081,5.053c-1.385,1.388-3.071,2.085-5.053,2.085H240.93V0z M255.202,7.135h-4.76v23.784h4.76V7.135z","M269.471,7.135c0-1.981,0.692-3.666,2.082-5.055C272.941,0.696,274.626,0,276.608,0h9.513 c1.983,0,3.666,0.696,5.054,2.081c1.387,1.389,2.082,3.074,2.082,5.055v23.784c0,1.982-0.695,3.666-2.082,5.053 c-1.388,1.388-3.07,2.085-5.054,2.085h-9.513c-1.982,0-3.667-0.697-5.056-2.085c-1.39-1.387-2.082-3.07-2.082-5.053V7.135z M283.743,7.135h-4.758v23.784h4.758V7.135z","M298.014,0h16.649c1.979,0,3.667,0.696,5.055,2.081c1.388,1.389,2.079,3.074,2.079,5.055v11.893 c0,1.288-0.47,2.404-1.411,3.346c-0.944,0.938-2.056,1.41-3.344,1.41l7.155,14.245h-9.517l-7.152-14.245v14.272h-9.515V0z M312.283,7.135h-4.755v9.515h4.755V7.135z","M326.558,0h19.026v7.135h-9.514v9.515h9.514v7.134h-9.514v14.272h-9.513V0z"],Iv=["M85,51.574h-3v10.391h-1.568V51.574h-2.938v-1.196H85V51.574z","M87.8,50.136v1.345h-1.52v-1.345H87.8z M87.8,61.965h-1.52v-8.53h1.52V61.965z","M96.364,59.6c0,0.499-0.055,0.908-0.163,1.227c-0.107,0.318-0.286,0.57-0.537,0.757c-0.249,0.188-0.553,0.316-0.91,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.319,0-0.574-0.003-0.767-0.008c-0.194-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.454-0.053-0.603-0.097s-0.309-0.104-0.482-0.179c-0.172-0.075-0.307-0.172-0.404-0.287 c-0.099-0.117-0.191-0.256-0.279-0.417c-0.086-0.161-0.148-0.352-0.185-0.571c-0.035-0.22-0.053-0.471-0.053-0.751l1.196-0.311 c0.045,0.591,0.099,0.964,0.162,1.119c0.092,0.213,0.285,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.396,0.069 c0.427,0,0.744-0.02,0.953-0.059c0.209-0.038,0.349-0.112,0.42-0.221c0.206-0.172,0.31-0.754,0.31-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.062-0.107-0.137-0.188-0.224-0.242c-0.088-0.054-0.209-0.101-0.366-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.206-0.022-0.37-0.039-0.494-0.056 c-0.375-0.042-0.683-0.081-0.917-0.121c-0.237-0.037-0.476-0.097-0.719-0.174c-0.241-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.261-0.263-0.375-0.443c-0.113-0.183-0.192-0.401-0.238-0.653c-0.047-0.254-0.069-0.558-0.069-0.909 c0-0.375,0.038-0.691,0.116-0.949c0.078-0.26,0.19-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.613-0.401 c0.26-0.096,0.552-0.163,0.875-0.202c0.324-0.039,0.719-0.059,1.188-0.059c0.294,0,0.534,0.004,0.722,0.012 c0.188,0.008,0.394,0.026,0.618,0.055c0.223,0.028,0.404,0.068,0.543,0.12c0.14,0.053,0.279,0.125,0.421,0.218 c0.14,0.093,0.25,0.209,0.327,0.347c0.077,0.137,0.14,0.306,0.19,0.501c0.047,0.198,0.071,0.423,0.071,0.678l-1.032,0.318 c-0.021-0.202-0.04-0.362-0.058-0.479c-0.018-0.116-0.058-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.193-0.21 s-0.181-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.657,0-1.103,0.065-1.337,0.197c-0.234,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.304,0.648 c0.204,0.091,0.748,0.194,1.633,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.354,0.042,0.636,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.66,0.143c0.231,0.061,0.408,0.13,0.528,0.21c0.121,0.08,0.243,0.184,0.363,0.309 c0.12,0.124,0.208,0.277,0.262,0.458c0.055,0.182,0.098,0.392,0.132,0.63S96.364,59.274,96.364,59.6z","M104.68,55.892l-1.249,0.21l-0.163-1.081c-0.042-0.25-0.091-0.408-0.146-0.476c-0.134-0.154-0.503-0.243-1.111-0.263 c-0.145-0.007-0.303-0.008-0.479-0.008c-0.7,0-1.158,0.038-1.374,0.116c-0.237,0.042-0.408,0.278-0.517,0.708 c-0.108,0.43-0.162,0.956-0.162,1.578l0.008,1.345c0,0.188,0,0.443,0,0.771c0,0.426,0,0.725,0,0.898 c0,0.173,0.023,0.371,0.07,0.591c0.046,0.22,0.098,0.357,0.158,0.412c0.06,0.054,0.17,0.117,0.335,0.19 c0.165,0.072,0.341,0.111,0.529,0.116c0.187,0.006,0.459,0.008,0.814,0.008c0.277,0,0.518-0.01,0.721-0.031 c0.204-0.021,0.375-0.045,0.517-0.073c0.141-0.028,0.258-0.077,0.347-0.147c0.091-0.071,0.161-0.134,0.209-0.191 c0.048-0.057,0.085-0.146,0.111-0.267c0.027-0.124,0.043-0.229,0.051-0.315c0.008-0.089,0.017-0.223,0.028-0.401 c0.01-0.18,0.022-0.33,0.039-0.455l1.264,0.218c-0.03,0.404-0.066,0.729-0.103,0.973c-0.039,0.243-0.104,0.479-0.193,0.707 c-0.091,0.229-0.204,0.4-0.339,0.518c-0.137,0.117-0.325,0.222-0.564,0.314c-0.24,0.094-0.517,0.154-0.833,0.183 c-0.316,0.03-0.71,0.043-1.185,0.043c-0.338,0-0.644-0.011-0.913-0.031c-0.271-0.021-0.516-0.063-0.737-0.128 c-0.221-0.063-0.415-0.128-0.579-0.188c-0.165-0.059-0.311-0.164-0.435-0.314c-0.127-0.15-0.232-0.279-0.318-0.388 c-0.084-0.109-0.154-0.286-0.211-0.529c-0.057-0.244-0.101-0.451-0.132-0.622c-0.03-0.172-0.053-0.432-0.069-0.782 c-0.016-0.35-0.025-0.646-0.027-0.89c-0.003-0.244-0.004-0.597-0.004-1.058c0-0.416,0.008-0.774,0.022-1.077 c0.016-0.304,0.047-0.595,0.093-0.871c0.046-0.278,0.107-0.509,0.181-0.692s0.174-0.356,0.301-0.518 c0.126-0.161,0.269-0.288,0.432-0.381c0.162-0.093,0.362-0.174,0.602-0.242c0.239-0.066,0.501-0.111,0.786-0.138 s0.619-0.04,1-0.04c0.488,0,0.897,0.024,1.229,0.073c0.332,0.05,0.625,0.132,0.884,0.245c0.256,0.114,0.46,0.276,0.609,0.486 c0.148,0.21,0.264,0.467,0.347,0.771C104.609,55.07,104.659,55.444,104.68,55.892z","M113.459,61.965h-1.521v-5.18c0-0.186,0.004-0.422,0.012-0.707s0.012-0.475,0.012-0.568c0-0.26-0.02-0.458-0.059-0.598 c-0.038-0.142-0.126-0.267-0.266-0.375c-0.139-0.108-0.334-0.18-0.586-0.218c-0.251-0.035-0.597-0.054-1.034-0.054 c-0.205,0-0.4,0.013-0.582,0.035c-0.183,0.023-0.356,0.062-0.521,0.116c-0.166,0.055-0.299,0.131-0.401,0.229 c-0.102,0.1-0.159,0.217-0.169,0.352c-0.073,0.933-0.109,1.772-0.109,2.52v4.448h-1.527V50.408l1.527-0.125v3.795 c0.37-0.591,1.138-0.886,2.299-0.886c0.303,0.007,0.578,0.024,0.822,0.059c0.244,0.034,0.462,0.074,0.652,0.119 c0.191,0.049,0.357,0.114,0.502,0.196c0.144,0.082,0.267,0.168,0.37,0.256c0.103,0.089,0.19,0.198,0.262,0.331 c0.072,0.132,0.128,0.26,0.169,0.384c0.042,0.125,0.074,0.277,0.096,0.46c0.024,0.181,0.04,0.351,0.047,0.509 c0.008,0.158,0.012,0.352,0.012,0.58c0,0.099-0.001,0.258-0.004,0.478c-0.002,0.221-0.004,0.391-0.004,0.51V61.965z","M117.394,61.965h-1.521V50.408l1.521-0.125V61.965z","M126.444,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.025,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.442,0.688c0.271,0.112,0.795,0.167,1.579,0.167c0.293,0,0.545-0.012,0.756-0.036 c0.21-0.022,0.382-0.063,0.513-0.123s0.234-0.116,0.309-0.172c0.074-0.054,0.128-0.139,0.166-0.256 c0.036-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.031-0.364c0.01-0.165,0.024-0.298,0.038-0.401l1.182,0.218 c-0.012,0.363-0.038,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.098,0.192-0.213,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.541,0.276s-0.476,0.121-0.748,0.144c-0.273,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.963-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.976-0.223c-0.271-0.089-0.492-0.231-0.667-0.432 c-0.175-0.2-0.313-0.391-0.414-0.572c-0.1-0.181-0.173-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.026-1.672c0.019-0.398,0.07-0.8,0.151-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.396,0,0.738,0.012,1.025,0.036c0.288,0.022,0.554,0.071,0.794,0.142 c0.243,0.074,0.441,0.157,0.599,0.25c0.157,0.094,0.295,0.231,0.416,0.412c0.121,0.183,0.214,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C126.438,56.676,126.444,57.087,126.444,57.579z M121.097,56.87h3.827c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.154-0.528-0.404-0.635 c-0.25-0.105-0.706-0.158-1.37-0.158c-0.735,0-1.201,0.041-1.395,0.125c-0.088,0.025-0.165,0.07-0.229,0.135 s-0.116,0.157-0.157,0.276s-0.075,0.229-0.097,0.335c-0.023,0.103-0.041,0.247-0.054,0.431c-0.013,0.184-0.021,0.326-0.027,0.428 c-0.005,0.101-0.009,0.256-0.011,0.462C121.098,56.659,121.097,56.798,121.097,56.87z","M132.276,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.557-0.037c-0.365,0-0.66,0.035-0.886,0.107 c-0.226,0.072-0.397,0.197-0.513,0.373c-0.117,0.177-0.192,0.378-0.231,0.604c-0.039,0.225-0.059,0.528-0.059,0.906 c0,0.212,0.01,0.523,0.028,0.934c0.018,0.409,0.027,0.702,0.027,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.711-0.308,1.166-0.308C132.042,53.216,132.157,53.225,132.276,53.238z","M140.531,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.443,0.688c0.27,0.112,0.795,0.167,1.578,0.167c0.293,0,0.544-0.012,0.756-0.036 c0.211-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.309-0.172c0.075-0.054,0.129-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.009-0.079,0.019-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.18,0.218 c-0.01,0.363-0.036,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.207,0.663c-0.098,0.192-0.214,0.344-0.348,0.455 c-0.133,0.112-0.314,0.204-0.54,0.276c-0.226,0.072-0.475,0.121-0.749,0.144c-0.272,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.961-0.028-1.342-0.088s-0.706-0.135-0.976-0.223c-0.27-0.089-0.492-0.231-0.667-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.172-0.448-0.218-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.027-1.672c0.019-0.398,0.069-0.8,0.15-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.344-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.966-0.299 c0.369-0.044,0.84-0.066,1.411-0.066c0.396,0,0.738,0.012,1.026,0.036c0.288,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.599,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.12,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C140.525,56.676,140.531,57.087,140.531,57.579z M135.185,56.87h3.826c-0.011-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.157-0.528-0.406-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 s-0.117,0.157-0.159,0.276c-0.042,0.119-0.073,0.229-0.095,0.335c-0.023,0.103-0.042,0.247-0.054,0.431 c-0.013,0.184-0.022,0.326-0.028,0.428c-0.005,0.101-0.009,0.256-0.011,0.462C135.185,56.659,135.185,56.798,135.185,56.87z","M144.18,50.136v1.345h-1.521v-1.345H144.18z M144.18,61.965h-1.521v-8.53h1.521V61.965z","M160.643,61.965h-1.567V50.378h1.567V61.965z","M169.846,61.965h-1.52v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.059-0.202-0.113-0.304c-0.053-0.102-0.11-0.17-0.166-0.207 c-0.056-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.217-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.432-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.5,0.104-0.674,0.184c-0.175,0.079-0.311,0.188-0.405,0.327 c-0.095,0.139-0.161,0.292-0.198,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.022,0.604,0.022,0.812v4.55h-1.52v-8.53h1.39l0.146,0.956c0.134-0.426,0.429-0.732,0.887-0.919 s1.003-0.279,1.636-0.279c0.299,0,0.562,0.018,0.794,0.055c0.232,0.037,0.438,0.097,0.617,0.183 c0.18,0.086,0.335,0.183,0.467,0.291c0.131,0.109,0.241,0.253,0.332,0.433c0.089,0.178,0.164,0.361,0.22,0.549 c0.057,0.187,0.101,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836s0.016,0.608,0.016,0.993V61.965z","M178.879,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798s-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.058-0.202-0.112-0.304c-0.054-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.216-0.053-0.324-0.057c-0.108-0.006-0.252-0.009-0.432-0.009 c-0.391,0-0.725,0.022-0.999,0.065c-0.275,0.045-0.501,0.104-0.675,0.184s-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.055,0.364-0.055,0.604c0,0.135,0.008,0.369,0.024,0.704 c0.015,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.133-0.426,0.429-0.732,0.886-0.919 c0.458-0.187,1.003-0.279,1.635-0.279c0.3,0,0.563,0.018,0.796,0.055c0.231,0.037,0.437,0.097,0.616,0.183 c0.181,0.086,0.338,0.183,0.467,0.291c0.132,0.109,0.243,0.253,0.333,0.433c0.089,0.178,0.162,0.361,0.22,0.549 c0.055,0.187,0.099,0.42,0.13,0.698c0.031,0.281,0.051,0.559,0.062,0.836c0.01,0.277,0.014,0.608,0.014,0.993V61.965z","M187.86,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.204c0.005,0.752,0.026,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.443,0.688c0.271,0.112,0.796,0.167,1.578,0.167c0.293,0,0.545-0.012,0.755-0.036 c0.21-0.022,0.381-0.063,0.514-0.123c0.131-0.06,0.234-0.116,0.309-0.172c0.073-0.054,0.129-0.139,0.166-0.256 c0.035-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.181,0.218 c-0.011,0.363-0.038,0.67-0.078,0.923c-0.042,0.251-0.11,0.472-0.209,0.663c-0.097,0.192-0.211,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.54,0.276c-0.227,0.072-0.475,0.121-0.75,0.144c-0.272,0.023-0.608,0.035-1.009,0.035 c-0.515,0-0.961-0.028-1.344-0.088c-0.379-0.06-0.704-0.135-0.976-0.223c-0.269-0.089-0.493-0.231-0.666-0.432 c-0.175-0.2-0.313-0.391-0.413-0.572c-0.102-0.181-0.174-0.448-0.22-0.801c-0.047-0.353-0.077-0.673-0.089-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.069-0.8,0.151-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.395,0,0.738,0.012,1.026,0.036c0.287,0.022,0.552,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.598,0.25c0.157,0.094,0.295,0.231,0.417,0.412c0.121,0.183,0.213,0.369,0.277,0.564 c0.063,0.193,0.117,0.452,0.158,0.774c0.042,0.321,0.067,0.646,0.078,0.975C187.854,56.676,187.86,57.087,187.86,57.579z M182.515,56.87h3.826c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.155-0.528-0.404-0.635 c-0.249-0.105-0.706-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.087,0.025-0.165,0.07-0.229,0.135 c-0.062,0.064-0.116,0.157-0.158,0.276c-0.041,0.119-0.073,0.229-0.096,0.335c-0.024,0.103-0.042,0.247-0.055,0.431 c-0.012,0.184-0.022,0.326-0.027,0.428c-0.004,0.101-0.008,0.256-0.01,0.462C182.515,56.659,182.515,56.798,182.515,56.87z","M196.609,61.965h-1.521v-5.163c0-0.333-0.002-0.599-0.003-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.038-0.354-0.058-0.454c-0.02-0.102-0.058-0.202-0.112-0.304c-0.053-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.14-0.07-0.247-0.104c-0.109-0.033-0.216-0.053-0.324-0.057c-0.109-0.006-0.252-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.274,0.045-0.5,0.104-0.675,0.184c-0.174,0.079-0.31,0.188-0.404,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.147,0.956c0.133-0.426,0.428-0.732,0.886-0.919 c0.459-0.187,1.003-0.279,1.637-0.279c0.298,0,0.562,0.018,0.795,0.055c0.23,0.037,0.436,0.097,0.616,0.183 c0.18,0.086,0.337,0.183,0.467,0.291c0.131,0.109,0.243,0.253,0.333,0.433c0.09,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.1,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M205.172,61.965h-1.203l-0.248-1.221c-0.155,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.993,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.786-0.509c-0.196-0.237-0.331-0.529-0.405-0.874 c-0.075-0.345-0.112-0.79-0.112-1.334c0-0.243,0.042-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489 c0.146-0.135,0.341-0.252,0.586-0.351c0.244-0.098,0.497-0.177,0.76-0.232c0.262-0.059,0.58-0.103,0.953-0.137 c0.374-0.033,0.737-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311c0-0.263-0.123-0.446-0.37-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031c-0.221,0.02-0.39,0.081-0.505,0.182 c-0.116,0.102-0.183,0.2-0.201,0.299c-0.019,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.012-0.083-0.017-0.204-0.017-0.365c0-0.348,0.051-0.642,0.15-0.883c0.1-0.241,0.23-0.43,0.391-0.567 c0.158-0.138,0.377-0.246,0.654-0.324c0.279-0.076,0.553-0.126,0.826-0.146c0.272-0.022,0.611-0.032,1.02-0.032 c0.616,0,1.118,0.048,1.503,0.145c0.386,0.096,0.702,0.268,0.949,0.518c0.248,0.248,0.417,0.565,0.513,0.952 c0.095,0.387,0.143,0.889,0.143,1.513V61.965z M203.652,59.523v-1.33c-1.014,0-1.792,0.038-2.338,0.116 c-0.544,0.078-0.908,0.185-1.091,0.322c-0.183,0.138-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.127,0.191,0.521,0.287,1.179,0.287c0.561,0,1.016-0.067,1.366-0.202 c0.35-0.135,0.592-0.306,0.729-0.516C203.553,60.088,203.632,59.829,203.652,59.523z","M214.198,61.973h-1.403l-0.14-1.098c-0.133,0.41-0.426,0.714-0.876,0.911c-0.449,0.196-0.999,0.295-1.646,0.295 c-0.442,0-0.815-0.043-1.119-0.132c-0.303-0.087-0.558-0.216-0.761-0.385c-0.202-0.168-0.359-0.404-0.47-0.708 c-0.11-0.304-0.188-0.643-0.23-1.019c-0.045-0.377-0.067-0.844-0.067-1.403v-5h1.52v4.953c0,0.114,0,0.267-0.003,0.463 c-0.003,0.194-0.004,0.329-0.004,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.038,0.308,0.08,0.458 c0.045,0.15,0.104,0.262,0.174,0.331c0.072,0.069,0.18,0.133,0.325,0.19c0.143,0.057,0.31,0.093,0.497,0.108 c0.187,0.016,0.428,0.023,0.721,0.023c0.33,0,0.61-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.069-0.129,0.115-0.256,0.135-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.003-0.246-0.003-0.318v-5.552h1.535V61.973z","M222.685,59.6c0,0.499-0.053,0.908-0.162,1.227c-0.107,0.318-0.287,0.57-0.535,0.757c-0.25,0.188-0.554,0.316-0.912,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.32,0-0.574-0.003-0.767-0.008c-0.193-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.453-0.053-0.603-0.097c-0.149-0.044-0.309-0.104-0.482-0.179c-0.172-0.075-0.308-0.172-0.404-0.287 c-0.098-0.117-0.191-0.256-0.278-0.417s-0.149-0.352-0.185-0.571c-0.036-0.22-0.054-0.471-0.054-0.751l1.195-0.311 c0.045,0.591,0.1,0.964,0.162,1.119c0.092,0.213,0.284,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.397,0.069 c0.426,0,0.743-0.02,0.952-0.059c0.208-0.038,0.349-0.112,0.421-0.221c0.205-0.172,0.308-0.754,0.308-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.06-0.107-0.135-0.188-0.223-0.242c-0.088-0.054-0.209-0.101-0.367-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.207-0.022-0.371-0.039-0.495-0.056 c-0.375-0.042-0.682-0.081-0.917-0.121c-0.237-0.037-0.477-0.097-0.719-0.174c-0.24-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.262-0.263-0.375-0.443c-0.113-0.183-0.193-0.401-0.238-0.653c-0.046-0.254-0.07-0.558-0.07-0.909 c0-0.375,0.039-0.691,0.115-0.949c0.078-0.26,0.191-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.612-0.401 c0.26-0.096,0.552-0.163,0.876-0.202c0.324-0.039,0.72-0.059,1.188-0.059c0.293,0,0.535,0.004,0.721,0.012 c0.188,0.008,0.394,0.026,0.617,0.055c0.225,0.028,0.405,0.068,0.545,0.12c0.139,0.053,0.278,0.125,0.42,0.218 c0.14,0.093,0.25,0.209,0.328,0.347c0.079,0.137,0.14,0.306,0.189,0.501c0.048,0.198,0.073,0.423,0.073,0.678l-1.033,0.318 c-0.021-0.202-0.042-0.362-0.058-0.479c-0.019-0.116-0.059-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.194-0.21 c-0.067-0.041-0.182-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.658,0-1.104,0.065-1.338,0.197c-0.233,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.305,0.648 c0.203,0.091,0.747,0.194,1.632,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.355,0.042,0.638,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.659,0.143c0.232,0.061,0.408,0.13,0.528,0.21c0.122,0.08,0.243,0.184,0.362,0.309 c0.122,0.124,0.209,0.277,0.264,0.458c0.053,0.182,0.097,0.392,0.131,0.63S222.685,59.274,222.685,59.6z","M231.556,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.016,0.541-0.031,0.848 c-0.017,0.306-0.039,0.556-0.069,0.75c-0.031,0.195-0.073,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.193,0.532 c-0.077,0.135-0.169,0.271-0.279,0.412c-0.106,0.14-0.232,0.248-0.378,0.327c-0.145,0.077-0.308,0.149-0.495,0.217 c-0.184,0.067-0.392,0.114-0.623,0.14c-0.231,0.026-0.489,0.039-0.772,0.039c-1.348,0-2.167-0.396-2.46-1.189l-0.139,1.073h-1.39 V50.152l1.52-0.125v4.348c0.171-0.404,0.442-0.703,0.819-0.896c0.375-0.191,0.883-0.287,1.526-0.287 c0.349,0,0.664,0.022,0.946,0.066c0.28,0.045,0.523,0.116,0.732,0.213c0.208,0.099,0.39,0.21,0.544,0.331 c0.153,0.122,0.283,0.277,0.386,0.467c0.102,0.189,0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.15,0.696 c0.037,0.271,0.06,0.532,0.07,0.781C231.551,56.568,231.556,56.866,231.556,57.214z M230.036,56.047c0-0.223,0-0.391-0.003-0.502 s-0.014-0.242-0.032-0.393s-0.042-0.257-0.073-0.319c-0.03-0.062-0.078-0.135-0.143-0.222c-0.063-0.085-0.142-0.143-0.23-0.176 c-0.09-0.029-0.206-0.062-0.348-0.096c-0.141-0.034-0.3-0.055-0.474-0.062c-0.175-0.009-0.385-0.013-0.633-0.013 c-0.519,0-0.925,0.038-1.214,0.113c-0.292,0.075-0.501,0.2-0.629,0.376c-0.094,0.177-0.14,0.577-0.14,1.199v3.919 c0,0.425,0.15,0.721,0.448,0.89s0.813,0.253,1.543,0.253c0.725,0,1.224-0.064,1.497-0.193c0.292-0.104,0.438-0.628,0.438-1.571 L230.036,56.047z","M239.812,61.965h-1.204l-0.247-1.221c-0.154,0.533-0.433,0.89-0.837,1.069c-0.404,0.18-0.992,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.787-0.509c-0.195-0.237-0.33-0.529-0.405-0.874 c-0.074-0.345-0.111-0.79-0.111-1.334c0-0.243,0.043-0.462,0.126-0.653c0.085-0.191,0.202-0.354,0.348-0.489 s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232c0.261-0.059,0.581-0.103,0.953-0.137 c0.373-0.033,0.737-0.057,1.092-0.066s0.768-0.016,1.242-0.016v-2.311c0-0.263-0.125-0.446-0.371-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.997,0.031c-0.22,0.02-0.389,0.081-0.503,0.182 c-0.117,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.011-0.083-0.016-0.204-0.016-0.365c0-0.348,0.049-0.642,0.149-0.883c0.101-0.241,0.23-0.43,0.391-0.567 c0.159-0.138,0.377-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.825-0.146c0.273-0.022,0.612-0.032,1.019-0.032 c0.617,0,1.119,0.048,1.504,0.145c0.385,0.096,0.703,0.268,0.948,0.518c0.249,0.248,0.418,0.565,0.513,0.952 s0.144,0.889,0.144,1.513V61.965z M238.292,59.523v-1.33c-1.015,0-1.792,0.038-2.339,0.116c-0.544,0.078-0.908,0.185-1.091,0.322 c-0.184,0.138-0.274,0.331-0.274,0.58c0,0.01,0,0.026,0,0.046c0,0.789,0.065,1.278,0.192,1.471 c0.129,0.191,0.522,0.287,1.18,0.287c0.562,0,1.017-0.067,1.366-0.202s0.592-0.306,0.729-0.516 C238.192,60.088,238.271,59.829,238.292,59.523z","M248.838,61.973h-1.404l-0.14-1.098c-0.133,0.41-0.426,0.714-0.875,0.911c-0.45,0.196-0.999,0.295-1.647,0.295 c-0.442,0-0.814-0.043-1.117-0.132c-0.305-0.087-0.558-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.472-0.708 c-0.108-0.304-0.186-0.643-0.229-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.002,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.08,0.458 c0.044,0.15,0.102,0.262,0.173,0.331c0.072,0.069,0.181,0.133,0.325,0.19c0.144,0.057,0.31,0.093,0.496,0.108 c0.188,0.016,0.43,0.023,0.723,0.023c0.328,0,0.609-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.134-0.074,0.236-0.177,0.306-0.308c0.068-0.129,0.113-0.256,0.134-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.002-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.535V61.973z","M269.858,51.574h-3v10.391h-1.567V51.574h-2.938v-1.196h7.505V51.574z","M274.843,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.555-0.037c-0.366,0-0.662,0.035-0.888,0.107 c-0.227,0.072-0.397,0.197-0.514,0.373c-0.115,0.177-0.192,0.378-0.231,0.604c-0.037,0.225-0.057,0.528-0.057,0.906 c0,0.212,0.008,0.523,0.027,0.934c0.018,0.409,0.025,0.702,0.025,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.714-0.308,1.165-0.308C274.607,53.216,274.725,53.225,274.843,53.238z","M283.099,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.204c0.005,0.752,0.025,1.576,0.062,2.473 c0.026,0.348,0.173,0.576,0.443,0.688c0.27,0.112,0.796,0.167,1.577,0.167c0.294,0,0.545-0.012,0.757-0.036 c0.21-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.167-0.256 c0.035-0.115,0.059-0.215,0.07-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.022-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.213,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.272,0.023-0.609,0.035-1.01,0.035 c-0.515,0-0.962-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.975-0.223c-0.271-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.413-0.572c-0.101-0.181-0.172-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.068-0.8,0.15-1.201 s0.192-0.692,0.331-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.594-0.254,0.965-0.299 c0.371-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.026,0.036c0.286,0.022,0.552,0.071,0.793,0.142 c0.242,0.074,0.442,0.157,0.599,0.25c0.156,0.094,0.296,0.231,0.417,0.412c0.119,0.183,0.213,0.369,0.278,0.564 c0.063,0.193,0.116,0.452,0.158,0.774c0.04,0.321,0.066,0.646,0.077,0.975C283.093,56.676,283.099,57.087,283.099,57.579z M277.752,56.87h3.826c-0.012-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.155-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.2,0.041-1.397,0.125c-0.087,0.025-0.163,0.07-0.228,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.095,0.335c-0.024,0.103-0.042,0.247-0.055,0.431s-0.021,0.326-0.027,0.428 c-0.005,0.101-0.01,0.256-0.011,0.462C277.752,56.659,277.752,56.798,277.752,56.87z","M292.093,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.053,0.662-0.102,0.988 c-0.048,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.22,0.403-0.371,0.588c-0.151,0.184-0.339,0.324-0.56,0.423 c-0.221,0.098-0.481,0.174-0.779,0.23c-0.298,0.053-0.645,0.08-1.042,0.08c-1.356,0-2.134-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.381l0.146,0.94c0.315-0.788,1.139-1.183,2.47-1.183c0.272,0,0.521,0.012,0.745,0.036 c0.224,0.022,0.426,0.065,0.608,0.128s0.344,0.129,0.485,0.201c0.143,0.072,0.269,0.173,0.379,0.301 c0.109,0.126,0.205,0.256,0.282,0.384c0.077,0.13,0.143,0.295,0.196,0.494c0.055,0.199,0.098,0.396,0.132,0.588 c0.032,0.191,0.059,0.425,0.076,0.702c0.019,0.277,0.03,0.545,0.035,0.801C292.09,57.084,292.093,57.395,292.093,57.758z M290.573,57.252c-0.011-1.041-0.026-1.732-0.047-2.068c-0.021-0.363-0.155-0.606-0.404-0.731s-0.742-0.187-1.478-0.187 c-0.932,0-1.527,0.151-1.79,0.451c-0.145,0.213-0.216,0.833-0.216,1.858c0,0.208,0.004,0.517,0.012,0.925 c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699c-0.013,0.286-0.02,0.482-0.02,0.592 c0,0.315,0.049,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.601,0.432c0.301,0.106,0.725,0.159,1.27,0.159 c0.751,0,1.257-0.062,1.52-0.187c0.283-0.135,0.425-0.832,0.425-2.092c0-0.191-0.003-0.457-0.009-0.793 C290.576,57.607,290.573,57.377,290.573,57.252z","M301.173,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.051,0.662-0.101,0.988 c-0.049,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.221,0.403-0.372,0.588c-0.151,0.184-0.338,0.324-0.559,0.423 c-0.222,0.098-0.479,0.174-0.78,0.23c-0.298,0.053-0.646,0.08-1.041,0.08c-1.357,0-2.135-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.382l0.146,0.94c0.315-0.788,1.138-1.183,2.47-1.183c0.271,0,0.521,0.012,0.743,0.036 c0.225,0.022,0.429,0.065,0.61,0.128c0.183,0.062,0.344,0.129,0.486,0.201c0.142,0.072,0.267,0.173,0.377,0.301 c0.11,0.126,0.205,0.256,0.283,0.384c0.076,0.13,0.143,0.295,0.196,0.494s0.098,0.396,0.131,0.588 c0.034,0.191,0.058,0.425,0.077,0.702c0.018,0.277,0.029,0.545,0.034,0.801C301.17,57.084,301.173,57.395,301.173,57.758z M299.653,57.252c-0.011-1.041-0.025-1.732-0.047-2.068c-0.02-0.363-0.155-0.606-0.403-0.731 c-0.251-0.125-0.743-0.187-1.478-0.187c-0.932,0-1.528,0.151-1.79,0.451c-0.146,0.213-0.217,0.833-0.217,1.858 c0,0.208,0.004,0.517,0.012,0.925c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699 c-0.013,0.286-0.02,0.482-0.02,0.592c0,0.315,0.051,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.602,0.432 c0.301,0.106,0.723,0.159,1.27,0.159c0.749,0,1.256-0.062,1.52-0.187c0.282-0.135,0.424-0.832,0.424-2.092 c0-0.191-0.003-0.457-0.008-0.793C299.656,57.607,299.653,57.377,299.653,57.252z","M309.954,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.442,0.688s0.797,0.167,1.579,0.167c0.293,0,0.544-0.012,0.755-0.036 c0.212-0.022,0.382-0.063,0.514-0.123c0.129-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.01-0.079,0.021-0.202,0.031-0.364c0.01-0.165,0.021-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.042,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.214,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.271,0.023-0.608,0.035-1.011,0.035 c-0.515,0-0.961-0.028-1.343-0.088c-0.38-0.06-0.704-0.135-0.975-0.223c-0.27-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.171-0.448-0.218-0.801s-0.077-0.673-0.09-0.961 c-0.012-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.025-1.672c0.02-0.398,0.069-0.8,0.15-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.14-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.594-0.254,0.965-0.299 c0.37-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.025,0.036c0.287,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.442,0.157,0.6,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.119,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.117,0.452,0.159,0.774c0.04,0.321,0.066,0.646,0.076,0.975C309.947,56.676,309.954,57.087,309.954,57.579z M304.607,56.87h3.825c-0.011-0.663-0.036-1.27-0.076-1.818c-0.021-0.316-0.156-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.201,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.096,0.335c-0.023,0.103-0.041,0.247-0.054,0.431 c-0.014,0.184-0.021,0.326-0.027,0.428c-0.005,0.101-0.01,0.256-0.012,0.462C304.607,56.659,304.607,56.798,304.607,56.87z","M318.701,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.004-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.037-0.354-0.058-0.454c-0.021-0.102-0.058-0.202-0.111-0.304c-0.055-0.102-0.111-0.17-0.166-0.207 c-0.058-0.035-0.139-0.07-0.246-0.104c-0.109-0.033-0.218-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.499,0.104-0.674,0.184c-0.176,0.079-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.198,0.454c-0.034,0.163-0.053,0.364-0.053,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.021,0.604,0.021,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.135-0.426,0.43-0.732,0.888-0.919 c0.457-0.187,1.003-0.279,1.636-0.279c0.298,0,0.563,0.018,0.796,0.055c0.23,0.037,0.436,0.097,0.616,0.183 s0.336,0.183,0.467,0.291c0.132,0.109,0.24,0.253,0.332,0.433c0.089,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.101,0.42,0.132,0.698c0.03,0.281,0.05,0.559,0.061,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M328.013,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.017,0.541-0.032,0.848 c-0.015,0.306-0.037,0.556-0.067,0.75c-0.032,0.195-0.074,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.192,0.532 c-0.078,0.135-0.17,0.271-0.279,0.412c-0.106,0.14-0.233,0.248-0.377,0.327c-0.146,0.077-0.31,0.149-0.494,0.217 s-0.394,0.114-0.625,0.14c-0.23,0.026-0.488,0.039-0.771,0.039c-1.348,0-2.168-0.396-2.461-1.189l-0.138,1.073h-1.391V50.152 l1.521-0.125v4.348c0.17-0.404,0.441-0.703,0.818-0.896c0.375-0.191,0.885-0.287,1.527-0.287c0.35,0,0.664,0.022,0.944,0.066 c0.28,0.045,0.524,0.116,0.733,0.213c0.207,0.099,0.389,0.21,0.544,0.331c0.155,0.122,0.283,0.277,0.386,0.467 s0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.151,0.696c0.035,0.271,0.059,0.532,0.068,0.781 C328.008,56.568,328.013,56.866,328.013,57.214z M326.492,56.047c0-0.223-0.001-0.391-0.003-0.502 c-0.003-0.111-0.014-0.242-0.031-0.393c-0.017-0.15-0.042-0.257-0.073-0.319c-0.03-0.062-0.076-0.135-0.142-0.222 c-0.064-0.085-0.142-0.143-0.231-0.176c-0.09-0.029-0.205-0.062-0.348-0.096c-0.142-0.034-0.3-0.055-0.475-0.062 c-0.175-0.009-0.385-0.013-0.633-0.013c-0.52,0-0.924,0.038-1.214,0.113c-0.291,0.075-0.501,0.2-0.63,0.376 c-0.093,0.177-0.139,0.577-0.139,1.199v3.919c0,0.425,0.149,0.721,0.447,0.89s0.813,0.253,1.543,0.253 c0.726,0,1.225-0.064,1.497-0.193c0.293-0.104,0.438-0.628,0.438-1.571L326.492,56.047z","M336.268,61.965h-1.202l-0.248-1.221c-0.154,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.994,0.268-1.771,0.268 c-0.514,0-0.936-0.052-1.265-0.152s-0.591-0.271-0.788-0.509c-0.194-0.237-0.329-0.529-0.404-0.874s-0.111-0.79-0.111-1.334 c0-0.243,0.043-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232 c0.263-0.059,0.581-0.103,0.953-0.137c0.373-0.033,0.736-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311 c0-0.263-0.124-0.446-0.37-0.548c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031 c-0.222,0.02-0.391,0.081-0.505,0.182c-0.115,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.029,0.284-0.034,0.554 c-0.005,0.098-0.008,0.176-0.008,0.233l-1.18-0.048c-0.01-0.083-0.016-0.204-0.016-0.365c0-0.348,0.05-0.642,0.15-0.883 c0.1-0.241,0.229-0.43,0.39-0.567c0.159-0.138,0.378-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.824-0.146 c0.275-0.022,0.614-0.032,1.02-0.032c0.617,0,1.119,0.048,1.505,0.145c0.386,0.096,0.702,0.268,0.948,0.518 c0.249,0.248,0.419,0.565,0.513,0.952c0.097,0.387,0.144,0.889,0.144,1.513V61.965z M334.748,59.523v-1.33 c-1.013,0-1.793,0.038-2.337,0.116c-0.546,0.078-0.91,0.185-1.093,0.322s-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.128,0.191,0.522,0.287,1.181,0.287c0.56,0,1.015-0.067,1.364-0.202s0.593-0.306,0.729-0.516 C334.648,60.088,334.729,59.829,334.748,59.523z","M345.295,61.973h-1.405l-0.14-1.098c-0.133,0.41-0.424,0.714-0.875,0.911c-0.449,0.196-0.998,0.295-1.646,0.295 c-0.443,0-0.815-0.043-1.118-0.132c-0.304-0.087-0.557-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.47-0.708 s-0.188-0.643-0.231-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.001,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.081,0.458 c0.043,0.15,0.102,0.262,0.174,0.331c0.071,0.069,0.18,0.133,0.324,0.19c0.143,0.057,0.309,0.093,0.497,0.108 c0.188,0.016,0.428,0.023,0.721,0.023c0.328,0,0.61-0.023,0.84-0.069c0.233-0.047,0.416-0.108,0.55-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.068-0.129,0.113-0.256,0.135-0.38c0.02-0.125,0.03-0.28,0.03-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.536V61.973z"];var si={l:1,t:.301,d:.08,lam:7,lb:.043},Pi=.5,Lr=.18,Is=.27,mr=15,Nn=6.4,Mo=mr*Lr,Xu=Lr/Is,Wf=.9,hl=.95,Zu=-.3,Wr=i=>Nn+(i-1)*Is,fl=i=>-.08+i*Lr,Sc=Pi-si.l,_r=Wr(mr)+si.t;function Lv(){let i=[],e=n=>Math.round(n*1e3)/10,t=2*Lr+Is;return(Lr<.17-1e-9||Lr>.19+1e-9)&&i.push("Steigung "+e(Lr)+" cm"),(Is<.25-1e-9||Is>.29+1e-9)&&i.push("Auftritt "+e(Is)+" cm"),Math.abs(t-.63)>.0201&&i.push("Schrittma\xDF "+e(t)+" cm"),(si.l<.9-1e-9||si.l>1+1e-9)&&i.push("Laufbreite "+e(si.l)+" cm"),Math.abs(si.lam*si.lb-si.t)>1e-6&&i.push("Lamellen ergeben nicht die Stufentiefe"),(si.t-Is<.03-1e-9||si.t-Is>.04)&&i.push("Unterschneidung "+e(si.t-Is)+" cm"),Lr-si.d>.12+1e-9&&i.push("\xD6ffnung zwischen den Stufen "+e(Lr-si.d)+" cm"),(Wf<.9-1e-9||hl<.9)&&i.push("Gel\xE4nder zu niedrig"),Math.abs(Mo-2.7)>.11&&i.push("Geschossh\xF6he "+Mo.toFixed(2)+" m"),i}var ES=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function qf(i){let e=[1,3,5].map(r=>ES(parseInt(i.slice(r,r+2),16)/255)),t=r=>{let s=Math.min(...r),a=s<.08?s-6.25*s*s:.04;r=r.map(u=>u-a);let o=Math.max(...r);if(o<.76)return r;let c=1-.0576/(o+.24-.76);r=r.map(u=>u*c/o);let d=1-1/(.15*(o-c)+1);return r.map(u=>ui(u,c,d))},n=e.slice();for(let r=0;r<80;r++){let s=t(n);n=n.map((a,o)=>Math.max(0,a+(e[o]-s[o])*.7))}return pr(n[0],n[1],n[2])}function km(i,e,{u:t,z:n,breite:r,order:s=62}){let a=r/345.584,o=8,c=Tv(Math.round(345.584*o)+16,Math.round(64.975*o)+16,A=>{A.translate(8,8),A.scale(o,o),A.globalCompositeOperation="lighter",A.fillStyle="#ff0000",Nm.forEach(y=>A.fillRect(...y)),Iv.forEach(y=>A.fill(new Path2D(y))),A.fillStyle="#00ff00",Cv.forEach(y=>{A.beginPath(),y.forEach((p,k)=>k?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1])),A.closePath(),A.fill()}),A.fillStyle="#0000ff",Pv.forEach(y=>A.fill(new Path2D(y)))},!1);c.generateMipmaps=!0,c.minFilter=As,c.anisotropy=8;let d=A=>({value:A}),u={stufen:d(0),tritt:d(0),wort:d(0),unter:d(0),hell:d(0),da:d(0),sonne:d(0),kantig:d(0),licht:d(0)},v=new Gr;v.name="Tafel",v.matrixAutoUpdate=!1,v.visible=!1,i.szene.add(v);let x={tL:{value:c},uStufen:u.stufen,uTritt:u.tritt,uWort:u.wort,uUnter:u.unter,uHellW:u.hell,uDa:u.da,uKanteU:{value:-99},uDicke:{value:0},uKante:{value:1},cRot:{value:qf("#E30613")},cGrau:{value:qf("#EDEDED")},uSoL:u.sonne,uKS:u.kantig,uLichtB:u.licht},_=e.fuerTafel(),w=new An(new yi(9,9,1,1),new an({name:"Tafel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{..._.uni,...x},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_.glsl+`
      uniform sampler2D tL; uniform float uStufen, uTritt, uWort, uUnter, uHellW, uDa, uKanteU, uDicke, uKante, uSoL, uKS, uLichtB; uniform vec3 cRot, cGrau; varying vec2 p;
      const float BU[11] = float[11](76.0, 111.4, 125.7, 154.2, 182.8, 208.3, 238.2, 267.0, 295.6, 324.2, 400.0);      /* linke R\xE4nder der zehn Buchstaben */
      void main() { float px = max(fwidth(p.x), fwidth(p.y)); vec3 P = vec3(${Pi.toFixed(4)}, ${(-t).toFixed(4)} - p.x, ${n.toFixed(4)} + p.y), N = vec3(-1.0, 0.0, 0.0);
        float kante = p.y - uKanteU, dickE = uDicke;
        /* Die Wand steht hinten auf einer Eichenstufe: Trittfl\xE4che (schr\xE4g von oben gesehen, darum schmal), runde Vorderkante mit Glanz, Stirn, darunter Schatten und warmes Licht wie auf der Treppe */
        float auft = dickE * .62, unter = dickE * 1.9;
        if (kante < auft && dickE > 0.0) { if (kante < -dickE - unter) discard;
          if (kante < -dickE) { float d = (-dickE - kante) / unter, quer = .80 + .20 * smoothstep(5.0, 1.0, abs(p.x)), leiste = exp(-qd((d - .035) / .022)), d1 = clamp(1.0 - d, 0.0, 1.0), schein = d1 * d1 * d1 * .62; gl_FragColor = vec4(vec3(1.0, .70, .38) * (leiste * 2.4 + schein * .85) * quer * uKante, uDa * clamp(leiste + schein * 1.1, 0.0, 1.0)); return; }
          bool auf_ = kante >= 0.0; float t = auf_ ? kante / auft : -kante / dickE; float kS = auf_ ? 7.0 : 3.0; vec2 q = vec2(p.x * .06 / dickE, t * (auf_ ? .13 : .06));      /* Meter auf der Stufe: Die Kante ist 6 cm stark */
          /* Dieselbe Eiche wie die Stufen: enge, fast gerade Jahrringe (2 bis 4 mm), Faserb\xFCndel, kurze dunkle Poren, graubeige. Alles rechnet in Bildpunkten mit: Was feiner w\xE4re, wird blasser statt zu flimmern */
          float y = q.y + .010 * pn(vec3(q.x * 1.1, q.y * 5.0, kS)) + .0016 * pn(vec3(q.x * 9.0, q.y * 40.0, kS)), r = y / .0031, fr = max(fwidth(r), 1e-4), rf = fract(r), ringe = (smoothstep(0.0, .62, rf) * (1.0 - smoothstep(.86, 1.0, rf)) - .45) * (1.0 - smoothstep(.30, .75, fr));
          float buendel = pn(vec3(q.x * 2.4, y * 150.0, kS + 2.0)) - .5, breit_ = pn(vec3(q.x * .8, y * 46.0, kS + 5.0)) - .5, faser = (pn(vec3(q.x * 14.0, y * 620.0, kS + 9.0)) - .5) * (1.0 - smoothstep(.0006, .0018, fwidth(q.y)));
          vec3 h = mix(vec3(.45, .33, .21), vec3(.69, .55, .38), clamp(.52 + .30 * ringe + .44 * buendel + .36 * breit_ + .34 * faser, 0.0, 1.0));
          { vec2 z = vec2(q.x / .017, y / .0026), pf = max(fwidth(z), vec2(1e-4)); float sp = floor(z.y), v = ph(vec3(sp, 3.0, kS)), x = z.x + v * 7.0, k = floor(x), zz = ph(vec3(sp, k, kS + 1.0)), dy = abs(fract(z.y) - .25 - .5 * v), b = max(.13, pf.y * .55), por = smoothstep(b * 1.3, b * .5, dy) * min(1.0, .13 / b) * (.55 + .9 * clamp(breit_ + .5, 0.0, 1.0)) * smoothstep(0.0, .06, fract(x)) * (1.0 - smoothstep(.25 + .5 * zz, .35 + .6 * zz, fract(x))) * step(.55, zz); h *= 1.0 - vec3(.30, .33, .36) * por; }
          if (auf_) h *= (1.16 - .10 * t) * (1.0 - .62 * smoothstep(.55, 1.0, t) * smoothstep(.55, 1.0, t)) ;      /* hinten liegt der Schatten der Wand */
          else { float rund = smoothstep(0.0, .11, t), un = smoothstep(.86, 1.0, t); h *= mix(1.42, .70, rund) * (1.0 - .16 * t) * (1.0 - .55 * un); h += vec3(1.0, .93, .82) * .20 * exp(-qd((t - .035) / .035)); }
          gl_FragColor = vec4(h * uKante, uDa); return; }
        /* genau das Wei\xDF der echten Wand (licht.js, wandWeiss) */
        vec3 wa = wandWeiss(P, uTon, px); float kw = kante - auft, unten = smoothstep(.0, .5, kw); wa *= mix(1.0, mix(.84, 1.0, unten * .6 + .4 * smoothstep(0.0, .05, kw)), uKS);      /* dunkler zur Kante hin */
        vec2 q = vec2(p.x / ${a.toFixed(6)} + ${(345.584/2).toFixed(3)}, ${(64.975/2).toFixed(3)} - p.y / ${a.toFixed(6)});
        /* Der Name kommt Buchstabe f\xFCr Buchstabe, die Zeile darunter Wort f\xFCr Wort: Jeder sinkt ein kleines St\xFCck und sitzt */
        float bild = step(q.x, 70.0), nr = 0.0, oben = step(q.y, 44.0); if (bild < .5) { if (oben > .5) { for (int i = 1; i < 10; i++) nr += step(BU[i], q.x); } else nr = step(152.0, q.x) + step(256.0, q.x); }
        float zeit = bild > .5 ? 1.0 : oben > .5 ? (uWort * 11.6 - nr) / 1.6 : (uUnter * 3.9 - nr) / 1.4, kommt = smoothstep(0.0, .55, zeit), sinkt = 1.0 - smoothstep(0.0, 1.0, zeit), klick = exp(-qd((zeit - .95) / .22)) * step(uWort, .9999);
        vec2 qs = q + vec2(0.0, 5.0 * sinkt * sinkt); 
        #define BILD(z) texture2D(tL, vec2((z.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (z.y + 1.0) / ${(64.975+2).toFixed(3)}))
        vec2 uv = (qs + 1.0) / vec2(${(345.584+2).toFixed(3)}, ${(64.975+2).toFixed(3)}); float drin = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); vec3 m = BILD(qs).rgb * drin;
        /* kleiner Schatten, solange ein Buchstabe noch vor der Wand schwebt */
        if (bild < .5 && sinkt > .002 && kommt > .002) { vec2 qd = qs - vec2(0.0, 3.0 + 7.0 * sinkt); vec3 sd = texture2D(tL, vec2((qd.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (qd.y + 1.0) / ${(64.975+2).toFixed(3)}), 3.0).rgb; wa *= 1.0 - .34 * kommt * sinkt * (sd.b + sd.r) * drin; }
        /* Solange die vier Balken noch Eiche sind, liegen sie als Holz vor der Wand und werfen einen weichen Schatten; schwarz sind sie dann Teil der Wand */
        if (bild > .5 && uLichtB > .002) { vec2 qd = q + vec2(-1.0, -2.4); float sd = texture2D(tL, vec2((qd.x + 1.0) / ${(345.584+2).toFixed(3)}, 1.0 - (qd.y + 1.0) / ${(64.975+2).toFixed(3)}), 2.4).r; wa *= 1.0 - .26 * sd * uLichtB * (1.0 - uStufen); }
        float a = m.r * mix(kommt, uStufen, bild), g = m.g * uTritt, r = m.b * kommt; vec3 c = mix(wa, vec3(0.0), a); c = mix(c, cGrau, g); c = mix(c, cRot * (1.0 + .5 * klick * bild), r);
        /* Zum Schluss zieht einmal Sonnenlicht dar\xFCber: Vor dem Streif liegt die Wand einen Hauch im Schatten, dahinter bleibt sie hell. Nur die Wand: Die Farben des Logos bleiben immer genau, wie sie sind */
        float so = (p.x + p.y * .55) / ${(345.584*a).toFixed(4)} + .5, vorn = mix(-.75, 1.75, uSoL), hin = smoothstep(vorn + .05, vorn - .05, so), frei = 1.0 - max(a, max(g, r)); c *= mix(1.0, mix(.90, 1.0, hin), smoothstep(0.0, .15, uSoL) * frei);
        float streif = (exp(-qd((so - vorn + .16) / .075)) + .6 * exp(-qd((so - vorn + .36) / .05))); c += vec3(1.0, .90, .70) * streif * .10 * frei;
        /* Vier Stufen aus Eiche: Jeder der vier Balken ist erst eine Stufe von vorn (ge\xF6lte Eiche, Faser l\xE4ngs), dann wird er schwarz wie im Logo */
        float li = m.r * bild * uLichtB; if (li > .002) { float kb = q.y < 14.0 ? 3.0 : q.y < 31.0 ? 2.0 : q.y < 48.5 ? 1.0 : 0.0, y0 = kb < .5 ? 52.386 : kb < 1.5 ? 35.086 : kb < 2.5 ? 17.782 : .48;
          vec3 lf = eichenBalken(tHolz, vec2((q.x - .034 - kb * 16.668) * ${a.toFixed(6)}, (y0 + 9.552 - q.y) * ${a.toFixed(6)}), kb); c = mix(c, lf * (1.0 - a), li); }      /* Aus dem Holz wird ohne Umweg \xFCber Wei\xDF das Schwarz der Balken */
        gl_FragColor = vec4(min(c, vec3(6.0)), max(uDa, max(max(a, li), max(g, r)))); }`}));return w.name="Tafel",w.renderOrder=s,w.frustumCulled=!1,v.add(w),{tafel:v,wand:w,wert:u,s:a,U:x,uL:t,zL:n,balken:A=>{let[y,p,k,z]=Nm[A];return[t+(y+k/2-345.584/2)*a,n+(64.975/2-p-z/2)*a,k*a,z*a]}}}var wn=i=>(Math.round(i*1e5)/1e5).toFixed(5),Fv=`
  float qd(float a) { return a * a; }
  vec3 nz(vec3 a) { return a / max(length(a), 1e-5); }      /* wie normalize, aber nie durch Null */
  float ph(vec3 p) { p = fract(p * vec3(.1031, .1130, .1370)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float pn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(ph(i), ph(i + vec3(1., 0., 0.)), f.x), mix(ph(i + vec3(0., 1., 0.)), ph(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(ph(i + vec3(0., 0., 1.)), ph(i + vec3(1., 0., 1.)), f.x), mix(ph(i + vec3(0., 1., 1.)), ph(i + vec3(1.)), f.x), f.y), f.z); }
  /* weich begrenzter Streifen: 1 innen, 0 au\xDFen */
  float kasten(float d, float halb, float rand) { rand = max(rand, 1e-4); return 1.0 - smoothstep(halb - rand, halb + rand, abs(d)); }
  vec3 wandWeiss(vec3 P, vec3 ton, float px) { return ton * (.985 + .030 * (pn(P * 2.3) - .5) + .034 * (pn(P * 9.0) - .5) + .10 * (pn(P * 160.0) - .5) * (1.0 - smoothstep(.0025, .010, px))); }
`,Om=`uniform float uFotoDa; vec3 eichenBalken(sampler2D t, vec2 m, float k) { vec3 a = mix(vec3(.49, .33, .19), texture2D(t, vec2(m.x + k * .37 + .11, .31 + k * .13 + m.y * 4.0)).rgb, uFotoDa); a = pow(max(a, vec3(1e-4)), vec3(1.15, 1.28, 1.50)) * vec3(1.03, .98, .92); return a * (.84 + .22 * smoothstep(0.0, .06, m.y)); }
`,Hm=`
  uniform float uTag, uSpot, uFokus, uBlende, uSitzt, uFarbig, uWeiss, uLed;
  uniform vec3 uOrt, uTon; uniform vec3 uSp[7]; uniform vec3 uSpek[7]; uniform float uGlut[7]; uniform vec4 uStreif, uHeld, uHeldF;
  ${Fv}
  const vec3 FENSTER = vec3(.1150, .8523, .5103), OBERLICHT = vec3(.5741, .0957, .8132), TAGD = vec3(-.2999, .5499, .7798), LAMPE = vec3(-.4479, -.2488, .8581), KANTENLICHT = vec3(.4480, .7783, .4390);
  /* Der helle Raum, wie er sich spiegelt: d = Richtung, r = Rauheit (0 = blank). Unten der Boden, oben der Raum, ringsum ein heller Horizont,
     gegen\xFCber ein breites Fensterband mit Sprossen und \xFCber dem Werkst\xFCck ein Oberlicht. Beide sieht man nie selbst, nur ihren Glanz auf dem Holz */
  vec3 umgebung(vec3 d, float r) {
    float w = .05 + r * .85, kw = .03 + r * .7; vec3 c = mix(vec3(.46, .44, .41), vec3(.80, .81, .83), smoothstep(-w, w, d.z));
    c += vec3(.50, .49, .47) * smoothstep(-.02 - w * .5, .10 + w * .2, d.z) * (1.0 - smoothstep(.30, .52 + w, d.z)) / (1.0 + 2.0 * r);
    vec3 t1 = nz(cross(vec3(0.0, 0.0, 1.0), FENSTER)), t2 = cross(FENSTER, t1); float vorn = dot(d, FENSTER); vec2 q = vec2(dot(d, t1), dot(d, t2)) / max(vorn, .05);
    float fe = kasten(q.x, 1.05, kw) * kasten(q.y - .04, .30, kw) * smoothstep(0.0, .25, vorn);
    float spr = max(kasten((fract(q.x / .35 + .5) - .5) * .35, .010, .005), kasten(q.y - .04, .008, .004)); fe *= 1.0 - .8 * spr * (1.0 - smoothstep(0.0, .22, r));
    c += vec3(1.0, .97, .92) * fe * 5.2 / (1.0 + 14.0 * r * r);
    vec3 o1 = nz(cross(vec3(0.0, 1.0, 0.0), OBERLICHT)), o2 = cross(OBERLICHT, o1); float ov = dot(d, OBERLICHT); vec2 oq = vec2(dot(d, o1), dot(d, o2)) / max(ov, .05);
    c += vec3(1.0, .985, .96) * kasten(oq.x, .34, kw + .04) * kasten(oq.y + .10, .17, kw + .04) * smoothstep(0.0, .25, ov) * 4.6 / (1.0 + 10.0 * r * r);
    return c; }
  /* Im Dunkeln: eine warme Leuchte von vorn oben und ein k\xFChles Streiflicht von hinten, das die Kanten zeichnet */
  vec3 lampe(vec3 d, float r) { float w = .012 + r * r * .7; return (vec3(1.0, .80, .58) * 2.6 * exp(-max(1.0 - dot(d, LAMPE), 0.0) / w) + vec3(.72, .84, 1.0) * 3.4 * exp(-max(1.0 - dot(d, KANTENLICHT), 0.0) / (w * .8))) / (1.0 + 9.0 * r * r); }
  vec3 taglicht(vec3 N) { float k = clamp((dot(N, TAGD) + .30) / 1.30, 0.0, 1.0); return mix(vec3(.46, .44, .41), vec3(.80, .81, .83), N.z * .5 + .5) * .80 + vec3(1.0, .95, .87) * .46 * k * k; }
  vec3 spotlicht(vec3 P, vec3 N) { float k = clamp((dot(N, LAMPE) + .25) / 1.25, 0.0, 1.0); vec2 d = (P.xy - vec2(uStreif.x, -(uStreif.z + uStreif.w) * .5)) / vec2(.60, 1.05);
    return (vec3(1.0, .80, .58) * 1.5 * k + vec3(.72, .84, 1.0) * .30 * max(dot(N, KANTENLICHT), 0.0)) * exp(-dot(d, d)); }
  vec3 lichtDiff(vec3 P, vec3 N) { return taglicht(N) * uTag + spotlicht(P, N) * uSpot * (1.0 - uTag); }
  vec3 lichtSpiegel(vec3 R, float r) { return umgebung(R, r) * uTag + lampe(R, r) * uSpot * (1.0 - uTag); }
  /* Wie viel eine raue Fl\xE4che im flachen Blick spiegelt (N\xE4herung von Karis): x = Anteil am Grundglanz, y = Zugabe */
  vec2 glanzAnteil(float r, float ndv) { vec4 c0 = vec4(-1.0, -.0275, -.572, .022), c1 = vec4(1.0, .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * ndv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
  /* Unsch\xE4rfe in Bildpunkten: scharf liegt, was uFokus weit weg ist */
  float unschaerfe(float weit) { return uBlende * abs(weit - uFokus) / max(weit, .05); }
`;function Dv(i,e,t){let n=fe=>({value:fe}),r=(fe,We,qe)=>new re(fe,We,qe),s=i.U.uSp.value,a=fe=>{let We=s[fe];return We.isVector3?[We.x,We.y,We.z]:We.isColor?[We.r,We.g,We.b]:We},o={tag:n(0),spot:n(0),fokus:n(1),blende:n(0),sitzt:n(0),farbig:n(0),weiss:n(0),led:n(1),ort:n(e.position),ton:n(qf("#FCFBF9")),glut:n([0,0,0,0,0,0,0]),streif:n(new Bn(0,.049,1.6,2.6)),held:n(new Bn(0,2.1,0,0)),heldF:n(new Bn(.5,.147,0,0)),spek:n([0,1,2,3,4,5,6].map(fe=>{let We=a(fe),qe=Math.max(We[0],We[1],We[2],.001);return r(We[0]/qe,We[1]/qe,We[2]/qe)})),glasBis:n(-99),handBis:n(-99),ankerBis:n(1e3),raumDa:n(0),vonU:n(-1.2)},c={uTag:o.tag,uSpot:o.spot,uFokus:o.fokus,uBlende:o.blende,uSitzt:o.sitzt,uFarbig:o.farbig,uWeiss:o.weiss,uLed:o.led,uOrt:o.ort,uTon:o.ton,uSp:i.U.uSp,uSpek:o.spek,uGlut:o.glut,uStreif:o.streif,uHeld:o.held,uHeldF:o.heldF},d="uniform vec3 uOrt; varying vec3 vP; varying vec3 vW; varying vec3 vN; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * q; }",u=(fe,We,qe={},qt={})=>new an({name:fe,transparent:!0,uniforms:{...c,...qe},vertexShader:qt.vs||d,fragmentShader:Hm+We,...qt.material||{}}),v=(fe,We,qe,qt)=>{let mt=new An(We,qe);return mt.name=fe,mt.renderOrder=qt,mt.frustumCulled=!1,e.add(mt),mt},x=si.t,_=si.d,w=fe=>-.08+Lr+(fe-Nn)*Xu,A=new yi(90,90);A.translate(0,-8,-.08);let y=v("Boden",A,u("Boden",`
    uniform float uVonU; varying vec3 vP; varying vec3 vW;
    void main() { vec3 P = vP; float weit = length(cameraPosition - vW), px = max(fwidth(P.x), fwidth(P.y)), co = unschaerfe(weit), u = -P.y;
      float a = (1.0 - smoothstep(6.0, 14.0, weit) * uTag) * mix(smoothstep(uVonU, uVonU + 1.0, u), 1.0, uTag); if (a < .004) discard;
      float wolke = pn(vec3(P.xy * 1.3, 2.0)) * .6 + pn(vec3(P.xy * 5.0, 7.0)) * .4, korn = (pn(vec3(P.xy * 700.0, 1.0)) - .5) * (1.0 - smoothstep(.0006, .0035, px * (1.0 + co)));
      vec3 alb = mix(vec3(.085, .078, .070), vec3(.76, .745, .715), uTag) * (.95 + .07 * (wolke - .5) + .09 * korn);
      float sch = 1.0;
      { vec2 d = P.xy - vec2(uHeld.x, -uHeld.y); float c = cos(uHeld.z), s = sin(uHeld.z); d = vec2(c * d.x + s * d.y, -s * d.x + c * d.y); float hz = max(uHeld.w, 0.0), rd = .012 + hz * .55;
        sch *= 1.0 - uHeldF.z * .72 / (1.0 + 7.0 * hz) * kasten(d.x, uHeldF.x + hz * .04, rd) * kasten(d.y, uHeldF.y + hz * .04, rd);
        { vec2 e = P.xy - vec2(uHeld.x, -uHeld.y) - vec2(.385, -.705) * (hz + .045); e = vec2(c * e.x + s * e.y, -s * e.x + c * e.y); float re = .030 + hz * .45; sch *= 1.0 - uHeldF.z * uTag * .34 / (1.0 + 3.0 * hz) * kasten(e.x, uHeldF.x, re) * kasten(e.y, uHeldF.y, re); }
        sch *= 1.0 - uHeldF.z * .55 * (1.0 - smoothstep(0.0, .012, hz)) * kasten(d.x, uHeldF.x + .002, .005) * kasten(d.y, uHeldF.y + .002, .005); }
      for (int j = 0; j < ${mr}; j++) { float da = clamp(uSitzt - float(j), 0.0, 1.0); if (da <= 0.0) break; float hz = float(j) * ${wn(Lr)} + ${wn(Lr-_)}, rd = .05 + hz * .28;
        sch *= 1.0 - da * .50 / (1.0 + 2.4 * hz) * kasten(P.x - ${wn(Pi-.5)} + hz * .10, .5, rd) * kasten(u - (${wn(Nn+x/2)} + float(j) * ${wn(Is)}) - hz * .05, ${wn(x/2)}, rd); }
      sch *= 1.0 - .16 * uTag * exp(-max(${wn(Pi)} - P.x, 0.0) / .30) * smoothstep(${wn(Nn-2.8)}, ${wn(Nn-.4)}, u);                    /* Kehle an der Wand */
      sch *= 1.0 - .20 * uTag * kasten(P.x - ${wn(Pi-.5)}, .5, .5) * smoothstep(${wn(_r-.3)}, ${wn(_r+1.2)}, u);            /* unter der Decke */
      vec3 c = alb * lichtDiff(P, vec3(0.0, 0.0, 1.0)) * sch;
      { float laengs = kasten(u - (uStreif.z + uStreif.w) * .5, (uStreif.w - uStreif.z) * .5, .10);
        for (int i = 0; i < 7; i++) { float dx = abs(P.x - (uStreif.x + (float(i) - 3.0) * uStreif.y)); c += uSp[i] * uGlut[i] * uHeldF.w * laengs * (.07 * exp(-dx / .03) + .016 * exp(-dx / .15)) * (1.0 - uTag); } }
      vec3 Vv = nz(cameraPosition - vW); vec2 ab = glanzAnteil(.5, max(Vv.z, 0.0)); c += lichtSpiegel(reflect(-Vv, vec3(0.0, 0.0, 1.0)), .5) * (.04 * ab.x + ab.y) * sch * mix(.35, 1.0, uTag);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{uVonU:o.vonU}),40),p=Nn-3.2,k=Nn+13,z=-.08+13,P=new $n;P.setAttribute("position",new Wt(new Float32Array([Pi,-p,z,Pi,-k,z,Pi,-p,-.08,Pi,-k,-.08]),3)),P.setAttribute("normal",new Wt(new Float32Array([-1,0,0,-1,0,0,-1,0,0,-1,0,0]),3)),P.setIndex([0,2,1,2,3,1]);let J=v("Wand",P,u("Wand",`
    uniform float uRaumDa, uHandBis; varying vec3 vP; varying vec3 vW;
    void main() { vec3 P = vP; float u = -P.y, z = P.z, px = max(fwidth(P.y), fwidth(P.z));
      float a = smoothstep(${wn(p)}, ${wn(p+3)}, u) * (1.0 - smoothstep(${wn(k-4)}, ${wn(k)}, u)) * (1.0 - smoothstep(${wn(z-2.5)}, ${wn(z)}, z)) * uRaumDa * smoothstep(0.0, .6, uTag); if (a < .004) discard;
      vec3 c = wandWeiss(P, uTon, px), led = vec3(0.0); float sch = 1.0;
      for (int j = 0; j < ${mr}; j++) { float da = clamp(uSitzt - float(j), 0.0, 1.0); if (da <= 0.0) break;
        float uc = ${wn(Nn+x/2)} + float(j) * ${wn(Is)}, zu = ${wn(-.08+Lr-_)} + float(j) * ${wn(Lr)}, unter = zu - z, tief = max(unter, 0.0);
        sch *= 1.0 - da * .30 * kasten(u - uc + tief * .16, ${wn(x/2+.012)}, .016 + tief * .24) * smoothstep(-.010, .002, unter) * exp(-tief / .20);
        sch *= 1.0 - da * .10 * kasten(u - uc, ${wn(x/2+.004)}, .006) * kasten(unter + ${wn(_/2)}, ${wn(_/2+.004)}, .006);                    /* feine Fuge rund um die Stufe */
        float lin = kasten(u - uc, ${wn(x/2-.014)}, .006) * exp(-qd((unter - .005) / .004)), hof = kasten(u - uc, ${wn(x/2+.02)}, .07) * smoothstep(-.004, .004, unter) * exp(-tief / .075);
        float bunt = j < 7 ? clamp(float(j) + 1.0 - uFarbig, 0.0, 1.0) : 0.0; vec3 fa = mix(vec3(1.0, .80, .52), uSpek[j < 7 ? j : 6] * 1.1, bunt);
        led += fa * da * (lin * mix(1.5, 2.2, bunt) + hof * mix(.20, .42, bunt)); }
      { float unter = ${wn(-.08+Mo-.24)} - z; sch *= 1.0 - .22 * smoothstep(${wn(_r-.05)}, ${wn(_r+.25)}, u) * smoothstep(-.01, .0, unter) * exp(-max(unter, 0.0) / .7); }      /* unter der Decke */
      { float zh = ${wn(-.08+Lr+Wf-.0225-Nn*Xu)} + u * ${wn(Xu)}, unter = zh - .048 - z;      /* Schatten des Handlaufs */
        sch *= 1.0 - .30 * exp(-qd(unter / .030)) * smoothstep(${wn(Nn-.16)}, ${wn(Nn-.08)}, u) * (1.0 - smoothstep(${wn(Wr(mr)+.26)}, ${wn(Wr(mr)+.34)}, u)) * (1.0 - smoothstep(uHandBis - .2, uHandBis + .05, u)); }
      float kehle = 1.0 - .13 * exp(-(z - ${wn(-.08)}) / .22), lauf = mix(.905, 1.0, smoothstep(${wn(-.08)}, ${wn(-.08+3.3)}, z));
      vec3 lit = c * sch * kehle * lauf * uTag + led * uLed * uTag;
      lit = mix(lit, c, uWeiss * smoothstep(2.9, 3.4, z));
      gl_FragColor = vec4(clamp(lit, 0.0, 20.0), a); }`,{uRaumDa:o.raumDa,uHandBis:o.handBis}),41),X=(fe,We,qe,qt,mt,B=20)=>{let C=new lc(fe,fe,We,B,1);return C.rotateZ(Math.PI/2),C.translate(qe,-qt,mt),C},Q=.4,ne=.014,D=[.085,x-.085],F=[];for(let fe=1;fe<=mr;fe++)D.forEach(We=>F.push(X(ne,Q,Pi-Q/2,Wr(fe)+We,fl(fe)-_/2)));let K=(fe,We="")=>`uniform float uRaumDa; ${We} varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float a = uRaumDa * uTag * ${fe}; if (a < .004) discard; vec3 N = nz(vN), Vv = nz(cameraPosition - vW), R = reflect(-Vv, N); float ndv = max(dot(N, Vv), 0.0), fr = pow(1.0 - ndv, 5.0);
      float strich = .92 + .16 * (pn(vec3(vP.x * 6.0, vP.y * 900.0, vP.z * 900.0)) - .5);
      vec3 c = lichtSpiegel(R, .34) * mix(vec3(.60, .61, .63), vec3(1.0), fr) * strich + lichtDiff(vP, N) * vec3(.10, .10, .105);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,xe=v("Anker",ul(F),u("Stahl",K("(1.0 - smoothstep(uAnkerBis - .15, uAnkerBis + .15, -vP.y))","uniform float uAnkerBis;"),{uRaumDa:o.raumDa,uAnkerBis:o.ankerBis}),42),ue=[];for(let fe=1;fe<=mr;fe++)ue.push(X(.026,.052,Sc-.021,Wr(fe)+x/2,fl(fe)-_/2,28));for(let fe=Wr(mr)+.55;fe<_r+7;fe+=.6)ue.push(X(.026,.052,Sc-.021,fe,-.08+Mo-.1,28));let be=v("Halter",ul(ue),u("Stahl",K("(1.0 - smoothstep(uGlasBis - .25, uGlasBis + .05, -vP.y)) * (1.0 - smoothstep("+wn(_r+5)+", "+wn(_r+7)+", -vP.y))","uniform float uGlasBis;"),{uRaumDa:o.raumDa,uGlasBis:o.glasBis}),44),W=Pi-.075,ye=Nn-.12,Oe=Wr(mr)+.3,Se=fe=>w(fe)+Wf-.0225,et=(fe,We,qe,qt,mt,B=14)=>{let C=new lc(fe,fe,We,B,1);return C.rotateX(Math.PI/2),C.translate(qe,-qt,mt),C},ft=[];for(let fe=ye+.22;fe<Oe;fe+=.92){let We=Se(fe)-.0225,qe=We-.04;ft.push(X(.024,.006,Pi-.003,fe,qe,20),X(.007,.082,Pi-.041,fe,qe,14),et(.007,.052,W,fe,qe-.007+.026,14))}let Ge=v("Handlaufhalter",ul(ft),u("Stahl",K("(1.0 - smoothstep(uHandBis - .2, uHandBis + .05, -vP.y))","uniform float uHandBis;"),{uRaumDa:o.raumDa,uHandBis:o.handBis}),42),Jt=new Vs(.045,Oe-ye,.045,1,1,1);{let fe=Jt.attributes.position;for(let We=0;We<fe.count;We++){let qe=(ye+Oe)/2-fe.getY(We);fe.setXYZ(We,W+fe.getX(We),-qe,Se(qe)+fe.getZ(We))}fe.needsUpdate=!0}let nn=v("Handlauf",Jt,u("Handlauf",`
    uniform sampler2D tFarbe; uniform float uFotoDa, uRaumDa, uHandBis; varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float u = -vP.y, a = uRaumDa * uTag * (1.0 - smoothstep(uHandBis - .2, uHandBis + .05, u)); if (a < .004) discard;
      vec3 N = nz(vN), Vv = nz(cameraPosition - vW); float ndv = max(dot(N, Vv), 0.0), quer = abs(N.z) > .5 ? vP.x : vP.z - u * ${wn(Xu)};
      vec3 A = mix(vec3(.49, .33, .19), texture2D(tFarbe, vec2(u * .5 + .37, quer * 4.0 + .21)).rgb, uFotoDa); A = pow(A, vec3(1.15, 1.28, 1.50)) * vec3(1.03, .98, .92);
      vec2 ab = glanzAnteil(.38, ndv); vec3 c = A * lichtDiff(vP, N) * (.90 + .10 * N.z) + lichtSpiegel(reflect(-Vv, N), .38) * (.04 * ab.x + ab.y);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{tFarbe:t.farbe,uFotoDa:t.da,uRaumDa:o.raumDa,uHandBis:o.handBis}),42),Ce=_r+9,Xe=new Vs(si.l+.02,Ce-_r,.24);Xe.translate(Pi-(si.l+.02)/2,-(_r+Ce)/2,-.08+Mo-.12);let pt=v("Decke",Xe,u("Decke",`
    uniform float uRaumDa; varying vec3 vP; varying vec3 vW; varying vec3 vN;
    void main() { float u = -vP.y, a = uRaumDa * uTag * (1.0 - smoothstep(${wn(_r+5.5)}, ${wn(Ce)}, u)); if (a < .004) discard; vec3 N = nz(vN); float px = max(fwidth(vP.y), max(fwidth(vP.x), fwidth(vP.z)));
      vec3 c = wandWeiss(vP, N.z > .5 ? vec3(.74, .725, .70) : vec3(.93, .925, .915), px) * taglicht(N) * (N.z < -.5 ? .80 : N.x < -.5 ? .97 : 1.0);
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`,{uRaumDa:o.raumDa}),42),tt=Sc-.034,en=[],Ft=(fe,We,qe,qt,mt,B)=>{let C=new $n,oe=We-fe,Te=mt-qe;C.setAttribute("position",new Wt(new Float32Array([tt,-fe,qe,tt,-We,qt,tt,-fe,mt,tt,-We,B]),3)),C.setAttribute("aQ",new Wt(new Float32Array([0,0,oe,0,0,Te,oe,Te]),2)),C.setAttribute("aG",new Wt(new Float32Array([oe,Te,oe,Te,oe,Te,oe,Te]),2)),C.setIndex([0,1,2,2,1,3]),en.push(C)},un=Nn-.03,bn=Wr(8)+.135,Le=Wr(mr)-.008;Ft(un,bn-.0075,w(un)+Zu,w(bn)+Zu,w(un)+hl,w(bn)+hl),Ft(bn+.0075,Le,w(bn)+Zu,w(Le)+Zu,w(bn)+hl,w(Le)+hl);for(let fe=0;fe<3;fe++){let We=Le+.015+fe*2.4,qe=-.08+Mo-.21,qt=-.08+Mo+hl;Ft(We,We+2.385,qe,qe,qt,qt)}let rt=v("Glas",ul(en),u("Glas",`
    uniform float uRaumDa, uGlasBis; varying vec3 vP; varying vec3 vW; varying vec2 vQ; varying vec2 vG;
    void main() { float u = -vP.y, a0 = uRaumDa * uTag * (1.0 - smoothstep(uGlasBis - .35, uGlasBis + .05, u)) * (1.0 - smoothstep(${wn(_r+5)}, ${wn(_r+7.2)}, u)); if (a0 < .004) discard;
      vec3 Vv = nz(cameraPosition - vW), N = vec3(Vv.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0); float ndv = abs(Vv.x), fr = .04 + .96 * pow(1.0 - ndv, 5.0);
      if (vP.z < ${wn(-.08+.03)}) discard;      /* Die erste Scheibe endet waagerecht \xFCber dem Boden */
      float rand = min(min(min(vQ.x, vG.x - vQ.x), min(vQ.y, vG.y - vQ.y) * .83), vP.z - ${wn(-.08+.03)}), kante = 1.0 - smoothstep(.002, .011, rand);
      vec3 c = umgebung(reflect(-Vv, N), .03) * fr * .8 + vec3(.50, .74, .66) * kante * .75 + vec3(.80, .90, .87) * .05;
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), clamp(fr * .9 + .07 + kante * .55, 0.0, 1.0) * a0); }`,{uRaumDa:o.raumDa,uGlasBis:o.glasBis},{vs:"uniform vec3 uOrt; attribute vec2 aQ; attribute vec2 aG; varying vec3 vP; varying vec3 vW; varying vec2 vQ; varying vec2 vG; void main() { vec4 q = modelMatrix * vec4(position, 1.0); vW = q.xyz; vP = q.xyz - uOrt; vQ = aQ; vG = aG; gl_Position = projectionMatrix * viewMatrix * q; }",material:{side:Mi,depthWrite:!1}}),46),O=[y,J,xe,be,Ge,nn,pt,rt],Ot=[J,xe,be,Ge,nn,pt,rt];return{wert:o,uni:c,linie:w,ANKER_L:Q,fuerTafel:()=>({uni:{uTon:o.ton,uSp:i.U.uSp,tHolz:t.farbe,uFotoDa:t.da},glsl:`uniform vec3 uTon; uniform vec3 uSp[7]; uniform sampler2D tHolz;
`+Fv+Om}),zeig(fe,We){y.visible=fe,Ot.forEach(qe=>{qe.visible=We})}}}var wc=i=>(Math.round(i*1e5)/1e5).toFixed(5);function zv(i){let e={value:0},t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy?i.renderer.capabilities.getMaxAnisotropy():1),n=0,r=d=>{let u=new Vi;return u.wrapS=ec,u.wrapT=tc,u.anisotropy=t,u.generateMipmaps=!0,u.minFilter=As,u.magFilter=Bi,d&&(u.colorSpace=Ei),u},s=r(!0),a=r(!1),o=(d,u)=>{let v=new Image;v.onload=()=>{d.image=v,d.needsUpdate=!0,++n===2&&(e.value=1)},v.src=u},c=document.createElement("script");return c.src="bilder/eiche-fotos.js",c.async=!0,c.onload=()=>{let d=window.__miEiche;d&&(o(s,d.farbe),o(a,d.relief))},document.head.appendChild(c),{farbe:{value:s},relief:{value:a},da:e}}function Uv(){let{l:i,d:e,lb:t,lam:n}=si,r=[];for(let o=0;o<n;o++){let c=new Vs(i,t,e);c.translate(0,(o-(n-1)/2)*t,-e/2),c.setAttribute("aLam",new Wt(new Float32Array(c.attributes.position.count).fill(o),1)),r.push(c)}let s=ul(r),a=s.attributes.position;for(let o=0;o<a.count;o++)a.setY(o,(Math.round(a.getY(o)/t+n/2)-n/2)*t);return s}function Bv(i){let r=i.renderer,s=()=>new Fi(768,256,{type:Xi,depthBuffer:!1,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),a=s(),o=s(),c={value:a.texture},d=Array.from({length:10},()=>new Bn(99,99,1,1)),u=new an({name:"\xD6lmaske",depthTest:!1,depthWrite:!1,uniforms:{tAlt:{value:null},uSt:{value:d},uTrocknet:{value:0},uLeer:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tAlt; uniform vec4 uSt[10]; uniform float uTrocknet, uLeer; varying vec2 v;
      float h_(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      float n_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1.0, 0.0)), f.x), mix(h_(i + vec2(0.0, 1.0)), h_(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main() { vec2 alt = clamp(texture2D(tAlt, v).rg, 0.0, 1.0) * (1.0 - uLeer), P = vec2((v.x - .5) * ${wc(si.l)}, (v.y - .5) * ${wc(si.t)}); float neu = 0.0;
        for (int i = 0; i < 10; i++) { vec2 d = (P - uSt[i].xy) / max(uSt[i].zw, vec2(1e-3)); neu = max(neu, exp(-dot(d, d))); }
        /* ein Lappen, keine Spr\xFChdose: Der Rand des Strichs franst entlang der Faser aus */
        float fas = .72 + .56 * n_(vec2(P.x * 7.0, P.y * 230.0)); neu = smoothstep(.10, .46, neu * fas) * (1.0 - uLeer);
        gl_FragColor = vec4(max(alt.r, neu), max(alt.g - uTrocknet, neu), 0.0, 1.0); }`}),v=new Fa,x=new Ko,_=new An(new yi(2,2),u);_.frustumCulled=!1,v.add(_);let w=!0,A=0,y=(p,k)=>{let z=r.getRenderTarget();u.uniforms.tAlt.value=a.texture,u.uniforms.uTrocknet.value=p,u.uniforms.uLeer.value=k?1:0,r.setRenderTarget(o),r.render(v,x),r.setRenderTarget(z);let P=a;a=o,o=P,c.value=a.texture};return y(0,!0),y(0,!0),{tex:c,N:10,B:768,H:256,male(p,k){let z=Math.min(10,p.length);if(!(!z&&A<=0)){for(let P=0;P<10;P++)P<z?d[P].set(p[P][0],p[P][1],p[P][2],p[P][3]):d[P].set(99,99,1,1);z?(A=2.6,w=!1):A-=k,y(Math.min(.2,k/1.25),!1)}},leere(){w||(w=!0,A=0,y(0,!0),y(0,!0))},get leer(){return w}}}function Nv(i,e,t,n){let{l:r,t:s,d:a,lb:o}=si,c=`attribute float aLam; uniform vec3 uOrt; uniform float uFuge; varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC; varying float vLam;
    void main() { vec3 p = position; p.y += (aLam - 3.0) * uFuge; vL = position; vNl = normal; vLam = aLam; mat3 m = mat3(modelMatrix); vT = m[0]; vB = m[1]; vC = m[2];
      vec4 q = modelMatrix * vec4(p, 1.0); vW = q.xyz; vP = q.xyz - uOrt; gl_Position = projectionMatrix * viewMatrix * q; }`,d=Hm+`
    uniform sampler2D tFarbe, tRelief, tMaske; uniform float uFotoDa, uSaat, uFuge, uDa, uVerleimt, uTreppe, uAmBoden, uMaskeAn, uZeit; uniform vec4 uSchliff, uOel, uGlutTon; uniform vec3 uOelPot, uOelTon;
    varying vec3 vP; varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vT; varying vec3 vB; varying vec3 vC; varying float vLam;
    const float L = ${wc(r)}, T = ${wc(s)}, D = ${wc(a)}, LB = ${wc(o)};
    /* Poren der Eiche: kurze, dunkle Rillen l\xE4ngs der Faser, dicht in den Streifen aus Fr\xFChholz. p = (l\xE4ngs, quer) in Metern. Zur\xFCck: (Pore, Gef\xE4lle quer) */
    vec2 poren(vec2 p, float saat, float dichte, float px) { vec2 g = vec2(p.x / .0052, p.y / .00046); float zeile = floor(g.y); g.x += ph(vec3(zeile, saat, 3.0)) * 9.0;
      vec2 i = vec2(floor(g.x), zeile), fr = fract(g) - .5; float z = ph(vec3(i, saat + 1.0)), lang = .22 + .26 * ph(vec3(i.yx, saat + 5.0));
      float m = step(1.0 - dichte, z) * (1.0 - smoothstep(lang - .10, lang, abs(fr.x))) * (1.0 - smoothstep(.16, .46, abs(fr.y))) * (1.0 - smoothstep(.00012, .00050, px));
      return vec2(m, m * clamp(fr.y * 4.0, -1.0, 1.0)); }
    vec3 rund(vec3 n, vec3 zu, float e, float r) { float t = clamp(1.0 - e / max(r, 1e-5), 0.0, 1.0); return nz(n + zu * t * t * .95); }
    void main() { if (uDa < .004) discard;
      float lam = floor(vLam + .5); int li = int(clamp(lam, 0.0, 6.0)); vec3 nl = vNl; float aL = vL.x, bl = vL.y - (lam - 3.0) * LB;
      float weit = length(cameraPosition - vW), co = unschaerfe(weit), gr = 1.0 + co;
      float z1 = ph(vec3(lam, uSaat, 1.7)), z2 = ph(vec3(lam, uSaat, 5.3)), z3 = ph(vec3(lam, uSaat, 9.1)), dreh = z3 < .5 ? 1.0 : -1.0;
      bool stirn = abs(nl.x) > .5, flanke = abs(nl.y) > .5, oben = nl.z > .5, unten = nl.z < -.5, aussen = flanke && ((nl.y > 0.0 && lam > 5.5) || (nl.y < 0.0 && lam < .5));
      if (flanke && !aussen && uVerleimt > .5) discard;      /* Verleimt gibt es zwischen den Lamellen keine Fl\xE4che mehr: Sonst blitzt sie an der Fuge als helle Punkte durch */
      /* ----- Zustand an dieser Stelle ----- */
      float dS = (aL - uSchliff.x) * uSchliff.y, schliff = max(uSchliff.w, 1.0 - smoothstep(-.010, .010, dS)), roh = 1.0 - schliff;
      vec2 mk = texture2D(tMaske, vec2(clamp(aL / L + .5, .004, .996), clamp(vL.y / T + .5, .02, .98))).rg * uMaskeAn;
      float dO = (aL - uOel.x) * uOel.y, kO = 1.0 - smoothstep(-.014, .014, dO), oel = max(uOel.w, max(mk.r, kO)), nass = max(mk.g, kO * (1.0 - smoothstep(0.0, .30, -dO))) * (1.0 - uOel.w);
      /* ----- Holz ----- */
      vec3 A; float rel = 1.0, hirn = 0.0, quer = bl; vec2 gN = vec2(0.0);
      float sw = (stirn ? (vL.z * .8 + bl) : (aL + bl * .22)) / .0026 + 1.6 * pn(vec3(aL * 14.0, bl * 40.0, lam + uSaat)), swDa = roh * (1.0 - smoothstep(.25, .8, fwidth(sw) * gr)) * (.55 + .9 * pn(vec3(aL * 60.0, bl * 9.0, lam + 2.0))), saege = sin(sw * 6.2832) * swDa;
      if (!stirn) {
        quer = oben ? bl : flanke ? sign(nl.y) * (LB * .5 - vL.z) : -bl + (z1 < .5 ? -1.0 : 1.0) * (LB + 2.0 * D);
        vec2 uv = vec2(aL * dreh + z1 * 7.0 + uSaat * .37, .30 + (z2 - .5) * .36 + quer * dreh * 4.0), dx = dFdx(uv) * gr, dy = dFdy(uv) * gr;
        vec3 foto = textureGrad(tFarbe, uv, dx, dy).rgb; float r0 = textureGrad(tRelief, uv, dx, dy).r, rx = textureGrad(tRelief, uv + vec2(.0008, 0.0), dx, dy).r, ry = textureGrad(tRelief, uv + vec2(0.0, .0015), dx, dy).r;
        vec3 weichF = textureGrad(tFarbe, uv, dx * 6.0, dy * 6.0).rgb; foto = max(foto + (foto - weichF) * .65 / gr * (1.0 - smoothstep(.0005, .0022, fwidth(quer))), vec3(.02));      /* die Zeichnung etwas sch\xE4rfer als im Foto */
        A = mix(vec3(.49, .33, .19), foto, uFotoDa); rel = mix(1.0, r0, uFotoDa); gN = vec2(r0 - rx, r0 - ry) * uFotoDa;
        float pxq = fwidth(quer) * gr, fein = pn(vec3(aL * 55.0 * dreh + z1 * 9.0, quer * 2600.0, lam + uSaat)) - .5 + .6 * (pn(vec3(aL * 21.0 * dreh, quer * 900.0, lam + uSaat + 3.0)) - .5); A *= 1.0 + .11 * fein * (1.0 - smoothstep(.00010, .00045, pxq));
        vec2 po = poren(vec2(aL * dreh + z1 * 7.0, quer), lam + uSaat, clamp(.20 + 2.4 * (.33 - dot(foto, vec3(.30, .52, .18))), .05, .62), pxq);
        A *= 1.0 - po.x * mix(mix(.12, .30, schliff), .44, oel); rel = min(rel, 1.0 - .75 * po.x); gN.y += po.y * .22;
      } else {
        vec2 q = vec2(bl, vL.z + D * .5), mark = vec2((z1 - .5) * .10, (z2 < .5 ? -1.0 : 1.0) * (.055 + .12 * z3)), d = q - mark;
        float r = length(d) + .0016 * (pn(vec3(q * 70.0, lam + uSaat)) - .5) + .0006 * (pn(vec3(q * 260.0, lam)) - .5), rr = r / .0030 + z1 * 3.0, fr = fwidth(rr) * gr, rf = fract(rr), pxq = fwidth(q.x) * gr;
        float spaet = smoothstep(.55, .88, rf) * (1.0 - smoothstep(.94, 1.0, rf)) * (1.0 - smoothstep(.35, .9, fr));
        float strahl = smoothstep(.72, .95, pn(vec3(atan(d.y, d.x) * 150.0, r * 25.0, lam + 3.0))) * (1.0 - smoothstep(.0002, .0010, pxq));
        float por = smoothstep(.62, .9, pn(vec3(q * 2400.0, lam))) * (1.0 - smoothstep(0.0, .35, rf)) * (1.0 - smoothstep(.00012, .0005, pxq));
        float frueh = 1.0 - smoothstep(.0, .34, rf);
        A = vec3(.47, .325, .185) * (1.0 - .20 * spaet - .12 * frueh * (1.0 - smoothstep(.35, .9, fr)) + .18 * strahl - .34 * por) * (.94 + .12 * pn(vec3(q * 34.0, lam + 7.0))); rel = 1.0 - .8 * por; hirn = 1.0;
      }
      A *= (1.0 + (z1 - .5) * .16) * vec3(1.0 + (z2 - .5) * .05, 1.0, 1.0 - (z2 - .5) * .08);                       /* jede Lamelle ein wenig anders im Ton */
      float innen = bl > 0.0 ? step(lam, 5.5) : step(.5, lam), fb = max(fwidth(bl) * 1.3, .00022);
      float fuge = (flanke ? 0.0 : (1.0 - smoothstep(0.0, fb, LB * .5 - abs(bl))) * innen * uVerleimt * min(1.0, .0005 / fb));    /* Leimfuge: haarfein */
      vec3 Aroh = mix(A, vec3(dot(A, vec3(.30, .52, .18))), .30) * .84 + vec3(.120, .104, .078);
      Aroh *= 1.0 + .085 * saege + .07 * (pn(vec3(aL * 900.0, bl * 900.0, vL.z * 900.0)) - .5) * (1.0 - smoothstep(.0004, .0016, fwidth(aL) * gr));
      vec3 Aoel = pow(max(A, vec3(1e-4)), uOelPot) * uOelTon * (1.0 - .16 * nass), alb = mix(mix(Aroh, A, schliff), Aoel, oel) * (1.0 - .42 * fuge);
      float rau = mix(mix(.90, .50, schliff), mix(.36, .10, nass), oel); rau = mix(rau, min(rau + .22, .95), hirn);
      /* ----- Normale: Poren, S\xE4gespur, gerundete Au\xDFenkanten ----- */
      vec3 n = nl, tB = oben ? vec3(0.0, 1.0, 0.0) : flanke ? vec3(0.0, 0.0, -sign(nl.y)) : vec3(0.0, -1.0, 0.0); float relS = mix(.55, 1.0, schliff) / (1.0 + .5 * co) * (1.0 - .75 * nass);      /* nasses \xD6l steht glatt \xFCber den Poren */
      if (!stirn) n = nz(n + (vec3(gN.x, 0.0, 0.0) + tB * gN.y) * dreh * 2.4 * relS + vec3(cos(sw * 6.2832) * .26 * swDa, 0.0, 0.0));
      float rk = mix(.0005, .0036, schliff), eY = T * .5 - abs(vL.y), eX = L * .5 - abs(aL), eO = -vL.z, eU = vL.z + D; vec3 zY = vec3(0.0, vL.y < 0.0 ? -1.0 : 1.0, 0.0), zX = vec3(aL < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
      if (uVerleimt > .5) {
        if (oben || unten) { n = rund(n, zY, eY, rk); n = rund(n, zX, eX, rk); }
        else if (aussen) { n = rund(n, vec3(0.0, 0.0, 1.0), eO, rk); n = rund(n, vec3(0.0, 0.0, -1.0), eU, rk); n = rund(n, zX, eX, rk); }
        else if (stirn) { n = rund(n, vec3(0.0, 0.0, 1.0), eO, rk); n = rund(n, vec3(0.0, 0.0, -1.0), eU, rk); n = rund(n, zY, eY, rk); }
      } else if (oben) n = rund(n, vec3(0.0, bl < 0.0 ? -1.0 : 1.0, 0.0), LB * .5 - abs(bl), .0005);
      vec3 N = nz(vT * n.x + vB * n.y + vC * n.z), Vv = nz(cameraPosition - vW), R = reflect(-Vv, N); float ndv = max(dot(N, Vv), 0.0);
      /* ----- Schatten: Poren, Spalt zwischen einzelnen Lamellen, Boden, die Stufe dar\xFCber ----- */
      float ao = .62 + .38 * rel;
      if (flanke && !aussen) ao *= .10 + .90 * exp(vL.z / max(uFuge * 1.8, .0005));
      if (!oben) ao *= mix(1.0, .45 + .55 * smoothstep(0.0, .07, vL.z + D), uAmBoden);
      if (oben) ao *= mix(1.0, .60 + .40 * smoothstep(-.02, .10, vL.y + T * .5), uTreppe);
      vec3 c = alb * lichtDiff(vP, N) * ao; vec2 ab = glanzAnteil(rau, ndv); vec3 sp = lichtSpiegel(R, rau) * (.04 * ab.x + ab.y) * mix(1.0, rel, .75 * (1.0 - nass)) * mix(1.0, ao, .6) * mix(1.0, 1.3, schliff) * (1.0 + .55 * nass);
      if (nass > .01) { float duenn = nass * (1.0 - nass) * 4.0, tf = ndv * 2.2 + pn(vec3(aL * 7.0, bl * 26.0, uZeit * .2)) * 1.1; sp *= mix(vec3(1.0), .62 + .76 * (.5 + .5 * cos(6.2832 * (tf + vec3(0.0, .33, .67)))), .10 * duenn); }      /* Nur wo der Film d\xFCnn wird (am Rand, beim Trocknen), schimmert er einen Hauch farbig */
      c += sp;
      if (unten) c += vec3(1.0, .80, .52) * .20 * uTreppe * uLed * uTag * exp(-(L * .5 - aL) / .10);                 /* Schein der Lichtlinie an der Wand */
      /* ----- die Lichtkante: Sie ist das Werkzeug. Warm, mit feinem Saum in den sieben Farben ----- */
      { float k = dS / .0085; vec3 spk = vec3(0.0); for (int i = 0; i < 7; i++) { float q = (dS - (float(i) - 3.0) * .0046) / .0036; spk += uSpek[i] * exp(-q * q); }
        c += (vec3(1.0, .93, .80) * exp(-k * k) * 1.25 + spk * .34 + vec3(1.0, .92, .78) * .11 * exp(-max(-dS, 0.0) / .22) * step(dS, 0.0)) * uSchliff.z * (stirn ? .35 : 1.0); }
      { float k = dO / .0095; vec3 spk = vec3(0.0); for (int i = 0; i < 7; i++) { float q = (dO - (float(i) - 3.0) * .0046) / .0036; spk += uSpek[i] * exp(-q * q); } c += (vec3(1.0, .90, .70) * exp(-k * k) * 1.05 + spk * .32) * uOel.z * (stirn ? .35 : 1.0); }
      /* ----- noch Licht: Die Lamelle ist ein Streifen in ihrer Farbe und k\xFChlt von einem Ende her zu Holz ab; die Farbe glimmt in Poren und Kanten nach ----- */
      float g = uGlut[li];
      if (g > .001) { float fr_ = mix(.74, -.74, g), gl = smoothstep(fr_ - .09, fr_ + .09, aL), hinter = max(fr_ - aL, 0.0);
        float fas = .55 * pn(vec3(aL * 5.0 - uZeit * .35, bl * 240.0, lam)) + .45 * pn(vec3(aL * 22.0 - uZeit * .6, bl * 90.0, lam + 4.0)), kante = exp(-(LB * .5 - abs(bl)) / .0028);
        vec3 fa = mix(uSp[li], uGlutTon.rgb, uGlutTon.a), fs_ = mix(uSpek[li], uGlutTon.rgb, uGlutTon.a), kern = mix(fa, vec3(1.0), .10 + .30 * fas * fas), licht;
        if (oben) licht = kern * (mix(.62, .86, uGlutTon.a) + mix(1.15, .40, uGlutTon.a) * fas + .45 * kante); else if (stirn) licht = kern * (mix(.40, 1.0, uGlutTon.a) + 1.2 * exp(-length(vec2(bl, vL.z + D * .35)) / .022)); else licht = fa * mix(.07 + .60 * exp(vL.z / .016), .95 + .5 * exp(vL.z / .016), uGlutTon.a);
        c = mix(c, licht, gl);
        /* an der Grenze gl\xFCht die Farbe hell auf, dahinter glimmt sie in Poren und Kanten nach */
        c += fs_ * (1.6 * exp(-qd((aL - fr_) / .035)) * (oben ? 1.0 : .45) + 1.5 * exp(-hinter / .20) * step(aL, fr_) * ((1.0 - rel) * 1.6 + (oben ? .35 * kante : 0.0) + .05)) * smoothstep(0.0, .06, g) * (1.0 - smoothstep(.94, 1.0, g)); }
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), uDa); }`;return function(v){let x=A=>({value:A}),_={glut:x([0,0,0,0,0,0,0]),glutTon:x(new Bn(1,.84,.6,0)),saat:x(v),fuge:x(0),da:x(1),verleimt:x(1),treppe:x(0),amBoden:x(0),maskeAn:x(0),schliff:x(new Bn(-9,-1,0,1)),oel:x(new Bn(-9,1,0,1))};return{mat:new an({name:"Eiche",transparent:!0,vertexShader:c,fragmentShader:d,uniforms:{...e.uni,uGlut:_.glut,uGlutTon:_.glutTon,tFarbe:t.farbe,tRelief:t.relief,tMaske:n.tex,uFotoDa:t.da,uZeit:i.U.uZeit,uSaat:_.saat,uFuge:_.fuge,uDa:_.da,uVerleimt:_.verleimt,uTreppe:_.treppe,uAmBoden:_.amBoden,uMaskeAn:_.maskeAn,uSchliff:_.schliff,uOel:_.oel,uOelPot:x(new re(1.15,1.28,1.5)),uOelTon:x(new re(1.03,.98,.92))}}),wert:_}}}var qr=.45,TS=-2.64,Nt=i=>i+TS,Jf=17.86,kv=Jf-.01,pl=i=>i/Jf,vl=11.4,Ym=[10,34],Km=2.4,Vm=40.5,Yu=1,$m=2.3,bo=1.6,$u=bo+si.l,Jm=(bo+$u)/2,Zv=.007,xl=si.t,Gm=si.d,AS=[3.16,3.42],Ec=[3.42,.5,.085],Wm=[4.45,4.95],RS=[4.72,5.35],Tc=[5.55,6.9],qm=[7.28,8.58],Ac=[8.5,9.12],Qm=[9.15,10.42],ml=[10.42,11.72],gl=[11.95+qr,13.4+qr],Ov=[Nt(16.54),Nt(17.32)],Hv=.07,Xf=[Nt(17.64),Nt(17.72)],CS=[Nt(17.74),Nt(17.86)],PS=[Nt(17.9),Nt(18.02)],IS=[Nt(18),Nt(18.6)],LS=[Nt(18.56),Nt(18.8)],Vv=[Nt(17.88),Nt(17.97)],Gv=Nt(18.78),FS=[Nt(18.76),Nt(19.22)],Wv=[Nt(18.16),Nt(19.44)],qv=Nt(19.45),DS=i=>e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return ui(e[n-1][1],e[n][1],i(e[n-1][0],e[n][0],t));return e[e.length-1][1]},zS=DS(Ci),oa=([i,e],t)=>Ps((t-i)/(e-i),0,1),Jn=(i,e)=>Ci(i[0],i[1],e),US=([i,e],t,n)=>[[0,0],[.2,.125],[.4,.375],[.6,.625],[.8,.875],[1,1]].map(([r,s])=>[ui(i,e,r),...t.map((a,o)=>ui(a,n[o],s))]),Xm=([i,e],t,n,r=14,s=.06)=>{let a=1/(1-s),o=c=>c<s?a*c*c/(2*s):c>1-s?1-a*(1-c)*(1-c)/(2*s):a*(c-s/2);return Array.from({length:r+1},(c,d)=>[ui(i,e,d/r),...t.map((u,v)=>ui(u,n[v],o(d/r)))])},Zf=(i,e,t)=>{let n=i[0]-e[0],r=i[1]-e[1],s=i[2]-e[2],a=Math.hypot(n,r,s),o=Math.asin(s/a)/vs,c=Math.atan2(-n,r)/vs;return c+=360*Math.round((t-c)/360),[o,c,a,e[0],e[1],e[2]]},Ku=Ym[0]-vl+.05,_l=-1,Yv=1.25,Yf=Ev(Yu),BS=(i,e)=>(i-3)*(si.lb+e);function NS(i,e,t,n){let r=Ci(_l,Yv,e);n.set(ui(((Yf[i][0]+Yf[i][1])/2-.5)*Km,BS(i,Zv),r)+t*ui((Yf[i][1]-Yf[i][0])/2*Km,si.lb/2,r),-e,ui(_o,.0015,Ci(_l,_l+1.3,e)))}var kS=yo([[1.75,-5.2],[$m,_l],[2.6,1.3],[3.04,$u+.02],[30,$u+.021]]),OS=yo([[2.86,Ku],[3.36,bo+.02],[30,bo+.021]]),Kf=Wr(1)+xl/2,Zm=fl(1),Xv=-.52,HS=[[Qm[0],0,Jm,0,-90],[9.42,0,Jm+.25,.33,-90],[9.95,Xv+.04,Kf-.35,.42,-10],[10.14,Xv,Kf,Zm,0],[Qm[1],0,Kf,Zm,0],[30,0,Kf,Zm,0]],$f=[1,2,3,4].map(i=>yo(HS,i)),Qf={weg:Jf,laenge:Vm,zone:Ym,breite:Km,leit:Yu,licht:[[0,0],[pl(1),2.4],[pl(1.75),6.2],[pl($m),vl+_l],[pl(2.7),vl+.6],[pl(Nt(17.8)),vl+.7],[pl(Nt(18.1)),38.4],[pl(Nt(20.1)),38.8],[1,Vm]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s}=i,a=t+vl,o=i.KUNDE.station||{};{let Je=Lv();Je.length&&console.error("Middendorf, Ma\xDFe der Treppe: "+Je.join(" \xB7 "))}let c=new Gr;c.name="Station Middendorf",c.position.set(n,-a,0),c.visible=!1,e.add(c);let d=Rv(i,{ab:t+Ym[0],laenge:1.4}),u=i.korn&&i.korn.uniforms.uRand||{value:.85},v=zv(i),x=Dv(i,c,v),_=x.wert,w=Bv(i),A=Nv(i,x,v,w),y=Uv(),p=Array.from({length:mr},(Je,Ae)=>{let Qe=A(Ae*1.37+.5),on=new An(y,Qe.mat);return on.name="Stufe "+(Ae+1),on.renderOrder=43,on.frustumCulled=!1,on.visible=!1,on.position.set(0,-(Wr(Ae+1)+xl/2),fl(Ae+1)),c.add(on),{m:on,w:Qe.wert}}),k=p[0];k.w.maskeAn.value=1;for(let Je=1;Je<mr;Je++)p[Je].w.treppe.value=1,p[Je].w.glutTon.value.set(1,.8,.5,.93),p[Je].w.oel.value.w=1;let z=Av(i,{ort:NS,von:Ku,bis:$u+.03,reihen:170,quer:4,eltern:c,order:45,frei:.25,leit:Yu,koerner:7,gleich:[_l,Yv,1e5,1e6],nah:[.05,.22],kopf:.5});z.netz.name="Streifen",z.wert.schub.value=-a;let P=new An(new yi(7,4.2),new an({name:"Abdeckung",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vU; void main() { vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float vU; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(${(Ku-.05).toFixed(3)}, ${(Ku+.3).toFixed(3)}, vU)); }`}));P.geometry.translate(0,-(Ku-.05+2.1),0),P.name="Abdeckung",P.position.set(n,-a,_o),P.renderOrder=28,P.frustumCulled=!1,P.visible=!1,e.add(P);let J=new An(new yi(2,2),new an({name:"Dunkel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uAn); }"}));J.name="Dunkel",J.renderOrder=29.5,J.frustumCulled=!1,J.visible=!1,e.add(J);let X=new An(new yi(2,2),new an({name:"Heller Raum",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:{value:0}},vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; varying vec2 v; void main() { float y = v.y * .5 + .5, r = length(v * vec2(.8, 1.0)); vec3 c = mix(vec3(.70, .685, .655), vec3(.86, .85, .83), smoothstep(0.05, .95, y)) * (1.0 - .07 * r * r); gl_FragColor = vec4(c, uAn); }"}));X.name="Heller Raum",X.renderOrder=29.6,X.frustumCulled=!1,X.visible=!1,e.add(X);let Q=null,ne=()=>{if(Q||e.traverse(Qn=>{let gi=Qn.material&&Qn.material.uniforms;gi&&gi.tC&&!Q&&(Q=gi.tC.value)}),!Q)return;let Je=Q.image.data,Ae=Q.image.width,Qe=r?.4:.25,on=Math.ceil((a+4)/Qe),ti=(Qn,gi)=>Je[(Qn*Ae+gi)*4+3];if(!(Math.abs(ti(Yu,on)/ti(0,on)-1)<.001)){for(let Qn=on;Qn<Ae;Qn++){let gi=ti(Yu,Qn)/ti(0,Qn),Zi=6+gi;if(gi<1.001)continue;let Yi=(Je[Qn*4]-n)/(.5/Zi-.5),gr=ti(0,Qn)*Zi/7;for(let vr=0;vr<7;vr++){let L=(vr*Ae+Qn)*4;Je[L]=n+((vr+.5)/7-.5)*Yi,Je[L+3]=gr}}Q.needsUpdate=!0}},D=Nn+2.7,F=4.4,K={3:km(i,x,{u:D,z:F,breite:3}),1.45:km(i,x,{u:D,z:F,breite:1.45})},xe=F,ue=K[3],be=1.55,W=0,ye=1.45,Oe=3,Se=45,et=new hi,ft=new hi,Ge=new hi().makeBasis(pr(0,-1,0),pr(0,0,1),pr(-1,0,0)),Jt=new Ti().setFromRotationMatrix(Ge),nn=9,Ce=Array.from({length:4},(Je,Ae)=>{let Qe=new An(new yi(1,1),new an({name:"Lichtstufe",transparent:!0,depthWrite:!1,side:Mi,blending:go,blendSrc:vo,blendDst:na,uniforms:{tH:v.farbe,uFotoDa:v.da,uA:{value:0},uFest:{value:0},uGl:{value:0},uK:{value:Ae},uM:{value:new it(1,1)}},vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Om+`uniform sampler2D tH; uniform float uA, uFest, uGl, uK; uniform vec2 uM; varying vec2 vU; void main() { float lq = fract(clamp(vU.x, 0.0, .9999) * 7.0), naht = smoothstep(0.0, .07, lq) * (1.0 - smoothstep(.93, 1.0, lq));
        vec3 c = mix(eichenBalken(tH, vU * uM, uK), vec3(1.0, .84, .60) * (.98 + .20 * naht), uGl);
        float rx = min(vU.x, 1.0 - vU.x), ry = min(vU.y, 1.0 - vU.y), kante = smoothstep(0.0, max(fwidth(vU.x) * 1.5, mix(.03, .001, uFest)), rx) * smoothstep(0.0, max(fwidth(vU.y) * 1.5, mix(.14, .001, uFest)), ry), a = kante * uA; gl_FragColor = vec4(c * a, a); }`}));return Qe.name="Lichtstufe "+(Ae+1),Qe.renderOrder=63,Qe.frustumCulled=!1,Qe.visible=!1,Qe.matrixAutoUpdate=!1,c.add(Qe),Qe}),Xe=pr(0,0,0),pt=pr(1,1,1),tt=(Je,Ae)=>{let Qe=Ce[Je],on=oa([Ov[0]+Hv*(3-Je),Ov[1]+Hv*(3-Je)],Ae),ti=Jn([Xf[1],Xf[1]+.05],Ae),Qn=Ci(0,.12,on)*(1-ti);if(Qe.visible=Qn>.002,!Qe.visible)return;let gi=nn+Je,[Zi,Yi,gr,vr]=ue.balken(Je),L=Yi-ue.zL+xe,se=Ci(.1,.86,on),ve=Ci(.3,.92,on);Xe.set(ui(Sc-.046,Pi-.012,se),-ui(Wr(gi)+xl/2,Zi,se),ui(fl(gi)-Gm/2,L,Ci(.04,.92,on))),pt.set(ui(xl,gr,ve),ui(Gm,vr,ve),1),Qe.matrix.compose(Xe,Jt,pt),Qe.matrixWorldNeedsUpdate=!0;{let _e=Qe.material.uniforms;_e.uA.value=Qn,_e.uFest.value=Ci(.55,1,on),_e.uGl.value=1-Ci(.1,.5,on),_e.uM.value.set(pt.x,pt.y)}},en=Je=>{let Ae=Je,Qe=(le,Pe,gt,Tt)=>[le,...Zf(Pe,gt,Tt)],on=xe-W,ti=Ae?[[2.45,71,5,4.6,0,2,0],Qe(3.15,[-.324,3.524,1.134],[0,2.12,0],10),Qe(3.4,[-.324,3.396,1.08],[0,2.1,0],10),Qe(4.42,[-.324,3.311,1.037],[0,2.08,0],10),Qe(5.25,[-.36,3.36,1.06],[0,2.06,0],10),Qe(5.62,[-.26,3.12,.4],[0,2.2,0],15),Qe(6.55,[-.26,2.74,.4],[0,1.82,0],15),Qe(7.4,[-.777,2.712,1.907],[0,2.06,0],50),Qe(8.96,[-.76,2.7,1.88],[0,2.07,0],50),Qe(9.15,[-.76,2.7,1.88],[0,2.07,0],50)]:[[2.45,61,8,4.5,0,2.1,0],Qe(3.15,[-.44,3.58,.4],[0,2.32,0],10),Qe(3.4,[-.38,3.32,.31],[0,2.32,0],10),Qe(4.42,[-.31,3.25,.28],[0,2.36,0],10),Qe(5.25,[-.54,3.38,.47],[0,2.1,0],20),Qe(5.62,[-.28,3.04,.17],[.02,2.6,0],30),Qe(6.55,[-.28,2.62,.17],[.02,2.18,0],30),Qe(7.4,[-1.02,2.1,1.1],[0,2.1,.07],90),Qe(8.96,[-1,2.12,1.07],[0,2.11,.07],90),Qe(9.15,[-1,2.12,1.07],[0,2.11,.07],90)],Qn=Ae?[Qe(9.45,[-1.3,2.96,1.85],[0,2.5,.25],70),Qe(9.95,[-2.09,Nn-.99,1.6],[0,Nn-.15,.3],112),Qe(10.14,[-2.2,Nn-1.34,1.25],[0,Nn+.2,.15],125),Qe(10.45,[-2.25,Nn-1.3,1.3],[.05,Nn+.3,.2],125),Qe(11.72,[-3.6,Nn-3.2,2.3],[.1,Nn+1.9,1.52],128),Qe(11.72+qr,[-3.5,Nn-3.06,2.28],[.1,Nn+1.9,1.52],128)]:[Qe(9.42,[-1.33,2.29,1.3],[0,2.45,.25],100),Qe(9.95,[-2.4,Nn-1.5,1.2],[0,Nn-.15,.3],119),Qe(10.14,[-2.3,Nn-1.2,1.05],[0,Nn+.2,.15],120),Qe(10.45,[-2.35,Nn-1.2,1.1],[.05,Nn+.3,.2],120),Qe(11.72,[-5.1,Nn-.5,2.05],[.1,Nn+2.1,1.35],118),Qe(11.72+qr,[-4.95,Nn-.42,2.03],[.1,Nn+2.1,1.35],118)],gi=Ae?[[-3.5,Nn-2.7,7.3],[.1,Nn+2.1,7.3]]:[[-5.3,Nn-.4,5.9],[.1,Nn+4.4,5.9]],Zi=Zf(...gi,120),Yi=[0,90,be,Pi,D,on],gr=Ae?1.36:1.7,vr=[0,90,gr,Pi,D+Oe*(Ae?-.385:-.335),xe-(Ae?.24:.06)*gr],L=Ae?[0,90,1,Pi,D+Oe*-.4,xe-.1]:vr,se=be*ye,ve=21.6-vl,_e=Ae?Zf([-3.2,D-.25,3.1],[Pi,D-.25,2.95],90):Zf([-4.7,D-.2,3.2],[Pi,D-.2,3.05],90);return{uF:ve,tiefG:se,bahn:[[1.75,104,0,8.41,0,null,-.045],...ti,...Qn,Qe(gl[0]+.22,...gi,120),[13.16+qr,...Zi],...Xm([13.2+qr,13.95+qr],Zi,_e,10,.2),...Xm([Nt(17.05),Nt(Ae?17.72:17.62)],_e,Ae?L:vr,10,.2),[Nt(17.74),...L],...US([Nt(17.78),Nt(18.15)],L,Yi),...Xm(Wv,Yi,[90,0,se,0,ve,_o]),[qv,90,0,se,0,ve,_o],[Nt(19.7),90,0,se,0,ve+1.9*se/5.2,_o],[Nt(20),90,0,se*1.05,0,ve+5.2*se/5.2,_o],[Nt(20.25),92,0,7.2,0,ve+8.2,-.05],[kv,104,0,8.41,0,Vm-vl+.16,-.045]].sort((le,Pe)=>le[0]-Pe[0])}},Ft=!1,un=null,bn=null,Le=()=>1,rt=()=>45,O=yo([[2.3,0],[3.1,4],[5.3,5],[5.7,7],[6.9,7],[7.3,2],[9,2],[9.6,.5],[10.2,0],[30,0]]),Ot=document.querySelector("main.lw")||document.body,fe=document.documentElement,We=Bm("mi-schild",`<i></i>${o.schild||"F\xFCr Middendorf inszeniert"}`),qe=Bm("mi-wisch","<i></i><span>\xDCber das Holz wischen</span>"),qt=document.querySelector('[data-lw-ort="treppauf"]'),mt=qt&&qt.querySelector("h2 em"),B=!0,C=0,oe=1,Te=-1,Ve=(()=>{let Je={};return(Ae,Qe)=>{Je[Ae]!==Qe&&(Je[Ae]=Qe,fe.classList.toggle(Ae,Qe))}})(),He=Ot.querySelector(".lw-schluss"),Et=Je=>{He?He.before(Je):Ot.appendChild(Je)},Mt=null,bt=Je=>{Je!==Mt&&He&&(Mt=Je,He.inert=Je)},Sn=document.createElement("aside");Sn.className="mi-ref",Sn.inert=!0,Sn.setAttribute("aria-label","Referenz: der Carport-Planer auf der Website der Zimmerei Schophuis"),Sn.innerHTML=`<p class="mi-ref-schild"><i></i>Referenz \xB7 von mir gebaut</p><div class="mi-ref-fenster"><div class="mi-ref-leiste"><i></i><i></i><i></i><span>schophuis-dach.de</span></div><div class="mi-ref-bild"><video muted playsinline loop preload="none" tabindex="-1" poster="bilder/ref-sh-planer.webp" aria-label="Aufnahme: Im Planer auf der Website von Schophuis w\xE4chst ein Carport aus Holz, daneben stehen die Ma\xDFe"></video></div>
      <div class="mi-ref-fuss"><b>Zimmerei Schophuis <small>Neuenkirchen</small></b><a class="mi-ref-knopf" href="https://schophuis-dach.de/lohnabbund/privat/#planer" target="_blank" rel="noopener" aria-label="Live ansehen: Der Planer \xF6ffnet auf schophuis-dach.de in einem neuen Fenster">Live ansehen \u2197</a></div></div>`,Et(Sn);let st=Sn.querySelector("video");st.muted=!0;let Pt=!1,Zt=!1,Mn=!1,Gt=(Je,Ae)=>{let Qe=Je>.5;Sn.style.opacity=Je.toFixed(3),Sn.style.visibility=Je>.002?"visible":"hidden",Qe!==Mn&&(Mn=Qe,Sn.inert=!Qe),!Pt&&Ae>gl[0]-1.6&&Ae<gl[1]+1.2&&(Pt=!0,st.src="bilder/ref-sh-planer.mp4",st.load());let on=Pt&&Je>.05;if(on!==Zt)if(Zt=on,on){let ti=st.play();ti&&ti.catch&&ti.catch(()=>{})}else st.pause()},It={an:!1,id:null,sicher:!1,x0:0,y0:0,a:0,b:0,da:!1,getan:!1,zahl:0},tn=[],Kn=new el,ee=new it,Rt=new ns(pr(0,0,1),0),Fe=pr(0,0,0),Ye=Je=>!!(Je&&Je.closest&&Je.closest("a,button,input,textarea,select,header,.mi-ref,.kopf")),Dt=Je=>{let Ae=i.renderer.domElement.getBoundingClientRect();if(!Ae.width||!Ae.height||(ee.set((Je.clientX-Ae.left)/Ae.width*2-1,1-(Je.clientY-Ae.top)/Ae.height*2),Kn.setFromCamera(ee,s),!Kn.ray.intersectPlane(Rt,Fe)))return null;let Qe=-(Fe.y-c.position.y)-Jm,on=Fe.x-c.position.x;return Math.abs(Qe)<si.l/2+.05&&Math.abs(on)<xl/2+.035?[Qe,on]:null},vt=Je=>{let Ae=Dt(Je);if(!Ae){It.da=!1;return}let Qe=.115,on=.056;if(It.da){let ti=Math.min(6,Math.max(1,Math.ceil(Math.max(Math.abs(Ae[0]-It.a)/.09,Math.abs(Ae[1]-It.b)/.045))));for(let Qn=1;Qn<=ti&&tn.length<w.N;Qn++)tn.push([ui(It.a,Ae[0],Qn/ti),ui(It.b,Ae[1],Qn/ti),Qe,on])}else tn.length<w.N&&tn.push([Ae[0],Ae[1],Qe,on]);It.a=Ae[0],It.b=Ae[1],It.da=!0,It.zahl++,It.zahl>2&&(It.getan=!0)};addEventListener("pointerdown",Je=>{if(!(!It.an||Ye(Je.target))){if(Je.pointerType==="mouse"){vt(Je);return}It.id=Je.pointerId,It.sicher=!1,It.da=!1,It.x0=Je.clientX,It.y0=Je.clientY}},{passive:!0}),addEventListener("pointermove",Je=>{if(It.an){if(Je.pointerType==="mouse"){Ye(Je.target)||vt(Je);return}if(Je.pointerId===It.id){if(!It.sicher){let Ae=Math.abs(Je.clientX-It.x0),Qe=Math.abs(Je.clientY-It.y0);if(Qe>1.3*Ae&&Qe>8){It.id=null;return}if(Ae<6)return;It.sicher=!0}vt(Je)}}},{passive:!0});let Rn=Je=>{Je.pointerType!=="mouse"&&Je.pointerId===It.id&&(It.id=null,It.da=!1)};addEventListener("pointerup",Rn,{passive:!0}),addEventListener("pointercancel",Rn,{passive:!0}),fe.addEventListener("pointerleave",()=>{It.da=!1},{passive:!0});let pi=Gf(5),ei=[[1.9,"ruhe"],[Ec[0],"wirbel"],[Wm[0],"stopp"],[4.75,"finale"]],Fn="aus",Vn=-1,nr=0,Fr=(Je,Ae)=>{if(!Je.ton||!Je.ton.ereignis)return;let Qe="aus";ei.forEach(([ti,Qn])=>{Ae>=ti&&(Qe=Qn)});let on=Math.round(oa([ei[1][0],ei[2][0]],Ae)*16)/16;on!==Vn&&(Vn=on,Je.ton.ereignis("station-wirbel",on)),Qe!==Fn&&(Fn=Qe,Je.ton.ereignis("station",Qe)),nr<Gv&&Ae>=Gv&&Ae-nr<.5&&Qe==="finale"&&Je.ton.ereignis("station-akzent"),nr=Ae},xs=Gf(7),ir=Gf(6);function _s(){return-ue.U.uKanteU.value*ye}function So(Je){let Ae=Je>Xf[0]-.02&&Je<Nt(20.1),Qe=ue.wert;if(Object.values(K).forEach(ti=>{ti.tafel.visible=Ae&&ti===ue}),!Ae)return;Qe.licht.value=Jn(Xf,Je),Qe.stufen.value=Jn(CS,Je),Qe.da.value=Jn(Vv,Je),Qe.tritt.value=Jn(PS,Je),Qe.wort.value=oa(IS,Je),Qe.unter.value=oa(LS,Je),Qe.sonne.value=oa(FS,Je),Qe.kantig.value=Jn([Nt(18.4),Nt(18.9)],Je),Qe.hell.value=1;let on=Math.tan(Se*vs/2)*be;ue.U.uDicke.value=.34/ye*(Ft?.8:1),ue.U.uKanteU.value=-W-on*1.03-ue.U.uDicke.value*.62,ue.U.uKante.value=1,Je<=Wv[0]?et.copy(Ge).setPosition(n+Pi,-a-D,xe):Je<=qv?(s.updateMatrixWorld(!0),et.copy(s.matrixWorld).multiply(ft.makeTranslation(0,W,-be))):et.makeScale(ye,ye,ye).setPosition(n,-a-bn.uF+W*ye,_o),ue.tafel.matrix.copy(et),ue.tafel.matrixWorldNeedsUpdate=!0}return{groesse(Je){Ft=Je<1,Se=Je>=1.25?45:Ps(2*Math.atan(Math.tan(27*vs)/Je)/vs,45,92);let Ae=Math.tan(Se*vs/2),Qe=2*Ae*Math.max(Je,.3);Oe=Ft?1.45:3,be=Ft?Oe/(.86*Qe):Math.max(3,Oe/(.62*Qe)),W=Ft?.3*Ae*be:.22*Ae*be,xe=(Ft?3.95:4.15)+W,ye=(Ft?3.95:5.3)/be,ue=K[Oe],bn=en(Ft),un=wv(i,{bahn:bn.bahn,S0:a,an:[1.75,2.7],raus:[Nt(20),kv-.005],folgtBis:[2,2.7],folgtAb:[40,41],schmal:1}),un.groesse(Je),Le=yo(bn.bahn.map(on=>[on[0],on[3]])),rt=yo(Ft?[[1.9,Se],[3.15,44],[5.3,44],[5.7,44],[6.6,44],[7.4,56],[9.1,56],[9.9,62],[11.7,68],[11.72+qr,68],[12.17+qr,50],[13.3+qr,50],[13.8+qr,Se],[30,Se]]:[[1.9,Se],[3.15,30],[5.3,30],[5.7,27],[6.6,27],[7.4,30],[9.1,30],[9.9,36],[11.7,40],[11.72+qr,40],[12.17+qr,34],[13.3+qr,34],[13.8+qr,Se],[30,Se]])},bild(Je){let Ae=Je.t*Jf,Qe=Je.dt,on=xs(Ae,Qe);Fr(Je,Ae);let ti=Ae>1.4&&Ae<Vv[1]+.02;c.visible=ti;let Qn=Jn([Nt(18.3),Nt(18.6)],Ae),gi=Jn([2.6,3.1],Ae)*(1-Qn),Zi=Jn(Ft?[Nt(20.31),Nt(20.46)]:[Nt(19.97),Nt(20.12)],Ae),Yi=Jn(RS,Ae);J.material.uniforms.uAn.value=gi,J.visible=gi>.001,P.visible=Ae>1.4&&Ae<Nt(17.9),gi>.001&&(i.U.bandHell.value*=1-gi),i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Jn([3,3.4],Ae)*(1-Zi)),i.leuchten&&(i.leuchten.strength*=ui(1,.07,Yi*(1-Zi))*(1-Jn([Nt(17.1),Nt(17.5)],Ae)*(1-Zi))),u.value=ui(.85,.05,Jn([4.8,5.5],Ae)*(1-Zi)),Ae>Nt(18.24)&&ne(),Ae>Nt(18.3)&&(i.U.uFront.value=a+bn.uF+W*-ye+_s()+zS([[Nt(19.38),-.2],[Nt(19.48),1.2],[Nt(19.65),6],[Nt(19.9),14],[Nt(20.2),30]])(Ae));let gr=Math.round((1-Jn([4.78,5.15],Ae)+Jn(Ft?[Nt(20.12),Nt(20.34)]:[Nt(19.96),Nt(20.16)],Ae))*50)/50;gr!==oe&&(oe=gr,Ot.style.setProperty("--lw-oben",oe>=1?"":String(+(oe*.85).toFixed(3))),Ot.style.setProperty("--ak-oben-zeit","0s"));{let at=Math.round(Jn([4.84,5.06],Ae)*25)/25;at!==Te&&(Te=at,Ot.style.setProperty("--mi-hell",at))}let vr=Ae>4.95&&Ae<Nt(Ft?20.24:19.94);if(Ve("mi-tag",vr),Ve("mi-hell",Ae>5.1&&Ae<Nt(20.2)),Ve("mi-geht",Ae>Nt(19.46)&&Ae<Nt(Ft?20.36:20.02)),We.zeig(Jn([.25,.5],Ae)*(1-Jn(Ft?[1.8,2]:[3.5,3.9],Ae))),Math.abs(Ae-C)>.02){let at=Ae>C;at!==B&&(B=at,mt&&(mt.textContent=at?"auf.":"ab.")),C=Ae}bt(Ae<Nt(19.85)),Gt(Jn([gl[0]+.05,gl[0]+.5],Ae)*(1-Jn([gl[1]-.45,gl[1]],Ae)),Ae);let L=Ae>qm[0]&&Ae<qm[1];L!==It.an&&(It.an=L,It.da=!1,It.id=null,Ve("lw-selbst",L),Ot.classList.toggle("mi-wischbar",L)),Ae<qm[0]-.3&&!w.leer&&(w.leere(),It.getan=!1,It.zahl=0),qe.zeig(pi(L&&!It.getan?1:0,Qe)),Ve("mi-gewischt",It.getan);let se=1-Jn([Nt(16.8),Nt(17.4)],Ae)*(1-Jn([Nt(19.8),Nt(20)],Ae)),ve=ui(.1,.45,Jn([9.3,10.4],Ae))*(1-Jn([7,7.3],Ae)*(1-Jn([9,9.3],Ae)))*se,_e=un.setze(Ae,{...Je,zx:Je.zx*ve,zy:Je.zy*ve});if(d.setze(Ae>Nt(17.5)?0:un.flach(Ae)),_e>0){let at=rt(Ae),zt=ui(s.fov,at,_e);Math.abs(zt-s.fov)>.005&&(s.fov=zt,s.updateProjectionMatrix())}{let at=Yi*(1-Jn([Nt(17.7),Nt(17.9)],Ae));X.visible=at>.002,X.material.uniforms.uAn.value=at}if(So(Ae),!ti){z.netz.visible=!1,Ce.forEach(at=>{at.visible=!1});return}_.tag.value=Yi,_.spot.value=.12+.88*Jn([3.3,4.4],Ae),_.fokus.value=Le(Ae),_.blende.value=O(Ae)*innerHeight/900*i.renderer.getPixelRatio(),_.weiss.value=Jn([Nt(16.4),Nt(17.7)],Ae),x.zeig(Ae>2.2,Yi>.001),_.raumDa.value=1,_.led.value=1-.6*Jn([Nt(16.9),Nt(17.5)],Ae);let le=Jn(AS,Ae),Pe=Ae<$m?Math.min(Je.front-a,_l):kS(Ae);z.netz.visible=le<.999,z.wert.vorn.value=Pe,z.wert.hinten.value=OS(Ae),z.wert.auslauf.value=ui(.3,2.2,Jn([2.45,2.85],Ae))*ui(1,.06,Jn([2.9,3.36],Ae)),z.wert.hell.value=1-le;for(let at=0;at<7;at++)k.w.glut.value[at]=_.glut.value[at]=1-Ci(Ec[0]+at*Ec[2],Ec[0]+at*Ec[2]+Ec[1],Ae);let gt=ir(Zv*(1-Ci(Wm[0],Wm[1],Ae)),Qe),Tt=k.w;Tt.fuge.value=gt,Tt.verleimt.value=gt<1e-5?1:0,Tt.da.value=le,k.m.visible=le>.004,_.streif.value.set(0,si.lb+gt,bo,Ps(Pe,bo+.02,$u)),Tt.schliff.value.set(ui(.58,-.58,oa(Tc,on)),-1,Jn([Tc[0],Tc[0]+.12],on)*(1-Jn([Tc[1]-.12,Tc[1]],on)),on>=Tc[1]?1:0);{let at=oa(Ac,on),zt=Ft?-1:1;Tt.oel.value.set(zt*ui(-.62,.95,at),zt,Jn([Ac[0],Ac[0]+.1],on)*(1-Jn([Ac[1]-.14,Ac[1]-.02],on)),on>=Ac[1]?1:0)}w.male(tn,Qe),tn.length=0;{let at=Ae,zt=$f[0](at),dn=$f[1](at),jt=$f[2](at),Hn=$f[3](at)*vs,Yt=Ci(10.14,Qm[1],at);k.m.position.set(zt,-dn,jt),k.m.rotation.z=Hn;let At=jt-Gm- -.08;Tt.amBoden.value=1-Ci(0,.05,At),Tt.treppe.value=Yt,_.held.value.set(zt,dn,Hn,At),_.heldF.value.set(si.l/2,xl/2+3*gt,le*(.25+.75*Math.max(Yi,_.spot.value*.6))*(1-Yt),Ci(bo-.1,bo+.35,Pe));let ot=.36,Dn=(ml[1]-ml[0]-ot)/(mr-2),Ct=Yt;for(let qn=1;qn<mr;qn++){let Gn=ml[0]+(qn-1)*Dn,Ai=oa([Gn,Gn+ot],on),ss=1-(1-Ai)*(1-Ai)*(1-Ai),Ni=p[qn],Xr=1-Ci(.16,1,Ai);Ni.m.visible=Ai>.004,Ni.w.da.value=Ci(0,.16,Ai),Ni.m.position.x=-.1*(1-ss);for(let Xn=0;Xn<7;Xn++)Ni.w.glut.value[Xn]=Xr;Ct+=Ci(.3,.9,Ai)}_.sitzt.value=Ct,_.farbig.value=7.01,_.ankerBis.value=Ft?Wr(Math.min(mr,Math.floor(Ct+3.3)))+xl+.2:1e3}_.glasBis.value=ui(Nn-.6,_r+8,oa([ml[0]+.55,ml[1]+.25],on)),_.handBis.value=ui(Nn-.4,_r+.4,oa([ml[1]-.28,ml[1]+.14],on));for(let at=0;at<4;at++)tt(at,Ae)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let b=c.getExtension("WEBGL_lose_context");b&&b.loseContext()}catch{}c=null,n.has("grafik")&&(d=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),_=re,w=(l,b,E)=>new _(l,b,E),A=Math.PI*2,y=(l,b,E)=>Math.min(E,Math.max(b,l)),p=(l,b,E)=>{let f=y((E-l)/(b-l),0,1);return f*f*(3-2*f)},k=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),z=()=>{let l=0;for(let b=0;b<4;b++)l+=k();return(l-2)*.87},P=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new In().setRGB(l[0],l[1],l[2],Ei));function J(l,b){l=y(l,0,1)*6;let E=Math.min(5,Math.floor(l));return(b||new In).copy(P[E]).lerp(P[E+1],l-E)}Object.keys(dr.spektrum||{}).forEach(function(l){let b=dr.spektrum[l],E=new In().setStyle(b[0],Ei),f={};E.getRGB(f,Ei);let I=Math.max(f.r,f.g,f.b,.001);E.setRGB(f.r/I,f.g/I,f.b/I,Ei),P[+l]&&P[+l].lerp(E,y(+b[1],0,1))});let X=new In(1,.97,.92),Q=l=>1.47+.15*l,ne=1.05,D={x:0,z:.34};function F(l){let b=[];for(let E=0;E<3;E++){let f=l+E*A/3;b.push([D.x+ne*Math.cos(f),D.z+ne*Math.sin(f)])}return b}function K(l,b,E,f,I,G){let q=-(l*E+b*f),Y=I/G,Z=1-Y*Y*(1-q*q);if(Z<0)return null;let pe=Y*q-Math.sqrt(Z);return[Y*l+pe*E,Y*b+pe*f]}function xe(l,b){let E=F(l),f=-50,I=0,G=1,q=0,Y=!1,Z=[];for(let pe=0;pe<6;pe++){let ce=null;for(let de=0;de<3;de++){let De=E[de],Ue=E[(de+1)%3],$e=Ue[0]-De[0],Ke=Ue[1]-De[1],he=G*Ke-q*$e;if(Math.abs(he)<1e-9)continue;let nt=((De[0]-f)*Ke-(De[1]-I)*$e)/he,hn=((De[0]-f)*q-(De[1]-I)*G)/he;if(nt>1e-6&&hn>=0&&hn<=1&&(!ce||nt<ce.t)){let wt=Ke,ze=-$e,ke=Math.hypot(wt,ze);wt/=ke,ze/=ke;let xt=(De[0]+Ue[0])/2-D.x,lt=(De[1]+Ue[1])/2-D.z;wt*xt+ze*lt<0&&(wt=-wt,ze=-ze),ce={t:nt,nx:wt,nz:ze,s:hn,k:de}}}if(!ce)return null;if(f+=G*ce.t,I+=q*ce.t,Z.push([f,I,ce.s,ce.k]),Y){let de=K(G,q,-ce.nx,-ce.nz,b,1);if(de)return{ein:Z[0],aus:[f,I],d:de};let De=G*ce.nx+q*ce.nz;G-=2*De*ce.nx,q-=2*De*ce.nz}else{let de=K(G,q,ce.nx,ce.nz,1,b);if(!de)return null;G=de[0],q=de[1],Y=!0}}return null}let ue=0,be=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let b=xe(l,Q(.5));if(!b)continue;let E=Math.atan2(b.d[1],b.d[0]);E>.2&&E<be&&b.ein[2]>.3&&b.ein[2]<.7&&(be=E,ue=l)}let W={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:dr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ye=l=>y((l-W.geburt[0])/(W.geburt[1]-W.geburt[0]),0,1),Oe=W.bruch,Se=W.ideen[1]+8e-4,et={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(dr.worte){let l=dr.worte;l.funke&&(et.funke=l.funke),l.fest&&l.fest.length&&(et.fest=l.fest),l.linie&&l.linie.length===8&&(et.linie=l.linie),l.versteckt&&l.versteckt.length&&(et.versteckt=l.versteckt.concat(et.versteckt.slice(0,l.allgemeineDazu||0)))}let ft=dr.konzept&&dr.konzept.length===7?dr.konzept:null,Ge=7,Jt=u?.4:.25,nn=Qf&&Qf.baue?Qf:null,Ce=!!nn&&!n.has("ganz"),Xe=.875,pt=nn?nn.weg*100/1400:0,tt=1+pt,en=l=>l>Xe?l+pt:l,Ft=l=>l<=Xe?l:l<=Xe+pt?Xe:l-pt,un=l=>pt?y((l-Xe)/pt,0,1):0,bn=l=>/^s3:/.test(l)?Xe+parseFloat(l.slice(3))*pt:en(+l),Le=-22,rt=[28,45],O=60,Ot=nn?nn.laenge:0,fe=O+Ot,We=-18.5,qe=-4.6,qt=-8.6,mt=3.6,B=1.1,C=l=>mt*(1-.93*p(qt,qe,l)),oe=Le+.8,Te=We-.75,Ve=Te+.3,He=2.6,Et=8,Mt=1.26,bt=u?1.4:1.9,Sn=.55,st=Ve+He+2.45,Pt=l=>st+l*Mt,Zt=8.6,Mn=1,Gt=.35,It=1.5,tn=9.4,Kn=1,ee=tn+(Ge-1)*Kn,Rt=l=>Zt+(l-3)*Mn,Fe=l=>It*(l-3)*(l-3)/9,Ye=l=>2*It*(l-3)/(9*Mn),Dt=l=>tn+l*Kn,vt=Math.ceil(fe/Jt)+1,Rn=Math.ceil((ee+2)/Jt)+1,pi=l=>l/(Ge-1),ei=[];for(let l=0;l<Ge;l++)ei.push(xe(ue,Q(pi(l))));let Fn=ei[0].ein[0],Vn=[{s:rt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:dr.leit&&dr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:dr.werkNamen&&dr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:rt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:dr.leit&&dr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Vn.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=J(l.u)});let nr=Vn[1].unten_s+5,Fr=Vn.slice(),xs=nn?{s:nr+(nn.zone[0]+nn.zone[1])/2,b:nn.breite,h:nn.zone[1]-nn.zone[0],oben_s:nr+nn.zone[0],unten_s:nr+nn.zone[1],leit:nn.leit,leitText:dr.station&&dr.station.leitText||""}:null;xs&&Fr.push(xs);let ir=new Float32Array(Ge),_s=u?ee+1.05:ee+(ft?2.3:.15);function So(l,b,E){let f=Fr[l];return b!==f.leit?0:l===Fr.length-1?1-p(f.unten_s+.6,f.unten_s+3,E):1}let Je=w(),Ae=w(),Qe=[0,0,0,0];function on(l,b,E){let f=b.d[1]/b.d[0],I=b.aus[1],G=b.aus[0],q=Rt(l),Y=Dt(l),Z=2*(G+(q-I)/f)-Y,pe=Math.max(Y-Z,.5),ce=y((E-Z)/pe,0,1);return E<=Z?(Qe[0]=I+f*(E-G),Qe[1]=f):E>=Y?(Qe[0]=q,Qe[1]=0):(Qe[0]=I+f*(Z-G)+f*(E-Z-pe*ce*ce*ce*(1-.5*ce)),Qe[1]=f*(1-ce*ce*(3-2*ce))),Qe[2]=ce,Qe[3]=Fe(l)*p(Z,Y+1.5,E),Qe}function ti(l,b,E,f,I){let G=E[l],q=p(1.5,6,b),Y=(G.aus[0]+G.d[0]*b)*(1-q)+b*q,Z=on(l,G,Y),pe=Z[0],ce=Z[1],de=Z[2],De=Z[3],Ue=l===3?0:De/Fe(l);f.set(pe,-Y,De),I.set(1,ce,Ye(l)*Ue+.42*Math.sin(Math.PI*de)).normalize();let $e=l<Ge-1?l+1:l-1;Z=on($e,E[$e],Y);let Ke=Math.max(.012,Math.hypot(Z[0]-pe,Z[3]-De)/Math.sqrt(1+ce*ce)*.52),he=Math.min(Ke,Gt)*(1+(l===Vn[0].leit?.78:.55)*ir[l]*p(tn-1.2,tn-.2,b)),nt=1-p(.8,1.15,Ke/Gt);for(let ze=0;ze<Fr.length;ze++){let ke=Fr[ze],xt=ze===Fr.length-1;if(b<ke.oben_s-7||!xt&&b>ke.unten_s+6.4)continue;let lt=p(ke.oben_s-7,ke.oben_s-.8,b)*(xt?1:1-p(ke.unten_s+.8,ke.unten_s+6.4,b)),Me=0,rn=0;for(let Ln=0;Ln<Ge;Ln++){let Ze=1+1.4*So(ze,Ln,b);Me+=Ze,Ln<l&&(rn+=Ze)}let St=1+1.4*So(ze,l,b);Je.set(Zt+((rn+St/2)/Me-.5)*ke.b,-b,-.06),f.lerp(Je,lt),Ae.set(1,0,0),I.lerp(Ae,lt).normalize(),he+=(St/Me*ke.b/2*1.02-he)*lt,nt=Math.max(nt,lt)}let hn=Fr[Fr.length-1].unten_s+.8,wt=y((b-hn)/(fe-.15-hn),0,1);return wt>0&&(f.x+=(Zt-f.x)*wt,f.z*=1-wt,he=Math.max(.012,he*(1-wt)*(1+1.8*wt))),[he,nt]}let Qn=new Float32Array(vt*Ge*4),gi=new Float32Array(vt*Ge*4),Zi=w(),Yi=w(),gr=ei;function vr(l,b){gr=l;for(let E=0;E<Ge;E++)for(let f=0;f<b;f++){let I=ti(E,f*Jt,l,Zi,Yi),G=(E*vt+f)*4;Qn[G]=Zi.x,Qn[G+1]=Zi.y,Qn[G+2]=Zi.z,Qn[G+3]=I[0],gi[G]=Yi.x,gi[G+1]=Yi.y,gi[G+2]=Yi.z,gi[G+3]=I[1]}}vr(ei,vt);function L(l){let b=new ac(l,vt,Ge,rs,Rs);return b.minFilter=b.magFilter=Pr,b.needsUpdate=!0,b}let se=L(Qn),ve=L(gi),_e=!1;function le(l,b){let[E,f]=Vn,I=xs,G=1-Math.exp(-b*7),q=[p(_s,_s+.6,l)*(1-p(E.unten_s+2,E.unten_s+4,l)),p(E.unten_s+5.15,E.unten_s+5.75,l)*(1-p(f.unten_s+2,f.unten_s+4,l))];I&&q.push(p(f.unten_s+5.15,f.unten_s+5.75,l)*(1-p(I.unten_s+2,I.unten_s+4,l)));let Y=!1,Z=new Float32Array(Ge);Fr.forEach((pe,ce)=>{Z[pe.leit]=Math.max(Z[pe.leit],q[ce])}),Fr.map(pe=>pe.leit).filter((pe,ce,de)=>de.indexOf(pe)===ce).forEach(pe=>{let ce=ir[pe]+(Z[pe]-ir[pe])*G;Math.abs(Z[pe]-ce)<.002&&(ce=Z[pe]),ce!==ir[pe]&&(ir[pe]=ce,Y=!0)}),ot.uLeitA.value=ir[E.leit],ot.uLeitB.value=ir[f.leit],ot.uLeitC.value=I&&I.leit!==E.leit&&I.leit!==f.leit?ir[I.leit]:0,(Y||!_e)&&(_e=!0,vr(gr,vt),se.needsUpdate=!0,ve.needsUpdate=!0)}let Pe=new Uf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),gt=window.devicePixelRatio||1,Tt=Math.min(gt,u?1.5:2),at=Math.min(gt,u?1:1.25),zt=v?(function(){let l=(f,I,G)=>({pr:Math.min(gt,f),schein:1,menge:I,ms:G});if(u){let f=[1.5,1.25,1].filter(I=>I<=gt+.01);return f.length||f.push(gt),f.map(I=>l(I,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let b=Math.min(gt,2),E=[b];return[1.5,1.25,1].forEach(f=>{f<E[E.length-1]-.01&&E.push(f)}),E.map(f=>l(f,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[Tt];[1.5,1.25,1].forEach(f=>{f<l[l.length-1]-.01&&f>=at-.01&&l.push(f)});let b=l.map(f=>({pr:f,schein:1,menge:1})),E=l[l.length-1];return b.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),b})(),dn=1,jt=n.has("fest")?Math.max(0,Math.min(zt.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(d)?zt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(d)?zt.findIndex(l=>!l.ms):0,Hn=u||v&&!zt[jt].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!zt[jt].ms),Pe.setPixelRatio(zt[jt].pr),Pe.setClearColor(0,1);let Yt=new Fa,At=new Cr(45,1,.05,300),ot={uFront:{value:Le},uZeit:{value:0},uMaus:{value:new it(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:P},tC:{value:se},tB:{value:ve},uWelle0:{value:new Bn(0,0,0,-99)},uWelle1:{value:new Bn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Bn(0,22,0,0)},uStrahlL:{value:new Bn(0,0,0,0)},uRingL:{value:new Bn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Dn=(l,b)=>{let E={};return l.forEach(f=>{E[f]=ot[f]}),Object.assign(E,b||{})},Ct={blending:Ws,depthWrite:!1,depthTest:!1,transparent:!0},qn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Gn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ai=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ss=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Ni=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${vt}.0; const float NB = ${Ge}.0; const float DS = ${Jt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Vn[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Vn[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${xs?xs.leit:99}.0))) * uLeitC) * smoothstep(${(tn-1.2).toFixed(2)}, ${(tn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(tn-1.2).toFixed(2)}, ${(tn-.2).toFixed(2)}, s); }`;(function(){let l=Ge*vt*2,b=new Float32Array(l),E=new Float32Array(l),f=new Float32Array(l),I=[];for(let wt=0,ze=0;wt<Ge;wt++)for(let ke=0;ke<vt;ke++)for(let xt=0;xt<2;xt++,ze++)b[ze]=ke*Jt,E[ze]=xt?1:-1,f[ze]=wt;for(let wt=0;wt<Ge;wt++)for(let ze=0;ze<vt-1;ze++){let ke=(wt*vt+ze)*2;I.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}let G=new $n;G.setAttribute("position",new Wt(new Float32Array(l*3),3)),G.setAttribute("aS",new Wt(b,1)),G.setAttribute("aU",new Wt(E,1)),G.setAttribute("aI",new Wt(f,1)),G.setIndex(I);let q=new An(G,new an(Object.assign({side:Mi,uniforms:Dn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:qn+Gn+Ni+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:qn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},Ct)));q.frustumCulled=!1,q.renderOrder=3,Yt.add(q),ot.bandHell=q.material.uniforms.uHell;let Y=u?900:2600,Z=Y*2,pe=new Float32Array(Z),ce=new Float32Array(Z),de=new Float32Array(Z),De=new Float32Array(Z),Ue=new Float32Array(Z),$e=new Float32Array(Z);for(let wt=0;wt<Y;wt++){let ze=Math.floor(k()*Ge),ke=k()*fe,xt=(k()*2-1)*.95,lt=1.6+k()*3.4,Me=k()*100;for(let rn=0;rn<2;rn++){let St=wt*2+rn;pe[St]=ze,ce[St]=ke,de[St]=xt,De[St]=lt,Ue[St]=Me,$e[St]=rn}}let Ke=new $n;Ke.setAttribute("position",new Wt(new Float32Array(Z*3),3)),[["aI",pe],["aS0",ce],["aU",de],["aV",De],["aK",Ue],["aEnde",$e]].forEach(wt=>Ke.setAttribute(wt[0],new Wt(wt[1],1)));let he=wt=>new an(Object.assign({uniforms:Dn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:qn+Gn+Ni+Ai+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${fe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${wt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:wt?ss+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},Ct)),nt=new Da(Ke,he(!1)),hn=new fo(Ke,he(!0));nt.frustumCulled=hn.frustumCulled=!1,nt.renderOrder=hn.renderOrder=4,Yt.add(nt,hn),ot.flussGroesse=hn.material.uniforms.uGroesse})();let Xr=(function(){let l=u?240:420,b=l*2,E=new Float32Array(b),f=new Float32Array(b),I=[],G=Ve-.3,q=Fn+.02;for(let ce=0;ce<l;ce++)for(let de=0;de<2;de++)E[ce*2+de]=G+(q-G)*ce/(l-1),f[ce*2+de]=de?1:-1;for(let ce=0;ce<l-1;ce++){let de=ce*2;I.push(de,de+1,de+2,de+1,de+3,de+2)}let Y=new $n;Y.setAttribute("position",new Wt(new Float32Array(b*3),3)),Y.setAttribute("aS",new Wt(E,1)),Y.setAttribute("aSeite",new Wt(f,1)),Y.setIndex(I);let Z=[];for(let ce=0;ce<Et;ce++)Z.push(new Bn(99,0,99,0));let pe=new An(Y,new an(Object.assign({side:Mi,uniforms:Dn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:Z}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:qn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Et}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Et}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Ve-.06).toFixed(3)}, ${(Ve+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Ct)));return pe.frustumCulled=!1,pe.renderOrder=6,pe.visible=!1,Yt.add(pe),pe})(),Xn=.46,as=w(1,0,0),os=w(0,Math.sin(Xn),-Math.cos(Xn)),yr=w(0,Math.cos(Xn),Math.sin(Xn)),ki=u?.7:1.02,yl=.085,Ki=new An(new yi(2*ki+1.8,2*ki+1.8),new an(Object.assign({side:Mi,uniforms:{uZeit:ot.uZeit,uR:{value:ki},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:ki+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Ct)));Ki.rotation.x=-Math.PI/2+Xn,Ki.renderOrder=5,Ki.frustumCulled=!1,Ki.visible=!1,Yt.add(Ki);let la=new An(new yi(1,1),new an(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Ct)));la.renderOrder=11,la.frustumCulled=!1,la.visible=!1,Yt.add(la);let ca=new An(new yi(16,16),new an(Object.assign({side:Mi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Ct)));ca.rotation.x=-Math.PI/2+Xn,ca.renderOrder=8,ca.frustumCulled=!1,ca.visible=!1,Yt.add(ca);let wo=et.linie.map((l,b)=>({text:l,j:b,seite:b%2?-1:1,p:[w(),w(),w(),w()],z:new Bn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Kv=(function(){let l=u?56:90,b=Et*l*2,E=new Float32Array(b),f=new Float32Array(b),I=new Float32Array(b),G=[];for(let pe=0,ce=0;pe<Et;pe++)for(let de=0;de<l;de++)for(let De=0;De<2;De++,ce++)E[ce]=pe,f[ce]=de/(l-1),I[ce]=De?1:-1;for(let pe=0;pe<Et;pe++)for(let ce=0;ce<l-1;ce++){let de=(pe*l+ce)*2;G.push(de,de+1,de+2,de+1,de+3,de+2)}let q=new $n;q.setAttribute("position",new Wt(new Float32Array(b*3),3)),q.setAttribute("aJ",new Wt(E,1)),q.setAttribute("aT",new Wt(f,1)),q.setAttribute("aSeite",new Wt(I,1)),q.setIndex(G);let Y=pe=>wo.map(ce=>ce.p[pe]),Z=new An(q,new an(Object.assign({side:Mi,uniforms:Dn(["uFront","uZeit"],{uP0:{value:Y(0)},uP1:{value:Y(1)},uP2:{value:Y(2)},uP3:{value:Y(3)},uZ:{value:wo.map(pe=>pe.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Et}]; uniform vec3 uP1[${Et}]; uniform vec3 uP2[${Et}]; uniform vec3 uP3[${Et}]; uniform vec4 uZ[${Et}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:qn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Ct)));return Z.frustumCulled=!1,Z.renderOrder=6,Z.visible=!1,Yt.add(Z),Z})();function jm(l,b,E){let f=1-b,[I,G,q,Y]=l.p;return E.set(f*f*f*I.x+3*f*f*b*G.x+3*f*b*b*q.x+b*b*b*Y.x,f*f*f*I.y+3*f*f*b*G.y+3*f*b*b*q.y+b*b*b*Y.y,f*f*f*I.z+3*f*f*b*G.z+3*f*b*b*q.z+b*b*b*Y.z)}function $v(l){wo.forEach(function(b,E){let f=Pt(E),I=(l?.98:1.5)+(l?.1:.2)*(E*7%3)/2,G=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(l?.45:1),q=(l?1.75:2.05)+.14*(E*5%3),[Y,Z,pe,ce]=b.p;if(ce.set(0,-(f-Sn),0),Y.set(b.seite*I,ce.y+q,G),Z.set(Y.x*.42,Y.y-.22,Y.z*.42),pe.copy(ce),pe.y+=.95,a){let de=new re,De=0,Ue=1;for(let he=0;he<22;he++){let nt=(De+Ue)/2;jm(b,nt,de),Math.hypot(de.x,de.z)>.09?De=nt:Ue=nt}jm(b,Ue,de),b.pT=(b.pT||new re).copy(de);let $e=0,Ke=1;for(let he=0;he<22;he++){let nt=($e+Ke)/2;nt*nt*(3-2*nt)*.55+nt*.45<Ue?$e=nt:Ke=nt}b.vor=(1-Ke)*bt}})}let Rc=nd();Rc.visible=!1;let Ju=u?8:16,ys=14,Eo=(function(){let l=Ju*(ys+1)*2,b=new Float32Array(l*3),E=new Float32Array(l*3),f=new Float32Array(l),I=new Float32Array(l),G=new Float32Array(l),q=new Float32Array(l),Y=[];for(let de=0;de<Ju;de++)for(let De=0;De<=ys;De++)for(let Ue=0;Ue<2;Ue++){let $e=(de*(ys+1)+De)*2+Ue;f[$e]=Ue?1:-1,I[$e]=De/ys}for(let de=0;de<Ju;de++)for(let De=0;De<ys;De++){let Ue=(de*(ys+1)+De)*2;Y.push(Ue,Ue+1,Ue+2,Ue+1,Ue+3,Ue+2)}let Z=new $n;Z.setAttribute("position",new Wt(b,3).setUsage(Cs)),Z.setAttribute("aTan",new Wt(E,3).setUsage(Cs)),Z.setAttribute("aSeite",new Wt(f,1)),Z.setAttribute("aK",new Wt(I,1)),Z.setAttribute("aA",new Wt(G,1).setUsage(Cs)),Z.setAttribute("aB",new Wt(q,1).setUsage(Cs)),Z.setIndex(Y);let pe=new An(Z,new an(Object.assign({side:Mi,uniforms:Dn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Ct)));pe.frustumCulled=!1,pe.renderOrder=7,pe.visible=!1,Yt.add(pe);let ce=[];for(let de=Ju-1;de>=0;de--)ce.push(de);return{m:pe,g:Z,pos:b,tan:E,aa:G,bb:q,frei:ce}})();function Jv(){return Eo.frei.length?Eo.frei.pop():-1}function e1(l){l.schweif>=0&&(Eo.frei.push(l.schweif),l.schweif=-1)}let Qu=[-1,-.9,1.5,1.6],rr=u?88:156,Ut=[],Ms=new $n,t1=new Float32Array(rr*6),jf=new Float32Array(rr*2),ju=new Float32Array(rr*2),n1=new Float32Array(rr*2),ed=new Float32Array(rr*2);(function(){let l=et.ideen,b=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],f=0,I=0;for(let q=0;q<rr;q++){let Y=(q+k()*.8)/rr,Z=!1,pe=Y<.55?.26+.58*Y/.55:.84+.145*(Y-.55)/.45,ce,de,De;if(Z)ce=b[q][0],de=b[q][1],De=b[q][2];else{let rn=k()*A,St=(.55+.45*k())*(.85+.75*pe);ce=Math.cos(rn)*St*(u?1:1.3),de=Math.sin(rn)*St*(u?1.5:1),de<.12&&(de=.12+(.12-de)*.7),De=z()*1}let Ue=pe-.25*k()*k(),$e=k()*A,Ke=Math.acos(k()*2-1),he=(u?1.3:1.75)+Math.pow(k(),.8)*(u?1.25:2.15),nt=w(Math.sin(Ke)*Math.cos($e)*he*(u?.85:1.25),Math.cos(Ke)*he,Math.sin(Ke)*Math.sin($e)*he);nt.y<0?nt.y*=.4:u&&(nt.y*=1.4);let hn="",wt=pe>.84?.1+.04*k():.14+.04*k(),ze=k()*100,ke=k(),xt=Math.pow(k(),2.6),lt=.62+.45*ke+1*xt,Me=.42+1.9*xt;Ut.push({g:pe,auf:Math.max(0,pe-Ue),reise:wt,ab:w(ce,de,De),heim:w(),weit:nt,k:ze,gr:lt,hell:Me,text:hn,versteckt:!Z,sicht:0,ort:w(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),n1[q*2+1]=1}Ut.forEach(function(q){let Y=q.k*.6180339%1;q.geb=y(Math.min(.74*Y,.06+1.5*(q.g-q.reise)-.1),0,.74)}),Ms.setAttribute("position",new Wt(t1,3).setUsage(Cs)),Ms.setAttribute("aA",new Wt(jf,1).setUsage(Cs)),Ms.setAttribute("aG",new Wt(ju,1)),Ms.setAttribute("aEnde",new Wt(n1,1)),Ms.setAttribute("aS",new Wt(ed,1).setUsage(Cs));for(let q=0;q<rr;q++)ju[q*2]=ju[q*2+1]=Ut[q].gr;let G=new Float32Array(rr*2);for(let q=0;q<rr;q++)G[q*2]=G[q*2+1]=Ut[q].k;Ms.setAttribute("aK",new Wt(G,1))})();let td=(function(){let l=f=>new an(Object.assign({uniforms:Dn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:qn+Gn+Ai+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?ss+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Ct)),b=new fo(Ms,l(!0)),E=new Da(Ms,l(!1));return b.frustumCulled=E.frustumCulled=!1,b.renderOrder=E.renderOrder=7,Yt.add(b,E),ot.ideenGroesse=b.material.uniforms.uGroesse,{punkte:b,striche:E}})(),Ml=(function(){let l=u?3200:8200,b=new Float32Array(l*3),E=new Float32Array(l),f=new Float32Array(l),I=new Float32Array(l);for(let ce=0;ce<l;ce++){let de=Le-12+k()*(fe-Le+26),De=de<3,Ue=(De?5.2:5)+Math.pow(k(),.65)*17,$e=k()*A;De&&Math.sin($e)*Ue>1.2&&($e=-$e),b.set([Math.cos($e)*Ue+Zt*p(1,9,de),-de,Math.sin($e)*Ue],ce*3),E[ce]=k()*100,f[ce]=(.2+k()*.42)*(1+1.6*p(0,fe,de)),I[ce]=de<0?0:p(0,20,de)*(k()<.55?1:0)}let G=new $n;G.setAttribute("position",new Wt(b,3)),G.setAttribute("aK",new Wt(E,1)),G.setAttribute("aH",new Wt(f,1)),G.setAttribute("aF",new Wt(I,1));let q={value:1},Y=()=>{let ce=new fo(G,new an(Object.assign({uniforms:Dn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:q,uDa:{value:1}}),vertexShader:qn+Gn+Ai+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ss+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},Ct)));return ce.frustumCulled=!1,ce.renderOrder=1,Yt.add(ce),ce},Z=Y(),pe=Y();return pe.visible=!1,ot.leereGroesse=q,{a:Z,b:pe}})(),Cc=(function(){let l=u?1300:3400,b=u?8:20,E=u?260:620,f=l+b+E,I=new Float32Array(f*3),G=new Float32Array(f),q=new Float32Array(f),Y=new Float32Array(f);for(let Ue=0;Ue<l;Ue++){let $e=k()<.2,Ke=$e?Le-5+k()*(Ve+5-Le+5):Le-3+k()*(Fn+.5-Le+3),he=$e?3.8+k()*5.4:.3+3.3*k(),nt=k()*A,hn=Math.cos(nt)*he,wt=Math.sin(nt)*he;wt>.8&&Math.abs(hn)<2.4&&(wt=-wt),I.set([hn,-Ke,wt],Ue*3),G[Ue]=k()*100,q[Ue]=.35+.9*Math.pow(k(),2.2)}{let Ue=(Ke,he)=>{let nt=Math.sin(Ke*12.9898+he*78.233)*43758.5453;return nt-Math.floor(nt)},$e=(oe+Te)/2;for(let Ke=0;Ke<b;Ke++){let he=l+Ke,nt=Ue(Ke,1)*2-1,hn=Ue(Ke,2)*A,wt=Math.sqrt(1-nt*nt),ze=4.3+1.2*Ue(Ke,3),ke=wt*Math.cos(hn),xt=wt*Math.sin(hn)*.8,lt=nt;lt>.55&&(lt=-lt),I.set([ke*ze,-$e+xt*ze,lt*ze],he*3),G[he]=Ue(Ke,4)*100,q[he]=4+3*Ue(Ke,5)}for(let Ke=0;Ke<E;Ke++){let he=l+b+Ke,nt=Ue(Ke,6)*A,hn=(Ue(Ke,7)<.7?.17:.5)*Math.sqrt(Ue(Ke,8)),wt=Ve+.2+Ue(Ke,9)*(Fn+.1-Ve-.2);I.set([Math.cos(nt)*hn,-wt,Math.sin(nt)*hn],he*3),G[he]=Ue(Ke,10)*100,q[he]=1,Y[he]=1}}let Z=new $n;Z.setAttribute("position",new Wt(I,3)),Z.setAttribute("aK",new Wt(G,1)),Z.setAttribute("aH",new Wt(q,1)),Z.setAttribute("aT",new Wt(Y,1));let pe={value:1},ce=()=>{let Ue=new fo(Z,new an(Object.assign({uniforms:Dn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:pe,uHell:{value:1}}),vertexShader:qn+Gn+Ai+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Xn).toFixed(4)}, ${Math.sin(Xn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ss+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Ct)));return Ue.frustumCulled=!1,Ue.renderOrder=2,Yt.add(Ue),Ue},de=ce(),De=ce();return De.visible=!1,ot.staubGroesse=pe,{a:de,b:De}})(),bs=new An(new uc(150,40,20),new an({side:qi,depthWrite:!1,depthTest:!1,blending:Ws,transparent:!0,uniforms:Dn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(bs.renderOrder=0,bs.frustumCulled=!1,Yt.add(bs),v&&x.indexOf("nebelbild")<0)try{let l=new sc(u?256:512,{type:Xi,generateMipmaps:!1,minFilter:Bi,magFilter:Bi}),b=new Fa,E=bs.material;b.add(bs),new rc(1,400,l).update(Pe,b),Yt.add(bs),bs.material=new an({side:qi,depthWrite:!1,depthTest:!1,blending:Ws,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:ot.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{bs.parent!==Yt&&Yt.add(bs)}function nd(){let l=new An(new yi(1,1),new an(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new it(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:qn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Ct)));return l.frustumCulled=!1,l.renderOrder=9,Yt.add(l),l}function id(l,b,E,f,I){let G=l.material.uniforms,q=2*(f*3.2+36);G.uKern.value=E,G.uHof.value=f,G.uPx.value=q,l.position.copy(b),l.scale.setScalar(q*I)}let bl=nd(),e0=nd(),i1=w(Zt,-fe,0),Na=1,Sl=new Gr;Sl.position.set(D.z,-D.x,0);let wl=F(ue).map(l=>new it(l[1]-D.z,-(l[0]-D.x))),r1=(function(){let l=new $o(wl),b=new cc(l,{depth:2*Na-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return b.translate(0,0,-Na+.07),b.computeVertexNormals(),b})(),s1=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,rd=new Fi(4,4,{type:Xi,depthBuffer:!1}),To=new an({transparent:!0,depthWrite:!1,depthTest:!1,side:Es,uniforms:{tHinter:{value:rd.texture},uAufl:{value:new it(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new re},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:qn+s1+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),a1=new an(Object.assign({side:qi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:s1+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Ct)),Pc=new An(r1,To),sd=new An(r1,a1);Pc.renderOrder=12,sd.renderOrder=8;let Ic=(function(){let l=[],b=[],E=[];for(let Y=0;Y<3;Y++){let Z=wl[Y],pe=wl[(Y+1)%3];E.push([Z.x,Z.y,Na,pe.x,pe.y,Na])}for(let Y=0;Y<3;Y++){let Z=wl[Y];E.push([Z.x,Z.y,Na,Z.x,Z.y,-Na])}for(let Y=0;Y<3;Y++){let Z=wl[Y],pe=wl[(Y+1)%3];E.push([Z.x,Z.y,-Na,pe.x,pe.y,-Na])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((Y,Z)=>{let pe=Z<3?f[Z]:Z<6?.54:[.7,.8,.9][Z-6],ce=Z<3?I[Z]:Z<6?.7:[.8,.9,1][Z-6];l.push(...Y),b.push(pe,ce)});let G=new $n;G.setAttribute("position",new di(l,3)),G.setAttribute("aL",new di(b,1));let q=new Da(G,new an(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Ct)));return q.renderOrder=13,q})();Sl.add(sd,Pc,Ic),Yt.add(Sl);let El=new $n,ad=new Float32Array((Ge+1)*2*3),od=new Float32Array((Ge+1)*2*3),ld=new Float32Array((Ge+1)*2),t0=new In;{let l=[];for(let b=0;b<Ge;b++){let E=b*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}El.setIndex(l);for(let b=0;b<=Ge;b++)J((b-.5)/(Ge-1),t0).lerp(X,.35),od.set([1,.97,.92],b*6),od.set([t0.r,t0.g,t0.b],b*6+3),ld[b*2]=0,ld[b*2+1]=1}El.setAttribute("position",new Wt(ad,3).setUsage(Cs)),El.setAttribute("color",new Wt(od,3)),El.setAttribute("aD",new Wt(ld,1));let Lc=new An(El,new an(Object.assign({side:Mi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ot.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Ct)));Lc.frustumCulled=!1,Lc.renderOrder=10,Yt.add(Lc);function o1(l){for(let E=0;E<=Ge;E++){let f=l[Math.min(E,Ge-1)],I=l[Math.max(E-1,0)],G=(E/Ge-.5)*2*.07;ad.set([f.ein[1]+G,-f.ein[0],0],E*6);let q=(f.aus[1]+I.aus[1])/2,Y=-(f.aus[0]+I.aus[0])/2,Z=E===0?f.aus[1]-(l[1].aus[1]-f.aus[1])*.5:E===Ge?I.aus[1]+(I.aus[1]-l[Ge-2].aus[1])*.5:q,pe=E===0?-f.aus[0]+(l[1].aus[0]-f.aus[0])*.5:E===Ge?-I.aus[0]-(I.aus[0]-l[Ge-2].aus[0])*.5:Y;ad.set([Z,pe,0],E*6+3)}El.attributes.position.needsUpdate=!0}o1(ei),To.uniforms.uEin.value.set(ei[0].ein[1],-ei[0].ein[0],0);let ka=w((ei[0].aus[1]+ei[Ge-1].aus[1])/2,-(ei[0].aus[0]+ei[Ge-1].aus[0])/2,0),ua=new An(new yi(15,15),new an(Object.assign({uniforms:{uZeit:ot.uZeit,uSp:ot.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:qn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Ct)));ua.position.copy(ka),ua.frustumCulled=!1,ua.renderOrder=14,Yt.add(ua);let Xs=new An(new yi(56,56),new an(Object.assign({side:Mi,uniforms:{uSp:ot.uSp,uZeit:ot.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Ct)));Xs.position.copy(ka),Xs.frustumCulled=!1,Xs.renderOrder=14,Yt.add(Xs);let l1=[Pc,ua,Xs];function Qv(l){let b=[];for(let E=0;E<Ge;E++)b.push(xe(l,Q(pi(E)))||ei[E]);vr(b,Rn),se.needsUpdate=!0,ve.needsUpdate=!0,o1(b)}let jv=new Du,n0=null;function ex(){return n0||(n0=new Promise(function(l){try{let b=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(b),f=E?+(b.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&f<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let G=document.createElement("canvas");G.width=1,G.height=2;let q=G.getContext("2d");q.drawImage(I,0,0);let Y=q.getImageData(0,0,1,1).data;l(Y[2]>200&&Y[0]<50)},function(){l(!1)})}catch{l(!1)}}),n0)}function i0(l,b){let E=new Vi;E.colorSpace=Ei,E.anisotropy=4;let f=function(){let q=function(){try{Pe.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(q,{timeout:1500}):setTimeout(q,60)},I=function(){jv.load(l,function(q){E.image=q.image,E.flipY=!0,E.needsUpdate=!0,f()})},G=function(){ex().then(function(q){if(!q){I();return}fetch(l).then(function(Y){if(!Y.ok)throw new Error(Y.status);return Y.blob()}).then(function(Y){return createImageBitmap(Y,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(Y){E.image=Y,E.flipY=!1,E.needsUpdate=!0,f()}).catch(I)})};return b>0?setTimeout(G,b):G(),E}let Tl=new ac(new Uint8Array([6,7,10,255]),1,1);Tl.needsUpdate=!0,Vn.forEach(function(l){let b=new Gr;b.position.set(Zt,-l.s,0),Yt.add(b);let E=new An(new yi(l.b,l.h),new an({transparent:!0,depthWrite:!1,depthTest:!1,blending:go,blendSrc:vo,blendDst:na,uniforms:{uBild:{value:Tl},uBild2:{value:Tl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ot.uZeit,uSp:ot.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:qn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let f=new An(new yi(l.b+5,l.h+5),new an(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new it(l.b/(l.b+5),l.h/(l.h+5))},uZeit:ot.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Ct)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,b.add(f,E);let I=new An(Xs.geometry,Xs.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,b.add(I),l.ring=I,l.moment=-99,l.gruppe=b,l.flaeche=E.material.uniforms,l.schein=f.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let cd=["hero",1,2,4,5].map(l=>"bilder/ref-eh-"+l+".webp"),Oa=[],r0=0,s0=0,tx=Ce?Tl:i0(cd[0]);Vn[0].flaeche.uBild.value=tx;let nx=Ce?Tl:i0("bilder/ref-golf-film.webp");Vn[1].flaeche.uBild.value=nx;let Dr=null,Fc=null;function ix(){Dr||(Dr=document.createElement("video"),Dr.muted=!0,Dr.loop=!0,Dr.playsInline=!0,Dr.setAttribute("playsinline",""),Dr.preload="auto",Dr.src="bilder/ref-golf-film.mp4",Dr.addEventListener("playing",function(){Fc||(Fc=new Mu(Dr),Fc.colorSpace=Ei,Vn[1].flaeche.uBild2.value=Fc)}))}let zr,sr,Ao;if(v){Pe.toneMapping=qs;let l=new aa,b="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(he,nt)=>new an({uniforms:he,vertexShader:b,fragmentShader:nt,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=he=>new Fi(4,4,{type:Xi,depthBuffer:he,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),I=f(!0);I.samples=zt[jt].ms||0;let G=7,q=[.33,.8,.56,.32,.35,.11,.21],Y=1.04,Z=[],pe=[],ce=zt[jt].ms?0:1;for(let he=0;he<G;he++)Z.push(f(!1)),he<G-1&&pe.push(f(!1));let de=E({tBild:{value:I.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new it}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),De=E({tBild:{value:null},uT:{value:new it}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Ue=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new it},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),$e=E({tBild:{value:I.texture},tSchein:{value:pe[ce].texture},uTS:{value:new it(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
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
        c = max(neutral(heil(c) + uStaerke * heil(bik(tSchein, vUv, uTS))), 0.0);
        c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);sr={strength:.5},Ao={uniforms:$e.uniforms};let Ke=1;zr={setPixelRatio(he){Ke=he},glaettung(he){I.samples!==he&&(I.samples=he,I.dispose()),ce=he?0:1},setSize(he,nt){let hn=Math.max(2,Math.round(he*Ke)),wt=Math.max(2,Math.round(nt*Ke));I.setSize(hn,wt),de.uniforms.uT.value.set(1/hn,1/wt),zr.w=hn,zr.h=wt;for(let ze=0;ze<G;ze++){let ke=Math.max(2,Math.round(hn*dn/(2<<ze))),xt=Math.max(2,Math.round(wt*dn/(2<<ze)));Z[ze].setSize(ke,xt),pe[ze]&&pe[ze].setSize(ke,xt)}},render(){if(Pe.setRenderTarget(I),Pe.render(Yt,At),x.indexOf("schein")<0){l.material=de,de.uniforms.uT.value.set(ce/zr.w,ce/zr.h),Pe.setRenderTarget(Z[ce]),l.render(Pe),l.material=De;for(let he=ce+1;he<G;he++)De.uniforms.tBild.value=Z[he-1].texture,De.uniforms.uT.value.set(1/Z[he-1].width,1/Z[he-1].height),Pe.setRenderTarget(Z[he]),l.render(Pe);l.material=Ue;for(let he=G-2;he>=ce;he--){let nt=he===G-2?Z[G-1]:pe[he+1],hn=Ue.uniforms;hn.tKlein.value=nt.texture,hn.tEbene.value=Z[he].texture,hn.uT.value.set(.5/nt.width,.5/nt.height),hn.uGew.value=ce&&he===1?Y:q[he],hn.uGewKlein.value=he===G-2?q[G-1]:1,Pe.setRenderTarget(pe[he]),l.render(Pe)}$e.uniforms.uStaerke.value=sr.strength,$e.uniforms.tSchein.value=pe[ce].texture,$e.uniforms.uTS.value.set(1/pe[ce].width,1/pe[ce].height)}else $e.uniforms.uStaerke.value=0;l.material=$e,Pe.setRenderTarget(null),l.render(Pe)}}}else{let l=new Fi(4,4,{type:Xi,samples:u?0:4});zr=new Of(Pe,l),zr.addPass(new Hf(Yt,At)),sr=new bc(new it(256,256),.5,.6,.78),zr.addPass(sr),(function(){let b=[1.36,2.45,3.53,4.6,5.7];sr.separableBlurMaterials.forEach(E=>E.dispose()),sr.separableBlurMaterials=b.map(function(E){let f=Math.ceil(E*3)+1,I=sr.getSeperableBlurMaterial(f),G=[];for(let q=0;q<f;q++)G.push(Math.exp(-.5*q*q/(E*E)));return I.uniforms.gaussianCoefficients.value=G,I}),sr.threshold=.6,sr.highPassUniforms.smoothWidth.value=.38})(),(function(){let b=sr.compositeMaterial;sr.radius=0,b.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],b.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new it(1,1))};let E=(G,q)=>`bik(blurTexture${G}, vUv, uTexel[${q}])`,f=G=>`texture2D(blurTexture${G}, vUv)`;b.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${f(1)} + bloomFactors[1] * ${u?f(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,b.needsUpdate=!0;let I=sr.setSize.bind(sr);sr.setSize=function(G,q){I(Math.max(8,Math.round(G*dn)),Math.max(8,Math.round(q*dn))),sr.renderTargetsVertical.forEach((Y,Z)=>{b.uniforms.uTexel.value[Z].set(1/Y.width,1/Y.height)})}})(),Pe.toneMapping=dc,Pe.toneMappingExposure=1,zr.addPass(new Vf),Ao=new Mc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),zr.addPass(Ao),x.indexOf("schein")>=0&&(sr.enabled=!1),x.indexOf("korn")>=0&&(Ao.enabled=!1)}function rx(l){let b=l==="p",E=b?4:8,f=null,I,G,q,Y,Z,pe,ce,de,De,Ue,$e,Ke=[],he=!1,nt=!1,hn=!1,wt=0,ze=0;try{he=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ke=b?.8:.5,xt=()=>he||hn?0:ke*(1-.8*wt)*(1-.85*ze),lt=Ee=>440*Math.pow(2,(Ee-69)/12),Me=0,rn=0,St=0,Ln=0,Ze=0,xn=0,mn=0,ni=0,_n=0;function gn(Ee,me){let ge=Math.floor(f.sampleRate*Ee),ct=f.createBuffer(2,ge,f.sampleRate);for(let Vt=0;Vt<2;Vt++){let kt=ct.getChannelData(Vt);for(let cn=0;cn<ge;cn++)kt[cn]=(Math.random()*2-1)*(me?Math.pow(1-cn/ge,me):1)}return ct}let fi={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},bi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Nr=["F","C","Dm","Bb"],kr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},mi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Kr=60/76/4,lr=0,fn=0,$r="Dm",us=!0,va=0,zs=0,Us=0,Ri=[],xa=[38,45,50,52,57,62,64,69],Xt=[38,45,50,54,57,62,64,69],Ii=[38,45,50,54,57,62,66,69],_t=[33,45,52,57,61,64,69,73],_i=[Ii,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],_t],Ht=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Re=0,ut=0,vi=0,ai=2.5,N=-1,Be=0,je=0,zn=0,vn=0,Hi=0,$t=0,Cn=b?fi.Dm.pad:xa;function Si(){let Ee=window.AudioContext||window.webkitAudioContext;if(!Ee)return!1;f=(function(){try{return new Ee(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Ee}})(),I=f.createGain(),I.gain.value=0;let me=f.createDynamicsCompressor();me.threshold.value=-16,me.ratio.value=4,me.attack.value=.01,me.release.value=.3,q=f.createAnalyser(),q.fftSize=1024,I.connect(me),me.connect(q),q.connect(f.destination),G=f.createConvolver(),G.buffer=gn(4.2,2.4);let ge=f.createGain();ge.gain.value=.55,G.connect(ge),ge.connect(I),Z=f.createBiquadFilter(),Z.type="lowpass",Z.frequency.value=220,Z.Q.value=.4,Z.connect(I),Z.connect(G),Y=f.createGain(),Y.gain.value=1,Y.connect(Z),pe=f.createOscillator(),pe.frequency.value=5,ce=f.createGain(),ce.gain.value=0,pe.connect(ce),ce.connect(Y.gain),pe.start();for(let kt=0;kt<E;kt++){let cn=f.createGain();cn.gain.value=0,cn.connect(Y);let Tn=[-6,7].map(function(kn){let Ui=f.createOscillator();return Ui.type="sawtooth",Ui.frequency.value=lt(Cn[kt]),Ui.detune.value=kn+(kt-E/2)*1.3,Ui.connect(cn),Ui.start(),Ui}),Qt=f.createOscillator(),ae=f.createGain();Qt.frequency.value=.05+kt*.021,ae.gain.value=.008,Qt.connect(ae),ae.connect(cn.gain),Qt.start(),Ke.push({g:cn,os:Tn})}$e=gn(2,0);let ct=f.createBufferSource();ct.buffer=$e,ct.loop=!0,De=f.createBiquadFilter(),De.type="bandpass",De.frequency.value=500,De.Q.value=.7,de=f.createGain(),de.gain.value=0,ct.connect(De),De.connect(de),de.connect(I),de.connect(G);let Vt=f.createBiquadFilter();return Vt.type="highpass",Vt.frequency.value=4200,Ue=f.createGain(),Ue.gain.value=0,ct.connect(Vt),Vt.connect(Ue),Ue.connect(I),Ue.connect(G),ct.start(),!0}function yn(Ee,me,ge){Cn=Ee,Ke.forEach((ct,Vt)=>ct.os.forEach(kt=>kt.frequency.setTargetAtTime(lt(Ee[Vt]),ge,me)))}function we(Ee,me,ge){Ke.forEach((ct,Vt)=>ct.g.gain.setTargetAtTime(Ee[Vt]||0,ge,me))}function Ie(Ee,me,ge,ct,Vt,kt,cn){if(!nt||he||!(me>0))return;let Tn=Math.max(f.currentTime,ge||0),Qt=lt(Ee),ae=ct||1.6,kn=Vt||.006,Ui=f.createGain();Ui.gain.setValueAtTime(1e-4,Tn),Ui.gain.exponentialRampToValueAtTime(me,Tn+kn),Ui.gain.exponentialRampToValueAtTime(1e-4,Tn+kn+ae);let hs=f.createBiquadFilter();hs.type="lowpass",hs.frequency.value=Math.min(9e3,Qt*(kt||4)),hs.Q.value=.3,hs.connect(Ui);let $a=f.createOscillator();$a.type=cn||"triangle",$a.frequency.value=Qt,$a.connect(hs);let ea=f.createOscillator(),Or=f.createGain();ea.type="sine",ea.frequency.value=Qt*2,Or.gain.value=.16,ea.connect(Or),Or.connect(hs);let ri=Ui;if(f.createStereoPanner){let j=f.createStereoPanner();j.pan.value=Math.random()-.5,Ui.connect(j),ri=j}let zo=f.createGain();zo.gain.value=.55,ri.connect(zo),zo.connect(I),ri.connect(G),$a.start(Tn),ea.start(Tn),$a.stop(Tn+kn+ae+.1),ea.stop(Tn+kn+ae+.1)}function ht(Ee,me,ge,ct){if(!nt||he||!(me>0))return;let Vt=Math.max(f.currentTime,ge||0),kt=f.createOscillator(),cn=f.createGain();kt.type="sine",kt.frequency.value=lt(Ee),cn.gain.setValueAtTime(1e-4,Vt),cn.gain.exponentialRampToValueAtTime(me,Vt+.012),cn.gain.exponentialRampToValueAtTime(1e-4,Vt+ct),kt.connect(cn),cn.connect(I),kt.start(Vt),kt.stop(Vt+ct+.1)}function En(Ee,me,ge,ct,Vt,kt,cn){if(!nt||he||!(Ee>0))return;let Tn=Math.max(f.currentTime,me||0),Qt=cn||.01,ae=f.createBufferSource(),kn=f.createBiquadFilter(),Ui=f.createGain();ae.buffer=$e,ae.loop=!0,kn.type=ct,kn.frequency.value=Vt,kn.Q.value=kt||.7,Ui.gain.setValueAtTime(1e-4,Tn),Ui.gain.exponentialRampToValueAtTime(Ee,Tn+Qt),Ui.gain.exponentialRampToValueAtTime(1e-4,Tn+Qt+ge),ae.connect(kn),kn.connect(Ui),Ui.connect(I),Ui.connect(G),ae.start(Tn),ae.stop(Tn+Qt+ge+.1)}function oi(){if(he||!f&&!Si())return!1;if(f.state==="suspended"&&f.resume(),!nt){nt=!0,I.gain.setTargetAtTime(xt(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function ln(){return Me<=1?"Dm":Me===2?"As":Me===3?bi[St]:Me===4?"Cs":Nr[Math.floor(Math.max(0,Us-1)/2)%4]}function _a(Ee){let me=fn%16;me===0&&Me===5&&Us++;let ge=ln();(ge!==$r||us)&&($r=ge,us=!1,yn(fi[$r].pad,.012,Ee));let ct=fi[$r],Vt=1-xn;if(Ri.length){let kt=Ri.shift();Ie(kt[0],kt[1],Ee,kt[2]),kt[3]&&Ie(kt[3],kt[1]*.5,Ee+Kr,kt[2])}else if(va>0&&Me<=2){va--;let kt=y(Math.floor(rn*mi.length)+[0,1,0,2][zs++%4]-1,0,mi.length-1);Ie(mi[kt],.05+.04*rn,Ee,1.1)}if(Me===0)me%8===0&&Math.random()<.5&&Ie(ct.toene[Math.floor(Math.random()*4)],.04,Ee,2.6);else if(Me===1)me%8===0&&!va&&Math.random()<.5&&Ie(ct.toene[Math.floor(Math.random()*3)]-12,.04,Ee,2.4);else if(Me===2)me%4===0&&Ie(me%8?69:57,.03+.05*Ze,Ee,.9),me%8===0&&ht(33,.08+.1*Ze,Ee,.8);else if(Me===3||Me===4){(me===0||me===8)&&ht(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.12+.012*St,Ee,1.4);let kt=Me===4&&Ln>.5&&mn>.2;if(mn>.06?kt||me%2===0:me%4===0&&Math.random()<.6){let cn=zs++;Ie(ct.toene[[0,1,2,3,2,1][cn%6]]+(Me===4&&cn%12>5?12:0),(.028+.03*mn)*(1+.5*Ln),Ee,1)}Me===4&&me%4===0&&ht(36,.05+.12*Ln,Ee,.5)}else{(me===0||me===8||me===14)&&ht(ct.pad[0]+12,(me===14?.1:.16)*(.4+.6*Vt),Ee,1.3),(me===0||me===8)&&mn>.05&&ht(31,.16*Math.min(1,mn*2)*Vt,Ee,.22);let kt=zs++;if((mn>.06?me%2===0:me%4===0)&&Ie(ct.toene[[0,2,1,3,2,1,3,2][kt%8]]+(kt%16>7?12:0),(.022+.03*mn)*(.3+.7*Vt),Ee,1.1),me===0||me===8){let cn=kr[$r];cn&&Ie(cn[Math.max(0,Us-1)%2*2+(me?1:0)],.05*(.5+.5*Vt),Ee,2.6,.03,3)}}fn++}function ya(Ee,me){if(ni+=Ee,ni>.15){ni=0;let ge=Me===0?240:Me===1?240+420*rn:Me===2?700+500*Ze:Me===3?900+150*St:Me===4?2100+1500*Ln:500+2900*(1-.75*xn),ct=Me<=1?.6+.3*rn:Me===2?.95:Me===3?.8+.04*St:Me===4?1.1+.2*Ln:1.15-.45*xn;Z.frequency.setTargetAtTime(ge+2400*_n,me,.4),we([.1,.085,.075,.065].map(Vt=>Vt*ct),.6,me)}for(lr<me-.5&&(lr=me+.02);lr<me+.14;)_a(lr),lr+=Kr}function Bs(Ee,me){let ge=Me===4?p(.93,1,Ln):0;if($t-=Ee,Me===5){if(zn+=je,zn>1e3&&$t<=0){zn=0,Re=(Re+1)%_i.length;let Vt=1-.7*xn;ht(_i[Re][0]+12,.12*Vt,me,1.8),Ie(_i[Re][7]+12,.04*Vt,me,3,.08,3),_n=Math.max(_n,.25*Vt)}}else zn=0;Me===5||Me===3?(vn+=je,vn>130&&(vn=0,Ie(Cn[2+[0,2,1,3,2,4,3,5][Hi++%8]]+12,(.018+.03*mn)*(1-.6*xn)*(Me===3?.7:1),me,1.8,.02,3))):vn=0;let ct=Me<=2?xa:Me===3?St>=5?Ii:St>=2?Xt:xa:Me===4?_t:_i[Re];if(ct!==Cn&&yn(ct,.015,me),ni+=Ee,ni>.12){ni=0;let Vt=Me===2||Me===4?1:.72+.6*mn,kt=[.085,.075,.07,.06,.055,.05,.045,.04],cn=kt.map(function(Qt,ae){let kn=Me===0?ae<2?.5:0:Me===1?ae<2?.5+.3*rn:y(rn*7-(ae-2),0,1)*.9:Me===2?1+.15*Ze:Me===3?1+.05*St:Me===4?(1.25+.35*Ln)*(1-.75*ge):(1.2-.6*xn)*(ae>5?.8:1);return Qt*kn*Vt});we(cn,Me===4?.25:.4,me);let Tn=Me===0?200:Me===1?200+700*rn:Me===2?950+400*Ze:Me===3?1100+170*St:Me===4?(2400+2200*Ln)*(1-.6*ge):600+2200*(1-.7*xn);Z.frequency.setTargetAtTime(Tn*.6*(.8+.55*mn)+1300*_n,me,Me===4?.2:.35),ce.gain.setTargetAtTime(Me===4?.3*Ln*(1-ge):0,me,.2),pe.frequency.setTargetAtTime(5+5*Ln,me,.3),Ue.gain.setTargetAtTime(Me===4?.02*Ln*(1-ge):Me===5?.005*(1-xn):0,me,.3)}Me===4&&(vi-=Ee,vi<=0&&(vi=.62-.36*Ln,ht(33,(.06+.16*Ln)*(1-ge),me,.28))),ai-=Ee,ai<=0&&Me!==4&&Me!==2&&(ai=Me===5?2+Math.random()*3:3.5+Math.random()*4,Ie(Cn[3+Math.floor(Math.random()*5)]+12,(Me===5?.028:.018)*(1-.5*xn),me,3.2,.12,3))}return{start:oi,laeuft:()=>nt&&!he,aus:()=>he,schalte(){he=!he;try{sessionStorage.setItem("lw-ton",he?"aus":"an")}catch{}return he?(f&&I.gain.setTargetAtTime(0,f.currentTime,.15),nt=!1):oi(),!he},takt(Ee,me,ge,ct,Vt){if(!nt||he)return;let kt=f.currentTime;Math.abs((Vt||0)-wt)>.02&&(wt=Vt||0,hn||I.gain.setTargetAtTime(xt(),kt,2.2)),Me=ct?5:me<W.ideen[0]?0:me<W.ring[0]?1:me<W.zuend?2:me<W.linie?3:4,me<W.loesungen-.02?St=0:me>=W.linie&&(St=8),me<W.ideen[0]?rn=0:me>=W.ring[0]&&(rn=1),Ln=p(W.linie,Oe,me),Ze=p(W.ring[0],W.zuend,me),xn=p(.84,.97,me);let cn=Math.min(1,Math.abs(ge)*9);if(mn+=(cn-mn)*(1-Math.exp(-Ee*4)),_n*=Math.exp(-Ee*.55),de.gain.setTargetAtTime(cn*(b?.06:.1),kt,.12),De.frequency.setTargetAtTime(350+cn*1500,kt,.2),!Be){let Tn=document.querySelector(".lw-weg");Be=Math.max(4e3,(Tn?Tn.offsetHeight:0)-innerHeight)}je=N<0?0:Math.abs(me-N)*Be,N=me,b?ya(Ee,kt):Bs(Ee,kt)},ereignis(Ee,me){if(!nt||he)return;let ge=f.currentTime;if(b)if(Ee==="idee")rn=y(me,0,1);else if(Ee==="wunsch"){let ct=y(Math.floor(rn*mi.length),0,mi.length-1);En(.05,ge,.035,"bandpass",2600,1,.003),Ie(mi[ct],.095,ge,2.2,.004),Ie(mi[ct]+7,.045,ge+.09,2.2)}else if(Ee==="ring")us=!0,Ie(69,.07,ge,3,.05),Ie(76,.04,ge+.1,2.8,.05);else if(Ee==="enger")En(.035,ge,1,"bandpass",1400,.8,2.2);else if(Ee==="zuenden2")Me=3,St=0,fn=0,lr=ge+.03,us=!0,ht(34,.42,ge,2.4),ht(46,.2,ge,2),En(.1,ge,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((ct,Vt)=>Ie(ct,.07,ge+.035*Vt,3.4)),_n=.4;else if(Ee==="muendung"){St=Math.max(St,Math.min(8,me+1)),us=!0;let ct=fi[bi[St]];Ie(ct.toene[3]+12,.055,ge,2.6,.02),ht(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.14,ge,1.6)}else if(Ee==="bruch")Me=5,Us=0,fn=0,lr=ge+.03,us=!0,zs=0,ht(29,.5,ge,3.2),ht(41,.3,ge,2.8),En(.12,ge,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((ct,Vt)=>Ie(ct,.075,ge+.03*Vt,4.2)),_n=1;else if(Ee==="bahn")Ri.length<4&&Ri.push([[65,67,69,72,74,77,81][me%7],.06,2.2]);else if(Ee==="werk"){let ct=fi[$r];ht(ct.pad[0]+12,.25,ge,2.2),En(.05,ge,2,"highpass",2500,.5,.25),ct.toene.concat([ct.toene[0]+12,ct.toene[2]+12]).forEach((Vt,kt)=>Ie(Vt+12,.055,ge+.04*kt,3.6)),_n=.5}else Ee==="welle"?Ri.length<3&&Ri.push([fi[$r].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ee==="zuenden"?(Ie(74,.09,ge,2.6),Ie(81,.05,ge+.12,2.4)):Ee==="funke"?(Ie(62,.08,ge,2.6),Ie(69,.06,ge+.14,2.6),Ie(74,.05,ge+.28,2.8)):Ee==="feld"?(Ie(77,.04,ge,2.4),Ie(81,.03,ge+.12,2.4)):Ee==="tipp"&&Ie([72,74,77,79,81,84][me%6],.018,ge,.7);else if(Ee==="idee")rn=y(me,0,1);else if(Ee==="wunsch"){let ct=Ht[y(Math.floor(rn*Ht.length),0,Ht.length-1)];En(.05,ge,.035,"bandpass",2600,1,.003),Ie(ct,.09,ge,2.6,.006,3),Ie(ct+7,.04,ge+.08,2.4,.01,3),Y.gain.setTargetAtTime(1.18,ge,.03),Y.gain.setTargetAtTime(1,ge+.09,.22)}else Ee==="ring"?(Ie(69,.05,ge,3.6,.45,2.5),Ie(76,.03,ge+.1,3.4,.5,2.5)):Ee==="enger"?En(.05,ge,1,"bandpass",1400,.8,2.2):Ee==="zuenden2"?(ht(26,.5,ge,2.6),ht(38,.3,ge,2.2),En(.14,ge,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((ct,Vt)=>Ie(ct,.05,ge+.02*Vt,4,.15,2.5)),_n=.5):Ee==="muendung"?(St=Math.max(St,Math.min(8,me+1)),Ie([62,64,66,69,71,74,76,78][me%8],.055,ge,3.2,.18,2.5),ht(38,.1,ge,1.6)):Ee==="bruch"?(Me=5,Re=0,ut=0,ht(26,.6,ge,3.6),ht(38,.35,ge,3.2),En(.07,ge,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Vt)=>Ie(ct,.05,ge+.015*Vt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(ct=>Ie(ct[0],.075,ge+ct[1],ct[2],.07,3.5)),_n=1):Ee==="bahn"?(Re=[0,2,1,3,0,2,3][me%7],$t=2.5,zn=0,ht(_i[Re][0]+12,.16,ge,2),En(.03,ge,1.2,"highpass",2200,.5,.15),Ie([62,66,69,74,78,81,86][me%7],.06,ge,2.8,.05,3),Ie(_i[Re][5]+12,.035,ge+.12,2.6,.05,3),_n=Math.max(_n,.4)):Ee==="werk"?(Re=0,$t=4,zn=0,ht(26,.42,ge,3),ht(38,.3,ge,2.6),En(.05,ge,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Vt)=>Ie(ct,.045,ge+.015*Vt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(ct=>Ie(ct[0],.06,ge+ct[1],ct[2],.07,3.5)),_n=.8):Ee==="welle"?Ie(Cn[4+Math.floor(Math.random()*4)]+12,.035,ge,2.6,.06,2.5):Ee==="zuenden"?(Ie(74,.06,ge,2.8,.02,3),Ie(81,.03,ge+.1,2.6,.02,3)):Ee==="funke"?(Ie(62,.05,ge,3,.05,3),Ie(69,.04,ge+.15,3,.05,3),Ie(74,.035,ge+.3,3,.05,3)):Ee==="feld"?(Ie(74,.03,ge,2.4,.03,3),Ie(81,.02,ge+.12,2.4,.03,3)):Ee==="tipp"&&Ie([74,76,78,81,83,86][me%6],.014,ge,.7,.02,2.5)},ducke(Ee){hn=Ee,f&&nt&&I.gain.setTargetAtTime(xt(),f.currentTime,Ee?.25:.8)},pegel(){if(!q)return 0;let Ee=new Float32Array(q.fftSize);q.getFloatTimeDomainData(Ee);let me=0;for(let ge=0;ge<Ee.length;ge++)me+=Ee[ge]*Ee[ge];return Math.sqrt(me/Ee.length)},zustand(){return f?f.state:"keiner"},leiser(){return wt},stille(Ee){Math.abs(Ee-ze)<.01||(ze=Ee,f&&nt&&!hn&&I.gain.setTargetAtTime(xt(),f.currentTime,.6))},stilleWert(){return ze}}}let pn=s==="p"||s==="q"?rx(s):(function(l){let b=/^s[2-5]$/.test(l)?+l[1]:0,E=b>=2;E&&(l="s");let f=null,I,G,q,Y,Z=[],pe,ce,de=!1,De=!1,Ue=!1,$e=0,Ke=0,he=0,nt=0,hn=1.5;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let wt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ze=l==="x"||l==="y",ke=l==="v"||l==="w"||ze,xt=l==="z"||l==="zz",lt=l==="zz",Me=/^z[1-4]$/.test(l),rn=Me?+l[1]:0,St=l==="x"||xt?"t":l==="y"?"w":Me?["t","u","w","v"][rn-1]:l,Ln=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:St==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:St==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:St==="t"?[wt[2],wt[3],wt[0],wt[1]]:St==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:wt,Ze=St==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:St==="u"||St==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],xn=St==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:St==="u"||St==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],mn=St==="t"?41:St==="w"?40:38,ni=St==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:St==="u"||St==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],_n=1,gn=0,fi=null,bi=-1,Nr=null,kr=null,mi=0,Kr=l==="s"||l==="t"||l==="u"||ke||xt||Me,lr=l==="r"||Kr,fn=1,$r=.55,us=0,va=0,zs=-1,Us=[],Ri=()=>de||Ue?0:$r*(1-.8*$e)*(1-.85*us)*(1-.75*mi)*(1-.65*va),xa={};function Xt(h,m){let g=h+"/"+(m||0);if(xa[g])return xa[g];let M=Math.floor(f.sampleRate*h),S=xa[g]=f.createBuffer(2,M,f.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let U=0;U<M;U++)R[U]=(Math.random()*2-1)*(m?Math.pow(1-U/M,m):1)}return S}function Ii(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),I=f.createGain(),I.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,Y=f.createAnalyser(),Y.fftSize=1024,I.connect(m),m.connect(Y),Y.connect(f.destination),q=f.createConvolver(),q.buffer=Xt(u?2.4:3.8,2.6);let g=f.createGain();g.gain.value=.6,q.connect(g),g.connect(I),G=f.createBiquadFilter(),G.type="lowpass",G.frequency.value=230,G.Q.value=.5,G.connect(I),G.connect(q),Ln[0].forEach(function(S,T){let R=f.createGain();R.gain.value=0,R.connect(G);let U=[-7,6].map(function(te){let ie=f.createOscillator();return ie.type="sawtooth",ie.frequency.value=S,ie.detune.value=te+(T-2)*1.5,ie.connect(R),ie.start(),ie}),V=f.createOscillator(),$=f.createGain();V.frequency.value=.05+T*.023,$.gain.value=.012,V.connect($),$.connect(R.gain),V.start(),Z.push({g:R,os:U})});let M=f.createBufferSource();return M.buffer=Xt(2,0),M.loop=!0,ce=f.createBiquadFilter(),ce.type="bandpass",ce.frequency.value=500,ce.Q.value=.7,pe=f.createGain(),pe.gain.value=0,M.connect(ce),ce.connect(pe),pe.connect(I),pe.connect(q),M.start(),fi=Xt(.05,1.5),lr&&(Nr=Xt(.3,2),kr=Xt(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Xt(S[0],S[1])),!0}function _t(h,m,g,M,S){if(!De||de)return;let T=f.currentTime+(g||0),R=M||2.4;h*=fn;let U=f.createGain();U.gain.setValueAtTime(0,T),U.gain.linearRampToValueAtTime(m,T+.008),U.gain.exponentialRampToValueAtTime(1e-4,T+R);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(U);let $=f.createOscillator(),te=f.createGain();$.type="sine",$.frequency.value=h*2.76,te.gain.value=.22,$.connect(te),te.connect(U);let ie=U;S&&(ie=f.createGain(),U.connect(ie),S.push({g:ie,von:T,bis:T+R}));let H=ie;if(f.createStereoPanner){let dt=f.createStereoPanner();dt.pan.value=Math.random()*1.4-.7,ie.connect(dt),H=dt}let Ne=f.createGain();Ne.gain.value=.45,H.connect(Ne),Ne.connect(I),H.connect(q),V.start(T),$.start(T),V.stop(T+R+.1),$.stop(T+R+.1)}function _i(h,m){if(!De||de)return;let g=f.currentTime;_t(h,m,0,1.1),h<900&&_t(h*2,m*.5,0,.8);let M=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();M.buffer=fi,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.04),M.connect(S),S.connect(T),T.connect(I),M.start(g)}let Ht=h=>440*Math.pow(2,(h-69)/12)*fn,Re=h=>Math.max(f.currentTime,h||0),ut=Me?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][rn-1]:St==="v"?[43,40,36,38]:St==="w"?[45,49,50,52]:St==="t"?[41,36,38,34]:St==="u"?[38,36,43,45]:[38,34,41,36],vi=[38,41,43,45],ai=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],N=60/(Me?[92,100,112,76][rn-1]:St==="u"?104:St==="w"?80:92)/2,Be=0,je=0,zn=0,vn=0,Hi=0,$t=0,Cn=0,Si=-1,yn=0,we=0,Ie=0,ht=0,En=0,oi=-1,ln=-1,_a=0,ya=0,Bs=0,Ee=0,me=0,ge=0,ct=0,Vt=0,kt=0,cn=[],Tn=!1;function Qt(h,m){he=h;let g=Re(m);Z.forEach((M,S)=>M.os.forEach(function(T){T.frequency.cancelScheduledValues(g),T.frequency.setTargetAtTime(Ln[h][S]*fn,g,.04)}))}function ae(h,m,g,M,S,T){if(cn.length>40){let dt=f?f.currentTime:0;cn=cn.filter(sn=>sn.bis>dt)}if(!De||de||!(m>0))return;m*=2.8;let R=Re(g),U=Ht(h),V=S||.07,$=Math.max(.2,M||1.2),te=f.createGain();te.gain.setValueAtTime(1e-4,R),te.gain.linearRampToValueAtTime(m,R+V),te.gain.setTargetAtTime(m*.7,R+V,.35),te.gain.setTargetAtTime(1e-4,R+$,.18);let ie=f.createBiquadFilter();ie.type="lowpass",ie.Q.value=.4,ie.frequency.value=Math.min(T?3200:2400,U*(T||3.2)),ie.connect(te),[[U,"sawtooth",.5],[U,"triangle",.6],[U/2,"triangle",.45]].forEach(function(dt){let sn=f.createOscillator(),Pn=f.createGain();sn.type=dt[1],sn.frequency.value=dt[0],Pn.gain.value=dt[2],sn.connect(Pn),Pn.connect(ie),sn.start(R),sn.stop(R+$+1.3)});let H=f.createGain();te.connect(H),cn.push({g:H,von:R,bis:R+$+1.4});let Ne=f.createGain();Ne.gain.value=.5,H.connect(Ne),Ne.connect(I),H.connect(q)}function kn(h){cn.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),cn=[]}let Ui=u?.45:.25,hs=[],$a=0,ea=-9;function Or(h,m,g){if(!(m<f.currentTime+.03)&&(hs.push({g:h,von:m,bis:g}),hs.length>120)){let M=f.currentTime;hs=hs.filter(S=>S.von>M)}}function ri(h){hs.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),hs=[],cn=cn.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function zo(h){for(Ee<h-.5&&(Ee=h+.02);Ee<h-.06;)me%8===0&&(me>>3)%4===0&&ge++,me++,Ee+=N;for(;Ee<h+Ui;)(Me?_3:xt?h3:ze?l3:ke?s3:l==="t"?e3:l==="u"?n3:E?T3:Jx)(Ee),Ee+=N}function j(h,m,g){if(!De||de||!(m>0))return;m*=1.3;let M=Re(g),S=Ht(h),T=f.createOscillator(),R=f.createOscillator(),U=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,U.gain.value=.5,R.connect(U),U.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,M),V.gain.exponentialRampToValueAtTime(m,M+.005),V.gain.exponentialRampToValueAtTime(1e-4,M+1.1);let $=f.createGain();$.gain.value=.4,V.connect(I),V.connect($),$.connect(q),T.start(M),R.start(M),T.stop(M+1.2),R.stop(M+1.2);let te=f.createBufferSource(),ie=f.createBiquadFilter(),H=f.createGain();te.buffer=Nr,ie.type="lowpass",ie.frequency.value=260,ie.Q.value=.7,H.gain.setValueAtTime(m*1.2,M),H.gain.exponentialRampToValueAtTime(1e-4,M+.22),te.connect(ie),ie.connect(H),H.connect(I),te.start(M),Or(V,M,M+1.2),Or(H,M,M+.3)}function yt(h,m,g){if(!De||de||!(m>0))return;m*=2.6;let M=Re(g),S=Ht(h),T=f.createGain(),R=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,M),T.gain.exponentialRampToValueAtTime(m,M+.01),T.gain.exponentialRampToValueAtTime(1e-4,M+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(V){let $=f.createOscillator(),te=f.createGain();$.type="sawtooth",$.frequency.value=V[0],te.gain.value=V[1],$.connect(te),te.connect(R),$.start(M),$.stop(M+.3)});let U=f.createGain();U.gain.value=.6,T.connect(U),U.connect(I),T.connect(q),Or(T,M,M+.3)}function ii(h,m){if(!De||de||!(h>0))return;let g=Re(m),M=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();M.buffer=fi,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.045),M.connect(S),S.connect(T),T.connect(I),T.connect(q),M.start(g),Or(T,g,g+.1)}function Ma(h,m,g){if(!De||de)return;let M=Re(m),S=f.createBufferSource(),T=f.createBiquadFilter(),R=f.createGain();S.buffer=kr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,M),R.gain.exponentialRampToValueAtTime(h,M+g),R.gain.exponentialRampToValueAtTime(1e-4,M+g+.08),S.connect(T),T.connect(R),R.connect(I),R.connect(q),S.start(M),S.stop(M+g+.2)}function cr(h,m,g,M,S,T,R){(R||ai)[h].forEach(function(U){ae(U[0],M,m+U[1]*g,U[2]*g*.95),T&&ae(U[0]-12,M*.55,m+U[1]*g,U[2]*g*.95,.06,4.2),S&&_t(Ht(U[0]+12)/fn,M*.5,Math.max(0,m+U[1]*g-f.currentTime),2.2,cn)})}function qx(h,m,g,M,S,T){if(!yn){let ie=document.querySelector(".lw-weg");yn=Math.max(4e3,(ie?ie.offsetHeight:0)-innerHeight)}let R=Si<0?0:m-Si,U=Math.abs(R)*yn,V=R>0;Si=m,Cn=m,Be=M?5:m<W.ideen[0]?0:m<W.ring[0]?1:m<W.zuend?2:m<W.linie?3:4,m<W.loesungen-.02?je=0:m>=W.linie&&(je=8),m<W.ideen[0]?gn=0:m>=W.ring[0]&&(gn=1),zn=Be===4?y((m-W.linie)/(Oe-W.linie),0,1):0,vn=p(.84,.97,m),Hi+=(T-Hi)*(1-Math.exp(-h*4));let $=Math.min(1,Hi*1.6);$t+=($-$t)*(1-Math.exp(-h*($>$t?5:.7))),Kr&&S<ct&&($t=Math.max($t,.7));let te=Be===4&&!Kr?p(.93,.985,zn):0;(Math.abs(te-mi)>.03||te===0!=(mi===0))&&(mi=te,Ue||I.gain.setTargetAtTime(Ri(),S,.08)),E&&w3(h,S,T),l==="r"?Xx(U,V,S):zo(S)}function Xx(h,m,g){if(Be===0||Be===2)he!==0&&g>ya&&Qt(0),_a=0;else if(Be===1){let S=Math.min(3,Math.floor(gn*4));S!==_a&&(_a=S,Qt(S),m&&(ae(ut[S]+12,.05,0,2.8,.25),j(ut[S],.12)))}let M=-1;if(Be===4&&zn<.93&&(M=Math.min(31,Math.floor(zn/.93*32))),M!==oi){if(M>=0&&m&&g-En>.05){En=g;let S=M>>3;S!==ln&&(ln=S,Qt([0,2,1,0][S]),ae([69,72,74,76][S],.06+.012*S,0,2.4,.12),j(vi[S],.22+.06*S)),yt(vi[S]+(M%2?12:0),(.05+.05*zn)*(M%4===0?1.3:1)),M%4===2&&j(vi[S],.08+.12*zn),M===26&&Ma(.05,0,1.2)}oi=M}if(Be!==4&&(ln=-1),(Be===3||Be===5)&&g>ya){we+=h;let S=Be===3?115:95*(1+1.5*vn);if(we>=S&&(we=0,g-En>.07)){En=g;let T=Ie%16,R=1-.65*vn;Be===5&&T===0&&Ie>0&&(ht=(ht+1)%4,Qt(ht),j(ut[ht],.2*R),vn<.3&&g-Bs>1.7&&(Bs=g,cr(ht,g+.02,.36,.06,!1))),yt(ut[he]+[0,12,7,12][T%4],Be===3?.03+.03*Hi:(.035+.045*Hi)*R),Ie++}}else we=0}let Sr="aus",I0=0,Qd=1;function mg(h){if(!De||de)return;let m=Re(h),g=f.createBufferSource(),M=f.createBiquadFilter(),S=f.createGain();g.buffer=fi,M.type="bandpass",M.frequency.value=2300,M.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(M),M.connect(S),S.connect(I),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=f.createOscillator(),U=f.createGain();R.type="triangle",R.frequency.value=T[0],U.gain.setValueAtTime(T[1],m),U.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(U),U.connect(I),R.start(m),R.stop(m+.1)})}function Zx(h){let m=0;for(let g=Ee-N;g>h+.012;g-=N)m++;for(let g=1;g<=m;g++)(me-g)%32===0&&ge--;me=Math.max(0,me-m),Ee-=m*N}function gg(h,m,g,M){if(M===void 0&&(M=1),Sr==="ruhe")return m===0&&he!==0&&Qt(0,h),(m===0||m===4)&&j(38,(m?.035:.06)*M,h),m===0&&g%2===0&&(ae(57,.02*M,h,N*11,.5),ae(62,.014*M,h,N*11,.5)),!0;if(Sr==="wirbel"){let S=I0;m===0&&he!==3&&Qt(3,h),m===0||m===4||S>.5&&(m===3||m===6)?j(36,((m===0?.18:.11)+.14*S)*M,h):S>.7&&j(36,(.05+.5*(S-.7))*M,h),S>.84&&j(36,(.04+.42*(S-.7))*M,h+N/2),yt(36+(m%2?12:0),(.04+.05*S)*M,h),S>.25&&(ii((.012+.035*S)*M,h),ii((.008+.025*S)*M,h+N/2));let T=Math.min(3,Math.floor(S*4));return ln=T,T>zs&&(zs=T,kt=h,ae([67,69,70,72][T],(.055+.04*S)*M,h,N*7.5,.1),T===3&&(ae(60,.045*M,h,N*7.5,.12),ae(55,.045*M,h,N*7.5,.12))),!0}if(Sr==="stopp")return m===0&&j(36,.035*M,h),!0;if(Sr==="finale"){let S=[2,3,0,1][g],T=ut[S],R=1.2*M,U=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&S!==he&&Qt(S,h),U&&Math.abs(h-ea)>.05&&j(T,U*R,h),m===0&&j(T-12,.16*R,h),yt(T+(m%2?12:0),.075*R,h),m===0&&M>.45&&(cr(S,h,N*2,.1*M,!0,!0),[T+12,T+19,T+24].forEach(function(V){ae(V,.04*M,h,N*7.6,.08,4)})),!0}return!1}function tw(h,m,g){if(Sr==="ruhe")return m===0&&he!==0&&Qt(0,h),(m===0||m===4)&&j(38,m?.035:.06,h),m===0&&g%2===0&&(ae(57,.02,h,N*11,.5),ae(62,.014,h,N*11,.5)),!0;if(Sr==="wirbel"){let M=I0;m===0&&he!==3&&Qt(3,h),m===0||m===4||M>.5&&(m===3||m===6)?j(36,(m===0?.18:.11)+.14*M,h):M>.7&&j(36,.05+.5*(M-.7),h),M>.84&&j(36,.04+.42*(M-.7),h+N/2),yt(36+(m%2?12:0),.04+.05*M,h),M>.25&&(ii(.012+.035*M,h),ii(.008+.025*M,h+N/2));let S=Math.min(3,Math.floor(M*4));if(S!==ln||m===0&&h-kt>N*3.5){let T=S!==ln;ln=S,kt=h,ae([67,69,70,72][S],.055+.04*M,h,N*(T&&m?5:7.5),.1),S===3&&(ae(60,.045,h,N*7.5,.12),ae(55,.045,h,N*7.5,.12))}return!0}if(Sr==="stopp")return m===0&&j(36,.035,h),!0;if(Sr==="finale"){let M=[2,3,0,1][g],S=ut[M],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&M!==he&&Qt(M,h),R&&Math.abs(h-ea)>.05&&j(S,R*T,h),m===0&&j(S-12,.16*T,h),yt(S+(m%2?12:0),.075*T,h),m===0&&(cr(M,h,N*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(U){ae(U,.04,h,N*7.6,.08,4)})),!0}return!1}function Yx(h,m){if(Sr!=="finale"||!De||de)return;{let S=Cn*(yn||4e3);if(Us.some(function(T){return Math.abs(T-S)<innerHeight*1.2}))return;Us.push(S)}let g=Ee;for(;g-N>m+.03;)g-=N;let M=ut[he];j(M,.3,g),j(M-12,.16,g),[[M+12,.04],[M+19,.034],[M+24,.036],[M+31,.028]].forEach(function(S){ae(S[0],S[1],g,N*6.5,.05,3.6)}),h==="klick"&&mg(m+.015)}function Kx(h,m){Sr==="finale"&&(h==="stopp"||h==="wirbel")||((h==="ruhe"||h==="aus")&&(Us=[],zs=-1),$x(h,m))}function $x(h,m){let g=Sr;if(h!==g){Sr=h,ln=-1;{let M=h==="aus"?1:.16;M!==Qd&&(Qd=M,Tr())}if(h==="finale"&&(g==="stopp"||g==="wirbel")){let M=N*2,S=m+2*M;ri(m),kn(m),me=0,ge=0,Tn=!1,Ee=S,$t=Math.max($t,.8),ct=S+8*M,Qt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ae(T[0],T[1],m+.015,M*2.3,.045,T[2])}),j(41,.42,m+.015),j(29,.22,m+.015),mg(m+.015),j(41,.15,m+M),yt(41,.07,m+M),j(36,.2,m+1.5*M),yt(36,.08,m+1.5*M),j(36,.25,m+1.75*M),yt(48,.09,m+1.75*M)}else ri(m),(h!=="aus"||g!=="finale")&&kn(m),Zx(m)}}function Jx(h){let m=me%8,g=(me>>3)%4;if(m===0&&g===0&&ge++,Sr!=="aus"&&Be===5&&gg(h,m,g)){me++;return}let M=Be===0||Be===2||Be===4&&zn>.55,S=M?0:g,T=ut[S],R=$t,U=1-.7*vn;if(m===0&&S!==he&&Qt(S,h),Be===0)m===0&&j(38,.04,h);else if(Be===1)m===0&&(j(T,.07+.1*R,h),ae(T+12,.023+.016*gn,h,N*7,.3)),R>.12&&yt(T+(m%2?12:0),.02+.035*R,h);else if(Be===2){let V=p(W.ring[0],W.zuend,Cn);m%2===0&&j(m%4?45:38,.06+.2*V,h),yt(38+(m%2?12:0),.03+.05*V,h),m===0&&ae(57,.04+.03*V,h,N*7,.2)}else if(Be===3)m===0?j(T,.16+.1*R,h):m===4&&j(T,.07+.06*R,h),yt(T+(m%2?12:0),.03+.04*R,h),m===0&&je>=[1,3,5,7][g]&&cr(g,h,N*2,.05+.03*R+.004*je,je>=7);else if(Be===4){let V=zn;if(mi<.5){m===0||m===4||V>.5&&(m===3||m===6)?j(T,(m===0?.2:.12)+.14*V,h):V>.72&&j(38,.05+.5*(V-.72),h),V>.84&&j(38,.04+.45*(V-.72),h+N/2),yt(T+(m%2?12:0),.045+.05*V,h),V>.3&&(ii(.012+.035*V,h),ii(.008+.025*V,h+N/2));let $=Math.min(3,Math.floor(V*4));if($!==ln||m===0&&h-kt>N*3.5){let te=$!==ln;ln=$,kt=h,ae([69,72,74,76][$],.06+.04*V,h,N*(te&&m?5:7.5),.1),$===3&&(ae(64,.05,h,N*7.5,.12),ae(57,.05,h,N*7.5,.12))}}}else{let V=(.25+.75*R)*U,$=[.4,0,0,.16,.28,0,.2,0][m],te=ge===1&&Tn,ie=Math.abs(h-ea)>.05;$&&ie&&(vn<.6||m===0)&&j(T,$*V,h),te&&m===0&&j(T-12,.19*V,h),vn<.6&&ie&&yt(T+(m%2?12:0),(.03+.05*R)*U,h),m===0&&(ge%2===1&&vn<.5?cr(g,h,N*2,(.05+.05*R)*U,!0,te):ae(T+24,(.035+.02*R)*U,h,N*7.5,.25)),ge%2===0&&(m===2||m===5)&&vn<.6&&_t(Ze[4+me*3%6],.03*V,Math.max(0,h-f.currentTime),2)}Be!==4&&(ln=-1),me++}let ba=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Bl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Qx=[69,67,74,76],jx=[[66,67,71,74],[69,72,74,76]],L0=[0,7,12,0,7,12,0,7],jd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],F0=0;function ep(h){let m=Math.max(h,Ee);for(;m-N>h+.01;)m-=N;if(m-Vt>N*.9){Vt=m;let g=ut[he]||ut[0];j(g>46?g-12:g,.14,m),yt(g+12,.07,m)}}function Jr(h,m){let g=f.createBufferSource(),M=f.createBiquadFilter(),S=f.createGain();g.buffer=Xt(1.3,1.8),M.type="highpass",M.frequency.value=3200,M.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),g.connect(M),M.connect(S),S.connect(I),S.connect(q),g.start(h)}function e3(h){let m=me%8,g=(me>>3)%4;m===0&&g===0&&ge++,fn!==1&&Be!==5&&m===0&&(fn=1,he=-1);let M=Be===0||Be===2?0:Be===4&&zn>.55?1:g,S=ut[M],T=$t,R=1-.7*vn;if(m===0&&M!==he&&Qt(M,h),Be===0)m===0&&j(41,.04,h);else if(Be===1)m===0&&(j(S,.07+.1*T,h),ae(S+12,.023+.016*gn,h,N*7,.3),ae(S+19,.011+.01*gn,h,N*7,.4)),T>.12&&yt(S+(m%2?12:0),.02+.035*T,h);else if(Be===2){let U=p(W.ring[0],W.zuend,Cn);m%2===0&&j(m%4?36:41,.06+.2*U,h),yt(41+(m%2?12:0),.03+.05*U,h),m===0&&ae(60,.04+.03*U,h,N*7,.2)}else if(Be===3)m===0?j(S,.16+.1*T,h):m===4&&j(S,.07+.06*T,h),yt(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&je>=[1,3,5,7][g]&&cr(g,h,N*2,.05+.03*T+.004*je,je>=7,!1,ba);else if(Be===4){let U=zn;m===0||m===4||U>.5&&(m===3||m===6)?j(S,(m===0?.2:.12)+.14*U,h):U>.72&&j(36,.05+.5*(U-.72),h),U>.84&&j(36,.04+.45*(U-.72),h+N/2),yt(S+(m%2?12:0),.045+.05*U,h),U>.3&&(ii(.012+.035*U,h),ii(.008+.025*U,h+N/2));let V=Math.min(3,Math.floor(U*4));if(V!==ln||m===0&&h-kt>N*3.5){let $=V!==ln;ln=V,kt=h,ae([67,72,74,76][V],.06+.04*U,h,N*($&&m?5:7.5),.1),V===3&&(ae(72,.042,h,N*7.5,.12),ae(67,.042,h,N*7.5,.12),ae(60,.036,h,N*7.5,.12))}}else{let U=(.25+.75*T)*R,V=[.42,0,0,.14,.28,0,.2,.1][m],$=ge===1&&Tn,te=ge%2===1;V&&(vn<.6||m===0)&&j(S,V*U,h),$&&m===0&&j(S-12,.19*U,h),vn<.6&&yt(S+[0,12,7,12][m%4],(.03+.05*T)*R,h),m===0&&(vn<.5?(ae(S+12,(.026+.02*T)*R,h,N*7.5,.2,4.5),cr(g,h,N*2,(.05+.05*T)*R,te||$,!te||$,te?ba:Bl)):ae(S+24,(.035+.02*T)*R,h,N*7.5,.25))}Be!==4&&(ln=-1),me++}function t3(h,m,g){let M=N*2;if(h==="ring")ae(48,.05,0,3.2,.3),ae(55,.04,0,3.2,.3),j(48,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),ep(g);else if(h==="zuenden2")fn=1,ri(g),je=0,Be=3,me=0,Ee=g+.03,j(29,.28),cr(0,g+.04,M,.08,!0,!1,ba);else if(h==="bruch"){let S=g+2*M;fn=1,ri(g),kn(g),Be=5,me=0,ge=0,Tn=!0,Ee=S,$t=Math.max($t,.8),ct=S+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,M*2.3,.045,T[2])),j(41,.3,g+.015),j(41,.15,g+M),yt(41,.07,g+M),j(48,.2,g+1.5*M),yt(48,.08,g+1.5*M),j(48,.25,g+1.75*M),yt(53,.09,g+1.75*M),Ma(.035,g+.9*M,1.05*M)}else if(h==="werk"){let S=g+2*M;ri(g),kn(g),fn=m?Math.pow(2,2/12):1,me=0,ge=0,Tn=!0,Ee=S,$t=Math.max($t,.7),ct=S+8*M,Qt(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ae(T[0],T[1],g+.012,M*2.2,.04,T[2])),j(41,.4,g+.012),j(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>_t(Ht(T[0])/fn,T[1],.015,4.5)),Jr(g,.06),j(36,.14,g+M),j(36,.19,g+1.5*M),yt(48,.07,g+1.5*M),j(36,.25,g+1.75*M),yt(48,.09,g+1.75*M),Ma(.03,g+.9*M,1.05*M)}}function n3(h){let m=me%8,g=(me>>3)%4;m===0&&g===0&&ge++;let M=Be===0||Be===2||Be===4&&zn>.55,S=M?0:g,T=ut[S],R=$t,U=1-.7*vn,V=m===0||m===3||m===6;if(m===0&&S!==he&&Qt(S,h),Be===0)m===0&&j(38,.04,h);else if(Be===1)m===0&&(j(T,.07+.1*R,h),ae(T+12,.022+.015*gn,h,N*7,.3),ae(T+19,.013+.012*gn,h,N*7,.4)),R>.12&&Qa(T,.018+.03*R,h,m);else if(Be===2){let $=p(W.ring[0],W.zuend,Cn);V&&j(38,.06+.2*$,h),Qa(38,.03+.045*$,h,m),m===0&&(ae(57,.04+.03*$,h,N*7,.2),ae(50,.03+.02*$,h,N*7,.2))}else if(Be===3){if(m===0?j(T,.16+.1*R,h):V&&j(T,.06+.06*R,h),Qa(T,.028+.038*R,h,m,je>=5),m===0&&je>=[1,3,5,7][g]){let $=Qx[g];ae($,.045+.03*R+.004*je,h,N*7.5,.2,4),ae($-12,.03+.015*R,h,N*7.5,.25,4),je>=7&&_t(Ht($+12)/fn,.03,Math.max(0,h-f.currentTime),2.6,cn)}}else if(Be===4){let $=zn;V?j(T,(m===0?.2:.11)+.14*$,h):$>.72&&j(38,.05+.5*($-.72),h),$>.84&&j(38,.04+.45*($-.72),h+N/2),Qa(T,.04+.045*$,h,m,$>.4),$>.3&&(ii(.012+.035*$,h),ii(.008+.025*$,h+N/2));let te=Math.min(3,Math.floor($*4));if(te!==ln||m===0&&h-kt>N*3.5){let ie=te!==ln;ln=te,kt=h,ae([69,71,74,76][te],.06+.04*$,h,N*(ie&&m?5:7.5),.1),te===3&&(ae(69,.05,h,N*7.5,.12),ae(62,.05,h,N*7.5,.12))}}else{let $=(.25+.75*R)*U,te=[.44,0,0,.24,0,0,.3,0][m],ie=ge===1&&Tn,H=ie||F0>0;if(te&&(vn<.6||m===0)&&j(T,te*$,h),m===0&&(ie||R>.5)&&j(T-12,.17*$,h),vn<.6&&(Qa(T,(.03+.045*R)*U,h,m,H||R>.35),R>.3&&m%2&&ii(.008+.02*R,h)),m===0){let Ne=jx[(ge+1)%2][g],dt=(.05+.045*R)*U;vn<.5?(ae(Ne,dt,h,N*7.6,.16,4),ae(Ne-12,dt*.6,h,N*7.6,.2,4.2),ae(T+12,dt*.5,h,N*7.6,.25,4.5),(H||ge%2===0)&&_t(Ht(Ne+12)/fn,dt*.5,Math.max(0,h-f.currentTime),3,cn)):ae(T+24,(.035+.02*R)*U,h,N*7.5,.25)}}Be!==4&&(ln=-1),me++}function i3(h,m,g){let M=N*2;if(h==="ring")ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),j(45,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),ep(g);else if(h==="zuenden2")ri(g),je=0,Be=3,me=0,Ee=g+.03,F0=0,j(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ae(S[0],S[1],g+.04,M*3.4,.08,4));else if(h==="bruch"){let S=g+2*M;ri(g),kn(g),Be=5,me=0,ge=0,Tn=!0,F0=0,Ee=S,$t=Math.max($t,.8),ct=S+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,M*2.3,.045,T[2])),j(38,.3,g+.015),yt(50,.06,g+M),yt(57,.075,g+1.5*M),yt(62,.09,g+1.75*M),ii(.03,g+1.5*M),ii(.04,g+1.75*M),Ma(.035,g+.9*M,1.05*M)}else if(h==="werk"){let S=g+2*M;ri(g),kn(g),me=0,ge=0,Tn=!0,F0=m?1:0,Ee=S,$t=Math.max($t,.7),ct=S+8*M,Qt(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ae(T[0],T[1],g+.012,M*2.6,.03,T[2])),j(38,.42,g+.012),j(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>_t(Ht(T[0])/fn,T[1],.015,5)),Jr(g,.055),ii(.025,g+1.5*M),ii(.035,g+1.75*M),Ma(.03,g+.8*M,1.15*M)}}let xi=ke?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;xi&&!xi.episch&&(xi.episch=xi.sanft);let tp=W.werk1[0]+.68*(W.werk1[1]-W.werk1[0]),np=W.werk2[0]+.68*(W.werk2[1]-W.werk2[0]),Zn=0,Ji=h=>h>46?h-12:h,r3=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function ip(){let h=Cn;if(h<W.werk1[0]-.01?Zn=0:h>W.werk2[1]+.012?Zn=2:h>W.werk1[1]+.012?Zn=h<W.werk2[0]-.01?1:Math.max(1,Zn):Zn=Math.min(1,Zn),Be<2)return{m:Be,e:0};if(Be<4)return{m:2,e:0};if(Be===4)return{m:3,e:zn,halt:zn>.86};if(Zn===0){let m=y((h-Oe)/(tp-Oe),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(Zn===1){let m=y((h-W.werk1[2])/(np-W.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Hr(h,m,g,M){if(cn.length>60){let ie=f?f.currentTime:0;cn=cn.filter(H=>H.bis>ie)}if(!De||de||!(m>0))return;m*=2.2;let S=Re(g),T=Ht(h),R=Math.max(.3,M||1.2),U=f.createGain(),V=f.createBiquadFilter();U.gain.setValueAtTime(1e-4,S),U.gain.linearRampToValueAtTime(m,S+.014),U.gain.setTargetAtTime(m*.28,S+.014,.32),U.gain.setTargetAtTime(1e-4,S+R,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(U),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(ie){let H=f.createOscillator(),Ne=f.createGain();H.type=ie[1],H.frequency.value=ie[0],Ne.gain.value=ie[2],H.connect(Ne),Ne.connect(V),H.start(S),H.stop(S+R+1.4)});let $=f.createGain();U.connect($),cn.push({g:$,von:S,bis:S+R+1.4});let te=f.createGain();te.gain.value=.55,$.connect(te),te.connect(I),$.connect(q)}function Qr(h,m,g,M,S,T,R){let U=N*2;h.forEach(function(V){let $=m+V[1]*U,te=V[2]*U*.95;M===1?Hr(V[0],g,$,te+.4):ae(V[0],g,$,te,.07,R),S&&ae(V[0]-12,g*S,$,te,.06,4.2),T&&_t(Ht(V[0]+12)/fn,g*T,Math.max(0,$-f.currentTime),2.2,cn)})}function s3(h){let m=me%8,g=(me>>3)%8,M=g%4;m===0&&g===0&&ge++;let S=ip(),T=$t,R=1-.7*vn,U=l==="v",V=Be===5?xi.hub:1;fn!==V&&m===0&&(fn=V,he=-1);let $=S.m<2?0:S.halt?xi.dom:(S.m===4||S.m===3&&S.e>.6?xi.epischF:xi.sanftF)[M],te=ut[$],ie=Ji(te);if(m===0&&$!==he&&Qt($,h),m===0){let H=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(H-_n)>.04&&(_n=H,Tr(S.m===5?.5:1.1))}if(S.m===0)m===0&&j(ie,.04,h);else if(S.m===1)m===0&&(j(ie,.06+.08*T,h),ae(te+12,.02+.014*gn,h,N*7,.3),ae(te+19,.01+.01*gn,h,N*7,.4));else if(S.m===2||S.m===5){let H=S.m===2&&Be===3,Ne=S.m===5?.5*R:Be===2?1.1:.74+.035*je,dt=(.5+.5*T)*Ne;m===0&&(ae(te+12,.022*dt,h,N*7.6,.3,3.6),H&&j(ie,(.05+.07*T)*Ne,h),U?Qr(xi.sanft[g],h,(.044+.03*T)*Ne,0,0,H&&je>=4?.4:0,3.2):Qr(xi.sanft[g],h,(.052+.03*T)*Ne,1,0,0)),U?(T>.1||H)&&yt(te+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Ne,h):(m%2===0&&xi.tasten[$].forEach(sn=>Hr(sn,(.014+.012*T)*Ne*(m===0?1.2:.85),h,N*1.8)),H&&je>=4&&T>.1&&yt(te+(m%2?12:0),(.008+.02*T)*Ne,h))}else if(S.m===3){let H=S.e,Ne=(.5+.5*T)*(1.15+.5*H),dt=1-p(.15,.55,H);m===0||m===4||H>.6&&(m===3||m===6)?j(ie,((m===0?.1:.06)+.16*H)*Ne,h):S.halt&&j(ie,(.05+.5*(H-.72))*Ne,h),H>.93&&j(ie,(.04+.45*(H-.72))*Ne,h+N/2),yt(te+(m%2?12:0),(.028+.06*H)*Ne,h),H>.5&&(ii((.008+.03*H)*Ne,h),H>.8&&ii((.006+.02*H)*Ne,h+N/2)),!U&&m%2===0&&!S.halt&&xi.tasten[$].forEach(sn=>Hr(sn,.02*Ne*(m===0?1.2:.85),h,N*1.8)),m===0&&(ae(te+12,(.03+.03*H)*Ne,h,N*7.6,.25,4),S.halt?xi.halt.forEach((sn,Pn)=>ae(sn,(.045+.04*H)*Ne*(Pn===2?1:.8),h,N*7.6,.1)):U?(dt>.05&&Qr(xi.sanft[g],h,(.04+.025*T)*dt,0,0,0,3.2),H>.6?Qr(xi.episch[M],h,(.03+.05*H)*Ne,0,.5,0):H>.3?Qr(r3(xi.episch[M%2]),h,(.036+.04*H)*Ne,0,0,0,4):M%2===0&&Qr([[50,0,1],[55,1,3]],h,(.034+.03*H)*Ne,0,0,0,4)):(Qr(xi.sanft[g],h,.056*Ne,1,0,0),H>.45?Qr(xi.sanft[g],h,(.02+.05*H)*Ne,0,H>.7?.5:0,0):H>.12&&Qr([[xi.sanft[g][0][0]-12,0,2]],h,(.03+.03*H)*Ne,0,0,0,4)))}else{let H=S.e,Ne=ge===1&&Tn,dt=(.3+.7*T)*(.6+H),sn=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(j(ie,(m===0?.2:.06+.3*(H-.5))*dt,h),H>.93&&j(ie,(.05+.3*(H-.5))*dt,h+N/2)):sn&&j(ie,.34*sn*dt,h),m===0&&(Ne||H>.7)&&ie-12>=28&&j(ie-12,.16*dt,h),yt(te+(m%2?12:0),(.03+.05*H)*dt,h),H>.55&&yt(te+12+[0,7,12,7][m%4],(.018+.03*H)*dt,h),H>.8&&yt(te+(m%2?0:12),(.02+.03*H)*dt,h+N/2),H>.6&&(m%2&&ii((.01+.03*H)*dt,h),H>.85&&ii((.008+.02*H)*dt,h+N/2)),!U&&m%2===0&&xi.tasten[$].forEach(Pn=>Hr(Pn,.02*dt,h,N*1.8)),m===0&&(ae(te+12,(.026+.02*H)*dt,h,N*7.6,.2,4.5),S.halt?xi.halt.forEach((Pn,Qi)=>{ae(Pn,(.045+.035*H)*dt,h,N*7.6,.1),Qi===2&&ae(Pn+12,(.03+.03*H)*dt,h,N*7.6,.1)}):Qr(xi.episch[g],h,(.05+.05*H)*dt,0,Ne||H>.5?.55:0,Ne||H>.66?.5:0))}me++}function a3(h,m,g){let M=N*2,S=xi.klang,T=Ji(ut[0]);h==="ring"?(ri(g),kn(g),me=0,ge=0,Ee=g+.03,Qt(0,g),xi.tasten&&S.slice(0,6).forEach((R,U)=>Hr(R,.034,g+.03+U*.09,3)),S.slice(0,6).forEach((R,U)=>ae(R,(.06-.004*U)*(xi.tasten?.6:1),g+.02+U*.06,M*4.5,.35,3.8)),j(T,.28,g+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),ep(g)):h==="zuenden2"?(fn=1,ri(g),kn(g),je=0,Be=3,me=0,ge=0,Ee=g+.03,Qt(0,g),j(T,.24,g+.02),ae(S[0],.042,g+.02,M*4,.12,4),ae(S[1],.03,g+.02,M*4,.12,4)):h==="bruch"?(ri(g),kn(g),fn=xi.hub,Be=5,Zn=0,me=0,ge=0,Tn=!0,Ee=g+.02,$t=Math.max($t,.8),ct=g+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>ae(R[0],R[1],g+.015,M*3.2,.045,R[2])),T-12>=28&&j(T-12,.2,g+.015),Jr(g,.04)):h==="werk"&&(ri(g),kn(g),Zn=m+1,me=0,ge=0,Tn=!1,Ee=g+4*M,ct=0,_n=.42,Tr(.45),Qt(0,g),S.forEach((R,U)=>ae(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][U],g+.012,M*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][U])),j(T,.46,g+.012),T-12>=28&&j(T-12,.26,g+.012),xi.glocken.forEach((R,U)=>_t(Ht(R)/fn,[.09,.075,.065,.05][U],.015,5)),Jr(g,.065))}let li=!ze&&!xt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:ba.concat(Bl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},rp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Ja=-99;function sp(h,m,g,M,S){let T=li.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],U=g*(m===0?1.25:m===4?1.1:.8);Hr(R,U,M,N*2.4),S>0&&Hr(R+12,U*S*.7,M,N*2)}function vg(h,m,g,M,S){let T=rp[m%4][g];if(T<0||!(M>0))return;let R=li.tasten[h],U=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];_t(Ht(U)/fn,M,Math.max(0,S-f.currentTime),2.6,cn),Hr(U-12,M*(g%4===0?.55:.4),S,N*3)}function o3(h,m){let g=Math.max(m,Ee);for(;g-N>m+.01;)g-=N;if(g<Vt+N*.9&&(g=Vt+N),g>m+N*6)return;Vt=g;let M=li.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,g-f.currentTime);Hr(M,.09,g,1.7),Hr(M-12,.04,g,1.5),_t(Ht(M+12)/fn,.075,S,3.2),_t(Ht(M+19)/fn,.028,S+N,2.4),h>=7&&_t(Ht(M+24)/fn,.03,S+2*N,3.2),j(Ji(ut[he]||ut[0]),.06,g)}function l3(h){let m=me%8,g=(me>>3)%8,M=g%4;m===0&&g===0&&ge++;let S=ip(),T=$t,R=1-.7*vn,U=Be===5?li.hub:1;fn!==U&&m===0&&(fn=U,he=-1);let V=S.m===3&&S.e>.55,$=S.m<2?0:S.halt||V?li.dom:li.folge[M],te=ut[$],ie=Ji(te);if(m===0&&$!==he&&Qt($,h),m===0){let H=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(H-_n)>.03&&(_n=H,Tr(S.m===5?.5:1.1))}if(S.m===0)m===0&&j(ie,.04,h);else if(S.m===1)m===0&&(j(ie,.05+.07*T,h),ae(te+12,.018+.012*gn,h,N*7,.3,3.4)),m%2===0&&gn>.3&&Hr(li.tasten[0][(m>>1)%3],.01+.014*gn,h,N*2.4);else if(S.m===2){let H=Be===3,Ne=H?.82+.04*je:.9,dt=(.6+.4*T)*Ne;sp($,m,(.02+.012*T)*Ne,h,0),m===0&&(ae(te+12,.02*dt,h,N*7.6,.3,3.4),H&&j(ie,(.05+.06*T)*Ne,h),Qr(li.mel[g],h,(.056+.028*T)*Ne,li.wie,li.wie?H&&je>=4?.35:0:H&&je>=6?.4:0,li.wie||H&&je>=3?.4:.22,3.2)),H&&je>=2&&yt(te+(m%2?12:0),(.006+.004*je+.016*T)*Ne,h),H&&je>=5&&m===4&&j(ie,.045*Ne,h)}else if(S.m===3){let H=S.e,Ne=(.55+.45*T)*(1.15+.75*H)*(li.wie?1.35:1);if(m===0||m===4||H>.5&&(m===3||m===6)?j(ie,((m===0?.12:.07)+.16*H)*Ne,h):H>.72&&j(ie,(.04+.5*(H-.72))*Ne,h),H>.86&&j(ie,(.04+.45*(H-.72))*Ne,h+N/2),yt(te+(m%2?12:0),(.03+.06*H)*Ne,h),H>.4&&yt(te+12+[0,7,12,7][m%4],(.012+.035*H)*Ne,h),H>.82&&yt(te+(m%2?0:12),(.02+.03*H)*Ne,h+N/2),H>.3&&(ii((.01+.03*H)*Ne,h),H>.6&&ii((.006+.022*H)*Ne,h+N/2)),sp($,m,(.022+.014*H)*Ne,h,H>.3?H:0),!V)m===0&&(ae(te+12,(.03+.03*H)*Ne,h,N*7.6,.25,3.8),Qr(li.mel[g],h,(.06+.04*H)*Ne,li.wie,li.wie?0:.3+.5*H,.4,3.4),li.wie&&H>.15&&Qr(li.mel[g],h,(.02+.07*H)*Ne,0,H>.35?.5:0,0,3.4));else{let dt=Math.min(3,Math.floor((H-.55)/.45*4));if(dt!==ln||m===0&&h-kt>N*3.5){let sn=dt!==ln,Pn=N*(sn&&m?5:7.5),Qi=li.steig[dt];ln=dt,kt=h,ae(Qi,(.065+.045*H)*Ne,h,Pn,.1),ae(Qi-12,(.04+.03*H)*Ne,h,Pn,.1,4.2),sn&&_t(Ht(Qi+12)/fn,.04,Math.max(0,h-f.currentTime),2.4,cn),dt>=2&&ae(li.halt[0]-12,.04*Ne,h,Pn,.12,4),dt===3&&li.halt.forEach(F3=>ae(F3,.044*Ne,h,Pn,.12))}}}else if(S.m===4){let H=S.e,Ne=ge===1&&Tn,dt=(.3+.7*T)*(.75+1.25*H),sn=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][m];S.halt?(j(ie,(m===0?.2:.06+.3*(H-.5))*dt,h),H>.93&&j(ie,(.05+.3*(H-.5))*dt,h+N/2)):sn&&j(ie,.34*sn*dt,h),m===0&&(Ne||H>.7)&&ie-12>=28&&j(ie-12,.16*dt,h),yt(te+(m%2?12:0),(.03+.05*H)*dt,h),H>.55&&yt(te+12+[0,7,12,7][m%4],(.018+.03*H)*dt,h),H>.8&&yt(te+(m%2?0:12),(.02+.03*H)*dt,h+N/2),H>.6&&(m%2&&ii((.01+.03*H)*dt,h),H>.85&&ii((.008+.02*H)*dt,h+N/2)),S.halt||sp($,m,.026*dt,h,.7),m===0&&(ae(te+12,(.02+.014*H)*dt,h,N*7.6,.2,3.6),S.halt?li.halt.forEach((Pn,Qi)=>{ae(Pn,(.045+.035*H)*dt,h,N*7.6,.1),Qi===2&&ae(Pn+12,(.03+.03*H)*dt,h,N*7.6,.1)}):Qr(li.mel[g],h,(.052+.05*H)*dt,0,Ne||H>.5?.55:.25,Ne||H>.66?.5:.28))}else{let H=p(0,8*N,h-Ja),Ne=(.62+.38*T)*R*(.4+.6*H);vg($,g,m,.085*Ne,h),m===0&&(ae(te+12,.019*Ne,h,N*7.6,.4,3.2),Hr(li.tasten[$][0],.032*Ne,h,N*6),Hr(li.tasten[$][2],.022*Ne,h,N*6))}V||(ln=-1),me++}function c3(h,m,g){let M=N*2,S=li.klang,T=Ji(ut[0]);h==="ring"?(ri(g),kn(g),me=0,ge=0,Ee=g+2*M,Qt(0,g),S.slice(1,8).forEach((R,U)=>Hr(R,(li.wie?.05:.04)+.003*U,g+.03+U*.085,3.2)),_t(Ht(S[8])/fn,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,U)=>ae(R,.034-.003*U,g+.02+U*.06,M*4,.35,3.6)),j(T,.26,g+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),o3(m,g)):h==="zuenden2"?(fn=1,ri(g),kn(g),je=0,Be=3,me=0,ge=0,Ee=g+.03,Qt(0,g),j(T,.22,g+.02),ae(S[0],.036,g+.02,M*4,.12,3.8),ae(S[1],.026,g+.02,M*4,.12,3.8)):h==="bruch"?(ri(g),kn(g),fn=li.hub,Be=5,Zn=0,me=0,ge=0,Tn=!0,Ee=g+.02,$t=Math.max($t,.8),ct=g+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>ae(R[0],R[1],g+.015,M*3.2,.045,R[2])),T-12>=28&&j(T-12,.2,g+.015),Jr(g,.04)):h==="werk"&&(ri(g),kn(g),Zn=m+1,me=0,ge=0,Tn=!1,Ee=g+2*M,ct=0,Ja=g,_n=.1,Tr(.45),Qt(0,g),S.forEach((R,U)=>ae(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][U],g+.012,M*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][U])),j(T,.46,g+.012),T-12>=28&&j(T-12,.26,g+.012),li.glocken.forEach((R,U)=>_t(Ht(R)/fn,[.09,.075,.065,.05][U],.015,5)),Jr(g,.065))}let xg=Math.pow(2,2/12);function u3(h,m){let g=Math.max(m,Ee);for(;g-N>m+.01;)g-=N;if(g<Vt+N*.9&&(g=Vt+N),g>m+N*6)return;Vt=g;let M=li.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,g-f.currentTime);ae(M,.062,g,.9,.025,5),ae(M-12,.03,g,.8,.03,4.4),_t(Ht(M+12)/fn,.07,S,2.8),h>=7&&_t(Ht(M+19)/fn,.03,S+N,2.6),j(Ji(ut[he]||ut[0]),.09,g)}function h3(h){let m=me%8,g=(me>>3)%8,M=g%4;m===0&&g===0&&ge++;let S=ip(),T=$t,R=1-.7*vn,U=Be===5&&Zn>=2?xg:1;fn!==U&&m===0&&(fn=U,he=-1);let V=Be===4&&zn>.55,$=Be===5&&S.m===4&&S.halt,te=Be===0||Be===2?0:V||$?1:M,ie=ut[te];if(m===0&&te!==he&&Qt(te,h),m===0){let H=Be<4?.45:Be===4?.4+.22*zn:S.m===4?.34+(lt?.32:.22)*S.e:.12;Math.abs(H-_n)>.03&&(_n=H,Tr(S.m===5?.5:1.1))}if(Be===0)m===0&&j(41,.04,h);else if(Be===1)m===0&&(j(ie,.07+.1*T,h),ae(ie+12,.023+.016*gn,h,N*7,.3),ae(ie+19,.011+.01*gn,h,N*7,.4)),T>.12&&yt(ie+(m%2?12:0),.02+.035*T,h);else if(Be===2){let H=p(W.ring[0],W.zuend,Cn);m%2===0&&j(m%4?36:41,.06+.2*H,h),yt(41+(m%2?12:0),.03+.05*H,h),m===0&&ae(60,.04+.03*H,h,N*7,.2)}else if(Be===3){let H=.86+.035*je;m===0?j(ie,(.14+.1*T)*H,h):m===4&&j(ie,(.06+.06*T)*H,h),yt(ie+[0,12,7,12][m%4],(.028+.04*T)*H,h),m===0&&(ae(ie+12,.02*H,h,N*7.5,.25,3.6),cr(M,h,N*2,(.056+.03*T)*H,g===0||je>=3,lt&&je>=6,ba))}else if(Be===4){let H=zn,Ne=lt?1.08+.32*H:1;m===0||m===4||H>.5&&(m===3||m===6)?j(ie,((m===0?.2:.12)+.14*H)*Ne,h):H>.72&&j(36,(.05+.5*(H-.72))*Ne,h),H>.84&&j(36,(.04+.45*(H-.72))*Ne,h+N/2),yt(ie+(m%2?12:0),(.045+.05*H)*Ne,h),H>.3&&(ii(.012+.035*H,h),ii(.008+.025*H,h+N/2)),lt&&H>.4&&yt(ie+12+[0,7,12,7][m%4],(.018+.04*H)*Ne,h+N/2);let dt=Math.min(3,Math.floor(H*4));if(dt!==ln||m===0&&h-kt>N*3.5){let sn=dt!==ln,Pn=N*(sn&&m?5:7.5),Qi=[67,72,74,76][dt];ln=dt,kt=h,ae(Qi,(.06+.04*H)*Ne,h,Pn,.1),lt&&(ae(Qi-12,(.04+.03*H)*Ne,h,Pn,.1,4.4),dt>=1&&ae(48,.04*Ne,h,Pn,.12,4.6),sn&&j(36,.3*Ne,h)),dt===3&&(ae(72,.042*Ne,h,Pn,.12),ae(67,.042*Ne,h,Pn,.12),ae(60,.036*Ne,h,Pn,.12),lt&&ae(79,.03*Ne,h,Pn,.12))}}else if(S.m===4){let H=S.e,Ne=ge===1&&Tn&&g<4,dt=g<4,sn=(.3+.7*T)*R*(lt?.82+.78*H:.72+.62*H),Pn=[.42,0,0,H>.5?.22:.14,.28,0,.2,H>.7?.24:.1][m];$?(j(36,(m===0?.22:.06+.34*(H-.5))*sn,h),(H>.93||lt)&&j(36,(.04+.3*(H-.5))*sn,h+N/2)):Pn&&j(ie,Pn*1.1*sn,h),m===0&&!$&&(Ne||H>.7||lt)&&j(ie-12,.17*sn,h),yt(ie+[0,12,7,12][m%4],(.03+.05*H)*sn,h),H>(lt?.5:.62)&&yt(ie+12+[0,7,12,7][m%4],(.016+.03*H)*sn,h+N/2),H>.6&&(m%2&&ii((.01+.03*H)*sn,h),H>.85&&ii((.008+.02*H)*sn,h+N/2)),m===0&&(ae(ie+12,(.026+.02*H)*sn,h,N*7.5,.2,4.5),lt&&ae(ie+19,(.014+.014*H)*sn,h,N*7.5,.25,4.2),$?([60,64,67].forEach(Qi=>ae(Qi,(.045+.035*H)*sn,h,N*7.5,.1)),ae(76,(.03+.03*H)*sn,h,N*7.5,.1),lt&&ae(79,(.024+.02*H)*sn,h,N*7.5,.1)):cr(M,h,N*2,(.05+.042*H)*sn,dt||Ne,!dt||Ne||lt&&H>.5,dt?ba:Bl))}else{let H=p(0,8*N,h-Ja),Ne=(.62+.38*T)*R*(.4+.6*H);vg(te,g,m,(lt?.078:.068)*Ne,h),m===0&&(ae(ie+12,.021*Ne,h,N*7.6,.4,3.2),ae(ie+24,.011*Ne,h,N*7.6,.5,3.2))}Be!==4&&(ln=-1),me++}function f3(h,m,g){let M=N*2;if(h==="ring")li.klang.slice(0,6).forEach((S,T)=>Hr(S,.034,g+.03+T*.09,3)),li.klang.slice(0,6).forEach((S,T)=>ae(S,(.05-.004*T)*.7,g+.02+T*.06,M*4,.35,3.8)),j(41,.26,g+.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),u3(m,g);else if(h==="zuenden2")fn=1,ri(g),kn(g),je=0,Be=3,me=0,ge=0,Ee=g+.03,$t=Math.max($t,.7),ct=g+4*M,j(29,.28,g+.02);else if(h==="bruch"){let S=g+(lt?4:2)*M;if(fn=1,ri(g),kn(g),Be=5,Zn=0,me=0,ge=0,Tn=!0,Ee=S,$t=Math.max($t,lt?.85:.8),ct=S+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),!lt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ae(T[0],T[1],g+.015,M*2.3,.045,T[2])),j(41,.3,g+.015),j(41,.15,g+M),yt(41,.07,g+M),j(48,.2,g+1.5*M),yt(48,.08,g+1.5*M),j(48,.25,g+1.75*M),yt(53,.09,g+1.75*M),Ma(.035,g+.9*M,1.05*M);else{_n=.66,Tr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ae(R[0],R[1],g+.015,M*1.8,.045,R[2])),j(41,.34,g+.015),j(29,.22,g+.015),Jr(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let U=g+R[1]*M;ae(R[0],R[3],U,R[2]*M*.95,.04,4.6),ae(R[0]-12,R[3]*.6,U,R[2]*M*.95,.05,4.6),j(R[0]===60?36:41,.2+.06*R[1],U),yt(R[0]-24,.07,U)}),ae(53,.04,g+2*M,M*.95,.05,5),ae(41,.04,g+2*M,M*.95,.05,5.5);let T=g+3*M;Qt(1,T),ae(72,.09,T,M*.98,.04,4.4),ae(60,.05,T,M*.98,.05,4.6),[36,48,55,64].forEach(R=>ae(R,.04,T,M*.98,.05,5));for(let R=0;R<4;R++)j(36,.14+.07*R,T+R*N/2),yt(36+(R%2?12:0),.06+.012*R,T+R*N/2);Ma(.04,T+.05,M*.9)}}else h==="werk"&&(ri(g),kn(g),Zn=m+1,fn=m?xg:1,me=0,ge=0,Tn=!1,Ee=g+2*M,ct=0,Ja=g,_n=.12,Tr(.45),Qt(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ae(S[0],S[1]*(lt?1.12:1),g+.012,M*2.6,.04,S[2])),j(41,.42,g+.012),j(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>_t(Ht(S[0])/fn,S[1],.015,4.5)),Jr(g,.06))}let ur=Me?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:ba.concat(Bl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][rn-1]:null;function wr(h,m,g){let M=ur.pc[h],S=[];for(let T=m;T<=g;T++)M.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function _g(h,m,g,M){let S=ur.pc[h];return wr(h,m,g).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,M)}function jr(h,m,g,M,S){if(cn.length>80){let sn=f?f.currentTime:0;cn=cn.filter(Pn=>Pn.bis>sn)}if(!De||de||!(m>0))return;m*=1.5;let T=Re(g),R=Ht(h),U=S||.25,V=Math.max(.4,M||2),$=f.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(m,T+U),$.gain.setTargetAtTime(1e-4,T+V,.4);let te=f.createBiquadFilter();te.type="lowpass",te.frequency.value=Math.min(2800,R*5),te.Q.value=.3;let ie=f.createBiquadFilter();ie.type="peaking",ie.frequency.value=780,ie.Q.value=1.4,ie.gain.value=7;let H=f.createBiquadFilter();H.type="peaking",H.frequency.value=1180,H.Q.value=1.8,H.gain.value=5,te.connect(ie),ie.connect(H),H.connect($),(u?[-7,7]:[-10,0,10]).forEach(function(sn){let Pn=f.createOscillator(),Qi=f.createGain();Pn.type="sawtooth",Pn.frequency.value=R,Pn.detune.value=sn,Qi.gain.value=u?.5:.36,Pn.connect(Qi),Qi.connect(te),Pn.start(T),Pn.stop(T+V+1.8)});let Ne=f.createGain();$.connect(Ne),cn.push({g:Ne,von:T,bis:T+V+1.8});let dt=f.createGain();dt.gain.value=.45,Ne.connect(dt),dt.connect(I),Ne.connect(q)}function hr(h,m){if(!De||de||!(h>0))return;h*=1.5;let g=Re(m),M=f.createOscillator(),S=f.createGain();M.type="sine",M.frequency.value=Ht(ur?ur.tr:29),S.gain.setValueAtTime(1e-4,g),S.gain.exponentialRampToValueAtTime(h,g+.006),S.gain.exponentialRampToValueAtTime(1e-4,g+.95);let T=f.createGain();T.gain.value=.3,M.connect(S),S.connect(I),S.connect(T),T.connect(q),M.start(g),M.stop(g+1);let R=f.createBufferSource(),U=f.createBiquadFilter(),V=f.createGain();R.buffer=Nr,U.type="lowpass",U.frequency.value=520,U.Q.value=.6,V.gain.setValueAtTime(h*.9,g),V.gain.exponentialRampToValueAtTime(1e-4,g+.28),R.connect(U),U.connect(V),V.connect(I),V.connect(T),R.start(g),Or(S,g,g+1),Or(V,g,g+.3)}function Vr(h,m,g,M){if(!De||de||!(h>0))return;let S=Re(m),T=g||2.6,R=f.createBufferSource(),U=f.createBiquadFilter(),V=f.createBiquadFilter(),$=f.createGain();R.buffer=kr,R.loop=!0,U.type="highpass",U.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,$.gain.setValueAtTime(1e-4,S),M?($.gain.exponentialRampToValueAtTime(h,S+M),$.gain.exponentialRampToValueAtTime(1e-4,S+M+.08)):($.gain.exponentialRampToValueAtTime(h,S+.012),$.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(U),U.connect(V),V.connect($),$.connect(I),$.connect(q),R.start(S),R.stop(S+(M?M+.2:T+.1)),Or($,S,S+(M||T))}function Sa(h,m,g,M){if(!De||de||!(m>0))return;m*=2;let S=Re(g),T=Ht(h),R=f.createGain(),U=f.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(m,S+.006),R.gain.exponentialRampToValueAtTime(m*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+N*.9),U.type="lowpass",U.Q.value=2,U.frequency.value=Math.min(3e3,500+2400*(M||.3)),U.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(te){let ie=f.createOscillator(),H=f.createGain();ie.type=te[0],ie.frequency.value=T,ie.detune.value=te[1],H.gain.value=te[2],ie.connect(H),H.connect(U),ie.start(S),ie.stop(S+N+.1)});let V=f.createGain();V.gain.value=.5,R.connect(V),V.connect(I);let $=f.createGain();$.gain.value=.5,R.connect($),$.connect(q),Or(R,S,S+N)}function yg(h,m,g){let M=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();M.buffer=kr,M.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(g,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),M.connect(S),S.connect(T),T.connect(I),T.connect(q),M.start(h),M.stop(m+.15)}function d3(h,m){let g=Ee;for(;g-N>m+.14;)g-=N;for(;g<m+.14;)g+=N;if(g<Vt+2*N&&(g=Vt+2*N),g>m+6*N)return;Vt=g;let M=Math.max(0,me+Math.round((g-Ee)/N)),S=Be===3?(M>>3)%4:he>=0&&he<4?he:0,T=wr(S,55,86),R=T[Math.min(T.length-1,h)],U=ut[S],V=ur.stil;yg(m,g,.028+.004*h),j(Ji(U),.1+.01*h,g),V!=="weite"&&hr(.08+.012*h,g),jr(R,.05+.004*h,g,N*6,.03),jr(R-12,.024,g,N*6,.05),ae(R,.03+.003*h,g,N*3,.05,3),V==="trailer"&&ae(Ji(U)+12,.05,g,N*2.5,.03,3.4),V==="puls"&&(Sa(R,.05,g,.6),Sa(R-12,.035,g+N,.4)),Jr(g,.012+.002*h)}function Qa(h,m,g,M,S,T){let R=ur.stil;if(R==="trailer")yt(M+12+L0[m],S*jd[m],h),T&&yt(M+12+L0[m],S*.5,h+N/2);else if(R==="puls"){let U=wr(g,57,76),V=.25+Math.min(.45,S*8);Sa(U[[0,1,2,1,3,2,1,2][m]%U.length],S*(m%4===0?1.25:1),h,V),T&&Sa(U[[2,3,1,3,4,3,2,0][m]%U.length],S*.7,h+N/2,V)}else R==="weite"?(yt(M+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&yt(M+24,S*.4,h+N/2)):(yt(M+[0,12,7,12][m%4],S,h),T&&yt(M+12+[0,7,12,7][m%4],S*.55,h+N/2))}function Mg(h,m,g,M,S){let T=N*2;ur.mel[h%8].forEach(function(R){let U=m+R[1]*T,V=R[2]*T*.95,$=R[0]+ur.okt;ae($,g,U,V,.06,ur.hf),M&&ae($-12,g*M,U,V,.06,4.2),S&&ae($+12,g*S,U,V,.08,3),ur.stil==="puls"&&S&&Sa(R[0],g*.5,U,.5)})}function p3(h,m,g,M,S,T){let R=.8+.03*je,U=Ji(S);if(m===0?j(U,(.12+.08*T)*R,h):m===4&&je>=2&&j(U,(.05+.05*T)*R,h),je>=4&&m===0&&hr(.08*R,h),je>=6&&m===4&&hr(.05*R,h),Qa(h,m,M,S,(.012+.0035*je+.014*T)*R,je>=5),je>=6&&m%2&&ii(.008+.002*je,h),m===0){let V=wr(M,55,86),$=Math.min(je,u?3:6);for(let te=Math.max(0,je-$);te<je;te++)jr(V[Math.min(V.length-1,te)],.012+.0015*je,h,N*7.6,.2);ae(S+12,.018*R,h,N*7.5,.25,3.4),Mg(g,h,(.042+.022*T)*R,je>=7?.4:0,0)}}function m3(h,m,g){let M=ur.dom,S=ut[M],T=Ji(S),R=1+.7*g,U=ur.stil;if((m%2===0||g>.35)&&j(T,((m===0?.16:m%2?.05:.09)+.14*g)*R,h),g>.62&&j(T,(.03+.3*(g-.62))*R,h+N/2),g>.86&&(j(T,(.03+.3*(g-.62))*R,h+N/4),j(T,(.03+.3*(g-.62))*R,h+3*N/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&hr((.1+.14*g)*R,h),yt(S+(m%2?12:0),(.03+.05*g)*R,h),g>.3&&yt(S+12+[0,7,12,7][m%4],(.014+.035*g)*R,h+N/2),U==="puls"){let $=wr(M,57,76);Sa($[m%$.length],(.02+.04*g)*R,h,.3+.6*g),g>.4&&Sa($[(m+2)%$.length],(.015+.03*g)*R,h+N/2,.3+.6*g)}g>.25&&(ii((.008+.03*g)*R,h),g>.55&&ii((.006+.022*g)*R,h+N/2));let V=Math.min(3,Math.floor(g*4));if(V!==ln||m===0&&h-kt>N*3.5){let $=V!==ln,te=N*($&&m?5:7.5),ie=ur.steig[V];ln=V,kt=h,ae(ie,(.055+.04*g)*R,h,te,.08,3.6),ae(ie-12,(.035+.03*g)*R,h,te,.08,4),$&&(j(T,.22*R,h),hr(.16*R,h))}m===0&&(wr(M,55,84).slice(0,u?3:6).forEach(($,te)=>jr($,(.014+.03*g)*(1-.06*te),h,N*7.8,.15)),ae(S,(.03+.03*g)*R,h,N*7.6,.1,4.2),g>.5&&Vr(.008+.045*(g-.5),h,0,N*7.9))}function g3(h,m,g,M,S,T){let R=ut[M],U=Ji(R),V=ur.stil,$=(.6+.4*$t)*(1.05+.6*S)*(T?1.2:1),te=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];te[m]&&hr(.16*te[m]*$,h),V==="trailer"&&S>.7&&m===7&&(hr(.07*$,h),hr(.1*$,h+N/2));let ie=[.32,0,0,.12,.22,0,.16,.1][m];V==="puls"?m%4===2&&j(U,.12*$,h):ie&&j(U,ie*$,h),m===0&&U-12>=28&&j(U-12,(T?.2:.12)*$,h),Qa(h,m,M,R,(.03+.03*S)*$,!0),(V==="puls"||S>.6)&&m%2&&ii((.01+.02*S)*$,h),m===0&&(wr(M,55,84).slice(0,u?3:6).forEach((H,Ne)=>jr(H,(.018+.022*S)*$*(1-.06*Ne),h,N*7.8,.12)),ae(R,(.035+.02*S)*$,h,N*7.6,.1,4.4),ae(R+7,(.02+.012*S)*$,h,N*7.6,.12,4),V==="trailer"&&g%2===0&&ae(U,.05*$,h,N*3,.03,3.2),Mg(g,h,(.055+.035*S)*$,.55,S>.55||T?.3:0),g%4===0&&Vr((T&&g===0?.045:.02)*$,h,2.4)),m===6&&g%4===3&&Vr(.012+.02*S,h,0,N*1.9)}function v3(h,m,g,M,S){let T=p(0,8*N,h-Ja),R=(.62+.38*$t)*(1-.7*vn)*(.4+.6*T),U=rp[g%4][m];if(U>=0){let V=wr(M,74,92);_t(Ht(V[U%V.length])/fn,.055*R,Math.max(0,h-f.currentTime),2.6,cn)}m===0&&(ae(S+12,.018*R,h,N*7.6,.4,3.2),wr(M,60,72).slice(0,3).forEach(V=>jr(V,.011*R,h,N*7.6,.5))),ur.stil==="puls"&&m%2===0&&Sa(wr(M,57,70)[(m>>1)%3],.012*R,h,.2)}function x3(){let h=Cn;if(h<W.werk1[0]-.01?Zn=0:h>W.werk2[1]+.012?Zn=2:h>W.werk1[1]+.012?Zn=h<W.werk2[0]-.01?1:Math.max(1,Zn):Zn=Math.min(1,Zn),Be<4)return{m:Be,e:0,bau:-1};if(Be===4)return{m:3,e:zn,bau:zn};if(Zn===0){let m=y((h-Oe)/(tp-Oe),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(Zn===1&&h>W.werk1[2]){let m=y((h-W.werk1[2])/(np-W.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let ap=-1;function _3(h){let m=x3();me%8===0&&m.m===6&&ap===5&&(me=0,ge=0,hr(.2,h),j(Ji(ut[0]),.2,h),Vr(.03,h,2.4)),ap=m.m;let g=me%8,M=(me>>3)%8,S=M%4,T=$t;g===0&&M===0&&ge++,fn!==1&&g===0&&(fn=1,he=-1);let R=Be===0||Be===2?0:m.bau>=0?ur.dom:S,U=ut[R];if(g===0){let V=Be<3?.4:Be===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(V-_n)>.03&&(_n=V,Tr(m.m===5?.5:1.1))}if(g===0&&R!==he&&Qt(R,h),Be===0)g===0&&j(Ji(ut[0]),.04,h);else if(Be===1)g===0&&(j(Ji(U),.06+.08*T,h),ae(U+12,.02+.014*gn,h,N*7,.3,3.2),jr(U+24,.008+.01*gn,h,N*7.6,.5)),T>.12&&g%2===0&&yt(U+12,.015+.025*T,h);else if(Be===2){let V=p(W.ring[0],W.zuend,Cn),$=ut[ur.dom];g%2===0&&j(Ji(g%4?$:U),.06+.18*V,h),yt(U+(g%2?12:0),.025+.045*V,h),g===0&&(ae(U+19,.035+.03*V,h,N*7,.2,3.2),jr(U+24,.012+.015*V,h,N*7.6,.4))}else Be===3?p3(h,g,M,R,U,T):m.bau>=0?m3(h,g,m.bau):m.m===4||m.m===6?g3(h,g,M,R,m.e,ge===1&&Tn&&M<4):v3(h,g,M,R,U);m.bau<0&&(ln=-1),me++}function y3(h,m,g){let M=N*2,S=ur.stil,T=ut[0],R=Ji(T),U=R-12>=28?R-12:R;if(h==="ring")wr(0,T+12,T+36).slice(0,6).forEach((V,$)=>{ae(V,.032-.003*$,g+.02+$*.07,M*3.5,.3,3.4),jr(V+12,.022,g+.05+$*.09,M*3.5,.4)}),j(R,.24,g+.02),Jr(g+.02,.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),d3(Math.min(7,m),g);else if(h==="zuenden2")fn=1,ri(g),kn(g),je=0,Be=3,me=0,ge=0,Ee=g+.03,$t=Math.max($t,.7),ct=g+4*M,j(U,.28,g+.02),hr(.16,g+.02);else if(h==="bruch"){let V=S==="puls"?1:S==="trailer"?2:4,$=g+V*M,te=g+.015;if(fn=1,ri(g),kn(g),Be=5,Zn=0,me=0,ge=0,Tn=!0,Ee=$,$t=Math.max($t,.85),ct=$+8*M,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),_n=.6,Tr(.25),_g(0,U,T+40,u?7:10).forEach((ie,H)=>ae(ie,H<2?.042:.03,te,M*Math.max(1.6,V*.95),.04,ie<50?5:4)),wr(0,T+12,T+40).slice(0,u?4:7).forEach(ie=>jr(ie,.03,te,M*Math.max(1.5,V*.95),.04)),hr(.5,te),j(R,.36,te),U!==R&&j(U,.24,te),Vr(.07,te,3.4),Jr(g,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(H){let Ne=g+H[1]*M;ae(H[0],H[3],Ne,H[2]*M*.95,.04,4.6),ae(H[0]-12,H[3]*.6,Ne,H[2]*M*.95,.05,4.6),j(H[0]===60?36:41,.2+.06*H[1],Ne),hr(.12+.04*H[1],Ne)});let ie=g+3*M;Qt(1,ie),ae(72,.09,ie,M*.98,.04,4.4),ae(60,.05,ie,M*.98,.05,4.6),[36,48,55,64].forEach(H=>ae(H,.04,ie,M*.98,.05,5)),wr(1,55,79).forEach(H=>jr(H,.022,ie,M*.98,.06));for(let H=0;H<4;H++)j(36,.14+.07*H,ie+H*N/2),yt(36+(H%2?12:0),.06+.012*H,ie+H*N/2);Vr(.05,ie+.02,0,M*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(ie=>ae(ie,.06,te,M*1.9,.05,3));for(let ie=0;ie<4;ie++)hr(.1+.05*ie,g+M+ie*N/2),j(R,.1+.05*ie,g+M+ie*N/2);Vr(.05,g+M,0,M*.97)}else if(S==="puls")wr(0,57,76).slice(0,2).forEach((ie,H)=>Sa(ie,.05,g+M/2+H*N/2,.7)),hr(.14,g+M/2),Vr(.035,g+.1,0,M*.85);else{for(let ie=0;ie<18;ie++)j(R,.05+.016*ie,g+M+ie*N/3);ae(T+12,.05,g+M,M*3,.3,4),ae(T+19,.04,g+M,M*3,.3,4),Vr(.06,g+M,0,M*2.97)}}else if(h==="werk"){ri(g),kn(g),Zn=m+1,fn=1,me=0,ge=0,Tn=!1,Ee=g+2*M,ct=0,Ja=g,_n=.12,Tr(.45),ln=-1,ap=5,Qt(0,g);let V=g+.012;_g(0,T,T+40,u?7:10).forEach($=>ae($,.03,V,M*2.6,.04,$<50?5:3.8)),wr(0,T+12,T+36).slice(0,u?3:5).forEach($=>jr($,.022,V,M*2.2,.04)),hr(.42,V),j(R,.36,V),U!==R&&j(U,.2,V),Vr(.05,V,3),wr(0,76,92).slice(0,4).forEach(($,te)=>_t(Ht($)/fn,[.08,.066,.056,.045][te],.015,4.5)),Jr(g,.06)}}let Er=1,iu=0,Ns=null,op=0,D0=null,z0=null,lp=0,cp=0,bg=0,es=0,ja=0,Uo=-1,Bo=0,M3=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Sg=.585,b3=2,wg=.5,U0=.65;function up(h,m,g){let M=M3[h],S=[];for(let T=m;T<=g;T++)M.indexOf(T%12)>=0&&S.push(T);return S}function S3(){let h=f.createBufferSource(),m=f.createBiquadFilter(),g=f.createBiquadFilter(),M=f.createGain();Ns=f.createGain(),Ns.gain.value=0,h.buffer=kr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,h.connect(m),m.connect(g),g.connect(Ns);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Ns),M.gain.value=.3,Ns.connect(I),Ns.connect(M),M.connect(q),h.start();let R=U=>{let V=f.createGain(),$=f.createBiquadFilter(),te=f.createGain();return V.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(V),U.forEach((ie,H)=>(u?[0]:[-6,6]).forEach(Ne=>{let dt=f.createOscillator(),sn=f.createGain();dt.type="sawtooth",dt.frequency.value=ie,dt.detune.value=Ne,sn.gain.value=[.5,.42,.3][H]*(u?1.6:1),dt.connect(sn),sn.connect($),dt.start()})),te.gain.value=.5,V.connect(te),te.connect(I),V.connect(q),V.tp=$,V};D0=R([73.42,110,146.83]),z0=R([65.41,98,130.81])}function w3(h,m,g){g>.03&&(g>.25||performance.now()-dd<260)?iu=0:iu+=h;let M=iu<.45||m<ct?1:0;Er+=(M-Er)*(1-Math.exp(-h*(M>Er?14:2.6))),!M&&Er<.02&&(Er=0);{let U=Er<.5?1:0;U!==va&&(va=U,!Ue&&De&&I.gain.setTargetAtTime(Ri(),m,U?.9:.22))}let S=Cn;S<W.werk1[0]-.01?Zn=0:S>W.werk2[1]+.012?Zn=2:S>W.werk1[1]+.012?Zn=S<W.werk2[0]-.01?1:Math.max(1,Zn):Zn=Math.min(1,Zn);let T=0;if(es=0,ja=0,Be===3?T=je>=6?.1*(je-5):0:Be===4?T=.3+.7*zn:Be===5&&(Zn===0?(ja=y((S-Sg)/(tp-Sg),0,1),ja>0&&(es=1)):Zn===1?S<=W.werk1[2]?es=2:(es=1,ja=y((S-W.werk1[2])/(np-W.werk1[2]),0,1)):es=2,es===1&&(T=.8*ja)),bg=T,!Ns&&kr&&S3(),Ns){let U=Math.pow(T,1.4)*Er;Math.abs(U-op)>.006&&(op=U,Ns.gain.setTargetAtTime(b3*U*(b>=3?.35:1),m,.1));let V=b>=3?0:1,$=Be===4?Math.pow(y((zn-.15)/.85,0,1),1.2)*Er*V:0,te=es===1?Math.pow(ja,1.3)*Er*V:0;Math.abs($-lp)>.006&&(lp=$,D0.gain.setTargetAtTime(wg*$,m,.09),D0.tp.frequency.setTargetAtTime(420+830*$,m,.09)),Math.abs(te-cp)>.006&&(cp=te,z0.gain.setTargetAtTime(wg*.85*te,m,.09),z0.tp.frequency.setTargetAtTime(420+700*te,m,.09))}let R=es===2?.5:.4+.6*Er;Math.abs(R-_n)>.04&&(_n=R,Tr(.8))}function E3(h,m,g){let M=N/2;Ee<g-.5&&zo(g);let S=Ee+Math.round((g+m-Ee)/M)*M;for(;S<g+.004;)S+=M;S<Vt+N&&(S=Vt+N),Vt=S,je=Math.max(je,Math.min(8,h+1));let T=Math.max(0,me+Math.round((S-Ee)/N)),R=Be===3?(T>>3)%4:he>=0&&he<4?he:0,U=up(R,55,86),V=U[Math.min(U.length-1,h)],$=ut[R];return S-g>.07&&yg(g,S,.02+.003*h),j(Ji($),.1+.01*h,S),hr(.08+.012*h,S),jr(V,.05+.004*h,S,N*6,.03),jr(V-12,.024,S,N*6,.05),ae(V,.03+.003*h,S,N*3,.05,3),Jr(S,.012+.002*h),S-g}function T3(h){let m=me%8,g=(me>>3)%4;m===0&&g===0&&ge++;let M=h<ct?1:Er;if(Sr!=="aus"&&Be===5&&(M<=.08||gg(h,m,g,M))){me++;return}if(Be===5&&es){A3(h,m,M),me++;return}Uo=-1,Bo=0;let S=zn,T=Be===0||Be===2||Be===4&&S>.2,R=T?0:g,U=ut[R],V=$t,$=1-.7*vn;if(M<.03){Be!==4&&(ln=-1),me++;return}if(m===0&&R!==he&&Qt(R,h),Be===0)m===0&&j(38,.04*M,h);else if(Be===1)m===0&&(j(U,(.07+.1*V)*M,h),ae(U+12,(.023+.016*gn)*M,h,N*7,.3)),V>.12&&yt(U+(m%2?12:0),(.02+.035*V)*M,h);else if(Be===2){let te=p(W.ring[0],W.zuend,Cn);m%2===0&&j(m%4?45:38,(.06+.2*te)*M,h),yt(38+(m%2?12:0),(.03+.05*te)*M,h),m===0&&ae(57,(.04+.03*te)*M,h,N*7,.2)}else if(Be===3)m===0?j(U,(.16+.1*V)*M,h):m===4?j(U,(.07+.06*V)*M,h):(je>=6&&m===6||je>=7&&m===3||je>=8&&(m===2||m===7))&&j(U,(.045+.012*(je-5)+.04*V)*M,h),yt(U+(m%2?12:0),(.03+.04*V)*M,h),m===0&&je>=3&&ae(U+12,(.01+.002*je)*M,h,N*7.5,.3),m===0&&je>=[1,3,5,7][g]&&cr(g,h,N*2,(.05+.03*V+.004*je)*M,je>=7);else if(Be===4){let te=(.9+.7*S)*M;m===0||m===4||S>.15&&(m===3||m===6)?j(U,((m===0?.2:.12)+.14*S)*te,h):S>.3&&j(38,U0*(.05+.3*(S-.3))*te,h),S>.55&&j(38,U0*(.04+.4*(S-.55))*te,h+N/2),yt(U+(m%2?12:0),(.045+.05*S)*te,h),S>.45&&yt(U+12+(m%2?0:7),(.012+.03*S)*te,h+N/2),b>=3&&(Tg(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*M,h),b===5&&S>.45&&wa(50,(.03+.3*(S-.45))*M,h+N/2)),S>.3&&(ii((.008+.02*S)*M,h),ii((.005+.015*S)*M,h+N/2));let ie=Math.min(3,Math.floor(S*4));if(ie!==ln||m===0&&h-kt>N*3.5){let H=ie!==ln;ln=ie,kt=h,ae([69,72,74,76][ie],(.06+.04*S)*te,h,N*(H&&m?5:7.5),.1),ae([57,60,62,64][ie],(.03+.025*S)*te,h,N*(H&&m?5:7.5),.1,4),ie===3&&(ae(64,.05*te,h,N*7.5,.12),ae(57,.05*te,h,N*7.5,.12))}}else if(b>=3)I3(h,m,g,M);else{let te=(.25+.75*V)*$*M,ie=[.4,0,0,.16,.28,0,.2,0][m],H=ge===1&&Tn;ie&&(vn<.6||m===0)&&j(U,ie*te,h),H&&m===0&&j(U-12,.19*te,h),vn<.6&&yt(U+(m%2?12:0),(.03+.05*V)*$*M,h),m===0&&(ge%2===1&&vn<.5?cr(g,h,N*2,(.05+.05*V)*$*M,!0,H):ae(U+24,(.035+.02*V)*$*M,h,N*7.5,.25)),ge%2===0&&(m===2||m===5)&&vn<.6&&_t(Ze[4+me*3%6],.03*te,Math.max(0,h-f.currentTime),2)}Be!==4&&(ln=-1),me++}function A3(h,m,g){let M=me>>3,S=$t;if(es===1){if(Bo=0,g<.03)return;let ie=ja;g*=.85+.75*ie,Uo<0&&(kn(h),Qt(3,h)),m%4===0?j(36,((m===0?.15:.09)+.13*ie)*g,h):(m%2===0?ie>.15:ie>.4)&&j(36,U0*(.035+.15*ie)*g,h),ie>.55&&j(36,U0*(.035+.4*(ie-.55))*g,h+N/2),yt(36+(m%2?12:0),(.035+.05*ie)*g,h),ie>.35&&yt(48+(m%2?0:7),(.012+.03*ie)*g,h+N/2),b>=3&&(Tg(ie>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(ie,1.2))*g,h),b===5&&ie>.45&&wa(50,(.03+.25*(ie-.45))*g,h+N/2));let H=Zn?[67,69,70,72]:[62,64,65,67],Ne=Math.min(3,Math.floor(ie*4));if(Ne!==Uo||m===0&&h-kt>N*3.5){let dt=Ne!==Uo,sn=N*(dt&&m?5:7.5);Uo=Ne,kt=h,ae(H[Ne],(.05+.035*ie)*g,h,sn,.1),ae(H[Ne]-12,(.03+.02*ie)*g,h,sn,.1,4),ae(48,(.03+.02*ie)*g,h,sn,.15,4)}return}Uo=-1,m===0&&(Er<.5&&h>=ct?Bo++:Bo=0);let T=Math.max(g,1-p(8,16,Bo)),R=p(0,8*N,h-Ja),U=1.35*(.7+.3*S)*(1-.6*vn)*(.45+.55*R)*T;if(U<.02)return;let V=[2,3,0,1][M%4],$=ut[V],te=(M>>2)%4;if(m===0&&(V!==he&&Qt(V,h),ae($+12,.02*U,h,N*7.6,.4,3.2),ae($+19,.011*U,h,N*7.6,.5,3),M%2===0&&j(Ji($),.045*U,h)),te%2===0){let ie=rp[(M+te)%4][m];if(ie>=0){let H=up(V,74,92);_t(Ht(H[ie%H.length])/fn,.05*U,Math.max(0,h-f.currentTime),2.6,cn)}}else m===0&&(te===1?ba:Bl)[M%4].forEach(ie=>_t(Ht(ie[0]+12)/fn,.055*U,Math.max(0,h+ie[1]*N*2-f.currentTime),3,cn))}function R3(h,m,g){if((h==="bruch"||h==="werk")&&(Ns&&([Ns,D0,z0].forEach(R=>{R.gain.cancelScheduledValues(g),R.gain.setTargetAtTime(0,g,.025)}),op=lp=cp=0),Uo=-1,iu=0),h==="muendung")return je=Math.max(je,Math.min(8,m+1)),!0;if(h==="bruch"&&b>=3){let R=N*2,U=g+2*R,V=g+.015,$=b===4;if(ri(g),kn(g),Be=5,me=0,ge=0,Tn=!0,Ee=U,$t=Math.max($t,.8),ct=U+8*R,ln=-1,mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt($?2:0,g),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((te,ie)=>ae(te,.052-.003*ie,V,R*1.3,.03,3.6)),j($?41:38,.34,V),hr(.4,V),Vr(.05,V,3),b===3)[62,64,65,67,69,70,72,74].forEach((te,ie)=>yt(te,.045+.006*ie,g+R+ie*N/4)),j(45,.2,g+1.5*R),j(45,.25,g+1.75*R);else if(b===4)[[60,1],[62,1.5],[64,1.75]].forEach(te=>{ae(te[0],.06,g+te[1]*R,N*.9,.03,3.4),wa(48,.12+.05*te[1],g+te[1]*R)});else for(let te=0;te<8;te++)wa(te<4?43:50,.07+.025*te,g+R+te*N/4);return Ma(.03,g+.9*R,1.05*R),!0}if(h!=="werk")return!1;let M=N*2,S=g+.012,T=m?.95:.87;return ri(g),kn(g),Zn=m+1,es=2,me=0,ge=0,Tn=!1,Ee=g+2*M,$t=Math.max($t,.6),ct=g+6*M,Ja=g,Bo=0,Qt(2,g),_n=.5,Tr(.5),(b>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ae(R[0],R[1]*T,S,M*(b>=3?1.5:2.6),.04,R[2])),j(41,.4*T,S),b<3&&j(29,.22*T,S),hr(.4*T,S),b>=3&&Vr(.04*T,S,2.6),[77,81,84,89].forEach((R,U)=>_t(Ht(R)/fn,[.085,.07,.06,.045][U]*T,.015,4.5)),Jr(g,.055),!0}function wa(h,m,g){if(!De||de||!(m>0))return;m*=1.4;let M=Re(g),S=Ht(h),T=f.createOscillator(),R=f.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,M),R.gain.exponentialRampToValueAtTime(m,M+.004),R.gain.exponentialRampToValueAtTime(1e-4,M+.42);let U=f.createGain();U.gain.value=.35,T.connect(R),R.connect(I),R.connect(U),U.connect(q),T.start(M),T.stop(M+.45);let V=f.createBufferSource(),$=f.createBiquadFilter(),te=f.createGain();V.buffer=Nr,$.type="bandpass",$.frequency.value=Math.min(1400,S*4),$.Q.value=.8,te.gain.setValueAtTime(m*.8,M),te.gain.exponentialRampToValueAtTime(1e-4,M+.12),V.connect($),$.connect(te),te.connect(I),te.connect(U),V.start(M),Or(R,M,M+.45),Or(te,M,M+.15)}function Nl(h,m,g){if(!De||de||!(m>0))return;m*=3;let M=Re(g),S=Ht(h),T=f.createGain(),R=f.createBiquadFilter(),U=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,M),T.gain.exponentialRampToValueAtTime(m,M+.006),T.gain.exponentialRampToValueAtTime(1e-4,M+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,U.type="highpass",U.frequency.value=140,R.connect(U),U.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(te){let ie=f.createOscillator(),H=f.createGain();ie.type="sawtooth",ie.frequency.value=te[0],ie.detune.value=te[2],H.gain.value=te[1],ie.connect(H),H.connect(R),ie.start(M),ie.stop(M+.22)});let V=f.createGain();V.gain.value=.6,T.connect(V),V.connect(I);let $=f.createGain();$.gain.value=.5,T.connect($),$.connect(q),Or(T,M,M+.22)}function Eg(h,m,g){h.forEach((M,S)=>ae(M,m*(1-.08*S),g,N*.9,.02,3.4))}function Tg(h,m,g){m>.002&&h.forEach(M=>{Nl(M,m,g),Nl(M,m*.85,g+N/2)})}let C3=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],P3={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function I3(h,m,g,M){let S=$t,T=1.25*(1-.7*vn),R=1.4*(.4+.6*S)*T*M,U=ge===1&&Tn,V=U?1.2:1;if(R<.02)return;let $=b===4?[2,3,0,1][g]:g,te=ut[$],ie=Ji(te),H=up($,te+12,te+26);if(m===0&&$!==he&&Qt($,h),b===3){let Ne=[te+12,te+12,te+24,te+12,te+19,te+12,te+24,te+19];vn<.7&&(Nl(Ne[2*m%8],(.03+.03*S)*T*M*(m%4===0?1.3:1),h),Nl(Ne[(2*m+1)%8],(.022+.024*S)*T*M,h+N/2)),(m===0||m===3||m===6)&&wa(m===0?ie+7:ie+12,(m===0?.2:.13)*R*V,h),m===0?j(ie,.28*R*V,h):m===4&&j(ie,.12*R,h),ge%2===1&&vn<.5?m===0&&cr(g,h,N*2,(.05+.045*S)*T*M*V,!0):((m===0||m===3)&&vn<.6&&Eg(H.slice(0,3),(.04+.03*S)*R,h),m===0&&ae(te+24,(.03+.02*S)*T*M,h,N*7.5,.25)),g===3&&m===4&&vn<.6&&Vr(.012+.02*S,h,0,N*3.9)}else if(b===4){if(vn<.7&&(yt(te+12+(m%2?12:0),(.028+.03*S)*T*M,h),Nl(te+24+(m%2?7:0),(.014+.022*S)*T*M,h+N/2)),m===0?j(ie,.26*R*V,h):m===4?j(ie,.14*R,h):(m===2||m===6)&&wa(43,.07*R,h),g%2===1&&m>=6&&vn<.6&&(wa(m===6?43:47,.12*R,h),wa(m===6?45:50,.14*R,h+N/2)),m===0&&g===0&&Vr((U?.035:.02)*R,h,2.4),m===0){let Ne=ge%2?ba:Bl,dt=(.05+.04*S)*T*M*V;Ne[g].forEach(sn=>{let Pn=h+sn[1]*N*2,Qi=sn[2]*N*2*.95;ae(sn[0],dt,Pn,Qi,.05,3.4),ae(sn[0]+12,dt*.3,Pn,Qi,.07,2.6),ge%2&&_t(Ht(sn[0]+12)/fn,dt*.4,Math.max(0,Pn-f.currentTime),2,cn)}),ae(te+19,(.016+.01*S)*T*M,h,N*7.5,.3,3)}}else{let Ne=C3[g];[Ne[2*m],Ne[2*m+1]].forEach((dt,sn)=>{let Pn=P3[dt];Pn&&(vn<.6||dt==="X")&&wa(Pn[0],Pn[1]*R*V,h+sn*N/2)}),m===0&&j(ie,.2*R*V,h),vn<.7&&(yt(te+12+(m%2?7:0),(.03+.03*S)*T*M,h),Nl(te+24,(.014+.02*S)*T*M,h+N/2)),ge%2===1&&vn<.5?m===0&&cr(g,h,N*2,(.05+.04*S)*T*M*V,!0):vn<.6&&g%2===0&&m<2&&Eg([te+(m?31:24),te+(m?24:19)],(.05+.03*S)*R,h),m===0&&g===0&&ge%2===1&&Vr(.025*R,h,2.4)}}function L3(h,m,g){if(h==="station-wirbel"){I0=+m||0;return}if(h==="station-akzent"){l==="s"&&Yx(m,g);return}if(h==="station"){l==="s"&&(Kx(m,g),E&&m!=="aus"&&(es=0));return}if(Me){y3(h,m,g);return}if(xt){f3(h,m,g);return}if(ze){c3(h,m,g);return}if(ke){a3(h,m,g);return}if(l==="t"){t3(h,m,g);return}if(l==="u"){i3(h,m,g);return}if(!(E&&R3(h,m,g))){if(h==="ring"?(ae(45,.05,0,3.2,.3),ae(52,.04,0,3.2,.3),j(45,.22)):h==="muendung"&&(je=Math.max(je,Math.min(8,m+1))),h==="werk"&&l==="r"&&(j(38,.45),j(26,.25),m===0?(Qt(3),[48,55,64].forEach(M=>ae(M,.06,0,3,.1))):(Qt(0),[50,57,62].forEach(M=>ae(M,.06,0,3,.1))),ht=he,Ie=1,Bs=g),l==="r"){if(h==="zuenden2")je=0,Qt(0),j(38,.45),j(26,.28),cr(0,g+.06,.3,.085,!0),Bs=g;else if(h==="muendung"){let M=m%4;Qt(M),j(ut[M],m>=4?.3:.16),cr(M,g+.03,.27,m>=4?.08:.06,m>=4),Bs=g,Ie=0}else if(h==="bruch"){Be=5,Ie=0,ht=0,we=0;let M=.7,S=4*M,T=g+.3;ya=T+4*S+2.5;for(let U=0;U<4;U++){let V=T+U*S;Qt(U,V),cr(U,V,M,.1,!0),j(ut[U],.42,V),j(ut[U],.2,V+2*M),j(ut[U],.14,V+3.5*M);for(let $=0;$<8;$++)yt(ut[U]+($%2?12:0),.05,V+$*M/2)}let R=T+4*S;Qt(0,R),ae(74,.11,R,3.2),ae(62,.08,R,3.2),j(38,.5,R),j(26,.3,R),_t(Ht(86),.06,R-f.currentTime,4)}}else if(h==="zuenden2")ri(g),je=0,Be=3,me=0,Ee=g+.03,j(26,.28),cr(0,g+.04,N*2,.08,!0);else if(h==="muendung"){let M=Math.max(g,Ee);for(;M-N>g+.01;)M-=N;M-Vt>N*.9&&(Vt=M,j(ut[he],.14,M),yt(ut[he]+12,.07,M))}else if(h==="bruch"){let M=N*2,S=g+2*M;ri(g),Be=5,me=0,ge=0,Tn=!0,Ee=S,$t=Math.max($t,.8),ct=S+8*M,ln=-1,kn(g),mi=0,Ue||I.gain.setTargetAtTime(Ri(),g,.015),Qt(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ae(T[0],T[1],g+.015,M*2.3,.045,T[2])),j(38,.3,g+.015),j(38,.15,g+M),yt(38,.07,g+M),j(45,.2,g+1.5*M),yt(45,.08,g+1.5*M),j(45,.25,g+1.75*M),yt(50,.09,g+1.75*M),Ma(.035,g+.9*M,1.05*M)}else if(h==="werk"){let M=N*2,S=ut[he]||38,T=0;for(let R=Ee-N;R>g+.012;R-=N)T++;ri(g),kn(g);for(let R=1;R<=T;R++)(me-R)%32===0&&ge--;me=Math.max(0,me-T),Ee=g+.012,ea=Ee,Tn=!1,$t=Math.max($t,.6),ct=g+4*M,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>ae(R[0],R[1],g+.012,M*2.1,.04,R[2])),j(S,.4,g+.012),j(S-12,.2,g+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,U)=>_t(Ht(R[0]),R[1],.015+U*.012,4.2));{let R=f.createBufferSource(),U=f.createBiquadFilter(),V=f.createGain();R.buffer=Xt(1.3,1.8),U.type="highpass",U.frequency.value=2600,U.Q.value=.5,V.gain.setValueAtTime(1e-4,g),V.gain.exponentialRampToValueAtTime(.055,g+.03),V.gain.exponentialRampToValueAtTime(1e-4,g+1.2),R.connect(U),U.connect(V),V.connect(I),V.connect(q),R.start(g)}}}}function Tr(h){if(!f)return;let m=f.currentTime,g=b>=3?1-.5*y(Ke/.5,0,1):1,M=[.17*g,.13*g,.1*Ke,.085*Ke,.07*Ke];Z.forEach((S,T)=>{S.g.gain.setTargetAtTime(M[T]*_n*Qd,m,h||1.4)}),G.frequency.setTargetAtTime(230+(b>=3?1150:2500)*Math.pow(Ke,1.4),m,1)}function Ag(){if(de||!f&&!Ii())return!1;if(f.state==="suspended"&&f.resume(),!De){De=!0,I.gain.setTargetAtTime(Ri(),f.currentTime,.9),Tr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Kr&&!$a&&($a=setInterval(function(){De&&!de&&!Ue&&!document.hidden&&f.state==="running"&&Si>=0&&zo(f.currentTime)},90)),!0}return{start:Ag,laeuft:()=>De&&!de,aus:()=>de,voraus:()=>f&&Kr?+(Ee-f.currentTime).toFixed(3):null,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(f&&I.gain.setTargetAtTime(0,f.currentTime,.15),De=!1):Ag(),!de},takt(h,m,g,M,S){if(!De||de)return;let T=f.currentTime;Math.abs((S||0)-$e)>.02&&($e=S||0,Ue||I.gain.setTargetAtTime(Ri(),T,2.2));let R=(ze?.55:xt||Me?.62:1)*(M?(.35+.65*p(Oe+.005,.62,m))*(1-.72*p(.84,.97,m))*((ke||xt||Me)&&Zn?.5:1):ke&&m>=W.ring[0]?.2+.12*p(W.linie,Oe,m):0);Math.abs(R-Ke)>.02&&(Ke=R,Tr());let U=Math.min(1,Math.abs(g)*9);pe.gain.setTargetAtTime(U*.16,T,.12),ce.frequency.setTargetAtTime(350+U*1500,T,.2),lr&&qx(h,m,g,M,T,U);{let V=m>=W.eng[0]&&m<W.zuend?Math.floor((m-W.eng[0])/(W.zuend-W.eng[0])*6):-1;V>bi&&V>=0&&g>0&&(_t(xn[V],.03+.006*V,0,1.3),lr&&j(V%2?mn+7:mn,.1+.035*V)),bi=V}if(nt+=h,!lr&&nt>13&&(nt=0,he=(he+1)%Ln.length,Z.forEach((V,$)=>V.os.forEach(te=>te.frequency.setTargetAtTime(Ln[he][$],T,1.3)))),hn-=h*(1+U*2)*(E?.35+.65*Er:1),hn<=0){hn=((M?.7:1.8)+Math.random()*(M?1.9:3.2))*(1+2.5*$e);let V=M?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((ke||xt||Me)&&m>=W.ring[0])&&!(E&&es===2)&&!(E&&(Sr!=="aus"||Er<.3))&&_t(Ze[V]*(he===1&&!lr?.943874:1),(M?.05:.035)*(1-.5*$e)*(E?.6+.4*Er:1),0,3)}},ereignis(h,m){if(!De||de)return;let g=f.currentTime;if(lr&&L3(h,m,g),h==="bruch"){let M=f.createOscillator(),S=f.createGain();M.type="sine",M.frequency.setValueAtTime(96,g),M.frequency.exponentialRampToValueAtTime(30,g+1.5);let T=ke||Me?.36:Kr?b>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,g),S.gain.exponentialRampToValueAtTime(1e-4,g+2),M.connect(S),S.connect(I),M.start(g),M.stop(g+2.1);let R=f.createBufferSource(),U=f.createBiquadFilter(),V=f.createGain();R.buffer=Xt(1.6,1.5),U.type="lowpass",U.frequency.setValueAtTime(8e3,g),U.frequency.exponentialRampToValueAtTime(160,g+1.4),V.gain.value=.4*T,R.connect(U),U.connect(V),V.connect(I),V.connect(q),R.start(g),(St==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:St==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,te)=>_t($,(ke?.07:.11)*(T<1?.7:1),.03+te*.07,4.5)),Ke=.5,Tr()}else if(h==="werk"&&!Kr){let M=f.createOscillator(),S=f.createGain();M.type="sine",M.frequency.setValueAtTime(110,g),M.frequency.exponentialRampToValueAtTime(41,g+1.2),S.gain.setValueAtTime(.55,g),S.gain.exponentialRampToValueAtTime(1e-4,g+1.6),M.connect(S),S.connect(I),M.start(g),M.stop(g+1.7);let T=f.createBufferSource(),R=f.createBiquadFilter(),U=f.createGain();T.buffer=Xt(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,g),R.frequency.exponentialRampToValueAtTime(5200,g+.5),U.gain.value=.16,T.connect(R),R.connect(U),U.connect(I),U.connect(q),T.start(g),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,$)=>_t(V,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){St==="w"?(_t(1318.51,.075,0,3.6),_t(2637.02,.03,.02,3),_t(1760,.035,.09,3.2)):(_t(1174.66,.075,0,3.6),_t(2349.32,.04,.02,3),_t(1760,.035,.09,3.2));let M=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();M.buffer=Xt(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.04,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1),M.connect(S),S.connect(T),T.connect(I),T.connect(q),M.start(g)}else if(h==="enger")_t(St==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let M=f.createOscillator(),S=f.createOscillator(),T=f.createGain();M.type="sine",S.type="sine",M.frequency.value=St==="v"?98:St==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=M.frequency.value*2;let R=f.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.4,g+.02),T.gain.exponentialRampToValueAtTime(1e-4,g+1.4),M.connect(T),T.connect(I),T.connect(q),M.start(g),S.start(g),M.stop(g+1.5),S.stop(g+1.5);let U=f.createBufferSource(),V=f.createBiquadFilter(),$=f.createGain();U.buffer=Xt(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,$.gain.value=.13,U.connect(V),V.connect($),$.connect(I),$.connect(q),U.start(g),(St==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((te,ie)=>_t(te[0],te[1],.02+ie*.045,4.2))}else if(h==="muendung"&&!ze&&!xt&&!Me&&!E){let M=Ze[2+m%8];_t(M,.05,0,3.4),_t(M*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=M/4,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.07,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1.6),S.connect(T),T.connect(I),S.start(g),S.stop(g+1.7)}else if(h==="zuenden")_t(1174.66,.11,0,3.6),_t(2349.32,.035,.015,2.2),_t(1760,.045,.11,3.2);else if(h==="welle")_t(Ze[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")_t(Ze[4+m%9],.016,0,.8);else if(h==="funke")_t(1174.66,.09,0,3),_t(1760,.06,.12,3.4);else if(h==="feld")_t(1174.66,.045,0,2.6),_t(1760,.03,.12,2.8);else if(h==="bahn")_t(Ze[2+m%7],.04,0,2.2);else if(h==="idee")gn=y(m,0,1);else if(h==="wunsch"){let M=ni[Math.min(ni.length-1,Math.floor(gn*ni.length))];_i(M,.13),_t(M*1.5,.04,.07,2.2)}},ducke(h){Ue=h,f&&De&&I.gain.setTargetAtTime(Ri(),f.currentTime,h?Kr?.7:.25:.8)},pegel(){if(!Y)return 0;let h=new Float32Array(Y.fftSize);Y.getFloatTimeDomainData(h);let m=0;for(let g=0;g<h.length;g++)m+=h[g]*h[g];return Math.sqrt(m/h.length)},muendung(h,m){return E&&De&&!de&&f?E3(h,m,f.currentTime):null},sicht(h){if(!f)return;let m=f.currentTime;if(!h)I.gain.cancelScheduledValues(m),I.gain.setTargetAtTime(0,m,.06),ri(m),kn(m),setTimeout(function(){document.hidden&&f.state==="running"&&f.suspend()},320);else if(De&&!de){let g=function(){let M=f.currentTime;Ee=0,I.gain.cancelScheduledValues(M),I.gain.setTargetAtTime(Ri(),M,.7)};f.state==="suspended"?f.resume().then(g,g):g()}},s2(){return E?{wach:+Er.toFixed(2),mod:es,bau:+ja.toFixed(2),spann:+bg.toFixed(2),zu:je,teil:Be,nachWerk:Zn,steh:+iu.toFixed(1),ruhTakte:Bo,st:Sr,stAn:+I0.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},rate(){return f?Math.round(f.sampleRate/1e3)+" kHz":"aus"},messer(){return Y},leiser(){return $e},stille(h){Math.abs(h-us)<.01||(us=h,f&&De&&!Ue&&I.gain.setTargetAtTime(Ri(),f.currentTime,.6))},stilleWert(){return us}}})(s);function Ls(l){let b=l.length,E=[];for(let f=0;f<b;f++){let I=l[Math.max(0,f-1)],G=l[Math.min(b-1,f+1)],q=(G[1]-I[1])/(G[0]-I[0]);if(f>0&&f<b-1){let Y=(l[f][1]-I[1])/(l[f][0]-I[0]),Z=(G[1]-l[f][1])/(G[0]-l[f][0]);q=Y*Z<=0?0:Math.sign(Y)*Math.min(Math.abs(q),3*Math.abs(Y),3*Math.abs(Z))}E.push(q)}return function(f){let I=0;for(;I<b-2&&f>l[I+1][0];)I++;let G=l[I],q=l[I+1],Y=q[0]-G[0],Z=y((f-G[0])/Y,0,1),pe=Z*Z,ce=pe*Z;return(2*ce-3*pe+1)*G[1]+(ce-2*pe+Z)*Y*E[I]+(-2*ce+3*pe)*q[1]+(ce-pe)*Y*E[I+1]}}let sx=1.35,c1=.25,ud=[5,5],hd=null,Dc=null,u1=null,h1=null,f1=null,d1=null,p1=null,m1=null,g1=null,Al=45,ax=112;function ox(){let l=At.aspect,b=Math.tan(Al*Math.PI/360),E=l<.8;ud=Vn.map(Ke=>Math.max(Ke.b/((E?.94:.7)*2*b*l),Ke.h/(.62*2*b)));let[f,I]=Vn,G=ud,q=fe,Y=O,Z=W,pe=E?1.25:1;Dc=Ls([[0,Le],[Z.auftakt,Le+.1],[Z.ideen[0],oe],[.106,oe+(Te-oe)*.205],[.13,oe+(Te-oe)*.494],[.152,oe+(Te-oe)*.759],[Z.ideen[1],Te],[Z.zuend,Ve],[Z.schuss,Ve+He],[Z.loesungen,Ve+He+.55],[Z.linie,Pt(Et-1)+.35],[.32,-2.3],[.347,-1.15],[Z.eintritt,Fn-.05],[Z.bruch,0],[.378,3.4],[.392,5.2],[Z.faecher,7.6],[Z.lenken[0],tn],[Z.lenken[1],ee],[Z.bahnen,ee+2.2],[.62,f.oben_s-2.8],[Z.werk1[0],f.oben_s],[Z.werk1[1],f.unten_s+.4],[Z.werk1[2],f.unten_s+1.3],[Z.andere,f.unten_s+4.8],[.762,I.oben_s-3.85],[Z.werk2[0],I.oben_s],[Z.werk2[1],I.unten_s+.4],[Z.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,Y-2.5],[Z.schluss,Y],[.945,Y+1.5],[1,Y+3]]);let ce=E?.74:1,de=[[0,.05,4.4],[Z.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[Z.ideen[1],.03,6.4],[.1815,-.02,5.95],[Z.zuend,-.06,5],[Z.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Ke=>[Ke[0],Dc(Ke[0])-Ke[1]*2*Ke[2]*ce*b,Ke[2]*ce]),De=Ke=>[Ke,Dc(Ke)-sx];hd=Ls(de.map(Ke=>[Ke[0],Ke[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],De(.408),De(Z.faecher),De(Z.lenken[0]),De(Z.lenken[1]),De(Z.bahnen),De(.62),[.638,f.s-2.9],[Z.werk1[1],f.s-.12],[Z.werk1[2],f.s+.45],De(Z.andere),De(.762),[.779,I.s-3],[Z.werk2[1],I.s-.12],[Z.werk2[2],I.s+.45],De(.875),[.915,Y-3.2],[.935,Y-.1],[1,Y]]));let Ue=E?(6*Mn+1.6)/(2*b*l):Math.max(y(innerHeight/(224*b)*.93,6.4,9.2),4.9/(b*l)),$e=6.2;ax=E?0:112,u1=Ls(de.map(Ke=>[Ke[1],Ke[2]]).concat([[-3.3,6.3*ce],[-1.6,(E?5.3:6)*pe],[-.4,(E?5.35:5.45)*pe],[1.5,5.6*pe],[4.2,Ue*.94],[6.5,Ue],[f.s-6.2,Ue],[f.s-1.6,G[0]],[f.s+.8,G[0]],[f.s+5.5,Ue],[I.s-6.5,Ue],[I.s-1.6,G[1]],[I.s+.8,G[1]]].concat(nn?[[I.s+5.5,Ue],[q-14,Ue]]:[]).concat([[q-2,$e],[q,$e]]))),h1=Ls([[Le-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[q,0]]),f1=Ls([[Le-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[q-6,.5],[q-1,0],[q,0]]),d1=Ls([[Le-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[q-6,1.5],[q-1,0],[q,0]]),w0=hg(),p1=Ls([[Le-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Zt],[q,Zt]]),m1=Ls([[Le-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Zt],[q,Zt]]),g1=Ls([[Le-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[q-3,.4],[q-.5,.17],[q,.17]]),c1=.04*2*4.5*ce*b*l,ot.uRadK.value=E?.85:1,$v(E),bx()}let Mr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let b=l.hasAttribute("data-lw-st3"),E=l.getAttribute(b?"data-lw-st3":"data-lw-st").split(","),f=I=>b?Xe+I*pt:en(I);return{el:l,von:f(+E[0]),bis:f(+E[1]),vonP:+E[0],d3:b,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(I=>({el:I,ab:f(+I.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),v1=Mr.find(l=>l.ort==="anfrage"),a0=v1?v1.vonP:.935;function x1(l){let b=Mr.length?Mr[0].ort:"";return Mr.forEach(E=>{E.ort&&l>=E.von-.004&&(b=E.ort)}),b}u&&Mr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let _1=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Ro=e.querySelector(".lw-weg"),Co=0;function y1(){return Co||(Co=Math.max(1,(Ro?Ro.offsetHeight:i.scrollHeight)-innerHeight)),Co}window.addEventListener("resize",function(){Co=0}),window.addEventListener("load",function(){Co=0});let zc=1,lx=0;function cx(){if(zc>Mr.length||lx++%3)return;let l=zc>1?Mr[zc-1]:null,b=Mr[zc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),b&&!(b.sicht>0)&&(b.el.style.visibility="visible",b.el.style.opacity=".012"),zc++}let M1=-9,b1=-9,S1=0;function ux(l,b){let E=innerHeight;Math.abs(l-M1)<1e-6&&Math.abs(b-b1)<.004&&E===S1||(M1=l,b1=b,S1=E,Mr.forEach((f,I)=>{let G=f.dv||(f.dv=1/yd(Ft(f.von))),q=f.db||(f.db=1/yd(Ft(f.bis))),Y=f.von<=0?1:p(f.von-.004*G,f.von+.012*G,l),Z=f.bis>=tt-1e-6?1:1-p(f.bis-.012*q,f.bis+.004*q,l),pe=Math.min(Y,Z);if(pe<=0&&f.sicht===0&&!(f.bleibt&&l>f.bis&&l<f.bis+.06))return;let ce=pe;if(f.bleibt){let De=1-p(f.bis+.03*q,f.bis+.044*q,l),Ue=Math.min(Y,De);ce=Math.max(pe,Ue);let $e=ce>.001?pe/ce:0;f.el.style.setProperty("--lw-rest",$e.toFixed(3)),f.el.style.setProperty("--lw-glanz",y((Ue-pe)*1.4,0,1).toFixed(3))}if(f.sicht=ce,f.el.style.opacity=ce.toFixed(3),u){let De=ce>.001;De!==f.daV&&(f.daV=De,f.el.style.visibility=De?"":"hidden")}let de=I===0?-p(0,W.auftakt*1.12,l)*.12*E:(Z-Y)*.07*E+((f.von+f.bis)/2-l)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-b*9).toFixed(1)+"px,"+de.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",pe>.6),f.spaet.forEach(De=>{De.el.style.opacity=(p(De.ab,De.ab+.014/yd(Ft(De.ab)),l)*(f.bleibt&&ce>.001?pe/ce:1)).toFixed(3)})}),_1.forEach(f=>{let I=bn(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(l-I)<.06?"true":"false")}))}function o0(l,b){window.scrollTo({top:I1(l)*y1(),behavior:b?"auto":"smooth"})}Mr.forEach((l,b)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||o0(b===0?0:(l.von+l.bis)/2,!0)})}),_1.forEach(l=>{l.addEventListener("click",function(){o0(bn(l.getAttribute("data-lw-sprung")))})});let w1=document.querySelector("#menue [data-kontakt]");w1&&w1.addEventListener("click",function(l){l.preventDefault(),o0(tt)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let b=x1(Math.max(0,br));b==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(b="linie"),l.href=l.getAttribute("href").split("#")[0]+(b&&b!=="anfang"?"#zu="+b:"")})});let Uc=e.querySelector(".lw-weiter"),fd=Uc?Uc.querySelector("span"):null,dd=performance.now(),pd=!1,md=0,VS=e.querySelector(".lw-start"),Zs=null;function ha(){let l=pn.laeuft();i.classList.toggle("lw-ton-an",l),Zs&&(Zs.setAttribute("aria-pressed",l?"true":"false"),Zs.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),Zs.title=l?"Musik aus":"Musik an")}function l0(){i.classList.add("lw-gewaehlt"),md=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(Zs=document.createElement("button"),Zs.type="button",Zs.className="rund lw-ton",Zs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(Zs,l.firstChild),Zs.addEventListener("click",function(){pn.laeuft()||pn.aus()?pn.schalte():pn.start(),ha(),l0()}));let b=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");b&&b.addEventListener("click",function(){pn.aus()?pn.schalte():pn.start(),ha(),l0(),pn.ereignis("funke"),ot.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){pn.aus()||pn.schalte(),ha(),l0()});let f=Y=>!!(Y&&Y.target&&Y.target.closest&&Y.target.closest(".lw-ton")),I="";try{I=sessionStorage.getItem("lw-ton")||""}catch{}if(I&&i.classList.add("lw-gewaehlt"),I==="an"){pn.start();let Y=function(Z){f(Z)||(pn.start(),ha(),window.removeEventListener("pointerdown",Y,!0),window.removeEventListener("keydown",Y,!0))};window.addEventListener("pointerdown",Y,!0),window.addEventListener("keydown",Y,!0)}let G=["pointerdown","pointerup","touchend","keydown","click"],q=function(Y){if(f(Y)||pn.aus())return;let Z=pn.laeuft();pn.start(),ha(),!Z&&pn.laeuft()&&l0(),pn.zustand()==="running"&&G.forEach(pe=>window.removeEventListener(pe,q,!0))};G.forEach(Y=>window.addEventListener(Y,q,!0)),ha()})();let gd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Gi=e.querySelector(".lw-live"),vd=Gi?Gi.querySelector("iframe"):null,hx=Gi?Gi.querySelector("[data-lw-live-name]"):null,fx=Gi?Gi.querySelector("[data-lw-live-neu]"):null,ls=!1;function E1(l){let b=Vn[l],E=gd[l];if(!Gi||ls)return;let f=E.getBoundingClientRect();Gi.style.setProperty("--x",f.left+"px"),Gi.style.setProperty("--y",f.top+"px"),Gi.style.setProperty("--w",f.width+"px"),Gi.style.setProperty("--h",f.height+"px"),hx.textContent=b.name,fx.href=b.url.split("?")[0],vd.title="Website "+b.name,vd.src=b.url,Gi.hidden=!1,Gi.offsetWidth,Gi.classList.add("lw-auf"),i.classList.add("lw-fest"),ls=!0,pn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+b.name);let I=Gi.querySelector("[data-lw-live-zu]");I&&I.focus()}function c0(l){if(ls){if(ls=!1,Gi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),pn.ducke(!1),setTimeout(function(){ls||(Gi.hidden=!0,vd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}Gd.getDelta(),md=performance.now()+7e3}}if(gd.forEach((l,b)=>{l.addEventListener("click",function(){pn.start(),ha(),E1(b)})}),Gi){let l=Gi.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){c0(!1)})}window.addEventListener("popstate",function(){c0(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&ls&&c0(!1)});let Ha=e.querySelector("form"),Rl=0,dx=0;function px(){if(!Ha)return;let l=E=>{let f=Ha.querySelector('[name="'+E+'"]');return f&&f.value.trim()?1:0},b=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");b>Rl&&pn.ereignis("feld"),Rl=b,Ha.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ha&&(Ha.addEventListener("input",function(){ot.uPuls.value=Math.min(1,ot.uPuls.value+.5),pn.ereignis("tipp",dx++),px()}),Ha.addEventListener("focusin",function(){ot.uPuls.value=Math.max(ot.uPuls.value,.6),pn.start(),ha()}));let xd=!1,Va=0,br=0,u0=0,Bc=0,Wn=-1,Nc=0,Oi=0,Ga=0,Wa=0,Ys=0,fa=0,qa=!1,Ss=null,T1=0,Po=0,Xa=0,kc=0;window.addEventListener("wheel",function(l){!ls&&l.deltaX&&(Xa=y(Xa+l.deltaX*.0018,-1,1)),!ls&&Wn>.985&&l.deltaY&&(Ks=y(Ks+l.deltaY*.0011,0,1))},{passive:!0});let Ks=0,h0=null;window.addEventListener("touchstart",function(l){h0=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(h0===null||!l.touches[0]||Wn<.985)return;let b=l.touches[0].clientY;Ks=y(Ks+(h0-b)*.0025,0,1),h0=b},{passive:!0}),document.addEventListener("keydown",function(l){Wn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?Ks=y(Ks+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(Ks=y(Ks-.15,0,1)))}),document.addEventListener("keydown",function(l){ls||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?Xa=y(Xa-.55,-1,1):l.key==="ArrowRight"&&(Xa=y(Xa+.55,-1,1)))});let A1=1960,R1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],mx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],C1=l=>b=>{let E=0;for(;E<l.length-2&&b>l[E+1][0];)E++;let f=l[E],I=l[E+1];return f[1]+(I[1]-f[1])*p(f[0],I[0],b)},f0=ft?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],_d=C1((l=>{if(!f0)return l;let b=l.findIndex(E=>E[0]>=f0[0][0]);return l.slice(0,b).concat(f0,l.slice(b)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(u?mx:R1)),$s={r:A1/1400},da=4e3,Js=new Float64Array(da+1);{let l=1/da,b=I=>{let G=0,q=I(0);for(let Y=1;Y<=da;Y++){let Z=I(Y*l);G+=(q+Z)*l/2,q=Z}return G};$s.f=1+($s.r-1)/b(C1(R1));let E=0,f=_d(0);for(let I=1;I<=da;I++){let G=_d(I*l);E+=(f+G)*l/2,f=G,Js[I]=E}if(u||f0||pt){$s.r=1+($s.f-1)*E;let I=($s.r+pt)*1400-A1;if(Ro&&I>.5){let G=document.createElement("div");G.style.height=I.toFixed(1)+"vh",Ro.appendChild(G),Co=0}}for(let I=0;I<=da;I++)Js[I]=I*l+($s.f-1)*Js[I]}function yd(l){return 1+($s.f-1)*_d(l)}function Md(l){let b=y(l,0,1)*da,E=Math.min(da-1,Math.floor(b));return Js[E]+(Js[E+1]-Js[E])*(b-E)}function P1(l){l=y(l,0,$s.r);let b=0,E=da;for(;E-b>1;){let f=b+E>>1;Js[f]<=l?b=f:E=f}return y((b+(l-Js[b])/Math.max(1e-12,Js[E]-Js[b]))/da,0,1)}let gx=.87,Oc=$s.r+pt,Hc=Ce?Md(gx):0;if(Ce&&Ro){let l=document.createElement("div");l.style.height=(100+(Oc*1400-100)*(Oc-Hc)/Oc).toFixed(1)+"vh",Ro.textContent="",Ro.appendChild(l),Co=0,i.classList.add("lw-gewaehlt")}function I1(l){return l=y(l,0,tt),y((Md(Ft(l))+(l>Xe?Math.min(l-Xe,pt):0)-Hc)/(Oc-Hc),0,1)}function vx(l){let b=Hc+y(l,0,1)*(Oc-Hc),E=Md(Xe);return b<=E?P1(b):b<=E+pt?Xe+(b-E):P1(b-pt)+pt}function L1(l){return I1(en(l))}function d0(){Va=Ss!==null?Ss:vx(y((window.scrollY||i.scrollTop)/y1(),0,1)),Bc=Ft(Va)}window.addEventListener("scroll",function(){d0(),dd=performance.now(),(window.scrollY||0)>30&&(pd=!0,Bc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let b=778.4,E=Math.log(.78)/Math.log(.9),f="",I=-1,G=-1,q=0,Y=0,Z=0,pe=[],ce=0,de=null,De=null,Ue=0,$e=function(){return Math.max(0,i.scrollHeight-innerHeight)},Ke=function(){ce&&(cancelAnimationFrame(ce),ce=0)},he=function(ze){for(let ke=ze;ke&&ke.nodeType===1;ke=ke.parentElement){let xt=getComputedStyle(ke).touchAction;if(xt==="none"||xt==="pan-x"||xt==="pinch-zoom")return!1}return!0},nt=function(ze){for(let ke=ze;ke&&ke!==document.body&&ke!==i&&ke.nodeType===1;ke=ke.parentElement)if(ke.scrollHeight>ke.clientHeight+2&&/auto|scroll/.test(getComputedStyle(ke).overflowY))return ke;return null},hn=function(ze){if(de){let lt=de.scrollTop;if(de.scrollTop=lt+ze,ze-=de.scrollTop-lt,Math.abs(ze)<.5)return!0}let ke=y(Ue+ze,0,$e()),xt=Math.abs(ke-Ue)>.01;return Ue=ke,window.scrollTo(0,Ue),xt};window.addEventListener("pointerdown",function(ze){ze.pointerType==="touch"&&(G=ze.pointerId)},!0),window.addEventListener("touchstart",function(ze){if(Ke(),ze.touches.length>1){f="viel";return}let ke=ze.touches[0];I=ke.identifier,q=ke.clientX,Y=Z=ke.clientY,pe=[[ze.timeStamp,ke.clientY]],De=ze.target,Ue=window.scrollY||i.scrollTop||0,f=/^(TEXTAREA|INPUT|SELECT)$/.test(De.tagName)&&document.activeElement===De||!he(De)?"fremd":"offen",de=nt(De)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(ze){if(f==="viel"){ze.cancelable&&ze.preventDefault();return}if(f==="fremd"||f==="")return;if(!ze.cancelable){f="";return}let ke=null;for(let lt=0;lt<ze.touches.length;lt++)ze.touches[lt].identifier===I&&(ke=ze.touches[lt]);if(!ke)return;if(ze.preventDefault(),f==="offen"){let lt=Math.abs(ke.clientX-q),Me=Math.abs(ke.clientY-Y);if(lt<4&&Me<4)return;if(Me>=lt){f="mein",Z=Y;try{De.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:G,pointerType:"touch",isPrimary:!0}))}catch{}}else{f="quer";return}}if(f!=="mein")return;let xt=ze.timeStamp;for(hn(Z-ke.clientY),Z=ke.clientY,pe.push([xt,ke.clientY]);pe.length>2&&xt-pe[0][0]>110;)pe.shift()},{passive:!1,capture:!0});let wt=function(ze){if(ze.touches.length){if(f==="viel")return;f="";return}let ke=f;if(f="",ke!=="mein"||pe.length<2)return;let xt=pe[0],lt=pe[pe.length-1],Me=lt[0]-xt[0];if(Me<8||ze.timeStamp-lt[0]>90)return;let rn=y((xt[1]-lt[1])/Me*1e3,-8e3,8e3);if(Math.abs(rn)<60)return;let St=Math.log(.35*Math.abs(rn)/b),Ln=1e3*Math.exp(St/(E-1)),Ze=b*Math.exp(E/(E-1)*St)*Math.sign(rn),xn=performance.now(),mn=0,ni=function(){let _n=Math.min(1,(performance.now()-xn)/Ln),gn=Ze*(1-Math.pow(1-_n,E)),fi=hn(gn-mn);mn=gn,ce=_n<1&&fi?requestAnimationFrame(ni):0};ce=requestAnimationFrame(ni)};window.addEventListener("touchend",wt,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){f=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(ze){ze.preventDefault()},{passive:!1})})();let pa=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let b=l.clientX/innerWidth*2-1,E=l.clientY/innerHeight*2-1;if(T1+=Math.hypot(b-Ga,E-Wa),Ga=b,Wa=E,qa=!0,xd=l.pointerType==="mouse",pa&&l.pointerType==="mouse"){pa.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",pa.classList.add("lw-an");let f=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;pa.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),pa.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){qa=!1,pa&&pa.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(qa=!1)});let p0=new el,WS=w(),Fs=w(),F1=new ns,Cl=w();function xx(l,b,E){return p0.setFromCamera({x:l,y:-b},At),At.getWorldDirection(Fs),F1.setFromNormalAndCoplanarPoint(Fs,Cl),p0.ray.intersectPlane(F1,E)}window.addEventListener("pointerdown",function(l){if(ls)return;let b=l.target;if(b&&b.closest&&b.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=xx(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,w());E&&(ot.uWelle1.value.set(E.x,E.y,E.z,ot.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!pn.aus()&&(pn.start(),ha()),pn.ereignis("welle"))});let D1=e.querySelector(".lw-buehne"),Zr={w:0,h:0,pr:0,sch:0};function bd(){let l=D1.clientWidth||innerWidth,b=D1.clientHeight||innerHeight,E=l/b,f=Pe.getPixelRatio(),I=b;u&&Zr.w===l&&Zr.pr===f&&Zr.sch===dn&&Math.abs(b-Zr.h)<Zr.h*.22&&(I=Zr.h),(Zr.w!==l||Zr.h!==I||Zr.pr!==f||Zr.sch!==dn)&&(Zr.w=l,Zr.h=I,Zr.pr=f,Zr.sch=dn,Pe.setSize(l,I,!1),zr.setPixelRatio(f),zr.setSize(l,I),rd.setSize(Math.max(2,Math.round(l*f*Hn)),Math.max(2,Math.round(I*f*Hn)))),To.uniforms.uAufl.value.set(l*f,I*f),At.aspect=E,Al=E>=1.25?45:y(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),At.fov=Al,At.updateProjectionMatrix();let G=I*f;ot.uSeit.value=E,ot.uTanH.value=Math.tan(Al*Math.PI/360),ot.uBildPx.value=G,ot.leereGroesse.value=G*.012,ot.staubGroesse.value=G*.014,ot.ideenGroesse.value=G*.028,ot.flussGroesse.value=G*.01,ox(),Wn=-1,Pl.forEach(q=>{q.breit=0}),typeof Ul<"u"&&Ul&&Ul.groesse&&Ul.groesse(E)}let z1=e.querySelector(".lw-schilder"),Pl=[],Vc=w();function Gc(l,b){let E=document.createElement("span");E.className="lw-schild"+(b?" "+b:""),E.innerHTML=l,z1&&z1.appendChild(E);let f={el:E,ort:w(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,G,q){let Y=y(I||0,0,1),Z=1;if(f.k=1,Y>.004){Vc.copy(f.ort).applyMatrix4(At.matrixWorldInverse);let pe=-Vc.z;if(pe<.3)Y=0;else{Y*=p(f.nah*.5,f.nah,pe)*(1-p(f.fern*.7,f.fern,pe)),Z=f.fest?1:y(5.5/pe,f.kMin||.55,f.kMax||1.3),f.zug&&(Z*=1-.3*f.zug),f.k=Z,Vc.applyMatrix4(At.projectionMatrix),f.breit||(f.breit=Math.max(E.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let ce=f.breit*Z/2;f.x=f.randX?f.randX>0?innerWidth-16-ce:16+ce:y((Vc.x*.5+.5)*innerWidth+(G||0)+f.seite*(ce+f.luft),ce+10,innerWidth-ce-10),f.y=(-Vc.y*.5+.5)*innerHeight+(q||0)+f.hoch,Y*=p(u?112:64,u?150:104,f.y)}}if(Y<=.004){f.da&&(f.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}f.da||(f.da=!0,E.style.visibility="visible"),E.style.opacity=Y.toFixed(3),E.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+Z.toFixed(3)+")"}};return Pl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Pl.forEach(l=>{l.breit=0})});let m0=e.querySelector(".lw-satzpunkt"),Il=Mr.length?Mr[0].el:null,Di=w(),Wc=w(),qS=w(),ar=w(),Io=0,XS=0,ZS=0,YS=0,_x=-1,Lo=0,KS=0,U1=0,B1=0,N1=0,Za=w(),k1=w(),$S=w(),Yr=w(),O1=w(),Ll=new Ti,H1=new Ti;function JS(l,b){if(Io<.3)return-1;let E=-1,f=u?38:26;for(let I=0;I<rr;I++){let G=Ut[I];if(G.sx<-900)continue;let q=Math.hypot(G.sx-l,G.sy-b);q<f&&(f=q,E=I)}return E}let yx=null,QS=6,g0=-9,Sd=.5,wd=2.2,v0=-1,V1=0,Ed=!1,G1=0,W1=0,jS=null,Fl=-9,Td=-99,Ad=0,q1=.8,Mx=.02,X1=.095,or=0,Ds=0,Fo=0,x0=ki,Do=null,Qs=-99,Rd=-99,Ya=null,Cd=0,Z1=new Ti,Y1=new Ti,Pd=w(),K1=new Ti,qc=0,Dl=0,Id=-9,$1=!1,Xc=w(0,-Ve,0),Zc=0,Yc=0;function J1(l,b){let E=p(Le+.05,Le+.7,l)*(1-p(oe+.9,Te-.45,l));return b.set(Math.sin((l-Le)*1.9)*c1*E,-l,0)}function ew(l,b,E){p0.setFromCamera({x:l/innerWidth*2-1,y:-(b/innerHeight*2-1)},At);let f=p0.ray;return Math.abs(f.direction.z)<1e-5?null:E.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function bx(){Ut.forEach(function(l){J1(oe+(Te-oe)*l.g,l.heim).add(l.ab)})}let Kc=Gc(et.funke,u?"lw-marke lw-mittig":"lw-marke");u?Kc.hoch=30:(Kc.seite=1,Kc.luft=20),Kc.wo=function(){return Kc.ort.copy(Di),p(W.funke[0]+.001,W.funke[0]+.012,Wn)*(1-p(W.funke[1]-.01,W.funke[1]+.001,Wn))};function _0(l,b){let E=Gc(l,"lw-wunsch");return E.kMin=.98,u?(E.seite=b?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=b?1:-1,E.luft=13,E.el.classList.add(b?"lw-nach-rechts":"lw-nach-links")),E}let Q1=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Sx=et.fest.slice(),y0=[];function wx(){let l=Sx.shift();if(!l){let b=et.versteckt.filter(E=>y0.indexOf(E)<0);l=b[Math.floor(Math.random()*b.length)]||et.versteckt[0]}return y0.push(l),y0.length>10&&y0.shift(),l}let Ex=[];for(let l=0;l<6;l++){let b=_0("",!0);b.el.classList.add("lw-versteckt"),b.pt=-1,b.a=0,b.ziel=0,b.rechts=null,b.wo=function(){if(b.pt<0||b.a<.004)return 0;let E=Ut[b.pt];b.ort.copy(E.ort);let f=E.sx>=innerWidth/2;return f!==b.rechts&&(b.rechts=f,b.seite=f?1:-1,b.breit=0,u||(b.el.classList.toggle("lw-nach-rechts",f),b.el.classList.toggle("lw-nach-links",!f))),b.a},Ex.push(b)}let $i=Ut.map((l,b)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,b)),Ld=(function(){let l=et.versteckt.slice();for(let b=l.length-1;b>0;b--){let E=Math.floor(k()*(b+1)),f=l[b];l[b]=l[E],l[E]=f}return et.fest.concat(l).map(function(b){let E=_0(Q1(b),!0);E.el.classList.add("lw-versteckt"),E.text=b,E.id=null,E.hoch0=E.hoch;let f=null;return E.wo=function(){let I=E.id;return!I||I.lbl<.004?(f=null,E.zug=0,0):(E.ort.copy(I.ort),f===null&&(f=I.sx>=Ur||I.sx<-900,E.seite=u?0:f?1:-1,E.breit=0,u||(E.el.classList.toggle("lw-nach-rechts",f),E.el.classList.toggle("lw-nach-links",!f)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(I.schieb||0),E.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*p(cs-8,cs-34,I.sy+E.hoch+12))},E})})(),M0=()=>Ld.find(l=>!l.id)||Ld.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||Ld.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,b)=>(l.id.seit||0)-(b.id.seit||0))[0];function Tx(l){if(l.schild)return!0;let b=M0();return b?(b.id&&(b.id.schild=null,b.id.spruch=null),b.id=l,l.schild=b,l.spruch=b.text,!0):!1}Ut.forEach(function(l){if(!l.text)return;let b=_0(l.text,l.ab.x>0);if(!l.versteckt){b.wo=function(){return b.ort.copy(l.ort),l.sicht};return}b.el.classList.add("lw-versteckt");let E=null,f=!1;b.wo=function(){if(l.sicht<.004)return f=!1,0;f||(f=!0,b.el.innerHTML=Q1(wx()),b.breit=0),b.ort.copy(l.ort);let I=l.sx>=innerWidth/2;return I!==E&&(E=I,b.seite=I?1:-1,b.breit=0,u||(b.el.classList.toggle("lw-nach-rechts",I),b.el.classList.toggle("lw-nach-links",!I))),l.sicht}});let Ur=0,ma=0,Fd=Mr.find(l=>l.ort==="ideen")||null,j1=Fd?Fd.el.querySelector("h2"):null,cs=600,Ax=["funke","linie","loesungen"].map(l=>Mr.find(b=>b.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Rx(){let l=j1?j1.getBoundingClientRect().top-(Fd.sicht<.5?innerHeight*.075:0):innerHeight*.74;Ax.forEach(b=>{b.s.sicht>.03&&(l=Math.min(l,b.h2.getBoundingClientRect().top))}),cs=l}function Dd(l,b){let E=innerWidth,f=innerHeight;if(l.sx<-900)return!1;let I=l.schild||M0(),G=(I&&(I.breit||I.el.offsetWidth)||230)*y(5.5/Math.max(.5,ot.uFokus.value-l.nah),.98,1.3);if(u)return(b?l.vz<.3||l.nah<.35||l.sy<172||l.sy>cs-60:l.vz<.1||l.sy<120||l.sy>cs-26)?!1:!(Math.abs(l.sy-19-ma)<32&&Math.abs(y(l.sx,G/2+10,E-G/2-10)-Ur)<G/2+22);if(b){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(f*.69,cs-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>cs-30||l.sx<8||l.sx>E-8)return!1;let q=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Ur;if((q?E-l.sx:l.sx)<13+G+(b?18:0))return!1;let Y=q?l.sx:l.sx-13-G,Z=q?l.sx+13+G:l.sx;return!(Math.abs(l.sy-ma)<34&&Ur>Y-26&&Ur<Z+26)}function Cx(l){let b=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=cs-26&&l.sx>20&&l.sx<b-20;if(l.sy<80||l.sy>cs-30||l.sx<8||l.sx>b-8)return!1;let E=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?b-l.sx:l.sx)>=13+E*.9}let eg=new Ti,zd=w(),tg=w(),$c=w();function Px(l){let b=Lo;if(b<.05)return 1.5;tg.set(Yr.x/b,Yr.y/b,0),zd.copy(l.weit).applyQuaternion(Ll);let E=innerHeight/(2*Math.tan(At.fov*Math.PI/360)),f=ot.uFokus.value,I=Math.max(.01,zd.length()),G=0;for(let q=1;q<=6;q++){let Y=q*.25;eg.setFromAxisAngle(tg,b*Y),$c.copy(zd).applyQuaternion(eg);let Z=E/Math.max(1,f-$c.z),pe=Ur+$c.x*Z,ce=ma-$c.y*Z;if($c.z/I<.06||ce<96||ce>cs-36||pe<40||pe>innerWidth-40)break;G=Y}return G}function Ix(l){let b=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>cs-56)return!1;if(u)return!0;let E=l.schild||M0(),f=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,I=l.sx>=Ur;if((I?b-l.sx:l.sx)<13+f+10)return!1;let G=I?l.sx:l.sx-13-f,q=I?l.sx+13+f:l.sx;return!(Math.abs(l.sy-ma)<34&&Ur>G-26&&Ur<q+26)}function Lx(l){let b=l.schild||M0(),E=(b&&b.breit||230)*1.1,f=l.sx>=Ur,I=u?y(l.sx,E/2+10,innerWidth-E/2-10)-E/2:f?l.sx:l.sx-15-E,G=I+E+(u?0:15),q=l.sy+(u?-19:0);for(let Y=0;Y<$i.length;Y++){let Z=Ut[$i[Y]];if(Z===l||!(Z.zeigen&&Z.t===0||Z.lbl>.02)||Z.sx<-900)continue;if(Math.abs(Z.sy-l.sy)<26&&Math.abs(Z.sx-l.sx)<70)return!1;let pe=Z.schild;if(!pe)continue;let ce=(pe.breit||230)*(pe.k||1)/2,de=pe.da?pe.x:Z.sx+(pe.seite||0)*(ce+13),De=pe.da?pe.y:Z.sy;if(Math.abs(De-q)<42&&I<de+ce+16&&G>de-ce-16)return!1}return!0}function ng(l){let b=l.schild;if(!b||l.sx<-900)return 0;let E=(b.breit||230)*(b.k||1)/2,f=(b.seite||0)*(E+(b.luft||13));for(let I=0;I<$i.length;I++){let G=Ut[$i[I]];if(G===l||!(G.lbl>.03)||!G.schild||!G.schild.da)continue;let q=G.schild,Y=q.breit*(q.k||1)/2;for(let Z=1;Z<=5;Z++){let pe=Z/6,ce=l.sx+(Ur-l.sx)*pe+f,de=l.sy+(ma-l.sy)*pe+(b.hoch||0);if(Math.abs(ce-q.x)<E+Y+10&&Math.abs(de-q.y)<30)return 0}}return 1}wo.forEach(function(l,b){let E=_0(l.text,l.seite>0),f=Pt(b),I=b===0,G=b===Et-1;E.el.classList.add("lw-antwort","lw-zufluss"),l.schild=E,u?(E.randX=l.seite,E.hoch=-34,E.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let q=ot.uFront.value,Y=q-f;return!(Wn>W.zuend)||Y<-bt-Mt||Y>1.6?0:(E.ort.copy(l.p[0]),u?(I?p(-bt+.05,-bt+.3,Y):p(-Mt-.02,-Mt+.08,Y))*(1-(G?p(.25,.5,Y):p(-.08,.02,Y))):p(-bt,-bt+.28,Y)*(1-p(.9,1.3,Y)))}});let Fx=1.9,ig=.14,Dx=.96,zx=2.2,rg=.995,Ud=l=>rg-X1-l*Mx,sg=-9,ag=0;function Ux(l,b,E){let f=Math.tan(At.fov*Math.PI/360),I=y(E,Le,Fn);J1(I,Wc),At.getWorldDirection(Fs);let G=2*Math.max(.5,ar.copy(Wc).sub(At.position).dot(Fs))*f/innerHeight,q=1-p(oe+.9,Te-.45,I);Wc.x+=Ys*20*G*q*Po,Wc.y-=fa*12*G*q*Po,Di.copy(Wc),zi.copy(Di).project(At),Ur=(zi.x*.5+.5)*innerWidth,ma=(-zi.y*.5+.5)*innerHeight;let Y=bl.material.uniforms,Z=1,pe=0,ce=2.4,de=b*.045/W.auftakt,De=Math.exp(-Math.pow((de-.036)/.0055,2));W1<.034&&de>=.034&&de<.05&&Oi>0&&(pn.ereignis("zuenden"),g0=Kt,Sd=Kt*7.31%1),W1=de,de<.05?(Z=p(.031,.037,de),pe=0,ce=2.4,m0&&(m0.style.opacity=(1-p(.016,.025,de)).toFixed(3)),Il&&(Il.style.setProperty("--lw-weg",p(.004,.026,de).toFixed(3)),Il.style.setProperty("--lw-fort",p(.002,.012,de).toFixed(3))),Ed=!1):Ed||(Ed=!0,m0&&(m0.style.opacity="0"),Il&&(Il.style.setProperty("--lw-weg","1"),Il.style.setProperty("--lw-fort","1")));let Ue=(E-oe)/(Te-oe),$e=ye(b),Ke=$e>0&&b<Se;Ad=Ue;let he=!Ke&&b>=Se?rr:0,nt=0,hn=0,wt=0,ze=!1;{let Xt=y((b-W.ring[0])/(W.ring[1]-W.ring[0]),0,1);Fo=1-(1-Xt)*(1-Xt)*(1-Xt)}{let Xt=y((b-W.eng[0])/(W.zuend-W.eng[0]),0,1);or=Xt*Xt*(.55+.45*Xt)}if(Ds=p(W.zuend-.003,W.zuend+.0015,b),x0=(yl+(ki-yl)*Math.pow(1-or,1.25))*(.1+.9*Fo),Ke){let Xt=ot.uZug.value*.18/(Te-oe),Ii=p(.03,.4,Math.abs(ot.uZug.value)),_t=p(.3,1,$e)*(1-p(Se-.0035,Se-4e-4,b));Io=p(Qu[0],Qu[1],Ue)*(1-p(Qu[2],Qu[3],Ue));{let Ht=qa?Ga-U1:0,Re=qa?Wa-B1:0;U1=Ga,B1=Wa;let ut=Math.abs(Ht)<.4&&Math.abs(Re)<.4?1:0,vi=1-Math.exp(-l*5),ai=Math.max(l,.008),N=1-Math.exp(-l*9);Zc+=(Ga-Zc)*N,Yc+=(Wa-Yc)*N;let Be=Math.max(Math.abs(Zc),Math.abs(Yc)),je=Math.hypot(Zc,Yc)||1,zn=Fx*Math.pow(y((Be-ig)/(Dx-ig),0,1),zx)*Po*(xd?1:0),vn=(-(Ht/ai)*1.35*ut-Zc/je*zn-kc*1+(u?.3:.03))*_t,Hi=(-(Re/ai)*1.35*ut-Yc/je*zn-y(Oi*22,-.5,.5)*_t*(1-p(.45,.62,Ue)))*_t;Yr.x+=(Hi-Yr.x)*vi,Yr.y+=(vn-Yr.y)*vi;{let Cn=Math.hypot(Yr.x,Yr.y);Cn>3.4&&Yr.multiplyScalar(3.4/Cn)}let $t=Math.hypot(Yr.x,Yr.y);$t>1e-5&&(O1.set(Yr.x/$t,Yr.y/$t,0),H1.setFromAxisAngle(O1,$t*l),Ll.premultiply(H1).normalize(),N1+=$t*l),Lo=$t}At.getWorldDirection(Fs),k1.copy(At.position).sub(Di).normalize(),Pd.set(0,-E,0),Z1.copy(K1).invert().premultiply(Ka),K1.copy(Ka);let _i=Eo;for(let Ht=0;Ht<rr;Ht++){let Re=Ut[Ht],ut=y((Ue-(Re.g-Re.reise))/Re.reise,0,1);ut>0&&!Re.los&&(Re.flugMit=!!(Re.zeigen&&Re.schild));let vi=ut>0&&Re.flugMit,ai=vi?ut*(.55+.45*ut):ut*ut*(.3+.7*ut);if(Re.eFlug=ai,ut>0&&ut<1){(Re.eAlt===null||Re.eAlt===void 0)&&(Re.eAlt=ai,Re.ev=0,Re.bew=0);let Cn=(ai-Re.eAlt)/Math.max(l,.001),Si=Math.sign(Re.ev)*p(.05,.25,Math.abs(Re.ev));Re.eAlt=ai,Re.ev+=(Cn-Re.ev)*(1-Math.exp(-l*6)),Re.bew+=(Si-Re.bew)*(1-Math.exp(-l*(Si*Re.bew>=0&&Math.abs(Si)>Math.abs(Re.bew)?7:4.5)))}else Re.eAlt=null,Re.ev=0,Re.bew=0;let N=p(Re.geb,Re.geb+.26,$e);Re.eb=N;let Be=.8+.2*Math.sin(Kt*(.45+Re.k%.9)+Re.k)+.55*Math.pow(Math.max(0,Math.sin(Kt*(.11+Re.k*7.7%.09)+Re.k*3.1)),60),je=N*(1-p(.88,1,ut)),zn=.024*(1-ai);if(Za.copy(Re.heim),!Re.text||Re.versteckt){zi.copy(Di).addScaledVector(Re.weit,1+.6*(1-N)*(1-N)),Za.lerp(zi,Io);let Cn=Re.weit.dot(k1),Si=Cn/Math.max(.01,Re.weit.length());Re.dvz=(Re.dvz||0)+((Si-(Re.vz||0))/Math.max(l,.001)-(Re.dvz||0))*(1-Math.exp(-l*4)),Re.vz=Si,Re.nah=Cn}if(ut>0){if(Re.los||(Re.los=w().copy(Za),Re.tVor=ut,Re.tBew=Kt,ut<.7&&(Re.flugMit||Re.hell>1.2)&&(Re.schweif=Jv())),ut>Re.tVor+1e-6&&(Re.tBew=Kt),vi){let Cn=p(0,.4,ut)*y((ut-Re.tVor)/Math.max(l,.001)/.25,0,1);Cn>.001&&(Y1.identity().slerp(Z1,Cn),Re.los.sub(Pd).applyQuaternion(Y1).add(Pd))}Re.tVor=ut,Za.copy(Re.los)}else Re.los=null,Re.flugMit=!1;if((ut<=0||ut>=1)&&Re.schweif>=0){let Cn=Re.schweif*(ys+1)*2;for(let Si=0;Si<(ys+1)*2;Si++)_i.aa[Cn+Si]=0;e1(Re)}Re.t=ut;let vn=Math.exp(-Math.max(0,Kt-Re.klick)*1.6),Hi=y(ut-Xt/Re.reise,0,1);Re.ort.set(Za.x+Math.sin(Kt*.33+Re.k)*zn,Za.y+Math.sin(Kt*.29+Re.k*1.7)*zn,Za.z).lerp(Di,ai);{let Cn=vi?Hi*(.55+.45*Hi):Hi*Hi*(.3+.7*Hi);ar.copy(Za).lerp(Di,Cn)}if(Re.schweif>=0&&Re.los){let Cn=Math.abs(Re.bew||0),Si=(Re.bew||0)<0,yn=(vi?.24:.17)*p(0,.7,Cn),we=je*p(0,.09,ut)*(1-p(.8,.97,ut))*(vi?.62:.2*Math.min(1.5,Re.hell))*p(0,.45,Cn),Ie=(vi?7.5:4.2)*(u?.8:1);ga.copy(Di).sub(Re.los).normalize();for(let ht=0;ht<=ys;ht++){let En=(Re.schweif*(ys+1)+ht)*2,oi=ht*yn/ys,ln=Si?Math.min(1,ai+oi):Math.max(0,ai-oi);zi.copy(Re.los).lerp(Di,ln),_i.pos.set([zi.x,zi.y,zi.z,zi.x,zi.y,zi.z],En*3),_i.tan.set([ga.x,ga.y,ga.z,ga.x,ga.y,ga.z],En*3),_i.aa[En]=_i.aa[En+1]=(Si?ai+oi<1:ai>oi)?we:0,_i.bb[En]=_i.bb[En+1]=Ie*(1-.82*ht/ys)}ze=!0}je>.05?(zi.copy(Re.ort).project(At),Re.sx=(zi.x*.5+.5)*innerWidth,Re.sy=(-zi.y*.5+.5)*innerHeight):Re.sx=-999,Re.hov=Re.lbl,t1.set([Re.ort.x,Re.ort.y,Re.ort.z,ar.x,ar.y,ar.z],Ht*6);let $t=Re.schweif>=0&&ut>0?p(0,.12,ut)*p(0,.5,Math.abs(Re.bew||0)):0;jf[Ht*2]=je*Re.hell*(Be+1.3*ai)*(1+1.4*Re.hov+2.2*vn+(vi?.9:.5)*$t),jf[Ht*2+1]=je*Re.hell*(ut>0&&ut<1?1:0)*Ii*(Re.schweif>=0?.35:1),ju[Ht*2]=Re.gr*(1+.6*Re.hov+.9*vn+(vi?.35:.15)*$t),ed[Ht*2]=ed[Ht*2+1]=Math.min(1,Re.hov*1.6+(vi?1:0)),Re.sicht=Re.versteckt?Re.hov*je:p(Re.auf,Re.auf+.07,Ue)*(1-p(.55,.92,ut)),he+=p(0,.028,Ue-Re.g);{let Cn=(Ue-Re.g)/.06;Cn>0&&Cn<1&&(nt+=Math.sin(Cn*Math.PI)*(1-Cn))}Ue>=Re.g&&hn++,ut>=.94&&wt++}nt=Math.min(nt,1.1),Dl+=(nt-Dl)*(1-Math.exp(-l*5)),nt=Dl;{let Ht=u?2:6,Re=1-Math.exp(-l*7),ut=Ue>q1,vi=innerWidth,ai=Lo<.5,N=ai?1.5:.7;Rx(),Ue<q1-.02&&Ut.forEach(yn=>{yn.fin=!1}),$i.forEach(yn=>{let we=Ut[yn];we.t>=.985?we.zeigen&&(we.zeigen=!1,we.sperre=Kt+2):we.t>0&&we.t<.9&&Oi<0&&we.flugMit&&!we.zeigen&&we.schild&&we.schild.id===we?(we.zeigen=!0,we.seit=Kt,we.dimm=1):we.zeigen&&we.t===0&&!(ut&&we.fin?we.sx>0&&we.sx<vi&&we.sy>60&&we.sy<cs-24&&we.vz>-.3:Kt-we.seit<N?Cx(we):Dd(we,!1))&&(we.zeigen=!1,we.fin=!1,we.sperre=Kt+1.2)}),Ue<Fl-.02&&(Fl=-9);let Be=-1,je=9;for(let yn=0;yn<rr;yn++){let we=Ut[yn],Ie=we.g-we.reise;we.t===0&&Ie>Ue&&Ie<je&&(je=Ie,Be=yn)}let zn=(yn,we)=>ng(Ut[we])-ng(Ut[yn])||Ut[yn].seit-Ut[we].seit,vn=yn=>!$i.some(we=>Ut[we].fin&&Ut[we].finPlatz===yn&&(Ut[we].zeigen||Ut[we].t>0&&Ut[we].t<1));if(ut){let yn=$i.filter(we=>{let Ie=Ut[we];return Ie.zeigen&&Ie.t===0&&!Ie.fin}).sort(zn);for(let we=yn.length-1;we>=0;we--){let Ie=Ut[yn[we]],ht=0;for(;ht<Ht&&!(vn(ht)&&Ud(ht)>=Ue+.003);)ht++;let En=ht<Ht?Ud(ht):Ue+.003,oi=Math.min(X1,rg-En);if(oi<.03){Ie.zeigen=!1;continue}Ie.g=En+oi,Ie.reise=oi,Ie.fin=!0,Ie.finPlatz=ht<Ht?ht:-1}}else if(Be>=0&&!Ut[Be].zeigen&&je-Ue<.03&&Oi>0&&je-Fl>.055){let yn=$i.filter(Ie=>Ut[Ie].t>0&&Ut[Ie].t<.985&&Ut[Ie].flugMit&&Ut[Ie].schild).map(Ie=>Ut[Ie].schild.seite),we=$i.filter(Ie=>{let ht=Ut[Ie];return ht.zeigen&&ht.t===0&&ht.lbl>.5&&Kt-ht.seit>.9&&(u?!yn.length:yn.indexOf(ht.schild.seite)<0)}).sort(zn)[0];if(we!==void 0){let Ie=Ut[Be],ht=Ut[we];[Ie.g,ht.g]=[ht.g,Ie.g],[Ie.reise,ht.reise]=[ht.reise,Ie.reise],ht.reise=.17,ht.g=je+.17,Fl=je}}let Hi=$i.filter(yn=>{let we=Ut[yn];return we.zeigen&&we.t===0||we.lbl>.02&&(!u||we.t===0)}).length,$t=ai?$e<.95?.4:.22:.14,Cn=!ut;if(ut)for(let yn=0;yn<Ht;yn++)vn(yn)&&Ud(yn)>=Ue+.03&&(Cn=!0);let Si=ut&&!Cn&&Hi<2;if(Si&&(Cn=!0),Hi<Ht&&Cn&&$e>.2&&Kt-Id>$t){let yn=$i.filter(we=>{let Ie=Ut[we];return!Ie.zeigen&&Ie.t===0&&Ie.eb>.55&&!(Ie.sperre>Kt)&&(ut&&!Si||Ie.g-Ie.reise-Ue>(Si?.015:.035))&&(ai?Dd(Ie,!0):Ix(Ie)&&(Ie.dauer=Px(Ie))>=(Hi<2?.5:.75))}).sort((we,Ie)=>ai?Ut[Ie].nah-Ut[we].nah:Ut[Ie].dauer-Ut[we].dauer||Ut[Ie].nah-Ut[we].nah);for(let we=0;we<yn.length&&Hi<Ht&&Kt-Id>$t;we++){let Ie=Ut[yn[we]];if(Lx(Ie)&&Tx(Ie)&&(Ie.zeigen=!0,Ie.seit=Kt,Ie.schieb=0,Ie.dimm=1,Ie.fin=Si,Ie.finPlatz=-1,Ie.vzMin=ai?.1:-.02,Hi++,Id=Kt,Lo>.2&&Kt-sg>.28&&(sg=Kt,pn.ereignis("tipp",yn[we])),!ut)){let ht=null;for(let En=0;En<rr;En++){let oi=Ut[En];!oi.zeigen&&oi.t===0&&(!ht||oi.g-oi.reise>ht.g-ht.reise)&&(ht=oi)}ht&&ht.g-ht.reise>Ie.g-Ie.reise&&([Ie.g,ht.g]=[ht.g,Ie.g],[Ie.reise,ht.reise]=[ht.reise,Ie.reise])}}}Ut.forEach(yn=>{yn.vorn=0}),$i.forEach(yn=>{let we=Ut[yn];we.dimmZ=1,we.schiebZ=0});{let yn=$i.filter(we=>Ut[we].lbl>.03&&Ut[we].schild&&Ut[we].schild.da);yn.forEach(we=>{let Ie=Ut[we],ht=Ie.schild,En=ht.breit*(ht.k||1)/2+14,oi=11*(ht.k||1)+14;Math.abs(Ur-ht.x)<En&&Math.abs(ma-ht.y)<oi&&(Ie.dimmZ=0,Ie.t>0&&(Ie.wegF=!0))});for(let we=0;we<yn.length;we++)for(let Ie=we+1;Ie<yn.length;Ie++){let ht=Ut[yn[we]],En=Ut[yn[Ie]],oi=ht.schild,ln=En.schild,_a=oi.y-(ht.schieb||0),ya=ln.y-(En.schieb||0),Bs=ht.t>0&&Kt-(ht.tBew||-9)<.4,Ee=En.t>0&&Kt-(En.tBew||-9)<.4,me=Bs||Ee;if(Math.abs(oi.x-ln.x)>(oi.breit*(oi.k||1)+ln.breit*(ln.k||1))/2+(me?34:12)||Math.abs(_a-ya)>=(me?62:44))continue;if(me){(Bs&&Ee?ht.t>En.t?ht:En:Bs?En:ht).dimmZ=0;continue}let ge=(44-Math.abs(_a-ya))/2,ct=_a<=ya?ht:En,Vt=ct===ht?En:ht;if(ct.schiebZ-=ge,Vt.schiebZ+=ge,Math.abs(oi.y-ln.y)<(ai?21:34)&&Math.abs(oi.x-ln.x)<(oi.breit*(oi.k||1)+ln.breit*(ln.k||1))/2+(ai?-4:10)){let kt=ht.seit>En.seit?ht:En;kt.dimmZ=0,ai||(kt.dimm=Math.min(kt.dimm===void 0?1:kt.dimm,.5))}}$i.forEach(we=>{let Ie=Ut[we];Ie.t>0&&Ie.wegF?Ie.dimmZ=0:Ie.t===0&&(Ie.wegF=!1)})}qc=0,$i.forEach(yn=>{let we=Ut[yn];we.dimm=(we.dimm===void 0?1:we.dimm)+(we.dimmZ-(we.dimm===void 0?1:we.dimm))*(1-Math.exp(-l*(we.dimmZ<we.dimm?15:9))),we.schieb=(we.schieb||0)+(we.schiebZ-(we.schieb||0))*(1-Math.exp(-l*5));let Ie=we.zeigen?(we.t>0?1:we.fin?p(-.35,-.05,we.vz):p(we.vzMin===void 0?.1:we.vzMin,(we.vzMin===void 0?.1:we.vzMin)+.2,we.vz))*p(.3,.7,Io):0;if(we.lbl+=(Ie-we.lbl)*Re,we.t>0){let ht=we.sx>-900?Math.hypot(we.sx-Ur,we.sy-ma):0;(we.d0===null||we.d0===void 0)&&(we.d0=Math.max(ht,40));let En=Math.min(p(.08,.26,ht/we.d0),p(22,58,ht))*(1-p(.9,.975,we.t));En*=1-p(.15,.5,ar.copy(we.ort).distanceTo(At.position)-Di.distanceTo(At.position)),we.lbl=Math.min(we.lbl,En),we.zug=1-En}else we.d0=null,we.zug=0;we.vorn=we.lbl,we.zeigen&&we.t>0&&(we.mit=!0),we.mit&&we.t<.985&&(qc=Math.max(qc,p(.8,.985,we.t))),we.mit&&we.t>=.95?(we.mit=!1,Oi>0&&!we.wTon&&(we.wTon=!0,Td=Kt,pn.ereignis("wunsch",yn))):we.t===0&&(we.mit=!1,we.wTon=!1)})}Ms.attributes.position.needsUpdate=!0,Ms.attributes.aA.needsUpdate=!0,Ms.attributes.aG.needsUpdate=!0,Ms.attributes.aS.needsUpdate=!0,td.striche.material.uniforms.uStrich.value=Ii,(ze||_i.m.visible)&&["position","aTan","aA","aB"].forEach(Ht=>{_i.g.attributes[Ht].needsUpdate=!0}),_i.m.visible=ze,wt>v0&&v0>=0&&Oi>0&&Kt-V1>.075&&(V1=Kt,pn.ereignis("idee",wt/rr)),v0=wt}else v0=Ue<=-.02?0:rr,Io=0,_x=-1,Fl=-9,qc=0,Lo=0,Yr.set(0,0,0),Dl*=Math.exp(-l*1.6),b<Se&&(Dl=0),nt=Dl,Eo.m.visible&&(Eo.m.visible=!1,Eo.aa.fill(0),Ut.forEach(e1)),$i.forEach(Xt=>{let Ii=Ut[Xt];Ii.zeigen=!1,Ii.lbl=0,Ii.mit=!1,Ii.zug=0});td.punkte.visible=td.striche.visible=Ke;{let Xt=Ke&&Io>.5&&!u;Xt!==$1&&($1=Xt,i.classList.toggle("lw-o-wolke",Xt))}Do!==null&&Do<W.ring[0]&&b>=W.ring[0]&&b<W.eng[0]&&Oi>0&&(Rd=Kt,pn.ereignis("ring")),Do!==null&&Do<W.eng[0]+.003&&b>=W.eng[0]+.003&&Oi>0&&pn.ereignis("enger"),Do!==null&&Do<W.zuend&&b>=W.zuend&&Oi>0&&(Qs=Kt,ot.uWelle0.value.set(Xc.x,Xc.y,Xc.z,Kt),pn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Do=b;let ke=Kt-Qs,xt=Qs>0&&ke>=0&&ke<4,lt=xt?(1-Math.exp(-ke*30))*Math.exp(-ke*3):0,Me=Kt-Rd,rn=Rd>0&&Me>=0&&Me<3&&b<W.zuend?(1-Math.exp(-Me*20))*Math.exp(-Me*2.4):0,St=Ki.material.uniforms;Ki.visible=Fo>.002&&Ds<1&&b<W.zuend+.004,Ki.visible&&(Ki.position.copy(Di),St.uR.value=x0,St.uB.value=(u?.019:.0165)*(1-.4*or)+.005,St.uA.value=p(0,.22,Fo)*(.8+2*or*or+.55*rn)*(1-Ds),St.uEng.value=or,St.uInnen.value=.1*Fo+1.25*Math.pow(or,1.5));let Ln=la.material.uniforms;if(la.visible=xt||or>.02&&Ds<1,la.visible){let Xt=xt?Xc:Di,Ii=2*Math.max(.5,ar.copy(Xt).sub(At.position).dot(Fs))*f/innerHeight;la.position.copy(Xt),Ln.uPx.value=u?620:900,la.scale.setScalar(Ln.uPx.value*Ii),Ln.uA.value=xt?ke:-1,Ln.uEng.value=or*or*(1-Ds)}if(ca.visible=xt&&ke<1,ca.visible){let Xt=ca.material.uniforms;ca.position.copy(Xc),Xt.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-ke*4.5)),Xt.uB.value=.012+.03*ke,Xt.uA.value=Math.exp(-ke*5.5)*.55*(1-Math.exp(-ke*40))}let Ze=Xr.material.uniforms,xn=b>W.zuend,mn=0,ni=-1,_n=0,gn=0;if(a&&(Cd+=((Ya===null?0:(E-Ya)/Math.max(l,.004))-Cd)*(1-Math.exp(-l*9))),wo.forEach(function(Xt,Ii){let _t=Pt(Ii),_i=xn?y((E-(_t-bt))/bt,0,1):0;Xt.z.set(_i*_i*(3-2*_i)*.55+_i*.45,p(_t+.05,_t+1.05,E),p(_t-bt+.3,_t-.2,E)*(1-p(_t+.9,_t+2.7,E)),xn?p(_t-bt,_t-bt+.32,E):0);let Ht=a?_t-(Xt.vor||0):_t,Re=xn?p(Ht,Ht+.32,E):0;if(mn+=Re,a){if(E<Ht-.3||!xn)Xt.tonDa=!1,Xt.blitzZeit=-99,Xt.tAn=-99;else if(!Xt.tonDa)if(Ya!==null&&Ya<Ht&&Oi>0){let je=Math.min(Cd,(E-Ya)/Math.max(l,.004)*1.5),zn=E>=Ht?0:je>1e-4?(Ht-E)/je:9;if(zn<.11){let vn=pn.muendung?pn.muendung(Ii,zn):null;(vn!==null||zn===0)&&(Xt.tonDa=!0,Xt.blitzZeit=Kt+(vn||0),Xt.tAn=-99)}}else E>=Ht&&(Xt.tonDa=!0)}else Ya!==null&&Ya<_t&&E>=_t&&Oi>0&&xn?(Xt.blitzZeit=Kt,Xt.tAn=-99,pn.ereignis("muendung",Ii)):E<_t-.05&&(Xt.blitzZeit=-99,Xt.tAn=-99);let ut=Kt-Xt.blitzZeit,vi=Xt.blitzZeit>0&&ut>=0&&ut<4,ai=vi?Math.exp(-ut*2.1)*(1-Math.exp(-ut*16)):0,N=a&&Xt.pT?-Xt.pT.y:_t-Sn,Be=vi?N+ut*2.6:99;if(Xt.blitz=xn?.45*Math.exp(-Math.pow((E-Ht)/.38,2))+.9*ai:0,vi&&Be>=E-.05&&Xt.tAn<0&&(Xt.tAn=Kt),Ze.uKom.value[Ii].set(N,Re,Be,vi?Math.exp(-ut*.9)*(1-Math.exp(-ut*25))*(1-p(E-.1,E+.3,Be))*1.1:0),Xt.tAn>0){let je=Kt-Xt.tAn;je<2.5&&(gn=Math.max(gn,(1-Math.exp(-je*14))*Math.exp(-je*2.4)))}Xt.blitz>_n&&(_n=Xt.blitz,ni=Ii)}),Ya=E,Kv.visible=xn&&E>Pt(0)-bt-.05&&E<Pt(Et-1)+2.8,Rc.visible=_n>.01,Rc.visible){let Xt=wo[ni],Ii=a&&Xt.pT?Xt.pT:Xt.p[3],_t=Rc.material.uniforms,_i=2*Math.max(.5,ar.copy(Ii).sub(At.position).dot(Fs))*f/innerHeight;_t.uStark.value=Math.min(.9,.75*_n),_t.uUnruhe.value=.15,_t.uGlimm.value=0,_t.uSplit.value.set(9,0),_t.uBunt.value=0,_t.uWeich.value=1,id(Rc,Ii,1.4+1.4*_n,(15+26*_n)*(u?.7:1),_i)}let fi=2*Math.max(.5,Math.hypot(At.position.x,At.position.z))*f/innerHeight;Xr.visible=b>=W.zuend-.001&&E>Ve+.005&&E<30,Xr.visible&&(Ze.uKern.value=(u?1.3:1.55)*fi,Ze.uEnde.value=E,Ze.uAn.value=1,Ze.uZuend.value=xt?Math.exp(-ke*5)*.6:0,Ze.uBreit.value=Math.min(1.8,((Ze.uKern.value*(1+Et*Ze.uSchritt.value)*2.7+2*fi)*2+4*fi)*2.8*3.4));let bi=he/rr,Nr=p(Ve,qe,E),kr=1-p(.5,.9,bi),mi=Math.abs(Oi);wd-=l,(wd<=0||mi>.02&&G1<=.02&&Kt-g0>.7)&&kr>0&&Z>.9&&(g0=Kt,Sd=Kt*7.31%1,wd=3+Kt*3.7%1*1.4),G1=mi;let Kr=Kt-g0;Y.uSplit.value.set(kr>0?Kr:9,Sd);let lr=Kt-Td,fn=Math.max(qc,lr>=0&&lr<3.5?Math.exp(-lr*2.3):0)*1.45;Y.uGlimm.value=(Math.exp(-Kr*5)*.55+Math.min(.6,mi*7))*(.35+.65*kr)+nt*.7+ot.uPuls.value*.5+De*1.4+fn*1.05+rn*.9+or*or*(1-Ds)*.8+lt*1.2+gn*.9,Y.uGlimm.value+=.7*p(.92,1,bi)*(1-Ds),Y.uUnruhe.value=(1-.62*bi)*(1-.5*Nr)+or*(1-Ds)*.5,Y.uFlach.value=pe,Y.uStark.value=Z*(1-p(-.2,4,E)*.85);let $r=p(W.zuend-.0015,W.zuend+.0025,b),us=1-.5*Math.pow(or,1.4),va=p(.92,1,bi)*(1-$r),zs=(de<.05?ce:2.4+4.6*bi+.6*Nr+nt*.9)*(1+.9*De+.36*fn+.3*rn+.25*gn),Us=(13+37*bi+14*Nr)*(1+nt*.12+1.5*De+.42*fn+.3*rn+.18*gn)*(u?.65:1)*us*(1+.3*va),Ri=(2.2+.22*mn)*(1+.35*gn)*(u?.85:1),xa=(13+1.6*mn)*(1+.45*gn+.35*lt)*(u?.75:1);id(bl,Di,zs+(Ri-zs)*$r,Us+(xa-Us)*$r,G),bl.visible=Y.uStark.value>.002,Y.uWarm.value=p(0,.3,bi)*(1-$r)*(1-.6*or),ot.uFunkeL.value.set(Di.x,Di.y,Di.z,Y.uStark.value*(.6+.9*bi+.5*rn+.5*or*(1-Ds)+1.6*lt+.6*gn)),ot.uRingL.value.set(Di.x,Di.y,Di.z,x0),ot.uRingHell.value=Ki.visible?p(0,.5,Fo)*(.35+2*or)*(1-Ds):0,ot.uStrahlL.value.set(Ve,E,Xr.visible?(.42+.085*mn)*(1+1.5*lt):0,Ze.uKern.value*(1+Ze.uSchritt.value*mn)*2.7+2*fi),ag=mn}Vn.forEach(function(l){let b=l.b/2+.04,E=l.h/2+.04,f=[],I=[];[[0,E,b,E,0,.25],[b,E,b,-E,.25,.7],[b,-E,0,-E,.7,1]].forEach(Y=>{[1,-1].forEach(Z=>{f.push(Y[0]*Z,Y[1],0,Y[2]*Z,Y[3],0),I.push(Y[4],Y[5])})});let G=new $n;G.setAttribute("position",new di(f,3)),G.setAttribute("aL",new di(I,1));let q=new Da(G,Ic.material.clone());q.renderOrder=16,q.frustumCulled=!1,l.gruppe.add(q),l.rahmen=q.material.uniforms});let og=et.farben.map(function(l,b){let E=Gc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let f={};return J(pi(b)).getRGB(f,Ei),E.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),zl=[],Bd=[],lg=new Float32Array(Ge),Nd=new Float32Array(Ge),kd=w(),b0=w(),zi=w(),ga=w();for(let l=0;l<Ge;l++)zl.push(w()),Bd.push({x:0,y:0,w:0});let Jc=new $n,cg=new Float32Array(Ge*6),Od=new Float32Array(Ge*2);Jc.setAttribute("position",new Wt(cg,3).setUsage(Cs)),Jc.setAttribute("aA",new Wt(Od,1).setUsage(Cs));let S0=new Da(Jc,new an(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Ct)));S0.frustumCulled=!1,S0.renderOrder=5,Yt.add(S0);let Hd=-1,ug=0,w0=1.4,E0=null;function hg(){let l=Math.tan(Al*Math.PI/360),b=At.aspect<.8;!E0&&Ha&&(E0=Ha.closest(".lw-text"));let E=E0?E0.offsetTop:0;return(E>20?1-2*Math.max(b?120:96,E-(b?26:58))/innerHeight:b?.7:.53)*6.2*l}function Bx(l,b){let E=Math.tan(At.fov*Math.PI/360),[f,I]=Vn,G=xs,q=b>4.7&&b<I.oben_s-3||!!G&&b>I.unten_s+4.6&&b<G.oben_s-2.4,Y=ft&&!u?p(ee+.62,ee+.9,b)*(1-p(ee+1.9,ee+2.3,b)):0;if(q){At.getWorldDirection(Fs),kd.setFromMatrixColumn(At.matrixWorld,0),b0.setFromMatrixColumn(At.matrixWorld,1);let de=0;for(let $e=0;$e<Ge;$e++){let Ke=Bd[$e];ti($e,b,gr,zl[$e],ga),Ke.w=2*Math.max(.5,ar.copy(zl[$e]).sub(At.position).dot(Fs))*E/innerHeight,ar.copy(zl[$e]).project(At),Ke.x=(ar.x*.5+.5)*innerWidth,Ke.y=(-ar.y*.5+.5)*innerHeight,de=Math.max(de,Ke.y),ti($e,b+.85,gr,zi,ga),zi.project(At),lg[$e]=(zi.x*.5+.5)*innerWidth}let De=de+(u?46:70);for(let $e=0;$e<Ge;$e++)Nd[$e]=y(lg[$e],70,innerWidth-70);let Ue=1-p(ee+2.6,ee+4.2,b);for(let $e=0;$e<Ge;$e++){let Ke=og[$e],he=Bd[$e],nt=Dt($e),hn=u?4.9+.5*$e:5+.29*$e,wt,ze;if(u)wt=p(nt-.83,nt-.63,b)*($e<Ge-1?1-p(nt-.05,nt+.13,b):1-p(nt+.35,nt+.7,b)),ze=p(nt-.83,nt-.63,b);else{wt=p(nt-.95,nt-.45,b)*Ue,ze=p(nt-.4,nt-.15,b)*($e<Ge-1?1-p(nt+Kn-.65,nt+Kn-.42,b):ft?1-p(ee+.3,ee+.5,b):1)*(1-p(ee+1.6,ee+2.6,b)),ze=Math.max(ze,Y);let Me=y(Math.round((b-tn)/Kn),0,Ge-1),rn=p(tn-1.2,tn-.7,b)*(1-p(ee+(ft?.3:.4),ee+(ft?.7:1.2),b));$e!==Me&&(wt*=1-.55*rn)}let ke=$e===f.leit?f:I,xt=$e===f.leit?p(_s+.05,_s+1.05,b)*(1-p(f.oben_s-3.9,f.oben_s-2.7,b)):$e===I.leit?p(f.unten_s+5.2,f.unten_s+6.2,b)*(1-p(I.oben_s-3.9,I.oben_s-2.7,b)):0;if(G&&$e===G.leit){let Me=p(I.unten_s+5.2,I.unten_s+6.2,b)*(1-p(G.oben_s-3.9,G.oben_s-2.7,b));Me>xt&&(xt=Me,ke=G)}wt=Math.max(wt,xt),ze=Math.max(ze,p(.5,1,xt));{let Me=xt>.02?ke.leitText:ft&&(u||b>ee+.56)?ft[$e]:et.farben[$e][1];Ke.platz.textContent!==Me&&(Ke.el.classList.toggle("lw-leit",xt>.02),Ke.el.classList.toggle("lw-konz",!!ft&&Me===ft[$e]),Ke.platz.textContent=Me,Ke.breit=Math.max(Ke.el.offsetWidth,Ke.platz.offsetWidth)+8||0)}Ke.sicht=wt,Ke.ort.copy(zl[$e]).addScaledVector(kd,(Nd[$e]-he.x)*he.w).addScaledVector(b0,(he.y-De)*he.w),Math.abs(ze-Ke.platzA)>.004&&(Ke.platzA=ze,Ke.platz.style.opacity=ze.toFixed(3));let lt=(De-15-he.y-10)/Math.max(1,De-he.y);ar.copy(zl[$e]).addScaledVector(b0,-10*he.w),zi.copy(ar).addScaledVector(kd,(Nd[$e]-he.x)*he.w*lt).addScaledVector(b0,-(De-15-he.y-10)*he.w),cg.set([ar.x,ar.y,ar.z,zi.x,zi.y,zi.z],$e*6),Od[$e*2]=wt*.22,Od[$e*2+1]=wt*.8}Jc.attributes.position.needsUpdate=!0,Jc.attributes.aA.needsUpdate=!0}else for(let de=0;de<Ge;de++)og[de].sicht=0;S0.visible=!1;let Z=y(Math.floor((b-tn)/Kn)+1,0,Ge);Z>Hd&&Hd>=0&&Oi>0&&Kt-ug>.09&&(ug=Kt,pn.ereignis("bahn",Z-1)),Hd=Z;let pe=p(fe-1.5,fe+1.2,b),ce=e0.material.uniforms;if(e0.visible=pe>.001,e0.visible){At.getWorldDirection(Fs);let de=2*Math.max(.5,ar.copy(i1).sub(At.position).dot(Fs))*E/innerHeight;w0+=(hg()-w0)*(1-Math.exp(-l*5)),ce.uStark.value=pe,ce.uGlimm.value=ot.uPuls.value*.7,ce.uUnruhe.value=.8-.1*Rl,ce.uBunt.value=.6+.1*Rl,id(e0,i1,3.2+Rl*1.5+ot.uPuls.value*1.2,(24+Rl*13)*(u?.7:1),de)}}let fg=nn?Ls(nn.licht):null,Br={t:0},Ul=nn?nn.baue({szene:Yt,kamera:At,renderer:Pe,U:ot,KUNDE:dr,LEICHT:u,ADD:Ct,weich:p,klemme:y,tafel:Ls,v3:w,spektrum:J,zuf:k,BAHN_X:Zt,S_ST:nr,ZONE:xs,L3:Ot,wurzel:e,html:i,Klang:pn,schild:Gc,leuchten:sr,korn:Ao,param:n,bandOrt:(l,b,E,f)=>ti(l,b,gr,E,f)}):null;window.addEventListener("resize",bd),bd(),d0();let Qc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,jc=null,T0=-1,Vd=Qc?(function(){let l=document.createElement("canvas"),b=l.getContext("2d");if(!b)return null;let E=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",l);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=f.map(function(ze){let ke=document.createElement("canvas"),xt=96,lt=xt/2,Me=ke.getContext("2d");ke.width=ke.height=xt;let rn=function(St,Ln,Ze,xn,mn){let ni=Me.createRadialGradient(0,0,0,0,0,Ze);ni.addColorStop(0,xn),ni.addColorStop(.3,mn),ni.addColorStop(1,"rgba(0,0,0,0)"),Me.save(),Me.translate(lt,lt),Me.scale(St,Ln),Me.fillStyle=ni,Me.beginPath(),Me.arc(0,0,Ze,0,6.2832),Me.fill(),Me.restore()};return Me.globalCompositeOperation="lighter",rn(1,1,lt*.5,"#ffffff",ze),rn(1,.085,lt,"#ffffff",ze),rn(.085,1,lt,"#ffffff",ze),ke}),G=[],q=1,Y=0,Z=0,pe=!0,ce=0,de=Math.random(),De=0,Ue=0,$e=0,Ke=function(){q=Math.min(u?1.25:1.5,window.devicePixelRatio||1),Y=innerWidth,Z=innerHeight,l.width=Math.round(Y*q),l.height=Math.round(Z*q),pe=!0};Ke(),window.addEventListener("resize",Ke);let he=(ze,ke)=>ze+(ke-ze)*Math.random(),nt=(Qc===2?120:64)*(u?.6:1),hn=Qc===2?1.3:1;function wt(ze,ke){let xt=ze[2]-ze[0],lt=ze[3]-ze[1],Me=ke%1*2*(xt+lt);return Me<xt?[Me-xt/2,-lt/2]:Me<xt+lt?[xt/2,Me-xt-lt/2]:Me<2*xt+lt?[xt/2-(Me-xt-lt),lt/2]:[-xt/2,lt/2-(Me-2*xt-lt)]}return{stoss(ze){let ke=ze[2]-ze[0],xt=ze[3]-ze[1],lt=Math.hypot(ke,xt)/2;Ue=(ze[0]+ze[2])/2,$e=(ze[1]+ze[3])/2;for(let Me=0;Me<nt;Me++){let rn=Math.random()*6.2832,St=he(.42,1.12)*lt*(Math.random()<.2?1.2:1),Ln=he(1.7,2.6);G.push({x:Math.cos(rn)*ke*.04,y:Math.sin(rn)*xt*.04,vx:Math.cos(rn)*St*Ln,vy:Math.sin(rn)*St*Ln*.8-he(0,30),zug:Ln,fall:he(18,46)*hn,r:he(8,17)*(Math.random()<.14?1.6:1)*hn*(u?.8:1),alt:-he(0,.12),leben:he(1.3,2.5),f:Me%f.length,ph:Math.random()*6.28,fl:he(7,15),a:he(.65,1)})}},bild(ze,ke,xt){if(ke&&(Ue=(ke[0]+ke[2])/2,$e=(ke[1]+ke[3])/2),ke&&xt){if(ce-=ze,ce<=0){ce=(Qc===2?.1:.2)*he(.5,1.5);let lt;if(Math.random()<.45){let Me=Math.random()*6.2832,rn=u?12.5:14.4,St=Math.min(ke[2]-ke[0],rn*22)/2+he(6,22),Ln=rn*1.25+he(6,16);lt=[Math.cos(Me)*St,(ke[3]-ke[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-rn*1.25+Math.sin(Me)*Ln]}else lt=wt(ke,Math.random());G.push({x:lt[0],y:lt[1],vx:lt[0]*.012,vy:lt[1]*.012-4,zug:1,fall:0,r:he(8,15)*hn*(u?.8:1),alt:0,leben:he(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:he(5,9),a:he(.6,.95)})}if(Qc===2&&(de=(de+ze/4.4)%1,De-=ze,De<=0)){De=.014;let lt=wt(ke,de);G.push({x:lt[0],y:lt[1],vx:0,vy:0,zug:1,fall:0,r:he(9,15),alt:0,leben:he(.4,.7),f:Math.random()<.5?7:Math.floor(de*7),ph:0,fl:0,a:.85})}}if(!G.length){pe||(b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,l.width,l.height),pe=!0);return}pe=!1,b.setTransform(q,0,0,q,0,0),b.clearRect(0,0,Y,Z),b.globalCompositeOperation="lighter",G.length>320&&G.splice(0,G.length-320);for(let lt=G.length-1;lt>=0;lt--){let Me=G[lt];if(Me.alt+=ze,Me.alt>=Me.leben){G.splice(lt,1);continue}if(Me.alt<0)continue;let rn=Math.exp(-ze*Me.zug);Me.vx*=rn,Me.vy=Me.vy*rn+Me.fall*ze,Me.x+=Me.vx*ze,Me.y+=Me.vy*ze;let St=Me.alt/Me.leben,Ln=Me.a*Math.min(1,Me.alt*14)*(St>.55?1-(St-.55)/.45:1)*(Me.fl?.62+.38*Math.sin(Me.ph+Me.alt*Me.fl):1),Ze=Me.r*(1-.35*St);Ln<=.01||(b.globalAlpha=Ln,b.drawImage(I[Me.f],Ue+Me.x-Ze,$e+Me.y-Ze,Ze*2,Ze*2))}b.globalAlpha=1}}})():null,Gd=new jo,eu=ue,Wd=!0,A0=!document.hidden,Kt=0,tu=null,R0=-99,qd=null,C0=0,dg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){A0=!document.hidden,pn.sicht&&pn.sicht(A0),A0&&(Gd.getDelta(),P0(1500),Bt.letzt=0,requestAnimationFrame(Kd))}),window.addEventListener("resize",function(){P0(1500)});let Xd=w(),js=w(),nu=w(),Zd=w(),Ka=new Ti,Nx=new Ti,kx=new Ti,Ox=new ps,Yd=w(),Hx=new Ti;function Vx(l,b){let E=1-p(-1.5,1.5,l),f=b&&Wn<W.zuend?1-p(Se+.0015,W.zuend-.005,Wn):0,I=b?1-f:1;Ml.a.material.uniforms.uDa.value=I,Ml.b.visible=f>.002,Ml.b.material.uniforms.uDa.value=f,Cc.a.visible=E*I>.001,Cc.a.material.uniforms.uHell.value=E*I,Cc.b.visible=E*f>.002,Cc.b.material.uniforms.uHell.value=E*f,f>.002&&(Yd.set(0,-l,0),[Ml.b,Cc.b].forEach(function(G){G.quaternion.copy(Ll),G.position.copy(Yd).applyQuaternion(Ll).negate().add(Yd)})),bs.quaternion.copy(b?Ll:Hx)}function Kd(){if(!A0)return;requestAnimationFrame(Kd);let l=Math.min(Gd.getDelta(),.05);if(ls)return;Kt+=l,Wn<0?(br=Va,Nc=br):br+=(Va-br)*(1-Math.exp(-l*6.5)),Math.abs(Va-br)<2e-5&&(br=Va),Wn=Ft(br),u0=un(br),Oi+=((br-Nc)/Math.max(l,.001)-Oi)*(1-Math.exp(-l*8)),Nc=br;let b=fg?fg(u0):0,E=hd(Wn)+b,f=Dc(Wn)+b;le(f,Wd?9:l),C0+=((f-(qd===null?f:qd))/Math.max(l,.001)-C0)*(1-Math.exp(-l*10)),qd=f,ot.uZug.value=y(C0*.11,-1.3,1.3),ot.uFront.value=f,ot.uZeit.value=Kt,Ao.uniforms.uZeit.value=Kt%10,ot.uPuls.value*=Math.exp(-l*2.2),ot.uFluss.value+=l*(.85+1.25*Math.max(0,C0)),ot.uNebel.value=1-p(-3,2,f),bs.visible=ot.uNebel.value>.001&&x.indexOf("nebel")<0,Ys+=(Ga-Ys)*(1-Math.exp(-l*3.5)),fa+=(Wa-fa)*(1-Math.exp(-l*3.5)),Po+=((qa?1:0)-Po)*(1-Math.exp(-l*5)),ot.uMausAn.value=Po,qa&&ot.uMaus.value.set(Ga,-Wa),Xa*=Math.exp(-l*1.4),kc+=(Xa-kc)*(1-Math.exp(-l*5));let I=y(Ys+kc,-1.4,1.4);ux(br,I),cx(),tu===null?f>=0&&i.classList.add("lw-gebrochen"):tu<0&&f>=0?(R0=Kt,i.classList.add("lw-gebrochen"),ot.uWelle0.value.set(ka.x,ka.y,ka.z,Kt),pn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&tu>=-.3&&i.classList.remove("lw-gebrochen"),tu=f,dg!==null&&(R0=Kt-dg,ot.uWelle0.value.set(ka.x,ka.y,ka.z,R0));let G=Kt-R0,q=G<6?Math.exp(-G*1.7):0,Y=G<2?Math.exp(-G*11):0,Z=G<3?Math.exp(-G*2.4)*(1-Math.exp(-G*22)):0,pe=p(-2,-1.3,f),ce=p(-1.5,-1,f)*(1-p(14,22,f)),de=.44*(1-p(-1.6,-.9,f)),De=Math.exp(-Math.pow((f+.86)/.1,2));Ic.material.uniforms.uZeichne.value=pe,Ic.material.uniforms.uAn.value=1-p(12,20,f)*.9+De*1.5,Ic.visible=pe>0&&f<24,To.uniforms.uLicht.value=ce,a1.uniforms.uLicht.value=ce,To.uniforms.uBruch.value=q,To.uniforms.uGlut.value=p(Fn-2.5,Fn+.1,f)*(1-p(10,20,f)*.7)+q*1.2,To.uniforms.uFarbig.value=p(-.1,.3,f),Pc.visible=sd.visible=ce>.002,Lc.material.uniforms.uInnen.value=y((f-Fn)/-Fn,0,1)*1.15,Lc.visible=f>Fn&&f<26;let Ue=p(-2,-1.3,f)*(1-p(.6,3.5,f)),$e=ue+(Math.sin(Kt*.5)*.012+Ys*.13)*Ue;Math.abs($e-eu)>1e-5&&(eu+=($e-eu)*(1-Math.exp(-l*7)),Qv(eu)),Sl.rotation.z=eu-ue+de,Sl.rotation.x=fa*.1*Ue,Sl.rotation.y=Math.sin(Kt*.3)*.03+Ys*.06*Ue,ua.material.uniforms.uBruch.value=q,ua.material.uniforms.uGrell.value=Y,ua.material.uniforms.uRest.value=p(-.05,.4,f)*(1-p(3,7,f)),ua.visible=f>-.1&&f<8,Xs.material.uniforms.uR.value=G*.16,Xs.material.uniforms.uA.value=G<5?Math.exp(-G*1.1)*1.4:0,Xs.visible=G<5,ot.bandHell.value=1+q*.9;let Ke=-1,he=-1,nt=0,hn=0;if(Vn.forEach((Ze,xn)=>{let mn=y((f-Ze.oben_s)/(Ze.unten_s+.4-Ze.oben_s),0,1),ni=p(Ze.s+1,Ze.s+2.6,E),_n=p(Ze.oben_s-2.2,Ze.oben_s-.3,f);Ze.auf=mn,Ze.fern=ni,Ze.flaeche.uAuf.value=mn,Ze.schein.uAn.value=p(.1,1,mn),Ze.rahmen.uZeichne.value=_n,Ze.rahmen.uAn.value=1-.8*p(.05,.9,mn),Ze.gruppe.visible=!Ce&&_n>0&&E<Ze.s+9,mn>.985&&ni<.03&&(Ke=xn),!Ce&&mn>.3&&ni<.6&&(he=xn),mn>.805&&!Ze.fertig?(Ze.fertig=!0,tu!==null&&Oi>1e-5&&(Ze.moment=Kt,ot.uWelle0.value.set(Zt,-Ze.s,0,Kt),ot.uWelle1.value.set(Zt,-Ze.s,0,Kt),pn.ereignis("werk",xn),T0=xn)):mn<.5&&(Ze.fertig=!1);let gn=Kt-Ze.moment,fi=gn<3?Math.exp(-gn*3.2)*(1-Math.exp(-gn*30)):0;Ze.flaeche.uBlitz.value=fi,Ze.schein.uAn.value*=1+2.6*fi,Ze.ring.visible=gn<4.5,Ze.ring.visible&&(Ze.ring.material.uniforms.uR.value=gn*.2+.12,Ze.ring.material.uniforms.uA.value=Math.exp(-gn*1.2)*1.1),nt=Math.max(nt,fi),hn=Math.max(hn,gn<3?Math.exp(-gn*2.6)*(1-Math.exp(-gn*22)):0);let bi=Ke===xn?1:0;Ze.gruppe.rotation.y+=(Ys*.09*bi-Ze.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ze.gruppe.rotation.x+=(fa*.06*bi-Ze.gruppe.rotation.x)*(1-Math.exp(-l*4))}),!Ce&&f>rt[0]-9&&!Oa.length&&(Oa=cd.map(Ze=>i0(Ze,0))),Ke===0&&Oa.length){s0+=l;let Ze=Vn[0].flaeche;s0>4.2?(Ze.uBild.value=Oa[r0],r0=(r0+1)%Oa.length,Ze.uBild2.value=Oa[r0],Ze.uMisch.value=0,s0=0):Ze.uBild2.value!==Tl&&(Ze.uMisch.value=p(3,4.2,s0))}if(!Ce&&f>rt[1]-12&&ix(),Dr){let Ze=Vn[1].auf>.5&&Vn[1].fern<.6;if(Ze&&Dr.paused){let mn=Dr.play();mn&&mn.catch&&mn.catch(function(){})}else!Ze&&!Dr.paused&&Dr.pause();let xn=Vn[1].flaeche;xn.uMisch.value+=((Fc&&Ze?1:0)-xn.uMisch.value)*(1-Math.exp(-l*3))}let wt=Qs>0&&Kt-Qs>=0&&Kt-Qs<2?Math.exp(-(Kt-Qs)*9)*.6:0;sr.strength=.5+.22*p(.3,1,Wn)+Y*.9+q*.2+nt*.45+wt*.5,Ao.uniforms.uSaum.value=7e-4*p(-.5,.5,f)+q*.012+Math.min(.004,Math.abs(Oi)*.02)*p(-.6,.4,f);let ze=g1(E),ke=Kt-Qs,xt=Qs>0&&ke>=0&&ke<3?Math.exp(-ke*2.6)*(1-Math.exp(-ke*22)):0,lt=u1(E)+Z*1.3+hn*.55+xt*.45,Me=h1(E)+I*.3*ze+Math.sin(Kt*.17)*.015*ze,rn=f1(E)-fa*.5*ze+Math.sin(Kt*.23)*.03*ze;if(js.set(m1(E)+Math.sin(Me)*lt,-E+rn,Math.cos(Me)*lt),Cl.set(p1(E)+I*.42*ze,-E-d1(E)-p(fe-6,fe-1,E)*w0-fa*.2*ze,0),Z>.001&&(js.x+=Math.sin(G*41)*.05*Z,js.y+=Math.cos(G*53)*.05*Z),xt>.001&&(js.x+=Math.sin(ke*37)*.025*xt,js.y+=Math.cos(ke*47)*.03*xt),u){let Ze=Vn[0],xn=p(_s-.2,_s+1.3,f)*(1-p(Ze.oben_s-7,Ze.oben_s-3.2,f))*1.05;js.x-=xn,Cl.x-=xn}{let Ze=p(.15,.85,ye(Wn)),xn=Wn>=Se,mn=Ze*Po*(1-p(W.eng[0],W.zuend-.002,Wn));Ka.identity(),Zd.set(0,1,0),Ze>.001&&Wn<W.zuend&&(nu.set(0,-f,0),xn||Ka.slerp(Nx.copy(Ll).invert(),Ze),Ka.multiply(kx.setFromEuler(Ox.set(fa*.05*mn,Ys*.07*mn,0))),js.sub(nu).applyQuaternion(Ka).add(nu),Cl.sub(nu).applyQuaternion(Ka).add(nu),Zd.applyQuaternion(Ka)),Vx(f,xn)}At.position.copy(js),At.up.copy(Zd),At.lookAt(Cl),bs.position.copy(js),ot.uFokus.value=js.distanceTo(Cl);let St=p(W.zuend-.004,W.zuend+.004,Wn)*(1-p(Oe-.01,Oe+.02,Wn));At.rotateZ(y(Oi*1.4,-.07,.07)*(1-.7*p(1,6,E))*(1-St)-I*.055*ze*(1-.6*St));let Ln=Al+y(Math.abs(Oi)*70,0,7)+Z*6+hn*3.5+xt*2.5;Math.abs(At.fov-Ln)>.01&&(At.fov+=(Ln-At.fov)*(1-Math.exp(-l*6)),At.updateProjectionMatrix()),Ul&&(Br.t=u0,Br.dt=l,Br.zeit=Kt,Br.front=f,Br.tau=E,Br.neig=I,Br.zx=Ys,Br.zy=fa,Br.tempo=Oi,Br.pp=br,Br.p=Wn,Br.hoch=At.aspect<.8,Br.seit=At.aspect,Br.ton=pn,Ul.bild(Br)),At.updateMatrixWorld(),Ux(l,Wn,f),Bx(l,f);for(let Ze=0;Ze<Pl.length;Ze++){let xn=Pl[Ze];xn.wo&&xn.zeige(xn.wo())}if(jc=null,gd.forEach((Ze,xn)=>{let mn=Vn[xn],ni=he===xn;if(ni){mn.gruppe.updateMatrixWorld();let _n=1e9,gn=1e9,fi=-1e9,bi=-1e9;for(let Nr=0;Nr<4;Nr++){Xd.set((Nr%2?.5:-.5)*mn.b,(Nr<2?.5:-.5)*mn.h,0).applyMatrix4(mn.gruppe.matrixWorld).project(At);let kr=(Xd.x*.5+.5)*innerWidth,mi=(-Xd.y*.5+.5)*innerHeight;_n=Math.min(_n,kr),gn=Math.min(gn,mi),fi=Math.max(fi,kr),bi=Math.max(bi,mi)}Ze.style.left=_n+"px",Ze.style.top=gn+"px",Ze.style.width=fi-_n+"px",Ze.style.height=bi-gn+"px",jc=[_n,gn,fi,bi]}Ze.hidden===ni&&(Ze.hidden=!ni,!ni&&pa&&pa.classList.remove("lw-tauchen"))}),Vd&&(T0>=0&&(jc&&he===T0&&Vd.stoss(jc),T0=-1),Vd.bild(l,jc,he>=0&&Vn[he].fertig&&!ls)),Uc){let Ze=performance.now(),xn=Ze-dd,mn=!pd&&(Ce?Wn<Xe-.002:Wn<.02),ni=Ze<md&&xn>250,_n=Io>.5&&Wn<Se,gn=i.classList.contains("lw-selbst"),fi=(mn||ni||xn>700&&Wn<a0-.04)&&!ls&&Wn<a0-.005;if(Uc.classList.toggle("lw-an",fi),Uc.classList.toggle("lw-gross",mn||ni||_n&&xn>2600||!gn&&xn>3200),fd){let bi=mn?"Nach unten scrollen":he>=0&&Gi?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":gn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";fd.textContent!==bi&&(fd.textContent=bi)}}Wn<a0-.01&&(Ks*=Math.exp(-l*.8)),pn.stille(Ks),pn.takt(l,Wn,Oi,f>=0,p(.86,a0+.02,Wn)),Pc.visible&&(l1.forEach(Ze=>{Ze.userData.s=Ze.visible,Ze.visible=!1}),Pe.setRenderTarget(rd),Pe.clear(),Pe.render(Yt,At),Pe.setRenderTarget(null),l1.forEach(Ze=>{Ze.visible=Ze.userData.s})),x.indexOf("komp")>=0&&!v?Pe.render(Yt,At):zr.render(l),Wd&&(Wd=!1,i.classList.add("lw-bereit"),v?(ot.uMenge.value=zt[Bt.stufe].menge,Bt.ruhBis=performance.now()+900,Bt.einmessBis=performance.now()+13e3,Bt.t=0,Bt.n=0):P0(u?5e3:3500),Ce||setTimeout(function(){Oa.length||(Oa=cd.map((xn,mn)=>i0(xn,mn*450)))},3200)),Gx()}let Bt={einmessBis:0,stufe:jt,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function P0(l){Bt.ruhBis=Math.max(Bt.ruhBis,performance.now()+l),Bt.t=0,Bt.n=0}function $d(l){let b=Bt.stufe,E=zt[b],f=zt[l],I=performance.now();if(l>b&&I-Bt.hochZeit<2e4&&(Bt.gesperrt[b]=!0),l<b&&(Bt.hochZeit=I),Bt.stufe=l,Bt.gut=0,Bt.schlecht=0,Bt.wechsel++,i.setAttribute("data-lw-stufe",l),ot.uMenge.value=f.menge,zr.glaettung&&zr.glaettung(f.ms||0),v&&!u&&(Hn=f.ms?.75:.5,i.toggleAttribute("data-lw-spar",!f.ms)),f.pr!==E.pr||f.schein!==E.schein){dn=f.schein,Pe.setPixelRatio(f.pr);let G=Wn;bd(),Wn=G,Nc=G}v&&I<Bt.einmessBis?(Bt.ruhBis=I+450,Bt.t=0,Bt.n=0):P0(1500)}let pg=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,xr={t:0,n:0,mx:0,tief:999,hg:0};function Gx(){if(n.has("fest"))return;let l=performance.now(),b=Bt.letzt?(l-Bt.letzt)/1e3:0;if(Bt.letzt=l,pg&&b&&(xr.t+=b,xr.n++,b>xr.mx&&(xr.mx=b),b>.1&&xr.hg++,xr.t>=.5)){let I=xr.n/xr.t,G=zt[Bt.stufe];l>Bt.ruhBis+2e3&&I<xr.tief&&(xr.tief=I),pg.textContent=Math.round(I)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(xr.mx*1e3)+` ms
Stufe `+(Bt.stufe+1)+"/"+zt.length+" \xB7 Dichte "+G.pr+" von "+Math.round(gt*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(xr.tief<999?Math.round(xr.tief):"\u2013")+" \xB7 H\xE4nger "+xr.hg+" \xB7 Ton "+(pn.rate?pn.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),xr.t=0,xr.n=0,xr.mx=0}if(!b||l<Bt.ruhBis){Bt.t=0,Bt.n=0;return}if(v?b>1.5:b>.2){Bt.t=0,Bt.n=0;return}Bt.t+=b,Bt.n||(Bt.liste.length=0),Bt.n++,Bt.liste.push(b);let E=v&&l<Bt.einmessBis;if(Bt.t<(v?E?.6:1:2)||v&&Bt.n<3)return;let f=v?1/Bt.liste.sort((I,G)=>I-G)[Bt.liste.length>>1]:Bt.n/Bt.t;if(Bt.bps=f,Bt.t=0,Bt.n=0,Bt.pruef&&(f<Bt.pruef*1.1&&!(v&&f<26)&&(Bt.fest=!0),Bt.pruef=0),f<(E?48:u||v?42:30)){if(Bt.gut=0,++Bt.schlecht>=(E||v&&f<22?1:u||v?2:3)&&Bt.stufe<zt.length-1&&!Bt.fest){let I=v?f<12?3:f<24?2:1:1;$d(Math.min(zt.length-1,Bt.stufe+I)),Bt.pruef=f}}else f>50?(Bt.schlecht=0,++Bt.gut>=(u?8:5)&&Bt.stufe>0&&!Bt.gesperrt[Bt.stufe-1]&&(Bt.fest=!1,$d(Bt.stufe-1))):(Bt.schlecht=0,Bt.gut=0)}n.has("p")&&(Ss=y(parseFloat(n.get("p"))||0,0,tt),Va=Ss,Bc=Ft(Ss));let Jd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Wx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Jd&&Ss===null){let l=Mr.find(b=>b.ort===Jd[1])||Mr.find(b=>b.ort===Wx[Jd[1]]);l&&l.von>0&&(o0((l.von+l.bis)/2,!0),d0(),pd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Wn,pp:br,t3:u0,ppMax:tt,pS:Xe,ort:x1(Math.max(0,br)),tau:hd(Math.max(0,Wn)),front:ot.uFront.value,leicht:u,abstand:ud,ton:pn.zustand(),pegel:pn.pegel(),voraus:pn.voraus?pn.voraus():null,tonAn:pn.laeuft(),leiser:pn.leiser(),neigung:Ys+kc,sEin:Fn,funke:[Di.x,Di.y,Di.z],punktOk:yx}},wolke:function(){return Ut.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return $i.map(l=>[+Ut[l].vz.toFixed(2),+(Ut[l].g-Ut[l].reise).toFixed(3),+Ut[l].t.toFixed(2),Math.round(Ut[l].sx),Math.round(Ut[l].sy),Ut[l].zeigen?1:0,+Ut[l].lbl.toFixed(2),+(Ut[l].nah||0).toFixed(2),(Ut[l].spruch||"").replace(/<[^>]+>/g,""),+(Ut[l].bew||0).toFixed(2),Ut[l].schweif])},wolkeStand:function(){return{g:(Dc(Math.max(0,Wn))-oe)/(Te-oe),geburt:ye(Math.max(0,Wn)),wunschLetzt:Fl,wunschAb:Td,zeit:Kt,roh:L1(Math.max(0,Wn)),dehnF:$s.f}},roh:function(l){return L1(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Lo.toFixed(2)};return $i.forEach(b=>{let E=Ut[b];if(E.zeigen){l.zeigen++;return}if(E.t>0){l.fliegt++;return}if(E.sperre>Kt){l.sperre++;return}if(!(E.g-E.reise-Ad>.035)){l.baldLos++;return}if(!Dd(E,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return $i.forEach(b=>{let E=Ut[b],f=E.schild;if(!f||!f.da)return;let I=+f.el.style.opacity;if(!(I>.05))return;let G=f.el.getBoundingClientRect();l.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(G.left),y0:Math.round(G.top),x1:Math.round(G.right),y1:Math.round(G.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(cs),funke:[Math.round(Ur),Math.round(ma)],tempo:+Lo.toFixed(3),g:+Ad.toFixed(3),winkel:+N1.toFixed(3),punkte:Ut.filter(b=>b.sx>-900).length}},zuendung:function(){return{ringDa:+Fo.toFixed(3),kEng:+or.toFixed(3),koll:+Ds.toFixed(3),rRing:+x0.toFixed(3),ring:Ki.visible,front:+ot.uFront.value.toFixed(3),sZuend:Ve,zuendZeit:Qs,strahl:Xr.visible,eingemuendet:+ag.toFixed(2),funke:[bl.visible,+bl.material.uniforms.uStark.value.toFixed(3),+bl.scale.x.toFixed(4)],zufluesse:wo.map(l=>[+Pt(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Xr.material.uniforms.uKom.value.map(l=>l.toArray().map(b=>+b.toFixed(2))),hand:Wn>=Se,umweltGedreht:Ml.b.visible?+Ml.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=zt[Bt.stufe];return{stufe:Bt.stufe,von:zt.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(Bt.bps),wechsel:Bt.wechsel,gesperrt:Object.keys(Bt.gesperrt).join(",")}},stufe:function(l){return $d(y(l|0,0,zt.length-1)),zt[Bt.stufe]},szene:Yt,oeffne:E1,zu:c0,klang:pn,schild:Gc,schilder:Pl,kamera:At,zeiger:function(l,b){Ga=l,Wa=b,qa=!0,xd=!0,T1+=.05},setze:function(l,b){if(l===null){Ss=null,d0();return}Ss=y(+l||0,0,tt),Va=Ss,Bc=Ft(Ss),b&&(br=Ss,Wn=Bc,Nc=Ss)}},(function(){let b=[],E=[],f=null,I=!1,G=function(Y){try{i.style.setProperty("--lw-lade",Y.toFixed(3)),i.classList.add("lw-lade-js");let Z=document.querySelector(".lw-lade b");Z&&(Z.textContent=Math.round(Y*100)+" %")}catch{}},q=function(){if(!I){I=!0;try{Pe.setRenderTarget(f),Pe.render(Yt,At)}catch(Y){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",Y)}try{Pe.setRenderTarget(null),f&&f.dispose()}catch{}b.forEach(function(Y){Y.visible=!1}),E.forEach(function(Y){Y.frustumCulled=!0}),G(1),requestAnimationFrame(Kd)}};try{if(Yt.traverse(function(Y){Y.visible||(b.push(Y),Y.visible=!0),Y.frustumCulled&&(E.push(Y),Y.frustumCulled=!1)}),f=new Fi(32,32,{type:Xi}),G(.3),Pe.compileAsync&&Pe.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){Pe.setRenderTarget(f);let Y=Pe.compileAsync(Yt,At);Pe.setRenderTarget(null);let Z=function(){clearInterval(pe),q()},pe=setInterval(function(){let ce=Pe.info.programs||[],de=0;ce.forEach(function(De){(!De.isReady||De.isReady())&&de++}),G(.3+.65*(ce.length?de/ce.length:1)),de>=ce.length&&Z()},120);Y.then(Z,Z),setTimeout(Z,4e4)}else q()}catch(Y){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",Y),q()}})()})();})();
