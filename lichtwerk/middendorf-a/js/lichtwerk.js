/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var r2=0,Yp=1,s2=2;var $p=1,a2=2,js=3,os=0,Li=1,gi=2,Fs=0,$o=1,Us=2,Jp=3,Qp=4,bo=5,fo=100,o2=101,l2=102,c2=103,u2=104,h2=200,So=201,f2=202,d2=203,oh=204,Qs=205,p2=206,m2=207,g2=208,v2=209,x2=210,_2=211,y2=212,M2=213,b2=214,Nh=0,Bh=1,kh=2,Jo=3,Oh=4,Hh=5,Vh=6,Gh=7,jp=0,S2=1,w2=2,zs=0,Wh=1,qh=2,Xh=3,Zh=4,E2=5,Kh=6,hc=7;var em=300,ol=301,ll=302,Yh=303,$h=304,Fu=306,nc=1e3,$s=1001,lh=1002,Mr=1003,T2=1004;var Uu=1005;var ir=1006,Jh=1007;var ys=1008;var ea=1009,tm=1010,nm=1011,fc=1012,Qh=1013,wo=1014,Ms=1015,rr=1016,jh=1017,ef=1018,cl=1020,im=35902,rm=1021,sm=1022,Yr=1023,am=1024,om=1025,Yo=1026,Qo=1027,lm=1028,tf=1029,cm=1030,nf=1031;var rf=1033,zu=33776,Nu=33777,Bu=33778,ku=33779,sf=35840,af=35841,of=35842,lf=35843,cf=36196,uf=37492,hf=37496,ff=37808,df=37809,pf=37810,mf=37811,gf=37812,vf=37813,xf=37814,_f=37815,yf=37816,Mf=37817,bf=37818,Sf=37819,wf=37820,Ef=37821,Ou=36492,Tf=36494,Af=36495,um=36283,Rf=36284,Cf=36285,Pf=36286;var lu=2300,ch=2301,ah=2302,Np=2400,Bp=2401,kp=2402;var A2=3200,R2=3201;var C2=0,P2=1,za="",pi="srgb",jo="srgb-linear",cu="linear",ii="srgb";var Ko=7680;var Op=519,L2=512,I2=513,D2=514,hm=515,F2=516,U2=517,z2=518,N2=519,Hp=35044,$r=35048;var fm="300 es",Js=2e3,uu=2001,Da=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},xr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hp=Math.PI/180,uh=180/Math.PI;function dc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xr[i&255]+xr[i>>8&255]+xr[i>>16&255]+xr[i>>24&255]+"-"+xr[e&255]+xr[e>>8&255]+"-"+xr[e>>16&15|64]+xr[e>>24&255]+"-"+xr[t&63|128]+xr[t>>8&255]+"-"+xr[t>>16&255]+xr[t>>24&255]+xr[n&255]+xr[n>>8&255]+xr[n>>16&255]+xr[n>>24&255]).toLowerCase()}function qn(i,e,t){return Math.max(e,Math.min(t,i))}function L3(i,e){return(i%e+e)%e}function fp(i,e,t){return(1-t)*i+t*e}function eu(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class i{constructor(e,t,n,r,s,a,o,l,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],u=n[4],v=n[7],_=n[2],S=n[5],w=n[8],R=r[0],x=r[3],p=r[6],H=r[1],N=r[4],L=r[7],j=r[2],q=r[5],Z=r[8];return s[0]=a*R+o*H+l*j,s[3]=a*x+o*N+l*q,s[6]=a*p+o*L+l*Z,s[1]=f*R+u*H+v*j,s[4]=f*x+u*N+v*q,s[7]=f*p+u*L+v*Z,s[2]=_*R+S*H+w*j,s[5]=_*x+S*N+w*q,s[8]=_*p+S*L+w*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return t*a*u-t*o*f-n*s*u+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],v=u*a-o*f,_=o*l-u*s,S=f*s-a*l,w=t*v+n*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(r*f-u*n)*R,e[2]=(o*n-r*a)*R,e[3]=_*R,e[4]=(u*t-r*l)*R,e[5]=(r*s-o*t)*R,e[6]=S*R,e[7]=(n*l-f*t)*R,e[8]=(a*t-n*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(dp.makeScale(e,t)),this}rotate(e){return this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dp=new Un;function dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ic(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B2(){let i=ic("canvas");return i.style.display="block",i}var Rg={};function ul(i){i in Rg||(Rg[i]=!0,console.warn(i))}function k2(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function O2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function H2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Cg=new Un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pg=new Un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I3(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ii&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ii&&(r.r=ec(r.r),r.g=ec(r.g),r.b=ec(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===za?cu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:e,whitePoint:n,transfer:cu,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:n,transfer:ii,toXYZ:Cg,fromXYZ:Pg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),i}var Zn=I3();function Ia(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ec(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hl,hh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hl===void 0&&(Hl=ic("canvas")),Hl.width=e.width,Hl.height=e.height;let n=Hl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ic("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ia(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ia(t[n]/255)*255):t[n]=Ia(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D3=0,hu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D3++}),this.uuid=dc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(pp(r[a].image)):s.push(pp(r[a]))}else s=pp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function pp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F3=0,Wi=class i extends Da{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$s,r=$s,s=ir,a=ys,o=Yr,l=ea,f=i.DEFAULT_ANISOTROPY,u=za){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F3++}),this.uuid=dc(),this.name="",this.source=new hu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Un,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wi.DEFAULT_IMAGE=null;Wi.DEFAULT_MAPPING=em;Wi.DEFAULT_ANISOTROPY=1;var Nn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],u=l[4],v=l[8],_=l[1],S=l[5],w=l[9],R=l[2],x=l[6],p=l[10];if(Math.abs(u-_)<.01&&Math.abs(v-R)<.01&&Math.abs(w-x)<.01){if(Math.abs(u+_)<.1&&Math.abs(v+R)<.1&&Math.abs(w+x)<.1&&Math.abs(f+S+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(f+1)/2,L=(S+1)/2,j=(p+1)/2,q=(u+_)/4,Z=(v+R)/4,re=(w+x)/4;return N>L&&N>j?N<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(N),r=q/n,s=Z/n):L>j?L<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(L),n=q/r,s=re/r):j<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(j),n=Z/s,r=re/s),this.set(n,r,s,t),this}let H=Math.sqrt((x-w)*(x-w)+(v-R)*(v-R)+(_-u)*(_-u));return Math.abs(H)<.001&&(H=1),this.x=(x-w)/H,this.y=(v-R)/H,this.z=(_-u)/H,this.w=Math.acos((f+S+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this.z=qn(this.z,e.z,t.z),this.w=qn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this.z=qn(this.z,e,t),this.w=qn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends Da{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nn(0,0,e,t),this.scissorTest=!1,this.viewport=new Nn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ir,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Wi(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new hu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends fh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fu=class extends Wi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mr,this.minFilter=Mr,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends Wi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mr,this.minFilter=Mr,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],u=n[r+2],v=n[r+3],_=s[a+0],S=s[a+1],w=s[a+2],R=s[a+3];if(o===0){e[t+0]=l,e[t+1]=f,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=_,e[t+1]=S,e[t+2]=w,e[t+3]=R;return}if(v!==R||l!==_||f!==S||u!==w){let x=1-o,p=l*_+f*S+u*w+v*R,H=p>=0?1:-1,N=1-p*p;if(N>Number.EPSILON){let j=Math.sqrt(N),q=Math.atan2(j,p*H);x=Math.sin(x*q)/j,o=Math.sin(o*q)/j}let L=o*H;if(l=l*x+_*L,f=f*x+S*L,u=u*x+w*L,v=v*x+R*L,x===1-o){let j=1/Math.sqrt(l*l+f*f+u*u+v*v);l*=j,f*=j,u*=j,v*=j}}e[t]=l,e[t+1]=f,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],u=n[r+3],v=s[a],_=s[a+1],S=s[a+2],w=s[a+3];return e[t]=o*w+u*v+l*S-f*_,e[t+1]=l*w+u*_+f*v-o*S,e[t+2]=f*w+u*S+o*_-l*v,e[t+3]=u*w-o*v-l*_-f*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),u=o(r/2),v=o(s/2),_=l(n/2),S=l(r/2),w=l(s/2);switch(a){case"XYZ":this._x=_*u*v+f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v-_*S*w;break;case"YXZ":this._x=_*u*v+f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v+_*S*w;break;case"ZXY":this._x=_*u*v-f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v-_*S*w;break;case"ZYX":this._x=_*u*v-f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v+_*S*w;break;case"YZX":this._x=_*u*v+f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v-_*S*w;break;case"XZY":this._x=_*u*v-f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v+_*S*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],u=t[6],v=t[10],_=n+o+v;if(_>0){let S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(u-l)*S,this._y=(s-f)*S,this._z=(a-r)*S}else if(n>o&&n>v){let S=2*Math.sqrt(1+n-o-v);this._w=(u-l)/S,this._x=.25*S,this._y=(r+a)/S,this._z=(s+f)/S}else if(o>v){let S=2*Math.sqrt(1+o-n-v);this._w=(s-f)/S,this._x=(r+a)/S,this._y=.25*S,this._z=(l+u)/S}else{let S=2*Math.sqrt(1+v-n-o);this._w=(a-r)/S,this._x=(s+f)/S,this._y=(l+u)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,u=t._w;return this._x=n*u+a*o+r*f-s*l,this._y=r*u+a*l+s*o-n*f,this._z=s*u+a*f+n*l-r*o,this._w=a*u-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let S=1-t;return this._w=S*a+t*this._w,this._x=S*n+t*this._x,this._y=S*r+t*this._y,this._z=S*s+t*this._z,this.normalize(),this}let f=Math.sqrt(l),u=Math.atan2(f,o),v=Math.sin((1-t)*u)/f,_=Math.sin(t*u)/f;return this._w=a*v+this._w*_,this._x=n*v+this._x*_,this._y=r*v+this._y*_,this._z=s*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ce=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+l*f+a*v-o*u,this.y=n+l*u+o*f-s*v,this.z=r+l*v+s*u-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this.z=qn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this.z=qn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mp.copy(this).projectOnVector(e),this.sub(mp)}reflect(e){return this.sub(mp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mp=new ce,Lg=new fi,po=class{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ps):Ps.fromBufferAttribute(s,a),Ps.applyMatrix4(e.matrixWorld),this.expandByPoint(Ps);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),U0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),U0.copy(n.boundingBox)),U0.applyMatrix4(e.matrixWorld),this.union(U0)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ps),Ps.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tu),z0.subVectors(this.max,tu),Vl.subVectors(e.a,tu),Gl.subVectors(e.b,tu),Wl.subVectors(e.c,tu),so.subVectors(Gl,Vl),ao.subVectors(Wl,Gl),Wo.subVectors(Vl,Wl);let t=[0,-so.z,so.y,0,-ao.z,ao.y,0,-Wo.z,Wo.y,so.z,0,-so.x,ao.z,0,-ao.x,Wo.z,0,-Wo.x,-so.y,so.x,0,-ao.y,ao.x,0,-Wo.y,Wo.x,0];return!gp(t,Vl,Gl,Wl,z0)||(t=[1,0,0,0,1,0,0,0,1],!gp(t,Vl,Gl,Wl,z0))?!1:(N0.crossVectors(so,ao),t=[N0.x,N0.y,N0.z],gp(t,Vl,Gl,Wl,z0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Aa=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],Ps=new ce,U0=new po,Vl=new ce,Gl=new ce,Wl=new ce,so=new ce,ao=new ce,Wo=new ce,tu=new ce,z0=new ce,N0=new ce,qo=new ce;function gp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){qo.fromArray(i,s);let o=r.x*Math.abs(qo.x)+r.y*Math.abs(qo.y)+r.z*Math.abs(qo.z),l=e.dot(qo),f=t.dot(qo),u=n.dot(qo);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var U3=new po,nu=new ce,vp=new ce,mo=class{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U3.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nu.subVectors(e,this.center);let t=nu.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(nu,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nu.copy(e.center).add(vp)),this.expandByPoint(nu.copy(e.center).sub(vp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ra=new ce,xp=new ce,B0=new ce,oo=new ce,_p=new ce,k0=new ce,yp=new ce,el=class{constructor(e=new ce,t=new ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ra.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,t),Ra.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xp.copy(e).add(t).multiplyScalar(.5),B0.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(xp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(B0),o=oo.dot(this.direction),l=-oo.dot(B0),f=oo.lengthSq(),u=Math.abs(1-a*a),v,_,S,w;if(u>0)if(v=a*l-o,_=a*o-l,w=s*u,v>=0)if(_>=-w)if(_<=w){let R=1/u;v*=R,_*=R,S=v*(v+a*_+2*o)+_*(a*v+_+2*l)+f}else _=s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;else _=-s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;else _<=-w?(v=Math.max(0,-(-a*s+o)),_=v>0?-s:Math.min(Math.max(-s,-l),s),S=-v*v+_*(_+2*l)+f):_<=w?(v=0,_=Math.min(Math.max(-s,-l),s),S=_*(_+2*l)+f):(v=Math.max(0,-(a*s+o)),_=v>0?s:Math.min(Math.max(-s,-l),s),S=-v*v+_*(_+2*l)+f);else _=a>0?-s:s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(xp).addScaledVector(B0,_),S}intersectSphere(e,t){Ra.subVectors(e.center,this.origin);let n=Ra.dot(this.direction),r=Ra.dot(Ra)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,_=this.origin;return f>=0?(n=(e.min.x-_.x)*f,r=(e.max.x-_.x)*f):(n=(e.max.x-_.x)*f,r=(e.min.x-_.x)*f),u>=0?(s=(e.min.y-_.y)*u,a=(e.max.y-_.y)*u):(s=(e.max.y-_.y)*u,a=(e.min.y-_.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-_.z)*v,l=(e.max.z-_.z)*v):(o=(e.max.z-_.z)*v,l=(e.min.z-_.z)*v),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,t,n,r,s){_p.subVectors(t,e),k0.subVectors(n,e),yp.crossVectors(_p,k0);let a=this.direction.dot(yp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oo.subVectors(this.origin,e);let l=o*this.direction.dot(k0.crossVectors(oo,k0));if(l<0)return null;let f=o*this.direction.dot(_p.cross(oo));if(f<0||l+f>a)return null;let u=-o*oo.dot(yp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class i{constructor(e,t,n,r,s,a,o,l,f,u,v,_,S,w,R,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,u,v,_,S,w,R,x)}set(e,t,n,r,s,a,o,l,f,u,v,_,S,w,R,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=f,p[6]=u,p[10]=v,p[14]=_,p[3]=S,p[7]=w,p[11]=R,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ql.setFromMatrixColumn(e,0).length(),s=1/ql.setFromMatrixColumn(e,1).length(),a=1/ql.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let _=a*u,S=a*v,w=o*u,R=o*v;t[0]=l*u,t[4]=-l*v,t[8]=f,t[1]=S+w*f,t[5]=_-R*f,t[9]=-o*l,t[2]=R-_*f,t[6]=w+S*f,t[10]=a*l}else if(e.order==="YXZ"){let _=l*u,S=l*v,w=f*u,R=f*v;t[0]=_+R*o,t[4]=w*o-S,t[8]=a*f,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=S*o-w,t[6]=R+_*o,t[10]=a*l}else if(e.order==="ZXY"){let _=l*u,S=l*v,w=f*u,R=f*v;t[0]=_-R*o,t[4]=-a*v,t[8]=w+S*o,t[1]=S+w*o,t[5]=a*u,t[9]=R-_*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let _=a*u,S=a*v,w=o*u,R=o*v;t[0]=l*u,t[4]=w*f-S,t[8]=_*f+R,t[1]=l*v,t[5]=R*f+_,t[9]=S*f-w,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let _=a*l,S=a*f,w=o*l,R=o*f;t[0]=l*u,t[4]=R-_*v,t[8]=w*v+S,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-f*u,t[6]=S*v+w,t[10]=_-R*v}else if(e.order==="XZY"){let _=a*l,S=a*f,w=o*l,R=o*f;t[0]=l*u,t[4]=-v,t[8]=f*u,t[1]=_*v+R,t[5]=a*u,t[9]=S*v-w,t[2]=w*v-S,t[6]=o*u,t[10]=R*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z3,e,N3)}lookAt(e,t,n){let r=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),lo.crossVectors(n,ss),lo.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),lo.crossVectors(n,ss)),lo.normalize(),O0.crossVectors(ss,lo),r[0]=lo.x,r[4]=O0.x,r[8]=ss.x,r[1]=lo.y,r[5]=O0.y,r[9]=ss.y,r[2]=lo.z,r[6]=O0.z,r[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],u=n[1],v=n[5],_=n[9],S=n[13],w=n[2],R=n[6],x=n[10],p=n[14],H=n[3],N=n[7],L=n[11],j=n[15],q=r[0],Z=r[4],re=r[8],z=r[12],D=r[1],ee=r[5],Le=r[9],ve=r[13],Ae=r[2],Y=r[6],ye=r[10],Ge=r[14],oe=r[3],Ye=r[7],nt=r[11],Re=r[15];return s[0]=a*q+o*D+l*Ae+f*oe,s[4]=a*Z+o*ee+l*Y+f*Ye,s[8]=a*re+o*Le+l*ye+f*nt,s[12]=a*z+o*ve+l*Ge+f*Re,s[1]=u*q+v*D+_*Ae+S*oe,s[5]=u*Z+v*ee+_*Y+S*Ye,s[9]=u*re+v*Le+_*ye+S*nt,s[13]=u*z+v*ve+_*Ge+S*Re,s[2]=w*q+R*D+x*Ae+p*oe,s[6]=w*Z+R*ee+x*Y+p*Ye,s[10]=w*re+R*Le+x*ye+p*nt,s[14]=w*z+R*ve+x*Ge+p*Re,s[3]=H*q+N*D+L*Ae+j*oe,s[7]=H*Z+N*ee+L*Y+j*Ye,s[11]=H*re+N*Le+L*ye+j*nt,s[15]=H*z+N*ve+L*Ge+j*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],u=e[2],v=e[6],_=e[10],S=e[14],w=e[3],R=e[7],x=e[11],p=e[15];return w*(+s*l*v-r*f*v-s*o*_+n*f*_+r*o*S-n*l*S)+R*(+t*l*S-t*f*_+s*a*_-r*a*S+r*f*u-s*l*u)+x*(+t*f*v-t*o*S-s*a*v+n*a*S+s*o*u-n*f*u)+p*(-r*o*u-t*l*v+t*o*_+r*a*v-n*a*_+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],v=e[9],_=e[10],S=e[11],w=e[12],R=e[13],x=e[14],p=e[15],H=v*x*f-R*_*f+R*l*S-o*x*S-v*l*p+o*_*p,N=w*_*f-u*x*f-w*l*S+a*x*S+u*l*p-a*_*p,L=u*R*f-w*v*f+w*o*S-a*R*S-u*o*p+a*v*p,j=w*v*l-u*R*l-w*o*_+a*R*_+u*o*x-a*v*x,q=t*H+n*N+r*L+s*j;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/q;return e[0]=H*Z,e[1]=(R*_*s-v*x*s-R*r*S+n*x*S+v*r*p-n*_*p)*Z,e[2]=(o*x*s-R*l*s+R*r*f-n*x*f-o*r*p+n*l*p)*Z,e[3]=(v*l*s-o*_*s-v*r*f+n*_*f+o*r*S-n*l*S)*Z,e[4]=N*Z,e[5]=(u*x*s-w*_*s+w*r*S-t*x*S-u*r*p+t*_*p)*Z,e[6]=(w*l*s-a*x*s-w*r*f+t*x*f+a*r*p-t*l*p)*Z,e[7]=(a*_*s-u*l*s+u*r*f-t*_*f-a*r*S+t*l*S)*Z,e[8]=L*Z,e[9]=(w*v*s-u*R*s-w*n*S+t*R*S+u*n*p-t*v*p)*Z,e[10]=(a*R*s-w*o*s+w*n*f-t*R*f-a*n*p+t*o*p)*Z,e[11]=(u*o*s-a*v*s-u*n*f+t*v*f+a*n*S-t*o*S)*Z,e[12]=j*Z,e[13]=(u*R*r-w*v*r+w*n*_-t*R*_-u*n*x+t*v*x)*Z,e[14]=(w*o*r-a*R*r-w*n*l+t*R*l+a*n*x-t*o*x)*Z,e[15]=(a*v*r-u*o*r+u*n*l-t*v*l-a*n*_+t*o*_)*Z,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,u=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+n,u*l-r*a,0,f*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,u=a+a,v=o+o,_=s*f,S=s*u,w=s*v,R=a*u,x=a*v,p=o*v,H=l*f,N=l*u,L=l*v,j=n.x,q=n.y,Z=n.z;return r[0]=(1-(R+p))*j,r[1]=(S+L)*j,r[2]=(w-N)*j,r[3]=0,r[4]=(S-L)*q,r[5]=(1-(_+p))*q,r[6]=(x+H)*q,r[7]=0,r[8]=(w+N)*Z,r[9]=(x-H)*Z,r[10]=(1-(_+R))*Z,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ql.set(r[0],r[1],r[2]).length(),a=ql.set(r[4],r[5],r[6]).length(),o=ql.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ls.copy(this);let f=1/s,u=1/a,v=1/o;return Ls.elements[0]*=f,Ls.elements[1]*=f,Ls.elements[2]*=f,Ls.elements[4]*=u,Ls.elements[5]*=u,Ls.elements[6]*=u,Ls.elements[8]*=v,Ls.elements[9]*=v,Ls.elements[10]*=v,t.setFromRotationMatrix(Ls),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Js){let l=this.elements,f=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),_=(n+r)/(n-r),S,w;if(o===Js)S=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===uu)S=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=v,l[12]=0,l[1]=0,l[5]=u,l[9]=_,l[13]=0,l[2]=0,l[6]=0,l[10]=S,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Js){let l=this.elements,f=1/(t-e),u=1/(n-r),v=1/(a-s),_=(t+e)*f,S=(n+r)*u,w,R;if(o===Js)w=(a+s)*v,R=-2*v;else if(o===uu)w=s*v,R=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-_,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-S,l[2]=0,l[6]=0,l[10]=R,l[14]=-w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ql=new ce,Ls=new oi,z3=new ce(0,0,0),N3=new ce(1,1,1),lo=new ce,O0=new ce,ss=new ce,Ig=new oi,Dg=new fi,xs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],u=r[9],v=r[2],_=r[6],S=r[10];switch(t){case"XYZ":this._y=Math.asin(qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,S),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,S),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(qn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,S));break;case"XZY":this._z=Math.asin(-qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ig,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dg.setFromEuler(this),this.setFromQuaternion(Dg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var rc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B3=0,Fg=new ce,Xl=new fi,Ca=new oi,H0=new ce,iu=new ce,k3=new ce,O3=new fi,Ug=new ce(1,0,0),zg=new ce(0,1,0),Ng=new ce(0,0,1),Bg={type:"added"},H3={type:"removed"},Zl={type:"childadded",child:null},Mp={type:"childremoved",child:null},Zr=class i extends Da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B3++}),this.uuid=dc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ce,t=new xs,n=new fi,r=new ce(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oi},normalMatrix:{value:new Un}}),this.matrix=new oi,this.matrixWorld=new oi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xl.setFromAxisAngle(e,t),this.quaternion.multiply(Xl),this}rotateOnWorldAxis(e,t){return Xl.setFromAxisAngle(e,t),this.quaternion.premultiply(Xl),this}rotateX(e){return this.rotateOnAxis(Ug,e)}rotateY(e){return this.rotateOnAxis(zg,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Fg.copy(e).applyQuaternion(this.quaternion),this.position.add(Fg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ug,e)}translateY(e){return this.translateOnAxis(zg,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?H0.copy(e):H0.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),iu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(iu,H0,this.up):Ca.lookAt(H0,iu,this.up),this.quaternion.setFromRotationMatrix(Ca),r&&(Ca.extractRotation(r.matrixWorld),Xl.setFromRotationMatrix(Ca),this.quaternion.premultiply(Xl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bg),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H3),Mp.child=e,this.dispatchEvent(Mp),Mp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bg),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iu,e,k3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(iu,O3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let v=l[f];s(e.shapes,v)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),u=a(e.images),v=a(e.shapes),_=a(e.skeletons),S=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),_.length>0&&(n.skeletons=_),S.length>0&&(n.animations=S),w.length>0&&(n.nodes=w)}return n.object=r,n;function a(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Zr.DEFAULT_UP=new ce(0,1,0);Zr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Is=new ce,Pa=new ce,bp=new ce,La=new ce,Kl=new ce,Yl=new ce,kg=new ce,Sp=new ce,wp=new ce,Ep=new ce,Tp=new Nn,Ap=new Nn,Rp=new Nn,ho=class i{constructor(e=new ce,t=new ce,n=new ce){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Is.subVectors(e,t),r.cross(Is);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Is.subVectors(r,t),Pa.subVectors(n,t),bp.subVectors(e,t);let a=Is.dot(Is),o=Is.dot(Pa),l=Is.dot(bp),f=Pa.dot(Pa),u=Pa.dot(bp),v=a*f-o*o;if(v===0)return s.set(0,0,0),null;let _=1/v,S=(f*l-o*u)*_,w=(a*u-o*l)*_;return s.set(1-S-w,w,S)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,La)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,La.x),l.addScaledVector(a,La.y),l.addScaledVector(o,La.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Tp.setScalar(0),Ap.setScalar(0),Rp.setScalar(0),Tp.fromBufferAttribute(e,t),Ap.fromBufferAttribute(e,n),Rp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Tp,s.x),a.addScaledVector(Ap,s.y),a.addScaledVector(Rp,s.z),a}static isFrontFacing(e,t,n,r){return Is.subVectors(n,t),Pa.subVectors(e,t),Is.cross(Pa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Is.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),Is.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Kl.subVectors(r,n),Yl.subVectors(s,n),Sp.subVectors(e,n);let l=Kl.dot(Sp),f=Yl.dot(Sp);if(l<=0&&f<=0)return t.copy(n);wp.subVectors(e,r);let u=Kl.dot(wp),v=Yl.dot(wp);if(u>=0&&v<=u)return t.copy(r);let _=l*v-u*f;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Kl,a);Ep.subVectors(e,s);let S=Kl.dot(Ep),w=Yl.dot(Ep);if(w>=0&&S<=w)return t.copy(s);let R=S*f-l*w;if(R<=0&&f>=0&&w<=0)return o=f/(f-w),t.copy(n).addScaledVector(Yl,o);let x=u*w-S*v;if(x<=0&&v-u>=0&&S-w>=0)return kg.subVectors(s,r),o=(v-u)/(v-u+(S-w)),t.copy(r).addScaledVector(kg,o);let p=1/(x+R+_);return a=R*p,o=_*p,t.copy(n).addScaledVector(Kl,a).addScaledVector(Yl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},V2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},co={h:0,s:0,l:0},V0={h:0,s:0,l:0};function Cp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var An=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Zn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Zn.workingColorSpace){if(e=L3(e,1),t=qn(t,0,1),n=qn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Cp(a,s,e+1/3),this.g=Cp(a,s,e),this.b=Cp(a,s,e-1/3)}return Zn.toWorkingColorSpace(this,r),this}setStyle(e,t=pi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){let n=V2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}copyLinearToSRGB(e){return this.r=ec(e.r),this.g=ec(e.g),this.b=ec(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return Zn.fromWorkingColorSpace(_r.copy(this),e),Math.round(qn(_r.r*255,0,255))*65536+Math.round(qn(_r.g*255,0,255))*256+Math.round(qn(_r.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zn.workingColorSpace){Zn.fromWorkingColorSpace(_r.copy(this),t);let n=_r.r,r=_r.g,s=_r.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,u=(o+a)/2;if(o===a)l=0,f=0;else{let v=a-o;switch(f=u<=.5?v/(a+o):v/(2-a-o),a){case n:l=(r-s)/v+(r<s?6:0);break;case r:l=(s-n)/v+2;break;case s:l=(n-r)/v+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,t=Zn.workingColorSpace){return Zn.fromWorkingColorSpace(_r.copy(this),t),e.r=_r.r,e.g=_r.g,e.b=_r.b,e}getStyle(e=pi){Zn.fromWorkingColorSpace(_r.copy(this),e);let t=_r.r,n=_r.g,r=_r.b;return e!==pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(co),this.setHSL(co.h+e,co.s+t,co.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(co),e.getHSL(V0);let n=fp(co.h,V0.h,t),r=fp(co.s,V0.s,t),s=fp(co.l,V0.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_r=new An;An.NAMES=V2;var V3=0,Fa=class extends Da{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V3++}),this.uuid=dc(),this.name="",this.type="Material",this.blending=$o,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=Qs,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new An(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oh&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==fo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Op&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ko&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ko&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ko&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},go=class extends Fa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new An(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bi=new ce,G0=new ot,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hp,this.updateRanges=[],this.gpuType=Ms,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)G0.fromBufferAttribute(this,t),G0.applyMatrix3(e),this.setXY(t,G0.x,G0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.applyMatrix3(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.applyMatrix4(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.applyNormalMatrix(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.transformDirection(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=eu(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=eu(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=eu(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=eu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=eu(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xr(t,this.array),n=Xr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Xr(t,this.array),n=Xr(n,this.array),r=Xr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Xr(t,this.array),n=Xr(n,this.array),r=Xr(r,this.array),s=Xr(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hp&&(e.usage=this.usage),e}};var du=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pu=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mi=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},G3=0,gs=new oi,Pp=new Zr,$l=new ce,as=new po,ru=new po,nr=new ce,Jn=class i extends Da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G3++}),this.uuid=dc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?pu:du)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Un().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gs.makeRotationFromQuaternion(e),this.applyMatrix4(gs),this}rotateX(e){return gs.makeRotationX(e),this.applyMatrix4(gs),this}rotateY(e){return gs.makeRotationY(e),this.applyMatrix4(gs),this}rotateZ(e){return gs.makeRotationZ(e),this.applyMatrix4(gs),this}translate(e,t,n){return gs.makeTranslation(e,t,n),this.applyMatrix4(gs),this}scale(e,t,n){return gs.makeScale(e,t,n),this.applyMatrix4(gs),this}lookAt(e){return Pp.lookAt(e),Pp.updateMatrix(),this.applyMatrix4(Pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($l).negate(),this.translate($l.x,$l.y,$l.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mi(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];as.setFromBufferAttribute(s),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,as.min),this.boundingBox.expandByPoint(nr),nr.addVectors(this.boundingBox.max,as.max),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(as.min),this.boundingBox.expandByPoint(as.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(e){let n=this.boundingSphere.center;if(as.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ru.setFromBufferAttribute(o),this.morphTargetsRelative?(nr.addVectors(as.min,ru.min),as.expandByPoint(nr),nr.addVectors(as.max,ru.max),as.expandByPoint(nr)):(as.expandByPoint(ru.min),as.expandByPoint(ru.max))}as.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)nr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(nr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)nr.fromBufferAttribute(o,f),l&&($l.fromBufferAttribute(e,f),nr.add($l)),r=Math.max(r,n.distanceToSquared(nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let re=0;re<n.count;re++)o[re]=new ce,l[re]=new ce;let f=new ce,u=new ce,v=new ce,_=new ot,S=new ot,w=new ot,R=new ce,x=new ce;function p(re,z,D){f.fromBufferAttribute(n,re),u.fromBufferAttribute(n,z),v.fromBufferAttribute(n,D),_.fromBufferAttribute(s,re),S.fromBufferAttribute(s,z),w.fromBufferAttribute(s,D),u.sub(f),v.sub(f),S.sub(_),w.sub(_);let ee=1/(S.x*w.y-w.x*S.y);isFinite(ee)&&(R.copy(u).multiplyScalar(w.y).addScaledVector(v,-S.y).multiplyScalar(ee),x.copy(v).multiplyScalar(S.x).addScaledVector(u,-w.x).multiplyScalar(ee),o[re].add(R),o[z].add(R),o[D].add(R),l[re].add(x),l[z].add(x),l[D].add(x))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let re=0,z=H.length;re<z;++re){let D=H[re],ee=D.start,Le=D.count;for(let ve=ee,Ae=ee+Le;ve<Ae;ve+=3)p(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let N=new ce,L=new ce,j=new ce,q=new ce;function Z(re){j.fromBufferAttribute(r,re),q.copy(j);let z=o[re];N.copy(z),N.sub(j.multiplyScalar(j.dot(z))).normalize(),L.crossVectors(q,z);let ee=L.dot(l[re])<0?-1:1;a.setXYZW(re,N.x,N.y,N.z,ee)}for(let re=0,z=H.length;re<z;++re){let D=H[re],ee=D.start,Le=D.count;for(let ve=ee,Ae=ee+Le;ve<Ae;ve+=3)Z(e.getX(ve+0)),Z(e.getX(ve+1)),Z(e.getX(ve+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,S=n.count;_<S;_++)n.setXYZ(_,0,0,0);let r=new ce,s=new ce,a=new ce,o=new ce,l=new ce,f=new ce,u=new ce,v=new ce;if(e)for(let _=0,S=e.count;_<S;_+=3){let w=e.getX(_+0),R=e.getX(_+1),x=e.getX(_+2);r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,R),a.fromBufferAttribute(t,x),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,w),l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,x),o.add(u),l.add(u),f.add(u),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(x,f.x,f.y,f.z)}else for(let _=0,S=t.count;_<S;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(_+0,u.x,u.y,u.z),n.setXYZ(_+1,u.x,u.y,u.z),n.setXYZ(_+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nr.fromBufferAttribute(e,t),nr.normalize(),e.setXYZ(t,nr.x,nr.y,nr.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,v=o.normalized,_=new f.constructor(l.length*u),S=0,w=0;for(let R=0,x=l.length;R<x;R++){o.isInterleavedBufferAttribute?S=l[R]*o.data.stride+o.offset:S=l[R]*u;for(let p=0;p<u;p++)_[w++]=f[S++]}return new Jt(_,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let u=0,v=f.length;u<v;u++){let _=f[u],S=e(_,n);l.push(S)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let v=0,_=f.length;v<_;v++){let S=f[v];u.push(S.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(t))}let s=e.morphAttributes;for(let f in s){let u=[],v=s[f];for(let _=0,S=v.length;_<S;_++)u.push(v[_].clone(t));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,u=a.length;f<u;f++){let v=a[f];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Og=new oi,Xo=new el,W0=new mo,Hg=new ce,q0=new ce,X0=new ce,Z0=new ce,Lp=new ce,K0=new ce,Vg=new ce,Y0=new ce,bn=class extends Zr{constructor(e=new Jn,t=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){K0.set(0,0,0);for(let l=0,f=s.length;l<f;l++){let u=o[l],v=s[l];u!==0&&(Lp.fromBufferAttribute(v,e),a?K0.addScaledVector(Lp,u):K0.addScaledVector(Lp.sub(t),u))}t.add(K0)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),W0.copy(n.boundingSphere),W0.applyMatrix4(s),Xo.copy(e.ray).recast(e.near),!(W0.containsPoint(Xo.origin)===!1&&(Xo.intersectSphere(W0,Hg)===null||Xo.origin.distanceToSquared(Hg)>(e.far-e.near)**2))&&(Og.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Og),!(n.boundingBox!==null&&Xo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xo)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,_=s.groups,S=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,R=_.length;w<R;w++){let x=_[w],p=a[x.materialIndex],H=Math.max(x.start,S.start),N=Math.min(o.count,Math.min(x.start+x.count,S.start+S.count));for(let L=H,j=N;L<j;L+=3){let q=o.getX(L),Z=o.getX(L+1),re=o.getX(L+2);r=$0(this,p,e,n,f,u,v,q,Z,re),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,S.start),R=Math.min(o.count,S.start+S.count);for(let x=w,p=R;x<p;x+=3){let H=o.getX(x),N=o.getX(x+1),L=o.getX(x+2);r=$0(this,a,e,n,f,u,v,H,N,L),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let w=0,R=_.length;w<R;w++){let x=_[w],p=a[x.materialIndex],H=Math.max(x.start,S.start),N=Math.min(l.count,Math.min(x.start+x.count,S.start+S.count));for(let L=H,j=N;L<j;L+=3){let q=L,Z=L+1,re=L+2;r=$0(this,p,e,n,f,u,v,q,Z,re),r&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,S.start),R=Math.min(l.count,S.start+S.count);for(let x=w,p=R;x<p;x+=3){let H=x,N=x+1,L=x+2;r=$0(this,a,e,n,f,u,v,H,N,L),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function W3(i,e,t,n,r,s,a,o){let l;if(e.side===Li?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===os,o),l===null)return null;Y0.copy(o),Y0.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Y0);return f<t.near||f>t.far?null:{distance:f,point:Y0.clone(),object:i}}function $0(i,e,t,n,r,s,a,o,l,f){i.getVertexPosition(o,q0),i.getVertexPosition(l,X0),i.getVertexPosition(f,Z0);let u=W3(i,e,t,n,q0,X0,Z0,Vg);if(u){let v=new ce;ho.getBarycoord(Vg,q0,X0,Z0,v),r&&(u.uv=ho.getInterpolatedAttribute(r,o,l,f,v,new ot)),s&&(u.uv1=ho.getInterpolatedAttribute(s,o,l,f,v,new ot)),a&&(u.normal=ho.getInterpolatedAttribute(a,o,l,f,v,new ce),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let _={a:o,b:l,c:f,normal:new ce,materialIndex:0};ho.getNormal(q0,X0,Z0,_.normal),u.face=_,u.barycoord=v}return u}var Ds=class i extends Jn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],u=[],v=[],_=0,S=0;w("z","y","x",-1,-1,n,t,e,a,s,0),w("z","y","x",1,-1,n,t,-e,a,s,1),w("x","z","y",1,1,e,n,t,r,a,2),w("x","z","y",1,-1,e,n,-t,r,a,3),w("x","y","z",1,-1,e,t,n,r,s,4),w("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Mi(f,3)),this.setAttribute("normal",new Mi(u,3)),this.setAttribute("uv",new Mi(v,2));function w(R,x,p,H,N,L,j,q,Z,re,z){let D=L/Z,ee=j/re,Le=L/2,ve=j/2,Ae=q/2,Y=Z+1,ye=re+1,Ge=0,oe=0,Ye=new ce;for(let nt=0;nt<ye;nt++){let Re=nt*ee-ve;for(let Gt=0;Gt<Y;Gt++){let qt=Gt*D-Le;Ye[R]=qt*H,Ye[x]=Re*N,Ye[p]=Ae,f.push(Ye.x,Ye.y,Ye.z),Ye[R]=0,Ye[x]=0,Ye[p]=q>0?1:-1,u.push(Ye.x,Ye.y,Ye.z),v.push(Gt/Z),v.push(1-nt/re),Ge+=1}}for(let nt=0;nt<re;nt++)for(let Re=0;Re<Z;Re++){let Gt=_+Re+Y*nt,qt=_+Re+Y*(nt+1),be=_+(Re+1)+Y*(nt+1),We=_+(Re+1)+Y*nt;l.push(Gt,qt,We),l.push(qt,be,We),oe+=6}o.addGroup(S,oe,z),S+=oe,_+=Ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function br(i){let e={};for(let t=0;t<i.length;t++){let n=hl(i[t]);for(let r in n)e[r]=n[r]}return e}function q3(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zn.workingColorSpace}var Na={clone:hl,merge:br},X3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Fa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X3,this.fragmentShader=Z3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hl(e.uniforms),this.uniformsGroups=q3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mu=class extends Zr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oi,this.projectionMatrix=new oi,this.projectionMatrixInverse=new oi,this.coordinateSystem=Js}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},uo=new ce,Gg=new ot,Wg=new ot,yr=class extends mu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(hp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uo.x,uo.y).multiplyScalar(-e/uo.z),uo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uo.x,uo.y).multiplyScalar(-e/uo.z)}getViewSize(e,t){return this.getViewBounds(e,Gg,Wg),t.subVectors(Wg,Gg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jl=-90,Ql=1,sc=class extends Zr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yr(Jl,Ql,e,t);r.layers=this.layers,this.add(r);let s=new yr(Jl,Ql,e,t);s.layers=this.layers,this.add(s);let a=new yr(Jl,Ql,e,t);a.layers=this.layers,this.add(a);let o=new yr(Jl,Ql,e,t);o.layers=this.layers,this.add(o);let l=new yr(Jl,Ql,e,t);l.layers=this.layers,this.add(l);let f=new yr(Jl,Ql,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===Js)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,u]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,f),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,_,S),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},gu=class extends Wi{constructor(e,t,n,r,s,a,o,l,f,u){e=e!==void 0?e:[],t=t!==void 0?t:ol,super(e,t,n,r,s,a,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ir}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ds(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:hl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Li,blending:Fs});s.uniforms.tEquirect.value=t;let a=new bn(r,s),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=ir),new sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var tl=class extends Zr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vo=class extends Wi{constructor(e=null,t=1,n=1,r,s,a,o,l,f=Mr,u=Mr,v,_){super(null,a,o,l,f,u,r,s,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vu=class extends Jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ip=new ce,K3=new ce,Y3=new Un,vs=class{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ip.subVectors(n,t).cross(K3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ip),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y3.getNormalMatrix(e),r=this.coplanarPoint(Ip).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zo=new mo,J0=new ce,xu=class{constructor(e=new vs,t=new vs,n=new vs,r=new vs,s=new vs,a=new vs){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Js){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],f=r[4],u=r[5],v=r[6],_=r[7],S=r[8],w=r[9],R=r[10],x=r[11],p=r[12],H=r[13],N=r[14],L=r[15];if(n[0].setComponents(l-s,_-f,x-S,L-p).normalize(),n[1].setComponents(l+s,_+f,x+S,L+p).normalize(),n[2].setComponents(l+a,_+u,x+w,L+H).normalize(),n[3].setComponents(l-a,_-u,x-w,L-H).normalize(),n[4].setComponents(l-o,_-v,x-R,L-N).normalize(),t===Js)n[5].setComponents(l+o,_+v,x+R,L+N).normalize();else if(t===uu)n[5].setComponents(o,v,R,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zo)}intersectsSprite(e){return Zo.center.set(0,0,0),Zo.radius=.7071067811865476,Zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(J0.x=r.normal.x>0?e.max.x:e.min.x,J0.y=r.normal.y>0?e.max.y:e.min.y,J0.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(J0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ph=class extends Fa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new An(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mh=new ce,gh=new ce,qg=new oi,su=new el,Q0=new mo,Dp=new ce,Xg=new ce,vh=class extends Zr{constructor(e=new Jn,t=new ph){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)mh.fromBufferAttribute(t,r-1),gh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mh.distanceTo(gh);e.setAttribute("lineDistance",new Mi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Q0.copy(n.boundingSphere),Q0.applyMatrix4(r),Q0.radius+=s,e.ray.intersectsSphere(Q0)===!1)return;qg.copy(r).invert(),su.copy(e.ray).applyMatrix4(qg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=this.isLineSegments?2:1,u=n.index,_=n.attributes.position;if(u!==null){let S=Math.max(0,a.start),w=Math.min(u.count,a.start+a.count);for(let R=S,x=w-1;R<x;R+=f){let p=u.getX(R),H=u.getX(R+1),N=j0(this,e,su,l,p,H);N&&t.push(N)}if(this.isLineLoop){let R=u.getX(w-1),x=u.getX(S),p=j0(this,e,su,l,R,x);p&&t.push(p)}}else{let S=Math.max(0,a.start),w=Math.min(_.count,a.start+a.count);for(let R=S,x=w-1;R<x;R+=f){let p=j0(this,e,su,l,R,R+1);p&&t.push(p)}if(this.isLineLoop){let R=j0(this,e,su,l,w-1,S);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function j0(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(mh.fromBufferAttribute(a,r),gh.fromBufferAttribute(a,s),t.distanceSqToSegment(mh,gh,Dp,Xg)>n)return;Dp.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dp);if(!(l<e.near||l>e.far))return{distance:l,point:Xg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Zg=new ce,Kg=new ce,Ua=class extends vh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Zg.fromBufferAttribute(t,r),Kg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Zg.distanceTo(Kg);e.setAttribute("lineDistance",new Mi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xh=class extends Fa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new An(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yg=new oi,Vp=new el,eh=new mo,th=new ce,xo=class extends Zr{constructor(e=new Jn,t=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(r),eh.radius+=s,e.ray.intersectsSphere(eh)===!1)return;Yg.copy(r).invert(),Vp.copy(e.ray).applyMatrix4(Yg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=n.index,v=n.attributes.position;if(f!==null){let _=Math.max(0,a.start),S=Math.min(f.count,a.start+a.count);for(let w=_,R=S;w<R;w++){let x=f.getX(w);th.fromBufferAttribute(v,x),$g(th,x,l,r,e,t,this)}}else{let _=Math.max(0,a.start),S=Math.min(v.count,a.start+a.count);for(let w=_,R=S;w<R;w++)th.fromBufferAttribute(v,w),$g(th,w,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $g(i,e,t,n,r,s,a){let o=Vp.distanceSqToPoint(i);if(o<t){let l=new ce;Vp.closestPointToPoint(i,l),l.applyMatrix4(n);let f=r.ray.origin.distanceTo(l);if(f<r.near||f>r.far)return;s.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends Zr{constructor(){super(),this.isGroup=!0,this.type="Group"}},_u=class extends Wi{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:ir,this.magFilter=s!==void 0?s:ir,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var yu=class extends Wi{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mu=class extends Wi{constructor(e,t,n,r,s,a,o,l,f,u=Yo){if(u!==Yo&&u!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yo&&(n=wo),n===void 0&&u===Qo&&(n=cl),super(null,r,s,a,o,l,u,n,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mr,this.minFilter=l!==void 0?l:Mr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ls=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-a,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],_=n[r+1]-u,S=(a-u)/_;return(r+S)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ot:new ce);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ce,r=[],s=[],a=[],o=new ce,l=new oi;for(let S=0;S<=e;S++){let w=S/e;r[S]=this.getTangentAt(w,new ce)}s[0]=new ce,a[0]=new ce;let f=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),_=Math.abs(r[0].z);u<=f&&(f=u,n.set(1,0,0)),v<=f&&(f=v,n.set(0,1,0)),_<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let S=1;S<=e;S++){if(s[S]=s[S-1].clone(),a[S]=a[S-1].clone(),o.crossVectors(r[S-1],r[S]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(qn(r[S-1].dot(r[S]),-1,1));s[S].applyMatrix4(l.makeRotationAxis(o,w))}a[S].crossVectors(r[S],s[S])}if(t===!0){let S=Math.acos(qn(s[0].dot(s[e]),-1,1));S/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(S=-S);for(let w=1;w<=e;w++)s[w].applyMatrix4(l.makeRotationAxis(r[w],S*w)),a[w].crossVectors(r[w],s[w])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oc=class extends ls{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ot){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=l-this.aX,S=f-this.aY;l=_*u-S*v+this.aX,f=_*v+S*u+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends oc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mm(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,f){r(a,o,f*(o-s),f*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,f,u,v){let _=(a-s)/f-(o-s)/(f+u)+(o-a)/u,S=(o-a)/u-(l-a)/(u+v)+(l-o)/v;_*=u,S*=u,r(a,o,_,S)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var nh=new ce,Fp=new mm,Up=new mm,zp=new mm,yh=class extends ls{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ce){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let f,u;this.closed||o>0?f=r[(o-1)%s]:(nh.subVectors(r[0],r[1]).add(r[0]),f=nh);let v=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(nh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let S=this.curveType==="chordal"?.5:.25,w=Math.pow(f.distanceToSquared(v),S),R=Math.pow(v.distanceToSquared(_),S),x=Math.pow(_.distanceToSquared(u),S);R<1e-4&&(R=1),w<1e-4&&(w=R),x<1e-4&&(x=R),Fp.initNonuniformCatmullRom(f.x,v.x,_.x,u.x,w,R,x),Up.initNonuniformCatmullRom(f.y,v.y,_.y,u.y,w,R,x),zp.initNonuniformCatmullRom(f.z,v.z,_.z,u.z,w,R,x)}else this.curveType==="catmullrom"&&(Fp.initCatmullRom(f.x,v.x,_.x,u.x,this.tension),Up.initCatmullRom(f.y,v.y,_.y,u.y,this.tension),zp.initCatmullRom(f.z,v.z,_.z,u.z,this.tension));return n.set(Fp.calc(l),Up.calc(l),zp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function $3(i,e){let t=1-i;return t*t*e}function J3(i,e){return 2*(1-i)*i*e}function Q3(i,e){return i*i*e}function au(i,e,t,n){return $3(i,e)+J3(i,t)+Q3(i,n)}function j3(i,e){let t=1-i;return t*t*t*e}function e_(i,e){let t=1-i;return 3*t*t*i*e}function t_(i,e){return 3*(1-i)*i*i*e}function n_(i,e){return i*i*i*e}function ou(i,e,t,n,r){return j3(i,e)+e_(i,t)+t_(i,n)+n_(i,r)}var bu=class extends ls{constructor(e=new ot,t=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ot){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ou(e,r.x,s.x,a.x,o.x),ou(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mh=class extends ls{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ou(e,r.x,s.x,a.x,o.x),ou(e,r.y,s.y,a.y,o.y),ou(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends ls{constructor(e=new ot,t=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ot){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ot){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bh=class extends ls{constructor(e=new ce,t=new ce){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends ls{constructor(e=new ot,t=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ot){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(au(e,r.x,s.x,a.x),au(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends ls{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(au(e,r.x,s.x,a.x),au(e,r.y,s.y,a.y),au(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends ls{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ot){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],f=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(Jg(o,l.x,f.x,u.x,v.x),Jg(o,l.y,f.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ot().fromArray(r))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:yh,CubicBezierCurve:bu,CubicBezierCurve3:Mh,EllipseCurve:oc,LineCurve:Su,LineCurve3:bh,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Sh,SplineCurve:Eu}),wh=class extends ls{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let f=0;f<l.length;f++){let u=l[f];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Gp[r.type]().fromJSON(r))}return this}},Tu=class extends wh{constructor(e){super(),this.type="Path",this.currentPoint=new ot,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Su(this.currentPoint.clone(),new ot(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new wu(this.currentPoint.clone(),new ot(e,t),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new bu(this.currentPoint.clone(),new ot(e,t),new ot(n,r),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Eu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+f,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let f=new oc(e,t,n,r,s,a,o,l);if(this.curves.length>0){let v=f.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var nl=class extends Tu{constructor(e){super(e),this.uuid=dc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Tu().fromJSON(r))}return this}},i_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=G2(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,f,u,v,_,S;if(n&&(s=l_(i,e,s,t)),i.length>80*t){o=f=i[0],l=u=i[1];for(let w=t;w<r;w+=t)v=i[w],_=i[w+1],v<o&&(o=v),_<l&&(l=_),v>f&&(f=v),_>u&&(u=_);S=Math.max(f-o,u-l),S=S!==0?32767/S:0}return Au(s,a,t,o,l,S,0),a}};function G2(i,e,t,n,r){let s,a;if(r===__(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Qg(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Qg(s,i[s],i[s+1],a);return a&&Lf(a,a.next)&&(Cu(a),a=a.next),a}function il(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lf(t,t.next)||Ei(t.prev,t,t.next)===0)){if(Cu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Au(i,e,t,n,r,s,a){if(!i)return;!a&&s&&d_(i,n,r,s);let o=i,l,f;for(;i.prev!==i.next;){if(l=i.prev,f=i.next,s?s_(i,n,r,s):r_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(f.i/t|0),Cu(i),i=f.next,o=f.next;continue}if(i=f,i===o){a?a===1?(i=a_(il(i),e,t),Au(i,e,t,n,r,s,2)):a===2&&o_(i,e,t,n,r,s):Au(il(i),e,t,n,r,s,1);break}}}function r_(i){let e=i.prev,t=i,n=i.next;if(Ei(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,f=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<l?o<f?o:f:l<f?l:f,_=r>s?r>a?r:a:s>a?s:a,S=o>l?o>f?o:f:l>f?l:f,w=n.next;for(;w!==e;){if(w.x>=u&&w.x<=_&&w.y>=v&&w.y<=S&&jl(r,o,s,l,a,f,w.x,w.y)&&Ei(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function s_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ei(r,s,a)>=0)return!1;let o=r.x,l=s.x,f=a.x,u=r.y,v=s.y,_=a.y,S=o<l?o<f?o:f:l<f?l:f,w=u<v?u<_?u:_:v<_?v:_,R=o>l?o>f?o:f:l>f?l:f,x=u>v?u>_?u:_:v>_?v:_,p=Wp(S,w,e,t,n),H=Wp(R,x,e,t,n),N=i.prevZ,L=i.nextZ;for(;N&&N.z>=p&&L&&L.z<=H;){if(N.x>=S&&N.x<=R&&N.y>=w&&N.y<=x&&N!==r&&N!==a&&jl(o,u,l,v,f,_,N.x,N.y)&&Ei(N.prev,N,N.next)>=0||(N=N.prevZ,L.x>=S&&L.x<=R&&L.y>=w&&L.y<=x&&L!==r&&L!==a&&jl(o,u,l,v,f,_,L.x,L.y)&&Ei(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;N&&N.z>=p;){if(N.x>=S&&N.x<=R&&N.y>=w&&N.y<=x&&N!==r&&N!==a&&jl(o,u,l,v,f,_,N.x,N.y)&&Ei(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;L&&L.z<=H;){if(L.x>=S&&L.x<=R&&L.y>=w&&L.y<=x&&L!==r&&L!==a&&jl(o,u,l,v,f,_,L.x,L.y)&&Ei(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function a_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Lf(r,s)&&W2(r,n,n.next,s)&&Ru(r,s)&&Ru(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Cu(n),Cu(n.next),n=i=s),n=n.next}while(n!==i);return il(n)}function o_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g_(a,o)){let l=q2(a,o);a=il(a,a.next),l=il(l,l.next),Au(a,e,t,n,r,s,0),Au(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function l_(i,e,t,n){let r=[],s,a,o,l,f;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,f=G2(i,o,l,n,!1),f===f.next&&(f.steiner=!0),r.push(m_(f));for(r.sort(c_),s=0;s<r.length;s++)t=u_(r[s],t);return t}function c_(i,e){return i.x-e.x}function u_(i,e){let t=h_(i,e);if(!t)return e;let n=q2(t,i);return il(n,n.next),il(t,t.next)}function h_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,f=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&jl(a<f?s:n,a,l,f,a<f?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Ru(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&f_(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function f_(i,e){return Ei(i.prev,i,e.prev)<0&&Ei(e.next,i,i.next)<0}function d_(i,e,t,n){let r=i;do r.z===0&&(r.z=Wp(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,p_(r)}function p_(i){let e,t,n,r,s,a,o,l,f=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<f&&(o++,n=n.nextZ,!!n);e++);for(l=f;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,f*=2}while(a>1);return i}function Wp(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function m_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function jl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function g_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!v_(i,e)&&(Ru(i,e)&&Ru(e,i)&&x_(i,e)&&(Ei(i.prev,i,e.prev)||Ei(i,e.prev,e))||Lf(i,e)&&Ei(i.prev,i,i.next)>0&&Ei(e.prev,e,e.next)>0)}function Ei(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lf(i,e){return i.x===e.x&&i.y===e.y}function W2(i,e,t,n){let r=rh(Ei(i,e,t)),s=rh(Ei(i,e,n)),a=rh(Ei(t,n,i)),o=rh(Ei(t,n,e));return!!(r!==s&&a!==o||r===0&&ih(i,t,e)||s===0&&ih(i,n,e)||a===0&&ih(t,i,n)||o===0&&ih(t,e,n))}function ih(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rh(i){return i>0?1:i<0?-1:0}function v_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&W2(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ru(i,e){return Ei(i.prev,i,i.next)<0?Ei(i,e,i.next)>=0&&Ei(i,i.prev,e)>=0:Ei(i,e,i.prev)<0||Ei(i,i.next,e)<0}function x_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function q2(i,e){let t=new qp(i.i,i.x,i.y),n=new qp(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qg(i,e,t,n){let r=new qp(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Cu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function __(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var tc=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];jg(e),e2(n,e);let a=e.length;t.forEach(jg);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,e2(n,t[l]);let o=i_.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function jg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function e2(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lc=class i extends Jn{constructor(e=new nl([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let f=e[o];a(f)}this.setAttribute("position",new Mi(r,3)),this.setAttribute("uv",new Mi(s,2)),this.computeVertexNormals();function a(o){let l=[],f=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,S=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:S-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,H=t.UVGenerator!==void 0?t.UVGenerator:y_,N,L=!1,j,q,Z,re;p&&(N=p.getSpacedPoints(u),L=!0,_=!1,j=p.computeFrenetFrames(u,!1),q=new ce,Z=new ce,re=new ce),_||(x=0,S=0,w=0,R=0);let z=o.extractPoints(f),D=z.shape,ee=z.holes;if(!tc.isClockWise(D)){D=D.reverse();for(let Ie=0,tt=ee.length;Ie<tt;Ie++){let O=ee[Ie];tc.isClockWise(O)&&(ee[Ie]=O.reverse())}}let ve=tc.triangulateShape(D,ee),Ae=D;for(let Ie=0,tt=ee.length;Ie<tt;Ie++){let O=ee[Ie];D=D.concat(O)}function Y(Ie,tt,O){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ie.clone().addScaledVector(tt,O)}let ye=D.length,Ge=ve.length;function oe(Ie,tt,O){let pt,Ve,Tt,ct=Ie.x-tt.x,tn=Ie.y-tt.y,Be=O.x-Ie.x,F=O.y-Ie.y,C=ct*ct+tn*tn,he=ct*F-tn*Be;if(Math.abs(he)>Number.EPSILON){let Ee=Math.sqrt(C),He=Math.sqrt(Be*Be+F*F),Oe=tt.x-tn/Ee,Et=tt.y+ct/Ee,xt=O.x-F/He,ut=O.y+Be/He,xn=((xt-Oe)*F-(ut-Et)*Be)/(ct*F-tn*Be);pt=Oe+ct*xn-Ie.x,Ve=Et+tn*xn-Ie.y;let qe=pt*pt+Ve*Ve;if(qe<=2)return new ot(pt,Ve);Tt=Math.sqrt(qe/2)}else{let Ee=!1;ct>Number.EPSILON?Be>Number.EPSILON&&(Ee=!0):ct<-Number.EPSILON?Be<-Number.EPSILON&&(Ee=!0):Math.sign(tn)===Math.sign(F)&&(Ee=!0),Ee?(pt=-tn,Ve=ct,Tt=Math.sqrt(C)):(pt=ct,Ve=tn,Tt=Math.sqrt(C/2))}return new ot(pt/Tt,Ve/Tt)}let Ye=[];for(let Ie=0,tt=Ae.length,O=tt-1,pt=Ie+1;Ie<tt;Ie++,O++,pt++)O===tt&&(O=0),pt===tt&&(pt=0),Ye[Ie]=oe(Ae[Ie],Ae[O],Ae[pt]);let nt=[],Re,Gt=Ye.concat();for(let Ie=0,tt=ee.length;Ie<tt;Ie++){let O=ee[Ie];Re=[];for(let pt=0,Ve=O.length,Tt=Ve-1,ct=pt+1;pt<Ve;pt++,Tt++,ct++)Tt===Ve&&(Tt=0),ct===Ve&&(ct=0),Re[pt]=oe(O[pt],O[Tt],O[ct]);nt.push(Re),Gt=Gt.concat(Re)}for(let Ie=0;Ie<x;Ie++){let tt=Ie/x,O=S*Math.cos(tt*Math.PI/2),pt=w*Math.sin(tt*Math.PI/2)+R;for(let Ve=0,Tt=Ae.length;Ve<Tt;Ve++){let ct=Y(Ae[Ve],Ye[Ve],pt);Je(ct.x,ct.y,-O)}for(let Ve=0,Tt=ee.length;Ve<Tt;Ve++){let ct=ee[Ve];Re=nt[Ve];for(let tn=0,Be=ct.length;tn<Be;tn++){let F=Y(ct[tn],Re[tn],pt);Je(F.x,F.y,-O)}}}let qt=w+R;for(let Ie=0;Ie<ye;Ie++){let tt=_?Y(D[Ie],Gt[Ie],qt):D[Ie];L?(Z.copy(j.normals[0]).multiplyScalar(tt.x),q.copy(j.binormals[0]).multiplyScalar(tt.y),re.copy(N[0]).add(Z).add(q),Je(re.x,re.y,re.z)):Je(tt.x,tt.y,0)}for(let Ie=1;Ie<=u;Ie++)for(let tt=0;tt<ye;tt++){let O=_?Y(D[tt],Gt[tt],qt):D[tt];L?(Z.copy(j.normals[Ie]).multiplyScalar(O.x),q.copy(j.binormals[Ie]).multiplyScalar(O.y),re.copy(N[Ie]).add(Z).add(q),Je(re.x,re.y,re.z)):Je(O.x,O.y,v/u*Ie)}for(let Ie=x-1;Ie>=0;Ie--){let tt=Ie/x,O=S*Math.cos(tt*Math.PI/2),pt=w*Math.sin(tt*Math.PI/2)+R;for(let Ve=0,Tt=Ae.length;Ve<Tt;Ve++){let ct=Y(Ae[Ve],Ye[Ve],pt);Je(ct.x,ct.y,v+O)}for(let Ve=0,Tt=ee.length;Ve<Tt;Ve++){let ct=ee[Ve];Re=nt[Ve];for(let tn=0,Be=ct.length;tn<Be;tn++){let F=Y(ct[tn],Re[tn],pt);L?Je(F.x,F.y+N[u-1].y,N[u-1].x+O):Je(F.x,F.y,v+O)}}}be(),We();function be(){let Ie=r.length/3;if(_){let tt=0,O=ye*tt;for(let pt=0;pt<Ge;pt++){let Ve=ve[pt];Wt(Ve[2]+O,Ve[1]+O,Ve[0]+O)}tt=u+x*2,O=ye*tt;for(let pt=0;pt<Ge;pt++){let Ve=ve[pt];Wt(Ve[0]+O,Ve[1]+O,Ve[2]+O)}}else{for(let tt=0;tt<Ge;tt++){let O=ve[tt];Wt(O[2],O[1],O[0])}for(let tt=0;tt<Ge;tt++){let O=ve[tt];Wt(O[0]+ye*u,O[1]+ye*u,O[2]+ye*u)}}n.addGroup(Ie,r.length/3-Ie,0)}function We(){let Ie=r.length/3,tt=0;ht(Ae,tt),tt+=Ae.length;for(let O=0,pt=ee.length;O<pt;O++){let Ve=ee[O];ht(Ve,tt),tt+=Ve.length}n.addGroup(Ie,r.length/3-Ie,1)}function ht(Ie,tt){let O=Ie.length;for(;--O>=0;){let pt=O,Ve=O-1;Ve<0&&(Ve=Ie.length-1);for(let Tt=0,ct=u+x*2;Tt<ct;Tt++){let tn=ye*Tt,Be=ye*(Tt+1),F=tt+pt+tn,C=tt+Ve+tn,he=tt+Ve+Be,Ee=tt+pt+Be;Zt(F,C,he,Ee)}}}function Je(Ie,tt,O){l.push(Ie),l.push(tt),l.push(O)}function Wt(Ie,tt,O){en(Ie),en(tt),en(O);let pt=r.length/3,Ve=H.generateTopUV(n,r,pt-3,pt-2,pt-1);_n(Ve[0]),_n(Ve[1]),_n(Ve[2])}function Zt(Ie,tt,O,pt){en(Ie),en(tt),en(pt),en(tt),en(O),en(pt);let Ve=r.length/3,Tt=H.generateSideWallUV(n,r,Ve-6,Ve-3,Ve-2,Ve-1);_n(Tt[0]),_n(Tt[1]),_n(Tt[3]),_n(Tt[1]),_n(Tt[2]),_n(Tt[3])}function en(Ie){r.push(l[Ie*3+0]),r.push(l[Ie*3+1]),r.push(l[Ie*3+2])}function _n(Ie){s.push(Ie.x),s.push(Ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return M_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gp[r.type]().fromJSON(r)),new i(n,e.options)}},y_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],f=e[r*3],u=e[r*3+1];return[new ot(s,a),new ot(o,l),new ot(f,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],f=e[n*3],u=e[n*3+1],v=e[n*3+2],_=e[r*3],S=e[r*3+1],w=e[r*3+2],R=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-f)?[new ot(a,1-l),new ot(f,1-v),new ot(_,1-w),new ot(R,1-p)]:[new ot(o,1-l),new ot(u,1-v),new ot(S,1-w),new ot(x,1-p)]}};function M_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mi=class i extends Jn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,u=l+1,v=e/o,_=t/l,S=[],w=[],R=[],x=[];for(let p=0;p<u;p++){let H=p*_-a;for(let N=0;N<f;N++){let L=N*v-s;w.push(L,-H,0),R.push(0,0,1),x.push(N/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let H=0;H<o;H++){let N=H+f*p,L=H+f*(p+1),j=H+1+f*(p+1),q=H+1+f*p;S.push(N,L,q),S.push(L,j,q)}this.setIndex(S),this.setAttribute("position",new Mi(w,3)),this.setAttribute("normal",new Mi(R,3)),this.setAttribute("uv",new Mi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _o=class i extends Jn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,u=[],v=new ce,_=new ce,S=[],w=[],R=[],x=[];for(let p=0;p<=n;p++){let H=[],N=p/n,L=0;p===0&&a===0?L=.5/t:p===n&&l===Math.PI&&(L=-.5/t);for(let j=0;j<=t;j++){let q=j/t;v.x=-e*Math.cos(r+q*s)*Math.sin(a+N*o),v.y=e*Math.cos(a+N*o),v.z=e*Math.sin(r+q*s)*Math.sin(a+N*o),w.push(v.x,v.y,v.z),_.copy(v).normalize(),R.push(_.x,_.y,_.z),x.push(q+L,1-N),H.push(f++)}u.push(H)}for(let p=0;p<n;p++)for(let H=0;H<t;H++){let N=u[p][H+1],L=u[p][H],j=u[p+1][H],q=u[p+1][H+1];(p!==0||a>0)&&S.push(N,L,q),(p!==n-1||l<Math.PI)&&S.push(L,j,q)}this.setIndex(S),this.setAttribute("position",new Mi(w,3)),this.setAttribute("normal",new Mi(R,3)),this.setAttribute("uv",new Mi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pu=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Eh=class extends Fa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Th=class extends Fa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function b_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends rl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Np,endingEnd:Np}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bp:s=e,o=2*t-n;break;case kp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bp:a=e,l=2*n-t;break;case kp:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,u=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,S=this._weightNext,w=(n-t)/(r-t),R=w*w,x=R*w,p=-_*x+2*_*R-_*w,H=(1+_)*x+(-1.5-2*_)*R+(-.5+_)*w+1,N=(-1-S)*x+(1.5+S)*R+.5*w,L=S*x-S*R;for(let j=0;j!==o;++j)s[j]=p*a[u+j]+H*a[f+j]+N*a[l+j]+L*a[v+j];return s}},Rh=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(n-t)/(r-t),v=1-u;for(let _=0;_!==o;++_)s[_]=a[f+_]*v+a[l+_]*u;return s}},Ch=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sh(t,this.TimeBufferType),this.values=sh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sh(e.times,Array),values:sh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lu:t=this.InterpolantFactoryMethodDiscrete;break;case ch:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lu;case this.InterpolantFactoryMethodLinear:return ch;case this.InterpolantFactoryMethodSmooth:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&b_(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ah,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let v=o*n,_=v-n,S=v+n;for(let w=0;w!==n;++w){let R=t[v+w];if(R!==t[_+w]||R!==t[S+w]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let v=o*n,_=a*n;for(let S=0;S!==n;++S)t[_+S]=t[v+S]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_s.prototype.TimeBufferType=Float32Array;_s.prototype.ValueBufferType=Float32Array;_s.prototype.DefaultInterpolation=ch;var yo=class extends _s{constructor(e,t,n){super(e,t,n)}};yo.prototype.ValueTypeName="bool";yo.prototype.ValueBufferType=Array;yo.prototype.DefaultInterpolation=lu;yo.prototype.InterpolantFactoryMethodLinear=void 0;yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends _s{};Ph.prototype.ValueTypeName="color";var Lh=class extends _s{};Lh.prototype.ValueTypeName="number";var Ih=class extends rl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let u=f+o;f!==u;f+=4)fi.slerpFlat(s,0,a,f-o,a,f,l);return s}},Lu=class extends _s{InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}};Lu.prototype.ValueTypeName="quaternion";Lu.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends _s{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName="string";Mo.prototype.ValueBufferType=Array;Mo.prototype.DefaultInterpolation=lu;Mo.prototype.InterpolantFactoryMethodLinear=void 0;Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends _s{};Dh.prototype.ValueTypeName="vector";var Xp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fh=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,v){return f.push(u,v),this},this.removeHandler=function(u){let v=f.indexOf(u);return v!==-1&&f.splice(v,2),this},this.getHandler=function(u){for(let v=0,_=f.length;v<_;v+=2){let S=f[v],w=f[v+1];if(S.global&&(S.lastIndex=0),S.test(u))return w}return null}}},X2=new Fh,cc=class{constructor(e){this.manager=e!==void 0?e:X2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uh=class extends cc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Xp.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=ic("img");function l(){u(),Xp.add(e,this),t&&t(this),s.manager.itemEnd(e)}function f(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",f,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var sl=class extends cc{constructor(e){super(e)}load(e,t,n,r){let s=new Wi,a=new Uh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var uc=class extends mu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Iu=class extends Jn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zh=class extends yr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},al=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=t2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=t2();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function t2(){return performance.now()}var gm="\\[\\]\\.:\\/",S_=new RegExp("["+gm+"]","g"),vm="[^"+gm+"]",w_="[^"+gm.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",vm),T_=/(WCOD+)?/.source.replace("WCOD",w_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vm),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vm),C_=new RegExp("^"+E_+T_+A_+R_+"$"),P_=["material","materials","bones","map"],Zp=class{constructor(e,t,n){let r=n||yi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yi=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S_,"")}static parseTrackName(e){let t=C_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);P_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yi.Composite=Zp;yi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yi.prototype.GetterByBindingType=[yi.prototype._getValue_direct,yi.prototype._getValue_array,yi.prototype._getValue_arrayElement,yi.prototype._getValue_toArray];yi.prototype.SetterByBindingTypeAndVersioning=[[yi.prototype._setValue_direct,yi.prototype._setValue_direct_setNeedsUpdate,yi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yi.prototype._setValue_array,yi.prototype._setValue_array_setNeedsUpdate,yi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yi.prototype._setValue_arrayElement,yi.prototype._setValue_arrayElement_setNeedsUpdate,yi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yi.prototype._setValue_fromArray,yi.prototype._setValue_fromArray_setNeedsUpdate,yi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YS=new Float32Array(1);var n2=new oi,Du=class{constructor(e,t,n=0,r=1/0){this.ray=new el(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new rc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return n2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n2),this}intersectObject(e,t=!0,n=[]){return Kp(e,this,n,t),n.sort(i2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Kp(e[r],this,n,t);return n.sort(i2),n}};function i2(i,e){return i.distance-e.distance}function Kp(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Kp(s[a],e,t,!0)}}function xm(i,e,t,n){let r=L_(n);switch(t){case rm:return i*e;case am:return i*e;case om:return i*e*2;case lm:return i*e/r.components*r.byteLength;case tf:return i*e/r.components*r.byteLength;case cm:return i*e*2/r.components*r.byteLength;case nf:return i*e*2/r.components*r.byteLength;case sm:return i*e*3/r.components*r.byteLength;case Yr:return i*e*4/r.components*r.byteLength;case rf:return i*e*4/r.components*r.byteLength;case zu:case Nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bu:case ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case af:case lf:return Math.max(i,16)*Math.max(e,8)/4;case sf:case of:return Math.max(i,8)*Math.max(e,8)/2;case cf:case uf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _f:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ou:case Tf:case Af:return Math.ceil(i/4)*Math.ceil(e/4)*16;case um:case Rf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cf:case Pf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L_(i){switch(i){case ea:case tm:return{byteLength:1,components:1};case fc:case nm:case rr:return{byteLength:2,components:1};case jh:case ef:return{byteLength:2,components:4};case wo:case Qh:case Ms:return{byteLength:4,components:1};case im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function gv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function F_(i){let e=new WeakMap;function t(o,l){let f=o.array,u=o.usage,v=f.byteLength,_=i.createBuffer();i.bindBuffer(l,_),i.bufferData(l,f,u),o.onUploadCallback();let S;if(f instanceof Float32Array)S=i.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?S=i.HALF_FLOAT:S=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=i.SHORT;else if(f instanceof Uint32Array)S=i.UNSIGNED_INT;else if(f instanceof Int32Array)S=i.INT;else if(f instanceof Int8Array)S=i.BYTE;else if(f instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,l,f){let u=l.array,v=l.updateRanges;if(i.bindBuffer(f,o),v.length===0)i.bufferSubData(f,0,u);else{v.sort((S,w)=>S.start-w.start);let _=0;for(let S=1;S<v.length;S++){let w=v[_],R=v[S];R.start<=w.start+w.count+1?w.count=Math.max(w.count,R.start+R.count-w.start):(++_,v[_]=R)}v.length=_+1;for(let S=0,w=v.length;S<w;S++){let R=v[S];i.bufferSubData(f,R.start*u.BYTES_PER_ELEMENT,u,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,t(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,l),f.version=o.version}}return{get:r,remove:s,update:a}}var U_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z_=`#ifdef USE_ALPHAHASH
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
#endif`,N_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H_=`#ifdef USE_AOMAP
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
#endif`,V_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G_=`#ifdef USE_BATCHING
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
#endif`,W_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,sy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,My=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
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
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Dy=`struct PhysicalMaterial {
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
}`,Fy=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,By=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iM=`#ifdef USE_NORMALMAP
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
#endif`,rM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_M=`float getShadowMask() {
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
}`,yM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,bM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SM=`#ifdef USE_SKINNING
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
#endif`,wM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RM=`#ifdef USE_TRANSMISSION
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
#endif`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UM=`uniform sampler2D t2D;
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`#include <common>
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
}`,HM=`#if DEPTH_PACKING == 3200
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
}`,VM=`#define DISTANCE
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
}`,GM=`#define DISTANCE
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
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`uniform float scale;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,YM=`uniform vec3 diffuse;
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
}`,$M=`#define LAMBERT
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
}`,JM=`#define LAMBERT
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
}`,QM=`#define MATCAP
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
}`,jM=`#define MATCAP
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
}`,e5=`#define NORMAL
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
}`,t5=`#define NORMAL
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
}`,n5=`#define PHONG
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
}`,i5=`#define PHONG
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
}`,r5=`#define STANDARD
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
}`,s5=`#define STANDARD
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
}`,a5=`#define TOON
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
}`,o5=`#define TOON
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
}`,l5=`uniform float size;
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
}`,c5=`uniform vec3 diffuse;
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
}`,u5=`#include <common>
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
}`,h5=`uniform vec3 color;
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
}`,f5=`uniform float rotation;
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
}`,d5=`uniform vec3 diffuse;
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
}`,On={alphahash_fragment:U_,alphahash_pars_fragment:z_,alphamap_fragment:N_,alphamap_pars_fragment:B_,alphatest_fragment:k_,alphatest_pars_fragment:O_,aomap_fragment:H_,aomap_pars_fragment:V_,batching_pars_vertex:G_,batching_vertex:W_,begin_vertex:q_,beginnormal_vertex:X_,bsdfs:Z_,iridescence_fragment:K_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:J_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:j_,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:ry,cube_uv_reflection_fragment:sy,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:uy,colorspace_fragment:hy,colorspace_pars_fragment:fy,envmap_fragment:dy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ay,envmap_vertex:vy,fog_vertex:xy,fog_pars_vertex:_y,fog_fragment:yy,fog_pars_fragment:My,gradientmap_pars_fragment:by,lightmap_pars_fragment:Sy,lights_lambert_fragment:wy,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ty,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Iy,lights_physical_pars_fragment:Dy,lights_fragment_begin:Fy,lights_fragment_maps:Uy,lights_fragment_end:zy,logdepthbuf_fragment:Ny,logdepthbuf_pars_fragment:By,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:Oy,map_fragment:Hy,map_pars_fragment:Vy,map_particle_fragment:Gy,map_particle_pars_fragment:Wy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:Zy,morphcolor_vertex:Ky,morphnormal_vertex:Yy,morphtarget_pars_vertex:$y,morphtarget_vertex:Jy,normal_fragment_begin:Qy,normal_fragment_maps:jy,normal_pars_fragment:eM,normal_pars_vertex:tM,normal_vertex:nM,normalmap_pars_fragment:iM,clearcoat_normal_fragment_begin:rM,clearcoat_normal_fragment_maps:sM,clearcoat_pars_fragment:aM,iridescence_pars_fragment:oM,opaque_fragment:lM,packing:cM,premultiplied_alpha_fragment:uM,project_vertex:hM,dithering_fragment:fM,dithering_pars_fragment:dM,roughnessmap_fragment:pM,roughnessmap_pars_fragment:mM,shadowmap_pars_fragment:gM,shadowmap_pars_vertex:vM,shadowmap_vertex:xM,shadowmask_pars_fragment:_M,skinbase_vertex:yM,skinning_pars_vertex:MM,skinning_vertex:bM,skinnormal_vertex:SM,specularmap_fragment:wM,specularmap_pars_fragment:EM,tonemapping_fragment:TM,tonemapping_pars_fragment:AM,transmission_fragment:RM,transmission_pars_fragment:CM,uv_pars_fragment:PM,uv_pars_vertex:LM,uv_vertex:IM,worldpos_vertex:DM,background_vert:FM,background_frag:UM,backgroundCube_vert:zM,backgroundCube_frag:NM,cube_vert:BM,cube_frag:kM,depth_vert:OM,depth_frag:HM,distanceRGBA_vert:VM,distanceRGBA_frag:GM,equirect_vert:WM,equirect_frag:qM,linedashed_vert:XM,linedashed_frag:ZM,meshbasic_vert:KM,meshbasic_frag:YM,meshlambert_vert:$M,meshlambert_frag:JM,meshmatcap_vert:QM,meshmatcap_frag:jM,meshnormal_vert:e5,meshnormal_frag:t5,meshphong_vert:n5,meshphong_frag:i5,meshphysical_vert:r5,meshphysical_frag:s5,meshtoon_vert:a5,meshtoon_frag:o5,points_vert:l5,points_frag:c5,shadow_vert:u5,shadow_frag:h5,sprite_vert:f5,sprite_frag:d5},Pt={common:{diffuse:{value:new An(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Un}},envmap:{envMap:{value:null},envMapRotation:{value:new Un},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Un},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new An(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new An(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0},uvTransform:{value:new Un}},sprite:{diffuse:{value:new An(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}}},ta={basic:{uniforms:br([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:On.meshbasic_vert,fragmentShader:On.meshbasic_frag},lambert:{uniforms:br([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new An(0)}}]),vertexShader:On.meshlambert_vert,fragmentShader:On.meshlambert_frag},phong:{uniforms:br([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new An(0)},specular:{value:new An(1118481)},shininess:{value:30}}]),vertexShader:On.meshphong_vert,fragmentShader:On.meshphong_frag},standard:{uniforms:br([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new An(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag},toon:{uniforms:br([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new An(0)}}]),vertexShader:On.meshtoon_vert,fragmentShader:On.meshtoon_frag},matcap:{uniforms:br([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:On.meshmatcap_vert,fragmentShader:On.meshmatcap_frag},points:{uniforms:br([Pt.points,Pt.fog]),vertexShader:On.points_vert,fragmentShader:On.points_frag},dashed:{uniforms:br([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:On.linedashed_vert,fragmentShader:On.linedashed_frag},depth:{uniforms:br([Pt.common,Pt.displacementmap]),vertexShader:On.depth_vert,fragmentShader:On.depth_frag},normal:{uniforms:br([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:On.meshnormal_vert,fragmentShader:On.meshnormal_frag},sprite:{uniforms:br([Pt.sprite,Pt.fog]),vertexShader:On.sprite_vert,fragmentShader:On.sprite_frag},background:{uniforms:{uvTransform:{value:new Un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:On.background_vert,fragmentShader:On.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Un}},vertexShader:On.backgroundCube_vert,fragmentShader:On.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:On.cube_vert,fragmentShader:On.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:On.equirect_vert,fragmentShader:On.equirect_frag},distanceRGBA:{uniforms:br([Pt.common,Pt.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:On.distanceRGBA_vert,fragmentShader:On.distanceRGBA_frag},shadow:{uniforms:br([Pt.lights,Pt.fog,{color:{value:new An(0)},opacity:{value:1}}]),vertexShader:On.shadow_vert,fragmentShader:On.shadow_frag}};ta.physical={uniforms:br([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Un},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Un},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Un},sheen:{value:0},sheenColor:{value:new An(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Un},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Un},attenuationDistance:{value:0},attenuationColor:{value:new An(0)},specularColor:{value:new An(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Un},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Un}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag};var If={r:0,b:0,g:0},fl=new xs,p5=new oi;function m5(i,e,t,n,r,s,a){let o=new An(0),l=s===!0?0:1,f,u,v=null,_=0,S=null;function w(N){let L=N.isScene===!0?N.background:null;return L&&L.isTexture&&(L=(N.backgroundBlurriness>0?t:e).get(L)),L}function R(N){let L=!1,j=w(N);j===null?p(o,l):j&&j.isColor&&(p(j,1),L=!0);let q=i.xr.getEnvironmentBlendMode();q==="additive"?n.buffers.color.setClear(0,0,0,1,a):q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(N,L){let j=w(L);j&&(j.isCubeTexture||j.mapping===Fu)?(u===void 0&&(u=new bn(new Ds(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:hl(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(q,Z,re){this.matrixWorld.copyPosition(re.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),fl.copy(L.backgroundRotation),fl.x*=-1,fl.y*=-1,fl.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(fl.y*=-1,fl.z*=-1),u.material.uniforms.envMap.value=j,u.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p5.makeRotationFromEuler(fl)),u.material.toneMapped=Zn.getTransfer(j.colorSpace)!==ii,(v!==j||_!==j.version||S!==i.toneMapping)&&(u.material.needsUpdate=!0,v=j,_=j.version,S=i.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null)):j&&j.isTexture&&(f===void 0&&(f=new bn(new mi(2,2),new jt({name:"BackgroundMaterial",uniforms:hl(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=j,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.toneMapped=Zn.getTransfer(j.colorSpace)!==ii,j.matrixAutoUpdate===!0&&j.updateMatrix(),f.material.uniforms.uvTransform.value.copy(j.matrix),(v!==j||_!==j.version||S!==i.toneMapping)&&(f.material.needsUpdate=!0,v=j,_=j.version,S=i.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null))}function p(N,L){N.getRGB(If,pm(i)),n.buffers.color.setClear(If.r,If.g,If.b,L,a)}function H(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),f!==void 0&&(f.geometry.dispose(),f.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(N,L=1){o.set(N),l=L,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(N){l=N,p(o,l)},render:R,addToRenderList:x,dispose:H}}function g5(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(D,ee,Le,ve,Ae){let Y=!1,ye=v(ve,Le,ee);s!==ye&&(s=ye,f(s.object)),Y=S(D,ve,Le,Ae),Y&&w(D,ve,Le,Ae),Ae!==null&&e.update(Ae,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,L(D,ee,Le,ve),Ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Ae).buffer))}function l(){return i.createVertexArray()}function f(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function v(D,ee,Le){let ve=Le.wireframe===!0,Ae=n[D.id];Ae===void 0&&(Ae={},n[D.id]=Ae);let Y=Ae[ee.id];Y===void 0&&(Y={},Ae[ee.id]=Y);let ye=Y[ve];return ye===void 0&&(ye=_(l()),Y[ve]=ye),ye}function _(D){let ee=[],Le=[],ve=[];for(let Ae=0;Ae<t;Ae++)ee[Ae]=0,Le[Ae]=0,ve[Ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:Le,attributeDivisors:ve,object:D,attributes:{},index:null}}function S(D,ee,Le,ve){let Ae=s.attributes,Y=ee.attributes,ye=0,Ge=Le.getAttributes();for(let oe in Ge)if(Ge[oe].location>=0){let nt=Ae[oe],Re=Y[oe];if(Re===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),nt===void 0||nt.attribute!==Re||Re&&nt.data!==Re.data)return!0;ye++}return s.attributesNum!==ye||s.index!==ve}function w(D,ee,Le,ve){let Ae={},Y=ee.attributes,ye=0,Ge=Le.getAttributes();for(let oe in Ge)if(Ge[oe].location>=0){let nt=Y[oe];nt===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let Re={};Re.attribute=nt,nt&&nt.data&&(Re.data=nt.data),Ae[oe]=Re,ye++}s.attributes=Ae,s.attributesNum=ye,s.index=ve}function R(){let D=s.newAttributes;for(let ee=0,Le=D.length;ee<Le;ee++)D[ee]=0}function x(D){p(D,0)}function p(D,ee){let Le=s.newAttributes,ve=s.enabledAttributes,Ae=s.attributeDivisors;Le[D]=1,ve[D]===0&&(i.enableVertexAttribArray(D),ve[D]=1),Ae[D]!==ee&&(i.vertexAttribDivisor(D,ee),Ae[D]=ee)}function H(){let D=s.newAttributes,ee=s.enabledAttributes;for(let Le=0,ve=ee.length;Le<ve;Le++)ee[Le]!==D[Le]&&(i.disableVertexAttribArray(Le),ee[Le]=0)}function N(D,ee,Le,ve,Ae,Y,ye){ye===!0?i.vertexAttribIPointer(D,ee,Le,Ae,Y):i.vertexAttribPointer(D,ee,Le,ve,Ae,Y)}function L(D,ee,Le,ve){R();let Ae=ve.attributes,Y=Le.getAttributes(),ye=ee.defaultAttributeValues;for(let Ge in Y){let oe=Y[Ge];if(oe.location>=0){let Ye=Ae[Ge];if(Ye===void 0&&(Ge==="instanceMatrix"&&D.instanceMatrix&&(Ye=D.instanceMatrix),Ge==="instanceColor"&&D.instanceColor&&(Ye=D.instanceColor)),Ye!==void 0){let nt=Ye.normalized,Re=Ye.itemSize,Gt=e.get(Ye);if(Gt===void 0)continue;let qt=Gt.buffer,be=Gt.type,We=Gt.bytesPerElement,ht=be===i.INT||be===i.UNSIGNED_INT||Ye.gpuType===Qh;if(Ye.isInterleavedBufferAttribute){let Je=Ye.data,Wt=Je.stride,Zt=Ye.offset;if(Je.isInstancedInterleavedBuffer){for(let en=0;en<oe.locationSize;en++)p(oe.location+en,Je.meshPerAttribute);D.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let en=0;en<oe.locationSize;en++)x(oe.location+en);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let en=0;en<oe.locationSize;en++)N(oe.location+en,Re/oe.locationSize,be,nt,Wt*We,(Zt+Re/oe.locationSize*en)*We,ht)}else{if(Ye.isInstancedBufferAttribute){for(let Je=0;Je<oe.locationSize;Je++)p(oe.location+Je,Ye.meshPerAttribute);D.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Je=0;Je<oe.locationSize;Je++)x(oe.location+Je);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Je=0;Je<oe.locationSize;Je++)N(oe.location+Je,Re/oe.locationSize,be,nt,Re*We,Re/oe.locationSize*Je*We,ht)}}else if(ye!==void 0){let nt=ye[Ge];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(oe.location,nt);break;case 3:i.vertexAttrib3fv(oe.location,nt);break;case 4:i.vertexAttrib4fv(oe.location,nt);break;default:i.vertexAttrib1fv(oe.location,nt)}}}}H()}function j(){re();for(let D in n){let ee=n[D];for(let Le in ee){let ve=ee[Le];for(let Ae in ve)u(ve[Ae].object),delete ve[Ae];delete ee[Le]}delete n[D]}}function q(D){if(n[D.id]===void 0)return;let ee=n[D.id];for(let Le in ee){let ve=ee[Le];for(let Ae in ve)u(ve[Ae].object),delete ve[Ae];delete ee[Le]}delete n[D.id]}function Z(D){for(let ee in n){let Le=n[ee];if(Le[D.id]===void 0)continue;let ve=Le[D.id];for(let Ae in ve)u(ve[Ae].object),delete ve[Ae];delete Le[D.id]}}function re(){z(),a=!0,s!==r&&(s=r,f(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:re,resetDefaultState:z,dispose:j,releaseStatesOfGeometry:q,releaseStatesOfProgram:Z,initAttributes:R,enableAttribute:x,disableUnusedAttributes:H}}function v5(i,e,t){let n;function r(f){n=f}function s(f,u){i.drawArrays(n,f,u),t.update(u,n,1)}function a(f,u,v){v!==0&&(i.drawArraysInstanced(n,f,u,v),t.update(u,n,v))}function o(f,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,u,0,v);let S=0;for(let w=0;w<v;w++)S+=u[w];t.update(S,n,1)}function l(f,u,v,_){if(v===0)return;let S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<f.length;w++)a(f[w],u[w],_[w]);else{S.multiDrawArraysInstancedWEBGL(n,f,0,u,0,_,0,v);let w=0;for(let R=0;R<v;R++)w+=u[R]*_[R];t.update(w,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x5(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Z=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Z){return!(Z!==Yr&&n.convert(Z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Z){let re=Z===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Z!==ea&&n.convert(Z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Z!==Ms&&!re)}function l(Z){if(Z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Z="mediump"}return Z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",u=l(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),H=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),j=w>0,q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:H,maxVaryings:N,maxFragmentUniforms:L,vertexTextures:j,maxSamples:q}}function _5(i){let e=this,t=null,n=0,r=!1,s=!1,a=new vs,o=new Un,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){let S=v.length!==0||_||n!==0||r;return r=_,n=v.length,S},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,_){t=u(v,_,0)},this.setState=function(v,_,S){let w=v.clippingPlanes,R=v.clipIntersection,x=v.clipShadows,p=i.get(v);if(!r||w===null||w.length===0||s&&!x)s?u(null):f();else{let H=s?0:n,N=H*4,L=p.clippingState||null;l.value=L,L=u(w,_,N,S);for(let j=0;j!==N;++j)L[j]=t[j];p.clippingState=L,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=H}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,_,S,w){let R=v!==null?v.length:0,x=null;if(R!==0){if(x=l.value,w!==!0||x===null){let p=S+R*4,H=_.matrixWorldInverse;o.getNormalMatrix(H),(x===null||x.length<p)&&(x=new Float32Array(p));for(let N=0,L=S;N!==R;++N,L+=4)a.copy(v[N]).applyMatrix4(H,o),a.normal.toArray(x,L),x[L+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function y5(i){let e=new WeakMap;function t(a,o){return o===Yh?a.mapping=ol:o===$h&&(a.mapping=ll),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yh||o===$h)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let f=new ac(l.height);return f.fromEquirectangularTexture(i,a),e.set(a,f),a.addEventListener("dispose",r),t(f.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var mc=4,Z2=[.125,.215,.35,.446,.526,.582],ml=20,_m=new uc,K2=new An,ym=null,Mm=0,bm=0,Sm=!1,pl=(1+Math.sqrt(5))/2,pc=1/pl,Y2=[new ce(-pl,pc,0),new ce(pl,pc,0),new ce(-pc,0,pl),new ce(pc,0,pl),new ce(0,pl,-pc),new ce(0,pl,pc),new ce(-1,1,-1),new ce(1,1,-1),new ce(-1,1,1),new ce(1,1,1)],Gu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ym,Mm,bm),this._renderer.xr.enabled=Sm,e.scissorTest=!1,Df(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ol||e.mapping===ll?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ym=this._renderer.getRenderTarget(),Mm=this._renderer.getActiveCubeFace(),bm=this._renderer.getActiveMipmapLevel(),Sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ir,minFilter:ir,generateMipmaps:!1,type:rr,format:Yr,colorSpace:jo,depthBuffer:!1},r=$2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$2(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M5(s)),this._blurMaterial=b5(s,e,t)}return r}_compileMaterial(e){let t=new bn(this._lodPlanes[0],e);this._renderer.compile(t,_m)}_sceneToCubeUV(e,t,n,r){let o=new yr(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,_=u.toneMapping;u.getClearColor(K2),u.toneMapping=zs,u.autoClear=!1;let S=new go({name:"PMREM.Background",side:Li,depthWrite:!1,depthTest:!1}),w=new bn(new Ds,S),R=!1,x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,R=!0):(S.color.copy(K2),R=!0);for(let p=0;p<6;p++){let H=p%3;H===0?(o.up.set(0,l[p],0),o.lookAt(f[p],0,0)):H===1?(o.up.set(0,0,l[p]),o.lookAt(0,f[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,f[p]));let N=this._cubeSize;Df(r,H*N,p>2?N:0,N,N),u.setRenderTarget(r),R&&u.render(w,o),u.render(e,o)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=_,u.autoClear=v,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ol||e.mapping===ll;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J2());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new bn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Df(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_m)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Y2[(r-s-1)%Y2.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new bn(this._lodPlanes[r],f),_=f.uniforms,S=this._sizeLods[n]-1,w=isFinite(s)?Math.PI/(2*S):2*Math.PI/(2*ml-1),R=s/w,x=isFinite(s)?1+Math.floor(u*R):ml;x>ml&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ml}`);let p=[],H=0;for(let Z=0;Z<ml;++Z){let re=Z/R,z=Math.exp(-re*re/2);p.push(z),Z===0?H+=z:Z<x&&(H+=2*z)}for(let Z=0;Z<p.length;Z++)p[Z]=p[Z]/H;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=p,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:N}=this;_.dTheta.value=w,_.mipInt.value=N-n;let L=this._sizeLods[r],j=3*L*(r>N-mc?r-N+mc:0),q=4*(this._cubeSize-L);Df(t,j,q,3*L,2*L),l.setRenderTarget(t),l.render(v,_m)}};function M5(i){let e=[],t=[],n=[],r=i,s=i-mc+1+Z2.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-mc?l=Z2[a-i+mc-1]:a===0&&(l=0),n.push(l);let f=1/(o-2),u=-f,v=1+f,_=[u,u,v,u,v,v,u,u,v,v,u,v],S=6,w=6,R=3,x=2,p=1,H=new Float32Array(R*w*S),N=new Float32Array(x*w*S),L=new Float32Array(p*w*S);for(let q=0;q<S;q++){let Z=q%3*2/3-1,re=q>2?0:-1,z=[Z,re,0,Z+2/3,re,0,Z+2/3,re+1,0,Z,re,0,Z+2/3,re+1,0,Z,re+1,0];H.set(z,R*w*q),N.set(_,x*w*q);let D=[q,q,q,q,q,q];L.set(D,p*w*q)}let j=new Jn;j.setAttribute("position",new Jt(H,R)),j.setAttribute("uv",new Jt(N,x)),j.setAttribute("faceIndex",new Jt(L,p)),e.push(j),r>mc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $2(i,e,t){let n=new Ui(i,e,t);return n.texture.mapping=Fu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Df(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function b5(i,e,t){let n=new Float32Array(ml),r=new ce(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:ml,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function J2(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function Q2(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function S5(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,f=l===Yh||l===$h,u=l===ol||l===ll;if(f||u){let v=e.get(o),_=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new Gu(i)),v=f?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let S=o.image;return f&&S&&S.height>0||u&&S&&r(S)?(t===null&&(t=new Gu(i)),v=f?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let l=0,f=6;for(let u=0;u<f;u++)o[u]!==void 0&&l++;return l===f}function s(o){let l=o.target;l.removeEventListener("dispose",s);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function w5(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ul("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function E5(i,e,t,n){let r={},s=new WeakMap;function a(v){let _=v.target;_.index!==null&&e.remove(_.index);for(let w in _.attributes)e.remove(_.attributes[w]);_.removeEventListener("dispose",a),delete r[_.id];let S=s.get(_);S&&(e.remove(S),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(v,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function l(v){let _=v.attributes;for(let S in _)e.update(_[S],i.ARRAY_BUFFER)}function f(v){let _=[],S=v.index,w=v.attributes.position,R=0;if(S!==null){let H=S.array;R=S.version;for(let N=0,L=H.length;N<L;N+=3){let j=H[N+0],q=H[N+1],Z=H[N+2];_.push(j,q,q,Z,Z,j)}}else if(w!==void 0){let H=w.array;R=w.version;for(let N=0,L=H.length/3-1;N<L;N+=3){let j=N+0,q=N+1,Z=N+2;_.push(j,q,q,Z,Z,j)}}else return;let x=new(dm(_)?pu:du)(_,1);x.version=R;let p=s.get(v);p&&e.remove(p),s.set(v,x)}function u(v){let _=s.get(v);if(_){let S=v.index;S!==null&&_.version<S.version&&f(v)}else f(v);return s.get(v)}return{get:o,update:l,getWireframeAttribute:u}}function T5(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function l(_,S){i.drawElements(n,S,s,_*a),t.update(S,n,1)}function f(_,S,w){w!==0&&(i.drawElementsInstanced(n,S,s,_*a,w),t.update(S,n,w))}function u(_,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,S,0,s,_,0,w);let x=0;for(let p=0;p<w;p++)x+=S[p];t.update(x,n,1)}function v(_,S,w,R){if(w===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<_.length;p++)f(_[p]/a,S[p],R[p]);else{x.multiDrawElementsInstancedWEBGL(n,S,0,s,_,0,R,0,w);let p=0;for(let H=0;H<w;H++)p+=S[H]*R[H];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function A5(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R5(i,e,t){let n=new WeakMap,r=new Nn;function s(a,o,l){let f=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,_=n.get(o);if(_===void 0||_.count!==v){let z=function(){Z.dispose(),n.delete(o),o.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let S=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],H=o.morphAttributes.color||[],N=0;S===!0&&(N=1),w===!0&&(N=2),R===!0&&(N=3);let L=o.attributes.position.count*N,j=1;L>e.maxTextureSize&&(j=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let q=new Float32Array(L*j*4*v),Z=new fu(q,L,j,v);Z.type=Ms,Z.needsUpdate=!0;let re=N*4;for(let D=0;D<v;D++){let ee=x[D],Le=p[D],ve=H[D],Ae=L*j*4*D;for(let Y=0;Y<ee.count;Y++){let ye=Y*re;S===!0&&(r.fromBufferAttribute(ee,Y),q[Ae+ye+0]=r.x,q[Ae+ye+1]=r.y,q[Ae+ye+2]=r.z,q[Ae+ye+3]=0),w===!0&&(r.fromBufferAttribute(Le,Y),q[Ae+ye+4]=r.x,q[Ae+ye+5]=r.y,q[Ae+ye+6]=r.z,q[Ae+ye+7]=0),R===!0&&(r.fromBufferAttribute(ve,Y),q[Ae+ye+8]=r.x,q[Ae+ye+9]=r.y,q[Ae+ye+10]=r.z,q[Ae+ye+11]=ve.itemSize===4?r.w:1)}}_={count:v,texture:Z,size:new ot(L,j)},n.set(o,_),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let S=0;for(let R=0;R<f.length;R++)S+=f[R];let w=o.morphTargetsRelative?1:1-S;l.getUniforms().setValue(i,"morphTargetBaseInfluence",w),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function C5(i,e,t,n){let r=new WeakMap;function s(l){let f=n.render.frame,u=l.geometry,v=e.get(l,u);if(r.get(v)!==f&&(e.update(v),r.set(v,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let _=l.skeleton;r.get(_)!==f&&(_.update(),r.set(_,f))}return v}function a(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var vv=new Wi,j2=new Mu(1,1),xv=new fu,_v=new dh,yv=new gu,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),rv=new Float32Array(4);function vc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ev[r];if(s===void 0&&(s=new Float32Array(r),ev[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function qi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zf(i,e){let t=tv[e];t===void 0&&(t=new Int32Array(e),tv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qi(t,e))return;i.uniform2fv(this.addr,e),Xi(t,e)}}function I5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qi(t,e))return;i.uniform3fv(this.addr,e),Xi(t,e)}}function D5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qi(t,e))return;i.uniform4fv(this.addr,e),Xi(t,e)}}function F5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xi(t,e)}else{if(qi(t,n))return;rv.set(n),i.uniformMatrix2fv(this.addr,!1,rv),Xi(t,n)}}function U5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xi(t,e)}else{if(qi(t,n))return;iv.set(n),i.uniformMatrix3fv(this.addr,!1,iv),Xi(t,n)}}function z5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xi(t,e)}else{if(qi(t,n))return;nv.set(n),i.uniformMatrix4fv(this.addr,!1,nv),Xi(t,n)}}function N5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qi(t,e))return;i.uniform2iv(this.addr,e),Xi(t,e)}}function k5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qi(t,e))return;i.uniform3iv(this.addr,e),Xi(t,e)}}function O5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qi(t,e))return;i.uniform4iv(this.addr,e),Xi(t,e)}}function H5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qi(t,e))return;i.uniform2uiv(this.addr,e),Xi(t,e)}}function G5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qi(t,e))return;i.uniform3uiv(this.addr,e),Xi(t,e)}}function W5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qi(t,e))return;i.uniform4uiv(this.addr,e),Xi(t,e)}}function q5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(j2.compareFunction=hm,s=j2):s=vv,t.setTexture2D(e||s,r)}function X5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_v,r)}function Z5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||yv,r)}function K5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xv,r)}function Y5(i){switch(i){case 5126:return P5;case 35664:return L5;case 35665:return I5;case 35666:return D5;case 35674:return F5;case 35675:return U5;case 35676:return z5;case 5124:case 35670:return N5;case 35667:case 35671:return B5;case 35668:case 35672:return k5;case 35669:case 35673:return O5;case 5125:return H5;case 36294:return V5;case 36295:return G5;case 36296:return W5;case 35678:case 36198:case 36298:case 36306:case 35682:return q5;case 35679:case 36299:case 36307:return X5;case 35680:case 36300:case 36308:case 36293:return Z5;case 36289:case 36303:case 36311:case 36292:return K5}}function $5(i,e){i.uniform1fv(this.addr,e)}function J5(i,e){let t=vc(e,this.size,2);i.uniform2fv(this.addr,t)}function Q5(i,e){let t=vc(e,this.size,3);i.uniform3fv(this.addr,t)}function j5(i,e){let t=vc(e,this.size,4);i.uniform4fv(this.addr,t)}function eb(i,e){let t=vc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tb(i,e){let t=vc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nb(i,e){let t=vc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ib(i,e){i.uniform1iv(this.addr,e)}function rb(i,e){i.uniform2iv(this.addr,e)}function sb(i,e){i.uniform3iv(this.addr,e)}function ab(i,e){i.uniform4iv(this.addr,e)}function ob(i,e){i.uniform1uiv(this.addr,e)}function lb(i,e){i.uniform2uiv(this.addr,e)}function cb(i,e){i.uniform3uiv(this.addr,e)}function ub(i,e){i.uniform4uiv(this.addr,e)}function hb(i,e,t){let n=this.cache,r=e.length,s=zf(t,r);qi(n,s)||(i.uniform1iv(this.addr,s),Xi(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||vv,s[a])}function fb(i,e,t){let n=this.cache,r=e.length,s=zf(t,r);qi(n,s)||(i.uniform1iv(this.addr,s),Xi(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_v,s[a])}function db(i,e,t){let n=this.cache,r=e.length,s=zf(t,r);qi(n,s)||(i.uniform1iv(this.addr,s),Xi(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||yv,s[a])}function pb(i,e,t){let n=this.cache,r=e.length,s=zf(t,r);qi(n,s)||(i.uniform1iv(this.addr,s),Xi(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||xv,s[a])}function mb(i){switch(i){case 5126:return $5;case 35664:return J5;case 35665:return Q5;case 35666:return j5;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}var Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y5(t.type)}},Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mb(t.type)}},Am=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},wm=/(\w+)(\])?(\[|\.)?/g;function sv(i,e){i.seq.push(e),i.map[e.id]=e}function gb(i,e,t){let n=i.name,r=n.length;for(wm.lastIndex=0;;){let s=wm.exec(n),a=wm.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){sv(t,f===void 0?new Em(o,i,e):new Tm(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Am(o),sv(t,v)),t=v}}}var gc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);gb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function av(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vb=37297,xb=0;function _b(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ov=new Un;function yb(i){Zn._getMatrix(ov,Zn.workingColorSpace,i);let e=`mat3( ${ov.elements.map(t=>t.toFixed(4))} )`;switch(Zn.getTransfer(i)){case cu:return[e,"LinearTransferOETF"];case ii:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+_b(i.getShaderSource(e),a)}else return r}function Mb(i,e){let t=yb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bb(i,e){let t;switch(e){case Wh:t="Linear";break;case qh:t="Reinhard";break;case Xh:t="Cineon";break;case Zh:t="ACESFilmic";break;case Kh:t="AgX";break;case hc:t="Neutral";break;case E2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ff=new ce;function Sb(){Zn.getLuminanceCoefficients(Ff);let i=Ff.x.toFixed(4),e=Ff.y.toFixed(4),t=Ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hu).join(`
`)}function Eb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hu(i){return i!==""}function cv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rm(i){return i.replace(Ab,Cb)}var Rb=new Map;function Cb(i,e){let t=On[e];if(t===void 0){let n=Rb.get(e);if(n!==void 0)t=On[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rm(t)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(i){return i.replace(Pb,Lb)}function Lb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ib(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$p?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===a2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===js&&(e="SHADOWMAP_TYPE_VSM"),e}function Db(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ol:case ll:e="ENVMAP_TYPE_CUBE";break;case Fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ll&&(e="ENVMAP_MODE_REFRACTION"),e}function Ub(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jp:e="ENVMAP_BLENDING_MULTIPLY";break;case S2:e="ENVMAP_BLENDING_MIX";break;case w2:e="ENVMAP_BLENDING_ADD";break}return e}function zb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ib(t),f=Db(t),u=Fb(t),v=Ub(t),_=zb(t),S=wb(t),w=Eb(s),R=r.createProgram(),x,p,H=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Hu).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Hu).join(`
`),p.length>0&&(p+=`
`)):(x=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hu).join(`
`),p=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zs?"#define TONE_MAPPING":"",t.toneMapping!==zs?On.tonemapping_pars_fragment:"",t.toneMapping!==zs?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",On.colorspace_pars_fragment,Mb("linearToOutputTexel",t.outputColorSpace),Sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hu).join(`
`)),a=Rm(a),a=cv(a,t),a=uv(a,t),o=Rm(o),o=cv(o,t),o=uv(o,t),a=hv(a),o=hv(o),t.isRawShaderMaterial!==!0&&(H=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let N=H+x+a,L=H+p+o,j=av(r,r.VERTEX_SHADER,N),q=av(r,r.FRAGMENT_SHADER,L);r.attachShader(R,j),r.attachShader(R,q),t.index0AttributeName!==void 0?r.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(R,0,"position"),r.linkProgram(R);function Z(ee){if(i.debug.checkShaderErrors){let Le=r.getProgramInfoLog(R).trim(),ve=r.getShaderInfoLog(j).trim(),Ae=r.getShaderInfoLog(q).trim(),Y=!0,ye=!0;if(r.getProgramParameter(R,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,R,j,q);else{let Ge=lv(r,j,"vertex"),oe=lv(r,q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(R,r.VALIDATE_STATUS)+`

Material Name: `+ee.name+`
Material Type: `+ee.type+`

Program Info Log: `+Le+`
`+Ge+`
`+oe)}else Le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Le):(ve===""||Ae==="")&&(ye=!1);ye&&(ee.diagnostics={runnable:Y,programLog:Le,vertexShader:{log:ve,prefix:x},fragmentShader:{log:Ae,prefix:p}})}r.deleteShader(j),r.deleteShader(q),re=new gc(r,R),z=Tb(r,R)}let re;this.getUniforms=function(){return re===void 0&&Z(this),re};let z;this.getAttributes=function(){return z===void 0&&Z(this),z};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(R,vb)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=j,this.fragmentShader=q,this}var Bb=0,Cm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pm(e),t.set(e,n)),n}},Pm=class{constructor(e){this.id=Bb++,this.code=e,this.usedTimes=0}};function kb(i,e,t,n,r,s,a){let o=new rc,l=new Cm,f=new Set,u=[],v=r.logarithmicDepthBuffer,_=r.vertexTextures,S=r.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(z){return f.add(z),z===0?"uv":`uv${z}`}function x(z,D,ee,Le,ve){let Ae=Le.fog,Y=ve.geometry,ye=z.isMeshStandardMaterial?Le.environment:null,Ge=(z.isMeshStandardMaterial?t:e).get(z.envMap||ye),oe=Ge&&Ge.mapping===Fu?Ge.image.height:null,Ye=w[z.type];z.precision!==null&&(S=r.getMaxPrecision(z.precision),S!==z.precision&&console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",S,"instead."));let nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Re=nt!==void 0?nt.length:0,Gt=0;Y.morphAttributes.position!==void 0&&(Gt=1),Y.morphAttributes.normal!==void 0&&(Gt=2),Y.morphAttributes.color!==void 0&&(Gt=3);let qt,be,We,ht;if(Ye){let In=ta[Ye];qt=In.vertexShader,be=In.fragmentShader}else qt=z.vertexShader,be=z.fragmentShader,l.update(z),We=l.getVertexShaderID(z),ht=l.getFragmentShaderID(z);let Je=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),Zt=ve.isInstancedMesh===!0,en=ve.isBatchedMesh===!0,_n=!!z.map,Ie=!!z.matcap,tt=!!Ge,O=!!z.aoMap,pt=!!z.lightMap,Ve=!!z.bumpMap,Tt=!!z.normalMap,ct=!!z.displacementMap,tn=!!z.emissiveMap,Be=!!z.metalnessMap,F=!!z.roughnessMap,C=z.anisotropy>0,he=z.clearcoat>0,Ee=z.dispersion>0,He=z.iridescence>0,Oe=z.sheen>0,Et=z.transmission>0,xt=C&&!!z.anisotropyMap,ut=he&&!!z.clearcoatMap,xn=he&&!!z.clearcoatNormalMap,qe=he&&!!z.clearcoatRoughnessMap,Rt=He&&!!z.iridescenceMap,Bt=He&&!!z.iridescenceThicknessMap,un=Oe&&!!z.sheenColorMap,kt=Oe&&!!z.sheenRoughnessMap,kn=!!z.specularMap,cn=!!z.specularColorMap,Xn=!!z.specularIntensityMap,ne=Et&&!!z.transmissionMap,_t=Et&&!!z.thicknessMap,Ce=!!z.gradientMap,Xe=!!z.alphaMap,Ct=z.alphaTest>0,gt=!!z.alphaHash,Rn=!!z.extensions,lt=zs;z.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Kn={shaderID:Ye,shaderType:z.type,shaderName:z.name,vertexShader:qt,fragmentShader:be,defines:z.defines,customVertexShaderID:We,customFragmentShaderID:ht,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:S,batching:en,batchingColor:en&&ve._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&ve.instanceColor!==null,instancingMorph:Zt&&ve.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Je===null?i.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:jo,alphaToCoverage:!!z.alphaToCoverage,map:_n,matcap:Ie,envMap:tt,envMapMode:tt&&Ge.mapping,envMapCubeUVHeight:oe,aoMap:O,lightMap:pt,bumpMap:Ve,normalMap:Tt,displacementMap:_&&ct,emissiveMap:tn,normalMapObjectSpace:Tt&&z.normalMapType===P2,normalMapTangentSpace:Tt&&z.normalMapType===C2,metalnessMap:Be,roughnessMap:F,anisotropy:C,anisotropyMap:xt,clearcoat:he,clearcoatMap:ut,clearcoatNormalMap:xn,clearcoatRoughnessMap:qe,dispersion:Ee,iridescence:He,iridescenceMap:Rt,iridescenceThicknessMap:Bt,sheen:Oe,sheenColorMap:un,sheenRoughnessMap:kt,specularMap:kn,specularColorMap:cn,specularIntensityMap:Xn,transmission:Et,transmissionMap:ne,thicknessMap:_t,gradientMap:Ce,opaque:z.transparent===!1&&z.blending===$o&&z.alphaToCoverage===!1,alphaMap:Xe,alphaTest:Ct,alphaHash:gt,combine:z.combine,mapUv:_n&&R(z.map.channel),aoMapUv:O&&R(z.aoMap.channel),lightMapUv:pt&&R(z.lightMap.channel),bumpMapUv:Ve&&R(z.bumpMap.channel),normalMapUv:Tt&&R(z.normalMap.channel),displacementMapUv:ct&&R(z.displacementMap.channel),emissiveMapUv:tn&&R(z.emissiveMap.channel),metalnessMapUv:Be&&R(z.metalnessMap.channel),roughnessMapUv:F&&R(z.roughnessMap.channel),anisotropyMapUv:xt&&R(z.anisotropyMap.channel),clearcoatMapUv:ut&&R(z.clearcoatMap.channel),clearcoatNormalMapUv:xn&&R(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&R(z.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&R(z.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&R(z.iridescenceThicknessMap.channel),sheenColorMapUv:un&&R(z.sheenColorMap.channel),sheenRoughnessMapUv:kt&&R(z.sheenRoughnessMap.channel),specularMapUv:kn&&R(z.specularMap.channel),specularColorMapUv:cn&&R(z.specularColorMap.channel),specularIntensityMapUv:Xn&&R(z.specularIntensityMap.channel),transmissionMapUv:ne&&R(z.transmissionMap.channel),thicknessMapUv:_t&&R(z.thicknessMap.channel),alphaMapUv:Xe&&R(z.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Tt||C),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:ve.isPoints===!0&&!!Y.attributes.uv&&(_n||Xe),fog:!!Ae,useFog:z.fog===!0,fogExp2:!!Ae&&Ae.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Wt,skinning:ve.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Gt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:z.dithering,shadowMapEnabled:i.shadowMap.enabled&&ee.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:_n&&z.map.isVideoTexture===!0&&Zn.getTransfer(z.map.colorSpace)===ii,decodeVideoTextureEmissive:tn&&z.emissiveMap.isVideoTexture===!0&&Zn.getTransfer(z.emissiveMap.colorSpace)===ii,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===gi,flipSided:z.side===Li,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:Rn&&z.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rn&&z.extensions.multiDraw===!0||en)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return Kn.vertexUv1s=f.has(1),Kn.vertexUv2s=f.has(2),Kn.vertexUv3s=f.has(3),f.clear(),Kn}function p(z){let D=[];if(z.shaderID?D.push(z.shaderID):(D.push(z.customVertexShaderID),D.push(z.customFragmentShaderID)),z.defines!==void 0)for(let ee in z.defines)D.push(ee),D.push(z.defines[ee]);return z.isRawShaderMaterial===!1&&(H(D,z),N(D,z),D.push(i.outputColorSpace)),D.push(z.customProgramCacheKey),D.join()}function H(z,D){z.push(D.precision),z.push(D.outputColorSpace),z.push(D.envMapMode),z.push(D.envMapCubeUVHeight),z.push(D.mapUv),z.push(D.alphaMapUv),z.push(D.lightMapUv),z.push(D.aoMapUv),z.push(D.bumpMapUv),z.push(D.normalMapUv),z.push(D.displacementMapUv),z.push(D.emissiveMapUv),z.push(D.metalnessMapUv),z.push(D.roughnessMapUv),z.push(D.anisotropyMapUv),z.push(D.clearcoatMapUv),z.push(D.clearcoatNormalMapUv),z.push(D.clearcoatRoughnessMapUv),z.push(D.iridescenceMapUv),z.push(D.iridescenceThicknessMapUv),z.push(D.sheenColorMapUv),z.push(D.sheenRoughnessMapUv),z.push(D.specularMapUv),z.push(D.specularColorMapUv),z.push(D.specularIntensityMapUv),z.push(D.transmissionMapUv),z.push(D.thicknessMapUv),z.push(D.combine),z.push(D.fogExp2),z.push(D.sizeAttenuation),z.push(D.morphTargetsCount),z.push(D.morphAttributeCount),z.push(D.numDirLights),z.push(D.numPointLights),z.push(D.numSpotLights),z.push(D.numSpotLightMaps),z.push(D.numHemiLights),z.push(D.numRectAreaLights),z.push(D.numDirLightShadows),z.push(D.numPointLightShadows),z.push(D.numSpotLightShadows),z.push(D.numSpotLightShadowsWithMaps),z.push(D.numLightProbes),z.push(D.shadowMapType),z.push(D.toneMapping),z.push(D.numClippingPlanes),z.push(D.numClipIntersection),z.push(D.depthPacking)}function N(z,D){o.disableAll(),D.supportsVertexTextures&&o.enable(0),D.instancing&&o.enable(1),D.instancingColor&&o.enable(2),D.instancingMorph&&o.enable(3),D.matcap&&o.enable(4),D.envMap&&o.enable(5),D.normalMapObjectSpace&&o.enable(6),D.normalMapTangentSpace&&o.enable(7),D.clearcoat&&o.enable(8),D.iridescence&&o.enable(9),D.alphaTest&&o.enable(10),D.vertexColors&&o.enable(11),D.vertexAlphas&&o.enable(12),D.vertexUv1s&&o.enable(13),D.vertexUv2s&&o.enable(14),D.vertexUv3s&&o.enable(15),D.vertexTangents&&o.enable(16),D.anisotropy&&o.enable(17),D.alphaHash&&o.enable(18),D.batching&&o.enable(19),D.dispersion&&o.enable(20),D.batchingColor&&o.enable(21),z.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.reverseDepthBuffer&&o.enable(4),D.skinning&&o.enable(5),D.morphTargets&&o.enable(6),D.morphNormals&&o.enable(7),D.morphColors&&o.enable(8),D.premultipliedAlpha&&o.enable(9),D.shadowMapEnabled&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.decodeVideoTextureEmissive&&o.enable(20),D.alphaToCoverage&&o.enable(21),z.push(o.mask)}function L(z){let D=w[z.type],ee;if(D){let Le=ta[D];ee=Na.clone(Le.uniforms)}else ee=z.uniforms;return ee}function j(z,D){let ee;for(let Le=0,ve=u.length;Le<ve;Le++){let Ae=u[Le];if(Ae.cacheKey===D){ee=Ae,++ee.usedTimes;break}}return ee===void 0&&(ee=new Nb(i,D,z,s),u.push(ee)),ee}function q(z){if(--z.usedTimes===0){let D=u.indexOf(z);u[D]=u[u.length-1],u.pop(),z.destroy()}}function Z(z){l.remove(z)}function re(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:L,acquireProgram:j,releaseProgram:q,releaseShaderCache:Z,programs:u,dispose:re}}function Ob(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,_,S,w,R,x){let p=i[e];return p===void 0?(p={id:v.id,object:v,geometry:_,material:S,groupOrder:w,renderOrder:v.renderOrder,z:R,group:x},i[e]=p):(p.id=v.id,p.object=v,p.geometry=_,p.material=S,p.groupOrder=w,p.renderOrder=v.renderOrder,p.z=R,p.group=x),e++,p}function o(v,_,S,w,R,x){let p=a(v,_,S,w,R,x);S.transmission>0?n.push(p):S.transparent===!0?r.push(p):t.push(p)}function l(v,_,S,w,R,x){let p=a(v,_,S,w,R,x);S.transmission>0?n.unshift(p):S.transparent===!0?r.unshift(p):t.unshift(p)}function f(v,_){t.length>1&&t.sort(v||Hb),n.length>1&&n.sort(_||dv),r.length>1&&r.sort(_||dv)}function u(){for(let v=e,_=i.length;v<_;v++){let S=i[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:f}}function Vb(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new pv,i.set(n,[a])):r>=s.length?(a=new pv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ce,color:new An};break;case"SpotLight":t={position:new ce,direction:new ce,color:new An,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new An,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new An,groundColor:new An};break;case"RectAreaLight":t={color:new An,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return i[e.id]=t,t}}}function Wb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qb=0;function Xb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zb(i){let e=new Gb,t=Wb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new ce);let r=new ce,s=new oi,a=new oi;function o(f){let u=0,v=0,_=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let S=0,w=0,R=0,x=0,p=0,H=0,N=0,L=0,j=0,q=0,Z=0;f.sort(Xb);for(let z=0,D=f.length;z<D;z++){let ee=f[z],Le=ee.color,ve=ee.intensity,Ae=ee.distance,Y=ee.shadow&&ee.shadow.map?ee.shadow.map.texture:null;if(ee.isAmbientLight)u+=Le.r*ve,v+=Le.g*ve,_+=Le.b*ve;else if(ee.isLightProbe){for(let ye=0;ye<9;ye++)n.probe[ye].addScaledVector(ee.sh.coefficients[ye],ve);Z++}else if(ee.isDirectionalLight){let ye=e.get(ee);if(ye.color.copy(ee.color).multiplyScalar(ee.intensity),ee.castShadow){let Ge=ee.shadow,oe=t.get(ee);oe.shadowIntensity=Ge.intensity,oe.shadowBias=Ge.bias,oe.shadowNormalBias=Ge.normalBias,oe.shadowRadius=Ge.radius,oe.shadowMapSize=Ge.mapSize,n.directionalShadow[S]=oe,n.directionalShadowMap[S]=Y,n.directionalShadowMatrix[S]=ee.shadow.matrix,H++}n.directional[S]=ye,S++}else if(ee.isSpotLight){let ye=e.get(ee);ye.position.setFromMatrixPosition(ee.matrixWorld),ye.color.copy(Le).multiplyScalar(ve),ye.distance=Ae,ye.coneCos=Math.cos(ee.angle),ye.penumbraCos=Math.cos(ee.angle*(1-ee.penumbra)),ye.decay=ee.decay,n.spot[R]=ye;let Ge=ee.shadow;if(ee.map&&(n.spotLightMap[j]=ee.map,j++,Ge.updateMatrices(ee),ee.castShadow&&q++),n.spotLightMatrix[R]=Ge.matrix,ee.castShadow){let oe=t.get(ee);oe.shadowIntensity=Ge.intensity,oe.shadowBias=Ge.bias,oe.shadowNormalBias=Ge.normalBias,oe.shadowRadius=Ge.radius,oe.shadowMapSize=Ge.mapSize,n.spotShadow[R]=oe,n.spotShadowMap[R]=Y,L++}R++}else if(ee.isRectAreaLight){let ye=e.get(ee);ye.color.copy(Le).multiplyScalar(ve),ye.halfWidth.set(ee.width*.5,0,0),ye.halfHeight.set(0,ee.height*.5,0),n.rectArea[x]=ye,x++}else if(ee.isPointLight){let ye=e.get(ee);if(ye.color.copy(ee.color).multiplyScalar(ee.intensity),ye.distance=ee.distance,ye.decay=ee.decay,ee.castShadow){let Ge=ee.shadow,oe=t.get(ee);oe.shadowIntensity=Ge.intensity,oe.shadowBias=Ge.bias,oe.shadowNormalBias=Ge.normalBias,oe.shadowRadius=Ge.radius,oe.shadowMapSize=Ge.mapSize,oe.shadowCameraNear=Ge.camera.near,oe.shadowCameraFar=Ge.camera.far,n.pointShadow[w]=oe,n.pointShadowMap[w]=Y,n.pointShadowMatrix[w]=ee.shadow.matrix,N++}n.point[w]=ye,w++}else if(ee.isHemisphereLight){let ye=e.get(ee);ye.skyColor.copy(ee.color).multiplyScalar(ve),ye.groundColor.copy(ee.groundColor).multiplyScalar(ve),n.hemi[p]=ye,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=_;let re=n.hash;(re.directionalLength!==S||re.pointLength!==w||re.spotLength!==R||re.rectAreaLength!==x||re.hemiLength!==p||re.numDirectionalShadows!==H||re.numPointShadows!==N||re.numSpotShadows!==L||re.numSpotMaps!==j||re.numLightProbes!==Z)&&(n.directional.length=S,n.spot.length=R,n.rectArea.length=x,n.point.length=w,n.hemi.length=p,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=L,n.spotShadowMap.length=L,n.directionalShadowMatrix.length=H,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=L+j-q,n.spotLightMap.length=j,n.numSpotLightShadowsWithMaps=q,n.numLightProbes=Z,re.directionalLength=S,re.pointLength=w,re.spotLength=R,re.rectAreaLength=x,re.hemiLength=p,re.numDirectionalShadows=H,re.numPointShadows=N,re.numSpotShadows=L,re.numSpotMaps=j,re.numLightProbes=Z,n.version=qb++)}function l(f,u){let v=0,_=0,S=0,w=0,R=0,x=u.matrixWorldInverse;for(let p=0,H=f.length;p<H;p++){let N=f[p];if(N.isDirectionalLight){let L=n.directional[v];L.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(x),v++}else if(N.isSpotLight){let L=n.spot[S];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(x),S++}else if(N.isRectAreaLight){let L=n.rectArea[w];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(x),a.identity(),s.copy(N.matrixWorld),s.premultiply(x),a.extractRotation(s),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),w++}else if(N.isPointLight){let L=n.point[_];L.position.setFromMatrixPosition(N.matrixWorld),L.position.applyMatrix4(x),_++}else if(N.isHemisphereLight){let L=n.hemi[R];L.direction.setFromMatrixPosition(N.matrixWorld),L.direction.transformDirection(x),R++}}}return{setup:o,setupView:l,state:n}}function mv(i){let e=new Zb(i),t=[],n=[];function r(u){f.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Kb(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new mv(i),e.set(r,[o])):s>=a.length?(o=new mv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$b=`uniform sampler2D shadow_pass;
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
}`;function Jb(i,e,t){let n=new xu,r=new ot,s=new ot,a=new Nn,o=new Eh({depthPacking:R2}),l=new Th,f={},u=t.maxTextureSize,v={[os]:Li,[Li]:os,[gi]:gi},_=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Yb,fragmentShader:$b}),S=_.clone();S.defines.HORIZONTAL_PASS=1;let w=new Jn;w.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new bn(w,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$p;let p=this.type;this.render=function(q,Z,re){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||q.length===0)return;let z=i.getRenderTarget(),D=i.getActiveCubeFace(),ee=i.getActiveMipmapLevel(),Le=i.state;Le.setBlending(Fs),Le.buffers.color.setClear(1,1,1,1),Le.buffers.depth.setTest(!0),Le.setScissorTest(!1);let ve=p!==js&&this.type===js,Ae=p===js&&this.type!==js;for(let Y=0,ye=q.length;Y<ye;Y++){let Ge=q[Y],oe=Ge.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",Ge,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let Ye=oe.getFrameExtents();if(r.multiply(Ye),s.copy(oe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Ye.x),r.x=s.x*Ye.x,oe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Ye.y),r.y=s.y*Ye.y,oe.mapSize.y=s.y)),oe.map===null||ve===!0||Ae===!0){let Re=this.type!==js?{minFilter:Mr,magFilter:Mr}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Ui(r.x,r.y,Re),oe.map.texture.name=Ge.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let nt=oe.getViewportCount();for(let Re=0;Re<nt;Re++){let Gt=oe.getViewport(Re);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),Le.viewport(a),oe.updateMatrices(Ge,Re),n=oe.getFrustum(),L(Z,re,oe.camera,Ge,this.type)}oe.isPointLightShadow!==!0&&this.type===js&&H(oe,re),oe.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(z,D,ee)};function H(q,Z){let re=e.update(R);_.defines.VSM_SAMPLES!==q.blurSamples&&(_.defines.VSM_SAMPLES=q.blurSamples,S.defines.VSM_SAMPLES=q.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),q.mapPass===null&&(q.mapPass=new Ui(r.x,r.y)),_.uniforms.shadow_pass.value=q.map.texture,_.uniforms.resolution.value=q.mapSize,_.uniforms.radius.value=q.radius,i.setRenderTarget(q.mapPass),i.clear(),i.renderBufferDirect(Z,null,re,_,R,null),S.uniforms.shadow_pass.value=q.mapPass.texture,S.uniforms.resolution.value=q.mapSize,S.uniforms.radius.value=q.radius,i.setRenderTarget(q.map),i.clear(),i.renderBufferDirect(Z,null,re,S,R,null)}function N(q,Z,re,z){let D=null,ee=re.isPointLight===!0?q.customDistanceMaterial:q.customDepthMaterial;if(ee!==void 0)D=ee;else if(D=re.isPointLight===!0?l:o,i.localClippingEnabled&&Z.clipShadows===!0&&Array.isArray(Z.clippingPlanes)&&Z.clippingPlanes.length!==0||Z.displacementMap&&Z.displacementScale!==0||Z.alphaMap&&Z.alphaTest>0||Z.map&&Z.alphaTest>0){let Le=D.uuid,ve=Z.uuid,Ae=f[Le];Ae===void 0&&(Ae={},f[Le]=Ae);let Y=Ae[ve];Y===void 0&&(Y=D.clone(),Ae[ve]=Y,Z.addEventListener("dispose",j)),D=Y}if(D.visible=Z.visible,D.wireframe=Z.wireframe,z===js?D.side=Z.shadowSide!==null?Z.shadowSide:Z.side:D.side=Z.shadowSide!==null?Z.shadowSide:v[Z.side],D.alphaMap=Z.alphaMap,D.alphaTest=Z.alphaTest,D.map=Z.map,D.clipShadows=Z.clipShadows,D.clippingPlanes=Z.clippingPlanes,D.clipIntersection=Z.clipIntersection,D.displacementMap=Z.displacementMap,D.displacementScale=Z.displacementScale,D.displacementBias=Z.displacementBias,D.wireframeLinewidth=Z.wireframeLinewidth,D.linewidth=Z.linewidth,re.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Le=i.properties.get(D);Le.light=re}return D}function L(q,Z,re,z,D){if(q.visible===!1)return;if(q.layers.test(Z.layers)&&(q.isMesh||q.isLine||q.isPoints)&&(q.castShadow||q.receiveShadow&&D===js)&&(!q.frustumCulled||n.intersectsObject(q))){q.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,q.matrixWorld);let ve=e.update(q),Ae=q.material;if(Array.isArray(Ae)){let Y=ve.groups;for(let ye=0,Ge=Y.length;ye<Ge;ye++){let oe=Y[ye],Ye=Ae[oe.materialIndex];if(Ye&&Ye.visible){let nt=N(q,Ye,z,D);q.onBeforeShadow(i,q,Z,re,ve,nt,oe),i.renderBufferDirect(re,null,ve,nt,q,oe),q.onAfterShadow(i,q,Z,re,ve,nt,oe)}}}else if(Ae.visible){let Y=N(q,Ae,z,D);q.onBeforeShadow(i,q,Z,re,ve,Y,null),i.renderBufferDirect(re,null,ve,Y,q,null),q.onAfterShadow(i,q,Z,re,ve,Y,null)}}let Le=q.children;for(let ve=0,Ae=Le.length;ve<Ae;ve++)L(Le[ve],Z,re,z,D)}function j(q){q.target.removeEventListener("dispose",j);for(let re in f){let z=f[re],D=q.target.uuid;D in z&&(z[D].dispose(),delete z[D])}}}var Qb={[Nh]:Bh,[kh]:Vh,[Oh]:Gh,[Jo]:Hh,[Bh]:Nh,[Vh]:kh,[Gh]:Oh,[Hh]:Jo};function jb(i,e){function t(){let ne=!1,_t=new Nn,Ce=null,Xe=new Nn(0,0,0,0);return{setMask:function(Ct){Ce!==Ct&&!ne&&(i.colorMask(Ct,Ct,Ct,Ct),Ce=Ct)},setLocked:function(Ct){ne=Ct},setClear:function(Ct,gt,Rn,lt,Kn){Kn===!0&&(Ct*=lt,gt*=lt,Rn*=lt),_t.set(Ct,gt,Rn,lt),Xe.equals(_t)===!1&&(i.clearColor(Ct,gt,Rn,lt),Xe.copy(_t))},reset:function(){ne=!1,Ce=null,Xe.set(-1,0,0,0)}}}function n(){let ne=!1,_t=!1,Ce=null,Xe=null,Ct=null;return{setReversed:function(gt){if(_t!==gt){let Rn=e.get("EXT_clip_control");_t?Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.ZERO_TO_ONE_EXT):Rn.clipControlEXT(Rn.LOWER_LEFT_EXT,Rn.NEGATIVE_ONE_TO_ONE_EXT);let lt=Ct;Ct=null,this.setClear(lt)}_t=gt},getReversed:function(){return _t},setTest:function(gt){gt?Je(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(gt){Ce!==gt&&!ne&&(i.depthMask(gt),Ce=gt)},setFunc:function(gt){if(_t&&(gt=Qb[gt]),Xe!==gt){switch(gt){case Nh:i.depthFunc(i.NEVER);break;case Bh:i.depthFunc(i.ALWAYS);break;case kh:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case Oh:i.depthFunc(i.EQUAL);break;case Hh:i.depthFunc(i.GEQUAL);break;case Vh:i.depthFunc(i.GREATER);break;case Gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xe=gt}},setLocked:function(gt){ne=gt},setClear:function(gt){Ct!==gt&&(_t&&(gt=1-gt),i.clearDepth(gt),Ct=gt)},reset:function(){ne=!1,Ce=null,Xe=null,Ct=null,_t=!1}}}function r(){let ne=!1,_t=null,Ce=null,Xe=null,Ct=null,gt=null,Rn=null,lt=null,Kn=null;return{setTest:function(In){ne||(In?Je(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(In){_t!==In&&!ne&&(i.stencilMask(In),_t=In)},setFunc:function(In,Vn,lr){(Ce!==In||Xe!==Vn||Ct!==lr)&&(i.stencilFunc(In,Vn,lr),Ce=In,Xe=Vn,Ct=lr)},setOp:function(In,Vn,lr){(gt!==In||Rn!==Vn||lt!==lr)&&(i.stencilOp(In,Vn,lr),gt=In,Rn=Vn,lt=lr)},setLocked:function(In){ne=In},setClear:function(In){Kn!==In&&(i.clearStencil(In),Kn=In)},reset:function(){ne=!1,_t=null,Ce=null,Xe=null,Ct=null,gt=null,Rn=null,lt=null,Kn=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,f=new WeakMap,u={},v={},_=new WeakMap,S=[],w=null,R=!1,x=null,p=null,H=null,N=null,L=null,j=null,q=null,Z=new An(0,0,0),re=0,z=!1,D=null,ee=null,Le=null,ve=null,Ae=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Ge=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(Ge=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ye=Ge>=1):oe.indexOf("OpenGL ES")!==-1&&(Ge=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ye=Ge>=2);let Ye=null,nt={},Re=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),qt=new Nn().fromArray(Re),be=new Nn().fromArray(Gt);function We(ne,_t,Ce,Xe){let Ct=new Uint8Array(4),gt=i.createTexture();i.bindTexture(ne,gt),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rn=0;Rn<Ce;Rn++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Xe,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(_t+Rn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return gt}let ht={};ht[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Je(i.DEPTH_TEST),a.setFunc(Jo),Ve(!1),Tt(Yp),Je(i.CULL_FACE),O(Fs);function Je(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function Wt(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function Zt(ne,_t){return v[ne]!==_t?(i.bindFramebuffer(ne,_t),v[ne]=_t,ne===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=_t),ne===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function en(ne,_t){let Ce=S,Xe=!1;if(ne){Ce=_.get(_t),Ce===void 0&&(Ce=[],_.set(_t,Ce));let Ct=ne.textures;if(Ce.length!==Ct.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Rn=Ct.length;gt<Rn;gt++)Ce[gt]=i.COLOR_ATTACHMENT0+gt;Ce.length=Ct.length,Xe=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Xe=!0);Xe&&i.drawBuffers(Ce)}function _n(ne){return w!==ne?(i.useProgram(ne),w=ne,!0):!1}let Ie={[fo]:i.FUNC_ADD,[o2]:i.FUNC_SUBTRACT,[l2]:i.FUNC_REVERSE_SUBTRACT};Ie[c2]=i.MIN,Ie[u2]=i.MAX;let tt={[h2]:i.ZERO,[So]:i.ONE,[f2]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[x2]:i.SRC_ALPHA_SATURATE,[g2]:i.DST_COLOR,[p2]:i.DST_ALPHA,[d2]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[v2]:i.ONE_MINUS_DST_COLOR,[m2]:i.ONE_MINUS_DST_ALPHA,[_2]:i.CONSTANT_COLOR,[y2]:i.ONE_MINUS_CONSTANT_COLOR,[M2]:i.CONSTANT_ALPHA,[b2]:i.ONE_MINUS_CONSTANT_ALPHA};function O(ne,_t,Ce,Xe,Ct,gt,Rn,lt,Kn,In){if(ne===Fs){R===!0&&(Wt(i.BLEND),R=!1);return}if(R===!1&&(Je(i.BLEND),R=!0),ne!==bo){if(ne!==x||In!==z){if((p!==fo||L!==fo)&&(i.blendEquation(i.FUNC_ADD),p=fo,L=fo),In)switch(ne){case $o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Jp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}H=null,N=null,j=null,q=null,Z.set(0,0,0),re=0,x=ne,z=In}return}Ct=Ct||_t,gt=gt||Ce,Rn=Rn||Xe,(_t!==p||Ct!==L)&&(i.blendEquationSeparate(Ie[_t],Ie[Ct]),p=_t,L=Ct),(Ce!==H||Xe!==N||gt!==j||Rn!==q)&&(i.blendFuncSeparate(tt[Ce],tt[Xe],tt[gt],tt[Rn]),H=Ce,N=Xe,j=gt,q=Rn),(lt.equals(Z)===!1||Kn!==re)&&(i.blendColor(lt.r,lt.g,lt.b,Kn),Z.copy(lt),re=Kn),x=ne,z=!1}function pt(ne,_t){ne.side===gi?Wt(i.CULL_FACE):Je(i.CULL_FACE);let Ce=ne.side===Li;_t&&(Ce=!Ce),Ve(Ce),ne.blending===$o&&ne.transparent===!1?O(Fs):O(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),a.setFunc(ne.depthFunc),a.setTest(ne.depthTest),a.setMask(ne.depthWrite),s.setMask(ne.colorWrite);let Xe=ne.stencilWrite;o.setTest(Xe),Xe&&(o.setMask(ne.stencilWriteMask),o.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),o.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),tn(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?Je(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(ne){D!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),D=ne)}function Tt(ne){ne!==r2?(Je(i.CULL_FACE),ne!==ee&&(ne===Yp?i.cullFace(i.BACK):ne===s2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),ee=ne}function ct(ne){ne!==Le&&(ye&&i.lineWidth(ne),Le=ne)}function tn(ne,_t,Ce){ne?(Je(i.POLYGON_OFFSET_FILL),(ve!==_t||Ae!==Ce)&&(i.polygonOffset(_t,Ce),ve=_t,Ae=Ce)):Wt(i.POLYGON_OFFSET_FILL)}function Be(ne){ne?Je(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function F(ne){ne===void 0&&(ne=i.TEXTURE0+Y-1),Ye!==ne&&(i.activeTexture(ne),Ye=ne)}function C(ne,_t,Ce){Ce===void 0&&(Ye===null?Ce=i.TEXTURE0+Y-1:Ce=Ye);let Xe=nt[Ce];Xe===void 0&&(Xe={type:void 0,texture:void 0},nt[Ce]=Xe),(Xe.type!==ne||Xe.texture!==_t)&&(Ye!==Ce&&(i.activeTexture(Ce),Ye=Ce),i.bindTexture(ne,_t||ht[ne]),Xe.type=ne,Xe.texture=_t)}function he(){let ne=nt[Ye];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function Ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function He(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Oe(){try{i.texSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function xn(){try{i.texStorage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function qe(){try{i.texStorage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function un(ne){qt.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),qt.copy(ne))}function kt(ne){be.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),be.copy(ne))}function kn(ne,_t){let Ce=f.get(_t);Ce===void 0&&(Ce=new WeakMap,f.set(_t,Ce));let Xe=Ce.get(ne);Xe===void 0&&(Xe=i.getUniformBlockIndex(_t,ne.name),Ce.set(ne,Xe))}function cn(ne,_t){let Xe=f.get(_t).get(ne);l.get(_t)!==Xe&&(i.uniformBlockBinding(_t,Xe,ne.__bindingPointIndex),l.set(_t,Xe))}function Xn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Ye=null,nt={},v={},_=new WeakMap,S=[],w=null,R=!1,x=null,p=null,H=null,N=null,L=null,j=null,q=null,Z=new An(0,0,0),re=0,z=!1,D=null,ee=null,Le=null,ve=null,Ae=null,qt.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Je,disable:Wt,bindFramebuffer:Zt,drawBuffers:en,useProgram:_n,setBlending:O,setMaterial:pt,setFlipSided:Ve,setCullFace:Tt,setLineWidth:ct,setPolygonOffset:tn,setScissorTest:Be,activeTexture:F,bindTexture:C,unbindTexture:he,compressedTexImage2D:Ee,compressedTexImage3D:He,texImage2D:Rt,texImage3D:Bt,updateUBOMapping:kn,uniformBlockBinding:cn,texStorage2D:xn,texStorage3D:qe,texSubImage2D:Oe,texSubImage3D:Et,compressedTexSubImage2D:xt,compressedTexSubImage3D:ut,scissor:un,viewport:kt,reset:Xn}}function eS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ot,u=new WeakMap,v,_=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(F,C){return S?new OffscreenCanvas(F,C):ic("canvas")}function R(F,C,he){let Ee=1,He=Be(F);if((He.width>he||He.height>he)&&(Ee=he/Math.max(He.width,He.height)),Ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Oe=Math.floor(Ee*He.width),Et=Math.floor(Ee*He.height);v===void 0&&(v=w(Oe,Et));let xt=C?w(Oe,Et):v;return xt.width=Oe,xt.height=Et,xt.getContext("2d").drawImage(F,0,0,Oe,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+He.width+"x"+He.height+") to ("+Oe+"x"+Et+")."),xt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+He.width+"x"+He.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function H(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(F,C,he,Ee,He=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Oe=C;if(C===i.RED&&(he===i.FLOAT&&(Oe=i.R32F),he===i.HALF_FLOAT&&(Oe=i.R16F),he===i.UNSIGNED_BYTE&&(Oe=i.R8)),C===i.RED_INTEGER&&(he===i.UNSIGNED_BYTE&&(Oe=i.R8UI),he===i.UNSIGNED_SHORT&&(Oe=i.R16UI),he===i.UNSIGNED_INT&&(Oe=i.R32UI),he===i.BYTE&&(Oe=i.R8I),he===i.SHORT&&(Oe=i.R16I),he===i.INT&&(Oe=i.R32I)),C===i.RG&&(he===i.FLOAT&&(Oe=i.RG32F),he===i.HALF_FLOAT&&(Oe=i.RG16F),he===i.UNSIGNED_BYTE&&(Oe=i.RG8)),C===i.RG_INTEGER&&(he===i.UNSIGNED_BYTE&&(Oe=i.RG8UI),he===i.UNSIGNED_SHORT&&(Oe=i.RG16UI),he===i.UNSIGNED_INT&&(Oe=i.RG32UI),he===i.BYTE&&(Oe=i.RG8I),he===i.SHORT&&(Oe=i.RG16I),he===i.INT&&(Oe=i.RG32I)),C===i.RGB_INTEGER&&(he===i.UNSIGNED_BYTE&&(Oe=i.RGB8UI),he===i.UNSIGNED_SHORT&&(Oe=i.RGB16UI),he===i.UNSIGNED_INT&&(Oe=i.RGB32UI),he===i.BYTE&&(Oe=i.RGB8I),he===i.SHORT&&(Oe=i.RGB16I),he===i.INT&&(Oe=i.RGB32I)),C===i.RGBA_INTEGER&&(he===i.UNSIGNED_BYTE&&(Oe=i.RGBA8UI),he===i.UNSIGNED_SHORT&&(Oe=i.RGBA16UI),he===i.UNSIGNED_INT&&(Oe=i.RGBA32UI),he===i.BYTE&&(Oe=i.RGBA8I),he===i.SHORT&&(Oe=i.RGBA16I),he===i.INT&&(Oe=i.RGBA32I)),C===i.RGB&&he===i.UNSIGNED_INT_5_9_9_9_REV&&(Oe=i.RGB9_E5),C===i.RGBA){let Et=He?cu:Zn.getTransfer(Ee);he===i.FLOAT&&(Oe=i.RGBA32F),he===i.HALF_FLOAT&&(Oe=i.RGBA16F),he===i.UNSIGNED_BYTE&&(Oe=Et===ii?i.SRGB8_ALPHA8:i.RGBA8),he===i.UNSIGNED_SHORT_4_4_4_4&&(Oe=i.RGBA4),he===i.UNSIGNED_SHORT_5_5_5_1&&(Oe=i.RGB5_A1)}return(Oe===i.R16F||Oe===i.R32F||Oe===i.RG16F||Oe===i.RG32F||Oe===i.RGBA16F||Oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Oe}function L(F,C){let he;return F?C===null||C===wo||C===cl?he=i.DEPTH24_STENCIL8:C===Ms?he=i.DEPTH32F_STENCIL8:C===fc&&(he=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wo||C===cl?he=i.DEPTH_COMPONENT24:C===Ms?he=i.DEPTH_COMPONENT32F:C===fc&&(he=i.DEPTH_COMPONENT16),he}function j(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mr&&F.minFilter!==ir?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function q(F){let C=F.target;C.removeEventListener("dispose",q),re(C),C.isVideoTexture&&u.delete(C)}function Z(F){let C=F.target;C.removeEventListener("dispose",Z),D(C)}function re(F){let C=n.get(F);if(C.__webglInit===void 0)return;let he=F.source,Ee=_.get(he);if(Ee){let He=Ee[C.__cacheKey];He.usedTimes--,He.usedTimes===0&&z(F),Object.keys(Ee).length===0&&_.delete(he)}n.remove(F)}function z(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let he=F.source,Ee=_.get(he);delete Ee[C.__cacheKey],a.memory.textures--}function D(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(C.__webglFramebuffer[Ee]))for(let He=0;He<C.__webglFramebuffer[Ee].length;He++)i.deleteFramebuffer(C.__webglFramebuffer[Ee][He]);else i.deleteFramebuffer(C.__webglFramebuffer[Ee]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let Ee=0;Ee<C.__webglFramebuffer.length;Ee++)i.deleteFramebuffer(C.__webglFramebuffer[Ee]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Ee=0;Ee<C.__webglColorRenderbuffer.length;Ee++)C.__webglColorRenderbuffer[Ee]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Ee]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let he=F.textures;for(let Ee=0,He=he.length;Ee<He;Ee++){let Oe=n.get(he[Ee]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(he[Ee])}n.remove(F)}let ee=0;function Le(){ee=0}function ve(){let F=ee;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),ee+=1,F}function Ae(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function Y(F,C){let he=n.get(F);if(F.isVideoTexture&&ct(F),F.isRenderTargetTexture===!1&&F.version>0&&he.__version!==F.version){let Ee=F.image;if(Ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(he,F,C);return}}t.bindTexture(i.TEXTURE_2D,he.__webglTexture,i.TEXTURE0+C)}function ye(F,C){let he=n.get(F);if(F.version>0&&he.__version!==F.version){be(he,F,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,he.__webglTexture,i.TEXTURE0+C)}function Ge(F,C){let he=n.get(F);if(F.version>0&&he.__version!==F.version){be(he,F,C);return}t.bindTexture(i.TEXTURE_3D,he.__webglTexture,i.TEXTURE0+C)}function oe(F,C){let he=n.get(F);if(F.version>0&&he.__version!==F.version){We(he,F,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture,i.TEXTURE0+C)}let Ye={[nc]:i.REPEAT,[$s]:i.CLAMP_TO_EDGE,[lh]:i.MIRRORED_REPEAT},nt={[Mr]:i.NEAREST,[T2]:i.NEAREST_MIPMAP_NEAREST,[Uu]:i.NEAREST_MIPMAP_LINEAR,[ir]:i.LINEAR,[Jh]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},Re={[L2]:i.NEVER,[N2]:i.ALWAYS,[I2]:i.LESS,[hm]:i.LEQUAL,[D2]:i.EQUAL,[z2]:i.GEQUAL,[F2]:i.GREATER,[U2]:i.NOTEQUAL};function Gt(F,C){if(C.type===Ms&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ir||C.magFilter===Jh||C.magFilter===Uu||C.magFilter===ys||C.minFilter===ir||C.minFilter===Jh||C.minFilter===Uu||C.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ye[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ye[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ye[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,nt[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,nt[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Mr||C.minFilter!==Uu&&C.minFilter!==ys||C.type===Ms&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function qt(F,C){let he=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",q));let Ee=C.source,He=_.get(Ee);He===void 0&&(He={},_.set(Ee,He));let Oe=Ae(C);if(Oe!==F.__cacheKey){He[Oe]===void 0&&(He[Oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,he=!0),He[Oe].usedTimes++;let Et=He[F.__cacheKey];Et!==void 0&&(He[F.__cacheKey].usedTimes--,Et.usedTimes===0&&z(C)),F.__cacheKey=Oe,F.__webglTexture=He[Oe].texture}return he}function be(F,C,he){let Ee=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ee=i.TEXTURE_3D);let He=qt(F,C),Oe=C.source;t.bindTexture(Ee,F.__webglTexture,i.TEXTURE0+he);let Et=n.get(Oe);if(Oe.version!==Et.__version||He===!0){t.activeTexture(i.TEXTURE0+he);let xt=Zn.getPrimaries(Zn.workingColorSpace),ut=C.colorSpace===za?null:Zn.getPrimaries(C.colorSpace),xn=C.colorSpace===za||xt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xn);let qe=R(C.image,!1,r.maxTextureSize);qe=tn(C,qe);let Rt=s.convert(C.format,C.colorSpace),Bt=s.convert(C.type),un=N(C.internalFormat,Rt,Bt,C.colorSpace,C.isVideoTexture);Gt(Ee,C);let kt,kn=C.mipmaps,cn=C.isVideoTexture!==!0,Xn=Et.__version===void 0||He===!0,ne=Oe.dataReady,_t=j(C,qe);if(C.isDepthTexture)un=L(C.format===Qo,C.type),Xn&&(cn?t.texStorage2D(i.TEXTURE_2D,1,un,qe.width,qe.height):t.texImage2D(i.TEXTURE_2D,0,un,qe.width,qe.height,0,Rt,Bt,null));else if(C.isDataTexture)if(kn.length>0){cn&&Xn&&t.texStorage2D(i.TEXTURE_2D,_t,un,kn[0].width,kn[0].height);for(let Ce=0,Xe=kn.length;Ce<Xe;Ce++)kt=kn[Ce],cn?ne&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,kt.width,kt.height,Rt,Bt,kt.data):t.texImage2D(i.TEXTURE_2D,Ce,un,kt.width,kt.height,0,Rt,Bt,kt.data);C.generateMipmaps=!1}else cn?(Xn&&t.texStorage2D(i.TEXTURE_2D,_t,un,qe.width,qe.height),ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe.width,qe.height,Rt,Bt,qe.data)):t.texImage2D(i.TEXTURE_2D,0,un,qe.width,qe.height,0,Rt,Bt,qe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){cn&&Xn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_t,un,kn[0].width,kn[0].height,qe.depth);for(let Ce=0,Xe=kn.length;Ce<Xe;Ce++)if(kt=kn[Ce],C.format!==Yr)if(Rt!==null)if(cn){if(ne)if(C.layerUpdates.size>0){let Ct=xm(kt.width,kt.height,C.format,C.type);for(let gt of C.layerUpdates){let Rn=kt.data.subarray(gt*Ct/kt.data.BYTES_PER_ELEMENT,(gt+1)*Ct/kt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,gt,kt.width,kt.height,1,Rt,Rn)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,kt.width,kt.height,qe.depth,Rt,kt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,un,kt.width,kt.height,qe.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else cn?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,kt.width,kt.height,qe.depth,Rt,Bt,kt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,un,kt.width,kt.height,qe.depth,0,Rt,Bt,kt.data)}else{cn&&Xn&&t.texStorage2D(i.TEXTURE_2D,_t,un,kn[0].width,kn[0].height);for(let Ce=0,Xe=kn.length;Ce<Xe;Ce++)kt=kn[Ce],C.format!==Yr?Rt!==null?cn?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,kt.width,kt.height,Rt,kt.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,un,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):cn?ne&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,kt.width,kt.height,Rt,Bt,kt.data):t.texImage2D(i.TEXTURE_2D,Ce,un,kt.width,kt.height,0,Rt,Bt,kt.data)}else if(C.isDataArrayTexture)if(cn){if(Xn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_t,un,qe.width,qe.height,qe.depth),ne)if(C.layerUpdates.size>0){let Ce=xm(qe.width,qe.height,C.format,C.type);for(let Xe of C.layerUpdates){let Ct=qe.data.subarray(Xe*Ce/qe.data.BYTES_PER_ELEMENT,(Xe+1)*Ce/qe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,qe.width,qe.height,1,Rt,Bt,Ct)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,qe.width,qe.height,qe.depth,Rt,Bt,qe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,un,qe.width,qe.height,qe.depth,0,Rt,Bt,qe.data);else if(C.isData3DTexture)cn?(Xn&&t.texStorage3D(i.TEXTURE_3D,_t,un,qe.width,qe.height,qe.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,qe.width,qe.height,qe.depth,Rt,Bt,qe.data)):t.texImage3D(i.TEXTURE_3D,0,un,qe.width,qe.height,qe.depth,0,Rt,Bt,qe.data);else if(C.isFramebufferTexture){if(Xn)if(cn)t.texStorage2D(i.TEXTURE_2D,_t,un,qe.width,qe.height);else{let Ce=qe.width,Xe=qe.height;for(let Ct=0;Ct<_t;Ct++)t.texImage2D(i.TEXTURE_2D,Ct,un,Ce,Xe,0,Rt,Bt,null),Ce>>=1,Xe>>=1}}else if(kn.length>0){if(cn&&Xn){let Ce=Be(kn[0]);t.texStorage2D(i.TEXTURE_2D,_t,un,Ce.width,Ce.height)}for(let Ce=0,Xe=kn.length;Ce<Xe;Ce++)kt=kn[Ce],cn?ne&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Rt,Bt,kt):t.texImage2D(i.TEXTURE_2D,Ce,un,Rt,Bt,kt);C.generateMipmaps=!1}else if(cn){if(Xn){let Ce=Be(qe);t.texStorage2D(i.TEXTURE_2D,_t,un,Ce.width,Ce.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Bt,qe)}else t.texImage2D(i.TEXTURE_2D,0,un,Rt,Bt,qe);x(C)&&p(Ee),Et.__version=Oe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function We(F,C,he){if(C.image.length!==6)return;let Ee=qt(F,C),He=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+he);let Oe=n.get(He);if(He.version!==Oe.__version||Ee===!0){t.activeTexture(i.TEXTURE0+he);let Et=Zn.getPrimaries(Zn.workingColorSpace),xt=C.colorSpace===za?null:Zn.getPrimaries(C.colorSpace),ut=C.colorSpace===za||Et===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let xn=C.isCompressedTexture||C.image[0].isCompressedTexture,qe=C.image[0]&&C.image[0].isDataTexture,Rt=[];for(let Xe=0;Xe<6;Xe++)!xn&&!qe?Rt[Xe]=R(C.image[Xe],!0,r.maxCubemapSize):Rt[Xe]=qe?C.image[Xe].image:C.image[Xe],Rt[Xe]=tn(C,Rt[Xe]);let Bt=Rt[0],un=s.convert(C.format,C.colorSpace),kt=s.convert(C.type),kn=N(C.internalFormat,un,kt,C.colorSpace),cn=C.isVideoTexture!==!0,Xn=Oe.__version===void 0||Ee===!0,ne=He.dataReady,_t=j(C,Bt);Gt(i.TEXTURE_CUBE_MAP,C);let Ce;if(xn){cn&&Xn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,kn,Bt.width,Bt.height);for(let Xe=0;Xe<6;Xe++){Ce=Rt[Xe].mipmaps;for(let Ct=0;Ct<Ce.length;Ct++){let gt=Ce[Ct];C.format!==Yr?un!==null?cn?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,0,0,gt.width,gt.height,un,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,kn,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):cn?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,0,0,gt.width,gt.height,un,kt,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,kn,gt.width,gt.height,0,un,kt,gt.data)}}}else{if(Ce=C.mipmaps,cn&&Xn){Ce.length>0&&_t++;let Xe=Be(Rt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,kn,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(qe){cn?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Rt[Xe].width,Rt[Xe].height,un,kt,Rt[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,kn,Rt[Xe].width,Rt[Xe].height,0,un,kt,Rt[Xe].data);for(let Ct=0;Ct<Ce.length;Ct++){let Rn=Ce[Ct].image[Xe].image;cn?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,0,0,Rn.width,Rn.height,un,kt,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,kn,Rn.width,Rn.height,0,un,kt,Rn.data)}}else{cn?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,un,kt,Rt[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,kn,un,kt,Rt[Xe]);for(let Ct=0;Ct<Ce.length;Ct++){let gt=Ce[Ct];cn?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,0,0,un,kt,gt.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,kn,un,kt,gt.image[Xe])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),Oe.__version=He.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ht(F,C,he,Ee,He,Oe){let Et=s.convert(he.format,he.colorSpace),xt=s.convert(he.type),ut=N(he.internalFormat,Et,xt,he.colorSpace),xn=n.get(C),qe=n.get(he);if(qe.__renderTarget=C,!xn.__hasExternalTextures){let Rt=Math.max(1,C.width>>Oe),Bt=Math.max(1,C.height>>Oe);He===i.TEXTURE_3D||He===i.TEXTURE_2D_ARRAY?t.texImage3D(He,Oe,ut,Rt,Bt,C.depth,0,Et,xt,null):t.texImage2D(He,Oe,ut,Rt,Bt,0,Et,xt,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,He,qe.__webglTexture,0,Ve(C)):(He===i.TEXTURE_2D||He>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&He<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,He,qe.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(F,C,he){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let Ee=C.depthTexture,He=Ee&&Ee.isDepthTexture?Ee.type:null,Oe=L(C.stencilBuffer,He),Et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Ve(C);Tt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Oe,C.width,C.height):he?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Oe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,F)}else{let Ee=C.textures;for(let He=0;He<Ee.length;He++){let Oe=Ee[He],Et=s.convert(Oe.format,Oe.colorSpace),xt=s.convert(Oe.type),ut=N(Oe.internalFormat,Et,xt,Oe.colorSpace),xn=Ve(C);he&&Tt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xn,ut,C.width,C.height):Tt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xn,ut,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ut,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Ee=n.get(C.depthTexture);Ee.__renderTarget=C,(!Ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Y(C.depthTexture,0);let He=Ee.__webglTexture,Oe=Ve(C);if(C.depthTexture.format===Yo)Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,He,0);else if(C.depthTexture.format===Qo)Tt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,He,0);else throw new Error("Unknown depthTexture format")}function Zt(F){let C=n.get(F),he=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let Ee=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ee){let He=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ee.removeEventListener("dispose",He)};Ee.addEventListener("dispose",He),C.__depthDisposeCallback=He}C.__boundDepthTexture=Ee}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");Wt(C.__webglFramebuffer,F)}else if(he){C.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Ee]),C.__webglDepthbuffer[Ee]===void 0)C.__webglDepthbuffer[Ee]=i.createRenderbuffer(),Je(C.__webglDepthbuffer[Ee],F,!1);else{let He=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=C.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,Oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Je(C.__webglDepthbuffer,F,!1);else{let Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,He)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(F,C,he){let Ee=n.get(F);C!==void 0&&ht(Ee.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),he!==void 0&&Zt(F)}function _n(F){let C=F.texture,he=n.get(F),Ee=n.get(C);F.addEventListener("dispose",Z);let He=F.textures,Oe=F.isWebGLCubeRenderTarget===!0,Et=He.length>1;if(Et||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=C.version,a.memory.textures++),Oe){he.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0){he.__webglFramebuffer[xt]=[];for(let ut=0;ut<C.mipmaps.length;ut++)he.__webglFramebuffer[xt][ut]=i.createFramebuffer()}else he.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){he.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)he.__webglFramebuffer[xt]=i.createFramebuffer()}else he.__webglFramebuffer=i.createFramebuffer();if(Et)for(let xt=0,ut=He.length;xt<ut;xt++){let xn=n.get(He[xt]);xn.__webglTexture===void 0&&(xn.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Tt(F)===!1){he.__webglMultisampledFramebuffer=i.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let xt=0;xt<He.length;xt++){let ut=He[xt];he.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,he.__webglColorRenderbuffer[xt]);let xn=s.convert(ut.format,ut.colorSpace),qe=s.convert(ut.type),Rt=N(ut.internalFormat,xn,qe,ut.colorSpace,F.isXRRenderTarget===!0),Bt=Ve(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Rt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,he.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(he.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(he.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)ht(he.__webglFramebuffer[xt][ut],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ut);else ht(he.__webglFramebuffer[xt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);x(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Et){for(let xt=0,ut=He.length;xt<ut;xt++){let xn=He[xt],qe=n.get(xn);t.bindTexture(i.TEXTURE_2D,qe.__webglTexture),Gt(i.TEXTURE_2D,xn),ht(he.__webglFramebuffer,F,xn,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),x(xn)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xt,Ee.__webglTexture),Gt(xt,C),C.mipmaps&&C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)ht(he.__webglFramebuffer[ut],F,C,i.COLOR_ATTACHMENT0,xt,ut);else ht(he.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,xt,0);x(C)&&p(xt),t.unbindTexture()}F.depthBuffer&&Zt(F)}function Ie(F){let C=F.textures;for(let he=0,Ee=C.length;he<Ee;he++){let He=C[he];if(x(He)){let Oe=H(F),Et=n.get(He).__webglTexture;t.bindTexture(Oe,Et),p(Oe),t.unbindTexture()}}}let tt=[],O=[];function pt(F){if(F.samples>0){if(Tt(F)===!1){let C=F.textures,he=F.width,Ee=F.height,He=i.COLOR_BUFFER_BIT,Oe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(F),xt=C.length>1;if(xt)for(let ut=0;ut<C.length;ut++)t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let ut=0;ut<C.length;ut++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(He|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(He|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[ut]);let xn=n.get(C[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xn,0)}i.blitFramebuffer(0,0,he,Ee,0,0,he,Ee,He,i.NEAREST),l===!0&&(tt.length=0,O.length=0,tt.push(i.COLOR_ATTACHMENT0+ut),F.depthBuffer&&F.resolveDepthBuffer===!1&&(tt.push(Oe),O.push(Oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let ut=0;ut<C.length;ut++){t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Et.__webglColorRenderbuffer[ut]);let xn=n.get(C[ut]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,xn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ve(F){return Math.min(r.maxSamples,F.samples)}function Tt(F){let C=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ct(F){let C=a.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function tn(F,C){let he=F.colorSpace,Ee=F.format,He=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||he!==jo&&he!==za&&(Zn.getTransfer(he)===ii?(Ee!==Yr||He!==ea)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),C}function Be(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=ve,this.resetTextureUnits=Le,this.setTexture2D=Y,this.setTexture2DArray=ye,this.setTexture3D=Ge,this.setTextureCube=oe,this.rebindTextures=en,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Tt}function tS(i,e){function t(n,r=za){let s,a=Zn.getTransfer(r);if(n===ea)return i.UNSIGNED_BYTE;if(n===jh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ef)return i.UNSIGNED_SHORT_5_5_5_1;if(n===im)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tm)return i.BYTE;if(n===nm)return i.SHORT;if(n===fc)return i.UNSIGNED_SHORT;if(n===Qh)return i.INT;if(n===wo)return i.UNSIGNED_INT;if(n===Ms)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===rm)return i.ALPHA;if(n===sm)return i.RGB;if(n===Yr)return i.RGBA;if(n===am)return i.LUMINANCE;if(n===om)return i.LUMINANCE_ALPHA;if(n===Yo)return i.DEPTH_COMPONENT;if(n===Qo)return i.DEPTH_STENCIL;if(n===lm)return i.RED;if(n===tf)return i.RED_INTEGER;if(n===cm)return i.RG;if(n===nf)return i.RG_INTEGER;if(n===rf)return i.RGBA_INTEGER;if(n===zu||n===Nu||n===Bu||n===ku)if(a===ii)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ku)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ku)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sf||n===af||n===of||n===lf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===af)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===of)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cf||n===uf||n===hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cf||n===uf)return a===ii?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ff||n===df||n===pf||n===mf||n===gf||n===vf||n===xf||n===_f||n===yf||n===Mf||n===bf||n===Sf||n===wf||n===Ef)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ff)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===df)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_f)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wf)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ef)return a===ii?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ou||n===Tf||n===Af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ou)return a===ii?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===um||n===Rf||n===Cf||n===Pf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ou)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nS={type:"move"},Vu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let R of e.hand.values()){let x=t.getJointPose(R,n),p=this._getHandJoint(f,R);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],_=u.position.distanceTo(v.position),S=.02,w=.005;f.inputState.pinching&&_>S+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=S-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rS=`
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

}`,Lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Wi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:iS,fragmentShader:rS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Im=class extends Da{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,u=null,v=null,_=null,S=null,w=null,R=new Lm,x=t.getContextAttributes(),p=null,H=null,N=[],L=[],j=new ot,q=null,Z=new yr;Z.viewport=new Nn;let re=new yr;re.viewport=new Nn;let z=[Z,re],D=new zh,ee=null,Le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(be){let We=N[be];return We===void 0&&(We=new Vu,N[be]=We),We.getTargetRaySpace()},this.getControllerGrip=function(be){let We=N[be];return We===void 0&&(We=new Vu,N[be]=We),We.getGripSpace()},this.getHand=function(be){let We=N[be];return We===void 0&&(We=new Vu,N[be]=We),We.getHandSpace()};function ve(be){let We=L.indexOf(be.inputSource);if(We===-1)return;let ht=N[We];ht!==void 0&&(ht.update(be.inputSource,be.frame,f||a),ht.dispatchEvent({type:be.type,data:be.inputSource}))}function Ae(){r.removeEventListener("select",ve),r.removeEventListener("selectstart",ve),r.removeEventListener("selectend",ve),r.removeEventListener("squeeze",ve),r.removeEventListener("squeezestart",ve),r.removeEventListener("squeezeend",ve),r.removeEventListener("end",Ae),r.removeEventListener("inputsourceschange",Y);for(let be=0;be<N.length;be++){let We=L[be];We!==null&&(L[be]=null,N[be].disconnect(We))}ee=null,Le=null,R.reset(),e.setRenderTarget(p),S=null,_=null,v=null,r=null,H=null,qt.stop(),n.isPresenting=!1,e.setPixelRatio(q),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(be){s=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(be){o=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(be){f=be},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(be){if(r=be,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",ve),r.addEventListener("selectstart",ve),r.addEventListener("selectend",ve),r.addEventListener("squeeze",ve),r.addEventListener("squeezestart",ve),r.addEventListener("squeezeend",ve),r.addEventListener("end",Ae),r.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(j),r.renderState.layers===void 0){let We={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};S=new XRWebGLLayer(r,t,We),r.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),H=new Ui(S.framebufferWidth,S.framebufferHeight,{format:Yr,type:ea,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let We=null,ht=null,Je=null;x.depth&&(Je=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=x.stencil?Qo:Yo,ht=x.stencil?cl:wo);let Wt={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:s};v=new XRWebGLBinding(r,t),_=v.createProjectionLayer(Wt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),H=new Ui(_.textureWidth,_.textureHeight,{format:Yr,type:ea,depthTexture:new Mu(_.textureWidth,_.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}H.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),qt.setContext(r),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function Y(be){for(let We=0;We<be.removed.length;We++){let ht=be.removed[We],Je=L.indexOf(ht);Je>=0&&(L[Je]=null,N[Je].disconnect(ht))}for(let We=0;We<be.added.length;We++){let ht=be.added[We],Je=L.indexOf(ht);if(Je===-1){for(let Zt=0;Zt<N.length;Zt++)if(Zt>=L.length){L.push(ht),Je=Zt;break}else if(L[Zt]===null){L[Zt]=ht,Je=Zt;break}if(Je===-1)break}let Wt=N[Je];Wt&&Wt.connect(ht)}}let ye=new ce,Ge=new ce;function oe(be,We,ht){ye.setFromMatrixPosition(We.matrixWorld),Ge.setFromMatrixPosition(ht.matrixWorld);let Je=ye.distanceTo(Ge),Wt=We.projectionMatrix.elements,Zt=ht.projectionMatrix.elements,en=Wt[14]/(Wt[10]-1),_n=Wt[14]/(Wt[10]+1),Ie=(Wt[9]+1)/Wt[5],tt=(Wt[9]-1)/Wt[5],O=(Wt[8]-1)/Wt[0],pt=(Zt[8]+1)/Zt[0],Ve=en*O,Tt=en*pt,ct=Je/(-O+pt),tn=ct*-O;if(We.matrixWorld.decompose(be.position,be.quaternion,be.scale),be.translateX(tn),be.translateZ(ct),be.matrixWorld.compose(be.position,be.quaternion,be.scale),be.matrixWorldInverse.copy(be.matrixWorld).invert(),Wt[10]===-1)be.projectionMatrix.copy(We.projectionMatrix),be.projectionMatrixInverse.copy(We.projectionMatrixInverse);else{let Be=en+ct,F=_n+ct,C=Ve-tn,he=Tt+(Je-tn),Ee=Ie*_n/F*Be,He=tt*_n/F*Be;be.projectionMatrix.makePerspective(C,he,Ee,He,Be,F),be.projectionMatrixInverse.copy(be.projectionMatrix).invert()}}function Ye(be,We){We===null?be.matrixWorld.copy(be.matrix):be.matrixWorld.multiplyMatrices(We.matrixWorld,be.matrix),be.matrixWorldInverse.copy(be.matrixWorld).invert()}this.updateCamera=function(be){if(r===null)return;let We=be.near,ht=be.far;R.texture!==null&&(R.depthNear>0&&(We=R.depthNear),R.depthFar>0&&(ht=R.depthFar)),D.near=re.near=Z.near=We,D.far=re.far=Z.far=ht,(ee!==D.near||Le!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),ee=D.near,Le=D.far),Z.layers.mask=be.layers.mask|2,re.layers.mask=be.layers.mask|4,D.layers.mask=Z.layers.mask|re.layers.mask;let Je=be.parent,Wt=D.cameras;Ye(D,Je);for(let Zt=0;Zt<Wt.length;Zt++)Ye(Wt[Zt],Je);Wt.length===2?oe(D,Z,re):D.projectionMatrix.copy(Z.projectionMatrix),nt(be,D,Je)};function nt(be,We,ht){ht===null?be.matrix.copy(We.matrixWorld):(be.matrix.copy(ht.matrixWorld),be.matrix.invert(),be.matrix.multiply(We.matrixWorld)),be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(We.projectionMatrix),be.projectionMatrixInverse.copy(We.projectionMatrixInverse),be.isPerspectiveCamera&&(be.fov=uh*2*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(_===null&&S===null))return l},this.setFoveation=function(be){l=be,_!==null&&(_.fixedFoveation=be),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=be)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(D)};let Re=null;function Gt(be,We){if(u=We.getViewerPose(f||a),w=We,u!==null){let ht=u.views;S!==null&&(e.setRenderTargetFramebuffer(H,S.framebuffer),e.setRenderTarget(H));let Je=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,Je=!0);for(let Zt=0;Zt<ht.length;Zt++){let en=ht[Zt],_n=null;if(S!==null)_n=S.getViewport(en);else{let tt=v.getViewSubImage(_,en);_n=tt.viewport,Zt===0&&(e.setRenderTargetTextures(H,tt.colorTexture,_.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(H))}let Ie=z[Zt];Ie===void 0&&(Ie=new yr,Ie.layers.enable(Zt),Ie.viewport=new Nn,z[Zt]=Ie),Ie.matrix.fromArray(en.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(en.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(_n.x,_n.y,_n.width,_n.height),Zt===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Je===!0&&D.cameras.push(Ie)}let Wt=r.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){let Zt=v.getDepthInformation(ht[0]);Zt&&Zt.isValid&&Zt.texture&&R.init(e,Zt,r.renderState)}}for(let ht=0;ht<N.length;ht++){let Je=L[ht],Wt=N[ht];Je!==null&&Wt!==void 0&&Wt.update(Je,We,f||a)}Re&&Re(be,We),We.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:We}),w=null}let qt=new gv;qt.setAnimationLoop(Gt),this.setAnimationLoop=function(be){Re=be},this.dispose=function(){}}},dl=new xs,sS=new oi;function aS(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,pm(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,H,N,L){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),v(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p)):p.isMeshStandardMaterial?(s(x,p),_(x,p),p.isMeshPhysicalMaterial&&S(x,p,L)):p.isMeshMatcapMaterial?(s(x,p),w(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),R(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,H,N):p.isSpriteMaterial?f(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Li&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Li&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let H=e.get(p),N=H.envMap,L=H.envMapRotation;N&&(x.envMap.value=N,dl.copy(L),dl.x*=-1,dl.y*=-1,dl.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(dl.y*=-1,dl.z*=-1),x.envMapRotation.value.setFromMatrix4(sS.makeRotationFromEuler(dl)),x.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,H,N){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*H,x.scale.value=N*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function v(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function _(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function S(x,p,H){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Li&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=H.texture,x.transmissionSamplerSize.value.set(H.width,H.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,p){p.matcap&&(x.matcap.value=p.matcap)}function R(x,p){let H=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(H.matrixWorld),x.nearDistance.value=H.shadow.camera.near,x.farDistance.value=H.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function oS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(H,N){let L=N.program;n.uniformBlockBinding(H,L)}function f(H,N){let L=r[H.id];L===void 0&&(w(H),L=u(H),r[H.id]=L,H.addEventListener("dispose",x));let j=N.program;n.updateUBOMapping(H,j);let q=e.render.frame;s[H.id]!==q&&(_(H),s[H.id]=q)}function u(H){let N=v();H.__bindingPointIndex=N;let L=i.createBuffer(),j=H.__size,q=H.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,j,q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,N,L),L}function v(){for(let H=0;H<o;H++)if(a.indexOf(H)===-1)return a.push(H),H;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(H){let N=r[H.id],L=H.uniforms,j=H.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let q=0,Z=L.length;q<Z;q++){let re=Array.isArray(L[q])?L[q]:[L[q]];for(let z=0,D=re.length;z<D;z++){let ee=re[z];if(S(ee,q,z,j)===!0){let Le=ee.__offset,ve=Array.isArray(ee.value)?ee.value:[ee.value],Ae=0;for(let Y=0;Y<ve.length;Y++){let ye=ve[Y],Ge=R(ye);typeof ye=="number"||typeof ye=="boolean"?(ee.__data[0]=ye,i.bufferSubData(i.UNIFORM_BUFFER,Le+Ae,ee.__data)):ye.isMatrix3?(ee.__data[0]=ye.elements[0],ee.__data[1]=ye.elements[1],ee.__data[2]=ye.elements[2],ee.__data[3]=0,ee.__data[4]=ye.elements[3],ee.__data[5]=ye.elements[4],ee.__data[6]=ye.elements[5],ee.__data[7]=0,ee.__data[8]=ye.elements[6],ee.__data[9]=ye.elements[7],ee.__data[10]=ye.elements[8],ee.__data[11]=0):(ye.toArray(ee.__data,Ae),Ae+=Ge.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Le,ee.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function S(H,N,L,j){let q=H.value,Z=N+"_"+L;if(j[Z]===void 0)return typeof q=="number"||typeof q=="boolean"?j[Z]=q:j[Z]=q.clone(),!0;{let re=j[Z];if(typeof q=="number"||typeof q=="boolean"){if(re!==q)return j[Z]=q,!0}else if(re.equals(q)===!1)return re.copy(q),!0}return!1}function w(H){let N=H.uniforms,L=0,j=16;for(let Z=0,re=N.length;Z<re;Z++){let z=Array.isArray(N[Z])?N[Z]:[N[Z]];for(let D=0,ee=z.length;D<ee;D++){let Le=z[D],ve=Array.isArray(Le.value)?Le.value:[Le.value];for(let Ae=0,Y=ve.length;Ae<Y;Ae++){let ye=ve[Ae],Ge=R(ye),oe=L%j,Ye=oe%Ge.boundary,nt=oe+Ye;L+=Ye,nt!==0&&j-nt<Ge.storage&&(L+=j-nt),Le.__data=new Float32Array(Ge.storage/Float32Array.BYTES_PER_ELEMENT),Le.__offset=L,L+=Ge.storage}}}let q=L%j;return q>0&&(L+=j-q),H.__size=L,H.__cache={},this}function R(H){let N={boundary:0,storage:0};return typeof H=="number"||typeof H=="boolean"?(N.boundary=4,N.storage=4):H.isVector2?(N.boundary=8,N.storage=8):H.isVector3||H.isColor?(N.boundary=16,N.storage=12):H.isVector4?(N.boundary=16,N.storage=16):H.isMatrix3?(N.boundary=48,N.storage=48):H.isMatrix4?(N.boundary=64,N.storage=64):H.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",H),N}function x(H){let N=H.target;N.removeEventListener("dispose",x);let L=a.indexOf(N.__bindingPointIndex);a.splice(L,1),i.deleteBuffer(r[N.id]),delete r[N.id],delete s[N.id]}function p(){for(let H in r)i.deleteBuffer(r[H]);a=[],r={},s={}}return{bind:l,update:f,dispose:p}}var Uf=class{constructor(e={}){let{canvas:t=B2(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let w=new Uint32Array(4),R=new Int32Array(4),x=null,p=null,H=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pi,this.toneMapping=zs,this.toneMappingExposure=1;let L=this,j=!1,q=0,Z=0,re=null,z=-1,D=null,ee=new Nn,Le=new Nn,ve=null,Ae=new An(0),Y=0,ye=t.width,Ge=t.height,oe=1,Ye=null,nt=null,Re=new Nn(0,0,ye,Ge),Gt=new Nn(0,0,ye,Ge),qt=!1,be=new xu,We=!1,ht=!1,Je=new oi,Wt=new oi,Zt=new ce,en=new Nn,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function tt(){return re===null?oe:1}let O=n;function pt(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",gt,!1),O===null){let U="webgl2";if(O=pt(U,T),O===null)throw pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ve,Tt,ct,tn,Be,F,C,he,Ee,He,Oe,Et,xt,ut,xn,qe,Rt,Bt,un,kt,kn,cn,Xn,ne;function _t(){Ve=new w5(O),Ve.init(),cn=new tS(O,Ve),Tt=new x5(O,Ve,e,cn),ct=new jb(O,Ve),Tt.reverseDepthBuffer&&_&&ct.buffers.depth.setReversed(!0),tn=new A5(O),Be=new Ob,F=new eS(O,Ve,ct,Be,Tt,cn,tn),C=new y5(L),he=new S5(L),Ee=new F_(O),Xn=new g5(O,Ee),He=new E5(O,Ee,tn,Xn),Oe=new C5(O,He,Ee,tn),un=new R5(O,Tt,F),qe=new _5(Be),Et=new kb(L,C,he,Ve,Tt,Xn,qe),xt=new aS(L,Be),ut=new Vb,xn=new Kb(Ve),Bt=new m5(L,C,he,ct,Oe,S,l),Rt=new Jb(L,Oe,Tt),ne=new oS(O,tn,Tt,ct),kt=new v5(O,Ve,tn),kn=new T5(O,Ve,tn),tn.programs=Et.programs,L.capabilities=Tt,L.extensions=Ve,L.properties=Be,L.renderLists=ut,L.shadowMap=Rt,L.state=ct,L.info=tn}_t();let Ce=new Im(L,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ye,Ge,!1))},this.getSize=function(T){return T.set(ye,Ge)},this.setSize=function(T,U,Q=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Ge=U,t.width=Math.floor(T*oe),t.height=Math.floor(U*oe),Q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ye*oe,Ge*oe).floor()},this.setDrawingBufferSize=function(T,U,Q){ye=T,Ge=U,oe=Q,t.width=Math.floor(T*Q),t.height=Math.floor(U*Q),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,U,Q,ae){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,U,Q,ae),ct.viewport(ee.copy(Re).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,U,Q,ae){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,U,Q,ae),ct.scissor(Le.copy(Gt).multiplyScalar(oe).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){ct.setScissorTest(qt=T)},this.setOpaqueSort=function(T){Ye=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,U=!0,Q=!0){let ae=0;if(T){let ie=!1;if(re!==null){let _e=re.texture.format;ie=_e===rf||_e===nf||_e===tf}if(ie){let _e=re.texture.type,Ze=_e===ea||_e===wo||_e===fc||_e===cl||_e===jh||_e===ef,st=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Lt=st.r,Yt=st.g,Ot=st.b;Ze?(w[0]=Lt,w[1]=Yt,w[2]=Ot,w[3]=Dt,O.clearBufferuiv(O.COLOR,0,w)):(R[0]=Lt,R[1]=Yt,R[2]=Ot,R[3]=Dt,O.clearBufferiv(O.COLOR,0,R))}else ae|=O.COLOR_BUFFER_BIT}U&&(ae|=O.DEPTH_BUFFER_BIT),Q&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),Bt.dispose(),ut.dispose(),xn.dispose(),Be.dispose(),C.dispose(),he.dispose(),Oe.dispose(),Xn.dispose(),ne.dispose(),Et.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",cr),Ce.removeEventListener("sessionend",hs),zi.stop()};function Xe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;let T=tn.autoReset,U=Rt.enabled,Q=Rt.autoUpdate,ae=Rt.needsUpdate,ie=Rt.type;_t(),tn.autoReset=T,Rt.enabled=U,Rt.autoUpdate=Q,Rt.needsUpdate=ae,Rt.type=ie}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rn(T){let U=T.target;U.removeEventListener("dispose",Rn),lt(U)}function lt(T){Kn(T),Be.remove(T)}function Kn(T){let U=Be.get(T).programs;U!==void 0&&(U.forEach(function(Q){Et.releaseProgram(Q)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Q,ae,ie,_e){U===null&&(U=_n);let Ze=ie.isMesh&&ie.matrixWorld.determinant()<0,st=Os(T,U,Q,ae,ie);ct.setMaterial(ae,Ze);let Dt=Q.index,Lt=1;if(ae.wireframe===!0){if(Dt=He.getWireframeAttribute(Q),Dt===void 0)return;Lt=2}let Yt=Q.drawRange,Ot=Q.attributes.position,Pn=Yt.start*Lt,zt=(Yt.start+Yt.count)*Lt;_e!==null&&(Pn=Math.max(Pn,_e.start*Lt),zt=Math.min(zt,(_e.start+_e.count)*Lt)),Dt!==null?(Pn=Math.max(Pn,0),zt=Math.min(zt,Dt.count)):Ot!=null&&(Pn=Math.max(Pn,0),zt=Math.min(zt,Ot.count));let yt=zt-Pn;if(yt<0||yt===1/0)return;Xn.setup(ie,ae,st,Q,Dt);let et,yn=kt;if(Dt!==null&&(et=Ee.get(Dt),yn=kn,yn.setIndex(et)),ie.isMesh)ae.wireframe===!0?(ct.setLineWidth(ae.wireframeLinewidth*tt()),yn.setMode(O.LINES)):yn.setMode(O.TRIANGLES);else if(ie.isLine){let St=ae.linewidth;St===void 0&&(St=1),ct.setLineWidth(St*tt()),ie.isLineSegments?yn.setMode(O.LINES):ie.isLineLoop?yn.setMode(O.LINE_LOOP):yn.setMode(O.LINE_STRIP)}else ie.isPoints?yn.setMode(O.POINTS):ie.isSprite&&yn.setMode(O.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)yn.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))yn.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let St=ie._multiDrawStarts,Ln=ie._multiDrawCounts,Sn=ie._multiDrawCount,Ti=Dt?Ee.get(Dt).bytesPerElement:1,ur=Be.get(ae).currentProgram.getUniforms();for(let Ai=0;Ai<Sn;Ai++)ur.setValue(O,"_gl_DrawID",Ai),yn.render(St[Ai]/Ti,Ln[Ai])}else if(ie.isInstancedMesh)yn.renderInstances(Pn,yt,ie.count);else if(Q.isInstancedBufferGeometry){let St=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ln=Math.min(Q.instanceCount,St);yn.renderInstances(Pn,yt,Ln)}else yn.render(Pn,yt)};function In(T,U,Q){T.transparent===!0&&T.side===gi&&T.forceSinglePass===!1?(T.side=Li,T.needsUpdate=!0,aa(T,U,Q),T.side=os,T.needsUpdate=!0,aa(T,U,Q),T.side=gi):aa(T,U,Q)}this.compile=function(T,U,Q=null){Q===null&&(Q=T),p=xn.get(Q),p.init(U),N.push(p),Q.traverseVisible(function(ie){ie.isLight&&ie.layers.test(U.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),T!==Q&&T.traverseVisible(function(ie){ie.isLight&&ie.layers.test(U.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let ae=new Set;return T.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let _e=ie.material;if(_e)if(Array.isArray(_e))for(let Ze=0;Ze<_e.length;Ze++){let st=_e[Ze];In(st,Q,ie),ae.add(st)}else In(_e,Q,ie),ae.add(_e)}),N.pop(),p=null,ae},this.compileAsync=function(T,U,Q=null){let ae=this.compile(T,U,Q);return new Promise(ie=>{function _e(){if(ae.forEach(function(Ze){Be.get(Ze).currentProgram.isReady()&&ae.delete(Ze)}),ae.size===0){ie(T);return}setTimeout(_e,10)}Ve.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Vn=null;function lr(T){Vn&&Vn(T)}function cr(){zi.stop()}function hs(){zi.start()}let zi=new gv;zi.setAnimationLoop(lr),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(T){Vn=T,Ce.setAnimationLoop(T),T===null?zi.stop():zi.start()},Ce.addEventListener("sessionstart",cr),Ce.addEventListener("sessionend",hs),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(U),U=Ce.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,U,re),p=xn.get(T,N.length),p.init(U),N.push(p),Wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),be.setFromProjectionMatrix(Wt),ht=this.localClippingEnabled,We=qe.init(this.clippingPlanes,ht),x=ut.get(T,H.length),x.init(),H.push(x),Ce.enabled===!0&&Ce.isPresenting===!0){let _e=L.xr.getDepthSensingMesh();_e!==null&&jr(_e,U,-1/0,L.sortObjects)}jr(T,U,0,L.sortObjects),x.finish(),L.sortObjects===!0&&x.sort(Ye,nt),Ie=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ie&&Bt.addToRenderList(x,T),this.info.render.frame++,We===!0&&qe.beginShadows();let Q=p.state.shadowsArray;Rt.render(Q,T,U),We===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=x.opaque,ie=x.transmissive;if(p.setupLights(),U.isArrayCamera){let _e=U.cameras;if(ie.length>0)for(let Ze=0,st=_e.length;Ze<st;Ze++){let Dt=_e[Ze];ra(ae,ie,T,Dt)}Ie&&Bt.render(T);for(let Ze=0,st=_e.length;Ze<st;Ze++){let Dt=_e[Ze];Ha(x,T,Dt,Dt.viewport)}}else ie.length>0&&ra(ae,ie,T,U),Ie&&Bt.render(T),Ha(x,T,U);re!==null&&(F.updateMultisampleRenderTarget(re),F.updateRenderTargetMipmap(re)),T.isScene===!0&&T.onAfterRender(L,T,U),Xn.resetDefaultState(),z=-1,D=null,N.pop(),N.length>0?(p=N[N.length-1],We===!0&&qe.setGlobalState(L.clippingPlanes,p.state.camera)):p=null,H.pop(),H.length>0?x=H[H.length-1]:x=null};function jr(T,U,Q,ae){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||be.intersectsSprite(T)){ae&&en.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Wt);let Ze=Oe.update(T),st=T.material;st.visible&&x.push(T,Ze,st,Q,en.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||be.intersectsObject(T))){let Ze=Oe.update(T),st=T.material;if(ae&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),en.copy(T.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),en.copy(Ze.boundingSphere.center)),en.applyMatrix4(T.matrixWorld).applyMatrix4(Wt)),Array.isArray(st)){let Dt=Ze.groups;for(let Lt=0,Yt=Dt.length;Lt<Yt;Lt++){let Ot=Dt[Lt],Pn=st[Ot.materialIndex];Pn&&Pn.visible&&x.push(T,Ze,Pn,Q,en.z,Ot)}}else st.visible&&x.push(T,Ze,st,Q,en.z,null)}}let _e=T.children;for(let Ze=0,st=_e.length;Ze<st;Ze++)jr(_e[Ze],U,Q,ae)}function Ha(T,U,Q,ae){let ie=T.opaque,_e=T.transmissive,Ze=T.transparent;p.setupLightsView(Q),We===!0&&qe.setGlobalState(L.clippingPlanes,Q),ae&&ct.viewport(ee.copy(ae)),ie.length>0&&sa(ie,U,Q),_e.length>0&&sa(_e,U,Q),Ze.length>0&&sa(Ze,U,Q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ra(T,U,Q,ae){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new Ui(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?rr:ea,minFilter:ys,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zn.workingColorSpace}));let _e=p.state.transmissionRenderTarget[ae.id],Ze=ae.viewport||ee;_e.setSize(Ze.z,Ze.w);let st=L.getRenderTarget();L.setRenderTarget(_e),L.getClearColor(Ae),Y=L.getClearAlpha(),Y<1&&L.setClearColor(16777215,.5),L.clear(),Ie&&Bt.render(Q);let Dt=L.toneMapping;L.toneMapping=zs;let Lt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),We===!0&&qe.setGlobalState(L.clippingPlanes,ae),sa(T,Q,ae),F.updateMultisampleRenderTarget(_e),F.updateRenderTargetMipmap(_e),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ot=0,Pn=U.length;Ot<Pn;Ot++){let zt=U[Ot],yt=zt.object,et=zt.geometry,yn=zt.material,St=zt.group;if(yn.side===gi&&yt.layers.test(ae.layers)){let Ln=yn.side;yn.side=Li,yn.needsUpdate=!0,Nr(yt,Q,ae,et,yn,St),yn.side=Ln,yn.needsUpdate=!0,Yt=!0}}Yt===!0&&(F.updateMultisampleRenderTarget(_e),F.updateRenderTargetMipmap(_e))}L.setRenderTarget(st),L.setClearColor(Ae,Y),Lt!==void 0&&(ae.viewport=Lt),L.toneMapping=Dt}function sa(T,U,Q){let ae=U.isScene===!0?U.overrideMaterial:null;for(let ie=0,_e=T.length;ie<_e;ie++){let Ze=T[ie],st=Ze.object,Dt=Ze.geometry,Lt=ae===null?Ze.material:ae,Yt=Ze.group;st.layers.test(Q.layers)&&Nr(st,U,Q,Dt,Lt,Yt)}}function Nr(T,U,Q,ae,ie,_e){T.onBeforeRender(L,U,Q,ae,ie,_e),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(L,U,Q,ae,T,_e),ie.transparent===!0&&ie.side===gi&&ie.forceSinglePass===!1?(ie.side=Li,ie.needsUpdate=!0,L.renderBufferDirect(Q,U,ae,ie,T,_e),ie.side=os,ie.needsUpdate=!0,L.renderBufferDirect(Q,U,ae,ie,T,_e),ie.side=gi):L.renderBufferDirect(Q,U,ae,ie,T,_e),T.onAfterRender(L,U,Q,ae,ie,_e)}function aa(T,U,Q){U.isScene!==!0&&(U=_n);let ae=Be.get(T),ie=p.state.lights,_e=p.state.shadowsArray,Ze=ie.state.version,st=Et.getParameters(T,ie.state,_e,U,Q),Dt=Et.getProgramCacheKey(st),Lt=ae.programs;ae.environment=T.isMeshStandardMaterial?U.environment:null,ae.fog=U.fog,ae.envMap=(T.isMeshStandardMaterial?he:C).get(T.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",Rn),Lt=new Map,ae.programs=Lt);let Yt=Lt.get(Dt);if(Yt!==void 0){if(ae.currentProgram===Yt&&ae.lightsStateVersion===Ze)return ks(T,st),Yt}else st.uniforms=Et.getUniforms(T),T.onBeforeCompile(st,L),Yt=Et.acquireProgram(st,Dt),Lt.set(Dt,Yt),ae.uniforms=st.uniforms;let Ot=ae.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=qe.uniform),ks(T,st),ae.needsLights=Va(T),ae.lightsStateVersion=Ze,ae.needsLights&&(Ot.ambientLightColor.value=ie.state.ambient,Ot.lightProbe.value=ie.state.probe,Ot.directionalLights.value=ie.state.directional,Ot.directionalLightShadows.value=ie.state.directionalShadow,Ot.spotLights.value=ie.state.spot,Ot.spotLightShadows.value=ie.state.spotShadow,Ot.rectAreaLights.value=ie.state.rectArea,Ot.ltc_1.value=ie.state.rectAreaLTC1,Ot.ltc_2.value=ie.state.rectAreaLTC2,Ot.pointLights.value=ie.state.point,Ot.pointLightShadows.value=ie.state.pointShadow,Ot.hemisphereLights.value=ie.state.hemi,Ot.directionalShadowMap.value=ie.state.directionalShadowMap,Ot.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ot.spotShadowMap.value=ie.state.spotShadowMap,Ot.spotLightMatrix.value=ie.state.spotLightMatrix,Ot.spotLightMap.value=ie.state.spotLightMap,Ot.pointShadowMap.value=ie.state.pointShadowMap,Ot.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.currentProgram=Yt,ae.uniformsList=null,Yt}function oa(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=gc.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function ks(T,U){let Q=Be.get(T);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Os(T,U,Q,ae,ie){U.isScene!==!0&&(U=_n),F.resetTextureUnits();let _e=U.fog,Ze=ae.isMeshStandardMaterial?U.environment:null,st=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:jo,Dt=(ae.isMeshStandardMaterial?he:C).get(ae.envMap||Ze),Lt=ae.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Yt=!!Q.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ot=!!Q.morphAttributes.position,Pn=!!Q.morphAttributes.normal,zt=!!Q.morphAttributes.color,yt=zs;ae.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(yt=L.toneMapping);let et=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yn=et!==void 0?et.length:0,St=Be.get(ae),Ln=p.state.lights;if(We===!0&&(ht===!0||T!==D)){let hr=T===D&&ae.id===z;qe.setState(ae,T,hr)}let Sn=!1;ae.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Ln.state.version||St.outputColorSpace!==st||ie.isBatchedMesh&&St.batching===!1||!ie.isBatchedMesh&&St.batching===!0||ie.isBatchedMesh&&St.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&St.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&St.instancing===!1||!ie.isInstancedMesh&&St.instancing===!0||ie.isSkinnedMesh&&St.skinning===!1||!ie.isSkinnedMesh&&St.skinning===!0||ie.isInstancedMesh&&St.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&St.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&St.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&St.instancingMorph===!1&&ie.morphTexture!==null||St.envMap!==Dt||ae.fog===!0&&St.fog!==_e||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==qe.numPlanes||St.numIntersection!==qe.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Yt||St.morphTargets!==Ot||St.morphNormals!==Pn||St.morphColors!==zt||St.toneMapping!==yt||St.morphTargetsCount!==yn)&&(Sn=!0):(Sn=!0,St.__version=ae.version);let Ti=St.currentProgram;Sn===!0&&(Ti=aa(ae,U,ie));let ur=!1,Ai=!1,Zi=!1,Gn=Ti.getUniforms(),Qn=St.uniforms;if(ct.useProgram(Ti.program)&&(ur=!0,Ai=!0,Zi=!0),ae.id!==z&&(z=ae.id,Ai=!0),ur||D!==T){ct.buffers.depth.getReversed()?(Je.copy(T.projectionMatrix),O2(Je),H2(Je),Gn.setValue(O,"projectionMatrix",Je)):Gn.setValue(O,"projectionMatrix",T.projectionMatrix),Gn.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ii=Gn.map.cameraPosition;Ii!==void 0&&Ii.setValue(O,Zt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&Gn.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Gn.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),D!==T&&(D=T,Ai=!0,Zi=!0)}if(ie.isSkinnedMesh){Gn.setOptional(O,ie,"bindMatrix"),Gn.setOptional(O,ie,"bindMatrixInverse");let hr=ie.skeleton;hr&&(hr.boneTexture===null&&hr.computeBoneTexture(),Gn.setValue(O,"boneTexture",hr.boneTexture,F))}ie.isBatchedMesh&&(Gn.setOptional(O,ie,"batchingTexture"),Gn.setValue(O,"batchingTexture",ie._matricesTexture,F),Gn.setOptional(O,ie,"batchingIdTexture"),Gn.setValue(O,"batchingIdTexture",ie._indirectTexture,F),Gn.setOptional(O,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Gn.setValue(O,"batchingColorTexture",ie._colorsTexture,F));let es=Q.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&un.update(ie,Q,Ti),(Ai||St.receiveShadow!==ie.receiveShadow)&&(St.receiveShadow=ie.receiveShadow,Gn.setValue(O,"receiveShadow",ie.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Qn.envMap.value=Dt,Qn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&U.environment!==null&&(Qn.envMapIntensity.value=U.environmentIntensity),Ai&&(Gn.setValue(O,"toneMappingExposure",L.toneMappingExposure),St.needsLights&&la(Qn,Zi),_e&&ae.fog===!0&&xt.refreshFogUniforms(Qn,_e),xt.refreshMaterialUniforms(Qn,ae,oe,Ge,p.state.transmissionRenderTarget[T.id]),gc.upload(O,oa(St),Qn,F)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(gc.upload(O,oa(St),Qn,F),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Gn.setValue(O,"center",ie.center),Gn.setValue(O,"modelViewMatrix",ie.modelViewMatrix),Gn.setValue(O,"normalMatrix",ie.normalMatrix),Gn.setValue(O,"modelMatrix",ie.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let hr=ae.uniformsGroups;for(let Ii=0,bl=hr.length;Ii<bl;Ii++){let Oi=hr[Ii];ne.update(Oi,Ti),ne.bind(Oi,Ti)}}return Ti}function la(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Va(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(T,U,Q){Be.get(T.texture).__webglTexture=U,Be.get(T.depthTexture).__webglTexture=Q;let ae=Be.get(T);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=Q===void 0,ae.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let Q=Be.get(T);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Q=0){re=T,q=U,Z=Q;let ae=!0,ie=null,_e=!1,Ze=!1;if(T){let Dt=Be.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(O.FRAMEBUFFER,null),ae=!1;else if(Dt.__webglFramebuffer===void 0)F.setupRenderTarget(T);else if(Dt.__hasExternalTextures)F.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(Dt.__boundDepthTexture!==Ot){if(Ot!==null&&Be.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ze=!0);let Yt=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[U])?ie=Yt[U][Q]:ie=Yt[U],_e=!0):T.samples>0&&F.useMultisampledRTT(T)===!1?ie=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?ie=Yt[Q]:ie=Yt,ee.copy(T.viewport),Le.copy(T.scissor),ve=T.scissorTest}else ee.copy(Re).multiplyScalar(oe).floor(),Le.copy(Gt).multiplyScalar(oe).floor(),ve=qt;if(ct.bindFramebuffer(O.FRAMEBUFFER,ie)&&ae&&ct.drawBuffers(T,ie),ct.viewport(ee),ct.scissor(Le),ct.setScissorTest(ve),_e){let Dt=Be.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Dt.__webglTexture,Q)}else if(Ze){let Dt=Be.get(T.texture),Lt=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,Q||0,Lt)}z=-1},this.readRenderTargetPixels=function(T,U,Q,ae,ie,_e,Ze){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(st=st[Ze]),st){ct.bindFramebuffer(O.FRAMEBUFFER,st);try{let Dt=T.texture,Lt=Dt.format,Yt=Dt.type;if(!Tt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-ae&&Q>=0&&Q<=T.height-ie&&O.readPixels(U,Q,ae,ie,cn.convert(Lt),cn.convert(Yt),_e)}finally{let Dt=re!==null?Be.get(re).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,U,Q,ae,ie,_e,Ze){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(st=st[Ze]),st){let Dt=T.texture,Lt=Dt.format,Yt=Dt.type;if(!Tt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-ae&&Q>=0&&Q<=T.height-ie){ct.bindFramebuffer(O.FRAMEBUFFER,st);let Ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(U,Q,ae,ie,cn.convert(Lt),cn.convert(Yt),0);let Pn=re!==null?Be.get(re).__webglFramebuffer:null;ct.bindFramebuffer(O.FRAMEBUFFER,Pn);let zt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await k2(O,zt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(Ot),O.deleteSync(zt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,Q=0){T.isTexture!==!0&&(ul("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let ae=Math.pow(2,-Q),ie=Math.floor(T.image.width*ae),_e=Math.floor(T.image.height*ae),Ze=U!==null?U.x:0,st=U!==null?U.y:0;F.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Ze,st,ie,_e),ct.unbindTexture()};let ca=O.createFramebuffer(),Co=O.createFramebuffer();this.copyTextureToTexture=function(T,U,Q=null,ae=null,ie=0,_e=null){T.isTexture!==!0&&(ul("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,T=arguments[1],U=arguments[2],_e=arguments[3]||0,Q=null),_e===null&&(ie!==0?(ul("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=ie,ie=0):_e=0);let Ze,st,Dt,Lt,Yt,Ot,Pn,zt,yt,et=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Q!==null)Ze=Q.max.x-Q.min.x,st=Q.max.y-Q.min.y,Dt=Q.isBox3?Q.max.z-Q.min.z:1,Lt=Q.min.x,Yt=Q.min.y,Ot=Q.isBox3?Q.min.z:0;else{let es=Math.pow(2,-ie);Ze=Math.floor(et.width*es),st=Math.floor(et.height*es),T.isDataArrayTexture?Dt=et.depth:T.isData3DTexture?Dt=Math.floor(et.depth*es):Dt=1,Lt=0,Yt=0,Ot=0}ae!==null?(Pn=ae.x,zt=ae.y,yt=ae.z):(Pn=0,zt=0,yt=0);let yn=cn.convert(U.format),St=cn.convert(U.type),Ln;U.isData3DTexture?(F.setTexture3D(U,0),Ln=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(F.setTexture2DArray(U,0),Ln=O.TEXTURE_2D_ARRAY):(F.setTexture2D(U,0),Ln=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Sn=O.getParameter(O.UNPACK_ROW_LENGTH),Ti=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ur=O.getParameter(O.UNPACK_SKIP_PIXELS),Ai=O.getParameter(O.UNPACK_SKIP_ROWS),Zi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,et.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,et.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Lt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ot);let Gn=T.isDataArrayTexture||T.isData3DTexture,Qn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let es=Be.get(T),hr=Be.get(U),Ii=Be.get(es.__renderTarget),bl=Be.get(hr.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Ii.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,bl.__webglFramebuffer);for(let Oi=0;Oi<Dt;Oi++)Gn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,ie,Ot+Oi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,_e,yt+Oi)),O.blitFramebuffer(Lt,Yt,Ze,st,Pn,zt,Ze,st,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ie!==0||T.isRenderTargetTexture||Be.has(T)){let es=Be.get(T),hr=Be.get(U);ct.bindFramebuffer(O.READ_FRAMEBUFFER,ca),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Co);for(let Ii=0;Ii<Dt;Ii++)Gn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,es.__webglTexture,ie,Ot+Ii):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,es.__webglTexture,ie),Qn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hr.__webglTexture,_e,yt+Ii):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hr.__webglTexture,_e),ie!==0?O.blitFramebuffer(Lt,Yt,Ze,st,Pn,zt,Ze,st,O.COLOR_BUFFER_BIT,O.NEAREST):Qn?O.copyTexSubImage3D(Ln,_e,Pn,zt,yt+Ii,Lt,Yt,Ze,st):O.copyTexSubImage2D(Ln,_e,Pn,zt,Lt,Yt,Ze,st);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ln,_e,Pn,zt,yt,Ze,st,Dt,yn,St,et.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ln,_e,Pn,zt,yt,Ze,st,Dt,yn,et.data):O.texSubImage3D(Ln,_e,Pn,zt,yt,Ze,st,Dt,yn,St,et):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Pn,zt,Ze,st,yn,St,et.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Pn,zt,et.width,et.height,yn,et.data):O.texSubImage2D(O.TEXTURE_2D,_e,Pn,zt,Ze,st,yn,St,et);O.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ti),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ur),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ai),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zi),_e===0&&U.generateMipmaps&&O.generateMipmap(Ln),ct.unbindTexture()},this.copyTextureToTexture3D=function(T,U,Q=null,ae=null,ie=0){return T.isTexture!==!0&&(ul("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ae=arguments[1]||null,T=arguments[2],U=arguments[3],ie=arguments[4]||0),ul('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,Q,ae,ie)},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&F.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?F.setTextureCube(T,0):T.isData3DTexture?F.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?F.setTexture2DArray(T,0):F.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){q=0,Z=0,re=null,ct.reset(),Xn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Js}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Zn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zn._getUnpackColorSpace()}};var Nf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lS=new uc(-1,1,1,-1,0,1),Fm=class extends Jn{constructor(){super(),this.setAttribute("position",new Mi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mi([0,2,0,0,2,0],2))}},cS=new Fm,na=class{constructor(e){this._mesh=new bn(cS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xc=class extends cs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Na.clone(e.uniforms),this.material=new jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new na(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wu=class extends cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Bf=class extends cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ot);this._width=n.width,this._height=n.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(Nf),this.copyPass.material.blending=Fs,this.clock=new al}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wu!==void 0&&(a instanceof Wu?n=!0:a instanceof Bf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Of=class extends cs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new An}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Mv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new An(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _c=class i extends cs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new ot(e.x,e.y):new ot(256,256),this.clearColor=new An(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(s,a,{type:rr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let _=new Ui(s,a,{type:rr});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let S=new Ui(s,a,{type:rr});S.texture.name="UnrealBloomPass.v"+v,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),s=Math.round(s/2),a=Math.round(a/2)}let o=Mv;this.highPassUniforms=Na.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new ot(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Nf;this.copyUniforms=Na.clone(u.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Us,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new An,this.oldClearAlpha=1,this.basic=new go,this.fsQuad=new na(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};_c.BlurDirectionX=new ot(1,0);_c.BlurDirectionY=new ot(0,1);var bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hf=class extends cs{constructor(){super();let e=bv;this.uniforms=Na.clone(e.uniforms),this.material=new Pu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new na(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Zn.getTransfer(this._outputColorSpace)===ii&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sr={name:"Middendorf",ort:"M\xFCnster",pfad:"middendorf-a",spektrum:{"0":["#e30613",.5]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Handwerk</em> hei\xDFt.","Die <em>Treppe</em> gro\xDF ins Bild.","Das <em>Holz</em> fast f\xFChlen k\xF6nnen.","Alle <em>Treppenarten</em> klar sortiert.","Die <em>Ma\xDFe</em> selbst ausprobieren.","<em>T\xFCren</em>, die sich \xF6ffnen.","Die <em>Ausstellung</em> schon mal betreten.","Die <em>Geschichte</em> des Betriebs.","Neue <em>Leute</em> f\xFCr die Werkstatt.","Schnell <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auf dem <em>Handy</em> genauso stark."],versteckt:["Aus <em>Alt</em> mach Neu.","Holz mit <em>Glas</em> und Stahl.","Die <em>Werkstatt</em> von innen zeigen.","Stolz auf <em>M\xFCnster</em>.","Den <em>Innenausbau</em> nicht vergessen.","Das <em>Rot</em> soll leuchten.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Vorher und <em>nachher</em> zeigen.","<em>Bolzentreppen</em> erkl\xE4ren.","<em>Vertrauen</em> auf den ersten Blick.","Die <em>Maserung</em> sehen k\xF6nnen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Treppe in 3D, Kante f\xFCr Kante.","Eiche ganz nah, bis in die Poren.","Treppenart antippen, Bilder dazu sehen.","H\xF6he ziehen, die Treppe faltet sich neu.","T\xFCren zum \xD6ffnen, mit Klang.","Ein Rundgang durch die Ausstellung.","Von der Gr\xFCndung bis heute, als Weg.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Das Band faltet sich zur Treppe",schild:"F\xFCr Middendorf inszeniert",leitText:"aus Licht gefaltet"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var qu=new ce;function bs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;qu.copy(e),qu[n]=0,qu.normalize();let f=.5*a/(a+o),u=1-qu.angleTo(i)/l;return Math.sign(qu[t])===1?u*f:o/(a+o)+f+f*(1-u)}var Vf=class extends Ds{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new ce,l=new ce,f=new ce(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,v=this.attributes.normal.array,_=this.attributes.uv.array,S=u.length/6,w=new ce,R=.5/r;for(let x=0,p=0;x<u.length;x+=3,p+=2)switch(o.fromArray(u,x),l.copy(o),l.x-=Math.sign(l.x)*R,l.y-=Math.sign(l.y)*R,l.z-=Math.sign(l.z)*R,l.normalize(),u[x+0]=f.x*Math.sign(o.x)+l.x*s,u[x+1]=f.y*Math.sign(o.y)+l.y*s,u[x+2]=f.z*Math.sign(o.z)+l.z*s,v[x+0]=l.x,v[x+1]=l.y,v[x+2]=l.z,Math.floor(x/S)){case 0:w.set(1,0,0),_[p+0]=bs(w,l,"z","y",s,n),_[p+1]=1-bs(w,l,"y","z",s,t);break;case 1:w.set(-1,0,0),_[p+0]=1-bs(w,l,"z","y",s,n),_[p+1]=1-bs(w,l,"y","z",s,t);break;case 2:w.set(0,1,0),_[p+0]=1-bs(w,l,"x","z",s,e),_[p+1]=bs(w,l,"z","x",s,n);break;case 3:w.set(0,-1,0),_[p+0]=1-bs(w,l,"x","z",s,e),_[p+1]=1-bs(w,l,"z","x",s,n);break;case 4:w.set(0,0,1),_[p+0]=1-bs(w,l,"x","y",s,e),_[p+1]=1-bs(w,l,"y","x",s,t);break;case 5:w.set(0,0,-1),_[p+0]=bs(w,l,"x","y",s,e),_[p+1]=1-bs(w,l,"y","x",s,t);break}}};var ia=Math.PI/180;var Eo=-.06,vi=(i,e,t)=>Math.min(t,Math.max(e,i)),ri=(i,e,t)=>i+(e-i)*t,Um=i=>i*i*(3-2*i),Sr=(i,e,t)=>Um(vi((t-i)/(e-i),0,1)),ar=(i,e,t)=>new ce(i,e,t);function zm(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let l=0;for(;o>n[l+1];)l++;let f=n[l+1]-n[l],u=(o-n[l])/f,v=u*u,_=v*u;return(2*_-3*v+1)*r[l]+(_-2*v+u)*f*a[l]+(-2*_+3*v)*r[l+1]+(_-v)*f*a[l+1]}}function Nm(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function Sv(i,{bahn:e,S0:t,an:n,raus:r,folgtBis:s,folgtAb:a,schmal:o=1}){let{kamera:l,BAHN_X:f}=i,u=[1,2,3,4,5,6].map(L=>zm(e.map(j=>j.map(q=>q===null?0:q)),L)),v=ar(0,0,0),_=ar(0,0,0),S=ar(0,0,1),w=ar(0,0,0),R=new fi,x=new fi,p=new oi,H=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null,N=1.6;return{groesse(L){N=L},hoehe:L=>u[0](L),flach(L){let j=vi((L-n[0])/(n[1]-n[0]),0,1),q=vi((L-r[0])/(r[1]-r[0]),0,1);return Sr(72,52,u[0](L))*j*(1-q)},abstand(L,j=.7){return L/(j*2*Math.tan(l.fov*ia/2)*l.aspect)},setze(L,j){let q=j.front-t,Z=Um(vi((L-n[0])/(n[1]-n[0]),0,1))*(1-Um(vi((L-r[0])/(r[1]-r[0]),0,1)));if(Z<=0)return 0;let re=(u[0](L)+(j.kipp||0))*ia,z=(u[1](L)+(j.dreh||0))*ia,D=u[2](L)*(N<1?ri(1,o,Sr(100,70,re/ia)):1)*(1+(j.weiter||0)),ee=-Math.sin(z),Le=Math.cos(z),ve=1-Sr(80,95,re/ia),Ae=vi(1-Sr(s[0],s[1],L)+Sr(a[0],a[1],L),0,1);_.set(f+u[3](L),-t-ri(u[4](L),q+.16,Ae),u[5](L)+(j.hoeher||0)),v.set(_.x+D*ee*Math.cos(re)+j.zx*.2*ve,_.y-D*Le*Math.cos(re),_.z+D*Math.sin(re)-j.zy*.1*ve),S.set(-ee*Math.sin(re),Le*Math.sin(re),Math.cos(re));let Y=H||globalThis.__ak;return Y&&(v.set(f+Y[0],-t-Y[1],Y[2]),_.set(f+Y[3],-t-Y[4],Y[5]),S.set(0,0,1)),p.lookAt(v,_,S),x.setFromRotationMatrix(p),w.copy(l.position),R.copy(l.quaternion),l.position.copy(w).lerp(v,Z),l.quaternion.copy(R).slerp(x,Z),Z}}}function wv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}function Ev(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new yu(r);return n&&(s.colorSpace=pi),s.anisotropy=8,s}var hS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Tv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:l=1,leit:f=-1,tiefe:u=!0,koerner:v=9,gleich:_=[1e6,1000001,2e6,2000001],deckt:S=0,rund:w=0,stuetzen:R=null,nah:x=[.3,2.8],kopf:p=.6,treppe:H=null,daempf:N=null}){let L=R||Array.from({length:r},(Gt,qt)=>ri(t,n,qt/(r-1)));r=L.length;let q=s+1,Z=7*r*q,re=new Float32Array(Z*3),z=new Float32Array(Z*3),D=new Float32Array(Z*3),ee=[],Le=ar(0,0,0),ve=ar(0,0,0),Ae=ar(0,0,0),Y=R?.004:(n-t)/r*.2,ye=0;for(let Gt=0;Gt<7;Gt++)for(let qt=0;qt<r;qt++)for(let be=0;be<q;be++,ye++){let We=L[qt],ht=be/s*2-1,Je=qt<r-1&&L[qt+1]===We,Wt=Je||qt===r-1;e(Gt,We,ht,Le,Wt?-1:1),re.set([Le.x,Le.y,Le.z],ye*3),D.set([We,ht,Gt],ye*3),e(Gt,We+(Wt?-Y:Y),ht,ve,Wt?-1:1),e(Gt,We,ht+(ht>.5?-.02:.02),Ae,Wt?-1:1),ve.sub(Le),Ae.sub(Le),ht>.5&&Ae.negate(),Wt&&ve.negate(),ve.cross(Ae),ve.lengthSq()<1e-16&&ve.set(0,0,1),ve.normalize(),z.set([ve.x,ve.y,ve.z],ye*3),qt<r-1&&be<s&&!Je&&ee.push(ye,ye+1,ye+q,ye+1,ye+q+1,ye+q)}let Ge=new Jn;Ge.setAttribute("position",new Jt(re,3)),Ge.setAttribute("normal",new Jt(z,3)),Ge.setAttribute("aW",new Jt(D,3)),Ge.setIndex(ee);let oe={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:l},gleich:{value:new Nn(..._)},deckt:{value:S},setz:{value:0},tritt:{value:0},welle:{value:ar(-99,0,1)},satt:{value:0},auslauf:{value:.3}},Ye=H||[1e6,1,.5,1000001],nt=S>0||!!H,Re=new bn(Ge,new jt({side:gi,transparent:!0,depthWrite:S>0,depthTest:u,...nt?{blending:bo,blendSrc:So,blendDst:Qs}:{blending:Us},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:f},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:oe.vorn,uHinten:oe.hinten,uHell:oe.hell,uSchub:oe.schub,uFrei:oe.frei,uGleich:oe.gleich,uDeckt:oe.deckt,uSetz:oe.setz,uTritt:oe.tritt,uWelle:oe.welle,uSatt:oe.satt,uAuslauf:oe.auslauf,uTr:{value:new Nn(...Ye)}},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vec3 nv = normalMatrix * normal, bv = -mv.xyz; vNdv = abs(dot(nv / max(length(nv), 1e-6), bv / max(length(bv), 1e-6))); gl_Position = projectionMatrix * mv; }`,fragmentShader:hS+`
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
        ${N?`c *= mix(1.0, ${N[2].toFixed(4)}, smoothstep(${N[0].toFixed(4)}, ${N[1].toFixed(4)}, s));`:""}
        float sicht = da * uHell * smoothstep(${x[0].toFixed(3)}, ${x[1].toFixed(3)}, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); c *= sicht;
        float zu = uDeckt; if (s > uTr.x && s < uTr.w) zu = max(zu, mod(s - uTr.x, uTr.y) < uTr.z ? uSetz : uTritt);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${nt?"clamp(zu * kante * sicht, 0.0, 1.0)":"1.0"}); }`}));return Re.name="Lichtbahnen",Re.frustumCulled=!1,Re.renderOrder=o,(a||i.szene).add(Re),{netz:Re,wert:oe}}function Av(i,{ab:e,laenge:t=2.4}){let{szene:n,BAHN_X:r}=i,s=-(e+.3),a=s-t,o=-.03,l=new Jn;l.setAttribute("position",new Jt(new Float32Array([-200,a,o,200,a,o,-200,s,o,200,s,o,-200,s,160,200,s,160]),3)),l.setAttribute("dicht",new Jt(new Float32Array([0,0,1,1,1,1]),1)),l.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let f=new bn(l,new jt({transparent:!0,depthTest:!1,depthWrite:!1,side:gi,uniforms:{uAn:{value:0}},vertexShader:"attribute float dicht; varying float vD; void main() { vD = dicht; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; varying float vD; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.0, 1.0, vD) * uAn); }"}));return f.name="Vorhang",f.position.x=r,f.renderOrder=29,f.frustumCulled=!1,f.visible=!1,n.add(f),{setze(u){let v=vi(u,0,1);f.visible=v>.001,f.material.uniforms.uAn.value=v}}}function Rv(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=vi(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var Bm=[[.034,52.386,66.674,9.552],[16.702,35.086,50.006,9.549],[33.368,17.782,33.34,9.552],[50.039,.48,16.669,9.552]],Cv=[[[0,51.505],[66.683,51.505],[66.683,45.528],[16.7,45.528]],[[16.638,34.187],[66.667,34.187],[66.667,28.21],[33.338,28.21]],[[33.339,16.899],[66.708,16.899],[66.708,10.922],[50.039,10.922]]],Pv=["M77.511,0h7.887l7.891,16.65L101.178,0h7.888v38.057h-9.017v-16.65l-6.761,14.267l-6.763-14.267v16.65 h-9.015V0z","M113.824,0h9.515v38.144h-9.515V0z","M128.094,0h16.651c1.983,0,3.667,0.696,5.053,2.081c1.391,1.389,2.085,3.074,2.085,5.055v23.784 c0,1.982-0.695,3.666-2.085,5.053c-1.385,1.388-3.07,2.085-5.053,2.085h-16.651V0z M142.368,7.135h-4.76v23.784h4.76V7.135z","M156.637,0h16.652c1.983,0,3.665,0.696,5.053,2.081c1.385,1.389,2.08,3.074,2.08,5.055v23.784 c0,1.982-0.695,3.666-2.08,5.053c-1.388,1.388-3.07,2.085-5.053,2.085h-16.652V0z M170.909,7.135h-4.757v23.784h4.757V7.135z","M185.181,0h21.405v7.135h-11.892v7.134h11.892v7.137h-11.892v9.512h11.892v7.138h-21.405V0z","M210.011,0h8.322l8.326,16.65V0h9.514v38.057h-8.326l-8.324-16.65v16.65h-9.512V0z","M240.93,0h16.649c1.981,0,3.668,0.696,5.053,2.081c1.388,1.389,2.081,3.074,2.081,5.055v23.784 c0,1.982-0.693,3.666-2.081,5.053c-1.385,1.388-3.071,2.085-5.053,2.085H240.93V0z M255.202,7.135h-4.76v23.784h4.76V7.135z","M269.471,7.135c0-1.981,0.692-3.666,2.082-5.055C272.941,0.696,274.626,0,276.608,0h9.513 c1.983,0,3.666,0.696,5.054,2.081c1.387,1.389,2.082,3.074,2.082,5.055v23.784c0,1.982-0.695,3.666-2.082,5.053 c-1.388,1.388-3.07,2.085-5.054,2.085h-9.513c-1.982,0-3.667-0.697-5.056-2.085c-1.39-1.387-2.082-3.07-2.082-5.053V7.135z M283.743,7.135h-4.758v23.784h4.758V7.135z","M298.014,0h16.649c1.979,0,3.667,0.696,5.055,2.081c1.388,1.389,2.079,3.074,2.079,5.055v11.893 c0,1.288-0.47,2.404-1.411,3.346c-0.944,0.938-2.056,1.41-3.344,1.41l7.155,14.245h-9.517l-7.152-14.245v14.272h-9.515V0z M312.283,7.135h-4.755v9.515h4.755V7.135z","M326.558,0h19.026v7.135h-9.514v9.515h9.514v7.134h-9.514v14.272h-9.513V0z"],Lv=["M85,51.574h-3v10.391h-1.568V51.574h-2.938v-1.196H85V51.574z","M87.8,50.136v1.345h-1.52v-1.345H87.8z M87.8,61.965h-1.52v-8.53h1.52V61.965z","M96.364,59.6c0,0.499-0.055,0.908-0.163,1.227c-0.107,0.318-0.286,0.57-0.537,0.757c-0.249,0.188-0.553,0.316-0.91,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.319,0-0.574-0.003-0.767-0.008c-0.194-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.454-0.053-0.603-0.097s-0.309-0.104-0.482-0.179c-0.172-0.075-0.307-0.172-0.404-0.287 c-0.099-0.117-0.191-0.256-0.279-0.417c-0.086-0.161-0.148-0.352-0.185-0.571c-0.035-0.22-0.053-0.471-0.053-0.751l1.196-0.311 c0.045,0.591,0.099,0.964,0.162,1.119c0.092,0.213,0.285,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.396,0.069 c0.427,0,0.744-0.02,0.953-0.059c0.209-0.038,0.349-0.112,0.42-0.221c0.206-0.172,0.31-0.754,0.31-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.062-0.107-0.137-0.188-0.224-0.242c-0.088-0.054-0.209-0.101-0.366-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.206-0.022-0.37-0.039-0.494-0.056 c-0.375-0.042-0.683-0.081-0.917-0.121c-0.237-0.037-0.476-0.097-0.719-0.174c-0.241-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.261-0.263-0.375-0.443c-0.113-0.183-0.192-0.401-0.238-0.653c-0.047-0.254-0.069-0.558-0.069-0.909 c0-0.375,0.038-0.691,0.116-0.949c0.078-0.26,0.19-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.613-0.401 c0.26-0.096,0.552-0.163,0.875-0.202c0.324-0.039,0.719-0.059,1.188-0.059c0.294,0,0.534,0.004,0.722,0.012 c0.188,0.008,0.394,0.026,0.618,0.055c0.223,0.028,0.404,0.068,0.543,0.12c0.14,0.053,0.279,0.125,0.421,0.218 c0.14,0.093,0.25,0.209,0.327,0.347c0.077,0.137,0.14,0.306,0.19,0.501c0.047,0.198,0.071,0.423,0.071,0.678l-1.032,0.318 c-0.021-0.202-0.04-0.362-0.058-0.479c-0.018-0.116-0.058-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.193-0.21 s-0.181-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.657,0-1.103,0.065-1.337,0.197c-0.234,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.304,0.648 c0.204,0.091,0.748,0.194,1.633,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.354,0.042,0.636,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.66,0.143c0.231,0.061,0.408,0.13,0.528,0.21c0.121,0.08,0.243,0.184,0.363,0.309 c0.12,0.124,0.208,0.277,0.262,0.458c0.055,0.182,0.098,0.392,0.132,0.63S96.364,59.274,96.364,59.6z","M104.68,55.892l-1.249,0.21l-0.163-1.081c-0.042-0.25-0.091-0.408-0.146-0.476c-0.134-0.154-0.503-0.243-1.111-0.263 c-0.145-0.007-0.303-0.008-0.479-0.008c-0.7,0-1.158,0.038-1.374,0.116c-0.237,0.042-0.408,0.278-0.517,0.708 c-0.108,0.43-0.162,0.956-0.162,1.578l0.008,1.345c0,0.188,0,0.443,0,0.771c0,0.426,0,0.725,0,0.898 c0,0.173,0.023,0.371,0.07,0.591c0.046,0.22,0.098,0.357,0.158,0.412c0.06,0.054,0.17,0.117,0.335,0.19 c0.165,0.072,0.341,0.111,0.529,0.116c0.187,0.006,0.459,0.008,0.814,0.008c0.277,0,0.518-0.01,0.721-0.031 c0.204-0.021,0.375-0.045,0.517-0.073c0.141-0.028,0.258-0.077,0.347-0.147c0.091-0.071,0.161-0.134,0.209-0.191 c0.048-0.057,0.085-0.146,0.111-0.267c0.027-0.124,0.043-0.229,0.051-0.315c0.008-0.089,0.017-0.223,0.028-0.401 c0.01-0.18,0.022-0.33,0.039-0.455l1.264,0.218c-0.03,0.404-0.066,0.729-0.103,0.973c-0.039,0.243-0.104,0.479-0.193,0.707 c-0.091,0.229-0.204,0.4-0.339,0.518c-0.137,0.117-0.325,0.222-0.564,0.314c-0.24,0.094-0.517,0.154-0.833,0.183 c-0.316,0.03-0.71,0.043-1.185,0.043c-0.338,0-0.644-0.011-0.913-0.031c-0.271-0.021-0.516-0.063-0.737-0.128 c-0.221-0.063-0.415-0.128-0.579-0.188c-0.165-0.059-0.311-0.164-0.435-0.314c-0.127-0.15-0.232-0.279-0.318-0.388 c-0.084-0.109-0.154-0.286-0.211-0.529c-0.057-0.244-0.101-0.451-0.132-0.622c-0.03-0.172-0.053-0.432-0.069-0.782 c-0.016-0.35-0.025-0.646-0.027-0.89c-0.003-0.244-0.004-0.597-0.004-1.058c0-0.416,0.008-0.774,0.022-1.077 c0.016-0.304,0.047-0.595,0.093-0.871c0.046-0.278,0.107-0.509,0.181-0.692s0.174-0.356,0.301-0.518 c0.126-0.161,0.269-0.288,0.432-0.381c0.162-0.093,0.362-0.174,0.602-0.242c0.239-0.066,0.501-0.111,0.786-0.138 s0.619-0.04,1-0.04c0.488,0,0.897,0.024,1.229,0.073c0.332,0.05,0.625,0.132,0.884,0.245c0.256,0.114,0.46,0.276,0.609,0.486 c0.148,0.21,0.264,0.467,0.347,0.771C104.609,55.07,104.659,55.444,104.68,55.892z","M113.459,61.965h-1.521v-5.18c0-0.186,0.004-0.422,0.012-0.707s0.012-0.475,0.012-0.568c0-0.26-0.02-0.458-0.059-0.598 c-0.038-0.142-0.126-0.267-0.266-0.375c-0.139-0.108-0.334-0.18-0.586-0.218c-0.251-0.035-0.597-0.054-1.034-0.054 c-0.205,0-0.4,0.013-0.582,0.035c-0.183,0.023-0.356,0.062-0.521,0.116c-0.166,0.055-0.299,0.131-0.401,0.229 c-0.102,0.1-0.159,0.217-0.169,0.352c-0.073,0.933-0.109,1.772-0.109,2.52v4.448h-1.527V50.408l1.527-0.125v3.795 c0.37-0.591,1.138-0.886,2.299-0.886c0.303,0.007,0.578,0.024,0.822,0.059c0.244,0.034,0.462,0.074,0.652,0.119 c0.191,0.049,0.357,0.114,0.502,0.196c0.144,0.082,0.267,0.168,0.37,0.256c0.103,0.089,0.19,0.198,0.262,0.331 c0.072,0.132,0.128,0.26,0.169,0.384c0.042,0.125,0.074,0.277,0.096,0.46c0.024,0.181,0.04,0.351,0.047,0.509 c0.008,0.158,0.012,0.352,0.012,0.58c0,0.099-0.001,0.258-0.004,0.478c-0.002,0.221-0.004,0.391-0.004,0.51V61.965z","M117.394,61.965h-1.521V50.408l1.521-0.125V61.965z","M126.444,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.025,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.442,0.688c0.271,0.112,0.795,0.167,1.579,0.167c0.293,0,0.545-0.012,0.756-0.036 c0.21-0.022,0.382-0.063,0.513-0.123s0.234-0.116,0.309-0.172c0.074-0.054,0.128-0.139,0.166-0.256 c0.036-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.031-0.364c0.01-0.165,0.024-0.298,0.038-0.401l1.182,0.218 c-0.012,0.363-0.038,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.098,0.192-0.213,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.541,0.276s-0.476,0.121-0.748,0.144c-0.273,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.963-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.976-0.223c-0.271-0.089-0.492-0.231-0.667-0.432 c-0.175-0.2-0.313-0.391-0.414-0.572c-0.1-0.181-0.173-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.026-1.672c0.019-0.398,0.07-0.8,0.151-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.396,0,0.738,0.012,1.025,0.036c0.288,0.022,0.554,0.071,0.794,0.142 c0.243,0.074,0.441,0.157,0.599,0.25c0.157,0.094,0.295,0.231,0.416,0.412c0.121,0.183,0.214,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C126.438,56.676,126.444,57.087,126.444,57.579z M121.097,56.87h3.827c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.154-0.528-0.404-0.635 c-0.25-0.105-0.706-0.158-1.37-0.158c-0.735,0-1.201,0.041-1.395,0.125c-0.088,0.025-0.165,0.07-0.229,0.135 s-0.116,0.157-0.157,0.276s-0.075,0.229-0.097,0.335c-0.023,0.103-0.041,0.247-0.054,0.431c-0.013,0.184-0.021,0.326-0.027,0.428 c-0.005,0.101-0.009,0.256-0.011,0.462C121.098,56.659,121.097,56.798,121.097,56.87z","M132.276,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.557-0.037c-0.365,0-0.66,0.035-0.886,0.107 c-0.226,0.072-0.397,0.197-0.513,0.373c-0.117,0.177-0.192,0.378-0.231,0.604c-0.039,0.225-0.059,0.528-0.059,0.906 c0,0.212,0.01,0.523,0.028,0.934c0.018,0.409,0.027,0.702,0.027,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.711-0.308,1.166-0.308C132.042,53.216,132.157,53.225,132.276,53.238z","M140.531,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.443,0.688c0.27,0.112,0.795,0.167,1.578,0.167c0.293,0,0.544-0.012,0.756-0.036 c0.211-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.309-0.172c0.075-0.054,0.129-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.009-0.079,0.019-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.18,0.218 c-0.01,0.363-0.036,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.207,0.663c-0.098,0.192-0.214,0.344-0.348,0.455 c-0.133,0.112-0.314,0.204-0.54,0.276c-0.226,0.072-0.475,0.121-0.749,0.144c-0.272,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.961-0.028-1.342-0.088s-0.706-0.135-0.976-0.223c-0.27-0.089-0.492-0.231-0.667-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.172-0.448-0.218-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.027-1.672c0.019-0.398,0.069-0.8,0.15-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.344-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.966-0.299 c0.369-0.044,0.84-0.066,1.411-0.066c0.396,0,0.738,0.012,1.026,0.036c0.288,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.599,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.12,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C140.525,56.676,140.531,57.087,140.531,57.579z M135.185,56.87h3.826c-0.011-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.157-0.528-0.406-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 s-0.117,0.157-0.159,0.276c-0.042,0.119-0.073,0.229-0.095,0.335c-0.023,0.103-0.042,0.247-0.054,0.431 c-0.013,0.184-0.022,0.326-0.028,0.428c-0.005,0.101-0.009,0.256-0.011,0.462C135.185,56.659,135.185,56.798,135.185,56.87z","M144.18,50.136v1.345h-1.521v-1.345H144.18z M144.18,61.965h-1.521v-8.53h1.521V61.965z","M160.643,61.965h-1.567V50.378h1.567V61.965z","M169.846,61.965h-1.52v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.059-0.202-0.113-0.304c-0.053-0.102-0.11-0.17-0.166-0.207 c-0.056-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.217-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.432-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.5,0.104-0.674,0.184c-0.175,0.079-0.311,0.188-0.405,0.327 c-0.095,0.139-0.161,0.292-0.198,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.022,0.604,0.022,0.812v4.55h-1.52v-8.53h1.39l0.146,0.956c0.134-0.426,0.429-0.732,0.887-0.919 s1.003-0.279,1.636-0.279c0.299,0,0.562,0.018,0.794,0.055c0.232,0.037,0.438,0.097,0.617,0.183 c0.18,0.086,0.335,0.183,0.467,0.291c0.131,0.109,0.241,0.253,0.332,0.433c0.089,0.178,0.164,0.361,0.22,0.549 c0.057,0.187,0.101,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836s0.016,0.608,0.016,0.993V61.965z","M178.879,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798s-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.058-0.202-0.112-0.304c-0.054-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.216-0.053-0.324-0.057c-0.108-0.006-0.252-0.009-0.432-0.009 c-0.391,0-0.725,0.022-0.999,0.065c-0.275,0.045-0.501,0.104-0.675,0.184s-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.055,0.364-0.055,0.604c0,0.135,0.008,0.369,0.024,0.704 c0.015,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.133-0.426,0.429-0.732,0.886-0.919 c0.458-0.187,1.003-0.279,1.635-0.279c0.3,0,0.563,0.018,0.796,0.055c0.231,0.037,0.437,0.097,0.616,0.183 c0.181,0.086,0.338,0.183,0.467,0.291c0.132,0.109,0.243,0.253,0.333,0.433c0.089,0.178,0.162,0.361,0.22,0.549 c0.055,0.187,0.099,0.42,0.13,0.698c0.031,0.281,0.051,0.559,0.062,0.836c0.01,0.277,0.014,0.608,0.014,0.993V61.965z","M187.86,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.204c0.005,0.752,0.026,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.443,0.688c0.271,0.112,0.796,0.167,1.578,0.167c0.293,0,0.545-0.012,0.755-0.036 c0.21-0.022,0.381-0.063,0.514-0.123c0.131-0.06,0.234-0.116,0.309-0.172c0.073-0.054,0.129-0.139,0.166-0.256 c0.035-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.181,0.218 c-0.011,0.363-0.038,0.67-0.078,0.923c-0.042,0.251-0.11,0.472-0.209,0.663c-0.097,0.192-0.211,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.54,0.276c-0.227,0.072-0.475,0.121-0.75,0.144c-0.272,0.023-0.608,0.035-1.009,0.035 c-0.515,0-0.961-0.028-1.344-0.088c-0.379-0.06-0.704-0.135-0.976-0.223c-0.269-0.089-0.493-0.231-0.666-0.432 c-0.175-0.2-0.313-0.391-0.413-0.572c-0.102-0.181-0.174-0.448-0.22-0.801c-0.047-0.353-0.077-0.673-0.089-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.069-0.8,0.151-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.395,0,0.738,0.012,1.026,0.036c0.287,0.022,0.552,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.598,0.25c0.157,0.094,0.295,0.231,0.417,0.412c0.121,0.183,0.213,0.369,0.277,0.564 c0.063,0.193,0.117,0.452,0.158,0.774c0.042,0.321,0.067,0.646,0.078,0.975C187.854,56.676,187.86,57.087,187.86,57.579z M182.515,56.87h3.826c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.155-0.528-0.404-0.635 c-0.249-0.105-0.706-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.087,0.025-0.165,0.07-0.229,0.135 c-0.062,0.064-0.116,0.157-0.158,0.276c-0.041,0.119-0.073,0.229-0.096,0.335c-0.024,0.103-0.042,0.247-0.055,0.431 c-0.012,0.184-0.022,0.326-0.027,0.428c-0.004,0.101-0.008,0.256-0.01,0.462C182.515,56.659,182.515,56.798,182.515,56.87z","M196.609,61.965h-1.521v-5.163c0-0.333-0.002-0.599-0.003-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.038-0.354-0.058-0.454c-0.02-0.102-0.058-0.202-0.112-0.304c-0.053-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.14-0.07-0.247-0.104c-0.109-0.033-0.216-0.053-0.324-0.057c-0.109-0.006-0.252-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.274,0.045-0.5,0.104-0.675,0.184c-0.174,0.079-0.31,0.188-0.404,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.147,0.956c0.133-0.426,0.428-0.732,0.886-0.919 c0.459-0.187,1.003-0.279,1.637-0.279c0.298,0,0.562,0.018,0.795,0.055c0.23,0.037,0.436,0.097,0.616,0.183 c0.18,0.086,0.337,0.183,0.467,0.291c0.131,0.109,0.243,0.253,0.333,0.433c0.09,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.1,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M205.172,61.965h-1.203l-0.248-1.221c-0.155,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.993,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.786-0.509c-0.196-0.237-0.331-0.529-0.405-0.874 c-0.075-0.345-0.112-0.79-0.112-1.334c0-0.243,0.042-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489 c0.146-0.135,0.341-0.252,0.586-0.351c0.244-0.098,0.497-0.177,0.76-0.232c0.262-0.059,0.58-0.103,0.953-0.137 c0.374-0.033,0.737-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311c0-0.263-0.123-0.446-0.37-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031c-0.221,0.02-0.39,0.081-0.505,0.182 c-0.116,0.102-0.183,0.2-0.201,0.299c-0.019,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.012-0.083-0.017-0.204-0.017-0.365c0-0.348,0.051-0.642,0.15-0.883c0.1-0.241,0.23-0.43,0.391-0.567 c0.158-0.138,0.377-0.246,0.654-0.324c0.279-0.076,0.553-0.126,0.826-0.146c0.272-0.022,0.611-0.032,1.02-0.032 c0.616,0,1.118,0.048,1.503,0.145c0.386,0.096,0.702,0.268,0.949,0.518c0.248,0.248,0.417,0.565,0.513,0.952 c0.095,0.387,0.143,0.889,0.143,1.513V61.965z M203.652,59.523v-1.33c-1.014,0-1.792,0.038-2.338,0.116 c-0.544,0.078-0.908,0.185-1.091,0.322c-0.183,0.138-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.127,0.191,0.521,0.287,1.179,0.287c0.561,0,1.016-0.067,1.366-0.202 c0.35-0.135,0.592-0.306,0.729-0.516C203.553,60.088,203.632,59.829,203.652,59.523z","M214.198,61.973h-1.403l-0.14-1.098c-0.133,0.41-0.426,0.714-0.876,0.911c-0.449,0.196-0.999,0.295-1.646,0.295 c-0.442,0-0.815-0.043-1.119-0.132c-0.303-0.087-0.558-0.216-0.761-0.385c-0.202-0.168-0.359-0.404-0.47-0.708 c-0.11-0.304-0.188-0.643-0.23-1.019c-0.045-0.377-0.067-0.844-0.067-1.403v-5h1.52v4.953c0,0.114,0,0.267-0.003,0.463 c-0.003,0.194-0.004,0.329-0.004,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.038,0.308,0.08,0.458 c0.045,0.15,0.104,0.262,0.174,0.331c0.072,0.069,0.18,0.133,0.325,0.19c0.143,0.057,0.31,0.093,0.497,0.108 c0.187,0.016,0.428,0.023,0.721,0.023c0.33,0,0.61-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.069-0.129,0.115-0.256,0.135-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.003-0.246-0.003-0.318v-5.552h1.535V61.973z","M222.685,59.6c0,0.499-0.053,0.908-0.162,1.227c-0.107,0.318-0.287,0.57-0.535,0.757c-0.25,0.188-0.554,0.316-0.912,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.32,0-0.574-0.003-0.767-0.008c-0.193-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.453-0.053-0.603-0.097c-0.149-0.044-0.309-0.104-0.482-0.179c-0.172-0.075-0.308-0.172-0.404-0.287 c-0.098-0.117-0.191-0.256-0.278-0.417s-0.149-0.352-0.185-0.571c-0.036-0.22-0.054-0.471-0.054-0.751l1.195-0.311 c0.045,0.591,0.1,0.964,0.162,1.119c0.092,0.213,0.284,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.397,0.069 c0.426,0,0.743-0.02,0.952-0.059c0.208-0.038,0.349-0.112,0.421-0.221c0.205-0.172,0.308-0.754,0.308-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.06-0.107-0.135-0.188-0.223-0.242c-0.088-0.054-0.209-0.101-0.367-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.207-0.022-0.371-0.039-0.495-0.056 c-0.375-0.042-0.682-0.081-0.917-0.121c-0.237-0.037-0.477-0.097-0.719-0.174c-0.24-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.262-0.263-0.375-0.443c-0.113-0.183-0.193-0.401-0.238-0.653c-0.046-0.254-0.07-0.558-0.07-0.909 c0-0.375,0.039-0.691,0.115-0.949c0.078-0.26,0.191-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.612-0.401 c0.26-0.096,0.552-0.163,0.876-0.202c0.324-0.039,0.72-0.059,1.188-0.059c0.293,0,0.535,0.004,0.721,0.012 c0.188,0.008,0.394,0.026,0.617,0.055c0.225,0.028,0.405,0.068,0.545,0.12c0.139,0.053,0.278,0.125,0.42,0.218 c0.14,0.093,0.25,0.209,0.328,0.347c0.079,0.137,0.14,0.306,0.189,0.501c0.048,0.198,0.073,0.423,0.073,0.678l-1.033,0.318 c-0.021-0.202-0.042-0.362-0.058-0.479c-0.019-0.116-0.059-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.194-0.21 c-0.067-0.041-0.182-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.658,0-1.104,0.065-1.338,0.197c-0.233,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.305,0.648 c0.203,0.091,0.747,0.194,1.632,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.355,0.042,0.638,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.659,0.143c0.232,0.061,0.408,0.13,0.528,0.21c0.122,0.08,0.243,0.184,0.362,0.309 c0.122,0.124,0.209,0.277,0.264,0.458c0.053,0.182,0.097,0.392,0.131,0.63S222.685,59.274,222.685,59.6z","M231.556,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.016,0.541-0.031,0.848 c-0.017,0.306-0.039,0.556-0.069,0.75c-0.031,0.195-0.073,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.193,0.532 c-0.077,0.135-0.169,0.271-0.279,0.412c-0.106,0.14-0.232,0.248-0.378,0.327c-0.145,0.077-0.308,0.149-0.495,0.217 c-0.184,0.067-0.392,0.114-0.623,0.14c-0.231,0.026-0.489,0.039-0.772,0.039c-1.348,0-2.167-0.396-2.46-1.189l-0.139,1.073h-1.39 V50.152l1.52-0.125v4.348c0.171-0.404,0.442-0.703,0.819-0.896c0.375-0.191,0.883-0.287,1.526-0.287 c0.349,0,0.664,0.022,0.946,0.066c0.28,0.045,0.523,0.116,0.732,0.213c0.208,0.099,0.39,0.21,0.544,0.331 c0.153,0.122,0.283,0.277,0.386,0.467c0.102,0.189,0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.15,0.696 c0.037,0.271,0.06,0.532,0.07,0.781C231.551,56.568,231.556,56.866,231.556,57.214z M230.036,56.047c0-0.223,0-0.391-0.003-0.502 s-0.014-0.242-0.032-0.393s-0.042-0.257-0.073-0.319c-0.03-0.062-0.078-0.135-0.143-0.222c-0.063-0.085-0.142-0.143-0.23-0.176 c-0.09-0.029-0.206-0.062-0.348-0.096c-0.141-0.034-0.3-0.055-0.474-0.062c-0.175-0.009-0.385-0.013-0.633-0.013 c-0.519,0-0.925,0.038-1.214,0.113c-0.292,0.075-0.501,0.2-0.629,0.376c-0.094,0.177-0.14,0.577-0.14,1.199v3.919 c0,0.425,0.15,0.721,0.448,0.89s0.813,0.253,1.543,0.253c0.725,0,1.224-0.064,1.497-0.193c0.292-0.104,0.438-0.628,0.438-1.571 L230.036,56.047z","M239.812,61.965h-1.204l-0.247-1.221c-0.154,0.533-0.433,0.89-0.837,1.069c-0.404,0.18-0.992,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.787-0.509c-0.195-0.237-0.33-0.529-0.405-0.874 c-0.074-0.345-0.111-0.79-0.111-1.334c0-0.243,0.043-0.462,0.126-0.653c0.085-0.191,0.202-0.354,0.348-0.489 s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232c0.261-0.059,0.581-0.103,0.953-0.137 c0.373-0.033,0.737-0.057,1.092-0.066s0.768-0.016,1.242-0.016v-2.311c0-0.263-0.125-0.446-0.371-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.997,0.031c-0.22,0.02-0.389,0.081-0.503,0.182 c-0.117,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.011-0.083-0.016-0.204-0.016-0.365c0-0.348,0.049-0.642,0.149-0.883c0.101-0.241,0.23-0.43,0.391-0.567 c0.159-0.138,0.377-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.825-0.146c0.273-0.022,0.612-0.032,1.019-0.032 c0.617,0,1.119,0.048,1.504,0.145c0.385,0.096,0.703,0.268,0.948,0.518c0.249,0.248,0.418,0.565,0.513,0.952 s0.144,0.889,0.144,1.513V61.965z M238.292,59.523v-1.33c-1.015,0-1.792,0.038-2.339,0.116c-0.544,0.078-0.908,0.185-1.091,0.322 c-0.184,0.138-0.274,0.331-0.274,0.58c0,0.01,0,0.026,0,0.046c0,0.789,0.065,1.278,0.192,1.471 c0.129,0.191,0.522,0.287,1.18,0.287c0.562,0,1.017-0.067,1.366-0.202s0.592-0.306,0.729-0.516 C238.192,60.088,238.271,59.829,238.292,59.523z","M248.838,61.973h-1.404l-0.14-1.098c-0.133,0.41-0.426,0.714-0.875,0.911c-0.45,0.196-0.999,0.295-1.647,0.295 c-0.442,0-0.814-0.043-1.117-0.132c-0.305-0.087-0.558-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.472-0.708 c-0.108-0.304-0.186-0.643-0.229-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.002,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.08,0.458 c0.044,0.15,0.102,0.262,0.173,0.331c0.072,0.069,0.181,0.133,0.325,0.19c0.144,0.057,0.31,0.093,0.496,0.108 c0.188,0.016,0.43,0.023,0.723,0.023c0.328,0,0.609-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.134-0.074,0.236-0.177,0.306-0.308c0.068-0.129,0.113-0.256,0.134-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.002-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.535V61.973z","M269.858,51.574h-3v10.391h-1.567V51.574h-2.938v-1.196h7.505V51.574z","M274.843,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.555-0.037c-0.366,0-0.662,0.035-0.888,0.107 c-0.227,0.072-0.397,0.197-0.514,0.373c-0.115,0.177-0.192,0.378-0.231,0.604c-0.037,0.225-0.057,0.528-0.057,0.906 c0,0.212,0.008,0.523,0.027,0.934c0.018,0.409,0.025,0.702,0.025,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.714-0.308,1.165-0.308C274.607,53.216,274.725,53.225,274.843,53.238z","M283.099,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.204c0.005,0.752,0.025,1.576,0.062,2.473 c0.026,0.348,0.173,0.576,0.443,0.688c0.27,0.112,0.796,0.167,1.577,0.167c0.294,0,0.545-0.012,0.757-0.036 c0.21-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.167-0.256 c0.035-0.115,0.059-0.215,0.07-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.022-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.213,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.272,0.023-0.609,0.035-1.01,0.035 c-0.515,0-0.962-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.975-0.223c-0.271-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.413-0.572c-0.101-0.181-0.172-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.068-0.8,0.15-1.201 s0.192-0.692,0.331-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.594-0.254,0.965-0.299 c0.371-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.026,0.036c0.286,0.022,0.552,0.071,0.793,0.142 c0.242,0.074,0.442,0.157,0.599,0.25c0.156,0.094,0.296,0.231,0.417,0.412c0.119,0.183,0.213,0.369,0.278,0.564 c0.063,0.193,0.116,0.452,0.158,0.774c0.04,0.321,0.066,0.646,0.077,0.975C283.093,56.676,283.099,57.087,283.099,57.579z M277.752,56.87h3.826c-0.012-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.155-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.2,0.041-1.397,0.125c-0.087,0.025-0.163,0.07-0.228,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.095,0.335c-0.024,0.103-0.042,0.247-0.055,0.431s-0.021,0.326-0.027,0.428 c-0.005,0.101-0.01,0.256-0.011,0.462C277.752,56.659,277.752,56.798,277.752,56.87z","M292.093,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.053,0.662-0.102,0.988 c-0.048,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.22,0.403-0.371,0.588c-0.151,0.184-0.339,0.324-0.56,0.423 c-0.221,0.098-0.481,0.174-0.779,0.23c-0.298,0.053-0.645,0.08-1.042,0.08c-1.356,0-2.134-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.381l0.146,0.94c0.315-0.788,1.139-1.183,2.47-1.183c0.272,0,0.521,0.012,0.745,0.036 c0.224,0.022,0.426,0.065,0.608,0.128s0.344,0.129,0.485,0.201c0.143,0.072,0.269,0.173,0.379,0.301 c0.109,0.126,0.205,0.256,0.282,0.384c0.077,0.13,0.143,0.295,0.196,0.494c0.055,0.199,0.098,0.396,0.132,0.588 c0.032,0.191,0.059,0.425,0.076,0.702c0.019,0.277,0.03,0.545,0.035,0.801C292.09,57.084,292.093,57.395,292.093,57.758z M290.573,57.252c-0.011-1.041-0.026-1.732-0.047-2.068c-0.021-0.363-0.155-0.606-0.404-0.731s-0.742-0.187-1.478-0.187 c-0.932,0-1.527,0.151-1.79,0.451c-0.145,0.213-0.216,0.833-0.216,1.858c0,0.208,0.004,0.517,0.012,0.925 c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699c-0.013,0.286-0.02,0.482-0.02,0.592 c0,0.315,0.049,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.601,0.432c0.301,0.106,0.725,0.159,1.27,0.159 c0.751,0,1.257-0.062,1.52-0.187c0.283-0.135,0.425-0.832,0.425-2.092c0-0.191-0.003-0.457-0.009-0.793 C290.576,57.607,290.573,57.377,290.573,57.252z","M301.173,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.051,0.662-0.101,0.988 c-0.049,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.221,0.403-0.372,0.588c-0.151,0.184-0.338,0.324-0.559,0.423 c-0.222,0.098-0.479,0.174-0.78,0.23c-0.298,0.053-0.646,0.08-1.041,0.08c-1.357,0-2.135-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.382l0.146,0.94c0.315-0.788,1.138-1.183,2.47-1.183c0.271,0,0.521,0.012,0.743,0.036 c0.225,0.022,0.429,0.065,0.61,0.128c0.183,0.062,0.344,0.129,0.486,0.201c0.142,0.072,0.267,0.173,0.377,0.301 c0.11,0.126,0.205,0.256,0.283,0.384c0.076,0.13,0.143,0.295,0.196,0.494s0.098,0.396,0.131,0.588 c0.034,0.191,0.058,0.425,0.077,0.702c0.018,0.277,0.029,0.545,0.034,0.801C301.17,57.084,301.173,57.395,301.173,57.758z M299.653,57.252c-0.011-1.041-0.025-1.732-0.047-2.068c-0.02-0.363-0.155-0.606-0.403-0.731 c-0.251-0.125-0.743-0.187-1.478-0.187c-0.932,0-1.528,0.151-1.79,0.451c-0.146,0.213-0.217,0.833-0.217,1.858 c0,0.208,0.004,0.517,0.012,0.925c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699 c-0.013,0.286-0.02,0.482-0.02,0.592c0,0.315,0.051,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.602,0.432 c0.301,0.106,0.723,0.159,1.27,0.159c0.749,0,1.256-0.062,1.52-0.187c0.282-0.135,0.424-0.832,0.424-2.092 c0-0.191-0.003-0.457-0.008-0.793C299.656,57.607,299.653,57.377,299.653,57.252z","M309.954,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.442,0.688s0.797,0.167,1.579,0.167c0.293,0,0.544-0.012,0.755-0.036 c0.212-0.022,0.382-0.063,0.514-0.123c0.129-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.01-0.079,0.021-0.202,0.031-0.364c0.01-0.165,0.021-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.042,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.214,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.271,0.023-0.608,0.035-1.011,0.035 c-0.515,0-0.961-0.028-1.343-0.088c-0.38-0.06-0.704-0.135-0.975-0.223c-0.27-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.171-0.448-0.218-0.801s-0.077-0.673-0.09-0.961 c-0.012-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.025-1.672c0.02-0.398,0.069-0.8,0.15-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.14-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.594-0.254,0.965-0.299 c0.37-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.025,0.036c0.287,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.442,0.157,0.6,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.119,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.117,0.452,0.159,0.774c0.04,0.321,0.066,0.646,0.076,0.975C309.947,56.676,309.954,57.087,309.954,57.579z M304.607,56.87h3.825c-0.011-0.663-0.036-1.27-0.076-1.818c-0.021-0.316-0.156-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.201,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.096,0.335c-0.023,0.103-0.041,0.247-0.054,0.431 c-0.014,0.184-0.021,0.326-0.027,0.428c-0.005,0.101-0.01,0.256-0.012,0.462C304.607,56.659,304.607,56.798,304.607,56.87z","M318.701,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.004-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.037-0.354-0.058-0.454c-0.021-0.102-0.058-0.202-0.111-0.304c-0.055-0.102-0.111-0.17-0.166-0.207 c-0.058-0.035-0.139-0.07-0.246-0.104c-0.109-0.033-0.218-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.499,0.104-0.674,0.184c-0.176,0.079-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.198,0.454c-0.034,0.163-0.053,0.364-0.053,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.021,0.604,0.021,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.135-0.426,0.43-0.732,0.888-0.919 c0.457-0.187,1.003-0.279,1.636-0.279c0.298,0,0.563,0.018,0.796,0.055c0.23,0.037,0.436,0.097,0.616,0.183 s0.336,0.183,0.467,0.291c0.132,0.109,0.24,0.253,0.332,0.433c0.089,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.101,0.42,0.132,0.698c0.03,0.281,0.05,0.559,0.061,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M328.013,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.017,0.541-0.032,0.848 c-0.015,0.306-0.037,0.556-0.067,0.75c-0.032,0.195-0.074,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.192,0.532 c-0.078,0.135-0.17,0.271-0.279,0.412c-0.106,0.14-0.233,0.248-0.377,0.327c-0.146,0.077-0.31,0.149-0.494,0.217 s-0.394,0.114-0.625,0.14c-0.23,0.026-0.488,0.039-0.771,0.039c-1.348,0-2.168-0.396-2.461-1.189l-0.138,1.073h-1.391V50.152 l1.521-0.125v4.348c0.17-0.404,0.441-0.703,0.818-0.896c0.375-0.191,0.885-0.287,1.527-0.287c0.35,0,0.664,0.022,0.944,0.066 c0.28,0.045,0.524,0.116,0.733,0.213c0.207,0.099,0.389,0.21,0.544,0.331c0.155,0.122,0.283,0.277,0.386,0.467 s0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.151,0.696c0.035,0.271,0.059,0.532,0.068,0.781 C328.008,56.568,328.013,56.866,328.013,57.214z M326.492,56.047c0-0.223-0.001-0.391-0.003-0.502 c-0.003-0.111-0.014-0.242-0.031-0.393c-0.017-0.15-0.042-0.257-0.073-0.319c-0.03-0.062-0.076-0.135-0.142-0.222 c-0.064-0.085-0.142-0.143-0.231-0.176c-0.09-0.029-0.205-0.062-0.348-0.096c-0.142-0.034-0.3-0.055-0.475-0.062 c-0.175-0.009-0.385-0.013-0.633-0.013c-0.52,0-0.924,0.038-1.214,0.113c-0.291,0.075-0.501,0.2-0.63,0.376 c-0.093,0.177-0.139,0.577-0.139,1.199v3.919c0,0.425,0.149,0.721,0.447,0.89s0.813,0.253,1.543,0.253 c0.726,0,1.225-0.064,1.497-0.193c0.293-0.104,0.438-0.628,0.438-1.571L326.492,56.047z","M336.268,61.965h-1.202l-0.248-1.221c-0.154,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.994,0.268-1.771,0.268 c-0.514,0-0.936-0.052-1.265-0.152s-0.591-0.271-0.788-0.509c-0.194-0.237-0.329-0.529-0.404-0.874s-0.111-0.79-0.111-1.334 c0-0.243,0.043-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232 c0.263-0.059,0.581-0.103,0.953-0.137c0.373-0.033,0.736-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311 c0-0.263-0.124-0.446-0.37-0.548c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031 c-0.222,0.02-0.391,0.081-0.505,0.182c-0.115,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.029,0.284-0.034,0.554 c-0.005,0.098-0.008,0.176-0.008,0.233l-1.18-0.048c-0.01-0.083-0.016-0.204-0.016-0.365c0-0.348,0.05-0.642,0.15-0.883 c0.1-0.241,0.229-0.43,0.39-0.567c0.159-0.138,0.378-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.824-0.146 c0.275-0.022,0.614-0.032,1.02-0.032c0.617,0,1.119,0.048,1.505,0.145c0.386,0.096,0.702,0.268,0.948,0.518 c0.249,0.248,0.419,0.565,0.513,0.952c0.097,0.387,0.144,0.889,0.144,1.513V61.965z M334.748,59.523v-1.33 c-1.013,0-1.793,0.038-2.337,0.116c-0.546,0.078-0.91,0.185-1.093,0.322s-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.128,0.191,0.522,0.287,1.181,0.287c0.56,0,1.015-0.067,1.364-0.202s0.593-0.306,0.729-0.516 C334.648,60.088,334.729,59.829,334.748,59.523z","M345.295,61.973h-1.405l-0.14-1.098c-0.133,0.41-0.424,0.714-0.875,0.911c-0.449,0.196-0.998,0.295-1.646,0.295 c-0.443,0-0.815-0.043-1.118-0.132c-0.304-0.087-0.557-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.47-0.708 s-0.188-0.643-0.231-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.001,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.081,0.458 c0.043,0.15,0.102,0.262,0.174,0.331c0.071,0.069,0.18,0.133,0.324,0.19c0.143,0.057,0.309,0.093,0.497,0.108 c0.188,0.016,0.428,0.023,0.721,0.023c0.328,0,0.61-0.023,0.84-0.069c0.233-0.047,0.416-0.108,0.55-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.068-0.129,0.113-0.256,0.135-0.38c0.02-0.125,0.03-0.28,0.03-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.536V61.973z"];var vl={b:.045,h:.04},Xu={ab:.012,d:.0176,unter:.2,luft:.03},zr={d:.18,lang:9.6},Ns=[4.2-9.5,4.2-7],Iv=.046;function Dv(i=2.75){let e=Math.ceil(i/.185-1e-9),t=i/e,n=.63-2*t;return{H:i,n:e,s:t,a:n,lauf:(e-1)*n,uf:4.2+(e-1)*n,neig:t/n}}var si=Dv(2.75);function Fv(i){let e=Dv(i),t=Math.round(e.s*1e3)/10,n=Math.round((.63*100-2*t)*10)/10,r=s=>s.toFixed(1).replace(".",",");return{H:(Math.round(i*100)/100).toFixed(2).replace(".",","),n:e.n,s:r(t),a:r(n)}}var fS=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function Gf(i){let e=[1,3,5].map(r=>fS(parseInt(i.slice(r,r+2),16)/255)),t=r=>{let s=Math.min(...r),a=s<.08?s-6.25*s*s:.04;r=r.map(u=>u-a);let o=Math.max(...r);if(o<.76)return r;let l=1-.0576/(o+.24-.76);r=r.map(u=>u*l/o);let f=1-1/(.15*(o-l)+1);return r.map(u=>ri(u,l,f))},n=e.slice();for(let r=0;r<80;r++){let s=t(n);n=n.map((a,o)=>Math.max(0,a+(e[o]-s[o])*.7))}return ar(n[0],n[1],n[2])}function km(i,e,{u:t,z:n,breite:r,order:s=62}){let a=r/345.584,o=8,l=Ev(Math.round(345.584*o)+16,Math.round(64.975*o)+16,R=>{R.translate(8,8),R.scale(o,o),R.globalCompositeOperation="lighter",R.fillStyle="#ff0000",Bm.forEach(x=>R.fillRect(...x)),Lv.forEach(x=>R.fill(new Path2D(x))),R.fillStyle="#00ff00",Cv.forEach(x=>{R.beginPath(),x.forEach((p,H)=>H?R.lineTo(p[0],p[1]):R.moveTo(p[0],p[1])),R.closePath(),R.fill()}),R.fillStyle="#0000ff",Pv.forEach(x=>R.fill(new Path2D(x)))},!1);l.generateMipmaps=!0,l.minFilter=ys,l.anisotropy=8;let f=R=>({value:R}),u={stufen:f(0),tritt:f(0),wort:f(0),unter:f(0),hell:f(0),da:f(0),sonne:f(0),kantig:f(0),licht:f(0)},v=new Kr;v.name="Tafel",v.matrixAutoUpdate=!1,v.visible=!1,i.szene.add(v);let _={tL:{value:l},uStufen:u.stufen,uTritt:u.tritt,uWort:u.wort,uUnter:u.unter,uHellW:u.hell,uDa:u.da,uKanteU:{value:-99},uDicke:{value:0},uKante:{value:1},cRot:{value:Gf("#E30613")},cGrau:{value:Gf("#EDEDED")},uSoL:u.sonne,uKS:u.kantig,uLichtB:u.licht},S=e.fuerTafel(),w=new bn(new mi(9,9,1,1),new jt({name:"Tafel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...S.uni,..._},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:S.glsl+`
      uniform sampler2D tL; uniform float uStufen, uTritt, uWort, uUnter, uHellW, uDa, uKanteU, uDicke, uKante, uSoL, uKS, uLichtB; uniform vec3 cRot, cGrau; varying vec2 p;
      const float BU[11] = float[11](76.0, 111.4, 125.7, 154.2, 182.8, 208.3, 238.2, 267.0, 295.6, 324.2, 400.0);      /* linke R\xE4nder der zehn Buchstaben */
      void main() { float px = max(fwidth(p.x), fwidth(p.y)); vec3 P = vec3(${(-.5).toFixed(4)}, ${(-t).toFixed(4)} + p.x, ${n.toFixed(4)} + p.y);      /* Die Wand steht bei x = WAND und schaut nach +x: Auf ihr l\xE4uft die Schrift in Richtung +y (also \u2212u) */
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
        /* genau das Wei\xDF der echten Wand (raum.js, wandWeiss) */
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
        float a = m.r * mix(kommt, uStufen, bild), g = m.g * uTritt, r = m.b * kommt; vec3 c = mix(wa, vec3(0.0), a); c = mix(c, cGrau, g); c = mix(c, cRot * (1.0 + .5 * klick * bild), r);
        /* Zum Schluss zieht einmal Sonnenlicht dar\xFCber: Vor dem Streif liegt die Wand einen Hauch im Schatten, dahinter bleibt sie hell. Nur die Wand: Die Farben des Logos bleiben immer genau, wie sie sind */
        float so = (p.x + p.y * .55) / ${(345.584*a).toFixed(4)} + .5, vorn = mix(-.75, 1.75, uSoL), hin = smoothstep(vorn + .05, vorn - .05, so), frei = 1.0 - max(a, max(g, r)); c *= mix(1.0, mix(.90, 1.0, hin), smoothstep(0.0, .15, uSoL) * frei);
        float streif = (exp(-qd((so - vorn + .16) / .075)) + .6 * exp(-qd((so - vorn + .36) / .05))); c += vec3(1.0, .90, .70) * streif * .10 * frei;
        /* Stufen aus Licht: Jeder der vier Balken ist ein Streifen warmes Licht, nur an seinen zwei Enden steht der feine Farbsaum (wie am Band, aus dem die Treppe wurde) */
        float li = m.r * bild * uLichtB; if (li > .002) { float kb = q.y < 14.0 ? 3.0 : q.y < 31.0 ? 2.0 : q.y < 48.5 ? 1.0 : 0.0, xr = clamp((q.x - kb * 16.668) / (66.674 - kb * 16.668), 0.0, 1.0), e = min(xr, 1.0 - xr) / .05, st = clamp(e * 3.0, 0.0, 2.99);
          int nr_ = xr < .5 ? int(st) : 6 - int(st); vec3 lf = mix(uSp[nr_] * 1.05, vec3(1.0, .76, .42) * 1.32, smoothstep(.72, 1.0, e)); c = mix(c, lf * (1.0 - a), li); }      /* Aus dem Licht wird ohne Umweg das Schwarz der Balken */
        gl_FragColor = vec4(min(c, vec3(6.0)), max(uDa, max(max(a, li), max(g, r)))); }`}));return w.name="Tafel",w.renderOrder=s,w.frustumCulled=!1,v.add(w),{tafel:v,wand:w,wert:u,s:a,U:_,uL:t,zL:n,balken:R=>{let[x,p,H,N]=Bm[R];return[t-(x+H/2-345.584/2)*a,n+(64.975/2-p-N/2)*a,H*a,N*a]}}}var bi=i=>i.toFixed(4),dS=new ce(.72,-.3,.62).normalize();function Uv(i,e){let{LEICHT:t}=i,n=L=>({value:L}),r={tr:n(new Nn(si.s,si.a,si.n,2.75)),ort:n(new Nn(si.uf,0,-9,0)),gl:n(new Nn(0,0,0,0)),gl2:n(new Nn(0,0,0,0)),weiss:n(0),sonne:n(dS.clone()),da:n(new Nn(0,0,0,0))},s={uTr:r.tr,uOrt:r.ort,uGl:r.gl,uGl2:r.gl2,uWeiss:r.weiss,uSonne:r.sonne,uTon:n(Gf("#FCFBF9")),uSp:i.U.uSp,uRd:r.da},a=`
    uniform vec4 uTr, uOrt, uGl, uGl2, uRd; uniform vec3 uSonne, uTon; uniform float uWeiss; uniform vec3 uSp[7];
    const vec3 PUTZ = vec3(.92, .915, .905), ESTRICH = vec3(.800, .784, .760);      /* so viel Licht werfen Wand und Boden zur\xFCck. uTon ist etwas anderes: das reine Wei\xDF der Tafel mit dem Logo, so wie es am Bildschirm steht */
    float qd(float a) { return a * a; }
    vec3 nz(vec3 a) { return a / max(length(a), 1e-5); }
    float ph(vec3 p) { p = fract(p * vec3(.1031, .1130, .1370)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
    float pn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(ph(i), ph(i + vec3(1., 0., 0.)), f.x), mix(ph(i + vec3(0., 1., 0.)), ph(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(ph(i + vec3(0., 0., 1.)), ph(i + vec3(1., 0., 1.)), f.x), mix(ph(i + vec3(0., 1., 1.)), ph(i + vec3(1.)), f.x), f.y), f.z); }
    /* Die Wand: reines, warmes Wei\xDF mit einem Hauch Putz. Dieselbe Rechnung hier und auf der Tafel mit dem Logo (logo.js), damit nichts springt */
    vec3 wandWeiss(vec3 P, vec3 ton, float px) { return ton * (.985 + .030 * (pn(P * 2.3) - .5) + .034 * (pn(P * 9.0) - .5) + .045 * (pn(P * 160.0) - .5) * (1.0 - smoothstep(.0025, .010, px))); }
    /* Abstand zur Treppenlinie (Oberseite der Trittstufen, Vorderseite der Setzstufen) im Schnitt p = (X, z). Gr\xF6\xDFer 0: davor oder dar\xFCber. Kleiner 0: darunter. Oben l\xE4uft die Linie als Galerie waagerecht weiter */
    float trF(vec2 p) {
      float S = uTr.x, A = uTr.y;
      if (p.x < 0.0) return length(vec2(p.x, max(max(-p.y, p.y - S), 0.0)));
      float j = min(floor(p.x / A), uTr.z - 1.0); vec2 q = p - vec2(j * A, j * S); float oben = q.y - S, dN = (j > uTr.z - 1.5 ? 1e3 : A) - q.x;
      if (oben > 0.0) return oben <= S ? min(oben, dN) : min(oben, length(vec2(dN, oben - S)));
      return -(q.y >= 0.0 ? min(q.x, -oben) : min(length(q), -oben)); }
    /* So viel ist die Treppe hier schon Holz (0 = noch Licht): Nur Holz wirft Schatten */
    float trHolz(float X) { float lauf = (uTr.z - 1.0) * uTr.y; return max(1.0 - smoothstep(uOrt.z - .45, uOrt.z + .25, X), smoothstep(lauf + .21, lauf + .42, X)); }      /* die Galerie steht immer und wirft ihren Schatten unter sich (nicht schon vor ihrer Stirn, wo die oberste Stufe erst noch kommt) */
    float trSchatten(vec3 P) {
      float lx = max(uSonne.x, .05), t0 = max(0.0, (${bi(-1/2)} - P.x) / lx), t1 = (${bi(1/2)} - P.x) / lx; if (t1 <= t0 + 1e-4) return 0.0;
      vec2 a = P.yz + uSonne.yz * t0, b = P.yz + uSonne.yz * t1; float w0 = .005 + .05 * t0, w1 = .012 + .085 * t1;
      float fa = smoothstep(-w0, w0, trF(a)), fb = smoothstep(-w1, w1, trF(b));
      return abs(fb - fa) * trHolz(mix(a.x, b.x, .5)); }
    /* Schein des Bandes, solange es Licht ist: gefaltetes St\xFCck (Treppenlinie zwischen uGl.x und uGl.z) und der schwebende Rest (waagerecht in H\xF6he uGl.w bis uGl2.x) */
    float bandNah(vec3 P) {
      float ex = max(abs(P.x) - ${bi(1/2)}, 0.0); vec2 p = P.yz; float lo = max(uGl.z, uGl2.z + .3);      /* schwebender Rest: leuchtet vom Kopf des Lichts bis zum Ende */
      float d1 = length(vec2(max(max(lo - p.x, p.x - uGl2.x), 0.0), p.y - uGl.w)), m1 = step(lo, uGl2.x - .01);
      float mN = uTr.x / uTr.y, d2 = max(abs(p.y - uTr.x * .5 - mN * p.x) - uTr.x * .5, 0.0) * inversesqrt(1.0 + mN * mN), m2 = smoothstep(uGl.x - .25, uGl.y + .05, p.x) * (1.0 - smoothstep(uGl.z - .05, uGl.z + .30, p.x)) * smoothstep(uGl2.z - .3, uGl2.z + .1, p.x);
      float D1 = length(vec2(d1, ex)), D2 = length(vec2(d2, ex));
      D1 *= D1; D2 *= D2; return max(m1 / (1.0 + D1 / .035 + D1 * D1 / .012), m2 / (1.0 + D2 / .035 + D2 * D2 / .012)); }
    vec3 bandSchein(vec3 P) { if (uGl2.y < .001) return vec3(0.0); return mix(vec3(1.0, .86, .64), vec3(1.0, .70, .36), uOrt.y) * uGl2.y * bandNah(P); }
    /* Licht, das an diesem Punkt ankommt (f\xFCr matte Fl\xE4chen): Himmel von oben, Boden von unten, Aufhellung von der Freiseite, Sonne mit Schatten, Schein des Bandes */
    /* Die Sonne kommt mit dem Holz: Wo die Treppe noch Licht ist, bleibt der Raum weich und etwas dunkler, damit man ihr Leuchten sieht (uGl2.w = alles ist Holz) */
    float sonneHier(float X) { return uOrt.w * mix(.35, 1.0, max(uGl2.w, 1.0 - smoothstep(uGl.x - .6, uGl.x + 2.6, X))); }
    vec3 raumLicht(vec3 P, vec3 N, out float sch) {
      float tag = uOrt.y; sch = trSchatten(P);
      vec3 E = mix(vec3(.50, .47, .42), vec3(.72, .725, .74), N.z * .5 + .5) + vec3(.12, .118, .11) * max(N.x * .6 + .4, 0.0);
      E += vec3(.44, .385, .31) * sonneHier(P.y) * max(dot(N, uSonne), 0.0) * (1.0 - sch);
      return E * tag + bandSchein(P); }
    /* Was sich in einer glatten Fl\xE4che spiegelt: heller Raum, unten der Boden, dazu eine gro\xDFe weiche Leuchte auf der Sonnenseite */
    vec3 raumSpiegel(vec3 R, float rau) {
      vec3 c = mix(vec3(.50, .47, .42), vec3(.93, .94, .95), smoothstep(-.25 - rau * .5, .35 + rau * .5, R.z));
      float fl = max(dot(R, nz(uSonne + vec3(0.0, 0.0, .22))), 0.0); c += vec3(1.5, 1.36, 1.14) * pow(fl, mix(48.0, 5.0, clamp(rau, 0.0, 1.0))) * uOrt.w * mix(.3, 1.0, uGl2.w);
      return c * uOrt.y; }
    /* Bis zu diesem Abstand steht der Raum, dahinter l\xE4uft er weich in den hellen Grund aus (wie eine Hohlkehle im Fotostudio) */
    float raumWeit(vec3 P) { vec2 q = vec2((P.x - 1.2) / 9.5, (uOrt.x - P.y - ${bi(4.2+1.6)}) / 10.5); return 1.0 - smoothstep(.55, 1.0, length(q)); }
  `,o=`varying vec3 vB; uniform vec4 uTr; uniform float uHeb;
    void main() { vec3 p = position; p.z += uHeb * (uTr.w - ${bi(2.75)}); vB = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,l=(L,j,q={})=>new jt({name:L,transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...s,uHeb:n(0),...q.uniforms||{}},vertexShader:o,fragmentShader:a+`varying vec3 vB;
`+j,side:q.side||os}),f=(L,j,q,Z)=>{let re=new bn(L,j);return re.name=q,re.renderOrder=Z,re.frustumCulled=!1,re.visible=!1,e.add(re),re},u=new bn(new _o(50,32,20),new jt({name:"Heller Raum",transparent:!0,depthTest:!1,depthWrite:!1,side:Li,uniforms:{uAn:n(0),uOrt:r.ort,uGl2:r.gl2},vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; uniform vec4 uOrt, uGl2; varying vec3 vR; void main() { float z = vR.z / max(length(vR), 1e-4), so = uOrt.w * mix(.35, 1.0, uGl2.w); vec3 c = mix(mix(vec3(.614, .605, .596), vec3(.834, .793, .743), so), mix(vec3(.633, .62, .598), vec3(.908, .861, .792), so), smoothstep(-.06, .08, z)); gl_FragColor = vec4(c, uAn); }"}));u.name="Heller Raum",u.renderOrder=29.6,u.frustumCulled=!1,u.visible=!1,i.szene.add(u);let v=new bn(new mi(2,2),new jt({name:"Dunkel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:n(0)},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uAn); }"}));v.name="Dunkel",v.renderOrder=29.5,v.frustumCulled=!1,v.visible=!1,i.szene.add(v);let _=new mi(26,34);_.translate(-.5+13,-6,0);let S=f(_,l("Boden",`
    void main() { vec3 P = vec3(vB.x, vB.y + uOrt.x, 0.0); float sch; vec3 E = raumLicht(P, vec3(0.0, 0.0, 1.0), sch), sn = bandSchein(P);
      float px = max(fwidth(vB.x), fwidth(vB.y)), korn = (pn(vec3(vB.xy * 140.0, 3.0)) - .5) * (1.0 - smoothstep(.003, .012, px));
      vec3 alb = ESTRICH * (1.0 + .035 * (pn(vec3(vB.xy * .7, 1.0)) - .5) + .03 * (pn(vec3(vB.xy * 3.1, 2.0)) - .5) + .05 * korn);
      float holz = trHolz(max(P.y, 0.0)), inB = 1.0 - smoothstep(${bi(1/2-.03)}, ${bi(1/2+.1)}, abs(P.x)), ao = 1.0;
      ao *= 1.0 - .26 * exp(-(P.x - ${bi(-.5)}) / .09) - .10 * exp(-(P.x - ${bi(-.5)}) / .5);                                     /* Ecke zur Wand */
      if (P.y < 0.0) ao *= 1.0 - holz * inB * (.42 * exp(P.y / .022) + .20 * exp(P.y / .16));                                      /* vor der ersten Setzstufe */
      else { float hoch = (min(floor(P.y / uTr.y), uTr.z - 1.0) + 1.0) * uTr.x - ${bi(.06)}; ao *= 1.0 - holz * inB * (.50 * exp(-max(hoch, 0.0) / .30) + .14 * exp(-max(hoch, 0.0) / 1.4)); }      /* unter der Treppe */
      vec3 c = alb * E * ao; float hell = max(sn.r, max(sn.g, sn.b));
      float a = raumWeit(P) * max(uRd.x, clamp(hell * 3.0, 0.0, 1.0) * (1.0 - uRd.x));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`),"Boden",40),w=new mi(34,12);w.rotateX(Math.PI/2),w.rotateZ(Math.PI/2),w.translate(-.5,-6,6);let R=f(w,l("Wand",`
    void main() { vec3 P = vec3(${bi(-.5)}, vB.y + uOrt.x, vB.z); float sch; vec3 E = raumLicht(P, vec3(1.0, 0.0, 0.0), sch);
      float px = max(fwidth(vB.y), fwidth(vB.z)); vec3 alb = wandWeiss(vec3(${bi(-.5)}, vB.y, vB.z), PUTZ, px);
      float fl = trF(P.yz), holz = trHolz(P.y), ao = 1.0, stark = ${bi(.06)} + (P.y > (uTr.z - 1.0) * uTr.y + ${bi(.06)} ? ${bi(zr.d)} : 0.0);
      if (fl > 0.0) ao *= 1.0 - holz * (.24 * exp(-fl / .030) + .10 * exp(-fl / .16));
      else { float g = max(-fl - stark, 0.0); ao *= 1.0 - holz * (.30 * exp(-g / .045) + .14 * exp(-g / .32)); }
      ao *= 1.0 - .20 * exp(-vB.z / .10) - .07 * exp(-vB.z / .6);                                                                    /* Ecke zum Boden */
      vec3 c = alb * E * ao;
      if (uWeiss > .001) c = mix(c, wandWeiss(vec3(${bi(-.5)}, vB.y, vB.z), uTon, px), uWeiss * smoothstep(1.9, 2.5, vB.z));      /* f\xFCr das Logo: oben das reine Wei\xDF der Tafel */
      vec3 sn = bandSchein(P); float hell = max(sn.r, max(sn.g, sn.b));
      float weit = (1.0 - smoothstep(${bi(4.2+7.2)}, ${bi(4.2+9.4)}, -vB.y)) * smoothstep(${bi(Ns[0])}, ${bi(Ns[1])}, -vB.y) * (1.0 - smoothstep(10.0, 11.8, vB.z));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), weit * max(uRd.y, clamp(hell * 3.0, 0.0, 1.0) * (1.0 - uRd.y) * uRd.z)); }`),"Wand",40.1),x=new Ds(1,zr.lang,zr.d),p=new Ds(1,zr.lang-.26,.06-.001);x.translate(0,-(4.2-.06-zr.lang/2),2.75-.06-zr.d/2),p.translate(0,-(4.2-.26-(zr.lang-.26)/2-.06),2.75-.06/2-5e-4);let H=new Jn;{let L=x.toNonIndexed(),j=p.toNonIndexed(),q=new Float32Array(L.attributes.position.count*3+j.attributes.position.count*3),Z=new Float32Array(q.length);q.set(L.attributes.position.array),q.set(j.attributes.position.array,L.attributes.position.count*3),Z.set(L.attributes.normal.array),Z.set(j.attributes.normal.array,L.attributes.normal.count*3),H.setAttribute("position",new Jt(q,3)),H.setAttribute("normal",new Jt(Z,3)),x.dispose(),p.dispose()}let N=f(H,new jt({name:"Galerie",transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...s,uHeb:n(1)},vertexShader:`varying vec3 vB; varying vec3 vN; uniform vec4 uTr; uniform float uHeb; void main() { vec3 p = position; p.z += uHeb * (uTr.w - ${bi(2.75)}); vB = p; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:a+`varying vec3 vB; varying vec3 vN;
      void main() { vec3 N = nz(vN), P = vec3(vB.x, vB.y + uOrt.x, vB.z); float sch; vec3 E = raumLicht(P + N * .02, N, sch);
        float px = length(fwidth(vB)); vec3 alb = wandWeiss(vB * 1.3 + 4.0, PUTZ, px);
        if (N.z > .5) alb = ESTRICH * (1.0 + .035 * (pn(vec3(vB.xy * .7, 1.0)) - .5) + .03 * (pn(vec3(vB.xy * 3.1, 2.0)) - .5) + .05 * (pn(vec3(vB.xy * 140.0, 3.0)) - .5) * (1.0 - smoothstep(.003, .012, px)));      /* oben derselbe Estrich wie unten */
        float ao = 1.0; ao *= 1.0 - (1.0 - abs(N.x)) * (.22 * exp(-(vB.x - ${bi(-.5)}) / .05) + .08 * exp(-(vB.x - ${bi(-.5)}) / .4));      /* an der Wand */
        if (N.z < -.5) ao *= .90;
        float weit = smoothstep(${bi(Ns[0])}, ${bi(Ns[1])}, -vB.y);
        gl_FragColor = vec4(clamp(alb * E * ao, 0.0, 20.0), weit * uRd.w); }`}),"Galerie",40.2);return{wert:r,U:s,GL:a,grund:u,dunkel:v,boden:S,wand:R,galerie:N,fuerTafel:()=>({uni:{...s},glsl:a}),zeig(L,j,q,Z,re){let z=L&&(q>.002||r.gl2.value.y>.002);u.visible=L&&j>.002,u.material.uniforms.uAn.value=j,u.visible&&u.position.copy(re.position),S.visible=R.visible=z,N.visible=L&&Z>.002,r.da.value.set(q,q,1,Z),r.ort.value.y=j}}}var Mc=i=>i.toFixed(4),Hm=Math.PI,zv=42,gS=36,Nv=37,vS=.0028,xS=1.7,_S=si.n+.6;function Bv(i,e,t){let{LEICHT:n}=i,r=oe=>({value:oe}),s=new Vf(1,1,1,2,.25),a=s.attributes.position,o=new Float32Array(a.count*3);for(let oe=0;oe<a.count*3;oe++)o[oe]=Math.sign(a.array[oe])||1;let l=new Iu;l.setAttribute("position",a),l.setAttribute("normal",s.attributes.normal),l.setAttribute("aEcke",new Jt(o,3)),s.index&&l.setIndex(s.index);let f=oe=>{let Ye=new vu(new Float32Array(zv*4),4);return Ye.setUsage($r),l.setAttribute(oe,Ye),Ye},u=f("iA"),v=f("iB"),_=f("iC"),S=f("iD");l.instanceCount=zv;let w=(oe,Ye,nt,Re)=>{let Gt=new vo(new Uint8Array([oe,Ye,nt,255]),1,1);return Re&&(Gt.colorSpace=pi),Gt.needsUpdate=!0,Gt},R=r(w(164,130,91,!0)),x=r(w(127,127,127,!1)),p=new sl,H=(oe,Ye,nt)=>p.load(oe,Re=>{Re.wrapS=$s,Re.wrapT=nc,Re.anisotropy=n?4:8,Re.minFilter=ys,Re.generateMipmaps=!0,nt&&(Re.colorSpace=pi),i.renderer.initTexture(Re);let Gt=Ye.value;Ye.value=Re,Gt.dispose()},void 0,()=>{}),N=()=>{let oe=window.__miEicheA;oe&&(H(oe.farbe,R,!0),H(oe.relief,x,!1))};if(window.__miEicheA)N();else{let oe=document.createElement("script");oe.src="bilder/eiche-fotos.js",oe.async=!0,oe.onload=N,document.head.appendChild(oe)}let L={hell:r(1.4)},j=new jt({name:"Faltband",transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...t.U,tFarbe:R,tRelief:x,uZeit:i.U.uZeit,uBuehne:r(e.position),uHellL:L.hell},vertexShader:`attribute vec3 aEcke; attribute vec4 iA, iB, iC, iD; uniform vec4 uOrt;
      varying vec3 vL, vNl, vN, vB; varying vec4 vI, vJ, vK; varying vec2 vCS;
      void main() { float len = iB.x, dk = iB.y, r = min(${Mc(vS)}, min(dk, len) * .45); vec3 halb = vec3(iC.w, len, dk) * .5, l = aEcke * max(halb - r, 0.0) + normal * r; l.y += halb.y; l.z -= halb.z;
        float c = iA.z, s = iA.w; vec2 pr = iA.xy + l.y * vec2(c, s) + l.z * vec2(-s, c); vec3 P = vec3(iD.x + l.x, pr.x - uOrt.x, pr.y);
        vL = l; vNl = normal; vN = vec3(normal.x, normal.y * c - normal.z * s, normal.y * s + normal.z * c); vB = P; vI = iB; vJ = iC; vK = iD; vCS = iA.zw;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.0); }`,fragmentShader:t.GL+`
      uniform sampler2D tFarbe, tRelief; uniform float uZeit, uHellL; uniform vec3 uBuehne;
      varying vec3 vL, vNl, vN, vB; varying vec4 vI, vJ, vK; varying vec2 vCS;
      const float TB = .50, TL = 1.25, DK = ${Mc(.06)};      /* So gro\xDF liegt das Foto auf dem Holz: quer zur Faser, l\xE4ngs der Faser (Meter) */
      void main() {
        float len = vI.x, dk = vI.y, holz = vI.z, blitz = vI.w, art = vJ.y, da = vJ.z, saat = vJ.x;
        bool setz = art < .5, tritt = art > .5 && art < 1.5, hand = art > 1.5 && art < 2.5, vor = art > 2.5;
        vec3 an = abs(vNl), P = vec3(vB.x, vB.y + uOrt.x, vB.z), N = nz(vN), Vv = nz(cameraPosition - (vB + uBuehne));
        /* Die Fase ist knapp 3 mm breit. Ist sie im Bild schmaler als ein Bildpunkt (Treppe weit weg, schwaches Ger\xE4t), rechnet die Kante wie die Fl\xE4che daneben: sonst st\xFCnden an jeder Fuge helle und dunkle Punkte */
        float pxK = max(length(dFdx(vB)), length(dFdy(vB))), feinK = 1.0 - smoothstep(.0008, .0022, pxK);
        { bool kopfOk = tritt ? vNl.y < 0.0 : (hand || vor);      /* K\xF6pfe, die in einer Fuge stecken (Setzstufe oben und unten, Tritt hinten), z\xE4hlen nicht als Fl\xE4che */
          vec3 nl = an.x > max(an.y, an.z) ? vec3(sign(vNl.x), 0.0, 0.0) : (an.y > an.z && kopfOk) ? vec3(0.0, sign(vNl.y), 0.0) : vec3(0.0, 0.0, vNl.z < 0.0 ? -1.0 : 1.0); N = nz(mix(vec3(nl.x, nl.y * vCS.x - nl.z * vCS.y, nl.y * vCS.y + nl.z * vCS.x), N, feinK)); }
        /* Faser: bei Stufen quer zum Lauf (x), beim Handlauf l\xE4ngs (y). hirn = Hirnholz \xB7 flach = gro\xDFe Fl\xE4che \xB7 schmal = Schmalseite */
        float nGr = hand ? an.y : an.x, nQu = hand ? an.x : an.y, hirn = step(an.z, nGr) * step(nQu, nGr), flach = step(nGr, an.z) * step(nQu, an.z), schmal = 1.0 - max(hirn, flach);
        float aK = hand ? vL.x + vJ.w * .5 : vL.y, aLen = hand ? vJ.w : len, laengs = hand ? vL.y : vL.x;

        /* ---------- Licht: sieben Lagen, je um ein paar Millimeter versetzt. Wo alle liegen, ist das Licht warmwei\xDF; am Rand bleibt der feine Saum ---------- */
        float q = vL.x, hb = vJ.w * .5 - .0245, lagen = 0.0; vec3 sp = vec3(0.0), alle = vec3(0.0);
        for (int i = 0; i < 7; i++) { float m = q - (float(i) - 3.0) * .0068, lw = smoothstep(-hb - .0035, -hb + .0035, m) * (1.0 - smoothstep(hb - .0035, hb + .0035, m)); sp += uSp[i] * lw; alle += uSp[i]; lagen += lw; }
        float sL = saat + vL.y, faser = pn(vec3(q * 7.0, sL * 1.1 - uZeit * .30, 3.0)), faden = pn(vec3(q * 15.0, sL * .5 - uZeit * .42, 7.0));
        /* Im Dunkeln ist das Licht warmwei\xDF wie Papier. Am Tag wird es Honig: Vor der hellen Wand s\xE4he man Wei\xDF nicht. Trittfl\xE4chen sind heller als Setzfl\xE4chen, so liest man jeden Falz */
        float tagL = uOrt.y, lage = mix(.70, 1.0, smoothstep(.15, .9, vN.z)) * (vNl.z < -.5 ? .80 : 1.0);
        vec3 tonL = mix(vec3(1.0, .935, .80), mix(vec3(1.0, .66, .30), vec3(1.0, .76, .42), smoothstep(.15, .9, vN.z)), tagL * .92);
        vec3 licht = sp / max(alle, vec3(1e-3)) * tonL * mix(2.3, 1.0, smoothstep(1.0, 6.5, lagen)) * (.90 + .15 * faser + .06 * smoothstep(.5, .9, faden)) * mix(1.0, lage, .35 + .65 * tagL);
        /* Kopf des Bandes: Bis hierher ist das Licht gelaufen (uGl2.z als X). Das Vorband blendet an seinem fernen Ende aus */
        float kopf = smoothstep(uGl2.z - .03, uGl2.z + .55, P.y) * da; if (vor) kopf *= 1.0 - smoothstep(len * .25, len, vL.y);
        if (holz < .001 && kopf < .004) discard;
        /* haarfeine Spektrallinie im Falz */
        float falz = min(vL.y, len - vL.y), linie = exp(-qd(falz / .0035)) * blitz * flach;
        if (!hand && !vor) licht += vec3(1.0, .93, .78) * .30 * exp(-qd(falz / .006)) * flach;      /* jede Kante f\xE4ngt ein wenig Licht, wie bei gefalztem Papier */
        if (linie > .002 && !hand) { float bq = clamp(q / vJ.w + .5, 0.0, .9999) * 7.0, bi = floor(bq); int i0 = int(bi), i1 = int(min(bi + 1.0, 6.0)); licht = mix(licht, mix(uSp[i0], uSp[i1], smoothstep(.2, .8, bq - bi)) * 2.6, clamp(linie, 0.0, 1.0)); }

        vec3 c = vec3(0.0);
        if (holz > .001) {
          /* ---------- Eiche: Lamellen quer \xFCber die L\xE4nge des Teils ---------- */
          float nL = hand ? 1.0 : max(1.0, floor(aLen / ${Mc(Iv)} + .5)), lamB = aLen / nL, fl = clamp(aK / aLen, 0.0, .9999) * nL, id = floor(fl), fr = fl - id; bool fern = aK > aLen * .5;
          if (schmal > .5) id = fern ? nL - 1.0 : 0.0;
          float hA = ph(vec3(id, saat * 3.7 + 1.0, art + 2.0)), hV = ph(vec3(id * 1.7 + 4.0, saat * 5.1, 9.0)), hT = ph(vec3(id + 11.0, saat * 2.3, 5.0)), hW = ph(vec3(id * 2.1, saat + 7.0, 13.0));
          /* t = Ort quer zur Faser im Foto. Die Schmalseiten schlie\xDFen an die gro\xDFe Fl\xE4che an: Die Zeichnung l\xE4uft um die Kante */
          float t = schmal > .5 ? (fern ? DK + lamB - vL.z : DK + vL.z) : DK + fr * lamB;
          vec2 uv = vec2(.02 + hA * (.94 - (lamB + 2.0 * DK) / TB) + t / TB, laengs / TL + hV);
          float dunkler = 1.0;
          if (hirn > .5) {      /* Hirnholz: Jahrringe als B\xF6gen um ein Mark, das unter oder \xFCber der Lamelle liegt. Dunkler, weil es mehr \xD6l aufnimmt */
            vec2 mk = vec2(lamB * (.5 + (hW - .5) * 2.4), (hT > .5 ? 1.0 : -1.0) * (.035 + .16 * hV) - dk * .5), zz = vec2(fr * lamB, vL.z) - mk; float rr = length(zz);
            uv = vec2(.03 + fract(hA + rr * 1.55) * .94, hV + .31 + rr * .05); dunkler = .70; }
          vec3 alb = texture2D(tFarbe, uv).rgb * 1.16; alb = mix(alb, vec3(dot(alb, vec3(.30, .59, .11))) * vec3(1.10, .98, .82), .14); vec4 rel = texture2D(tRelief, uv);      /* ge\xF6lte Eiche: ein wenig heller als das Furnier auf dem Foto */
          float mas = dot(alb, vec3(1.0)) / .82;      /* Maserung: 1 = mittlerer Ton */
          alb *= dunkler * (1.0 + (hT - .5) * .13) * vec3(1.0 + (hW - .5) * .04, 1.0, 1.0 - (hW - .5) * .06);
          /* feine Poren: kurze dunkle Striche l\xE4ngs der Faser. Nur aus der N\xE4he (was feiner w\xE4re als ein Bildpunkt, wird blasser statt zu flimmern) */
          float pq = max(fwidth(laengs), fwidth(t)), por = 0.0;
          if (pq < .0012 && hirn < .5) { float pz = pn(vec3(laengs * 95.0, t * 2100.0 + id * 17.0, saat)), pz2 = pn(vec3(laengs * 31.0, t * 900.0, saat + 3.0)); por = smoothstep(.62, .9, pz) * (.5 + .5 * pz2) * (1.0 - smoothstep(.0004, .0012, pq)); alb *= 1.0 - .26 * por; }
          if (hirn > .5 && pq < .0015) alb *= 1.0 - .22 * smoothstep(.55, .85, pn(vec3(aK * 900.0, vL.z * 900.0, saat))) * (1.0 - smoothstep(.0005, .0015, pq));
          /* Leimfuge zwischen zwei Lamellen */
          if (!hand && schmal < .5) { float fb = max(fwidth(fl), 1e-5), fuge = (1.0 - smoothstep(0.0, max(.00045 / lamB, fb * .9), min(fr, 1.0 - fr))) * step(.5, id + fr) * step(id + fr, nL - .5) * min(1.0, .0005 / lamB / fb); alb *= 1.0 - .30 * fuge; }
          /* Relief aus dem Foto: Die Poren liegen ein wenig tiefer, im Streiflicht sieht man es. dl = Neigung in den Achsen des Teils */
          vec2 nr = (rel.rg - .5) * 2.0 * 2.6; vec3 dl = vec3(0.0);
          if (flach > .5) dl = hand ? vec3(nr.x, nr.y, 0.0) : vec3(nr.y, nr.x, 0.0); else if (schmal > .5) dl = hand ? vec3(0.0, nr.y, nr.x) : vec3(nr.y, 0.0, nr.x);
          N = nz(N + vec3(dl.x, dl.y * vCS.x - dl.z * vCS.y, dl.y * vCS.y + dl.z * vCS.x));
          float rauh = clamp(mix(.40, .70, rel.b) + .10 * hirn, .2, 1.0);

          /* weiche Schatten, wo Teile zusammensto\xDFen */
          float ao = 1.0;
          float pxF = pxK, fuB = max(.0028, pxF * .9), fug = (.0028 / fuB) * (.35 + .65 * feinK);
          if (tritt) { if (vNl.z > .5) ao *= 1.0 - vK.z * (.34 * exp(-(len - vL.y) / .032) + .12 * exp(-(len - vL.y) / .13));
            if (vNl.z < -.5) ao *= .80; if (vNl.y < -.5) ao *= 1.0 - .34 * fug * exp(-(vL.z + dk) / fuB) * vK.y; }
          if (setz) { if (vNl.z > .5) { float y0 = max(vL.y - vK.w, 0.0); ao *= 1.0 - vK.y * (.32 * exp(-y0 / .032) + .10 * exp(-y0 / .13)); ao *= 1.0 - .30 * fug * exp(-(len - vL.y) / fuB); }
            if (vNl.z < -.5) ao *= .78; }
          if (setz && an.y > .30) ao *= mix(1.0, .50, smoothstep(.30, .70, an.y) * feinK);      /* in der Fuge zwischen Tritt und Setzstufe ist es dunkel: eine feine Linie, kein Lichtstreif */
          if (!hand) ao *= 1.0 - .24 * exp(-(vB.x - ${Mc(-.5)}) / .022) * (1.0 - hirn);

          float sch; vec3 E = raumLicht(P + nz(vN) * .008, N, sch) * ao;
          float nv = clamp(dot(N, Vv), 0.0, 1.0), fres = .04 + .96 * pow(1.0 - nv, 5.0);
          vec3 glanz = raumSpiegel(reflect(-Vv, N), rauh) * fres * mix(1.0, .55, rauh) * ao;
          /* Die feine Fase f\xE4ngt Licht: An jeder Kante steht eine schmale helle Linie, wie bei ge\xF6ltem Holz */
          /* Nur wo die Fase (knapp 3 mm) im Bild mindestens einen Bildpunkt breit ist. Kleiner w\xFCrde sie zu einer gepunkteten Linie */
          float fein = feinK, kanteF = smoothstep(.05, .30, 1.0 - max(an.x, max(an.y, an.z)));
          glanz *= 1.0 - kanteF * (1.0 - fein); glanz += raumSpiegel(reflect(-Vv, nz(vN)), .3) * kanteF * fein * .16 * ao;
          { vec3 Hh = nz(Vv + uSonne); float nh = max(dot(N, Hh), 0.0), a2 = qd(qd(rauh)), dd = nh * nh * (a2 - 1.0) + 1.0; glanz += vec3(.44, .385, .31) * sonneHier(P.y) * uOrt.y * (a2 / (3.1416 * dd * dd)) * .045 * max(dot(N, uSonne), 0.0) * (1.0 - sch) * (1.0 - .5 * por) * (1.0 - kanteF * (1.0 - fein)); }
          vec3 hz = alb * E + glanz;
          /* \xDCbergang: Erst steht die Maserung im Licht, dann wird das Licht Honig, dann Holz. Zuletzt bleibt ein Rest Glut in Poren und Kanten */
          float wL = 1.0 - smoothstep(.30, .82, holz), wH = smoothstep(.22, .80, holz);
          vec3 lh = licht * (1.0 + smoothstep(0.0, .34, holz) * 1.9 * (mas - 1.0)) * mix(vec3(1.0), vec3(1.0, .80, .50), smoothstep(.08, .62, holz));
          float glut = smoothstep(.42, .70, holz) * (1.0 - smoothstep(.78, 1.0, holz));
          c = max(lh, vec3(0.0)) * uHellL * wL * kopf + hz * wH + vec3(1.0, .60, .24) * glut * (clamp(1.25 - mas, 0.0, 1.0) * .9 + .8 * exp(-falz / .006) * flach + .5 * por);
        } else c = licht * uHellL * kopf * (vNl.z < -.5 ? .82 : 1.0);
        float a = 1.0;
        
        if (holz < .001) a *= clamp(kopf * 1.6, 0.0, 1.0);
        if (hand) a *= da * smoothstep(${Mc(Ns[0])}, ${Mc(Ns[1])}, uOrt.x - P.y);      /* der Handlauf an der Galerie l\xE4uft mit ihr in der Ferne aus */
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`}),q=new bn(l,j);q.name="Faltband",q.renderOrder=41,q.frustumCulled=!1,q.visible=!1,e.add(q);let Z=new Float32Array(18),re=new Float32Array(18),z=new Float32Array(19),D=new Float32Array(18);for(let oe=0;oe<18;oe++)D[oe]=oe<si.n?1:0;let ee=!0,Le=0,ve=2.75,Ae=si.n,Y=(oe,Ye,nt,Re,Gt,qt,be,We,ht,Je,Wt,Zt,en,_n,Ie,tt,O)=>{let pt=oe*4;u.array[pt]=Ye,u.array[pt+1]=nt,u.array[pt+2]=Re,u.array[pt+3]=Gt,v.array[pt]=qt,v.array[pt+1]=be,v.array[pt+2]=We,v.array[pt+3]=ht,_.array[pt]=Je,_.array[pt+1]=Wt,_.array[pt+2]=Zt,_.array[pt+3]=en,S.array[pt]=_n,S.array[pt+1]=Ie,S.array[pt+2]=tt,S.array[pt+3]=O},ye={S:si.s,A:si.a,summe:si.n,uf:si.uf,lauf:(si.n-1)*si.a,ende:0,schwebtX:0,schwebtZ:0,regung:0},Ge=oe=>oe*oe*(3-2*oe);return{netz:q,wert:L,zustand:ye,th:Z,setze({dt:oe,falz:Ye,holz:nt,H:Re,kopfX:Gt,vorband:qt,vorLang:be=2.2,hand:We=null,an:ht=!0}){if(q.visible=ht,!ht)return ee=!0,ye;let Je=ee||oe>.25;ee=!1;let Wt=Math.ceil(Re/.185-1e-9),Zt=0;for(let Be=0;Be<18;Be++){let F=Be<Wt?1:0;D[Be]=Je?F:vi(D[Be]+Math.sign(F-D[Be])*Math.min(Math.abs(F-D[Be]),oe*3.2),0,1),Zt+=D[Be]}let en=Re/Zt,_n=.63-2*en,Ie=4.2+_n*(Zt-1);Le=Je?0:Math.max(Le*Math.exp(-oe*3.2),vi(Math.abs(Re-ve)/Math.max(oe,.004)*1.6+Math.abs(Zt-Ae)/Math.max(oe,.004)*.5,0,1)),ve=Re,Ae=Zt;let tt=Je?1:Math.max(1,Math.ceil(oe/.012)),O=oe/tt;for(let Be=0;Be<18;Be++){let F=Ge(vi((Ye-Be)/xS,0,1))*Hm/2;if(Je)Z[Be]=F,re[Be]=0;else for(let Ee=0;Ee<tt;Ee++)re[Be]+=(190*(F-Z[Be])-13.5*re[Be])*O,Z[Be]+=re[Be]*O;Z[Be]=vi(Z[Be],-.03,Hm/2+.16);let C=vi(Z[Be]/(Hm/2),0,1),he=Math.min(1,4*C*(1-C)+Math.abs(re[Be])*.5);z[Be]=Je?he:Math.max(z[Be]*Math.exp(-oe*4.2),he)}let pt=0,Ve=.008*(1-Ge(vi((nt+.4)/2.2,0,1))),Tt=-1,ct=0;for(let Be=0;Be<18;Be++){let F=D[Be],C=Math.cos(Z[Be]),he=Math.sin(Z[Be]),Ee=Ge(vi((nt-Be)/2.2,0,1)),He=Ge(vi((nt-Be-.5)/2.2,0,1)),Oe=ri(.006,.06,Ge(Ee)),Et=ri(.006,.06,Ge(He)),xt=en*F,ut=_n*F,xn=Be*1.13,qe=Oe*Math.max(he,0),Rt=Math.max(z[Be],Le)*(F>.02?1:0);Tt<0&&Z[Be]<.035&&F>.5&&(Tt=pt,ct=Ve),Y(2*Be,pt-qe*C,Ve-qe*he,C,he,xt,F>.001?Oe:0,Ee,Rt,xn,0,1,1,0,1,0,qe),pt+=xt*C,Ve+=xt*he;let Bt=Be+1<18?D[Be+1]*vi(Math.sin(Z[Be+1]),0,1):0,un=Be+1<18&&D[Be+1]>.02?Math.max(z[Be+1],Le):0;Y(2*Be+1,pt,Ve,1,0,ut,F>.001?Et:0,He,Math.max(Rt,un),xn+5.7,1,1,1,0,1,Bt,0),pt+=ut}Tt<0&&(Tt=pt),Y(gS,pt,Ve,1,0,be,qt>.002?.006:0,0,0,18*1.13,3,qt,1,0,0,0,0);for(let Be=0;Be<4;Be++){let F=We&&We[Be];if(!F||F[4]<.002||F[5]<.003){Y(Nv+Be,0,0,1,0,0,0,1,0,0,2,1,vl.b,0,0,0,0);continue}let C=F[2]-F[0],he=F[3]-F[1],Ee=Math.hypot(C,he)||1;Y(Nv+Be,F[0],F[1],C/Ee,he/Ee,Ee*F[5],vl.h,1,0,3.1+Be*7.7,2,F[4],vl.b,F[6],0,0,0)}u.needsUpdate=v.needsUpdate=_.needsUpdate=S.needsUpdate=!0;let tn=t.wert;return tn.tr.value.set(en,_n,Math.max(1,Math.ceil(Zt-.01)),Re),tn.ort.value.x=Ie,tn.ort.value.z=(nt-1.1)*_n,tn.gl.value.set((nt-2.4)*_n,nt*_n,Tt,ct),tn.gl2.value.x=pt,tn.gl2.value.z=Gt,tn.gl2.value.w=Ge(vi((nt-_S)/2.4,0,1)),ye.S=en,ye.A=_n,ye.summe=Zt,ye.uf=Ie,ye.lauf=_n*(Zt-1),ye.ende=pt,ye.schwebtX=Tt,ye.schwebtZ=ct,ye.regung=Le,ye}}}var Bs=i=>i.toFixed(4),bc=1/2+Xu.ab+Xu.d/2,Vm=zr.lang-.12,xl=-.05;function kv(i,e,t){let n=f=>({value:f}),r={ge:n(new Nn(1,-9,0,0))},s=new mi(zr.lang+6.6,4.6);s.rotateX(Math.PI/2),s.rotateZ(Math.PI/2),s.translate(bc,-(4.2-zr.lang+(zr.lang+6.6)/2),2.3);let a=new jt({name:"Glas",transparent:!0,depthTest:!0,depthWrite:!1,side:gi,uniforms:{...t.U,uGe:r.ge,uBuehne:n(e.position)},vertexShader:"varying vec3 vB; void main() { vB = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:t.GL+`uniform vec4 uGe; uniform vec3 uBuehne; varying vec3 vB;
      void main() { float X = vB.y + uOrt.x, z = vB.z, S = uTr.x, A = uTr.y, H = uTr.w, Xo = max(uGe.x, .2), m = (H - S) / Xo, co = inversesqrt(1.0 + m * m);
        float d;      /* Abstand zum Rand der Scheibe, innen positiv */
        bool oben = X > Xo; float deck = oben ? uGe.w : uGe.z;
        if (deck < .002 || (!oben && X > uGe.y)) discard;
        if (!oben) { float linie = S + m * X, zo = linie + ${Bs(.9-vl.h+.012)}; d = min(min(X + .02, Xo - .006 - X), min((zo - z) * co, min(z - ${Bs(Xu.luft)}, (z - (linie - S - ${Bs(Xu.unter)})) * co))); }
        else d = min(min(X - Xo - .006, Xo + ${Bs(Vm)} - X), min(H + ${Bs(.9-vl.h+.012)} - z, z - (H - ${Bs(.06+zr.d+.05)})));
        if (d < 0.0) discard;
        vec3 N = vec3(1.0, 0.0, 0.0), P = vec3(vB.x, X, z), Vv = nz(cameraPosition - (vB + uBuehne)); if (Vv.x < 0.0) N = -N;
        float nv = clamp(dot(N, Vv), 0.0, 1.0), fres = .035 + .965 * pow(1.0 - nv, 5.0); vec3 sp = raumSpiegel(reflect(-Vv, N), .03);
        float pxl = max(fwidth(X), fwidth(z)), rand = 1.0 - smoothstep(.006, .006 + max(.003, pxl * 1.5), d), sch;
        vec3 E = raumLicht(P, N, sch);
        /* Klares Glas: Man sieht es an dem, was sich darin spiegelt (ein weicher, heller Streifen schr\xE4g \xFCber die Scheibe), an seinem Hauch Gr\xFCn und an den polierten Kanten */
        float streif = pn(vec3((X + z * .7) * .9, 2.0, 5.0)), streif2 = pn(vec3((X - z * .45) * .55, 7.0, 3.0)), spiegel = clamp((fres - .035) * 1.6 + .008 + .050 * smoothstep(.64, .84, streif) + .028 * smoothstep(.66, .88, streif2), 0.0, 1.0);
        /* Verbundglas schluckt ein wenig Licht und f\xE4rbt einen Hauch gr\xFCn: Die Wand dahinter wird einen Hauch k\xFChler, das Holz dahinter bleibt klar. Sichtbar wird die Scheibe vor allem an ihren Kanten und an zwei schmalen Lichtstreifen */
        vec3 c = mix(vec3(.26, .40, .36) * E, sp, spiegel * .8); float a = .075 + spiegel * .8;      /* Der Raum ist sehr hell: Schon wenig Spiegelung legt einen Schleier \xFCber das Holz. Darum bleibt sie knapp */
        c = mix(c, vec3(.36, .58, .53) * (E * .9 + .15 * uOrt.y), rand); a = mix(a, .82, rand);      /* polierte Kante: gr\xFCnlich */
        /* Punkthalter aus Edelstahl: je Trittstufe einer, mittig in der Stirn der Stufe. An der Galerie alle 60 cm */
        vec2 hm; if (!oben) { float k = clamp(floor(X / A), 0.0, uTr.z - 2.0); hm = vec2((k + .5) * A, (k + 1.0) * S - ${Bs(.06/2)}); } else { float k = clamp(floor((X - Xo - .05) / .6), 0.0, ${Bs(Math.floor((Vm-.3)/.6))}); hm = vec2(Xo + .30 + k * .6, H - ${Bs(.06+zr.d/2)}); }
        float hr = length(vec2(X, z) - hm), halter = 1.0 - smoothstep(.0215 - pxl, .0215 + pxl, hr);
        if (halter > .001) { vec2 hq = (vec2(X, z) - hm) / .0215; float kuppe = sqrt(max(1.0 - dot(hq, hq) * .55, 0.0)); vec3 hn = nz(vec3(kuppe * sign(N.x), hq.x * .5, hq.y * .5)), st = raumSpiegel(reflect(-Vv, hn), .22) * vec3(.80, .81, .83) + vec3(.10) * uOrt.y; st *= 1.0 - .35 * smoothstep(.75, 1.0, hr / .0215);
          c = mix(c, st, halter); a = mix(a, 1.0, halter); }
        float weit = oben ? smoothstep(${Bs(Ns[0])}, ${Bs(Ns[1])}, -vB.y) : 1.0;
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), a * deck * weit); }`}),o=new bn(s,a);o.name="Glasbr\xFCstung",o.renderOrder=43,o.frustumCulled=!1,o.visible=!1,e.add(o);let l=[[0,0,0,0,0,0,bc],[0,0,0,0,0,0,bc]];return{netz:o,wert:r,setze(f,u,v,_,S=0){let w=_>.002&&v>xl;o.visible=w||S>.002,r.ge.value.set(f.lauf,v,w?_:0,S);let R=Math.max(f.lauf,.2),x=(u-f.S)/R;return l[0][0]=xl,l[0][1]=f.S+x*xl+.9,l[0][2]=R+.012,l[0][3]=u+.9+x*.012,l[0][4]=w?_:0,l[0][5]=Math.min(1,Math.max(0,(v-xl)/(R+.012-xl))),l[1][0]=R-.01,l[1][1]=u+.9,l[1][2]=R+Vm+.03,l[1][3]=u+.9,l[1][4]=S,l[1][5]=1,l}}}var yS=-4.15,It=i=>+(i+yS).toFixed(4),Ym=It(20.5),Ov=It(20.49),_l=i=>i/Ym,yl=11.4,$m=[10,34],Jm=2.4,Gm=40.5,Ku=1,Ml=2.3,Jf=-1,Ao=[3.4,6.05],Wm=si.n+2.2,Tr=[3.9,4.18],Ro=[6.2,7.1],Zu=[7.15,7.95],Qr=[7.95,10.05],ka=[10.25,12.1],Hv=[It(16.54),It(17.32)],Vv=.07,Xf=[It(17.64),It(17.72)],MS=[It(17.74),It(17.86)],bS=[It(17.9),It(18.02)],SS=[It(18),It(18.6)],wS=[It(18.56),It(18.8)],Zf=[It(17.88),It(17.97)],Gv=It(18.78),ES=[It(18.76),It(19.22)],Wv=[It(18.16),It(19.44)],qv=It(19.45),TS=i=>e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return ri(e[n-1][1],e[n][1],i(e[n-1][0],e[n][0],t));return e[e.length-1][1]},AS=TS(Sr),Oa=([i,e],t)=>vi((t-i)/(e-i),0,1),Dn=(i,e)=>Sr(i[0],i[1],e),RS=([i,e],t,n)=>[[0,0],[.2,.125],[.4,.375],[.6,.625],[.8,.875],[1,1]].map(([r,s])=>[ri(i,e,r),...t.map((a,o)=>ri(a,n[o],s))]),qm=([i,e],t,n,r=14,s=.06)=>{let a=1/(1-s),o=l=>l<s?a*l*l/(2*s):l>1-s?1-a*(1-l)*(1-l)/(2*s):a*(l-s/2);return Array.from({length:r+1},(l,f)=>[ri(i,e,f/r),...t.map((u,v)=>ri(u,n[v],o(f/r)))])},Kf=(i,e,t)=>{let n=i[0]-e[0],r=i[1]-e[1],s=i[2]-e[2],a=Math.hypot(n,r,s),o=Math.asin(s/a)/ia,l=Math.atan2(-n,r)/ia;return l+=360*Math.round((t-l)/360),[o,l,a,e[0],e[1],e[2]]},Xm=(i,e)=>{let t=null;return(n,r)=>{if(t===null||r>.25)t=n;else{let s=(n-t)*(1-Math.exp(-r*i)),a=e*r;t+=vi(s,-a,a)}return t}},Bn=si.uf,CS=Bn-si.n*(si.s+si.a),Sc=$m[0]-yl+.05,Qm=.35,PS=.0068,LS=1/2-.0245,IS=1.3,Yf=CS-.08,$f=wv(Ku);function DS(i,e,t,n){let r=Sr(-1.15,Qm,e);n.set(ri((($f[i][0]+$f[i][1])/2-.5)*Jm,(i-3)*PS,r)+t*ri(($f[i][1]-$f[i][0])/2*Jm,LS,r),-e,ri(Eo,.012,Sr(-1.15,-.5,e)))}var FS=zm([[1.75,-5.2],[Ml,Jf],[2.7,2.6],[3.28,Bn+.35],[30,Bn+.351]]),Zm=3.1,Km=si.n+3.4,Qf={weg:Ym,laenge:Gm,zone:$m,breite:Jm,leit:Ku,licht:[[0,0],[_l(1),2.4],[_l(1.75),6.2],[_l(Ml),yl+Jf],[_l(2.7),yl+.6],[_l(It(17.8)),yl+.7],[_l(It(18.1)),38.4],[_l(It(20.1)),38.8],[1,Gm]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s}=i,a=t+yl,o=i.KUNDE.station||{},l=new Kr;l.name="Station Middendorf",l.position.set(n,-a,0),l.visible=!1,e.add(l);let f=Uv(i,l),u=Bv(i,l,f),v=kv(i,l,f),_=Av(i,{ab:t+$m[0],laenge:1.4}),S=i.korn&&i.korn.uniforms.uRand||{value:.85},w=(()=>{let T=[];for(let U=Sc;U<Yf+.3;U+=.09)T.push(U);return T})(),R=Tv(i,{ort:DS,von:Sc,bis:Yf+.3,stuetzen:w,quer:4,eltern:l,order:45,frei:.22,leit:Ku,koerner:7,gleich:[Jf,Qm,1e5,1e6],nah:[.15,1.1],kopf:.85,daempf:[-1,Qm,.21]});R.netz.name="Sieben Bahnen",R.wert.schub.value=-a;let x=new bn(new mi(7,4.2),new jt({name:"Abdeckung",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vU; void main() { vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float vU; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(${(Sc-.05).toFixed(3)}, ${(Sc+.3).toFixed(3)}, vU)); }`}));x.geometry.translate(0,-(Sc-.05+2.1),0),x.name="Abdeckung",x.position.set(n,-a,Eo),x.renderOrder=28,x.frustumCulled=!1,x.visible=!1,e.add(x);let p=null,H=()=>{if(p||e.traverse(_e=>{let Ze=_e.material&&_e.material.uniforms;Ze&&Ze.tC&&!p&&(p=Ze.tC.value)}),!p)return;let T=p.image.data,U=p.image.width,Q=r?.4:.25,ae=Math.ceil((a+4)/Q),ie=(_e,Ze)=>T[(_e*U+Ze)*4+3];if(!(Math.abs(ie(Ku,ae)/ie(0,ae)-1)<.001)){for(let _e=ae;_e<U;_e++){let Ze=ie(Ku,_e)/ie(0,_e),st=6+Ze;if(Ze<1.001)continue;let Dt=(T[_e*4]-n)/(.5/st-.5),Lt=ie(0,_e)*st/7;for(let Yt=0;Yt<7;Yt++){let Ot=(Yt*U+_e)*4;T[Ot]=n+((Yt+.5)/7-.5)*Dt,T[Ot+3]=Lt}}p.needsUpdate=!0}},N={3:km(i,f,{u:Bn-1,z:3.5,breite:3}),1.45:km(i,f,{u:Bn-.75,z:2.9,breite:1.45})},L=N[3],j=L.uL,q=L.zL,Z=1.55,re=0,z=1.45,D=3,ee=new oi,Le=new oi,ve=new oi().makeBasis(ar(0,1,0),ar(0,0,1),ar(1,0,0)),Ae=new fi().setFromRotationMatrix(ve),Y=1,ye=.11,Ge=Array.from({length:4},(T,U)=>{let Q=new bn(new mi(1,1),new jt({name:"Lichtstufe",transparent:!0,depthWrite:!1,side:gi,blending:bo,blendSrc:So,blendDst:Qs,uniforms:{uSp:i.U.uSp,uA:{value:0},uFest:{value:0},uG:{value:new ot(1,1)},uZeit:i.U.uZeit},vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uSp[7]; uniform float uA, uFest, uZeit; uniform vec2 uG; varying vec2 vU;
        void main() { vec2 gr = uG + ${(2*ye).toFixed(3)}, p = (vU - .5) * gr, hb = uG * .5, d2 = abs(p) - hb; float aus = length(max(d2, 0.0)), innen = min(max(d2.x, d2.y), 0.0), d = aus + innen, px = max(fwidth(p.x), fwidth(p.y));
          float xr = clamp(p.x / uG.x + .5, 0.0, 1.0), e = min(xr, 1.0 - xr) * uG.x / .035, st = clamp(e * 3.0, 0.0, 2.99); int nr = xr < .5 ? int(st) : 6 - int(st);
          vec3 kern = mix(uSp[nr] * 1.05, vec3(1.0, .76, .42) * (1.30 + .10 * sin(p.x * 9.0 - uZeit * 1.7) * (1.0 - uFest)), smoothstep(.72, 1.0, e));
          float ak = 1.0 - smoothstep(-px, px, d), hof = exp(-aus * aus / .0016) * .42 * (1.0 - uFest) * (1.0 - ak);
          gl_FragColor = vec4((kern * ak + vec3(1.0, .72, .36) * hof) * uA, ak * uA); }`}));return Q.name="Lichtstufe "+(U+1),Q.renderOrder=63,Q.frustumCulled=!1,Q.visible=!1,Q.matrixAutoUpdate=!1,l.add(Q),Q}),oe=new fi,Ye=new fi,nt=ar(0,0,0),Re=ar(1,1,1),Gt=(T,U)=>{let Q=Ge[T],ae=Oa([Hv[0]+Vv*(3-T),Hv[1]+Vv*(3-T)],U),ie=Dn([Xf[1],Xf[1]+.05],U),_e=Sr(0,.12,ae)*(1-ie);if(Q.visible=_e>.002,!Q.visible)return;let Ze=Y+T,[st,Dt,Lt,Yt]=L.balken(T),Ot=Dt,Pn=Sr(.1,.86,ae),zt=Sr(.3,.92,ae);nt.set(ri(0,-.5+.012,Pn),-ri(Bn-(Ze+.5)*si.a,st,Pn),ri((Ze+1)*si.s+.014,Ot,Sr(.04,.92,ae))),Ye.copy(oe).slerp(Ae,Sr(.16,.8,ae));let yt=ri(1,Lt,zt),et=ri(si.a,Yt,zt);Re.set(yt+2*ye,et+2*ye,1),Q.material.uniforms.uG.value.set(yt,et),Q.matrix.compose(nt,Ye,Re),Q.matrixWorldNeedsUpdate=!0,Q.material.uniforms.uA.value=_e,Q.material.uniforms.uFest.value=Sr(.55,1,ae)},qt=T=>{let U=T,Q=q-re,ae=(Ai,Zi,Gn,Qn)=>[Ai,...Kf(Zi,Gn,Qn)],ie=U?[[2.45,64,-2,7,0,-.1,0],[2.75,45,-4,5.9,0,2,0],[3.05,30,-7,5.1,0,4.9,0],ae(3.38,[.8,Bn+2.9,1.7],[0,Bn-1.3,.1],-11)]:[[2.45,62,-4,6.6,0,-.2,0],[2.75,40,-9,5.6,0,1.9,0],[3.05,22,-14,5,0,4.4,.05],ae(3.38,[1.6,Bn+2.6,.9],[0,Bn-1.6,.12],-20)],_e=U?[ae(3.95,[1.9,Bn+2.9,1.9],[0,Bn-.9,.75],-26),ae(4.9,[2.3,Bn+3.1,2.3],[-.05,Bn-1.5,1.25],-27),ae(5.85,[2.6,Bn+3.3,2.7],[-.05,Bn-1.75,1.6],-27)]:[ae(3.95,[2.7,Bn+1.9,1.25],[0,Bn-1,.55],-43),ae(4.9,[3.4,Bn+1.7,1.8],[0,Bn-1.9,1.15],-45),ae(6,[3.7,Bn+1.6,2.25],[0,Bn-2,1.45],-47)],Ze=[Bn-6*si.a,7*si.s],st=[Bn-8*si.a,9*si.s],Dt=U?[ae(Ro[0]+.25,[.9,Ze[0]+.46,Ze[1]+.93],[-.15,Ze[0]-.06,Ze[1]+.25],-64),ae(Ro[1]-.1,[.9,st[0]+.46,st[1]+.93],[-.15,st[0]-.06,st[1]+.25],-64)]:[ae(Ro[0]+.15,[1.05,Ze[0]+.55,Ze[1]+.38],[.25,Ze[0]-.08,Ze[1]-.02],-52),ae(Ro[1]-.05,[1.05,st[0]+.55,st[1]+.38],[.25,st[0]-.08,st[1]-.02],-52)],Lt=U?[[2.1,Bn+2.07,2.18],[-.05,Bn-1.8,1.7]]:[[4.4,Bn+2.3,2],[-.1,Bn-1.75,1.6]],Yt=U?[[2.79,Bn+3.38,2.84],[-.05,Bn-1.75,2.2]]:[[5.91,Bn+3.275,2.4],[0,Bn-2.1,1.7]],Ot=U?[[2.75,Bn+3.34,2.84],[-.05,Bn-1.8,2.2]]:[[5.8,Bn+3.22,2.4],[0,Bn-2.15,1.7]],Pn=U?[[-.5+4,4.2+2,4.2],[-.5,4.2+1.85,4.2]]:[[-.5+7.65,4.2+1.3,2.56],[-.5,4.2+.3,2.56]],zt=U?[[-.5+4,4.2+1.9,4.2],[-.5,4.2+1.8,4.2]]:[[-.5+7.6,4.2+1.15,2.56],[-.5,4.2+.2,2.56]],yt=[0,-90,Z,-.5,j,Q],et=U?1.36:1.7,yn=[0,-90,et,-.5,j+D*(U?.385:.335),q-(U?.24:.06)*et],St=U?[0,-90,1,-.5,j+D*.4,q-.1]:yn,Ln=Z*z,Sn=21.6-yl,Ti=Kf(...zt,-90),ur=U?Kf([-.5+2.9,Bn-.4,2],[-.5,Bn-.7,1.9],-90):Kf([-.5+5.2,Bn-.4,2.25],[-.5,Bn-1,2.05],-90);return{uF:Sn,tiefG:Ln,bahn:[[1.75,104,0,8.41,0,null,-.045],...ie,..._e,...Dt,ae(Zu[0]+(U?.55:.45),...Lt,-45),ae(Qr[0]+.2,...Yt,-45),ae(Qr[1]-.1,...Ot,-45),ae(ka[0]+(U?.65:.25),...Pn,-80),[It(16.3),...Ti],...qm([It(16.34),It(16.85)],Ti,ur,8,.2),...qm([It(17.05),It(U?17.72:17.62)],ur,U?St:yn,10,.2),[It(17.74),...St],...RS([It(17.78),It(18.15)],St,yt),...qm(Wv,yt,[90,0,Ln,0,Sn,Eo]),[qv,90,0,Ln,0,Sn,Eo],[It(19.7),90,0,Ln,0,Sn+1.9*Ln/5.2,Eo],[It(20),90,0,Ln*1.05,0,Sn+5.2*Ln/5.2,Eo],[It(20.25),92,0,7.2,0,Sn+8.2,-.05],[Ov,104,0,8.41,0,Gm-yl+.16,-.045]].sort((Ai,Zi)=>Ai[0]-Zi[0])}},be=!1,We=null,ht=null,Je=document.querySelector("main.lw")||document.body,Wt=document.documentElement,Zt=Rv("mi-schild",`<i></i>${o.schild||"F\xFCr Middendorf inszeniert"}`),en=document.querySelector('[data-lw-ort="treppauf"]'),_n=en&&en.querySelector("h2 em"),Ie=!0,tt=0,O=1,pt=-1,Ve=(()=>{let T={};return(U,Q)=>{T[U]!==Q&&(T[U]=Q,Wt.classList.toggle(U,Q))}})(),Tt=Je.querySelector(".lw-schluss"),ct=T=>{Tt?Tt.before(T):Je.appendChild(T)},tn=null,Be=T=>{T!==tn&&Tt&&(tn=T,Tt.inert=T)},F=document.createElement("button");F.type="button",F.className="mi-griff",F.inert=!0,F.setAttribute("role","slider"),F.setAttribute("aria-orientation","vertical"),F.setAttribute("aria-label","Geschossh\xF6he: nach oben oder unten ziehen, oder Pfeiltasten"),F.setAttribute("aria-valuemin",String(Math.round(2.4*100))),F.setAttribute("aria-valuemax",String(Math.round(3.2*100))),F.innerHTML='<i aria-hidden="true"></i><span aria-hidden="true">ziehen</span>',ct(F);let C=document.createElement("p");C.className="mi-mass",C.setAttribute("aria-live","polite"),C.innerHTML='<span><b>Geschossh\xF6he</b> <output class="mi-m-h"></output></span><span><output class="mi-m-n"></output> Steigungen</span><span>je <output class="mi-m-s"></output></span><span>Auftritt <output class="mi-m-a"></output></span><span>Schrittma\xDF 63 cm</span>',ct(C);let he=C.querySelector(".mi-m-h"),Ee=C.querySelector(".mi-m-n"),He=C.querySelector(".mi-m-s"),Oe=C.querySelector(".mi-m-a"),Et="",xt=T=>{let U=Fv(T),Q=U.H+U.n;Q!==Et&&(Et=Q,he.textContent=U.H+" m",Ee.textContent=U.n,He.textContent=U.s+" cm",Oe.textContent=U.a+" cm",F.setAttribute("aria-valuenow",String(Math.round(T*100))),F.setAttribute("aria-valuetext",`${U.H} Meter, ${U.n} Steigungen`))},ut=2.75,xn=!1,qe={zieht:!1,id:null,y0:0,Hs:2.75,proM:220},Rt=Nm(13);F.addEventListener("pointerdown",T=>{if(!(!xn||T.pointerType==="mouse"&&T.button!==0)){qe.zieht=!0,qe.id=T.pointerId,qe.y0=T.clientY,qe.Hs=ut;try{F.setPointerCapture(T.pointerId)}catch{}F.classList.add("mi-zieht")}}),F.addEventListener("pointermove",T=>{!qe.zieht||T.pointerId!==qe.id||(ut=vi(qe.Hs-(T.clientY-qe.y0)/Math.max(40,qe.proM),2.4,3.2))});let Bt=T=>{T.pointerId===qe.id&&(qe.zieht=!1,qe.id=null,F.classList.remove("mi-zieht"))};F.addEventListener("pointerup",Bt),F.addEventListener("pointercancel",Bt),F.addEventListener("lostpointercapture",Bt),F.addEventListener("keydown",T=>{if(!xn)return;let U={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,PageUp:.2,PageDown:-.2}[T.key];U?(ut=vi(Math.round((ut+U)*100)/100,2.4,3.2),T.preventDefault()):T.key==="Home"?(ut=2.4,T.preventDefault()):T.key==="End"&&(ut=3.2,T.preventDefault())});let un=ar(0,0,0),kt=ar(0,0,0),kn=-1,cn=-1,Xn=-1,ne=(T,U)=>{let Q=T>.5;Q!==xn&&(xn=Q,F.inert=!Q,Ve("lw-selbst",Q),Ve("mi-selbst",Q),Je.classList.toggle("mi-drehbar",Q),Q||(lt.zieht=!1,qe.zieht=!1,F.classList.remove("mi-zieht")));let ae=Math.round(T*50)/50;if(ae!==Xn){Xn=ae;let Ze=ae.toFixed(2),st=ae>.002?"visible":"hidden";F.style.opacity=Ze,F.style.visibility=st,C.style.opacity=Ze,C.style.visibility=st}if(ae<.002)return;xt(ut),s.updateMatrixWorld(),un.set(n+bc,-a-4.2,(qe.zieht?ut:U)+.9+.02).project(s),kt.set(n+bc,-a-4.2,(qe.zieht?ut:U)+.9+.32).project(s);let ie=Math.round((un.x*.5+.5)*innerWidth),_e=Math.round((-un.y*.5+.5)*innerHeight);qe.zieht||(qe.proM=Math.abs(kt.y-un.y)*.5*innerHeight/.3),(ie!==kn||_e!==cn)&&(kn=ie,cn=_e,F.style.transform=`translate3d(${ie}px, ${_e}px, 0)`)},_t=document.createElement("aside");_t.className="mi-ref",_t.inert=!0,_t.setAttribute("aria-label","Referenz: der Carport-Planer auf der Website der Zimmerei Schophuis"),_t.innerHTML=`<p class="mi-ref-schild"><i></i>Referenz \xB7 von mir gebaut</p><div class="mi-ref-fenster"><div class="mi-ref-leiste"><i></i><i></i><i></i><span>schophuis-dach.de</span></div><div class="mi-ref-bild"><video muted playsinline loop preload="none" tabindex="-1" poster="bilder/ref-sh-planer.webp" aria-label="Aufnahme: Im Planer auf der Website von Schophuis w\xE4chst ein Carport aus Holz, daneben stehen die Ma\xDFe"></video></div>
      <div class="mi-ref-fuss"><b>Zimmerei Schophuis <small>Neuenkirchen</small></b><a class="mi-ref-knopf" href="https://schophuis-dach.de/lohnabbund/privat/#planer" target="_blank" rel="noopener" aria-label="Live ansehen: Der Planer \xF6ffnet auf schophuis-dach.de in einem neuen Fenster">Live ansehen \u2197</a></div></div>`,ct(_t);let Ce=_t.querySelector("video");Ce.muted=!0;let Xe=!1,Ct=!1,gt=!1,Rn=(T,U)=>{let Q=T>.5;_t.style.opacity=T.toFixed(3),_t.style.visibility=T>.002?"visible":"hidden",Q!==gt&&(gt=Q,_t.inert=!Q),!Xe&&U>ka[0]-1.6&&U<ka[1]+1.2&&(Xe=!0,Ce.src="bilder/ref-sh-planer.mp4",Ce.load());let ae=Xe&&T>.05;if(ae!==Ct)if(Ct=ae,ae){let ie=Ce.play();ie&&ie.catch&&ie.catch(()=>{})}else Ce.pause()},lt={dreh:0,kipp:0,vd:0,vk:0,zieht:!1,sicher:!1,id:null,x:0,y:0,x0:0,y0:0,t:0},Kn=[-4,30],In=Nm(3.2),Vn=T=>!!(T&&T.closest&&T.closest("a,button,input,textarea,select,header,.mi-griff,.mi-mass,.mi-ref,.kopf")),lr=()=>150/Math.max(320,Math.min(innerWidth,1100))+.14;addEventListener("pointerdown",T=>{!xn||Vn(T.target)||T.pointerType==="mouse"&&T.button!==0||(lt.id=T.pointerId,lt.zieht=!0,lt.sicher=T.pointerType!=="touch",lt.x=lt.x0=T.clientX,lt.y=lt.y0=T.clientY,lt.t=performance.now(),lt.vd=lt.vk=0,lt.sicher&&Je.classList.add("mi-zieht"))},{passive:!0}),addEventListener("pointermove",T=>{if(!lt.zieht||T.pointerId!==lt.id)return;let U=T.clientX-lt.x,Q=T.clientY-lt.y;if(!lt.sicher){let st=Math.abs(T.clientX-lt.x0),Dt=Math.abs(T.clientY-lt.y0);if(Dt>1.3*st&&Dt>8){lt.zieht=!1;return}if(st<7)return;lt.sicher=!0,lt.x=T.clientX,lt.y=T.clientY,Je.classList.add("mi-zieht");return}let ae=performance.now(),ie=Math.max(.008,(ae-lt.t)/1e3),_e=lr(),Ze=T.pointerType!=="touch";if(lt.t=ae,lt.x=T.clientX,lt.y=T.clientY,lt.dreh+=U*_e,lt.vd+=(U*_e/ie-lt.vd)*.45,Ze){let st=vi(lt.kipp+Q*_e*.55,Kn[0],Kn[1]);lt.vk+=((st-lt.kipp)/ie-lt.vk)*.45,lt.kipp=st}},{passive:!0});let cr=T=>{T.pointerId===lt.id&&(lt.zieht=!1,lt.id=null,Je.classList.remove("mi-zieht"),(T.type==="pointercancel"||performance.now()-lt.t>120)&&(lt.vd=lt.vk=0))};addEventListener("pointerup",cr,{passive:!0}),addEventListener("pointercancel",cr,{passive:!0});let hs=(T,U)=>{if(Ve("mi-gedreht",U&&(Math.abs(lt.dreh)>5||Math.abs(lt.kipp)>4||lt.zieht&&lt.sicher)),!lt.zieht){lt.dreh+=lt.vd*T,lt.kipp=vi(lt.kipp+lt.vk*T,Kn[0],Kn[1]);let ae=Math.exp(-T*3.6);lt.vd*=ae,lt.vk*=ae,Math.abs(lt.vd)<.05&&(lt.vd=0),Math.abs(lt.vk)<.05&&(lt.vk=0)}let Q=In(U,T);return Q<.002&&!U?lt.dreh=lt.kipp=lt.vd=lt.vk=0:!U&&!lt.zieht&&(lt.dreh-=360*Math.round(lt.dreh/360),lt.vd=lt.vk=0),Q},zi=[[1.9,"ruhe"],[2.85,"wirbel"],[3.72,"stopp"],[Tr[0],"finale"]],jr="aus",Ha=-1,ra=0,sa=(T,U)=>{if(!T.ton||!T.ton.ereignis)return;let Q="aus";zi.forEach(([ie,_e])=>{U>=ie&&(Q=_e)});let ae=Math.round(Oa([zi[1][0],zi[2][0]],U)*16)/16;ae!==Ha&&(Ha=ae,T.ton.ereignis("station-wirbel",ae)),Q!==jr&&(jr=Q,T.ton.ereignis("station",Q)),ra<Gv&&U>=Gv&&U-ra<.5&&Q==="finale"&&T.ton.ereignis("station-akzent"),ra=U},Nr=Xm(9,26),aa=Xm(9,26),oa=Xm(6,9),ks=l.position,Os=0,la=0,Va=(T,U)=>{if(T=Math.round(T*400)/400,U=Math.round(U*400)/400,T===Os&&U===la)return;Os=T,la=U;let Q=s.aspect;!T&&!U?s.clearViewOffset():s.setViewOffset(Q,1,-T*Q,U,Q,1)};function ca(){return-L.U.uKanteU.value*z}function Co(T){let U=T>Xf[0]-.02&&T<It(20.1),Q=L.wert;if(Object.values(N).forEach(ie=>{ie.tafel.visible=U&&ie===L}),!U)return;Q.licht.value=Dn(Xf,T),Q.stufen.value=Dn(MS,T),Q.da.value=Dn(Zf,T),Q.tritt.value=Dn(bS,T),Q.wort.value=Oa(SS,T),Q.unter.value=Oa(wS,T),Q.sonne.value=Oa(ES,T),Q.kantig.value=Dn([It(18.4),It(18.9)],T),Q.hell.value=1;let ae=Math.tan(s.fov*ia/2)*Z;L.U.uDicke.value=.34/z*(be?.8:1),L.U.uKanteU.value=-re-ae*1.03-L.U.uDicke.value*.62,L.U.uKante.value=1,T<=Wv[0]?ee.copy(ve).setPosition(n+-.5,-a-j,q):T<=qv?(s.updateMatrixWorld(!0),ee.copy(s.matrixWorld).multiply(Le.makeTranslation(0,re,-Z))):ee.makeScale(z,z,z).setPosition(n,-a-ht.uF+re*z,Eo),L.tafel.matrix.copy(ee),L.tafel.matrixWorldNeedsUpdate=!0}return{groesse(T){be=T<1;let U=Math.tan(s.fov*ia/2),Q=2*U*Math.max(T,.3);D=be?1.45:3,Z=be?D/(.86*Q):Math.max(3,D/(.62*Q)),re=be?.3*U*Z:.22*U*Z,z=(be?3.95:5.3)/Z,L=N[D],j=L.uL,q=L.zL,ht=qt(be),We=Sv(i,{bahn:ht.bahn,S0:a,an:[1.75,2.3],raus:[It(20),Ov-.005],folgtBis:[2,2.45],folgtAb:[40,41],schmal:1}),We.groesse(T)},bild(T){let U=T.t*Ym,Q=T.dt;sa(T,U);let ae=U>1.4&&U<Zf[1]+.02;l.visible=ae;let ie=Dn([It(18.3),It(18.6)],U),_e=Dn([2.45,2.95],U)*(1-ie),Ze=Dn(be?[It(20.31),It(20.46)]:[It(19.97),It(20.12)],U),st=Dn(Tr,U),Dt=Dn([It(17.3),It(17.9)],U);f.dunkel.material.uniforms.uAn.value=_e,f.dunkel.visible=_e>.001,x.visible=U>1.4&&U<It(17.9),_e>.001&&(i.U.bandHell.value*=1-_e),i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Dn([3,3.4],U)*(1-Ze));let Lt=Math.max(Oa(Ao,U)*Wm-Zm,0)+Oa([Ao[1],Ao[1]+.55],U)*(Km-Wm+Zm),Yt=Dn([si.n-.5,Km-.4],Lt);i.leuchten&&(i.leuchten.strength*=ri(1,.5,Dn([2.3,2.9],U)*(1-Ze))*ri(1,ri(.42,.08,Yt),Dn([Tr[0]-.15,Tr[0]+.25],U)*(1-Ze))*(1-Dn([It(17.1),It(17.5)],U)*(1-Ze))),S.value=ri(.85,.05,Dn([Tr[0],Tr[1]+.5],U)*(1-Ze)),U>It(18.24)&&H(),U>It(18.3)&&(i.U.uFront.value=a+ht.uF+re*-z+ca()+AS([[It(19.38),-.2],[It(19.48),1.2],[It(19.65),6],[It(19.9),14],[It(20.2),30]])(U));let Ot=Math.round((1-Dn([Tr[0],Tr[1]],U)+Dn(be?[It(20.12),It(20.34)]:[It(19.96),It(20.16)],U))*50)/50;Ot!==O&&(O=Ot,Je.style.setProperty("--lw-oben",O>=1?"":String(+(O*.85).toFixed(3))),Je.style.setProperty("--ak-oben-zeit","0s"));{let Qn=Math.round(Dn([Tr[0]+.12,Tr[1]-.08],U)*25)/25;Qn!==pt&&en&&(pt=Qn,en.style.setProperty("--mi-hell",Qn))}let Pn=U>Tr[0]+.3&&U<It(be?20.24:19.94);if(Ve("mi-tag",Pn),Ve("mi-hell",U>Tr[1]&&U<It(20.2)),Ve("mi-geht",U>It(19.46)&&U<It(be?20.36:20.02)),Zt.zeig(Dn([.25,.5],U)*(1-Dn([3.4,3.8],U))),Math.abs(U-tt)>.02){let Qn=U>tt;Qn!==Ie&&(Ie=Qn,_n&&(_n.textContent=Qn?"auf.":"ab.")),tt=U}Be(U<It(19.85));let zt=Dn([Qr[0],Qr[0]+.3],U)*(1-Dn([Qr[1]-.3,Qr[1]],U));Rn(Dn(be?[ka[0]+.4,ka[0]+.75]:[ka[0]+.05,ka[0]+.5],U)*(1-Dn([ka[1]-.45,ka[1]],U)),U);let yt=hs(Q,xn?1:0)*Dn([Qr[0]-.1,Qr[0]+.3],U)*(1-Dn([Qr[1]-.3,Qr[1]+.15],U)),et=1-Dn([It(16.8),It(17.4)],U)*(1-Dn([It(19.8),It(20)],U)),yn=.5*et*(1-yt)*(1-.6*Dn([Ro[0]-.3,Ro[0]],U)*(1-Dn([Ro[1],Ro[1]+.3],U)));{let Qn=Dn([Qr[0]-.45,Qr[0]+.1],U)*(1-Dn([Qr[1]-.05,Qr[1]+.4],U));Va(be?0:.13*Qn,be?.07*Qn:0)}We.setze(U,{...T,zx:T.zx*yn,zy:T.zy*yn,dreh:lt.dreh*yt,kipp:lt.kipp*yt}),_.setze(U>It(17.5)?0:We.flach(U)*(1-st)),Co(U),!xn&&!qe.zieht&&zt<.01&&(ut=2.75);let St=Rt(xn?ut:2.75,Q);if(!ae){f.zeig(!1,0,0,0,s),u.setze({an:!1}),v.setze(u.zustand,2.75,-9,0,0),R.netz.visible=!1,Ge.forEach(Qn=>{Qn.visible=!1}),ne(0,St);return}f.zeig(!0,st*(1-Dn([Zf[0],Zf[1]],U)),st,Dn([Tr[0]+.1,Tr[1]+.2],U),s),f.wert.ort.value.w=1,f.wert.weiss.value=Dn([It(16.4),It(17.7)],U);let Ln=U<Ml?Math.min(T.front-a,Jf):FS(U),Sn=Dn([Ao[0]+.02,Ao[0]+.5],U);R.netz.visible=U<Ao[0]+.6,R.wert.auslauf.value=ri(.3,2.2,Dn([2.45,2.9],U)),R.wert.vorn.value=Math.min(Ln,Yf),R.wert.hinten.value=ri(Sc,Yf+.4,Sn),R.wert.hell.value=1-.25*Sn;let Ti=Nr(Oa(Ao,U)*Wm,Q),ur=Math.min(aa(Lt,Q),Math.max(Ti-Zm,U>Ao[1]?Km:0)),Ai=oa(ri(xl-.2,si.lauf+.3,Oa([Zu[0]-.15,Zu[1]-.2],U)),Q),Zi=Dn([Tr[0]+.1,Tr[1]+.2],U);u.wert.hell.value=ri(1.06,1.42,st),f.wert.gl2.value.y=ri(.85,.34,st)*(1-Yt)*Dn([Ml,Ml+.4],U);let Gn=u.setze({dt:Q,falz:Ti,holz:ur,H:St,kopfX:Math.max(Bn-Ln,-.9),vorband:(1-Sn)*Dn([Ml,Ml+.3],U),vorLang:IS,hand:v.setze(u.zustand,St,Ai,Dn([Zu[0]-.2,Zu[0]],U),Zi)});ne(zt,St);for(let Qn=0;Qn<4;Qn++)Gt(Qn,U)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){o("ruhig");return}let l=null;try{l=document.createElement("canvas").getContext("webgl2")}catch{}if(!l){o("kein-webgl2");return}i.classList.add("lw-3d");let f="";try{let c=l.getExtension("WEBGL_debug_renderer_info");c&&(f=String(l.getParameter(c.UNMASKED_RENDERER_WEBGL)||""));let M=l.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}l=null,n.has("grafik")&&(f=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),_=(n.get("aus")||"").split(","),S=ce,w=(c,M,E)=>new S(c,M,E),R=Math.PI*2,x=(c,M,E)=>Math.min(E,Math.max(M,c)),p=(c,M,E)=>{let d=x((E-c)/(M-c),0,1);return d*d*(3-2*d)},H=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),N=()=>{let c=0;for(let M=0;M<4;M++)c+=H();return(c-2)*.87},L=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new An().setRGB(c[0],c[1],c[2],pi));function j(c,M){c=x(c,0,1)*6;let E=Math.min(5,Math.floor(c));return(M||new An).copy(L[E]).lerp(L[E+1],c-E)}Object.keys(sr.spektrum||{}).forEach(function(c){let M=sr.spektrum[c],E=new An().setStyle(M[0],pi),d={};E.getRGB(d,pi);let I=Math.max(d.r,d.g,d.b,.001);E.setRGB(d.r/I,d.g/I,d.b/I,pi),L[+c]&&L[+c].lerp(E,x(+M[1],0,1))});let q=new An(1,.97,.92),Z=c=>1.47+.15*c,re=1.05,z={x:0,z:.34};function D(c){let M=[];for(let E=0;E<3;E++){let d=c+E*R/3;M.push([z.x+re*Math.cos(d),z.z+re*Math.sin(d)])}return M}function ee(c,M,E,d,I,W){let X=-(c*E+M*d),$=I/W,K=1-$*$*(1-X*X);if(K<0)return null;let me=$*X-Math.sqrt(K);return[$*c+me*E,$*M+me*d]}function Le(c,M){let E=D(c),d=-50,I=0,W=1,X=0,$=!1,K=[];for(let me=0;me<6;me++){let fe=null;for(let pe=0;pe<3;pe++){let De=E[pe],Ue=E[(pe+1)%3],Qe=Ue[0]-De[0],$e=Ue[1]-De[1],de=W*$e-X*Qe;if(Math.abs(de)<1e-9)continue;let it=((De[0]-d)*$e-(De[1]-I)*Qe)/de,on=((De[0]-d)*X-(De[1]-I)*W)/de;if(it>1e-6&&on>=0&&on<=1&&(!fe||it<fe.t)){let At=$e,Fe=-Qe,ke=Math.hypot(At,Fe);At/=ke,Fe/=ke;let vt=(De[0]+Ue[0])/2-z.x,rt=(De[1]+Ue[1])/2-z.z;At*vt+Fe*rt<0&&(At=-At,Fe=-Fe),fe={t:it,nx:At,nz:Fe,s:on,k:pe}}}if(!fe)return null;if(d+=W*fe.t,I+=X*fe.t,K.push([d,I,fe.s,fe.k]),$){let pe=ee(W,X,-fe.nx,-fe.nz,M,1);if(pe)return{ein:K[0],aus:[d,I],d:pe};let De=W*fe.nx+X*fe.nz;W-=2*De*fe.nx,X-=2*De*fe.nz}else{let pe=ee(W,X,fe.nx,fe.nz,1,M);if(!pe)return null;W=pe[0],X=pe[1],$=!0}}return null}let ve=0,Ae=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let M=Le(c,Z(.5));if(!M)continue;let E=Math.atan2(M.d[1],M.d[0]);E>.2&&E<Ae&&M.ein[2]>.3&&M.ein[2]<.7&&(Ae=E,ve=c)}let Y={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:sr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ye=c=>x((c-Y.geburt[0])/(Y.geburt[1]-Y.geburt[0]),0,1),Ge=Y.bruch,oe=Y.ideen[1]+8e-4,Ye={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(sr.worte){let c=sr.worte;c.funke&&(Ye.funke=c.funke),c.fest&&c.fest.length&&(Ye.fest=c.fest),c.linie&&c.linie.length===8&&(Ye.linie=c.linie),c.versteckt&&c.versteckt.length&&(Ye.versteckt=c.versteckt.concat(Ye.versteckt.slice(0,c.allgemeineDazu||0)))}let nt=sr.konzept&&sr.konzept.length===7?sr.konzept:null,Re=7,Gt=u?.4:.25,qt=Qf&&Qf.baue?Qf:null,be=!!qt&&!n.has("ganz"),We=.875,ht=qt?qt.weg*100/1400:0,Je=1+ht,Wt=c=>c>We?c+ht:c,Zt=c=>c<=We?c:c<=We+ht?We:c-ht,en=c=>ht?x((c-We)/ht,0,1):0,_n=c=>/^s3:/.test(c)?We+parseFloat(c.slice(3))*ht:Wt(+c),Ie=-22,tt=[28,45],O=60,pt=qt?qt.laenge:0,Ve=O+pt,Tt=-18.5,ct=-4.6,tn=-8.6,Be=3.6,F=1.1,C=c=>Be*(1-.93*p(tn,ct,c)),he=Ie+.8,Ee=Tt-.75,He=Ee+.3,Oe=2.6,Et=8,xt=1.26,ut=u?1.4:1.9,xn=.55,qe=He+Oe+2.45,Rt=c=>qe+c*xt,Bt=8.6,un=1,kt=.35,kn=1.5,cn=9.4,Xn=1,ne=cn+(Re-1)*Xn,_t=c=>Bt+(c-3)*un,Ce=c=>kn*(c-3)*(c-3)/9,Xe=c=>2*kn*(c-3)/(9*un),Ct=c=>cn+c*Xn,gt=Math.ceil(Ve/Gt)+1,Rn=Math.ceil((ne+2)/Gt)+1,lt=c=>c/(Re-1),Kn=[];for(let c=0;c<Re;c++)Kn.push(Le(ve,Z(lt(c))));let In=Kn[0].ein[0],Vn=[{s:tt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:sr.leit&&sr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:sr.werkNamen&&sr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:tt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:sr.leit&&sr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Vn.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=j(c.u)});let lr=Vn[1].unten_s+5,cr=Vn.slice(),hs=qt?{s:lr+(qt.zone[0]+qt.zone[1])/2,b:qt.breite,h:qt.zone[1]-qt.zone[0],oben_s:lr+qt.zone[0],unten_s:lr+qt.zone[1],leit:qt.leit,leitText:sr.station&&sr.station.leitText||""}:null;hs&&cr.push(hs);let zi=new Float32Array(Re),jr=u?ne+1.05:ne+(nt?2.3:.15);function Ha(c,M,E){let d=cr[c];return M!==d.leit?0:c===cr.length-1?1-p(d.unten_s+.6,d.unten_s+3,E):1}let ra=w(),sa=w(),Nr=[0,0,0,0];function aa(c,M,E){let d=M.d[1]/M.d[0],I=M.aus[1],W=M.aus[0],X=_t(c),$=Ct(c),K=2*(W+(X-I)/d)-$,me=Math.max($-K,.5),fe=x((E-K)/me,0,1);return E<=K?(Nr[0]=I+d*(E-W),Nr[1]=d):E>=$?(Nr[0]=X,Nr[1]=0):(Nr[0]=I+d*(K-W)+d*(E-K-me*fe*fe*fe*(1-.5*fe)),Nr[1]=d*(1-fe*fe*(3-2*fe))),Nr[2]=fe,Nr[3]=Ce(c)*p(K,$+1.5,E),Nr}function oa(c,M,E,d,I){let W=E[c],X=p(1.5,6,M),$=(W.aus[0]+W.d[0]*M)*(1-X)+M*X,K=aa(c,W,$),me=K[0],fe=K[1],pe=K[2],De=K[3],Ue=c===3?0:De/Ce(c);d.set(me,-$,De),I.set(1,fe,Xe(c)*Ue+.42*Math.sin(Math.PI*pe)).normalize();let Qe=c<Re-1?c+1:c-1;K=aa(Qe,E[Qe],$);let $e=Math.max(.012,Math.hypot(K[0]-me,K[3]-De)/Math.sqrt(1+fe*fe)*.52),de=Math.min($e,kt)*(1+(c===Vn[0].leit?.78:.55)*zi[c]*p(cn-1.2,cn-.2,M)),it=1-p(.8,1.15,$e/kt);for(let Fe=0;Fe<cr.length;Fe++){let ke=cr[Fe],vt=Fe===cr.length-1;if(M<ke.oben_s-7||!vt&&M>ke.unten_s+6.4)continue;let rt=p(ke.oben_s-7,ke.oben_s-.8,M)*(vt?1:1-p(ke.unten_s+.8,ke.unten_s+6.4,M)),Me=0,nn=0;for(let Cn=0;Cn<Re;Cn++){let Ke=1+1.4*Ha(Fe,Cn,M);Me+=Ke,Cn<c&&(nn+=Ke)}let wt=1+1.4*Ha(Fe,c,M);ra.set(Bt+((nn+wt/2)/Me-.5)*ke.b,-M,-.06),d.lerp(ra,rt),sa.set(1,0,0),I.lerp(sa,rt).normalize(),de+=(wt/Me*ke.b/2*1.02-de)*rt,it=Math.max(it,rt)}let on=cr[cr.length-1].unten_s+.8,At=x((M-on)/(Ve-.15-on),0,1);return At>0&&(d.x+=(Bt-d.x)*At,d.z*=1-At,de=Math.max(.012,de*(1-At)*(1+1.8*At))),[de,it]}let ks=new Float32Array(gt*Re*4),Os=new Float32Array(gt*Re*4),la=w(),Va=w(),ca=Kn;function Co(c,M){ca=c;for(let E=0;E<Re;E++)for(let d=0;d<M;d++){let I=oa(E,d*Gt,c,la,Va),W=(E*gt+d)*4;ks[W]=la.x,ks[W+1]=la.y,ks[W+2]=la.z,ks[W+3]=I[0],Os[W]=Va.x,Os[W+1]=Va.y,Os[W+2]=Va.z,Os[W+3]=I[1]}}Co(Kn,gt);function T(c){let M=new vo(c,gt,Re,Yr,Ms);return M.minFilter=M.magFilter=Mr,M.needsUpdate=!0,M}let U=T(ks),Q=T(Os),ae=!1;function ie(c,M){let[E,d]=Vn,I=hs,W=1-Math.exp(-M*7),X=[p(jr,jr+.6,c)*(1-p(E.unten_s+2,E.unten_s+4,c)),p(E.unten_s+5.15,E.unten_s+5.75,c)*(1-p(d.unten_s+2,d.unten_s+4,c))];I&&X.push(p(d.unten_s+5.15,d.unten_s+5.75,c)*(1-p(I.unten_s+2,I.unten_s+4,c)));let $=!1,K=new Float32Array(Re);cr.forEach((me,fe)=>{K[me.leit]=Math.max(K[me.leit],X[fe])}),cr.map(me=>me.leit).filter((me,fe,pe)=>pe.indexOf(me)===fe).forEach(me=>{let fe=zi[me]+(K[me]-zi[me])*W;Math.abs(K[me]-fe)<.002&&(fe=K[me]),fe!==zi[me]&&(zi[me]=fe,$=!0)}),et.uLeitA.value=zi[E.leit],et.uLeitB.value=zi[d.leit],et.uLeitC.value=I&&I.leit!==E.leit&&I.leit!==d.leit?zi[I.leit]:0,($||!ae)&&(ae=!0,Co(ca,gt),U.needsUpdate=!0,Q.needsUpdate=!0)}let _e=new Uf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Ze=window.devicePixelRatio||1,st=Math.min(Ze,u?1.5:2),Dt=Math.min(Ze,u?1:1.25),Lt=v?(function(){let c=(d,I,W)=>({pr:Math.min(Ze,d),schein:1,menge:I,ms:W});if(u){let d=[1.5,1.25,1].filter(I=>I<=Ze+.01);return d.length||d.push(Ze),d.map(I=>c(I,1,0)).concat([c(.85,.55,0),c(.7,.4,0)])}let M=Math.min(Ze,2),E=[M];return[1.5,1.25,1].forEach(d=>{d<E[E.length-1]-.01&&E.push(d)}),E.map(d=>c(d,1,4)).concat([c(1,1,0),c(.8,.8,0),c(.65,.55,0),c(.5,.4,0)])})():(function(){let c=[st];[1.5,1.25,1].forEach(d=>{d<c[c.length-1]-.01&&d>=Dt-.01&&c.push(d)});let M=c.map(d=>({pr:d,schein:1,menge:1})),E=c[c.length-1];return M.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),M})(),Yt=1,Ot=n.has("fest")?Math.max(0,Math.min(Lt.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(f)?Lt.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(f)?Lt.findIndex(c=>!c.ms):0,Pn=u||v&&!Lt[Ot].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!Lt[Ot].ms),_e.setPixelRatio(Lt[Ot].pr),_e.setClearColor(0,1);let zt=new tl,yt=new yr(45,1,.05,300),et={uFront:{value:Ie},uZeit:{value:0},uMaus:{value:new ot(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:L},tC:{value:U},tB:{value:Q},uWelle0:{value:new Nn(0,0,0,-99)},uWelle1:{value:new Nn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Nn(0,22,0,0)},uStrahlL:{value:new Nn(0,0,0,0)},uRingL:{value:new Nn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},yn=(c,M)=>{let E={};return c.forEach(d=>{E[d]=et[d]}),Object.assign(E,M||{})},St={blending:Us,depthWrite:!1,depthTest:!1,transparent:!0},Ln=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Sn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ti=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ur=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Ai=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${gt}.0; const float NB = ${Re}.0; const float DS = ${Gt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Vn[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Vn[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${hs?hs.leit:99}.0))) * uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }`;(function(){let c=Re*gt*2,M=new Float32Array(c),E=new Float32Array(c),d=new Float32Array(c),I=[];for(let At=0,Fe=0;At<Re;At++)for(let ke=0;ke<gt;ke++)for(let vt=0;vt<2;vt++,Fe++)M[Fe]=ke*Gt,E[Fe]=vt?1:-1,d[Fe]=At;for(let At=0;At<Re;At++)for(let Fe=0;Fe<gt-1;Fe++){let ke=(At*gt+Fe)*2;I.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}let W=new Jn;W.setAttribute("position",new Jt(new Float32Array(c*3),3)),W.setAttribute("aS",new Jt(M,1)),W.setAttribute("aU",new Jt(E,1)),W.setAttribute("aI",new Jt(d,1)),W.setIndex(I);let X=new bn(W,new jt(Object.assign({side:gi,uniforms:yn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Ln+Sn+Ai+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Ln+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},St)));X.frustumCulled=!1,X.renderOrder=3,zt.add(X),et.bandHell=X.material.uniforms.uHell;let $=u?900:2600,K=$*2,me=new Float32Array(K),fe=new Float32Array(K),pe=new Float32Array(K),De=new Float32Array(K),Ue=new Float32Array(K),Qe=new Float32Array(K);for(let At=0;At<$;At++){let Fe=Math.floor(H()*Re),ke=H()*Ve,vt=(H()*2-1)*.95,rt=1.6+H()*3.4,Me=H()*100;for(let nn=0;nn<2;nn++){let wt=At*2+nn;me[wt]=Fe,fe[wt]=ke,pe[wt]=vt,De[wt]=rt,Ue[wt]=Me,Qe[wt]=nn}}let $e=new Jn;$e.setAttribute("position",new Jt(new Float32Array(K*3),3)),[["aI",me],["aS0",fe],["aU",pe],["aV",De],["aK",Ue],["aEnde",Qe]].forEach(At=>$e.setAttribute(At[0],new Jt(At[1],1)));let de=At=>new jt(Object.assign({uniforms:yn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Ln+Sn+Ai+Ti+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Ve.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${At?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:At?ur+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},St)),it=new Ua($e,de(!1)),on=new xo($e,de(!0));it.frustumCulled=on.frustumCulled=!1,it.renderOrder=on.renderOrder=4,zt.add(it,on),et.flussGroesse=on.material.uniforms.uGroesse})();let Zi=(function(){let c=u?240:420,M=c*2,E=new Float32Array(M),d=new Float32Array(M),I=[],W=He-.3,X=In+.02;for(let fe=0;fe<c;fe++)for(let pe=0;pe<2;pe++)E[fe*2+pe]=W+(X-W)*fe/(c-1),d[fe*2+pe]=pe?1:-1;for(let fe=0;fe<c-1;fe++){let pe=fe*2;I.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let $=new Jn;$.setAttribute("position",new Jt(new Float32Array(M*3),3)),$.setAttribute("aS",new Jt(E,1)),$.setAttribute("aSeite",new Jt(d,1)),$.setIndex(I);let K=[];for(let fe=0;fe<Et;fe++)K.push(new Nn(99,0,99,0));let me=new bn($,new jt(Object.assign({side:gi,uniforms:yn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:K}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Ln+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Et}];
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
          I *= smoothstep(${(He-.06).toFixed(3)}, ${(He+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},St)));return me.frustumCulled=!1,me.renderOrder=6,me.visible=!1,zt.add(me),me})(),Gn=.46,Qn=w(1,0,0),es=w(0,Math.sin(Gn),-Math.cos(Gn)),hr=w(0,Math.cos(Gn),Math.sin(Gn)),Ii=u?.7:1.02,bl=.085,Oi=new bn(new mi(2*Ii+1.8,2*Ii+1.8),new jt(Object.assign({side:gi,uniforms:{uZeit:et.uZeit,uR:{value:Ii},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Ii+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ln+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},St)));Oi.rotation.x=-Math.PI/2+Gn,Oi.renderOrder=5,Oi.frustumCulled=!1,Oi.visible=!1,zt.add(Oi);let ua=new bn(new mi(1,1),new jt(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},St)));ua.renderOrder=11,ua.frustumCulled=!1,ua.visible=!1,zt.add(ua);let ha=new bn(new mi(16,16),new jt(Object.assign({side:gi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},St)));ha.rotation.x=-Math.PI/2+Gn,ha.renderOrder=8,ha.frustumCulled=!1,ha.visible=!1,zt.add(ha);let Po=Ye.linie.map((c,M)=>({text:c,j:M,seite:M%2?-1:1,p:[w(),w(),w(),w()],z:new Nn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Xv=(function(){let c=u?56:90,M=Et*c*2,E=new Float32Array(M),d=new Float32Array(M),I=new Float32Array(M),W=[];for(let me=0,fe=0;me<Et;me++)for(let pe=0;pe<c;pe++)for(let De=0;De<2;De++,fe++)E[fe]=me,d[fe]=pe/(c-1),I[fe]=De?1:-1;for(let me=0;me<Et;me++)for(let fe=0;fe<c-1;fe++){let pe=(me*c+fe)*2;W.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2)}let X=new Jn;X.setAttribute("position",new Jt(new Float32Array(M*3),3)),X.setAttribute("aJ",new Jt(E,1)),X.setAttribute("aT",new Jt(d,1)),X.setAttribute("aSeite",new Jt(I,1)),X.setIndex(W);let $=me=>Po.map(fe=>fe.p[me]),K=new bn(X,new jt(Object.assign({side:gi,uniforms:yn(["uFront","uZeit"],{uP0:{value:$(0)},uP1:{value:$(1)},uP2:{value:$(2)},uP3:{value:$(3)},uZ:{value:Po.map(me=>me.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Et}]; uniform vec3 uP1[${Et}]; uniform vec3 uP2[${Et}]; uniform vec3 uP3[${Et}]; uniform vec4 uZ[${Et}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Ln+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},St)));return K.frustumCulled=!1,K.renderOrder=6,K.visible=!1,zt.add(K),K})();function jm(c,M,E){let d=1-M,[I,W,X,$]=c.p;return E.set(d*d*d*I.x+3*d*d*M*W.x+3*d*M*M*X.x+M*M*M*$.x,d*d*d*I.y+3*d*d*M*W.y+3*d*M*M*X.y+M*M*M*$.y,d*d*d*I.z+3*d*d*M*W.z+3*d*M*M*X.z+M*M*M*$.z)}function Zv(c){Po.forEach(function(M,E){let d=Rt(E),I=(c?.98:1.5)+(c?.1:.2)*(E*7%3)/2,W=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(c?.45:1),X=(c?1.75:2.05)+.14*(E*5%3),[$,K,me,fe]=M.p;if(fe.set(0,-(d-xn),0),$.set(M.seite*I,fe.y+X,W),K.set($.x*.42,$.y-.22,$.z*.42),me.copy(fe),me.y+=.95,a){let pe=new ce,De=0,Ue=1;for(let de=0;de<22;de++){let it=(De+Ue)/2;jm(M,it,pe),Math.hypot(pe.x,pe.z)>.09?De=it:Ue=it}jm(M,Ue,pe),M.pT=(M.pT||new ce).copy(pe);let Qe=0,$e=1;for(let de=0;de<22;de++){let it=(Qe+$e)/2;it*it*(3-2*it)*.55+it*.45<Ue?Qe=it:$e=it}M.vor=(1-$e)*ut}})}let wc=nd();wc.visible=!1;let Yu=u?8:16,fs=14,Lo=(function(){let c=Yu*(fs+1)*2,M=new Float32Array(c*3),E=new Float32Array(c*3),d=new Float32Array(c),I=new Float32Array(c),W=new Float32Array(c),X=new Float32Array(c),$=[];for(let pe=0;pe<Yu;pe++)for(let De=0;De<=fs;De++)for(let Ue=0;Ue<2;Ue++){let Qe=(pe*(fs+1)+De)*2+Ue;d[Qe]=Ue?1:-1,I[Qe]=De/fs}for(let pe=0;pe<Yu;pe++)for(let De=0;De<fs;De++){let Ue=(pe*(fs+1)+De)*2;$.push(Ue,Ue+1,Ue+2,Ue+1,Ue+3,Ue+2)}let K=new Jn;K.setAttribute("position",new Jt(M,3).setUsage($r)),K.setAttribute("aTan",new Jt(E,3).setUsage($r)),K.setAttribute("aSeite",new Jt(d,1)),K.setAttribute("aK",new Jt(I,1)),K.setAttribute("aA",new Jt(W,1).setUsage($r)),K.setAttribute("aB",new Jt(X,1).setUsage($r)),K.setIndex($);let me=new bn(K,new jt(Object.assign({side:gi,uniforms:yn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},St)));me.frustumCulled=!1,me.renderOrder=7,me.visible=!1,zt.add(me);let fe=[];for(let pe=Yu-1;pe>=0;pe--)fe.push(pe);return{m:me,g:K,pos:M,tan:E,aa:W,bb:X,frei:fe}})();function Kv(){return Lo.frei.length?Lo.frei.pop():-1}function e1(c){c.schweif>=0&&(Lo.frei.push(c.schweif),c.schweif=-1)}let $u=[-1,-.9,1.5,1.6],Ki=u?88:156,Ft=[],ds=new Jn,t1=new Float32Array(Ki*6),jf=new Float32Array(Ki*2),Ju=new Float32Array(Ki*2),n1=new Float32Array(Ki*2),ed=new Float32Array(Ki*2);(function(){let c=Ye.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],d=0,I=0;for(let X=0;X<Ki;X++){let $=(X+H()*.8)/Ki,K=!1,me=$<.55?.26+.58*$/.55:.84+.145*($-.55)/.45,fe,pe,De;if(K)fe=M[X][0],pe=M[X][1],De=M[X][2];else{let nn=H()*R,wt=(.55+.45*H())*(.85+.75*me);fe=Math.cos(nn)*wt*(u?1:1.3),pe=Math.sin(nn)*wt*(u?1.5:1),pe<.12&&(pe=.12+(.12-pe)*.7),De=N()*1}let Ue=me-.25*H()*H(),Qe=H()*R,$e=Math.acos(H()*2-1),de=(u?1.3:1.75)+Math.pow(H(),.8)*(u?1.25:2.15),it=w(Math.sin($e)*Math.cos(Qe)*de*(u?.85:1.25),Math.cos($e)*de,Math.sin($e)*Math.sin(Qe)*de);it.y<0?it.y*=.4:u&&(it.y*=1.4);let on="",At=me>.84?.1+.04*H():.14+.04*H(),Fe=H()*100,ke=H(),vt=Math.pow(H(),2.6),rt=.62+.45*ke+1*vt,Me=.42+1.9*vt;Ft.push({g:me,auf:Math.max(0,me-Ue),reise:At,ab:w(fe,pe,De),heim:w(),weit:it,k:Fe,gr:rt,hell:Me,text:on,versteckt:!K,sicht:0,ort:w(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),n1[X*2+1]=1}Ft.forEach(function(X){let $=X.k*.6180339%1;X.geb=x(Math.min(.74*$,.06+1.5*(X.g-X.reise)-.1),0,.74)}),ds.setAttribute("position",new Jt(t1,3).setUsage($r)),ds.setAttribute("aA",new Jt(jf,1).setUsage($r)),ds.setAttribute("aG",new Jt(Ju,1)),ds.setAttribute("aEnde",new Jt(n1,1)),ds.setAttribute("aS",new Jt(ed,1).setUsage($r));for(let X=0;X<Ki;X++)Ju[X*2]=Ju[X*2+1]=Ft[X].gr;let W=new Float32Array(Ki*2);for(let X=0;X<Ki;X++)W[X*2]=W[X*2+1]=Ft[X].k;ds.setAttribute("aK",new Jt(W,1))})();let td=(function(){let c=d=>new jt(Object.assign({uniforms:yn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Ln+Sn+Ti+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${d?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${d?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:d?ur+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},St)),M=new xo(ds,c(!0)),E=new Ua(ds,c(!1));return M.frustumCulled=E.frustumCulled=!1,M.renderOrder=E.renderOrder=7,zt.add(M,E),et.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:E}})(),Sl=(function(){let c=u?3200:8200,M=new Float32Array(c*3),E=new Float32Array(c),d=new Float32Array(c),I=new Float32Array(c);for(let fe=0;fe<c;fe++){let pe=Ie-12+H()*(Ve-Ie+26),De=pe<3,Ue=(De?5.2:5)+Math.pow(H(),.65)*17,Qe=H()*R;De&&Math.sin(Qe)*Ue>1.2&&(Qe=-Qe),M.set([Math.cos(Qe)*Ue+Bt*p(1,9,pe),-pe,Math.sin(Qe)*Ue],fe*3),E[fe]=H()*100,d[fe]=(.2+H()*.42)*(1+1.6*p(0,Ve,pe)),I[fe]=pe<0?0:p(0,20,pe)*(H()<.55?1:0)}let W=new Jn;W.setAttribute("position",new Jt(M,3)),W.setAttribute("aK",new Jt(E,1)),W.setAttribute("aH",new Jt(d,1)),W.setAttribute("aF",new Jt(I,1));let X={value:1},$=()=>{let fe=new xo(W,new jt(Object.assign({uniforms:yn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:X,uDa:{value:1}}),vertexShader:Ln+Sn+Ti+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ur+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},St)));return fe.frustumCulled=!1,fe.renderOrder=1,zt.add(fe),fe},K=$(),me=$();return me.visible=!1,et.leereGroesse=X,{a:K,b:me}})(),Ec=(function(){let c=u?1300:3400,M=u?8:20,E=u?260:620,d=c+M+E,I=new Float32Array(d*3),W=new Float32Array(d),X=new Float32Array(d),$=new Float32Array(d);for(let Ue=0;Ue<c;Ue++){let Qe=H()<.2,$e=Qe?Ie-5+H()*(He+5-Ie+5):Ie-3+H()*(In+.5-Ie+3),de=Qe?3.8+H()*5.4:.3+3.3*H(),it=H()*R,on=Math.cos(it)*de,At=Math.sin(it)*de;At>.8&&Math.abs(on)<2.4&&(At=-At),I.set([on,-$e,At],Ue*3),W[Ue]=H()*100,X[Ue]=.35+.9*Math.pow(H(),2.2)}{let Ue=($e,de)=>{let it=Math.sin($e*12.9898+de*78.233)*43758.5453;return it-Math.floor(it)},Qe=(he+Ee)/2;for(let $e=0;$e<M;$e++){let de=c+$e,it=Ue($e,1)*2-1,on=Ue($e,2)*R,At=Math.sqrt(1-it*it),Fe=4.3+1.2*Ue($e,3),ke=At*Math.cos(on),vt=At*Math.sin(on)*.8,rt=it;rt>.55&&(rt=-rt),I.set([ke*Fe,-Qe+vt*Fe,rt*Fe],de*3),W[de]=Ue($e,4)*100,X[de]=4+3*Ue($e,5)}for(let $e=0;$e<E;$e++){let de=c+M+$e,it=Ue($e,6)*R,on=(Ue($e,7)<.7?.17:.5)*Math.sqrt(Ue($e,8)),At=He+.2+Ue($e,9)*(In+.1-He-.2);I.set([Math.cos(it)*on,-At,Math.sin(it)*on],de*3),W[de]=Ue($e,10)*100,X[de]=1,$[de]=1}}let K=new Jn;K.setAttribute("position",new Jt(I,3)),K.setAttribute("aK",new Jt(W,1)),K.setAttribute("aH",new Jt(X,1)),K.setAttribute("aT",new Jt($,1));let me={value:1},fe=()=>{let Ue=new xo(K,new jt(Object.assign({uniforms:yn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:me,uHell:{value:1}}),vertexShader:Ln+Sn+Ti+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Gn).toFixed(4)}, ${Math.sin(Gn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ur+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},St)));return Ue.frustumCulled=!1,Ue.renderOrder=2,zt.add(Ue),Ue},pe=fe(),De=fe();return De.visible=!1,et.staubGroesse=me,{a:pe,b:De}})(),ps=new bn(new _o(150,40,20),new jt({side:Li,depthWrite:!1,depthTest:!1,blending:Us,transparent:!0,uniforms:yn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ln+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(ps.renderOrder=0,ps.frustumCulled=!1,zt.add(ps),v&&_.indexOf("nebelbild")<0)try{let c=new ac(u?256:512,{type:rr,generateMipmaps:!1,minFilter:ir,magFilter:ir}),M=new tl,E=ps.material;M.add(ps),new sc(1,400,c).update(_e,M),zt.add(ps),ps.material=new jt({side:Li,depthWrite:!1,depthTest:!1,blending:Us,transparent:!0,uniforms:{tN:{value:c.texture},uNebel:et.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{ps.parent!==zt&&zt.add(ps)}function nd(){let c=new bn(new mi(1,1),new jt(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new ot(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Ln+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},St)));return c.frustumCulled=!1,c.renderOrder=9,zt.add(c),c}function id(c,M,E,d,I){let W=c.material.uniforms,X=2*(d*3.2+36);W.uKern.value=E,W.uHof.value=d,W.uPx.value=X,c.position.copy(M),c.scale.setScalar(X*I)}let wl=nd(),Qu=nd(),i1=w(Bt,-Ve,0),Ga=1,El=new Kr;El.position.set(z.z,-z.x,0);let Tl=D(ve).map(c=>new ot(c[1]-z.z,-(c[0]-z.x))),r1=(function(){let c=new nl(Tl),M=new lc(c,{depth:2*Ga-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Ga+.07),M.computeVertexNormals(),M})(),s1=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,rd=new Ui(4,4,{type:rr,depthBuffer:!1}),Io=new jt({transparent:!0,depthWrite:!1,depthTest:!1,side:os,uniforms:{tHinter:{value:rd.texture},uAufl:{value:new ot(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ce},uZeit:et.uZeit,uSp:et.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ln+s1+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),a1=new jt(Object.assign({side:Li,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:s1+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},St)),Tc=new bn(r1,Io),sd=new bn(r1,a1);Tc.renderOrder=12,sd.renderOrder=8;let Ac=(function(){let c=[],M=[],E=[];for(let $=0;$<3;$++){let K=Tl[$],me=Tl[($+1)%3];E.push([K.x,K.y,Ga,me.x,me.y,Ga])}for(let $=0;$<3;$++){let K=Tl[$];E.push([K.x,K.y,Ga,K.x,K.y,-Ga])}for(let $=0;$<3;$++){let K=Tl[$],me=Tl[($+1)%3];E.push([K.x,K.y,-Ga,me.x,me.y,-Ga])}let d=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach(($,K)=>{let me=K<3?d[K]:K<6?.54:[.7,.8,.9][K-6],fe=K<3?I[K]:K<6?.7:[.8,.9,1][K-6];c.push(...$),M.push(me,fe)});let W=new Jn;W.setAttribute("position",new Mi(c,3)),W.setAttribute("aL",new Mi(M,1));let X=new Ua(W,new jt(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},St)));return X.renderOrder=13,X})();El.add(sd,Tc,Ac),zt.add(El);let Al=new Jn,ad=new Float32Array((Re+1)*2*3),od=new Float32Array((Re+1)*2*3),ld=new Float32Array((Re+1)*2),ju=new An;{let c=[];for(let M=0;M<Re;M++){let E=M*2;c.push(E,E+1,E+2,E+1,E+3,E+2)}Al.setIndex(c);for(let M=0;M<=Re;M++)j((M-.5)/(Re-1),ju).lerp(q,.35),od.set([1,.97,.92],M*6),od.set([ju.r,ju.g,ju.b],M*6+3),ld[M*2]=0,ld[M*2+1]=1}Al.setAttribute("position",new Jt(ad,3).setUsage($r)),Al.setAttribute("color",new Jt(od,3)),Al.setAttribute("aD",new Jt(ld,1));let Rc=new bn(Al,new jt(Object.assign({side:gi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:et.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},St)));Rc.frustumCulled=!1,Rc.renderOrder=10,zt.add(Rc);function o1(c){for(let E=0;E<=Re;E++){let d=c[Math.min(E,Re-1)],I=c[Math.max(E-1,0)],W=(E/Re-.5)*2*.07;ad.set([d.ein[1]+W,-d.ein[0],0],E*6);let X=(d.aus[1]+I.aus[1])/2,$=-(d.aus[0]+I.aus[0])/2,K=E===0?d.aus[1]-(c[1].aus[1]-d.aus[1])*.5:E===Re?I.aus[1]+(I.aus[1]-c[Re-2].aus[1])*.5:X,me=E===0?-d.aus[0]+(c[1].aus[0]-d.aus[0])*.5:E===Re?-I.aus[0]-(I.aus[0]-c[Re-2].aus[0])*.5:$;ad.set([K,me,0],E*6+3)}Al.attributes.position.needsUpdate=!0}o1(Kn),Io.uniforms.uEin.value.set(Kn[0].ein[1],-Kn[0].ein[0],0);let Wa=w((Kn[0].aus[1]+Kn[Re-1].aus[1])/2,-(Kn[0].aus[0]+Kn[Re-1].aus[0])/2,0),fa=new bn(new mi(15,15),new jt(Object.assign({uniforms:{uZeit:et.uZeit,uSp:et.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Ln+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},St)));fa.position.copy(Wa),fa.frustumCulled=!1,fa.renderOrder=14,zt.add(fa);let Hs=new bn(new mi(56,56),new jt(Object.assign({side:gi,uniforms:{uSp:et.uSp,uZeit:et.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ln+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},St)));Hs.position.copy(Wa),Hs.frustumCulled=!1,Hs.renderOrder=14,zt.add(Hs);let l1=[Tc,fa,Hs];function Yv(c){let M=[];for(let E=0;E<Re;E++)M.push(Le(c,Z(lt(E)))||Kn[E]);Co(M,Rn),U.needsUpdate=!0,Q.needsUpdate=!0,o1(M)}let $v=new sl,e0=null;function Jv(){return e0||(e0=new Promise(function(c){try{let M=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(M),d=E?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&d<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let W=document.createElement("canvas");W.width=1,W.height=2;let X=W.getContext("2d");X.drawImage(I,0,0);let $=X.getImageData(0,0,1,1).data;c($[2]>200&&$[0]<50)},function(){c(!1)})}catch{c(!1)}}),e0)}function t0(c,M){let E=new Wi;E.colorSpace=pi,E.anisotropy=4;let d=function(){let X=function(){try{_e.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(X,{timeout:1500}):setTimeout(X,60)},I=function(){$v.load(c,function(X){E.image=X.image,E.flipY=!0,E.needsUpdate=!0,d()})},W=function(){Jv().then(function(X){if(!X){I();return}fetch(c).then(function($){if(!$.ok)throw new Error($.status);return $.blob()}).then(function($){return createImageBitmap($,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function($){E.image=$,E.flipY=!1,E.needsUpdate=!0,d()}).catch(I)})};return M>0?setTimeout(W,M):W(),E}let Rl=new vo(new Uint8Array([6,7,10,255]),1,1);Rl.needsUpdate=!0,Vn.forEach(function(c){let M=new Kr;M.position.set(Bt,-c.s,0),zt.add(M);let E=new bn(new mi(c.b,c.h),new jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:bo,blendSrc:So,blendDst:Qs,uniforms:{uBild:{value:Rl},uBild2:{value:Rl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:et.uZeit,uSp:et.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Ln+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let d=new bn(new mi(c.b+5,c.h+5),new jt(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new ot(c.b/(c.b+5),c.h/(c.h+5))},uZeit:et.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},St)));d.position.z=-.08,d.renderOrder=2,d.frustumCulled=!1,M.add(d,E);let I=new bn(Hs.geometry,Hs.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,M.add(I),c.ring=I,c.moment=-99,c.gruppe=M,c.flaeche=E.material.uniforms,c.schein=d.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let cd=["hero",1,2,4,5].map(c=>"bilder/ref-eh-"+c+".webp"),qa=[],n0=0,i0=0,Qv=be?Rl:t0(cd[0]);Vn[0].flaeche.uBild.value=Qv;let jv=be?Rl:t0("bilder/ref-golf-film.webp");Vn[1].flaeche.uBild.value=jv;let Ar=null,Cc=null;function ex(){Ar||(Ar=document.createElement("video"),Ar.muted=!0,Ar.loop=!0,Ar.playsInline=!0,Ar.setAttribute("playsinline",""),Ar.preload="auto",Ar.src="bilder/ref-golf-film.mp4",Ar.addEventListener("playing",function(){Cc||(Cc=new _u(Ar),Cc.colorSpace=pi,Vn[1].flaeche.uBild2.value=Cc)}))}let Rr,Yi,Do;if(v){_e.toneMapping=zs;let c=new na,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(de,it)=>new jt({uniforms:de,vertexShader:M,fragmentShader:it,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=de=>new Ui(4,4,{type:rr,depthBuffer:de,minFilter:ir,magFilter:ir,generateMipmaps:!1}),I=d(!0);I.samples=Lt[Ot].ms||0;let W=7,X=[.33,.8,.56,.32,.35,.11,.21],$=1.04,K=[],me=[],fe=Lt[Ot].ms?0:1;for(let de=0;de<W;de++)K.push(d(!1)),de<W-1&&me.push(d(!1));let pe=E({tBild:{value:I.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new ot}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),De=E({tBild:{value:null},uT:{value:new ot}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Ue=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new ot},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Qe=E({tBild:{value:I.texture},tSchein:{value:me[fe].texture},uTS:{value:new ot(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);Yi={strength:.5},Do={uniforms:Qe.uniforms};let $e=1;Rr={setPixelRatio(de){$e=de},glaettung(de){I.samples!==de&&(I.samples=de,I.dispose()),fe=de?0:1},setSize(de,it){let on=Math.max(2,Math.round(de*$e)),At=Math.max(2,Math.round(it*$e));I.setSize(on,At),pe.uniforms.uT.value.set(1/on,1/At),Rr.w=on,Rr.h=At;for(let Fe=0;Fe<W;Fe++){let ke=Math.max(2,Math.round(on*Yt/(2<<Fe))),vt=Math.max(2,Math.round(At*Yt/(2<<Fe)));K[Fe].setSize(ke,vt),me[Fe]&&me[Fe].setSize(ke,vt)}},render(){if(_e.setRenderTarget(I),_e.render(zt,yt),_.indexOf("schein")<0){c.material=pe,pe.uniforms.uT.value.set(fe/Rr.w,fe/Rr.h),_e.setRenderTarget(K[fe]),c.render(_e),c.material=De;for(let de=fe+1;de<W;de++)De.uniforms.tBild.value=K[de-1].texture,De.uniforms.uT.value.set(1/K[de-1].width,1/K[de-1].height),_e.setRenderTarget(K[de]),c.render(_e);c.material=Ue;for(let de=W-2;de>=fe;de--){let it=de===W-2?K[W-1]:me[de+1],on=Ue.uniforms;on.tKlein.value=it.texture,on.tEbene.value=K[de].texture,on.uT.value.set(.5/it.width,.5/it.height),on.uGew.value=fe&&de===1?$:X[de],on.uGewKlein.value=de===W-2?X[W-1]:1,_e.setRenderTarget(me[de]),c.render(_e)}Qe.uniforms.uStaerke.value=Yi.strength,Qe.uniforms.tSchein.value=me[fe].texture,Qe.uniforms.uTS.value.set(1/me[fe].width,1/me[fe].height)}else Qe.uniforms.uStaerke.value=0;c.material=Qe,_e.setRenderTarget(null),c.render(_e)}}}else{let c=new Ui(4,4,{type:rr,samples:u?0:4});Rr=new kf(_e,c),Rr.addPass(new Of(zt,yt)),Yi=new _c(new ot(256,256),.5,.6,.78),Rr.addPass(Yi),(function(){let M=[1.36,2.45,3.53,4.6,5.7];Yi.separableBlurMaterials.forEach(E=>E.dispose()),Yi.separableBlurMaterials=M.map(function(E){let d=Math.ceil(E*3)+1,I=Yi.getSeperableBlurMaterial(d),W=[];for(let X=0;X<d;X++)W.push(Math.exp(-.5*X*X/(E*E)));return I.uniforms.gaussianCoefficients.value=W,I}),Yi.threshold=.6,Yi.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=Yi.compositeMaterial;Yi.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new ot(1,1))};let E=(W,X)=>`bik(blurTexture${W}, vUv, uTexel[${X}])`,d=W=>`texture2D(blurTexture${W}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${d(1)} + bloomFactors[1] * ${u?d(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,M.needsUpdate=!0;let I=Yi.setSize.bind(Yi);Yi.setSize=function(W,X){I(Math.max(8,Math.round(W*Yt)),Math.max(8,Math.round(X*Yt))),Yi.renderTargetsVertical.forEach(($,K)=>{M.uniforms.uTexel.value[K].set(1/$.width,1/$.height)})}})(),_e.toneMapping=hc,_e.toneMappingExposure=1,Rr.addPass(new Hf),Do=new xc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Rr.addPass(Do),_.indexOf("schein")>=0&&(Yi.enabled=!1),_.indexOf("korn")>=0&&(Do.enabled=!1)}function tx(c){let M=c==="p",E=M?4:8,d=null,I,W,X,$,K,me,fe,pe,De,Ue,Qe,$e=[],de=!1,it=!1,on=!1,At=0,Fe=0;try{de=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ke=M?.8:.5,vt=()=>de||on?0:ke*(1-.8*At)*(1-.85*Fe),rt=we=>440*Math.pow(2,(we-69)/12),Me=0,nn=0,wt=0,Cn=0,Ke=0,mn=0,fn=0,Yn=0,gn=0;function dn(we,ge){let xe=Math.floor(d.sampleRate*we),at=d.createBuffer(2,xe,d.sampleRate);for(let Vt=0;Vt<2;Vt++){let Nt=at.getChannelData(Vt);for(let an=0;an<xe;an++)Nt[an]=(Math.random()*2-1)*(ge?Math.pow(1-an/xe,ge):1)}return at}let li={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},xi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Lr=["F","C","Dm","Bb"],Ir={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ci=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Or=60/76/4,Qi=0,ln=0,Hr="Dm",is=!0,_a=0,Ts=0,As=0,Si=[],ya=[38,45,50,52,57,62,64,69],Xt=[38,45,50,54,57,62,64,69],wi=[38,45,50,54,57,62,66,69],Mt=[33,45,52,57,61,64,69,73],di=[wi,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Mt],Ht=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Te=0,ft=0,ui=0,ei=2.5,k=-1,ze=0,je=0,Fn=0,pn=0,Fi=0,$t=0,En=M?li.Dm.pad:ya;function _i(){let we=window.AudioContext||window.webkitAudioContext;if(!we)return!1;d=(function(){try{return new we(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new we}})(),I=d.createGain(),I.gain.value=0;let ge=d.createDynamicsCompressor();ge.threshold.value=-16,ge.ratio.value=4,ge.attack.value=.01,ge.release.value=.3,X=d.createAnalyser(),X.fftSize=1024,I.connect(ge),ge.connect(X),X.connect(d.destination),W=d.createConvolver(),W.buffer=dn(4.2,2.4);let xe=d.createGain();xe.gain.value=.55,W.connect(xe),xe.connect(I),K=d.createBiquadFilter(),K.type="lowpass",K.frequency.value=220,K.Q.value=.4,K.connect(I),K.connect(W),$=d.createGain(),$.gain.value=1,$.connect(K),me=d.createOscillator(),me.frequency.value=5,fe=d.createGain(),fe.gain.value=0,me.connect(fe),fe.connect($.gain),me.start();for(let Nt=0;Nt<E;Nt++){let an=d.createGain();an.gain.value=0,an.connect($);let wn=[-6,7].map(function(zn){let Pi=d.createOscillator();return Pi.type="sawtooth",Pi.frequency.value=rt(En[Nt]),Pi.detune.value=zn+(Nt-E/2)*1.3,Pi.connect(an),Pi.start(),Pi}),Qt=d.createOscillator(),ue=d.createGain();Qt.frequency.value=.05+Nt*.021,ue.gain.value=.008,Qt.connect(ue),ue.connect(an.gain),Qt.start(),$e.push({g:an,os:wn})}Qe=dn(2,0);let at=d.createBufferSource();at.buffer=Qe,at.loop=!0,De=d.createBiquadFilter(),De.type="bandpass",De.frequency.value=500,De.Q.value=.7,pe=d.createGain(),pe.gain.value=0,at.connect(De),De.connect(pe),pe.connect(I),pe.connect(W);let Vt=d.createBiquadFilter();return Vt.type="highpass",Vt.frequency.value=4200,Ue=d.createGain(),Ue.gain.value=0,at.connect(Vt),Vt.connect(Ue),Ue.connect(I),Ue.connect(W),at.start(),!0}function vn(we,ge,xe){En=we,$e.forEach((at,Vt)=>at.os.forEach(Nt=>Nt.frequency.setTargetAtTime(rt(we[Vt]),xe,ge)))}function Se(we,ge,xe){$e.forEach((at,Vt)=>at.g.gain.setTargetAtTime(we[Vt]||0,xe,ge))}function Pe(we,ge,xe,at,Vt,Nt,an){if(!it||de||!(ge>0))return;let wn=Math.max(d.currentTime,xe||0),Qt=rt(we),ue=at||1.6,zn=Vt||.006,Pi=d.createGain();Pi.gain.setValueAtTime(1e-4,wn),Pi.gain.exponentialRampToValueAtTime(ge,wn+zn),Pi.gain.exponentialRampToValueAtTime(1e-4,wn+zn+ue);let rs=d.createBiquadFilter();rs.type="lowpass",rs.frequency.value=Math.min(9e3,Qt*(Nt||4)),rs.Q.value=.3,rs.connect(Pi);let to=d.createOscillator();to.type=an||"triangle",to.frequency.value=Qt,to.connect(rs);let Ys=d.createOscillator(),Dr=d.createGain();Ys.type="sine",Ys.frequency.value=Qt*2,Dr.gain.value=.16,Ys.connect(Dr),Dr.connect(rs);let jn=Pi;if(d.createStereoPanner){let te=d.createStereoPanner();te.pan.value=Math.random()-.5,Pi.connect(te),jn=te}let Ho=d.createGain();Ho.gain.value=.55,jn.connect(Ho),Ho.connect(I),jn.connect(W),to.start(wn),Ys.start(wn),to.stop(wn+zn+ue+.1),Ys.stop(wn+zn+ue+.1)}function dt(we,ge,xe,at){if(!it||de||!(ge>0))return;let Vt=Math.max(d.currentTime,xe||0),Nt=d.createOscillator(),an=d.createGain();Nt.type="sine",Nt.frequency.value=rt(we),an.gain.setValueAtTime(1e-4,Vt),an.gain.exponentialRampToValueAtTime(ge,Vt+.012),an.gain.exponentialRampToValueAtTime(1e-4,Vt+at),Nt.connect(an),an.connect(I),Nt.start(Vt),Nt.stop(Vt+at+.1)}function Mn(we,ge,xe,at,Vt,Nt,an){if(!it||de||!(we>0))return;let wn=Math.max(d.currentTime,ge||0),Qt=an||.01,ue=d.createBufferSource(),zn=d.createBiquadFilter(),Pi=d.createGain();ue.buffer=Qe,ue.loop=!0,zn.type=at,zn.frequency.value=Vt,zn.Q.value=Nt||.7,Pi.gain.setValueAtTime(1e-4,wn),Pi.gain.exponentialRampToValueAtTime(we,wn+Qt),Pi.gain.exponentialRampToValueAtTime(1e-4,wn+Qt+xe),ue.connect(zn),zn.connect(Pi),Pi.connect(I),Pi.connect(W),ue.start(wn),ue.stop(wn+Qt+xe+.1)}function ti(){if(de||!d&&!_i())return!1;if(d.state==="suspended"&&d.resume(),!it){it=!0,I.gain.setTargetAtTime(vt(),d.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function sn(){return Me<=1?"Dm":Me===2?"As":Me===3?xi[wt]:Me===4?"Cs":Lr[Math.floor(Math.max(0,As-1)/2)%4]}function Ma(we){let ge=ln%16;ge===0&&Me===5&&As++;let xe=sn();(xe!==Hr||is)&&(Hr=xe,is=!1,vn(li[Hr].pad,.012,we));let at=li[Hr],Vt=1-mn;if(Si.length){let Nt=Si.shift();Pe(Nt[0],Nt[1],we,Nt[2]),Nt[3]&&Pe(Nt[3],Nt[1]*.5,we+Or,Nt[2])}else if(_a>0&&Me<=2){_a--;let Nt=x(Math.floor(nn*ci.length)+[0,1,0,2][Ts++%4]-1,0,ci.length-1);Pe(ci[Nt],.05+.04*nn,we,1.1)}if(Me===0)ge%8===0&&Math.random()<.5&&Pe(at.toene[Math.floor(Math.random()*4)],.04,we,2.6);else if(Me===1)ge%8===0&&!_a&&Math.random()<.5&&Pe(at.toene[Math.floor(Math.random()*3)]-12,.04,we,2.4);else if(Me===2)ge%4===0&&Pe(ge%8?69:57,.03+.05*Ke,we,.9),ge%8===0&&dt(33,.08+.1*Ke,we,.8);else if(Me===3||Me===4){(ge===0||ge===8)&&dt(at.pad[0]<34?at.pad[0]+12:at.pad[0],.12+.012*wt,we,1.4);let Nt=Me===4&&Cn>.5&&fn>.2;if(fn>.06?Nt||ge%2===0:ge%4===0&&Math.random()<.6){let an=Ts++;Pe(at.toene[[0,1,2,3,2,1][an%6]]+(Me===4&&an%12>5?12:0),(.028+.03*fn)*(1+.5*Cn),we,1)}Me===4&&ge%4===0&&dt(36,.05+.12*Cn,we,.5)}else{(ge===0||ge===8||ge===14)&&dt(at.pad[0]+12,(ge===14?.1:.16)*(.4+.6*Vt),we,1.3),(ge===0||ge===8)&&fn>.05&&dt(31,.16*Math.min(1,fn*2)*Vt,we,.22);let Nt=Ts++;if((fn>.06?ge%2===0:ge%4===0)&&Pe(at.toene[[0,2,1,3,2,1,3,2][Nt%8]]+(Nt%16>7?12:0),(.022+.03*fn)*(.3+.7*Vt),we,1.1),ge===0||ge===8){let an=Ir[Hr];an&&Pe(an[Math.max(0,As-1)%2*2+(ge?1:0)],.05*(.5+.5*Vt),we,2.6,.03,3)}}ln++}function ba(we,ge){if(Yn+=we,Yn>.15){Yn=0;let xe=Me===0?240:Me===1?240+420*nn:Me===2?700+500*Ke:Me===3?900+150*wt:Me===4?2100+1500*Cn:500+2900*(1-.75*mn),at=Me<=1?.6+.3*nn:Me===2?.95:Me===3?.8+.04*wt:Me===4?1.1+.2*Cn:1.15-.45*mn;K.frequency.setTargetAtTime(xe+2400*gn,ge,.4),Se([.1,.085,.075,.065].map(Vt=>Vt*at),.6,ge)}for(Qi<ge-.5&&(Qi=ge+.02);Qi<ge+.14;)Ma(Qi),Qi+=Or}function Rs(we,ge){let xe=Me===4?p(.93,1,Cn):0;if($t-=we,Me===5){if(Fn+=je,Fn>1e3&&$t<=0){Fn=0,Te=(Te+1)%di.length;let Vt=1-.7*mn;dt(di[Te][0]+12,.12*Vt,ge,1.8),Pe(di[Te][7]+12,.04*Vt,ge,3,.08,3),gn=Math.max(gn,.25*Vt)}}else Fn=0;Me===5||Me===3?(pn+=je,pn>130&&(pn=0,Pe(En[2+[0,2,1,3,2,4,3,5][Fi++%8]]+12,(.018+.03*fn)*(1-.6*mn)*(Me===3?.7:1),ge,1.8,.02,3))):pn=0;let at=Me<=2?ya:Me===3?wt>=5?wi:wt>=2?Xt:ya:Me===4?Mt:di[Te];if(at!==En&&vn(at,.015,ge),Yn+=we,Yn>.12){Yn=0;let Vt=Me===2||Me===4?1:.72+.6*fn,Nt=[.085,.075,.07,.06,.055,.05,.045,.04],an=Nt.map(function(Qt,ue){let zn=Me===0?ue<2?.5:0:Me===1?ue<2?.5+.3*nn:x(nn*7-(ue-2),0,1)*.9:Me===2?1+.15*Ke:Me===3?1+.05*wt:Me===4?(1.25+.35*Cn)*(1-.75*xe):(1.2-.6*mn)*(ue>5?.8:1);return Qt*zn*Vt});Se(an,Me===4?.25:.4,ge);let wn=Me===0?200:Me===1?200+700*nn:Me===2?950+400*Ke:Me===3?1100+170*wt:Me===4?(2400+2200*Cn)*(1-.6*xe):600+2200*(1-.7*mn);K.frequency.setTargetAtTime(wn*.6*(.8+.55*fn)+1300*gn,ge,Me===4?.2:.35),fe.gain.setTargetAtTime(Me===4?.3*Cn*(1-xe):0,ge,.2),me.frequency.setTargetAtTime(5+5*Cn,ge,.3),Ue.gain.setTargetAtTime(Me===4?.02*Cn*(1-xe):Me===5?.005*(1-mn):0,ge,.3)}Me===4&&(ui-=we,ui<=0&&(ui=.62-.36*Cn,dt(33,(.06+.16*Cn)*(1-xe),ge,.28))),ei-=we,ei<=0&&Me!==4&&Me!==2&&(ei=Me===5?2+Math.random()*3:3.5+Math.random()*4,Pe(En[3+Math.floor(Math.random()*5)]+12,(Me===5?.028:.018)*(1-.5*mn),ge,3.2,.12,3))}return{start:ti,laeuft:()=>it&&!de,aus:()=>de,schalte(){de=!de;try{sessionStorage.setItem("lw-ton",de?"aus":"an")}catch{}return de?(d&&I.gain.setTargetAtTime(0,d.currentTime,.15),it=!1):ti(),!de},takt(we,ge,xe,at,Vt){if(!it||de)return;let Nt=d.currentTime;Math.abs((Vt||0)-At)>.02&&(At=Vt||0,on||I.gain.setTargetAtTime(vt(),Nt,2.2)),Me=at?5:ge<Y.ideen[0]?0:ge<Y.ring[0]?1:ge<Y.zuend?2:ge<Y.linie?3:4,ge<Y.loesungen-.02?wt=0:ge>=Y.linie&&(wt=8),ge<Y.ideen[0]?nn=0:ge>=Y.ring[0]&&(nn=1),Cn=p(Y.linie,Ge,ge),Ke=p(Y.ring[0],Y.zuend,ge),mn=p(.84,.97,ge);let an=Math.min(1,Math.abs(xe)*9);if(fn+=(an-fn)*(1-Math.exp(-we*4)),gn*=Math.exp(-we*.55),pe.gain.setTargetAtTime(an*(M?.06:.1),Nt,.12),De.frequency.setTargetAtTime(350+an*1500,Nt,.2),!ze){let wn=document.querySelector(".lw-weg");ze=Math.max(4e3,(wn?wn.offsetHeight:0)-innerHeight)}je=k<0?0:Math.abs(ge-k)*ze,k=ge,M?ba(we,Nt):Rs(we,Nt)},ereignis(we,ge){if(!it||de)return;let xe=d.currentTime;if(M)if(we==="idee")nn=x(ge,0,1);else if(we==="wunsch"){let at=x(Math.floor(nn*ci.length),0,ci.length-1);Mn(.05,xe,.035,"bandpass",2600,1,.003),Pe(ci[at],.095,xe,2.2,.004),Pe(ci[at]+7,.045,xe+.09,2.2)}else if(we==="ring")is=!0,Pe(69,.07,xe,3,.05),Pe(76,.04,xe+.1,2.8,.05);else if(we==="enger")Mn(.035,xe,1,"bandpass",1400,.8,2.2);else if(we==="zuenden2")Me=3,wt=0,ln=0,Qi=xe+.03,is=!0,dt(34,.42,xe,2.4),dt(46,.2,xe,2),Mn(.1,xe,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((at,Vt)=>Pe(at,.07,xe+.035*Vt,3.4)),gn=.4;else if(we==="muendung"){wt=Math.max(wt,Math.min(8,ge+1)),is=!0;let at=li[xi[wt]];Pe(at.toene[3]+12,.055,xe,2.6,.02),dt(at.pad[0]<34?at.pad[0]+12:at.pad[0],.14,xe,1.6)}else if(we==="bruch")Me=5,As=0,ln=0,Qi=xe+.03,is=!0,Ts=0,dt(29,.5,xe,3.2),dt(41,.3,xe,2.8),Mn(.12,xe,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((at,Vt)=>Pe(at,.075,xe+.03*Vt,4.2)),gn=1;else if(we==="bahn")Si.length<4&&Si.push([[65,67,69,72,74,77,81][ge%7],.06,2.2]);else if(we==="werk"){let at=li[Hr];dt(at.pad[0]+12,.25,xe,2.2),Mn(.05,xe,2,"highpass",2500,.5,.25),at.toene.concat([at.toene[0]+12,at.toene[2]+12]).forEach((Vt,Nt)=>Pe(Vt+12,.055,xe+.04*Nt,3.6)),gn=.5}else we==="welle"?Si.length<3&&Si.push([li[Hr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):we==="zuenden"?(Pe(74,.09,xe,2.6),Pe(81,.05,xe+.12,2.4)):we==="funke"?(Pe(62,.08,xe,2.6),Pe(69,.06,xe+.14,2.6),Pe(74,.05,xe+.28,2.8)):we==="feld"?(Pe(77,.04,xe,2.4),Pe(81,.03,xe+.12,2.4)):we==="tipp"&&Pe([72,74,77,79,81,84][ge%6],.018,xe,.7);else if(we==="idee")nn=x(ge,0,1);else if(we==="wunsch"){let at=Ht[x(Math.floor(nn*Ht.length),0,Ht.length-1)];Mn(.05,xe,.035,"bandpass",2600,1,.003),Pe(at,.09,xe,2.6,.006,3),Pe(at+7,.04,xe+.08,2.4,.01,3),$.gain.setTargetAtTime(1.18,xe,.03),$.gain.setTargetAtTime(1,xe+.09,.22)}else we==="ring"?(Pe(69,.05,xe,3.6,.45,2.5),Pe(76,.03,xe+.1,3.4,.5,2.5)):we==="enger"?Mn(.05,xe,1,"bandpass",1400,.8,2.2):we==="zuenden2"?(dt(26,.5,xe,2.6),dt(38,.3,xe,2.2),Mn(.14,xe,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((at,Vt)=>Pe(at,.05,xe+.02*Vt,4,.15,2.5)),gn=.5):we==="muendung"?(wt=Math.max(wt,Math.min(8,ge+1)),Pe([62,64,66,69,71,74,76,78][ge%8],.055,xe,3.2,.18,2.5),dt(38,.1,xe,1.6)):we==="bruch"?(Me=5,Te=0,ft=0,dt(26,.6,xe,3.6),dt(38,.35,xe,3.2),Mn(.07,xe,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,Vt)=>Pe(at,.05,xe+.015*Vt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(at=>Pe(at[0],.075,xe+at[1],at[2],.07,3.5)),gn=1):we==="bahn"?(Te=[0,2,1,3,0,2,3][ge%7],$t=2.5,Fn=0,dt(di[Te][0]+12,.16,xe,2),Mn(.03,xe,1.2,"highpass",2200,.5,.15),Pe([62,66,69,74,78,81,86][ge%7],.06,xe,2.8,.05,3),Pe(di[Te][5]+12,.035,xe+.12,2.6,.05,3),gn=Math.max(gn,.4)):we==="werk"?(Te=0,$t=4,Fn=0,dt(26,.42,xe,3),dt(38,.3,xe,2.6),Mn(.05,xe,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((at,Vt)=>Pe(at,.045,xe+.015*Vt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(at=>Pe(at[0],.06,xe+at[1],at[2],.07,3.5)),gn=.8):we==="welle"?Pe(En[4+Math.floor(Math.random()*4)]+12,.035,xe,2.6,.06,2.5):we==="zuenden"?(Pe(74,.06,xe,2.8,.02,3),Pe(81,.03,xe+.1,2.6,.02,3)):we==="funke"?(Pe(62,.05,xe,3,.05,3),Pe(69,.04,xe+.15,3,.05,3),Pe(74,.035,xe+.3,3,.05,3)):we==="feld"?(Pe(74,.03,xe,2.4,.03,3),Pe(81,.02,xe+.12,2.4,.03,3)):we==="tipp"&&Pe([74,76,78,81,83,86][ge%6],.014,xe,.7,.02,2.5)},ducke(we){on=we,d&&it&&I.gain.setTargetAtTime(vt(),d.currentTime,we?.25:.8)},pegel(){if(!X)return 0;let we=new Float32Array(X.fftSize);X.getFloatTimeDomainData(we);let ge=0;for(let xe=0;xe<we.length;xe++)ge+=we[xe]*we[xe];return Math.sqrt(ge/we.length)},zustand(){return d?d.state:"keiner"},leiser(){return At},stille(we){Math.abs(we-Fe)<.01||(Fe=we,d&&it&&!on&&I.gain.setTargetAtTime(vt(),d.currentTime,.6))},stilleWert(){return Fe}}}let hn=s==="p"||s==="q"?tx(s):(function(c){let M=/^s[2-5]$/.test(c)?+c[1]:0,E=M>=2;E&&(c="s");let d=null,I,W,X,$,K=[],me,fe,pe=!1,De=!1,Ue=!1,Qe=0,$e=0,de=0,it=0,on=1.5;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let At=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],Fe=c==="x"||c==="y",ke=c==="v"||c==="w"||Fe,vt=c==="z"||c==="zz",rt=c==="zz",Me=/^z[1-4]$/.test(c),nn=Me?+c[1]:0,wt=c==="x"||vt?"t":c==="y"?"w":Me?["t","u","w","v"][nn-1]:c,Cn=c==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:c==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:wt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:wt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:wt==="t"?[At[2],At[3],At[0],At[1]]:wt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:At,Ke=wt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:wt==="u"||wt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],mn=wt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:wt==="u"||wt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],fn=wt==="t"?41:wt==="w"?40:38,Yn=wt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:wt==="u"||wt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],gn=1,dn=0,li=null,xi=-1,Lr=null,Ir=null,ci=0,Or=c==="s"||c==="t"||c==="u"||ke||vt||Me,Qi=c==="r"||Or,ln=1,Hr=.55,is=0,_a=0,Ts=-1,As=[],Si=()=>pe||Ue?0:Hr*(1-.8*Qe)*(1-.85*is)*(1-.75*ci)*(1-.65*_a),ya={};function Xt(h,m){let g=h+"/"+(m||0);if(ya[g])return ya[g];let y=Math.floor(d.sampleRate*h),b=ya[g]=d.createBuffer(2,y,d.sampleRate);for(let A=0;A<2;A++){let P=b.getChannelData(A);for(let B=0;B<y;B++)P[B]=(Math.random()*2-1)*(m?Math.pow(1-B/y,m):1)}return b}function wi(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;d=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),I=d.createGain(),I.gain.value=0;let m=d.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,$=d.createAnalyser(),$.fftSize=1024,I.connect(m),m.connect($),$.connect(d.destination),X=d.createConvolver(),X.buffer=Xt(u?2.4:3.8,2.6);let g=d.createGain();g.gain.value=.6,X.connect(g),g.connect(I),W=d.createBiquadFilter(),W.type="lowpass",W.frequency.value=230,W.Q.value=.5,W.connect(I),W.connect(X),Cn[0].forEach(function(b,A){let P=d.createGain();P.gain.value=0,P.connect(W);let B=[-7,6].map(function(se){let le=d.createOscillator();return le.type="sawtooth",le.frequency.value=b,le.detune.value=se+(A-2)*1.5,le.connect(P),le.start(),le}),G=d.createOscillator(),J=d.createGain();G.frequency.value=.05+A*.023,J.gain.value=.012,G.connect(J),J.connect(P.gain),G.start(),K.push({g:P,os:B})});let y=d.createBufferSource();return y.buffer=Xt(2,0),y.loop=!0,fe=d.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,me=d.createGain(),me.gain.value=0,y.connect(fe),fe.connect(me),me.connect(I),me.connect(X),y.start(),li=Xt(.05,1.5),Qi&&(Lr=Xt(.3,2),Ir=Xt(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(b=>Xt(b[0],b[1])),!0}function Mt(h,m,g,y,b){if(!De||pe)return;let A=d.currentTime+(g||0),P=y||2.4;h*=ln;let B=d.createGain();B.gain.setValueAtTime(0,A),B.gain.linearRampToValueAtTime(m,A+.008),B.gain.exponentialRampToValueAtTime(1e-4,A+P);let G=d.createOscillator();G.type="sine",G.frequency.value=h,G.connect(B);let J=d.createOscillator(),se=d.createGain();J.type="sine",J.frequency.value=h*2.76,se.gain.value=.22,J.connect(se),se.connect(B);let le=B;b&&(le=d.createGain(),B.connect(le),b.push({g:le,von:A,bis:A+P}));let V=le;if(d.createStereoPanner){let mt=d.createStereoPanner();mt.pan.value=Math.random()*1.4-.7,le.connect(mt),V=mt}let Ne=d.createGain();Ne.gain.value=.45,V.connect(Ne),Ne.connect(I),V.connect(X),G.start(A),J.start(A),G.stop(A+P+.1),J.stop(A+P+.1)}function di(h,m){if(!De||pe)return;let g=d.currentTime;Mt(h,m,0,1.1),h<900&&Mt(h*2,m*.5,0,.8);let y=d.createBufferSource(),b=d.createBiquadFilter(),A=d.createGain();y.buffer=li,b.type="bandpass",b.frequency.value=2600,b.Q.value=1,A.gain.setValueAtTime(m*1.1,g),A.gain.exponentialRampToValueAtTime(1e-4,g+.04),y.connect(b),b.connect(A),A.connect(I),y.start(g)}let Ht=h=>440*Math.pow(2,(h-69)/12)*ln,Te=h=>Math.max(d.currentTime,h||0),ft=Me?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][nn-1]:wt==="v"?[43,40,36,38]:wt==="w"?[45,49,50,52]:wt==="t"?[41,36,38,34]:wt==="u"?[38,36,43,45]:[38,34,41,36],ui=[38,41,43,45],ei=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],k=60/(Me?[92,100,112,76][nn-1]:wt==="u"?104:wt==="w"?80:92)/2,ze=0,je=0,Fn=0,pn=0,Fi=0,$t=0,En=0,_i=-1,vn=0,Se=0,Pe=0,dt=0,Mn=0,ti=-1,sn=-1,Ma=0,ba=0,Rs=0,we=0,ge=0,xe=0,at=0,Vt=0,Nt=0,an=[],wn=!1;function Qt(h,m){de=h;let g=Te(m);K.forEach((y,b)=>y.os.forEach(function(A){A.frequency.cancelScheduledValues(g),A.frequency.setTargetAtTime(Cn[h][b]*ln,g,.04)}))}function ue(h,m,g,y,b,A){if(an.length>40){let mt=d?d.currentTime:0;an=an.filter(rn=>rn.bis>mt)}if(!De||pe||!(m>0))return;m*=2.8;let P=Te(g),B=Ht(h),G=b||.07,J=Math.max(.2,y||1.2),se=d.createGain();se.gain.setValueAtTime(1e-4,P),se.gain.linearRampToValueAtTime(m,P+G),se.gain.setTargetAtTime(m*.7,P+G,.35),se.gain.setTargetAtTime(1e-4,P+J,.18);let le=d.createBiquadFilter();le.type="lowpass",le.Q.value=.4,le.frequency.value=Math.min(A?3200:2400,B*(A||3.2)),le.connect(se),[[B,"sawtooth",.5],[B,"triangle",.6],[B/2,"triangle",.45]].forEach(function(mt){let rn=d.createOscillator(),Tn=d.createGain();rn.type=mt[1],rn.frequency.value=mt[0],Tn.gain.value=mt[2],rn.connect(Tn),Tn.connect(le),rn.start(P),rn.stop(P+J+1.3)});let V=d.createGain();se.connect(V),an.push({g:V,von:P,bis:P+J+1.4});let Ne=d.createGain();Ne.gain.value=.5,V.connect(Ne),Ne.connect(I),V.connect(X)}function zn(h){an.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),an=[]}let Pi=u?.45:.25,rs=[],to=0,Ys=-9;function Dr(h,m,g){if(!(m<d.currentTime+.03)&&(rs.push({g:h,von:m,bis:g}),rs.length>120)){let y=d.currentTime;rs=rs.filter(b=>b.von>y)}}function jn(h){rs.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),rs=[],an=an.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Ho(h){for(we<h-.5&&(we=h+.02);we<h-.06;)ge%8===0&&(ge>>3)%4===0&&xe++,ge++,we+=k;for(;we<h+Pi;)(Me?g3:vt?l3:Fe?s3:ke?n3:c==="t"?Jx:c==="u"?jx:E?S3:Kx)(we),we+=k}function te(h,m,g){if(!De||pe||!(m>0))return;m*=1.3;let y=Te(g),b=Ht(h),A=d.createOscillator(),P=d.createOscillator(),B=d.createGain(),G=d.createGain();A.type="sine",A.frequency.value=b,P.type="sine",P.frequency.value=b*2,B.gain.value=.5,P.connect(B),B.connect(G),A.connect(G),G.gain.setValueAtTime(1e-4,y),G.gain.exponentialRampToValueAtTime(m,y+.005),G.gain.exponentialRampToValueAtTime(1e-4,y+1.1);let J=d.createGain();J.gain.value=.4,G.connect(I),G.connect(J),J.connect(X),A.start(y),P.start(y),A.stop(y+1.2),P.stop(y+1.2);let se=d.createBufferSource(),le=d.createBiquadFilter(),V=d.createGain();se.buffer=Lr,le.type="lowpass",le.frequency.value=260,le.Q.value=.7,V.gain.setValueAtTime(m*1.2,y),V.gain.exponentialRampToValueAtTime(1e-4,y+.22),se.connect(le),le.connect(V),V.connect(I),se.start(y),Dr(G,y,y+1.2),Dr(V,y,y+.3)}function bt(h,m,g){if(!De||pe||!(m>0))return;m*=2.6;let y=Te(g),b=Ht(h),A=d.createGain(),P=d.createBiquadFilter();A.gain.setValueAtTime(1e-4,y),A.gain.exponentialRampToValueAtTime(m,y+.01),A.gain.exponentialRampToValueAtTime(1e-4,y+.24),P.type="lowpass",P.frequency.value=1e3,P.Q.value=.5,P.connect(A),[[b,.6],[b*2,.3]].forEach(function(G){let J=d.createOscillator(),se=d.createGain();J.type="sawtooth",J.frequency.value=G[0],se.gain.value=G[1],J.connect(se),se.connect(P),J.start(y),J.stop(y+.3)});let B=d.createGain();B.gain.value=.6,A.connect(B),B.connect(I),A.connect(X),Dr(A,y,y+.3)}function $n(h,m){if(!De||pe||!(h>0))return;let g=Te(m),y=d.createBufferSource(),b=d.createBiquadFilter(),A=d.createGain();y.buffer=li,b.type="bandpass",b.frequency.value=1500,b.Q.value=.6,A.gain.setValueAtTime(h,g),A.gain.exponentialRampToValueAtTime(1e-4,g+.045),y.connect(b),b.connect(A),A.connect(I),A.connect(X),y.start(g),Dr(A,g,g+.1)}function Sa(h,m,g){if(!De||pe)return;let y=Te(m),b=d.createBufferSource(),A=d.createBiquadFilter(),P=d.createGain();b.buffer=Ir,b.loop=!0,A.type="bandpass",A.frequency.value=2600,A.Q.value=.4,P.gain.setValueAtTime(1e-4,y),P.gain.exponentialRampToValueAtTime(h,y+g),P.gain.exponentialRampToValueAtTime(1e-4,y+g+.08),b.connect(A),A.connect(P),P.connect(I),P.connect(X),b.start(y),b.stop(y+g+.2)}function ji(h,m,g,y,b,A,P){(P||ei)[h].forEach(function(B){ue(B[0],y,m+B[1]*g,B[2]*g*.95),A&&ue(B[0]-12,y*.55,m+B[1]*g,B[2]*g*.95,.06,4.2),b&&Mt(Ht(B[0]+12)/ln,y*.5,Math.max(0,m+B[1]*g-d.currentTime),2.2,an)})}function Vx(h,m,g,y,b,A){if(!vn){let le=document.querySelector(".lw-weg");vn=Math.max(4e3,(le?le.offsetHeight:0)-innerHeight)}let P=_i<0?0:m-_i,B=Math.abs(P)*vn,G=P>0;_i=m,En=m,ze=y?5:m<Y.ideen[0]?0:m<Y.ring[0]?1:m<Y.zuend?2:m<Y.linie?3:4,m<Y.loesungen-.02?je=0:m>=Y.linie&&(je=8),m<Y.ideen[0]?dn=0:m>=Y.ring[0]&&(dn=1),Fn=ze===4?x((m-Y.linie)/(Ge-Y.linie),0,1):0,pn=p(.84,.97,m),Fi+=(A-Fi)*(1-Math.exp(-h*4));let J=Math.min(1,Fi*1.6);$t+=(J-$t)*(1-Math.exp(-h*(J>$t?5:.7))),Or&&b<at&&($t=Math.max($t,.7));let se=ze===4&&!Or?p(.93,.985,Fn):0;(Math.abs(se-ci)>.03||se===0!=(ci===0))&&(ci=se,Ue||I.gain.setTargetAtTime(Si(),b,.08)),E&&M3(h,b,A),c==="r"?Gx(B,G,b):Ho(b)}function Gx(h,m,g){if(ze===0||ze===2)de!==0&&g>ba&&Qt(0),Ma=0;else if(ze===1){let b=Math.min(3,Math.floor(dn*4));b!==Ma&&(Ma=b,Qt(b),m&&(ue(ft[b]+12,.05,0,2.8,.25),te(ft[b],.12)))}let y=-1;if(ze===4&&Fn<.93&&(y=Math.min(31,Math.floor(Fn/.93*32))),y!==ti){if(y>=0&&m&&g-Mn>.05){Mn=g;let b=y>>3;b!==sn&&(sn=b,Qt([0,2,1,0][b]),ue([69,72,74,76][b],.06+.012*b,0,2.4,.12),te(ui[b],.22+.06*b)),bt(ui[b]+(y%2?12:0),(.05+.05*Fn)*(y%4===0?1.3:1)),y%4===2&&te(ui[b],.08+.12*Fn),y===26&&Sa(.05,0,1.2)}ti=y}if(ze!==4&&(sn=-1),(ze===3||ze===5)&&g>ba){Se+=h;let b=ze===3?115:95*(1+1.5*pn);if(Se>=b&&(Se=0,g-Mn>.07)){Mn=g;let A=Pe%16,P=1-.65*pn;ze===5&&A===0&&Pe>0&&(dt=(dt+1)%4,Qt(dt),te(ft[dt],.2*P),pn<.3&&g-Rs>1.7&&(Rs=g,ji(dt,g+.02,.36,.06,!1))),bt(ft[de]+[0,12,7,12][A%4],ze===3?.03+.03*Fi:(.035+.045*Fi)*P),Pe++}}else Se=0}let pr="aus",C0=0,Qd=1;function mg(h){if(!De||pe)return;let m=Te(h),g=d.createBufferSource(),y=d.createBiquadFilter(),b=d.createGain();g.buffer=li,y.type="bandpass",y.frequency.value=2300,y.Q.value=2.5,b.gain.setValueAtTime(.42,m),b.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(y),y.connect(b),b.connect(I),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(A){let P=d.createOscillator(),B=d.createGain();P.type="triangle",P.frequency.value=A[0],B.gain.setValueAtTime(A[1],m),B.gain.exponentialRampToValueAtTime(1e-4,m+A[2]),P.connect(B),B.connect(I),P.start(m),P.stop(m+.1)})}function Wx(h){let m=0;for(let g=we-k;g>h+.012;g-=k)m++;for(let g=1;g<=m;g++)(ge-g)%32===0&&xe--;ge=Math.max(0,ge-m),we-=m*k}function gg(h,m,g,y){if(y===void 0&&(y=1),pr==="ruhe")return m===0&&de!==0&&Qt(0,h),(m===0||m===4)&&te(38,(m?.035:.06)*y,h),m===0&&g%2===0&&(ue(57,.02*y,h,k*11,.5),ue(62,.014*y,h,k*11,.5)),!0;if(pr==="wirbel"){let b=C0;m===0&&de!==3&&Qt(3,h),m===0||m===4||b>.5&&(m===3||m===6)?te(36,((m===0?.18:.11)+.14*b)*y,h):b>.7&&te(36,(.05+.5*(b-.7))*y,h),b>.84&&te(36,(.04+.42*(b-.7))*y,h+k/2),bt(36+(m%2?12:0),(.04+.05*b)*y,h),b>.25&&($n((.012+.035*b)*y,h),$n((.008+.025*b)*y,h+k/2));let A=Math.min(3,Math.floor(b*4));return sn=A,A>Ts&&(Ts=A,Nt=h,ue([67,69,70,72][A],(.055+.04*b)*y,h,k*7.5,.1),A===3&&(ue(60,.045*y,h,k*7.5,.12),ue(55,.045*y,h,k*7.5,.12))),!0}if(pr==="stopp")return m===0&&te(36,.035*y,h),!0;if(pr==="finale"){let b=[2,3,0,1][g],A=ft[b],P=1.2*y,B=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==de&&Qt(b,h),B&&Math.abs(h-Ys)>.05&&te(A,B*P,h),m===0&&te(A-12,.16*P,h),bt(A+(m%2?12:0),.075*P,h),m===0&&y>.45&&(ji(b,h,k*2,.1*y,!0,!0),[A+12,A+19,A+24].forEach(function(G){ue(G,.04*y,h,k*7.6,.08,4)})),!0}return!1}function KS(h,m,g){if(pr==="ruhe")return m===0&&de!==0&&Qt(0,h),(m===0||m===4)&&te(38,m?.035:.06,h),m===0&&g%2===0&&(ue(57,.02,h,k*11,.5),ue(62,.014,h,k*11,.5)),!0;if(pr==="wirbel"){let y=C0;m===0&&de!==3&&Qt(3,h),m===0||m===4||y>.5&&(m===3||m===6)?te(36,(m===0?.18:.11)+.14*y,h):y>.7&&te(36,.05+.5*(y-.7),h),y>.84&&te(36,.04+.42*(y-.7),h+k/2),bt(36+(m%2?12:0),.04+.05*y,h),y>.25&&($n(.012+.035*y,h),$n(.008+.025*y,h+k/2));let b=Math.min(3,Math.floor(y*4));if(b!==sn||m===0&&h-Nt>k*3.5){let A=b!==sn;sn=b,Nt=h,ue([67,69,70,72][b],.055+.04*y,h,k*(A&&m?5:7.5),.1),b===3&&(ue(60,.045,h,k*7.5,.12),ue(55,.045,h,k*7.5,.12))}return!0}if(pr==="stopp")return m===0&&te(36,.035,h),!0;if(pr==="finale"){let y=[2,3,0,1][g],b=ft[y],A=1.2,P=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&y!==de&&Qt(y,h),P&&Math.abs(h-Ys)>.05&&te(b,P*A,h),m===0&&te(b-12,.16*A,h),bt(b+(m%2?12:0),.075*A,h),m===0&&(ji(y,h,k*2,.1,!0,!0),[b+12,b+19,b+24].forEach(function(B){ue(B,.04,h,k*7.6,.08,4)})),!0}return!1}function qx(h,m){if(pr!=="finale"||!De||pe)return;{let b=En*(vn||4e3);if(As.some(function(A){return Math.abs(A-b)<innerHeight*1.2}))return;As.push(b)}let g=we;for(;g-k>m+.03;)g-=k;let y=ft[de];te(y,.3,g),te(y-12,.16,g),[[y+12,.04],[y+19,.034],[y+24,.036],[y+31,.028]].forEach(function(b){ue(b[0],b[1],g,k*6.5,.05,3.6)}),h==="klick"&&mg(m+.015)}function Xx(h,m){pr==="finale"&&(h==="stopp"||h==="wirbel")||((h==="ruhe"||h==="aus")&&(As=[],Ts=-1),Zx(h,m))}function Zx(h,m){let g=pr;if(h!==g){pr=h,sn=-1;{let y=h==="aus"?1:.16;y!==Qd&&(Qd=y,vr())}if(h==="finale"&&(g==="stopp"||g==="wirbel")){let y=k*2,b=m+2*y;jn(m),zn(m),ge=0,xe=0,wn=!1,we=b,$t=Math.max($t,.8),at=b+8*y,Qt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(A){ue(A[0],A[1],m+.015,y*2.3,.045,A[2])}),te(41,.42,m+.015),te(29,.22,m+.015),mg(m+.015),te(41,.15,m+y),bt(41,.07,m+y),te(36,.2,m+1.5*y),bt(36,.08,m+1.5*y),te(36,.25,m+1.75*y),bt(48,.09,m+1.75*y)}else jn(m),(h!=="aus"||g!=="finale")&&zn(m),Wx(m)}}function Kx(h){let m=ge%8,g=(ge>>3)%4;if(m===0&&g===0&&xe++,pr!=="aus"&&ze===5&&gg(h,m,g)){ge++;return}let y=ze===0||ze===2||ze===4&&Fn>.55,b=y?0:g,A=ft[b],P=$t,B=1-.7*pn;if(m===0&&b!==de&&Qt(b,h),ze===0)m===0&&te(38,.04,h);else if(ze===1)m===0&&(te(A,.07+.1*P,h),ue(A+12,.023+.016*dn,h,k*7,.3)),P>.12&&bt(A+(m%2?12:0),.02+.035*P,h);else if(ze===2){let G=p(Y.ring[0],Y.zuend,En);m%2===0&&te(m%4?45:38,.06+.2*G,h),bt(38+(m%2?12:0),.03+.05*G,h),m===0&&ue(57,.04+.03*G,h,k*7,.2)}else if(ze===3)m===0?te(A,.16+.1*P,h):m===4&&te(A,.07+.06*P,h),bt(A+(m%2?12:0),.03+.04*P,h),m===0&&je>=[1,3,5,7][g]&&ji(g,h,k*2,.05+.03*P+.004*je,je>=7);else if(ze===4){let G=Fn;if(ci<.5){m===0||m===4||G>.5&&(m===3||m===6)?te(A,(m===0?.2:.12)+.14*G,h):G>.72&&te(38,.05+.5*(G-.72),h),G>.84&&te(38,.04+.45*(G-.72),h+k/2),bt(A+(m%2?12:0),.045+.05*G,h),G>.3&&($n(.012+.035*G,h),$n(.008+.025*G,h+k/2));let J=Math.min(3,Math.floor(G*4));if(J!==sn||m===0&&h-Nt>k*3.5){let se=J!==sn;sn=J,Nt=h,ue([69,72,74,76][J],.06+.04*G,h,k*(se&&m?5:7.5),.1),J===3&&(ue(64,.05,h,k*7.5,.12),ue(57,.05,h,k*7.5,.12))}}}else{let G=(.25+.75*P)*B,J=[.4,0,0,.16,.28,0,.2,0][m],se=xe===1&&wn,le=Math.abs(h-Ys)>.05;J&&le&&(pn<.6||m===0)&&te(A,J*G,h),se&&m===0&&te(A-12,.19*G,h),pn<.6&&le&&bt(A+(m%2?12:0),(.03+.05*P)*B,h),m===0&&(xe%2===1&&pn<.5?ji(g,h,k*2,(.05+.05*P)*B,!0,se):ue(A+24,(.035+.02*P)*B,h,k*7.5,.25)),xe%2===0&&(m===2||m===5)&&pn<.6&&Mt(Ke[4+ge*3%6],.03*G,Math.max(0,h-d.currentTime),2)}ze!==4&&(sn=-1),ge++}let wa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],kl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Yx=[69,67,74,76],$x=[[66,67,71,74],[69,72,74,76]],P0=[0,7,12,0,7,12,0,7],jd=[1.4,.8,.85,1.25,.8,.85,1.25,.8],L0=0;function ep(h){let m=Math.max(h,we);for(;m-k>h+.01;)m-=k;if(m-Vt>k*.9){Vt=m;let g=ft[de]||ft[0];te(g>46?g-12:g,.14,m),bt(g+12,.07,m)}}function Vr(h,m){let g=d.createBufferSource(),y=d.createBiquadFilter(),b=d.createGain();g.buffer=Xt(1.3,1.8),y.type="highpass",y.frequency.value=3200,y.Q.value=.5,b.gain.setValueAtTime(1e-4,h),b.gain.exponentialRampToValueAtTime(m,h+.03),b.gain.exponentialRampToValueAtTime(1e-4,h+1.25),g.connect(y),y.connect(b),b.connect(I),b.connect(X),g.start(h)}function Jx(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++,ln!==1&&ze!==5&&m===0&&(ln=1,de=-1);let y=ze===0||ze===2?0:ze===4&&Fn>.55?1:g,b=ft[y],A=$t,P=1-.7*pn;if(m===0&&y!==de&&Qt(y,h),ze===0)m===0&&te(41,.04,h);else if(ze===1)m===0&&(te(b,.07+.1*A,h),ue(b+12,.023+.016*dn,h,k*7,.3),ue(b+19,.011+.01*dn,h,k*7,.4)),A>.12&&bt(b+(m%2?12:0),.02+.035*A,h);else if(ze===2){let B=p(Y.ring[0],Y.zuend,En);m%2===0&&te(m%4?36:41,.06+.2*B,h),bt(41+(m%2?12:0),.03+.05*B,h),m===0&&ue(60,.04+.03*B,h,k*7,.2)}else if(ze===3)m===0?te(b,.16+.1*A,h):m===4&&te(b,.07+.06*A,h),bt(b+[0,12,7,12][m%4],.03+.04*A,h),m===0&&je>=[1,3,5,7][g]&&ji(g,h,k*2,.05+.03*A+.004*je,je>=7,!1,wa);else if(ze===4){let B=Fn;m===0||m===4||B>.5&&(m===3||m===6)?te(b,(m===0?.2:.12)+.14*B,h):B>.72&&te(36,.05+.5*(B-.72),h),B>.84&&te(36,.04+.45*(B-.72),h+k/2),bt(b+(m%2?12:0),.045+.05*B,h),B>.3&&($n(.012+.035*B,h),$n(.008+.025*B,h+k/2));let G=Math.min(3,Math.floor(B*4));if(G!==sn||m===0&&h-Nt>k*3.5){let J=G!==sn;sn=G,Nt=h,ue([67,72,74,76][G],.06+.04*B,h,k*(J&&m?5:7.5),.1),G===3&&(ue(72,.042,h,k*7.5,.12),ue(67,.042,h,k*7.5,.12),ue(60,.036,h,k*7.5,.12))}}else{let B=(.25+.75*A)*P,G=[.42,0,0,.14,.28,0,.2,.1][m],J=xe===1&&wn,se=xe%2===1;G&&(pn<.6||m===0)&&te(b,G*B,h),J&&m===0&&te(b-12,.19*B,h),pn<.6&&bt(b+[0,12,7,12][m%4],(.03+.05*A)*P,h),m===0&&(pn<.5?(ue(b+12,(.026+.02*A)*P,h,k*7.5,.2,4.5),ji(g,h,k*2,(.05+.05*A)*P,se||J,!se||J,se?wa:kl)):ue(b+24,(.035+.02*A)*P,h,k*7.5,.25))}ze!==4&&(sn=-1),ge++}function Qx(h,m,g){let y=k*2;if(h==="ring")ue(48,.05,0,3.2,.3),ue(55,.04,0,3.2,.3),te(48,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),ep(g);else if(h==="zuenden2")ln=1,jn(g),je=0,ze=3,ge=0,we=g+.03,te(29,.28),ji(0,g+.04,y,.08,!0,!1,wa);else if(h==="bruch"){let b=g+2*y;ln=1,jn(g),zn(g),ze=5,ge=0,xe=0,wn=!0,we=b,$t=Math.max($t,.8),at=b+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>ue(A[0],A[1],g+.015,y*2.3,.045,A[2])),te(41,.3,g+.015),te(41,.15,g+y),bt(41,.07,g+y),te(48,.2,g+1.5*y),bt(48,.08,g+1.5*y),te(48,.25,g+1.75*y),bt(53,.09,g+1.75*y),Sa(.035,g+.9*y,1.05*y)}else if(h==="werk"){let b=g+2*y;jn(g),zn(g),ln=m?Math.pow(2,2/12):1,ge=0,xe=0,wn=!0,we=b,$t=Math.max($t,.7),at=b+8*y,Qt(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(A=>ue(A[0],A[1],g+.012,y*2.2,.04,A[2])),te(41,.4,g+.012),te(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(A=>Mt(Ht(A[0])/ln,A[1],.015,4.5)),Vr(g,.06),te(36,.14,g+y),te(36,.19,g+1.5*y),bt(48,.07,g+1.5*y),te(36,.25,g+1.75*y),bt(48,.09,g+1.75*y),Sa(.03,g+.9*y,1.05*y)}}function jx(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++;let y=ze===0||ze===2||ze===4&&Fn>.55,b=y?0:g,A=ft[b],P=$t,B=1-.7*pn,G=m===0||m===3||m===6;if(m===0&&b!==de&&Qt(b,h),ze===0)m===0&&te(38,.04,h);else if(ze===1)m===0&&(te(A,.07+.1*P,h),ue(A+12,.022+.015*dn,h,k*7,.3),ue(A+19,.013+.012*dn,h,k*7,.4)),P>.12&&io(A,.018+.03*P,h,m);else if(ze===2){let J=p(Y.ring[0],Y.zuend,En);G&&te(38,.06+.2*J,h),io(38,.03+.045*J,h,m),m===0&&(ue(57,.04+.03*J,h,k*7,.2),ue(50,.03+.02*J,h,k*7,.2))}else if(ze===3){if(m===0?te(A,.16+.1*P,h):G&&te(A,.06+.06*P,h),io(A,.028+.038*P,h,m,je>=5),m===0&&je>=[1,3,5,7][g]){let J=Yx[g];ue(J,.045+.03*P+.004*je,h,k*7.5,.2,4),ue(J-12,.03+.015*P,h,k*7.5,.25,4),je>=7&&Mt(Ht(J+12)/ln,.03,Math.max(0,h-d.currentTime),2.6,an)}}else if(ze===4){let J=Fn;G?te(A,(m===0?.2:.11)+.14*J,h):J>.72&&te(38,.05+.5*(J-.72),h),J>.84&&te(38,.04+.45*(J-.72),h+k/2),io(A,.04+.045*J,h,m,J>.4),J>.3&&($n(.012+.035*J,h),$n(.008+.025*J,h+k/2));let se=Math.min(3,Math.floor(J*4));if(se!==sn||m===0&&h-Nt>k*3.5){let le=se!==sn;sn=se,Nt=h,ue([69,71,74,76][se],.06+.04*J,h,k*(le&&m?5:7.5),.1),se===3&&(ue(69,.05,h,k*7.5,.12),ue(62,.05,h,k*7.5,.12))}}else{let J=(.25+.75*P)*B,se=[.44,0,0,.24,0,0,.3,0][m],le=xe===1&&wn,V=le||L0>0;if(se&&(pn<.6||m===0)&&te(A,se*J,h),m===0&&(le||P>.5)&&te(A-12,.17*J,h),pn<.6&&(io(A,(.03+.045*P)*B,h,m,V||P>.35),P>.3&&m%2&&$n(.008+.02*P,h)),m===0){let Ne=$x[(xe+1)%2][g],mt=(.05+.045*P)*B;pn<.5?(ue(Ne,mt,h,k*7.6,.16,4),ue(Ne-12,mt*.6,h,k*7.6,.2,4.2),ue(A+12,mt*.5,h,k*7.6,.25,4.5),(V||xe%2===0)&&Mt(Ht(Ne+12)/ln,mt*.5,Math.max(0,h-d.currentTime),3,an)):ue(A+24,(.035+.02*P)*B,h,k*7.5,.25)}}ze!==4&&(sn=-1),ge++}function e3(h,m,g){let y=k*2;if(h==="ring")ue(45,.05,0,3.2,.3),ue(52,.04,0,3.2,.3),te(45,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),ep(g);else if(h==="zuenden2")jn(g),je=0,ze=3,ge=0,we=g+.03,L0=0,te(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(b=>ue(b[0],b[1],g+.04,y*3.4,.08,4));else if(h==="bruch"){let b=g+2*y;jn(g),zn(g),ze=5,ge=0,xe=0,wn=!0,L0=0,we=b,$t=Math.max($t,.8),at=b+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(A=>ue(A[0],A[1],g+.015,y*2.3,.045,A[2])),te(38,.3,g+.015),bt(50,.06,g+y),bt(57,.075,g+1.5*y),bt(62,.09,g+1.75*y),$n(.03,g+1.5*y),$n(.04,g+1.75*y),Sa(.035,g+.9*y,1.05*y)}else if(h==="werk"){let b=g+2*y;jn(g),zn(g),ge=0,xe=0,wn=!0,L0=m?1:0,we=b,$t=Math.max($t,.7),at=b+8*y,Qt(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(A=>ue(A[0],A[1],g+.012,y*2.6,.03,A[2])),te(38,.42,g+.012),te(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(A=>Mt(Ht(A[0])/ln,A[1],.015,5)),Vr(g,.055),$n(.025,g+1.5*y),$n(.035,g+1.75*y),Sa(.03,g+.8*y,1.15*y)}}let hi=ke?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;hi&&!hi.episch&&(hi.episch=hi.sanft);let tp=Y.werk1[0]+.68*(Y.werk1[1]-Y.werk1[0]),np=Y.werk2[0]+.68*(Y.werk2[1]-Y.werk2[0]),Wn=0,Vi=h=>h>46?h-12:h,t3=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function ip(){let h=En;if(h<Y.werk1[0]-.01?Wn=0:h>Y.werk2[1]+.012?Wn=2:h>Y.werk1[1]+.012?Wn=h<Y.werk2[0]-.01?1:Math.max(1,Wn):Wn=Math.min(1,Wn),ze<2)return{m:ze,e:0};if(ze<4)return{m:2,e:0};if(ze===4)return{m:3,e:Fn,halt:Fn>.86};if(Wn===0){let m=x((h-Ge)/(tp-Ge),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(Wn===1){let m=x((h-Y.werk1[2])/(np-Y.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Fr(h,m,g,y){if(an.length>60){let le=d?d.currentTime:0;an=an.filter(V=>V.bis>le)}if(!De||pe||!(m>0))return;m*=2.2;let b=Te(g),A=Ht(h),P=Math.max(.3,y||1.2),B=d.createGain(),G=d.createBiquadFilter();B.gain.setValueAtTime(1e-4,b),B.gain.linearRampToValueAtTime(m,b+.014),B.gain.setTargetAtTime(m*.28,b+.014,.32),B.gain.setTargetAtTime(1e-4,b+P,.22),G.type="lowpass",G.Q.value=.3,G.frequency.value=Math.min(1900,A*3.6),G.connect(B),[[A,"triangle",.75],[A,"sine",.4],[A*2,"sine",.16]].forEach(function(le){let V=d.createOscillator(),Ne=d.createGain();V.type=le[1],V.frequency.value=le[0],Ne.gain.value=le[2],V.connect(Ne),Ne.connect(G),V.start(b),V.stop(b+P+1.4)});let J=d.createGain();B.connect(J),an.push({g:J,von:b,bis:b+P+1.4});let se=d.createGain();se.gain.value=.55,J.connect(se),se.connect(I),J.connect(X)}function Gr(h,m,g,y,b,A,P){let B=k*2;h.forEach(function(G){let J=m+G[1]*B,se=G[2]*B*.95;y===1?Fr(G[0],g,J,se+.4):ue(G[0],g,J,se,.07,P),b&&ue(G[0]-12,g*b,J,se,.06,4.2),A&&Mt(Ht(G[0]+12)/ln,g*A,Math.max(0,J-d.currentTime),2.2,an)})}function n3(h){let m=ge%8,g=(ge>>3)%8,y=g%4;m===0&&g===0&&xe++;let b=ip(),A=$t,P=1-.7*pn,B=c==="v",G=ze===5?hi.hub:1;ln!==G&&m===0&&(ln=G,de=-1);let J=b.m<2?0:b.halt?hi.dom:(b.m===4||b.m===3&&b.e>.6?hi.epischF:hi.sanftF)[y],se=ft[J],le=Vi(se);if(m===0&&J!==de&&Qt(J,h),m===0){let V=b.m<2?1:b.m===2?.85:b.m===3?.9+.25*b.e:b.m===4?.6+.55*b.e:.42;Math.abs(V-gn)>.04&&(gn=V,vr(b.m===5?.5:1.1))}if(b.m===0)m===0&&te(le,.04,h);else if(b.m===1)m===0&&(te(le,.06+.08*A,h),ue(se+12,.02+.014*dn,h,k*7,.3),ue(se+19,.01+.01*dn,h,k*7,.4));else if(b.m===2||b.m===5){let V=b.m===2&&ze===3,Ne=b.m===5?.5*P:ze===2?1.1:.74+.035*je,mt=(.5+.5*A)*Ne;m===0&&(ue(se+12,.022*mt,h,k*7.6,.3,3.6),V&&te(le,(.05+.07*A)*Ne,h),B?Gr(hi.sanft[g],h,(.044+.03*A)*Ne,0,0,V&&je>=4?.4:0,3.2):Gr(hi.sanft[g],h,(.052+.03*A)*Ne,1,0,0)),B?(A>.1||V)&&bt(se+[0,7,12,7,12,7,12,7][m],(.012+.028*A)*Ne,h):(m%2===0&&hi.tasten[J].forEach(rn=>Fr(rn,(.014+.012*A)*Ne*(m===0?1.2:.85),h,k*1.8)),V&&je>=4&&A>.1&&bt(se+(m%2?12:0),(.008+.02*A)*Ne,h))}else if(b.m===3){let V=b.e,Ne=(.5+.5*A)*(1.15+.5*V),mt=1-p(.15,.55,V);m===0||m===4||V>.6&&(m===3||m===6)?te(le,((m===0?.1:.06)+.16*V)*Ne,h):b.halt&&te(le,(.05+.5*(V-.72))*Ne,h),V>.93&&te(le,(.04+.45*(V-.72))*Ne,h+k/2),bt(se+(m%2?12:0),(.028+.06*V)*Ne,h),V>.5&&($n((.008+.03*V)*Ne,h),V>.8&&$n((.006+.02*V)*Ne,h+k/2)),!B&&m%2===0&&!b.halt&&hi.tasten[J].forEach(rn=>Fr(rn,.02*Ne*(m===0?1.2:.85),h,k*1.8)),m===0&&(ue(se+12,(.03+.03*V)*Ne,h,k*7.6,.25,4),b.halt?hi.halt.forEach((rn,Tn)=>ue(rn,(.045+.04*V)*Ne*(Tn===2?1:.8),h,k*7.6,.1)):B?(mt>.05&&Gr(hi.sanft[g],h,(.04+.025*A)*mt,0,0,0,3.2),V>.6?Gr(hi.episch[y],h,(.03+.05*V)*Ne,0,.5,0):V>.3?Gr(t3(hi.episch[y%2]),h,(.036+.04*V)*Ne,0,0,0,4):y%2===0&&Gr([[50,0,1],[55,1,3]],h,(.034+.03*V)*Ne,0,0,0,4)):(Gr(hi.sanft[g],h,.056*Ne,1,0,0),V>.45?Gr(hi.sanft[g],h,(.02+.05*V)*Ne,0,V>.7?.5:0,0):V>.12&&Gr([[hi.sanft[g][0][0]-12,0,2]],h,(.03+.03*V)*Ne,0,0,0,4)))}else{let V=b.e,Ne=xe===1&&wn,mt=(.3+.7*A)*(.6+V),rn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][m];b.halt?(te(le,(m===0?.2:.06+.3*(V-.5))*mt,h),V>.93&&te(le,(.05+.3*(V-.5))*mt,h+k/2)):rn&&te(le,.34*rn*mt,h),m===0&&(Ne||V>.7)&&le-12>=28&&te(le-12,.16*mt,h),bt(se+(m%2?12:0),(.03+.05*V)*mt,h),V>.55&&bt(se+12+[0,7,12,7][m%4],(.018+.03*V)*mt,h),V>.8&&bt(se+(m%2?0:12),(.02+.03*V)*mt,h+k/2),V>.6&&(m%2&&$n((.01+.03*V)*mt,h),V>.85&&$n((.008+.02*V)*mt,h+k/2)),!B&&m%2===0&&hi.tasten[J].forEach(Tn=>Fr(Tn,.02*mt,h,k*1.8)),m===0&&(ue(se+12,(.026+.02*V)*mt,h,k*7.6,.2,4.5),b.halt?hi.halt.forEach((Tn,Gi)=>{ue(Tn,(.045+.035*V)*mt,h,k*7.6,.1),Gi===2&&ue(Tn+12,(.03+.03*V)*mt,h,k*7.6,.1)}):Gr(hi.episch[g],h,(.05+.05*V)*mt,0,Ne||V>.5?.55:0,Ne||V>.66?.5:0))}ge++}function i3(h,m,g){let y=k*2,b=hi.klang,A=Vi(ft[0]);h==="ring"?(jn(g),zn(g),ge=0,xe=0,we=g+.03,Qt(0,g),hi.tasten&&b.slice(0,6).forEach((P,B)=>Fr(P,.034,g+.03+B*.09,3)),b.slice(0,6).forEach((P,B)=>ue(P,(.06-.004*B)*(hi.tasten?.6:1),g+.02+B*.06,y*4.5,.35,3.8)),te(A,.28,g+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),ep(g)):h==="zuenden2"?(ln=1,jn(g),zn(g),je=0,ze=3,ge=0,xe=0,we=g+.03,Qt(0,g),te(A,.24,g+.02),ue(b[0],.042,g+.02,y*4,.12,4),ue(b[1],.03,g+.02,y*4,.12,4)):h==="bruch"?(jn(g),zn(g),ln=hi.hub,ze=5,Wn=0,ge=0,xe=0,wn=!0,we=g+.02,$t=Math.max($t,.8),at=g+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),[[b[0],.034,5.5],[b[1],.024,5],[b[2],.032,5],[b[3],.026,4.5],[b[4],.024,4]].forEach(P=>ue(P[0],P[1],g+.015,y*3.2,.045,P[2])),A-12>=28&&te(A-12,.2,g+.015),Vr(g,.04)):h==="werk"&&(jn(g),zn(g),Wn=m+1,ge=0,xe=0,wn=!1,we=g+4*y,at=0,gn=.42,vr(.45),Qt(0,g),b.forEach((P,B)=>ue(P,[.042,.03,.042,.034,.034,.04,.034,.03,.034][B],g+.012,y*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][B])),te(A,.46,g+.012),A-12>=28&&te(A-12,.26,g+.012),hi.glocken.forEach((P,B)=>Mt(Ht(P)/ln,[.09,.075,.065,.05][B],.015,5)),Vr(g,.065))}let ni=!Fe&&!vt?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:wa.concat(kl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},rp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],no=-99;function sp(h,m,g,y,b){let A=ni.tasten[h],P=[A[0],A[1],A[2],A[1],A[0]+12,A[1],A[2],A[1]][m],B=g*(m===0?1.25:m===4?1.1:.8);Fr(P,B,y,k*2.4),b>0&&Fr(P+12,B*b*.7,y,k*2)}function vg(h,m,g,y,b){let A=rp[m%4][g];if(A<0||!(y>0))return;let P=ni.tasten[h],B=[P[0]+24,P[1]+24,P[2]+24,P[0]+36,P[1]+36][A];Mt(Ht(B)/ln,y,Math.max(0,b-d.currentTime),2.6,an),Fr(B-12,y*(g%4===0?.55:.4),b,k*3)}function r3(h,m){let g=Math.max(m,we);for(;g-k>m+.01;)g-=k;if(g<Vt+k*.9&&(g=Vt+k),g>m+k*6)return;Vt=g;let y=ni.lsg[Math.max(0,Math.min(7,h))],b=Math.max(0,g-d.currentTime);Fr(y,.09,g,1.7),Fr(y-12,.04,g,1.5),Mt(Ht(y+12)/ln,.075,b,3.2),Mt(Ht(y+19)/ln,.028,b+k,2.4),h>=7&&Mt(Ht(y+24)/ln,.03,b+2*k,3.2),te(Vi(ft[de]||ft[0]),.06,g)}function s3(h){let m=ge%8,g=(ge>>3)%8,y=g%4;m===0&&g===0&&xe++;let b=ip(),A=$t,P=1-.7*pn,B=ze===5?ni.hub:1;ln!==B&&m===0&&(ln=B,de=-1);let G=b.m===3&&b.e>.55,J=b.m<2?0:b.halt||G?ni.dom:ni.folge[y],se=ft[J],le=Vi(se);if(m===0&&J!==de&&Qt(J,h),m===0){let V=b.m<2?.5:b.m===2?.3:b.m===3?.3+.25*b.e:b.m===4?.32+.28*b.e:.1;Math.abs(V-gn)>.03&&(gn=V,vr(b.m===5?.5:1.1))}if(b.m===0)m===0&&te(le,.04,h);else if(b.m===1)m===0&&(te(le,.05+.07*A,h),ue(se+12,.018+.012*dn,h,k*7,.3,3.4)),m%2===0&&dn>.3&&Fr(ni.tasten[0][(m>>1)%3],.01+.014*dn,h,k*2.4);else if(b.m===2){let V=ze===3,Ne=V?.82+.04*je:.9,mt=(.6+.4*A)*Ne;sp(J,m,(.02+.012*A)*Ne,h,0),m===0&&(ue(se+12,.02*mt,h,k*7.6,.3,3.4),V&&te(le,(.05+.06*A)*Ne,h),Gr(ni.mel[g],h,(.056+.028*A)*Ne,ni.wie,ni.wie?V&&je>=4?.35:0:V&&je>=6?.4:0,ni.wie||V&&je>=3?.4:.22,3.2)),V&&je>=2&&bt(se+(m%2?12:0),(.006+.004*je+.016*A)*Ne,h),V&&je>=5&&m===4&&te(le,.045*Ne,h)}else if(b.m===3){let V=b.e,Ne=(.55+.45*A)*(1.15+.75*V)*(ni.wie?1.35:1);if(m===0||m===4||V>.5&&(m===3||m===6)?te(le,((m===0?.12:.07)+.16*V)*Ne,h):V>.72&&te(le,(.04+.5*(V-.72))*Ne,h),V>.86&&te(le,(.04+.45*(V-.72))*Ne,h+k/2),bt(se+(m%2?12:0),(.03+.06*V)*Ne,h),V>.4&&bt(se+12+[0,7,12,7][m%4],(.012+.035*V)*Ne,h),V>.82&&bt(se+(m%2?0:12),(.02+.03*V)*Ne,h+k/2),V>.3&&($n((.01+.03*V)*Ne,h),V>.6&&$n((.006+.022*V)*Ne,h+k/2)),sp(J,m,(.022+.014*V)*Ne,h,V>.3?V:0),!G)m===0&&(ue(se+12,(.03+.03*V)*Ne,h,k*7.6,.25,3.8),Gr(ni.mel[g],h,(.06+.04*V)*Ne,ni.wie,ni.wie?0:.3+.5*V,.4,3.4),ni.wie&&V>.15&&Gr(ni.mel[g],h,(.02+.07*V)*Ne,0,V>.35?.5:0,0,3.4));else{let mt=Math.min(3,Math.floor((V-.55)/.45*4));if(mt!==sn||m===0&&h-Nt>k*3.5){let rn=mt!==sn,Tn=k*(rn&&m?5:7.5),Gi=ni.steig[mt];sn=mt,Nt=h,ue(Gi,(.065+.045*V)*Ne,h,Tn,.1),ue(Gi-12,(.04+.03*V)*Ne,h,Tn,.1,4.2),rn&&Mt(Ht(Gi+12)/ln,.04,Math.max(0,h-d.currentTime),2.4,an),mt>=2&&ue(ni.halt[0]-12,.04*Ne,h,Tn,.12,4),mt===3&&ni.halt.forEach(P3=>ue(P3,.044*Ne,h,Tn,.12))}}}else if(b.m===4){let V=b.e,Ne=xe===1&&wn,mt=(.3+.7*A)*(.75+1.25*V),rn=[1,0,0,V>.45?.45:0,.6,0,V>.45?.5:0,V>.7?.3:0][m];b.halt?(te(le,(m===0?.2:.06+.3*(V-.5))*mt,h),V>.93&&te(le,(.05+.3*(V-.5))*mt,h+k/2)):rn&&te(le,.34*rn*mt,h),m===0&&(Ne||V>.7)&&le-12>=28&&te(le-12,.16*mt,h),bt(se+(m%2?12:0),(.03+.05*V)*mt,h),V>.55&&bt(se+12+[0,7,12,7][m%4],(.018+.03*V)*mt,h),V>.8&&bt(se+(m%2?0:12),(.02+.03*V)*mt,h+k/2),V>.6&&(m%2&&$n((.01+.03*V)*mt,h),V>.85&&$n((.008+.02*V)*mt,h+k/2)),b.halt||sp(J,m,.026*mt,h,.7),m===0&&(ue(se+12,(.02+.014*V)*mt,h,k*7.6,.2,3.6),b.halt?ni.halt.forEach((Tn,Gi)=>{ue(Tn,(.045+.035*V)*mt,h,k*7.6,.1),Gi===2&&ue(Tn+12,(.03+.03*V)*mt,h,k*7.6,.1)}):Gr(ni.mel[g],h,(.052+.05*V)*mt,0,Ne||V>.5?.55:.25,Ne||V>.66?.5:.28))}else{let V=p(0,8*k,h-no),Ne=(.62+.38*A)*P*(.4+.6*V);vg(J,g,m,.085*Ne,h),m===0&&(ue(se+12,.019*Ne,h,k*7.6,.4,3.2),Fr(ni.tasten[J][0],.032*Ne,h,k*6),Fr(ni.tasten[J][2],.022*Ne,h,k*6))}G||(sn=-1),ge++}function a3(h,m,g){let y=k*2,b=ni.klang,A=Vi(ft[0]);h==="ring"?(jn(g),zn(g),ge=0,xe=0,we=g+2*y,Qt(0,g),b.slice(1,8).forEach((P,B)=>Fr(P,(ni.wie?.05:.04)+.003*B,g+.03+B*.085,3.2)),Mt(Ht(b[8])/ln,.055,.03+7*.085,3.4),b.slice(0,5).forEach((P,B)=>ue(P,.034-.003*B,g+.02+B*.06,y*4,.35,3.6)),te(A,.26,g+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,m+1)),r3(m,g)):h==="zuenden2"?(ln=1,jn(g),zn(g),je=0,ze=3,ge=0,xe=0,we=g+.03,Qt(0,g),te(A,.22,g+.02),ue(b[0],.036,g+.02,y*4,.12,3.8),ue(b[1],.026,g+.02,y*4,.12,3.8)):h==="bruch"?(jn(g),zn(g),ln=ni.hub,ze=5,Wn=0,ge=0,xe=0,wn=!0,we=g+.02,$t=Math.max($t,.8),at=g+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),[[b[0],.034,5],[b[1],.024,4.6],[b[2],.032,4.6],[b[3],.026,4.2],[b[4],.024,4]].forEach(P=>ue(P[0],P[1],g+.015,y*3.2,.045,P[2])),A-12>=28&&te(A-12,.2,g+.015),Vr(g,.04)):h==="werk"&&(jn(g),zn(g),Wn=m+1,ge=0,xe=0,wn=!1,we=g+2*y,at=0,no=g,gn=.1,vr(.45),Qt(0,g),b.forEach((P,B)=>ue(P,[.04,.028,.04,.034,.034,.04,.034,.03,.034][B],g+.012,y*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][B])),te(A,.46,g+.012),A-12>=28&&te(A-12,.26,g+.012),ni.glocken.forEach((P,B)=>Mt(Ht(P)/ln,[.09,.075,.065,.05][B],.015,5)),Vr(g,.065))}let xg=Math.pow(2,2/12);function o3(h,m){let g=Math.max(m,we);for(;g-k>m+.01;)g-=k;if(g<Vt+k*.9&&(g=Vt+k),g>m+k*6)return;Vt=g;let y=ni.lsg[Math.max(0,Math.min(7,h))],b=Math.max(0,g-d.currentTime);ue(y,.062,g,.9,.025,5),ue(y-12,.03,g,.8,.03,4.4),Mt(Ht(y+12)/ln,.07,b,2.8),h>=7&&Mt(Ht(y+19)/ln,.03,b+k,2.6),te(Vi(ft[de]||ft[0]),.09,g)}function l3(h){let m=ge%8,g=(ge>>3)%8,y=g%4;m===0&&g===0&&xe++;let b=ip(),A=$t,P=1-.7*pn,B=ze===5&&Wn>=2?xg:1;ln!==B&&m===0&&(ln=B,de=-1);let G=ze===4&&Fn>.55,J=ze===5&&b.m===4&&b.halt,se=ze===0||ze===2?0:G||J?1:y,le=ft[se];if(m===0&&se!==de&&Qt(se,h),m===0){let V=ze<4?.45:ze===4?.4+.22*Fn:b.m===4?.34+(rt?.32:.22)*b.e:.12;Math.abs(V-gn)>.03&&(gn=V,vr(b.m===5?.5:1.1))}if(ze===0)m===0&&te(41,.04,h);else if(ze===1)m===0&&(te(le,.07+.1*A,h),ue(le+12,.023+.016*dn,h,k*7,.3),ue(le+19,.011+.01*dn,h,k*7,.4)),A>.12&&bt(le+(m%2?12:0),.02+.035*A,h);else if(ze===2){let V=p(Y.ring[0],Y.zuend,En);m%2===0&&te(m%4?36:41,.06+.2*V,h),bt(41+(m%2?12:0),.03+.05*V,h),m===0&&ue(60,.04+.03*V,h,k*7,.2)}else if(ze===3){let V=.86+.035*je;m===0?te(le,(.14+.1*A)*V,h):m===4&&te(le,(.06+.06*A)*V,h),bt(le+[0,12,7,12][m%4],(.028+.04*A)*V,h),m===0&&(ue(le+12,.02*V,h,k*7.5,.25,3.6),ji(y,h,k*2,(.056+.03*A)*V,g===0||je>=3,rt&&je>=6,wa))}else if(ze===4){let V=Fn,Ne=rt?1.08+.32*V:1;m===0||m===4||V>.5&&(m===3||m===6)?te(le,((m===0?.2:.12)+.14*V)*Ne,h):V>.72&&te(36,(.05+.5*(V-.72))*Ne,h),V>.84&&te(36,(.04+.45*(V-.72))*Ne,h+k/2),bt(le+(m%2?12:0),(.045+.05*V)*Ne,h),V>.3&&($n(.012+.035*V,h),$n(.008+.025*V,h+k/2)),rt&&V>.4&&bt(le+12+[0,7,12,7][m%4],(.018+.04*V)*Ne,h+k/2);let mt=Math.min(3,Math.floor(V*4));if(mt!==sn||m===0&&h-Nt>k*3.5){let rn=mt!==sn,Tn=k*(rn&&m?5:7.5),Gi=[67,72,74,76][mt];sn=mt,Nt=h,ue(Gi,(.06+.04*V)*Ne,h,Tn,.1),rt&&(ue(Gi-12,(.04+.03*V)*Ne,h,Tn,.1,4.4),mt>=1&&ue(48,.04*Ne,h,Tn,.12,4.6),rn&&te(36,.3*Ne,h)),mt===3&&(ue(72,.042*Ne,h,Tn,.12),ue(67,.042*Ne,h,Tn,.12),ue(60,.036*Ne,h,Tn,.12),rt&&ue(79,.03*Ne,h,Tn,.12))}}else if(b.m===4){let V=b.e,Ne=xe===1&&wn&&g<4,mt=g<4,rn=(.3+.7*A)*P*(rt?.82+.78*V:.72+.62*V),Tn=[.42,0,0,V>.5?.22:.14,.28,0,.2,V>.7?.24:.1][m];J?(te(36,(m===0?.22:.06+.34*(V-.5))*rn,h),(V>.93||rt)&&te(36,(.04+.3*(V-.5))*rn,h+k/2)):Tn&&te(le,Tn*1.1*rn,h),m===0&&!J&&(Ne||V>.7||rt)&&te(le-12,.17*rn,h),bt(le+[0,12,7,12][m%4],(.03+.05*V)*rn,h),V>(rt?.5:.62)&&bt(le+12+[0,7,12,7][m%4],(.016+.03*V)*rn,h+k/2),V>.6&&(m%2&&$n((.01+.03*V)*rn,h),V>.85&&$n((.008+.02*V)*rn,h+k/2)),m===0&&(ue(le+12,(.026+.02*V)*rn,h,k*7.5,.2,4.5),rt&&ue(le+19,(.014+.014*V)*rn,h,k*7.5,.25,4.2),J?([60,64,67].forEach(Gi=>ue(Gi,(.045+.035*V)*rn,h,k*7.5,.1)),ue(76,(.03+.03*V)*rn,h,k*7.5,.1),rt&&ue(79,(.024+.02*V)*rn,h,k*7.5,.1)):ji(y,h,k*2,(.05+.042*V)*rn,mt||Ne,!mt||Ne||rt&&V>.5,mt?wa:kl))}else{let V=p(0,8*k,h-no),Ne=(.62+.38*A)*P*(.4+.6*V);vg(se,g,m,(rt?.078:.068)*Ne,h),m===0&&(ue(le+12,.021*Ne,h,k*7.6,.4,3.2),ue(le+24,.011*Ne,h,k*7.6,.5,3.2))}ze!==4&&(sn=-1),ge++}function c3(h,m,g){let y=k*2;if(h==="ring")ni.klang.slice(0,6).forEach((b,A)=>Fr(b,.034,g+.03+A*.09,3)),ni.klang.slice(0,6).forEach((b,A)=>ue(b,(.05-.004*A)*.7,g+.02+A*.06,y*4,.35,3.8)),te(41,.26,g+.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),o3(m,g);else if(h==="zuenden2")ln=1,jn(g),zn(g),je=0,ze=3,ge=0,xe=0,we=g+.03,$t=Math.max($t,.7),at=g+4*y,te(29,.28,g+.02);else if(h==="bruch"){let b=g+(rt?4:2)*y;if(ln=1,jn(g),zn(g),ze=5,Wn=0,ge=0,xe=0,wn=!0,we=b,$t=Math.max($t,rt?.85:.8),at=b+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),!rt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(A=>ue(A[0],A[1],g+.015,y*2.3,.045,A[2])),te(41,.3,g+.015),te(41,.15,g+y),bt(41,.07,g+y),te(48,.2,g+1.5*y),bt(48,.08,g+1.5*y),te(48,.25,g+1.75*y),bt(53,.09,g+1.75*y),Sa(.035,g+.9*y,1.05*y);else{gn=.66,vr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(P=>ue(P[0],P[1],g+.015,y*1.8,.045,P[2])),te(41,.34,g+.015),te(29,.22,g+.015),Vr(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(P){let B=g+P[1]*y;ue(P[0],P[3],B,P[2]*y*.95,.04,4.6),ue(P[0]-12,P[3]*.6,B,P[2]*y*.95,.05,4.6),te(P[0]===60?36:41,.2+.06*P[1],B),bt(P[0]-24,.07,B)}),ue(53,.04,g+2*y,y*.95,.05,5),ue(41,.04,g+2*y,y*.95,.05,5.5);let A=g+3*y;Qt(1,A),ue(72,.09,A,y*.98,.04,4.4),ue(60,.05,A,y*.98,.05,4.6),[36,48,55,64].forEach(P=>ue(P,.04,A,y*.98,.05,5));for(let P=0;P<4;P++)te(36,.14+.07*P,A+P*k/2),bt(36+(P%2?12:0),.06+.012*P,A+P*k/2);Sa(.04,A+.05,y*.9)}}else h==="werk"&&(jn(g),zn(g),Wn=m+1,ln=m?xg:1,ge=0,xe=0,wn=!1,we=g+2*y,at=0,no=g,gn=.12,vr(.45),Qt(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(b=>ue(b[0],b[1]*(rt?1.12:1),g+.012,y*2.6,.04,b[2])),te(41,.42,g+.012),te(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(b=>Mt(Ht(b[0])/ln,b[1],.015,4.5)),Vr(g,.06))}let er=Me?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:wa.concat(kl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][nn-1]:null;function mr(h,m,g){let y=er.pc[h],b=[];for(let A=m;A<=g;A++)y.indexOf((A%12+12)%12)>=0&&b.push(A);return b}function _g(h,m,g,y){let b=er.pc[h];return mr(h,m,g).filter(A=>A>=50||(A%12+12)%12===b[0]||(A%12+12)%12===b[2]).slice(0,y)}function Wr(h,m,g,y,b){if(an.length>80){let rn=d?d.currentTime:0;an=an.filter(Tn=>Tn.bis>rn)}if(!De||pe||!(m>0))return;m*=1.5;let A=Te(g),P=Ht(h),B=b||.25,G=Math.max(.4,y||2),J=d.createGain();J.gain.setValueAtTime(1e-4,A),J.gain.linearRampToValueAtTime(m,A+B),J.gain.setTargetAtTime(1e-4,A+G,.4);let se=d.createBiquadFilter();se.type="lowpass",se.frequency.value=Math.min(2800,P*5),se.Q.value=.3;let le=d.createBiquadFilter();le.type="peaking",le.frequency.value=780,le.Q.value=1.4,le.gain.value=7;let V=d.createBiquadFilter();V.type="peaking",V.frequency.value=1180,V.Q.value=1.8,V.gain.value=5,se.connect(le),le.connect(V),V.connect(J),(u?[-7,7]:[-10,0,10]).forEach(function(rn){let Tn=d.createOscillator(),Gi=d.createGain();Tn.type="sawtooth",Tn.frequency.value=P,Tn.detune.value=rn,Gi.gain.value=u?.5:.36,Tn.connect(Gi),Gi.connect(se),Tn.start(A),Tn.stop(A+G+1.8)});let Ne=d.createGain();J.connect(Ne),an.push({g:Ne,von:A,bis:A+G+1.8});let mt=d.createGain();mt.gain.value=.45,Ne.connect(mt),mt.connect(I),Ne.connect(X)}function tr(h,m){if(!De||pe||!(h>0))return;h*=1.5;let g=Te(m),y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.value=Ht(er?er.tr:29),b.gain.setValueAtTime(1e-4,g),b.gain.exponentialRampToValueAtTime(h,g+.006),b.gain.exponentialRampToValueAtTime(1e-4,g+.95);let A=d.createGain();A.gain.value=.3,y.connect(b),b.connect(I),b.connect(A),A.connect(X),y.start(g),y.stop(g+1);let P=d.createBufferSource(),B=d.createBiquadFilter(),G=d.createGain();P.buffer=Lr,B.type="lowpass",B.frequency.value=520,B.Q.value=.6,G.gain.setValueAtTime(h*.9,g),G.gain.exponentialRampToValueAtTime(1e-4,g+.28),P.connect(B),B.connect(G),G.connect(I),G.connect(A),P.start(g),Dr(b,g,g+1),Dr(G,g,g+.3)}function Ur(h,m,g,y){if(!De||pe||!(h>0))return;let b=Te(m),A=g||2.6,P=d.createBufferSource(),B=d.createBiquadFilter(),G=d.createBiquadFilter(),J=d.createGain();P.buffer=Ir,P.loop=!0,B.type="highpass",B.frequency.value=3e3,G.type="lowpass",G.frequency.value=8e3,J.gain.setValueAtTime(1e-4,b),y?(J.gain.exponentialRampToValueAtTime(h,b+y),J.gain.exponentialRampToValueAtTime(1e-4,b+y+.08)):(J.gain.exponentialRampToValueAtTime(h,b+.012),J.gain.exponentialRampToValueAtTime(1e-4,b+A)),P.connect(B),B.connect(G),G.connect(J),J.connect(I),J.connect(X),P.start(b),P.stop(b+(y?y+.2:A+.1)),Dr(J,b,b+(y||A))}function Ea(h,m,g,y){if(!De||pe||!(m>0))return;m*=2;let b=Te(g),A=Ht(h),P=d.createGain(),B=d.createBiquadFilter();P.gain.setValueAtTime(1e-4,b),P.gain.exponentialRampToValueAtTime(m,b+.006),P.gain.exponentialRampToValueAtTime(m*.25,b+.11),P.gain.exponentialRampToValueAtTime(1e-4,b+k*.9),B.type="lowpass",B.Q.value=2,B.frequency.value=Math.min(3e3,500+2400*(y||.3)),B.connect(P),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(se){let le=d.createOscillator(),V=d.createGain();le.type=se[0],le.frequency.value=A,le.detune.value=se[1],V.gain.value=se[2],le.connect(V),V.connect(B),le.start(b),le.stop(b+k+.1)});let G=d.createGain();G.gain.value=.5,P.connect(G),G.connect(I);let J=d.createGain();J.gain.value=.5,P.connect(J),J.connect(X),Dr(P,b,b+k)}function yg(h,m,g){let y=d.createBufferSource(),b=d.createBiquadFilter(),A=d.createGain();y.buffer=Ir,y.loop=!0,b.type="bandpass",b.frequency.value=1500,b.Q.value=.5,A.gain.setValueAtTime(1e-4,h),A.gain.exponentialRampToValueAtTime(g,m),A.gain.exponentialRampToValueAtTime(1e-4,m+.06),y.connect(b),b.connect(A),A.connect(I),A.connect(X),y.start(h),y.stop(m+.15)}function u3(h,m){let g=we;for(;g-k>m+.14;)g-=k;for(;g<m+.14;)g+=k;if(g<Vt+2*k&&(g=Vt+2*k),g>m+6*k)return;Vt=g;let y=Math.max(0,ge+Math.round((g-we)/k)),b=ze===3?(y>>3)%4:de>=0&&de<4?de:0,A=mr(b,55,86),P=A[Math.min(A.length-1,h)],B=ft[b],G=er.stil;yg(m,g,.028+.004*h),te(Vi(B),.1+.01*h,g),G!=="weite"&&tr(.08+.012*h,g),Wr(P,.05+.004*h,g,k*6,.03),Wr(P-12,.024,g,k*6,.05),ue(P,.03+.003*h,g,k*3,.05,3),G==="trailer"&&ue(Vi(B)+12,.05,g,k*2.5,.03,3.4),G==="puls"&&(Ea(P,.05,g,.6),Ea(P-12,.035,g+k,.4)),Vr(g,.012+.002*h)}function io(h,m,g,y,b,A){let P=er.stil;if(P==="trailer")bt(y+12+P0[m],b*jd[m],h),A&&bt(y+12+P0[m],b*.5,h+k/2);else if(P==="puls"){let B=mr(g,57,76),G=.25+Math.min(.45,b*8);Ea(B[[0,1,2,1,3,2,1,2][m]%B.length],b*(m%4===0?1.25:1),h,G),A&&Ea(B[[2,3,1,3,4,3,2,0][m]%B.length],b*.7,h+k/2,G)}else P==="weite"?(bt(y+[12,19,24,19][m%4],b*.9,h),A&&m%2===0&&bt(y+24,b*.4,h+k/2)):(bt(y+[0,12,7,12][m%4],b,h),A&&bt(y+12+[0,7,12,7][m%4],b*.55,h+k/2))}function Mg(h,m,g,y,b){let A=k*2;er.mel[h%8].forEach(function(P){let B=m+P[1]*A,G=P[2]*A*.95,J=P[0]+er.okt;ue(J,g,B,G,.06,er.hf),y&&ue(J-12,g*y,B,G,.06,4.2),b&&ue(J+12,g*b,B,G,.08,3),er.stil==="puls"&&b&&Ea(P[0],g*.5,B,.5)})}function h3(h,m,g,y,b,A){let P=.8+.03*je,B=Vi(b);if(m===0?te(B,(.12+.08*A)*P,h):m===4&&je>=2&&te(B,(.05+.05*A)*P,h),je>=4&&m===0&&tr(.08*P,h),je>=6&&m===4&&tr(.05*P,h),io(h,m,y,b,(.012+.0035*je+.014*A)*P,je>=5),je>=6&&m%2&&$n(.008+.002*je,h),m===0){let G=mr(y,55,86),J=Math.min(je,u?3:6);for(let se=Math.max(0,je-J);se<je;se++)Wr(G[Math.min(G.length-1,se)],.012+.0015*je,h,k*7.6,.2);ue(b+12,.018*P,h,k*7.5,.25,3.4),Mg(g,h,(.042+.022*A)*P,je>=7?.4:0,0)}}function f3(h,m,g){let y=er.dom,b=ft[y],A=Vi(b),P=1+.7*g,B=er.stil;if((m%2===0||g>.35)&&te(A,((m===0?.16:m%2?.05:.09)+.14*g)*P,h),g>.62&&te(A,(.03+.3*(g-.62))*P,h+k/2),g>.86&&(te(A,(.03+.3*(g-.62))*P,h+k/4),te(A,(.03+.3*(g-.62))*P,h+3*k/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&tr((.1+.14*g)*P,h),bt(b+(m%2?12:0),(.03+.05*g)*P,h),g>.3&&bt(b+12+[0,7,12,7][m%4],(.014+.035*g)*P,h+k/2),B==="puls"){let J=mr(y,57,76);Ea(J[m%J.length],(.02+.04*g)*P,h,.3+.6*g),g>.4&&Ea(J[(m+2)%J.length],(.015+.03*g)*P,h+k/2,.3+.6*g)}g>.25&&($n((.008+.03*g)*P,h),g>.55&&$n((.006+.022*g)*P,h+k/2));let G=Math.min(3,Math.floor(g*4));if(G!==sn||m===0&&h-Nt>k*3.5){let J=G!==sn,se=k*(J&&m?5:7.5),le=er.steig[G];sn=G,Nt=h,ue(le,(.055+.04*g)*P,h,se,.08,3.6),ue(le-12,(.035+.03*g)*P,h,se,.08,4),J&&(te(A,.22*P,h),tr(.16*P,h))}m===0&&(mr(y,55,84).slice(0,u?3:6).forEach((J,se)=>Wr(J,(.014+.03*g)*(1-.06*se),h,k*7.8,.15)),ue(b,(.03+.03*g)*P,h,k*7.6,.1,4.2),g>.5&&Ur(.008+.045*(g-.5),h,0,k*7.9))}function d3(h,m,g,y,b,A){let P=ft[y],B=Vi(P),G=er.stil,J=(.6+.4*$t)*(1.05+.6*b)*(A?1.2:1),se=G==="puls"?[1,0,.75,0,1,0,.75,0]:G==="trailer"?[1,0,0,.6,0,0,.8,0]:G==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];se[m]&&tr(.16*se[m]*J,h),G==="trailer"&&b>.7&&m===7&&(tr(.07*J,h),tr(.1*J,h+k/2));let le=[.32,0,0,.12,.22,0,.16,.1][m];G==="puls"?m%4===2&&te(B,.12*J,h):le&&te(B,le*J,h),m===0&&B-12>=28&&te(B-12,(A?.2:.12)*J,h),io(h,m,y,P,(.03+.03*b)*J,!0),(G==="puls"||b>.6)&&m%2&&$n((.01+.02*b)*J,h),m===0&&(mr(y,55,84).slice(0,u?3:6).forEach((V,Ne)=>Wr(V,(.018+.022*b)*J*(1-.06*Ne),h,k*7.8,.12)),ue(P,(.035+.02*b)*J,h,k*7.6,.1,4.4),ue(P+7,(.02+.012*b)*J,h,k*7.6,.12,4),G==="trailer"&&g%2===0&&ue(B,.05*J,h,k*3,.03,3.2),Mg(g,h,(.055+.035*b)*J,.55,b>.55||A?.3:0),g%4===0&&Ur((A&&g===0?.045:.02)*J,h,2.4)),m===6&&g%4===3&&Ur(.012+.02*b,h,0,k*1.9)}function p3(h,m,g,y,b){let A=p(0,8*k,h-no),P=(.62+.38*$t)*(1-.7*pn)*(.4+.6*A),B=rp[g%4][m];if(B>=0){let G=mr(y,74,92);Mt(Ht(G[B%G.length])/ln,.055*P,Math.max(0,h-d.currentTime),2.6,an)}m===0&&(ue(b+12,.018*P,h,k*7.6,.4,3.2),mr(y,60,72).slice(0,3).forEach(G=>Wr(G,.011*P,h,k*7.6,.5))),er.stil==="puls"&&m%2===0&&Ea(mr(y,57,70)[(m>>1)%3],.012*P,h,.2)}function m3(){let h=En;if(h<Y.werk1[0]-.01?Wn=0:h>Y.werk2[1]+.012?Wn=2:h>Y.werk1[1]+.012?Wn=h<Y.werk2[0]-.01?1:Math.max(1,Wn):Wn=Math.min(1,Wn),ze<4)return{m:ze,e:0,bau:-1};if(ze===4)return{m:3,e:Fn,bau:Fn};if(Wn===0){let m=x((h-Ge)/(tp-Ge),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(Wn===1&&h>Y.werk1[2]){let m=x((h-Y.werk1[2])/(np-Y.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let ap=-1;function g3(h){let m=m3();ge%8===0&&m.m===6&&ap===5&&(ge=0,xe=0,tr(.2,h),te(Vi(ft[0]),.2,h),Ur(.03,h,2.4)),ap=m.m;let g=ge%8,y=(ge>>3)%8,b=y%4,A=$t;g===0&&y===0&&xe++,ln!==1&&g===0&&(ln=1,de=-1);let P=ze===0||ze===2?0:m.bau>=0?er.dom:b,B=ft[P];if(g===0){let G=ze<3?.4:ze===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(G-gn)>.03&&(gn=G,vr(m.m===5?.5:1.1))}if(g===0&&P!==de&&Qt(P,h),ze===0)g===0&&te(Vi(ft[0]),.04,h);else if(ze===1)g===0&&(te(Vi(B),.06+.08*A,h),ue(B+12,.02+.014*dn,h,k*7,.3,3.2),Wr(B+24,.008+.01*dn,h,k*7.6,.5)),A>.12&&g%2===0&&bt(B+12,.015+.025*A,h);else if(ze===2){let G=p(Y.ring[0],Y.zuend,En),J=ft[er.dom];g%2===0&&te(Vi(g%4?J:B),.06+.18*G,h),bt(B+(g%2?12:0),.025+.045*G,h),g===0&&(ue(B+19,.035+.03*G,h,k*7,.2,3.2),Wr(B+24,.012+.015*G,h,k*7.6,.4))}else ze===3?h3(h,g,y,P,B,A):m.bau>=0?f3(h,g,m.bau):m.m===4||m.m===6?d3(h,g,y,P,m.e,xe===1&&wn&&y<4):p3(h,g,y,P,B);m.bau<0&&(sn=-1),ge++}function v3(h,m,g){let y=k*2,b=er.stil,A=ft[0],P=Vi(A),B=P-12>=28?P-12:P;if(h==="ring")mr(0,A+12,A+36).slice(0,6).forEach((G,J)=>{ue(G,.032-.003*J,g+.02+J*.07,y*3.5,.3,3.4),Wr(G+12,.022,g+.05+J*.09,y*3.5,.4)}),te(P,.24,g+.02),Vr(g+.02,.02);else if(h==="muendung")je=Math.max(je,Math.min(8,m+1)),u3(Math.min(7,m),g);else if(h==="zuenden2")ln=1,jn(g),zn(g),je=0,ze=3,ge=0,xe=0,we=g+.03,$t=Math.max($t,.7),at=g+4*y,te(B,.28,g+.02),tr(.16,g+.02);else if(h==="bruch"){let G=b==="puls"?1:b==="trailer"?2:4,J=g+G*y,se=g+.015;if(ln=1,jn(g),zn(g),ze=5,Wn=0,ge=0,xe=0,wn=!0,we=J,$t=Math.max($t,.85),at=J+8*y,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),gn=.6,vr(.25),_g(0,B,A+40,u?7:10).forEach((le,V)=>ue(le,V<2?.042:.03,se,y*Math.max(1.6,G*.95),.04,le<50?5:4)),mr(0,A+12,A+40).slice(0,u?4:7).forEach(le=>Wr(le,.03,se,y*Math.max(1.5,G*.95),.04)),tr(.5,se),te(P,.36,se),B!==P&&te(B,.24,se),Ur(.07,se,3.4),Vr(g,.05),b==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(V){let Ne=g+V[1]*y;ue(V[0],V[3],Ne,V[2]*y*.95,.04,4.6),ue(V[0]-12,V[3]*.6,Ne,V[2]*y*.95,.05,4.6),te(V[0]===60?36:41,.2+.06*V[1],Ne),tr(.12+.04*V[1],Ne)});let le=g+3*y;Qt(1,le),ue(72,.09,le,y*.98,.04,4.4),ue(60,.05,le,y*.98,.05,4.6),[36,48,55,64].forEach(V=>ue(V,.04,le,y*.98,.05,5)),mr(1,55,79).forEach(V=>Wr(V,.022,le,y*.98,.06));for(let V=0;V<4;V++)te(36,.14+.07*V,le+V*k/2),bt(36+(V%2?12:0),.06+.012*V,le+V*k/2);Ur(.05,le+.02,0,y*.95)}else if(b==="trailer"){[P,P+7,P+12].forEach(le=>ue(le,.06,se,y*1.9,.05,3));for(let le=0;le<4;le++)tr(.1+.05*le,g+y+le*k/2),te(P,.1+.05*le,g+y+le*k/2);Ur(.05,g+y,0,y*.97)}else if(b==="puls")mr(0,57,76).slice(0,2).forEach((le,V)=>Ea(le,.05,g+y/2+V*k/2,.7)),tr(.14,g+y/2),Ur(.035,g+.1,0,y*.85);else{for(let le=0;le<18;le++)te(P,.05+.016*le,g+y+le*k/3);ue(A+12,.05,g+y,y*3,.3,4),ue(A+19,.04,g+y,y*3,.3,4),Ur(.06,g+y,0,y*2.97)}}else if(h==="werk"){jn(g),zn(g),Wn=m+1,ln=1,ge=0,xe=0,wn=!1,we=g+2*y,at=0,no=g,gn=.12,vr(.45),sn=-1,ap=5,Qt(0,g);let G=g+.012;_g(0,A,A+40,u?7:10).forEach(J=>ue(J,.03,G,y*2.6,.04,J<50?5:3.8)),mr(0,A+12,A+36).slice(0,u?3:5).forEach(J=>Wr(J,.022,G,y*2.2,.04)),tr(.42,G),te(P,.36,G),B!==P&&te(B,.2,G),Ur(.05,G,3),mr(0,76,92).slice(0,4).forEach((J,se)=>Mt(Ht(J)/ln,[.08,.066,.056,.045][se],.015,4.5)),Vr(g,.06)}}let gr=1,jc=0,Cs=null,op=0,I0=null,D0=null,lp=0,cp=0,bg=0,qr=0,ro=0,Vo=-1,Go=0,x3=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Sg=.585,_3=2,wg=.5,F0=.65;function up(h,m,g){let y=x3[h],b=[];for(let A=m;A<=g;A++)y.indexOf(A%12)>=0&&b.push(A);return b}function y3(){let h=d.createBufferSource(),m=d.createBiquadFilter(),g=d.createBiquadFilter(),y=d.createGain();Cs=d.createGain(),Cs.gain.value=0,h.buffer=Ir,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,h.connect(m),m.connect(g),g.connect(Cs);let b=d.createBiquadFilter(),A=d.createGain();b.type="bandpass",b.frequency.value=520,b.Q.value=.5,A.gain.value=.22,h.connect(b),b.connect(A),A.connect(Cs),y.gain.value=.3,Cs.connect(I),Cs.connect(y),y.connect(X),h.start();let P=B=>{let G=d.createGain(),J=d.createBiquadFilter(),se=d.createGain();return G.gain.value=0,J.type="lowpass",J.frequency.value=420,J.Q.value=.4,J.connect(G),B.forEach((le,V)=>(u?[0]:[-6,6]).forEach(Ne=>{let mt=d.createOscillator(),rn=d.createGain();mt.type="sawtooth",mt.frequency.value=le,mt.detune.value=Ne,rn.gain.value=[.5,.42,.3][V]*(u?1.6:1),mt.connect(rn),rn.connect(J),mt.start()})),se.gain.value=.5,G.connect(se),se.connect(I),G.connect(X),G.tp=J,G};I0=P([73.42,110,146.83]),D0=P([65.41,98,130.81])}function M3(h,m,g){g>.03&&(g>.25||performance.now()-dd<260)?jc=0:jc+=h;let y=jc<.45||m<at?1:0;gr+=(y-gr)*(1-Math.exp(-h*(y>gr?14:2.6))),!y&&gr<.02&&(gr=0);{let B=gr<.5?1:0;B!==_a&&(_a=B,!Ue&&De&&I.gain.setTargetAtTime(Si(),m,B?.9:.22))}let b=En;b<Y.werk1[0]-.01?Wn=0:b>Y.werk2[1]+.012?Wn=2:b>Y.werk1[1]+.012?Wn=b<Y.werk2[0]-.01?1:Math.max(1,Wn):Wn=Math.min(1,Wn);let A=0;if(qr=0,ro=0,ze===3?A=je>=6?.1*(je-5):0:ze===4?A=.3+.7*Fn:ze===5&&(Wn===0?(ro=x((b-Sg)/(tp-Sg),0,1),ro>0&&(qr=1)):Wn===1?b<=Y.werk1[2]?qr=2:(qr=1,ro=x((b-Y.werk1[2])/(np-Y.werk1[2]),0,1)):qr=2,qr===1&&(A=.8*ro)),bg=A,!Cs&&Ir&&y3(),Cs){let B=Math.pow(A,1.4)*gr;Math.abs(B-op)>.006&&(op=B,Cs.gain.setTargetAtTime(_3*B*(M>=3?.35:1),m,.1));let G=M>=3?0:1,J=ze===4?Math.pow(x((Fn-.15)/.85,0,1),1.2)*gr*G:0,se=qr===1?Math.pow(ro,1.3)*gr*G:0;Math.abs(J-lp)>.006&&(lp=J,I0.gain.setTargetAtTime(wg*J,m,.09),I0.tp.frequency.setTargetAtTime(420+830*J,m,.09)),Math.abs(se-cp)>.006&&(cp=se,D0.gain.setTargetAtTime(wg*.85*se,m,.09),D0.tp.frequency.setTargetAtTime(420+700*se,m,.09))}let P=qr===2?.5:.4+.6*gr;Math.abs(P-gn)>.04&&(gn=P,vr(.8))}function b3(h,m,g){let y=k/2;we<g-.5&&Ho(g);let b=we+Math.round((g+m-we)/y)*y;for(;b<g+.004;)b+=y;b<Vt+k&&(b=Vt+k),Vt=b,je=Math.max(je,Math.min(8,h+1));let A=Math.max(0,ge+Math.round((b-we)/k)),P=ze===3?(A>>3)%4:de>=0&&de<4?de:0,B=up(P,55,86),G=B[Math.min(B.length-1,h)],J=ft[P];return b-g>.07&&yg(g,b,.02+.003*h),te(Vi(J),.1+.01*h,b),tr(.08+.012*h,b),Wr(G,.05+.004*h,b,k*6,.03),Wr(G-12,.024,b,k*6,.05),ue(G,.03+.003*h,b,k*3,.05,3),Vr(b,.012+.002*h),b-g}function S3(h){let m=ge%8,g=(ge>>3)%4;m===0&&g===0&&xe++;let y=h<at?1:gr;if(pr!=="aus"&&ze===5&&(y<=.08||gg(h,m,g,y))){ge++;return}if(ze===5&&qr){w3(h,m,y),ge++;return}Vo=-1,Go=0;let b=Fn,A=ze===0||ze===2||ze===4&&b>.2,P=A?0:g,B=ft[P],G=$t,J=1-.7*pn;if(y<.03){ze!==4&&(sn=-1),ge++;return}if(m===0&&P!==de&&Qt(P,h),ze===0)m===0&&te(38,.04*y,h);else if(ze===1)m===0&&(te(B,(.07+.1*G)*y,h),ue(B+12,(.023+.016*dn)*y,h,k*7,.3)),G>.12&&bt(B+(m%2?12:0),(.02+.035*G)*y,h);else if(ze===2){let se=p(Y.ring[0],Y.zuend,En);m%2===0&&te(m%4?45:38,(.06+.2*se)*y,h),bt(38+(m%2?12:0),(.03+.05*se)*y,h),m===0&&ue(57,(.04+.03*se)*y,h,k*7,.2)}else if(ze===3)m===0?te(B,(.16+.1*G)*y,h):m===4?te(B,(.07+.06*G)*y,h):(je>=6&&m===6||je>=7&&m===3||je>=8&&(m===2||m===7))&&te(B,(.045+.012*(je-5)+.04*G)*y,h),bt(B+(m%2?12:0),(.03+.04*G)*y,h),m===0&&je>=3&&ue(B+12,(.01+.002*je)*y,h,k*7.5,.3),m===0&&je>=[1,3,5,7][g]&&ji(g,h,k*2,(.05+.03*G+.004*je)*y,je>=7);else if(ze===4){let se=(.9+.7*b)*y;m===0||m===4||b>.15&&(m===3||m===6)?te(B,((m===0?.2:.12)+.14*b)*se,h):b>.3&&te(38,F0*(.05+.3*(b-.3))*se,h),b>.55&&te(38,F0*(.04+.4*(b-.55))*se,h+k/2),bt(B+(m%2?12:0),(.045+.05*b)*se,h),b>.45&&bt(B+12+(m%2?0:7),(.012+.03*b)*se,h+k/2),M>=3&&(Tg(b>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(b,1.2))*y,h),M===5&&b>.45&&Ta(50,(.03+.3*(b-.45))*y,h+k/2)),b>.3&&($n((.008+.02*b)*y,h),$n((.005+.015*b)*y,h+k/2));let le=Math.min(3,Math.floor(b*4));if(le!==sn||m===0&&h-Nt>k*3.5){let V=le!==sn;sn=le,Nt=h,ue([69,72,74,76][le],(.06+.04*b)*se,h,k*(V&&m?5:7.5),.1),ue([57,60,62,64][le],(.03+.025*b)*se,h,k*(V&&m?5:7.5),.1,4),le===3&&(ue(64,.05*se,h,k*7.5,.12),ue(57,.05*se,h,k*7.5,.12))}}else if(M>=3)R3(h,m,g,y);else{let se=(.25+.75*G)*J*y,le=[.4,0,0,.16,.28,0,.2,0][m],V=xe===1&&wn;le&&(pn<.6||m===0)&&te(B,le*se,h),V&&m===0&&te(B-12,.19*se,h),pn<.6&&bt(B+(m%2?12:0),(.03+.05*G)*J*y,h),m===0&&(xe%2===1&&pn<.5?ji(g,h,k*2,(.05+.05*G)*J*y,!0,V):ue(B+24,(.035+.02*G)*J*y,h,k*7.5,.25)),xe%2===0&&(m===2||m===5)&&pn<.6&&Mt(Ke[4+ge*3%6],.03*se,Math.max(0,h-d.currentTime),2)}ze!==4&&(sn=-1),ge++}function w3(h,m,g){let y=ge>>3,b=$t;if(qr===1){if(Go=0,g<.03)return;let le=ro;g*=.85+.75*le,Vo<0&&(zn(h),Qt(3,h)),m%4===0?te(36,((m===0?.15:.09)+.13*le)*g,h):(m%2===0?le>.15:le>.4)&&te(36,F0*(.035+.15*le)*g,h),le>.55&&te(36,F0*(.035+.4*(le-.55))*g,h+k/2),bt(36+(m%2?12:0),(.035+.05*le)*g,h),le>.35&&bt(48+(m%2?0:7),(.012+.03*le)*g,h+k/2),M>=3&&(Tg(le>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(le,1.2))*g,h),M===5&&le>.45&&Ta(50,(.03+.25*(le-.45))*g,h+k/2));let V=Wn?[67,69,70,72]:[62,64,65,67],Ne=Math.min(3,Math.floor(le*4));if(Ne!==Vo||m===0&&h-Nt>k*3.5){let mt=Ne!==Vo,rn=k*(mt&&m?5:7.5);Vo=Ne,Nt=h,ue(V[Ne],(.05+.035*le)*g,h,rn,.1),ue(V[Ne]-12,(.03+.02*le)*g,h,rn,.1,4),ue(48,(.03+.02*le)*g,h,rn,.15,4)}return}Vo=-1,m===0&&(gr<.5&&h>=at?Go++:Go=0);let A=Math.max(g,1-p(8,16,Go)),P=p(0,8*k,h-no),B=1.35*(.7+.3*b)*(1-.6*pn)*(.45+.55*P)*A;if(B<.02)return;let G=[2,3,0,1][y%4],J=ft[G],se=(y>>2)%4;if(m===0&&(G!==de&&Qt(G,h),ue(J+12,.02*B,h,k*7.6,.4,3.2),ue(J+19,.011*B,h,k*7.6,.5,3),y%2===0&&te(Vi(J),.045*B,h)),se%2===0){let le=rp[(y+se)%4][m];if(le>=0){let V=up(G,74,92);Mt(Ht(V[le%V.length])/ln,.05*B,Math.max(0,h-d.currentTime),2.6,an)}}else m===0&&(se===1?wa:kl)[y%4].forEach(le=>Mt(Ht(le[0]+12)/ln,.055*B,Math.max(0,h+le[1]*k*2-d.currentTime),3,an))}function E3(h,m,g){if((h==="bruch"||h==="werk")&&(Cs&&([Cs,I0,D0].forEach(P=>{P.gain.cancelScheduledValues(g),P.gain.setTargetAtTime(0,g,.025)}),op=lp=cp=0),Vo=-1,jc=0),h==="muendung")return je=Math.max(je,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let P=k*2,B=g+2*P,G=g+.015,J=M===4;if(jn(g),zn(g),ze=5,ge=0,xe=0,wn=!0,we=B,$t=Math.max($t,.8),at=B+8*P,sn=-1,ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(J?2:0,g),(J?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((se,le)=>ue(se,.052-.003*le,G,P*1.3,.03,3.6)),te(J?41:38,.34,G),tr(.4,G),Ur(.05,G,3),M===3)[62,64,65,67,69,70,72,74].forEach((se,le)=>bt(se,.045+.006*le,g+P+le*k/4)),te(45,.2,g+1.5*P),te(45,.25,g+1.75*P);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(se=>{ue(se[0],.06,g+se[1]*P,k*.9,.03,3.4),Ta(48,.12+.05*se[1],g+se[1]*P)});else for(let se=0;se<8;se++)Ta(se<4?43:50,.07+.025*se,g+P+se*k/4);return Sa(.03,g+.9*P,1.05*P),!0}if(h!=="werk")return!1;let y=k*2,b=g+.012,A=m?.95:.87;return jn(g),zn(g),Wn=m+1,qr=2,ge=0,xe=0,wn=!1,we=g+2*y,$t=Math.max($t,.6),at=g+6*y,no=g,Go=0,Qt(2,g),gn=.5,vr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(P=>ue(P[0],P[1]*A,b,y*(M>=3?1.5:2.6),.04,P[2])),te(41,.4*A,b),M<3&&te(29,.22*A,b),tr(.4*A,b),M>=3&&Ur(.04*A,b,2.6),[77,81,84,89].forEach((P,B)=>Mt(Ht(P)/ln,[.085,.07,.06,.045][B]*A,.015,4.5)),Vr(g,.055),!0}function Ta(h,m,g){if(!De||pe||!(m>0))return;m*=1.4;let y=Te(g),b=Ht(h),A=d.createOscillator(),P=d.createGain();A.type="sine",A.frequency.value=b,P.gain.setValueAtTime(1e-4,y),P.gain.exponentialRampToValueAtTime(m,y+.004),P.gain.exponentialRampToValueAtTime(1e-4,y+.42);let B=d.createGain();B.gain.value=.35,A.connect(P),P.connect(I),P.connect(B),B.connect(X),A.start(y),A.stop(y+.45);let G=d.createBufferSource(),J=d.createBiquadFilter(),se=d.createGain();G.buffer=Lr,J.type="bandpass",J.frequency.value=Math.min(1400,b*4),J.Q.value=.8,se.gain.setValueAtTime(m*.8,y),se.gain.exponentialRampToValueAtTime(1e-4,y+.12),G.connect(J),J.connect(se),se.connect(I),se.connect(B),G.start(y),Dr(P,y,y+.45),Dr(se,y,y+.15)}function Ol(h,m,g){if(!De||pe||!(m>0))return;m*=3;let y=Te(g),b=Ht(h),A=d.createGain(),P=d.createBiquadFilter(),B=d.createBiquadFilter();A.gain.setValueAtTime(1e-4,y),A.gain.exponentialRampToValueAtTime(m,y+.006),A.gain.exponentialRampToValueAtTime(1e-4,y+.19),P.type="lowpass",P.frequency.value=Math.min(3e3,b*9),P.Q.value=.7,B.type="highpass",B.frequency.value=140,P.connect(B),B.connect(A),[[b,.55,-4],[b,.4,5],[b*2,.25,0]].forEach(function(se){let le=d.createOscillator(),V=d.createGain();le.type="sawtooth",le.frequency.value=se[0],le.detune.value=se[2],V.gain.value=se[1],le.connect(V),V.connect(P),le.start(y),le.stop(y+.22)});let G=d.createGain();G.gain.value=.6,A.connect(G),G.connect(I);let J=d.createGain();J.gain.value=.5,A.connect(J),J.connect(X),Dr(A,y,y+.22)}function Eg(h,m,g){h.forEach((y,b)=>ue(y,m*(1-.08*b),g,k*.9,.02,3.4))}function Tg(h,m,g){m>.002&&h.forEach(y=>{Ol(y,m,g),Ol(y,m*.85,g+k/2)})}let T3=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],A3={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function R3(h,m,g,y){let b=$t,A=1.25*(1-.7*pn),P=1.4*(.4+.6*b)*A*y,B=xe===1&&wn,G=B?1.2:1;if(P<.02)return;let J=M===4?[2,3,0,1][g]:g,se=ft[J],le=Vi(se),V=up(J,se+12,se+26);if(m===0&&J!==de&&Qt(J,h),M===3){let Ne=[se+12,se+12,se+24,se+12,se+19,se+12,se+24,se+19];pn<.7&&(Ol(Ne[2*m%8],(.03+.03*b)*A*y*(m%4===0?1.3:1),h),Ol(Ne[(2*m+1)%8],(.022+.024*b)*A*y,h+k/2)),(m===0||m===3||m===6)&&Ta(m===0?le+7:le+12,(m===0?.2:.13)*P*G,h),m===0?te(le,.28*P*G,h):m===4&&te(le,.12*P,h),xe%2===1&&pn<.5?m===0&&ji(g,h,k*2,(.05+.045*b)*A*y*G,!0):((m===0||m===3)&&pn<.6&&Eg(V.slice(0,3),(.04+.03*b)*P,h),m===0&&ue(se+24,(.03+.02*b)*A*y,h,k*7.5,.25)),g===3&&m===4&&pn<.6&&Ur(.012+.02*b,h,0,k*3.9)}else if(M===4){if(pn<.7&&(bt(se+12+(m%2?12:0),(.028+.03*b)*A*y,h),Ol(se+24+(m%2?7:0),(.014+.022*b)*A*y,h+k/2)),m===0?te(le,.26*P*G,h):m===4?te(le,.14*P,h):(m===2||m===6)&&Ta(43,.07*P,h),g%2===1&&m>=6&&pn<.6&&(Ta(m===6?43:47,.12*P,h),Ta(m===6?45:50,.14*P,h+k/2)),m===0&&g===0&&Ur((B?.035:.02)*P,h,2.4),m===0){let Ne=xe%2?wa:kl,mt=(.05+.04*b)*A*y*G;Ne[g].forEach(rn=>{let Tn=h+rn[1]*k*2,Gi=rn[2]*k*2*.95;ue(rn[0],mt,Tn,Gi,.05,3.4),ue(rn[0]+12,mt*.3,Tn,Gi,.07,2.6),xe%2&&Mt(Ht(rn[0]+12)/ln,mt*.4,Math.max(0,Tn-d.currentTime),2,an)}),ue(se+19,(.016+.01*b)*A*y,h,k*7.5,.3,3)}}else{let Ne=T3[g];[Ne[2*m],Ne[2*m+1]].forEach((mt,rn)=>{let Tn=A3[mt];Tn&&(pn<.6||mt==="X")&&Ta(Tn[0],Tn[1]*P*G,h+rn*k/2)}),m===0&&te(le,.2*P*G,h),pn<.7&&(bt(se+12+(m%2?7:0),(.03+.03*b)*A*y,h),Ol(se+24,(.014+.02*b)*A*y,h+k/2)),xe%2===1&&pn<.5?m===0&&ji(g,h,k*2,(.05+.04*b)*A*y*G,!0):pn<.6&&g%2===0&&m<2&&Eg([se+(m?31:24),se+(m?24:19)],(.05+.03*b)*P,h),m===0&&g===0&&xe%2===1&&Ur(.025*P,h,2.4)}}function C3(h,m,g){if(h==="station-wirbel"){C0=+m||0;return}if(h==="station-akzent"){c==="s"&&qx(m,g);return}if(h==="station"){c==="s"&&(Xx(m,g),E&&m!=="aus"&&(qr=0));return}if(Me){v3(h,m,g);return}if(vt){c3(h,m,g);return}if(Fe){a3(h,m,g);return}if(ke){i3(h,m,g);return}if(c==="t"){Qx(h,m,g);return}if(c==="u"){e3(h,m,g);return}if(!(E&&E3(h,m,g))){if(h==="ring"?(ue(45,.05,0,3.2,.3),ue(52,.04,0,3.2,.3),te(45,.22)):h==="muendung"&&(je=Math.max(je,Math.min(8,m+1))),h==="werk"&&c==="r"&&(te(38,.45),te(26,.25),m===0?(Qt(3),[48,55,64].forEach(y=>ue(y,.06,0,3,.1))):(Qt(0),[50,57,62].forEach(y=>ue(y,.06,0,3,.1))),dt=de,Pe=1,Rs=g),c==="r"){if(h==="zuenden2")je=0,Qt(0),te(38,.45),te(26,.28),ji(0,g+.06,.3,.085,!0),Rs=g;else if(h==="muendung"){let y=m%4;Qt(y),te(ft[y],m>=4?.3:.16),ji(y,g+.03,.27,m>=4?.08:.06,m>=4),Rs=g,Pe=0}else if(h==="bruch"){ze=5,Pe=0,dt=0,Se=0;let y=.7,b=4*y,A=g+.3;ba=A+4*b+2.5;for(let B=0;B<4;B++){let G=A+B*b;Qt(B,G),ji(B,G,y,.1,!0),te(ft[B],.42,G),te(ft[B],.2,G+2*y),te(ft[B],.14,G+3.5*y);for(let J=0;J<8;J++)bt(ft[B]+(J%2?12:0),.05,G+J*y/2)}let P=A+4*b;Qt(0,P),ue(74,.11,P,3.2),ue(62,.08,P,3.2),te(38,.5,P),te(26,.3,P),Mt(Ht(86),.06,P-d.currentTime,4)}}else if(h==="zuenden2")jn(g),je=0,ze=3,ge=0,we=g+.03,te(26,.28),ji(0,g+.04,k*2,.08,!0);else if(h==="muendung"){let y=Math.max(g,we);for(;y-k>g+.01;)y-=k;y-Vt>k*.9&&(Vt=y,te(ft[de],.14,y),bt(ft[de]+12,.07,y))}else if(h==="bruch"){let y=k*2,b=g+2*y;jn(g),ze=5,ge=0,xe=0,wn=!0,we=b,$t=Math.max($t,.8),at=b+8*y,sn=-1,zn(g),ci=0,Ue||I.gain.setTargetAtTime(Si(),g,.015),Qt(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(A=>ue(A[0],A[1],g+.015,y*2.3,.045,A[2])),te(38,.3,g+.015),te(38,.15,g+y),bt(38,.07,g+y),te(45,.2,g+1.5*y),bt(45,.08,g+1.5*y),te(45,.25,g+1.75*y),bt(50,.09,g+1.75*y),Sa(.035,g+.9*y,1.05*y)}else if(h==="werk"){let y=k*2,b=ft[de]||38,A=0;for(let P=we-k;P>g+.012;P-=k)A++;jn(g),zn(g);for(let P=1;P<=A;P++)(ge-P)%32===0&&xe--;ge=Math.max(0,ge-A),we=g+.012,Ys=we,wn=!1,$t=Math.max($t,.6),at=g+4*y,[[b,.05,5.5],[b+12,.06,5],[b+19,.05,5],[b+24,.06,4],[b+31,.045,3.4],[b+36,.05,3.2]].forEach(P=>ue(P[0],P[1],g+.012,y*2.1,.04,P[2])),te(b,.4,g+.012),te(b-12,.2,g+.012),[[b+36,.085],[b+43,.07],[b+48,.055]].forEach((P,B)=>Mt(Ht(P[0]),P[1],.015+B*.012,4.2));{let P=d.createBufferSource(),B=d.createBiquadFilter(),G=d.createGain();P.buffer=Xt(1.3,1.8),B.type="highpass",B.frequency.value=2600,B.Q.value=.5,G.gain.setValueAtTime(1e-4,g),G.gain.exponentialRampToValueAtTime(.055,g+.03),G.gain.exponentialRampToValueAtTime(1e-4,g+1.2),P.connect(B),B.connect(G),G.connect(I),G.connect(X),P.start(g)}}}}function vr(h){if(!d)return;let m=d.currentTime,g=M>=3?1-.5*x($e/.5,0,1):1,y=[.17*g,.13*g,.1*$e,.085*$e,.07*$e];K.forEach((b,A)=>{b.g.gain.setTargetAtTime(y[A]*gn*Qd,m,h||1.4)}),W.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow($e,1.4),m,1)}function Ag(){if(pe||!d&&!wi())return!1;if(d.state==="suspended"&&d.resume(),!De){De=!0,I.gain.setTargetAtTime(Si(),d.currentTime,.9),vr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Or&&!to&&(to=setInterval(function(){De&&!pe&&!Ue&&!document.hidden&&d.state==="running"&&_i>=0&&Ho(d.currentTime)},90)),!0}return{start:Ag,laeuft:()=>De&&!pe,aus:()=>pe,voraus:()=>d&&Or?+(we-d.currentTime).toFixed(3):null,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(d&&I.gain.setTargetAtTime(0,d.currentTime,.15),De=!1):Ag(),!pe},takt(h,m,g,y,b){if(!De||pe)return;let A=d.currentTime;Math.abs((b||0)-Qe)>.02&&(Qe=b||0,Ue||I.gain.setTargetAtTime(Si(),A,2.2));let P=(Fe?.55:vt||Me?.62:1)*(y?(.35+.65*p(Ge+.005,.62,m))*(1-.72*p(.84,.97,m))*((ke||vt||Me)&&Wn?.5:1):ke&&m>=Y.ring[0]?.2+.12*p(Y.linie,Ge,m):0);Math.abs(P-$e)>.02&&($e=P,vr());let B=Math.min(1,Math.abs(g)*9);me.gain.setTargetAtTime(B*.16,A,.12),fe.frequency.setTargetAtTime(350+B*1500,A,.2),Qi&&Vx(h,m,g,y,A,B);{let G=m>=Y.eng[0]&&m<Y.zuend?Math.floor((m-Y.eng[0])/(Y.zuend-Y.eng[0])*6):-1;G>xi&&G>=0&&g>0&&(Mt(mn[G],.03+.006*G,0,1.3),Qi&&te(G%2?fn+7:fn,.1+.035*G)),xi=G}if(it+=h,!Qi&&it>13&&(it=0,de=(de+1)%Cn.length,K.forEach((G,J)=>G.os.forEach(se=>se.frequency.setTargetAtTime(Cn[de][J],A,1.3)))),on-=h*(1+B*2)*(E?.35+.65*gr:1),on<=0){on=((y?.7:1.8)+Math.random()*(y?1.9:3.2))*(1+2.5*Qe);let G=y?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((ke||vt||Me)&&m>=Y.ring[0])&&!(E&&qr===2)&&!(E&&(pr!=="aus"||gr<.3))&&Mt(Ke[G]*(de===1&&!Qi?.943874:1),(y?.05:.035)*(1-.5*Qe)*(E?.6+.4*gr:1),0,3)}},ereignis(h,m){if(!De||pe)return;let g=d.currentTime;if(Qi&&C3(h,m,g),h==="bruch"){let y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.setValueAtTime(96,g),y.frequency.exponentialRampToValueAtTime(30,g+1.5);let A=ke||Me?.36:Or?M>=3?.42:.6:1;b.gain.setValueAtTime(.9*A,g),b.gain.exponentialRampToValueAtTime(1e-4,g+2),y.connect(b),b.connect(I),y.start(g),y.stop(g+2.1);let P=d.createBufferSource(),B=d.createBiquadFilter(),G=d.createGain();P.buffer=Xt(1.6,1.5),B.type="lowpass",B.frequency.setValueAtTime(8e3,g),B.frequency.exponentialRampToValueAtTime(160,g+1.4),G.gain.value=.4*A,P.connect(B),B.connect(G),G.connect(I),G.connect(X),P.start(g),(wt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:wt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"||c==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((J,se)=>Mt(J,(ke?.07:.11)*(A<1?.7:1),.03+se*.07,4.5)),$e=.5,vr()}else if(h==="werk"&&!Or){let y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.setValueAtTime(110,g),y.frequency.exponentialRampToValueAtTime(41,g+1.2),b.gain.setValueAtTime(.55,g),b.gain.exponentialRampToValueAtTime(1e-4,g+1.6),y.connect(b),b.connect(I),y.start(g),y.stop(g+1.7);let A=d.createBufferSource(),P=d.createBiquadFilter(),B=d.createGain();A.buffer=Xt(1.3,1.8),P.type="lowpass",P.frequency.setValueAtTime(400,g),P.frequency.exponentialRampToValueAtTime(5200,g+.5),B.gain.value=.16,A.connect(P),P.connect(B),B.connect(I),B.connect(X),A.start(g),(c==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((G,J)=>Mt(G,.1-J*.012,.04+J*.09,4.2))}else if(h==="ring"){wt==="w"?(Mt(1318.51,.075,0,3.6),Mt(2637.02,.03,.02,3),Mt(1760,.035,.09,3.2)):(Mt(1174.66,.075,0,3.6),Mt(2349.32,.04,.02,3),Mt(1760,.035,.09,3.2));let y=d.createBufferSource(),b=d.createBiquadFilter(),A=d.createGain();y.buffer=Xt(1.1,1.6),b.type="bandpass",b.Q.value=1.1,b.frequency.value=1500,A.gain.setValueAtTime(1e-4,g),A.gain.exponentialRampToValueAtTime(.04,g+.12),A.gain.exponentialRampToValueAtTime(1e-4,g+1),y.connect(b),b.connect(A),A.connect(I),A.connect(X),y.start(g)}else if(h==="enger")Mt(wt==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let y=d.createOscillator(),b=d.createOscillator(),A=d.createGain();y.type="sine",b.type="sine",y.frequency.value=wt==="v"?98:wt==="w"?110:c==="z2"?73.42:65.41,b.frequency.value=y.frequency.value*2;let P=d.createGain();P.gain.value=.3,b.connect(P),P.connect(A),A.gain.setValueAtTime(1e-4,g),A.gain.exponentialRampToValueAtTime(.4,g+.02),A.gain.exponentialRampToValueAtTime(1e-4,g+1.4),y.connect(A),A.connect(I),A.connect(X),y.start(g),b.start(g),y.stop(g+1.5),b.stop(g+1.5);let B=d.createBufferSource(),G=d.createBiquadFilter(),J=d.createGain();B.buffer=Xt(.7,3),G.type="lowpass",G.frequency.value=1500,G.Q.value=.5,J.gain.value=.13,B.connect(G),G.connect(J),J.connect(I),J.connect(X),B.start(g),(wt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((se,le)=>Mt(se[0],se[1],.02+le*.045,4.2))}else if(h==="muendung"&&!Fe&&!vt&&!Me&&!E){let y=Ke[2+m%8];Mt(y,.05,0,3.4),Mt(y*1.5,.018,.06,2.6);let b=d.createOscillator(),A=d.createGain();b.type="sine",b.frequency.value=y/4,A.gain.setValueAtTime(1e-4,g),A.gain.exponentialRampToValueAtTime(.07,g+.12),A.gain.exponentialRampToValueAtTime(1e-4,g+1.6),b.connect(A),A.connect(I),b.start(g),b.stop(g+1.7)}else if(h==="zuenden")Mt(1174.66,.11,0,3.6),Mt(2349.32,.035,.015,2.2),Mt(1760,.045,.11,3.2);else if(h==="welle")Mt(Ke[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")Mt(Ke[4+m%9],.016,0,.8);else if(h==="funke")Mt(1174.66,.09,0,3),Mt(1760,.06,.12,3.4);else if(h==="feld")Mt(1174.66,.045,0,2.6),Mt(1760,.03,.12,2.8);else if(h==="bahn")Mt(Ke[2+m%7],.04,0,2.2);else if(h==="idee")dn=x(m,0,1);else if(h==="wunsch"){let y=Yn[Math.min(Yn.length-1,Math.floor(dn*Yn.length))];di(y,.13),Mt(y*1.5,.04,.07,2.2)}},ducke(h){Ue=h,d&&De&&I.gain.setTargetAtTime(Si(),d.currentTime,h?Or?.7:.25:.8)},pegel(){if(!$)return 0;let h=new Float32Array($.fftSize);$.getFloatTimeDomainData(h);let m=0;for(let g=0;g<h.length;g++)m+=h[g]*h[g];return Math.sqrt(m/h.length)},muendung(h,m){return E&&De&&!pe&&d?b3(h,m,d.currentTime):null},sicht(h){if(!d)return;let m=d.currentTime;if(!h)I.gain.cancelScheduledValues(m),I.gain.setTargetAtTime(0,m,.06),jn(m),zn(m),setTimeout(function(){document.hidden&&d.state==="running"&&d.suspend()},320);else if(De&&!pe){let g=function(){let y=d.currentTime;we=0,I.gain.cancelScheduledValues(y),I.gain.setTargetAtTime(Si(),y,.7)};d.state==="suspended"?d.resume().then(g,g):g()}},s2(){return E?{wach:+gr.toFixed(2),mod:qr,bau:+ro.toFixed(2),spann:+bg.toFixed(2),zu:je,teil:ze,nachWerk:Wn,steh:+jc.toFixed(1),ruhTakte:Go,st:pr,stAn:+C0.toFixed(2)}:null},zustand(){return d?d.state:"keiner"},rate(){return d?Math.round(d.sampleRate/1e3)+" kHz":"aus"},messer(){return $},leiser(){return Qe},stille(h){Math.abs(h-is)<.01||(is=h,d&&De&&!Ue&&I.gain.setTargetAtTime(Si(),d.currentTime,.6))},stilleWert(){return is}}})(s);function Ss(c){let M=c.length,E=[];for(let d=0;d<M;d++){let I=c[Math.max(0,d-1)],W=c[Math.min(M-1,d+1)],X=(W[1]-I[1])/(W[0]-I[0]);if(d>0&&d<M-1){let $=(c[d][1]-I[1])/(c[d][0]-I[0]),K=(W[1]-c[d][1])/(W[0]-c[d][0]);X=$*K<=0?0:Math.sign($)*Math.min(Math.abs(X),3*Math.abs($),3*Math.abs(K))}E.push(X)}return function(d){let I=0;for(;I<M-2&&d>c[I+1][0];)I++;let W=c[I],X=c[I+1],$=X[0]-W[0],K=x((d-W[0])/$,0,1),me=K*K,fe=me*K;return(2*fe-3*me+1)*W[1]+(fe-2*me+K)*$*E[I]+(-2*fe+3*me)*X[1]+(fe-me)*$*E[I+1]}}let nx=1.35,c1=.25,ud=[5,5],hd=null,Pc=null,u1=null,h1=null,f1=null,d1=null,p1=null,m1=null,g1=null,Cl=45,ix=112;function rx(){let c=yt.aspect,M=Math.tan(Cl*Math.PI/360),E=c<.8;ud=Vn.map($e=>Math.max($e.b/((E?.94:.7)*2*M*c),$e.h/(.62*2*M)));let[d,I]=Vn,W=ud,X=Ve,$=O,K=Y,me=E?1.25:1;Pc=Ss([[0,Ie],[K.auftakt,Ie+.1],[K.ideen[0],he],[.106,he+(Ee-he)*.205],[.13,he+(Ee-he)*.494],[.152,he+(Ee-he)*.759],[K.ideen[1],Ee],[K.zuend,He],[K.schuss,He+Oe],[K.loesungen,He+Oe+.55],[K.linie,Rt(Et-1)+.35],[.32,-2.3],[.347,-1.15],[K.eintritt,In-.05],[K.bruch,0],[.378,3.4],[.392,5.2],[K.faecher,7.6],[K.lenken[0],cn],[K.lenken[1],ne],[K.bahnen,ne+2.2],[.62,d.oben_s-2.8],[K.werk1[0],d.oben_s],[K.werk1[1],d.unten_s+.4],[K.werk1[2],d.unten_s+1.3],[K.andere,d.unten_s+4.8],[.762,I.oben_s-3.85],[K.werk2[0],I.oben_s],[K.werk2[1],I.unten_s+.4],[K.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,$-2.5],[K.schluss,$],[.945,$+1.5],[1,$+3]]);let fe=E?.74:1,pe=[[0,.05,4.4],[K.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[K.ideen[1],.03,6.4],[.1815,-.02,5.95],[K.zuend,-.06,5],[K.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map($e=>[$e[0],Pc($e[0])-$e[1]*2*$e[2]*fe*M,$e[2]*fe]),De=$e=>[$e,Pc($e)-nx];hd=Ss(pe.map($e=>[$e[0],$e[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],De(.408),De(K.faecher),De(K.lenken[0]),De(K.lenken[1]),De(K.bahnen),De(.62),[.638,d.s-2.9],[K.werk1[1],d.s-.12],[K.werk1[2],d.s+.45],De(K.andere),De(.762),[.779,I.s-3],[K.werk2[1],I.s-.12],[K.werk2[2],I.s+.45],De(.875),[.915,$-3.2],[.935,$-.1],[1,$]]));let Ue=E?(6*un+1.6)/(2*M*c):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*c)),Qe=6.2;ix=E?0:112,u1=Ss(pe.map($e=>[$e[1],$e[2]]).concat([[-3.3,6.3*fe],[-1.6,(E?5.3:6)*me],[-.4,(E?5.35:5.45)*me],[1.5,5.6*me],[4.2,Ue*.94],[6.5,Ue],[d.s-6.2,Ue],[d.s-1.6,W[0]],[d.s+.8,W[0]],[d.s+5.5,Ue],[I.s-6.5,Ue],[I.s-1.6,W[1]],[I.s+.8,W[1]]].concat(qt?[[I.s+5.5,Ue],[X-14,Ue]]:[]).concat([[X-2,Qe],[X,Qe]]))),h1=Ss([[Ie-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[X,0]]),f1=Ss([[Ie-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[d.s-5.5,.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[X-6,.5],[X-1,0],[X,0]]),d1=Ss([[Ie-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[d.s-5.5,1.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[X-6,1.5],[X-1,0],[X,0]]),b0=hg(),p1=Ss([[Ie-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Bt],[X,Bt]]),m1=Ss([[Ie-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Bt],[X,Bt]]),g1=Ss([[Ie-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[d.s-4,.42],[d.s-1.2,.24],[d.s+.8,.24],[d.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[X-3,.4],[X-.5,.17],[X,.17]]),c1=.04*2*4.5*fe*M*c,et.uRadK.value=E?.85:1,Zv(E),_x()}let fr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let M=c.hasAttribute("data-lw-st3"),E=c.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),d=I=>M?We+I*ht:Wt(I);return{el:c,von:d(+E[0]),bis:d(+E[1]),vonP:+E[0],d3:M,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(I=>({el:I,ab:d(+I.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),v1=fr.find(c=>c.ort==="anfrage"),r0=v1?v1.vonP:.935;function x1(c){let M=fr.length?fr[0].ort:"";return fr.forEach(E=>{E.ort&&c>=E.von-.004&&(M=E.ort)}),M}u&&fr.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let _1=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Fo=e.querySelector(".lw-weg"),Uo=0;function y1(){return Uo||(Uo=Math.max(1,(Fo?Fo.offsetHeight:i.scrollHeight)-innerHeight)),Uo}window.addEventListener("resize",function(){Uo=0}),window.addEventListener("load",function(){Uo=0});let Lc=1,sx=0;function ax(){if(Lc>fr.length||sx++%3)return;let c=Lc>1?fr[Lc-1]:null,M=fr[Lc]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",u&&(c.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Lc++}let M1=-9,b1=-9,S1=0;function ox(c,M){let E=innerHeight;Math.abs(c-M1)<1e-6&&Math.abs(M-b1)<.004&&E===S1||(M1=c,b1=M,S1=E,fr.forEach((d,I)=>{let W=d.dv||(d.dv=1/yd(Zt(d.von))),X=d.db||(d.db=1/yd(Zt(d.bis))),$=d.von<=0?1:p(d.von-.004*W,d.von+.012*W,c),K=d.bis>=Je-1e-6?1:1-p(d.bis-.012*X,d.bis+.004*X,c),me=Math.min($,K);if(me<=0&&d.sicht===0&&!(d.bleibt&&c>d.bis&&c<d.bis+.06))return;let fe=me;if(d.bleibt){let De=1-p(d.bis+.03*X,d.bis+.044*X,c),Ue=Math.min($,De);fe=Math.max(me,Ue);let Qe=fe>.001?me/fe:0;d.el.style.setProperty("--lw-rest",Qe.toFixed(3)),d.el.style.setProperty("--lw-glanz",x((Ue-me)*1.4,0,1).toFixed(3))}if(d.sicht=fe,d.el.style.opacity=fe.toFixed(3),u){let De=fe>.001;De!==d.daV&&(d.daV=De,d.el.style.visibility=De?"":"hidden")}let pe=I===0?-p(0,Y.auftakt*1.12,c)*.12*E:(K-$)*.07*E+((d.von+d.bis)/2-c)*60;d.el.style.transform="translate3d("+(d.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+pe.toFixed(1)+"px,0)",d.el.classList.toggle("lw-da",me>.6),d.spaet.forEach(De=>{De.el.style.opacity=(p(De.ab,De.ab+.014/yd(Zt(De.ab)),c)*(d.bleibt&&fe>.001?me/fe:1)).toFixed(3)})}),_1.forEach(d=>{let I=_n(d.getAttribute("data-lw-sprung"));d.setAttribute("aria-current",Math.abs(c-I)<.06?"true":"false")}))}function s0(c,M){window.scrollTo({top:L1(c)*y1(),behavior:M?"auto":"smooth"})}fr.forEach((c,M)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||s0(M===0?0:(c.von+c.bis)/2,!0)})}),_1.forEach(c=>{c.addEventListener("click",function(){s0(_n(c.getAttribute("data-lw-sprung")))})});let w1=document.querySelector("#menue [data-kontakt]");w1&&w1.addEventListener("click",function(c){c.preventDefault(),s0(Je)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let M=x1(Math.max(0,dr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(M="linie"),c.href=c.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Ic=e.querySelector(".lw-weiter"),fd=Ic?Ic.querySelector("span"):null,dd=performance.now(),pd=!1,md=0,US=e.querySelector(".lw-start"),Vs=null;function da(){let c=hn.laeuft();i.classList.toggle("lw-ton-an",c),Vs&&(Vs.setAttribute("aria-pressed",c?"true":"false"),Vs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Vs.title=c?"Musik aus":"Musik an")}function a0(){i.classList.add("lw-gewaehlt"),md=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Vs=document.createElement("button"),Vs.type="button",Vs.className="rund lw-ton",Vs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Vs,c.firstChild),Vs.addEventListener("click",function(){hn.laeuft()||hn.aus()?hn.schalte():hn.start(),da(),a0()}));let M=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){hn.aus()?hn.schalte():hn.start(),da(),a0(),hn.ereignis("funke"),et.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){hn.aus()||hn.schalte(),da(),a0()});let d=$=>!!($&&$.target&&$.target.closest&&$.target.closest(".lw-ton")),I="";try{I=sessionStorage.getItem("lw-ton")||""}catch{}if(I&&i.classList.add("lw-gewaehlt"),I==="an"){hn.start();let $=function(K){d(K)||(hn.start(),da(),window.removeEventListener("pointerdown",$,!0),window.removeEventListener("keydown",$,!0))};window.addEventListener("pointerdown",$,!0),window.addEventListener("keydown",$,!0)}let W=["pointerdown","pointerup","touchend","keydown","click"],X=function($){if(d($)||hn.aus())return;let K=hn.laeuft();hn.start(),da(),!K&&hn.laeuft()&&a0(),hn.zustand()==="running"&&W.forEach(me=>window.removeEventListener(me,X,!0))};W.forEach($=>window.addEventListener($,X,!0)),da()})();let gd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ni=e.querySelector(".lw-live"),vd=Ni?Ni.querySelector("iframe"):null,lx=Ni?Ni.querySelector("[data-lw-live-name]"):null,cx=Ni?Ni.querySelector("[data-lw-live-neu]"):null,ts=!1;function E1(c){let M=Vn[c],E=gd[c];if(!Ni||ts)return;let d=E.getBoundingClientRect();Ni.style.setProperty("--x",d.left+"px"),Ni.style.setProperty("--y",d.top+"px"),Ni.style.setProperty("--w",d.width+"px"),Ni.style.setProperty("--h",d.height+"px"),lx.textContent=M.name,cx.href=M.url.split("?")[0],vd.title="Website "+M.name,vd.src=M.url,Ni.hidden=!1,Ni.offsetWidth,Ni.classList.add("lw-auf"),i.classList.add("lw-fest"),ts=!0,hn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let I=Ni.querySelector("[data-lw-live-zu]");I&&I.focus()}function o0(c){if(ts){if(ts=!1,Ni.classList.remove("lw-auf"),i.classList.remove("lw-fest"),hn.ducke(!1),setTimeout(function(){ts||(Ni.hidden=!0,vd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Gd.getDelta(),md=performance.now()+7e3}}if(gd.forEach((c,M)=>{c.addEventListener("click",function(){hn.start(),da(),E1(M)})}),Ni){let c=Ni.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){o0(!1)})}window.addEventListener("popstate",function(){o0(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&ts&&o0(!1)});let Xa=e.querySelector("form"),Pl=0,ux=0;function hx(){if(!Xa)return;let c=E=>{let d=Xa.querySelector('[name="'+E+'"]');return d&&d.value.trim()?1:0},M=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");M>Pl&&hn.ereignis("feld"),Pl=M,Xa.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Xa&&(Xa.addEventListener("input",function(){et.uPuls.value=Math.min(1,et.uPuls.value+.5),hn.ereignis("tipp",ux++),hx()}),Xa.addEventListener("focusin",function(){et.uPuls.value=Math.max(et.uPuls.value,.6),hn.start(),da()}));let xd=!1,Za=0,dr=0,l0=0,Dc=0,Hn=-1,Fc=0,Di=0,Ka=0,Ya=0,Gs=0,pa=0,$a=!1,ms=null,T1=0,zo=0,Ja=0,Uc=0;window.addEventListener("wheel",function(c){!ts&&c.deltaX&&(Ja=x(Ja+c.deltaX*.0018,-1,1)),!ts&&Hn>.985&&c.deltaY&&(Ws=x(Ws+c.deltaY*.0011,0,1))},{passive:!0});let Ws=0,c0=null;window.addEventListener("touchstart",function(c){c0=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(c0===null||!c.touches[0]||Hn<.985)return;let M=c.touches[0].clientY;Ws=x(Ws+(c0-M)*.0025,0,1),c0=M},{passive:!0}),document.addEventListener("keydown",function(c){Hn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Ws=x(Ws+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Ws=x(Ws-.15,0,1)))}),document.addEventListener("keydown",function(c){ts||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?Ja=x(Ja-.55,-1,1):c.key==="ArrowRight"&&(Ja=x(Ja+.55,-1,1)))});let A1=1960,R1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],fx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],C1=c=>M=>{let E=0;for(;E<c.length-2&&M>c[E+1][0];)E++;let d=c[E],I=c[E+1];return d[1]+(I[1]-d[1])*p(d[0],I[0],M)},u0=nt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],_d=C1((c=>{if(!u0)return c;let M=c.findIndex(E=>E[0]>=u0[0][0]);return c.slice(0,M).concat(u0,c.slice(M)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(u?fx:R1)),qs={r:A1/1400},ma=4e3,Xs=new Float64Array(ma+1);{let c=1/ma,M=I=>{let W=0,X=I(0);for(let $=1;$<=ma;$++){let K=I($*c);W+=(X+K)*c/2,X=K}return W};qs.f=1+(qs.r-1)/M(C1(R1));let E=0,d=_d(0);for(let I=1;I<=ma;I++){let W=_d(I*c);E+=(d+W)*c/2,d=W,Xs[I]=E}if(u||u0||ht){qs.r=1+(qs.f-1)*E;let I=(qs.r+ht)*1400-A1;if(Fo&&I>.5){let W=document.createElement("div");W.style.height=I.toFixed(1)+"vh",Fo.appendChild(W),Uo=0}}for(let I=0;I<=ma;I++)Xs[I]=I*c+(qs.f-1)*Xs[I]}function yd(c){return 1+(qs.f-1)*_d(c)}function Md(c){let M=x(c,0,1)*ma,E=Math.min(ma-1,Math.floor(M));return Xs[E]+(Xs[E+1]-Xs[E])*(M-E)}function P1(c){c=x(c,0,qs.r);let M=0,E=ma;for(;E-M>1;){let d=M+E>>1;Xs[d]<=c?M=d:E=d}return x((M+(c-Xs[M])/Math.max(1e-12,Xs[E]-Xs[M]))/ma,0,1)}let dx=.87,zc=qs.r+ht,Nc=be?Md(dx):0;if(be&&Fo){let c=document.createElement("div");c.style.height=(100+(zc*1400-100)*(zc-Nc)/zc).toFixed(1)+"vh",Fo.textContent="",Fo.appendChild(c),Uo=0,i.classList.add("lw-gewaehlt")}function L1(c){return c=x(c,0,Je),x((Md(Zt(c))+(c>We?Math.min(c-We,ht):0)-Nc)/(zc-Nc),0,1)}function px(c){let M=Nc+x(c,0,1)*(zc-Nc),E=Md(We);return M<=E?P1(M):M<=E+ht?We+(M-E):P1(M-ht)+ht}function I1(c){return L1(Wt(c))}function h0(){Za=ms!==null?ms:px(x((window.scrollY||i.scrollTop)/y1(),0,1)),Dc=Zt(Za)}window.addEventListener("scroll",function(){h0(),dd=performance.now(),(window.scrollY||0)>30&&(pd=!0,Dc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let M=778.4,E=Math.log(.78)/Math.log(.9),d="",I=-1,W=-1,X=0,$=0,K=0,me=[],fe=0,pe=null,De=null,Ue=0,Qe=function(){return Math.max(0,i.scrollHeight-innerHeight)},$e=function(){fe&&(cancelAnimationFrame(fe),fe=0)},de=function(Fe){for(let ke=Fe;ke&&ke.nodeType===1;ke=ke.parentElement){let vt=getComputedStyle(ke).touchAction;if(vt==="none"||vt==="pan-x"||vt==="pinch-zoom")return!1}return!0},it=function(Fe){for(let ke=Fe;ke&&ke!==document.body&&ke!==i&&ke.nodeType===1;ke=ke.parentElement)if(ke.scrollHeight>ke.clientHeight+2&&/auto|scroll/.test(getComputedStyle(ke).overflowY))return ke;return null},on=function(Fe){if(pe){let rt=pe.scrollTop;if(pe.scrollTop=rt+Fe,Fe-=pe.scrollTop-rt,Math.abs(Fe)<.5)return!0}let ke=x(Ue+Fe,0,Qe()),vt=Math.abs(ke-Ue)>.01;return Ue=ke,window.scrollTo(0,Ue),vt};window.addEventListener("pointerdown",function(Fe){Fe.pointerType==="touch"&&(W=Fe.pointerId)},!0),window.addEventListener("touchstart",function(Fe){if($e(),Fe.touches.length>1){d="viel";return}let ke=Fe.touches[0];I=ke.identifier,X=ke.clientX,$=K=ke.clientY,me=[[Fe.timeStamp,ke.clientY]],De=Fe.target,Ue=window.scrollY||i.scrollTop||0,d=/^(TEXTAREA|INPUT|SELECT)$/.test(De.tagName)&&document.activeElement===De||!de(De)?"fremd":"offen",pe=it(De)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(Fe){if(d==="viel"){Fe.cancelable&&Fe.preventDefault();return}if(d==="fremd"||d==="")return;if(!Fe.cancelable){d="";return}let ke=null;for(let rt=0;rt<Fe.touches.length;rt++)Fe.touches[rt].identifier===I&&(ke=Fe.touches[rt]);if(!ke)return;if(Fe.preventDefault(),d==="offen"){let rt=Math.abs(ke.clientX-X),Me=Math.abs(ke.clientY-$);if(rt<4&&Me<4)return;if(Me>=rt){d="mein",K=$;try{De.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:W,pointerType:"touch",isPrimary:!0}))}catch{}}else{d="quer";return}}if(d!=="mein")return;let vt=Fe.timeStamp;for(on(K-ke.clientY),K=ke.clientY,me.push([vt,ke.clientY]);me.length>2&&vt-me[0][0]>110;)me.shift()},{passive:!1,capture:!0});let At=function(Fe){if(Fe.touches.length){if(d==="viel")return;d="";return}let ke=d;if(d="",ke!=="mein"||me.length<2)return;let vt=me[0],rt=me[me.length-1],Me=rt[0]-vt[0];if(Me<8||Fe.timeStamp-rt[0]>90)return;let nn=x((vt[1]-rt[1])/Me*1e3,-8e3,8e3);if(Math.abs(nn)<60)return;let wt=Math.log(.35*Math.abs(nn)/M),Cn=1e3*Math.exp(wt/(E-1)),Ke=M*Math.exp(E/(E-1)*wt)*Math.sign(nn),mn=performance.now(),fn=0,Yn=function(){let gn=Math.min(1,(performance.now()-mn)/Cn),dn=Ke*(1-Math.pow(1-gn,E)),li=on(dn-fn);fn=dn,fe=gn<1&&li?requestAnimationFrame(Yn):0};fe=requestAnimationFrame(Yn)};window.addEventListener("touchend",At,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){d=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(Fe){Fe.preventDefault()},{passive:!1})})();let ga=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let M=c.clientX/innerWidth*2-1,E=c.clientY/innerHeight*2-1;if(T1+=Math.hypot(M-Ka,E-Ya),Ka=M,Ya=E,$a=!0,xd=c.pointerType==="mouse",ga&&c.pointerType==="mouse"){ga.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",ga.classList.add("lw-an");let d=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ga.classList.toggle("lw-tauchen",!!(d&&d.hasAttribute("data-lw-tauch"))),ga.classList.toggle("lw-klick",!!(d&&!d.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){$a=!1,ga&&ga.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&($a=!1)});let f0=new Du,NS=w(),ws=w(),D1=new vs,Ll=w();function mx(c,M,E){return f0.setFromCamera({x:c,y:-M},yt),yt.getWorldDirection(ws),D1.setFromNormalAndCoplanarPoint(ws,Ll),f0.ray.intersectPlane(D1,E)}window.addEventListener("pointerdown",function(c){if(ts)return;let M=c.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=mx(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,w());E&&(et.uWelle1.value.set(E.x,E.y,E.z,et.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!hn.aus()&&(hn.start(),da()),hn.ereignis("welle"))});let F1=e.querySelector(".lw-buehne"),Br={w:0,h:0,pr:0,sch:0};function bd(){let c=F1.clientWidth||innerWidth,M=F1.clientHeight||innerHeight,E=c/M,d=_e.getPixelRatio(),I=M;u&&Br.w===c&&Br.pr===d&&Br.sch===Yt&&Math.abs(M-Br.h)<Br.h*.22&&(I=Br.h),(Br.w!==c||Br.h!==I||Br.pr!==d||Br.sch!==Yt)&&(Br.w=c,Br.h=I,Br.pr=d,Br.sch=Yt,_e.setSize(c,I,!1),Rr.setPixelRatio(d),Rr.setSize(c,I),rd.setSize(Math.max(2,Math.round(c*d*Pn)),Math.max(2,Math.round(I*d*Pn)))),Io.uniforms.uAufl.value.set(c*d,I*d),yt.aspect=E,Cl=E>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),yt.fov=Cl,yt.updateProjectionMatrix();let W=I*d;et.uSeit.value=E,et.uTanH.value=Math.tan(Cl*Math.PI/360),et.uBildPx.value=W,et.leereGroesse.value=W*.012,et.staubGroesse.value=W*.014,et.ideenGroesse.value=W*.028,et.flussGroesse.value=W*.01,rx(),Hn=-1,Il.forEach(X=>{X.breit=0}),typeof Bl<"u"&&Bl&&Bl.groesse&&Bl.groesse(E)}let U1=e.querySelector(".lw-schilder"),Il=[],Bc=w();function kc(c,M){let E=document.createElement("span");E.className="lw-schild"+(M?" "+M:""),E.innerHTML=c,U1&&U1.appendChild(E);let d={el:E,ort:w(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,W,X){let $=x(I||0,0,1),K=1;if(d.k=1,$>.004){Bc.copy(d.ort).applyMatrix4(yt.matrixWorldInverse);let me=-Bc.z;if(me<.3)$=0;else{$*=p(d.nah*.5,d.nah,me)*(1-p(d.fern*.7,d.fern,me)),K=d.fest?1:x(5.5/me,d.kMin||.55,d.kMax||1.3),d.zug&&(K*=1-.3*d.zug),d.k=K,Bc.applyMatrix4(yt.projectionMatrix),d.breit||(d.breit=Math.max(E.offsetWidth,d.platz?d.platz.offsetWidth:0)||1);let fe=d.breit*K/2;d.x=d.randX?d.randX>0?innerWidth-16-fe:16+fe:x((Bc.x*.5+.5)*innerWidth+(W||0)+d.seite*(fe+d.luft),fe+10,innerWidth-fe-10),d.y=(-Bc.y*.5+.5)*innerHeight+(X||0)+d.hoch,$*=p(u?112:64,u?150:104,d.y)}}if($<=.004){d.da&&(d.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}d.da||(d.da=!0,E.style.visibility="visible"),E.style.opacity=$.toFixed(3),E.style.transform="translate3d("+d.x.toFixed(1)+"px,"+d.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+K.toFixed(3)+")"}};return Il.push(d),d}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Il.forEach(c=>{c.breit=0})});let d0=e.querySelector(".lw-satzpunkt"),Dl=fr.length?fr[0].el:null,Ri=w(),Oc=w(),BS=w(),$i=w(),No=0,kS=0,OS=0,HS=0,gx=-1,Bo=0,VS=0,z1=0,N1=0,B1=0,Qa=w(),k1=w(),GS=w(),kr=w(),O1=w(),Fl=new fi,H1=new fi;function WS(c,M){if(No<.3)return-1;let E=-1,d=u?38:26;for(let I=0;I<Ki;I++){let W=Ft[I];if(W.sx<-900)continue;let X=Math.hypot(W.sx-c,W.sy-M);X<d&&(d=X,E=I)}return E}let vx=null,qS=6,p0=-9,Sd=.5,wd=2.2,m0=-1,V1=0,Ed=!1,G1=0,W1=0,XS=null,Ul=-9,Td=-99,Ad=0,q1=.8,xx=.02,X1=.095,Ji=0,Es=0,ko=0,g0=Ii,Oo=null,Zs=-99,Rd=-99,ja=null,Cd=0,Z1=new fi,K1=new fi,Pd=w(),Y1=new fi,Hc=0,zl=0,Ld=-9,$1=!1,Vc=w(0,-He,0),Gc=0,Wc=0;function J1(c,M){let E=p(Ie+.05,Ie+.7,c)*(1-p(he+.9,Ee-.45,c));return M.set(Math.sin((c-Ie)*1.9)*c1*E,-c,0)}function ZS(c,M,E){f0.setFromCamera({x:c/innerWidth*2-1,y:-(M/innerHeight*2-1)},yt);let d=f0.ray;return Math.abs(d.direction.z)<1e-5?null:E.copy(d.direction).multiplyScalar(-d.origin.z/d.direction.z).add(d.origin)}function _x(){Ft.forEach(function(c){J1(he+(Ee-he)*c.g,c.heim).add(c.ab)})}let qc=kc(Ye.funke,u?"lw-marke lw-mittig":"lw-marke");u?qc.hoch=30:(qc.seite=1,qc.luft=20),qc.wo=function(){return qc.ort.copy(Ri),p(Y.funke[0]+.001,Y.funke[0]+.012,Hn)*(1-p(Y.funke[1]-.01,Y.funke[1]+.001,Hn))};function v0(c,M){let E=kc(c,"lw-wunsch");return E.kMin=.98,u?(E.seite=M?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=M?1:-1,E.luft=13,E.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),E}let Q1=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',yx=Ye.fest.slice(),x0=[];function Mx(){let c=yx.shift();if(!c){let M=Ye.versteckt.filter(E=>x0.indexOf(E)<0);c=M[Math.floor(Math.random()*M.length)]||Ye.versteckt[0]}return x0.push(c),x0.length>10&&x0.shift(),c}let bx=[];for(let c=0;c<6;c++){let M=v0("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let E=Ft[M.pt];M.ort.copy(E.ort);let d=E.sx>=innerWidth/2;return d!==M.rechts&&(M.rechts=d,M.seite=d?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",d),M.el.classList.toggle("lw-nach-links",!d))),M.a},bx.push(M)}let Hi=Ft.map((c,M)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,M)),Id=(function(){let c=Ye.versteckt.slice();for(let M=c.length-1;M>0;M--){let E=Math.floor(H()*(M+1)),d=c[M];c[M]=c[E],c[E]=d}return Ye.fest.concat(c).map(function(M){let E=v0(Q1(M),!0);E.el.classList.add("lw-versteckt"),E.text=M,E.id=null,E.hoch0=E.hoch;let d=null;return E.wo=function(){let I=E.id;return!I||I.lbl<.004?(d=null,E.zug=0,0):(E.ort.copy(I.ort),d===null&&(d=I.sx>=Cr||I.sx<-900,E.seite=u?0:d?1:-1,E.breit=0,u||(E.el.classList.toggle("lw-nach-rechts",d),E.el.classList.toggle("lw-nach-links",!d)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(I.schieb||0),E.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*p(ns-8,ns-34,I.sy+E.hoch+12))},E})})(),_0=()=>Id.find(c=>!c.id)||Id.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||Id.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,M)=>(c.id.seit||0)-(M.id.seit||0))[0];function Sx(c){if(c.schild)return!0;let M=_0();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=c,c.schild=M,c.spruch=M.text,!0):!1}Ft.forEach(function(c){if(!c.text)return;let M=v0(c.text,c.ab.x>0);if(!c.versteckt){M.wo=function(){return M.ort.copy(c.ort),c.sicht};return}M.el.classList.add("lw-versteckt");let E=null,d=!1;M.wo=function(){if(c.sicht<.004)return d=!1,0;d||(d=!0,M.el.innerHTML=Q1(Mx()),M.breit=0),M.ort.copy(c.ort);let I=c.sx>=innerWidth/2;return I!==E&&(E=I,M.seite=I?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",I),M.el.classList.toggle("lw-nach-links",!I))),c.sicht}});let Cr=0,va=0,Dd=fr.find(c=>c.ort==="ideen")||null,j1=Dd?Dd.el.querySelector("h2"):null,ns=600,wx=["funke","linie","loesungen"].map(c=>fr.find(M=>M.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function Ex(){let c=j1?j1.getBoundingClientRect().top-(Dd.sicht<.5?innerHeight*.075:0):innerHeight*.74;wx.forEach(M=>{M.s.sicht>.03&&(c=Math.min(c,M.h2.getBoundingClientRect().top))}),ns=c}function Fd(c,M){let E=innerWidth,d=innerHeight;if(c.sx<-900)return!1;let I=c.schild||_0(),W=(I&&(I.breit||I.el.offsetWidth)||230)*x(5.5/Math.max(.5,et.uFokus.value-c.nah),.98,1.3);if(u)return(M?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ns-60:c.vz<.1||c.sy<120||c.sy>ns-26)?!1:!(Math.abs(c.sy-19-va)<32&&Math.abs(x(c.sx,W/2+10,E-W/2-10)-Cr)<W/2+22);if(M){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(d*.69,ns-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ns-30||c.sx<8||c.sx>E-8)return!1;let X=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Cr;if((X?E-c.sx:c.sx)<13+W+(M?18:0))return!1;let $=X?c.sx:c.sx-13-W,K=X?c.sx+13+W:c.sx;return!(Math.abs(c.sy-va)<34&&Cr>$-26&&Cr<K+26)}function Tx(c){let M=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(u)return c.sy>=110&&c.sy<=ns-26&&c.sx>20&&c.sx<M-20;if(c.sy<80||c.sy>ns-30||c.sx<8||c.sx>M-8)return!1;let E=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?M-c.sx:c.sx)>=13+E*.9}let eg=new fi,Ud=w(),tg=w(),Xc=w();function Ax(c){let M=Bo;if(M<.05)return 1.5;tg.set(kr.x/M,kr.y/M,0),Ud.copy(c.weit).applyQuaternion(Fl);let E=innerHeight/(2*Math.tan(yt.fov*Math.PI/360)),d=et.uFokus.value,I=Math.max(.01,Ud.length()),W=0;for(let X=1;X<=6;X++){let $=X*.25;eg.setFromAxisAngle(tg,M*$),Xc.copy(Ud).applyQuaternion(eg);let K=E/Math.max(1,d-Xc.z),me=Cr+Xc.x*K,fe=va-Xc.y*K;if(Xc.z/I<.06||fe<96||fe>ns-36||me<40||me>innerWidth-40)break;W=$}return W}function Rx(c){let M=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ns-56)return!1;if(u)return!0;let E=c.schild||_0(),d=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,I=c.sx>=Cr;if((I?M-c.sx:c.sx)<13+d+10)return!1;let W=I?c.sx:c.sx-13-d,X=I?c.sx+13+d:c.sx;return!(Math.abs(c.sy-va)<34&&Cr>W-26&&Cr<X+26)}function Cx(c){let M=c.schild||_0(),E=(M&&M.breit||230)*1.1,d=c.sx>=Cr,I=u?x(c.sx,E/2+10,innerWidth-E/2-10)-E/2:d?c.sx:c.sx-15-E,W=I+E+(u?0:15),X=c.sy+(u?-19:0);for(let $=0;$<Hi.length;$++){let K=Ft[Hi[$]];if(K===c||!(K.zeigen&&K.t===0||K.lbl>.02)||K.sx<-900)continue;if(Math.abs(K.sy-c.sy)<26&&Math.abs(K.sx-c.sx)<70)return!1;let me=K.schild;if(!me)continue;let fe=(me.breit||230)*(me.k||1)/2,pe=me.da?me.x:K.sx+(me.seite||0)*(fe+13),De=me.da?me.y:K.sy;if(Math.abs(De-X)<42&&I<pe+fe+16&&W>pe-fe-16)return!1}return!0}function ng(c){let M=c.schild;if(!M||c.sx<-900)return 0;let E=(M.breit||230)*(M.k||1)/2,d=(M.seite||0)*(E+(M.luft||13));for(let I=0;I<Hi.length;I++){let W=Ft[Hi[I]];if(W===c||!(W.lbl>.03)||!W.schild||!W.schild.da)continue;let X=W.schild,$=X.breit*(X.k||1)/2;for(let K=1;K<=5;K++){let me=K/6,fe=c.sx+(Cr-c.sx)*me+d,pe=c.sy+(va-c.sy)*me+(M.hoch||0);if(Math.abs(fe-X.x)<E+$+10&&Math.abs(pe-X.y)<30)return 0}}return 1}Po.forEach(function(c,M){let E=v0(c.text,c.seite>0),d=Rt(M),I=M===0,W=M===Et-1;E.el.classList.add("lw-antwort","lw-zufluss"),c.schild=E,u?(E.randX=c.seite,E.hoch=-34,E.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let X=et.uFront.value,$=X-d;return!(Hn>Y.zuend)||$<-ut-xt||$>1.6?0:(E.ort.copy(c.p[0]),u?(I?p(-ut+.05,-ut+.3,$):p(-xt-.02,-xt+.08,$))*(1-(W?p(.25,.5,$):p(-.08,.02,$))):p(-ut,-ut+.28,$)*(1-p(.9,1.3,$)))}});let Px=1.9,ig=.14,Lx=.96,Ix=2.2,rg=.995,zd=c=>rg-X1-c*xx,sg=-9,ag=0;function Dx(c,M,E){let d=Math.tan(yt.fov*Math.PI/360),I=x(E,Ie,In);J1(I,Oc),yt.getWorldDirection(ws);let W=2*Math.max(.5,$i.copy(Oc).sub(yt.position).dot(ws))*d/innerHeight,X=1-p(he+.9,Ee-.45,I);Oc.x+=Gs*20*W*X*zo,Oc.y-=pa*12*W*X*zo,Ri.copy(Oc),Ci.copy(Ri).project(yt),Cr=(Ci.x*.5+.5)*innerWidth,va=(-Ci.y*.5+.5)*innerHeight;let $=wl.material.uniforms,K=1,me=0,fe=2.4,pe=M*.045/Y.auftakt,De=Math.exp(-Math.pow((pe-.036)/.0055,2));W1<.034&&pe>=.034&&pe<.05&&Di>0&&(hn.ereignis("zuenden"),p0=Kt,Sd=Kt*7.31%1),W1=pe,pe<.05?(K=p(.031,.037,pe),me=0,fe=2.4,d0&&(d0.style.opacity=(1-p(.016,.025,pe)).toFixed(3)),Dl&&(Dl.style.setProperty("--lw-weg",p(.004,.026,pe).toFixed(3)),Dl.style.setProperty("--lw-fort",p(.002,.012,pe).toFixed(3))),Ed=!1):Ed||(Ed=!0,d0&&(d0.style.opacity="0"),Dl&&(Dl.style.setProperty("--lw-weg","1"),Dl.style.setProperty("--lw-fort","1")));let Ue=(E-he)/(Ee-he),Qe=ye(M),$e=Qe>0&&M<oe;Ad=Ue;let de=!$e&&M>=oe?Ki:0,it=0,on=0,At=0,Fe=!1;{let Xt=x((M-Y.ring[0])/(Y.ring[1]-Y.ring[0]),0,1);ko=1-(1-Xt)*(1-Xt)*(1-Xt)}{let Xt=x((M-Y.eng[0])/(Y.zuend-Y.eng[0]),0,1);Ji=Xt*Xt*(.55+.45*Xt)}if(Es=p(Y.zuend-.003,Y.zuend+.0015,M),g0=(bl+(Ii-bl)*Math.pow(1-Ji,1.25))*(.1+.9*ko),$e){let Xt=et.uZug.value*.18/(Ee-he),wi=p(.03,.4,Math.abs(et.uZug.value)),Mt=p(.3,1,Qe)*(1-p(oe-.0035,oe-4e-4,M));No=p($u[0],$u[1],Ue)*(1-p($u[2],$u[3],Ue));{let Ht=$a?Ka-z1:0,Te=$a?Ya-N1:0;z1=Ka,N1=Ya;let ft=Math.abs(Ht)<.4&&Math.abs(Te)<.4?1:0,ui=1-Math.exp(-c*5),ei=Math.max(c,.008),k=1-Math.exp(-c*9);Gc+=(Ka-Gc)*k,Wc+=(Ya-Wc)*k;let ze=Math.max(Math.abs(Gc),Math.abs(Wc)),je=Math.hypot(Gc,Wc)||1,Fn=Px*Math.pow(x((ze-ig)/(Lx-ig),0,1),Ix)*zo*(xd?1:0),pn=(-(Ht/ei)*1.35*ft-Gc/je*Fn-Uc*1+(u?.3:.03))*Mt,Fi=(-(Te/ei)*1.35*ft-Wc/je*Fn-x(Di*22,-.5,.5)*Mt*(1-p(.45,.62,Ue)))*Mt;kr.x+=(Fi-kr.x)*ui,kr.y+=(pn-kr.y)*ui;{let En=Math.hypot(kr.x,kr.y);En>3.4&&kr.multiplyScalar(3.4/En)}let $t=Math.hypot(kr.x,kr.y);$t>1e-5&&(O1.set(kr.x/$t,kr.y/$t,0),H1.setFromAxisAngle(O1,$t*c),Fl.premultiply(H1).normalize(),B1+=$t*c),Bo=$t}yt.getWorldDirection(ws),k1.copy(yt.position).sub(Ri).normalize(),Pd.set(0,-E,0),Z1.copy(Y1).invert().premultiply(eo),Y1.copy(eo);let di=Lo;for(let Ht=0;Ht<Ki;Ht++){let Te=Ft[Ht],ft=x((Ue-(Te.g-Te.reise))/Te.reise,0,1);ft>0&&!Te.los&&(Te.flugMit=!!(Te.zeigen&&Te.schild));let ui=ft>0&&Te.flugMit,ei=ui?ft*(.55+.45*ft):ft*ft*(.3+.7*ft);if(Te.eFlug=ei,ft>0&&ft<1){(Te.eAlt===null||Te.eAlt===void 0)&&(Te.eAlt=ei,Te.ev=0,Te.bew=0);let En=(ei-Te.eAlt)/Math.max(c,.001),_i=Math.sign(Te.ev)*p(.05,.25,Math.abs(Te.ev));Te.eAlt=ei,Te.ev+=(En-Te.ev)*(1-Math.exp(-c*6)),Te.bew+=(_i-Te.bew)*(1-Math.exp(-c*(_i*Te.bew>=0&&Math.abs(_i)>Math.abs(Te.bew)?7:4.5)))}else Te.eAlt=null,Te.ev=0,Te.bew=0;let k=p(Te.geb,Te.geb+.26,Qe);Te.eb=k;let ze=.8+.2*Math.sin(Kt*(.45+Te.k%.9)+Te.k)+.55*Math.pow(Math.max(0,Math.sin(Kt*(.11+Te.k*7.7%.09)+Te.k*3.1)),60),je=k*(1-p(.88,1,ft)),Fn=.024*(1-ei);if(Qa.copy(Te.heim),!Te.text||Te.versteckt){Ci.copy(Ri).addScaledVector(Te.weit,1+.6*(1-k)*(1-k)),Qa.lerp(Ci,No);let En=Te.weit.dot(k1),_i=En/Math.max(.01,Te.weit.length());Te.dvz=(Te.dvz||0)+((_i-(Te.vz||0))/Math.max(c,.001)-(Te.dvz||0))*(1-Math.exp(-c*4)),Te.vz=_i,Te.nah=En}if(ft>0){if(Te.los||(Te.los=w().copy(Qa),Te.tVor=ft,Te.tBew=Kt,ft<.7&&(Te.flugMit||Te.hell>1.2)&&(Te.schweif=Kv())),ft>Te.tVor+1e-6&&(Te.tBew=Kt),ui){let En=p(0,.4,ft)*x((ft-Te.tVor)/Math.max(c,.001)/.25,0,1);En>.001&&(K1.identity().slerp(Z1,En),Te.los.sub(Pd).applyQuaternion(K1).add(Pd))}Te.tVor=ft,Qa.copy(Te.los)}else Te.los=null,Te.flugMit=!1;if((ft<=0||ft>=1)&&Te.schweif>=0){let En=Te.schweif*(fs+1)*2;for(let _i=0;_i<(fs+1)*2;_i++)di.aa[En+_i]=0;e1(Te)}Te.t=ft;let pn=Math.exp(-Math.max(0,Kt-Te.klick)*1.6),Fi=x(ft-Xt/Te.reise,0,1);Te.ort.set(Qa.x+Math.sin(Kt*.33+Te.k)*Fn,Qa.y+Math.sin(Kt*.29+Te.k*1.7)*Fn,Qa.z).lerp(Ri,ei);{let En=ui?Fi*(.55+.45*Fi):Fi*Fi*(.3+.7*Fi);$i.copy(Qa).lerp(Ri,En)}if(Te.schweif>=0&&Te.los){let En=Math.abs(Te.bew||0),_i=(Te.bew||0)<0,vn=(ui?.24:.17)*p(0,.7,En),Se=je*p(0,.09,ft)*(1-p(.8,.97,ft))*(ui?.62:.2*Math.min(1.5,Te.hell))*p(0,.45,En),Pe=(ui?7.5:4.2)*(u?.8:1);xa.copy(Ri).sub(Te.los).normalize();for(let dt=0;dt<=fs;dt++){let Mn=(Te.schweif*(fs+1)+dt)*2,ti=dt*vn/fs,sn=_i?Math.min(1,ei+ti):Math.max(0,ei-ti);Ci.copy(Te.los).lerp(Ri,sn),di.pos.set([Ci.x,Ci.y,Ci.z,Ci.x,Ci.y,Ci.z],Mn*3),di.tan.set([xa.x,xa.y,xa.z,xa.x,xa.y,xa.z],Mn*3),di.aa[Mn]=di.aa[Mn+1]=(_i?ei+ti<1:ei>ti)?Se:0,di.bb[Mn]=di.bb[Mn+1]=Pe*(1-.82*dt/fs)}Fe=!0}je>.05?(Ci.copy(Te.ort).project(yt),Te.sx=(Ci.x*.5+.5)*innerWidth,Te.sy=(-Ci.y*.5+.5)*innerHeight):Te.sx=-999,Te.hov=Te.lbl,t1.set([Te.ort.x,Te.ort.y,Te.ort.z,$i.x,$i.y,$i.z],Ht*6);let $t=Te.schweif>=0&&ft>0?p(0,.12,ft)*p(0,.5,Math.abs(Te.bew||0)):0;jf[Ht*2]=je*Te.hell*(ze+1.3*ei)*(1+1.4*Te.hov+2.2*pn+(ui?.9:.5)*$t),jf[Ht*2+1]=je*Te.hell*(ft>0&&ft<1?1:0)*wi*(Te.schweif>=0?.35:1),Ju[Ht*2]=Te.gr*(1+.6*Te.hov+.9*pn+(ui?.35:.15)*$t),ed[Ht*2]=ed[Ht*2+1]=Math.min(1,Te.hov*1.6+(ui?1:0)),Te.sicht=Te.versteckt?Te.hov*je:p(Te.auf,Te.auf+.07,Ue)*(1-p(.55,.92,ft)),de+=p(0,.028,Ue-Te.g);{let En=(Ue-Te.g)/.06;En>0&&En<1&&(it+=Math.sin(En*Math.PI)*(1-En))}Ue>=Te.g&&on++,ft>=.94&&At++}it=Math.min(it,1.1),zl+=(it-zl)*(1-Math.exp(-c*5)),it=zl;{let Ht=u?2:6,Te=1-Math.exp(-c*7),ft=Ue>q1,ui=innerWidth,ei=Bo<.5,k=ei?1.5:.7;Ex(),Ue<q1-.02&&Ft.forEach(vn=>{vn.fin=!1}),Hi.forEach(vn=>{let Se=Ft[vn];Se.t>=.985?Se.zeigen&&(Se.zeigen=!1,Se.sperre=Kt+2):Se.t>0&&Se.t<.9&&Di<0&&Se.flugMit&&!Se.zeigen&&Se.schild&&Se.schild.id===Se?(Se.zeigen=!0,Se.seit=Kt,Se.dimm=1):Se.zeigen&&Se.t===0&&!(ft&&Se.fin?Se.sx>0&&Se.sx<ui&&Se.sy>60&&Se.sy<ns-24&&Se.vz>-.3:Kt-Se.seit<k?Tx(Se):Fd(Se,!1))&&(Se.zeigen=!1,Se.fin=!1,Se.sperre=Kt+1.2)}),Ue<Ul-.02&&(Ul=-9);let ze=-1,je=9;for(let vn=0;vn<Ki;vn++){let Se=Ft[vn],Pe=Se.g-Se.reise;Se.t===0&&Pe>Ue&&Pe<je&&(je=Pe,ze=vn)}let Fn=(vn,Se)=>ng(Ft[Se])-ng(Ft[vn])||Ft[vn].seit-Ft[Se].seit,pn=vn=>!Hi.some(Se=>Ft[Se].fin&&Ft[Se].finPlatz===vn&&(Ft[Se].zeigen||Ft[Se].t>0&&Ft[Se].t<1));if(ft){let vn=Hi.filter(Se=>{let Pe=Ft[Se];return Pe.zeigen&&Pe.t===0&&!Pe.fin}).sort(Fn);for(let Se=vn.length-1;Se>=0;Se--){let Pe=Ft[vn[Se]],dt=0;for(;dt<Ht&&!(pn(dt)&&zd(dt)>=Ue+.003);)dt++;let Mn=dt<Ht?zd(dt):Ue+.003,ti=Math.min(X1,rg-Mn);if(ti<.03){Pe.zeigen=!1;continue}Pe.g=Mn+ti,Pe.reise=ti,Pe.fin=!0,Pe.finPlatz=dt<Ht?dt:-1}}else if(ze>=0&&!Ft[ze].zeigen&&je-Ue<.03&&Di>0&&je-Ul>.055){let vn=Hi.filter(Pe=>Ft[Pe].t>0&&Ft[Pe].t<.985&&Ft[Pe].flugMit&&Ft[Pe].schild).map(Pe=>Ft[Pe].schild.seite),Se=Hi.filter(Pe=>{let dt=Ft[Pe];return dt.zeigen&&dt.t===0&&dt.lbl>.5&&Kt-dt.seit>.9&&(u?!vn.length:vn.indexOf(dt.schild.seite)<0)}).sort(Fn)[0];if(Se!==void 0){let Pe=Ft[ze],dt=Ft[Se];[Pe.g,dt.g]=[dt.g,Pe.g],[Pe.reise,dt.reise]=[dt.reise,Pe.reise],dt.reise=.17,dt.g=je+.17,Ul=je}}let Fi=Hi.filter(vn=>{let Se=Ft[vn];return Se.zeigen&&Se.t===0||Se.lbl>.02&&(!u||Se.t===0)}).length,$t=ei?Qe<.95?.4:.22:.14,En=!ft;if(ft)for(let vn=0;vn<Ht;vn++)pn(vn)&&zd(vn)>=Ue+.03&&(En=!0);let _i=ft&&!En&&Fi<2;if(_i&&(En=!0),Fi<Ht&&En&&Qe>.2&&Kt-Ld>$t){let vn=Hi.filter(Se=>{let Pe=Ft[Se];return!Pe.zeigen&&Pe.t===0&&Pe.eb>.55&&!(Pe.sperre>Kt)&&(ft&&!_i||Pe.g-Pe.reise-Ue>(_i?.015:.035))&&(ei?Fd(Pe,!0):Rx(Pe)&&(Pe.dauer=Ax(Pe))>=(Fi<2?.5:.75))}).sort((Se,Pe)=>ei?Ft[Pe].nah-Ft[Se].nah:Ft[Pe].dauer-Ft[Se].dauer||Ft[Pe].nah-Ft[Se].nah);for(let Se=0;Se<vn.length&&Fi<Ht&&Kt-Ld>$t;Se++){let Pe=Ft[vn[Se]];if(Cx(Pe)&&Sx(Pe)&&(Pe.zeigen=!0,Pe.seit=Kt,Pe.schieb=0,Pe.dimm=1,Pe.fin=_i,Pe.finPlatz=-1,Pe.vzMin=ei?.1:-.02,Fi++,Ld=Kt,Bo>.2&&Kt-sg>.28&&(sg=Kt,hn.ereignis("tipp",vn[Se])),!ft)){let dt=null;for(let Mn=0;Mn<Ki;Mn++){let ti=Ft[Mn];!ti.zeigen&&ti.t===0&&(!dt||ti.g-ti.reise>dt.g-dt.reise)&&(dt=ti)}dt&&dt.g-dt.reise>Pe.g-Pe.reise&&([Pe.g,dt.g]=[dt.g,Pe.g],[Pe.reise,dt.reise]=[dt.reise,Pe.reise])}}}Ft.forEach(vn=>{vn.vorn=0}),Hi.forEach(vn=>{let Se=Ft[vn];Se.dimmZ=1,Se.schiebZ=0});{let vn=Hi.filter(Se=>Ft[Se].lbl>.03&&Ft[Se].schild&&Ft[Se].schild.da);vn.forEach(Se=>{let Pe=Ft[Se],dt=Pe.schild,Mn=dt.breit*(dt.k||1)/2+14,ti=11*(dt.k||1)+14;Math.abs(Cr-dt.x)<Mn&&Math.abs(va-dt.y)<ti&&(Pe.dimmZ=0,Pe.t>0&&(Pe.wegF=!0))});for(let Se=0;Se<vn.length;Se++)for(let Pe=Se+1;Pe<vn.length;Pe++){let dt=Ft[vn[Se]],Mn=Ft[vn[Pe]],ti=dt.schild,sn=Mn.schild,Ma=ti.y-(dt.schieb||0),ba=sn.y-(Mn.schieb||0),Rs=dt.t>0&&Kt-(dt.tBew||-9)<.4,we=Mn.t>0&&Kt-(Mn.tBew||-9)<.4,ge=Rs||we;if(Math.abs(ti.x-sn.x)>(ti.breit*(ti.k||1)+sn.breit*(sn.k||1))/2+(ge?34:12)||Math.abs(Ma-ba)>=(ge?62:44))continue;if(ge){(Rs&&we?dt.t>Mn.t?dt:Mn:Rs?Mn:dt).dimmZ=0;continue}let xe=(44-Math.abs(Ma-ba))/2,at=Ma<=ba?dt:Mn,Vt=at===dt?Mn:dt;if(at.schiebZ-=xe,Vt.schiebZ+=xe,Math.abs(ti.y-sn.y)<(ei?21:34)&&Math.abs(ti.x-sn.x)<(ti.breit*(ti.k||1)+sn.breit*(sn.k||1))/2+(ei?-4:10)){let Nt=dt.seit>Mn.seit?dt:Mn;Nt.dimmZ=0,ei||(Nt.dimm=Math.min(Nt.dimm===void 0?1:Nt.dimm,.5))}}Hi.forEach(Se=>{let Pe=Ft[Se];Pe.t>0&&Pe.wegF?Pe.dimmZ=0:Pe.t===0&&(Pe.wegF=!1)})}Hc=0,Hi.forEach(vn=>{let Se=Ft[vn];Se.dimm=(Se.dimm===void 0?1:Se.dimm)+(Se.dimmZ-(Se.dimm===void 0?1:Se.dimm))*(1-Math.exp(-c*(Se.dimmZ<Se.dimm?15:9))),Se.schieb=(Se.schieb||0)+(Se.schiebZ-(Se.schieb||0))*(1-Math.exp(-c*5));let Pe=Se.zeigen?(Se.t>0?1:Se.fin?p(-.35,-.05,Se.vz):p(Se.vzMin===void 0?.1:Se.vzMin,(Se.vzMin===void 0?.1:Se.vzMin)+.2,Se.vz))*p(.3,.7,No):0;if(Se.lbl+=(Pe-Se.lbl)*Te,Se.t>0){let dt=Se.sx>-900?Math.hypot(Se.sx-Cr,Se.sy-va):0;(Se.d0===null||Se.d0===void 0)&&(Se.d0=Math.max(dt,40));let Mn=Math.min(p(.08,.26,dt/Se.d0),p(22,58,dt))*(1-p(.9,.975,Se.t));Mn*=1-p(.15,.5,$i.copy(Se.ort).distanceTo(yt.position)-Ri.distanceTo(yt.position)),Se.lbl=Math.min(Se.lbl,Mn),Se.zug=1-Mn}else Se.d0=null,Se.zug=0;Se.vorn=Se.lbl,Se.zeigen&&Se.t>0&&(Se.mit=!0),Se.mit&&Se.t<.985&&(Hc=Math.max(Hc,p(.8,.985,Se.t))),Se.mit&&Se.t>=.95?(Se.mit=!1,Di>0&&!Se.wTon&&(Se.wTon=!0,Td=Kt,hn.ereignis("wunsch",vn))):Se.t===0&&(Se.mit=!1,Se.wTon=!1)})}ds.attributes.position.needsUpdate=!0,ds.attributes.aA.needsUpdate=!0,ds.attributes.aG.needsUpdate=!0,ds.attributes.aS.needsUpdate=!0,td.striche.material.uniforms.uStrich.value=wi,(Fe||di.m.visible)&&["position","aTan","aA","aB"].forEach(Ht=>{di.g.attributes[Ht].needsUpdate=!0}),di.m.visible=Fe,At>m0&&m0>=0&&Di>0&&Kt-V1>.075&&(V1=Kt,hn.ereignis("idee",At/Ki)),m0=At}else m0=Ue<=-.02?0:Ki,No=0,gx=-1,Ul=-9,Hc=0,Bo=0,kr.set(0,0,0),zl*=Math.exp(-c*1.6),M<oe&&(zl=0),it=zl,Lo.m.visible&&(Lo.m.visible=!1,Lo.aa.fill(0),Ft.forEach(e1)),Hi.forEach(Xt=>{let wi=Ft[Xt];wi.zeigen=!1,wi.lbl=0,wi.mit=!1,wi.zug=0});td.punkte.visible=td.striche.visible=$e;{let Xt=$e&&No>.5&&!u;Xt!==$1&&($1=Xt,i.classList.toggle("lw-o-wolke",Xt))}Oo!==null&&Oo<Y.ring[0]&&M>=Y.ring[0]&&M<Y.eng[0]&&Di>0&&(Rd=Kt,hn.ereignis("ring")),Oo!==null&&Oo<Y.eng[0]+.003&&M>=Y.eng[0]+.003&&Di>0&&hn.ereignis("enger"),Oo!==null&&Oo<Y.zuend&&M>=Y.zuend&&Di>0&&(Zs=Kt,et.uWelle0.value.set(Vc.x,Vc.y,Vc.z,Kt),hn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Oo=M;let ke=Kt-Zs,vt=Zs>0&&ke>=0&&ke<4,rt=vt?(1-Math.exp(-ke*30))*Math.exp(-ke*3):0,Me=Kt-Rd,nn=Rd>0&&Me>=0&&Me<3&&M<Y.zuend?(1-Math.exp(-Me*20))*Math.exp(-Me*2.4):0,wt=Oi.material.uniforms;Oi.visible=ko>.002&&Es<1&&M<Y.zuend+.004,Oi.visible&&(Oi.position.copy(Ri),wt.uR.value=g0,wt.uB.value=(u?.019:.0165)*(1-.4*Ji)+.005,wt.uA.value=p(0,.22,ko)*(.8+2*Ji*Ji+.55*nn)*(1-Es),wt.uEng.value=Ji,wt.uInnen.value=.1*ko+1.25*Math.pow(Ji,1.5));let Cn=ua.material.uniforms;if(ua.visible=vt||Ji>.02&&Es<1,ua.visible){let Xt=vt?Vc:Ri,wi=2*Math.max(.5,$i.copy(Xt).sub(yt.position).dot(ws))*d/innerHeight;ua.position.copy(Xt),Cn.uPx.value=u?620:900,ua.scale.setScalar(Cn.uPx.value*wi),Cn.uA.value=vt?ke:-1,Cn.uEng.value=Ji*Ji*(1-Es)}if(ha.visible=vt&&ke<1,ha.visible){let Xt=ha.material.uniforms;ha.position.copy(Vc),Xt.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-ke*4.5)),Xt.uB.value=.012+.03*ke,Xt.uA.value=Math.exp(-ke*5.5)*.55*(1-Math.exp(-ke*40))}let Ke=Zi.material.uniforms,mn=M>Y.zuend,fn=0,Yn=-1,gn=0,dn=0;if(a&&(Cd+=((ja===null?0:(E-ja)/Math.max(c,.004))-Cd)*(1-Math.exp(-c*9))),Po.forEach(function(Xt,wi){let Mt=Rt(wi),di=mn?x((E-(Mt-ut))/ut,0,1):0;Xt.z.set(di*di*(3-2*di)*.55+di*.45,p(Mt+.05,Mt+1.05,E),p(Mt-ut+.3,Mt-.2,E)*(1-p(Mt+.9,Mt+2.7,E)),mn?p(Mt-ut,Mt-ut+.32,E):0);let Ht=a?Mt-(Xt.vor||0):Mt,Te=mn?p(Ht,Ht+.32,E):0;if(fn+=Te,a){if(E<Ht-.3||!mn)Xt.tonDa=!1,Xt.blitzZeit=-99,Xt.tAn=-99;else if(!Xt.tonDa)if(ja!==null&&ja<Ht&&Di>0){let je=Math.min(Cd,(E-ja)/Math.max(c,.004)*1.5),Fn=E>=Ht?0:je>1e-4?(Ht-E)/je:9;if(Fn<.11){let pn=hn.muendung?hn.muendung(wi,Fn):null;(pn!==null||Fn===0)&&(Xt.tonDa=!0,Xt.blitzZeit=Kt+(pn||0),Xt.tAn=-99)}}else E>=Ht&&(Xt.tonDa=!0)}else ja!==null&&ja<Mt&&E>=Mt&&Di>0&&mn?(Xt.blitzZeit=Kt,Xt.tAn=-99,hn.ereignis("muendung",wi)):E<Mt-.05&&(Xt.blitzZeit=-99,Xt.tAn=-99);let ft=Kt-Xt.blitzZeit,ui=Xt.blitzZeit>0&&ft>=0&&ft<4,ei=ui?Math.exp(-ft*2.1)*(1-Math.exp(-ft*16)):0,k=a&&Xt.pT?-Xt.pT.y:Mt-xn,ze=ui?k+ft*2.6:99;if(Xt.blitz=mn?.45*Math.exp(-Math.pow((E-Ht)/.38,2))+.9*ei:0,ui&&ze>=E-.05&&Xt.tAn<0&&(Xt.tAn=Kt),Ke.uKom.value[wi].set(k,Te,ze,ui?Math.exp(-ft*.9)*(1-Math.exp(-ft*25))*(1-p(E-.1,E+.3,ze))*1.1:0),Xt.tAn>0){let je=Kt-Xt.tAn;je<2.5&&(dn=Math.max(dn,(1-Math.exp(-je*14))*Math.exp(-je*2.4)))}Xt.blitz>gn&&(gn=Xt.blitz,Yn=wi)}),ja=E,Xv.visible=mn&&E>Rt(0)-ut-.05&&E<Rt(Et-1)+2.8,wc.visible=gn>.01,wc.visible){let Xt=Po[Yn],wi=a&&Xt.pT?Xt.pT:Xt.p[3],Mt=wc.material.uniforms,di=2*Math.max(.5,$i.copy(wi).sub(yt.position).dot(ws))*d/innerHeight;Mt.uStark.value=Math.min(.9,.75*gn),Mt.uUnruhe.value=.15,Mt.uGlimm.value=0,Mt.uSplit.value.set(9,0),Mt.uBunt.value=0,Mt.uWeich.value=1,id(wc,wi,1.4+1.4*gn,(15+26*gn)*(u?.7:1),di)}let li=2*Math.max(.5,Math.hypot(yt.position.x,yt.position.z))*d/innerHeight;Zi.visible=M>=Y.zuend-.001&&E>He+.005&&E<30,Zi.visible&&(Ke.uKern.value=(u?1.3:1.55)*li,Ke.uEnde.value=E,Ke.uAn.value=1,Ke.uZuend.value=vt?Math.exp(-ke*5)*.6:0,Ke.uBreit.value=Math.min(1.8,((Ke.uKern.value*(1+Et*Ke.uSchritt.value)*2.7+2*li)*2+4*li)*2.8*3.4));let xi=de/Ki,Lr=p(He,ct,E),Ir=1-p(.5,.9,xi),ci=Math.abs(Di);wd-=c,(wd<=0||ci>.02&&G1<=.02&&Kt-p0>.7)&&Ir>0&&K>.9&&(p0=Kt,Sd=Kt*7.31%1,wd=3+Kt*3.7%1*1.4),G1=ci;let Or=Kt-p0;$.uSplit.value.set(Ir>0?Or:9,Sd);let Qi=Kt-Td,ln=Math.max(Hc,Qi>=0&&Qi<3.5?Math.exp(-Qi*2.3):0)*1.45;$.uGlimm.value=(Math.exp(-Or*5)*.55+Math.min(.6,ci*7))*(.35+.65*Ir)+it*.7+et.uPuls.value*.5+De*1.4+ln*1.05+nn*.9+Ji*Ji*(1-Es)*.8+rt*1.2+dn*.9,$.uGlimm.value+=.7*p(.92,1,xi)*(1-Es),$.uUnruhe.value=(1-.62*xi)*(1-.5*Lr)+Ji*(1-Es)*.5,$.uFlach.value=me,$.uStark.value=K*(1-p(-.2,4,E)*.85);let Hr=p(Y.zuend-.0015,Y.zuend+.0025,M),is=1-.5*Math.pow(Ji,1.4),_a=p(.92,1,xi)*(1-Hr),Ts=(pe<.05?fe:2.4+4.6*xi+.6*Lr+it*.9)*(1+.9*De+.36*ln+.3*nn+.25*dn),As=(13+37*xi+14*Lr)*(1+it*.12+1.5*De+.42*ln+.3*nn+.18*dn)*(u?.65:1)*is*(1+.3*_a),Si=(2.2+.22*fn)*(1+.35*dn)*(u?.85:1),ya=(13+1.6*fn)*(1+.45*dn+.35*rt)*(u?.75:1);id(wl,Ri,Ts+(Si-Ts)*Hr,As+(ya-As)*Hr,W),wl.visible=$.uStark.value>.002,$.uWarm.value=p(0,.3,xi)*(1-Hr)*(1-.6*Ji),et.uFunkeL.value.set(Ri.x,Ri.y,Ri.z,$.uStark.value*(.6+.9*xi+.5*nn+.5*Ji*(1-Es)+1.6*rt+.6*dn)),et.uRingL.value.set(Ri.x,Ri.y,Ri.z,g0),et.uRingHell.value=Oi.visible?p(0,.5,ko)*(.35+2*Ji)*(1-Es):0,et.uStrahlL.value.set(He,E,Zi.visible?(.42+.085*fn)*(1+1.5*rt):0,Ke.uKern.value*(1+Ke.uSchritt.value*fn)*2.7+2*li),ag=fn}Vn.forEach(function(c){let M=c.b/2+.04,E=c.h/2+.04,d=[],I=[];[[0,E,M,E,0,.25],[M,E,M,-E,.25,.7],[M,-E,0,-E,.7,1]].forEach($=>{[1,-1].forEach(K=>{d.push($[0]*K,$[1],0,$[2]*K,$[3],0),I.push($[4],$[5])})});let W=new Jn;W.setAttribute("position",new Mi(d,3)),W.setAttribute("aL",new Mi(I,1));let X=new Ua(W,Ac.material.clone());X.renderOrder=16,X.frustumCulled=!1,c.gruppe.add(X),c.rahmen=X.material.uniforms});let og=Ye.farben.map(function(c,M){let E=kc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let d={};return j(lt(M)).getRGB(d,pi),E.el.style.setProperty("--lw-f","rgb("+[d.r,d.g,d.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),Nl=[],Nd=[],lg=new Float32Array(Re),Bd=new Float32Array(Re),kd=w(),y0=w(),Ci=w(),xa=w();for(let c=0;c<Re;c++)Nl.push(w()),Nd.push({x:0,y:0,w:0});let Zc=new Jn,cg=new Float32Array(Re*6),Od=new Float32Array(Re*2);Zc.setAttribute("position",new Jt(cg,3).setUsage($r)),Zc.setAttribute("aA",new Jt(Od,1).setUsage($r));let M0=new Ua(Zc,new jt(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},St)));M0.frustumCulled=!1,M0.renderOrder=5,zt.add(M0);let Hd=-1,ug=0,b0=1.4,S0=null;function hg(){let c=Math.tan(Cl*Math.PI/360),M=yt.aspect<.8;!S0&&Xa&&(S0=Xa.closest(".lw-text"));let E=S0?S0.offsetTop:0;return(E>20?1-2*Math.max(M?120:96,E-(M?26:58))/innerHeight:M?.7:.53)*6.2*c}function Fx(c,M){let E=Math.tan(yt.fov*Math.PI/360),[d,I]=Vn,W=hs,X=M>4.7&&M<I.oben_s-3||!!W&&M>I.unten_s+4.6&&M<W.oben_s-2.4,$=nt&&!u?p(ne+.62,ne+.9,M)*(1-p(ne+1.9,ne+2.3,M)):0;if(X){yt.getWorldDirection(ws),kd.setFromMatrixColumn(yt.matrixWorld,0),y0.setFromMatrixColumn(yt.matrixWorld,1);let pe=0;for(let Qe=0;Qe<Re;Qe++){let $e=Nd[Qe];oa(Qe,M,ca,Nl[Qe],xa),$e.w=2*Math.max(.5,$i.copy(Nl[Qe]).sub(yt.position).dot(ws))*E/innerHeight,$i.copy(Nl[Qe]).project(yt),$e.x=($i.x*.5+.5)*innerWidth,$e.y=(-$i.y*.5+.5)*innerHeight,pe=Math.max(pe,$e.y),oa(Qe,M+.85,ca,Ci,xa),Ci.project(yt),lg[Qe]=(Ci.x*.5+.5)*innerWidth}let De=pe+(u?46:70);for(let Qe=0;Qe<Re;Qe++)Bd[Qe]=x(lg[Qe],70,innerWidth-70);let Ue=1-p(ne+2.6,ne+4.2,M);for(let Qe=0;Qe<Re;Qe++){let $e=og[Qe],de=Nd[Qe],it=Ct(Qe),on=u?4.9+.5*Qe:5+.29*Qe,At,Fe;if(u)At=p(it-.83,it-.63,M)*(Qe<Re-1?1-p(it-.05,it+.13,M):1-p(it+.35,it+.7,M)),Fe=p(it-.83,it-.63,M);else{At=p(it-.95,it-.45,M)*Ue,Fe=p(it-.4,it-.15,M)*(Qe<Re-1?1-p(it+Xn-.65,it+Xn-.42,M):nt?1-p(ne+.3,ne+.5,M):1)*(1-p(ne+1.6,ne+2.6,M)),Fe=Math.max(Fe,$);let Me=x(Math.round((M-cn)/Xn),0,Re-1),nn=p(cn-1.2,cn-.7,M)*(1-p(ne+(nt?.3:.4),ne+(nt?.7:1.2),M));Qe!==Me&&(At*=1-.55*nn)}let ke=Qe===d.leit?d:I,vt=Qe===d.leit?p(jr+.05,jr+1.05,M)*(1-p(d.oben_s-3.9,d.oben_s-2.7,M)):Qe===I.leit?p(d.unten_s+5.2,d.unten_s+6.2,M)*(1-p(I.oben_s-3.9,I.oben_s-2.7,M)):0;if(W&&Qe===W.leit){let Me=p(I.unten_s+5.2,I.unten_s+6.2,M)*(1-p(W.oben_s-3.9,W.oben_s-2.7,M));Me>vt&&(vt=Me,ke=W)}At=Math.max(At,vt),Fe=Math.max(Fe,p(.5,1,vt));{let Me=vt>.02?ke.leitText:nt&&(u||M>ne+.56)?nt[Qe]:Ye.farben[Qe][1];$e.platz.textContent!==Me&&($e.el.classList.toggle("lw-leit",vt>.02),$e.el.classList.toggle("lw-konz",!!nt&&Me===nt[Qe]),$e.platz.textContent=Me,$e.breit=Math.max($e.el.offsetWidth,$e.platz.offsetWidth)+8||0)}$e.sicht=At,$e.ort.copy(Nl[Qe]).addScaledVector(kd,(Bd[Qe]-de.x)*de.w).addScaledVector(y0,(de.y-De)*de.w),Math.abs(Fe-$e.platzA)>.004&&($e.platzA=Fe,$e.platz.style.opacity=Fe.toFixed(3));let rt=(De-15-de.y-10)/Math.max(1,De-de.y);$i.copy(Nl[Qe]).addScaledVector(y0,-10*de.w),Ci.copy($i).addScaledVector(kd,(Bd[Qe]-de.x)*de.w*rt).addScaledVector(y0,-(De-15-de.y-10)*de.w),cg.set([$i.x,$i.y,$i.z,Ci.x,Ci.y,Ci.z],Qe*6),Od[Qe*2]=At*.22,Od[Qe*2+1]=At*.8}Zc.attributes.position.needsUpdate=!0,Zc.attributes.aA.needsUpdate=!0}else for(let pe=0;pe<Re;pe++)og[pe].sicht=0;M0.visible=!1;let K=x(Math.floor((M-cn)/Xn)+1,0,Re);K>Hd&&Hd>=0&&Di>0&&Kt-ug>.09&&(ug=Kt,hn.ereignis("bahn",K-1)),Hd=K;let me=p(Ve-1.5,Ve+1.2,M),fe=Qu.material.uniforms;if(Qu.visible=me>.001,Qu.visible){yt.getWorldDirection(ws);let pe=2*Math.max(.5,$i.copy(i1).sub(yt.position).dot(ws))*E/innerHeight;b0+=(hg()-b0)*(1-Math.exp(-c*5)),fe.uStark.value=me,fe.uGlimm.value=et.uPuls.value*.7,fe.uUnruhe.value=.8-.1*Pl,fe.uBunt.value=.6+.1*Pl,id(Qu,i1,3.2+Pl*1.5+et.uPuls.value*1.2,(24+Pl*13)*(u?.7:1),pe)}}let fg=qt?Ss(qt.licht):null,Pr={t:0},Bl=qt?qt.baue({szene:zt,kamera:yt,renderer:_e,U:et,KUNDE:sr,LEICHT:u,ADD:St,weich:p,klemme:x,tafel:Ss,v3:w,spektrum:j,zuf:H,BAHN_X:Bt,S_ST:lr,ZONE:hs,L3:pt,wurzel:e,html:i,Klang:hn,schild:kc,leuchten:Yi,korn:Do,param:n,bandOrt:(c,M,E,d)=>oa(c,M,ca,E,d)}):null;window.addEventListener("resize",bd),bd(),h0();let Kc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Yc=null,w0=-1,Vd=Kc?(function(){let c=document.createElement("canvas"),M=c.getContext("2d");if(!M)return null;let E=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",c);let d=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=d.map(function(Fe){let ke=document.createElement("canvas"),vt=96,rt=vt/2,Me=ke.getContext("2d");ke.width=ke.height=vt;let nn=function(wt,Cn,Ke,mn,fn){let Yn=Me.createRadialGradient(0,0,0,0,0,Ke);Yn.addColorStop(0,mn),Yn.addColorStop(.3,fn),Yn.addColorStop(1,"rgba(0,0,0,0)"),Me.save(),Me.translate(rt,rt),Me.scale(wt,Cn),Me.fillStyle=Yn,Me.beginPath(),Me.arc(0,0,Ke,0,6.2832),Me.fill(),Me.restore()};return Me.globalCompositeOperation="lighter",nn(1,1,rt*.5,"#ffffff",Fe),nn(1,.085,rt,"#ffffff",Fe),nn(.085,1,rt,"#ffffff",Fe),ke}),W=[],X=1,$=0,K=0,me=!0,fe=0,pe=Math.random(),De=0,Ue=0,Qe=0,$e=function(){X=Math.min(u?1.25:1.5,window.devicePixelRatio||1),$=innerWidth,K=innerHeight,c.width=Math.round($*X),c.height=Math.round(K*X),me=!0};$e(),window.addEventListener("resize",$e);let de=(Fe,ke)=>Fe+(ke-Fe)*Math.random(),it=(Kc===2?120:64)*(u?.6:1),on=Kc===2?1.3:1;function At(Fe,ke){let vt=Fe[2]-Fe[0],rt=Fe[3]-Fe[1],Me=ke%1*2*(vt+rt);return Me<vt?[Me-vt/2,-rt/2]:Me<vt+rt?[vt/2,Me-vt-rt/2]:Me<2*vt+rt?[vt/2-(Me-vt-rt),rt/2]:[-vt/2,rt/2-(Me-2*vt-rt)]}return{stoss(Fe){let ke=Fe[2]-Fe[0],vt=Fe[3]-Fe[1],rt=Math.hypot(ke,vt)/2;Ue=(Fe[0]+Fe[2])/2,Qe=(Fe[1]+Fe[3])/2;for(let Me=0;Me<it;Me++){let nn=Math.random()*6.2832,wt=de(.42,1.12)*rt*(Math.random()<.2?1.2:1),Cn=de(1.7,2.6);W.push({x:Math.cos(nn)*ke*.04,y:Math.sin(nn)*vt*.04,vx:Math.cos(nn)*wt*Cn,vy:Math.sin(nn)*wt*Cn*.8-de(0,30),zug:Cn,fall:de(18,46)*on,r:de(8,17)*(Math.random()<.14?1.6:1)*on*(u?.8:1),alt:-de(0,.12),leben:de(1.3,2.5),f:Me%d.length,ph:Math.random()*6.28,fl:de(7,15),a:de(.65,1)})}},bild(Fe,ke,vt){if(ke&&(Ue=(ke[0]+ke[2])/2,Qe=(ke[1]+ke[3])/2),ke&&vt){if(fe-=Fe,fe<=0){fe=(Kc===2?.1:.2)*de(.5,1.5);let rt;if(Math.random()<.45){let Me=Math.random()*6.2832,nn=u?12.5:14.4,wt=Math.min(ke[2]-ke[0],nn*22)/2+de(6,22),Cn=nn*1.25+de(6,16);rt=[Math.cos(Me)*wt,(ke[3]-ke[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-nn*1.25+Math.sin(Me)*Cn]}else rt=At(ke,Math.random());W.push({x:rt[0],y:rt[1],vx:rt[0]*.012,vy:rt[1]*.012-4,zug:1,fall:0,r:de(8,15)*on*(u?.8:1),alt:0,leben:de(1,1.7),f:Math.floor(Math.random()*d.length),ph:Math.random()*6.28,fl:de(5,9),a:de(.6,.95)})}if(Kc===2&&(pe=(pe+Fe/4.4)%1,De-=Fe,De<=0)){De=.014;let rt=At(ke,pe);W.push({x:rt[0],y:rt[1],vx:0,vy:0,zug:1,fall:0,r:de(9,15),alt:0,leben:de(.4,.7),f:Math.random()<.5?7:Math.floor(pe*7),ph:0,fl:0,a:.85})}}if(!W.length){me||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,c.width,c.height),me=!0);return}me=!1,M.setTransform(X,0,0,X,0,0),M.clearRect(0,0,$,K),M.globalCompositeOperation="lighter",W.length>320&&W.splice(0,W.length-320);for(let rt=W.length-1;rt>=0;rt--){let Me=W[rt];if(Me.alt+=Fe,Me.alt>=Me.leben){W.splice(rt,1);continue}if(Me.alt<0)continue;let nn=Math.exp(-Fe*Me.zug);Me.vx*=nn,Me.vy=Me.vy*nn+Me.fall*Fe,Me.x+=Me.vx*Fe,Me.y+=Me.vy*Fe;let wt=Me.alt/Me.leben,Cn=Me.a*Math.min(1,Me.alt*14)*(wt>.55?1-(wt-.55)/.45:1)*(Me.fl?.62+.38*Math.sin(Me.ph+Me.alt*Me.fl):1),Ke=Me.r*(1-.35*wt);Cn<=.01||(M.globalAlpha=Cn,M.drawImage(I[Me.f],Ue+Me.x-Ke,Qe+Me.y-Ke,Ke*2,Ke*2))}M.globalAlpha=1}}})():null,Gd=new al,$c=ve,Wd=!0,E0=!document.hidden,Kt=0,Jc=null,T0=-99,qd=null,A0=0,dg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){E0=!document.hidden,hn.sicht&&hn.sicht(E0),E0&&(Gd.getDelta(),R0(1500),Ut.letzt=0,requestAnimationFrame(Yd))}),window.addEventListener("resize",function(){R0(1500)});let Xd=w(),Ks=w(),Qc=w(),Zd=w(),eo=new fi,Ux=new fi,zx=new fi,Nx=new xs,Kd=w(),Bx=new fi;function kx(c,M){let E=1-p(-1.5,1.5,c),d=M&&Hn<Y.zuend?1-p(oe+.0015,Y.zuend-.005,Hn):0,I=M?1-d:1;Sl.a.material.uniforms.uDa.value=I,Sl.b.visible=d>.002,Sl.b.material.uniforms.uDa.value=d,Ec.a.visible=E*I>.001,Ec.a.material.uniforms.uHell.value=E*I,Ec.b.visible=E*d>.002,Ec.b.material.uniforms.uHell.value=E*d,d>.002&&(Kd.set(0,-c,0),[Sl.b,Ec.b].forEach(function(W){W.quaternion.copy(Fl),W.position.copy(Kd).applyQuaternion(Fl).negate().add(Kd)})),ps.quaternion.copy(M?Fl:Bx)}function Yd(){if(!E0)return;requestAnimationFrame(Yd);let c=Math.min(Gd.getDelta(),.05);if(ts)return;Kt+=c,Hn<0?(dr=Za,Fc=dr):dr+=(Za-dr)*(1-Math.exp(-c*6.5)),Math.abs(Za-dr)<2e-5&&(dr=Za),Hn=Zt(dr),l0=en(dr),Di+=((dr-Fc)/Math.max(c,.001)-Di)*(1-Math.exp(-c*8)),Fc=dr;let M=fg?fg(l0):0,E=hd(Hn)+M,d=Pc(Hn)+M;ie(d,Wd?9:c),A0+=((d-(qd===null?d:qd))/Math.max(c,.001)-A0)*(1-Math.exp(-c*10)),qd=d,et.uZug.value=x(A0*.11,-1.3,1.3),et.uFront.value=d,et.uZeit.value=Kt,Do.uniforms.uZeit.value=Kt%10,et.uPuls.value*=Math.exp(-c*2.2),et.uFluss.value+=c*(.85+1.25*Math.max(0,A0)),et.uNebel.value=1-p(-3,2,d),ps.visible=et.uNebel.value>.001&&_.indexOf("nebel")<0,Gs+=(Ka-Gs)*(1-Math.exp(-c*3.5)),pa+=(Ya-pa)*(1-Math.exp(-c*3.5)),zo+=(($a?1:0)-zo)*(1-Math.exp(-c*5)),et.uMausAn.value=zo,$a&&et.uMaus.value.set(Ka,-Ya),Ja*=Math.exp(-c*1.4),Uc+=(Ja-Uc)*(1-Math.exp(-c*5));let I=x(Gs+Uc,-1.4,1.4);ox(dr,I),ax(),Jc===null?d>=0&&i.classList.add("lw-gebrochen"):Jc<0&&d>=0?(T0=Kt,i.classList.add("lw-gebrochen"),et.uWelle0.value.set(Wa.x,Wa.y,Wa.z,Kt),hn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):d<-.3&&Jc>=-.3&&i.classList.remove("lw-gebrochen"),Jc=d,dg!==null&&(T0=Kt-dg,et.uWelle0.value.set(Wa.x,Wa.y,Wa.z,T0));let W=Kt-T0,X=W<6?Math.exp(-W*1.7):0,$=W<2?Math.exp(-W*11):0,K=W<3?Math.exp(-W*2.4)*(1-Math.exp(-W*22)):0,me=p(-2,-1.3,d),fe=p(-1.5,-1,d)*(1-p(14,22,d)),pe=.44*(1-p(-1.6,-.9,d)),De=Math.exp(-Math.pow((d+.86)/.1,2));Ac.material.uniforms.uZeichne.value=me,Ac.material.uniforms.uAn.value=1-p(12,20,d)*.9+De*1.5,Ac.visible=me>0&&d<24,Io.uniforms.uLicht.value=fe,a1.uniforms.uLicht.value=fe,Io.uniforms.uBruch.value=X,Io.uniforms.uGlut.value=p(In-2.5,In+.1,d)*(1-p(10,20,d)*.7)+X*1.2,Io.uniforms.uFarbig.value=p(-.1,.3,d),Tc.visible=sd.visible=fe>.002,Rc.material.uniforms.uInnen.value=x((d-In)/-In,0,1)*1.15,Rc.visible=d>In&&d<26;let Ue=p(-2,-1.3,d)*(1-p(.6,3.5,d)),Qe=ve+(Math.sin(Kt*.5)*.012+Gs*.13)*Ue;Math.abs(Qe-$c)>1e-5&&($c+=(Qe-$c)*(1-Math.exp(-c*7)),Yv($c)),El.rotation.z=$c-ve+pe,El.rotation.x=pa*.1*Ue,El.rotation.y=Math.sin(Kt*.3)*.03+Gs*.06*Ue,fa.material.uniforms.uBruch.value=X,fa.material.uniforms.uGrell.value=$,fa.material.uniforms.uRest.value=p(-.05,.4,d)*(1-p(3,7,d)),fa.visible=d>-.1&&d<8,Hs.material.uniforms.uR.value=W*.16,Hs.material.uniforms.uA.value=W<5?Math.exp(-W*1.1)*1.4:0,Hs.visible=W<5,et.bandHell.value=1+X*.9;let $e=-1,de=-1,it=0,on=0;if(Vn.forEach((Ke,mn)=>{let fn=x((d-Ke.oben_s)/(Ke.unten_s+.4-Ke.oben_s),0,1),Yn=p(Ke.s+1,Ke.s+2.6,E),gn=p(Ke.oben_s-2.2,Ke.oben_s-.3,d);Ke.auf=fn,Ke.fern=Yn,Ke.flaeche.uAuf.value=fn,Ke.schein.uAn.value=p(.1,1,fn),Ke.rahmen.uZeichne.value=gn,Ke.rahmen.uAn.value=1-.8*p(.05,.9,fn),Ke.gruppe.visible=!be&&gn>0&&E<Ke.s+9,fn>.985&&Yn<.03&&($e=mn),!be&&fn>.3&&Yn<.6&&(de=mn),fn>.805&&!Ke.fertig?(Ke.fertig=!0,Jc!==null&&Di>1e-5&&(Ke.moment=Kt,et.uWelle0.value.set(Bt,-Ke.s,0,Kt),et.uWelle1.value.set(Bt,-Ke.s,0,Kt),hn.ereignis("werk",mn),w0=mn)):fn<.5&&(Ke.fertig=!1);let dn=Kt-Ke.moment,li=dn<3?Math.exp(-dn*3.2)*(1-Math.exp(-dn*30)):0;Ke.flaeche.uBlitz.value=li,Ke.schein.uAn.value*=1+2.6*li,Ke.ring.visible=dn<4.5,Ke.ring.visible&&(Ke.ring.material.uniforms.uR.value=dn*.2+.12,Ke.ring.material.uniforms.uA.value=Math.exp(-dn*1.2)*1.1),it=Math.max(it,li),on=Math.max(on,dn<3?Math.exp(-dn*2.6)*(1-Math.exp(-dn*22)):0);let xi=$e===mn?1:0;Ke.gruppe.rotation.y+=(Gs*.09*xi-Ke.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ke.gruppe.rotation.x+=(pa*.06*xi-Ke.gruppe.rotation.x)*(1-Math.exp(-c*4))}),!be&&d>tt[0]-9&&!qa.length&&(qa=cd.map(Ke=>t0(Ke,0))),$e===0&&qa.length){i0+=c;let Ke=Vn[0].flaeche;i0>4.2?(Ke.uBild.value=qa[n0],n0=(n0+1)%qa.length,Ke.uBild2.value=qa[n0],Ke.uMisch.value=0,i0=0):Ke.uBild2.value!==Rl&&(Ke.uMisch.value=p(3,4.2,i0))}if(!be&&d>tt[1]-12&&ex(),Ar){let Ke=Vn[1].auf>.5&&Vn[1].fern<.6;if(Ke&&Ar.paused){let fn=Ar.play();fn&&fn.catch&&fn.catch(function(){})}else!Ke&&!Ar.paused&&Ar.pause();let mn=Vn[1].flaeche;mn.uMisch.value+=((Cc&&Ke?1:0)-mn.uMisch.value)*(1-Math.exp(-c*3))}let At=Zs>0&&Kt-Zs>=0&&Kt-Zs<2?Math.exp(-(Kt-Zs)*9)*.6:0;Yi.strength=.5+.22*p(.3,1,Hn)+$*.9+X*.2+it*.45+At*.5,Do.uniforms.uSaum.value=7e-4*p(-.5,.5,d)+X*.012+Math.min(.004,Math.abs(Di)*.02)*p(-.6,.4,d);let Fe=g1(E),ke=Kt-Zs,vt=Zs>0&&ke>=0&&ke<3?Math.exp(-ke*2.6)*(1-Math.exp(-ke*22)):0,rt=u1(E)+K*1.3+on*.55+vt*.45,Me=h1(E)+I*.3*Fe+Math.sin(Kt*.17)*.015*Fe,nn=f1(E)-pa*.5*Fe+Math.sin(Kt*.23)*.03*Fe;if(Ks.set(m1(E)+Math.sin(Me)*rt,-E+nn,Math.cos(Me)*rt),Ll.set(p1(E)+I*.42*Fe,-E-d1(E)-p(Ve-6,Ve-1,E)*b0-pa*.2*Fe,0),K>.001&&(Ks.x+=Math.sin(W*41)*.05*K,Ks.y+=Math.cos(W*53)*.05*K),vt>.001&&(Ks.x+=Math.sin(ke*37)*.025*vt,Ks.y+=Math.cos(ke*47)*.03*vt),u){let Ke=Vn[0],mn=p(jr-.2,jr+1.3,d)*(1-p(Ke.oben_s-7,Ke.oben_s-3.2,d))*1.05;Ks.x-=mn,Ll.x-=mn}{let Ke=p(.15,.85,ye(Hn)),mn=Hn>=oe,fn=Ke*zo*(1-p(Y.eng[0],Y.zuend-.002,Hn));eo.identity(),Zd.set(0,1,0),Ke>.001&&Hn<Y.zuend&&(Qc.set(0,-d,0),mn||eo.slerp(Ux.copy(Fl).invert(),Ke),eo.multiply(zx.setFromEuler(Nx.set(pa*.05*fn,Gs*.07*fn,0))),Ks.sub(Qc).applyQuaternion(eo).add(Qc),Ll.sub(Qc).applyQuaternion(eo).add(Qc),Zd.applyQuaternion(eo)),kx(d,mn)}yt.position.copy(Ks),yt.up.copy(Zd),yt.lookAt(Ll),ps.position.copy(Ks),et.uFokus.value=Ks.distanceTo(Ll);let wt=p(Y.zuend-.004,Y.zuend+.004,Hn)*(1-p(Ge-.01,Ge+.02,Hn));yt.rotateZ(x(Di*1.4,-.07,.07)*(1-.7*p(1,6,E))*(1-wt)-I*.055*Fe*(1-.6*wt));let Cn=Cl+x(Math.abs(Di)*70,0,7)+K*6+on*3.5+vt*2.5;Math.abs(yt.fov-Cn)>.01&&(yt.fov+=(Cn-yt.fov)*(1-Math.exp(-c*6)),yt.updateProjectionMatrix()),Bl&&(Pr.t=l0,Pr.dt=c,Pr.zeit=Kt,Pr.front=d,Pr.tau=E,Pr.neig=I,Pr.zx=Gs,Pr.zy=pa,Pr.tempo=Di,Pr.pp=dr,Pr.p=Hn,Pr.hoch=yt.aspect<.8,Pr.seit=yt.aspect,Pr.ton=hn,Bl.bild(Pr)),yt.updateMatrixWorld(),Dx(c,Hn,d),Fx(c,d);for(let Ke=0;Ke<Il.length;Ke++){let mn=Il[Ke];mn.wo&&mn.zeige(mn.wo())}if(Yc=null,gd.forEach((Ke,mn)=>{let fn=Vn[mn],Yn=de===mn;if(Yn){fn.gruppe.updateMatrixWorld();let gn=1e9,dn=1e9,li=-1e9,xi=-1e9;for(let Lr=0;Lr<4;Lr++){Xd.set((Lr%2?.5:-.5)*fn.b,(Lr<2?.5:-.5)*fn.h,0).applyMatrix4(fn.gruppe.matrixWorld).project(yt);let Ir=(Xd.x*.5+.5)*innerWidth,ci=(-Xd.y*.5+.5)*innerHeight;gn=Math.min(gn,Ir),dn=Math.min(dn,ci),li=Math.max(li,Ir),xi=Math.max(xi,ci)}Ke.style.left=gn+"px",Ke.style.top=dn+"px",Ke.style.width=li-gn+"px",Ke.style.height=xi-dn+"px",Yc=[gn,dn,li,xi]}Ke.hidden===Yn&&(Ke.hidden=!Yn,!Yn&&ga&&ga.classList.remove("lw-tauchen"))}),Vd&&(w0>=0&&(Yc&&de===w0&&Vd.stoss(Yc),w0=-1),Vd.bild(c,Yc,de>=0&&Vn[de].fertig&&!ts)),Ic){let Ke=performance.now(),mn=Ke-dd,fn=!pd&&(be?Hn<We-.002:Hn<.02),Yn=Ke<md&&mn>250,gn=No>.5&&Hn<oe,dn=i.classList.contains("lw-selbst"),li=(fn||Yn||mn>700&&Hn<r0-.04)&&!ts&&Hn<r0-.005;if(Ic.classList.toggle("lw-an",li),Ic.classList.toggle("lw-gross",fn||Yn||gn&&mn>2600||!dn&&mn>3200),fd){let xi=fn?"Nach unten scrollen":de>=0&&Ni?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":dn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";fd.textContent!==xi&&(fd.textContent=xi)}}Hn<r0-.01&&(Ws*=Math.exp(-c*.8)),hn.stille(Ws),hn.takt(c,Hn,Di,d>=0,p(.86,r0+.02,Hn)),Tc.visible&&(l1.forEach(Ke=>{Ke.userData.s=Ke.visible,Ke.visible=!1}),_e.setRenderTarget(rd),_e.clear(),_e.render(zt,yt),_e.setRenderTarget(null),l1.forEach(Ke=>{Ke.visible=Ke.userData.s})),_.indexOf("komp")>=0&&!v?_e.render(zt,yt):Rr.render(c),Wd&&(Wd=!1,i.classList.add("lw-bereit"),v?(et.uMenge.value=Lt[Ut.stufe].menge,Ut.ruhBis=performance.now()+900,Ut.einmessBis=performance.now()+13e3,Ut.t=0,Ut.n=0):R0(u?5e3:3500),be||setTimeout(function(){qa.length||(qa=cd.map((mn,fn)=>t0(mn,fn*450)))},3200)),Ox()}let Ut={einmessBis:0,stufe:Ot,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function R0(c){Ut.ruhBis=Math.max(Ut.ruhBis,performance.now()+c),Ut.t=0,Ut.n=0}function $d(c){let M=Ut.stufe,E=Lt[M],d=Lt[c],I=performance.now();if(c>M&&I-Ut.hochZeit<2e4&&(Ut.gesperrt[M]=!0),c<M&&(Ut.hochZeit=I),Ut.stufe=c,Ut.gut=0,Ut.schlecht=0,Ut.wechsel++,i.setAttribute("data-lw-stufe",c),et.uMenge.value=d.menge,Rr.glaettung&&Rr.glaettung(d.ms||0),v&&!u&&(Pn=d.ms?.75:.5,i.toggleAttribute("data-lw-spar",!d.ms)),d.pr!==E.pr||d.schein!==E.schein){Yt=d.schein,_e.setPixelRatio(d.pr);let W=Hn;bd(),Hn=W,Fc=W}v&&I<Ut.einmessBis?(Ut.ruhBis=I+450,Ut.t=0,Ut.n=0):R0(1500)}let pg=n.has("mess")?(function(){let c=document.createElement("div");return c.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(c),c})():null,or={t:0,n:0,mx:0,tief:999,hg:0};function Ox(){if(n.has("fest"))return;let c=performance.now(),M=Ut.letzt?(c-Ut.letzt)/1e3:0;if(Ut.letzt=c,pg&&M&&(or.t+=M,or.n++,M>or.mx&&(or.mx=M),M>.1&&or.hg++,or.t>=.5)){let I=or.n/or.t,W=Lt[Ut.stufe];c>Ut.ruhBis+2e3&&I<or.tief&&(or.tief=I),pg.textContent=Math.round(I)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(or.mx*1e3)+` ms
Stufe `+(Ut.stufe+1)+"/"+Lt.length+" \xB7 Dichte "+W.pr+" von "+Math.round(Ze*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(or.tief<999?Math.round(or.tief):"\u2013")+" \xB7 H\xE4nger "+or.hg+" \xB7 Ton "+(hn.rate?hn.rate():"\u2013")+`
`+f.replace(/^ANGLE \(|\)$/g,"").slice(0,44),or.t=0,or.n=0,or.mx=0}if(!M||c<Ut.ruhBis){Ut.t=0,Ut.n=0;return}if(v?M>1.5:M>.2){Ut.t=0,Ut.n=0;return}Ut.t+=M,Ut.n||(Ut.liste.length=0),Ut.n++,Ut.liste.push(M);let E=v&&c<Ut.einmessBis;if(Ut.t<(v?E?.6:1:2)||v&&Ut.n<3)return;let d=v?1/Ut.liste.sort((I,W)=>I-W)[Ut.liste.length>>1]:Ut.n/Ut.t;if(Ut.bps=d,Ut.t=0,Ut.n=0,Ut.pruef&&(d<Ut.pruef*1.1&&!(v&&d<26)&&(Ut.fest=!0),Ut.pruef=0),d<(E?48:u||v?42:30)){if(Ut.gut=0,++Ut.schlecht>=(E||v&&d<22?1:u||v?2:3)&&Ut.stufe<Lt.length-1&&!Ut.fest){let I=v?d<12?3:d<24?2:1:1;$d(Math.min(Lt.length-1,Ut.stufe+I)),Ut.pruef=d}}else d>50?(Ut.schlecht=0,++Ut.gut>=(u?8:5)&&Ut.stufe>0&&!Ut.gesperrt[Ut.stufe-1]&&(Ut.fest=!1,$d(Ut.stufe-1))):(Ut.schlecht=0,Ut.gut=0)}n.has("p")&&(ms=x(parseFloat(n.get("p"))||0,0,Je),Za=ms,Dc=Zt(ms));let Jd=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Hx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(Jd&&ms===null){let c=fr.find(M=>M.ort===Jd[1])||fr.find(M=>M.ort===Hx[Jd[1]]);c&&c.von>0&&(s0((c.von+c.bis)/2,!0),h0(),pd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Hn,pp:dr,t3:l0,ppMax:Je,pS:We,ort:x1(Math.max(0,dr)),tau:hd(Math.max(0,Hn)),front:et.uFront.value,leicht:u,abstand:ud,ton:hn.zustand(),pegel:hn.pegel(),voraus:hn.voraus?hn.voraus():null,tonAn:hn.laeuft(),leiser:hn.leiser(),neigung:Gs+Uc,sEin:In,funke:[Ri.x,Ri.y,Ri.z],punktOk:vx}},wolke:function(){return Ft.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Hi.map(c=>[+Ft[c].vz.toFixed(2),+(Ft[c].g-Ft[c].reise).toFixed(3),+Ft[c].t.toFixed(2),Math.round(Ft[c].sx),Math.round(Ft[c].sy),Ft[c].zeigen?1:0,+Ft[c].lbl.toFixed(2),+(Ft[c].nah||0).toFixed(2),(Ft[c].spruch||"").replace(/<[^>]+>/g,""),+(Ft[c].bew||0).toFixed(2),Ft[c].schweif])},wolkeStand:function(){return{g:(Pc(Math.max(0,Hn))-he)/(Ee-he),geburt:ye(Math.max(0,Hn)),wunschLetzt:Ul,wunschAb:Td,zeit:Kt,roh:I1(Math.max(0,Hn)),dehnF:qs.f}},roh:function(c){return I1(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Bo.toFixed(2)};return Hi.forEach(M=>{let E=Ft[M];if(E.zeigen){c.zeigen++;return}if(E.t>0){c.fliegt++;return}if(E.sperre>Kt){c.sperre++;return}if(!(E.g-E.reise-Ad>.035)){c.baldLos++;return}if(!Fd(E,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Hi.forEach(M=>{let E=Ft[M],d=E.schild;if(!d||!d.da)return;let I=+d.el.style.opacity;if(!(I>.05))return;let W=d.el.getBoundingClientRect();c.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(W.left),y0:Math.round(W.top),x1:Math.round(W.right),y1:Math.round(W.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ns),funke:[Math.round(Cr),Math.round(va)],tempo:+Bo.toFixed(3),g:+Ad.toFixed(3),winkel:+B1.toFixed(3),punkte:Ft.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+ko.toFixed(3),kEng:+Ji.toFixed(3),koll:+Es.toFixed(3),rRing:+g0.toFixed(3),ring:Oi.visible,front:+et.uFront.value.toFixed(3),sZuend:He,zuendZeit:Zs,strahl:Zi.visible,eingemuendet:+ag.toFixed(2),funke:[wl.visible,+wl.material.uniforms.uStark.value.toFixed(3),+wl.scale.x.toFixed(4)],zufluesse:Po.map(c=>[+Rt(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:Zi.material.uniforms.uKom.value.map(c=>c.toArray().map(M=>+M.toFixed(2))),hand:Hn>=oe,umweltGedreht:Sl.b.visible?+Sl.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=Lt[Ut.stufe];return{stufe:Ut.stufe,von:Lt.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Ut.bps),wechsel:Ut.wechsel,gesperrt:Object.keys(Ut.gesperrt).join(",")}},stufe:function(c){return $d(x(c|0,0,Lt.length-1)),Lt[Ut.stufe]},szene:zt,oeffne:E1,zu:o0,klang:hn,schild:kc,schilder:Il,kamera:yt,zeiger:function(c,M){Ka=c,Ya=M,$a=!0,xd=!0,T1+=.05},setze:function(c,M){if(c===null){ms=null,h0();return}ms=x(+c||0,0,Je),Za=ms,Dc=Zt(ms),M&&(dr=ms,Hn=Dc,Fc=ms)}},(function(){let M=[],E=[],d=null,I=!1,W=function($){try{i.style.setProperty("--lw-lade",$.toFixed(3)),i.classList.add("lw-lade-js");let K=document.querySelector(".lw-lade b");K&&(K.textContent=Math.round($*100)+" %")}catch{}},X=function(){if(!I){I=!0;try{_e.setRenderTarget(d),_e.render(zt,yt)}catch($){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",$)}try{_e.setRenderTarget(null),d&&d.dispose()}catch{}M.forEach(function($){$.visible=!1}),E.forEach(function($){$.frustumCulled=!0}),W(1),requestAnimationFrame(Yd)}};try{if(zt.traverse(function($){$.visible||(M.push($),$.visible=!0),$.frustumCulled&&(E.push($),$.frustumCulled=!1)}),d=new Ui(32,32,{type:rr}),W(.3),_e.compileAsync&&_e.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){_e.setRenderTarget(d);let $=_e.compileAsync(zt,yt);_e.setRenderTarget(null);let K=function(){clearInterval(me),X()},me=setInterval(function(){let fe=_e.info.programs||[],pe=0;fe.forEach(function(De){(!De.isReady||De.isReady())&&pe++}),W(.3+.65*(fe.length?pe/fe.length:1)),pe>=fe.length&&K()},120);$.then(K,K),setTimeout(K,4e4)}else X()}catch($){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",$),X()}})()})();})();
