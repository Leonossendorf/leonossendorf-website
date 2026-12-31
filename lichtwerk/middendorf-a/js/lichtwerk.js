/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var l2=0,Qp=1,c2=2;var jp=1,u2=2,ra=3,cs=0,Bi=1,_i=2,ks=0,Qo=1,Os=2,em=3,tm=4,Eo=5,go=100,h2=101,f2=102,d2=103,p2=104,m2=200,To=201,g2=202,v2=203,lh=204,ia=205,x2=206,_2=207,y2=208,M2=209,b2=210,S2=211,w2=212,E2=213,T2=214,Nh=0,kh=1,Oh=2,jo=3,Hh=4,Vh=5,Gh=6,Wh=7,nm=0,A2=1,R2=2,Hs=0,qh=1,Xh=2,Zh=3,Kh=4,C2=5,Yh=6,mc=7;var im=300,cl=301,ul=302,$h=303,Jh=304,Bu=306,ac=1e3,ta=1001,ch=1002,Tr=1003,P2=1004;var Nu=1005;var cr=1006,Qh=1007;var ws=1008;var sa=1009,rm=1010,sm=1011,gc=1012,jh=1013,Ao=1014,Es=1015,ur=1016,ef=1017,tf=1018,hl=1020,am=35902,om=1021,lm=1022,Qr=1023,cm=1024,um=1025,Jo=1026,el=1027,hm=1028,nf=1029,fm=1030,rf=1031;var sf=1033,ku=33776,Ou=33777,Hu=33778,Vu=33779,af=35840,of=35841,lf=35842,cf=35843,uf=36196,hf=37492,ff=37496,df=37808,pf=37809,mf=37810,gf=37811,vf=37812,xf=37813,_f=37814,yf=37815,Mf=37816,bf=37817,Sf=37818,wf=37819,Ef=37820,Tf=37821,Gu=36492,Af=36494,Rf=36495,dm=36283,Cf=36284,Pf=36285,Lf=36286;var hu=2300,uh=2301,oh=2302,Op=2400,Hp=2401,Vp=2402;var L2=3200,I2=3201;var D2=0,F2=1,ka="",xi="srgb",tl="srgb-linear",fu="linear",si="srgb";var $o=7680;var Gp=519,z2=512,U2=513,B2=514,pm=515,N2=516,k2=517,O2=518,H2=519,Wp=35044,jr=35048;var mm="300 es",na=2e3,du=2001,Ua=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Sr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pp=Math.PI/180,hh=180/Math.PI;function vc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sr[i&255]+Sr[i>>8&255]+Sr[i>>16&255]+Sr[i>>24&255]+"-"+Sr[e&255]+Sr[e>>8&255]+"-"+Sr[e>>16&15|64]+Sr[e>>24&255]+"-"+Sr[t&63|128]+Sr[t>>8&255]+"-"+Sr[t>>16&255]+Sr[t>>24&255]+Sr[n&255]+Sr[n>>8&255]+Sr[n>>16&255]+Sr[n>>24&255]).toLowerCase()}function Xn(i,e,t){return Math.max(e,Math.min(t,i))}function F3(i,e){return(i%e+e)%e}function mp(i,e,t){return(1-t)*i+t*e}function iu(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ut=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xn(this.x,e.x,t.x),this.y=Xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xn(this.x,e,t),this.y=Xn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class i{constructor(e,t,n,r,s,a,o,l,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],u=n[4],v=n[7],_=n[2],S=n[5],w=n[8],A=r[0],x=r[3],p=r[6],G=r[1],U=r[4],I=r[7],ie=r[2],Y=r[5],ee=r[8];return s[0]=a*A+o*G+l*ie,s[3]=a*x+o*U+l*Y,s[6]=a*p+o*I+l*ee,s[1]=f*A+u*G+v*ie,s[4]=f*x+u*U+v*Y,s[7]=f*p+u*I+v*ee,s[2]=_*A+S*G+w*ie,s[5]=_*x+S*U+w*Y,s[8]=_*p+S*I+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return t*a*u-t*o*f-n*s*u+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],v=u*a-o*f,_=o*l-u*s,S=f*s-a*l,w=t*v+n*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=v*A,e[1]=(r*f-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=_*A,e[4]=(u*t-r*l)*A,e[5]=(r*s-o*t)*A,e[6]=S*A,e[7]=(n*l-f*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gp.makeScale(e,t)),this}rotate(e){return this.premultiply(gp.makeRotation(-e)),this}translate(e,t){return this.premultiply(gp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gp=new zn;function gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function V2(){let i=oc("canvas");return i.style.display="block",i}var Ig={};function fl(i){i in Ig||(Ig[i]=!0,console.warn(i))}function G2(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function W2(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function q2(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dg=new zn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fg=new zn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z3(){let i={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===si&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===si&&(r.r=rc(r.r),r.g=rc(r.g),r.b=rc(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ka?fu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tl]:{primaries:e,whitePoint:n,transfer:fu,toXYZ:Dg,fromXYZ:Fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:n,transfer:si,toXYZ:Dg,fromXYZ:Fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),i}var Yn=z3();function za(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ql,fh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ql===void 0&&(ql=oc("canvas")),ql.width=e.width,ql.height=e.height;let n=ql.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ql}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=za(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(za(t[n]/255)*255):t[n]=za(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U3=0,pu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U3++}),this.uuid=vc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vp(r[a].image)):s.push(vp(r[a]))}else s=vp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B3=0,$i=class i extends Ua{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ta,r=ta,s=cr,a=ws,o=Qr,l=sa,f=i.DEFAULT_ANISOTROPY,u=ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B3++}),this.uuid=vc(),this.name="",this.source=new pu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case ta:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case ta:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$i.DEFAULT_IMAGE=null;$i.DEFAULT_MAPPING=im;$i.DEFAULT_ANISOTROPY=1;var Nn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],u=l[4],v=l[8],_=l[1],S=l[5],w=l[9],A=l[2],x=l[6],p=l[10];if(Math.abs(u-_)<.01&&Math.abs(v-A)<.01&&Math.abs(w-x)<.01){if(Math.abs(u+_)<.1&&Math.abs(v+A)<.1&&Math.abs(w+x)<.1&&Math.abs(f+S+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(f+1)/2,I=(S+1)/2,ie=(p+1)/2,Y=(u+_)/4,ee=(v+A)/4,ne=(w+x)/4;return U>I&&U>ie?U<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(U),r=Y/n,s=ee/n):I>ie?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=Y/r,s=ne/r):ie<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(ie),n=ee/s,r=ne/s),this.set(n,r,s,t),this}let G=Math.sqrt((x-w)*(x-w)+(v-A)*(v-A)+(_-u)*(_-u));return Math.abs(G)<.001&&(G=1),this.x=(x-w)/G,this.y=(v-A)/G,this.z=(_-u)/G,this.w=Math.acos((f+S+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xn(this.x,e.x,t.x),this.y=Xn(this.y,e.y,t.y),this.z=Xn(this.z,e.z,t.z),this.w=Xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xn(this.x,e,t),this.y=Xn(this.y,e,t),this.z=Xn(this.z,e,t),this.w=Xn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends Ua{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nn(0,0,e,t),this.scissorTest=!1,this.viewport=new Nn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new $i(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends dh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mu=class extends $i{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tr,this.minFilter=Tr,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ph=class extends $i{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tr,this.minFilter=Tr,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],u=n[r+2],v=n[r+3],_=s[a+0],S=s[a+1],w=s[a+2],A=s[a+3];if(o===0){e[t+0]=l,e[t+1]=f,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=_,e[t+1]=S,e[t+2]=w,e[t+3]=A;return}if(v!==A||l!==_||f!==S||u!==w){let x=1-o,p=l*_+f*S+u*w+v*A,G=p>=0?1:-1,U=1-p*p;if(U>Number.EPSILON){let ie=Math.sqrt(U),Y=Math.atan2(ie,p*G);x=Math.sin(x*Y)/ie,o=Math.sin(o*Y)/ie}let I=o*G;if(l=l*x+_*I,f=f*x+S*I,u=u*x+w*I,v=v*x+A*I,x===1-o){let ie=1/Math.sqrt(l*l+f*f+u*u+v*v);l*=ie,f*=ie,u*=ie,v*=ie}}e[t]=l,e[t+1]=f,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],u=n[r+3],v=s[a],_=s[a+1],S=s[a+2],w=s[a+3];return e[t]=o*w+u*v+l*S-f*_,e[t+1]=l*w+u*_+f*v-o*S,e[t+2]=f*w+u*S+o*_-l*v,e[t+3]=u*w-o*v-l*_-f*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),u=o(r/2),v=o(s/2),_=l(n/2),S=l(r/2),w=l(s/2);switch(a){case"XYZ":this._x=_*u*v+f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v-_*S*w;break;case"YXZ":this._x=_*u*v+f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v+_*S*w;break;case"ZXY":this._x=_*u*v-f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v-_*S*w;break;case"ZYX":this._x=_*u*v-f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v+_*S*w;break;case"YZX":this._x=_*u*v+f*S*w,this._y=f*S*v+_*u*w,this._z=f*u*w-_*S*v,this._w=f*u*v-_*S*w;break;case"XZY":this._x=_*u*v-f*S*w,this._y=f*S*v-_*u*w,this._z=f*u*w+_*S*v,this._w=f*u*v+_*S*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],u=t[6],v=t[10],_=n+o+v;if(_>0){let S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(u-l)*S,this._y=(s-f)*S,this._z=(a-r)*S}else if(n>o&&n>v){let S=2*Math.sqrt(1+n-o-v);this._w=(u-l)/S,this._x=.25*S,this._y=(r+a)/S,this._z=(s+f)/S}else if(o>v){let S=2*Math.sqrt(1+o-n-v);this._w=(s-f)/S,this._x=(r+a)/S,this._y=.25*S,this._z=(l+u)/S}else{let S=2*Math.sqrt(1+v-n-o);this._w=(a-r)/S,this._x=(s+f)/S,this._y=(l+u)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,u=t._w;return this._x=n*u+a*o+r*f-s*l,this._y=r*u+a*l+s*o-n*f,this._z=s*u+a*f+n*l-r*o,this._w=a*u-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let S=1-t;return this._w=S*a+t*this._w,this._x=S*n+t*this._x,this._y=S*r+t*this._y,this._z=S*s+t*this._z,this.normalize(),this}let f=Math.sqrt(l),u=Math.atan2(f,o),v=Math.sin((1-t)*u)/f,_=Math.sin(t*u)/f;return this._w=a*v+this._w*_,this._x=n*v+this._x*_,this._y=r*v+this._y*_,this._z=s*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ce=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+l*f+a*v-o*u,this.y=n+l*u+o*f-s*v,this.z=r+l*v+s*u-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xn(this.x,e.x,t.x),this.y=Xn(this.y,e.y,t.y),this.z=Xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xn(this.x,e,t),this.y=Xn(this.y,e,t),this.z=Xn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xp.copy(this).projectOnVector(e),this.sub(xp)}reflect(e){return this.sub(xp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xp=new ce,zg=new mi,vo=class{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zs):zs.fromBufferAttribute(s,a),zs.applyMatrix4(e.matrixWorld),this.expandByPoint(zs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),U0.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),U0.copy(n.boundingBox)),U0.applyMatrix4(e.matrixWorld),this.union(U0)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zs),zs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ru),B0.subVectors(this.max,ru),Xl.subVectors(e.a,ru),Zl.subVectors(e.b,ru),Kl.subVectors(e.c,ru),lo.subVectors(Zl,Xl),co.subVectors(Kl,Zl),Xo.subVectors(Xl,Kl);let t=[0,-lo.z,lo.y,0,-co.z,co.y,0,-Xo.z,Xo.y,lo.z,0,-lo.x,co.z,0,-co.x,Xo.z,0,-Xo.x,-lo.y,lo.x,0,-co.y,co.x,0,-Xo.y,Xo.x,0];return!_p(t,Xl,Zl,Kl,B0)||(t=[1,0,0,0,1,0,0,0,1],!_p(t,Xl,Zl,Kl,B0))?!1:(N0.crossVectors(lo,co),t=[N0.x,N0.y,N0.z],_p(t,Xl,Zl,Kl,B0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pa=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],zs=new ce,U0=new vo,Xl=new ce,Zl=new ce,Kl=new ce,lo=new ce,co=new ce,Xo=new ce,ru=new ce,B0=new ce,N0=new ce,Zo=new ce;function _p(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zo.fromArray(i,s);let o=r.x*Math.abs(Zo.x)+r.y*Math.abs(Zo.y)+r.z*Math.abs(Zo.z),l=e.dot(Zo),f=t.dot(Zo),u=n.dot(Zo);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var N3=new vo,su=new ce,yp=new ce,xo=class{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N3.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;su.subVectors(e,this.center);let t=su.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(su,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(su.copy(e.center).add(yp)),this.expandByPoint(su.copy(e.center).sub(yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},La=new ce,Mp=new ce,k0=new ce,uo=new ce,bp=new ce,O0=new ce,Sp=new ce,nl=class{constructor(e=new ce,t=new ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,La)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=La.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(La.copy(this.origin).addScaledVector(this.direction,t),La.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mp.copy(e).add(t).multiplyScalar(.5),k0.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Mp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(k0),o=uo.dot(this.direction),l=-uo.dot(k0),f=uo.lengthSq(),u=Math.abs(1-a*a),v,_,S,w;if(u>0)if(v=a*l-o,_=a*o-l,w=s*u,v>=0)if(_>=-w)if(_<=w){let A=1/u;v*=A,_*=A,S=v*(v+a*_+2*o)+_*(a*v+_+2*l)+f}else _=s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;else _=-s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;else _<=-w?(v=Math.max(0,-(-a*s+o)),_=v>0?-s:Math.min(Math.max(-s,-l),s),S=-v*v+_*(_+2*l)+f):_<=w?(v=0,_=Math.min(Math.max(-s,-l),s),S=_*(_+2*l)+f):(v=Math.max(0,-(a*s+o)),_=v>0?s:Math.min(Math.max(-s,-l),s),S=-v*v+_*(_+2*l)+f);else _=a>0?-s:s,v=Math.max(0,-(a*_+o)),S=-v*v+_*(_+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Mp).addScaledVector(k0,_),S}intersectSphere(e,t){La.subVectors(e.center,this.origin);let n=La.dot(this.direction),r=La.dot(La)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,_=this.origin;return f>=0?(n=(e.min.x-_.x)*f,r=(e.max.x-_.x)*f):(n=(e.max.x-_.x)*f,r=(e.min.x-_.x)*f),u>=0?(s=(e.min.y-_.y)*u,a=(e.max.y-_.y)*u):(s=(e.max.y-_.y)*u,a=(e.min.y-_.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-_.z)*v,l=(e.max.z-_.z)*v):(o=(e.max.z-_.z)*v,l=(e.min.z-_.z)*v),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,La)!==null}intersectTriangle(e,t,n,r,s){bp.subVectors(t,e),O0.subVectors(n,e),Sp.crossVectors(bp,O0);let a=this.direction.dot(Sp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;uo.subVectors(this.origin,e);let l=o*this.direction.dot(O0.crossVectors(uo,O0));if(l<0)return null;let f=o*this.direction.dot(bp.cross(uo));if(f<0||l+f>a)return null;let u=-o*uo.dot(Sp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class i{constructor(e,t,n,r,s,a,o,l,f,u,v,_,S,w,A,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,u,v,_,S,w,A,x)}set(e,t,n,r,s,a,o,l,f,u,v,_,S,w,A,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=f,p[6]=u,p[10]=v,p[14]=_,p[3]=S,p[7]=w,p[11]=A,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Yl.setFromMatrixColumn(e,0).length(),s=1/Yl.setFromMatrixColumn(e,1).length(),a=1/Yl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let _=a*u,S=a*v,w=o*u,A=o*v;t[0]=l*u,t[4]=-l*v,t[8]=f,t[1]=S+w*f,t[5]=_-A*f,t[9]=-o*l,t[2]=A-_*f,t[6]=w+S*f,t[10]=a*l}else if(e.order==="YXZ"){let _=l*u,S=l*v,w=f*u,A=f*v;t[0]=_+A*o,t[4]=w*o-S,t[8]=a*f,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=S*o-w,t[6]=A+_*o,t[10]=a*l}else if(e.order==="ZXY"){let _=l*u,S=l*v,w=f*u,A=f*v;t[0]=_-A*o,t[4]=-a*v,t[8]=w+S*o,t[1]=S+w*o,t[5]=a*u,t[9]=A-_*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let _=a*u,S=a*v,w=o*u,A=o*v;t[0]=l*u,t[4]=w*f-S,t[8]=_*f+A,t[1]=l*v,t[5]=A*f+_,t[9]=S*f-w,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let _=a*l,S=a*f,w=o*l,A=o*f;t[0]=l*u,t[4]=A-_*v,t[8]=w*v+S,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-f*u,t[6]=S*v+w,t[10]=_-A*v}else if(e.order==="XZY"){let _=a*l,S=a*f,w=o*l,A=o*f;t[0]=l*u,t[4]=-v,t[8]=f*u,t[1]=_*v+A,t[5]=a*u,t[9]=S*v-w,t[2]=w*v-S,t[6]=o*u,t[10]=A*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k3,e,O3)}lookAt(e,t,n){let r=this.elements;return os.subVectors(e,t),os.lengthSq()===0&&(os.z=1),os.normalize(),ho.crossVectors(n,os),ho.lengthSq()===0&&(Math.abs(n.z)===1?os.x+=1e-4:os.z+=1e-4,os.normalize(),ho.crossVectors(n,os)),ho.normalize(),H0.crossVectors(os,ho),r[0]=ho.x,r[4]=H0.x,r[8]=os.x,r[1]=ho.y,r[5]=H0.y,r[9]=os.y,r[2]=ho.z,r[6]=H0.z,r[10]=os.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],u=n[1],v=n[5],_=n[9],S=n[13],w=n[2],A=n[6],x=n[10],p=n[14],G=n[3],U=n[7],I=n[11],ie=n[15],Y=r[0],ee=r[4],ne=r[8],z=r[12],L=r[1],Q=r[5],Ee=r[9],ve=r[13],Te=r[2],$=r[6],ye=r[10],We=r[14],oe=r[3],Ke=r[7],st=r[11],Re=r[15];return s[0]=a*Y+o*L+l*Te+f*oe,s[4]=a*ee+o*Q+l*$+f*Ke,s[8]=a*ne+o*Ee+l*ye+f*st,s[12]=a*z+o*ve+l*We+f*Re,s[1]=u*Y+v*L+_*Te+S*oe,s[5]=u*ee+v*Q+_*$+S*Ke,s[9]=u*ne+v*Ee+_*ye+S*st,s[13]=u*z+v*ve+_*We+S*Re,s[2]=w*Y+A*L+x*Te+p*oe,s[6]=w*ee+A*Q+x*$+p*Ke,s[10]=w*ne+A*Ee+x*ye+p*st,s[14]=w*z+A*ve+x*We+p*Re,s[3]=G*Y+U*L+I*Te+ie*oe,s[7]=G*ee+U*Q+I*$+ie*Ke,s[11]=G*ne+U*Ee+I*ye+ie*st,s[15]=G*z+U*ve+I*We+ie*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],u=e[2],v=e[6],_=e[10],S=e[14],w=e[3],A=e[7],x=e[11],p=e[15];return w*(+s*l*v-r*f*v-s*o*_+n*f*_+r*o*S-n*l*S)+A*(+t*l*S-t*f*_+s*a*_-r*a*S+r*f*u-s*l*u)+x*(+t*f*v-t*o*S-s*a*v+n*a*S+s*o*u-n*f*u)+p*(-r*o*u-t*l*v+t*o*_+r*a*v-n*a*_+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],u=e[8],v=e[9],_=e[10],S=e[11],w=e[12],A=e[13],x=e[14],p=e[15],G=v*x*f-A*_*f+A*l*S-o*x*S-v*l*p+o*_*p,U=w*_*f-u*x*f-w*l*S+a*x*S+u*l*p-a*_*p,I=u*A*f-w*v*f+w*o*S-a*A*S-u*o*p+a*v*p,ie=w*v*l-u*A*l-w*o*_+a*A*_+u*o*x-a*v*x,Y=t*G+n*U+r*I+s*ie;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/Y;return e[0]=G*ee,e[1]=(A*_*s-v*x*s-A*r*S+n*x*S+v*r*p-n*_*p)*ee,e[2]=(o*x*s-A*l*s+A*r*f-n*x*f-o*r*p+n*l*p)*ee,e[3]=(v*l*s-o*_*s-v*r*f+n*_*f+o*r*S-n*l*S)*ee,e[4]=U*ee,e[5]=(u*x*s-w*_*s+w*r*S-t*x*S-u*r*p+t*_*p)*ee,e[6]=(w*l*s-a*x*s-w*r*f+t*x*f+a*r*p-t*l*p)*ee,e[7]=(a*_*s-u*l*s+u*r*f-t*_*f-a*r*S+t*l*S)*ee,e[8]=I*ee,e[9]=(w*v*s-u*A*s-w*n*S+t*A*S+u*n*p-t*v*p)*ee,e[10]=(a*A*s-w*o*s+w*n*f-t*A*f-a*n*p+t*o*p)*ee,e[11]=(u*o*s-a*v*s-u*n*f+t*v*f+a*n*S-t*o*S)*ee,e[12]=ie*ee,e[13]=(u*A*r-w*v*r+w*n*_-t*A*_-u*n*x+t*v*x)*ee,e[14]=(w*o*r-a*A*r-w*n*l+t*A*l+a*n*x-t*o*x)*ee,e[15]=(a*v*r-u*o*r+u*n*l-t*v*l-a*n*_+t*o*_)*ee,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,u=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+n,u*l-r*a,0,f*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,u=a+a,v=o+o,_=s*f,S=s*u,w=s*v,A=a*u,x=a*v,p=o*v,G=l*f,U=l*u,I=l*v,ie=n.x,Y=n.y,ee=n.z;return r[0]=(1-(A+p))*ie,r[1]=(S+I)*ie,r[2]=(w-U)*ie,r[3]=0,r[4]=(S-I)*Y,r[5]=(1-(_+p))*Y,r[6]=(x+G)*Y,r[7]=0,r[8]=(w+U)*ee,r[9]=(x-G)*ee,r[10]=(1-(_+A))*ee,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Yl.set(r[0],r[1],r[2]).length(),a=Yl.set(r[4],r[5],r[6]).length(),o=Yl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Us.copy(this);let f=1/s,u=1/a,v=1/o;return Us.elements[0]*=f,Us.elements[1]*=f,Us.elements[2]*=f,Us.elements[4]*=u,Us.elements[5]*=u,Us.elements[6]*=u,Us.elements[8]*=v,Us.elements[9]*=v,Us.elements[10]*=v,t.setFromRotationMatrix(Us),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=na){let l=this.elements,f=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),_=(n+r)/(n-r),S,w;if(o===na)S=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===du)S=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=v,l[12]=0,l[1]=0,l[5]=u,l[9]=_,l[13]=0,l[2]=0,l[6]=0,l[10]=S,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=na){let l=this.elements,f=1/(t-e),u=1/(n-r),v=1/(a-s),_=(t+e)*f,S=(n+r)*u,w,A;if(o===na)w=(a+s)*v,A=-2*v;else if(o===du)w=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-_,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-S,l[2]=0,l[6]=0,l[10]=A,l[14]=-w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yl=new ce,Us=new oi,k3=new ce(0,0,0),O3=new ce(1,1,1),ho=new ce,H0=new ce,os=new ce,Ug=new oi,Bg=new mi,bs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],u=r[9],v=r[2],_=r[6],S=r[10];switch(t){case"XYZ":this._y=Math.asin(Xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,S),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,S),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,S));break;case"XZY":this._z=Math.asin(-Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ug.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ug,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var lc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H3=0,Ng=new ce,$l=new mi,Ia=new oi,V0=new ce,au=new ce,V3=new ce,G3=new mi,kg=new ce(1,0,0),Og=new ce(0,1,0),Hg=new ce(0,0,1),Vg={type:"added"},W3={type:"removed"},Jl={type:"childadded",child:null},wp={type:"childremoved",child:null},$r=class i extends Ua{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H3++}),this.uuid=vc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ce,t=new bs,n=new mi,r=new ce(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oi},normalMatrix:{value:new zn}}),this.matrix=new oi,this.matrixWorld=new oi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $l.setFromAxisAngle(e,t),this.quaternion.multiply($l),this}rotateOnWorldAxis(e,t){return $l.setFromAxisAngle(e,t),this.quaternion.premultiply($l),this}rotateX(e){return this.rotateOnAxis(kg,e)}rotateY(e){return this.rotateOnAxis(Og,e)}rotateZ(e){return this.rotateOnAxis(Hg,e)}translateOnAxis(e,t){return Ng.copy(e).applyQuaternion(this.quaternion),this.position.add(Ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kg,e)}translateY(e){return this.translateOnAxis(Og,e)}translateZ(e){return this.translateOnAxis(Hg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ia.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?V0.copy(e):V0.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),au.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ia.lookAt(au,V0,this.up):Ia.lookAt(V0,au,this.up),this.quaternion.setFromRotationMatrix(Ia),r&&(Ia.extractRotation(r.matrixWorld),$l.setFromRotationMatrix(Ia),this.quaternion.premultiply($l.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vg),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W3),wp.child=e,this.dispatchEvent(wp),wp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vg),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(au,e,V3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(au,G3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let v=l[f];s(e.shapes,v)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),u=a(e.images),v=a(e.shapes),_=a(e.skeletons),S=a(e.animations),w=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),_.length>0&&(n.skeletons=_),S.length>0&&(n.animations=S),w.length>0&&(n.nodes=w)}return n.object=r,n;function a(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};$r.DEFAULT_UP=new ce(0,1,0);$r.DEFAULT_MATRIX_AUTO_UPDATE=!0;$r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bs=new ce,Da=new ce,Ep=new ce,Fa=new ce,Ql=new ce,jl=new ce,Gg=new ce,Tp=new ce,Ap=new ce,Rp=new ce,Cp=new Nn,Pp=new Nn,Lp=new Nn,mo=class i{constructor(e=new ce,t=new ce,n=new ce){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bs.subVectors(e,t),r.cross(Bs);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Bs.subVectors(r,t),Da.subVectors(n,t),Ep.subVectors(e,t);let a=Bs.dot(Bs),o=Bs.dot(Da),l=Bs.dot(Ep),f=Da.dot(Da),u=Da.dot(Ep),v=a*f-o*o;if(v===0)return s.set(0,0,0),null;let _=1/v,S=(f*l-o*u)*_,w=(a*u-o*l)*_;return s.set(1-S-w,w,S)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Fa)===null?!1:Fa.x>=0&&Fa.y>=0&&Fa.x+Fa.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Fa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fa.x),l.addScaledVector(a,Fa.y),l.addScaledVector(o,Fa.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Cp.setScalar(0),Pp.setScalar(0),Lp.setScalar(0),Cp.fromBufferAttribute(e,t),Pp.fromBufferAttribute(e,n),Lp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cp,s.x),a.addScaledVector(Pp,s.y),a.addScaledVector(Lp,s.z),a}static isFrontFacing(e,t,n,r){return Bs.subVectors(n,t),Da.subVectors(e,t),Bs.cross(Da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bs.subVectors(this.c,this.b),Da.subVectors(this.a,this.b),Bs.cross(Da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ql.subVectors(r,n),jl.subVectors(s,n),Tp.subVectors(e,n);let l=Ql.dot(Tp),f=jl.dot(Tp);if(l<=0&&f<=0)return t.copy(n);Ap.subVectors(e,r);let u=Ql.dot(Ap),v=jl.dot(Ap);if(u>=0&&v<=u)return t.copy(r);let _=l*v-u*f;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ql,a);Rp.subVectors(e,s);let S=Ql.dot(Rp),w=jl.dot(Rp);if(w>=0&&S<=w)return t.copy(s);let A=S*f-l*w;if(A<=0&&f>=0&&w<=0)return o=f/(f-w),t.copy(n).addScaledVector(jl,o);let x=u*w-S*v;if(x<=0&&v-u>=0&&S-w>=0)return Gg.subVectors(s,r),o=(v-u)/(v-u+(S-w)),t.copy(r).addScaledVector(Gg,o);let p=1/(x+A+_);return a=A*p,o=_*p,t.copy(n).addScaledVector(Ql,a).addScaledVector(jl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},X2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fo={h:0,s:0,l:0},G0={h:0,s:0,l:0};function Ip(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var An=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Yn.workingColorSpace){if(e=F3(e,1),t=Xn(t,0,1),n=Xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ip(a,s,e+1/3),this.g=Ip(a,s,e),this.b=Ip(a,s,e-1/3)}return Yn.toWorkingColorSpace(this,r),this}setStyle(e,t=xi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let n=X2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}copyLinearToSRGB(e){return this.r=rc(e.r),this.g=rc(e.g),this.b=rc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Yn.fromWorkingColorSpace(wr.copy(this),e),Math.round(Xn(wr.r*255,0,255))*65536+Math.round(Xn(wr.g*255,0,255))*256+Math.round(Xn(wr.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yn.workingColorSpace){Yn.fromWorkingColorSpace(wr.copy(this),t);let n=wr.r,r=wr.g,s=wr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,u=(o+a)/2;if(o===a)l=0,f=0;else{let v=a-o;switch(f=u<=.5?v/(a+o):v/(2-a-o),a){case n:l=(r-s)/v+(r<s?6:0);break;case r:l=(s-n)/v+2;break;case s:l=(n-r)/v+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,t=Yn.workingColorSpace){return Yn.fromWorkingColorSpace(wr.copy(this),t),e.r=wr.r,e.g=wr.g,e.b=wr.b,e}getStyle(e=xi){Yn.fromWorkingColorSpace(wr.copy(this),e);let t=wr.r,n=wr.g,r=wr.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(fo),this.setHSL(fo.h+e,fo.s+t,fo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fo),e.getHSL(G0);let n=mp(fo.h,G0.h,t),r=mp(fo.s,G0.s,t),s=mp(fo.l,G0.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wr=new An;An.NAMES=X2;var q3=0,Ba=class extends Ua{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=vc(),this.name="",this.type="Material",this.blending=Qo,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ia,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new An(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qo&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lh&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==go&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$o&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$o&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$o&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_o=class extends Ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new An(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=nm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gi=new ce,W0=new ut,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wp,this.updateRanges=[],this.gpuType=Es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)W0.fromBufferAttribute(this,t),W0.applyMatrix3(e),this.setXY(t,W0.x,W0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix3(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix4(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gi.fromBufferAttribute(this,t),Gi.applyNormalMatrix(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gi.fromBufferAttribute(this,t),Gi.transformDirection(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=iu(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=iu(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=iu(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=iu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=iu(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array),r=Yr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Yr(t,this.array),n=Yr(n,this.array),r=Yr(r,this.array),s=Yr(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wp&&(e.usage=this.usage),e}};var gu=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vu=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wi=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},X3=0,ys=new oi,Dp=new $r,ec=new ce,ls=new vo,ou=new vo,lr=new ce,Qn=class i extends Ua{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X3++}),this.uuid=vc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gm(e)?vu:gu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ys.makeRotationFromQuaternion(e),this.applyMatrix4(ys),this}rotateX(e){return ys.makeRotationX(e),this.applyMatrix4(ys),this}rotateY(e){return ys.makeRotationY(e),this.applyMatrix4(ys),this}rotateZ(e){return ys.makeRotationZ(e),this.applyMatrix4(ys),this}translate(e,t,n){return ys.makeTranslation(e,t,n),this.applyMatrix4(ys),this}scale(e,t,n){return ys.makeScale(e,t,n),this.applyMatrix4(ys),this}lookAt(e){return Dp.lookAt(e),Dp.updateMatrix(),this.applyMatrix4(Dp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ec).negate(),this.translate(ec.x,ec.y,ec.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wi(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ls.setFromBufferAttribute(s),this.morphTargetsRelative?(lr.addVectors(this.boundingBox.min,ls.min),this.boundingBox.expandByPoint(lr),lr.addVectors(this.boundingBox.max,ls.max),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(ls.min),this.boundingBox.expandByPoint(ls.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(e){let n=this.boundingSphere.center;if(ls.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ou.setFromBufferAttribute(o),this.morphTargetsRelative?(lr.addVectors(ls.min,ou.min),ls.expandByPoint(lr),lr.addVectors(ls.max,ou.max),ls.expandByPoint(lr)):(ls.expandByPoint(ou.min),ls.expandByPoint(ou.max))}ls.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)lr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(lr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)lr.fromBufferAttribute(o,f),l&&(ec.fromBufferAttribute(e,f),lr.add(ec)),r=Math.max(r,n.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let ne=0;ne<n.count;ne++)o[ne]=new ce,l[ne]=new ce;let f=new ce,u=new ce,v=new ce,_=new ut,S=new ut,w=new ut,A=new ce,x=new ce;function p(ne,z,L){f.fromBufferAttribute(n,ne),u.fromBufferAttribute(n,z),v.fromBufferAttribute(n,L),_.fromBufferAttribute(s,ne),S.fromBufferAttribute(s,z),w.fromBufferAttribute(s,L),u.sub(f),v.sub(f),S.sub(_),w.sub(_);let Q=1/(S.x*w.y-w.x*S.y);isFinite(Q)&&(A.copy(u).multiplyScalar(w.y).addScaledVector(v,-S.y).multiplyScalar(Q),x.copy(v).multiplyScalar(S.x).addScaledVector(u,-w.x).multiplyScalar(Q),o[ne].add(A),o[z].add(A),o[L].add(A),l[ne].add(x),l[z].add(x),l[L].add(x))}let G=this.groups;G.length===0&&(G=[{start:0,count:e.count}]);for(let ne=0,z=G.length;ne<z;++ne){let L=G[ne],Q=L.start,Ee=L.count;for(let ve=Q,Te=Q+Ee;ve<Te;ve+=3)p(e.getX(ve+0),e.getX(ve+1),e.getX(ve+2))}let U=new ce,I=new ce,ie=new ce,Y=new ce;function ee(ne){ie.fromBufferAttribute(r,ne),Y.copy(ie);let z=o[ne];U.copy(z),U.sub(ie.multiplyScalar(ie.dot(z))).normalize(),I.crossVectors(Y,z);let Q=I.dot(l[ne])<0?-1:1;a.setXYZW(ne,U.x,U.y,U.z,Q)}for(let ne=0,z=G.length;ne<z;++ne){let L=G[ne],Q=L.start,Ee=L.count;for(let ve=Q,Te=Q+Ee;ve<Te;ve+=3)ee(e.getX(ve+0)),ee(e.getX(ve+1)),ee(e.getX(ve+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,S=n.count;_<S;_++)n.setXYZ(_,0,0,0);let r=new ce,s=new ce,a=new ce,o=new ce,l=new ce,f=new ce,u=new ce,v=new ce;if(e)for(let _=0,S=e.count;_<S;_+=3){let w=e.getX(_+0),A=e.getX(_+1),x=e.getX(_+2);r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,x),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,w),l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,x),o.add(u),l.add(u),f.add(u),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(x,f.x,f.y,f.z)}else for(let _=0,S=t.count;_<S;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(_+0,u.x,u.y,u.z),n.setXYZ(_+1,u.x,u.y,u.z),n.setXYZ(_+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,v=o.normalized,_=new f.constructor(l.length*u),S=0,w=0;for(let A=0,x=l.length;A<x;A++){o.isInterleavedBufferAttribute?S=l[A]*o.data.stride+o.offset:S=l[A]*u;for(let p=0;p<u;p++)_[w++]=f[S++]}return new Jt(_,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let u=0,v=f.length;u<v;u++){let _=f[u],S=e(_,n);l.push(S)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let v=0,_=f.length;v<_;v++){let S=f[v];u.push(S.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(t))}let s=e.morphAttributes;for(let f in s){let u=[],v=s[f];for(let _=0,S=v.length;_<S;_++)u.push(v[_].clone(t));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,u=a.length;f<u;f++){let v=a[f];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wg=new oi,Ko=new nl,q0=new xo,qg=new ce,X0=new ce,Z0=new ce,K0=new ce,Fp=new ce,Y0=new ce,Xg=new ce,$0=new ce,Mn=class extends $r{constructor(e=new Qn,t=new _o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Y0.set(0,0,0);for(let l=0,f=s.length;l<f;l++){let u=o[l],v=s[l];u!==0&&(Fp.fromBufferAttribute(v,e),a?Y0.addScaledVector(Fp,u):Y0.addScaledVector(Fp.sub(t),u))}t.add(Y0)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),q0.copy(n.boundingSphere),q0.applyMatrix4(s),Ko.copy(e.ray).recast(e.near),!(q0.containsPoint(Ko.origin)===!1&&(Ko.intersectSphere(q0,qg)===null||Ko.origin.distanceToSquared(qg)>(e.far-e.near)**2))&&(Wg.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(Wg),!(n.boundingBox!==null&&Ko.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ko)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,_=s.groups,S=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,A=_.length;w<A;w++){let x=_[w],p=a[x.materialIndex],G=Math.max(x.start,S.start),U=Math.min(o.count,Math.min(x.start+x.count,S.start+S.count));for(let I=G,ie=U;I<ie;I+=3){let Y=o.getX(I),ee=o.getX(I+1),ne=o.getX(I+2);r=J0(this,p,e,n,f,u,v,Y,ee,ne),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,S.start),A=Math.min(o.count,S.start+S.count);for(let x=w,p=A;x<p;x+=3){let G=o.getX(x),U=o.getX(x+1),I=o.getX(x+2);r=J0(this,a,e,n,f,u,v,G,U,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let w=0,A=_.length;w<A;w++){let x=_[w],p=a[x.materialIndex],G=Math.max(x.start,S.start),U=Math.min(l.count,Math.min(x.start+x.count,S.start+S.count));for(let I=G,ie=U;I<ie;I+=3){let Y=I,ee=I+1,ne=I+2;r=J0(this,p,e,n,f,u,v,Y,ee,ne),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let w=Math.max(0,S.start),A=Math.min(l.count,S.start+S.count);for(let x=w,p=A;x<p;x+=3){let G=x,U=x+1,I=x+2;r=J0(this,a,e,n,f,u,v,G,U,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Z3(i,e,t,n,r,s,a,o){let l;if(e.side===Bi?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===cs,o),l===null)return null;$0.copy(o),$0.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo($0);return f<t.near||f>t.far?null:{distance:f,point:$0.clone(),object:i}}function J0(i,e,t,n,r,s,a,o,l,f){i.getVertexPosition(o,X0),i.getVertexPosition(l,Z0),i.getVertexPosition(f,K0);let u=Z3(i,e,t,n,X0,Z0,K0,Xg);if(u){let v=new ce;mo.getBarycoord(Xg,X0,Z0,K0,v),r&&(u.uv=mo.getInterpolatedAttribute(r,o,l,f,v,new ut)),s&&(u.uv1=mo.getInterpolatedAttribute(s,o,l,f,v,new ut)),a&&(u.normal=mo.getInterpolatedAttribute(a,o,l,f,v,new ce),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let _={a:o,b:l,c:f,normal:new ce,materialIndex:0};mo.getNormal(X0,Z0,K0,_.normal),u.face=_,u.barycoord=v}return u}var Ns=class i extends Qn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],u=[],v=[],_=0,S=0;w("z","y","x",-1,-1,n,t,e,a,s,0),w("z","y","x",1,-1,n,t,-e,a,s,1),w("x","z","y",1,1,e,n,t,r,a,2),w("x","z","y",1,-1,e,n,-t,r,a,3),w("x","y","z",1,-1,e,t,n,r,s,4),w("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new wi(f,3)),this.setAttribute("normal",new wi(u,3)),this.setAttribute("uv",new wi(v,2));function w(A,x,p,G,U,I,ie,Y,ee,ne,z){let L=I/ee,Q=ie/ne,Ee=I/2,ve=ie/2,Te=Y/2,$=ee+1,ye=ne+1,We=0,oe=0,Ke=new ce;for(let st=0;st<ye;st++){let Re=st*Q-ve;for(let Gt=0;Gt<$;Gt++){let Zt=Gt*L-Ee;Ke[A]=Zt*G,Ke[x]=Re*U,Ke[p]=Te,f.push(Ke.x,Ke.y,Ke.z),Ke[A]=0,Ke[x]=0,Ke[p]=Y>0?1:-1,u.push(Ke.x,Ke.y,Ke.z),v.push(Gt/ee),v.push(1-st/ne),We+=1}}for(let st=0;st<ne;st++)for(let Re=0;Re<ee;Re++){let Gt=_+Re+$*st,Zt=_+Re+$*(st+1),Ce=_+(Re+1)+$*(st+1),Xe=_+(Re+1)+$*st;l.push(Gt,Zt,Xe),l.push(Zt,Ce,Xe),oe+=6}o.addGroup(S,oe,z),S+=oe,_+=We}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ar(i){let e={};for(let t=0;t<i.length;t++){let n=dl(i[t]);for(let r in n)e[r]=n[r]}return e}function K3(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yn.workingColorSpace}var Oa={clone:dl,merge:Ar},Y3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ba{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y3,this.fragmentShader=$3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dl(e.uniforms),this.uniformsGroups=K3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xu=class extends $r{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oi,this.projectionMatrix=new oi,this.projectionMatrixInverse=new oi,this.coordinateSystem=na}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},po=new ce,Zg=new ut,Kg=new ut,Er=class extends xu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(pp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){po.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(po.x,po.y).multiplyScalar(-e/po.z),po.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(po.x,po.y).multiplyScalar(-e/po.z)}getViewSize(e,t){return this.getViewBounds(e,Zg,Kg),t.subVectors(Kg,Zg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tc=-90,nc=1,cc=class extends $r{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Er(tc,nc,e,t);r.layers=this.layers,this.add(r);let s=new Er(tc,nc,e,t);s.layers=this.layers,this.add(s);let a=new Er(tc,nc,e,t);a.layers=this.layers,this.add(a);let o=new Er(tc,nc,e,t);o.layers=this.layers,this.add(o);let l=new Er(tc,nc,e,t);l.layers=this.layers,this.add(l);let f=new Er(tc,nc,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===na)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===du)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,u]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,f),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,_,S),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},_u=class extends $i{constructor(e,t,n,r,s,a,o,l,f,u){e=e!==void 0?e:[],t=t!==void 0?t:cl,super(e,t,n,r,s,a,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _u(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ns(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:dl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bi,blending:ks});s.uniforms.tEquirect.value=t;let a=new Mn(r,s),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=cr),new cc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var il=class extends $r{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var yo=class extends $i{constructor(e=null,t=1,n=1,r,s,a,o,l,f=Tr,u=Tr,v,_){super(null,a,o,l,f,u,r,s,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yu=class extends Jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var zp=new ce,J3=new ce,Q3=new zn,Ms=class{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zp.subVectors(n,t).cross(J3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zp),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q3.getNormalMatrix(e),r=this.coplanarPoint(zp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yo=new xo,Q0=new ce,Mu=class{constructor(e=new Ms,t=new Ms,n=new Ms,r=new Ms,s=new Ms,a=new Ms){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=na){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],f=r[4],u=r[5],v=r[6],_=r[7],S=r[8],w=r[9],A=r[10],x=r[11],p=r[12],G=r[13],U=r[14],I=r[15];if(n[0].setComponents(l-s,_-f,x-S,I-p).normalize(),n[1].setComponents(l+s,_+f,x+S,I+p).normalize(),n[2].setComponents(l+a,_+u,x+w,I+G).normalize(),n[3].setComponents(l-a,_-u,x-w,I-G).normalize(),n[4].setComponents(l-o,_-v,x-A,I-U).normalize(),t===na)n[5].setComponents(l+o,_+v,x+A,I+U).normalize();else if(t===du)n[5].setComponents(o,v,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yo)}intersectsSprite(e){return Yo.center.set(0,0,0),Yo.radius=.7071067811865476,Yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Q0.x=r.normal.x>0?e.max.x:e.min.x,Q0.y=r.normal.y>0?e.max.y:e.min.y,Q0.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Q0)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mh=class extends Ba{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new An(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gh=new ce,vh=new ce,Yg=new oi,lu=new nl,j0=new xo,Up=new ce,$g=new ce,xh=class extends $r{constructor(e=new Qn,t=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)gh.fromBufferAttribute(t,r-1),vh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gh.distanceTo(vh);e.setAttribute("lineDistance",new wi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),j0.copy(n.boundingSphere),j0.applyMatrix4(r),j0.radius+=s,e.ray.intersectsSphere(j0)===!1)return;Yg.copy(r).invert(),lu.copy(e.ray).applyMatrix4(Yg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=this.isLineSegments?2:1,u=n.index,_=n.attributes.position;if(u!==null){let S=Math.max(0,a.start),w=Math.min(u.count,a.start+a.count);for(let A=S,x=w-1;A<x;A+=f){let p=u.getX(A),G=u.getX(A+1),U=eh(this,e,lu,l,p,G);U&&t.push(U)}if(this.isLineLoop){let A=u.getX(w-1),x=u.getX(S),p=eh(this,e,lu,l,A,x);p&&t.push(p)}}else{let S=Math.max(0,a.start),w=Math.min(_.count,a.start+a.count);for(let A=S,x=w-1;A<x;A+=f){let p=eh(this,e,lu,l,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=eh(this,e,lu,l,w-1,S);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function eh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(gh.fromBufferAttribute(a,r),vh.fromBufferAttribute(a,s),t.distanceSqToSegment(gh,vh,Up,$g)>n)return;Up.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Up);if(!(l<e.near||l>e.far))return{distance:l,point:$g.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Jg=new ce,Qg=new ce,Na=class extends xh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Jg.fromBufferAttribute(t,r),Qg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Jg.distanceTo(Qg);e.setAttribute("lineDistance",new wi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _h=class extends Ba{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new An(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jg=new oi,qp=new nl,th=new xo,nh=new ce,Mo=class extends $r{constructor(e=new Qn,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(r),th.radius+=s,e.ray.intersectsSphere(th)===!1)return;jg.copy(r).invert(),qp.copy(e.ray).applyMatrix4(jg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=n.index,v=n.attributes.position;if(f!==null){let _=Math.max(0,a.start),S=Math.min(f.count,a.start+a.count);for(let w=_,A=S;w<A;w++){let x=f.getX(w);nh.fromBufferAttribute(v,x),e2(nh,x,l,r,e,t,this)}}else{let _=Math.max(0,a.start),S=Math.min(v.count,a.start+a.count);for(let w=_,A=S;w<A;w++)nh.fromBufferAttribute(v,w),e2(nh,w,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function e2(i,e,t,n,r,s,a){let o=qp.distanceSqToPoint(i);if(o<t){let l=new ce;qp.closestPointToPoint(i,l),l.applyMatrix4(n);let f=r.ray.origin.distanceTo(l);if(f<r.near||f>r.far)return;s.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends $r{constructor(){super(),this.isGroup=!0,this.type="Group"}},bu=class extends $i{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:cr,this.magFilter=s!==void 0?s:cr,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Su=class extends $i{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},wu=class extends $i{constructor(e,t,n,r,s,a,o,l,f,u=Jo){if(u!==Jo&&u!==el)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Jo&&(n=Ao),n===void 0&&u===el&&(n=hl),super(null,r,s,a,o,l,u,n,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tr,this.minFilter=l!==void 0?l:Tr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},us=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-a,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],_=n[r+1]-u,S=(a-u)/_;return(r+S)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ut:new ce);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ce,r=[],s=[],a=[],o=new ce,l=new oi;for(let S=0;S<=e;S++){let w=S/e;r[S]=this.getTangentAt(w,new ce)}s[0]=new ce,a[0]=new ce;let f=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),_=Math.abs(r[0].z);u<=f&&(f=u,n.set(1,0,0)),v<=f&&(f=v,n.set(0,1,0)),_<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let S=1;S<=e;S++){if(s[S]=s[S-1].clone(),a[S]=a[S-1].clone(),o.crossVectors(r[S-1],r[S]),o.length()>Number.EPSILON){o.normalize();let w=Math.acos(Xn(r[S-1].dot(r[S]),-1,1));s[S].applyMatrix4(l.makeRotationAxis(o,w))}a[S].crossVectors(r[S],s[S])}if(t===!0){let S=Math.acos(Xn(s[0].dot(s[e]),-1,1));S/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(S=-S);for(let w=1;w<=e;w++)s[w].applyMatrix4(l.makeRotationAxis(r[w],S*w)),a[w].crossVectors(r[w],s[w])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hc=class extends us{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ut){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=l-this.aX,S=f-this.aY;l=_*u-S*v+this.aX,f=_*v+S*u+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yh=class extends hc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xm(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,f){r(a,o,f*(o-s),f*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,f,u,v){let _=(a-s)/f-(o-s)/(f+u)+(o-a)/u,S=(o-a)/u-(l-a)/(u+v)+(l-o)/v;_*=u,S*=u,r(a,o,_,S)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var ih=new ce,Bp=new xm,Np=new xm,kp=new xm,Mh=class extends us{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ce){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let f,u;this.closed||o>0?f=r[(o-1)%s]:(ih.subVectors(r[0],r[1]).add(r[0]),f=ih);let v=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(ih.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ih),this.curveType==="centripetal"||this.curveType==="chordal"){let S=this.curveType==="chordal"?.5:.25,w=Math.pow(f.distanceToSquared(v),S),A=Math.pow(v.distanceToSquared(_),S),x=Math.pow(_.distanceToSquared(u),S);A<1e-4&&(A=1),w<1e-4&&(w=A),x<1e-4&&(x=A),Bp.initNonuniformCatmullRom(f.x,v.x,_.x,u.x,w,A,x),Np.initNonuniformCatmullRom(f.y,v.y,_.y,u.y,w,A,x),kp.initNonuniformCatmullRom(f.z,v.z,_.z,u.z,w,A,x)}else this.curveType==="catmullrom"&&(Bp.initCatmullRom(f.x,v.x,_.x,u.x,this.tension),Np.initCatmullRom(f.y,v.y,_.y,u.y,this.tension),kp.initCatmullRom(f.z,v.z,_.z,u.z,this.tension));return n.set(Bp.calc(l),Np.calc(l),kp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function t2(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function j3(i,e){let t=1-i;return t*t*e}function e_(i,e){return 2*(1-i)*i*e}function t_(i,e){return i*i*e}function cu(i,e,t,n){return j3(i,e)+e_(i,t)+t_(i,n)}function n_(i,e){let t=1-i;return t*t*t*e}function i_(i,e){let t=1-i;return 3*t*t*i*e}function r_(i,e){return 3*(1-i)*i*i*e}function s_(i,e){return i*i*i*e}function uu(i,e,t,n,r){return n_(i,e)+i_(i,t)+r_(i,n)+s_(i,r)}var Eu=class extends us{constructor(e=new ut,t=new ut,n=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ut){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(uu(e,r.x,s.x,a.x,o.x),uu(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends us{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(uu(e,r.x,s.x,a.x,o.x),uu(e,r.y,s.y,a.y,o.y),uu(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends us{constructor(e=new ut,t=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ut){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ut){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends us{constructor(e=new ce,t=new ce){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends us{constructor(e=new ut,t=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ut){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(cu(e,r.x,s.x,a.x),cu(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends us{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(cu(e,r.x,s.x,a.x),cu(e,r.y,s.y,a.y),cu(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends us{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ut){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],f=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(t2(o,l.x,f.x,u.x,v.x),t2(o,l.y,f.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ut().fromArray(r))}return this}},Xp=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:Mh,CubicBezierCurve:Eu,CubicBezierCurve3:bh,EllipseCurve:hc,LineCurve:Tu,LineCurve3:Sh,QuadraticBezierCurve:Au,QuadraticBezierCurve3:wh,SplineCurve:Ru}),Eh=class extends us{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let f=0;f<l.length;f++){let u=l[f];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Xp[r.type]().fromJSON(r))}return this}},Cu=class extends Eh{constructor(e){super(),this.type="Path",this.currentPoint=new ut,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tu(this.currentPoint.clone(),new ut(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Au(this.currentPoint.clone(),new ut(e,t),new ut(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Eu(this.currentPoint.clone(),new ut(e,t),new ut(n,r),new ut(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let f=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+f,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let f=new hc(e,t,n,r,s,a,o,l);if(this.curves.length>0){let v=f.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(f);let u=f.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var rl=class extends Cu{constructor(e){super(e),this.uuid=vc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Cu().fromJSON(r))}return this}},a_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Z2(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,f,u,v,_,S;if(n&&(s=h_(i,e,s,t)),i.length>80*t){o=f=i[0],l=u=i[1];for(let w=t;w<r;w+=t)v=i[w],_=i[w+1],v<o&&(o=v),_<l&&(l=_),v>f&&(f=v),_>u&&(u=_);S=Math.max(f-o,u-l),S=S!==0?32767/S:0}return Pu(s,a,t,o,l,S,0),a}};function Z2(i,e,t,n,r){let s,a;if(r===b_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=n2(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=n2(s,i[s],i[s+1],a);return a&&If(a,a.next)&&(Iu(a),a=a.next),a}function sl(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(If(t,t.next)||Li(t.prev,t,t.next)===0)){if(Iu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pu(i,e,t,n,r,s,a){if(!i)return;!a&&s&&g_(i,n,r,s);let o=i,l,f;for(;i.prev!==i.next;){if(l=i.prev,f=i.next,s?l_(i,n,r,s):o_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(f.i/t|0),Iu(i),i=f.next,o=f.next;continue}if(i=f,i===o){a?a===1?(i=c_(sl(i),e,t),Pu(i,e,t,n,r,s,2)):a===2&&u_(i,e,t,n,r,s):Pu(sl(i),e,t,n,r,s,1);break}}}function o_(i){let e=i.prev,t=i,n=i.next;if(Li(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,f=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<l?o<f?o:f:l<f?l:f,_=r>s?r>a?r:a:s>a?s:a,S=o>l?o>f?o:f:l>f?l:f,w=n.next;for(;w!==e;){if(w.x>=u&&w.x<=_&&w.y>=v&&w.y<=S&&ic(r,o,s,l,a,f,w.x,w.y)&&Li(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function l_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Li(r,s,a)>=0)return!1;let o=r.x,l=s.x,f=a.x,u=r.y,v=s.y,_=a.y,S=o<l?o<f?o:f:l<f?l:f,w=u<v?u<_?u:_:v<_?v:_,A=o>l?o>f?o:f:l>f?l:f,x=u>v?u>_?u:_:v>_?v:_,p=Zp(S,w,e,t,n),G=Zp(A,x,e,t,n),U=i.prevZ,I=i.nextZ;for(;U&&U.z>=p&&I&&I.z<=G;){if(U.x>=S&&U.x<=A&&U.y>=w&&U.y<=x&&U!==r&&U!==a&&ic(o,u,l,v,f,_,U.x,U.y)&&Li(U.prev,U,U.next)>=0||(U=U.prevZ,I.x>=S&&I.x<=A&&I.y>=w&&I.y<=x&&I!==r&&I!==a&&ic(o,u,l,v,f,_,I.x,I.y)&&Li(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;U&&U.z>=p;){if(U.x>=S&&U.x<=A&&U.y>=w&&U.y<=x&&U!==r&&U!==a&&ic(o,u,l,v,f,_,U.x,U.y)&&Li(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;I&&I.z<=G;){if(I.x>=S&&I.x<=A&&I.y>=w&&I.y<=x&&I!==r&&I!==a&&ic(o,u,l,v,f,_,I.x,I.y)&&Li(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function c_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!If(r,s)&&K2(r,n,n.next,s)&&Lu(r,s)&&Lu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Iu(n),Iu(n.next),n=i=s),n=n.next}while(n!==i);return sl(n)}function u_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&__(a,o)){let l=Y2(a,o);a=sl(a,a.next),l=sl(l,l.next),Pu(a,e,t,n,r,s,0),Pu(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function h_(i,e,t,n){let r=[],s,a,o,l,f;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,f=Z2(i,o,l,n,!1),f===f.next&&(f.steiner=!0),r.push(x_(f));for(r.sort(f_),s=0;s<r.length;s++)t=d_(r[s],t);return t}function f_(i,e){return i.x-e.x}function d_(i,e){let t=p_(i,e);if(!t)return e;let n=Y2(t,i);return sl(n,n.next),sl(t,t.next)}function p_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,f=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ic(a<f?s:n,a,l,f,a<f?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Lu(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&m_(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function m_(i,e){return Li(i.prev,i,e.prev)<0&&Li(e.next,i,i.next)<0}function g_(i,e,t,n){let r=i;do r.z===0&&(r.z=Zp(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,v_(r)}function v_(i){let e,t,n,r,s,a,o,l,f=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<f&&(o++,n=n.nextZ,!!n);e++);for(l=f;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,f*=2}while(a>1);return i}function Zp(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function x_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ic(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function __(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y_(i,e)&&(Lu(i,e)&&Lu(e,i)&&M_(i,e)&&(Li(i.prev,i,e.prev)||Li(i,e.prev,e))||If(i,e)&&Li(i.prev,i,i.next)>0&&Li(e.prev,e,e.next)>0)}function Li(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function If(i,e){return i.x===e.x&&i.y===e.y}function K2(i,e,t,n){let r=sh(Li(i,e,t)),s=sh(Li(i,e,n)),a=sh(Li(t,n,i)),o=sh(Li(t,n,e));return!!(r!==s&&a!==o||r===0&&rh(i,t,e)||s===0&&rh(i,n,e)||a===0&&rh(t,i,n)||o===0&&rh(t,e,n))}function rh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sh(i){return i>0?1:i<0?-1:0}function y_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&K2(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lu(i,e){return Li(i.prev,i,i.next)<0?Li(i,e,i.next)>=0&&Li(i,i.prev,e)>=0:Li(i,e,i.prev)<0||Li(i,i.next,e)<0}function M_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Y2(i,e){let t=new Kp(i.i,i.x,i.y),n=new Kp(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function n2(i,e,t,n){let r=new Kp(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Iu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kp(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var sc=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];i2(e),r2(n,e);let a=e.length;t.forEach(i2);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,r2(n,t[l]);let o=a_.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function i2(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function r2(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fc=class i extends Qn{constructor(e=new rl([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let f=e[o];a(f)}this.setAttribute("position",new wi(r,3)),this.setAttribute("uv",new wi(s,2)),this.computeVertexNormals();function a(o){let l=[],f=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,S=t.bevelThickness!==void 0?t.bevelThickness:.2,w=t.bevelSize!==void 0?t.bevelSize:S-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,G=t.UVGenerator!==void 0?t.UVGenerator:S_,U,I=!1,ie,Y,ee,ne;p&&(U=p.getSpacedPoints(u),I=!0,_=!1,ie=p.computeFrenetFrames(u,!1),Y=new ce,ee=new ce,ne=new ce),_||(x=0,S=0,w=0,A=0);let z=o.extractPoints(f),L=z.shape,Q=z.holes;if(!sc.isClockWise(L)){L=L.reverse();for(let Pe=0,nt=Q.length;Pe<nt;Pe++){let V=Q[Pe];sc.isClockWise(V)&&(Q[Pe]=V.reverse())}}let ve=sc.triangulateShape(L,Q),Te=L;for(let Pe=0,nt=Q.length;Pe<nt;Pe++){let V=Q[Pe];L=L.concat(V)}function $(Pe,nt,V){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Pe.clone().addScaledVector(nt,V)}let ye=L.length,We=ve.length;function oe(Pe,nt,V){let pt,qe,Lt,ot=Pe.x-nt.x,Qt=Pe.y-nt.y,ze=V.x-Pe.x,F=V.y-Pe.y,C=ot*ot+Qt*Qt,te=ot*F-Qt*ze;if(Math.abs(te)>Number.EPSILON){let be=Math.sqrt(C),Ve=Math.sqrt(ze*ze+F*F),He=nt.x-Qt/be,Tt=nt.y+ot/be,yt=V.x-F/Ve,xt=V.y+ze/Ve,Pn=((yt-He)*F-(xt-Tt)*ze)/(ot*F-Qt*ze);pt=He+ot*Pn-Pe.x,qe=Tt+Qt*Pn-Pe.y;let Qe=pt*pt+qe*qe;if(Qe<=2)return new ut(pt,qe);Lt=Math.sqrt(Qe/2)}else{let be=!1;ot>Number.EPSILON?ze>Number.EPSILON&&(be=!0):ot<-Number.EPSILON?ze<-Number.EPSILON&&(be=!0):Math.sign(Qt)===Math.sign(F)&&(be=!0),be?(pt=-Qt,qe=ot,Lt=Math.sqrt(C)):(pt=ot,qe=Qt,Lt=Math.sqrt(C/2))}return new ut(pt/Lt,qe/Lt)}let Ke=[];for(let Pe=0,nt=Te.length,V=nt-1,pt=Pe+1;Pe<nt;Pe++,V++,pt++)V===nt&&(V=0),pt===nt&&(pt=0),Ke[Pe]=oe(Te[Pe],Te[V],Te[pt]);let st=[],Re,Gt=Ke.concat();for(let Pe=0,nt=Q.length;Pe<nt;Pe++){let V=Q[Pe];Re=[];for(let pt=0,qe=V.length,Lt=qe-1,ot=pt+1;pt<qe;pt++,Lt++,ot++)Lt===qe&&(Lt=0),ot===qe&&(ot=0),Re[pt]=oe(V[pt],V[Lt],V[ot]);st.push(Re),Gt=Gt.concat(Re)}for(let Pe=0;Pe<x;Pe++){let nt=Pe/x,V=S*Math.cos(nt*Math.PI/2),pt=w*Math.sin(nt*Math.PI/2)+A;for(let qe=0,Lt=Te.length;qe<Lt;qe++){let ot=$(Te[qe],Ke[qe],pt);je(ot.x,ot.y,-V)}for(let qe=0,Lt=Q.length;qe<Lt;qe++){let ot=Q[qe];Re=st[qe];for(let Qt=0,ze=ot.length;Qt<ze;Qt++){let F=$(ot[Qt],Re[Qt],pt);je(F.x,F.y,-V)}}}let Zt=w+A;for(let Pe=0;Pe<ye;Pe++){let nt=_?$(L[Pe],Gt[Pe],Zt):L[Pe];I?(ee.copy(ie.normals[0]).multiplyScalar(nt.x),Y.copy(ie.binormals[0]).multiplyScalar(nt.y),ne.copy(U[0]).add(ee).add(Y),je(ne.x,ne.y,ne.z)):je(nt.x,nt.y,0)}for(let Pe=1;Pe<=u;Pe++)for(let nt=0;nt<ye;nt++){let V=_?$(L[nt],Gt[nt],Zt):L[nt];I?(ee.copy(ie.normals[Pe]).multiplyScalar(V.x),Y.copy(ie.binormals[Pe]).multiplyScalar(V.y),ne.copy(U[Pe]).add(ee).add(Y),je(ne.x,ne.y,ne.z)):je(V.x,V.y,v/u*Pe)}for(let Pe=x-1;Pe>=0;Pe--){let nt=Pe/x,V=S*Math.cos(nt*Math.PI/2),pt=w*Math.sin(nt*Math.PI/2)+A;for(let qe=0,Lt=Te.length;qe<Lt;qe++){let ot=$(Te[qe],Ke[qe],pt);je(ot.x,ot.y,v+V)}for(let qe=0,Lt=Q.length;qe<Lt;qe++){let ot=Q[qe];Re=st[qe];for(let Qt=0,ze=ot.length;Qt<ze;Qt++){let F=$(ot[Qt],Re[Qt],pt);I?je(F.x,F.y+U[u-1].y,U[u-1].x+V):je(F.x,F.y,v+V)}}}Ce(),Xe();function Ce(){let Pe=r.length/3;if(_){let nt=0,V=ye*nt;for(let pt=0;pt<We;pt++){let qe=ve[pt];kt(qe[2]+V,qe[1]+V,qe[0]+V)}nt=u+x*2,V=ye*nt;for(let pt=0;pt<We;pt++){let qe=ve[pt];kt(qe[0]+V,qe[1]+V,qe[2]+V)}}else{for(let nt=0;nt<We;nt++){let V=ve[nt];kt(V[2],V[1],V[0])}for(let nt=0;nt<We;nt++){let V=ve[nt];kt(V[0]+ye*u,V[1]+ye*u,V[2]+ye*u)}}n.addGroup(Pe,r.length/3-Pe,0)}function Xe(){let Pe=r.length/3,nt=0;et(Te,nt),nt+=Te.length;for(let V=0,pt=Q.length;V<pt;V++){let qe=Q[V];et(qe,nt),nt+=qe.length}n.addGroup(Pe,r.length/3-Pe,1)}function et(Pe,nt){let V=Pe.length;for(;--V>=0;){let pt=V,qe=V-1;qe<0&&(qe=Pe.length-1);for(let Lt=0,ot=u+x*2;Lt<ot;Lt++){let Qt=ye*Lt,ze=ye*(Lt+1),F=nt+pt+Qt,C=nt+qe+Qt,te=nt+qe+ze,be=nt+pt+ze;Ft(F,C,te,be)}}}function je(Pe,nt,V){l.push(Pe),l.push(nt),l.push(V)}function kt(Pe,nt,V){an(Pe),an(nt),an(V);let pt=r.length/3,qe=G.generateTopUV(n,r,pt-3,pt-2,pt-1);_n(qe[0]),_n(qe[1]),_n(qe[2])}function Ft(Pe,nt,V,pt){an(Pe),an(nt),an(pt),an(nt),an(V),an(pt);let qe=r.length/3,Lt=G.generateSideWallUV(n,r,qe-6,qe-3,qe-2,qe-1);_n(Lt[0]),_n(Lt[1]),_n(Lt[3]),_n(Lt[1]),_n(Lt[2]),_n(Lt[3])}function an(Pe){r.push(l[Pe*3+0]),r.push(l[Pe*3+1]),r.push(l[Pe*3+2])}function _n(Pe){s.push(Pe.x),s.push(Pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return w_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xp[r.type]().fromJSON(r)),new i(n,e.options)}},S_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],f=e[r*3],u=e[r*3+1];return[new ut(s,a),new ut(o,l),new ut(f,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],f=e[n*3],u=e[n*3+1],v=e[n*3+2],_=e[r*3],S=e[r*3+1],w=e[r*3+2],A=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-f)?[new ut(a,1-l),new ut(f,1-v),new ut(_,1-w),new ut(A,1-p)]:[new ut(o,1-l),new ut(u,1-v),new ut(S,1-w),new ut(x,1-p)]}};function w_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gi=class i extends Qn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,u=l+1,v=e/o,_=t/l,S=[],w=[],A=[],x=[];for(let p=0;p<u;p++){let G=p*_-a;for(let U=0;U<f;U++){let I=U*v-s;w.push(I,-G,0),A.push(0,0,1),x.push(U/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let G=0;G<o;G++){let U=G+f*p,I=G+f*(p+1),ie=G+1+f*(p+1),Y=G+1+f*p;S.push(U,I,Y),S.push(I,ie,Y)}this.setIndex(S),this.setAttribute("position",new wi(w,3)),this.setAttribute("normal",new wi(A,3)),this.setAttribute("uv",new wi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bo=class i extends Qn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,u=[],v=new ce,_=new ce,S=[],w=[],A=[],x=[];for(let p=0;p<=n;p++){let G=[],U=p/n,I=0;p===0&&a===0?I=.5/t:p===n&&l===Math.PI&&(I=-.5/t);for(let ie=0;ie<=t;ie++){let Y=ie/t;v.x=-e*Math.cos(r+Y*s)*Math.sin(a+U*o),v.y=e*Math.cos(a+U*o),v.z=e*Math.sin(r+Y*s)*Math.sin(a+U*o),w.push(v.x,v.y,v.z),_.copy(v).normalize(),A.push(_.x,_.y,_.z),x.push(Y+I,1-U),G.push(f++)}u.push(G)}for(let p=0;p<n;p++)for(let G=0;G<t;G++){let U=u[p][G+1],I=u[p][G],ie=u[p+1][G],Y=u[p+1][G+1];(p!==0||a>0)&&S.push(U,I,Y),(p!==n-1||l<Math.PI)&&S.push(I,ie,Y)}this.setIndex(S),this.setAttribute("position",new wi(w,3)),this.setAttribute("normal",new wi(A,3)),this.setAttribute("uv",new wi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Du=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Th=class extends Ba{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends Ba{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ah(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var al=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends al{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hp:s=e,o=2*t-n;break;case Vp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hp:a=e,l=2*n-t;break;case Vp:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,u=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,S=this._weightNext,w=(n-t)/(r-t),A=w*w,x=A*w,p=-_*x+2*_*A-_*w,G=(1+_)*x+(-1.5-2*_)*A+(-.5+_)*w+1,U=(-1-S)*x+(1.5+S)*A+.5*w,I=S*x-S*A;for(let ie=0;ie!==o;++ie)s[ie]=p*a[u+ie]+G*a[f+ie]+U*a[l+ie]+I*a[v+ie];return s}},Ch=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(n-t)/(r-t),v=1-u;for(let _=0;_!==o;++_)s[_]=a[f+_]*v+a[l+_]*u;return s}},Ph=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ss=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ah(t,this.TimeBufferType),this.values=ah(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ah(e.times,Array),values:ah(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hu:t=this.InterpolantFactoryMethodDiscrete;break;case uh:t=this.InterpolantFactoryMethodLinear;break;case oh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hu;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&E_(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let v=o*n,_=v-n,S=v+n;for(let w=0;w!==n;++w){let A=t[v+w];if(A!==t[_+w]||A!==t[S+w]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let v=o*n,_=a*n;for(let S=0;S!==n;++S)t[_+S]=t[v+S]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ss.prototype.TimeBufferType=Float32Array;Ss.prototype.ValueBufferType=Float32Array;Ss.prototype.DefaultInterpolation=uh;var So=class extends Ss{constructor(e,t,n){super(e,t,n)}};So.prototype.ValueTypeName="bool";So.prototype.ValueBufferType=Array;So.prototype.DefaultInterpolation=hu;So.prototype.InterpolantFactoryMethodLinear=void 0;So.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends Ss{};Lh.prototype.ValueTypeName="color";var Ih=class extends Ss{};Ih.prototype.ValueTypeName="number";var Dh=class extends al{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let u=f+o;f!==u;f+=4)mi.slerpFlat(s,0,a,f-o,a,f,l);return s}},Fu=class extends Ss{InterpolantFactoryMethodLinear(e){return new Dh(this.times,this.values,this.getValueSize(),e)}};Fu.prototype.ValueTypeName="quaternion";Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Ss{constructor(e,t,n){super(e,t,n)}};wo.prototype.ValueTypeName="string";wo.prototype.ValueBufferType=Array;wo.prototype.DefaultInterpolation=hu;wo.prototype.InterpolantFactoryMethodLinear=void 0;wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends Ss{};Fh.prototype.ValueTypeName="vector";var Yp={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zh=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,v){return f.push(u,v),this},this.removeHandler=function(u){let v=f.indexOf(u);return v!==-1&&f.splice(v,2),this},this.getHandler=function(u){for(let v=0,_=f.length;v<_;v+=2){let S=f[v],w=f[v+1];if(S.global&&(S.lastIndex=0),S.test(u))return w}return null}}},$2=new zh,dc=class{constructor(e){this.manager=e!==void 0?e:$2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uh=class extends dc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yp.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=oc("img");function l(){u(),Yp.add(e,this),t&&t(this),s.manager.itemEnd(e)}function f(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",f,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ol=class extends dc{constructor(e){super(e)}load(e,t,n,r){let s=new $i,a=new Uh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var pc=class extends xu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zu=class extends Qn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bh=class extends Er{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ll=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=s2(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=s2();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function s2(){return performance.now()}var _m="\\[\\]\\.:\\/",T_=new RegExp("["+_m+"]","g"),ym="[^"+_m+"]",A_="[^"+_m.replace("\\.","")+"]",R_=/((?:WC+[\/:])*)/.source.replace("WC",ym),C_=/(WCOD+)?/.source.replace("WCOD",A_),P_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ym),L_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ym),I_=new RegExp("^"+R_+C_+P_+L_+"$"),D_=["material","materials","bones","map"],$p=class{constructor(e,t,n){let r=n||Si.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Si=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){let t=I_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);D_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Si.Composite=$p;Si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Si.prototype.GetterByBindingType=[Si.prototype._getValue_direct,Si.prototype._getValue_array,Si.prototype._getValue_arrayElement,Si.prototype._getValue_toArray];Si.prototype.SetterByBindingTypeAndVersioning=[[Si.prototype._setValue_direct,Si.prototype._setValue_direct_setNeedsUpdate,Si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_array,Si.prototype._setValue_array_setNeedsUpdate,Si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_arrayElement,Si.prototype._setValue_arrayElement_setNeedsUpdate,Si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Si.prototype._setValue_fromArray,Si.prototype._setValue_fromArray_setNeedsUpdate,Si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nw=new Float32Array(1);var a2=new oi,Uu=class{constructor(e,t,n=0,r=1/0){this.ray=new nl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return a2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a2),this}intersectObject(e,t=!0,n=[]){return Jp(e,this,n,t),n.sort(o2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Jp(e[r],this,n,t);return n.sort(o2),n}};function o2(i,e){return i.distance-e.distance}function Jp(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Jp(s[a],e,t,!0)}}function Mm(i,e,t,n){let r=F_(n);switch(t){case om:return i*e;case cm:return i*e;case um:return i*e*2;case hm:return i*e/r.components*r.byteLength;case nf:return i*e/r.components*r.byteLength;case fm:return i*e*2/r.components*r.byteLength;case rf:return i*e*2/r.components*r.byteLength;case lm:return i*e*3/r.components*r.byteLength;case Qr:return i*e*4/r.components*r.byteLength;case sf:return i*e*4/r.components*r.byteLength;case ku:case Ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case of:case cf:return Math.max(i,16)*Math.max(e,8)/4;case af:case lf:return Math.max(i,8)*Math.max(e,8)/2;case uf:case hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ff:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _f:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gu:case Af:case Rf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dm:case Cf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pf:case Lf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F_(i){switch(i){case sa:case rm:return{byteLength:1,components:1};case gc:case sm:case ur:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case Ao:case jh:case Es:return{byteLength:4,components:1};case am:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function yv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function B_(i){let e=new WeakMap;function t(o,l){let f=o.array,u=o.usage,v=f.byteLength,_=i.createBuffer();i.bindBuffer(l,_),i.bufferData(l,f,u),o.onUploadCallback();let S;if(f instanceof Float32Array)S=i.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?S=i.HALF_FLOAT:S=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=i.SHORT;else if(f instanceof Uint32Array)S=i.UNSIGNED_INT;else if(f instanceof Int32Array)S=i.INT;else if(f instanceof Int8Array)S=i.BYTE;else if(f instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,l,f){let u=l.array,v=l.updateRanges;if(i.bindBuffer(f,o),v.length===0)i.bufferSubData(f,0,u);else{v.sort((S,w)=>S.start-w.start);let _=0;for(let S=1;S<v.length;S++){let w=v[_],A=v[S];A.start<=w.start+w.count+1?w.count=Math.max(w.count,A.start+A.count-w.start):(++_,v[_]=A)}v.length=_+1;for(let S=0,w=v.length;S<w;S++){let A=v[S];i.bufferSubData(f,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,t(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,l),f.version=o.version}}return{get:r,remove:s,update:a}}var N_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,O_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W_=`#ifdef USE_AOMAP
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
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X_=`#ifdef USE_BATCHING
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
#endif`,Z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ly=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,py="gl_FragColor = linearToOutputTexel( gl_FragColor );",my=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cy=`uniform bool receiveShadow;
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
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zy=`PhysicalMaterial material;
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
#endif`,Uy=`struct PhysicalMaterial {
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
}`,By=`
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zy=`#if defined( USE_POINTS_UV )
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
#endif`,Ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,eM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aM=`#ifdef USE_NORMALMAP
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
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bM=`float getShadowMask() {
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
}`,SM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TM=`#ifdef USE_SKINNING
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
#endif`,AM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#ifdef USE_TRANSMISSION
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NM=`uniform sampler2D t2D;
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GM=`#include <common>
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
}`,WM=`#if DEPTH_PACKING == 3200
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
}`,qM=`#define DISTANCE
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
}`,XM=`#define DISTANCE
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
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`uniform float scale;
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
}`,$M=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,QM=`uniform vec3 diffuse;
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
}`,jM=`#define LAMBERT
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
}`,eb=`#define LAMBERT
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
}`,tb=`#define MATCAP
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
}`,nb=`#define MATCAP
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
}`,ib=`#define NORMAL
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
}`,rb=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,ab=`#define PHONG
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
}`,ob=`#define STANDARD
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
}`,lb=`#define STANDARD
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
}`,cb=`#define TOON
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
}`,ub=`#define TOON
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
}`,hb=`uniform float size;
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,pb=`uniform vec3 color;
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
}`,mb=`uniform float rotation;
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
}`,gb=`uniform vec3 diffuse;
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
}`,On={alphahash_fragment:N_,alphahash_pars_fragment:k_,alphamap_fragment:O_,alphamap_pars_fragment:H_,alphatest_fragment:V_,alphatest_pars_fragment:G_,aomap_fragment:W_,aomap_pars_fragment:q_,batching_pars_vertex:X_,batching_vertex:Z_,begin_vertex:K_,beginnormal_vertex:Y_,bsdfs:$_,iridescence_fragment:J_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:j_,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ty,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:ry,color_pars_vertex:sy,color_vertex:ay,common:oy,cube_uv_reflection_fragment:ly,defaultnormal_vertex:cy,displacementmap_pars_vertex:uy,displacementmap_vertex:hy,emissivemap_fragment:fy,emissivemap_pars_fragment:dy,colorspace_fragment:py,colorspace_pars_fragment:my,envmap_fragment:gy,envmap_common_pars_fragment:vy,envmap_pars_fragment:xy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Py,envmap_vertex:yy,fog_vertex:My,fog_pars_vertex:by,fog_fragment:Sy,fog_pars_fragment:wy,gradientmap_pars_fragment:Ey,lightmap_pars_fragment:Ty,lights_lambert_fragment:Ay,lights_lambert_pars_fragment:Ry,lights_pars_begin:Cy,lights_toon_fragment:Ly,lights_toon_pars_fragment:Iy,lights_phong_fragment:Dy,lights_phong_pars_fragment:Fy,lights_physical_fragment:zy,lights_physical_pars_fragment:Uy,lights_fragment_begin:By,lights_fragment_maps:Ny,lights_fragment_end:ky,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:Hy,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Gy,map_fragment:Wy,map_pars_fragment:qy,map_particle_fragment:Xy,map_particle_pars_fragment:Zy,metalnessmap_fragment:Ky,metalnessmap_pars_fragment:Yy,morphinstance_vertex:$y,morphcolor_vertex:Jy,morphnormal_vertex:Qy,morphtarget_pars_vertex:jy,morphtarget_vertex:eM,normal_fragment_begin:tM,normal_fragment_maps:nM,normal_pars_fragment:iM,normal_pars_vertex:rM,normal_vertex:sM,normalmap_pars_fragment:aM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:lM,clearcoat_pars_fragment:cM,iridescence_pars_fragment:uM,opaque_fragment:hM,packing:fM,premultiplied_alpha_fragment:dM,project_vertex:pM,dithering_fragment:mM,dithering_pars_fragment:gM,roughnessmap_fragment:vM,roughnessmap_pars_fragment:xM,shadowmap_pars_fragment:_M,shadowmap_pars_vertex:yM,shadowmap_vertex:MM,shadowmask_pars_fragment:bM,skinbase_vertex:SM,skinning_pars_vertex:wM,skinning_vertex:EM,skinnormal_vertex:TM,specularmap_fragment:AM,specularmap_pars_fragment:RM,tonemapping_fragment:CM,tonemapping_pars_fragment:PM,transmission_fragment:LM,transmission_pars_fragment:IM,uv_pars_fragment:DM,uv_pars_vertex:FM,uv_vertex:zM,worldpos_vertex:UM,background_vert:BM,background_frag:NM,backgroundCube_vert:kM,backgroundCube_frag:OM,cube_vert:HM,cube_frag:VM,depth_vert:GM,depth_frag:WM,distanceRGBA_vert:qM,distanceRGBA_frag:XM,equirect_vert:ZM,equirect_frag:KM,linedashed_vert:YM,linedashed_frag:$M,meshbasic_vert:JM,meshbasic_frag:QM,meshlambert_vert:jM,meshlambert_frag:eb,meshmatcap_vert:tb,meshmatcap_frag:nb,meshnormal_vert:ib,meshnormal_frag:rb,meshphong_vert:sb,meshphong_frag:ab,meshphysical_vert:ob,meshphysical_frag:lb,meshtoon_vert:cb,meshtoon_frag:ub,points_vert:hb,points_frag:fb,shadow_vert:db,shadow_frag:pb,sprite_vert:mb,sprite_frag:gb},Dt={common:{diffuse:{value:new An(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zn},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zn}},envmap:{envMap:{value:null},envMapRotation:{value:new zn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zn},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new An(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new An(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0},uvTransform:{value:new zn}},sprite:{diffuse:{value:new An(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zn},alphaMap:{value:null},alphaMapTransform:{value:new zn},alphaTest:{value:0}}},aa={basic:{uniforms:Ar([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:On.meshbasic_vert,fragmentShader:On.meshbasic_frag},lambert:{uniforms:Ar([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new An(0)}}]),vertexShader:On.meshlambert_vert,fragmentShader:On.meshlambert_frag},phong:{uniforms:Ar([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new An(0)},specular:{value:new An(1118481)},shininess:{value:30}}]),vertexShader:On.meshphong_vert,fragmentShader:On.meshphong_frag},standard:{uniforms:Ar([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new An(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag},toon:{uniforms:Ar([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new An(0)}}]),vertexShader:On.meshtoon_vert,fragmentShader:On.meshtoon_frag},matcap:{uniforms:Ar([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:On.meshmatcap_vert,fragmentShader:On.meshmatcap_frag},points:{uniforms:Ar([Dt.points,Dt.fog]),vertexShader:On.points_vert,fragmentShader:On.points_frag},dashed:{uniforms:Ar([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:On.linedashed_vert,fragmentShader:On.linedashed_frag},depth:{uniforms:Ar([Dt.common,Dt.displacementmap]),vertexShader:On.depth_vert,fragmentShader:On.depth_frag},normal:{uniforms:Ar([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:On.meshnormal_vert,fragmentShader:On.meshnormal_frag},sprite:{uniforms:Ar([Dt.sprite,Dt.fog]),vertexShader:On.sprite_vert,fragmentShader:On.sprite_frag},background:{uniforms:{uvTransform:{value:new zn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:On.background_vert,fragmentShader:On.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zn}},vertexShader:On.backgroundCube_vert,fragmentShader:On.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:On.cube_vert,fragmentShader:On.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:On.equirect_vert,fragmentShader:On.equirect_frag},distanceRGBA:{uniforms:Ar([Dt.common,Dt.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:On.distanceRGBA_vert,fragmentShader:On.distanceRGBA_frag},shadow:{uniforms:Ar([Dt.lights,Dt.fog,{color:{value:new An(0)},opacity:{value:1}}]),vertexShader:On.shadow_vert,fragmentShader:On.shadow_frag}};aa.physical={uniforms:Ar([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zn},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zn},sheen:{value:0},sheenColor:{value:new An(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zn},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zn},attenuationDistance:{value:0},attenuationColor:{value:new An(0)},specularColor:{value:new An(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zn},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zn}}]),vertexShader:On.meshphysical_vert,fragmentShader:On.meshphysical_frag};var Df={r:0,b:0,g:0},pl=new bs,vb=new oi;function xb(i,e,t,n,r,s,a){let o=new An(0),l=s===!0?0:1,f,u,v=null,_=0,S=null;function w(U){let I=U.isScene===!0?U.background:null;return I&&I.isTexture&&(I=(U.backgroundBlurriness>0?t:e).get(I)),I}function A(U){let I=!1,ie=w(U);ie===null?p(o,l):ie&&ie.isColor&&(p(ie,1),I=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,a):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(U,I){let ie=w(I);ie&&(ie.isCubeTexture||ie.mapping===Bu)?(u===void 0&&(u=new Mn(new Ns(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:dl(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(Y,ee,ne){this.matrixWorld.copyPosition(ne.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pl.copy(I.backgroundRotation),pl.x*=-1,pl.y*=-1,pl.z*=-1,ie.isCubeTexture&&ie.isRenderTargetTexture===!1&&(pl.y*=-1,pl.z*=-1),u.material.uniforms.envMap.value=ie,u.material.uniforms.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vb.makeRotationFromEuler(pl)),u.material.toneMapped=Yn.getTransfer(ie.colorSpace)!==si,(v!==ie||_!==ie.version||S!==i.toneMapping)&&(u.material.needsUpdate=!0,v=ie,_=ie.version,S=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null)):ie&&ie.isTexture&&(f===void 0&&(f=new Mn(new gi(2,2),new en({name:"BackgroundMaterial",uniforms:dl(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=ie,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=Yn.getTransfer(ie.colorSpace)!==si,ie.matrixAutoUpdate===!0&&ie.updateMatrix(),f.material.uniforms.uvTransform.value.copy(ie.matrix),(v!==ie||_!==ie.version||S!==i.toneMapping)&&(f.material.needsUpdate=!0,v=ie,_=ie.version,S=i.toneMapping),f.layers.enableAll(),U.unshift(f,f.geometry,f.material,0,0,null))}function p(U,I){U.getRGB(Df,vm(i)),n.buffers.color.setClear(Df.r,Df.g,Df.b,I,a)}function G(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),f!==void 0&&(f.geometry.dispose(),f.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,I=1){o.set(U),l=I,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(U){l=U,p(o,l)},render:A,addToRenderList:x,dispose:G}}function _b(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(L,Q,Ee,ve,Te){let $=!1,ye=v(ve,Ee,Q);s!==ye&&(s=ye,f(s.object)),$=S(L,ve,Ee,Te),$&&w(L,ve,Ee,Te),Te!==null&&e.update(Te,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,I(L,Q,Ee,ve),Te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Te).buffer))}function l(){return i.createVertexArray()}function f(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function v(L,Q,Ee){let ve=Ee.wireframe===!0,Te=n[L.id];Te===void 0&&(Te={},n[L.id]=Te);let $=Te[Q.id];$===void 0&&($={},Te[Q.id]=$);let ye=$[ve];return ye===void 0&&(ye=_(l()),$[ve]=ye),ye}function _(L){let Q=[],Ee=[],ve=[];for(let Te=0;Te<t;Te++)Q[Te]=0,Ee[Te]=0,ve[Te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:Ee,attributeDivisors:ve,object:L,attributes:{},index:null}}function S(L,Q,Ee,ve){let Te=s.attributes,$=Q.attributes,ye=0,We=Ee.getAttributes();for(let oe in We)if(We[oe].location>=0){let st=Te[oe],Re=$[oe];if(Re===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),st===void 0||st.attribute!==Re||Re&&st.data!==Re.data)return!0;ye++}return s.attributesNum!==ye||s.index!==ve}function w(L,Q,Ee,ve){let Te={},$=Q.attributes,ye=0,We=Ee.getAttributes();for(let oe in We)if(We[oe].location>=0){let st=$[oe];st===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let Re={};Re.attribute=st,st&&st.data&&(Re.data=st.data),Te[oe]=Re,ye++}s.attributes=Te,s.attributesNum=ye,s.index=ve}function A(){let L=s.newAttributes;for(let Q=0,Ee=L.length;Q<Ee;Q++)L[Q]=0}function x(L){p(L,0)}function p(L,Q){let Ee=s.newAttributes,ve=s.enabledAttributes,Te=s.attributeDivisors;Ee[L]=1,ve[L]===0&&(i.enableVertexAttribArray(L),ve[L]=1),Te[L]!==Q&&(i.vertexAttribDivisor(L,Q),Te[L]=Q)}function G(){let L=s.newAttributes,Q=s.enabledAttributes;for(let Ee=0,ve=Q.length;Ee<ve;Ee++)Q[Ee]!==L[Ee]&&(i.disableVertexAttribArray(Ee),Q[Ee]=0)}function U(L,Q,Ee,ve,Te,$,ye){ye===!0?i.vertexAttribIPointer(L,Q,Ee,Te,$):i.vertexAttribPointer(L,Q,Ee,ve,Te,$)}function I(L,Q,Ee,ve){A();let Te=ve.attributes,$=Ee.getAttributes(),ye=Q.defaultAttributeValues;for(let We in $){let oe=$[We];if(oe.location>=0){let Ke=Te[We];if(Ke===void 0&&(We==="instanceMatrix"&&L.instanceMatrix&&(Ke=L.instanceMatrix),We==="instanceColor"&&L.instanceColor&&(Ke=L.instanceColor)),Ke!==void 0){let st=Ke.normalized,Re=Ke.itemSize,Gt=e.get(Ke);if(Gt===void 0)continue;let Zt=Gt.buffer,Ce=Gt.type,Xe=Gt.bytesPerElement,et=Ce===i.INT||Ce===i.UNSIGNED_INT||Ke.gpuType===jh;if(Ke.isInterleavedBufferAttribute){let je=Ke.data,kt=je.stride,Ft=Ke.offset;if(je.isInstancedInterleavedBuffer){for(let an=0;an<oe.locationSize;an++)p(oe.location+an,je.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=je.meshPerAttribute*je.count)}else for(let an=0;an<oe.locationSize;an++)x(oe.location+an);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let an=0;an<oe.locationSize;an++)U(oe.location+an,Re/oe.locationSize,Ce,st,kt*Xe,(Ft+Re/oe.locationSize*an)*Xe,et)}else{if(Ke.isInstancedBufferAttribute){for(let je=0;je<oe.locationSize;je++)p(oe.location+je,Ke.meshPerAttribute);L.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let je=0;je<oe.locationSize;je++)x(oe.location+je);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let je=0;je<oe.locationSize;je++)U(oe.location+je,Re/oe.locationSize,Ce,st,Re*Xe,Re/oe.locationSize*je*Xe,et)}}else if(ye!==void 0){let st=ye[We];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(oe.location,st);break;case 3:i.vertexAttrib3fv(oe.location,st);break;case 4:i.vertexAttrib4fv(oe.location,st);break;default:i.vertexAttrib1fv(oe.location,st)}}}}G()}function ie(){ne();for(let L in n){let Q=n[L];for(let Ee in Q){let ve=Q[Ee];for(let Te in ve)u(ve[Te].object),delete ve[Te];delete Q[Ee]}delete n[L]}}function Y(L){if(n[L.id]===void 0)return;let Q=n[L.id];for(let Ee in Q){let ve=Q[Ee];for(let Te in ve)u(ve[Te].object),delete ve[Te];delete Q[Ee]}delete n[L.id]}function ee(L){for(let Q in n){let Ee=n[Q];if(Ee[L.id]===void 0)continue;let ve=Ee[L.id];for(let Te in ve)u(ve[Te].object),delete ve[Te];delete Ee[L.id]}}function ne(){z(),a=!0,s!==r&&(s=r,f(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:ne,resetDefaultState:z,dispose:ie,releaseStatesOfGeometry:Y,releaseStatesOfProgram:ee,initAttributes:A,enableAttribute:x,disableUnusedAttributes:G}}function yb(i,e,t){let n;function r(f){n=f}function s(f,u){i.drawArrays(n,f,u),t.update(u,n,1)}function a(f,u,v){v!==0&&(i.drawArraysInstanced(n,f,u,v),t.update(u,n,v))}function o(f,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,u,0,v);let S=0;for(let w=0;w<v;w++)S+=u[w];t.update(S,n,1)}function l(f,u,v,_){if(v===0)return;let S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<f.length;w++)a(f[w],u[w],_[w]);else{S.multiDrawArraysInstancedWEBGL(n,f,0,u,0,_,0,v);let w=0;for(let A=0;A<v;A++)w+=u[A]*_[A];t.update(w,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let ee=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(ee.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(ee){return!(ee!==Qr&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(ee){let ne=ee===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(ee!==sa&&n.convert(ee)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&ee!==Es&&!ne)}function l(ee){if(ee==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";ee="mediump"}return ee==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",u=l(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),G=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ie=w>0,Y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:G,maxVaryings:U,maxFragmentUniforms:I,vertexTextures:ie,maxSamples:Y}}function bb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ms,o=new zn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){let S=v.length!==0||_||n!==0||r;return r=_,n=v.length,S},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,_){t=u(v,_,0)},this.setState=function(v,_,S){let w=v.clippingPlanes,A=v.clipIntersection,x=v.clipShadows,p=i.get(v);if(!r||w===null||w.length===0||s&&!x)s?u(null):f();else{let G=s?0:n,U=G*4,I=p.clippingState||null;l.value=I,I=u(w,_,U,S);for(let ie=0;ie!==U;++ie)I[ie]=t[ie];p.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=G}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,_,S,w){let A=v!==null?v.length:0,x=null;if(A!==0){if(x=l.value,w!==!0||x===null){let p=S+A*4,G=_.matrixWorldInverse;o.getNormalMatrix(G),(x===null||x.length<p)&&(x=new Float32Array(p));for(let U=0,I=S;U!==A;++U,I+=4)a.copy(v[U]).applyMatrix4(G,o),a.normal.toArray(x,I),x[I+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}function Sb(i){let e=new WeakMap;function t(a,o){return o===$h?a.mapping=cl:o===Jh&&(a.mapping=ul),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===$h||o===Jh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let f=new uc(l.height);return f.fromEquirectangularTexture(i,a),e.set(a,f),a.addEventListener("dispose",r),t(f.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var _c=4,J2=[.125,.215,.35,.446,.526,.582],vl=20,bm=new pc,Q2=new An,Sm=null,wm=0,Em=0,Tm=!1,gl=(1+Math.sqrt(5))/2,xc=1/gl,j2=[new ce(-gl,xc,0),new ce(gl,xc,0),new ce(-xc,0,gl),new ce(xc,0,gl),new ce(0,gl,-xc),new ce(0,gl,xc),new ce(-1,1,-1),new ce(1,1,-1),new ce(-1,1,1),new ce(1,1,1)],Xu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Sm=this._renderer.getRenderTarget(),wm=this._renderer.getActiveCubeFace(),Em=this._renderer.getActiveMipmapLevel(),Tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sm,wm,Em),this._renderer.xr.enabled=Tm,e.scissorTest=!1,Ff(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cl||e.mapping===ul?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sm=this._renderer.getRenderTarget(),wm=this._renderer.getActiveCubeFace(),Em=this._renderer.getActiveMipmapLevel(),Tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cr,minFilter:cr,generateMipmaps:!1,type:ur,format:Qr,colorSpace:tl,depthBuffer:!1},r=ev(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ev(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wb(s)),this._blurMaterial=Eb(s,e,t)}return r}_compileMaterial(e){let t=new Mn(this._lodPlanes[0],e);this._renderer.compile(t,bm)}_sceneToCubeUV(e,t,n,r){let o=new Er(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,_=u.toneMapping;u.getClearColor(Q2),u.toneMapping=Hs,u.autoClear=!1;let S=new _o({name:"PMREM.Background",side:Bi,depthWrite:!1,depthTest:!1}),w=new Mn(new Ns,S),A=!1,x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,A=!0):(S.color.copy(Q2),A=!0);for(let p=0;p<6;p++){let G=p%3;G===0?(o.up.set(0,l[p],0),o.lookAt(f[p],0,0)):G===1?(o.up.set(0,0,l[p]),o.lookAt(0,f[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,f[p]));let U=this._cubeSize;Ff(r,G*U,p>2?U:0,U,U),u.setRenderTarget(r),A&&u.render(w,o),u.render(e,o)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=_,u.autoClear=v,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cl||e.mapping===ul;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ff(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,bm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=j2[(r-s-1)%j2.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new Mn(this._lodPlanes[r],f),_=f.uniforms,S=this._sizeLods[n]-1,w=isFinite(s)?Math.PI/(2*S):2*Math.PI/(2*vl-1),A=s/w,x=isFinite(s)?1+Math.floor(u*A):vl;x>vl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${vl}`);let p=[],G=0;for(let ee=0;ee<vl;++ee){let ne=ee/A,z=Math.exp(-ne*ne/2);p.push(z),ee===0?G+=z:ee<x&&(G+=2*z)}for(let ee=0;ee<p.length;ee++)p[ee]=p[ee]/G;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=p,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:U}=this;_.dTheta.value=w,_.mipInt.value=U-n;let I=this._sizeLods[r],ie=3*I*(r>U-_c?r-U+_c:0),Y=4*(this._cubeSize-I);Ff(t,ie,Y,3*I,2*I),l.setRenderTarget(t),l.render(v,bm)}};function wb(i){let e=[],t=[],n=[],r=i,s=i-_c+1+J2.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-_c?l=J2[a-i+_c-1]:a===0&&(l=0),n.push(l);let f=1/(o-2),u=-f,v=1+f,_=[u,u,v,u,v,v,u,u,v,v,u,v],S=6,w=6,A=3,x=2,p=1,G=new Float32Array(A*w*S),U=new Float32Array(x*w*S),I=new Float32Array(p*w*S);for(let Y=0;Y<S;Y++){let ee=Y%3*2/3-1,ne=Y>2?0:-1,z=[ee,ne,0,ee+2/3,ne,0,ee+2/3,ne+1,0,ee,ne,0,ee+2/3,ne+1,0,ee,ne+1,0];G.set(z,A*w*Y),U.set(_,x*w*Y);let L=[Y,Y,Y,Y,Y,Y];I.set(L,p*w*Y)}let ie=new Qn;ie.setAttribute("position",new Jt(G,A)),ie.setAttribute("uv",new Jt(U,x)),ie.setAttribute("faceIndex",new Jt(I,p)),e.push(ie),r>_c&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ev(i,e,t){let n=new Oi(i,e,t);return n.texture.mapping=Bu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ff(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Eb(i,e,t){let n=new Float32Array(vl),r=new ce(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:vl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Um(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function tv(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Um(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function nv(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Um(){return`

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
	`}function Tb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,f=l===$h||l===Jh,u=l===cl||l===ul;if(f||u){let v=e.get(o),_=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new Xu(i)),v=f?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let S=o.image;return f&&S&&S.height>0||u&&S&&r(S)?(t===null&&(t=new Xu(i)),v=f?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let l=0,f=6;for(let u=0;u<f;u++)o[u]!==void 0&&l++;return l===f}function s(o){let l=o.target;l.removeEventListener("dispose",s);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ab(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Rb(i,e,t,n){let r={},s=new WeakMap;function a(v){let _=v.target;_.index!==null&&e.remove(_.index);for(let w in _.attributes)e.remove(_.attributes[w]);_.removeEventListener("dispose",a),delete r[_.id];let S=s.get(_);S&&(e.remove(S),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(v,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function l(v){let _=v.attributes;for(let S in _)e.update(_[S],i.ARRAY_BUFFER)}function f(v){let _=[],S=v.index,w=v.attributes.position,A=0;if(S!==null){let G=S.array;A=S.version;for(let U=0,I=G.length;U<I;U+=3){let ie=G[U+0],Y=G[U+1],ee=G[U+2];_.push(ie,Y,Y,ee,ee,ie)}}else if(w!==void 0){let G=w.array;A=w.version;for(let U=0,I=G.length/3-1;U<I;U+=3){let ie=U+0,Y=U+1,ee=U+2;_.push(ie,Y,Y,ee,ee,ie)}}else return;let x=new(gm(_)?vu:gu)(_,1);x.version=A;let p=s.get(v);p&&e.remove(p),s.set(v,x)}function u(v){let _=s.get(v);if(_){let S=v.index;S!==null&&_.version<S.version&&f(v)}else f(v);return s.get(v)}return{get:o,update:l,getWireframeAttribute:u}}function Cb(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function l(_,S){i.drawElements(n,S,s,_*a),t.update(S,n,1)}function f(_,S,w){w!==0&&(i.drawElementsInstanced(n,S,s,_*a,w),t.update(S,n,w))}function u(_,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,S,0,s,_,0,w);let x=0;for(let p=0;p<w;p++)x+=S[p];t.update(x,n,1)}function v(_,S,w,A){if(w===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<_.length;p++)f(_[p]/a,S[p],A[p]);else{x.multiDrawElementsInstancedWEBGL(n,S,0,s,_,0,A,0,w);let p=0;for(let G=0;G<w;G++)p+=S[G]*A[G];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function Pb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Lb(i,e,t){let n=new WeakMap,r=new Nn;function s(a,o,l){let f=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,_=n.get(o);if(_===void 0||_.count!==v){let z=function(){ee.dispose(),n.delete(o),o.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let S=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],G=o.morphAttributes.color||[],U=0;S===!0&&(U=1),w===!0&&(U=2),A===!0&&(U=3);let I=o.attributes.position.count*U,ie=1;I>e.maxTextureSize&&(ie=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let Y=new Float32Array(I*ie*4*v),ee=new mu(Y,I,ie,v);ee.type=Es,ee.needsUpdate=!0;let ne=U*4;for(let L=0;L<v;L++){let Q=x[L],Ee=p[L],ve=G[L],Te=I*ie*4*L;for(let $=0;$<Q.count;$++){let ye=$*ne;S===!0&&(r.fromBufferAttribute(Q,$),Y[Te+ye+0]=r.x,Y[Te+ye+1]=r.y,Y[Te+ye+2]=r.z,Y[Te+ye+3]=0),w===!0&&(r.fromBufferAttribute(Ee,$),Y[Te+ye+4]=r.x,Y[Te+ye+5]=r.y,Y[Te+ye+6]=r.z,Y[Te+ye+7]=0),A===!0&&(r.fromBufferAttribute(ve,$),Y[Te+ye+8]=r.x,Y[Te+ye+9]=r.y,Y[Te+ye+10]=r.z,Y[Te+ye+11]=ve.itemSize===4?r.w:1)}}_={count:v,texture:ee,size:new ut(I,ie)},n.set(o,_),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let S=0;for(let A=0;A<f.length;A++)S+=f[A];let w=o.morphTargetsRelative?1:1-S;l.getUniforms().setValue(i,"morphTargetBaseInfluence",w),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function Ib(i,e,t,n){let r=new WeakMap;function s(l){let f=n.render.frame,u=l.geometry,v=e.get(l,u);if(r.get(v)!==f&&(e.update(v),r.set(v,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let _=l.skeleton;r.get(_)!==f&&(_.update(),r.set(_,f))}return v}function a(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var Mv=new $i,iv=new wu(1,1),bv=new mu,Sv=new ph,wv=new _u,rv=[],sv=[],av=new Float32Array(16),ov=new Float32Array(9),lv=new Float32Array(4);function Mc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=rv[r];if(s===void 0&&(s=new Float32Array(r),rv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ji(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bf(i,e){let t=sv[e];t===void 0&&(t=new Int32Array(e),sv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2fv(this.addr,e),Qi(t,e)}}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ji(t,e))return;i.uniform3fv(this.addr,e),Qi(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4fv(this.addr,e),Qi(t,e)}}function Bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;lv.set(n),i.uniformMatrix2fv(this.addr,!1,lv),Qi(t,n)}}function Nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;ov.set(n),i.uniformMatrix3fv(this.addr,!1,ov),Qi(t,n)}}function kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ji(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qi(t,e)}else{if(Ji(t,n))return;av.set(n),i.uniformMatrix4fv(this.addr,!1,av),Qi(t,n)}}function Ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2iv(this.addr,e),Qi(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ji(t,e))return;i.uniform3iv(this.addr,e),Qi(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4iv(this.addr,e),Qi(t,e)}}function Wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ji(t,e))return;i.uniform2uiv(this.addr,e),Qi(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ji(t,e))return;i.uniform3uiv(this.addr,e),Qi(t,e)}}function Zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ji(t,e))return;i.uniform4uiv(this.addr,e),Qi(t,e)}}function Kb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(iv.compareFunction=pm,s=iv):s=Mv,t.setTexture2D(e||s,r)}function Yb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Sv,r)}function $b(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||wv,r)}function Jb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||bv,r)}function Qb(i){switch(i){case 5126:return Db;case 35664:return Fb;case 35665:return zb;case 35666:return Ub;case 35674:return Bb;case 35675:return Nb;case 35676:return kb;case 5124:case 35670:return Ob;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return qb;case 36295:return Xb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Jb}}function jb(i,e){i.uniform1fv(this.addr,e)}function e5(i,e){let t=Mc(e,this.size,2);i.uniform2fv(this.addr,t)}function t5(i,e){let t=Mc(e,this.size,3);i.uniform3fv(this.addr,t)}function n5(i,e){let t=Mc(e,this.size,4);i.uniform4fv(this.addr,t)}function i5(i,e){let t=Mc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function r5(i,e){let t=Mc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s5(i,e){let t=Mc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a5(i,e){i.uniform1iv(this.addr,e)}function o5(i,e){i.uniform2iv(this.addr,e)}function l5(i,e){i.uniform3iv(this.addr,e)}function c5(i,e){i.uniform4iv(this.addr,e)}function u5(i,e){i.uniform1uiv(this.addr,e)}function h5(i,e){i.uniform2uiv(this.addr,e)}function f5(i,e){i.uniform3uiv(this.addr,e)}function d5(i,e){i.uniform4uiv(this.addr,e)}function p5(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Mv,s[a])}function m5(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sv,s[a])}function g5(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||wv,s[a])}function v5(i,e,t){let n=this.cache,r=e.length,s=Bf(t,r);Ji(n,s)||(i.uniform1iv(this.addr,s),Qi(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||bv,s[a])}function x5(i){switch(i){case 5126:return jb;case 35664:return e5;case 35665:return t5;case 35666:return n5;case 35674:return i5;case 35675:return r5;case 35676:return s5;case 5124:case 35670:return a5;case 35667:case 35671:return o5;case 35668:case 35672:return l5;case 35669:case 35673:return c5;case 5125:return u5;case 36294:return h5;case 36295:return f5;case 36296:return d5;case 35678:case 36198:case 36298:case 36306:case 35682:return p5;case 35679:case 36299:case 36307:return m5;case 35680:case 36300:case 36308:case 36293:return g5;case 36289:case 36303:case 36311:case 36292:return v5}}var Rm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qb(t.type)}},Cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x5(t.type)}},Pm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Am=/(\w+)(\])?(\[|\.)?/g;function cv(i,e){i.seq.push(e),i.map[e.id]=e}function _5(i,e,t){let n=i.name,r=n.length;for(Am.lastIndex=0;;){let s=Am.exec(n),a=Am.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){cv(t,f===void 0?new Rm(o,i,e):new Cm(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new Pm(o),cv(t,v)),t=v}}}var yc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);_5(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function uv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var y5=37297,M5=0;function b5(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hv=new zn;function S5(i){Yn._getMatrix(hv,Yn.workingColorSpace,i);let e=`mat3( ${hv.elements.map(t=>t.toFixed(4))} )`;switch(Yn.getTransfer(i)){case fu:return[e,"LinearTransferOETF"];case si:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+b5(i.getShaderSource(e),a)}else return r}function w5(i,e){let t=S5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E5(i,e){let t;switch(e){case qh:t="Linear";break;case Xh:t="Reinhard";break;case Zh:t="Cineon";break;case Kh:t="ACESFilmic";break;case Yh:t="AgX";break;case mc:t="Neutral";break;case C2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zf=new ce;function T5(){Yn.getLuminanceCoefficients(zf);let i=zf.x.toFixed(4),e=zf.y.toFixed(4),t=zf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wu).join(`
`)}function R5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wu(i){return i!==""}function dv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lm(i){return i.replace(P5,I5)}var L5=new Map;function I5(i,e){let t=On[e];if(t===void 0){let n=L5.get(e);if(n!==void 0)t=On[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lm(t)}var D5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mv(i){return i.replace(D5,F5)}function F5(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function z5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===u2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ra&&(e="SHADOWMAP_TYPE_VSM"),e}function U5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cl:case ul:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B5(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ul&&(e="ENVMAP_MODE_REFRACTION"),e}function N5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nm:e="ENVMAP_BLENDING_MULTIPLY";break;case A2:e="ENVMAP_BLENDING_MIX";break;case R2:e="ENVMAP_BLENDING_ADD";break}return e}function k5(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O5(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=z5(t),f=U5(t),u=B5(t),v=N5(t),_=k5(t),S=A5(t),w=R5(s),A=r.createProgram(),x,p,G=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Wu).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Wu).join(`
`),p.length>0&&(p+=`
`)):(x=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wu).join(`
`),p=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?On.tonemapping_pars_fragment:"",t.toneMapping!==Hs?E5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",On.colorspace_pars_fragment,w5("linearToOutputTexel",t.outputColorSpace),T5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wu).join(`
`)),a=Lm(a),a=dv(a,t),a=pv(a,t),o=Lm(o),o=dv(o,t),o=pv(o,t),a=mv(a),o=mv(o),t.isRawShaderMaterial!==!0&&(G=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let U=G+x+a,I=G+p+o,ie=uv(r,r.VERTEX_SHADER,U),Y=uv(r,r.FRAGMENT_SHADER,I);r.attachShader(A,ie),r.attachShader(A,Y),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function ee(Q){if(i.debug.checkShaderErrors){let Ee=r.getProgramInfoLog(A).trim(),ve=r.getShaderInfoLog(ie).trim(),Te=r.getShaderInfoLog(Y).trim(),$=!0,ye=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,ie,Y);else{let We=fv(r,ie,"vertex"),oe=fv(r,Y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+Ee+`
`+We+`
`+oe)}else Ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ee):(ve===""||Te==="")&&(ye=!1);ye&&(Q.diagnostics={runnable:$,programLog:Ee,vertexShader:{log:ve,prefix:x},fragmentShader:{log:Te,prefix:p}})}r.deleteShader(ie),r.deleteShader(Y),ne=new yc(r,A),z=C5(r,A)}let ne;this.getUniforms=function(){return ne===void 0&&ee(this),ne};let z;this.getAttributes=function(){return z===void 0&&ee(this),z};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(A,y5)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M5++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=ie,this.fragmentShader=Y,this}var H5=0,Im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dm(e),t.set(e,n)),n}},Dm=class{constructor(e){this.id=H5++,this.code=e,this.usedTimes=0}};function V5(i,e,t,n,r,s,a){let o=new lc,l=new Im,f=new Set,u=[],v=r.logarithmicDepthBuffer,_=r.vertexTextures,S=r.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(z){return f.add(z),z===0?"uv":`uv${z}`}function x(z,L,Q,Ee,ve){let Te=Ee.fog,$=ve.geometry,ye=z.isMeshStandardMaterial?Ee.environment:null,We=(z.isMeshStandardMaterial?t:e).get(z.envMap||ye),oe=We&&We.mapping===Bu?We.image.height:null,Ke=w[z.type];z.precision!==null&&(S=r.getMaxPrecision(z.precision),S!==z.precision&&console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",S,"instead."));let st=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Re=st!==void 0?st.length:0,Gt=0;$.morphAttributes.position!==void 0&&(Gt=1),$.morphAttributes.normal!==void 0&&(Gt=2),$.morphAttributes.color!==void 0&&(Gt=3);let Zt,Ce,Xe,et;if(Ke){let Ye=aa[Ke];Zt=Ye.vertexShader,Ce=Ye.fragmentShader}else Zt=z.vertexShader,Ce=z.fragmentShader,l.update(z),Xe=l.getVertexShaderID(z),et=l.getFragmentShaderID(z);let je=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Ft=ve.isInstancedMesh===!0,an=ve.isBatchedMesh===!0,_n=!!z.map,Pe=!!z.matcap,nt=!!We,V=!!z.aoMap,pt=!!z.lightMap,qe=!!z.bumpMap,Lt=!!z.normalMap,ot=!!z.displacementMap,Qt=!!z.emissiveMap,ze=!!z.metalnessMap,F=!!z.roughnessMap,C=z.anisotropy>0,te=z.clearcoat>0,be=z.dispersion>0,Ve=z.iridescence>0,He=z.sheen>0,Tt=z.transmission>0,yt=C&&!!z.anisotropyMap,xt=te&&!!z.clearcoatMap,Pn=te&&!!z.clearcoatNormalMap,Qe=te&&!!z.clearcoatRoughnessMap,St=Ve&&!!z.iridescenceMap,Mt=Ve&&!!z.iridescenceThicknessMap,pn=He&&!!z.sheenColorMap,Ot=He&&!!z.sheenRoughnessMap,Dn=!!z.specularMap,cn=!!z.specularColorMap,Kn=!!z.specularIntensityMap,se=Tt&&!!z.transmissionMap,It=Tt&&!!z.thicknessMap,Fe=!!z.gradientMap,Ge=!!z.alphaMap,Pt=z.alphaTest>0,vt=!!z.alphaHash,wn=!!z.extensions,li=Hs;z.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(li=i.toneMapping);let ti={shaderID:Ke,shaderType:z.type,shaderName:z.name,vertexShader:Zt,fragmentShader:Ce,defines:z.defines,customVertexShaderID:Xe,customFragmentShaderID:et,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:S,batching:an,batchingColor:an&&ve._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&ve.instanceColor!==null,instancingMorph:Ft&&ve.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:tl,alphaToCoverage:!!z.alphaToCoverage,map:_n,matcap:Pe,envMap:nt,envMapMode:nt&&We.mapping,envMapCubeUVHeight:oe,aoMap:V,lightMap:pt,bumpMap:qe,normalMap:Lt,displacementMap:_&&ot,emissiveMap:Qt,normalMapObjectSpace:Lt&&z.normalMapType===F2,normalMapTangentSpace:Lt&&z.normalMapType===D2,metalnessMap:ze,roughnessMap:F,anisotropy:C,anisotropyMap:yt,clearcoat:te,clearcoatMap:xt,clearcoatNormalMap:Pn,clearcoatRoughnessMap:Qe,dispersion:be,iridescence:Ve,iridescenceMap:St,iridescenceThicknessMap:Mt,sheen:He,sheenColorMap:pn,sheenRoughnessMap:Ot,specularMap:Dn,specularColorMap:cn,specularIntensityMap:Kn,transmission:Tt,transmissionMap:se,thicknessMap:It,gradientMap:Fe,opaque:z.transparent===!1&&z.blending===Qo&&z.alphaToCoverage===!1,alphaMap:Ge,alphaTest:Pt,alphaHash:vt,combine:z.combine,mapUv:_n&&A(z.map.channel),aoMapUv:V&&A(z.aoMap.channel),lightMapUv:pt&&A(z.lightMap.channel),bumpMapUv:qe&&A(z.bumpMap.channel),normalMapUv:Lt&&A(z.normalMap.channel),displacementMapUv:ot&&A(z.displacementMap.channel),emissiveMapUv:Qt&&A(z.emissiveMap.channel),metalnessMapUv:ze&&A(z.metalnessMap.channel),roughnessMapUv:F&&A(z.roughnessMap.channel),anisotropyMapUv:yt&&A(z.anisotropyMap.channel),clearcoatMapUv:xt&&A(z.clearcoatMap.channel),clearcoatNormalMapUv:Pn&&A(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&A(z.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&A(z.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&A(z.iridescenceThicknessMap.channel),sheenColorMapUv:pn&&A(z.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&A(z.sheenRoughnessMap.channel),specularMapUv:Dn&&A(z.specularMap.channel),specularColorMapUv:cn&&A(z.specularColorMap.channel),specularIntensityMapUv:Kn&&A(z.specularIntensityMap.channel),transmissionMapUv:se&&A(z.transmissionMap.channel),thicknessMapUv:It&&A(z.thicknessMap.channel),alphaMapUv:Ge&&A(z.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Lt||C),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:ve.isPoints===!0&&!!$.attributes.uv&&(_n||Ge),fog:!!Te,useFog:z.fog===!0,fogExp2:!!Te&&Te.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:kt,skinning:ve.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Gt,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:z.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:li,decodeVideoTexture:_n&&z.map.isVideoTexture===!0&&Yn.getTransfer(z.map.colorSpace)===si,decodeVideoTextureEmissive:Qt&&z.emissiveMap.isVideoTexture===!0&&Yn.getTransfer(z.emissiveMap.colorSpace)===si,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===_i,flipSided:z.side===Bi,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:wn&&z.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wn&&z.extensions.multiDraw===!0||an)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return ti.vertexUv1s=f.has(1),ti.vertexUv2s=f.has(2),ti.vertexUv3s=f.has(3),f.clear(),ti}function p(z){let L=[];if(z.shaderID?L.push(z.shaderID):(L.push(z.customVertexShaderID),L.push(z.customFragmentShaderID)),z.defines!==void 0)for(let Q in z.defines)L.push(Q),L.push(z.defines[Q]);return z.isRawShaderMaterial===!1&&(G(L,z),U(L,z),L.push(i.outputColorSpace)),L.push(z.customProgramCacheKey),L.join()}function G(z,L){z.push(L.precision),z.push(L.outputColorSpace),z.push(L.envMapMode),z.push(L.envMapCubeUVHeight),z.push(L.mapUv),z.push(L.alphaMapUv),z.push(L.lightMapUv),z.push(L.aoMapUv),z.push(L.bumpMapUv),z.push(L.normalMapUv),z.push(L.displacementMapUv),z.push(L.emissiveMapUv),z.push(L.metalnessMapUv),z.push(L.roughnessMapUv),z.push(L.anisotropyMapUv),z.push(L.clearcoatMapUv),z.push(L.clearcoatNormalMapUv),z.push(L.clearcoatRoughnessMapUv),z.push(L.iridescenceMapUv),z.push(L.iridescenceThicknessMapUv),z.push(L.sheenColorMapUv),z.push(L.sheenRoughnessMapUv),z.push(L.specularMapUv),z.push(L.specularColorMapUv),z.push(L.specularIntensityMapUv),z.push(L.transmissionMapUv),z.push(L.thicknessMapUv),z.push(L.combine),z.push(L.fogExp2),z.push(L.sizeAttenuation),z.push(L.morphTargetsCount),z.push(L.morphAttributeCount),z.push(L.numDirLights),z.push(L.numPointLights),z.push(L.numSpotLights),z.push(L.numSpotLightMaps),z.push(L.numHemiLights),z.push(L.numRectAreaLights),z.push(L.numDirLightShadows),z.push(L.numPointLightShadows),z.push(L.numSpotLightShadows),z.push(L.numSpotLightShadowsWithMaps),z.push(L.numLightProbes),z.push(L.shadowMapType),z.push(L.toneMapping),z.push(L.numClippingPlanes),z.push(L.numClipIntersection),z.push(L.depthPacking)}function U(z,L){o.disableAll(),L.supportsVertexTextures&&o.enable(0),L.instancing&&o.enable(1),L.instancingColor&&o.enable(2),L.instancingMorph&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),L.dispersion&&o.enable(20),L.batchingColor&&o.enable(21),z.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reverseDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),z.push(o.mask)}function I(z){let L=w[z.type],Q;if(L){let Ee=aa[L];Q=Oa.clone(Ee.uniforms)}else Q=z.uniforms;return Q}function ie(z,L){let Q;for(let Ee=0,ve=u.length;Ee<ve;Ee++){let Te=u[Ee];if(Te.cacheKey===L){Q=Te,++Q.usedTimes;break}}return Q===void 0&&(Q=new O5(i,L,z,s),u.push(Q)),Q}function Y(z){if(--z.usedTimes===0){let L=u.indexOf(z);u[L]=u[u.length-1],u.pop(),z.destroy()}}function ee(z){l.remove(z)}function ne(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:I,acquireProgram:ie,releaseProgram:Y,releaseShaderCache:ee,programs:u,dispose:ne}}function G5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function W5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,_,S,w,A,x){let p=i[e];return p===void 0?(p={id:v.id,object:v,geometry:_,material:S,groupOrder:w,renderOrder:v.renderOrder,z:A,group:x},i[e]=p):(p.id=v.id,p.object=v,p.geometry=_,p.material=S,p.groupOrder=w,p.renderOrder=v.renderOrder,p.z=A,p.group=x),e++,p}function o(v,_,S,w,A,x){let p=a(v,_,S,w,A,x);S.transmission>0?n.push(p):S.transparent===!0?r.push(p):t.push(p)}function l(v,_,S,w,A,x){let p=a(v,_,S,w,A,x);S.transmission>0?n.unshift(p):S.transparent===!0?r.unshift(p):t.unshift(p)}function f(v,_){t.length>1&&t.sort(v||W5),n.length>1&&n.sort(_||vv),r.length>1&&r.sort(_||vv)}function u(){for(let v=e,_=i.length;v<_;v++){let S=i[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:f}}function q5(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new xv,i.set(n,[a])):r>=s.length?(a=new xv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function X5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ce,color:new An};break;case"SpotLight":t={position:new ce,direction:new ce,color:new An,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new An,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new An,groundColor:new An};break;case"RectAreaLight":t={color:new An,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return i[e.id]=t,t}}}function Z5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K5=0;function Y5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $5(i){let e=new X5,t=Z5(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new ce);let r=new ce,s=new oi,a=new oi;function o(f){let u=0,v=0,_=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let S=0,w=0,A=0,x=0,p=0,G=0,U=0,I=0,ie=0,Y=0,ee=0;f.sort(Y5);for(let z=0,L=f.length;z<L;z++){let Q=f[z],Ee=Q.color,ve=Q.intensity,Te=Q.distance,$=Q.shadow&&Q.shadow.map?Q.shadow.map.texture:null;if(Q.isAmbientLight)u+=Ee.r*ve,v+=Ee.g*ve,_+=Ee.b*ve;else if(Q.isLightProbe){for(let ye=0;ye<9;ye++)n.probe[ye].addScaledVector(Q.sh.coefficients[ye],ve);ee++}else if(Q.isDirectionalLight){let ye=e.get(Q);if(ye.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let We=Q.shadow,oe=t.get(Q);oe.shadowIntensity=We.intensity,oe.shadowBias=We.bias,oe.shadowNormalBias=We.normalBias,oe.shadowRadius=We.radius,oe.shadowMapSize=We.mapSize,n.directionalShadow[S]=oe,n.directionalShadowMap[S]=$,n.directionalShadowMatrix[S]=Q.shadow.matrix,G++}n.directional[S]=ye,S++}else if(Q.isSpotLight){let ye=e.get(Q);ye.position.setFromMatrixPosition(Q.matrixWorld),ye.color.copy(Ee).multiplyScalar(ve),ye.distance=Te,ye.coneCos=Math.cos(Q.angle),ye.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),ye.decay=Q.decay,n.spot[A]=ye;let We=Q.shadow;if(Q.map&&(n.spotLightMap[ie]=Q.map,ie++,We.updateMatrices(Q),Q.castShadow&&Y++),n.spotLightMatrix[A]=We.matrix,Q.castShadow){let oe=t.get(Q);oe.shadowIntensity=We.intensity,oe.shadowBias=We.bias,oe.shadowNormalBias=We.normalBias,oe.shadowRadius=We.radius,oe.shadowMapSize=We.mapSize,n.spotShadow[A]=oe,n.spotShadowMap[A]=$,I++}A++}else if(Q.isRectAreaLight){let ye=e.get(Q);ye.color.copy(Ee).multiplyScalar(ve),ye.halfWidth.set(Q.width*.5,0,0),ye.halfHeight.set(0,Q.height*.5,0),n.rectArea[x]=ye,x++}else if(Q.isPointLight){let ye=e.get(Q);if(ye.color.copy(Q.color).multiplyScalar(Q.intensity),ye.distance=Q.distance,ye.decay=Q.decay,Q.castShadow){let We=Q.shadow,oe=t.get(Q);oe.shadowIntensity=We.intensity,oe.shadowBias=We.bias,oe.shadowNormalBias=We.normalBias,oe.shadowRadius=We.radius,oe.shadowMapSize=We.mapSize,oe.shadowCameraNear=We.camera.near,oe.shadowCameraFar=We.camera.far,n.pointShadow[w]=oe,n.pointShadowMap[w]=$,n.pointShadowMatrix[w]=Q.shadow.matrix,U++}n.point[w]=ye,w++}else if(Q.isHemisphereLight){let ye=e.get(Q);ye.skyColor.copy(Q.color).multiplyScalar(ve),ye.groundColor.copy(Q.groundColor).multiplyScalar(ve),n.hemi[p]=ye,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=_;let ne=n.hash;(ne.directionalLength!==S||ne.pointLength!==w||ne.spotLength!==A||ne.rectAreaLength!==x||ne.hemiLength!==p||ne.numDirectionalShadows!==G||ne.numPointShadows!==U||ne.numSpotShadows!==I||ne.numSpotMaps!==ie||ne.numLightProbes!==ee)&&(n.directional.length=S,n.spot.length=A,n.rectArea.length=x,n.point.length=w,n.hemi.length=p,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=G,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=I+ie-Y,n.spotLightMap.length=ie,n.numSpotLightShadowsWithMaps=Y,n.numLightProbes=ee,ne.directionalLength=S,ne.pointLength=w,ne.spotLength=A,ne.rectAreaLength=x,ne.hemiLength=p,ne.numDirectionalShadows=G,ne.numPointShadows=U,ne.numSpotShadows=I,ne.numSpotMaps=ie,ne.numLightProbes=ee,n.version=K5++)}function l(f,u){let v=0,_=0,S=0,w=0,A=0,x=u.matrixWorldInverse;for(let p=0,G=f.length;p<G;p++){let U=f[p];if(U.isDirectionalLight){let I=n.directional[v];I.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),v++}else if(U.isSpotLight){let I=n.spot[S];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),S++}else if(U.isRectAreaLight){let I=n.rectArea[w];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(x),a.identity(),s.copy(U.matrixWorld),s.premultiply(x),a.extractRotation(s),I.halfWidth.set(U.width*.5,0,0),I.halfHeight.set(0,U.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(U.isPointLight){let I=n.point[_];I.position.setFromMatrixPosition(U.matrixWorld),I.position.applyMatrix4(x),_++}else if(U.isHemisphereLight){let I=n.hemi[A];I.direction.setFromMatrixPosition(U.matrixWorld),I.direction.transformDirection(x),A++}}}return{setup:o,setupView:l,state:n}}function _v(i){let e=new $5(i),t=[],n=[];function r(u){f.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function J5(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _v(i),e.set(r,[o])):s>=a.length?(o=new _v(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j5=`uniform sampler2D shadow_pass;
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
}`;function eS(i,e,t){let n=new Mu,r=new ut,s=new ut,a=new Nn,o=new Th({depthPacking:I2}),l=new Ah,f={},u=t.maxTextureSize,v={[cs]:Bi,[Bi]:cs,[_i]:_i},_=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Q5,fragmentShader:j5}),S=_.clone();S.defines.HORIZONTAL_PASS=1;let w=new Qn;w.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Mn(w,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jp;let p=this.type;this.render=function(Y,ee,ne){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||Y.length===0)return;let z=i.getRenderTarget(),L=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),Ee=i.state;Ee.setBlending(ks),Ee.buffers.color.setClear(1,1,1,1),Ee.buffers.depth.setTest(!0),Ee.setScissorTest(!1);let ve=p!==ra&&this.type===ra,Te=p===ra&&this.type!==ra;for(let $=0,ye=Y.length;$<ye;$++){let We=Y[$],oe=We.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",We,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let Ke=oe.getFrameExtents();if(r.multiply(Ke),s.copy(oe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Ke.x),r.x=s.x*Ke.x,oe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Ke.y),r.y=s.y*Ke.y,oe.mapSize.y=s.y)),oe.map===null||ve===!0||Te===!0){let Re=this.type!==ra?{minFilter:Tr,magFilter:Tr}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Oi(r.x,r.y,Re),oe.map.texture.name=We.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let st=oe.getViewportCount();for(let Re=0;Re<st;Re++){let Gt=oe.getViewport(Re);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),Ee.viewport(a),oe.updateMatrices(We,Re),n=oe.getFrustum(),I(ee,ne,oe.camera,We,this.type)}oe.isPointLightShadow!==!0&&this.type===ra&&G(oe,ne),oe.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(z,L,Q)};function G(Y,ee){let ne=e.update(A);_.defines.VSM_SAMPLES!==Y.blurSamples&&(_.defines.VSM_SAMPLES=Y.blurSamples,S.defines.VSM_SAMPLES=Y.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),Y.mapPass===null&&(Y.mapPass=new Oi(r.x,r.y)),_.uniforms.shadow_pass.value=Y.map.texture,_.uniforms.resolution.value=Y.mapSize,_.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.mapPass),i.clear(),i.renderBufferDirect(ee,null,ne,_,A,null),S.uniforms.shadow_pass.value=Y.mapPass.texture,S.uniforms.resolution.value=Y.mapSize,S.uniforms.radius.value=Y.radius,i.setRenderTarget(Y.map),i.clear(),i.renderBufferDirect(ee,null,ne,S,A,null)}function U(Y,ee,ne,z){let L=null,Q=ne.isPointLight===!0?Y.customDistanceMaterial:Y.customDepthMaterial;if(Q!==void 0)L=Q;else if(L=ne.isPointLight===!0?l:o,i.localClippingEnabled&&ee.clipShadows===!0&&Array.isArray(ee.clippingPlanes)&&ee.clippingPlanes.length!==0||ee.displacementMap&&ee.displacementScale!==0||ee.alphaMap&&ee.alphaTest>0||ee.map&&ee.alphaTest>0){let Ee=L.uuid,ve=ee.uuid,Te=f[Ee];Te===void 0&&(Te={},f[Ee]=Te);let $=Te[ve];$===void 0&&($=L.clone(),Te[ve]=$,ee.addEventListener("dispose",ie)),L=$}if(L.visible=ee.visible,L.wireframe=ee.wireframe,z===ra?L.side=ee.shadowSide!==null?ee.shadowSide:ee.side:L.side=ee.shadowSide!==null?ee.shadowSide:v[ee.side],L.alphaMap=ee.alphaMap,L.alphaTest=ee.alphaTest,L.map=ee.map,L.clipShadows=ee.clipShadows,L.clippingPlanes=ee.clippingPlanes,L.clipIntersection=ee.clipIntersection,L.displacementMap=ee.displacementMap,L.displacementScale=ee.displacementScale,L.displacementBias=ee.displacementBias,L.wireframeLinewidth=ee.wireframeLinewidth,L.linewidth=ee.linewidth,ne.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Ee=i.properties.get(L);Ee.light=ne}return L}function I(Y,ee,ne,z,L){if(Y.visible===!1)return;if(Y.layers.test(ee.layers)&&(Y.isMesh||Y.isLine||Y.isPoints)&&(Y.castShadow||Y.receiveShadow&&L===ra)&&(!Y.frustumCulled||n.intersectsObject(Y))){Y.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,Y.matrixWorld);let ve=e.update(Y),Te=Y.material;if(Array.isArray(Te)){let $=ve.groups;for(let ye=0,We=$.length;ye<We;ye++){let oe=$[ye],Ke=Te[oe.materialIndex];if(Ke&&Ke.visible){let st=U(Y,Ke,z,L);Y.onBeforeShadow(i,Y,ee,ne,ve,st,oe),i.renderBufferDirect(ne,null,ve,st,Y,oe),Y.onAfterShadow(i,Y,ee,ne,ve,st,oe)}}}else if(Te.visible){let $=U(Y,Te,z,L);Y.onBeforeShadow(i,Y,ee,ne,ve,$,null),i.renderBufferDirect(ne,null,ve,$,Y,null),Y.onAfterShadow(i,Y,ee,ne,ve,$,null)}}let Ee=Y.children;for(let ve=0,Te=Ee.length;ve<Te;ve++)I(Ee[ve],ee,ne,z,L)}function ie(Y){Y.target.removeEventListener("dispose",ie);for(let ne in f){let z=f[ne],L=Y.target.uuid;L in z&&(z[L].dispose(),delete z[L])}}}var tS={[Nh]:kh,[Oh]:Gh,[Hh]:Wh,[jo]:Vh,[kh]:Nh,[Gh]:Oh,[Wh]:Hh,[Vh]:jo};function nS(i,e){function t(){let se=!1,It=new Nn,Fe=null,Ge=new Nn(0,0,0,0);return{setMask:function(Pt){Fe!==Pt&&!se&&(i.colorMask(Pt,Pt,Pt,Pt),Fe=Pt)},setLocked:function(Pt){se=Pt},setClear:function(Pt,vt,wn,li,ti){ti===!0&&(Pt*=li,vt*=li,wn*=li),It.set(Pt,vt,wn,li),Ge.equals(It)===!1&&(i.clearColor(Pt,vt,wn,li),Ge.copy(It))},reset:function(){se=!1,Fe=null,Ge.set(-1,0,0,0)}}}function n(){let se=!1,It=!1,Fe=null,Ge=null,Pt=null;return{setReversed:function(vt){if(It!==vt){let wn=e.get("EXT_clip_control");It?wn.clipControlEXT(wn.LOWER_LEFT_EXT,wn.ZERO_TO_ONE_EXT):wn.clipControlEXT(wn.LOWER_LEFT_EXT,wn.NEGATIVE_ONE_TO_ONE_EXT);let li=Pt;Pt=null,this.setClear(li)}It=vt},getReversed:function(){return It},setTest:function(vt){vt?je(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(vt){Fe!==vt&&!se&&(i.depthMask(vt),Fe=vt)},setFunc:function(vt){if(It&&(vt=tS[vt]),Ge!==vt){switch(vt){case Nh:i.depthFunc(i.NEVER);break;case kh:i.depthFunc(i.ALWAYS);break;case Oh:i.depthFunc(i.LESS);break;case jo:i.depthFunc(i.LEQUAL);break;case Hh:i.depthFunc(i.EQUAL);break;case Vh:i.depthFunc(i.GEQUAL);break;case Gh:i.depthFunc(i.GREATER);break;case Wh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=vt}},setLocked:function(vt){se=vt},setClear:function(vt){Pt!==vt&&(It&&(vt=1-vt),i.clearDepth(vt),Pt=vt)},reset:function(){se=!1,Fe=null,Ge=null,Pt=null,It=!1}}}function r(){let se=!1,It=null,Fe=null,Ge=null,Pt=null,vt=null,wn=null,li=null,ti=null;return{setTest:function(Ye){se||(Ye?je(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ye){It!==Ye&&!se&&(i.stencilMask(Ye),It=Ye)},setFunc:function(Ye,Un,mr){(Fe!==Ye||Ge!==Un||Pt!==mr)&&(i.stencilFunc(Ye,Un,mr),Fe=Ye,Ge=Un,Pt=mr)},setOp:function(Ye,Un,mr){(vt!==Ye||wn!==Un||li!==mr)&&(i.stencilOp(Ye,Un,mr),vt=Ye,wn=Un,li=mr)},setLocked:function(Ye){se=Ye},setClear:function(Ye){ti!==Ye&&(i.clearStencil(Ye),ti=Ye)},reset:function(){se=!1,It=null,Fe=null,Ge=null,Pt=null,vt=null,wn=null,li=null,ti=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,f=new WeakMap,u={},v={},_=new WeakMap,S=[],w=null,A=!1,x=null,p=null,G=null,U=null,I=null,ie=null,Y=null,ee=new An(0,0,0),ne=0,z=!1,L=null,Q=null,Ee=null,ve=null,Te=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,We=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(We=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ye=We>=1):oe.indexOf("OpenGL ES")!==-1&&(We=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ye=We>=2);let Ke=null,st={},Re=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Zt=new Nn().fromArray(Re),Ce=new Nn().fromArray(Gt);function Xe(se,It,Fe,Ge){let Pt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(se,vt),i.texParameteri(se,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(se,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wn=0;wn<Fe;wn++)se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(It+wn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return vt}let et={};et[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),je(i.DEPTH_TEST),a.setFunc(jo),qe(!1),Lt(Qp),je(i.CULL_FACE),V(ks);function je(se){u[se]!==!0&&(i.enable(se),u[se]=!0)}function kt(se){u[se]!==!1&&(i.disable(se),u[se]=!1)}function Ft(se,It){return v[se]!==It?(i.bindFramebuffer(se,It),v[se]=It,se===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=It),se===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=It),!0):!1}function an(se,It){let Fe=S,Ge=!1;if(se){Fe=_.get(It),Fe===void 0&&(Fe=[],_.set(It,Fe));let Pt=se.textures;if(Fe.length!==Pt.length||Fe[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,wn=Pt.length;vt<wn;vt++)Fe[vt]=i.COLOR_ATTACHMENT0+vt;Fe.length=Pt.length,Ge=!0}}else Fe[0]!==i.BACK&&(Fe[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Fe)}function _n(se){return w!==se?(i.useProgram(se),w=se,!0):!1}let Pe={[go]:i.FUNC_ADD,[h2]:i.FUNC_SUBTRACT,[f2]:i.FUNC_REVERSE_SUBTRACT};Pe[d2]=i.MIN,Pe[p2]=i.MAX;let nt={[m2]:i.ZERO,[To]:i.ONE,[g2]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[b2]:i.SRC_ALPHA_SATURATE,[y2]:i.DST_COLOR,[x2]:i.DST_ALPHA,[v2]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[M2]:i.ONE_MINUS_DST_COLOR,[_2]:i.ONE_MINUS_DST_ALPHA,[S2]:i.CONSTANT_COLOR,[w2]:i.ONE_MINUS_CONSTANT_COLOR,[E2]:i.CONSTANT_ALPHA,[T2]:i.ONE_MINUS_CONSTANT_ALPHA};function V(se,It,Fe,Ge,Pt,vt,wn,li,ti,Ye){if(se===ks){A===!0&&(kt(i.BLEND),A=!1);return}if(A===!1&&(je(i.BLEND),A=!0),se!==Eo){if(se!==x||Ye!==z){if((p!==go||I!==go)&&(i.blendEquation(i.FUNC_ADD),p=go,I=go),Ye)switch(se){case Qo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case em:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",se);break}else switch(se){case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case em:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",se);break}G=null,U=null,ie=null,Y=null,ee.set(0,0,0),ne=0,x=se,z=Ye}return}Pt=Pt||It,vt=vt||Fe,wn=wn||Ge,(It!==p||Pt!==I)&&(i.blendEquationSeparate(Pe[It],Pe[Pt]),p=It,I=Pt),(Fe!==G||Ge!==U||vt!==ie||wn!==Y)&&(i.blendFuncSeparate(nt[Fe],nt[Ge],nt[vt],nt[wn]),G=Fe,U=Ge,ie=vt,Y=wn),(li.equals(ee)===!1||ti!==ne)&&(i.blendColor(li.r,li.g,li.b,ti),ee.copy(li),ne=ti),x=se,z=!1}function pt(se,It){se.side===_i?kt(i.CULL_FACE):je(i.CULL_FACE);let Fe=se.side===Bi;It&&(Fe=!Fe),qe(Fe),se.blending===Qo&&se.transparent===!1?V(ks):V(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),a.setFunc(se.depthFunc),a.setTest(se.depthTest),a.setMask(se.depthWrite),s.setMask(se.colorWrite);let Ge=se.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(se.stencilWriteMask),o.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),o.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),Qt(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?je(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(se){L!==se&&(se?i.frontFace(i.CW):i.frontFace(i.CCW),L=se)}function Lt(se){se!==l2?(je(i.CULL_FACE),se!==Q&&(se===Qp?i.cullFace(i.BACK):se===c2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),Q=se}function ot(se){se!==Ee&&(ye&&i.lineWidth(se),Ee=se)}function Qt(se,It,Fe){se?(je(i.POLYGON_OFFSET_FILL),(ve!==It||Te!==Fe)&&(i.polygonOffset(It,Fe),ve=It,Te=Fe)):kt(i.POLYGON_OFFSET_FILL)}function ze(se){se?je(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function F(se){se===void 0&&(se=i.TEXTURE0+$-1),Ke!==se&&(i.activeTexture(se),Ke=se)}function C(se,It,Fe){Fe===void 0&&(Ke===null?Fe=i.TEXTURE0+$-1:Fe=Ke);let Ge=st[Fe];Ge===void 0&&(Ge={type:void 0,texture:void 0},st[Fe]=Ge),(Ge.type!==se||Ge.texture!==It)&&(Ke!==Fe&&(i.activeTexture(Fe),Ke=Fe),i.bindTexture(se,It||et[se]),Ge.type=se,Ge.texture=It)}function te(){let se=st[Ke];se!==void 0&&se.type!==void 0&&(i.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function be(){try{i.compressedTexImage2D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function He(){try{i.texSubImage2D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Pn(){try{i.texStorage2D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Qe(){try{i.texStorage3D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function Mt(){try{i.texImage3D.apply(i,arguments)}catch(se){console.error("THREE.WebGLState:",se)}}function pn(se){Zt.equals(se)===!1&&(i.scissor(se.x,se.y,se.z,se.w),Zt.copy(se))}function Ot(se){Ce.equals(se)===!1&&(i.viewport(se.x,se.y,se.z,se.w),Ce.copy(se))}function Dn(se,It){let Fe=f.get(It);Fe===void 0&&(Fe=new WeakMap,f.set(It,Fe));let Ge=Fe.get(se);Ge===void 0&&(Ge=i.getUniformBlockIndex(It,se.name),Fe.set(se,Ge))}function cn(se,It){let Ge=f.get(It).get(se);l.get(It)!==Ge&&(i.uniformBlockBinding(It,Ge,se.__bindingPointIndex),l.set(It,Ge))}function Kn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Ke=null,st={},v={},_=new WeakMap,S=[],w=null,A=!1,x=null,p=null,G=null,U=null,I=null,ie=null,Y=null,ee=new An(0,0,0),ne=0,z=!1,L=null,Q=null,Ee=null,ve=null,Te=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:je,disable:kt,bindFramebuffer:Ft,drawBuffers:an,useProgram:_n,setBlending:V,setMaterial:pt,setFlipSided:qe,setCullFace:Lt,setLineWidth:ot,setPolygonOffset:Qt,setScissorTest:ze,activeTexture:F,bindTexture:C,unbindTexture:te,compressedTexImage2D:be,compressedTexImage3D:Ve,texImage2D:St,texImage3D:Mt,updateUBOMapping:Dn,uniformBlockBinding:cn,texStorage2D:Pn,texStorage3D:Qe,texSubImage2D:He,texSubImage3D:Tt,compressedTexSubImage2D:yt,compressedTexSubImage3D:xt,scissor:pn,viewport:Ot,reset:Kn}}function iS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ut,u=new WeakMap,v,_=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(F,C){return S?new OffscreenCanvas(F,C):oc("canvas")}function A(F,C,te){let be=1,Ve=ze(F);if((Ve.width>te||Ve.height>te)&&(be=te/Math.max(Ve.width,Ve.height)),be<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let He=Math.floor(be*Ve.width),Tt=Math.floor(be*Ve.height);v===void 0&&(v=w(He,Tt));let yt=C?w(He,Tt):v;return yt.width=He,yt.height=Tt,yt.getContext("2d").drawImage(F,0,0,He,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ve.width+"x"+Ve.height+") to ("+He+"x"+Tt+")."),yt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ve.width+"x"+Ve.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function G(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(F,C,te,be,Ve=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let He=C;if(C===i.RED&&(te===i.FLOAT&&(He=i.R32F),te===i.HALF_FLOAT&&(He=i.R16F),te===i.UNSIGNED_BYTE&&(He=i.R8)),C===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(He=i.R8UI),te===i.UNSIGNED_SHORT&&(He=i.R16UI),te===i.UNSIGNED_INT&&(He=i.R32UI),te===i.BYTE&&(He=i.R8I),te===i.SHORT&&(He=i.R16I),te===i.INT&&(He=i.R32I)),C===i.RG&&(te===i.FLOAT&&(He=i.RG32F),te===i.HALF_FLOAT&&(He=i.RG16F),te===i.UNSIGNED_BYTE&&(He=i.RG8)),C===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(He=i.RG8UI),te===i.UNSIGNED_SHORT&&(He=i.RG16UI),te===i.UNSIGNED_INT&&(He=i.RG32UI),te===i.BYTE&&(He=i.RG8I),te===i.SHORT&&(He=i.RG16I),te===i.INT&&(He=i.RG32I)),C===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(He=i.RGB8UI),te===i.UNSIGNED_SHORT&&(He=i.RGB16UI),te===i.UNSIGNED_INT&&(He=i.RGB32UI),te===i.BYTE&&(He=i.RGB8I),te===i.SHORT&&(He=i.RGB16I),te===i.INT&&(He=i.RGB32I)),C===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(He=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(He=i.RGBA16UI),te===i.UNSIGNED_INT&&(He=i.RGBA32UI),te===i.BYTE&&(He=i.RGBA8I),te===i.SHORT&&(He=i.RGBA16I),te===i.INT&&(He=i.RGBA32I)),C===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(He=i.RGB9_E5),C===i.RGBA){let Tt=Ve?fu:Yn.getTransfer(be);te===i.FLOAT&&(He=i.RGBA32F),te===i.HALF_FLOAT&&(He=i.RGBA16F),te===i.UNSIGNED_BYTE&&(He=Tt===si?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(He=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(He=i.RGB5_A1)}return(He===i.R16F||He===i.R32F||He===i.RG16F||He===i.RG32F||He===i.RGBA16F||He===i.RGBA32F)&&e.get("EXT_color_buffer_float"),He}function I(F,C){let te;return F?C===null||C===Ao||C===hl?te=i.DEPTH24_STENCIL8:C===Es?te=i.DEPTH32F_STENCIL8:C===gc&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ao||C===hl?te=i.DEPTH_COMPONENT24:C===Es?te=i.DEPTH_COMPONENT32F:C===gc&&(te=i.DEPTH_COMPONENT16),te}function ie(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Tr&&F.minFilter!==cr?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function Y(F){let C=F.target;C.removeEventListener("dispose",Y),ne(C),C.isVideoTexture&&u.delete(C)}function ee(F){let C=F.target;C.removeEventListener("dispose",ee),L(C)}function ne(F){let C=n.get(F);if(C.__webglInit===void 0)return;let te=F.source,be=_.get(te);if(be){let Ve=be[C.__cacheKey];Ve.usedTimes--,Ve.usedTimes===0&&z(F),Object.keys(be).length===0&&_.delete(te)}n.remove(F)}function z(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let te=F.source,be=_.get(te);delete be[C.__cacheKey],a.memory.textures--}function L(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(C.__webglFramebuffer[be]))for(let Ve=0;Ve<C.__webglFramebuffer[be].length;Ve++)i.deleteFramebuffer(C.__webglFramebuffer[be][Ve]);else i.deleteFramebuffer(C.__webglFramebuffer[be]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[be])}else{if(Array.isArray(C.__webglFramebuffer))for(let be=0;be<C.__webglFramebuffer.length;be++)i.deleteFramebuffer(C.__webglFramebuffer[be]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let be=0;be<C.__webglColorRenderbuffer.length;be++)C.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[be]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let te=F.textures;for(let be=0,Ve=te.length;be<Ve;be++){let He=n.get(te[be]);He.__webglTexture&&(i.deleteTexture(He.__webglTexture),a.memory.textures--),n.remove(te[be])}n.remove(F)}let Q=0;function Ee(){Q=0}function ve(){let F=Q;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),Q+=1,F}function Te(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function $(F,C){let te=n.get(F);if(F.isVideoTexture&&ot(F),F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){let be=F.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(te,F,C);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+C)}function ye(F,C){let te=n.get(F);if(F.version>0&&te.__version!==F.version){Ce(te,F,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+C)}function We(F,C){let te=n.get(F);if(F.version>0&&te.__version!==F.version){Ce(te,F,C);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+C)}function oe(F,C){let te=n.get(F);if(F.version>0&&te.__version!==F.version){Xe(te,F,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+C)}let Ke={[ac]:i.REPEAT,[ta]:i.CLAMP_TO_EDGE,[ch]:i.MIRRORED_REPEAT},st={[Tr]:i.NEAREST,[P2]:i.NEAREST_MIPMAP_NEAREST,[Nu]:i.NEAREST_MIPMAP_LINEAR,[cr]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Re={[z2]:i.NEVER,[H2]:i.ALWAYS,[U2]:i.LESS,[pm]:i.LEQUAL,[B2]:i.EQUAL,[O2]:i.GEQUAL,[N2]:i.GREATER,[k2]:i.NOTEQUAL};function Gt(F,C){if(C.type===Es&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===cr||C.magFilter===Qh||C.magFilter===Nu||C.magFilter===ws||C.minFilter===cr||C.minFilter===Qh||C.minFilter===Nu||C.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ke[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ke[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ke[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,st[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,st[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Tr||C.minFilter!==Nu&&C.minFilter!==ws||C.type===Es&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Zt(F,C){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",Y));let be=C.source,Ve=_.get(be);Ve===void 0&&(Ve={},_.set(be,Ve));let He=Te(C);if(He!==F.__cacheKey){Ve[He]===void 0&&(Ve[He]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),Ve[He].usedTimes++;let Tt=Ve[F.__cacheKey];Tt!==void 0&&(Ve[F.__cacheKey].usedTimes--,Tt.usedTimes===0&&z(C)),F.__cacheKey=He,F.__webglTexture=Ve[He].texture}return te}function Ce(F,C,te){let be=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(be=i.TEXTURE_3D);let Ve=Zt(F,C),He=C.source;t.bindTexture(be,F.__webglTexture,i.TEXTURE0+te);let Tt=n.get(He);if(He.version!==Tt.__version||Ve===!0){t.activeTexture(i.TEXTURE0+te);let yt=Yn.getPrimaries(Yn.workingColorSpace),xt=C.colorSpace===ka?null:Yn.getPrimaries(C.colorSpace),Pn=C.colorSpace===ka||yt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pn);let Qe=A(C.image,!1,r.maxTextureSize);Qe=Qt(C,Qe);let St=s.convert(C.format,C.colorSpace),Mt=s.convert(C.type),pn=U(C.internalFormat,St,Mt,C.colorSpace,C.isVideoTexture);Gt(be,C);let Ot,Dn=C.mipmaps,cn=C.isVideoTexture!==!0,Kn=Tt.__version===void 0||Ve===!0,se=He.dataReady,It=ie(C,Qe);if(C.isDepthTexture)pn=I(C.format===el,C.type),Kn&&(cn?t.texStorage2D(i.TEXTURE_2D,1,pn,Qe.width,Qe.height):t.texImage2D(i.TEXTURE_2D,0,pn,Qe.width,Qe.height,0,St,Mt,null));else if(C.isDataTexture)if(Dn.length>0){cn&&Kn&&t.texStorage2D(i.TEXTURE_2D,It,pn,Dn[0].width,Dn[0].height);for(let Fe=0,Ge=Dn.length;Fe<Ge;Fe++)Ot=Dn[Fe],cn?se&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Ot.width,Ot.height,St,Mt,Ot.data):t.texImage2D(i.TEXTURE_2D,Fe,pn,Ot.width,Ot.height,0,St,Mt,Ot.data);C.generateMipmaps=!1}else cn?(Kn&&t.texStorage2D(i.TEXTURE_2D,It,pn,Qe.width,Qe.height),se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Qe.width,Qe.height,St,Mt,Qe.data)):t.texImage2D(i.TEXTURE_2D,0,pn,Qe.width,Qe.height,0,St,Mt,Qe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){cn&&Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,pn,Dn[0].width,Dn[0].height,Qe.depth);for(let Fe=0,Ge=Dn.length;Fe<Ge;Fe++)if(Ot=Dn[Fe],C.format!==Qr)if(St!==null)if(cn){if(se)if(C.layerUpdates.size>0){let Pt=Mm(Ot.width,Ot.height,C.format,C.type);for(let vt of C.layerUpdates){let wn=Ot.data.subarray(vt*Pt/Ot.data.BYTES_PER_ELEMENT,(vt+1)*Pt/Ot.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,vt,Ot.width,Ot.height,1,St,wn)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Ot.width,Ot.height,Qe.depth,St,Ot.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Fe,pn,Ot.width,Ot.height,Qe.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else cn?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,Ot.width,Ot.height,Qe.depth,St,Mt,Ot.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Fe,pn,Ot.width,Ot.height,Qe.depth,0,St,Mt,Ot.data)}else{cn&&Kn&&t.texStorage2D(i.TEXTURE_2D,It,pn,Dn[0].width,Dn[0].height);for(let Fe=0,Ge=Dn.length;Fe<Ge;Fe++)Ot=Dn[Fe],C.format!==Qr?St!==null?cn?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Fe,0,0,Ot.width,Ot.height,St,Ot.data):t.compressedTexImage2D(i.TEXTURE_2D,Fe,pn,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):cn?se&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,Ot.width,Ot.height,St,Mt,Ot.data):t.texImage2D(i.TEXTURE_2D,Fe,pn,Ot.width,Ot.height,0,St,Mt,Ot.data)}else if(C.isDataArrayTexture)if(cn){if(Kn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,It,pn,Qe.width,Qe.height,Qe.depth),se)if(C.layerUpdates.size>0){let Fe=Mm(Qe.width,Qe.height,C.format,C.type);for(let Ge of C.layerUpdates){let Pt=Qe.data.subarray(Ge*Fe/Qe.data.BYTES_PER_ELEMENT,(Ge+1)*Fe/Qe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Qe.width,Qe.height,1,St,Mt,Pt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Qe.width,Qe.height,Qe.depth,St,Mt,Qe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pn,Qe.width,Qe.height,Qe.depth,0,St,Mt,Qe.data);else if(C.isData3DTexture)cn?(Kn&&t.texStorage3D(i.TEXTURE_3D,It,pn,Qe.width,Qe.height,Qe.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Qe.width,Qe.height,Qe.depth,St,Mt,Qe.data)):t.texImage3D(i.TEXTURE_3D,0,pn,Qe.width,Qe.height,Qe.depth,0,St,Mt,Qe.data);else if(C.isFramebufferTexture){if(Kn)if(cn)t.texStorage2D(i.TEXTURE_2D,It,pn,Qe.width,Qe.height);else{let Fe=Qe.width,Ge=Qe.height;for(let Pt=0;Pt<It;Pt++)t.texImage2D(i.TEXTURE_2D,Pt,pn,Fe,Ge,0,St,Mt,null),Fe>>=1,Ge>>=1}}else if(Dn.length>0){if(cn&&Kn){let Fe=ze(Dn[0]);t.texStorage2D(i.TEXTURE_2D,It,pn,Fe.width,Fe.height)}for(let Fe=0,Ge=Dn.length;Fe<Ge;Fe++)Ot=Dn[Fe],cn?se&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,St,Mt,Ot):t.texImage2D(i.TEXTURE_2D,Fe,pn,St,Mt,Ot);C.generateMipmaps=!1}else if(cn){if(Kn){let Fe=ze(Qe);t.texStorage2D(i.TEXTURE_2D,It,pn,Fe.width,Fe.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Mt,Qe)}else t.texImage2D(i.TEXTURE_2D,0,pn,St,Mt,Qe);x(C)&&p(be),Tt.__version=He.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Xe(F,C,te){if(C.image.length!==6)return;let be=Zt(F,C),Ve=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+te);let He=n.get(Ve);if(Ve.version!==He.__version||be===!0){t.activeTexture(i.TEXTURE0+te);let Tt=Yn.getPrimaries(Yn.workingColorSpace),yt=C.colorSpace===ka?null:Yn.getPrimaries(C.colorSpace),xt=C.colorSpace===ka||Tt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Pn=C.isCompressedTexture||C.image[0].isCompressedTexture,Qe=C.image[0]&&C.image[0].isDataTexture,St=[];for(let Ge=0;Ge<6;Ge++)!Pn&&!Qe?St[Ge]=A(C.image[Ge],!0,r.maxCubemapSize):St[Ge]=Qe?C.image[Ge].image:C.image[Ge],St[Ge]=Qt(C,St[Ge]);let Mt=St[0],pn=s.convert(C.format,C.colorSpace),Ot=s.convert(C.type),Dn=U(C.internalFormat,pn,Ot,C.colorSpace),cn=C.isVideoTexture!==!0,Kn=He.__version===void 0||be===!0,se=Ve.dataReady,It=ie(C,Mt);Gt(i.TEXTURE_CUBE_MAP,C);let Fe;if(Pn){cn&&Kn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,Dn,Mt.width,Mt.height);for(let Ge=0;Ge<6;Ge++){Fe=St[Ge].mipmaps;for(let Pt=0;Pt<Fe.length;Pt++){let vt=Fe[Pt];C.format!==Qr?pn!==null?cn?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt,0,0,vt.width,vt.height,pn,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt,Dn,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):cn?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt,0,0,vt.width,vt.height,pn,Ot,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt,Dn,vt.width,vt.height,0,pn,Ot,vt.data)}}}else{if(Fe=C.mipmaps,cn&&Kn){Fe.length>0&&It++;let Ge=ze(St[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,Dn,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Qe){cn?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,St[Ge].width,St[Ge].height,pn,Ot,St[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Dn,St[Ge].width,St[Ge].height,0,pn,Ot,St[Ge].data);for(let Pt=0;Pt<Fe.length;Pt++){let wn=Fe[Pt].image[Ge].image;cn?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt+1,0,0,wn.width,wn.height,pn,Ot,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt+1,Dn,wn.width,wn.height,0,pn,Ot,wn.data)}}else{cn?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,pn,Ot,St[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Dn,pn,Ot,St[Ge]);for(let Pt=0;Pt<Fe.length;Pt++){let vt=Fe[Pt];cn?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt+1,0,0,pn,Ot,vt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Pt+1,Dn,pn,Ot,vt.image[Ge])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),He.__version=Ve.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function et(F,C,te,be,Ve,He){let Tt=s.convert(te.format,te.colorSpace),yt=s.convert(te.type),xt=U(te.internalFormat,Tt,yt,te.colorSpace),Pn=n.get(C),Qe=n.get(te);if(Qe.__renderTarget=C,!Pn.__hasExternalTextures){let St=Math.max(1,C.width>>He),Mt=Math.max(1,C.height>>He);Ve===i.TEXTURE_3D||Ve===i.TEXTURE_2D_ARRAY?t.texImage3D(Ve,He,xt,St,Mt,C.depth,0,Tt,yt,null):t.texImage2D(Ve,He,xt,St,Mt,0,Tt,yt,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Lt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,Ve,Qe.__webglTexture,0,qe(C)):(Ve===i.TEXTURE_2D||Ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,Ve,Qe.__webglTexture,He),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(F,C,te){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let be=C.depthTexture,Ve=be&&be.isDepthTexture?be.type:null,He=I(C.stencilBuffer,Ve),Tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=qe(C);Lt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,He,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,He,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,He,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,F)}else{let be=C.textures;for(let Ve=0;Ve<be.length;Ve++){let He=be[Ve],Tt=s.convert(He.format,He.colorSpace),yt=s.convert(He.type),xt=U(He.internalFormat,Tt,yt,He.colorSpace),Pn=qe(C);te&&Lt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pn,xt,C.width,C.height):Lt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pn,xt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,xt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let be=n.get(C.depthTexture);be.__renderTarget=C,(!be.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),$(C.depthTexture,0);let Ve=be.__webglTexture,He=qe(C);if(C.depthTexture.format===Jo)Lt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ve,0,He):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ve,0);else if(C.depthTexture.format===el)Lt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ve,0,He):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ve,0);else throw new Error("Unknown depthTexture format")}function Ft(F){let C=n.get(F),te=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let be=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),be){let Ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,be.removeEventListener("dispose",Ve)};be.addEventListener("dispose",Ve),C.__depthDisposeCallback=Ve}C.__boundDepthTexture=be}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");kt(C.__webglFramebuffer,F)}else if(te){C.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[be]),C.__webglDepthbuffer[be]===void 0)C.__webglDepthbuffer[be]=i.createRenderbuffer(),je(C.__webglDepthbuffer[be],F,!1);else{let Ve=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=C.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,He),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,He)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),je(C.__webglDepthbuffer,F,!1);else{let be=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function an(F,C,te){let be=n.get(F);C!==void 0&&et(be.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Ft(F)}function _n(F){let C=F.texture,te=n.get(F),be=n.get(C);F.addEventListener("dispose",ee);let Ve=F.textures,He=F.isWebGLCubeRenderTarget===!0,Tt=Ve.length>1;if(Tt||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=C.version,a.memory.textures++),He){te.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer[yt]=[];for(let xt=0;xt<C.mipmaps.length;xt++)te.__webglFramebuffer[yt][xt]=i.createFramebuffer()}else te.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer=[];for(let yt=0;yt<C.mipmaps.length;yt++)te.__webglFramebuffer[yt]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let yt=0,xt=Ve.length;yt<xt;yt++){let Pn=n.get(Ve[yt]);Pn.__webglTexture===void 0&&(Pn.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Lt(F)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let yt=0;yt<Ve.length;yt++){let xt=Ve[yt];te.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[yt]);let Pn=s.convert(xt.format,xt.colorSpace),Qe=s.convert(xt.type),St=U(xt.internalFormat,Pn,Qe,xt.colorSpace,F.isXRRenderTarget===!0),Mt=qe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,St,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,te.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),je(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(He){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,C);for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)et(te.__webglFramebuffer[yt][xt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xt);else et(te.__webglFramebuffer[yt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);x(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Tt){for(let yt=0,xt=Ve.length;yt<xt;yt++){let Pn=Ve[yt],Qe=n.get(Pn);t.bindTexture(i.TEXTURE_2D,Qe.__webglTexture),Gt(i.TEXTURE_2D,Pn),et(te.__webglFramebuffer,F,Pn,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),x(Pn)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let yt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(yt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(yt,be.__webglTexture),Gt(yt,C),C.mipmaps&&C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)et(te.__webglFramebuffer[xt],F,C,i.COLOR_ATTACHMENT0,yt,xt);else et(te.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,yt,0);x(C)&&p(yt),t.unbindTexture()}F.depthBuffer&&Ft(F)}function Pe(F){let C=F.textures;for(let te=0,be=C.length;te<be;te++){let Ve=C[te];if(x(Ve)){let He=G(F),Tt=n.get(Ve).__webglTexture;t.bindTexture(He,Tt),p(He),t.unbindTexture()}}}let nt=[],V=[];function pt(F){if(F.samples>0){if(Lt(F)===!1){let C=F.textures,te=F.width,be=F.height,Ve=i.COLOR_BUFFER_BIT,He=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(F),yt=C.length>1;if(yt)for(let xt=0;xt<C.length;xt++)t.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let xt=0;xt<C.length;xt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ve|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ve|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);let Pn=n.get(C[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pn,0)}i.blitFramebuffer(0,0,te,be,0,0,te,be,Ve,i.NEAREST),l===!0&&(nt.length=0,V.length=0,nt.push(i.COLOR_ATTACHMENT0+xt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(nt.push(He),V.push(He),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let xt=0;xt<C.length;xt++){t.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[xt]);let Pn=n.get(C[xt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Pn,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function qe(F){return Math.min(r.maxSamples,F.samples)}function Lt(F){let C=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ot(F){let C=a.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Qt(F,C){let te=F.colorSpace,be=F.format,Ve=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==tl&&te!==ka&&(Yn.getTransfer(te)===si?(be!==Qr||Ve!==sa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),C}function ze(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=ve,this.resetTextureUnits=Ee,this.setTexture2D=$,this.setTexture2DArray=ye,this.setTexture3D=We,this.setTextureCube=oe,this.rebindTextures=an,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Lt}function rS(i,e){function t(n,r=ka){let s,a=Yn.getTransfer(r);if(n===sa)return i.UNSIGNED_BYTE;if(n===ef)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===am)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rm)return i.BYTE;if(n===sm)return i.SHORT;if(n===gc)return i.UNSIGNED_SHORT;if(n===jh)return i.INT;if(n===Ao)return i.UNSIGNED_INT;if(n===Es)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===om)return i.ALPHA;if(n===lm)return i.RGB;if(n===Qr)return i.RGBA;if(n===cm)return i.LUMINANCE;if(n===um)return i.LUMINANCE_ALPHA;if(n===Jo)return i.DEPTH_COMPONENT;if(n===el)return i.DEPTH_STENCIL;if(n===hm)return i.RED;if(n===nf)return i.RED_INTEGER;if(n===fm)return i.RG;if(n===rf)return i.RG_INTEGER;if(n===sf)return i.RGBA_INTEGER;if(n===ku||n===Ou||n===Hu||n===Vu)if(a===si)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ku)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ku)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ou)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===af||n===of||n===lf||n===cf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===af)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===hf||n===ff)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uf||n===hf)return a===si?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ff)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===df||n===pf||n===mf||n===gf||n===vf||n===xf||n===_f||n===yf||n===Mf||n===bf||n===Sf||n===wf||n===Ef||n===Tf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===df)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ef)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tf)return a===si?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gu||n===Af||n===Rf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gu)return a===si?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Af)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dm||n===Cf||n===Pf||n===Lf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sS={type:"move"},qu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let A of e.hand.values()){let x=t.getJointPose(A,n),p=this._getHandJoint(f,A);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],_=u.position.distanceTo(v.position),S=.02,w=.005;f.inputState.pinching&&_>S+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=S-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},aS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`,Fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new $i,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:aS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mn(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zm=class extends Ua{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,u=null,v=null,_=null,S=null,w=null,A=new Fm,x=t.getContextAttributes(),p=null,G=null,U=[],I=[],ie=new ut,Y=null,ee=new Er;ee.viewport=new Nn;let ne=new Er;ne.viewport=new Nn;let z=[ee,ne],L=new Bh,Q=null,Ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ce){let Xe=U[Ce];return Xe===void 0&&(Xe=new qu,U[Ce]=Xe),Xe.getTargetRaySpace()},this.getControllerGrip=function(Ce){let Xe=U[Ce];return Xe===void 0&&(Xe=new qu,U[Ce]=Xe),Xe.getGripSpace()},this.getHand=function(Ce){let Xe=U[Ce];return Xe===void 0&&(Xe=new qu,U[Ce]=Xe),Xe.getHandSpace()};function ve(Ce){let Xe=I.indexOf(Ce.inputSource);if(Xe===-1)return;let et=U[Xe];et!==void 0&&(et.update(Ce.inputSource,Ce.frame,f||a),et.dispatchEvent({type:Ce.type,data:Ce.inputSource}))}function Te(){r.removeEventListener("select",ve),r.removeEventListener("selectstart",ve),r.removeEventListener("selectend",ve),r.removeEventListener("squeeze",ve),r.removeEventListener("squeezestart",ve),r.removeEventListener("squeezeend",ve),r.removeEventListener("end",Te),r.removeEventListener("inputsourceschange",$);for(let Ce=0;Ce<U.length;Ce++){let Xe=I[Ce];Xe!==null&&(I[Ce]=null,U[Ce].disconnect(Xe))}Q=null,Ee=null,A.reset(),e.setRenderTarget(p),S=null,_=null,v=null,r=null,G=null,Zt.stop(),n.isPresenting=!1,e.setPixelRatio(Y),e.setSize(ie.width,ie.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ce){s=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ce){o=Ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Ce){f=Ce},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(Ce){if(r=Ce,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",ve),r.addEventListener("selectstart",ve),r.addEventListener("selectend",ve),r.addEventListener("squeeze",ve),r.addEventListener("squeezestart",ve),r.addEventListener("squeezeend",ve),r.addEventListener("end",Te),r.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(ie),r.renderState.layers===void 0){let Xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};S=new XRWebGLLayer(r,t,Xe),r.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),G=new Oi(S.framebufferWidth,S.framebufferHeight,{format:Qr,type:sa,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Xe=null,et=null,je=null;x.depth&&(je=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=x.stencil?el:Jo,et=x.stencil?hl:Ao);let kt={colorFormat:t.RGBA8,depthFormat:je,scaleFactor:s};v=new XRWebGLBinding(r,t),_=v.createProjectionLayer(kt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),G=new Oi(_.textureWidth,_.textureHeight,{format:Qr,type:sa,depthTexture:new wu(_.textureWidth,_.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}G.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),Zt.setContext(r),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function $(Ce){for(let Xe=0;Xe<Ce.removed.length;Xe++){let et=Ce.removed[Xe],je=I.indexOf(et);je>=0&&(I[je]=null,U[je].disconnect(et))}for(let Xe=0;Xe<Ce.added.length;Xe++){let et=Ce.added[Xe],je=I.indexOf(et);if(je===-1){for(let Ft=0;Ft<U.length;Ft++)if(Ft>=I.length){I.push(et),je=Ft;break}else if(I[Ft]===null){I[Ft]=et,je=Ft;break}if(je===-1)break}let kt=U[je];kt&&kt.connect(et)}}let ye=new ce,We=new ce;function oe(Ce,Xe,et){ye.setFromMatrixPosition(Xe.matrixWorld),We.setFromMatrixPosition(et.matrixWorld);let je=ye.distanceTo(We),kt=Xe.projectionMatrix.elements,Ft=et.projectionMatrix.elements,an=kt[14]/(kt[10]-1),_n=kt[14]/(kt[10]+1),Pe=(kt[9]+1)/kt[5],nt=(kt[9]-1)/kt[5],V=(kt[8]-1)/kt[0],pt=(Ft[8]+1)/Ft[0],qe=an*V,Lt=an*pt,ot=je/(-V+pt),Qt=ot*-V;if(Xe.matrixWorld.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.translateX(Qt),Ce.translateZ(ot),Ce.matrixWorld.compose(Ce.position,Ce.quaternion,Ce.scale),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert(),kt[10]===-1)Ce.projectionMatrix.copy(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Xe.projectionMatrixInverse);else{let ze=an+ot,F=_n+ot,C=qe-Qt,te=Lt+(je-Qt),be=Pe*_n/F*ze,Ve=nt*_n/F*ze;Ce.projectionMatrix.makePerspective(C,te,be,Ve,ze,F),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert()}}function Ke(Ce,Xe){Xe===null?Ce.matrixWorld.copy(Ce.matrix):Ce.matrixWorld.multiplyMatrices(Xe.matrixWorld,Ce.matrix),Ce.matrixWorldInverse.copy(Ce.matrixWorld).invert()}this.updateCamera=function(Ce){if(r===null)return;let Xe=Ce.near,et=Ce.far;A.texture!==null&&(A.depthNear>0&&(Xe=A.depthNear),A.depthFar>0&&(et=A.depthFar)),L.near=ne.near=ee.near=Xe,L.far=ne.far=ee.far=et,(Q!==L.near||Ee!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),Q=L.near,Ee=L.far),ee.layers.mask=Ce.layers.mask|2,ne.layers.mask=Ce.layers.mask|4,L.layers.mask=ee.layers.mask|ne.layers.mask;let je=Ce.parent,kt=L.cameras;Ke(L,je);for(let Ft=0;Ft<kt.length;Ft++)Ke(kt[Ft],je);kt.length===2?oe(L,ee,ne):L.projectionMatrix.copy(ee.projectionMatrix),st(Ce,L,je)};function st(Ce,Xe,et){et===null?Ce.matrix.copy(Xe.matrixWorld):(Ce.matrix.copy(et.matrixWorld),Ce.matrix.invert(),Ce.matrix.multiply(Xe.matrixWorld)),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.updateMatrixWorld(!0),Ce.projectionMatrix.copy(Xe.projectionMatrix),Ce.projectionMatrixInverse.copy(Xe.projectionMatrixInverse),Ce.isPerspectiveCamera&&(Ce.fov=hh*2*Math.atan(1/Ce.projectionMatrix.elements[5]),Ce.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(_===null&&S===null))return l},this.setFoveation=function(Ce){l=Ce,_!==null&&(_.fixedFoveation=Ce),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Ce)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(L)};let Re=null;function Gt(Ce,Xe){if(u=Xe.getViewerPose(f||a),w=Xe,u!==null){let et=u.views;S!==null&&(e.setRenderTargetFramebuffer(G,S.framebuffer),e.setRenderTarget(G));let je=!1;et.length!==L.cameras.length&&(L.cameras.length=0,je=!0);for(let Ft=0;Ft<et.length;Ft++){let an=et[Ft],_n=null;if(S!==null)_n=S.getViewport(an);else{let nt=v.getViewSubImage(_,an);_n=nt.viewport,Ft===0&&(e.setRenderTargetTextures(G,nt.colorTexture,_.ignoreDepthValues?void 0:nt.depthStencilTexture),e.setRenderTarget(G))}let Pe=z[Ft];Pe===void 0&&(Pe=new Er,Pe.layers.enable(Ft),Pe.viewport=new Nn,z[Ft]=Pe),Pe.matrix.fromArray(an.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(an.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(_n.x,_n.y,_n.width,_n.height),Ft===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),je===!0&&L.cameras.push(Pe)}let kt=r.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Ft=v.getDepthInformation(et[0]);Ft&&Ft.isValid&&Ft.texture&&A.init(e,Ft,r.renderState)}}for(let et=0;et<U.length;et++){let je=I[et],kt=U[et];je!==null&&kt!==void 0&&kt.update(je,Xe,f||a)}Re&&Re(Ce,Xe),Xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xe}),w=null}let Zt=new yv;Zt.setAnimationLoop(Gt),this.setAnimationLoop=function(Ce){Re=Ce},this.dispose=function(){}}},ml=new bs,lS=new oi;function cS(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,vm(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,G,U,I){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),v(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p)):p.isMeshStandardMaterial?(s(x,p),_(x,p),p.isMeshPhysicalMaterial&&S(x,p,I)):p.isMeshMatcapMaterial?(s(x,p),w(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),A(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,G,U):p.isSpriteMaterial?f(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Bi&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Bi&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let G=e.get(p),U=G.envMap,I=G.envMapRotation;U&&(x.envMap.value=U,ml.copy(I),ml.x*=-1,ml.y*=-1,ml.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ml.y*=-1,ml.z*=-1),x.envMapRotation.value.setFromMatrix4(lS.makeRotationFromEuler(ml)),x.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,G,U){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*G,x.scale.value=U*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function v(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function _(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function S(x,p,G){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bi&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=G.texture,x.transmissionSamplerSize.value.set(G.width,G.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function w(x,p){p.matcap&&(x.matcap.value=p.matcap)}function A(x,p){let G=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(G.matrixWorld),x.nearDistance.value=G.shadow.camera.near,x.farDistance.value=G.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(G,U){let I=U.program;n.uniformBlockBinding(G,I)}function f(G,U){let I=r[G.id];I===void 0&&(w(G),I=u(G),r[G.id]=I,G.addEventListener("dispose",x));let ie=U.program;n.updateUBOMapping(G,ie);let Y=e.render.frame;s[G.id]!==Y&&(_(G),s[G.id]=Y)}function u(G){let U=v();G.__bindingPointIndex=U;let I=i.createBuffer(),ie=G.__size,Y=G.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,ie,Y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,I),I}function v(){for(let G=0;G<o;G++)if(a.indexOf(G)===-1)return a.push(G),G;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(G){let U=r[G.id],I=G.uniforms,ie=G.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let Y=0,ee=I.length;Y<ee;Y++){let ne=Array.isArray(I[Y])?I[Y]:[I[Y]];for(let z=0,L=ne.length;z<L;z++){let Q=ne[z];if(S(Q,Y,z,ie)===!0){let Ee=Q.__offset,ve=Array.isArray(Q.value)?Q.value:[Q.value],Te=0;for(let $=0;$<ve.length;$++){let ye=ve[$],We=A(ye);typeof ye=="number"||typeof ye=="boolean"?(Q.__data[0]=ye,i.bufferSubData(i.UNIFORM_BUFFER,Ee+Te,Q.__data)):ye.isMatrix3?(Q.__data[0]=ye.elements[0],Q.__data[1]=ye.elements[1],Q.__data[2]=ye.elements[2],Q.__data[3]=0,Q.__data[4]=ye.elements[3],Q.__data[5]=ye.elements[4],Q.__data[6]=ye.elements[5],Q.__data[7]=0,Q.__data[8]=ye.elements[6],Q.__data[9]=ye.elements[7],Q.__data[10]=ye.elements[8],Q.__data[11]=0):(ye.toArray(Q.__data,Te),Te+=We.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Ee,Q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function S(G,U,I,ie){let Y=G.value,ee=U+"_"+I;if(ie[ee]===void 0)return typeof Y=="number"||typeof Y=="boolean"?ie[ee]=Y:ie[ee]=Y.clone(),!0;{let ne=ie[ee];if(typeof Y=="number"||typeof Y=="boolean"){if(ne!==Y)return ie[ee]=Y,!0}else if(ne.equals(Y)===!1)return ne.copy(Y),!0}return!1}function w(G){let U=G.uniforms,I=0,ie=16;for(let ee=0,ne=U.length;ee<ne;ee++){let z=Array.isArray(U[ee])?U[ee]:[U[ee]];for(let L=0,Q=z.length;L<Q;L++){let Ee=z[L],ve=Array.isArray(Ee.value)?Ee.value:[Ee.value];for(let Te=0,$=ve.length;Te<$;Te++){let ye=ve[Te],We=A(ye),oe=I%ie,Ke=oe%We.boundary,st=oe+Ke;I+=Ke,st!==0&&ie-st<We.storage&&(I+=ie-st),Ee.__data=new Float32Array(We.storage/Float32Array.BYTES_PER_ELEMENT),Ee.__offset=I,I+=We.storage}}}let Y=I%ie;return Y>0&&(I+=ie-Y),G.__size=I,G.__cache={},this}function A(G){let U={boundary:0,storage:0};return typeof G=="number"||typeof G=="boolean"?(U.boundary=4,U.storage=4):G.isVector2?(U.boundary=8,U.storage=8):G.isVector3||G.isColor?(U.boundary=16,U.storage=12):G.isVector4?(U.boundary=16,U.storage=16):G.isMatrix3?(U.boundary=48,U.storage=48):G.isMatrix4?(U.boundary=64,U.storage=64):G.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",G),U}function x(G){let U=G.target;U.removeEventListener("dispose",x);let I=a.indexOf(U.__bindingPointIndex);a.splice(I,1),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function p(){for(let G in r)i.deleteBuffer(r[G]);a=[],r={},s={}}return{bind:l,update:f,dispose:p}}var Uf=class{constructor(e={}){let{canvas:t=V2(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let w=new Uint32Array(4),A=new Int32Array(4),x=null,p=null,G=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xi,this.toneMapping=Hs,this.toneMappingExposure=1;let I=this,ie=!1,Y=0,ee=0,ne=null,z=-1,L=null,Q=new Nn,Ee=new Nn,ve=null,Te=new An(0),$=0,ye=t.width,We=t.height,oe=1,Ke=null,st=null,Re=new Nn(0,0,ye,We),Gt=new Nn(0,0,ye,We),Zt=!1,Ce=new Mu,Xe=!1,et=!1,je=new oi,kt=new oi,Ft=new ce,an=new Nn,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function nt(){return ne===null?oe:1}let V=n;function pt(D,he){return t.getContext(D,he)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",vt,!1),V===null){let he="webgl2";if(V=pt(he,D),V===null)throw pt(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let qe,Lt,ot,Qt,ze,F,C,te,be,Ve,He,Tt,yt,xt,Pn,Qe,St,Mt,pn,Ot,Dn,cn,Kn,se;function It(){qe=new Ab(V),qe.init(),cn=new rS(V,qe),Lt=new Mb(V,qe,e,cn),ot=new nS(V,qe),Lt.reverseDepthBuffer&&_&&ot.buffers.depth.setReversed(!0),Qt=new Pb(V),ze=new G5,F=new iS(V,qe,ot,ze,Lt,cn,Qt),C=new Sb(I),te=new Tb(I),be=new B_(V),Kn=new _b(V,be),Ve=new Rb(V,be,Qt,Kn),He=new Ib(V,Ve,be,Qt),pn=new Lb(V,Lt,F),Qe=new bb(ze),Tt=new V5(I,C,te,qe,Lt,Kn,Qe),yt=new cS(I,ze),xt=new q5,Pn=new J5(qe),Mt=new xb(I,C,te,ot,He,S,l),St=new eS(I,He,Lt),se=new uS(V,Qt,Lt,ot),Ot=new yb(V,qe,Qt),Dn=new Cb(V,qe,Qt),Qt.programs=Tt.programs,I.capabilities=Lt,I.extensions=qe,I.properties=ze,I.renderLists=xt,I.shadowMap=St,I.state=ot,I.info=Qt}It();let Fe=new zm(I,V);this.xr=Fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let D=qe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=qe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(D){D!==void 0&&(oe=D,this.setSize(ye,We,!1))},this.getSize=function(D){return D.set(ye,We)},this.setSize=function(D,he,H=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ye=D,We=he,t.width=Math.floor(D*oe),t.height=Math.floor(he*oe),H===!0&&(t.style.width=D+"px",t.style.height=he+"px"),this.setViewport(0,0,D,he)},this.getDrawingBufferSize=function(D){return D.set(ye*oe,We*oe).floor()},this.setDrawingBufferSize=function(D,he,H){ye=D,We=he,oe=H,t.width=Math.floor(D*H),t.height=Math.floor(he*H),this.setViewport(0,0,D,he)},this.getCurrentViewport=function(D){return D.copy(Q)},this.getViewport=function(D){return D.copy(Re)},this.setViewport=function(D,he,H,N){D.isVector4?Re.set(D.x,D.y,D.z,D.w):Re.set(D,he,H,N),ot.viewport(Q.copy(Re).multiplyScalar(oe).round())},this.getScissor=function(D){return D.copy(Gt)},this.setScissor=function(D,he,H,N){D.isVector4?Gt.set(D.x,D.y,D.z,D.w):Gt.set(D,he,H,N),ot.scissor(Ee.copy(Gt).multiplyScalar(oe).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(D){ot.setScissorTest(Zt=D)},this.setOpaqueSort=function(D){Ke=D},this.setTransparentSort=function(D){st=D},this.getClearColor=function(D){return D.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(D=!0,he=!0,H=!0){let N=0;if(D){let O=!1;if(ne!==null){let de=ne.texture.format;O=de===sf||de===rf||de===nf}if(O){let de=ne.texture.type,Ue=de===sa||de===Ao||de===gc||de===hl||de===ef||de===tf,it=Mt.getClearColor(),gt=Mt.getClearAlpha(),ht=it.r,zt=it.g,Wt=it.b;Ue?(w[0]=ht,w[1]=zt,w[2]=Wt,w[3]=gt,V.clearBufferuiv(V.COLOR,0,w)):(A[0]=ht,A[1]=zt,A[2]=Wt,A[3]=gt,V.clearBufferiv(V.COLOR,0,A))}else N|=V.COLOR_BUFFER_BIT}he&&(N|=V.DEPTH_BUFFER_BIT),H&&(N|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",vt,!1),Mt.dispose(),xt.dispose(),Pn.dispose(),ze.dispose(),C.dispose(),te.dispose(),He.dispose(),Kn.dispose(),se.dispose(),Tt.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Rr),Fe.removeEventListener("sessionend",ds),Xi.stop()};function Ge(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ie=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),ie=!1;let D=Qt.autoReset,he=St.enabled,H=St.autoUpdate,N=St.needsUpdate,O=St.type;It(),Qt.autoReset=D,St.enabled=he,St.autoUpdate=H,St.needsUpdate=N,St.type=O}function vt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function wn(D){let he=D.target;he.removeEventListener("dispose",wn),li(he)}function li(D){ti(D),ze.remove(D)}function ti(D){let he=ze.get(D).programs;he!==void 0&&(he.forEach(function(H){Tt.releaseProgram(H)}),D.isShaderMaterial&&Tt.releaseShaderCache(D))}this.renderBufferDirect=function(D,he,H,N,O,de){he===null&&(he=_n);let Ue=O.isMesh&&O.matrixWorld.determinant()<0,it=fa(D,he,H,N,O);ot.setMaterial(N,Ue);let gt=H.index,ht=1;if(N.wireframe===!0){if(gt=Ve.getWireframeAttribute(H),gt===void 0)return;ht=2}let zt=H.drawRange,Wt=H.attributes.position,xn=zt.start*ht,Ht=(zt.start+zt.count)*ht;de!==null&&(xn=Math.max(xn,de.start*ht),Ht=Math.min(Ht,(de.start+de.count)*ht)),gt!==null?(xn=Math.max(xn,0),Ht=Math.min(Ht,gt.count)):Wt!=null&&(xn=Math.max(xn,0),Ht=Math.min(Ht,Wt.count));let At=Ht-xn;if(At<0||At===1/0)return;Kn.setup(O,N,it,H,gt);let at,bn=Ot;if(gt!==null&&(at=be.get(gt),bn=Dn,bn.setIndex(at)),O.isMesh)N.wireframe===!0?(ot.setLineWidth(N.wireframeLinewidth*nt()),bn.setMode(V.LINES)):bn.setMode(V.TRIANGLES);else if(O.isLine){let Rt=N.linewidth;Rt===void 0&&(Rt=1),ot.setLineWidth(Rt*nt()),O.isLineSegments?bn.setMode(V.LINES):O.isLineLoop?bn.setMode(V.LINE_LOOP):bn.setMode(V.LINE_STRIP)}else O.isPoints?bn.setMode(V.POINTS):O.isSprite&&bn.setMode(V.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)bn.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))bn.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Rt=O._multiDrawStarts,kn=O._multiDrawCounts,Ln=O._multiDrawCount,Ei=gt?be.get(gt).bytesPerElement:1,Di=ze.get(N).currentProgram.getUniforms();for(let fi=0;fi<Ln;fi++)Di.setValue(V,"_gl_DrawID",fi),bn.render(Rt[fi]/Ei,kn[fi])}else if(O.isInstancedMesh)bn.renderInstances(xn,At,O.count);else if(H.isInstancedBufferGeometry){let Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,kn=Math.min(H.instanceCount,Rt);bn.renderInstances(xn,At,kn)}else bn.render(xn,At)};function Ye(D,he,H){D.transparent===!0&&D.side===_i&&D.forceSinglePass===!1?(D.side=Bi,D.needsUpdate=!0,ua(D,he,H),D.side=cs,D.needsUpdate=!0,ua(D,he,H),D.side=_i):ua(D,he,H)}this.compile=function(D,he,H=null){H===null&&(H=D),p=Pn.get(H),p.init(he),U.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(he.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),D!==H&&D.traverseVisible(function(O){O.isLight&&O.layers.test(he.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let N=new Set;return D.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let de=O.material;if(de)if(Array.isArray(de))for(let Ue=0;Ue<de.length;Ue++){let it=de[Ue];Ye(it,H,O),N.add(it)}else Ye(de,H,O),N.add(de)}),U.pop(),p=null,N},this.compileAsync=function(D,he,H=null){let N=this.compile(D,he,H);return new Promise(O=>{function de(){if(N.forEach(function(Ue){ze.get(Ue).currentProgram.isReady()&&N.delete(Ue)}),N.size===0){O(D);return}setTimeout(de,10)}qe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Un=null;function mr(D){Un&&Un(D)}function Rr(){Xi.stop()}function ds(){Xi.start()}let Xi=new yv;Xi.setAnimationLoop(mr),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(D){Un=D,Fe.setAnimationLoop(D),D===null?Xi.stop():Xi.start()},Fe.addEventListener("sessionstart",Rr),Fe.addEventListener("sessionend",ds),this.render=function(D,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ie===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(he),he=Fe.getCamera()),D.isScene===!0&&D.onBeforeRender(I,D,he,ne),p=Pn.get(D,U.length),p.init(he),U.push(p),kt.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),Ce.setFromProjectionMatrix(kt),et=this.localClippingEnabled,Xe=Qe.init(this.clippingPlanes,et),x=xt.get(D,G.length),x.init(),G.push(x),Fe.enabled===!0&&Fe.isPresenting===!0){let de=I.xr.getDepthSensingMesh();de!==null&&ps(de,he,-1/0,I.sortObjects)}ps(D,he,0,I.sortObjects),x.finish(),I.sortObjects===!0&&x.sort(Ke,st),Pe=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Pe&&Mt.addToRenderList(x,D),this.info.render.frame++,Xe===!0&&Qe.beginShadows();let H=p.state.shadowsArray;St.render(H,D,he),Xe===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=x.opaque,O=x.transmissive;if(p.setupLights(),he.isArrayCamera){let de=he.cameras;if(O.length>0)for(let Ue=0,it=de.length;Ue<it;Ue++){let gt=de[Ue];Wa(N,O,D,gt)}Pe&&Mt.render(D);for(let Ue=0,it=de.length;Ue<it;Ue++){let gt=de[Ue];ca(x,D,gt,gt.viewport)}}else O.length>0&&Wa(N,O,D,he),Pe&&Mt.render(D),ca(x,D,he);ne!==null&&(F.updateMultisampleRenderTarget(ne),F.updateRenderTargetMipmap(ne)),D.isScene===!0&&D.onAfterRender(I,D,he),Kn.resetDefaultState(),z=-1,L=null,U.pop(),U.length>0?(p=U[U.length-1],Xe===!0&&Qe.setGlobalState(I.clippingPlanes,p.state.camera)):p=null,G.pop(),G.length>0?x=G[G.length-1]:x=null};function ps(D,he,H,N){if(D.visible===!1)return;if(D.layers.test(he.layers)){if(D.isGroup)H=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(he);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ce.intersectsSprite(D)){N&&an.setFromMatrixPosition(D.matrixWorld).applyMatrix4(kt);let Ue=He.update(D),it=D.material;it.visible&&x.push(D,Ue,it,H,an.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ce.intersectsObject(D))){let Ue=He.update(D),it=D.material;if(N&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),an.copy(D.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),an.copy(Ue.boundingSphere.center)),an.applyMatrix4(D.matrixWorld).applyMatrix4(kt)),Array.isArray(it)){let gt=Ue.groups;for(let ht=0,zt=gt.length;ht<zt;ht++){let Wt=gt[ht],xn=it[Wt.materialIndex];xn&&xn.visible&&x.push(D,Ue,xn,H,an.z,Wt)}}else it.visible&&x.push(D,Ue,it,H,an.z,null)}}let de=D.children;for(let Ue=0,it=de.length;Ue<it;Ue++)ps(de[Ue],he,H,N)}function ca(D,he,H,N){let O=D.opaque,de=D.transmissive,Ue=D.transparent;p.setupLightsView(H),Xe===!0&&Qe.setGlobalState(I.clippingPlanes,H),N&&ot.viewport(Q.copy(N)),O.length>0&&Gs(O,he,H),de.length>0&&Gs(de,he,H),Ue.length>0&&Gs(Ue,he,H),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Wa(D,he,H,N){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[N.id]===void 0&&(p.state.transmissionRenderTarget[N.id]=new Oi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?ur:sa,minFilter:ws,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yn.workingColorSpace}));let de=p.state.transmissionRenderTarget[N.id],Ue=N.viewport||Q;de.setSize(Ue.z,Ue.w);let it=I.getRenderTarget();I.setRenderTarget(de),I.getClearColor(Te),$=I.getClearAlpha(),$<1&&I.setClearColor(16777215,.5),I.clear(),Pe&&Mt.render(H);let gt=I.toneMapping;I.toneMapping=Hs;let ht=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),p.setupLightsView(N),Xe===!0&&Qe.setGlobalState(I.clippingPlanes,N),Gs(D,H,N),F.updateMultisampleRenderTarget(de),F.updateRenderTargetMipmap(de),qe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Wt=0,xn=he.length;Wt<xn;Wt++){let Ht=he[Wt],At=Ht.object,at=Ht.geometry,bn=Ht.material,Rt=Ht.group;if(bn.side===_i&&At.layers.test(N.layers)){let kn=bn.side;bn.side=Bi,bn.needsUpdate=!0,gr(At,H,N,at,bn,Rt),bn.side=kn,bn.needsUpdate=!0,zt=!0}}zt===!0&&(F.updateMultisampleRenderTarget(de),F.updateRenderTargetMipmap(de))}I.setRenderTarget(it),I.setClearColor(Te,$),ht!==void 0&&(N.viewport=ht),I.toneMapping=gt}function Gs(D,he,H){let N=he.isScene===!0?he.overrideMaterial:null;for(let O=0,de=D.length;O<de;O++){let Ue=D[O],it=Ue.object,gt=Ue.geometry,ht=N===null?Ue.material:N,zt=Ue.group;it.layers.test(H.layers)&&gr(it,he,H,gt,ht,zt)}}function gr(D,he,H,N,O,de){D.onBeforeRender(I,he,H,N,O,de),D.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),O.onBeforeRender(I,he,H,N,D,de),O.transparent===!0&&O.side===_i&&O.forceSinglePass===!1?(O.side=Bi,O.needsUpdate=!0,I.renderBufferDirect(H,he,N,O,D,de),O.side=cs,O.needsUpdate=!0,I.renderBufferDirect(H,he,N,O,D,de),O.side=_i):I.renderBufferDirect(H,he,N,O,D,de),D.onAfterRender(I,he,H,N,O,de)}function ua(D,he,H){he.isScene!==!0&&(he=_n);let N=ze.get(D),O=p.state.lights,de=p.state.shadowsArray,Ue=O.state.version,it=Tt.getParameters(D,O.state,de,he,H),gt=Tt.getProgramCacheKey(it),ht=N.programs;N.environment=D.isMeshStandardMaterial?he.environment:null,N.fog=he.fog,N.envMap=(D.isMeshStandardMaterial?te:C).get(D.envMap||N.environment),N.envMapRotation=N.environment!==null&&D.envMap===null?he.environmentRotation:D.envMapRotation,ht===void 0&&(D.addEventListener("dispose",wn),ht=new Map,N.programs=ht);let zt=ht.get(gt);if(zt!==void 0){if(N.currentProgram===zt&&N.lightsStateVersion===Ue)return Ws(D,it),zt}else it.uniforms=Tt.getUniforms(D),D.onBeforeCompile(it,I),zt=Tt.acquireProgram(it,gt),ht.set(gt,zt),N.uniforms=it.uniforms;let Wt=N.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Wt.clippingPlanes=Qe.uniform),Ws(D,it),N.needsLights=da(D),N.lightsStateVersion=Ue,N.needsLights&&(Wt.ambientLightColor.value=O.state.ambient,Wt.lightProbe.value=O.state.probe,Wt.directionalLights.value=O.state.directional,Wt.directionalLightShadows.value=O.state.directionalShadow,Wt.spotLights.value=O.state.spot,Wt.spotLightShadows.value=O.state.spotShadow,Wt.rectAreaLights.value=O.state.rectArea,Wt.ltc_1.value=O.state.rectAreaLTC1,Wt.ltc_2.value=O.state.rectAreaLTC2,Wt.pointLights.value=O.state.point,Wt.pointLightShadows.value=O.state.pointShadow,Wt.hemisphereLights.value=O.state.hemi,Wt.directionalShadowMap.value=O.state.directionalShadowMap,Wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Wt.spotShadowMap.value=O.state.spotShadowMap,Wt.spotLightMatrix.value=O.state.spotLightMatrix,Wt.spotLightMap.value=O.state.spotLightMap,Wt.pointShadowMap.value=O.state.pointShadowMap,Wt.pointShadowMatrix.value=O.state.pointShadowMatrix),N.currentProgram=zt,N.uniformsList=null,zt}function ha(D){if(D.uniformsList===null){let he=D.currentProgram.getUniforms();D.uniformsList=yc.seqWithValue(he.seq,D.uniforms)}return D.uniformsList}function Ws(D,he){let H=ze.get(D);H.outputColorSpace=he.outputColorSpace,H.batching=he.batching,H.batchingColor=he.batchingColor,H.instancing=he.instancing,H.instancingColor=he.instancingColor,H.instancingMorph=he.instancingMorph,H.skinning=he.skinning,H.morphTargets=he.morphTargets,H.morphNormals=he.morphNormals,H.morphColors=he.morphColors,H.morphTargetsCount=he.morphTargetsCount,H.numClippingPlanes=he.numClippingPlanes,H.numIntersection=he.numClipIntersection,H.vertexAlphas=he.vertexAlphas,H.vertexTangents=he.vertexTangents,H.toneMapping=he.toneMapping}function fa(D,he,H,N,O){he.isScene!==!0&&(he=_n),F.resetTextureUnits();let de=he.fog,Ue=N.isMeshStandardMaterial?he.environment:null,it=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:tl,gt=(N.isMeshStandardMaterial?te:C).get(N.envMap||Ue),ht=N.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Wt=!!H.morphAttributes.position,xn=!!H.morphAttributes.normal,Ht=!!H.morphAttributes.color,At=Hs;N.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(At=I.toneMapping);let at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bn=at!==void 0?at.length:0,Rt=ze.get(N),kn=p.state.lights;if(Xe===!0&&(et===!0||D!==L)){let Ci=D===L&&N.id===z;Qe.setState(N,D,Ci)}let Ln=!1;N.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==kn.state.version||Rt.outputColorSpace!==it||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==gt||N.fog===!0&&Rt.fog!==de||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Qe.numPlanes||Rt.numIntersection!==Qe.numIntersection)||Rt.vertexAlphas!==ht||Rt.vertexTangents!==zt||Rt.morphTargets!==Wt||Rt.morphNormals!==xn||Rt.morphColors!==Ht||Rt.toneMapping!==At||Rt.morphTargetsCount!==bn)&&(Ln=!0):(Ln=!0,Rt.__version=N.version);let Ei=Rt.currentProgram;Ln===!0&&(Ei=ua(N,he,O));let Di=!1,fi=!1,ji=!1,Gn=Ei.getUniforms(),dr=Rt.uniforms;if(ot.useProgram(Ei.program)&&(Di=!0,fi=!0,ji=!0),N.id!==z&&(z=N.id,fi=!0),Di||L!==D){ot.buffers.depth.getReversed()?(je.copy(D.projectionMatrix),W2(je),q2(je),Gn.setValue(V,"projectionMatrix",je)):Gn.setValue(V,"projectionMatrix",D.projectionMatrix),Gn.setValue(V,"viewMatrix",D.matrixWorldInverse);let Rn=Gn.map.cameraPosition;Rn!==void 0&&Rn.setValue(V,Ft.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Gn.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Gn.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),L!==D&&(L=D,fi=!0,ji=!0)}if(O.isSkinnedMesh){Gn.setOptional(V,O,"bindMatrix"),Gn.setOptional(V,O,"bindMatrixInverse");let Ci=O.skeleton;Ci&&(Ci.boneTexture===null&&Ci.computeBoneTexture(),Gn.setValue(V,"boneTexture",Ci.boneTexture,F))}O.isBatchedMesh&&(Gn.setOptional(V,O,"batchingTexture"),Gn.setValue(V,"batchingTexture",O._matricesTexture,F),Gn.setOptional(V,O,"batchingIdTexture"),Gn.setValue(V,"batchingIdTexture",O._indirectTexture,F),Gn.setOptional(V,O,"batchingColorTexture"),O._colorsTexture!==null&&Gn.setValue(V,"batchingColorTexture",O._colorsTexture,F));let Hi=H.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&pn.update(O,H,Ei),(fi||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,Gn.setValue(V,"receiveShadow",O.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(dr.envMap.value=gt,dr.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&he.environment!==null&&(dr.envMapIntensity.value=he.environmentIntensity),fi&&(Gn.setValue(V,"toneMappingExposure",I.toneMappingExposure),Rt.needsLights&&qa(dr,ji),de&&N.fog===!0&&yt.refreshFogUniforms(dr,de),yt.refreshMaterialUniforms(dr,N,oe,We,p.state.transmissionRenderTarget[D.id]),yc.upload(V,ha(Rt),dr,F)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(yc.upload(V,ha(Rt),dr,F),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Gn.setValue(V,"center",O.center),Gn.setValue(V,"modelViewMatrix",O.modelViewMatrix),Gn.setValue(V,"normalMatrix",O.normalMatrix),Gn.setValue(V,"modelMatrix",O.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let Ci=N.uniformsGroups;for(let Rn=0,As=Ci.length;Rn<As;Rn++){let ui=Ci[Rn];se.update(ui,Ei),se.bind(ui,Ei)}}return Ei}function qa(D,he){D.ambientLightColor.needsUpdate=he,D.lightProbe.needsUpdate=he,D.directionalLights.needsUpdate=he,D.directionalLightShadows.needsUpdate=he,D.pointLights.needsUpdate=he,D.pointLightShadows.needsUpdate=he,D.spotLights.needsUpdate=he,D.spotLightShadows.needsUpdate=he,D.rectAreaLights.needsUpdate=he,D.hemisphereLights.needsUpdate=he}function da(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(D,he,H){ze.get(D.texture).__webglTexture=he,ze.get(D.depthTexture).__webglTexture=H;let N=ze.get(D);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=H===void 0,N.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,he){let H=ze.get(D);H.__webglFramebuffer=he,H.__useDefaultFramebuffer=he===void 0},this.setRenderTarget=function(D,he=0,H=0){ne=D,Y=he,ee=H;let N=!0,O=null,de=!1,Ue=!1;if(D){let gt=ze.get(D);if(gt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(V.FRAMEBUFFER,null),N=!1;else if(gt.__webglFramebuffer===void 0)F.setupRenderTarget(D);else if(gt.__hasExternalTextures)F.rebindTextures(D,ze.get(D.texture).__webglTexture,ze.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Wt=D.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&ze.has(Wt)&&(D.width!==Wt.image.width||D.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(D)}}let ht=D.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ue=!0);let zt=ze.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(zt[he])?O=zt[he][H]:O=zt[he],de=!0):D.samples>0&&F.useMultisampledRTT(D)===!1?O=ze.get(D).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[H]:O=zt,Q.copy(D.viewport),Ee.copy(D.scissor),ve=D.scissorTest}else Q.copy(Re).multiplyScalar(oe).floor(),Ee.copy(Gt).multiplyScalar(oe).floor(),ve=Zt;if(ot.bindFramebuffer(V.FRAMEBUFFER,O)&&N&&ot.drawBuffers(D,O),ot.viewport(Q),ot.scissor(Ee),ot.setScissorTest(ve),de){let gt=ze.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+he,gt.__webglTexture,H)}else if(Ue){let gt=ze.get(D.texture),ht=he||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,gt.__webglTexture,H||0,ht)}z=-1},this.readRenderTargetPixels=function(D,he,H,N,O,de,Ue){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=ze.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(it=it[Ue]),it){ot.bindFramebuffer(V.FRAMEBUFFER,it);try{let gt=D.texture,ht=gt.format,zt=gt.type;if(!Lt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=D.width-N&&H>=0&&H<=D.height-O&&V.readPixels(he,H,N,O,cn.convert(ht),cn.convert(zt),de)}finally{let gt=ne!==null?ze.get(ne).__webglFramebuffer:null;ot.bindFramebuffer(V.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(D,he,H,N,O,de,Ue){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=ze.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(it=it[Ue]),it){let gt=D.texture,ht=gt.format,zt=gt.type;if(!Lt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(he>=0&&he<=D.width-N&&H>=0&&H<=D.height-O){ot.bindFramebuffer(V.FRAMEBUFFER,it);let Wt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Wt),V.bufferData(V.PIXEL_PACK_BUFFER,de.byteLength,V.STREAM_READ),V.readPixels(he,H,N,O,cn.convert(ht),cn.convert(zt),0);let xn=ne!==null?ze.get(ne).__webglFramebuffer:null;ot.bindFramebuffer(V.FRAMEBUFFER,xn);let Ht=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await G2(V,Ht,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Wt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,de),V.deleteBuffer(Wt),V.deleteSync(Ht),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,he=null,H=0){D.isTexture!==!0&&(fl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),he=arguments[0]||null,D=arguments[1]);let N=Math.pow(2,-H),O=Math.floor(D.image.width*N),de=Math.floor(D.image.height*N),Ue=he!==null?he.x:0,it=he!==null?he.y:0;F.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,H,0,0,Ue,it,O,de),ot.unbindTexture()};let qs=V.createFramebuffer(),Io=V.createFramebuffer();this.copyTextureToTexture=function(D,he,H=null,N=null,O=0,de=null){D.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,D=arguments[1],he=arguments[2],de=arguments[3]||0,H=null),de===null&&(O!==0?(fl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=O,O=0):de=0);let Ue,it,gt,ht,zt,Wt,xn,Ht,At,at=D.isCompressedTexture?D.mipmaps[de]:D.image;if(H!==null)Ue=H.max.x-H.min.x,it=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,ht=H.min.x,zt=H.min.y,Wt=H.isBox3?H.min.z:0;else{let Hi=Math.pow(2,-O);Ue=Math.floor(at.width*Hi),it=Math.floor(at.height*Hi),D.isDataArrayTexture?gt=at.depth:D.isData3DTexture?gt=Math.floor(at.depth*Hi):gt=1,ht=0,zt=0,Wt=0}N!==null?(xn=N.x,Ht=N.y,At=N.z):(xn=0,Ht=0,At=0);let bn=cn.convert(he.format),Rt=cn.convert(he.type),kn;he.isData3DTexture?(F.setTexture3D(he,0),kn=V.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(F.setTexture2DArray(he,0),kn=V.TEXTURE_2D_ARRAY):(F.setTexture2D(he,0),kn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,he.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,he.unpackAlignment);let Ln=V.getParameter(V.UNPACK_ROW_LENGTH),Ei=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Di=V.getParameter(V.UNPACK_SKIP_PIXELS),fi=V.getParameter(V.UNPACK_SKIP_ROWS),ji=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,at.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,at.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ht),V.pixelStorei(V.UNPACK_SKIP_ROWS,zt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Wt);let Gn=D.isDataArrayTexture||D.isData3DTexture,dr=he.isDataArrayTexture||he.isData3DTexture;if(D.isDepthTexture){let Hi=ze.get(D),Ci=ze.get(he),Rn=ze.get(Hi.__renderTarget),As=ze.get(Ci.__renderTarget);ot.bindFramebuffer(V.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,As.__webglFramebuffer);for(let ui=0;ui<gt;ui++)Gn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(D).__webglTexture,O,Wt+ui),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(he).__webglTexture,de,At+ui)),V.blitFramebuffer(ht,zt,Ue,it,xn,Ht,Ue,it,V.DEPTH_BUFFER_BIT,V.NEAREST);ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(O!==0||D.isRenderTargetTexture||ze.has(D)){let Hi=ze.get(D),Ci=ze.get(he);ot.bindFramebuffer(V.READ_FRAMEBUFFER,qs),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,Io);for(let Rn=0;Rn<gt;Rn++)Gn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Hi.__webglTexture,O,Wt+Rn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Hi.__webglTexture,O),dr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ci.__webglTexture,de,At+Rn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ci.__webglTexture,de),O!==0?V.blitFramebuffer(ht,zt,Ue,it,xn,Ht,Ue,it,V.COLOR_BUFFER_BIT,V.NEAREST):dr?V.copyTexSubImage3D(kn,de,xn,Ht,At+Rn,ht,zt,Ue,it):V.copyTexSubImage2D(kn,de,xn,Ht,ht,zt,Ue,it);ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else dr?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(kn,de,xn,Ht,At,Ue,it,gt,bn,Rt,at.data):he.isCompressedArrayTexture?V.compressedTexSubImage3D(kn,de,xn,Ht,At,Ue,it,gt,bn,at.data):V.texSubImage3D(kn,de,xn,Ht,At,Ue,it,gt,bn,Rt,at):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,de,xn,Ht,Ue,it,bn,Rt,at.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,de,xn,Ht,at.width,at.height,bn,at.data):V.texSubImage2D(V.TEXTURE_2D,de,xn,Ht,Ue,it,bn,Rt,at);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ln),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ei),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Di),V.pixelStorei(V.UNPACK_SKIP_ROWS,fi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ji),de===0&&he.generateMipmaps&&V.generateMipmap(kn),ot.unbindTexture()},this.copyTextureToTexture3D=function(D,he,H=null,N=null,O=0){return D.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,N=arguments[1]||null,D=arguments[2],he=arguments[3],O=arguments[4]||0),fl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,he,H,N,O)},this.initRenderTarget=function(D){ze.get(D).__webglFramebuffer===void 0&&F.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?F.setTextureCube(D,0):D.isData3DTexture?F.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?F.setTexture2DArray(D,0):F.setTexture2D(D,0),ot.unbindTexture()},this.resetState=function(){Y=0,ee=0,ne=null,ot.reset(),Kn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return na}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yn._getUnpackColorSpace()}};var Nf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hS=new pc(-1,1,1,-1,0,1),Bm=class extends Qn{constructor(){super(),this.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wi([0,2,0,0,2,0],2))}},fS=new Bm,oa=class{constructor(e){this._mesh=new Mn(fS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bc=class extends hs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oa.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new oa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zu=class extends hs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},kf=class extends hs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Of=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ut);this._width=n.width,this._height=n.height,t=new Oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ur}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bc(Nf),this.copyPass.material.blending=ks,this.clock=new ll}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zu!==void 0&&(a instanceof Zu?n=!0:a instanceof kf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hf=class extends hs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new An}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Ev={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new An(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sc=class i extends hs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new ut(e.x,e.y):new ut(256,256),this.clearColor=new An(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Oi(s,a,{type:ur}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let _=new Oi(s,a,{type:ur});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let S=new Oi(s,a,{type:ur});S.texture.name="UnrealBloomPass.v"+v,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),s=Math.round(s/2),a=Math.round(a/2)}let o=Ev;this.highPassUniforms=Oa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new ut(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Nf;this.copyUniforms=Oa.clone(u.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Os,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new An,this.oldClearAlpha=1,this.basic=new _o,this.fsQuad=new oa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ut(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sc.BlurDirectionX=new ut(1,0);Sc.BlurDirectionY=new ut(0,1);var Tv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vf=class extends hs{constructor(){super();let e=Tv;this.uniforms=Oa.clone(e.uniforms),this.material=new Du({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new oa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Yn.getTransfer(this._outputColorSpace)===si&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hr={name:"Middendorf",ort:"M\xFCnster",pfad:"middendorf-a",spektrum:{"0":["#e30613",.5]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Handwerk</em> hei\xDFt.","Die <em>Treppe</em> gro\xDF ins Bild.","Das <em>Holz</em> fast f\xFChlen k\xF6nnen.","Alle <em>Treppenarten</em> klar sortiert.","Die <em>Ma\xDFe</em> selbst ausprobieren.","<em>T\xFCren</em>, die sich \xF6ffnen.","Die <em>Ausstellung</em> schon mal betreten.","Die <em>Geschichte</em> des Betriebs.","Neue <em>Leute</em> f\xFCr die Werkstatt.","Schnell <em>anfragen</em> k\xF6nnen.","Man soll die <em>Familie</em> dahinter sehen.","Auf dem <em>Handy</em> genauso stark."],versteckt:["Aus <em>Alt</em> mach Neu.","Holz mit <em>Glas</em> und Stahl.","Die <em>Werkstatt</em> von innen zeigen.","Stolz auf <em>M\xFCnster</em>.","Den <em>Innenausbau</em> nicht vergessen.","Das <em>Rot</em> soll leuchten.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Vorher und <em>nachher</em> zeigen.","<em>Bolzentreppen</em> erkl\xE4ren.","<em>Vertrauen</em> auf den ersten Blick.","Die <em>Maserung</em> sehen k\xF6nnen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Treppe in 3D, Kante f\xFCr Kante.","Eiche ganz nah, bis in die Poren.","Treppenart antippen, Bilder dazu sehen.","H\xF6he ziehen, die Treppe faltet sich neu.","T\xFCren zum \xD6ffnen, mit Klang.","Ein Rundgang durch die Ausstellung.","Von der Gr\xFCndung bis heute, als Weg.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Das Band faltet sich zur Treppe",schild:"F\xFCr Middendorf inszeniert",leitText:"aus Licht gefaltet"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var Ku=new ce;function Ts(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ku.copy(e),Ku[n]=0,Ku.normalize();let f=.5*a/(a+o),u=1-Ku.angleTo(i)/l;return Math.sign(Ku[t])===1?u*f:o/(a+o)+f+f*(1-u)}var Gf=class extends Ns{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new ce,l=new ce,f=new ce(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,v=this.attributes.normal.array,_=this.attributes.uv.array,S=u.length/6,w=new ce,A=.5/r;for(let x=0,p=0;x<u.length;x+=3,p+=2)switch(o.fromArray(u,x),l.copy(o),l.x-=Math.sign(l.x)*A,l.y-=Math.sign(l.y)*A,l.z-=Math.sign(l.z)*A,l.normalize(),u[x+0]=f.x*Math.sign(o.x)+l.x*s,u[x+1]=f.y*Math.sign(o.y)+l.y*s,u[x+2]=f.z*Math.sign(o.z)+l.z*s,v[x+0]=l.x,v[x+1]=l.y,v[x+2]=l.z,Math.floor(x/S)){case 0:w.set(1,0,0),_[p+0]=Ts(w,l,"z","y",s,n),_[p+1]=1-Ts(w,l,"y","z",s,t);break;case 1:w.set(-1,0,0),_[p+0]=1-Ts(w,l,"z","y",s,n),_[p+1]=1-Ts(w,l,"y","z",s,t);break;case 2:w.set(0,1,0),_[p+0]=1-Ts(w,l,"x","z",s,e),_[p+1]=Ts(w,l,"z","x",s,n);break;case 3:w.set(0,-1,0),_[p+0]=1-Ts(w,l,"x","z",s,e),_[p+1]=1-Ts(w,l,"z","x",s,n);break;case 4:w.set(0,0,1),_[p+0]=1-Ts(w,l,"x","y",s,e),_[p+1]=1-Ts(w,l,"y","x",s,t);break;case 5:w.set(0,0,-1),_[p+0]=Ts(w,l,"x","y",s,e),_[p+1]=1-Ts(w,l,"y","x",s,t);break}}};var Vs=Math.PI/180;var Ro=-.06,yi=(i,e,t)=>Math.min(t,Math.max(e,i)),Hn=(i,e,t)=>i+(e-i)*t,Nm=i=>i*i*(3-2*i),Ii=(i,e,t)=>Nm(yi((t-i)/(e-i),0,1)),fr=(i,e,t)=>new ce(i,e,t);function km(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let l=0;for(;o>n[l+1];)l++;let f=n[l+1]-n[l],u=(o-n[l])/f,v=u*u,_=v*u;return(2*_-3*v+1)*r[l]+(_-2*v+u)*f*a[l]+(-2*_+3*v)*r[l+1]+(_-v)*f*a[l+1]}}function Om(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function Av(i,{bahn:e,S0:t,an:n,raus:r,folgtBis:s,folgtAb:a,schmal:o=1}){let{kamera:l,BAHN_X:f}=i,u=[1,2,3,4,5,6].map(I=>km(e.map(ie=>ie.map(Y=>Y===null?0:Y)),I)),v=fr(0,0,0),_=fr(0,0,0),S=fr(0,0,1),w=fr(0,0,0),A=new mi,x=new mi,p=new oi,G=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null,U=1.6;return{groesse(I){U=I},hoehe:I=>u[0](I),flach(I){let ie=yi((I-n[0])/(n[1]-n[0]),0,1),Y=yi((I-r[0])/(r[1]-r[0]),0,1);return Ii(72,52,u[0](I))*ie*(1-Y)},abstand(I,ie=.7){return I/(ie*2*Math.tan(l.fov*Vs/2)*l.aspect)},setze(I,ie){let Y=ie.front-t,ee=Nm(yi((I-n[0])/(n[1]-n[0]),0,1))*(1-Nm(yi((I-r[0])/(r[1]-r[0]),0,1)));if(ee<=0)return 0;let ne=(u[0](I)+(ie.kipp||0))*Vs,z=(u[1](I)+(ie.dreh||0))*Vs,L=u[2](I)*(U<1?Hn(1,o,Ii(100,70,ne/Vs)):1)*(1+(ie.weiter||0)),Q=-Math.sin(z),Ee=Math.cos(z),ve=1-Ii(80,95,ne/Vs),Te=yi(1-Ii(s[0],s[1],I)+Ii(a[0],a[1],I),0,1);_.set(f+u[3](I),-t-Hn(u[4](I),Y+.16,Te),u[5](I)+(ie.hoeher||0)),v.set(_.x+L*Q*Math.cos(ne)+ie.zx*.2*ve,_.y-L*Ee*Math.cos(ne),_.z+L*Math.sin(ne)-ie.zy*.1*ve),S.set(-Q*Math.sin(ne),Ee*Math.sin(ne),Math.cos(ne));let $=G||globalThis.__ak;return $&&(v.set(f+$[0],-t-$[1],$[2]),_.set(f+$[3],-t-$[4],$[5]),S.set(0,0,1)),p.lookAt(v,_,S),x.setFromRotationMatrix(p),w.copy(l.position),A.copy(l.quaternion),l.position.copy(w).lerp(v,ee),l.quaternion.copy(A).slerp(x,ee),ee}}}function Rv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}function Cv(i,e,t,n=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let s=new Su(r);return n&&(s.colorSpace=xi),s.anisotropy=8,s}var pS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Pv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:l=1,leit:f=-1,tiefe:u=!0,koerner:v=9,gleich:_=[1e6,1000001,2e6,2000001],deckt:S=0,rund:w=0,stuetzen:A=null,nah:x=[.3,2.8],kopf:p=.6,treppe:G=null,daempf:U=null}){let I=A||Array.from({length:r},(Gt,Zt)=>Hn(t,n,Zt/(r-1)));r=I.length;let Y=s+1,ee=7*r*Y,ne=new Float32Array(ee*3),z=new Float32Array(ee*3),L=new Float32Array(ee*3),Q=[],Ee=fr(0,0,0),ve=fr(0,0,0),Te=fr(0,0,0),$=A?.004:(n-t)/r*.2,ye=0;for(let Gt=0;Gt<7;Gt++)for(let Zt=0;Zt<r;Zt++)for(let Ce=0;Ce<Y;Ce++,ye++){let Xe=I[Zt],et=Ce/s*2-1,je=Zt<r-1&&I[Zt+1]===Xe,kt=je||Zt===r-1;e(Gt,Xe,et,Ee,kt?-1:1),ne.set([Ee.x,Ee.y,Ee.z],ye*3),L.set([Xe,et,Gt],ye*3),e(Gt,Xe+(kt?-$:$),et,ve,kt?-1:1),e(Gt,Xe,et+(et>.5?-.02:.02),Te,kt?-1:1),ve.sub(Ee),Te.sub(Ee),et>.5&&Te.negate(),kt&&ve.negate(),ve.cross(Te),ve.lengthSq()<1e-16&&ve.set(0,0,1),ve.normalize(),z.set([ve.x,ve.y,ve.z],ye*3),Zt<r-1&&Ce<s&&!je&&Q.push(ye,ye+1,ye+Y,ye+1,ye+Y+1,ye+Y)}let We=new Qn;We.setAttribute("position",new Jt(ne,3)),We.setAttribute("normal",new Jt(z,3)),We.setAttribute("aW",new Jt(L,3)),We.setIndex(Q);let oe={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:l},gleich:{value:new Nn(..._)},deckt:{value:S},setz:{value:0},tritt:{value:0},welle:{value:fr(-99,0,1)},satt:{value:0},auslauf:{value:.3}},Ke=G||[1e6,1,.5,1000001],st=S>0||!!G,Re=new Mn(We,new en({side:_i,transparent:!0,depthWrite:S>0,depthTest:u,...st?{blending:Eo,blendSrc:To,blendDst:ia}:{blending:Os},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:f},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:oe.vorn,uHinten:oe.hinten,uHell:oe.hell,uSchub:oe.schub,uFrei:oe.frei,uGleich:oe.gleich,uDeckt:oe.deckt,uSetz:oe.setz,uTritt:oe.tritt,uWelle:oe.welle,uSatt:oe.satt,uAuslauf:oe.auslauf,uTr:{value:new Nn(...Ke)}},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vec3 nv = normalMatrix * normal, bv = -mv.xyz; vNdv = abs(dot(nv / max(length(nv), 1e-6), bv / max(length(bv), 1e-6))); gl_Position = projectionMatrix * mv; }`,fragmentShader:pS+`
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
        ${U?`c *= mix(1.0, ${U[2].toFixed(4)}, smoothstep(${U[0].toFixed(4)}, ${U[1].toFixed(4)}, s));`:""}
        float sicht = da * uHell * smoothstep(${x[0].toFixed(3)}, ${x[1].toFixed(3)}, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); c *= sicht;
        float zu = uDeckt; if (s > uTr.x && s < uTr.w) zu = max(zu, mod(s - uTr.x, uTr.y) < uTr.z ? uSetz : uTritt);
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${st?"clamp(zu * kante * sicht, 0.0, 1.0)":"1.0"}); }`}));return Re.name="Lichtbahnen",Re.frustumCulled=!1,Re.renderOrder=o,(a||i.szene).add(Re),{netz:Re,wert:oe}}function Lv(i,{ab:e,laenge:t=2.4}){let{szene:n,BAHN_X:r}=i,s=-(e+.3),a=s-t,o=-.03,l=new Qn;l.setAttribute("position",new Jt(new Float32Array([-200,a,o,200,a,o,-200,s,o,200,s,o,-200,s,160,200,s,160]),3)),l.setAttribute("dicht",new Jt(new Float32Array([0,0,1,1,1,1]),1)),l.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let f=new Mn(l,new en({transparent:!0,depthTest:!1,depthWrite:!1,side:_i,uniforms:{uAn:{value:0}},vertexShader:"attribute float dicht; varying float vD; void main() { vD = dicht; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn; varying float vD; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.0, 1.0, vD) * uAn); }"}));return f.name="Vorhang",f.position.x=r,f.renderOrder=29,f.frustumCulled=!1,f.visible=!1,n.add(f),{setze(u){let v=yi(u,0,1);f.visible=v>.001,f.material.uniforms.uAn.value=v}}}function Iv(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=yi(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var Hm=[[.034,52.386,66.674,9.552],[16.702,35.086,50.006,9.549],[33.368,17.782,33.34,9.552],[50.039,.48,16.669,9.552]],Dv=[[[0,51.505],[66.683,51.505],[66.683,45.528],[16.7,45.528]],[[16.638,34.187],[66.667,34.187],[66.667,28.21],[33.338,28.21]],[[33.339,16.899],[66.708,16.899],[66.708,10.922],[50.039,10.922]]],Fv=["M77.511,0h7.887l7.891,16.65L101.178,0h7.888v38.057h-9.017v-16.65l-6.761,14.267l-6.763-14.267v16.65 h-9.015V0z","M113.824,0h9.515v38.144h-9.515V0z","M128.094,0h16.651c1.983,0,3.667,0.696,5.053,2.081c1.391,1.389,2.085,3.074,2.085,5.055v23.784 c0,1.982-0.695,3.666-2.085,5.053c-1.385,1.388-3.07,2.085-5.053,2.085h-16.651V0z M142.368,7.135h-4.76v23.784h4.76V7.135z","M156.637,0h16.652c1.983,0,3.665,0.696,5.053,2.081c1.385,1.389,2.08,3.074,2.08,5.055v23.784 c0,1.982-0.695,3.666-2.08,5.053c-1.388,1.388-3.07,2.085-5.053,2.085h-16.652V0z M170.909,7.135h-4.757v23.784h4.757V7.135z","M185.181,0h21.405v7.135h-11.892v7.134h11.892v7.137h-11.892v9.512h11.892v7.138h-21.405V0z","M210.011,0h8.322l8.326,16.65V0h9.514v38.057h-8.326l-8.324-16.65v16.65h-9.512V0z","M240.93,0h16.649c1.981,0,3.668,0.696,5.053,2.081c1.388,1.389,2.081,3.074,2.081,5.055v23.784 c0,1.982-0.693,3.666-2.081,5.053c-1.385,1.388-3.071,2.085-5.053,2.085H240.93V0z M255.202,7.135h-4.76v23.784h4.76V7.135z","M269.471,7.135c0-1.981,0.692-3.666,2.082-5.055C272.941,0.696,274.626,0,276.608,0h9.513 c1.983,0,3.666,0.696,5.054,2.081c1.387,1.389,2.082,3.074,2.082,5.055v23.784c0,1.982-0.695,3.666-2.082,5.053 c-1.388,1.388-3.07,2.085-5.054,2.085h-9.513c-1.982,0-3.667-0.697-5.056-2.085c-1.39-1.387-2.082-3.07-2.082-5.053V7.135z M283.743,7.135h-4.758v23.784h4.758V7.135z","M298.014,0h16.649c1.979,0,3.667,0.696,5.055,2.081c1.388,1.389,2.079,3.074,2.079,5.055v11.893 c0,1.288-0.47,2.404-1.411,3.346c-0.944,0.938-2.056,1.41-3.344,1.41l7.155,14.245h-9.517l-7.152-14.245v14.272h-9.515V0z M312.283,7.135h-4.755v9.515h4.755V7.135z","M326.558,0h19.026v7.135h-9.514v9.515h9.514v7.134h-9.514v14.272h-9.513V0z"],zv=["M85,51.574h-3v10.391h-1.568V51.574h-2.938v-1.196H85V51.574z","M87.8,50.136v1.345h-1.52v-1.345H87.8z M87.8,61.965h-1.52v-8.53h1.52V61.965z","M96.364,59.6c0,0.499-0.055,0.908-0.163,1.227c-0.107,0.318-0.286,0.57-0.537,0.757c-0.249,0.188-0.553,0.316-0.91,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.319,0-0.574-0.003-0.767-0.008c-0.194-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.454-0.053-0.603-0.097s-0.309-0.104-0.482-0.179c-0.172-0.075-0.307-0.172-0.404-0.287 c-0.099-0.117-0.191-0.256-0.279-0.417c-0.086-0.161-0.148-0.352-0.185-0.571c-0.035-0.22-0.053-0.471-0.053-0.751l1.196-0.311 c0.045,0.591,0.099,0.964,0.162,1.119c0.092,0.213,0.285,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.396,0.069 c0.427,0,0.744-0.02,0.953-0.059c0.209-0.038,0.349-0.112,0.42-0.221c0.206-0.172,0.31-0.754,0.31-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.062-0.107-0.137-0.188-0.224-0.242c-0.088-0.054-0.209-0.101-0.366-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.206-0.022-0.37-0.039-0.494-0.056 c-0.375-0.042-0.683-0.081-0.917-0.121c-0.237-0.037-0.476-0.097-0.719-0.174c-0.241-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.261-0.263-0.375-0.443c-0.113-0.183-0.192-0.401-0.238-0.653c-0.047-0.254-0.069-0.558-0.069-0.909 c0-0.375,0.038-0.691,0.116-0.949c0.078-0.26,0.19-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.613-0.401 c0.26-0.096,0.552-0.163,0.875-0.202c0.324-0.039,0.719-0.059,1.188-0.059c0.294,0,0.534,0.004,0.722,0.012 c0.188,0.008,0.394,0.026,0.618,0.055c0.223,0.028,0.404,0.068,0.543,0.12c0.14,0.053,0.279,0.125,0.421,0.218 c0.14,0.093,0.25,0.209,0.327,0.347c0.077,0.137,0.14,0.306,0.19,0.501c0.047,0.198,0.071,0.423,0.071,0.678l-1.032,0.318 c-0.021-0.202-0.04-0.362-0.058-0.479c-0.018-0.116-0.058-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.193-0.21 s-0.181-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.657,0-1.103,0.065-1.337,0.197c-0.234,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.304,0.648 c0.204,0.091,0.748,0.194,1.633,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.354,0.042,0.636,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.66,0.143c0.231,0.061,0.408,0.13,0.528,0.21c0.121,0.08,0.243,0.184,0.363,0.309 c0.12,0.124,0.208,0.277,0.262,0.458c0.055,0.182,0.098,0.392,0.132,0.63S96.364,59.274,96.364,59.6z","M104.68,55.892l-1.249,0.21l-0.163-1.081c-0.042-0.25-0.091-0.408-0.146-0.476c-0.134-0.154-0.503-0.243-1.111-0.263 c-0.145-0.007-0.303-0.008-0.479-0.008c-0.7,0-1.158,0.038-1.374,0.116c-0.237,0.042-0.408,0.278-0.517,0.708 c-0.108,0.43-0.162,0.956-0.162,1.578l0.008,1.345c0,0.188,0,0.443,0,0.771c0,0.426,0,0.725,0,0.898 c0,0.173,0.023,0.371,0.07,0.591c0.046,0.22,0.098,0.357,0.158,0.412c0.06,0.054,0.17,0.117,0.335,0.19 c0.165,0.072,0.341,0.111,0.529,0.116c0.187,0.006,0.459,0.008,0.814,0.008c0.277,0,0.518-0.01,0.721-0.031 c0.204-0.021,0.375-0.045,0.517-0.073c0.141-0.028,0.258-0.077,0.347-0.147c0.091-0.071,0.161-0.134,0.209-0.191 c0.048-0.057,0.085-0.146,0.111-0.267c0.027-0.124,0.043-0.229,0.051-0.315c0.008-0.089,0.017-0.223,0.028-0.401 c0.01-0.18,0.022-0.33,0.039-0.455l1.264,0.218c-0.03,0.404-0.066,0.729-0.103,0.973c-0.039,0.243-0.104,0.479-0.193,0.707 c-0.091,0.229-0.204,0.4-0.339,0.518c-0.137,0.117-0.325,0.222-0.564,0.314c-0.24,0.094-0.517,0.154-0.833,0.183 c-0.316,0.03-0.71,0.043-1.185,0.043c-0.338,0-0.644-0.011-0.913-0.031c-0.271-0.021-0.516-0.063-0.737-0.128 c-0.221-0.063-0.415-0.128-0.579-0.188c-0.165-0.059-0.311-0.164-0.435-0.314c-0.127-0.15-0.232-0.279-0.318-0.388 c-0.084-0.109-0.154-0.286-0.211-0.529c-0.057-0.244-0.101-0.451-0.132-0.622c-0.03-0.172-0.053-0.432-0.069-0.782 c-0.016-0.35-0.025-0.646-0.027-0.89c-0.003-0.244-0.004-0.597-0.004-1.058c0-0.416,0.008-0.774,0.022-1.077 c0.016-0.304,0.047-0.595,0.093-0.871c0.046-0.278,0.107-0.509,0.181-0.692s0.174-0.356,0.301-0.518 c0.126-0.161,0.269-0.288,0.432-0.381c0.162-0.093,0.362-0.174,0.602-0.242c0.239-0.066,0.501-0.111,0.786-0.138 s0.619-0.04,1-0.04c0.488,0,0.897,0.024,1.229,0.073c0.332,0.05,0.625,0.132,0.884,0.245c0.256,0.114,0.46,0.276,0.609,0.486 c0.148,0.21,0.264,0.467,0.347,0.771C104.609,55.07,104.659,55.444,104.68,55.892z","M113.459,61.965h-1.521v-5.18c0-0.186,0.004-0.422,0.012-0.707s0.012-0.475,0.012-0.568c0-0.26-0.02-0.458-0.059-0.598 c-0.038-0.142-0.126-0.267-0.266-0.375c-0.139-0.108-0.334-0.18-0.586-0.218c-0.251-0.035-0.597-0.054-1.034-0.054 c-0.205,0-0.4,0.013-0.582,0.035c-0.183,0.023-0.356,0.062-0.521,0.116c-0.166,0.055-0.299,0.131-0.401,0.229 c-0.102,0.1-0.159,0.217-0.169,0.352c-0.073,0.933-0.109,1.772-0.109,2.52v4.448h-1.527V50.408l1.527-0.125v3.795 c0.37-0.591,1.138-0.886,2.299-0.886c0.303,0.007,0.578,0.024,0.822,0.059c0.244,0.034,0.462,0.074,0.652,0.119 c0.191,0.049,0.357,0.114,0.502,0.196c0.144,0.082,0.267,0.168,0.37,0.256c0.103,0.089,0.19,0.198,0.262,0.331 c0.072,0.132,0.128,0.26,0.169,0.384c0.042,0.125,0.074,0.277,0.096,0.46c0.024,0.181,0.04,0.351,0.047,0.509 c0.008,0.158,0.012,0.352,0.012,0.58c0,0.099-0.001,0.258-0.004,0.478c-0.002,0.221-0.004,0.391-0.004,0.51V61.965z","M117.394,61.965h-1.521V50.408l1.521-0.125V61.965z","M126.444,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.025,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.442,0.688c0.271,0.112,0.795,0.167,1.579,0.167c0.293,0,0.545-0.012,0.756-0.036 c0.21-0.022,0.382-0.063,0.513-0.123s0.234-0.116,0.309-0.172c0.074-0.054,0.128-0.139,0.166-0.256 c0.036-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.031-0.364c0.01-0.165,0.024-0.298,0.038-0.401l1.182,0.218 c-0.012,0.363-0.038,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.098,0.192-0.213,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.541,0.276s-0.476,0.121-0.748,0.144c-0.273,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.963-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.976-0.223c-0.271-0.089-0.492-0.231-0.667-0.432 c-0.175-0.2-0.313-0.391-0.414-0.572c-0.1-0.181-0.173-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.026-1.672c0.019-0.398,0.07-0.8,0.151-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.396,0,0.738,0.012,1.025,0.036c0.288,0.022,0.554,0.071,0.794,0.142 c0.243,0.074,0.441,0.157,0.599,0.25c0.157,0.094,0.295,0.231,0.416,0.412c0.121,0.183,0.214,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C126.438,56.676,126.444,57.087,126.444,57.579z M121.097,56.87h3.827c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.154-0.528-0.404-0.635 c-0.25-0.105-0.706-0.158-1.37-0.158c-0.735,0-1.201,0.041-1.395,0.125c-0.088,0.025-0.165,0.07-0.229,0.135 s-0.116,0.157-0.157,0.276s-0.075,0.229-0.097,0.335c-0.023,0.103-0.041,0.247-0.054,0.431c-0.013,0.184-0.021,0.326-0.027,0.428 c-0.005,0.101-0.009,0.256-0.011,0.462C121.098,56.659,121.097,56.798,121.097,56.87z","M132.276,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.557-0.037c-0.365,0-0.66,0.035-0.886,0.107 c-0.226,0.072-0.397,0.197-0.513,0.373c-0.117,0.177-0.192,0.378-0.231,0.604c-0.039,0.225-0.059,0.528-0.059,0.906 c0,0.212,0.01,0.523,0.028,0.934c0.018,0.409,0.027,0.702,0.027,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.711-0.308,1.166-0.308C132.042,53.216,132.157,53.225,132.276,53.238z","M140.531,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.443,0.688c0.27,0.112,0.795,0.167,1.578,0.167c0.293,0,0.544-0.012,0.756-0.036 c0.211-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.309-0.172c0.075-0.054,0.129-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.009-0.079,0.019-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.18,0.218 c-0.01,0.363-0.036,0.67-0.078,0.923c-0.041,0.251-0.11,0.472-0.207,0.663c-0.098,0.192-0.214,0.344-0.348,0.455 c-0.133,0.112-0.314,0.204-0.54,0.276c-0.226,0.072-0.475,0.121-0.749,0.144c-0.272,0.023-0.61,0.035-1.01,0.035 c-0.515,0-0.961-0.028-1.342-0.088s-0.706-0.135-0.976-0.223c-0.27-0.089-0.492-0.231-0.667-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.172-0.448-0.218-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.009-1.271,0.027-1.672c0.019-0.398,0.069-0.8,0.15-1.201 c0.083-0.401,0.193-0.692,0.332-0.874c0.139-0.183,0.344-0.351,0.617-0.507c0.273-0.155,0.595-0.254,0.966-0.299 c0.369-0.044,0.84-0.066,1.411-0.066c0.396,0,0.738,0.012,1.026,0.036c0.288,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.599,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.12,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.118,0.452,0.159,0.774c0.041,0.321,0.067,0.646,0.077,0.975C140.525,56.676,140.531,57.087,140.531,57.579z M135.185,56.87h3.826c-0.011-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.157-0.528-0.406-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 s-0.117,0.157-0.159,0.276c-0.042,0.119-0.073,0.229-0.095,0.335c-0.023,0.103-0.042,0.247-0.054,0.431 c-0.013,0.184-0.022,0.326-0.028,0.428c-0.005,0.101-0.009,0.256-0.011,0.462C135.185,56.659,135.185,56.798,135.185,56.87z","M144.18,50.136v1.345h-1.521v-1.345H144.18z M144.18,61.965h-1.521v-8.53h1.521V61.965z","M160.643,61.965h-1.567V50.378h1.567V61.965z","M169.846,61.965h-1.52v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.059-0.202-0.113-0.304c-0.053-0.102-0.11-0.17-0.166-0.207 c-0.056-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.217-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.432-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.5,0.104-0.674,0.184c-0.175,0.079-0.311,0.188-0.405,0.327 c-0.095,0.139-0.161,0.292-0.198,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.022,0.604,0.022,0.812v4.55h-1.52v-8.53h1.39l0.146,0.956c0.134-0.426,0.429-0.732,0.887-0.919 s1.003-0.279,1.636-0.279c0.299,0,0.562,0.018,0.794,0.055c0.232,0.037,0.438,0.097,0.617,0.183 c0.18,0.086,0.335,0.183,0.467,0.291c0.131,0.109,0.241,0.253,0.332,0.433c0.089,0.178,0.164,0.361,0.22,0.549 c0.057,0.187,0.101,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836s0.016,0.608,0.016,0.993V61.965z","M178.879,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798s-0.013-0.4-0.032-0.604 c-0.017-0.201-0.037-0.354-0.057-0.454c-0.021-0.102-0.058-0.202-0.112-0.304c-0.054-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.139-0.07-0.247-0.104c-0.108-0.033-0.216-0.053-0.324-0.057c-0.108-0.006-0.252-0.009-0.432-0.009 c-0.391,0-0.725,0.022-0.999,0.065c-0.275,0.045-0.501,0.104-0.675,0.184s-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.055,0.364-0.055,0.604c0,0.135,0.008,0.369,0.024,0.704 c0.015,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.133-0.426,0.429-0.732,0.886-0.919 c0.458-0.187,1.003-0.279,1.635-0.279c0.3,0,0.563,0.018,0.796,0.055c0.231,0.037,0.437,0.097,0.616,0.183 c0.181,0.086,0.338,0.183,0.467,0.291c0.132,0.109,0.243,0.253,0.333,0.433c0.089,0.178,0.162,0.361,0.22,0.549 c0.055,0.187,0.099,0.42,0.13,0.698c0.031,0.281,0.051,0.559,0.062,0.836c0.01,0.277,0.014,0.608,0.014,0.993V61.965z","M187.86,57.579c-0.617,0.062-1.001,0.098-1.15,0.108h-4.204c0.005,0.752,0.026,1.576,0.062,2.473 c0.025,0.348,0.173,0.576,0.443,0.688c0.271,0.112,0.796,0.167,1.578,0.167c0.293,0,0.545-0.012,0.755-0.036 c0.21-0.022,0.381-0.063,0.514-0.123c0.131-0.06,0.234-0.116,0.309-0.172c0.073-0.054,0.129-0.139,0.166-0.256 c0.035-0.115,0.059-0.215,0.069-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.024-0.298,0.039-0.401l1.181,0.218 c-0.011,0.363-0.038,0.67-0.078,0.923c-0.042,0.251-0.11,0.472-0.209,0.663c-0.097,0.192-0.211,0.344-0.346,0.455 c-0.134,0.112-0.315,0.204-0.54,0.276c-0.227,0.072-0.475,0.121-0.75,0.144c-0.272,0.023-0.608,0.035-1.009,0.035 c-0.515,0-0.961-0.028-1.344-0.088c-0.379-0.06-0.704-0.135-0.976-0.223c-0.269-0.089-0.493-0.231-0.666-0.432 c-0.175-0.2-0.313-0.391-0.413-0.572c-0.102-0.181-0.174-0.448-0.22-0.801c-0.047-0.353-0.077-0.673-0.089-0.961 c-0.013-0.286-0.019-0.685-0.019-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.069-0.8,0.151-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.595-0.254,0.965-0.299 c0.37-0.044,0.84-0.066,1.412-0.066c0.395,0,0.738,0.012,1.026,0.036c0.287,0.022,0.552,0.071,0.794,0.142 c0.242,0.074,0.44,0.157,0.598,0.25c0.157,0.094,0.295,0.231,0.417,0.412c0.121,0.183,0.213,0.369,0.277,0.564 c0.063,0.193,0.117,0.452,0.158,0.774c0.042,0.321,0.067,0.646,0.078,0.975C187.854,56.676,187.86,57.087,187.86,57.579z M182.515,56.87h3.826c-0.011-0.663-0.037-1.27-0.078-1.818c-0.021-0.316-0.155-0.528-0.404-0.635 c-0.249-0.105-0.706-0.158-1.369-0.158c-0.736,0-1.202,0.041-1.396,0.125c-0.087,0.025-0.165,0.07-0.229,0.135 c-0.062,0.064-0.116,0.157-0.158,0.276c-0.041,0.119-0.073,0.229-0.096,0.335c-0.024,0.103-0.042,0.247-0.055,0.431 c-0.012,0.184-0.022,0.326-0.027,0.428c-0.004,0.101-0.008,0.256-0.01,0.462C182.515,56.659,182.515,56.798,182.515,56.87z","M196.609,61.965h-1.521v-5.163c0-0.333-0.002-0.599-0.003-0.798c-0.003-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.038-0.354-0.058-0.454c-0.02-0.102-0.058-0.202-0.112-0.304c-0.053-0.102-0.109-0.17-0.166-0.207 c-0.057-0.035-0.14-0.07-0.247-0.104c-0.109-0.033-0.216-0.053-0.324-0.057c-0.109-0.006-0.252-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.274,0.045-0.5,0.104-0.675,0.184c-0.174,0.079-0.31,0.188-0.404,0.327 c-0.096,0.139-0.161,0.292-0.197,0.454c-0.036,0.163-0.054,0.364-0.054,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.023,0.604,0.023,0.812v4.55h-1.52v-8.53h1.389l0.147,0.956c0.133-0.426,0.428-0.732,0.886-0.919 c0.459-0.187,1.003-0.279,1.637-0.279c0.298,0,0.562,0.018,0.795,0.055c0.23,0.037,0.436,0.097,0.616,0.183 c0.18,0.086,0.337,0.183,0.467,0.291c0.131,0.109,0.243,0.253,0.333,0.433c0.09,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.1,0.42,0.131,0.698c0.032,0.281,0.052,0.559,0.062,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M205.172,61.965h-1.203l-0.248-1.221c-0.155,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.993,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.786-0.509c-0.196-0.237-0.331-0.529-0.405-0.874 c-0.075-0.345-0.112-0.79-0.112-1.334c0-0.243,0.042-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489 c0.146-0.135,0.341-0.252,0.586-0.351c0.244-0.098,0.497-0.177,0.76-0.232c0.262-0.059,0.58-0.103,0.953-0.137 c0.374-0.033,0.737-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311c0-0.263-0.123-0.446-0.37-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031c-0.221,0.02-0.39,0.081-0.505,0.182 c-0.116,0.102-0.183,0.2-0.201,0.299c-0.019,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.012-0.083-0.017-0.204-0.017-0.365c0-0.348,0.051-0.642,0.15-0.883c0.1-0.241,0.23-0.43,0.391-0.567 c0.158-0.138,0.377-0.246,0.654-0.324c0.279-0.076,0.553-0.126,0.826-0.146c0.272-0.022,0.611-0.032,1.02-0.032 c0.616,0,1.118,0.048,1.503,0.145c0.386,0.096,0.702,0.268,0.949,0.518c0.248,0.248,0.417,0.565,0.513,0.952 c0.095,0.387,0.143,0.889,0.143,1.513V61.965z M203.652,59.523v-1.33c-1.014,0-1.792,0.038-2.338,0.116 c-0.544,0.078-0.908,0.185-1.091,0.322c-0.183,0.138-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.127,0.191,0.521,0.287,1.179,0.287c0.561,0,1.016-0.067,1.366-0.202 c0.35-0.135,0.592-0.306,0.729-0.516C203.553,60.088,203.632,59.829,203.652,59.523z","M214.198,61.973h-1.403l-0.14-1.098c-0.133,0.41-0.426,0.714-0.876,0.911c-0.449,0.196-0.999,0.295-1.646,0.295 c-0.442,0-0.815-0.043-1.119-0.132c-0.303-0.087-0.558-0.216-0.761-0.385c-0.202-0.168-0.359-0.404-0.47-0.708 c-0.11-0.304-0.188-0.643-0.23-1.019c-0.045-0.377-0.067-0.844-0.067-1.403v-5h1.52v4.953c0,0.114,0,0.267-0.003,0.463 c-0.003,0.194-0.004,0.329-0.004,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.038,0.308,0.08,0.458 c0.045,0.15,0.104,0.262,0.174,0.331c0.072,0.069,0.18,0.133,0.325,0.19c0.143,0.057,0.31,0.093,0.497,0.108 c0.187,0.016,0.428,0.023,0.721,0.023c0.33,0,0.61-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.069-0.129,0.115-0.256,0.135-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.003-0.246-0.003-0.318v-5.552h1.535V61.973z","M222.685,59.6c0,0.499-0.053,0.908-0.162,1.227c-0.107,0.318-0.287,0.57-0.535,0.757c-0.25,0.188-0.554,0.316-0.912,0.39 c-0.357,0.072-0.808,0.108-1.354,0.108c-0.32,0-0.574-0.003-0.767-0.008c-0.193-0.005-0.417-0.018-0.667-0.039 c-0.253-0.021-0.453-0.053-0.603-0.097c-0.149-0.044-0.309-0.104-0.482-0.179c-0.172-0.075-0.308-0.172-0.404-0.287 c-0.098-0.117-0.191-0.256-0.278-0.417s-0.149-0.352-0.185-0.571c-0.036-0.22-0.054-0.471-0.054-0.751l1.195-0.311 c0.045,0.591,0.1,0.964,0.162,1.119c0.092,0.213,0.284,0.348,0.578,0.405c0.221,0.046,0.687,0.069,1.397,0.069 c0.426,0,0.743-0.02,0.952-0.059c0.208-0.038,0.349-0.112,0.421-0.221c0.205-0.172,0.308-0.754,0.308-1.75 c0-0.151-0.03-0.279-0.093-0.385c-0.06-0.107-0.135-0.188-0.223-0.242c-0.088-0.054-0.209-0.101-0.367-0.139 c-0.158-0.039-0.299-0.064-0.425-0.079c-0.125-0.012-0.292-0.028-0.497-0.049c-0.207-0.022-0.371-0.039-0.495-0.056 c-0.375-0.042-0.682-0.081-0.917-0.121c-0.237-0.037-0.477-0.097-0.719-0.174c-0.24-0.077-0.43-0.174-0.566-0.287 c-0.136-0.115-0.262-0.263-0.375-0.443c-0.113-0.183-0.193-0.401-0.238-0.653c-0.046-0.254-0.07-0.558-0.07-0.909 c0-0.375,0.039-0.691,0.115-0.949c0.078-0.26,0.191-0.476,0.34-0.646c0.148-0.173,0.353-0.306,0.612-0.401 c0.26-0.096,0.552-0.163,0.876-0.202c0.324-0.039,0.72-0.059,1.188-0.059c0.293,0,0.535,0.004,0.721,0.012 c0.188,0.008,0.394,0.026,0.617,0.055c0.225,0.028,0.405,0.068,0.545,0.12c0.139,0.053,0.278,0.125,0.42,0.218 c0.14,0.093,0.25,0.209,0.328,0.347c0.079,0.137,0.14,0.306,0.189,0.501c0.048,0.198,0.073,0.423,0.073,0.678l-1.033,0.318 c-0.021-0.202-0.042-0.362-0.058-0.479c-0.019-0.116-0.059-0.224-0.12-0.322c-0.062-0.098-0.127-0.169-0.194-0.21 c-0.067-0.041-0.182-0.078-0.343-0.109c-0.162-0.029-0.326-0.048-0.49-0.054c-0.166-0.006-0.401-0.007-0.711-0.007 c-0.658,0-1.104,0.065-1.338,0.197c-0.233,0.133-0.351,0.349-0.351,0.649v0.794c0,0.341,0.102,0.558,0.305,0.648 c0.203,0.091,0.747,0.194,1.632,0.307c0.092,0.016,0.163,0.027,0.208,0.032c0.355,0.042,0.638,0.081,0.845,0.117 c0.208,0.035,0.429,0.083,0.659,0.143c0.232,0.061,0.408,0.13,0.528,0.21c0.122,0.08,0.243,0.184,0.362,0.309 c0.122,0.124,0.209,0.277,0.264,0.458c0.053,0.182,0.097,0.392,0.131,0.63S222.685,59.274,222.685,59.6z","M231.556,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.016,0.541-0.031,0.848 c-0.017,0.306-0.039,0.556-0.069,0.75c-0.031,0.195-0.073,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.193,0.532 c-0.077,0.135-0.169,0.271-0.279,0.412c-0.106,0.14-0.232,0.248-0.378,0.327c-0.145,0.077-0.308,0.149-0.495,0.217 c-0.184,0.067-0.392,0.114-0.623,0.14c-0.231,0.026-0.489,0.039-0.772,0.039c-1.348,0-2.167-0.396-2.46-1.189l-0.139,1.073h-1.39 V50.152l1.52-0.125v4.348c0.171-0.404,0.442-0.703,0.819-0.896c0.375-0.191,0.883-0.287,1.526-0.287 c0.349,0,0.664,0.022,0.946,0.066c0.28,0.045,0.523,0.116,0.732,0.213c0.208,0.099,0.39,0.21,0.544,0.331 c0.153,0.122,0.283,0.277,0.386,0.467c0.102,0.189,0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.15,0.696 c0.037,0.271,0.06,0.532,0.07,0.781C231.551,56.568,231.556,56.866,231.556,57.214z M230.036,56.047c0-0.223,0-0.391-0.003-0.502 s-0.014-0.242-0.032-0.393s-0.042-0.257-0.073-0.319c-0.03-0.062-0.078-0.135-0.143-0.222c-0.063-0.085-0.142-0.143-0.23-0.176 c-0.09-0.029-0.206-0.062-0.348-0.096c-0.141-0.034-0.3-0.055-0.474-0.062c-0.175-0.009-0.385-0.013-0.633-0.013 c-0.519,0-0.925,0.038-1.214,0.113c-0.292,0.075-0.501,0.2-0.629,0.376c-0.094,0.177-0.14,0.577-0.14,1.199v3.919 c0,0.425,0.15,0.721,0.448,0.89s0.813,0.253,1.543,0.253c0.725,0,1.224-0.064,1.497-0.193c0.292-0.104,0.438-0.628,0.438-1.571 L230.036,56.047z","M239.812,61.965h-1.204l-0.247-1.221c-0.154,0.533-0.433,0.89-0.837,1.069c-0.404,0.18-0.992,0.268-1.771,0.268 c-0.513,0-0.936-0.052-1.265-0.152c-0.329-0.101-0.591-0.271-0.787-0.509c-0.195-0.237-0.33-0.529-0.405-0.874 c-0.074-0.345-0.111-0.79-0.111-1.334c0-0.243,0.043-0.462,0.126-0.653c0.085-0.191,0.202-0.354,0.348-0.489 s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232c0.261-0.059,0.581-0.103,0.953-0.137 c0.373-0.033,0.737-0.057,1.092-0.066s0.768-0.016,1.242-0.016v-2.311c0-0.263-0.125-0.446-0.371-0.548 c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.997,0.031c-0.22,0.02-0.389,0.081-0.503,0.182 c-0.117,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.03,0.284-0.035,0.554c-0.005,0.098-0.008,0.176-0.008,0.233l-1.179-0.048 c-0.011-0.083-0.016-0.204-0.016-0.365c0-0.348,0.049-0.642,0.149-0.883c0.101-0.241,0.23-0.43,0.391-0.567 c0.159-0.138,0.377-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.825-0.146c0.273-0.022,0.612-0.032,1.019-0.032 c0.617,0,1.119,0.048,1.504,0.145c0.385,0.096,0.703,0.268,0.948,0.518c0.249,0.248,0.418,0.565,0.513,0.952 s0.144,0.889,0.144,1.513V61.965z M238.292,59.523v-1.33c-1.015,0-1.792,0.038-2.339,0.116c-0.544,0.078-0.908,0.185-1.091,0.322 c-0.184,0.138-0.274,0.331-0.274,0.58c0,0.01,0,0.026,0,0.046c0,0.789,0.065,1.278,0.192,1.471 c0.129,0.191,0.522,0.287,1.18,0.287c0.562,0,1.017-0.067,1.366-0.202s0.592-0.306,0.729-0.516 C238.192,60.088,238.271,59.829,238.292,59.523z","M248.838,61.973h-1.404l-0.14-1.098c-0.133,0.41-0.426,0.714-0.875,0.911c-0.45,0.196-0.999,0.295-1.647,0.295 c-0.442,0-0.814-0.043-1.117-0.132c-0.305-0.087-0.558-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.472-0.708 c-0.108-0.304-0.186-0.643-0.229-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.002,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.08,0.458 c0.044,0.15,0.102,0.262,0.173,0.331c0.072,0.069,0.181,0.133,0.325,0.19c0.144,0.057,0.31,0.093,0.496,0.108 c0.188,0.016,0.43,0.023,0.723,0.023c0.328,0,0.609-0.023,0.84-0.069c0.232-0.047,0.415-0.108,0.549-0.184 c0.134-0.074,0.236-0.177,0.306-0.308c0.068-0.129,0.113-0.256,0.134-0.38c0.02-0.125,0.031-0.28,0.031-0.467 c0-0.062-0.002-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.535V61.973z","M269.858,51.574h-3v10.391h-1.567V51.574h-2.938v-1.196h7.505V51.574z","M274.843,53.238l-0.062,1.299c-0.196-0.025-0.381-0.037-0.555-0.037c-0.366,0-0.662,0.035-0.888,0.107 c-0.227,0.072-0.397,0.197-0.514,0.373c-0.115,0.177-0.192,0.378-0.231,0.604c-0.037,0.225-0.057,0.528-0.057,0.906 c0,0.212,0.008,0.523,0.027,0.934c0.018,0.409,0.025,0.702,0.025,0.879v3.662h-1.52v-8.53h1.381l0.154,0.956 c0.159-0.374,0.401-0.663,0.725-0.867c0.324-0.205,0.714-0.308,1.165-0.308C274.607,53.216,274.725,53.225,274.843,53.238z","M283.099,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.204c0.005,0.752,0.025,1.576,0.062,2.473 c0.026,0.348,0.173,0.576,0.443,0.688c0.27,0.112,0.796,0.167,1.577,0.167c0.294,0,0.545-0.012,0.757-0.036 c0.21-0.022,0.381-0.063,0.513-0.123c0.13-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.167-0.256 c0.035-0.115,0.059-0.215,0.07-0.296c0.01-0.079,0.02-0.202,0.03-0.364c0.01-0.165,0.022-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.041,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.213,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.272,0.023-0.609,0.035-1.01,0.035 c-0.515,0-0.962-0.028-1.344-0.088c-0.38-0.06-0.705-0.135-0.975-0.223c-0.271-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.413-0.572c-0.101-0.181-0.172-0.448-0.219-0.801c-0.046-0.353-0.077-0.673-0.09-0.961 c-0.013-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.026-1.672c0.019-0.398,0.068-0.8,0.15-1.201 s0.192-0.692,0.331-0.874c0.138-0.183,0.345-0.351,0.617-0.507c0.273-0.155,0.594-0.254,0.965-0.299 c0.371-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.026,0.036c0.286,0.022,0.552,0.071,0.793,0.142 c0.242,0.074,0.442,0.157,0.599,0.25c0.156,0.094,0.296,0.231,0.417,0.412c0.119,0.183,0.213,0.369,0.278,0.564 c0.063,0.193,0.116,0.452,0.158,0.774c0.04,0.321,0.066,0.646,0.077,0.975C283.093,56.676,283.099,57.087,283.099,57.579z M277.752,56.87h3.826c-0.012-0.663-0.037-1.27-0.077-1.818c-0.021-0.316-0.155-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.2,0.041-1.397,0.125c-0.087,0.025-0.163,0.07-0.228,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.095,0.335c-0.024,0.103-0.042,0.247-0.055,0.431s-0.021,0.326-0.027,0.428 c-0.005,0.101-0.01,0.256-0.011,0.462C277.752,56.659,277.752,56.798,277.752,56.87z","M292.093,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.053,0.662-0.102,0.988 c-0.048,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.22,0.403-0.371,0.588c-0.151,0.184-0.339,0.324-0.56,0.423 c-0.221,0.098-0.481,0.174-0.779,0.23c-0.298,0.053-0.645,0.08-1.042,0.08c-1.356,0-2.134-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.381l0.146,0.94c0.315-0.788,1.139-1.183,2.47-1.183c0.272,0,0.521,0.012,0.745,0.036 c0.224,0.022,0.426,0.065,0.608,0.128s0.344,0.129,0.485,0.201c0.143,0.072,0.269,0.173,0.379,0.301 c0.109,0.126,0.205,0.256,0.282,0.384c0.077,0.13,0.143,0.295,0.196,0.494c0.055,0.199,0.098,0.396,0.132,0.588 c0.032,0.191,0.059,0.425,0.076,0.702c0.019,0.277,0.03,0.545,0.035,0.801C292.09,57.084,292.093,57.395,292.093,57.758z M290.573,57.252c-0.011-1.041-0.026-1.732-0.047-2.068c-0.021-0.363-0.155-0.606-0.404-0.731s-0.742-0.187-1.478-0.187 c-0.932,0-1.527,0.151-1.79,0.451c-0.145,0.213-0.216,0.833-0.216,1.858c0,0.208,0.004,0.517,0.012,0.925 c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699c-0.013,0.286-0.02,0.482-0.02,0.592 c0,0.315,0.049,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.601,0.432c0.301,0.106,0.725,0.159,1.27,0.159 c0.751,0,1.257-0.062,1.52-0.187c0.283-0.135,0.425-0.832,0.425-2.092c0-0.191-0.003-0.457-0.009-0.793 C290.576,57.607,290.573,57.377,290.573,57.252z","M301.173,57.758c0,0.477-0.009,0.881-0.026,1.212c-0.019,0.333-0.051,0.662-0.101,0.988 c-0.049,0.327-0.121,0.595-0.215,0.802c-0.096,0.207-0.221,0.403-0.372,0.588c-0.151,0.184-0.338,0.324-0.559,0.423 c-0.222,0.098-0.479,0.174-0.78,0.23c-0.298,0.053-0.646,0.08-1.041,0.08c-1.357,0-2.135-0.306-2.33-0.918v3.695l-1.52,0.116 v-11.54h1.382l0.146,0.94c0.315-0.788,1.138-1.183,2.47-1.183c0.271,0,0.521,0.012,0.743,0.036 c0.225,0.022,0.429,0.065,0.61,0.128c0.183,0.062,0.344,0.129,0.486,0.201c0.142,0.072,0.267,0.173,0.377,0.301 c0.11,0.126,0.205,0.256,0.283,0.384c0.076,0.13,0.143,0.295,0.196,0.494s0.098,0.396,0.131,0.588 c0.034,0.191,0.058,0.425,0.077,0.702c0.018,0.277,0.029,0.545,0.034,0.801C301.17,57.084,301.173,57.395,301.173,57.758z M299.653,57.252c-0.011-1.041-0.025-1.732-0.047-2.068c-0.02-0.363-0.155-0.606-0.403-0.731 c-0.251-0.125-0.743-0.187-1.478-0.187c-0.932,0-1.528,0.151-1.79,0.451c-0.146,0.213-0.217,0.833-0.217,1.858 c0,0.208,0.004,0.517,0.012,0.925c0.008,0.41,0.012,0.705,0.012,0.888c0,0.182-0.007,0.414-0.02,0.699 c-0.013,0.286-0.02,0.482-0.02,0.592c0,0.315,0.051,0.564,0.151,0.746c0.1,0.182,0.3,0.326,0.602,0.432 c0.301,0.106,0.723,0.159,1.27,0.159c0.749,0,1.256-0.062,1.52-0.187c0.282-0.135,0.424-0.832,0.424-2.092 c0-0.191-0.003-0.457-0.008-0.793C299.656,57.607,299.653,57.377,299.653,57.252z","M309.954,57.579c-0.617,0.062-1.002,0.098-1.15,0.108h-4.205c0.005,0.752,0.026,1.576,0.062,2.473 c0.026,0.348,0.172,0.576,0.442,0.688s0.797,0.167,1.579,0.167c0.293,0,0.544-0.012,0.755-0.036 c0.212-0.022,0.382-0.063,0.514-0.123c0.129-0.06,0.233-0.116,0.308-0.172c0.075-0.054,0.13-0.139,0.166-0.256 c0.036-0.115,0.06-0.215,0.07-0.296c0.01-0.079,0.021-0.202,0.031-0.364c0.01-0.165,0.021-0.298,0.038-0.401l1.18,0.218 c-0.011,0.363-0.035,0.67-0.077,0.923c-0.042,0.251-0.11,0.472-0.208,0.663c-0.097,0.192-0.214,0.344-0.348,0.455 c-0.132,0.112-0.313,0.204-0.539,0.276s-0.476,0.121-0.749,0.144c-0.271,0.023-0.608,0.035-1.011,0.035 c-0.515,0-0.961-0.028-1.343-0.088c-0.38-0.06-0.704-0.135-0.975-0.223c-0.27-0.089-0.492-0.231-0.668-0.432 c-0.174-0.2-0.312-0.391-0.414-0.572c-0.1-0.181-0.171-0.448-0.218-0.801s-0.077-0.673-0.09-0.961 c-0.012-0.286-0.018-0.685-0.018-1.193c0-0.715,0.008-1.271,0.025-1.672c0.02-0.398,0.069-0.8,0.15-1.201 c0.082-0.401,0.193-0.692,0.332-0.874c0.14-0.183,0.345-0.351,0.617-0.507c0.272-0.155,0.594-0.254,0.965-0.299 c0.37-0.044,0.842-0.066,1.412-0.066c0.396,0,0.737,0.012,1.025,0.036c0.287,0.022,0.553,0.071,0.794,0.142 c0.242,0.074,0.442,0.157,0.6,0.25c0.155,0.094,0.295,0.231,0.416,0.412c0.119,0.183,0.213,0.369,0.277,0.564 c0.064,0.193,0.117,0.452,0.159,0.774c0.04,0.321,0.066,0.646,0.076,0.975C309.947,56.676,309.954,57.087,309.954,57.579z M304.607,56.87h3.825c-0.011-0.663-0.036-1.27-0.076-1.818c-0.021-0.316-0.156-0.528-0.405-0.635 c-0.25-0.105-0.707-0.158-1.369-0.158c-0.736,0-1.201,0.041-1.396,0.125c-0.088,0.025-0.164,0.07-0.229,0.135 c-0.062,0.064-0.117,0.157-0.158,0.276s-0.073,0.229-0.096,0.335c-0.023,0.103-0.041,0.247-0.054,0.431 c-0.014,0.184-0.021,0.326-0.027,0.428c-0.005,0.101-0.01,0.256-0.012,0.462C304.607,56.659,304.607,56.798,304.607,56.87z","M318.701,61.965h-1.519v-5.163c0-0.333-0.002-0.599-0.004-0.798c-0.004-0.199-0.013-0.4-0.032-0.604 c-0.018-0.201-0.037-0.354-0.058-0.454c-0.021-0.102-0.058-0.202-0.111-0.304c-0.055-0.102-0.111-0.17-0.166-0.207 c-0.058-0.035-0.139-0.07-0.246-0.104c-0.109-0.033-0.218-0.053-0.324-0.057c-0.108-0.006-0.253-0.009-0.433-0.009 c-0.392,0-0.725,0.022-1,0.065c-0.275,0.045-0.499,0.104-0.674,0.184c-0.176,0.079-0.311,0.188-0.405,0.327 c-0.096,0.139-0.161,0.292-0.198,0.454c-0.034,0.163-0.053,0.364-0.053,0.604c0,0.135,0.008,0.369,0.023,0.704 c0.016,0.333,0.021,0.604,0.021,0.812v4.55h-1.52v-8.53h1.389l0.146,0.956c0.135-0.426,0.43-0.732,0.888-0.919 c0.457-0.187,1.003-0.279,1.636-0.279c0.298,0,0.563,0.018,0.796,0.055c0.23,0.037,0.436,0.097,0.616,0.183 s0.336,0.183,0.467,0.291c0.132,0.109,0.24,0.253,0.332,0.433c0.089,0.178,0.163,0.361,0.22,0.549 c0.056,0.187,0.101,0.42,0.132,0.698c0.03,0.281,0.05,0.559,0.061,0.836c0.01,0.277,0.016,0.608,0.016,0.993V61.965z","M328.013,57.214c0,0.394-0.002,0.721-0.007,0.979c-0.006,0.259-0.017,0.541-0.032,0.848 c-0.015,0.306-0.037,0.556-0.067,0.75c-0.032,0.195-0.074,0.401-0.124,0.623c-0.052,0.22-0.116,0.396-0.192,0.532 c-0.078,0.135-0.17,0.271-0.279,0.412c-0.106,0.14-0.233,0.248-0.377,0.327c-0.146,0.077-0.31,0.149-0.494,0.217 s-0.394,0.114-0.625,0.14c-0.23,0.026-0.488,0.039-0.771,0.039c-1.348,0-2.168-0.396-2.461-1.189l-0.138,1.073h-1.391V50.152 l1.521-0.125v4.348c0.17-0.404,0.441-0.703,0.818-0.896c0.375-0.191,0.885-0.287,1.527-0.287c0.35,0,0.664,0.022,0.944,0.066 c0.28,0.045,0.524,0.116,0.733,0.213c0.207,0.099,0.389,0.21,0.544,0.331c0.155,0.122,0.283,0.277,0.386,0.467 s0.187,0.38,0.25,0.572c0.064,0.19,0.114,0.424,0.151,0.696c0.035,0.271,0.059,0.532,0.068,0.781 C328.008,56.568,328.013,56.866,328.013,57.214z M326.492,56.047c0-0.223-0.001-0.391-0.003-0.502 c-0.003-0.111-0.014-0.242-0.031-0.393c-0.017-0.15-0.042-0.257-0.073-0.319c-0.03-0.062-0.076-0.135-0.142-0.222 c-0.064-0.085-0.142-0.143-0.231-0.176c-0.09-0.029-0.205-0.062-0.348-0.096c-0.142-0.034-0.3-0.055-0.475-0.062 c-0.175-0.009-0.385-0.013-0.633-0.013c-0.52,0-0.924,0.038-1.214,0.113c-0.291,0.075-0.501,0.2-0.63,0.376 c-0.093,0.177-0.139,0.577-0.139,1.199v3.919c0,0.425,0.149,0.721,0.447,0.89s0.813,0.253,1.543,0.253 c0.726,0,1.225-0.064,1.497-0.193c0.293-0.104,0.438-0.628,0.438-1.571L326.492,56.047z","M336.268,61.965h-1.202l-0.248-1.221c-0.154,0.533-0.434,0.89-0.837,1.069c-0.404,0.18-0.994,0.268-1.771,0.268 c-0.514,0-0.936-0.052-1.265-0.152s-0.591-0.271-0.788-0.509c-0.194-0.237-0.329-0.529-0.404-0.874s-0.111-0.79-0.111-1.334 c0-0.243,0.043-0.462,0.128-0.653c0.084-0.191,0.2-0.354,0.347-0.489s0.342-0.252,0.586-0.351c0.243-0.098,0.497-0.177,0.76-0.232 c0.263-0.059,0.581-0.103,0.953-0.137c0.373-0.033,0.736-0.057,1.092-0.066s0.769-0.016,1.242-0.016v-2.311 c0-0.263-0.124-0.446-0.37-0.548c-0.248-0.101-0.687-0.15-1.319-0.15c-0.442,0-0.774,0.01-0.995,0.031 c-0.222,0.02-0.391,0.081-0.505,0.182c-0.115,0.102-0.183,0.2-0.202,0.299c-0.018,0.1-0.029,0.284-0.034,0.554 c-0.005,0.098-0.008,0.176-0.008,0.233l-1.18-0.048c-0.01-0.083-0.016-0.204-0.016-0.365c0-0.348,0.05-0.642,0.15-0.883 c0.1-0.241,0.229-0.43,0.39-0.567c0.159-0.138,0.378-0.246,0.655-0.324c0.278-0.076,0.554-0.126,0.824-0.146 c0.275-0.022,0.614-0.032,1.02-0.032c0.617,0,1.119,0.048,1.505,0.145c0.386,0.096,0.702,0.268,0.948,0.518 c0.249,0.248,0.419,0.565,0.513,0.952c0.097,0.387,0.144,0.889,0.144,1.513V61.965z M334.748,59.523v-1.33 c-1.013,0-1.793,0.038-2.337,0.116c-0.546,0.078-0.91,0.185-1.093,0.322s-0.273,0.331-0.273,0.58c0,0.01,0,0.026,0,0.046 c0,0.789,0.064,1.278,0.193,1.471c0.128,0.191,0.522,0.287,1.181,0.287c0.56,0,1.015-0.067,1.364-0.202s0.593-0.306,0.729-0.516 C334.648,60.088,334.729,59.829,334.748,59.523z","M345.295,61.973h-1.405l-0.14-1.098c-0.133,0.41-0.424,0.714-0.875,0.911c-0.449,0.196-0.998,0.295-1.646,0.295 c-0.443,0-0.815-0.043-1.118-0.132c-0.304-0.087-0.557-0.216-0.761-0.385c-0.203-0.168-0.359-0.404-0.47-0.708 s-0.188-0.643-0.231-1.019c-0.045-0.377-0.066-0.844-0.066-1.403v-5h1.521v4.953c0,0.114-0.001,0.267-0.005,0.463 c-0.002,0.194-0.003,0.329-0.003,0.407c0,0.275,0.005,0.49,0.016,0.646c0.01,0.155,0.037,0.308,0.081,0.458 c0.043,0.15,0.102,0.262,0.174,0.331c0.071,0.069,0.18,0.133,0.324,0.19c0.143,0.057,0.309,0.093,0.497,0.108 c0.188,0.016,0.428,0.023,0.721,0.023c0.328,0,0.61-0.023,0.84-0.069c0.233-0.047,0.416-0.108,0.55-0.184 c0.133-0.074,0.235-0.177,0.305-0.308c0.068-0.129,0.113-0.256,0.135-0.38c0.02-0.125,0.03-0.28,0.03-0.467 c0-0.062-0.001-0.163-0.004-0.304c-0.003-0.14-0.004-0.246-0.004-0.318v-5.552h1.536V61.973z"];var _l={b:.045,h:.04},Yu={ab:.012,d:.0176,unter:.2,luft:.03},Ai={d:.22,lang:4.2-.06-1,tuer:[.13,.8,2.06]},Vm=[4.2-9.5,4.2-7],Uv=.046;function Bv(i=2.75){let e=Math.ceil(i/.185-1e-9),t=i/e,n=.63-2*t;return{H:i,n:e,s:t,a:n,lauf:(e-1)*n,uf:4.2+(e-1)*n,neig:t/n}}var ai=Bv(2.75);function Nv(i){let e=Bv(i),t=Math.round(e.s*1e3)/10,n=Math.round((.63*100-2*t)*10)/10,r=s=>s.toFixed(1).replace(".",",");return{H:(Math.round(i*100)/100).toFixed(2).replace(".",","),n:e.n,s:r(t),a:r(n)}}var mS=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function Wf(i){let e=[1,3,5].map(r=>mS(parseInt(i.slice(r,r+2),16)/255)),t=r=>{let s=Math.min(...r),a=s<.08?s-6.25*s*s:.04;r=r.map(u=>u-a);let o=Math.max(...r);if(o<.76)return r;let l=1-.0576/(o+.24-.76);r=r.map(u=>u*l/o);let f=1-1/(.15*(o-l)+1);return r.map(u=>Hn(u,l,f))},n=e.slice();for(let r=0;r<80;r++){let s=t(n);n=n.map((a,o)=>Math.max(0,a+(e[o]-s[o])*.7))}return fr(n[0],n[1],n[2])}function Gm(i,e,{u:t,z:n,breite:r,order:s=62}){let a=r/345.584,o=8,l=Cv(Math.round(345.584*o)+16,Math.round(64.975*o)+16,A=>{A.translate(8,8),A.scale(o,o),A.globalCompositeOperation="lighter",A.fillStyle="#ff0000",Hm.forEach(x=>A.fillRect(...x)),zv.forEach(x=>A.fill(new Path2D(x))),A.fillStyle="#00ff00",Dv.forEach(x=>{A.beginPath(),x.forEach((p,G)=>G?A.lineTo(p[0],p[1]):A.moveTo(p[0],p[1])),A.closePath(),A.fill()}),A.fillStyle="#0000ff",Fv.forEach(x=>A.fill(new Path2D(x)))},!1);l.generateMipmaps=!0,l.minFilter=ws,l.anisotropy=8;let f=A=>({value:A}),u={stufen:f(0),tritt:f(0),wort:f(0),unter:f(0),hell:f(0),da:f(0),sonne:f(0),kantig:f(0),licht:f(0)},v=new Jr;v.name="Tafel",v.matrixAutoUpdate=!1,v.visible=!1,i.szene.add(v);let _={tL:{value:l},uStufen:u.stufen,uTritt:u.tritt,uWort:u.wort,uUnter:u.unter,uHellW:u.hell,uDa:u.da,uKanteU:{value:-99},uDicke:{value:0},uKante:{value:1},cRot:{value:Wf("#E30613")},cGrau:{value:Wf("#EDEDED")},uSoL:u.sonne,uKS:u.kantig,uLichtB:u.licht},S=e.fuerTafel(),w=new Mn(new gi(9,9,1,1),new en({name:"Tafel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...S.uni,..._},vertexShader:"varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:S.glsl+`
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
        gl_FragColor = vec4(min(c, vec3(6.0)), max(uDa, max(max(a, li), max(g, r)))); }`}));return w.name="Tafel",w.renderOrder=s,w.frustumCulled=!1,v.add(w),{tafel:v,wand:w,wert:u,s:a,U:_,uL:t,zL:n,balken:A=>{let[x,p,G,U]=Hm[A];return[t-(x+G/2-345.584/2)*a,n+(64.975/2-p-U/2)*a,G*a,U*a]}}}var Wn=i=>i.toFixed(4),gS=new ce(.56,-.48,.675).normalize(),vS=.06+Ai.d,qf=Ai.lang+.01;function kv(i,e){let{LEICHT:t}=i,n=ne=>({value:ne}),r={tr:n(new Nn(ai.s,ai.a,ai.n,2.75)),ort:n(new Nn(ai.uf,0,-9,0)),gl:n(new Nn(0,0,0,0)),gl2:n(new Nn(0,0,0,0)),weiss:n(0),abend:n(1),quer:n(1),sonne:n(gS.clone()),da:n(new Nn(0,0,0,0))},s={uTr:r.tr,uOrt:r.ort,uGl:r.gl,uGl2:r.gl2,uWeiss:r.weiss,uAbend:r.abend,uQuer:r.quer,uSonne:r.sonne,uTon:n(Wf("#FCFBF9")),uSp:i.U.uSp,uRd:r.da},a=`
    uniform vec4 uTr, uOrt, uGl, uGl2, uRd; uniform vec3 uSonne, uTon; uniform float uWeiss, uAbend, uQuer; uniform vec3 uSp[7];      /* uQuer = die Querwand steht (0, wenn die Kamera beim freien Drehen hinter sie ger\xE4t: Dann wird sie durchsichtig, samt ihrem Schatten in den Ecken) */
    const vec3 PUTZ = vec3(.92, .915, .905), ESTRICH = vec3(.744, .729, .707), SONNE_F = vec3(.66, .58, .47);      /* SONNE_F = Farbe und St\xE4rke des Streiflichts */
    const float GD = ${Wn(vS)}, QUER_U = ${Wn(1)};      /* so viel Licht werfen Wand und Boden zur\xFCck. uTon ist etwas anderes: das reine Wei\xDF der Tafel mit dem Logo, so wie es am Bildschirm steht */
    float qd(float a) { return a * a; }
    vec3 abendTon() { return mix(vec3(1.0), vec3(1.0, .85, .68), clamp((1.0 - uAbend) / .5, 0.0, 1.0)); }      /* Abendlicht ist warm */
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
    float trHolz(float X) { float lauf = (uTr.z - 1.0) * uTr.y; return max(1.0 - smoothstep(uOrt.z - .45, uOrt.z + .25, X), uRd.w * smoothstep(lauf + .21, lauf + .42, X)); }      /* die Galerie steht, sobald es Tag ist (f\xFCr die weichen Schatten in den Ecken) */
    /* Schatten der Treppe. Der Rand ist weich, aber schmaler als eine Stufe: So liest man im Schatten jede einzelne Stufe */
    float trSchatten(vec3 P) {
      float lx = max(uSonne.x, .05), t0 = max(0.0, (${Wn(-1/2)} - P.x) / lx), t1 = (${Wn(1/2)} - P.x) / lx; if (t1 <= t0 + 1e-4) return 0.0;
      vec2 a = P.yz + uSonne.yz * t0, b = P.yz + uSonne.yz * t1; float w0 = .004 + .030 * t0, w1 = .008 + .032 * t1, lauf = (uTr.z - 1.0) * uTr.y;
      float fa = smoothstep(-w0, w0, trF(a)), fb = smoothstep(-w1, w1, trF(b));
      return abs(fb - fa) * (1.0 - smoothstep(uOrt.z - .45, uOrt.z + .25, mix(a.x, b.x, .5))) * (1.0 - smoothstep(lauf + .03, lauf + .09, b.x)); }      /* hinter der obersten Setzstufe \xFCbernimmt die Decke (galSchatten) */
    /* Schatten der Decke: Der Strahl zur Sonne steigt. Trifft er die Unterseite der Decke (\xFCber der Laufbreite, hinter ihrer Stirn), liegt der Punkt im Schatten */
    float galSchatten(vec3 P) { float t = (uTr.w - GD - P.z) / max(uSonne.z, .05); if (t <= 0.0 || uRd.w < .002) return 0.0;
      vec3 q = P + uSonne * t; float w = .008 + .032 * t; return smoothstep(-w, w, ${Wn(1/2)} - q.x) * smoothstep(-w, w, q.y - (uTr.z - 1.0) * uTr.y - ${Wn(.06)}) * uRd.w; }
    /* Schein des Bandes, solange es Licht ist: gefaltetes St\xFCck (Treppenlinie zwischen uGl.x und uGl.z) und der schwebende Rest (waagerecht in H\xF6he uGl.w bis uGl2.x) */
    float bandNah(vec3 P) {
      float ex = max(abs(P.x) - ${Wn(1/2)}, 0.0); vec2 p = P.yz; float lo = max(uGl.z, uGl2.z + .3);      /* schwebender Rest: leuchtet vom Kopf des Lichts bis zum Ende */
      float d1 = length(vec2(max(max(lo - p.x, p.x - uGl2.x), 0.0), p.y - uGl.w)), m1 = step(lo, uGl2.x - .01);
      float mN = uTr.x / uTr.y, d2 = max(abs(p.y - uTr.x * .5 - mN * p.x) - uTr.x * .5, 0.0) * inversesqrt(1.0 + mN * mN), m2 = smoothstep(uGl.x - .25, uGl.y + .05, p.x) * (1.0 - smoothstep(uGl.z - .05, uGl.z + .30, p.x)) * smoothstep(uGl2.z - .3, uGl2.z + .1, p.x);
      float D1 = length(vec2(d1, ex)), D2 = length(vec2(d2, ex));
      D1 *= D1; D2 *= D2; return max(m1 / (1.0 + D1 / .035 + D1 * D1 / .012), m2 / (1.0 + D2 / .035 + D2 * D2 / .012)); }
    vec3 bandSchein(vec3 P) { if (uGl2.y < .001) return vec3(0.0); return mix(vec3(1.0, .86, .64), vec3(1.0, .70, .36), uOrt.y) * uGl2.y * bandNah(P); }
    /* Licht, das an diesem Punkt ankommt (f\xFCr matte Fl\xE4chen): Himmel von oben, Boden von unten, Aufhellung von der Freiseite, Sonne mit Schatten, Schein des Bandes */
    /* Die Sonne kommt mit dem Holz: Wo die Treppe noch Licht ist, bleibt der Raum weich und etwas dunkler, damit man ihr Leuchten sieht (uGl2.w = alles ist Holz) */
    float sonneHier(float X) { return uOrt.w * mix(.45, 1.0, max(uGl2.w, 1.0 - smoothstep(uGl.x - .6, uGl.x + 2.6, X))); }
    vec3 raumLicht(vec3 P, vec3 N, out float sch) {
      float tag = uOrt.y; sch = max(trSchatten(P), galSchatten(P));
      vec3 E = mix(vec3(.47, .445, .40), vec3(.66, .67, .69), N.z * .5 + .5) + vec3(.10, .098, .092) * max(N.x * .6 + .4, 0.0);
      E += SONNE_F * sonneHier(P.y) * max(dot(N, uSonne), 0.0) * (1.0 - sch);
      return E * tag * abendTon() + bandSchein(P); }
    /* Was sich in einer glatten Fl\xE4che spiegelt: heller Raum, unten der Boden, dazu eine gro\xDFe weiche Leuchte auf der Sonnenseite */
    vec3 raumSpiegel(vec3 R, float rau) {
      vec3 c = mix(vec3(.50, .47, .42), vec3(.93, .94, .95), smoothstep(-.25 - rau * .5, .35 + rau * .5, R.z));
      float fl = max(dot(R, nz(uSonne + vec3(0.0, 0.0, .22))), 0.0); c += vec3(1.5, 1.36, 1.14) * pow(fl, mix(48.0, 5.0, clamp(rau, 0.0, 1.0))) * uOrt.w * mix(.3, 1.0, uGl2.w);
      return c * uOrt.y * abendTon(); }
    /* Bis zu diesem Abstand steht der Raum, dahinter l\xE4uft er weich in den hellen Grund aus (wie eine Hohlkehle im Fotostudio) */
    float raumWeit(vec3 P) { vec2 q = vec2((P.x - 1.2) / 9.5, (uOrt.x - P.y - ${Wn(4.2+1.6)}) / 10.5); return 1.0 - smoothstep(.55, 1.0, length(q)); }
  `,o=`varying vec3 vB; uniform vec4 uTr; uniform float uHeb;
    void main() { vec3 p = position; p.z += uHeb * (uTr.w - ${Wn(2.75)}); vB = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,l=(ne,z,L={})=>new en({name:ne,transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...s,uHeb:n(0),...L.uniforms||{}},vertexShader:o,fragmentShader:a+`varying vec3 vB;
`+z,side:L.side||cs}),f=(ne,z,L,Q)=>{let Ee=new Mn(ne,z);return Ee.name=L,Ee.renderOrder=Q,Ee.frustumCulled=!1,Ee.visible=!1,e.add(Ee),Ee},u=new Mn(new bo(50,32,20),new en({name:"Heller Raum",transparent:!0,depthTest:!1,depthWrite:!1,side:Bi,uniforms:{uAn:n(0),uOrt:r.ort,uGl2:r.gl2,uAbend:r.abend},vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uAn, uAbend; uniform vec4 uOrt, uGl2; varying vec3 vR; void main() { float z = vR.z / max(length(vR), 1e-4), so = uOrt.w * mix(.45, 1.0, uGl2.w); vec3 c = mix(mix(vec3(.521, .517, .514), vec3(.852, .802, .738), so), mix(vec3(.577, .565, .544), vec3(.898, .846, .768), so), smoothstep(-.06, .08, z)) * mix(vec3(1.0), vec3(1.0, .85, .68), clamp((1.0 - uAbend) / .5, 0.0, 1.0)); gl_FragColor = vec4(c, uAn); }"}));u.name="Heller Raum",u.renderOrder=29.6,u.frustumCulled=!1,u.visible=!1,i.szene.add(u);let v=new Mn(new gi(2,2),new en({name:"Dunkel",transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uAn:n(0)},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uAn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uAn); }"}));v.name="Dunkel",v.renderOrder=29.5,v.frustumCulled=!1,v.visible=!1,i.szene.add(v);let _=new gi(26,34);_.translate(-.5+13,-6,0);let S=f(_,l("Boden",`
    void main() { vec3 P = vec3(vB.x, vB.y + uOrt.x, 0.0); float sch; vec3 E = raumLicht(P, vec3(0.0, 0.0, 1.0), sch), sn = bandSchein(P);
      float px = max(fwidth(vB.x), fwidth(vB.y)), korn = (pn(vec3(vB.xy * 140.0, 3.0)) - .5) * (1.0 - smoothstep(.003, .012, px));
      vec3 alb = ESTRICH * (1.0 + .035 * (pn(vec3(vB.xy * .7, 1.0)) - .5) + .03 * (pn(vec3(vB.xy * 3.1, 2.0)) - .5) + .05 * korn);
      float holz = trHolz(max(P.y, 0.0)), inB = 1.0 - smoothstep(${Wn(1/2-.03)}, ${Wn(1/2+.1)}, abs(P.x)), ao = 1.0;
      ao *= 1.0 - .26 * exp(-max(P.x - ${Wn(-.5)}, 0.0) / .09) - .10 * exp(-max(P.x - ${Wn(-.5)}, 0.0) / .5);                                     /* Ecke zur Wand */
      { float vq = uOrt.x - QUER_U - P.y; ao *= 1.0 - uRd.y * uQuer * (.24 * exp(-max(vq, 0.0) / .09) + .09 * exp(-max(vq, 0.0) / .5)); }      /* Ecke zur Querwand (dahinter bleibt es so dunkel wie in der Ecke: An der Kante der Wand blitzt nichts Helles durch) */
      if (P.y < 0.0) ao *= 1.0 - holz * inB * (.46 * exp(P.y / .022) + .24 * exp(P.y / .20));                                      /* vor der ersten Setzstufe: Die Treppe steht auf dem Boden */
      else { float hoch = (min(floor(P.y / uTr.y), uTr.z - 1.0) + 1.0) * uTr.x - ${Wn(.06)}; ao *= 1.0 - holz * inB * (.50 * exp(-max(hoch, 0.0) / .30) + .14 * exp(-max(hoch, 0.0) / 1.4)); }      /* unter der Treppe */
      vec3 c = alb * E * ao; float hell = max(sn.r, max(sn.g, sn.b));
      float a = raumWeit(P) * max(uRd.x, clamp(hell * 3.0, 0.0, 1.0) * (1.0 - uRd.x));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`),"Boden",40),w=new gi(34,12);w.rotateX(Math.PI/2),w.rotateZ(Math.PI/2),w.translate(-.5,-6,6);let A=f(w,l("Wand",`
    void main() { vec3 P = vec3(${Wn(-.5)}, vB.y + uOrt.x, vB.z); float sch; vec3 E = raumLicht(P, vec3(1.0, 0.0, 0.0), sch);
      float px = max(fwidth(vB.y), fwidth(vB.z)); vec3 alb = wandWeiss(vec3(${Wn(-.5)}, vB.y, vB.z), PUTZ, px);
      float fl = trF(P.yz), holz = trHolz(P.y), ao = 1.0, stark = ${Wn(.06)} + (P.y > (uTr.z - 1.0) * uTr.y + ${Wn(.06)} ? ${Wn(Ai.d)} : 0.0);
      if (fl > 0.0) ao *= 1.0 - holz * (.24 * exp(-fl / .030) + .10 * exp(-fl / .16));
      else { float g = max(-fl - stark, 0.0); ao *= 1.0 - holz * (.30 * exp(-g / .045) + .14 * exp(-g / .32)); }
      ao *= 1.0 - .20 * exp(-max(vB.z, 0.0) / .10) - .07 * exp(-max(vB.z, 0.0) / .6);                                                                    /* Ecke zum Boden */
      float vq = uOrt.x - QUER_U - P.y; ao *= 1.0 - uRd.y * uQuer * (.20 * exp(-max(vq, 0.0) / .10) + .07 * exp(-max(vq, 0.0) / .6));      /* Ecke zur Querwand */
      vec3 c = alb * E * ao;
      if (uWeiss > .001) c = mix(c, wandWeiss(vec3(${Wn(-.5)}, vB.y, vB.z), uTon, px), uWeiss * smoothstep(1.9, 2.5, vB.z));      /* f\xFCr das Logo: oben das reine Wei\xDF der Tafel */
      vec3 sn = bandSchein(P); float hell = max(sn.r, max(sn.g, sn.b));
      float weit = (1.0 - smoothstep(${Wn(4.2+7.2)}, ${Wn(4.2+9.4)}, -vB.y)) * smoothstep(${Wn(Vm[0])}, ${Wn(Vm[1])}, -vB.y) * (1.0 - smoothstep(10.0, 11.8, vB.z));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), weit * max(uRd.y, clamp(hell * 3.0, 0.0, 1.0) * (1.0 - uRd.y) * uRd.z)); }`),"Wand",40.1),x=new gi(26,12);x.rotateX(Math.PI/2),x.translate(-.5+13,-1,6);let p=-.5+Ai.tuer[0]+Ai.tuer[1]/2,G=-.5+Ai.tuer[0]+Ai.tuer[1]-.085,U=f(x,l("Querwand",`
    float griffD(vec2 q) { vec2 a = abs(q - vec2(-.058, 0.0)) - vec2(.058, .0095) + .008; return min(length(max(a, 0.0)) + min(max(a.x, a.y), 0.0) - .008, length(q) - .026); }      /* Dr\xFCcker mit Rosette */
    void main() { float H = uTr.w;
      vec3 P = vec3(vB.x, uOrt.x - QUER_U - .012, vB.z), N = vec3(0.0, -1.0, 0.0); float sch; vec3 E = raumLicht(P, N, sch);
      float px = max(max(fwidth(vB.x), fwidth(vB.z)), 1e-5); vec3 alb = wandWeiss(vec3(vB.x, 7.3, vB.z), PUTZ, px);
      float ao = 1.0 - .20 * exp(-max(vB.x - ${Wn(-.5)}, 0.0) / .10) - .07 * exp(-max(vB.x - ${Wn(-.5)}, 0.0) / .6);                                 /* Ecke zur R\xFCckwand */
      ao *= 1.0 - .20 * exp(-max(vB.z, 0.0) / .10) - .07 * exp(-max(vB.z, 0.0) / .6);                                                                    /* Ecke zum Boden */
      float ug = H - GD - vB.z, og = vB.z - H, neben = 1.0 - smoothstep(${Wn(1/2-.02)}, ${Wn(1/2+.16)}, vB.x);
      if (ug > 0.0) ao *= 1.0 - uRd.w * neben * (.26 * exp(-ug / .045) + .10 * exp(-ug / .32));                                     /* unter der Decke */
      else if (og < 0.0) ao *= 1.0 - uRd.w * .22 * exp(-max(vB.x - ${Wn(1/2)}, 0.0) / .05);                                       /* neben der Stirn der Decke */
      else ao *= 1.0 - uRd.w * neben * (.16 * exp(-og / .035) + .05 * exp(-og / .3));                                               /* \xFCber dem Boden der Galerie */
      /* T\xFCr: Blatt, 5 cm Zarge, Schattenfugen (nie feiner als ein Bildpunkt gezeichnet, daf\xFCr blasser) */
      vec2 dq = abs(vec2(vB.x - ${Wn(p)}, vB.z - H - ${Wn(Ai.tuer[2]/2-.1)})) - vec2(${Wn(Ai.tuer[1]/2)}, ${Wn(Ai.tuer[2]/2+.1)}); float dT = max(dq.x, dq.y), oben = step(H + .004, vB.z) * uRd.w;      /* nach unten reicht das Rechteck hinter den Boden der Galerie */
      float blatt = (1.0 - smoothstep(-px, px, dT)) * oben, zarge = (1.0 - smoothstep(-px, px, dT - .05)) * oben, fb = max(.0035, px * .75), stark = clamp(.0045 / fb, .30, 1.0);
      alb = mix(alb, vec3(.925, .92, .91), zarge); alb *= 1.0 - .035 * blatt;
      ao *= 1.0 - oben * stark * (.60 * exp(-qd(dT / fb)) + .34 * exp(-qd((dT - .05) / fb)));
      vec2 gq = vec2(vB.x - ${Wn(G)}, vB.z - H - 1.05); float gd = griffD(gq), griff = (1.0 - smoothstep(-px, px, gd)) * oben * clamp(.016 / px, 0.0, 1.0);
      ao *= 1.0 - .22 * oben * (1.0 - smoothstep(-.004, .022, griffD(gq + vec2(.012, .018)))) * clamp(.02 / px, 0.0, 1.0);      /* sein Schatten auf dem Blatt */
      vec3 c = alb * E * ao; c = mix(c, vec3(.60, .61, .63) * E * (.80 + .35 * smoothstep(-.012, .008, gq.y)), griff);
      if (uWeiss > .001) c = mix(c, wandWeiss(vec3(vB.x, 7.3, vB.z), uTon, px), uWeiss * smoothstep(1.9, 2.5, vB.z));
      float weit = (1.0 - smoothstep(4.2, 9.4, vB.x)) * (1.0 - smoothstep(10.0, 11.8, vB.z));
      gl_FragColor = vec4(clamp(c, 0.0, 20.0), weit * uRd.y * uQuer); }`),"Querwand",40.15),I=new Ns(1,qf,Ai.d),ie=new Ns(1,qf-.26,.06-.001);I.translate(0,-(4.2-.06-qf/2),2.75-.06-Ai.d/2),ie.translate(0,-(4.2-.26-(qf-.26)/2-.06),2.75-.06/2-5e-4);let Y=new Qn;{let ne=I.toNonIndexed(),z=ie.toNonIndexed(),L=new Float32Array(ne.attributes.position.count*3+z.attributes.position.count*3),Q=new Float32Array(L.length);L.set(ne.attributes.position.array),L.set(z.attributes.position.array,ne.attributes.position.count*3),Q.set(ne.attributes.normal.array),Q.set(z.attributes.normal.array,ne.attributes.normal.count*3),Y.setAttribute("position",new Jt(L,3)),Y.setAttribute("normal",new Jt(Q,3)),I.dispose(),ie.dispose()}let ee=f(Y,new en({name:"Galerie",transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...s,uHeb:n(1)},vertexShader:`varying vec3 vB; varying vec3 vN; uniform vec4 uTr; uniform float uHeb; void main() { vec3 p = position; p.z += uHeb * (uTr.w - ${Wn(2.75)}); vB = p; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:a+`varying vec3 vB; varying vec3 vN;
      void main() { vec3 N = nz(vN), P = vec3(vB.x, vB.y + uOrt.x, vB.z); float sch; vec3 E = raumLicht(P + N * .02, N, sch);
        float px = length(fwidth(vB)); vec3 alb = wandWeiss(vB * 1.3 + 4.0, PUTZ, px);
        if (N.z > .5) alb = ESTRICH * (1.0 + .035 * (pn(vec3(vB.xy * .7, 1.0)) - .5) + .03 * (pn(vec3(vB.xy * 3.1, 2.0)) - .5) + .05 * (pn(vec3(vB.xy * 140.0, 3.0)) - .5) * (1.0 - smoothstep(.003, .012, px)));      /* oben derselbe Estrich wie unten */
        float ao = 1.0; ao *= 1.0 - (1.0 - abs(N.x)) * (.22 * exp(-max(vB.x - ${Wn(-.5)}, 0.0) / .05) + .08 * exp(-max(vB.x - ${Wn(-.5)}, 0.0) / .4));      /* an der Wand */
        float vq = uOrt.x - QUER_U - P.y; ao *= 1.0 - uQuer * (.20 * exp(-max(vq, 0.0) / .07) + .07 * exp(-max(vq, 0.0) / .45));      /* an der Querwand */
        if (N.z < -.5) ao *= .94;
        if (N.x > .5) { float k = vB.z - (uTr.w - ${Wn(.06)}); ao *= 1.0 - .30 * (1.0 - smoothstep(0.0, max(.004, px), abs(k))); }      /* feine Fuge zwischen Decke und Fu\xDFbodenaufbau */
        gl_FragColor = vec4(clamp(alb * E * ao, 0.0, 20.0), uRd.w); }`}),"Galerie",40.2);return{wert:r,U:s,GL:a,grund:u,dunkel:v,boden:S,wand:A,quer:U,galerie:ee,fuerTafel:()=>({uni:{...s},glsl:a}),zeig(ne,z,L,Q,Ee){let ve=ne&&(L>.002||r.gl2.value.y>.002);u.visible=ne&&z>.002,u.material.uniforms.uAn.value=z,u.visible&&u.position.copy(Ee.position);let Te=Math.min(1,Math.max(0,(e.position.y-Ee.position.y-1)/1.5));r.quer.value=Te*Te*(3-2*Te),S.visible=A.visible=ve,U.visible=ne&&L>.002&&Te>.002,ee.visible=ne&&Q>.002,r.da.value.set(L,L,1,Q),r.ort.value.y=z}}}var Xf=i=>i.toFixed(4),Xm=Math.PI,Ov=42,yS=36,Hv=37,MS=.0028,bS=1.7,SS=ai.n+.6;function Vv(i,e,t){let{LEICHT:n}=i,r=oe=>({value:oe}),s=new Gf(1,1,1,2,.25),a=s.attributes.position,o=new Float32Array(a.count*3);for(let oe=0;oe<a.count*3;oe++)o[oe]=Math.sign(a.array[oe])||1;let l=new zu;l.setAttribute("position",a),l.setAttribute("normal",s.attributes.normal),l.setAttribute("aEcke",new Jt(o,3)),s.index&&l.setIndex(s.index);let f=oe=>{let Ke=new yu(new Float32Array(Ov*4),4);return Ke.setUsage(jr),l.setAttribute(oe,Ke),Ke},u=f("iA"),v=f("iB"),_=f("iC"),S=f("iD");l.instanceCount=Ov;let w=(oe,Ke,st,Re)=>{let Gt=new yo(new Uint8Array([oe,Ke,st,255]),1,1);return Re&&(Gt.colorSpace=xi),Gt.needsUpdate=!0,Gt},A=r(w(164,130,91,!0)),x=r(w(127,127,127,!1)),p=new ol,G=(oe,Ke,st)=>p.load(oe,Re=>{Re.wrapS=ta,Re.wrapT=ac,Re.anisotropy=n?4:8,Re.minFilter=ws,Re.generateMipmaps=!0,st&&(Re.colorSpace=xi),i.renderer.initTexture(Re);let Gt=Ke.value;Ke.value=Re,Gt.dispose()},void 0,()=>{}),U=()=>{let oe=window.__miEicheA;oe&&(G(oe.farbe,A,!0),G(oe.relief,x,!1))};if(window.__miEicheA)U();else{let oe=document.createElement("script");oe.src="bilder/eiche-fotos.js",oe.async=!0,oe.onload=U,document.head.appendChild(oe)}let I={hell:r(1.4)},ie=new en({name:"Faltband",transparent:!0,depthTest:!0,depthWrite:!0,uniforms:{...t.U,tFarbe:A,tRelief:x,uZeit:i.U.uZeit,uBuehne:r(e.position),uHellL:I.hell},vertexShader:`attribute vec3 aEcke; attribute vec4 iA, iB, iC, iD; uniform vec4 uOrt;
      varying vec3 vL, vNl, vN, vB; varying vec4 vI, vJ, vK; varying vec2 vCS;
      void main() { float len = iB.x, dk = iB.y, r = min(${Xf(MS)}, min(dk, len) * .45); vec3 halb = vec3(iC.w, len, dk) * .5, l = aEcke * max(halb - r, 0.0) + normal * r; l.y += halb.y; l.z -= halb.z;
        float c = iA.z, s = iA.w; vec2 pr = iA.xy + l.y * vec2(c, s) + l.z * vec2(-s, c); vec3 P = vec3(iD.x + l.x, pr.x - uOrt.x, pr.y);
        vL = l; vNl = normal; vN = vec3(normal.x, normal.y * c - normal.z * s, normal.y * s + normal.z * c); vB = P; vI = iB; vJ = iC; vK = iD; vCS = iA.zw;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.0); }`,fragmentShader:t.GL+`
      uniform sampler2D tFarbe, tRelief; uniform float uZeit, uHellL; uniform vec3 uBuehne;
      varying vec3 vL, vNl, vN, vB; varying vec4 vI, vJ, vK; varying vec2 vCS;
      const float TB = .50, TL = 1.25, DK = ${Xf(.06)};      /* So gro\xDF liegt das Foto auf dem Holz: quer zur Faser, l\xE4ngs der Faser (Meter) */
      void main() {
        float len = vI.x, dk = vI.y, holz = vI.z, blitz = vI.w, art = vJ.y, da = vJ.z, saat = vJ.x;
        bool setz = art < .5, tritt = art > .5 && art < 1.5, hand = art > 1.5 && art < 2.5, vor = art > 2.5;
        vec3 an = abs(vNl), P = vec3(vB.x, vB.y + uOrt.x, vB.z), N = nz(vN), Vv = nz(cameraPosition - (vB + uBuehne));
        /* Die Fase ist knapp 3 mm breit. Ist sie im Bild schmaler als ein Bildpunkt (Treppe weit weg, schwaches Ger\xE4t), rechnet die Kante wie die Fl\xE4che daneben: sonst st\xFCnden an jeder Fuge helle und dunkle Punkte */
        float pxK = max(length(dFdx(vB)), length(dFdy(vB))), feinK = 1.0 - smoothstep(.0008, .0022, pxK);
        bool inFuge = (setz && an.y > .12) || (tritt && ((vNl.y < -.12 && vNl.z < -.12) || vNl.y > .12));      /* Fasen, die in einer Fuge liegen: Setzstufe oben und unten, Tritt vorn unten und hinten */
        { bool kopfOk = tritt ? vNl.y < 0.0 : (hand || vor);      /* K\xF6pfe, die in einer Fuge stecken (Setzstufe oben und unten, Tritt hinten), z\xE4hlen nicht als Fl\xE4che */
          vec3 nl = an.x > max(an.y, an.z) ? vec3(sign(vNl.x), 0.0, 0.0) : (an.y > an.z && kopfOk) ? vec3(0.0, sign(vNl.y), 0.0) : vec3(0.0, 0.0, vNl.z < 0.0 ? -1.0 : 1.0);
          if (inFuge && an.x < max(an.y, an.z)) nl = (tritt && vNl.y < 0.0) ? vec3(0.0, -1.0, 0.0) : vec3(0.0, 0.0, vNl.z < 0.0 ? -1.0 : 1.0);      /* in der Fuge f\xE4ngt keine Kante Licht: Die Fuge ist eine feine dunkle Linie, durchgehend */
          N = nz(mix(vec3(nl.x, nl.y * vCS.x - nl.z * vCS.y, nl.y * vCS.y + nl.z * vCS.x), N, inFuge ? 0.0 : feinK)); }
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
        float falz = max(min(vL.y, len - vL.y), 0.0), linie = exp(-qd(falz / .0035)) * blitz * flach;
        if (!hand && !vor) licht += vec3(1.0, .93, .78) * .30 * exp(-qd(falz / .006)) * flach;      /* jede Kante f\xE4ngt ein wenig Licht, wie bei gefalztem Papier */
        if (linie > .002 && !hand) { float bq = clamp(q / vJ.w + .5, 0.0, .9999) * 7.0, bi = floor(bq); int i0 = int(bi), i1 = int(min(bi + 1.0, 6.0)); licht = mix(licht, mix(uSp[i0], uSp[i1], smoothstep(.2, .8, bq - bi)) * 2.6, clamp(linie, 0.0, 1.0)); }

        vec3 c = vec3(0.0);
        if (holz > .001) {
          /* ---------- Eiche: Lamellen quer \xFCber die L\xE4nge des Teils ---------- */
          float nL = hand ? 1.0 : max(1.0, floor(aLen / ${Xf(Uv)} + .5)), lamB = aLen / nL, fl = clamp(aK / aLen, 0.0, .9999) * nL, id = floor(fl), fr = fl - id; bool fern = aK > aLen * .5;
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
          if (tritt) { if (vNl.z > .5) ao *= 1.0 - vK.z * (.34 * exp(-max(len - vL.y, 0.0) / .032) + .12 * exp(-max(len - vL.y, 0.0) / .13));
            if (vNl.z < -.5) ao *= .80; if (vNl.y < -.5) ao *= 1.0 - .34 * fug * exp(-max(vL.z + dk, 0.0) / fuB) * vK.y; }
          if (setz) { if (vNl.z > .5) { float y0 = max(vL.y - vK.w, 0.0); ao *= 1.0 - vK.y * (.32 * exp(-y0 / .032) + .10 * exp(-y0 / .13)); ao *= 1.0 - .30 * fug * exp(-max(len - vL.y, 0.0) / fuB); }
            if (vNl.z < -.5) ao *= .78; }
          if (setz && vNl.y > .12 && vNl.z > .12 && vNl.z <= .5) ao *= 1.0 - .30 * fug;      /* die Fase der Setzstufe unter dem Tritt geh\xF6rt zur Fuge */
          if (tritt && vNl.z < -.12 && vNl.y < -.12 && vNl.y >= -.5) ao *= 1.0 - .34 * fug;      /* ebenso die Fase des Tritts dar\xFCber */
          if (!hand) ao *= 1.0 - .24 * exp(-max(vB.x - ${Xf(-.5)}, 0.0) / .022) * (1.0 - hirn);
          /* Alle Abst\xE4nde oben sind nach unten begrenzt: Sieht man eine Fl\xE4che genau von der Kante (Trittfl\xE4che auf Augenh\xF6he), rechnet die Kantengl\xE4ttung mit Orten weit au\xDFerhalb des Teils.
             Unbegrenzt w\xFCrden daraus riesige Werte, und an der Kante st\xFCnde ein wei\xDFer oder schwarzer Strich */
          ao = clamp(ao, 0.0, 1.0);

          float sch; vec3 E = raumLicht(P + nz(vN) * .008, N, sch) * ao;
          /* ge\xF6ltes Holz gl\xE4nzt seidenmatt: Flach gesehen spiegelt es den hellen Raum, aber nie wie Lack (je rauer, desto weniger) */
          float nv = clamp(dot(N, Vv), 0.0, 1.0), fres = .04 + (max(1.0 - rauh, .04) - .04) * pow(1.0 - nv, 5.0);
          vec3 glanz = raumSpiegel(reflect(-Vv, N), rauh) * fres * .62 * ao;
          /* Die feine Fase f\xE4ngt Licht: An jeder Kante steht eine schmale helle Linie, wie bei ge\xF6ltem Holz */
          /* Nur wo die Fase (knapp 3 mm) im Bild mindestens einen Bildpunkt breit ist. Kleiner w\xFCrde sie zu einer gepunkteten Linie */
          float fein = feinK, kanteF = inFuge ? 0.0 : smoothstep(.05, .30, 1.0 - max(an.x, max(an.y, an.z)));
          glanz *= 1.0 - kanteF * (1.0 - fein); glanz += raumSpiegel(reflect(-Vv, nz(vN)), .3) * kanteF * fein * .16 * ao;
          { vec3 Hh = nz(Vv + uSonne); float nh = max(dot(N, Hh), 0.0), a2 = qd(qd(rauh)), dd = nh * nh * (a2 - 1.0) + 1.0; glanz += SONNE_F * sonneHier(P.y) * uOrt.y * (a2 / (3.1416 * dd * dd)) * .045 * max(dot(N, uSonne), 0.0) * (1.0 - sch) * (1.0 - .5 * por) * (1.0 - kanteF * (1.0 - fein)); }
          vec3 hz = alb * E + glanz;
          /* \xDCbergang: Erst steht die Maserung im Licht, dann wird das Licht Honig, dann Holz. Zuletzt bleibt ein Rest Glut in Poren und Kanten */
          float wL = 1.0 - smoothstep(.30, .82, holz), wH = smoothstep(.22, .80, holz);
          vec3 lh = licht * (1.0 + smoothstep(0.0, .34, holz) * 1.9 * (mas - 1.0)) * mix(vec3(1.0), vec3(1.0, .80, .50), smoothstep(.08, .62, holz));
          float glut = smoothstep(.42, .70, holz) * (1.0 - smoothstep(.78, 1.0, holz));
          c = max(lh, vec3(0.0)) * uHellL * wL * kopf + hz * wH + vec3(1.0, .60, .24) * glut * (clamp(1.25 - mas, 0.0, 1.0) * .9 + .8 * exp(-falz / .006) * flach + .5 * por);
        } else c = licht * uHellL * kopf * (vNl.z < -.5 ? .82 : 1.0);
        float a = 1.0;
        
        if (holz < .001) a *= clamp(kopf * 1.6, 0.0, 1.0);
        if (hand) a *= da;
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), a); }`}),Y=new Mn(l,ie);Y.name="Faltband",Y.renderOrder=41,Y.frustumCulled=!1,Y.visible=!1,e.add(Y);let ee=new Float32Array(18),ne=new Float32Array(18),z=new Float32Array(19),L=new Float32Array(18);for(let oe=0;oe<18;oe++)L[oe]=oe<ai.n?1:0;let Q=!0,Ee=0,ve=2.75,Te=ai.n,$=(oe,Ke,st,Re,Gt,Zt,Ce,Xe,et,je,kt,Ft,an,_n,Pe,nt,V)=>{let pt=oe*4;u.array[pt]=Ke,u.array[pt+1]=st,u.array[pt+2]=Re,u.array[pt+3]=Gt,v.array[pt]=Zt,v.array[pt+1]=Ce,v.array[pt+2]=Xe,v.array[pt+3]=et,_.array[pt]=je,_.array[pt+1]=kt,_.array[pt+2]=Ft,_.array[pt+3]=an,S.array[pt]=_n,S.array[pt+1]=Pe,S.array[pt+2]=nt,S.array[pt+3]=V},ye={S:ai.s,A:ai.a,summe:ai.n,uf:ai.uf,lauf:(ai.n-1)*ai.a,ende:0,schwebtX:0,schwebtZ:0,regung:0},We=oe=>oe*oe*(3-2*oe);return{netz:Y,wert:I,zustand:ye,th:ee,setze({dt:oe,falz:Ke,holz:st,H:Re,kopfX:Gt,vorband:Zt,vorLang:Ce=2.2,hand:Xe=null,an:et=!0}){if(Y.visible=et,!et)return Q=!0,ye;let je=Q||oe>.25;Q=!1;let kt=Math.ceil(Re/.185-1e-9),Ft=0;for(let ze=0;ze<18;ze++){let F=ze<kt?1:0;L[ze]=je?F:yi(L[ze]+Math.sign(F-L[ze])*Math.min(Math.abs(F-L[ze]),oe*3.2),0,1),Ft+=L[ze]}let an=Re/Ft,_n=.63-2*an,Pe=4.2+_n*(Ft-1);Ee=je?0:Math.max(Ee*Math.exp(-oe*3.2),yi(Math.abs(Re-ve)/Math.max(oe,.004)*1.6+Math.abs(Ft-Te)/Math.max(oe,.004)*.5,0,1)),ve=Re,Te=Ft;let nt=je?1:Math.max(1,Math.ceil(oe/.012)),V=oe/nt;for(let ze=0;ze<18;ze++){let F=We(yi((Ke-ze)/bS,0,1))*Xm/2;if(je)ee[ze]=F,ne[ze]=0;else for(let be=0;be<nt;be++)ne[ze]+=(190*(F-ee[ze])-13.5*ne[ze])*V,ee[ze]+=ne[ze]*V;ee[ze]=yi(ee[ze],-.03,Xm/2+.16);let C=yi(ee[ze]/(Xm/2),0,1),te=Math.min(1,4*C*(1-C)+Math.abs(ne[ze])*.5);z[ze]=je?te:Math.max(z[ze]*Math.exp(-oe*4.2),te)}let pt=0,qe=.008*(1-We(yi((st+.4)/2.2,0,1))),Lt=-1,ot=0;for(let ze=0;ze<18;ze++){let F=L[ze],C=Math.cos(ee[ze]),te=Math.sin(ee[ze]),be=We(yi((st-ze)/2.2,0,1)),Ve=We(yi((st-ze-.5)/2.2,0,1)),He=Hn(.006,.06,We(be)),Tt=Hn(.006,.06,We(Ve)),yt=an*F,xt=_n*F,Pn=ze*1.13,Qe=He*Math.max(te,0),St=Math.max(z[ze],Ee)*(F>.02?1:0);Lt<0&&ee[ze]<.035&&F>.5&&(Lt=pt,ot=qe),$(2*ze,pt-Qe*C,qe-Qe*te,C,te,yt,F>.001?He:0,be,St,Pn,0,1,1,0,1,0,Qe),pt+=yt*C,qe+=yt*te;let Mt=ze+1<18?L[ze+1]*yi(Math.sin(ee[ze+1]),0,1):0,pn=ze+1<18&&L[ze+1]>.02?Math.max(z[ze+1],Ee):0;$(2*ze+1,pt,qe,1,0,xt,F>.001?Tt:0,Ve,Math.max(St,pn),Pn+5.7,1,1,1,0,1,Mt,0),pt+=xt}Lt<0&&(Lt=pt),$(yS,pt,qe,1,0,Ce,Zt>.002?.006:0,0,0,18*1.13,3,Zt,1,0,0,0,0);for(let ze=0;ze<4;ze++){let F=Xe&&Xe[ze];if(!F||F[4]<.002||F[5]<.003){$(Hv+ze,0,0,1,0,0,0,1,0,0,2,1,_l.b,0,0,0,0);continue}let C=F[2]-F[0],te=F[3]-F[1],be=Math.hypot(C,te)||1;$(Hv+ze,F[0],F[1],C/be,te/be,be*F[5],_l.h,1,0,3.1+ze*7.7,2,F[4],_l.b,F[6],0,0,0)}u.needsUpdate=v.needsUpdate=_.needsUpdate=S.needsUpdate=!0;let Qt=t.wert;return Qt.tr.value.set(an,_n,Math.max(1,Math.ceil(Ft-.01)),Re),Qt.ort.value.x=Pe,Qt.ort.value.z=(st-1.1)*_n,Qt.gl.value.set((st-2.4)*_n,st*_n,Lt,ot),Qt.gl2.value.x=pt,Qt.gl2.value.z=Gt,Qt.gl2.value.w=We(yi((st-SS)/2.4,0,1)),ye.S=an,ye.A=_n,ye.summe=Ft,ye.uf=Pe,ye.lauf=_n*(Ft-1),ye.ende=pt,ye.schwebtX=Lt,ye.schwebtZ=ot,ye.regung=Ee,ye}}}var Ha=i=>i.toFixed(4),Ec=1/2+Yu.ab+Yu.d/2,Gv=.06+Ai.lang-.012,yl=-.05;function Wv(i,e,t){let n=f=>({value:f}),r={ge:n(new Nn(1,-9,0,0))},s=new gi(Ai.lang+6.6,4.6);s.rotateX(Math.PI/2),s.rotateZ(Math.PI/2),s.translate(Ec,-(4.2-Ai.lang+(Ai.lang+6.6)/2),2.3);let a=new en({name:"Glas",transparent:!0,depthTest:!0,depthWrite:!1,side:_i,uniforms:{...t.U,uGe:r.ge,uBuehne:n(e.position)},vertexShader:"varying vec3 vB; void main() { vB = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:t.GL+`uniform vec4 uGe; uniform vec3 uBuehne; varying vec3 vB;
      void main() { float X = vB.y + uOrt.x, z = vB.z, S = uTr.x, A = uTr.y, H = uTr.w, Xo = max(uGe.x, .2), m = (H - S) / Xo, co = inversesqrt(1.0 + m * m);
        float d;      /* Abstand zum Rand der Scheibe, innen positiv */
        bool oben = X > Xo; float deck = oben ? uGe.w : uGe.z;
        if (deck < .002 || X > uGe.y) discard;
        if (!oben) { float linie = S + m * X, zo = linie + ${Ha(.9-_l.h+.012)}; d = min(min(X + .02, Xo - .006 - X), min((zo - z) * co, min(z - ${Ha(Yu.luft)}, (z - (linie - S - ${Ha(Yu.unter)})) * co))); }
        else d = min(min(X - Xo - .006, Xo + ${Ha(Gv)} - X), min(H + ${Ha(.9-_l.h+.012)} - z, z - (H - ${Ha(.06+Ai.d+.05)})));
        if (d < 0.0) discard;
        vec3 N = vec3(1.0, 0.0, 0.0), P = vec3(vB.x, X, z), Vv = nz(cameraPosition - (vB + uBuehne)); if (Vv.x < 0.0) N = -N;
        float nv = clamp(dot(N, Vv), 0.0, 1.0), fres = .035 + .965 * pow(1.0 - nv, 5.0); vec3 sp = raumSpiegel(reflect(-Vv, N), .03);
        float pxl = max(fwidth(X), fwidth(z)), rand = 1.0 - smoothstep(.006, .006 + max(.003, pxl * 1.5), d), sch;
        vec3 E = raumLicht(P, N, sch);
        /* Klares Glas: Man sieht es an dem, was sich darin spiegelt (ein weicher, heller Streifen schr\xE4g \xFCber die Scheibe), an seinem Hauch Gr\xFCn und an den polierten Kanten */
        float streif = pn(vec3((X + z * .7) * .9, 2.0, 5.0)), streif2 = pn(vec3((X - z * .45) * .55, 7.0, 3.0)), spiegel = clamp((fres - .035) * 1.6 + .008 + .050 * smoothstep(.64, .84, streif) + .028 * smoothstep(.66, .88, streif2), 0.0, 1.0);
        /* Verbundglas schluckt ein wenig Licht und f\xE4rbt einen Hauch gr\xFCn: Die Wand dahinter wird einen Hauch k\xFChler, das Holz dahinter bleibt klar. Sichtbar wird die Scheibe vor allem an ihren Kanten und an zwei schmalen Lichtstreifen */
        vec3 c = mix(vec3(.26, .40, .36) * E, sp, spiegel * .8); float a = .075 + spiegel * .8;      /* Der Raum ist sehr hell: Schon wenig Spiegelung legt einen Schleier \xFCber das Holz. Darum bleibt sie knapp */
        c = mix(c, vec3(.36, .58, .53) * (E * .9 + .15 * uOrt.y), rand); a = mix(a, .82 * mix(.30, 1.0, smoothstep(.46, 1.0, uAbend)), rand);      /* polierte Kante: gr\xFCnlich. Am Abend (\xDCbergang zum Logo) tritt sie zur\xFCck: Dort leuchten nur die vier Streifen */
        /* Punkthalter aus Edelstahl: je Trittstufe einer, mittig in der Stirn der Stufe. An der Galerie alle 60 cm */
        vec2 hm; if (!oben) { float k = clamp(floor(X / A), 0.0, uTr.z - 2.0); hm = vec2((k + .5) * A, (k + 1.0) * S - ${Ha(.06/2)}); } else { float k = clamp(floor((X - Xo - .05) / .6), 0.0, ${Ha(Math.floor((Gv-.3)/.6))}); hm = vec2(Xo + .30 + k * .6, H - ${Ha(.06+Ai.d/2)}); }
        float hr = length(vec2(X, z) - hm), halter = 1.0 - smoothstep(.0215 - pxl, .0215 + pxl, hr);
        if (halter > .001) { vec2 hq = (vec2(X, z) - hm) / .0215; float kuppe = sqrt(max(1.0 - dot(hq, hq) * .55, 0.0)); vec3 hn = nz(vec3(kuppe * sign(N.x), hq.x * .5, hq.y * .5)), st = raumSpiegel(reflect(-Vv, hn), .22) * vec3(.80, .81, .83) + vec3(.10) * uOrt.y; st *= 1.0 - .35 * smoothstep(.75, 1.0, hr / .0215);
          c = mix(c, st, halter); a = mix(a, 1.0, halter); }
        gl_FragColor = vec4(clamp(c, 0.0, 20.0), a * deck); }`}),o=new Mn(s,a);o.name="Glasbr\xFCstung",o.renderOrder=43,o.frustumCulled=!1,o.visible=!1,e.add(o);let l=[[0,0,0,0,0,0,Ec],[0,0,0,0,0,0,Ec]];return{netz:o,wert:r,setze(f,u,v,_,S=0){let w=_>.002&&v>yl;o.visible=w||S>.002,r.ge.value.set(f.lauf,v,w?_:0,S);let A=Math.max(f.lauf,.2),x=(u-f.S)/A;return l[0][0]=yl,l[0][1]=f.S+x*yl+.9,l[0][2]=A+.012,l[0][3]=u+.9+x*.012,l[0][4]=w?_:0,l[0][5]=Math.min(1,Math.max(0,(v-yl)/(A+.012-yl))),l[1][0]=A-.01,l[1][1]=u+.9,l[1][2]=A+.06+Ai.lang,l[1][3]=u+.9,l[1][4]=S,l[1][5]=Math.min(1,Math.max(0,(v-A)/(.06+Ai.lang))),l}}}var wS=-4.15,Nt=i=>+(i+wS).toFixed(4),e1=Nt(20.5),qv=Nt(20.49),Ml=i=>i/e1,wl=11.4,t1=[10,34],n1=2.4,Zm=40.5,$u=1,El=2.3,jf=-1,Po=[3.4,6.05],Km=ai.n+2.2,ts=[3.9,4.18],Lo=[6.2,7.1],bl=[7.15,7.95],ns=[7.95,10.05],Ga=[10.25,12.1],ES=[Nt(16.32),Nt(16.8)],TS=[Nt(17.55),Nt(17.7)],Sl=[Nt(17.62),Nt(17.87)],AS=.46,Yf=[Nt(16.54),Nt(17.32)],Ym=.07,RS=[Nt(17.64),Nt(17.72)],$m=[Nt(17.74),Nt(17.86)],CS=[Nt(17.9),Nt(18.02)],PS=[Nt(18),Nt(18.6)],LS=[Nt(18.56),Nt(18.8)],$f=[Nt(17.88),Nt(17.97)],Xv=Nt(18.78),IS=[Nt(18.76),Nt(19.22)],Zv=[Nt(18.16),Nt(19.44)],Kv=Nt(19.45),DS=i=>e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return Hn(e[n-1][1],e[n][1],i(e[n-1][0],e[n][0],t));return e[e.length-1][1]},FS=DS(Ii),la=([i,e],t)=>yi((t-i)/(e-i),0,1),In=(i,e)=>Ii(i[0],i[1],e),zS=([i,e],t,n)=>[[0,0],[.2,.125],[.4,.375],[.6,.625],[.8,.875],[1,1]].map(([r,s])=>[Hn(i,e,r),...t.map((a,o)=>Hn(a,n[o],s))]),Yv=([i,e],t,n,r=14,s=.06)=>{let a=1/(1-s),o=l=>l<s?a*l*l/(2*s):l>1-s?1-a*(1-l)*(1-l)/(2*s):a*(l-s/2);return Array.from({length:r+1},(l,f)=>[Hn(i,e,f/r),...t.map((u,v)=>Hn(u,n[v],o(f/r)))])},$v=(i,e,t)=>{let n=i[0]-e[0],r=i[1]-e[1],s=i[2]-e[2],a=Math.hypot(n,r,s),o=Math.asin(s/a)/Vs,l=Math.atan2(-n,r)/Vs;return l+=360*Math.round((t-l)/360),[o,l,a,e[0],e[1],e[2]]},Jm=(i,e)=>{let t=null;return(n,r)=>{if(t===null||r>.25)t=n;else{let s=(n-t)*(1-Math.exp(-r*i)),a=e*r;t+=yi(s,-a,a)}return t}},Zn=ai.uf,US=Zn-ai.n*(ai.s+ai.a),Tc=t1[0]-wl+.05,i1=.35,BS=.0068,NS=1/2-.0245,kS=1.3,Jf=US-.08,Qf=Rv($u);function OS(i,e,t,n){let r=Ii(-1.15,i1,e);n.set(Hn(((Qf[i][0]+Qf[i][1])/2-.5)*n1,(i-3)*BS,r)+t*Hn((Qf[i][1]-Qf[i][0])/2*n1,NS,r),-e,Hn(Ro,.012,Ii(-1.15,-.5,e)))}var HS=km([[1.75,-5.2],[El,jf],[2.7,2.6],[3.28,Zn+.35],[30,Zn+.351]]),Qm=3.1,jm=ai.n+3.4,ed={weg:e1,laenge:Zm,zone:t1,breite:n1,leit:$u,licht:[[0,0],[Ml(1),2.4],[Ml(1.75),6.2],[Ml(El),wl+jf],[Ml(2.7),wl+.6],[Ml(Nt(17.8)),wl+.7],[Ml(Nt(18.1)),38.4],[Ml(Nt(20.1)),38.8],[1,Zm]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s}=i,a=t+wl,o=i.KUNDE.station||{},l=new Jr;l.name="Station Middendorf",l.position.set(n,-a,0),l.visible=!1,e.add(l);let f=kv(i,l),u=Vv(i,l,f),v=Wv(i,l,f),_=Lv(i,{ab:t+t1[0],laenge:1.4}),S=i.korn&&i.korn.uniforms.uRand||{value:.85},w=(()=>{let H=[];for(let N=Tc;N<Jf+.3;N+=.09)H.push(N);return H})(),A=Pv(i,{ort:OS,von:Tc,bis:Jf+.3,stuetzen:w,quer:4,eltern:l,order:45,frei:.22,leit:$u,koerner:7,gleich:[jf,i1,1e5,1e6],nah:[.15,1.1],kopf:.85,daempf:[-1,i1,.21]});A.netz.name="Sieben Bahnen",A.wert.schub.value=-a;let x=new Mn(new gi(7,4.2),new en({name:"Abdeckung",transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying float vU; void main() { vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying float vU; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(${(Tc-.05).toFixed(3)}, ${(Tc+.3).toFixed(3)}, vU)); }`}));x.geometry.translate(0,-(Tc-.05+2.1),0),x.name="Abdeckung",x.position.set(n,-a,Ro),x.renderOrder=28,x.frustumCulled=!1,x.visible=!1,e.add(x);let p=null,G=()=>{if(p||e.traverse(it=>{let gt=it.material&&it.material.uniforms;gt&&gt.tC&&!p&&(p=gt.tC.value)}),!p)return;let H=p.image.data,N=p.image.width,O=r?.4:.25,de=Math.ceil((a+4)/O),Ue=(it,gt)=>H[(it*N+gt)*4+3];if(!(Math.abs(Ue($u,de)/Ue(0,de)-1)<.001)){for(let it=de;it<N;it++){let gt=Ue($u,it)/Ue(0,it),ht=6+gt;if(gt<1.001)continue;let zt=(H[it*4]-n)/(.5/ht-.5),Wt=Ue(0,it)*ht/7;for(let xn=0;xn<7;xn++){let Ht=(xn*N+it)*4;H[Ht]=n+((xn+.5)/7-.5)*zt,H[Ht+3]=Wt}}p.needsUpdate=!0}},U={3:Gm(i,f,{u:Zn-1,z:3.5,breite:3}),1.45:Gm(i,f,{u:Zn-.75,z:2.9,breite:1.45})},I=U[3],ie=I.uL,Y=I.zL,ee=1.55,ne=0,z=1.45,L=3,Q=new oi,Ee=new oi,ve=new oi().makeBasis(fr(0,1,0),fr(0,0,1),fr(1,0,0)),Te=new mi().setFromRotationMatrix(ve),$=1,ye=.34,We={},oe=(H,N,O)=>{let de=la([Yf[0]+Ym*(3-H),Yf[1]+Ym*(3-H)],N),Ue=$+H,[it,gt,ht,zt]=I.balken(H),Wt=Ii(.1,.86,de),xn=Ii(.34,.94,de);return O.t=de,O.x=Hn(0,-.5+.012,Wt)-.008*Ii(.9,1,de),O.u=Hn(Zn-(Ue+.5)*ai.a,it,Wt),O.z=Hn((Ue+1)*ai.s+.014,gt,Ii(.04,.92,de)),O.gx=Hn(1,ht,xn),O.gy=Hn(ai.a,zt,xn),O},Ke=Array.from({length:4},(H,N)=>{let O=new Mn(new gi(1,1),new en({name:"Lichtstufe",transparent:!0,depthWrite:!1,side:_i,blending:Eo,blendSrc:To,blendDst:ia,uniforms:{uSp:i.U.uSp,uA:{value:0},uHof:{value:0},uSchwarz:{value:0},uG:{value:new ut(1,1)},uZeit:i.U.uZeit},vertexShader:"varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uSp[7]; uniform float uA, uHof, uSchwarz, uZeit; uniform vec2 uG; varying vec2 vU;
        void main() { vec2 gr = uG + ${(2*ye).toFixed(3)}, p = (vU - .5) * gr, hb = uG * .5; float px = max(max(fwidth(p.x), fwidth(p.y)), 1e-5), del = min(uG.y * .030, .0075), lagen = 0.0;
          vec2 vs = del * vec2(1.0, .55), hi = max(hb - 3.0 * vs, vec2(.001)); vec3 sp = vec3(0.0), alle = vec3(0.0);
          for (int i = 0; i < 7; i++) { vec2 d2 = abs(p - (float(i) - 3.0) * vs) - hi; float d = length(max(d2, 0.0)) + min(max(d2.x, d2.y), 0.0), lw = 1.0 - smoothstep(-px, px, d); sp += uSp[i] * lw; alle += uSp[i]; lagen += lw; }
          vec3 kern = sp / max(alle, vec3(1e-3)) * vec3(1.0, .935, .80) * mix(2.3, 1.0, smoothstep(1.0, 6.5, lagen)) * (1.30 + .05 * sin(p.x * 9.0 - uZeit * 1.7));
          float ak = clamp(lagen, 0.0, 1.0); vec2 dd = abs(p) - hb; float aus = length(max(dd, 0.0)), sw = (1.0 - smoothstep(-px, px, aus + min(max(dd.x, dd.y), 0.0))) * uSchwarz, zu = max(ak, sw);      /* sw: Der ganze Balken wird schwarz */
          float hof = (exp(-aus * aus / .0022) * .50 + exp(-aus / .075) * .30) * uHof * (1.0 - zu) * (1.0 - smoothstep(${(ye*.7).toFixed(3)}, ${ye.toFixed(3)}, aus));
          gl_FragColor = vec4(clamp((kern * ak * (1.0 - sw) + vec3(1.0, .80, .52) * hof) * uA, 0.0, 20.0), zu * uA); }`}));return O.name="Lichtstufe "+(N+1),O.renderOrder=63,O.frustumCulled=!1,O.visible=!1,O.matrixAutoUpdate=!1,l.add(O),O}),st=new mi,Re=new mi,Gt=fr(0,0,0),Zt=fr(1,1,1),Ce=(H,N)=>{let O=Ke[H],de=oe(H,N,We),Ue=Ii(0,.12,de.t)*(1-In([$m[1]-.01,$m[1]+.03],N));O.visible=Ue>.002,O.visible&&(Gt.set(de.x,-de.u,de.z),Re.copy(st).slerp(Te,Ii(.16,.8,de.t)),Zt.set(de.gx+2*ye,de.gy+2*ye,1),O.material.uniforms.uG.value.set(de.gx,de.gy),O.matrix.compose(Gt,Re,Zt),O.matrixWorldNeedsUpdate=!0,O.material.uniforms.uA.value=Ue,O.material.uniforms.uSchwarz.value=In(TS,N),O.material.uniforms.uHof.value=Ii(.02,.25,de.t)*(1-In([Sl[0]+.04,Sl[1]-.05],N)))},Xe=(H,N)=>{let O=H,de=Y-ne,Ue=(Ci,Rn,As,ui)=>[Ci,...$v(Rn,As,ui)],it=O?[[2.45,64,-2,7,0,-.1,0],[2.75,45,-4,5.9,0,2,0],[3.05,30,-7,5.1,0,4.9,0],Ue(3.38,[.8,Zn+2.9,1.7],[0,Zn-1.3,.1],-11)]:[[2.45,62,-4,6.6,0,-.2,0],[2.75,40,-9,5.6,0,1.9,0],[3.05,22,-14,5,0,4.4,.05],Ue(3.38,[1.6,Zn+2.6,.9],[0,Zn-1.6,.12],-20)],gt=O?[Ue(3.95,[1.37,Zn+1.84,1.68],[0,Zn-.9,.85],-26),Ue(4.9,[1.64,Zn+1.81,2.13],[-.05,Zn-1.5,1.37],-27),Ue(5.85,[1.86,Zn+1.89,2.51],[-.05,Zn-1.75,1.72],-27)]:[Ue(3.95,[2.7,Zn+1.9,1.25],[0,Zn-1,.55],-43),Ue(4.9,[3.4,Zn+1.7,1.8],[0,Zn-1.9,1.15],-45),Ue(6,[3.7,Zn+1.6,2.25],[0,Zn-2,1.45],-47)],ht=[Zn-6*ai.a,7*ai.s],zt=[Zn-8*ai.a,9*ai.s],Wt=O?[Ue(Lo[0]+.25,[.9,ht[0]+.46,ht[1]+.93],[-.15,ht[0]-.06,ht[1]+.25],-64),Ue(Lo[1]-.1,[.9,zt[0]+.46,zt[1]+.93],[-.15,zt[0]-.06,zt[1]+.25],-64)]:[Ue(Lo[0]+.15,[1.05,ht[0]+.55,ht[1]+.38],[.25,ht[0]-.08,ht[1]-.02],-52),Ue(Lo[1]-.05,[1.05,zt[0]+.55,zt[1]+.38],[.25,zt[0]-.08,zt[1]-.02],-52)],xn=O?[[2.1,Zn+2.07,2.18],[-.05,Zn-1.8,1.7]]:[[4.4,Zn+2.3,2],[-.1,Zn-1.75,1.6]],Ht=O?[[2.79,Zn+3.38,2.84],[-.05,Zn-1.75,2.2]]:[[5.91,Zn+3.275,2.4],[0,Zn-2.1,1.7]],At=O?[[2.75,Zn+3.34,2.84],[-.05,Zn-1.8,2.2]]:[[5.8,Zn+3.22,2.4],[0,Zn-2.15,1.7]],at=O?[[-.5+4,4.2+2,4.2],[-.5,4.2+1.85,4.2]]:[[-.5+9.3,4.2-.1,2.4],[-.5,4.2-1,2.4]],bn=O?[[-.5+4,4.2+1.9,4.2],[-.5,4.2+1.8,4.2]]:[[-.5+9.25,4.2-.2,2.4],[-.5,4.2-1.05,2.4]],Rt=[0,-90,ee,-.5,ie,de],kn=O?.62:1.7,Ln=[0,-90,kn,-.5,ie+L*(O?.403:.335),Y-(O?.1:.06)*kn],Ei=Ln,Di=ee*z,fi=21.6-wl,ji=$v(...bn,-90),Gn=Math.tan(s.fov*Vs/2),dr=Gn*N,Hi=Array.from({length:11},(Ci,Rn)=>{let As=Hn(Yf[0]+.08,Yf[1]+3*Ym+.02,Rn/10),ui=Rn/10,Nr=1e9,kr=-1e9,ms=1e9,Tl=-1e9,Ac=0;for(let pa=0;pa<4;pa++){let Or=oe(pa,As,We);Nr=Math.min(Nr,Or.u-Or.gx/2),kr=Math.max(kr,Or.u+Or.gx/2),ms=Math.min(ms,Or.z-Or.gy/2),Tl=Math.max(Tl,Or.z+Or.gy/2),Ac+=Or.x/4}let td=Math.max((kr-Nr)/(2*dr*(O?.74:.44)),(Tl-ms+.3)/(2*Gn*(O?.34:.52)),kn);return[As,Hn(O?20:15,0,Ii(.15,.9,ui)),Hn(O?-70:-64,-90,Ii(.1,.92,ui)),Hn(td,kn,Ii(.8,1,ui)),Hn(Ac,-.5,Ii(.3,1,ui)),Hn((Nr+kr)/2,Ln[4],Ii(.75,1,ui)),Hn((ms+Tl)/2,Ln[5],Ii(.75,1,ui))]});return{uF:fi,tiefG:Di,bahn:[[1.75,104,0,8.41,0,null,-.045],...it,...gt,...Wt,Ue(bl[0]+(O?.55:.45),...xn,-45),Ue(ns[0]+.2,...Ht,-45),Ue(ns[1]-.1,...At,-45),Ue(Ga[0]+(O?.65:.25),...at,-80),[Nt(O?15.92:16.16),...ji],...Yv([Nt(O?15.96:16.2),Hi[0][0]],ji,Hi[0].slice(1),10,.2).slice(0,-1),...Hi,[Nt(17.66),...Ln],[Nt(17.74),...Ei],...zS([Nt(17.78),Nt(18.15)],Ei,Rt),...Yv(Zv,Rt,[90,0,Di,0,fi,Ro]),[Kv,90,0,Di,0,fi,Ro],[Nt(19.7),90,0,Di,0,fi+1.9*Di/5.2,Ro],[Nt(20),90,0,Di*1.05,0,fi+5.2*Di/5.2,Ro],[Nt(20.25),92,0,7.2,0,fi+8.2,-.05],[qv,104,0,8.41,0,Zm-wl+.16,-.045]].sort((Ci,Rn)=>Ci[0]-Rn[0])}},et=!1,je=null,kt=null,Ft=document.querySelector("main.lw")||document.body,an=document.documentElement,_n=Iv("mi-schild",`<i></i>${o.schild||"F\xFCr Middendorf inszeniert"}`),Pe=document.querySelector('[data-lw-ort="treppauf"]'),nt=Pe&&Pe.querySelector("h2 em"),V=!0,pt=0,qe=1,Lt=-1,ot=(()=>{let H={};return(N,O)=>{H[N]!==O&&(H[N]=O,an.classList.toggle(N,O))}})(),Qt=Ft.querySelector(".lw-schluss"),ze=H=>{Qt?Qt.before(H):Ft.appendChild(H)},F=null,C=H=>{H!==F&&Qt&&(F=H,Qt.inert=H)},te=document.createElement("button");te.type="button",te.className="mi-griff",te.inert=!0,te.setAttribute("role","slider"),te.setAttribute("aria-orientation","vertical"),te.setAttribute("aria-label","Geschossh\xF6he: nach oben oder unten ziehen, oder Pfeiltasten"),te.setAttribute("aria-valuemin",String(Math.round(2.4*100))),te.setAttribute("aria-valuemax",String(Math.round(3.2*100))),te.innerHTML='<i aria-hidden="true"></i><span aria-hidden="true">ziehen</span>',ze(te);let be=document.createElement("p");be.className="mi-mass",be.setAttribute("aria-live","polite"),be.innerHTML='<span><b>Geschossh\xF6he</b> <output class="mi-m-h"></output></span><span><output class="mi-m-n"></output> Steigungen</span><span>je <output class="mi-m-s"></output></span><span>Auftritt <output class="mi-m-a"></output></span><span>Schrittma\xDF 63 cm</span>',ze(be);let Ve=be.querySelector(".mi-m-h"),He=be.querySelector(".mi-m-n"),Tt=be.querySelector(".mi-m-s"),yt=be.querySelector(".mi-m-a"),xt="",Pn=H=>{let N=Nv(H),O=N.H+N.n;O!==xt&&(xt=O,Ve.textContent=N.H+" m",He.textContent=N.n,Tt.textContent=N.s+" cm",yt.textContent=N.a+" cm",te.setAttribute("aria-valuenow",String(Math.round(H*100))),te.setAttribute("aria-valuetext",`${N.H} Meter, ${N.n} Steigungen`))},Qe=2.75,St=!1,Mt={zieht:!1,id:null,y0:0,Hs:2.75,proM:220},pn=Om(13);te.addEventListener("pointerdown",H=>{if(!(!St||H.pointerType==="mouse"&&H.button!==0)){Mt.zieht=!0,Mt.id=H.pointerId,Mt.y0=H.clientY,Mt.Hs=Qe;try{te.setPointerCapture(H.pointerId)}catch{}te.classList.add("mi-zieht")}}),te.addEventListener("pointermove",H=>{!Mt.zieht||H.pointerId!==Mt.id||(Qe=yi(Mt.Hs-(H.clientY-Mt.y0)/Math.max(40,Mt.proM),2.4,3.2))});let Ot=H=>{H.pointerId===Mt.id&&(Mt.zieht=!1,Mt.id=null,te.classList.remove("mi-zieht"))};te.addEventListener("pointerup",Ot),te.addEventListener("pointercancel",Ot),te.addEventListener("lostpointercapture",Ot),te.addEventListener("keydown",H=>{if(!St)return;let N={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05,PageUp:.2,PageDown:-.2}[H.key];N?(Qe=yi(Math.round((Qe+N)*100)/100,2.4,3.2),H.preventDefault()):H.key==="Home"?(Qe=2.4,H.preventDefault()):H.key==="End"&&(Qe=3.2,H.preventDefault())});let Dn=fr(0,0,0),cn=fr(0,0,0),Kn=-1,se=-1,It=-1,Fe=(H,N)=>{let O=H>.5;O!==St&&(St=O,te.inert=!O,ot("lw-selbst",O),ot("mi-selbst",O),Ft.classList.toggle("mi-drehbar",O),O||(Ye.zieht=!1,Mt.zieht=!1,te.classList.remove("mi-zieht")));let de=Math.round(H*50)/50;if(de!==It){It=de;let gt=de.toFixed(2),ht=de>.002?"visible":"hidden";te.style.opacity=gt,te.style.visibility=ht,be.style.opacity=gt,be.style.visibility=ht}if(de<.002)return;Pn(Qe),s.updateMatrixWorld(),Dn.set(n+Ec,-a-4.2,(Mt.zieht?Qe:N)+.9+.02).project(s),cn.set(n+Ec,-a-4.2,(Mt.zieht?Qe:N)+.9+.32).project(s);let Ue=Math.round((Dn.x*.5+.5)*innerWidth),it=Math.round((-Dn.y*.5+.5)*innerHeight);Mt.zieht||(Mt.proM=Math.abs(cn.y-Dn.y)*.5*innerHeight/.3),(Ue!==Kn||it!==se)&&(Kn=Ue,se=it,te.style.transform=`translate3d(${Ue}px, ${it}px, 0)`)},Ge=document.createElement("aside");Ge.className="mi-ref",Ge.inert=!0,Ge.setAttribute("aria-label","Referenz: der Carport-Planer auf der Website der Zimmerei Schophuis"),Ge.innerHTML=`<p class="mi-ref-schild"><i></i>Referenz \xB7 von mir gebaut</p><div class="mi-ref-fenster"><div class="mi-ref-leiste"><i></i><i></i><i></i><span>schophuis-dach.de</span></div><div class="mi-ref-bild"><video muted playsinline loop preload="none" tabindex="-1" poster="bilder/ref-sh-planer.webp" aria-label="Aufnahme: Im Planer auf der Website von Schophuis w\xE4chst ein Carport aus Holz, daneben stehen die Ma\xDFe"></video></div>
      <div class="mi-ref-fuss"><b>Zimmerei Schophuis <small>Neuenkirchen</small></b><a class="mi-ref-knopf" href="https://schophuis-dach.de/lohnabbund/privat/#planer" target="_blank" rel="noopener" aria-label="Live ansehen: Der Planer \xF6ffnet auf schophuis-dach.de in einem neuen Fenster">Live ansehen \u2197</a></div></div>`,ze(Ge);let Pt=Ge.querySelector("video");Pt.muted=!0;let vt=!1,wn=!1,li=!1,ti=(H,N)=>{let O=H>.5;Ge.style.opacity=H.toFixed(3),Ge.style.visibility=H>.002?"visible":"hidden",O!==li&&(li=O,Ge.inert=!O),!vt&&N>Ga[0]-1.6&&N<Ga[1]+1.2&&(vt=!0,Pt.src="bilder/ref-sh-planer.mp4",Pt.load());let de=vt&&H>.05;if(de!==wn)if(wn=de,de){let Ue=Pt.play();Ue&&Ue.catch&&Ue.catch(()=>{})}else Pt.pause()},Ye={dreh:0,kipp:0,vd:0,vk:0,zieht:!1,sicher:!1,id:null,x:0,y:0,x0:0,y0:0,t:0},Un=[-4,30],mr=Om(3.2),Rr=H=>!!(H&&H.closest&&H.closest("a,button,input,textarea,select,header,.mi-griff,.mi-mass,.mi-ref,.kopf")),ds=()=>150/Math.max(320,Math.min(innerWidth,1100))+.14;addEventListener("pointerdown",H=>{!St||Rr(H.target)||H.pointerType==="mouse"&&H.button!==0||(Ye.id=H.pointerId,Ye.zieht=!0,Ye.sicher=H.pointerType!=="touch",Ye.x=Ye.x0=H.clientX,Ye.y=Ye.y0=H.clientY,Ye.t=performance.now(),Ye.vd=Ye.vk=0,Ye.sicher&&Ft.classList.add("mi-zieht"))},{passive:!0}),addEventListener("pointermove",H=>{if(!Ye.zieht||H.pointerId!==Ye.id)return;let N=H.clientX-Ye.x,O=H.clientY-Ye.y;if(!Ye.sicher){let ht=Math.abs(H.clientX-Ye.x0),zt=Math.abs(H.clientY-Ye.y0);if(zt>1.3*ht&&zt>8){Ye.zieht=!1;return}if(ht<7)return;Ye.sicher=!0,Ye.x=H.clientX,Ye.y=H.clientY,Ft.classList.add("mi-zieht");return}let de=performance.now(),Ue=Math.max(.008,(de-Ye.t)/1e3),it=ds(),gt=H.pointerType!=="touch";if(Ye.t=de,Ye.x=H.clientX,Ye.y=H.clientY,Ye.dreh+=N*it,Ye.vd+=(N*it/Ue-Ye.vd)*.45,gt){let ht=yi(Ye.kipp+O*it*.55,Un[0],Un[1]);Ye.vk+=((ht-Ye.kipp)/Ue-Ye.vk)*.45,Ye.kipp=ht}},{passive:!0});let Xi=H=>{H.pointerId===Ye.id&&(Ye.zieht=!1,Ye.id=null,Ft.classList.remove("mi-zieht"),(H.type==="pointercancel"||performance.now()-Ye.t>120)&&(Ye.vd=Ye.vk=0))};addEventListener("pointerup",Xi,{passive:!0}),addEventListener("pointercancel",Xi,{passive:!0});let ps=(H,N)=>{if(ot("mi-gedreht",N&&(Math.abs(Ye.dreh)>5||Math.abs(Ye.kipp)>4||Ye.zieht&&Ye.sicher)),!Ye.zieht){Ye.dreh+=Ye.vd*H,Ye.kipp=yi(Ye.kipp+Ye.vk*H,Un[0],Un[1]);let de=Math.exp(-H*3.6);Ye.vd*=de,Ye.vk*=de,Math.abs(Ye.vd)<.05&&(Ye.vd=0),Math.abs(Ye.vk)<.05&&(Ye.vk=0)}let O=mr(N,H);return O<.002&&!N?Ye.dreh=Ye.kipp=Ye.vd=Ye.vk=0:!N&&!Ye.zieht&&(Ye.dreh-=360*Math.round(Ye.dreh/360),Ye.vd=Ye.vk=0),O},ca=[[1.9,"ruhe"],[2.85,"wirbel"],[3.72,"stopp"],[ts[0],"finale"]],Wa="aus",Gs=-1,gr=0,ua=(H,N)=>{if(!H.ton||!H.ton.ereignis)return;let O="aus";ca.forEach(([Ue,it])=>{N>=Ue&&(O=it)});let de=Math.round(la([ca[1][0],ca[2][0]],N)*16)/16;de!==Gs&&(Gs=de,H.ton.ereignis("station-wirbel",de)),O!==Wa&&(Wa=O,H.ton.ereignis("station",O)),gr<Xv&&N>=Xv&&N-gr<.5&&O==="finale"&&H.ton.ereignis("station-akzent"),gr=N},ha=Jm(9,26),Ws=Jm(9,26),fa=Jm(6,9),qa=l.position,da=0,qs=0,Io=(H,N)=>{if(H=Math.round(H*400)/400,N=Math.round(N*400)/400,H===da&&N===qs)return;da=H,qs=N;let O=s.aspect;!H&&!N?s.clearViewOffset():s.setViewOffset(O,1,-H*O,N,O,1)};function D(){return-I.U.uKanteU.value*z}function he(H){let N=H>RS[0]-.02&&H<Nt(20.1),O=I.wert;if(Object.values(U).forEach(Ue=>{Ue.tafel.visible=N&&Ue===I}),!N)return;O.licht.value=0,O.stufen.value=In($m,H),O.da.value=In($f,H),O.tritt.value=In(CS,H),O.wort.value=la(PS,H),O.unter.value=la(LS,H),O.sonne.value=la(IS,H),O.kantig.value=In([Nt(18.4),Nt(18.9)],H),O.hell.value=1;let de=Math.tan(s.fov*Vs/2)*ee;I.U.uDicke.value=.34/z*(et?.8:1),I.U.uKanteU.value=-ne-de*1.03-I.U.uDicke.value*.62,I.U.uKante.value=1,H<=Zv[0]?Q.copy(ve).setPosition(n+-.5,-a-ie,Y):H<=Kv?(s.updateMatrixWorld(!0),Q.copy(s.matrixWorld).multiply(Ee.makeTranslation(0,ne,-ee))):Q.makeScale(z,z,z).setPosition(n,-a-kt.uF+ne*z,Ro),I.tafel.matrix.copy(Q),I.tafel.matrixWorldNeedsUpdate=!0}return{groesse(H){et=H<1;let N=Math.tan(s.fov*Vs/2),O=2*N*Math.max(H,.3);L=et?1.45:3,ee=et?L/(.93*O):Math.max(3,L/(.62*O)),ne=et?.2*N*ee:.22*N*ee,z=(et?3.95:5.3)/ee,I=U[L],ie=I.uL,Y=I.zL,kt=Xe(et,Math.max(H,.3)),je=Av(i,{bahn:kt.bahn,S0:a,an:[1.75,2.3],raus:[Nt(20),qv-.005],folgtBis:[2,2.45],folgtAb:[40,41],schmal:1}),je.groesse(H)},bild(H){let N=H.t*e1,O=H.dt;ua(H,N);let de=N>1.4&&N<$f[1]+.02;l.visible=de;let Ue=In([Nt(18.3),Nt(18.6)],N),it=In([2.45,2.95],N)*(1-Ue),gt=In(et?[Nt(20.31),Nt(20.46)]:[Nt(19.97),Nt(20.12)],N),ht=In(ts,N),zt=In(ES,N)*(1-In(Sl,N)),Wt=1-(1-AS)*zt;f.dunkel.material.uniforms.uAn.value=it,f.dunkel.visible=it>.001,x.visible=N>1.4&&N<Nt(17.9),it>.001&&(i.U.bandHell.value*=1-it),i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-In([3,3.4],N)*(1-gt));let xn=Math.max(la(Po,N)*Km-Qm,0)+la([Po[1],Po[1]+.55],N)*(jm-Km+Qm),Ht=In([ai.n-.5,jm-.4],xn);i.leuchten&&(i.leuchten.strength*=Hn(1,.5,In([2.3,2.9],N)*(1-gt))*Hn(1,Hn(.42,Hn(.08,.55,zt),Ht),In([ts[0]-.15,ts[0]+.25],N)*(1-gt))*(1-In([Sl[0]+.02,Sl[1]-.04],N)*(1-gt))),S.value=Hn(.85,Hn(.05,.4,zt),In([ts[0],ts[1]+.5],N)*(1-gt)),N>Nt(18.24)&&G(),N>Nt(18.3)&&(i.U.uFront.value=a+kt.uF+ne*-z+D()+FS([[Nt(19.38),-.2],[Nt(19.48),1.2],[Nt(19.65),6],[Nt(19.9),14],[Nt(20.2),30]])(N));let At=Math.round((1-In([ts[0],ts[1]],N)+In(et?[Nt(20.12),Nt(20.34)]:[Nt(19.96),Nt(20.16)],N))*50)/50;At!==qe&&(qe=At,Ft.style.setProperty("--lw-oben",qe>=1?"":String(+(qe*.85).toFixed(3))),Ft.style.setProperty("--ak-oben-zeit","0s"));{let Rn=Math.round(In([ts[0]+.12,ts[1]-.08],N)*25)/25;Rn!==Lt&&Pe&&(Lt=Rn,Pe.style.setProperty("--mi-hell",Rn))}let at=N>ts[0]+.3&&N<Nt(et?20.24:19.94);if(ot("mi-tag",at),ot("mi-hell",N>ts[1]&&N<Nt(20.2)),ot("mi-geht",N>Nt(19.46)&&N<Nt(et?20.36:20.02)),_n.zeig(In([.25,.5],N)*(1-In([3.4,3.8],N))),Math.abs(N-pt)>.02){let Rn=N>pt;Rn!==V&&(V=Rn,nt&&(nt.textContent=Rn?"auf.":"ab.")),pt=N}C(N<Nt(19.85));let bn=In([ns[0],ns[0]+.3],N)*(1-In([ns[1]-.3,ns[1]],N));ti(In(et?[Ga[0]+.4,Ga[0]+.75]:[Ga[0]+.05,Ga[0]+.5],N)*(1-In([Ga[1]-.45,Ga[1]],N)),N);let Rt=ps(O,St?1:0)*In([ns[0]-.1,ns[0]+.3],N)*(1-In([ns[1]-.3,ns[1]+.15],N)),kn=1-In([Nt(16.8),Nt(17.4)],N)*(1-In([Nt(19.8),Nt(20)],N)),Ln=.5*kn*(1-Rt)*(1-.6*In([Lo[0]-.3,Lo[0]],N)*(1-In([Lo[1],Lo[1]+.3],N)));{let Rn=In([ns[0]-.45,ns[0]+.1],N)*(1-In([ns[1]-.05,ns[1]+.4],N));Io(et?0:.13*Rn,et?.07*Rn:0)}je.setze(N,{...H,zx:H.zx*Ln,zy:H.zy*Ln,dreh:Ye.dreh*Rt,kipp:Ye.kipp*Rt}),_.setze(N>Nt(17.5)?0:je.flach(N)*(1-ht)),he(N),!St&&!Mt.zieht&&bn<.01&&(Qe=2.75);let Ei=pn(St?Qe:2.75,O);if(!de){f.zeig(!1,0,0,0,s),u.setze({an:!1}),v.setze(u.zustand,2.75,-9,0,0),A.netz.visible=!1,Ke.forEach(Rn=>{Rn.visible=!1}),Fe(0,Ei);return}f.zeig(!0,ht*Wt*(1-In([$f[0],$f[1]],N)),ht,In([ts[0]+.1,ts[1]+.2],N),s),f.wert.abend.value=Wt,f.wert.ort.value.w=1,f.wert.weiss.value=In([Sl[0]+.02,Sl[1]-.02],N);let Di=N<El?Math.min(H.front-a,jf):HS(N),fi=In([Po[0]+.02,Po[0]+.5],N);A.netz.visible=N<Po[0]+.6,A.wert.auslauf.value=Hn(.3,2.2,In([2.45,2.9],N)),A.wert.vorn.value=Math.min(Di,Jf),A.wert.hinten.value=Hn(Tc,Jf+.4,fi),A.wert.hell.value=1-.25*fi;let ji=ha(la(Po,N)*Km,O),Gn=Math.min(Ws(xn,O),Math.max(ji-Qm,N>Po[1]?jm:0)),dr=fa(Hn(yl-.2,ai.lauf+.012,la([bl[0]-.15,bl[1]-.34],N))+(.06+Ai.lang+1.3)*la([bl[1]-.34,bl[1]-.04],N),O),Hi=In([bl[0]-.2,bl[0]],N);u.wert.hell.value=Hn(1.06,1.42,ht),f.wert.gl2.value.y=Hn(.85,.34,ht)*(1-Ht)*In([El,El+.4],N);let Ci=u.setze({dt:O,falz:ji,holz:Gn,H:Ei,kopfX:Math.max(Zn-Di,-.9),vorband:(1-fi)*In([El,El+.3],N),vorLang:kS,hand:v.setze(u.zustand,Ei,dr,Hi,Hi)});Fe(bn,Ei);for(let Rn=0;Rn<4;Rn++)Ce(Rn,N)}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){o("ruhig");return}let l=null;try{l=document.createElement("canvas").getContext("webgl2")}catch{}if(!l){o("kein-webgl2");return}i.classList.add("lw-3d");let f="";try{let c=l.getExtension("WEBGL_debug_renderer_info");c&&(f=String(l.getParameter(c.UNMASKED_RENDERER_WEBGL)||""));let M=l.getExtension("WEBGL_lose_context");M&&M.loseContext()}catch{}l=null,n.has("grafik")&&(f=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),_=(n.get("aus")||"").split(","),S=ce,w=(c,M,E)=>new S(c,M,E),A=Math.PI*2,x=(c,M,E)=>Math.min(E,Math.max(M,c)),p=(c,M,E)=>{let d=x((E-c)/(M-c),0,1);return d*d*(3-2*d)},G=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),U=()=>{let c=0;for(let M=0;M<4;M++)c+=G();return(c-2)*.87},I=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new An().setRGB(c[0],c[1],c[2],xi));function ie(c,M){c=x(c,0,1)*6;let E=Math.min(5,Math.floor(c));return(M||new An).copy(I[E]).lerp(I[E+1],c-E)}Object.keys(hr.spektrum||{}).forEach(function(c){let M=hr.spektrum[c],E=new An().setStyle(M[0],xi),d={};E.getRGB(d,xi);let P=Math.max(d.r,d.g,d.b,.001);E.setRGB(d.r/P,d.g/P,d.b/P,xi),I[+c]&&I[+c].lerp(E,x(+M[1],0,1))});let Y=new An(1,.97,.92),ee=c=>1.47+.15*c,ne=1.05,z={x:0,z:.34};function L(c){let M=[];for(let E=0;E<3;E++){let d=c+E*A/3;M.push([z.x+ne*Math.cos(d),z.z+ne*Math.sin(d)])}return M}function Q(c,M,E,d,P,X){let Z=-(c*E+M*d),J=P/X,K=1-J*J*(1-Z*Z);if(K<0)return null;let ge=J*Z-Math.sqrt(K);return[J*c+ge*E,J*M+ge*d]}function Ee(c,M){let E=L(c),d=-50,P=0,X=1,Z=0,J=!1,K=[];for(let ge=0;ge<6;ge++){let fe=null;for(let me=0;me<3;me++){let Ie=E[me],Be=E[(me+1)%3],Je=Be[0]-Ie[0],$e=Be[1]-Ie[1],pe=X*$e-Z*Je;if(Math.abs(pe)<1e-9)continue;let rt=((Ie[0]-d)*$e-(Ie[1]-P)*Je)/pe,on=((Ie[0]-d)*Z-(Ie[1]-P)*X)/pe;if(rt>1e-6&&on>=0&&on<=1&&(!fe||rt<fe.t)){let Ct=$e,De=-Je,Oe=Math.hypot(Ct,De);Ct/=Oe,De/=Oe;let _t=(Ie[0]+Be[0])/2-z.x,lt=(Ie[1]+Be[1])/2-z.z;Ct*_t+De*lt<0&&(Ct=-Ct,De=-De),fe={t:rt,nx:Ct,nz:De,s:on,k:me}}}if(!fe)return null;if(d+=X*fe.t,P+=Z*fe.t,K.push([d,P,fe.s,fe.k]),J){let me=Q(X,Z,-fe.nx,-fe.nz,M,1);if(me)return{ein:K[0],aus:[d,P],d:me};let Ie=X*fe.nx+Z*fe.nz;X-=2*Ie*fe.nx,Z-=2*Ie*fe.nz}else{let me=Q(X,Z,fe.nx,fe.nz,1,M);if(!me)return null;X=me[0],Z=me[1],J=!0}}return null}let ve=0,Te=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let M=Ee(c,ee(.5));if(!M)continue;let E=Math.atan2(M.d[1],M.d[0]);E>.2&&E<Te&&M.ein[2]>.3&&M.ein[2]<.7&&(Te=E,ve=c)}let $={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:hr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},ye=c=>x((c-$.geburt[0])/($.geburt[1]-$.geburt[0]),0,1),We=$.bruch,oe=$.ideen[1]+8e-4,Ke={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(hr.worte){let c=hr.worte;c.funke&&(Ke.funke=c.funke),c.fest&&c.fest.length&&(Ke.fest=c.fest),c.linie&&c.linie.length===8&&(Ke.linie=c.linie),c.versteckt&&c.versteckt.length&&(Ke.versteckt=c.versteckt.concat(Ke.versteckt.slice(0,c.allgemeineDazu||0)))}let st=hr.konzept&&hr.konzept.length===7?hr.konzept:null,Re=7,Gt=u?.4:.25,Zt=ed&&ed.baue?ed:null,Ce=!!Zt&&!n.has("ganz"),Xe=.875,et=Zt?Zt.weg*100/1400:0,je=1+et,kt=c=>c>Xe?c+et:c,Ft=c=>c<=Xe?c:c<=Xe+et?Xe:c-et,an=c=>et?x((c-Xe)/et,0,1):0,_n=c=>/^s3:/.test(c)?Xe+parseFloat(c.slice(3))*et:kt(+c),Pe=-22,nt=[28,45],V=60,pt=Zt?Zt.laenge:0,qe=V+pt,Lt=-18.5,ot=-4.6,Qt=-8.6,ze=3.6,F=1.1,C=c=>ze*(1-.93*p(Qt,ot,c)),te=Pe+.8,be=Lt-.75,Ve=be+.3,He=2.6,Tt=8,yt=1.26,xt=u?1.4:1.9,Pn=.55,Qe=Ve+He+2.45,St=c=>Qe+c*yt,Mt=8.6,pn=1,Ot=.35,Dn=1.5,cn=9.4,Kn=1,se=cn+(Re-1)*Kn,It=c=>Mt+(c-3)*pn,Fe=c=>Dn*(c-3)*(c-3)/9,Ge=c=>2*Dn*(c-3)/(9*pn),Pt=c=>cn+c*Kn,vt=Math.ceil(qe/Gt)+1,wn=Math.ceil((se+2)/Gt)+1,li=c=>c/(Re-1),ti=[];for(let c=0;c<Re;c++)ti.push(Ee(ve,ee(li(c))));let Ye=ti[0].ein[0],Un=[{s:nt[0],b:5.2,h:3.25,u:.05,leit:0,leitText:hr.leit&&hr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:hr.werkNamen&&hr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:nt[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:hr.leit&&hr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Un.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=ie(c.u)});let mr=Un[1].unten_s+5,Rr=Un.slice(),ds=Zt?{s:mr+(Zt.zone[0]+Zt.zone[1])/2,b:Zt.breite,h:Zt.zone[1]-Zt.zone[0],oben_s:mr+Zt.zone[0],unten_s:mr+Zt.zone[1],leit:Zt.leit,leitText:hr.station&&hr.station.leitText||""}:null;ds&&Rr.push(ds);let Xi=new Float32Array(Re),ps=u?se+1.05:se+(st?2.3:.15);function ca(c,M,E){let d=Rr[c];return M!==d.leit?0:c===Rr.length-1?1-p(d.unten_s+.6,d.unten_s+3,E):1}let Wa=w(),Gs=w(),gr=[0,0,0,0];function ua(c,M,E){let d=M.d[1]/M.d[0],P=M.aus[1],X=M.aus[0],Z=It(c),J=Pt(c),K=2*(X+(Z-P)/d)-J,ge=Math.max(J-K,.5),fe=x((E-K)/ge,0,1);return E<=K?(gr[0]=P+d*(E-X),gr[1]=d):E>=J?(gr[0]=Z,gr[1]=0):(gr[0]=P+d*(K-X)+d*(E-K-ge*fe*fe*fe*(1-.5*fe)),gr[1]=d*(1-fe*fe*(3-2*fe))),gr[2]=fe,gr[3]=Fe(c)*p(K,J+1.5,E),gr}function ha(c,M,E,d,P){let X=E[c],Z=p(1.5,6,M),J=(X.aus[0]+X.d[0]*M)*(1-Z)+M*Z,K=ua(c,X,J),ge=K[0],fe=K[1],me=K[2],Ie=K[3],Be=c===3?0:Ie/Fe(c);d.set(ge,-J,Ie),P.set(1,fe,Ge(c)*Be+.42*Math.sin(Math.PI*me)).normalize();let Je=c<Re-1?c+1:c-1;K=ua(Je,E[Je],J);let $e=Math.max(.012,Math.hypot(K[0]-ge,K[3]-Ie)/Math.sqrt(1+fe*fe)*.52),pe=Math.min($e,Ot)*(1+(c===Un[0].leit?.78:.55)*Xi[c]*p(cn-1.2,cn-.2,M)),rt=1-p(.8,1.15,$e/Ot);for(let De=0;De<Rr.length;De++){let Oe=Rr[De],_t=De===Rr.length-1;if(M<Oe.oben_s-7||!_t&&M>Oe.unten_s+6.4)continue;let lt=p(Oe.oben_s-7,Oe.oben_s-.8,M)*(_t?1:1-p(Oe.unten_s+.8,Oe.unten_s+6.4,M)),Me=0,tn=0;for(let Cn=0;Cn<Re;Cn++){let Ze=1+1.4*ca(De,Cn,M);Me+=Ze,Cn<c&&(tn+=Ze)}let Et=1+1.4*ca(De,c,M);Wa.set(Mt+((tn+Et/2)/Me-.5)*Oe.b,-M,-.06),d.lerp(Wa,lt),Gs.set(1,0,0),P.lerp(Gs,lt).normalize(),pe+=(Et/Me*Oe.b/2*1.02-pe)*lt,rt=Math.max(rt,lt)}let on=Rr[Rr.length-1].unten_s+.8,Ct=x((M-on)/(qe-.15-on),0,1);return Ct>0&&(d.x+=(Mt-d.x)*Ct,d.z*=1-Ct,pe=Math.max(.012,pe*(1-Ct)*(1+1.8*Ct))),[pe,rt]}let Ws=new Float32Array(vt*Re*4),fa=new Float32Array(vt*Re*4),qa=w(),da=w(),qs=ti;function Io(c,M){qs=c;for(let E=0;E<Re;E++)for(let d=0;d<M;d++){let P=ha(E,d*Gt,c,qa,da),X=(E*vt+d)*4;Ws[X]=qa.x,Ws[X+1]=qa.y,Ws[X+2]=qa.z,Ws[X+3]=P[0],fa[X]=da.x,fa[X+1]=da.y,fa[X+2]=da.z,fa[X+3]=P[1]}}Io(ti,vt);function D(c){let M=new yo(c,vt,Re,Qr,Es);return M.minFilter=M.magFilter=Tr,M.needsUpdate=!0,M}let he=D(Ws),H=D(fa),N=!1;function O(c,M){let[E,d]=Un,P=ds,X=1-Math.exp(-M*7),Z=[p(ps,ps+.6,c)*(1-p(E.unten_s+2,E.unten_s+4,c)),p(E.unten_s+5.15,E.unten_s+5.75,c)*(1-p(d.unten_s+2,d.unten_s+4,c))];P&&Z.push(p(d.unten_s+5.15,d.unten_s+5.75,c)*(1-p(P.unten_s+2,P.unten_s+4,c)));let J=!1,K=new Float32Array(Re);Rr.forEach((ge,fe)=>{K[ge.leit]=Math.max(K[ge.leit],Z[fe])}),Rr.map(ge=>ge.leit).filter((ge,fe,me)=>me.indexOf(ge)===fe).forEach(ge=>{let fe=Xi[ge]+(K[ge]-Xi[ge])*X;Math.abs(K[ge]-fe)<.002&&(fe=K[ge]),fe!==Xi[ge]&&(Xi[ge]=fe,J=!0)}),at.uLeitA.value=Xi[E.leit],at.uLeitB.value=Xi[d.leit],at.uLeitC.value=P&&P.leit!==E.leit&&P.leit!==d.leit?Xi[P.leit]:0,(J||!N)&&(N=!0,Io(qs,vt),he.needsUpdate=!0,H.needsUpdate=!0)}let de=new Uf({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Ue=window.devicePixelRatio||1,it=Math.min(Ue,u?1.5:2),gt=Math.min(Ue,u?1:1.25),ht=v?(function(){let c=(d,P,X)=>({pr:Math.min(Ue,d),schein:1,menge:P,ms:X});if(u){let d=[1.5,1.25,1].filter(P=>P<=Ue+.01);return d.length||d.push(Ue),d.map(P=>c(P,1,0)).concat([c(.85,.55,0),c(.7,.4,0)])}let M=Math.min(Ue,2),E=[M];return[1.5,1.25,1].forEach(d=>{d<E[E.length-1]-.01&&E.push(d)}),E.map(d=>c(d,1,4)).concat([c(1,1,0),c(.8,.8,0),c(.65,.55,0),c(.5,.4,0)])})():(function(){let c=[it];[1.5,1.25,1].forEach(d=>{d<c[c.length-1]-.01&&d>=gt-.01&&c.push(d)});let M=c.map(d=>({pr:d,schein:1,menge:1})),E=c[c.length-1];return M.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),M})(),zt=1,Wt=n.has("fest")?Math.max(0,Math.min(ht.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(f)?ht.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(f)?ht.findIndex(c=>!c.ms):0,xn=u||v&&!ht[Wt].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!ht[Wt].ms),de.setPixelRatio(ht[Wt].pr),de.setClearColor(0,1);let Ht=new il,At=new Er(45,1,.05,300),at={uFront:{value:Pe},uZeit:{value:0},uMaus:{value:new ut(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:I},tC:{value:he},tB:{value:H},uWelle0:{value:new Nn(0,0,0,-99)},uWelle1:{value:new Nn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Nn(0,22,0,0)},uStrahlL:{value:new Nn(0,0,0,0)},uRingL:{value:new Nn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},bn=(c,M)=>{let E={};return c.forEach(d=>{E[d]=at[d]}),Object.assign(E,M||{})},Rt={blending:Os,depthWrite:!1,depthTest:!1,transparent:!0},kn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Ln=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,Ei=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,Di=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,fi=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${vt}.0; const float NB = ${Re}.0; const float DS = ${Gt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Un[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Un[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${ds?ds.leit:99}.0))) * uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(cn-1.2).toFixed(2)}, ${(cn-.2).toFixed(2)}, s); }`;(function(){let c=Re*vt*2,M=new Float32Array(c),E=new Float32Array(c),d=new Float32Array(c),P=[];for(let Ct=0,De=0;Ct<Re;Ct++)for(let Oe=0;Oe<vt;Oe++)for(let _t=0;_t<2;_t++,De++)M[De]=Oe*Gt,E[De]=_t?1:-1,d[De]=Ct;for(let Ct=0;Ct<Re;Ct++)for(let De=0;De<vt-1;De++){let Oe=(Ct*vt+De)*2;P.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2)}let X=new Qn;X.setAttribute("position",new Jt(new Float32Array(c*3),3)),X.setAttribute("aS",new Jt(M,1)),X.setAttribute("aU",new Jt(E,1)),X.setAttribute("aI",new Jt(d,1)),X.setIndex(P);let Z=new Mn(X,new en(Object.assign({side:_i,uniforms:bn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:kn+Ln+fi+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:kn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},Rt)));Z.frustumCulled=!1,Z.renderOrder=3,Ht.add(Z),at.bandHell=Z.material.uniforms.uHell;let J=u?900:2600,K=J*2,ge=new Float32Array(K),fe=new Float32Array(K),me=new Float32Array(K),Ie=new Float32Array(K),Be=new Float32Array(K),Je=new Float32Array(K);for(let Ct=0;Ct<J;Ct++){let De=Math.floor(G()*Re),Oe=G()*qe,_t=(G()*2-1)*.95,lt=1.6+G()*3.4,Me=G()*100;for(let tn=0;tn<2;tn++){let Et=Ct*2+tn;ge[Et]=De,fe[Et]=Oe,me[Et]=_t,Ie[Et]=lt,Be[Et]=Me,Je[Et]=tn}}let $e=new Qn;$e.setAttribute("position",new Jt(new Float32Array(K*3),3)),[["aI",ge],["aS0",fe],["aU",me],["aV",Ie],["aK",Be],["aEnde",Je]].forEach(Ct=>$e.setAttribute(Ct[0],new Jt(Ct[1],1)));let pe=Ct=>new en(Object.assign({uniforms:bn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:kn+Ln+fi+Ei+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${qe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ct?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ct?Di+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},Rt)),rt=new Na($e,pe(!1)),on=new Mo($e,pe(!0));rt.frustumCulled=on.frustumCulled=!1,rt.renderOrder=on.renderOrder=4,Ht.add(rt,on),at.flussGroesse=on.material.uniforms.uGroesse})();let ji=(function(){let c=u?240:420,M=c*2,E=new Float32Array(M),d=new Float32Array(M),P=[],X=Ve-.3,Z=Ye+.02;for(let fe=0;fe<c;fe++)for(let me=0;me<2;me++)E[fe*2+me]=X+(Z-X)*fe/(c-1),d[fe*2+me]=me?1:-1;for(let fe=0;fe<c-1;fe++){let me=fe*2;P.push(me,me+1,me+2,me+1,me+3,me+2)}let J=new Qn;J.setAttribute("position",new Jt(new Float32Array(M*3),3)),J.setAttribute("aS",new Jt(E,1)),J.setAttribute("aSeite",new Jt(d,1)),J.setIndex(P);let K=[];for(let fe=0;fe<Tt;fe++)K.push(new Nn(99,0,99,0));let ge=new Mn(J,new en(Object.assign({side:_i,uniforms:bn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:K}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:kn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${Tt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${Tt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Rt)));return ge.frustumCulled=!1,ge.renderOrder=6,ge.visible=!1,Ht.add(ge),ge})(),Gn=.46,dr=w(1,0,0),Hi=w(0,Math.sin(Gn),-Math.cos(Gn)),Ci=w(0,Math.cos(Gn),Math.sin(Gn)),Rn=u?.7:1.02,As=.085,ui=new Mn(new gi(2*Rn+1.8,2*Rn+1.8),new en(Object.assign({side:_i,uniforms:{uZeit:at.uZeit,uR:{value:Rn},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Rn+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:kn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Rt)));ui.rotation.x=-Math.PI/2+Gn,ui.renderOrder=5,ui.frustumCulled=!1,ui.visible=!1,Ht.add(ui);let Nr=new Mn(new gi(1,1),new en(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Rt)));Nr.renderOrder=11,Nr.frustumCulled=!1,Nr.visible=!1,Ht.add(Nr);let kr=new Mn(new gi(16,16),new en(Object.assign({side:_i,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Rt)));kr.rotation.x=-Math.PI/2+Gn,kr.renderOrder=8,kr.frustumCulled=!1,kr.visible=!1,Ht.add(kr);let ms=Ke.linie.map((c,M)=>({text:c,j:M,seite:M%2?-1:1,p:[w(),w(),w(),w()],z:new Nn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Tl=(function(){let c=u?56:90,M=Tt*c*2,E=new Float32Array(M),d=new Float32Array(M),P=new Float32Array(M),X=[];for(let ge=0,fe=0;ge<Tt;ge++)for(let me=0;me<c;me++)for(let Ie=0;Ie<2;Ie++,fe++)E[fe]=ge,d[fe]=me/(c-1),P[fe]=Ie?1:-1;for(let ge=0;ge<Tt;ge++)for(let fe=0;fe<c-1;fe++){let me=(ge*c+fe)*2;X.push(me,me+1,me+2,me+1,me+3,me+2)}let Z=new Qn;Z.setAttribute("position",new Jt(new Float32Array(M*3),3)),Z.setAttribute("aJ",new Jt(E,1)),Z.setAttribute("aT",new Jt(d,1)),Z.setAttribute("aSeite",new Jt(P,1)),Z.setIndex(X);let J=ge=>ms.map(fe=>fe.p[ge]),K=new Mn(Z,new en(Object.assign({side:_i,uniforms:bn(["uFront","uZeit"],{uP0:{value:J(0)},uP1:{value:J(1)},uP2:{value:J(2)},uP3:{value:J(3)},uZ:{value:ms.map(ge=>ge.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${Tt}]; uniform vec3 uP1[${Tt}]; uniform vec3 uP2[${Tt}]; uniform vec3 uP3[${Tt}]; uniform vec4 uZ[${Tt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:kn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Rt)));return K.frustumCulled=!1,K.renderOrder=6,K.visible=!1,Ht.add(K),K})();function Ac(c,M,E){let d=1-M,[P,X,Z,J]=c.p;return E.set(d*d*d*P.x+3*d*d*M*X.x+3*d*M*M*Z.x+M*M*M*J.x,d*d*d*P.y+3*d*d*M*X.y+3*d*M*M*Z.y+M*M*M*J.y,d*d*d*P.z+3*d*d*M*X.z+3*d*M*M*Z.z+M*M*M*J.z)}function td(c){ms.forEach(function(M,E){let d=St(E),P=(c?.98:1.5)+(c?.1:.2)*(E*7%3)/2,X=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(c?.45:1),Z=(c?1.75:2.05)+.14*(E*5%3),[J,K,ge,fe]=M.p;if(fe.set(0,-(d-Pn),0),J.set(M.seite*P,fe.y+Z,X),K.set(J.x*.42,J.y-.22,J.z*.42),ge.copy(fe),ge.y+=.95,a){let me=new ce,Ie=0,Be=1;for(let pe=0;pe<22;pe++){let rt=(Ie+Be)/2;Ac(M,rt,me),Math.hypot(me.x,me.z)>.09?Ie=rt:Be=rt}Ac(M,Be,me),M.pT=(M.pT||new ce).copy(me);let Je=0,$e=1;for(let pe=0;pe<22;pe++){let rt=(Je+$e)/2;rt*rt*(3-2*rt)*.55+rt*.45<Be?Je=rt:$e=rt}M.vor=(1-$e)*xt}})}let pa=sd();pa.visible=!1;let Or=u?8:16,gs=14,Do=(function(){let c=Or*(gs+1)*2,M=new Float32Array(c*3),E=new Float32Array(c*3),d=new Float32Array(c),P=new Float32Array(c),X=new Float32Array(c),Z=new Float32Array(c),J=[];for(let me=0;me<Or;me++)for(let Ie=0;Ie<=gs;Ie++)for(let Be=0;Be<2;Be++){let Je=(me*(gs+1)+Ie)*2+Be;d[Je]=Be?1:-1,P[Je]=Ie/gs}for(let me=0;me<Or;me++)for(let Ie=0;Ie<gs;Ie++){let Be=(me*(gs+1)+Ie)*2;J.push(Be,Be+1,Be+2,Be+1,Be+3,Be+2)}let K=new Qn;K.setAttribute("position",new Jt(M,3).setUsage(jr)),K.setAttribute("aTan",new Jt(E,3).setUsage(jr)),K.setAttribute("aSeite",new Jt(d,1)),K.setAttribute("aK",new Jt(P,1)),K.setAttribute("aA",new Jt(X,1).setUsage(jr)),K.setAttribute("aB",new Jt(Z,1).setUsage(jr)),K.setIndex(J);let ge=new Mn(K,new en(Object.assign({side:_i,uniforms:bn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Rt)));ge.frustumCulled=!1,ge.renderOrder=7,ge.visible=!1,Ht.add(ge);let fe=[];for(let me=Or-1;me>=0;me--)fe.push(me);return{m:ge,g:K,pos:M,tan:E,aa:X,bb:Z,frei:fe}})();function Jv(){return Do.frei.length?Do.frei.pop():-1}function r1(c){c.schweif>=0&&(Do.frei.push(c.schweif),c.schweif=-1)}let Ju=[-1,-.9,1.5,1.6],er=u?88:156,Ut=[],vs=new Qn,s1=new Float32Array(er*6),nd=new Float32Array(er*2),Qu=new Float32Array(er*2),a1=new Float32Array(er*2),id=new Float32Array(er*2);(function(){let c=Ke.ideen,M=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],d=0,P=0;for(let Z=0;Z<er;Z++){let J=(Z+G()*.8)/er,K=!1,ge=J<.55?.26+.58*J/.55:.84+.145*(J-.55)/.45,fe,me,Ie;if(K)fe=M[Z][0],me=M[Z][1],Ie=M[Z][2];else{let tn=G()*A,Et=(.55+.45*G())*(.85+.75*ge);fe=Math.cos(tn)*Et*(u?1:1.3),me=Math.sin(tn)*Et*(u?1.5:1),me<.12&&(me=.12+(.12-me)*.7),Ie=U()*1}let Be=ge-.25*G()*G(),Je=G()*A,$e=Math.acos(G()*2-1),pe=(u?1.3:1.75)+Math.pow(G(),.8)*(u?1.25:2.15),rt=w(Math.sin($e)*Math.cos(Je)*pe*(u?.85:1.25),Math.cos($e)*pe,Math.sin($e)*Math.sin(Je)*pe);rt.y<0?rt.y*=.4:u&&(rt.y*=1.4);let on="",Ct=ge>.84?.1+.04*G():.14+.04*G(),De=G()*100,Oe=G(),_t=Math.pow(G(),2.6),lt=.62+.45*Oe+1*_t,Me=.42+1.9*_t;Ut.push({g:ge,auf:Math.max(0,ge-Be),reise:Ct,ab:w(fe,me,Ie),heim:w(),weit:rt,k:De,gr:lt,hell:Me,text:on,versteckt:!K,sicht:0,ort:w(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),a1[Z*2+1]=1}Ut.forEach(function(Z){let J=Z.k*.6180339%1;Z.geb=x(Math.min(.74*J,.06+1.5*(Z.g-Z.reise)-.1),0,.74)}),vs.setAttribute("position",new Jt(s1,3).setUsage(jr)),vs.setAttribute("aA",new Jt(nd,1).setUsage(jr)),vs.setAttribute("aG",new Jt(Qu,1)),vs.setAttribute("aEnde",new Jt(a1,1)),vs.setAttribute("aS",new Jt(id,1).setUsage(jr));for(let Z=0;Z<er;Z++)Qu[Z*2]=Qu[Z*2+1]=Ut[Z].gr;let X=new Float32Array(er*2);for(let Z=0;Z<er;Z++)X[Z*2]=X[Z*2+1]=Ut[Z].k;vs.setAttribute("aK",new Jt(X,1))})();let rd=(function(){let c=d=>new en(Object.assign({uniforms:bn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:kn+Ln+Ei+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${d?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${d?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:d?Di+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Rt)),M=new Mo(vs,c(!0)),E=new Na(vs,c(!1));return M.frustumCulled=E.frustumCulled=!1,M.renderOrder=E.renderOrder=7,Ht.add(M,E),at.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:E}})(),Al=(function(){let c=u?3200:8200,M=new Float32Array(c*3),E=new Float32Array(c),d=new Float32Array(c),P=new Float32Array(c);for(let fe=0;fe<c;fe++){let me=Pe-12+G()*(qe-Pe+26),Ie=me<3,Be=(Ie?5.2:5)+Math.pow(G(),.65)*17,Je=G()*A;Ie&&Math.sin(Je)*Be>1.2&&(Je=-Je),M.set([Math.cos(Je)*Be+Mt*p(1,9,me),-me,Math.sin(Je)*Be],fe*3),E[fe]=G()*100,d[fe]=(.2+G()*.42)*(1+1.6*p(0,qe,me)),P[fe]=me<0?0:p(0,20,me)*(G()<.55?1:0)}let X=new Qn;X.setAttribute("position",new Jt(M,3)),X.setAttribute("aK",new Jt(E,1)),X.setAttribute("aH",new Jt(d,1)),X.setAttribute("aF",new Jt(P,1));let Z={value:1},J=()=>{let fe=new Mo(X,new en(Object.assign({uniforms:bn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Z,uDa:{value:1}}),vertexShader:kn+Ln+Ei+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Di+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},Rt)));return fe.frustumCulled=!1,fe.renderOrder=1,Ht.add(fe),fe},K=J(),ge=J();return ge.visible=!1,at.leereGroesse=Z,{a:K,b:ge}})(),Rc=(function(){let c=u?1300:3400,M=u?8:20,E=u?260:620,d=c+M+E,P=new Float32Array(d*3),X=new Float32Array(d),Z=new Float32Array(d),J=new Float32Array(d);for(let Be=0;Be<c;Be++){let Je=G()<.2,$e=Je?Pe-5+G()*(Ve+5-Pe+5):Pe-3+G()*(Ye+.5-Pe+3),pe=Je?3.8+G()*5.4:.3+3.3*G(),rt=G()*A,on=Math.cos(rt)*pe,Ct=Math.sin(rt)*pe;Ct>.8&&Math.abs(on)<2.4&&(Ct=-Ct),P.set([on,-$e,Ct],Be*3),X[Be]=G()*100,Z[Be]=.35+.9*Math.pow(G(),2.2)}{let Be=($e,pe)=>{let rt=Math.sin($e*12.9898+pe*78.233)*43758.5453;return rt-Math.floor(rt)},Je=(te+be)/2;for(let $e=0;$e<M;$e++){let pe=c+$e,rt=Be($e,1)*2-1,on=Be($e,2)*A,Ct=Math.sqrt(1-rt*rt),De=4.3+1.2*Be($e,3),Oe=Ct*Math.cos(on),_t=Ct*Math.sin(on)*.8,lt=rt;lt>.55&&(lt=-lt),P.set([Oe*De,-Je+_t*De,lt*De],pe*3),X[pe]=Be($e,4)*100,Z[pe]=4+3*Be($e,5)}for(let $e=0;$e<E;$e++){let pe=c+M+$e,rt=Be($e,6)*A,on=(Be($e,7)<.7?.17:.5)*Math.sqrt(Be($e,8)),Ct=Ve+.2+Be($e,9)*(Ye+.1-Ve-.2);P.set([Math.cos(rt)*on,-Ct,Math.sin(rt)*on],pe*3),X[pe]=Be($e,10)*100,Z[pe]=1,J[pe]=1}}let K=new Qn;K.setAttribute("position",new Jt(P,3)),K.setAttribute("aK",new Jt(X,1)),K.setAttribute("aH",new Jt(Z,1)),K.setAttribute("aT",new Jt(J,1));let ge={value:1},fe=()=>{let Be=new Mo(K,new en(Object.assign({uniforms:bn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ge,uHell:{value:1}}),vertexShader:kn+Ln+Ei+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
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
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:Di+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Rt)));return Be.frustumCulled=!1,Be.renderOrder=2,Ht.add(Be),Be},me=fe(),Ie=fe();return Ie.visible=!1,at.staubGroesse=ge,{a:me,b:Ie}})(),xs=new Mn(new bo(150,40,20),new en({side:Bi,depthWrite:!1,depthTest:!1,blending:Os,transparent:!0,uniforms:bn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:kn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(xs.renderOrder=0,xs.frustumCulled=!1,Ht.add(xs),v&&_.indexOf("nebelbild")<0)try{let c=new uc(u?256:512,{type:ur,generateMipmaps:!1,minFilter:cr,magFilter:cr}),M=new il,E=xs.material;M.add(xs),new cc(1,400,c).update(de,M),Ht.add(xs),xs.material=new en({side:Bi,depthWrite:!1,depthTest:!1,blending:Os,transparent:!0,uniforms:{tN:{value:c.texture},uNebel:at.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{xs.parent!==Ht&&Ht.add(xs)}function sd(){let c=new Mn(new gi(1,1),new en(Object.assign({uniforms:{uZeit:at.uZeit,uSp:at.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new ut(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:kn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Rt)));return c.frustumCulled=!1,c.renderOrder=9,Ht.add(c),c}function ad(c,M,E,d,P){let X=c.material.uniforms,Z=2*(d*3.2+36);X.uKern.value=E,X.uHof.value=d,X.uPx.value=Z,c.position.copy(M),c.scale.setScalar(Z*P)}let Rl=sd(),ju=sd(),o1=w(Mt,-qe,0),Xa=1,Cl=new Jr;Cl.position.set(z.z,-z.x,0);let Pl=L(ve).map(c=>new ut(c[1]-z.z,-(c[0]-z.x))),l1=(function(){let c=new rl(Pl),M=new fc(c,{depth:2*Xa-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Xa+.07),M.computeVertexNormals(),M})(),c1=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,od=new Oi(4,4,{type:ur,depthBuffer:!1}),Fo=new en({transparent:!0,depthWrite:!1,depthTest:!1,side:cs,uniforms:{tHinter:{value:od.texture},uAufl:{value:new ut(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ce},uZeit:at.uZeit,uSp:at.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:kn+c1+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),u1=new en(Object.assign({side:Bi,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:c1+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Rt)),Cc=new Mn(l1,Fo),ld=new Mn(l1,u1);Cc.renderOrder=12,ld.renderOrder=8;let Pc=(function(){let c=[],M=[],E=[];for(let J=0;J<3;J++){let K=Pl[J],ge=Pl[(J+1)%3];E.push([K.x,K.y,Xa,ge.x,ge.y,Xa])}for(let J=0;J<3;J++){let K=Pl[J];E.push([K.x,K.y,Xa,K.x,K.y,-Xa])}for(let J=0;J<3;J++){let K=Pl[J],ge=Pl[(J+1)%3];E.push([K.x,K.y,-Xa,ge.x,ge.y,-Xa])}let d=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((J,K)=>{let ge=K<3?d[K]:K<6?.54:[.7,.8,.9][K-6],fe=K<3?P[K]:K<6?.7:[.8,.9,1][K-6];c.push(...J),M.push(ge,fe)});let X=new Qn;X.setAttribute("position",new wi(c,3)),X.setAttribute("aL",new wi(M,1));let Z=new Na(X,new en(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Rt)));return Z.renderOrder=13,Z})();Cl.add(ld,Cc,Pc),Ht.add(Cl);let Ll=new Qn,cd=new Float32Array((Re+1)*2*3),ud=new Float32Array((Re+1)*2*3),hd=new Float32Array((Re+1)*2),e0=new An;{let c=[];for(let M=0;M<Re;M++){let E=M*2;c.push(E,E+1,E+2,E+1,E+3,E+2)}Ll.setIndex(c);for(let M=0;M<=Re;M++)ie((M-.5)/(Re-1),e0).lerp(Y,.35),ud.set([1,.97,.92],M*6),ud.set([e0.r,e0.g,e0.b],M*6+3),hd[M*2]=0,hd[M*2+1]=1}Ll.setAttribute("position",new Jt(cd,3).setUsage(jr)),Ll.setAttribute("color",new Jt(ud,3)),Ll.setAttribute("aD",new Jt(hd,1));let Lc=new Mn(Ll,new en(Object.assign({side:_i,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:at.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Rt)));Lc.frustumCulled=!1,Lc.renderOrder=10,Ht.add(Lc);function h1(c){for(let E=0;E<=Re;E++){let d=c[Math.min(E,Re-1)],P=c[Math.max(E-1,0)],X=(E/Re-.5)*2*.07;cd.set([d.ein[1]+X,-d.ein[0],0],E*6);let Z=(d.aus[1]+P.aus[1])/2,J=-(d.aus[0]+P.aus[0])/2,K=E===0?d.aus[1]-(c[1].aus[1]-d.aus[1])*.5:E===Re?P.aus[1]+(P.aus[1]-c[Re-2].aus[1])*.5:Z,ge=E===0?-d.aus[0]+(c[1].aus[0]-d.aus[0])*.5:E===Re?-P.aus[0]-(P.aus[0]-c[Re-2].aus[0])*.5:J;cd.set([K,ge,0],E*6+3)}Ll.attributes.position.needsUpdate=!0}h1(ti),Fo.uniforms.uEin.value.set(ti[0].ein[1],-ti[0].ein[0],0);let Za=w((ti[0].aus[1]+ti[Re-1].aus[1])/2,-(ti[0].aus[0]+ti[Re-1].aus[0])/2,0),ma=new Mn(new gi(15,15),new en(Object.assign({uniforms:{uZeit:at.uZeit,uSp:at.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:kn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Rt)));ma.position.copy(Za),ma.frustumCulled=!1,ma.renderOrder=14,Ht.add(ma);let Xs=new Mn(new gi(56,56),new en(Object.assign({side:_i,uniforms:{uSp:at.uSp,uZeit:at.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:kn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Rt)));Xs.position.copy(Za),Xs.frustumCulled=!1,Xs.renderOrder=14,Ht.add(Xs);let f1=[Cc,ma,Xs];function Qv(c){let M=[];for(let E=0;E<Re;E++)M.push(Ee(c,ee(li(E)))||ti[E]);Io(M,wn),he.needsUpdate=!0,H.needsUpdate=!0,h1(M)}let jv=new ol,t0=null;function ex(){return t0||(t0=new Promise(function(c){try{let M=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(M),d=E?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&d<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(P){let X=document.createElement("canvas");X.width=1,X.height=2;let Z=X.getContext("2d");Z.drawImage(P,0,0);let J=Z.getImageData(0,0,1,1).data;c(J[2]>200&&J[0]<50)},function(){c(!1)})}catch{c(!1)}}),t0)}function n0(c,M){let E=new $i;E.colorSpace=xi,E.anisotropy=4;let d=function(){let Z=function(){try{de.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(Z,{timeout:1500}):setTimeout(Z,60)},P=function(){jv.load(c,function(Z){E.image=Z.image,E.flipY=!0,E.needsUpdate=!0,d()})},X=function(){ex().then(function(Z){if(!Z){P();return}fetch(c).then(function(J){if(!J.ok)throw new Error(J.status);return J.blob()}).then(function(J){return createImageBitmap(J,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(J){E.image=J,E.flipY=!1,E.needsUpdate=!0,d()}).catch(P)})};return M>0?setTimeout(X,M):X(),E}let Il=new yo(new Uint8Array([6,7,10,255]),1,1);Il.needsUpdate=!0,Un.forEach(function(c){let M=new Jr;M.position.set(Mt,-c.s,0),Ht.add(M);let E=new Mn(new gi(c.b,c.h),new en({transparent:!0,depthWrite:!1,depthTest:!1,blending:Eo,blendSrc:To,blendDst:ia,uniforms:{uBild:{value:Il},uBild2:{value:Il},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:at.uZeit,uSp:at.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:kn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let d=new Mn(new gi(c.b+5,c.h+5),new en(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new ut(c.b/(c.b+5),c.h/(c.h+5))},uZeit:at.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Rt)));d.position.z=-.08,d.renderOrder=2,d.frustumCulled=!1,M.add(d,E);let P=new Mn(Xs.geometry,Xs.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,M.add(P),c.ring=P,c.moment=-99,c.gruppe=M,c.flaeche=E.material.uniforms,c.schein=d.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let fd=["hero",1,2,4,5].map(c=>"bilder/ref-eh-"+c+".webp"),Ka=[],i0=0,r0=0,tx=Ce?Il:n0(fd[0]);Un[0].flaeche.uBild.value=tx;let nx=Ce?Il:n0("bilder/ref-golf-film.webp");Un[1].flaeche.uBild.value=nx;let Cr=null,Ic=null;function ix(){Cr||(Cr=document.createElement("video"),Cr.muted=!0,Cr.loop=!0,Cr.playsInline=!0,Cr.setAttribute("playsinline",""),Cr.preload="auto",Cr.src="bilder/ref-golf-film.mp4",Cr.addEventListener("playing",function(){Ic||(Ic=new bu(Cr),Ic.colorSpace=xi,Un[1].flaeche.uBild2.value=Ic)}))}let Pr,tr,zo;if(v){de.toneMapping=Hs;let c=new oa,M="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(pe,rt)=>new en({uniforms:pe,vertexShader:M,fragmentShader:rt,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=pe=>new Oi(4,4,{type:ur,depthBuffer:pe,minFilter:cr,magFilter:cr,generateMipmaps:!1}),P=d(!0);P.samples=ht[Wt].ms||0;let X=7,Z=[.33,.8,.56,.32,.35,.11,.21],J=1.04,K=[],ge=[],fe=ht[Wt].ms?0:1;for(let pe=0;pe<X;pe++)K.push(d(!1)),pe<X-1&&ge.push(d(!1));let me=E({tBild:{value:P.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new ut}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 heil(vec3 c) { return vec3(c.r >= 0.0 && c.r < 6.0e4 ? c.r : 0.0, c.g >= 0.0 && c.g < 6.0e4 ? c.g : 0.0, c.b >= 0.0 && c.b < 6.0e4 ? c.b : 0.0); }
      vec3 hell(vec2 o) { vec3 c = heil(texture2D(tBild, vUv + o).rgb); return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),Ie=E({tBild:{value:null},uT:{value:new ut}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),Be=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new ut},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Je=E({tBild:{value:P.texture},tSchein:{value:ge[fe].texture},uTS:{value:new ut(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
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
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);tr={strength:.5},zo={uniforms:Je.uniforms};let $e=1;Pr={setPixelRatio(pe){$e=pe},glaettung(pe){P.samples!==pe&&(P.samples=pe,P.dispose()),fe=pe?0:1},setSize(pe,rt){let on=Math.max(2,Math.round(pe*$e)),Ct=Math.max(2,Math.round(rt*$e));P.setSize(on,Ct),me.uniforms.uT.value.set(1/on,1/Ct),Pr.w=on,Pr.h=Ct;for(let De=0;De<X;De++){let Oe=Math.max(2,Math.round(on*zt/(2<<De))),_t=Math.max(2,Math.round(Ct*zt/(2<<De)));K[De].setSize(Oe,_t),ge[De]&&ge[De].setSize(Oe,_t)}},render(){if(de.setRenderTarget(P),de.render(Ht,At),_.indexOf("schein")<0){c.material=me,me.uniforms.uT.value.set(fe/Pr.w,fe/Pr.h),de.setRenderTarget(K[fe]),c.render(de),c.material=Ie;for(let pe=fe+1;pe<X;pe++)Ie.uniforms.tBild.value=K[pe-1].texture,Ie.uniforms.uT.value.set(1/K[pe-1].width,1/K[pe-1].height),de.setRenderTarget(K[pe]),c.render(de);c.material=Be;for(let pe=X-2;pe>=fe;pe--){let rt=pe===X-2?K[X-1]:ge[pe+1],on=Be.uniforms;on.tKlein.value=rt.texture,on.tEbene.value=K[pe].texture,on.uT.value.set(.5/rt.width,.5/rt.height),on.uGew.value=fe&&pe===1?J:Z[pe],on.uGewKlein.value=pe===X-2?Z[X-1]:1,de.setRenderTarget(ge[pe]),c.render(de)}Je.uniforms.uStaerke.value=tr.strength,Je.uniforms.tSchein.value=ge[fe].texture,Je.uniforms.uTS.value.set(1/ge[fe].width,1/ge[fe].height)}else Je.uniforms.uStaerke.value=0;c.material=Je,de.setRenderTarget(null),c.render(de)}}}else{let c=new Oi(4,4,{type:ur,samples:u?0:4});Pr=new Of(de,c),Pr.addPass(new Hf(Ht,At)),tr=new Sc(new ut(256,256),.5,.6,.78),Pr.addPass(tr),(function(){let M=[1.36,2.45,3.53,4.6,5.7];tr.separableBlurMaterials.forEach(E=>E.dispose()),tr.separableBlurMaterials=M.map(function(E){let d=Math.ceil(E*3)+1,P=tr.getSeperableBlurMaterial(d),X=[];for(let Z=0;Z<d;Z++)X.push(Math.exp(-.5*Z*Z/(E*E)));return P.uniforms.gaussianCoefficients.value=X,P}),tr.threshold=.6,tr.highPassUniforms.smoothWidth.value=.38})(),(function(){let M=tr.compositeMaterial;tr.radius=0,M.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],M.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new ut(1,1))};let E=(X,Z)=>`bik(blurTexture${X}, vUv, uTexel[${Z}])`,d=X=>`texture2D(blurTexture${X}, vUv)`;M.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${d(1)} + bloomFactors[1] * ${u?d(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,M.needsUpdate=!0;let P=tr.setSize.bind(tr);tr.setSize=function(X,Z){P(Math.max(8,Math.round(X*zt)),Math.max(8,Math.round(Z*zt))),tr.renderTargetsVertical.forEach((J,K)=>{M.uniforms.uTexel.value[K].set(1/J.width,1/J.height)})}})(),de.toneMapping=mc,de.toneMappingExposure=1,Pr.addPass(new Vf),zo=new bc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),Pr.addPass(zo),_.indexOf("schein")>=0&&(tr.enabled=!1),_.indexOf("korn")>=0&&(zo.enabled=!1)}function rx(c){let M=c==="p",E=M?4:8,d=null,P,X,Z,J,K,ge,fe,me,Ie,Be,Je,$e=[],pe=!1,rt=!1,on=!1,Ct=0,De=0;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Oe=M?.8:.5,_t=()=>pe||on?0:Oe*(1-.8*Ct)*(1-.85*De),lt=we=>440*Math.pow(2,(we-69)/12),Me=0,tn=0,Et=0,Cn=0,Ze=0,mn=0,hn=0,$n=0,gn=0;function fn(we,xe){let _e=Math.floor(d.sampleRate*we),ct=d.createBuffer(2,_e,d.sampleRate);for(let Xt=0;Xt<2;Xt++){let Vt=ct.getChannelData(Xt);for(let sn=0;sn<_e;sn++)Vt[sn]=(Math.random()*2-1)*(xe?Math.pow(1-sn/_e,xe):1)}return ct}let ci={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Mi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Dr=["F","C","Dm","Bb"],Fr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},hi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Gr=60/76/4,rr=0,ln=0,Wr="Dm",ss=!0,ba=0,Ls=0,Is=0,Ti=[],Sa=[38,45,50,52,57,62,64,69],Kt=[38,45,50,54,57,62,64,69],Pi=[38,45,50,54,57,62,66,69],bt=[33,45,52,57,61,64,69,73],vi=[Pi,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],bt],qt=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ae=0,ft=0,di=0,ni=2.5,k=-1,Ne=0,tt=0,Fn=0,dn=0,ki=0,$t=0,En=M?ci.Dm.pad:Sa;function bi(){let we=window.AudioContext||window.webkitAudioContext;if(!we)return!1;d=(function(){try{return new we(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new we}})(),P=d.createGain(),P.gain.value=0;let xe=d.createDynamicsCompressor();xe.threshold.value=-16,xe.ratio.value=4,xe.attack.value=.01,xe.release.value=.3,Z=d.createAnalyser(),Z.fftSize=1024,P.connect(xe),xe.connect(Z),Z.connect(d.destination),X=d.createConvolver(),X.buffer=fn(4.2,2.4);let _e=d.createGain();_e.gain.value=.55,X.connect(_e),_e.connect(P),K=d.createBiquadFilter(),K.type="lowpass",K.frequency.value=220,K.Q.value=.4,K.connect(P),K.connect(X),J=d.createGain(),J.gain.value=1,J.connect(K),ge=d.createOscillator(),ge.frequency.value=5,fe=d.createGain(),fe.gain.value=0,ge.connect(fe),fe.connect(J.gain),ge.start();for(let Vt=0;Vt<E;Vt++){let sn=d.createGain();sn.gain.value=0,sn.connect(J);let Sn=[-6,7].map(function(Bn){let Ui=d.createOscillator();return Ui.type="sawtooth",Ui.frequency.value=lt(En[Vt]),Ui.detune.value=Bn+(Vt-E/2)*1.3,Ui.connect(sn),Ui.start(),Ui}),jt=d.createOscillator(),ue=d.createGain();jt.frequency.value=.05+Vt*.021,ue.gain.value=.008,jt.connect(ue),ue.connect(sn.gain),jt.start(),$e.push({g:sn,os:Sn})}Je=fn(2,0);let ct=d.createBufferSource();ct.buffer=Je,ct.loop=!0,Ie=d.createBiquadFilter(),Ie.type="bandpass",Ie.frequency.value=500,Ie.Q.value=.7,me=d.createGain(),me.gain.value=0,ct.connect(Ie),Ie.connect(me),me.connect(P),me.connect(X);let Xt=d.createBiquadFilter();return Xt.type="highpass",Xt.frequency.value=4200,Be=d.createGain(),Be.gain.value=0,ct.connect(Xt),Xt.connect(Be),Be.connect(P),Be.connect(X),ct.start(),!0}function vn(we,xe,_e){En=we,$e.forEach((ct,Xt)=>ct.os.forEach(Vt=>Vt.frequency.setTargetAtTime(lt(we[Xt]),_e,xe)))}function Se(we,xe,_e){$e.forEach((ct,Xt)=>ct.g.gain.setTargetAtTime(we[Xt]||0,_e,xe))}function Le(we,xe,_e,ct,Xt,Vt,sn){if(!rt||pe||!(xe>0))return;let Sn=Math.max(d.currentTime,_e||0),jt=lt(we),ue=ct||1.6,Bn=Xt||.006,Ui=d.createGain();Ui.gain.setValueAtTime(1e-4,Sn),Ui.gain.exponentialRampToValueAtTime(xe,Sn+Bn),Ui.gain.exponentialRampToValueAtTime(1e-4,Sn+Bn+ue);let as=d.createBiquadFilter();as.type="lowpass",as.frequency.value=Math.min(9e3,jt*(Vt||4)),as.Q.value=.3,as.connect(Ui);let ro=d.createOscillator();ro.type=sn||"triangle",ro.frequency.value=jt,ro.connect(as);let ea=d.createOscillator(),zr=d.createGain();ea.type="sine",ea.frequency.value=jt*2,zr.gain.value=.16,ea.connect(zr),zr.connect(as);let jn=Ui;if(d.createStereoPanner){let re=d.createStereoPanner();re.pan.value=Math.random()-.5,Ui.connect(re),jn=re}let Go=d.createGain();Go.gain.value=.55,jn.connect(Go),Go.connect(P),jn.connect(X),ro.start(Sn),ea.start(Sn),ro.stop(Sn+Bn+ue+.1),ea.stop(Sn+Bn+ue+.1)}function dt(we,xe,_e,ct){if(!rt||pe||!(xe>0))return;let Xt=Math.max(d.currentTime,_e||0),Vt=d.createOscillator(),sn=d.createGain();Vt.type="sine",Vt.frequency.value=lt(we),sn.gain.setValueAtTime(1e-4,Xt),sn.gain.exponentialRampToValueAtTime(xe,Xt+.012),sn.gain.exponentialRampToValueAtTime(1e-4,Xt+ct),Vt.connect(sn),sn.connect(P),Vt.start(Xt),Vt.stop(Xt+ct+.1)}function yn(we,xe,_e,ct,Xt,Vt,sn){if(!rt||pe||!(we>0))return;let Sn=Math.max(d.currentTime,xe||0),jt=sn||.01,ue=d.createBufferSource(),Bn=d.createBiquadFilter(),Ui=d.createGain();ue.buffer=Je,ue.loop=!0,Bn.type=ct,Bn.frequency.value=Xt,Bn.Q.value=Vt||.7,Ui.gain.setValueAtTime(1e-4,Sn),Ui.gain.exponentialRampToValueAtTime(we,Sn+jt),Ui.gain.exponentialRampToValueAtTime(1e-4,Sn+jt+_e),ue.connect(Bn),Bn.connect(Ui),Ui.connect(P),Ui.connect(X),ue.start(Sn),ue.stop(Sn+jt+_e+.1)}function ii(){if(pe||!d&&!bi())return!1;if(d.state==="suspended"&&d.resume(),!rt){rt=!0,P.gain.setTargetAtTime(_t(),d.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function rn(){return Me<=1?"Dm":Me===2?"As":Me===3?Mi[Et]:Me===4?"Cs":Dr[Math.floor(Math.max(0,Is-1)/2)%4]}function wa(we){let xe=ln%16;xe===0&&Me===5&&Is++;let _e=rn();(_e!==Wr||ss)&&(Wr=_e,ss=!1,vn(ci[Wr].pad,.012,we));let ct=ci[Wr],Xt=1-mn;if(Ti.length){let Vt=Ti.shift();Le(Vt[0],Vt[1],we,Vt[2]),Vt[3]&&Le(Vt[3],Vt[1]*.5,we+Gr,Vt[2])}else if(ba>0&&Me<=2){ba--;let Vt=x(Math.floor(tn*hi.length)+[0,1,0,2][Ls++%4]-1,0,hi.length-1);Le(hi[Vt],.05+.04*tn,we,1.1)}if(Me===0)xe%8===0&&Math.random()<.5&&Le(ct.toene[Math.floor(Math.random()*4)],.04,we,2.6);else if(Me===1)xe%8===0&&!ba&&Math.random()<.5&&Le(ct.toene[Math.floor(Math.random()*3)]-12,.04,we,2.4);else if(Me===2)xe%4===0&&Le(xe%8?69:57,.03+.05*Ze,we,.9),xe%8===0&&dt(33,.08+.1*Ze,we,.8);else if(Me===3||Me===4){(xe===0||xe===8)&&dt(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.12+.012*Et,we,1.4);let Vt=Me===4&&Cn>.5&&hn>.2;if(hn>.06?Vt||xe%2===0:xe%4===0&&Math.random()<.6){let sn=Ls++;Le(ct.toene[[0,1,2,3,2,1][sn%6]]+(Me===4&&sn%12>5?12:0),(.028+.03*hn)*(1+.5*Cn),we,1)}Me===4&&xe%4===0&&dt(36,.05+.12*Cn,we,.5)}else{(xe===0||xe===8||xe===14)&&dt(ct.pad[0]+12,(xe===14?.1:.16)*(.4+.6*Xt),we,1.3),(xe===0||xe===8)&&hn>.05&&dt(31,.16*Math.min(1,hn*2)*Xt,we,.22);let Vt=Ls++;if((hn>.06?xe%2===0:xe%4===0)&&Le(ct.toene[[0,2,1,3,2,1,3,2][Vt%8]]+(Vt%16>7?12:0),(.022+.03*hn)*(.3+.7*Xt),we,1.1),xe===0||xe===8){let sn=Fr[Wr];sn&&Le(sn[Math.max(0,Is-1)%2*2+(xe?1:0)],.05*(.5+.5*Xt),we,2.6,.03,3)}}ln++}function Ea(we,xe){if($n+=we,$n>.15){$n=0;let _e=Me===0?240:Me===1?240+420*tn:Me===2?700+500*Ze:Me===3?900+150*Et:Me===4?2100+1500*Cn:500+2900*(1-.75*mn),ct=Me<=1?.6+.3*tn:Me===2?.95:Me===3?.8+.04*Et:Me===4?1.1+.2*Cn:1.15-.45*mn;K.frequency.setTargetAtTime(_e+2400*gn,xe,.4),Se([.1,.085,.075,.065].map(Xt=>Xt*ct),.6,xe)}for(rr<xe-.5&&(rr=xe+.02);rr<xe+.14;)wa(rr),rr+=Gr}function Ds(we,xe){let _e=Me===4?p(.93,1,Cn):0;if($t-=we,Me===5){if(Fn+=tt,Fn>1e3&&$t<=0){Fn=0,Ae=(Ae+1)%vi.length;let Xt=1-.7*mn;dt(vi[Ae][0]+12,.12*Xt,xe,1.8),Le(vi[Ae][7]+12,.04*Xt,xe,3,.08,3),gn=Math.max(gn,.25*Xt)}}else Fn=0;Me===5||Me===3?(dn+=tt,dn>130&&(dn=0,Le(En[2+[0,2,1,3,2,4,3,5][ki++%8]]+12,(.018+.03*hn)*(1-.6*mn)*(Me===3?.7:1),xe,1.8,.02,3))):dn=0;let ct=Me<=2?Sa:Me===3?Et>=5?Pi:Et>=2?Kt:Sa:Me===4?bt:vi[Ae];if(ct!==En&&vn(ct,.015,xe),$n+=we,$n>.12){$n=0;let Xt=Me===2||Me===4?1:.72+.6*hn,Vt=[.085,.075,.07,.06,.055,.05,.045,.04],sn=Vt.map(function(jt,ue){let Bn=Me===0?ue<2?.5:0:Me===1?ue<2?.5+.3*tn:x(tn*7-(ue-2),0,1)*.9:Me===2?1+.15*Ze:Me===3?1+.05*Et:Me===4?(1.25+.35*Cn)*(1-.75*_e):(1.2-.6*mn)*(ue>5?.8:1);return jt*Bn*Xt});Se(sn,Me===4?.25:.4,xe);let Sn=Me===0?200:Me===1?200+700*tn:Me===2?950+400*Ze:Me===3?1100+170*Et:Me===4?(2400+2200*Cn)*(1-.6*_e):600+2200*(1-.7*mn);K.frequency.setTargetAtTime(Sn*.6*(.8+.55*hn)+1300*gn,xe,Me===4?.2:.35),fe.gain.setTargetAtTime(Me===4?.3*Cn*(1-_e):0,xe,.2),ge.frequency.setTargetAtTime(5+5*Cn,xe,.3),Be.gain.setTargetAtTime(Me===4?.02*Cn*(1-_e):Me===5?.005*(1-mn):0,xe,.3)}Me===4&&(di-=we,di<=0&&(di=.62-.36*Cn,dt(33,(.06+.16*Cn)*(1-_e),xe,.28))),ni-=we,ni<=0&&Me!==4&&Me!==2&&(ni=Me===5?2+Math.random()*3:3.5+Math.random()*4,Le(En[3+Math.floor(Math.random()*5)]+12,(Me===5?.028:.018)*(1-.5*mn),xe,3.2,.12,3))}return{start:ii,laeuft:()=>rt&&!pe,aus:()=>pe,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(d&&P.gain.setTargetAtTime(0,d.currentTime,.15),rt=!1):ii(),!pe},takt(we,xe,_e,ct,Xt){if(!rt||pe)return;let Vt=d.currentTime;Math.abs((Xt||0)-Ct)>.02&&(Ct=Xt||0,on||P.gain.setTargetAtTime(_t(),Vt,2.2)),Me=ct?5:xe<$.ideen[0]?0:xe<$.ring[0]?1:xe<$.zuend?2:xe<$.linie?3:4,xe<$.loesungen-.02?Et=0:xe>=$.linie&&(Et=8),xe<$.ideen[0]?tn=0:xe>=$.ring[0]&&(tn=1),Cn=p($.linie,We,xe),Ze=p($.ring[0],$.zuend,xe),mn=p(.84,.97,xe);let sn=Math.min(1,Math.abs(_e)*9);if(hn+=(sn-hn)*(1-Math.exp(-we*4)),gn*=Math.exp(-we*.55),me.gain.setTargetAtTime(sn*(M?.06:.1),Vt,.12),Ie.frequency.setTargetAtTime(350+sn*1500,Vt,.2),!Ne){let Sn=document.querySelector(".lw-weg");Ne=Math.max(4e3,(Sn?Sn.offsetHeight:0)-innerHeight)}tt=k<0?0:Math.abs(xe-k)*Ne,k=xe,M?Ea(we,Vt):Ds(we,Vt)},ereignis(we,xe){if(!rt||pe)return;let _e=d.currentTime;if(M)if(we==="idee")tn=x(xe,0,1);else if(we==="wunsch"){let ct=x(Math.floor(tn*hi.length),0,hi.length-1);yn(.05,_e,.035,"bandpass",2600,1,.003),Le(hi[ct],.095,_e,2.2,.004),Le(hi[ct]+7,.045,_e+.09,2.2)}else if(we==="ring")ss=!0,Le(69,.07,_e,3,.05),Le(76,.04,_e+.1,2.8,.05);else if(we==="enger")yn(.035,_e,1,"bandpass",1400,.8,2.2);else if(we==="zuenden2")Me=3,Et=0,ln=0,rr=_e+.03,ss=!0,dt(34,.42,_e,2.4),dt(46,.2,_e,2),yn(.1,_e,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((ct,Xt)=>Le(ct,.07,_e+.035*Xt,3.4)),gn=.4;else if(we==="muendung"){Et=Math.max(Et,Math.min(8,xe+1)),ss=!0;let ct=ci[Mi[Et]];Le(ct.toene[3]+12,.055,_e,2.6,.02),dt(ct.pad[0]<34?ct.pad[0]+12:ct.pad[0],.14,_e,1.6)}else if(we==="bruch")Me=5,Is=0,ln=0,rr=_e+.03,ss=!0,Ls=0,dt(29,.5,_e,3.2),dt(41,.3,_e,2.8),yn(.12,_e,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((ct,Xt)=>Le(ct,.075,_e+.03*Xt,4.2)),gn=1;else if(we==="bahn")Ti.length<4&&Ti.push([[65,67,69,72,74,77,81][xe%7],.06,2.2]);else if(we==="werk"){let ct=ci[Wr];dt(ct.pad[0]+12,.25,_e,2.2),yn(.05,_e,2,"highpass",2500,.5,.25),ct.toene.concat([ct.toene[0]+12,ct.toene[2]+12]).forEach((Xt,Vt)=>Le(Xt+12,.055,_e+.04*Vt,3.6)),gn=.5}else we==="welle"?Ti.length<3&&Ti.push([ci[Wr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):we==="zuenden"?(Le(74,.09,_e,2.6),Le(81,.05,_e+.12,2.4)):we==="funke"?(Le(62,.08,_e,2.6),Le(69,.06,_e+.14,2.6),Le(74,.05,_e+.28,2.8)):we==="feld"?(Le(77,.04,_e,2.4),Le(81,.03,_e+.12,2.4)):we==="tipp"&&Le([72,74,77,79,81,84][xe%6],.018,_e,.7);else if(we==="idee")tn=x(xe,0,1);else if(we==="wunsch"){let ct=qt[x(Math.floor(tn*qt.length),0,qt.length-1)];yn(.05,_e,.035,"bandpass",2600,1,.003),Le(ct,.09,_e,2.6,.006,3),Le(ct+7,.04,_e+.08,2.4,.01,3),J.gain.setTargetAtTime(1.18,_e,.03),J.gain.setTargetAtTime(1,_e+.09,.22)}else we==="ring"?(Le(69,.05,_e,3.6,.45,2.5),Le(76,.03,_e+.1,3.4,.5,2.5)):we==="enger"?yn(.05,_e,1,"bandpass",1400,.8,2.2):we==="zuenden2"?(dt(26,.5,_e,2.6),dt(38,.3,_e,2.2),yn(.14,_e,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((ct,Xt)=>Le(ct,.05,_e+.02*Xt,4,.15,2.5)),gn=.5):we==="muendung"?(Et=Math.max(Et,Math.min(8,xe+1)),Le([62,64,66,69,71,74,76,78][xe%8],.055,_e,3.2,.18,2.5),dt(38,.1,_e,1.6)):we==="bruch"?(Me=5,Ae=0,ft=0,dt(26,.6,_e,3.6),dt(38,.35,_e,3.2),yn(.07,_e,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Xt)=>Le(ct,.05,_e+.015*Xt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(ct=>Le(ct[0],.075,_e+ct[1],ct[2],.07,3.5)),gn=1):we==="bahn"?(Ae=[0,2,1,3,0,2,3][xe%7],$t=2.5,Fn=0,dt(vi[Ae][0]+12,.16,_e,2),yn(.03,_e,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][xe%7],.06,_e,2.8,.05,3),Le(vi[Ae][5]+12,.035,_e+.12,2.6,.05,3),gn=Math.max(gn,.4)):we==="werk"?(Ae=0,$t=4,Fn=0,dt(26,.42,_e,3),dt(38,.3,_e,2.6),yn(.05,_e,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((ct,Xt)=>Le(ct,.045,_e+.015*Xt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(ct=>Le(ct[0],.06,_e+ct[1],ct[2],.07,3.5)),gn=.8):we==="welle"?Le(En[4+Math.floor(Math.random()*4)]+12,.035,_e,2.6,.06,2.5):we==="zuenden"?(Le(74,.06,_e,2.8,.02,3),Le(81,.03,_e+.1,2.6,.02,3)):we==="funke"?(Le(62,.05,_e,3,.05,3),Le(69,.04,_e+.15,3,.05,3),Le(74,.035,_e+.3,3,.05,3)):we==="feld"?(Le(74,.03,_e,2.4,.03,3),Le(81,.02,_e+.12,2.4,.03,3)):we==="tipp"&&Le([74,76,78,81,83,86][xe%6],.014,_e,.7,.02,2.5)},ducke(we){on=we,d&&rt&&P.gain.setTargetAtTime(_t(),d.currentTime,we?.25:.8)},pegel(){if(!Z)return 0;let we=new Float32Array(Z.fftSize);Z.getFloatTimeDomainData(we);let xe=0;for(let _e=0;_e<we.length;_e++)xe+=we[_e]*we[_e];return Math.sqrt(xe/we.length)},zustand(){return d?d.state:"keiner"},leiser(){return Ct},stille(we){Math.abs(we-De)<.01||(De=we,d&&rt&&!on&&P.gain.setTargetAtTime(_t(),d.currentTime,.6))},stilleWert(){return De}}}let un=s==="p"||s==="q"?rx(s):(function(c){let M=/^s[2-5]$/.test(c)?+c[1]:0,E=M>=2;E&&(c="s");let d=null,P,X,Z,J,K=[],ge,fe,me=!1,Ie=!1,Be=!1,Je=0,$e=0,pe=0,rt=0,on=1.5;try{me=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ct=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],De=c==="x"||c==="y",Oe=c==="v"||c==="w"||De,_t=c==="z"||c==="zz",lt=c==="zz",Me=/^z[1-4]$/.test(c),tn=Me?+c[1]:0,Et=c==="x"||_t?"t":c==="y"?"w":Me?["t","u","w","v"][tn-1]:c,Cn=c==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:c==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Et==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Et==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Et==="t"?[Ct[2],Ct[3],Ct[0],Ct[1]]:Et==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Ct,Ze=Et==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Et==="u"||Et==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],mn=Et==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Et==="u"||Et==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],hn=Et==="t"?41:Et==="w"?40:38,$n=Et==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Et==="u"||Et==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],gn=1,fn=0,ci=null,Mi=-1,Dr=null,Fr=null,hi=0,Gr=c==="s"||c==="t"||c==="u"||Oe||_t||Me,rr=c==="r"||Gr,ln=1,Wr=.55,ss=0,ba=0,Ls=-1,Is=[],Ti=()=>me||Be?0:Wr*(1-.8*Je)*(1-.85*ss)*(1-.75*hi)*(1-.65*ba),Sa={};function Kt(h,m){let g=h+"/"+(m||0);if(Sa[g])return Sa[g];let y=Math.floor(d.sampleRate*h),b=Sa[g]=d.createBuffer(2,y,d.sampleRate);for(let T=0;T<2;T++){let R=b.getChannelData(T);for(let B=0;B<y;B++)R[B]=(Math.random()*2-1)*(m?Math.pow(1-B/y,m):1)}return b}function Pi(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;d=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),P=d.createGain(),P.gain.value=0;let m=d.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,J=d.createAnalyser(),J.fftSize=1024,P.connect(m),m.connect(J),J.connect(d.destination),Z=d.createConvolver(),Z.buffer=Kt(u?2.4:3.8,2.6);let g=d.createGain();g.gain.value=.6,Z.connect(g),g.connect(P),X=d.createBiquadFilter(),X.type="lowpass",X.frequency.value=230,X.Q.value=.5,X.connect(P),X.connect(Z),Cn[0].forEach(function(b,T){let R=d.createGain();R.gain.value=0,R.connect(X);let B=[-7,6].map(function(ae){let le=d.createOscillator();return le.type="sawtooth",le.frequency.value=b,le.detune.value=ae+(T-2)*1.5,le.connect(R),le.start(),le}),q=d.createOscillator(),j=d.createGain();q.frequency.value=.05+T*.023,j.gain.value=.012,q.connect(j),j.connect(R.gain),q.start(),K.push({g:R,os:B})});let y=d.createBufferSource();return y.buffer=Kt(2,0),y.loop=!0,fe=d.createBiquadFilter(),fe.type="bandpass",fe.frequency.value=500,fe.Q.value=.7,ge=d.createGain(),ge.gain.value=0,y.connect(fe),fe.connect(ge),ge.connect(P),ge.connect(Z),y.start(),ci=Kt(.05,1.5),rr&&(Dr=Kt(.3,2),Fr=Kt(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(b=>Kt(b[0],b[1])),!0}function bt(h,m,g,y,b){if(!Ie||me)return;let T=d.currentTime+(g||0),R=y||2.4;h*=ln;let B=d.createGain();B.gain.setValueAtTime(0,T),B.gain.linearRampToValueAtTime(m,T+.008),B.gain.exponentialRampToValueAtTime(1e-4,T+R);let q=d.createOscillator();q.type="sine",q.frequency.value=h,q.connect(B);let j=d.createOscillator(),ae=d.createGain();j.type="sine",j.frequency.value=h*2.76,ae.gain.value=.22,j.connect(ae),ae.connect(B);let le=B;b&&(le=d.createGain(),B.connect(le),b.push({g:le,von:T,bis:T+R}));let W=le;if(d.createStereoPanner){let mt=d.createStereoPanner();mt.pan.value=Math.random()*1.4-.7,le.connect(mt),W=mt}let ke=d.createGain();ke.gain.value=.45,W.connect(ke),ke.connect(P),W.connect(Z),q.start(T),j.start(T),q.stop(T+R+.1),j.stop(T+R+.1)}function vi(h,m){if(!Ie||me)return;let g=d.currentTime;bt(h,m,0,1.1),h<900&&bt(h*2,m*.5,0,.8);let y=d.createBufferSource(),b=d.createBiquadFilter(),T=d.createGain();y.buffer=ci,b.type="bandpass",b.frequency.value=2600,b.Q.value=1,T.gain.setValueAtTime(m*1.1,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.04),y.connect(b),b.connect(T),T.connect(P),y.start(g)}let qt=h=>440*Math.pow(2,(h-69)/12)*ln,Ae=h=>Math.max(d.currentTime,h||0),ft=Me?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][tn-1]:Et==="v"?[43,40,36,38]:Et==="w"?[45,49,50,52]:Et==="t"?[41,36,38,34]:Et==="u"?[38,36,43,45]:[38,34,41,36],di=[38,41,43,45],ni=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],k=60/(Me?[92,100,112,76][tn-1]:Et==="u"?104:Et==="w"?80:92)/2,Ne=0,tt=0,Fn=0,dn=0,ki=0,$t=0,En=0,bi=-1,vn=0,Se=0,Le=0,dt=0,yn=0,ii=-1,rn=-1,wa=0,Ea=0,Ds=0,we=0,xe=0,_e=0,ct=0,Xt=0,Vt=0,sn=[],Sn=!1;function jt(h,m){pe=h;let g=Ae(m);K.forEach((y,b)=>y.os.forEach(function(T){T.frequency.cancelScheduledValues(g),T.frequency.setTargetAtTime(Cn[h][b]*ln,g,.04)}))}function ue(h,m,g,y,b,T){if(sn.length>40){let mt=d?d.currentTime:0;sn=sn.filter(nn=>nn.bis>mt)}if(!Ie||me||!(m>0))return;m*=2.8;let R=Ae(g),B=qt(h),q=b||.07,j=Math.max(.2,y||1.2),ae=d.createGain();ae.gain.setValueAtTime(1e-4,R),ae.gain.linearRampToValueAtTime(m,R+q),ae.gain.setTargetAtTime(m*.7,R+q,.35),ae.gain.setTargetAtTime(1e-4,R+j,.18);let le=d.createBiquadFilter();le.type="lowpass",le.Q.value=.4,le.frequency.value=Math.min(T?3200:2400,B*(T||3.2)),le.connect(ae),[[B,"sawtooth",.5],[B,"triangle",.6],[B/2,"triangle",.45]].forEach(function(mt){let nn=d.createOscillator(),Tn=d.createGain();nn.type=mt[1],nn.frequency.value=mt[0],Tn.gain.value=mt[2],nn.connect(Tn),Tn.connect(le),nn.start(R),nn.stop(R+j+1.3)});let W=d.createGain();ae.connect(W),sn.push({g:W,von:R,bis:R+j+1.4});let ke=d.createGain();ke.gain.value=.5,W.connect(ke),ke.connect(P),W.connect(Z)}function Bn(h){sn.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),sn=[]}let Ui=u?.45:.25,as=[],ro=0,ea=-9;function zr(h,m,g){if(!(m<d.currentTime+.03)&&(as.push({g:h,von:m,bis:g}),as.length>120)){let y=d.currentTime;as=as.filter(b=>b.von>y)}}function jn(h){as.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),as=[],sn=sn.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Go(h){for(we<h-.5&&(we=h+.02);we<h-.06;)xe%8===0&&(xe>>3)%4===0&&_e++,xe++,we+=k;for(;we<h+Ui;)(Me?_3:_t?h3:De?l3:Oe?s3:c==="t"?e3:c==="u"?n3:E?T3:Jx)(we),we+=k}function re(h,m,g){if(!Ie||me||!(m>0))return;m*=1.3;let y=Ae(g),b=qt(h),T=d.createOscillator(),R=d.createOscillator(),B=d.createGain(),q=d.createGain();T.type="sine",T.frequency.value=b,R.type="sine",R.frequency.value=b*2,B.gain.value=.5,R.connect(B),B.connect(q),T.connect(q),q.gain.setValueAtTime(1e-4,y),q.gain.exponentialRampToValueAtTime(m,y+.005),q.gain.exponentialRampToValueAtTime(1e-4,y+1.1);let j=d.createGain();j.gain.value=.4,q.connect(P),q.connect(j),j.connect(Z),T.start(y),R.start(y),T.stop(y+1.2),R.stop(y+1.2);let ae=d.createBufferSource(),le=d.createBiquadFilter(),W=d.createGain();ae.buffer=Dr,le.type="lowpass",le.frequency.value=260,le.Q.value=.7,W.gain.setValueAtTime(m*1.2,y),W.gain.exponentialRampToValueAtTime(1e-4,y+.22),ae.connect(le),le.connect(W),W.connect(P),ae.start(y),zr(q,y,y+1.2),zr(W,y,y+.3)}function wt(h,m,g){if(!Ie||me||!(m>0))return;m*=2.6;let y=Ae(g),b=qt(h),T=d.createGain(),R=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,y),T.gain.exponentialRampToValueAtTime(m,y+.01),T.gain.exponentialRampToValueAtTime(1e-4,y+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[b,.6],[b*2,.3]].forEach(function(q){let j=d.createOscillator(),ae=d.createGain();j.type="sawtooth",j.frequency.value=q[0],ae.gain.value=q[1],j.connect(ae),ae.connect(R),j.start(y),j.stop(y+.3)});let B=d.createGain();B.gain.value=.6,T.connect(B),B.connect(P),T.connect(Z),zr(T,y,y+.3)}function Jn(h,m){if(!Ie||me||!(h>0))return;let g=Ae(m),y=d.createBufferSource(),b=d.createBiquadFilter(),T=d.createGain();y.buffer=ci,b.type="bandpass",b.frequency.value=1500,b.Q.value=.6,T.gain.setValueAtTime(h,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.045),y.connect(b),b.connect(T),T.connect(P),T.connect(Z),y.start(g),zr(T,g,g+.1)}function Ta(h,m,g){if(!Ie||me)return;let y=Ae(m),b=d.createBufferSource(),T=d.createBiquadFilter(),R=d.createGain();b.buffer=Fr,b.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,y),R.gain.exponentialRampToValueAtTime(h,y+g),R.gain.exponentialRampToValueAtTime(1e-4,y+g+.08),b.connect(T),T.connect(R),R.connect(P),R.connect(Z),b.start(y),b.stop(y+g+.2)}function sr(h,m,g,y,b,T,R){(R||ni)[h].forEach(function(B){ue(B[0],y,m+B[1]*g,B[2]*g*.95),T&&ue(B[0]-12,y*.55,m+B[1]*g,B[2]*g*.95,.06,4.2),b&&bt(qt(B[0]+12)/ln,y*.5,Math.max(0,m+B[1]*g-d.currentTime),2.2,sn)})}function qx(h,m,g,y,b,T){if(!vn){let le=document.querySelector(".lw-weg");vn=Math.max(4e3,(le?le.offsetHeight:0)-innerHeight)}let R=bi<0?0:m-bi,B=Math.abs(R)*vn,q=R>0;bi=m,En=m,Ne=y?5:m<$.ideen[0]?0:m<$.ring[0]?1:m<$.zuend?2:m<$.linie?3:4,m<$.loesungen-.02?tt=0:m>=$.linie&&(tt=8),m<$.ideen[0]?fn=0:m>=$.ring[0]&&(fn=1),Fn=Ne===4?x((m-$.linie)/(We-$.linie),0,1):0,dn=p(.84,.97,m),ki+=(T-ki)*(1-Math.exp(-h*4));let j=Math.min(1,ki*1.6);$t+=(j-$t)*(1-Math.exp(-h*(j>$t?5:.7))),Gr&&b<ct&&($t=Math.max($t,.7));let ae=Ne===4&&!Gr?p(.93,.985,Fn):0;(Math.abs(ae-hi)>.03||ae===0!=(hi===0))&&(hi=ae,Be||P.gain.setTargetAtTime(Ti(),b,.08)),E&&w3(h,b,T),c==="r"?Xx(B,q,b):Go(b)}function Xx(h,m,g){if(Ne===0||Ne===2)pe!==0&&g>Ea&&jt(0),wa=0;else if(Ne===1){let b=Math.min(3,Math.floor(fn*4));b!==wa&&(wa=b,jt(b),m&&(ue(ft[b]+12,.05,0,2.8,.25),re(ft[b],.12)))}let y=-1;if(Ne===4&&Fn<.93&&(y=Math.min(31,Math.floor(Fn/.93*32))),y!==ii){if(y>=0&&m&&g-yn>.05){yn=g;let b=y>>3;b!==rn&&(rn=b,jt([0,2,1,0][b]),ue([69,72,74,76][b],.06+.012*b,0,2.4,.12),re(di[b],.22+.06*b)),wt(di[b]+(y%2?12:0),(.05+.05*Fn)*(y%4===0?1.3:1)),y%4===2&&re(di[b],.08+.12*Fn),y===26&&Ta(.05,0,1.2)}ii=y}if(Ne!==4&&(rn=-1),(Ne===3||Ne===5)&&g>Ea){Se+=h;let b=Ne===3?115:95*(1+1.5*dn);if(Se>=b&&(Se=0,g-yn>.07)){yn=g;let T=Le%16,R=1-.65*dn;Ne===5&&T===0&&Le>0&&(dt=(dt+1)%4,jt(dt),re(ft[dt],.2*R),dn<.3&&g-Ds>1.7&&(Ds=g,sr(dt,g+.02,.36,.06,!1))),wt(ft[pe]+[0,12,7,12][T%4],Ne===3?.03+.03*ki:(.035+.045*ki)*R),Le++}}else Se=0}let _r="aus",P0=0,tp=1;function _g(h){if(!Ie||me)return;let m=Ae(h),g=d.createBufferSource(),y=d.createBiquadFilter(),b=d.createGain();g.buffer=ci,y.type="bandpass",y.frequency.value=2300,y.Q.value=2.5,b.gain.setValueAtTime(.42,m),b.gain.exponentialRampToValueAtTime(1e-4,m+.06),g.connect(y),y.connect(b),b.connect(P),g.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=d.createOscillator(),B=d.createGain();R.type="triangle",R.frequency.value=T[0],B.gain.setValueAtTime(T[1],m),B.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(B),B.connect(P),R.start(m),R.stop(m+.1)})}function Zx(h){let m=0;for(let g=we-k;g>h+.012;g-=k)m++;for(let g=1;g<=m;g++)(xe-g)%32===0&&_e--;xe=Math.max(0,xe-m),we-=m*k}function yg(h,m,g,y){if(y===void 0&&(y=1),_r==="ruhe")return m===0&&pe!==0&&jt(0,h),(m===0||m===4)&&re(38,(m?.035:.06)*y,h),m===0&&g%2===0&&(ue(57,.02*y,h,k*11,.5),ue(62,.014*y,h,k*11,.5)),!0;if(_r==="wirbel"){let b=P0;m===0&&pe!==3&&jt(3,h),m===0||m===4||b>.5&&(m===3||m===6)?re(36,((m===0?.18:.11)+.14*b)*y,h):b>.7&&re(36,(.05+.5*(b-.7))*y,h),b>.84&&re(36,(.04+.42*(b-.7))*y,h+k/2),wt(36+(m%2?12:0),(.04+.05*b)*y,h),b>.25&&(Jn((.012+.035*b)*y,h),Jn((.008+.025*b)*y,h+k/2));let T=Math.min(3,Math.floor(b*4));return rn=T,T>Ls&&(Ls=T,Vt=h,ue([67,69,70,72][T],(.055+.04*b)*y,h,k*7.5,.1),T===3&&(ue(60,.045*y,h,k*7.5,.12),ue(55,.045*y,h,k*7.5,.12))),!0}if(_r==="stopp")return m===0&&re(36,.035*y,h),!0;if(_r==="finale"){let b=[2,3,0,1][g],T=ft[b],R=1.2*y,B=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==pe&&jt(b,h),B&&Math.abs(h-ea)>.05&&re(T,B*R,h),m===0&&re(T-12,.16*R,h),wt(T+(m%2?12:0),.075*R,h),m===0&&y>.45&&(sr(b,h,k*2,.1*y,!0,!0),[T+12,T+19,T+24].forEach(function(q){ue(q,.04*y,h,k*7.6,.08,4)})),!0}return!1}function tw(h,m,g){if(_r==="ruhe")return m===0&&pe!==0&&jt(0,h),(m===0||m===4)&&re(38,m?.035:.06,h),m===0&&g%2===0&&(ue(57,.02,h,k*11,.5),ue(62,.014,h,k*11,.5)),!0;if(_r==="wirbel"){let y=P0;m===0&&pe!==3&&jt(3,h),m===0||m===4||y>.5&&(m===3||m===6)?re(36,(m===0?.18:.11)+.14*y,h):y>.7&&re(36,.05+.5*(y-.7),h),y>.84&&re(36,.04+.42*(y-.7),h+k/2),wt(36+(m%2?12:0),.04+.05*y,h),y>.25&&(Jn(.012+.035*y,h),Jn(.008+.025*y,h+k/2));let b=Math.min(3,Math.floor(y*4));if(b!==rn||m===0&&h-Vt>k*3.5){let T=b!==rn;rn=b,Vt=h,ue([67,69,70,72][b],.055+.04*y,h,k*(T&&m?5:7.5),.1),b===3&&(ue(60,.045,h,k*7.5,.12),ue(55,.045,h,k*7.5,.12))}return!0}if(_r==="stopp")return m===0&&re(36,.035,h),!0;if(_r==="finale"){let y=[2,3,0,1][g],b=ft[y],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&y!==pe&&jt(y,h),R&&Math.abs(h-ea)>.05&&re(b,R*T,h),m===0&&re(b-12,.16*T,h),wt(b+(m%2?12:0),.075*T,h),m===0&&(sr(y,h,k*2,.1,!0,!0),[b+12,b+19,b+24].forEach(function(B){ue(B,.04,h,k*7.6,.08,4)})),!0}return!1}function Kx(h,m){if(_r!=="finale"||!Ie||me)return;{let b=En*(vn||4e3);if(Is.some(function(T){return Math.abs(T-b)<innerHeight*1.2}))return;Is.push(b)}let g=we;for(;g-k>m+.03;)g-=k;let y=ft[pe];re(y,.3,g),re(y-12,.16,g),[[y+12,.04],[y+19,.034],[y+24,.036],[y+31,.028]].forEach(function(b){ue(b[0],b[1],g,k*6.5,.05,3.6)}),h==="klick"&&_g(m+.015)}function Yx(h,m){_r==="finale"&&(h==="stopp"||h==="wirbel")||((h==="ruhe"||h==="aus")&&(Is=[],Ls=-1),$x(h,m))}function $x(h,m){let g=_r;if(h!==g){_r=h,rn=-1;{let y=h==="aus"?1:.16;y!==tp&&(tp=y,br())}if(h==="finale"&&(g==="stopp"||g==="wirbel")){let y=k*2,b=m+2*y;jn(m),Bn(m),xe=0,_e=0,Sn=!1,we=b,$t=Math.max($t,.8),ct=b+8*y,jt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ue(T[0],T[1],m+.015,y*2.3,.045,T[2])}),re(41,.42,m+.015),re(29,.22,m+.015),_g(m+.015),re(41,.15,m+y),wt(41,.07,m+y),re(36,.2,m+1.5*y),wt(36,.08,m+1.5*y),re(36,.25,m+1.75*y),wt(48,.09,m+1.75*y)}else jn(m),(h!=="aus"||g!=="finale")&&Bn(m),Zx(m)}}function Jx(h){let m=xe%8,g=(xe>>3)%4;if(m===0&&g===0&&_e++,_r!=="aus"&&Ne===5&&yg(h,m,g)){xe++;return}let y=Ne===0||Ne===2||Ne===4&&Fn>.55,b=y?0:g,T=ft[b],R=$t,B=1-.7*dn;if(m===0&&b!==pe&&jt(b,h),Ne===0)m===0&&re(38,.04,h);else if(Ne===1)m===0&&(re(T,.07+.1*R,h),ue(T+12,.023+.016*fn,h,k*7,.3)),R>.12&&wt(T+(m%2?12:0),.02+.035*R,h);else if(Ne===2){let q=p($.ring[0],$.zuend,En);m%2===0&&re(m%4?45:38,.06+.2*q,h),wt(38+(m%2?12:0),.03+.05*q,h),m===0&&ue(57,.04+.03*q,h,k*7,.2)}else if(Ne===3)m===0?re(T,.16+.1*R,h):m===4&&re(T,.07+.06*R,h),wt(T+(m%2?12:0),.03+.04*R,h),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,.05+.03*R+.004*tt,tt>=7);else if(Ne===4){let q=Fn;if(hi<.5){m===0||m===4||q>.5&&(m===3||m===6)?re(T,(m===0?.2:.12)+.14*q,h):q>.72&&re(38,.05+.5*(q-.72),h),q>.84&&re(38,.04+.45*(q-.72),h+k/2),wt(T+(m%2?12:0),.045+.05*q,h),q>.3&&(Jn(.012+.035*q,h),Jn(.008+.025*q,h+k/2));let j=Math.min(3,Math.floor(q*4));if(j!==rn||m===0&&h-Vt>k*3.5){let ae=j!==rn;rn=j,Vt=h,ue([69,72,74,76][j],.06+.04*q,h,k*(ae&&m?5:7.5),.1),j===3&&(ue(64,.05,h,k*7.5,.12),ue(57,.05,h,k*7.5,.12))}}}else{let q=(.25+.75*R)*B,j=[.4,0,0,.16,.28,0,.2,0][m],ae=_e===1&&Sn,le=Math.abs(h-ea)>.05;j&&le&&(dn<.6||m===0)&&re(T,j*q,h),ae&&m===0&&re(T-12,.19*q,h),dn<.6&&le&&wt(T+(m%2?12:0),(.03+.05*R)*B,h),m===0&&(_e%2===1&&dn<.5?sr(g,h,k*2,(.05+.05*R)*B,!0,ae):ue(T+24,(.035+.02*R)*B,h,k*7.5,.25)),_e%2===0&&(m===2||m===5)&&dn<.6&&bt(Ze[4+xe*3%6],.03*q,Math.max(0,h-d.currentTime),2)}Ne!==4&&(rn=-1),xe++}let Aa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Gl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Qx=[69,67,74,76],jx=[[66,67,71,74],[69,72,74,76]],L0=[0,7,12,0,7,12,0,7],np=[1.4,.8,.85,1.25,.8,.85,1.25,.8],I0=0;function ip(h){let m=Math.max(h,we);for(;m-k>h+.01;)m-=k;if(m-Xt>k*.9){Xt=m;let g=ft[pe]||ft[0];re(g>46?g-12:g,.14,m),wt(g+12,.07,m)}}function qr(h,m){let g=d.createBufferSource(),y=d.createBiquadFilter(),b=d.createGain();g.buffer=Kt(1.3,1.8),y.type="highpass",y.frequency.value=3200,y.Q.value=.5,b.gain.setValueAtTime(1e-4,h),b.gain.exponentialRampToValueAtTime(m,h+.03),b.gain.exponentialRampToValueAtTime(1e-4,h+1.25),g.connect(y),y.connect(b),b.connect(P),b.connect(Z),g.start(h)}function e3(h){let m=xe%8,g=(xe>>3)%4;m===0&&g===0&&_e++,ln!==1&&Ne!==5&&m===0&&(ln=1,pe=-1);let y=Ne===0||Ne===2?0:Ne===4&&Fn>.55?1:g,b=ft[y],T=$t,R=1-.7*dn;if(m===0&&y!==pe&&jt(y,h),Ne===0)m===0&&re(41,.04,h);else if(Ne===1)m===0&&(re(b,.07+.1*T,h),ue(b+12,.023+.016*fn,h,k*7,.3),ue(b+19,.011+.01*fn,h,k*7,.4)),T>.12&&wt(b+(m%2?12:0),.02+.035*T,h);else if(Ne===2){let B=p($.ring[0],$.zuend,En);m%2===0&&re(m%4?36:41,.06+.2*B,h),wt(41+(m%2?12:0),.03+.05*B,h),m===0&&ue(60,.04+.03*B,h,k*7,.2)}else if(Ne===3)m===0?re(b,.16+.1*T,h):m===4&&re(b,.07+.06*T,h),wt(b+[0,12,7,12][m%4],.03+.04*T,h),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,.05+.03*T+.004*tt,tt>=7,!1,Aa);else if(Ne===4){let B=Fn;m===0||m===4||B>.5&&(m===3||m===6)?re(b,(m===0?.2:.12)+.14*B,h):B>.72&&re(36,.05+.5*(B-.72),h),B>.84&&re(36,.04+.45*(B-.72),h+k/2),wt(b+(m%2?12:0),.045+.05*B,h),B>.3&&(Jn(.012+.035*B,h),Jn(.008+.025*B,h+k/2));let q=Math.min(3,Math.floor(B*4));if(q!==rn||m===0&&h-Vt>k*3.5){let j=q!==rn;rn=q,Vt=h,ue([67,72,74,76][q],.06+.04*B,h,k*(j&&m?5:7.5),.1),q===3&&(ue(72,.042,h,k*7.5,.12),ue(67,.042,h,k*7.5,.12),ue(60,.036,h,k*7.5,.12))}}else{let B=(.25+.75*T)*R,q=[.42,0,0,.14,.28,0,.2,.1][m],j=_e===1&&Sn,ae=_e%2===1;q&&(dn<.6||m===0)&&re(b,q*B,h),j&&m===0&&re(b-12,.19*B,h),dn<.6&&wt(b+[0,12,7,12][m%4],(.03+.05*T)*R,h),m===0&&(dn<.5?(ue(b+12,(.026+.02*T)*R,h,k*7.5,.2,4.5),sr(g,h,k*2,(.05+.05*T)*R,ae||j,!ae||j,ae?Aa:Gl)):ue(b+24,(.035+.02*T)*R,h,k*7.5,.25))}Ne!==4&&(rn=-1),xe++}function t3(h,m,g){let y=k*2;if(h==="ring")ue(48,.05,0,3.2,.3),ue(55,.04,0,3.2,.3),re(48,.22);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),ip(g);else if(h==="zuenden2")ln=1,jn(g),tt=0,Ne=3,xe=0,we=g+.03,re(29,.28),sr(0,g+.04,y,.08,!0,!1,Aa);else if(h==="bruch"){let b=g+2*y;ln=1,jn(g),Bn(g),Ne=5,xe=0,_e=0,Sn=!0,we=b,$t=Math.max($t,.8),ct=b+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ue(T[0],T[1],g+.015,y*2.3,.045,T[2])),re(41,.3,g+.015),re(41,.15,g+y),wt(41,.07,g+y),re(48,.2,g+1.5*y),wt(48,.08,g+1.5*y),re(48,.25,g+1.75*y),wt(53,.09,g+1.75*y),Ta(.035,g+.9*y,1.05*y)}else if(h==="werk"){let b=g+2*y;jn(g),Bn(g),ln=m?Math.pow(2,2/12):1,xe=0,_e=0,Sn=!0,we=b,$t=Math.max($t,.7),ct=b+8*y,jt(0,g),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ue(T[0],T[1],g+.012,y*2.2,.04,T[2])),re(41,.4,g+.012),re(29,.2,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>bt(qt(T[0])/ln,T[1],.015,4.5)),qr(g,.06),re(36,.14,g+y),re(36,.19,g+1.5*y),wt(48,.07,g+1.5*y),re(36,.25,g+1.75*y),wt(48,.09,g+1.75*y),Ta(.03,g+.9*y,1.05*y)}}function n3(h){let m=xe%8,g=(xe>>3)%4;m===0&&g===0&&_e++;let y=Ne===0||Ne===2||Ne===4&&Fn>.55,b=y?0:g,T=ft[b],R=$t,B=1-.7*dn,q=m===0||m===3||m===6;if(m===0&&b!==pe&&jt(b,h),Ne===0)m===0&&re(38,.04,h);else if(Ne===1)m===0&&(re(T,.07+.1*R,h),ue(T+12,.022+.015*fn,h,k*7,.3),ue(T+19,.013+.012*fn,h,k*7,.4)),R>.12&&ao(T,.018+.03*R,h,m);else if(Ne===2){let j=p($.ring[0],$.zuend,En);q&&re(38,.06+.2*j,h),ao(38,.03+.045*j,h,m),m===0&&(ue(57,.04+.03*j,h,k*7,.2),ue(50,.03+.02*j,h,k*7,.2))}else if(Ne===3){if(m===0?re(T,.16+.1*R,h):q&&re(T,.06+.06*R,h),ao(T,.028+.038*R,h,m,tt>=5),m===0&&tt>=[1,3,5,7][g]){let j=Qx[g];ue(j,.045+.03*R+.004*tt,h,k*7.5,.2,4),ue(j-12,.03+.015*R,h,k*7.5,.25,4),tt>=7&&bt(qt(j+12)/ln,.03,Math.max(0,h-d.currentTime),2.6,sn)}}else if(Ne===4){let j=Fn;q?re(T,(m===0?.2:.11)+.14*j,h):j>.72&&re(38,.05+.5*(j-.72),h),j>.84&&re(38,.04+.45*(j-.72),h+k/2),ao(T,.04+.045*j,h,m,j>.4),j>.3&&(Jn(.012+.035*j,h),Jn(.008+.025*j,h+k/2));let ae=Math.min(3,Math.floor(j*4));if(ae!==rn||m===0&&h-Vt>k*3.5){let le=ae!==rn;rn=ae,Vt=h,ue([69,71,74,76][ae],.06+.04*j,h,k*(le&&m?5:7.5),.1),ae===3&&(ue(69,.05,h,k*7.5,.12),ue(62,.05,h,k*7.5,.12))}}else{let j=(.25+.75*R)*B,ae=[.44,0,0,.24,0,0,.3,0][m],le=_e===1&&Sn,W=le||I0>0;if(ae&&(dn<.6||m===0)&&re(T,ae*j,h),m===0&&(le||R>.5)&&re(T-12,.17*j,h),dn<.6&&(ao(T,(.03+.045*R)*B,h,m,W||R>.35),R>.3&&m%2&&Jn(.008+.02*R,h)),m===0){let ke=jx[(_e+1)%2][g],mt=(.05+.045*R)*B;dn<.5?(ue(ke,mt,h,k*7.6,.16,4),ue(ke-12,mt*.6,h,k*7.6,.2,4.2),ue(T+12,mt*.5,h,k*7.6,.25,4.5),(W||_e%2===0)&&bt(qt(ke+12)/ln,mt*.5,Math.max(0,h-d.currentTime),3,sn)):ue(T+24,(.035+.02*R)*B,h,k*7.5,.25)}}Ne!==4&&(rn=-1),xe++}function i3(h,m,g){let y=k*2;if(h==="ring")ue(45,.05,0,3.2,.3),ue(52,.04,0,3.2,.3),re(45,.22);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),ip(g);else if(h==="zuenden2")jn(g),tt=0,Ne=3,xe=0,we=g+.03,I0=0,re(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(b=>ue(b[0],b[1],g+.04,y*3.4,.08,4));else if(h==="bruch"){let b=g+2*y;jn(g),Bn(g),Ne=5,xe=0,_e=0,Sn=!0,I0=0,we=b,$t=Math.max($t,.8),ct=b+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ue(T[0],T[1],g+.015,y*2.3,.045,T[2])),re(38,.3,g+.015),wt(50,.06,g+y),wt(57,.075,g+1.5*y),wt(62,.09,g+1.75*y),Jn(.03,g+1.5*y),Jn(.04,g+1.75*y),Ta(.035,g+.9*y,1.05*y)}else if(h==="werk"){let b=g+2*y;jn(g),Bn(g),xe=0,_e=0,Sn=!0,I0=m?1:0,we=b,$t=Math.max($t,.7),ct=b+8*y,jt(0,g),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ue(T[0],T[1],g+.012,y*2.6,.03,T[2])),re(38,.42,g+.012),re(26,.24,g+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>bt(qt(T[0])/ln,T[1],.015,5)),qr(g,.055),Jn(.025,g+1.5*y),Jn(.035,g+1.75*y),Ta(.03,g+.8*y,1.15*y)}}let pi=Oe?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;pi&&!pi.episch&&(pi.episch=pi.sanft);let rp=$.werk1[0]+.68*($.werk1[1]-$.werk1[0]),sp=$.werk2[0]+.68*($.werk2[1]-$.werk2[0]),qn=0,Ki=h=>h>46?h-12:h,r3=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function ap(){let h=En;if(h<$.werk1[0]-.01?qn=0:h>$.werk2[1]+.012?qn=2:h>$.werk1[1]+.012?qn=h<$.werk2[0]-.01?1:Math.max(1,qn):qn=Math.min(1,qn),Ne<2)return{m:Ne,e:0};if(Ne<4)return{m:2,e:0};if(Ne===4)return{m:3,e:Fn,halt:Fn>.86};if(qn===0){let m=x((h-We)/(rp-We),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(qn===1){let m=x((h-$.werk1[2])/(sp-$.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Ur(h,m,g,y){if(sn.length>60){let le=d?d.currentTime:0;sn=sn.filter(W=>W.bis>le)}if(!Ie||me||!(m>0))return;m*=2.2;let b=Ae(g),T=qt(h),R=Math.max(.3,y||1.2),B=d.createGain(),q=d.createBiquadFilter();B.gain.setValueAtTime(1e-4,b),B.gain.linearRampToValueAtTime(m,b+.014),B.gain.setTargetAtTime(m*.28,b+.014,.32),B.gain.setTargetAtTime(1e-4,b+R,.22),q.type="lowpass",q.Q.value=.3,q.frequency.value=Math.min(1900,T*3.6),q.connect(B),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(le){let W=d.createOscillator(),ke=d.createGain();W.type=le[1],W.frequency.value=le[0],ke.gain.value=le[2],W.connect(ke),ke.connect(q),W.start(b),W.stop(b+R+1.4)});let j=d.createGain();B.connect(j),sn.push({g:j,von:b,bis:b+R+1.4});let ae=d.createGain();ae.gain.value=.55,j.connect(ae),ae.connect(P),j.connect(Z)}function Xr(h,m,g,y,b,T,R){let B=k*2;h.forEach(function(q){let j=m+q[1]*B,ae=q[2]*B*.95;y===1?Ur(q[0],g,j,ae+.4):ue(q[0],g,j,ae,.07,R),b&&ue(q[0]-12,g*b,j,ae,.06,4.2),T&&bt(qt(q[0]+12)/ln,g*T,Math.max(0,j-d.currentTime),2.2,sn)})}function s3(h){let m=xe%8,g=(xe>>3)%8,y=g%4;m===0&&g===0&&_e++;let b=ap(),T=$t,R=1-.7*dn,B=c==="v",q=Ne===5?pi.hub:1;ln!==q&&m===0&&(ln=q,pe=-1);let j=b.m<2?0:b.halt?pi.dom:(b.m===4||b.m===3&&b.e>.6?pi.epischF:pi.sanftF)[y],ae=ft[j],le=Ki(ae);if(m===0&&j!==pe&&jt(j,h),m===0){let W=b.m<2?1:b.m===2?.85:b.m===3?.9+.25*b.e:b.m===4?.6+.55*b.e:.42;Math.abs(W-gn)>.04&&(gn=W,br(b.m===5?.5:1.1))}if(b.m===0)m===0&&re(le,.04,h);else if(b.m===1)m===0&&(re(le,.06+.08*T,h),ue(ae+12,.02+.014*fn,h,k*7,.3),ue(ae+19,.01+.01*fn,h,k*7,.4));else if(b.m===2||b.m===5){let W=b.m===2&&Ne===3,ke=b.m===5?.5*R:Ne===2?1.1:.74+.035*tt,mt=(.5+.5*T)*ke;m===0&&(ue(ae+12,.022*mt,h,k*7.6,.3,3.6),W&&re(le,(.05+.07*T)*ke,h),B?Xr(pi.sanft[g],h,(.044+.03*T)*ke,0,0,W&&tt>=4?.4:0,3.2):Xr(pi.sanft[g],h,(.052+.03*T)*ke,1,0,0)),B?(T>.1||W)&&wt(ae+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*ke,h):(m%2===0&&pi.tasten[j].forEach(nn=>Ur(nn,(.014+.012*T)*ke*(m===0?1.2:.85),h,k*1.8)),W&&tt>=4&&T>.1&&wt(ae+(m%2?12:0),(.008+.02*T)*ke,h))}else if(b.m===3){let W=b.e,ke=(.5+.5*T)*(1.15+.5*W),mt=1-p(.15,.55,W);m===0||m===4||W>.6&&(m===3||m===6)?re(le,((m===0?.1:.06)+.16*W)*ke,h):b.halt&&re(le,(.05+.5*(W-.72))*ke,h),W>.93&&re(le,(.04+.45*(W-.72))*ke,h+k/2),wt(ae+(m%2?12:0),(.028+.06*W)*ke,h),W>.5&&(Jn((.008+.03*W)*ke,h),W>.8&&Jn((.006+.02*W)*ke,h+k/2)),!B&&m%2===0&&!b.halt&&pi.tasten[j].forEach(nn=>Ur(nn,.02*ke*(m===0?1.2:.85),h,k*1.8)),m===0&&(ue(ae+12,(.03+.03*W)*ke,h,k*7.6,.25,4),b.halt?pi.halt.forEach((nn,Tn)=>ue(nn,(.045+.04*W)*ke*(Tn===2?1:.8),h,k*7.6,.1)):B?(mt>.05&&Xr(pi.sanft[g],h,(.04+.025*T)*mt,0,0,0,3.2),W>.6?Xr(pi.episch[y],h,(.03+.05*W)*ke,0,.5,0):W>.3?Xr(r3(pi.episch[y%2]),h,(.036+.04*W)*ke,0,0,0,4):y%2===0&&Xr([[50,0,1],[55,1,3]],h,(.034+.03*W)*ke,0,0,0,4)):(Xr(pi.sanft[g],h,.056*ke,1,0,0),W>.45?Xr(pi.sanft[g],h,(.02+.05*W)*ke,0,W>.7?.5:0,0):W>.12&&Xr([[pi.sanft[g][0][0]-12,0,2]],h,(.03+.03*W)*ke,0,0,0,4)))}else{let W=b.e,ke=_e===1&&Sn,mt=(.3+.7*T)*(.6+W),nn=[1,0,0,W>.45?.45:0,.6,0,W>.45?.5:0,W>.7?.3:0][m];b.halt?(re(le,(m===0?.2:.06+.3*(W-.5))*mt,h),W>.93&&re(le,(.05+.3*(W-.5))*mt,h+k/2)):nn&&re(le,.34*nn*mt,h),m===0&&(ke||W>.7)&&le-12>=28&&re(le-12,.16*mt,h),wt(ae+(m%2?12:0),(.03+.05*W)*mt,h),W>.55&&wt(ae+12+[0,7,12,7][m%4],(.018+.03*W)*mt,h),W>.8&&wt(ae+(m%2?0:12),(.02+.03*W)*mt,h+k/2),W>.6&&(m%2&&Jn((.01+.03*W)*mt,h),W>.85&&Jn((.008+.02*W)*mt,h+k/2)),!B&&m%2===0&&pi.tasten[j].forEach(Tn=>Ur(Tn,.02*mt,h,k*1.8)),m===0&&(ue(ae+12,(.026+.02*W)*mt,h,k*7.6,.2,4.5),b.halt?pi.halt.forEach((Tn,Yi)=>{ue(Tn,(.045+.035*W)*mt,h,k*7.6,.1),Yi===2&&ue(Tn+12,(.03+.03*W)*mt,h,k*7.6,.1)}):Xr(pi.episch[g],h,(.05+.05*W)*mt,0,ke||W>.5?.55:0,ke||W>.66?.5:0))}xe++}function a3(h,m,g){let y=k*2,b=pi.klang,T=Ki(ft[0]);h==="ring"?(jn(g),Bn(g),xe=0,_e=0,we=g+.03,jt(0,g),pi.tasten&&b.slice(0,6).forEach((R,B)=>Ur(R,.034,g+.03+B*.09,3)),b.slice(0,6).forEach((R,B)=>ue(R,(.06-.004*B)*(pi.tasten?.6:1),g+.02+B*.06,y*4.5,.35,3.8)),re(T,.28,g+.02)):h==="muendung"?(tt=Math.max(tt,Math.min(8,m+1)),ip(g)):h==="zuenden2"?(ln=1,jn(g),Bn(g),tt=0,Ne=3,xe=0,_e=0,we=g+.03,jt(0,g),re(T,.24,g+.02),ue(b[0],.042,g+.02,y*4,.12,4),ue(b[1],.03,g+.02,y*4,.12,4)):h==="bruch"?(jn(g),Bn(g),ln=pi.hub,Ne=5,qn=0,xe=0,_e=0,Sn=!0,we=g+.02,$t=Math.max($t,.8),ct=g+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),[[b[0],.034,5.5],[b[1],.024,5],[b[2],.032,5],[b[3],.026,4.5],[b[4],.024,4]].forEach(R=>ue(R[0],R[1],g+.015,y*3.2,.045,R[2])),T-12>=28&&re(T-12,.2,g+.015),qr(g,.04)):h==="werk"&&(jn(g),Bn(g),qn=m+1,xe=0,_e=0,Sn=!1,we=g+4*y,ct=0,gn=.42,br(.45),jt(0,g),b.forEach((R,B)=>ue(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][B],g+.012,y*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][B])),re(T,.46,g+.012),T-12>=28&&re(T-12,.26,g+.012),pi.glocken.forEach((R,B)=>bt(qt(R)/ln,[.09,.075,.065,.05][B],.015,5)),qr(g,.065))}let ri=!De&&!_t?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Aa.concat(Gl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},op=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],so=-99;function lp(h,m,g,y,b){let T=ri.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],B=g*(m===0?1.25:m===4?1.1:.8);Ur(R,B,y,k*2.4),b>0&&Ur(R+12,B*b*.7,y,k*2)}function Mg(h,m,g,y,b){let T=op[m%4][g];if(T<0||!(y>0))return;let R=ri.tasten[h],B=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];bt(qt(B)/ln,y,Math.max(0,b-d.currentTime),2.6,sn),Ur(B-12,y*(g%4===0?.55:.4),b,k*3)}function o3(h,m){let g=Math.max(m,we);for(;g-k>m+.01;)g-=k;if(g<Xt+k*.9&&(g=Xt+k),g>m+k*6)return;Xt=g;let y=ri.lsg[Math.max(0,Math.min(7,h))],b=Math.max(0,g-d.currentTime);Ur(y,.09,g,1.7),Ur(y-12,.04,g,1.5),bt(qt(y+12)/ln,.075,b,3.2),bt(qt(y+19)/ln,.028,b+k,2.4),h>=7&&bt(qt(y+24)/ln,.03,b+2*k,3.2),re(Ki(ft[pe]||ft[0]),.06,g)}function l3(h){let m=xe%8,g=(xe>>3)%8,y=g%4;m===0&&g===0&&_e++;let b=ap(),T=$t,R=1-.7*dn,B=Ne===5?ri.hub:1;ln!==B&&m===0&&(ln=B,pe=-1);let q=b.m===3&&b.e>.55,j=b.m<2?0:b.halt||q?ri.dom:ri.folge[y],ae=ft[j],le=Ki(ae);if(m===0&&j!==pe&&jt(j,h),m===0){let W=b.m<2?.5:b.m===2?.3:b.m===3?.3+.25*b.e:b.m===4?.32+.28*b.e:.1;Math.abs(W-gn)>.03&&(gn=W,br(b.m===5?.5:1.1))}if(b.m===0)m===0&&re(le,.04,h);else if(b.m===1)m===0&&(re(le,.05+.07*T,h),ue(ae+12,.018+.012*fn,h,k*7,.3,3.4)),m%2===0&&fn>.3&&Ur(ri.tasten[0][(m>>1)%3],.01+.014*fn,h,k*2.4);else if(b.m===2){let W=Ne===3,ke=W?.82+.04*tt:.9,mt=(.6+.4*T)*ke;lp(j,m,(.02+.012*T)*ke,h,0),m===0&&(ue(ae+12,.02*mt,h,k*7.6,.3,3.4),W&&re(le,(.05+.06*T)*ke,h),Xr(ri.mel[g],h,(.056+.028*T)*ke,ri.wie,ri.wie?W&&tt>=4?.35:0:W&&tt>=6?.4:0,ri.wie||W&&tt>=3?.4:.22,3.2)),W&&tt>=2&&wt(ae+(m%2?12:0),(.006+.004*tt+.016*T)*ke,h),W&&tt>=5&&m===4&&re(le,.045*ke,h)}else if(b.m===3){let W=b.e,ke=(.55+.45*T)*(1.15+.75*W)*(ri.wie?1.35:1);if(m===0||m===4||W>.5&&(m===3||m===6)?re(le,((m===0?.12:.07)+.16*W)*ke,h):W>.72&&re(le,(.04+.5*(W-.72))*ke,h),W>.86&&re(le,(.04+.45*(W-.72))*ke,h+k/2),wt(ae+(m%2?12:0),(.03+.06*W)*ke,h),W>.4&&wt(ae+12+[0,7,12,7][m%4],(.012+.035*W)*ke,h),W>.82&&wt(ae+(m%2?0:12),(.02+.03*W)*ke,h+k/2),W>.3&&(Jn((.01+.03*W)*ke,h),W>.6&&Jn((.006+.022*W)*ke,h+k/2)),lp(j,m,(.022+.014*W)*ke,h,W>.3?W:0),!q)m===0&&(ue(ae+12,(.03+.03*W)*ke,h,k*7.6,.25,3.8),Xr(ri.mel[g],h,(.06+.04*W)*ke,ri.wie,ri.wie?0:.3+.5*W,.4,3.4),ri.wie&&W>.15&&Xr(ri.mel[g],h,(.02+.07*W)*ke,0,W>.35?.5:0,0,3.4));else{let mt=Math.min(3,Math.floor((W-.55)/.45*4));if(mt!==rn||m===0&&h-Vt>k*3.5){let nn=mt!==rn,Tn=k*(nn&&m?5:7.5),Yi=ri.steig[mt];rn=mt,Vt=h,ue(Yi,(.065+.045*W)*ke,h,Tn,.1),ue(Yi-12,(.04+.03*W)*ke,h,Tn,.1,4.2),nn&&bt(qt(Yi+12)/ln,.04,Math.max(0,h-d.currentTime),2.4,sn),mt>=2&&ue(ri.halt[0]-12,.04*ke,h,Tn,.12,4),mt===3&&ri.halt.forEach(D3=>ue(D3,.044*ke,h,Tn,.12))}}}else if(b.m===4){let W=b.e,ke=_e===1&&Sn,mt=(.3+.7*T)*(.75+1.25*W),nn=[1,0,0,W>.45?.45:0,.6,0,W>.45?.5:0,W>.7?.3:0][m];b.halt?(re(le,(m===0?.2:.06+.3*(W-.5))*mt,h),W>.93&&re(le,(.05+.3*(W-.5))*mt,h+k/2)):nn&&re(le,.34*nn*mt,h),m===0&&(ke||W>.7)&&le-12>=28&&re(le-12,.16*mt,h),wt(ae+(m%2?12:0),(.03+.05*W)*mt,h),W>.55&&wt(ae+12+[0,7,12,7][m%4],(.018+.03*W)*mt,h),W>.8&&wt(ae+(m%2?0:12),(.02+.03*W)*mt,h+k/2),W>.6&&(m%2&&Jn((.01+.03*W)*mt,h),W>.85&&Jn((.008+.02*W)*mt,h+k/2)),b.halt||lp(j,m,.026*mt,h,.7),m===0&&(ue(ae+12,(.02+.014*W)*mt,h,k*7.6,.2,3.6),b.halt?ri.halt.forEach((Tn,Yi)=>{ue(Tn,(.045+.035*W)*mt,h,k*7.6,.1),Yi===2&&ue(Tn+12,(.03+.03*W)*mt,h,k*7.6,.1)}):Xr(ri.mel[g],h,(.052+.05*W)*mt,0,ke||W>.5?.55:.25,ke||W>.66?.5:.28))}else{let W=p(0,8*k,h-so),ke=(.62+.38*T)*R*(.4+.6*W);Mg(j,g,m,.085*ke,h),m===0&&(ue(ae+12,.019*ke,h,k*7.6,.4,3.2),Ur(ri.tasten[j][0],.032*ke,h,k*6),Ur(ri.tasten[j][2],.022*ke,h,k*6))}q||(rn=-1),xe++}function c3(h,m,g){let y=k*2,b=ri.klang,T=Ki(ft[0]);h==="ring"?(jn(g),Bn(g),xe=0,_e=0,we=g+2*y,jt(0,g),b.slice(1,8).forEach((R,B)=>Ur(R,(ri.wie?.05:.04)+.003*B,g+.03+B*.085,3.2)),bt(qt(b[8])/ln,.055,.03+7*.085,3.4),b.slice(0,5).forEach((R,B)=>ue(R,.034-.003*B,g+.02+B*.06,y*4,.35,3.6)),re(T,.26,g+.02)):h==="muendung"?(tt=Math.max(tt,Math.min(8,m+1)),o3(m,g)):h==="zuenden2"?(ln=1,jn(g),Bn(g),tt=0,Ne=3,xe=0,_e=0,we=g+.03,jt(0,g),re(T,.22,g+.02),ue(b[0],.036,g+.02,y*4,.12,3.8),ue(b[1],.026,g+.02,y*4,.12,3.8)):h==="bruch"?(jn(g),Bn(g),ln=ri.hub,Ne=5,qn=0,xe=0,_e=0,Sn=!0,we=g+.02,$t=Math.max($t,.8),ct=g+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),[[b[0],.034,5],[b[1],.024,4.6],[b[2],.032,4.6],[b[3],.026,4.2],[b[4],.024,4]].forEach(R=>ue(R[0],R[1],g+.015,y*3.2,.045,R[2])),T-12>=28&&re(T-12,.2,g+.015),qr(g,.04)):h==="werk"&&(jn(g),Bn(g),qn=m+1,xe=0,_e=0,Sn=!1,we=g+2*y,ct=0,so=g,gn=.1,br(.45),jt(0,g),b.forEach((R,B)=>ue(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][B],g+.012,y*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][B])),re(T,.46,g+.012),T-12>=28&&re(T-12,.26,g+.012),ri.glocken.forEach((R,B)=>bt(qt(R)/ln,[.09,.075,.065,.05][B],.015,5)),qr(g,.065))}let bg=Math.pow(2,2/12);function u3(h,m){let g=Math.max(m,we);for(;g-k>m+.01;)g-=k;if(g<Xt+k*.9&&(g=Xt+k),g>m+k*6)return;Xt=g;let y=ri.lsg[Math.max(0,Math.min(7,h))],b=Math.max(0,g-d.currentTime);ue(y,.062,g,.9,.025,5),ue(y-12,.03,g,.8,.03,4.4),bt(qt(y+12)/ln,.07,b,2.8),h>=7&&bt(qt(y+19)/ln,.03,b+k,2.6),re(Ki(ft[pe]||ft[0]),.09,g)}function h3(h){let m=xe%8,g=(xe>>3)%8,y=g%4;m===0&&g===0&&_e++;let b=ap(),T=$t,R=1-.7*dn,B=Ne===5&&qn>=2?bg:1;ln!==B&&m===0&&(ln=B,pe=-1);let q=Ne===4&&Fn>.55,j=Ne===5&&b.m===4&&b.halt,ae=Ne===0||Ne===2?0:q||j?1:y,le=ft[ae];if(m===0&&ae!==pe&&jt(ae,h),m===0){let W=Ne<4?.45:Ne===4?.4+.22*Fn:b.m===4?.34+(lt?.32:.22)*b.e:.12;Math.abs(W-gn)>.03&&(gn=W,br(b.m===5?.5:1.1))}if(Ne===0)m===0&&re(41,.04,h);else if(Ne===1)m===0&&(re(le,.07+.1*T,h),ue(le+12,.023+.016*fn,h,k*7,.3),ue(le+19,.011+.01*fn,h,k*7,.4)),T>.12&&wt(le+(m%2?12:0),.02+.035*T,h);else if(Ne===2){let W=p($.ring[0],$.zuend,En);m%2===0&&re(m%4?36:41,.06+.2*W,h),wt(41+(m%2?12:0),.03+.05*W,h),m===0&&ue(60,.04+.03*W,h,k*7,.2)}else if(Ne===3){let W=.86+.035*tt;m===0?re(le,(.14+.1*T)*W,h):m===4&&re(le,(.06+.06*T)*W,h),wt(le+[0,12,7,12][m%4],(.028+.04*T)*W,h),m===0&&(ue(le+12,.02*W,h,k*7.5,.25,3.6),sr(y,h,k*2,(.056+.03*T)*W,g===0||tt>=3,lt&&tt>=6,Aa))}else if(Ne===4){let W=Fn,ke=lt?1.08+.32*W:1;m===0||m===4||W>.5&&(m===3||m===6)?re(le,((m===0?.2:.12)+.14*W)*ke,h):W>.72&&re(36,(.05+.5*(W-.72))*ke,h),W>.84&&re(36,(.04+.45*(W-.72))*ke,h+k/2),wt(le+(m%2?12:0),(.045+.05*W)*ke,h),W>.3&&(Jn(.012+.035*W,h),Jn(.008+.025*W,h+k/2)),lt&&W>.4&&wt(le+12+[0,7,12,7][m%4],(.018+.04*W)*ke,h+k/2);let mt=Math.min(3,Math.floor(W*4));if(mt!==rn||m===0&&h-Vt>k*3.5){let nn=mt!==rn,Tn=k*(nn&&m?5:7.5),Yi=[67,72,74,76][mt];rn=mt,Vt=h,ue(Yi,(.06+.04*W)*ke,h,Tn,.1),lt&&(ue(Yi-12,(.04+.03*W)*ke,h,Tn,.1,4.4),mt>=1&&ue(48,.04*ke,h,Tn,.12,4.6),nn&&re(36,.3*ke,h)),mt===3&&(ue(72,.042*ke,h,Tn,.12),ue(67,.042*ke,h,Tn,.12),ue(60,.036*ke,h,Tn,.12),lt&&ue(79,.03*ke,h,Tn,.12))}}else if(b.m===4){let W=b.e,ke=_e===1&&Sn&&g<4,mt=g<4,nn=(.3+.7*T)*R*(lt?.82+.78*W:.72+.62*W),Tn=[.42,0,0,W>.5?.22:.14,.28,0,.2,W>.7?.24:.1][m];j?(re(36,(m===0?.22:.06+.34*(W-.5))*nn,h),(W>.93||lt)&&re(36,(.04+.3*(W-.5))*nn,h+k/2)):Tn&&re(le,Tn*1.1*nn,h),m===0&&!j&&(ke||W>.7||lt)&&re(le-12,.17*nn,h),wt(le+[0,12,7,12][m%4],(.03+.05*W)*nn,h),W>(lt?.5:.62)&&wt(le+12+[0,7,12,7][m%4],(.016+.03*W)*nn,h+k/2),W>.6&&(m%2&&Jn((.01+.03*W)*nn,h),W>.85&&Jn((.008+.02*W)*nn,h+k/2)),m===0&&(ue(le+12,(.026+.02*W)*nn,h,k*7.5,.2,4.5),lt&&ue(le+19,(.014+.014*W)*nn,h,k*7.5,.25,4.2),j?([60,64,67].forEach(Yi=>ue(Yi,(.045+.035*W)*nn,h,k*7.5,.1)),ue(76,(.03+.03*W)*nn,h,k*7.5,.1),lt&&ue(79,(.024+.02*W)*nn,h,k*7.5,.1)):sr(y,h,k*2,(.05+.042*W)*nn,mt||ke,!mt||ke||lt&&W>.5,mt?Aa:Gl))}else{let W=p(0,8*k,h-so),ke=(.62+.38*T)*R*(.4+.6*W);Mg(ae,g,m,(lt?.078:.068)*ke,h),m===0&&(ue(le+12,.021*ke,h,k*7.6,.4,3.2),ue(le+24,.011*ke,h,k*7.6,.5,3.2))}Ne!==4&&(rn=-1),xe++}function f3(h,m,g){let y=k*2;if(h==="ring")ri.klang.slice(0,6).forEach((b,T)=>Ur(b,.034,g+.03+T*.09,3)),ri.klang.slice(0,6).forEach((b,T)=>ue(b,(.05-.004*T)*.7,g+.02+T*.06,y*4,.35,3.8)),re(41,.26,g+.02);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),u3(m,g);else if(h==="zuenden2")ln=1,jn(g),Bn(g),tt=0,Ne=3,xe=0,_e=0,we=g+.03,$t=Math.max($t,.7),ct=g+4*y,re(29,.28,g+.02);else if(h==="bruch"){let b=g+(lt?4:2)*y;if(ln=1,jn(g),Bn(g),Ne=5,qn=0,xe=0,_e=0,Sn=!0,we=b,$t=Math.max($t,lt?.85:.8),ct=b+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),!lt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ue(T[0],T[1],g+.015,y*2.3,.045,T[2])),re(41,.3,g+.015),re(41,.15,g+y),wt(41,.07,g+y),re(48,.2,g+1.5*y),wt(48,.08,g+1.5*y),re(48,.25,g+1.75*y),wt(53,.09,g+1.75*y),Ta(.035,g+.9*y,1.05*y);else{gn=.66,br(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ue(R[0],R[1],g+.015,y*1.8,.045,R[2])),re(41,.34,g+.015),re(29,.22,g+.015),qr(g,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let B=g+R[1]*y;ue(R[0],R[3],B,R[2]*y*.95,.04,4.6),ue(R[0]-12,R[3]*.6,B,R[2]*y*.95,.05,4.6),re(R[0]===60?36:41,.2+.06*R[1],B),wt(R[0]-24,.07,B)}),ue(53,.04,g+2*y,y*.95,.05,5),ue(41,.04,g+2*y,y*.95,.05,5.5);let T=g+3*y;jt(1,T),ue(72,.09,T,y*.98,.04,4.4),ue(60,.05,T,y*.98,.05,4.6),[36,48,55,64].forEach(R=>ue(R,.04,T,y*.98,.05,5));for(let R=0;R<4;R++)re(36,.14+.07*R,T+R*k/2),wt(36+(R%2?12:0),.06+.012*R,T+R*k/2);Ta(.04,T+.05,y*.9)}}else h==="werk"&&(jn(g),Bn(g),qn=m+1,ln=m?bg:1,xe=0,_e=0,Sn=!1,we=g+2*y,ct=0,so=g,gn=.12,br(.45),jt(0,g),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(b=>ue(b[0],b[1]*(lt?1.12:1),g+.012,y*2.6,.04,b[2])),re(41,.42,g+.012),re(29,.22,g+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(b=>bt(qt(b[0])/ln,b[1],.015,4.5)),qr(g,.06))}let ar=Me?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Aa.concat(Gl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][tn-1]:null;function yr(h,m,g){let y=ar.pc[h],b=[];for(let T=m;T<=g;T++)y.indexOf((T%12+12)%12)>=0&&b.push(T);return b}function Sg(h,m,g,y){let b=ar.pc[h];return yr(h,m,g).filter(T=>T>=50||(T%12+12)%12===b[0]||(T%12+12)%12===b[2]).slice(0,y)}function Zr(h,m,g,y,b){if(sn.length>80){let nn=d?d.currentTime:0;sn=sn.filter(Tn=>Tn.bis>nn)}if(!Ie||me||!(m>0))return;m*=1.5;let T=Ae(g),R=qt(h),B=b||.25,q=Math.max(.4,y||2),j=d.createGain();j.gain.setValueAtTime(1e-4,T),j.gain.linearRampToValueAtTime(m,T+B),j.gain.setTargetAtTime(1e-4,T+q,.4);let ae=d.createBiquadFilter();ae.type="lowpass",ae.frequency.value=Math.min(2800,R*5),ae.Q.value=.3;let le=d.createBiquadFilter();le.type="peaking",le.frequency.value=780,le.Q.value=1.4,le.gain.value=7;let W=d.createBiquadFilter();W.type="peaking",W.frequency.value=1180,W.Q.value=1.8,W.gain.value=5,ae.connect(le),le.connect(W),W.connect(j),(u?[-7,7]:[-10,0,10]).forEach(function(nn){let Tn=d.createOscillator(),Yi=d.createGain();Tn.type="sawtooth",Tn.frequency.value=R,Tn.detune.value=nn,Yi.gain.value=u?.5:.36,Tn.connect(Yi),Yi.connect(ae),Tn.start(T),Tn.stop(T+q+1.8)});let ke=d.createGain();j.connect(ke),sn.push({g:ke,von:T,bis:T+q+1.8});let mt=d.createGain();mt.gain.value=.45,ke.connect(mt),mt.connect(P),ke.connect(Z)}function or(h,m){if(!Ie||me||!(h>0))return;h*=1.5;let g=Ae(m),y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.value=qt(ar?ar.tr:29),b.gain.setValueAtTime(1e-4,g),b.gain.exponentialRampToValueAtTime(h,g+.006),b.gain.exponentialRampToValueAtTime(1e-4,g+.95);let T=d.createGain();T.gain.value=.3,y.connect(b),b.connect(P),b.connect(T),T.connect(Z),y.start(g),y.stop(g+1);let R=d.createBufferSource(),B=d.createBiquadFilter(),q=d.createGain();R.buffer=Dr,B.type="lowpass",B.frequency.value=520,B.Q.value=.6,q.gain.setValueAtTime(h*.9,g),q.gain.exponentialRampToValueAtTime(1e-4,g+.28),R.connect(B),B.connect(q),q.connect(P),q.connect(T),R.start(g),zr(b,g,g+1),zr(q,g,g+.3)}function Br(h,m,g,y){if(!Ie||me||!(h>0))return;let b=Ae(m),T=g||2.6,R=d.createBufferSource(),B=d.createBiquadFilter(),q=d.createBiquadFilter(),j=d.createGain();R.buffer=Fr,R.loop=!0,B.type="highpass",B.frequency.value=3e3,q.type="lowpass",q.frequency.value=8e3,j.gain.setValueAtTime(1e-4,b),y?(j.gain.exponentialRampToValueAtTime(h,b+y),j.gain.exponentialRampToValueAtTime(1e-4,b+y+.08)):(j.gain.exponentialRampToValueAtTime(h,b+.012),j.gain.exponentialRampToValueAtTime(1e-4,b+T)),R.connect(B),B.connect(q),q.connect(j),j.connect(P),j.connect(Z),R.start(b),R.stop(b+(y?y+.2:T+.1)),zr(j,b,b+(y||T))}function Ra(h,m,g,y){if(!Ie||me||!(m>0))return;m*=2;let b=Ae(g),T=qt(h),R=d.createGain(),B=d.createBiquadFilter();R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.006),R.gain.exponentialRampToValueAtTime(m*.25,b+.11),R.gain.exponentialRampToValueAtTime(1e-4,b+k*.9),B.type="lowpass",B.Q.value=2,B.frequency.value=Math.min(3e3,500+2400*(y||.3)),B.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(ae){let le=d.createOscillator(),W=d.createGain();le.type=ae[0],le.frequency.value=T,le.detune.value=ae[1],W.gain.value=ae[2],le.connect(W),W.connect(B),le.start(b),le.stop(b+k+.1)});let q=d.createGain();q.gain.value=.5,R.connect(q),q.connect(P);let j=d.createGain();j.gain.value=.5,R.connect(j),j.connect(Z),zr(R,b,b+k)}function wg(h,m,g){let y=d.createBufferSource(),b=d.createBiquadFilter(),T=d.createGain();y.buffer=Fr,y.loop=!0,b.type="bandpass",b.frequency.value=1500,b.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(g,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),y.connect(b),b.connect(T),T.connect(P),T.connect(Z),y.start(h),y.stop(m+.15)}function d3(h,m){let g=we;for(;g-k>m+.14;)g-=k;for(;g<m+.14;)g+=k;if(g<Xt+2*k&&(g=Xt+2*k),g>m+6*k)return;Xt=g;let y=Math.max(0,xe+Math.round((g-we)/k)),b=Ne===3?(y>>3)%4:pe>=0&&pe<4?pe:0,T=yr(b,55,86),R=T[Math.min(T.length-1,h)],B=ft[b],q=ar.stil;wg(m,g,.028+.004*h),re(Ki(B),.1+.01*h,g),q!=="weite"&&or(.08+.012*h,g),Zr(R,.05+.004*h,g,k*6,.03),Zr(R-12,.024,g,k*6,.05),ue(R,.03+.003*h,g,k*3,.05,3),q==="trailer"&&ue(Ki(B)+12,.05,g,k*2.5,.03,3.4),q==="puls"&&(Ra(R,.05,g,.6),Ra(R-12,.035,g+k,.4)),qr(g,.012+.002*h)}function ao(h,m,g,y,b,T){let R=ar.stil;if(R==="trailer")wt(y+12+L0[m],b*np[m],h),T&&wt(y+12+L0[m],b*.5,h+k/2);else if(R==="puls"){let B=yr(g,57,76),q=.25+Math.min(.45,b*8);Ra(B[[0,1,2,1,3,2,1,2][m]%B.length],b*(m%4===0?1.25:1),h,q),T&&Ra(B[[2,3,1,3,4,3,2,0][m]%B.length],b*.7,h+k/2,q)}else R==="weite"?(wt(y+[12,19,24,19][m%4],b*.9,h),T&&m%2===0&&wt(y+24,b*.4,h+k/2)):(wt(y+[0,12,7,12][m%4],b,h),T&&wt(y+12+[0,7,12,7][m%4],b*.55,h+k/2))}function Eg(h,m,g,y,b){let T=k*2;ar.mel[h%8].forEach(function(R){let B=m+R[1]*T,q=R[2]*T*.95,j=R[0]+ar.okt;ue(j,g,B,q,.06,ar.hf),y&&ue(j-12,g*y,B,q,.06,4.2),b&&ue(j+12,g*b,B,q,.08,3),ar.stil==="puls"&&b&&Ra(R[0],g*.5,B,.5)})}function p3(h,m,g,y,b,T){let R=.8+.03*tt,B=Ki(b);if(m===0?re(B,(.12+.08*T)*R,h):m===4&&tt>=2&&re(B,(.05+.05*T)*R,h),tt>=4&&m===0&&or(.08*R,h),tt>=6&&m===4&&or(.05*R,h),ao(h,m,y,b,(.012+.0035*tt+.014*T)*R,tt>=5),tt>=6&&m%2&&Jn(.008+.002*tt,h),m===0){let q=yr(y,55,86),j=Math.min(tt,u?3:6);for(let ae=Math.max(0,tt-j);ae<tt;ae++)Zr(q[Math.min(q.length-1,ae)],.012+.0015*tt,h,k*7.6,.2);ue(b+12,.018*R,h,k*7.5,.25,3.4),Eg(g,h,(.042+.022*T)*R,tt>=7?.4:0,0)}}function m3(h,m,g){let y=ar.dom,b=ft[y],T=Ki(b),R=1+.7*g,B=ar.stil;if((m%2===0||g>.35)&&re(T,((m===0?.16:m%2?.05:.09)+.14*g)*R,h),g>.62&&re(T,(.03+.3*(g-.62))*R,h+k/2),g>.86&&(re(T,(.03+.3*(g-.62))*R,h+k/4),re(T,(.03+.3*(g-.62))*R,h+3*k/4)),(m===0||g>.3&&m===4||g>.7&&m%2===0)&&or((.1+.14*g)*R,h),wt(b+(m%2?12:0),(.03+.05*g)*R,h),g>.3&&wt(b+12+[0,7,12,7][m%4],(.014+.035*g)*R,h+k/2),B==="puls"){let j=yr(y,57,76);Ra(j[m%j.length],(.02+.04*g)*R,h,.3+.6*g),g>.4&&Ra(j[(m+2)%j.length],(.015+.03*g)*R,h+k/2,.3+.6*g)}g>.25&&(Jn((.008+.03*g)*R,h),g>.55&&Jn((.006+.022*g)*R,h+k/2));let q=Math.min(3,Math.floor(g*4));if(q!==rn||m===0&&h-Vt>k*3.5){let j=q!==rn,ae=k*(j&&m?5:7.5),le=ar.steig[q];rn=q,Vt=h,ue(le,(.055+.04*g)*R,h,ae,.08,3.6),ue(le-12,(.035+.03*g)*R,h,ae,.08,4),j&&(re(T,.22*R,h),or(.16*R,h))}m===0&&(yr(y,55,84).slice(0,u?3:6).forEach((j,ae)=>Zr(j,(.014+.03*g)*(1-.06*ae),h,k*7.8,.15)),ue(b,(.03+.03*g)*R,h,k*7.6,.1,4.2),g>.5&&Br(.008+.045*(g-.5),h,0,k*7.9))}function g3(h,m,g,y,b,T){let R=ft[y],B=Ki(R),q=ar.stil,j=(.6+.4*$t)*(1.05+.6*b)*(T?1.2:1),ae=q==="puls"?[1,0,.75,0,1,0,.75,0]:q==="trailer"?[1,0,0,.6,0,0,.8,0]:q==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];ae[m]&&or(.16*ae[m]*j,h),q==="trailer"&&b>.7&&m===7&&(or(.07*j,h),or(.1*j,h+k/2));let le=[.32,0,0,.12,.22,0,.16,.1][m];q==="puls"?m%4===2&&re(B,.12*j,h):le&&re(B,le*j,h),m===0&&B-12>=28&&re(B-12,(T?.2:.12)*j,h),ao(h,m,y,R,(.03+.03*b)*j,!0),(q==="puls"||b>.6)&&m%2&&Jn((.01+.02*b)*j,h),m===0&&(yr(y,55,84).slice(0,u?3:6).forEach((W,ke)=>Zr(W,(.018+.022*b)*j*(1-.06*ke),h,k*7.8,.12)),ue(R,(.035+.02*b)*j,h,k*7.6,.1,4.4),ue(R+7,(.02+.012*b)*j,h,k*7.6,.12,4),q==="trailer"&&g%2===0&&ue(B,.05*j,h,k*3,.03,3.2),Eg(g,h,(.055+.035*b)*j,.55,b>.55||T?.3:0),g%4===0&&Br((T&&g===0?.045:.02)*j,h,2.4)),m===6&&g%4===3&&Br(.012+.02*b,h,0,k*1.9)}function v3(h,m,g,y,b){let T=p(0,8*k,h-so),R=(.62+.38*$t)*(1-.7*dn)*(.4+.6*T),B=op[g%4][m];if(B>=0){let q=yr(y,74,92);bt(qt(q[B%q.length])/ln,.055*R,Math.max(0,h-d.currentTime),2.6,sn)}m===0&&(ue(b+12,.018*R,h,k*7.6,.4,3.2),yr(y,60,72).slice(0,3).forEach(q=>Zr(q,.011*R,h,k*7.6,.5))),ar.stil==="puls"&&m%2===0&&Ra(yr(y,57,70)[(m>>1)%3],.012*R,h,.2)}function x3(){let h=En;if(h<$.werk1[0]-.01?qn=0:h>$.werk2[1]+.012?qn=2:h>$.werk1[1]+.012?qn=h<$.werk2[0]-.01?1:Math.max(1,qn):qn=Math.min(1,qn),Ne<4)return{m:Ne,e:0,bau:-1};if(Ne===4)return{m:3,e:Fn,bau:Fn};if(qn===0){let m=x((h-We)/(rp-We),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(qn===1&&h>$.werk1[2]){let m=x((h-$.werk1[2])/(sp-$.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let cp=-1;function _3(h){let m=x3();xe%8===0&&m.m===6&&cp===5&&(xe=0,_e=0,or(.2,h),re(Ki(ft[0]),.2,h),Br(.03,h,2.4)),cp=m.m;let g=xe%8,y=(xe>>3)%8,b=y%4,T=$t;g===0&&y===0&&_e++,ln!==1&&g===0&&(ln=1,pe=-1);let R=Ne===0||Ne===2?0:m.bau>=0?ar.dom:b,B=ft[R];if(g===0){let q=Ne<3?.4:Ne===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(q-gn)>.03&&(gn=q,br(m.m===5?.5:1.1))}if(g===0&&R!==pe&&jt(R,h),Ne===0)g===0&&re(Ki(ft[0]),.04,h);else if(Ne===1)g===0&&(re(Ki(B),.06+.08*T,h),ue(B+12,.02+.014*fn,h,k*7,.3,3.2),Zr(B+24,.008+.01*fn,h,k*7.6,.5)),T>.12&&g%2===0&&wt(B+12,.015+.025*T,h);else if(Ne===2){let q=p($.ring[0],$.zuend,En),j=ft[ar.dom];g%2===0&&re(Ki(g%4?j:B),.06+.18*q,h),wt(B+(g%2?12:0),.025+.045*q,h),g===0&&(ue(B+19,.035+.03*q,h,k*7,.2,3.2),Zr(B+24,.012+.015*q,h,k*7.6,.4))}else Ne===3?p3(h,g,y,R,B,T):m.bau>=0?m3(h,g,m.bau):m.m===4||m.m===6?g3(h,g,y,R,m.e,_e===1&&Sn&&y<4):v3(h,g,y,R,B);m.bau<0&&(rn=-1),xe++}function y3(h,m,g){let y=k*2,b=ar.stil,T=ft[0],R=Ki(T),B=R-12>=28?R-12:R;if(h==="ring")yr(0,T+12,T+36).slice(0,6).forEach((q,j)=>{ue(q,.032-.003*j,g+.02+j*.07,y*3.5,.3,3.4),Zr(q+12,.022,g+.05+j*.09,y*3.5,.4)}),re(R,.24,g+.02),qr(g+.02,.02);else if(h==="muendung")tt=Math.max(tt,Math.min(8,m+1)),d3(Math.min(7,m),g);else if(h==="zuenden2")ln=1,jn(g),Bn(g),tt=0,Ne=3,xe=0,_e=0,we=g+.03,$t=Math.max($t,.7),ct=g+4*y,re(B,.28,g+.02),or(.16,g+.02);else if(h==="bruch"){let q=b==="puls"?1:b==="trailer"?2:4,j=g+q*y,ae=g+.015;if(ln=1,jn(g),Bn(g),Ne=5,qn=0,xe=0,_e=0,Sn=!0,we=j,$t=Math.max($t,.85),ct=j+8*y,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),gn=.6,br(.25),Sg(0,B,T+40,u?7:10).forEach((le,W)=>ue(le,W<2?.042:.03,ae,y*Math.max(1.6,q*.95),.04,le<50?5:4)),yr(0,T+12,T+40).slice(0,u?4:7).forEach(le=>Zr(le,.03,ae,y*Math.max(1.5,q*.95),.04)),or(.5,ae),re(R,.36,ae),B!==R&&re(B,.24,ae),Br(.07,ae,3.4),qr(g,.05),b==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(W){let ke=g+W[1]*y;ue(W[0],W[3],ke,W[2]*y*.95,.04,4.6),ue(W[0]-12,W[3]*.6,ke,W[2]*y*.95,.05,4.6),re(W[0]===60?36:41,.2+.06*W[1],ke),or(.12+.04*W[1],ke)});let le=g+3*y;jt(1,le),ue(72,.09,le,y*.98,.04,4.4),ue(60,.05,le,y*.98,.05,4.6),[36,48,55,64].forEach(W=>ue(W,.04,le,y*.98,.05,5)),yr(1,55,79).forEach(W=>Zr(W,.022,le,y*.98,.06));for(let W=0;W<4;W++)re(36,.14+.07*W,le+W*k/2),wt(36+(W%2?12:0),.06+.012*W,le+W*k/2);Br(.05,le+.02,0,y*.95)}else if(b==="trailer"){[R,R+7,R+12].forEach(le=>ue(le,.06,ae,y*1.9,.05,3));for(let le=0;le<4;le++)or(.1+.05*le,g+y+le*k/2),re(R,.1+.05*le,g+y+le*k/2);Br(.05,g+y,0,y*.97)}else if(b==="puls")yr(0,57,76).slice(0,2).forEach((le,W)=>Ra(le,.05,g+y/2+W*k/2,.7)),or(.14,g+y/2),Br(.035,g+.1,0,y*.85);else{for(let le=0;le<18;le++)re(R,.05+.016*le,g+y+le*k/3);ue(T+12,.05,g+y,y*3,.3,4),ue(T+19,.04,g+y,y*3,.3,4),Br(.06,g+y,0,y*2.97)}}else if(h==="werk"){jn(g),Bn(g),qn=m+1,ln=1,xe=0,_e=0,Sn=!1,we=g+2*y,ct=0,so=g,gn=.12,br(.45),rn=-1,cp=5,jt(0,g);let q=g+.012;Sg(0,T,T+40,u?7:10).forEach(j=>ue(j,.03,q,y*2.6,.04,j<50?5:3.8)),yr(0,T+12,T+36).slice(0,u?3:5).forEach(j=>Zr(j,.022,q,y*2.2,.04)),or(.42,q),re(R,.36,q),B!==R&&re(B,.2,q),Br(.05,q,3),yr(0,76,92).slice(0,4).forEach((j,ae)=>bt(qt(j)/ln,[.08,.066,.056,.045][ae],.015,4.5)),qr(g,.06)}}let Mr=1,nu=0,Fs=null,up=0,D0=null,F0=null,hp=0,fp=0,Tg=0,Kr=0,oo=0,Wo=-1,qo=0,M3=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Ag=.585,b3=2,Rg=.5,z0=.65;function dp(h,m,g){let y=M3[h],b=[];for(let T=m;T<=g;T++)y.indexOf(T%12)>=0&&b.push(T);return b}function S3(){let h=d.createBufferSource(),m=d.createBiquadFilter(),g=d.createBiquadFilter(),y=d.createGain();Fs=d.createGain(),Fs.gain.value=0,h.buffer=Fr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,g.type="lowpass",g.frequency.value=420,h.connect(m),m.connect(g),g.connect(Fs);let b=d.createBiquadFilter(),T=d.createGain();b.type="bandpass",b.frequency.value=520,b.Q.value=.5,T.gain.value=.22,h.connect(b),b.connect(T),T.connect(Fs),y.gain.value=.3,Fs.connect(P),Fs.connect(y),y.connect(Z),h.start();let R=B=>{let q=d.createGain(),j=d.createBiquadFilter(),ae=d.createGain();return q.gain.value=0,j.type="lowpass",j.frequency.value=420,j.Q.value=.4,j.connect(q),B.forEach((le,W)=>(u?[0]:[-6,6]).forEach(ke=>{let mt=d.createOscillator(),nn=d.createGain();mt.type="sawtooth",mt.frequency.value=le,mt.detune.value=ke,nn.gain.value=[.5,.42,.3][W]*(u?1.6:1),mt.connect(nn),nn.connect(j),mt.start()})),ae.gain.value=.5,q.connect(ae),ae.connect(P),q.connect(Z),q.tp=j,q};D0=R([73.42,110,146.83]),F0=R([65.41,98,130.81])}function w3(h,m,g){g>.03&&(g>.25||performance.now()-gd<260)?nu=0:nu+=h;let y=nu<.45||m<ct?1:0;Mr+=(y-Mr)*(1-Math.exp(-h*(y>Mr?14:2.6))),!y&&Mr<.02&&(Mr=0);{let B=Mr<.5?1:0;B!==ba&&(ba=B,!Be&&Ie&&P.gain.setTargetAtTime(Ti(),m,B?.9:.22))}let b=En;b<$.werk1[0]-.01?qn=0:b>$.werk2[1]+.012?qn=2:b>$.werk1[1]+.012?qn=b<$.werk2[0]-.01?1:Math.max(1,qn):qn=Math.min(1,qn);let T=0;if(Kr=0,oo=0,Ne===3?T=tt>=6?.1*(tt-5):0:Ne===4?T=.3+.7*Fn:Ne===5&&(qn===0?(oo=x((b-Ag)/(rp-Ag),0,1),oo>0&&(Kr=1)):qn===1?b<=$.werk1[2]?Kr=2:(Kr=1,oo=x((b-$.werk1[2])/(sp-$.werk1[2]),0,1)):Kr=2,Kr===1&&(T=.8*oo)),Tg=T,!Fs&&Fr&&S3(),Fs){let B=Math.pow(T,1.4)*Mr;Math.abs(B-up)>.006&&(up=B,Fs.gain.setTargetAtTime(b3*B*(M>=3?.35:1),m,.1));let q=M>=3?0:1,j=Ne===4?Math.pow(x((Fn-.15)/.85,0,1),1.2)*Mr*q:0,ae=Kr===1?Math.pow(oo,1.3)*Mr*q:0;Math.abs(j-hp)>.006&&(hp=j,D0.gain.setTargetAtTime(Rg*j,m,.09),D0.tp.frequency.setTargetAtTime(420+830*j,m,.09)),Math.abs(ae-fp)>.006&&(fp=ae,F0.gain.setTargetAtTime(Rg*.85*ae,m,.09),F0.tp.frequency.setTargetAtTime(420+700*ae,m,.09))}let R=Kr===2?.5:.4+.6*Mr;Math.abs(R-gn)>.04&&(gn=R,br(.8))}function E3(h,m,g){let y=k/2;we<g-.5&&Go(g);let b=we+Math.round((g+m-we)/y)*y;for(;b<g+.004;)b+=y;b<Xt+k&&(b=Xt+k),Xt=b,tt=Math.max(tt,Math.min(8,h+1));let T=Math.max(0,xe+Math.round((b-we)/k)),R=Ne===3?(T>>3)%4:pe>=0&&pe<4?pe:0,B=dp(R,55,86),q=B[Math.min(B.length-1,h)],j=ft[R];return b-g>.07&&wg(g,b,.02+.003*h),re(Ki(j),.1+.01*h,b),or(.08+.012*h,b),Zr(q,.05+.004*h,b,k*6,.03),Zr(q-12,.024,b,k*6,.05),ue(q,.03+.003*h,b,k*3,.05,3),qr(b,.012+.002*h),b-g}function T3(h){let m=xe%8,g=(xe>>3)%4;m===0&&g===0&&_e++;let y=h<ct?1:Mr;if(_r!=="aus"&&Ne===5&&(y<=.08||yg(h,m,g,y))){xe++;return}if(Ne===5&&Kr){A3(h,m,y),xe++;return}Wo=-1,qo=0;let b=Fn,T=Ne===0||Ne===2||Ne===4&&b>.2,R=T?0:g,B=ft[R],q=$t,j=1-.7*dn;if(y<.03){Ne!==4&&(rn=-1),xe++;return}if(m===0&&R!==pe&&jt(R,h),Ne===0)m===0&&re(38,.04*y,h);else if(Ne===1)m===0&&(re(B,(.07+.1*q)*y,h),ue(B+12,(.023+.016*fn)*y,h,k*7,.3)),q>.12&&wt(B+(m%2?12:0),(.02+.035*q)*y,h);else if(Ne===2){let ae=p($.ring[0],$.zuend,En);m%2===0&&re(m%4?45:38,(.06+.2*ae)*y,h),wt(38+(m%2?12:0),(.03+.05*ae)*y,h),m===0&&ue(57,(.04+.03*ae)*y,h,k*7,.2)}else if(Ne===3)m===0?re(B,(.16+.1*q)*y,h):m===4?re(B,(.07+.06*q)*y,h):(tt>=6&&m===6||tt>=7&&m===3||tt>=8&&(m===2||m===7))&&re(B,(.045+.012*(tt-5)+.04*q)*y,h),wt(B+(m%2?12:0),(.03+.04*q)*y,h),m===0&&tt>=3&&ue(B+12,(.01+.002*tt)*y,h,k*7.5,.3),m===0&&tt>=[1,3,5,7][g]&&sr(g,h,k*2,(.05+.03*q+.004*tt)*y,tt>=7);else if(Ne===4){let ae=(.9+.7*b)*y;m===0||m===4||b>.15&&(m===3||m===6)?re(B,((m===0?.2:.12)+.14*b)*ae,h):b>.3&&re(38,z0*(.05+.3*(b-.3))*ae,h),b>.55&&re(38,z0*(.04+.4*(b-.55))*ae,h+k/2),wt(B+(m%2?12:0),(.045+.05*b)*ae,h),b>.45&&wt(B+12+(m%2?0:7),(.012+.03*b)*ae,h+k/2),M>=3&&(Pg(b>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(b,1.2))*y,h),M===5&&b>.45&&Ca(50,(.03+.3*(b-.45))*y,h+k/2)),b>.3&&(Jn((.008+.02*b)*y,h),Jn((.005+.015*b)*y,h+k/2));let le=Math.min(3,Math.floor(b*4));if(le!==rn||m===0&&h-Vt>k*3.5){let W=le!==rn;rn=le,Vt=h,ue([69,72,74,76][le],(.06+.04*b)*ae,h,k*(W&&m?5:7.5),.1),ue([57,60,62,64][le],(.03+.025*b)*ae,h,k*(W&&m?5:7.5),.1,4),le===3&&(ue(64,.05*ae,h,k*7.5,.12),ue(57,.05*ae,h,k*7.5,.12))}}else if(M>=3)L3(h,m,g,y);else{let ae=(.25+.75*q)*j*y,le=[.4,0,0,.16,.28,0,.2,0][m],W=_e===1&&Sn;le&&(dn<.6||m===0)&&re(B,le*ae,h),W&&m===0&&re(B-12,.19*ae,h),dn<.6&&wt(B+(m%2?12:0),(.03+.05*q)*j*y,h),m===0&&(_e%2===1&&dn<.5?sr(g,h,k*2,(.05+.05*q)*j*y,!0,W):ue(B+24,(.035+.02*q)*j*y,h,k*7.5,.25)),_e%2===0&&(m===2||m===5)&&dn<.6&&bt(Ze[4+xe*3%6],.03*ae,Math.max(0,h-d.currentTime),2)}Ne!==4&&(rn=-1),xe++}function A3(h,m,g){let y=xe>>3,b=$t;if(Kr===1){if(qo=0,g<.03)return;let le=oo;g*=.85+.75*le,Wo<0&&(Bn(h),jt(3,h)),m%4===0?re(36,((m===0?.15:.09)+.13*le)*g,h):(m%2===0?le>.15:le>.4)&&re(36,z0*(.035+.15*le)*g,h),le>.55&&re(36,z0*(.035+.4*(le-.55))*g,h+k/2),wt(36+(m%2?12:0),(.035+.05*le)*g,h),le>.35&&wt(48+(m%2?0:7),(.012+.03*le)*g,h+k/2),M>=3&&(Pg(le>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(le,1.2))*g,h),M===5&&le>.45&&Ca(50,(.03+.25*(le-.45))*g,h+k/2));let W=qn?[67,69,70,72]:[62,64,65,67],ke=Math.min(3,Math.floor(le*4));if(ke!==Wo||m===0&&h-Vt>k*3.5){let mt=ke!==Wo,nn=k*(mt&&m?5:7.5);Wo=ke,Vt=h,ue(W[ke],(.05+.035*le)*g,h,nn,.1),ue(W[ke]-12,(.03+.02*le)*g,h,nn,.1,4),ue(48,(.03+.02*le)*g,h,nn,.15,4)}return}Wo=-1,m===0&&(Mr<.5&&h>=ct?qo++:qo=0);let T=Math.max(g,1-p(8,16,qo)),R=p(0,8*k,h-so),B=1.35*(.7+.3*b)*(1-.6*dn)*(.45+.55*R)*T;if(B<.02)return;let q=[2,3,0,1][y%4],j=ft[q],ae=(y>>2)%4;if(m===0&&(q!==pe&&jt(q,h),ue(j+12,.02*B,h,k*7.6,.4,3.2),ue(j+19,.011*B,h,k*7.6,.5,3),y%2===0&&re(Ki(j),.045*B,h)),ae%2===0){let le=op[(y+ae)%4][m];if(le>=0){let W=dp(q,74,92);bt(qt(W[le%W.length])/ln,.05*B,Math.max(0,h-d.currentTime),2.6,sn)}}else m===0&&(ae===1?Aa:Gl)[y%4].forEach(le=>bt(qt(le[0]+12)/ln,.055*B,Math.max(0,h+le[1]*k*2-d.currentTime),3,sn))}function R3(h,m,g){if((h==="bruch"||h==="werk")&&(Fs&&([Fs,D0,F0].forEach(R=>{R.gain.cancelScheduledValues(g),R.gain.setTargetAtTime(0,g,.025)}),up=hp=fp=0),Wo=-1,nu=0),h==="muendung")return tt=Math.max(tt,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let R=k*2,B=g+2*R,q=g+.015,j=M===4;if(jn(g),Bn(g),Ne=5,xe=0,_e=0,Sn=!0,we=B,$t=Math.max($t,.8),ct=B+8*R,rn=-1,hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(j?2:0,g),(j?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((ae,le)=>ue(ae,.052-.003*le,q,R*1.3,.03,3.6)),re(j?41:38,.34,q),or(.4,q),Br(.05,q,3),M===3)[62,64,65,67,69,70,72,74].forEach((ae,le)=>wt(ae,.045+.006*le,g+R+le*k/4)),re(45,.2,g+1.5*R),re(45,.25,g+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(ae=>{ue(ae[0],.06,g+ae[1]*R,k*.9,.03,3.4),Ca(48,.12+.05*ae[1],g+ae[1]*R)});else for(let ae=0;ae<8;ae++)Ca(ae<4?43:50,.07+.025*ae,g+R+ae*k/4);return Ta(.03,g+.9*R,1.05*R),!0}if(h!=="werk")return!1;let y=k*2,b=g+.012,T=m?.95:.87;return jn(g),Bn(g),qn=m+1,Kr=2,xe=0,_e=0,Sn=!1,we=g+2*y,$t=Math.max($t,.6),ct=g+6*y,so=g,qo=0,jt(2,g),gn=.5,br(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ue(R[0],R[1]*T,b,y*(M>=3?1.5:2.6),.04,R[2])),re(41,.4*T,b),M<3&&re(29,.22*T,b),or(.4*T,b),M>=3&&Br(.04*T,b,2.6),[77,81,84,89].forEach((R,B)=>bt(qt(R)/ln,[.085,.07,.06,.045][B]*T,.015,4.5)),qr(g,.055),!0}function Ca(h,m,g){if(!Ie||me||!(m>0))return;m*=1.4;let y=Ae(g),b=qt(h),T=d.createOscillator(),R=d.createGain();T.type="sine",T.frequency.value=b,R.gain.setValueAtTime(1e-4,y),R.gain.exponentialRampToValueAtTime(m,y+.004),R.gain.exponentialRampToValueAtTime(1e-4,y+.42);let B=d.createGain();B.gain.value=.35,T.connect(R),R.connect(P),R.connect(B),B.connect(Z),T.start(y),T.stop(y+.45);let q=d.createBufferSource(),j=d.createBiquadFilter(),ae=d.createGain();q.buffer=Dr,j.type="bandpass",j.frequency.value=Math.min(1400,b*4),j.Q.value=.8,ae.gain.setValueAtTime(m*.8,y),ae.gain.exponentialRampToValueAtTime(1e-4,y+.12),q.connect(j),j.connect(ae),ae.connect(P),ae.connect(B),q.start(y),zr(R,y,y+.45),zr(ae,y,y+.15)}function Wl(h,m,g){if(!Ie||me||!(m>0))return;m*=3;let y=Ae(g),b=qt(h),T=d.createGain(),R=d.createBiquadFilter(),B=d.createBiquadFilter();T.gain.setValueAtTime(1e-4,y),T.gain.exponentialRampToValueAtTime(m,y+.006),T.gain.exponentialRampToValueAtTime(1e-4,y+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,b*9),R.Q.value=.7,B.type="highpass",B.frequency.value=140,R.connect(B),B.connect(T),[[b,.55,-4],[b,.4,5],[b*2,.25,0]].forEach(function(ae){let le=d.createOscillator(),W=d.createGain();le.type="sawtooth",le.frequency.value=ae[0],le.detune.value=ae[2],W.gain.value=ae[1],le.connect(W),W.connect(R),le.start(y),le.stop(y+.22)});let q=d.createGain();q.gain.value=.6,T.connect(q),q.connect(P);let j=d.createGain();j.gain.value=.5,T.connect(j),j.connect(Z),zr(T,y,y+.22)}function Cg(h,m,g){h.forEach((y,b)=>ue(y,m*(1-.08*b),g,k*.9,.02,3.4))}function Pg(h,m,g){m>.002&&h.forEach(y=>{Wl(y,m,g),Wl(y,m*.85,g+k/2)})}let C3=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],P3={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function L3(h,m,g,y){let b=$t,T=1.25*(1-.7*dn),R=1.4*(.4+.6*b)*T*y,B=_e===1&&Sn,q=B?1.2:1;if(R<.02)return;let j=M===4?[2,3,0,1][g]:g,ae=ft[j],le=Ki(ae),W=dp(j,ae+12,ae+26);if(m===0&&j!==pe&&jt(j,h),M===3){let ke=[ae+12,ae+12,ae+24,ae+12,ae+19,ae+12,ae+24,ae+19];dn<.7&&(Wl(ke[2*m%8],(.03+.03*b)*T*y*(m%4===0?1.3:1),h),Wl(ke[(2*m+1)%8],(.022+.024*b)*T*y,h+k/2)),(m===0||m===3||m===6)&&Ca(m===0?le+7:le+12,(m===0?.2:.13)*R*q,h),m===0?re(le,.28*R*q,h):m===4&&re(le,.12*R,h),_e%2===1&&dn<.5?m===0&&sr(g,h,k*2,(.05+.045*b)*T*y*q,!0):((m===0||m===3)&&dn<.6&&Cg(W.slice(0,3),(.04+.03*b)*R,h),m===0&&ue(ae+24,(.03+.02*b)*T*y,h,k*7.5,.25)),g===3&&m===4&&dn<.6&&Br(.012+.02*b,h,0,k*3.9)}else if(M===4){if(dn<.7&&(wt(ae+12+(m%2?12:0),(.028+.03*b)*T*y,h),Wl(ae+24+(m%2?7:0),(.014+.022*b)*T*y,h+k/2)),m===0?re(le,.26*R*q,h):m===4?re(le,.14*R,h):(m===2||m===6)&&Ca(43,.07*R,h),g%2===1&&m>=6&&dn<.6&&(Ca(m===6?43:47,.12*R,h),Ca(m===6?45:50,.14*R,h+k/2)),m===0&&g===0&&Br((B?.035:.02)*R,h,2.4),m===0){let ke=_e%2?Aa:Gl,mt=(.05+.04*b)*T*y*q;ke[g].forEach(nn=>{let Tn=h+nn[1]*k*2,Yi=nn[2]*k*2*.95;ue(nn[0],mt,Tn,Yi,.05,3.4),ue(nn[0]+12,mt*.3,Tn,Yi,.07,2.6),_e%2&&bt(qt(nn[0]+12)/ln,mt*.4,Math.max(0,Tn-d.currentTime),2,sn)}),ue(ae+19,(.016+.01*b)*T*y,h,k*7.5,.3,3)}}else{let ke=C3[g];[ke[2*m],ke[2*m+1]].forEach((mt,nn)=>{let Tn=P3[mt];Tn&&(dn<.6||mt==="X")&&Ca(Tn[0],Tn[1]*R*q,h+nn*k/2)}),m===0&&re(le,.2*R*q,h),dn<.7&&(wt(ae+12+(m%2?7:0),(.03+.03*b)*T*y,h),Wl(ae+24,(.014+.02*b)*T*y,h+k/2)),_e%2===1&&dn<.5?m===0&&sr(g,h,k*2,(.05+.04*b)*T*y*q,!0):dn<.6&&g%2===0&&m<2&&Cg([ae+(m?31:24),ae+(m?24:19)],(.05+.03*b)*R,h),m===0&&g===0&&_e%2===1&&Br(.025*R,h,2.4)}}function I3(h,m,g){if(h==="station-wirbel"){P0=+m||0;return}if(h==="station-akzent"){c==="s"&&Kx(m,g);return}if(h==="station"){c==="s"&&(Yx(m,g),E&&m!=="aus"&&(Kr=0));return}if(Me){y3(h,m,g);return}if(_t){f3(h,m,g);return}if(De){c3(h,m,g);return}if(Oe){a3(h,m,g);return}if(c==="t"){t3(h,m,g);return}if(c==="u"){i3(h,m,g);return}if(!(E&&R3(h,m,g))){if(h==="ring"?(ue(45,.05,0,3.2,.3),ue(52,.04,0,3.2,.3),re(45,.22)):h==="muendung"&&(tt=Math.max(tt,Math.min(8,m+1))),h==="werk"&&c==="r"&&(re(38,.45),re(26,.25),m===0?(jt(3),[48,55,64].forEach(y=>ue(y,.06,0,3,.1))):(jt(0),[50,57,62].forEach(y=>ue(y,.06,0,3,.1))),dt=pe,Le=1,Ds=g),c==="r"){if(h==="zuenden2")tt=0,jt(0),re(38,.45),re(26,.28),sr(0,g+.06,.3,.085,!0),Ds=g;else if(h==="muendung"){let y=m%4;jt(y),re(ft[y],m>=4?.3:.16),sr(y,g+.03,.27,m>=4?.08:.06,m>=4),Ds=g,Le=0}else if(h==="bruch"){Ne=5,Le=0,dt=0,Se=0;let y=.7,b=4*y,T=g+.3;Ea=T+4*b+2.5;for(let B=0;B<4;B++){let q=T+B*b;jt(B,q),sr(B,q,y,.1,!0),re(ft[B],.42,q),re(ft[B],.2,q+2*y),re(ft[B],.14,q+3.5*y);for(let j=0;j<8;j++)wt(ft[B]+(j%2?12:0),.05,q+j*y/2)}let R=T+4*b;jt(0,R),ue(74,.11,R,3.2),ue(62,.08,R,3.2),re(38,.5,R),re(26,.3,R),bt(qt(86),.06,R-d.currentTime,4)}}else if(h==="zuenden2")jn(g),tt=0,Ne=3,xe=0,we=g+.03,re(26,.28),sr(0,g+.04,k*2,.08,!0);else if(h==="muendung"){let y=Math.max(g,we);for(;y-k>g+.01;)y-=k;y-Xt>k*.9&&(Xt=y,re(ft[pe],.14,y),wt(ft[pe]+12,.07,y))}else if(h==="bruch"){let y=k*2,b=g+2*y;jn(g),Ne=5,xe=0,_e=0,Sn=!0,we=b,$t=Math.max($t,.8),ct=b+8*y,rn=-1,Bn(g),hi=0,Be||P.gain.setTargetAtTime(Ti(),g,.015),jt(0,g),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ue(T[0],T[1],g+.015,y*2.3,.045,T[2])),re(38,.3,g+.015),re(38,.15,g+y),wt(38,.07,g+y),re(45,.2,g+1.5*y),wt(45,.08,g+1.5*y),re(45,.25,g+1.75*y),wt(50,.09,g+1.75*y),Ta(.035,g+.9*y,1.05*y)}else if(h==="werk"){let y=k*2,b=ft[pe]||38,T=0;for(let R=we-k;R>g+.012;R-=k)T++;jn(g),Bn(g);for(let R=1;R<=T;R++)(xe-R)%32===0&&_e--;xe=Math.max(0,xe-T),we=g+.012,ea=we,Sn=!1,$t=Math.max($t,.6),ct=g+4*y,[[b,.05,5.5],[b+12,.06,5],[b+19,.05,5],[b+24,.06,4],[b+31,.045,3.4],[b+36,.05,3.2]].forEach(R=>ue(R[0],R[1],g+.012,y*2.1,.04,R[2])),re(b,.4,g+.012),re(b-12,.2,g+.012),[[b+36,.085],[b+43,.07],[b+48,.055]].forEach((R,B)=>bt(qt(R[0]),R[1],.015+B*.012,4.2));{let R=d.createBufferSource(),B=d.createBiquadFilter(),q=d.createGain();R.buffer=Kt(1.3,1.8),B.type="highpass",B.frequency.value=2600,B.Q.value=.5,q.gain.setValueAtTime(1e-4,g),q.gain.exponentialRampToValueAtTime(.055,g+.03),q.gain.exponentialRampToValueAtTime(1e-4,g+1.2),R.connect(B),B.connect(q),q.connect(P),q.connect(Z),R.start(g)}}}}function br(h){if(!d)return;let m=d.currentTime,g=M>=3?1-.5*x($e/.5,0,1):1,y=[.17*g,.13*g,.1*$e,.085*$e,.07*$e];K.forEach((b,T)=>{b.g.gain.setTargetAtTime(y[T]*gn*tp,m,h||1.4)}),X.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow($e,1.4),m,1)}function Lg(){if(me||!d&&!Pi())return!1;if(d.state==="suspended"&&d.resume(),!Ie){Ie=!0,P.gain.setTargetAtTime(Ti(),d.currentTime,.9),br();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Gr&&!ro&&(ro=setInterval(function(){Ie&&!me&&!Be&&!document.hidden&&d.state==="running"&&bi>=0&&Go(d.currentTime)},90)),!0}return{start:Lg,laeuft:()=>Ie&&!me,aus:()=>me,voraus:()=>d&&Gr?+(we-d.currentTime).toFixed(3):null,schalte(){me=!me;try{sessionStorage.setItem("lw-ton",me?"aus":"an")}catch{}return me?(d&&P.gain.setTargetAtTime(0,d.currentTime,.15),Ie=!1):Lg(),!me},takt(h,m,g,y,b){if(!Ie||me)return;let T=d.currentTime;Math.abs((b||0)-Je)>.02&&(Je=b||0,Be||P.gain.setTargetAtTime(Ti(),T,2.2));let R=(De?.55:_t||Me?.62:1)*(y?(.35+.65*p(We+.005,.62,m))*(1-.72*p(.84,.97,m))*((Oe||_t||Me)&&qn?.5:1):Oe&&m>=$.ring[0]?.2+.12*p($.linie,We,m):0);Math.abs(R-$e)>.02&&($e=R,br());let B=Math.min(1,Math.abs(g)*9);ge.gain.setTargetAtTime(B*.16,T,.12),fe.frequency.setTargetAtTime(350+B*1500,T,.2),rr&&qx(h,m,g,y,T,B);{let q=m>=$.eng[0]&&m<$.zuend?Math.floor((m-$.eng[0])/($.zuend-$.eng[0])*6):-1;q>Mi&&q>=0&&g>0&&(bt(mn[q],.03+.006*q,0,1.3),rr&&re(q%2?hn+7:hn,.1+.035*q)),Mi=q}if(rt+=h,!rr&&rt>13&&(rt=0,pe=(pe+1)%Cn.length,K.forEach((q,j)=>q.os.forEach(ae=>ae.frequency.setTargetAtTime(Cn[pe][j],T,1.3)))),on-=h*(1+B*2)*(E?.35+.65*Mr:1),on<=0){on=((y?.7:1.8)+Math.random()*(y?1.9:3.2))*(1+2.5*Je);let q=y?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((Oe||_t||Me)&&m>=$.ring[0])&&!(E&&Kr===2)&&!(E&&(_r!=="aus"||Mr<.3))&&bt(Ze[q]*(pe===1&&!rr?.943874:1),(y?.05:.035)*(1-.5*Je)*(E?.6+.4*Mr:1),0,3)}},ereignis(h,m){if(!Ie||me)return;let g=d.currentTime;if(rr&&I3(h,m,g),h==="bruch"){let y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.setValueAtTime(96,g),y.frequency.exponentialRampToValueAtTime(30,g+1.5);let T=Oe||Me?.36:Gr?M>=3?.42:.6:1;b.gain.setValueAtTime(.9*T,g),b.gain.exponentialRampToValueAtTime(1e-4,g+2),y.connect(b),b.connect(P),y.start(g),y.stop(g+2.1);let R=d.createBufferSource(),B=d.createBiquadFilter(),q=d.createGain();R.buffer=Kt(1.6,1.5),B.type="lowpass",B.frequency.setValueAtTime(8e3,g),B.frequency.exponentialRampToValueAtTime(160,g+1.4),q.gain.value=.4*T,R.connect(B),B.connect(q),q.connect(P),q.connect(Z),R.start(g),(Et==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Et==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"||c==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach((j,ae)=>bt(j,(Oe?.07:.11)*(T<1?.7:1),.03+ae*.07,4.5)),$e=.5,br()}else if(h==="werk"&&!Gr){let y=d.createOscillator(),b=d.createGain();y.type="sine",y.frequency.setValueAtTime(110,g),y.frequency.exponentialRampToValueAtTime(41,g+1.2),b.gain.setValueAtTime(.55,g),b.gain.exponentialRampToValueAtTime(1e-4,g+1.6),y.connect(b),b.connect(P),y.start(g),y.stop(g+1.7);let T=d.createBufferSource(),R=d.createBiquadFilter(),B=d.createGain();T.buffer=Kt(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,g),R.frequency.exponentialRampToValueAtTime(5200,g+.5),B.gain.value=.16,T.connect(R),R.connect(B),B.connect(P),B.connect(Z),T.start(g),(c==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((q,j)=>bt(q,.1-j*.012,.04+j*.09,4.2))}else if(h==="ring"){Et==="w"?(bt(1318.51,.075,0,3.6),bt(2637.02,.03,.02,3),bt(1760,.035,.09,3.2)):(bt(1174.66,.075,0,3.6),bt(2349.32,.04,.02,3),bt(1760,.035,.09,3.2));let y=d.createBufferSource(),b=d.createBiquadFilter(),T=d.createGain();y.buffer=Kt(1.1,1.6),b.type="bandpass",b.Q.value=1.1,b.frequency.value=1500,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.04,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1),y.connect(b),b.connect(T),T.connect(P),T.connect(Z),y.start(g)}else if(h==="enger")bt(Et==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let y=d.createOscillator(),b=d.createOscillator(),T=d.createGain();y.type="sine",b.type="sine",y.frequency.value=Et==="v"?98:Et==="w"?110:c==="z2"?73.42:65.41,b.frequency.value=y.frequency.value*2;let R=d.createGain();R.gain.value=.3,b.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.4,g+.02),T.gain.exponentialRampToValueAtTime(1e-4,g+1.4),y.connect(T),T.connect(P),T.connect(Z),y.start(g),b.start(g),y.stop(g+1.5),b.stop(g+1.5);let B=d.createBufferSource(),q=d.createBiquadFilter(),j=d.createGain();B.buffer=Kt(.7,3),q.type="lowpass",q.frequency.value=1500,q.Q.value=.5,j.gain.value=.13,B.connect(q),q.connect(j),j.connect(P),j.connect(Z),B.start(g),(Et==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((ae,le)=>bt(ae[0],ae[1],.02+le*.045,4.2))}else if(h==="muendung"&&!De&&!_t&&!Me&&!E){let y=Ze[2+m%8];bt(y,.05,0,3.4),bt(y*1.5,.018,.06,2.6);let b=d.createOscillator(),T=d.createGain();b.type="sine",b.frequency.value=y/4,T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.07,g+.12),T.gain.exponentialRampToValueAtTime(1e-4,g+1.6),b.connect(T),T.connect(P),b.start(g),b.stop(g+1.7)}else if(h==="zuenden")bt(1174.66,.11,0,3.6),bt(2349.32,.035,.015,2.2),bt(1760,.045,.11,3.2);else if(h==="welle")bt(Ze[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")bt(Ze[4+m%9],.016,0,.8);else if(h==="funke")bt(1174.66,.09,0,3),bt(1760,.06,.12,3.4);else if(h==="feld")bt(1174.66,.045,0,2.6),bt(1760,.03,.12,2.8);else if(h==="bahn")bt(Ze[2+m%7],.04,0,2.2);else if(h==="idee")fn=x(m,0,1);else if(h==="wunsch"){let y=$n[Math.min($n.length-1,Math.floor(fn*$n.length))];vi(y,.13),bt(y*1.5,.04,.07,2.2)}},ducke(h){Be=h,d&&Ie&&P.gain.setTargetAtTime(Ti(),d.currentTime,h?Gr?.7:.25:.8)},pegel(){if(!J)return 0;let h=new Float32Array(J.fftSize);J.getFloatTimeDomainData(h);let m=0;for(let g=0;g<h.length;g++)m+=h[g]*h[g];return Math.sqrt(m/h.length)},muendung(h,m){return E&&Ie&&!me&&d?E3(h,m,d.currentTime):null},sicht(h){if(!d)return;let m=d.currentTime;if(!h)P.gain.cancelScheduledValues(m),P.gain.setTargetAtTime(0,m,.06),jn(m),Bn(m),setTimeout(function(){document.hidden&&d.state==="running"&&d.suspend()},320);else if(Ie&&!me){let g=function(){let y=d.currentTime;we=0,P.gain.cancelScheduledValues(y),P.gain.setTargetAtTime(Ti(),y,.7)};d.state==="suspended"?d.resume().then(g,g):g()}},s2(){return E?{wach:+Mr.toFixed(2),mod:Kr,bau:+oo.toFixed(2),spann:+Tg.toFixed(2),zu:tt,teil:Ne,nachWerk:qn,steh:+nu.toFixed(1),ruhTakte:qo,st:_r,stAn:+P0.toFixed(2)}:null},zustand(){return d?d.state:"keiner"},rate(){return d?Math.round(d.sampleRate/1e3)+" kHz":"aus"},messer(){return J},leiser(){return Je},stille(h){Math.abs(h-ss)<.01||(ss=h,d&&Ie&&!Be&&P.gain.setTargetAtTime(Ti(),d.currentTime,.6))},stilleWert(){return ss}}})(s);function Rs(c){let M=c.length,E=[];for(let d=0;d<M;d++){let P=c[Math.max(0,d-1)],X=c[Math.min(M-1,d+1)],Z=(X[1]-P[1])/(X[0]-P[0]);if(d>0&&d<M-1){let J=(c[d][1]-P[1])/(c[d][0]-P[0]),K=(X[1]-c[d][1])/(X[0]-c[d][0]);Z=J*K<=0?0:Math.sign(J)*Math.min(Math.abs(Z),3*Math.abs(J),3*Math.abs(K))}E.push(Z)}return function(d){let P=0;for(;P<M-2&&d>c[P+1][0];)P++;let X=c[P],Z=c[P+1],J=Z[0]-X[0],K=x((d-X[0])/J,0,1),ge=K*K,fe=ge*K;return(2*fe-3*ge+1)*X[1]+(fe-2*ge+K)*J*E[P]+(-2*fe+3*ge)*Z[1]+(fe-ge)*J*E[P+1]}}let sx=1.35,d1=.25,dd=[5,5],pd=null,Dc=null,p1=null,m1=null,g1=null,v1=null,x1=null,_1=null,y1=null,Dl=45,ax=112;function ox(){let c=At.aspect,M=Math.tan(Dl*Math.PI/360),E=c<.8;dd=Un.map($e=>Math.max($e.b/((E?.94:.7)*2*M*c),$e.h/(.62*2*M)));let[d,P]=Un,X=dd,Z=qe,J=V,K=$,ge=E?1.25:1;Dc=Rs([[0,Pe],[K.auftakt,Pe+.1],[K.ideen[0],te],[.106,te+(be-te)*.205],[.13,te+(be-te)*.494],[.152,te+(be-te)*.759],[K.ideen[1],be],[K.zuend,Ve],[K.schuss,Ve+He],[K.loesungen,Ve+He+.55],[K.linie,St(Tt-1)+.35],[.32,-2.3],[.347,-1.15],[K.eintritt,Ye-.05],[K.bruch,0],[.378,3.4],[.392,5.2],[K.faecher,7.6],[K.lenken[0],cn],[K.lenken[1],se],[K.bahnen,se+2.2],[.62,d.oben_s-2.8],[K.werk1[0],d.oben_s],[K.werk1[1],d.unten_s+.4],[K.werk1[2],d.unten_s+1.3],[K.andere,d.unten_s+4.8],[.762,P.oben_s-3.85],[K.werk2[0],P.oben_s],[K.werk2[1],P.unten_s+.4],[K.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,J-2.5],[K.schluss,J],[.945,J+1.5],[1,J+3]]);let fe=E?.74:1,me=[[0,.05,4.4],[K.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[K.ideen[1],.03,6.4],[.1815,-.02,5.95],[K.zuend,-.06,5],[K.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map($e=>[$e[0],Dc($e[0])-$e[1]*2*$e[2]*fe*M,$e[2]*fe]),Ie=$e=>[$e,Dc($e)-sx];pd=Rs(me.map($e=>[$e[0],$e[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Ie(.408),Ie(K.faecher),Ie(K.lenken[0]),Ie(K.lenken[1]),Ie(K.bahnen),Ie(.62),[.638,d.s-2.9],[K.werk1[1],d.s-.12],[K.werk1[2],d.s+.45],Ie(K.andere),Ie(.762),[.779,P.s-3],[K.werk2[1],P.s-.12],[K.werk2[2],P.s+.45],Ie(.875),[.915,J-3.2],[.935,J-.1],[1,J]]));let Be=E?(6*pn+1.6)/(2*M*c):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*c)),Je=6.2;ax=E?0:112,p1=Rs(me.map($e=>[$e[1],$e[2]]).concat([[-3.3,6.3*fe],[-1.6,(E?5.3:6)*ge],[-.4,(E?5.35:5.45)*ge],[1.5,5.6*ge],[4.2,Be*.94],[6.5,Be],[d.s-6.2,Be],[d.s-1.6,X[0]],[d.s+.8,X[0]],[d.s+5.5,Be],[P.s-6.5,Be],[P.s-1.6,X[1]],[P.s+.8,X[1]]].concat(Zt?[[P.s+5.5,Be],[Z-14,Be]]:[]).concat([[Z-2,Je],[Z,Je]]))),m1=Rs([[Pe-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Z,0]]),g1=Rs([[Pe-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[d.s-5.5,.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[Z-6,.5],[Z-1,0],[Z,0]]),v1=Rs([[Pe-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[d.s-5.5,1.5],[d.s-1.2,0],[d.s+.8,0],[d.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[Z-6,1.5],[Z-1,0],[Z,0]]),S0=mg(),x1=Rs([[Pe-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,Mt],[Z,Mt]]),_1=Rs([[Pe-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,Mt],[Z,Mt]]),y1=Rs([[Pe-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[d.s-4,.42],[d.s-1.2,.24],[d.s+.8,.24],[d.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[Z-3,.4],[Z-.5,.17],[Z,.17]]),d1=.04*2*4.5*fe*M*c,at.uRadK.value=E?.85:1,td(E),bx()}let vr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let M=c.hasAttribute("data-lw-st3"),E=c.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),d=P=>M?Xe+P*et:kt(P);return{el:c,von:d(+E[0]),bis:d(+E[1]),vonP:+E[0],d3:M,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(P=>({el:P,ab:d(+P.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),M1=vr.find(c=>c.ort==="anfrage"),s0=M1?M1.vonP:.935;function b1(c){let M=vr.length?vr[0].ort:"";return vr.forEach(E=>{E.ort&&c>=E.von-.004&&(M=E.ort)}),M}u&&vr.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let S1=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Uo=e.querySelector(".lw-weg"),Bo=0;function w1(){return Bo||(Bo=Math.max(1,(Uo?Uo.offsetHeight:i.scrollHeight)-innerHeight)),Bo}window.addEventListener("resize",function(){Bo=0}),window.addEventListener("load",function(){Bo=0});let Fc=1,lx=0;function cx(){if(Fc>vr.length||lx++%3)return;let c=Fc>1?vr[Fc-1]:null,M=vr[Fc]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",u&&(c.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Fc++}let E1=-9,T1=-9,A1=0;function ux(c,M){let E=innerHeight;Math.abs(c-E1)<1e-6&&Math.abs(M-T1)<.004&&E===A1||(E1=c,T1=M,A1=E,vr.forEach((d,P)=>{let X=d.dv||(d.dv=1/Sd(Ft(d.von))),Z=d.db||(d.db=1/Sd(Ft(d.bis))),J=d.von<=0?1:p(d.von-.004*X,d.von+.012*X,c),K=d.bis>=je-1e-6?1:1-p(d.bis-.012*Z,d.bis+.004*Z,c),ge=Math.min(J,K);if(ge<=0&&d.sicht===0&&!(d.bleibt&&c>d.bis&&c<d.bis+.06))return;let fe=ge;if(d.bleibt){let Ie=1-p(d.bis+.03*Z,d.bis+.044*Z,c),Be=Math.min(J,Ie);fe=Math.max(ge,Be);let Je=fe>.001?ge/fe:0;d.el.style.setProperty("--lw-rest",Je.toFixed(3)),d.el.style.setProperty("--lw-glanz",x((Be-ge)*1.4,0,1).toFixed(3))}if(d.sicht=fe,d.el.style.opacity=fe.toFixed(3),u){let Ie=fe>.001;Ie!==d.daV&&(d.daV=Ie,d.el.style.visibility=Ie?"":"hidden")}let me=P===0?-p(0,$.auftakt*1.12,c)*.12*E:(K-J)*.07*E+((d.von+d.bis)/2-c)*60;d.el.style.transform="translate3d("+(d.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+me.toFixed(1)+"px,0)",d.el.classList.toggle("lw-da",ge>.6),d.spaet.forEach(Ie=>{Ie.el.style.opacity=(p(Ie.ab,Ie.ab+.014/Sd(Ft(Ie.ab)),c)*(d.bleibt&&fe>.001?ge/fe:1)).toFixed(3)})}),S1.forEach(d=>{let P=_n(d.getAttribute("data-lw-sprung"));d.setAttribute("aria-current",Math.abs(c-P)<.06?"true":"false")}))}function a0(c,M){window.scrollTo({top:z1(c)*w1(),behavior:M?"auto":"smooth"})}vr.forEach((c,M)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||a0(M===0?0:(c.von+c.bis)/2,!0)})}),S1.forEach(c=>{c.addEventListener("click",function(){a0(_n(c.getAttribute("data-lw-sprung")))})});let R1=document.querySelector("#menue [data-kontakt]");R1&&R1.addEventListener("click",function(c){c.preventDefault(),a0(je)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let M=b1(Math.max(0,xr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(M="linie"),c.href=c.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let zc=e.querySelector(".lw-weiter"),md=zc?zc.querySelector("span"):null,gd=performance.now(),vd=!1,xd=0,VS=e.querySelector(".lw-start"),Zs=null;function ga(){let c=un.laeuft();i.classList.toggle("lw-ton-an",c),Zs&&(Zs.setAttribute("aria-pressed",c?"true":"false"),Zs.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),Zs.title=c?"Musik aus":"Musik an")}function o0(){i.classList.add("lw-gewaehlt"),xd=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(Zs=document.createElement("button"),Zs.type="button",Zs.className="rund lw-ton",Zs.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(Zs,c.firstChild),Zs.addEventListener("click",function(){un.laeuft()||un.aus()?un.schalte():un.start(),ga(),o0()}));let M=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){un.aus()?un.schalte():un.start(),ga(),o0(),un.ereignis("funke"),at.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){un.aus()||un.schalte(),ga(),o0()});let d=J=>!!(J&&J.target&&J.target.closest&&J.target.closest(".lw-ton")),P="";try{P=sessionStorage.getItem("lw-ton")||""}catch{}if(P&&i.classList.add("lw-gewaehlt"),P==="an"){un.start();let J=function(K){d(K)||(un.start(),ga(),window.removeEventListener("pointerdown",J,!0),window.removeEventListener("keydown",J,!0))};window.addEventListener("pointerdown",J,!0),window.addEventListener("keydown",J,!0)}let X=["pointerdown","pointerup","touchend","keydown","click"],Z=function(J){if(d(J)||un.aus())return;let K=un.laeuft();un.start(),ga(),!K&&un.laeuft()&&o0(),un.zustand()==="running"&&X.forEach(ge=>window.removeEventListener(ge,Z,!0))};X.forEach(J=>window.addEventListener(J,Z,!0)),ga()})();let _d=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Vi=e.querySelector(".lw-live"),yd=Vi?Vi.querySelector("iframe"):null,hx=Vi?Vi.querySelector("[data-lw-live-name]"):null,fx=Vi?Vi.querySelector("[data-lw-live-neu]"):null,is=!1;function C1(c){let M=Un[c],E=_d[c];if(!Vi||is)return;let d=E.getBoundingClientRect();Vi.style.setProperty("--x",d.left+"px"),Vi.style.setProperty("--y",d.top+"px"),Vi.style.setProperty("--w",d.width+"px"),Vi.style.setProperty("--h",d.height+"px"),hx.textContent=M.name,fx.href=M.url.split("?")[0],yd.title="Website "+M.name,yd.src=M.url,Vi.hidden=!1,Vi.offsetWidth,Vi.classList.add("lw-auf"),i.classList.add("lw-fest"),is=!0,un.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let P=Vi.querySelector("[data-lw-live-zu]");P&&P.focus()}function l0(c){if(is){if(is=!1,Vi.classList.remove("lw-auf"),i.classList.remove("lw-fest"),un.ducke(!1),setTimeout(function(){is||(Vi.hidden=!0,yd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}Xd.getDelta(),xd=performance.now()+7e3}}if(_d.forEach((c,M)=>{c.addEventListener("click",function(){un.start(),ga(),C1(M)})}),Vi){let c=Vi.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){l0(!1)})}window.addEventListener("popstate",function(){l0(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&is&&l0(!1)});let Ya=e.querySelector("form"),Fl=0,dx=0;function px(){if(!Ya)return;let c=E=>{let d=Ya.querySelector('[name="'+E+'"]');return d&&d.value.trim()?1:0},M=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");M>Fl&&un.ereignis("feld"),Fl=M,Ya.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}Ya&&(Ya.addEventListener("input",function(){at.uPuls.value=Math.min(1,at.uPuls.value+.5),un.ereignis("tipp",dx++),px()}),Ya.addEventListener("focusin",function(){at.uPuls.value=Math.max(at.uPuls.value,.6),un.start(),ga()}));let Md=!1,$a=0,xr=0,c0=0,Uc=0,Vn=-1,Bc=0,Ni=0,Ja=0,Qa=0,Ks=0,va=0,ja=!1,_s=null,P1=0,No=0,eo=0,Nc=0;window.addEventListener("wheel",function(c){!is&&c.deltaX&&(eo=x(eo+c.deltaX*.0018,-1,1)),!is&&Vn>.985&&c.deltaY&&(Ys=x(Ys+c.deltaY*.0011,0,1))},{passive:!0});let Ys=0,u0=null;window.addEventListener("touchstart",function(c){u0=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(u0===null||!c.touches[0]||Vn<.985)return;let M=c.touches[0].clientY;Ys=x(Ys+(u0-M)*.0025,0,1),u0=M},{passive:!0}),document.addEventListener("keydown",function(c){Vn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?Ys=x(Ys+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(Ys=x(Ys-.15,0,1)))}),document.addEventListener("keydown",function(c){is||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?eo=x(eo-.55,-1,1):c.key==="ArrowRight"&&(eo=x(eo+.55,-1,1)))});let L1=1960,I1=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],mx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],D1=c=>M=>{let E=0;for(;E<c.length-2&&M>c[E+1][0];)E++;let d=c[E],P=c[E+1];return d[1]+(P[1]-d[1])*p(d[0],P[0],M)},h0=st?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],bd=D1((c=>{if(!h0)return c;let M=c.findIndex(E=>E[0]>=h0[0][0]);return c.slice(0,M).concat(h0,c.slice(M)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(u?mx:I1)),$s={r:L1/1400},xa=4e3,Js=new Float64Array(xa+1);{let c=1/xa,M=P=>{let X=0,Z=P(0);for(let J=1;J<=xa;J++){let K=P(J*c);X+=(Z+K)*c/2,Z=K}return X};$s.f=1+($s.r-1)/M(D1(I1));let E=0,d=bd(0);for(let P=1;P<=xa;P++){let X=bd(P*c);E+=(d+X)*c/2,d=X,Js[P]=E}if(u||h0||et){$s.r=1+($s.f-1)*E;let P=($s.r+et)*1400-L1;if(Uo&&P>.5){let X=document.createElement("div");X.style.height=P.toFixed(1)+"vh",Uo.appendChild(X),Bo=0}}for(let P=0;P<=xa;P++)Js[P]=P*c+($s.f-1)*Js[P]}function Sd(c){return 1+($s.f-1)*bd(c)}function wd(c){let M=x(c,0,1)*xa,E=Math.min(xa-1,Math.floor(M));return Js[E]+(Js[E+1]-Js[E])*(M-E)}function F1(c){c=x(c,0,$s.r);let M=0,E=xa;for(;E-M>1;){let d=M+E>>1;Js[d]<=c?M=d:E=d}return x((M+(c-Js[M])/Math.max(1e-12,Js[E]-Js[M]))/xa,0,1)}let gx=.87,kc=$s.r+et,Oc=Ce?wd(gx):0;if(Ce&&Uo){let c=document.createElement("div");c.style.height=(100+(kc*1400-100)*(kc-Oc)/kc).toFixed(1)+"vh",Uo.textContent="",Uo.appendChild(c),Bo=0,i.classList.add("lw-gewaehlt")}function z1(c){return c=x(c,0,je),x((wd(Ft(c))+(c>Xe?Math.min(c-Xe,et):0)-Oc)/(kc-Oc),0,1)}function vx(c){let M=Oc+x(c,0,1)*(kc-Oc),E=wd(Xe);return M<=E?F1(M):M<=E+et?Xe+(M-E):F1(M-et)+et}function U1(c){return z1(kt(c))}function f0(){$a=_s!==null?_s:vx(x((window.scrollY||i.scrollTop)/w1(),0,1)),Uc=Ft($a)}window.addEventListener("scroll",function(){f0(),gd=performance.now(),(window.scrollY||0)>30&&(vd=!0,Uc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0}),(function(){if(!("ontouchstart"in window)||!matchMedia("(pointer: coarse)").matches||n.get("scroll")==="normal")return;i.classList.add("lw-eigenscroll"),i.style.scrollBehavior="auto";let M=778.4,E=Math.log(.78)/Math.log(.9),d="",P=-1,X=-1,Z=0,J=0,K=0,ge=[],fe=0,me=null,Ie=null,Be=0,Je=function(){return Math.max(0,i.scrollHeight-innerHeight)},$e=function(){fe&&(cancelAnimationFrame(fe),fe=0)},pe=function(De){for(let Oe=De;Oe&&Oe.nodeType===1;Oe=Oe.parentElement){let _t=getComputedStyle(Oe).touchAction;if(_t==="none"||_t==="pan-x"||_t==="pinch-zoom")return!1}return!0},rt=function(De){for(let Oe=De;Oe&&Oe!==document.body&&Oe!==i&&Oe.nodeType===1;Oe=Oe.parentElement)if(Oe.scrollHeight>Oe.clientHeight+2&&/auto|scroll/.test(getComputedStyle(Oe).overflowY))return Oe;return null},on=function(De){if(me){let lt=me.scrollTop;if(me.scrollTop=lt+De,De-=me.scrollTop-lt,Math.abs(De)<.5)return!0}let Oe=x(Be+De,0,Je()),_t=Math.abs(Oe-Be)>.01;return Be=Oe,window.scrollTo(0,Be),_t};window.addEventListener("pointerdown",function(De){De.pointerType==="touch"&&(X=De.pointerId)},!0),window.addEventListener("touchstart",function(De){if($e(),De.touches.length>1){d="viel";return}let Oe=De.touches[0];P=Oe.identifier,Z=Oe.clientX,J=K=Oe.clientY,ge=[[De.timeStamp,Oe.clientY]],Ie=De.target,Be=window.scrollY||i.scrollTop||0,d=/^(TEXTAREA|INPUT|SELECT)$/.test(Ie.tagName)&&document.activeElement===Ie||!pe(Ie)?"fremd":"offen",me=rt(Ie)},{passive:!0,capture:!0}),window.addEventListener("touchmove",function(De){if(d==="viel"){De.cancelable&&De.preventDefault();return}if(d==="fremd"||d==="")return;if(!De.cancelable){d="";return}let Oe=null;for(let lt=0;lt<De.touches.length;lt++)De.touches[lt].identifier===P&&(Oe=De.touches[lt]);if(!Oe)return;if(De.preventDefault(),d==="offen"){let lt=Math.abs(Oe.clientX-Z),Me=Math.abs(Oe.clientY-J);if(lt<4&&Me<4)return;if(Me>=lt){d="mein",K=J;try{Ie.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:X,pointerType:"touch",isPrimary:!0}))}catch{}}else{d="quer";return}}if(d!=="mein")return;let _t=De.timeStamp;for(on(K-Oe.clientY),K=Oe.clientY,ge.push([_t,Oe.clientY]);ge.length>2&&_t-ge[0][0]>110;)ge.shift()},{passive:!1,capture:!0});let Ct=function(De){if(De.touches.length){if(d==="viel")return;d="";return}let Oe=d;if(d="",Oe!=="mein"||ge.length<2)return;let _t=ge[0],lt=ge[ge.length-1],Me=lt[0]-_t[0];if(Me<8||De.timeStamp-lt[0]>90)return;let tn=x((_t[1]-lt[1])/Me*1e3,-8e3,8e3);if(Math.abs(tn)<60)return;let Et=Math.log(.35*Math.abs(tn)/M),Cn=1e3*Math.exp(Et/(E-1)),Ze=M*Math.exp(E/(E-1)*Et)*Math.sign(tn),mn=performance.now(),hn=0,$n=function(){let gn=Math.min(1,(performance.now()-mn)/Cn),fn=Ze*(1-Math.pow(1-gn,E)),ci=on(fn-hn);hn=fn,fe=gn<1&&ci?requestAnimationFrame($n):0};fe=requestAnimationFrame($n)};window.addEventListener("touchend",Ct,{passive:!0,capture:!0}),window.addEventListener("touchcancel",function(){d=""},{passive:!0,capture:!0}),document.addEventListener("gesturestart",function(De){De.preventDefault()},{passive:!1})})();let _a=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let M=c.clientX/innerWidth*2-1,E=c.clientY/innerHeight*2-1;if(P1+=Math.hypot(M-Ja,E-Qa),Ja=M,Qa=E,ja=!0,Md=c.pointerType==="mouse",_a&&c.pointerType==="mouse"){_a.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",_a.classList.add("lw-an");let d=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;_a.classList.toggle("lw-tauchen",!!(d&&d.hasAttribute("data-lw-tauch"))),_a.classList.toggle("lw-klick",!!(d&&!d.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){ja=!1,_a&&_a.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(ja=!1)});let d0=new Uu,WS=w(),Cs=w(),B1=new Ms,zl=w();function xx(c,M,E){return d0.setFromCamera({x:c,y:-M},At),At.getWorldDirection(Cs),B1.setFromNormalAndCoplanarPoint(Cs,zl),d0.ray.intersectPlane(B1,E)}window.addEventListener("pointerdown",function(c){if(is)return;let M=c.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=xx(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,w());E&&(at.uWelle1.value.set(E.x,E.y,E.z,at.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!un.aus()&&(un.start(),ga()),un.ereignis("welle"))});let N1=e.querySelector(".lw-buehne"),Hr={w:0,h:0,pr:0,sch:0};function Ed(){let c=N1.clientWidth||innerWidth,M=N1.clientHeight||innerHeight,E=c/M,d=de.getPixelRatio(),P=M;u&&Hr.w===c&&Hr.pr===d&&Hr.sch===zt&&Math.abs(M-Hr.h)<Hr.h*.22&&(P=Hr.h),(Hr.w!==c||Hr.h!==P||Hr.pr!==d||Hr.sch!==zt)&&(Hr.w=c,Hr.h=P,Hr.pr=d,Hr.sch=zt,de.setSize(c,P,!1),Pr.setPixelRatio(d),Pr.setSize(c,P),od.setSize(Math.max(2,Math.round(c*d*xn)),Math.max(2,Math.round(P*d*xn)))),Fo.uniforms.uAufl.value.set(c*d,P*d),At.aspect=E,Dl=E>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),At.fov=Dl,At.updateProjectionMatrix();let X=P*d;at.uSeit.value=E,at.uTanH.value=Math.tan(Dl*Math.PI/360),at.uBildPx.value=X,at.leereGroesse.value=X*.012,at.staubGroesse.value=X*.014,at.ideenGroesse.value=X*.028,at.flussGroesse.value=X*.01,ox(),Vn=-1,Ul.forEach(Z=>{Z.breit=0}),typeof Vl<"u"&&Vl&&Vl.groesse&&Vl.groesse(E)}let k1=e.querySelector(".lw-schilder"),Ul=[],Hc=w();function Vc(c,M){let E=document.createElement("span");E.className="lw-schild"+(M?" "+M:""),E.innerHTML=c,k1&&k1.appendChild(E);let d={el:E,ort:w(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,X,Z){let J=x(P||0,0,1),K=1;if(d.k=1,J>.004){Hc.copy(d.ort).applyMatrix4(At.matrixWorldInverse);let ge=-Hc.z;if(ge<.3)J=0;else{J*=p(d.nah*.5,d.nah,ge)*(1-p(d.fern*.7,d.fern,ge)),K=d.fest?1:x(5.5/ge,d.kMin||.55,d.kMax||1.3),d.zug&&(K*=1-.3*d.zug),d.k=K,Hc.applyMatrix4(At.projectionMatrix),d.breit||(d.breit=Math.max(E.offsetWidth,d.platz?d.platz.offsetWidth:0)||1);let fe=d.breit*K/2;d.x=d.randX?d.randX>0?innerWidth-16-fe:16+fe:x((Hc.x*.5+.5)*innerWidth+(X||0)+d.seite*(fe+d.luft),fe+10,innerWidth-fe-10),d.y=(-Hc.y*.5+.5)*innerHeight+(Z||0)+d.hoch,J*=p(u?112:64,u?150:104,d.y)}}if(J<=.004){d.da&&(d.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}d.da||(d.da=!0,E.style.visibility="visible"),E.style.opacity=J.toFixed(3),E.style.transform="translate3d("+d.x.toFixed(1)+"px,"+d.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+K.toFixed(3)+")"}};return Ul.push(d),d}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){Ul.forEach(c=>{c.breit=0})});let p0=e.querySelector(".lw-satzpunkt"),Bl=vr.length?vr[0].el:null,Fi=w(),Gc=w(),qS=w(),nr=w(),ko=0,XS=0,ZS=0,KS=0,_x=-1,Oo=0,YS=0,O1=0,H1=0,V1=0,to=w(),G1=w(),$S=w(),Vr=w(),W1=w(),Nl=new mi,q1=new mi;function JS(c,M){if(ko<.3)return-1;let E=-1,d=u?38:26;for(let P=0;P<er;P++){let X=Ut[P];if(X.sx<-900)continue;let Z=Math.hypot(X.sx-c,X.sy-M);Z<d&&(d=Z,E=P)}return E}let yx=null,QS=6,m0=-9,Td=.5,Ad=2.2,g0=-1,X1=0,Rd=!1,Z1=0,K1=0,jS=null,kl=-9,Cd=-99,Pd=0,Y1=.8,Mx=.02,$1=.095,ir=0,Ps=0,Ho=0,v0=Rn,Vo=null,Qs=-99,Ld=-99,no=null,Id=0,J1=new mi,Q1=new mi,Dd=w(),j1=new mi,Wc=0,Ol=0,Fd=-9,eg=!1,qc=w(0,-Ve,0),Xc=0,Zc=0;function tg(c,M){let E=p(Pe+.05,Pe+.7,c)*(1-p(te+.9,be-.45,c));return M.set(Math.sin((c-Pe)*1.9)*d1*E,-c,0)}function ew(c,M,E){d0.setFromCamera({x:c/innerWidth*2-1,y:-(M/innerHeight*2-1)},At);let d=d0.ray;return Math.abs(d.direction.z)<1e-5?null:E.copy(d.direction).multiplyScalar(-d.origin.z/d.direction.z).add(d.origin)}function bx(){Ut.forEach(function(c){tg(te+(be-te)*c.g,c.heim).add(c.ab)})}let Kc=Vc(Ke.funke,u?"lw-marke lw-mittig":"lw-marke");u?Kc.hoch=30:(Kc.seite=1,Kc.luft=20),Kc.wo=function(){return Kc.ort.copy(Fi),p($.funke[0]+.001,$.funke[0]+.012,Vn)*(1-p($.funke[1]-.01,$.funke[1]+.001,Vn))};function x0(c,M){let E=Vc(c,"lw-wunsch");return E.kMin=.98,u?(E.seite=M?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=M?1:-1,E.luft=13,E.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),E}let ng=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',Sx=Ke.fest.slice(),_0=[];function wx(){let c=Sx.shift();if(!c){let M=Ke.versteckt.filter(E=>_0.indexOf(E)<0);c=M[Math.floor(Math.random()*M.length)]||Ke.versteckt[0]}return _0.push(c),_0.length>10&&_0.shift(),c}let Ex=[];for(let c=0;c<6;c++){let M=x0("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let E=Ut[M.pt];M.ort.copy(E.ort);let d=E.sx>=innerWidth/2;return d!==M.rechts&&(M.rechts=d,M.seite=d?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",d),M.el.classList.toggle("lw-nach-links",!d))),M.a},Ex.push(M)}let Zi=Ut.map((c,M)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,M)),zd=(function(){let c=Ke.versteckt.slice();for(let M=c.length-1;M>0;M--){let E=Math.floor(G()*(M+1)),d=c[M];c[M]=c[E],c[E]=d}return Ke.fest.concat(c).map(function(M){let E=x0(ng(M),!0);E.el.classList.add("lw-versteckt"),E.text=M,E.id=null,E.hoch0=E.hoch;let d=null;return E.wo=function(){let P=E.id;return!P||P.lbl<.004?(d=null,E.zug=0,0):(E.ort.copy(P.ort),d===null&&(d=P.sx>=Lr||P.sx<-900,E.seite=u?0:d?1:-1,E.breit=0,u||(E.el.classList.toggle("lw-nach-rechts",d),E.el.classList.toggle("lw-nach-links",!d)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(P.schieb||0),E.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*p(rs-8,rs-34,P.sy+E.hoch+12))},E})})(),y0=()=>zd.find(c=>!c.id)||zd.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||zd.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,M)=>(c.id.seit||0)-(M.id.seit||0))[0];function Tx(c){if(c.schild)return!0;let M=y0();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=c,c.schild=M,c.spruch=M.text,!0):!1}Ut.forEach(function(c){if(!c.text)return;let M=x0(c.text,c.ab.x>0);if(!c.versteckt){M.wo=function(){return M.ort.copy(c.ort),c.sicht};return}M.el.classList.add("lw-versteckt");let E=null,d=!1;M.wo=function(){if(c.sicht<.004)return d=!1,0;d||(d=!0,M.el.innerHTML=ng(wx()),M.breit=0),M.ort.copy(c.ort);let P=c.sx>=innerWidth/2;return P!==E&&(E=P,M.seite=P?1:-1,M.breit=0,u||(M.el.classList.toggle("lw-nach-rechts",P),M.el.classList.toggle("lw-nach-links",!P))),c.sicht}});let Lr=0,ya=0,Ud=vr.find(c=>c.ort==="ideen")||null,ig=Ud?Ud.el.querySelector("h2"):null,rs=600,Ax=["funke","linie","loesungen"].map(c=>vr.find(M=>M.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function Rx(){let c=ig?ig.getBoundingClientRect().top-(Ud.sicht<.5?innerHeight*.075:0):innerHeight*.74;Ax.forEach(M=>{M.s.sicht>.03&&(c=Math.min(c,M.h2.getBoundingClientRect().top))}),rs=c}function Bd(c,M){let E=innerWidth,d=innerHeight;if(c.sx<-900)return!1;let P=c.schild||y0(),X=(P&&(P.breit||P.el.offsetWidth)||230)*x(5.5/Math.max(.5,at.uFokus.value-c.nah),.98,1.3);if(u)return(M?c.vz<.3||c.nah<.35||c.sy<172||c.sy>rs-60:c.vz<.1||c.sy<120||c.sy>rs-26)?!1:!(Math.abs(c.sy-19-ya)<32&&Math.abs(x(c.sx,X/2+10,E-X/2-10)-Lr)<X/2+22);if(M){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(d*.69,rs-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>rs-30||c.sx<8||c.sx>E-8)return!1;let Z=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Lr;if((Z?E-c.sx:c.sx)<13+X+(M?18:0))return!1;let J=Z?c.sx:c.sx-13-X,K=Z?c.sx+13+X:c.sx;return!(Math.abs(c.sy-ya)<34&&Lr>J-26&&Lr<K+26)}function Cx(c){let M=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(u)return c.sy>=110&&c.sy<=rs-26&&c.sx>20&&c.sx<M-20;if(c.sy<80||c.sy>rs-30||c.sx<8||c.sx>M-8)return!1;let E=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?M-c.sx:c.sx)>=13+E*.9}let rg=new mi,Nd=w(),sg=w(),Yc=w();function Px(c){let M=Oo;if(M<.05)return 1.5;sg.set(Vr.x/M,Vr.y/M,0),Nd.copy(c.weit).applyQuaternion(Nl);let E=innerHeight/(2*Math.tan(At.fov*Math.PI/360)),d=at.uFokus.value,P=Math.max(.01,Nd.length()),X=0;for(let Z=1;Z<=6;Z++){let J=Z*.25;rg.setFromAxisAngle(sg,M*J),Yc.copy(Nd).applyQuaternion(rg);let K=E/Math.max(1,d-Yc.z),ge=Lr+Yc.x*K,fe=ya-Yc.y*K;if(Yc.z/P<.06||fe<96||fe>rs-36||ge<40||ge>innerWidth-40)break;X=J}return X}function Lx(c){let M=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>rs-56)return!1;if(u)return!0;let E=c.schild||y0(),d=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,P=c.sx>=Lr;if((P?M-c.sx:c.sx)<13+d+10)return!1;let X=P?c.sx:c.sx-13-d,Z=P?c.sx+13+d:c.sx;return!(Math.abs(c.sy-ya)<34&&Lr>X-26&&Lr<Z+26)}function Ix(c){let M=c.schild||y0(),E=(M&&M.breit||230)*1.1,d=c.sx>=Lr,P=u?x(c.sx,E/2+10,innerWidth-E/2-10)-E/2:d?c.sx:c.sx-15-E,X=P+E+(u?0:15),Z=c.sy+(u?-19:0);for(let J=0;J<Zi.length;J++){let K=Ut[Zi[J]];if(K===c||!(K.zeigen&&K.t===0||K.lbl>.02)||K.sx<-900)continue;if(Math.abs(K.sy-c.sy)<26&&Math.abs(K.sx-c.sx)<70)return!1;let ge=K.schild;if(!ge)continue;let fe=(ge.breit||230)*(ge.k||1)/2,me=ge.da?ge.x:K.sx+(ge.seite||0)*(fe+13),Ie=ge.da?ge.y:K.sy;if(Math.abs(Ie-Z)<42&&P<me+fe+16&&X>me-fe-16)return!1}return!0}function ag(c){let M=c.schild;if(!M||c.sx<-900)return 0;let E=(M.breit||230)*(M.k||1)/2,d=(M.seite||0)*(E+(M.luft||13));for(let P=0;P<Zi.length;P++){let X=Ut[Zi[P]];if(X===c||!(X.lbl>.03)||!X.schild||!X.schild.da)continue;let Z=X.schild,J=Z.breit*(Z.k||1)/2;for(let K=1;K<=5;K++){let ge=K/6,fe=c.sx+(Lr-c.sx)*ge+d,me=c.sy+(ya-c.sy)*ge+(M.hoch||0);if(Math.abs(fe-Z.x)<E+J+10&&Math.abs(me-Z.y)<30)return 0}}return 1}ms.forEach(function(c,M){let E=x0(c.text,c.seite>0),d=St(M),P=M===0,X=M===Tt-1;E.el.classList.add("lw-antwort","lw-zufluss"),c.schild=E,u?(E.randX=c.seite,E.hoch=-34,E.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let Z=at.uFront.value,J=Z-d;return!(Vn>$.zuend)||J<-xt-yt||J>1.6?0:(E.ort.copy(c.p[0]),u?(P?p(-xt+.05,-xt+.3,J):p(-yt-.02,-yt+.08,J))*(1-(X?p(.25,.5,J):p(-.08,.02,J))):p(-xt,-xt+.28,J)*(1-p(.9,1.3,J)))}});let Dx=1.9,og=.14,Fx=.96,zx=2.2,lg=.995,kd=c=>lg-$1-c*Mx,cg=-9,ug=0;function Ux(c,M,E){let d=Math.tan(At.fov*Math.PI/360),P=x(E,Pe,Ye);tg(P,Gc),At.getWorldDirection(Cs);let X=2*Math.max(.5,nr.copy(Gc).sub(At.position).dot(Cs))*d/innerHeight,Z=1-p(te+.9,be-.45,P);Gc.x+=Ks*20*X*Z*No,Gc.y-=va*12*X*Z*No,Fi.copy(Gc),zi.copy(Fi).project(At),Lr=(zi.x*.5+.5)*innerWidth,ya=(-zi.y*.5+.5)*innerHeight;let J=Rl.material.uniforms,K=1,ge=0,fe=2.4,me=M*.045/$.auftakt,Ie=Math.exp(-Math.pow((me-.036)/.0055,2));K1<.034&&me>=.034&&me<.05&&Ni>0&&(un.ereignis("zuenden"),m0=Yt,Td=Yt*7.31%1),K1=me,me<.05?(K=p(.031,.037,me),ge=0,fe=2.4,p0&&(p0.style.opacity=(1-p(.016,.025,me)).toFixed(3)),Bl&&(Bl.style.setProperty("--lw-weg",p(.004,.026,me).toFixed(3)),Bl.style.setProperty("--lw-fort",p(.002,.012,me).toFixed(3))),Rd=!1):Rd||(Rd=!0,p0&&(p0.style.opacity="0"),Bl&&(Bl.style.setProperty("--lw-weg","1"),Bl.style.setProperty("--lw-fort","1")));let Be=(E-te)/(be-te),Je=ye(M),$e=Je>0&&M<oe;Pd=Be;let pe=!$e&&M>=oe?er:0,rt=0,on=0,Ct=0,De=!1;{let Kt=x((M-$.ring[0])/($.ring[1]-$.ring[0]),0,1);Ho=1-(1-Kt)*(1-Kt)*(1-Kt)}{let Kt=x((M-$.eng[0])/($.zuend-$.eng[0]),0,1);ir=Kt*Kt*(.55+.45*Kt)}if(Ps=p($.zuend-.003,$.zuend+.0015,M),v0=(As+(Rn-As)*Math.pow(1-ir,1.25))*(.1+.9*Ho),$e){let Kt=at.uZug.value*.18/(be-te),Pi=p(.03,.4,Math.abs(at.uZug.value)),bt=p(.3,1,Je)*(1-p(oe-.0035,oe-4e-4,M));ko=p(Ju[0],Ju[1],Be)*(1-p(Ju[2],Ju[3],Be));{let qt=ja?Ja-O1:0,Ae=ja?Qa-H1:0;O1=Ja,H1=Qa;let ft=Math.abs(qt)<.4&&Math.abs(Ae)<.4?1:0,di=1-Math.exp(-c*5),ni=Math.max(c,.008),k=1-Math.exp(-c*9);Xc+=(Ja-Xc)*k,Zc+=(Qa-Zc)*k;let Ne=Math.max(Math.abs(Xc),Math.abs(Zc)),tt=Math.hypot(Xc,Zc)||1,Fn=Dx*Math.pow(x((Ne-og)/(Fx-og),0,1),zx)*No*(Md?1:0),dn=(-(qt/ni)*1.35*ft-Xc/tt*Fn-Nc*1+(u?.3:.03))*bt,ki=(-(Ae/ni)*1.35*ft-Zc/tt*Fn-x(Ni*22,-.5,.5)*bt*(1-p(.45,.62,Be)))*bt;Vr.x+=(ki-Vr.x)*di,Vr.y+=(dn-Vr.y)*di;{let En=Math.hypot(Vr.x,Vr.y);En>3.4&&Vr.multiplyScalar(3.4/En)}let $t=Math.hypot(Vr.x,Vr.y);$t>1e-5&&(W1.set(Vr.x/$t,Vr.y/$t,0),q1.setFromAxisAngle(W1,$t*c),Nl.premultiply(q1).normalize(),V1+=$t*c),Oo=$t}At.getWorldDirection(Cs),G1.copy(At.position).sub(Fi).normalize(),Dd.set(0,-E,0),J1.copy(j1).invert().premultiply(io),j1.copy(io);let vi=Do;for(let qt=0;qt<er;qt++){let Ae=Ut[qt],ft=x((Be-(Ae.g-Ae.reise))/Ae.reise,0,1);ft>0&&!Ae.los&&(Ae.flugMit=!!(Ae.zeigen&&Ae.schild));let di=ft>0&&Ae.flugMit,ni=di?ft*(.55+.45*ft):ft*ft*(.3+.7*ft);if(Ae.eFlug=ni,ft>0&&ft<1){(Ae.eAlt===null||Ae.eAlt===void 0)&&(Ae.eAlt=ni,Ae.ev=0,Ae.bew=0);let En=(ni-Ae.eAlt)/Math.max(c,.001),bi=Math.sign(Ae.ev)*p(.05,.25,Math.abs(Ae.ev));Ae.eAlt=ni,Ae.ev+=(En-Ae.ev)*(1-Math.exp(-c*6)),Ae.bew+=(bi-Ae.bew)*(1-Math.exp(-c*(bi*Ae.bew>=0&&Math.abs(bi)>Math.abs(Ae.bew)?7:4.5)))}else Ae.eAlt=null,Ae.ev=0,Ae.bew=0;let k=p(Ae.geb,Ae.geb+.26,Je);Ae.eb=k;let Ne=.8+.2*Math.sin(Yt*(.45+Ae.k%.9)+Ae.k)+.55*Math.pow(Math.max(0,Math.sin(Yt*(.11+Ae.k*7.7%.09)+Ae.k*3.1)),60),tt=k*(1-p(.88,1,ft)),Fn=.024*(1-ni);if(to.copy(Ae.heim),!Ae.text||Ae.versteckt){zi.copy(Fi).addScaledVector(Ae.weit,1+.6*(1-k)*(1-k)),to.lerp(zi,ko);let En=Ae.weit.dot(G1),bi=En/Math.max(.01,Ae.weit.length());Ae.dvz=(Ae.dvz||0)+((bi-(Ae.vz||0))/Math.max(c,.001)-(Ae.dvz||0))*(1-Math.exp(-c*4)),Ae.vz=bi,Ae.nah=En}if(ft>0){if(Ae.los||(Ae.los=w().copy(to),Ae.tVor=ft,Ae.tBew=Yt,ft<.7&&(Ae.flugMit||Ae.hell>1.2)&&(Ae.schweif=Jv())),ft>Ae.tVor+1e-6&&(Ae.tBew=Yt),di){let En=p(0,.4,ft)*x((ft-Ae.tVor)/Math.max(c,.001)/.25,0,1);En>.001&&(Q1.identity().slerp(J1,En),Ae.los.sub(Dd).applyQuaternion(Q1).add(Dd))}Ae.tVor=ft,to.copy(Ae.los)}else Ae.los=null,Ae.flugMit=!1;if((ft<=0||ft>=1)&&Ae.schweif>=0){let En=Ae.schweif*(gs+1)*2;for(let bi=0;bi<(gs+1)*2;bi++)vi.aa[En+bi]=0;r1(Ae)}Ae.t=ft;let dn=Math.exp(-Math.max(0,Yt-Ae.klick)*1.6),ki=x(ft-Kt/Ae.reise,0,1);Ae.ort.set(to.x+Math.sin(Yt*.33+Ae.k)*Fn,to.y+Math.sin(Yt*.29+Ae.k*1.7)*Fn,to.z).lerp(Fi,ni);{let En=di?ki*(.55+.45*ki):ki*ki*(.3+.7*ki);nr.copy(to).lerp(Fi,En)}if(Ae.schweif>=0&&Ae.los){let En=Math.abs(Ae.bew||0),bi=(Ae.bew||0)<0,vn=(di?.24:.17)*p(0,.7,En),Se=tt*p(0,.09,ft)*(1-p(.8,.97,ft))*(di?.62:.2*Math.min(1.5,Ae.hell))*p(0,.45,En),Le=(di?7.5:4.2)*(u?.8:1);Ma.copy(Fi).sub(Ae.los).normalize();for(let dt=0;dt<=gs;dt++){let yn=(Ae.schweif*(gs+1)+dt)*2,ii=dt*vn/gs,rn=bi?Math.min(1,ni+ii):Math.max(0,ni-ii);zi.copy(Ae.los).lerp(Fi,rn),vi.pos.set([zi.x,zi.y,zi.z,zi.x,zi.y,zi.z],yn*3),vi.tan.set([Ma.x,Ma.y,Ma.z,Ma.x,Ma.y,Ma.z],yn*3),vi.aa[yn]=vi.aa[yn+1]=(bi?ni+ii<1:ni>ii)?Se:0,vi.bb[yn]=vi.bb[yn+1]=Le*(1-.82*dt/gs)}De=!0}tt>.05?(zi.copy(Ae.ort).project(At),Ae.sx=(zi.x*.5+.5)*innerWidth,Ae.sy=(-zi.y*.5+.5)*innerHeight):Ae.sx=-999,Ae.hov=Ae.lbl,s1.set([Ae.ort.x,Ae.ort.y,Ae.ort.z,nr.x,nr.y,nr.z],qt*6);let $t=Ae.schweif>=0&&ft>0?p(0,.12,ft)*p(0,.5,Math.abs(Ae.bew||0)):0;nd[qt*2]=tt*Ae.hell*(Ne+1.3*ni)*(1+1.4*Ae.hov+2.2*dn+(di?.9:.5)*$t),nd[qt*2+1]=tt*Ae.hell*(ft>0&&ft<1?1:0)*Pi*(Ae.schweif>=0?.35:1),Qu[qt*2]=Ae.gr*(1+.6*Ae.hov+.9*dn+(di?.35:.15)*$t),id[qt*2]=id[qt*2+1]=Math.min(1,Ae.hov*1.6+(di?1:0)),Ae.sicht=Ae.versteckt?Ae.hov*tt:p(Ae.auf,Ae.auf+.07,Be)*(1-p(.55,.92,ft)),pe+=p(0,.028,Be-Ae.g);{let En=(Be-Ae.g)/.06;En>0&&En<1&&(rt+=Math.sin(En*Math.PI)*(1-En))}Be>=Ae.g&&on++,ft>=.94&&Ct++}rt=Math.min(rt,1.1),Ol+=(rt-Ol)*(1-Math.exp(-c*5)),rt=Ol;{let qt=u?2:6,Ae=1-Math.exp(-c*7),ft=Be>Y1,di=innerWidth,ni=Oo<.5,k=ni?1.5:.7;Rx(),Be<Y1-.02&&Ut.forEach(vn=>{vn.fin=!1}),Zi.forEach(vn=>{let Se=Ut[vn];Se.t>=.985?Se.zeigen&&(Se.zeigen=!1,Se.sperre=Yt+2):Se.t>0&&Se.t<.9&&Ni<0&&Se.flugMit&&!Se.zeigen&&Se.schild&&Se.schild.id===Se?(Se.zeigen=!0,Se.seit=Yt,Se.dimm=1):Se.zeigen&&Se.t===0&&!(ft&&Se.fin?Se.sx>0&&Se.sx<di&&Se.sy>60&&Se.sy<rs-24&&Se.vz>-.3:Yt-Se.seit<k?Cx(Se):Bd(Se,!1))&&(Se.zeigen=!1,Se.fin=!1,Se.sperre=Yt+1.2)}),Be<kl-.02&&(kl=-9);let Ne=-1,tt=9;for(let vn=0;vn<er;vn++){let Se=Ut[vn],Le=Se.g-Se.reise;Se.t===0&&Le>Be&&Le<tt&&(tt=Le,Ne=vn)}let Fn=(vn,Se)=>ag(Ut[Se])-ag(Ut[vn])||Ut[vn].seit-Ut[Se].seit,dn=vn=>!Zi.some(Se=>Ut[Se].fin&&Ut[Se].finPlatz===vn&&(Ut[Se].zeigen||Ut[Se].t>0&&Ut[Se].t<1));if(ft){let vn=Zi.filter(Se=>{let Le=Ut[Se];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(Fn);for(let Se=vn.length-1;Se>=0;Se--){let Le=Ut[vn[Se]],dt=0;for(;dt<qt&&!(dn(dt)&&kd(dt)>=Be+.003);)dt++;let yn=dt<qt?kd(dt):Be+.003,ii=Math.min($1,lg-yn);if(ii<.03){Le.zeigen=!1;continue}Le.g=yn+ii,Le.reise=ii,Le.fin=!0,Le.finPlatz=dt<qt?dt:-1}}else if(Ne>=0&&!Ut[Ne].zeigen&&tt-Be<.03&&Ni>0&&tt-kl>.055){let vn=Zi.filter(Le=>Ut[Le].t>0&&Ut[Le].t<.985&&Ut[Le].flugMit&&Ut[Le].schild).map(Le=>Ut[Le].schild.seite),Se=Zi.filter(Le=>{let dt=Ut[Le];return dt.zeigen&&dt.t===0&&dt.lbl>.5&&Yt-dt.seit>.9&&(u?!vn.length:vn.indexOf(dt.schild.seite)<0)}).sort(Fn)[0];if(Se!==void 0){let Le=Ut[Ne],dt=Ut[Se];[Le.g,dt.g]=[dt.g,Le.g],[Le.reise,dt.reise]=[dt.reise,Le.reise],dt.reise=.17,dt.g=tt+.17,kl=tt}}let ki=Zi.filter(vn=>{let Se=Ut[vn];return Se.zeigen&&Se.t===0||Se.lbl>.02&&(!u||Se.t===0)}).length,$t=ni?Je<.95?.4:.22:.14,En=!ft;if(ft)for(let vn=0;vn<qt;vn++)dn(vn)&&kd(vn)>=Be+.03&&(En=!0);let bi=ft&&!En&&ki<2;if(bi&&(En=!0),ki<qt&&En&&Je>.2&&Yt-Fd>$t){let vn=Zi.filter(Se=>{let Le=Ut[Se];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Yt)&&(ft&&!bi||Le.g-Le.reise-Be>(bi?.015:.035))&&(ni?Bd(Le,!0):Lx(Le)&&(Le.dauer=Px(Le))>=(ki<2?.5:.75))}).sort((Se,Le)=>ni?Ut[Le].nah-Ut[Se].nah:Ut[Le].dauer-Ut[Se].dauer||Ut[Le].nah-Ut[Se].nah);for(let Se=0;Se<vn.length&&ki<qt&&Yt-Fd>$t;Se++){let Le=Ut[vn[Se]];if(Ix(Le)&&Tx(Le)&&(Le.zeigen=!0,Le.seit=Yt,Le.schieb=0,Le.dimm=1,Le.fin=bi,Le.finPlatz=-1,Le.vzMin=ni?.1:-.02,ki++,Fd=Yt,Oo>.2&&Yt-cg>.28&&(cg=Yt,un.ereignis("tipp",vn[Se])),!ft)){let dt=null;for(let yn=0;yn<er;yn++){let ii=Ut[yn];!ii.zeigen&&ii.t===0&&(!dt||ii.g-ii.reise>dt.g-dt.reise)&&(dt=ii)}dt&&dt.g-dt.reise>Le.g-Le.reise&&([Le.g,dt.g]=[dt.g,Le.g],[Le.reise,dt.reise]=[dt.reise,Le.reise])}}}Ut.forEach(vn=>{vn.vorn=0}),Zi.forEach(vn=>{let Se=Ut[vn];Se.dimmZ=1,Se.schiebZ=0});{let vn=Zi.filter(Se=>Ut[Se].lbl>.03&&Ut[Se].schild&&Ut[Se].schild.da);vn.forEach(Se=>{let Le=Ut[Se],dt=Le.schild,yn=dt.breit*(dt.k||1)/2+14,ii=11*(dt.k||1)+14;Math.abs(Lr-dt.x)<yn&&Math.abs(ya-dt.y)<ii&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Se=0;Se<vn.length;Se++)for(let Le=Se+1;Le<vn.length;Le++){let dt=Ut[vn[Se]],yn=Ut[vn[Le]],ii=dt.schild,rn=yn.schild,wa=ii.y-(dt.schieb||0),Ea=rn.y-(yn.schieb||0),Ds=dt.t>0&&Yt-(dt.tBew||-9)<.4,we=yn.t>0&&Yt-(yn.tBew||-9)<.4,xe=Ds||we;if(Math.abs(ii.x-rn.x)>(ii.breit*(ii.k||1)+rn.breit*(rn.k||1))/2+(xe?34:12)||Math.abs(wa-Ea)>=(xe?62:44))continue;if(xe){(Ds&&we?dt.t>yn.t?dt:yn:Ds?yn:dt).dimmZ=0;continue}let _e=(44-Math.abs(wa-Ea))/2,ct=wa<=Ea?dt:yn,Xt=ct===dt?yn:dt;if(ct.schiebZ-=_e,Xt.schiebZ+=_e,Math.abs(ii.y-rn.y)<(ni?21:34)&&Math.abs(ii.x-rn.x)<(ii.breit*(ii.k||1)+rn.breit*(rn.k||1))/2+(ni?-4:10)){let Vt=dt.seit>yn.seit?dt:yn;Vt.dimmZ=0,ni||(Vt.dimm=Math.min(Vt.dimm===void 0?1:Vt.dimm,.5))}}Zi.forEach(Se=>{let Le=Ut[Se];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}Wc=0,Zi.forEach(vn=>{let Se=Ut[vn];Se.dimm=(Se.dimm===void 0?1:Se.dimm)+(Se.dimmZ-(Se.dimm===void 0?1:Se.dimm))*(1-Math.exp(-c*(Se.dimmZ<Se.dimm?15:9))),Se.schieb=(Se.schieb||0)+(Se.schiebZ-(Se.schieb||0))*(1-Math.exp(-c*5));let Le=Se.zeigen?(Se.t>0?1:Se.fin?p(-.35,-.05,Se.vz):p(Se.vzMin===void 0?.1:Se.vzMin,(Se.vzMin===void 0?.1:Se.vzMin)+.2,Se.vz))*p(.3,.7,ko):0;if(Se.lbl+=(Le-Se.lbl)*Ae,Se.t>0){let dt=Se.sx>-900?Math.hypot(Se.sx-Lr,Se.sy-ya):0;(Se.d0===null||Se.d0===void 0)&&(Se.d0=Math.max(dt,40));let yn=Math.min(p(.08,.26,dt/Se.d0),p(22,58,dt))*(1-p(.9,.975,Se.t));yn*=1-p(.15,.5,nr.copy(Se.ort).distanceTo(At.position)-Fi.distanceTo(At.position)),Se.lbl=Math.min(Se.lbl,yn),Se.zug=1-yn}else Se.d0=null,Se.zug=0;Se.vorn=Se.lbl,Se.zeigen&&Se.t>0&&(Se.mit=!0),Se.mit&&Se.t<.985&&(Wc=Math.max(Wc,p(.8,.985,Se.t))),Se.mit&&Se.t>=.95?(Se.mit=!1,Ni>0&&!Se.wTon&&(Se.wTon=!0,Cd=Yt,un.ereignis("wunsch",vn))):Se.t===0&&(Se.mit=!1,Se.wTon=!1)})}vs.attributes.position.needsUpdate=!0,vs.attributes.aA.needsUpdate=!0,vs.attributes.aG.needsUpdate=!0,vs.attributes.aS.needsUpdate=!0,rd.striche.material.uniforms.uStrich.value=Pi,(De||vi.m.visible)&&["position","aTan","aA","aB"].forEach(qt=>{vi.g.attributes[qt].needsUpdate=!0}),vi.m.visible=De,Ct>g0&&g0>=0&&Ni>0&&Yt-X1>.075&&(X1=Yt,un.ereignis("idee",Ct/er)),g0=Ct}else g0=Be<=-.02?0:er,ko=0,_x=-1,kl=-9,Wc=0,Oo=0,Vr.set(0,0,0),Ol*=Math.exp(-c*1.6),M<oe&&(Ol=0),rt=Ol,Do.m.visible&&(Do.m.visible=!1,Do.aa.fill(0),Ut.forEach(r1)),Zi.forEach(Kt=>{let Pi=Ut[Kt];Pi.zeigen=!1,Pi.lbl=0,Pi.mit=!1,Pi.zug=0});rd.punkte.visible=rd.striche.visible=$e;{let Kt=$e&&ko>.5&&!u;Kt!==eg&&(eg=Kt,i.classList.toggle("lw-o-wolke",Kt))}Vo!==null&&Vo<$.ring[0]&&M>=$.ring[0]&&M<$.eng[0]&&Ni>0&&(Ld=Yt,un.ereignis("ring")),Vo!==null&&Vo<$.eng[0]+.003&&M>=$.eng[0]+.003&&Ni>0&&un.ereignis("enger"),Vo!==null&&Vo<$.zuend&&M>=$.zuend&&Ni>0&&(Qs=Yt,at.uWelle0.value.set(qc.x,qc.y,qc.z,Yt),un.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Vo=M;let Oe=Yt-Qs,_t=Qs>0&&Oe>=0&&Oe<4,lt=_t?(1-Math.exp(-Oe*30))*Math.exp(-Oe*3):0,Me=Yt-Ld,tn=Ld>0&&Me>=0&&Me<3&&M<$.zuend?(1-Math.exp(-Me*20))*Math.exp(-Me*2.4):0,Et=ui.material.uniforms;ui.visible=Ho>.002&&Ps<1&&M<$.zuend+.004,ui.visible&&(ui.position.copy(Fi),Et.uR.value=v0,Et.uB.value=(u?.019:.0165)*(1-.4*ir)+.005,Et.uA.value=p(0,.22,Ho)*(.8+2*ir*ir+.55*tn)*(1-Ps),Et.uEng.value=ir,Et.uInnen.value=.1*Ho+1.25*Math.pow(ir,1.5));let Cn=Nr.material.uniforms;if(Nr.visible=_t||ir>.02&&Ps<1,Nr.visible){let Kt=_t?qc:Fi,Pi=2*Math.max(.5,nr.copy(Kt).sub(At.position).dot(Cs))*d/innerHeight;Nr.position.copy(Kt),Cn.uPx.value=u?620:900,Nr.scale.setScalar(Cn.uPx.value*Pi),Cn.uA.value=_t?Oe:-1,Cn.uEng.value=ir*ir*(1-Ps)}if(kr.visible=_t&&Oe<1,kr.visible){let Kt=kr.material.uniforms;kr.position.copy(qc),Kt.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-Oe*4.5)),Kt.uB.value=.012+.03*Oe,Kt.uA.value=Math.exp(-Oe*5.5)*.55*(1-Math.exp(-Oe*40))}let Ze=ji.material.uniforms,mn=M>$.zuend,hn=0,$n=-1,gn=0,fn=0;if(a&&(Id+=((no===null?0:(E-no)/Math.max(c,.004))-Id)*(1-Math.exp(-c*9))),ms.forEach(function(Kt,Pi){let bt=St(Pi),vi=mn?x((E-(bt-xt))/xt,0,1):0;Kt.z.set(vi*vi*(3-2*vi)*.55+vi*.45,p(bt+.05,bt+1.05,E),p(bt-xt+.3,bt-.2,E)*(1-p(bt+.9,bt+2.7,E)),mn?p(bt-xt,bt-xt+.32,E):0);let qt=a?bt-(Kt.vor||0):bt,Ae=mn?p(qt,qt+.32,E):0;if(hn+=Ae,a){if(E<qt-.3||!mn)Kt.tonDa=!1,Kt.blitzZeit=-99,Kt.tAn=-99;else if(!Kt.tonDa)if(no!==null&&no<qt&&Ni>0){let tt=Math.min(Id,(E-no)/Math.max(c,.004)*1.5),Fn=E>=qt?0:tt>1e-4?(qt-E)/tt:9;if(Fn<.11){let dn=un.muendung?un.muendung(Pi,Fn):null;(dn!==null||Fn===0)&&(Kt.tonDa=!0,Kt.blitzZeit=Yt+(dn||0),Kt.tAn=-99)}}else E>=qt&&(Kt.tonDa=!0)}else no!==null&&no<bt&&E>=bt&&Ni>0&&mn?(Kt.blitzZeit=Yt,Kt.tAn=-99,un.ereignis("muendung",Pi)):E<bt-.05&&(Kt.blitzZeit=-99,Kt.tAn=-99);let ft=Yt-Kt.blitzZeit,di=Kt.blitzZeit>0&&ft>=0&&ft<4,ni=di?Math.exp(-ft*2.1)*(1-Math.exp(-ft*16)):0,k=a&&Kt.pT?-Kt.pT.y:bt-Pn,Ne=di?k+ft*2.6:99;if(Kt.blitz=mn?.45*Math.exp(-Math.pow((E-qt)/.38,2))+.9*ni:0,di&&Ne>=E-.05&&Kt.tAn<0&&(Kt.tAn=Yt),Ze.uKom.value[Pi].set(k,Ae,Ne,di?Math.exp(-ft*.9)*(1-Math.exp(-ft*25))*(1-p(E-.1,E+.3,Ne))*1.1:0),Kt.tAn>0){let tt=Yt-Kt.tAn;tt<2.5&&(fn=Math.max(fn,(1-Math.exp(-tt*14))*Math.exp(-tt*2.4)))}Kt.blitz>gn&&(gn=Kt.blitz,$n=Pi)}),no=E,Tl.visible=mn&&E>St(0)-xt-.05&&E<St(Tt-1)+2.8,pa.visible=gn>.01,pa.visible){let Kt=ms[$n],Pi=a&&Kt.pT?Kt.pT:Kt.p[3],bt=pa.material.uniforms,vi=2*Math.max(.5,nr.copy(Pi).sub(At.position).dot(Cs))*d/innerHeight;bt.uStark.value=Math.min(.9,.75*gn),bt.uUnruhe.value=.15,bt.uGlimm.value=0,bt.uSplit.value.set(9,0),bt.uBunt.value=0,bt.uWeich.value=1,ad(pa,Pi,1.4+1.4*gn,(15+26*gn)*(u?.7:1),vi)}let ci=2*Math.max(.5,Math.hypot(At.position.x,At.position.z))*d/innerHeight;ji.visible=M>=$.zuend-.001&&E>Ve+.005&&E<30,ji.visible&&(Ze.uKern.value=(u?1.3:1.55)*ci,Ze.uEnde.value=E,Ze.uAn.value=1,Ze.uZuend.value=_t?Math.exp(-Oe*5)*.6:0,Ze.uBreit.value=Math.min(1.8,((Ze.uKern.value*(1+Tt*Ze.uSchritt.value)*2.7+2*ci)*2+4*ci)*2.8*3.4));let Mi=pe/er,Dr=p(Ve,ot,E),Fr=1-p(.5,.9,Mi),hi=Math.abs(Ni);Ad-=c,(Ad<=0||hi>.02&&Z1<=.02&&Yt-m0>.7)&&Fr>0&&K>.9&&(m0=Yt,Td=Yt*7.31%1,Ad=3+Yt*3.7%1*1.4),Z1=hi;let Gr=Yt-m0;J.uSplit.value.set(Fr>0?Gr:9,Td);let rr=Yt-Cd,ln=Math.max(Wc,rr>=0&&rr<3.5?Math.exp(-rr*2.3):0)*1.45;J.uGlimm.value=(Math.exp(-Gr*5)*.55+Math.min(.6,hi*7))*(.35+.65*Fr)+rt*.7+at.uPuls.value*.5+Ie*1.4+ln*1.05+tn*.9+ir*ir*(1-Ps)*.8+lt*1.2+fn*.9,J.uGlimm.value+=.7*p(.92,1,Mi)*(1-Ps),J.uUnruhe.value=(1-.62*Mi)*(1-.5*Dr)+ir*(1-Ps)*.5,J.uFlach.value=ge,J.uStark.value=K*(1-p(-.2,4,E)*.85);let Wr=p($.zuend-.0015,$.zuend+.0025,M),ss=1-.5*Math.pow(ir,1.4),ba=p(.92,1,Mi)*(1-Wr),Ls=(me<.05?fe:2.4+4.6*Mi+.6*Dr+rt*.9)*(1+.9*Ie+.36*ln+.3*tn+.25*fn),Is=(13+37*Mi+14*Dr)*(1+rt*.12+1.5*Ie+.42*ln+.3*tn+.18*fn)*(u?.65:1)*ss*(1+.3*ba),Ti=(2.2+.22*hn)*(1+.35*fn)*(u?.85:1),Sa=(13+1.6*hn)*(1+.45*fn+.35*lt)*(u?.75:1);ad(Rl,Fi,Ls+(Ti-Ls)*Wr,Is+(Sa-Is)*Wr,X),Rl.visible=J.uStark.value>.002,J.uWarm.value=p(0,.3,Mi)*(1-Wr)*(1-.6*ir),at.uFunkeL.value.set(Fi.x,Fi.y,Fi.z,J.uStark.value*(.6+.9*Mi+.5*tn+.5*ir*(1-Ps)+1.6*lt+.6*fn)),at.uRingL.value.set(Fi.x,Fi.y,Fi.z,v0),at.uRingHell.value=ui.visible?p(0,.5,Ho)*(.35+2*ir)*(1-Ps):0,at.uStrahlL.value.set(Ve,E,ji.visible?(.42+.085*hn)*(1+1.5*lt):0,Ze.uKern.value*(1+Ze.uSchritt.value*hn)*2.7+2*ci),ug=hn}Un.forEach(function(c){let M=c.b/2+.04,E=c.h/2+.04,d=[],P=[];[[0,E,M,E,0,.25],[M,E,M,-E,.25,.7],[M,-E,0,-E,.7,1]].forEach(J=>{[1,-1].forEach(K=>{d.push(J[0]*K,J[1],0,J[2]*K,J[3],0),P.push(J[4],J[5])})});let X=new Qn;X.setAttribute("position",new wi(d,3)),X.setAttribute("aL",new wi(P,1));let Z=new Na(X,Pc.material.clone());Z.renderOrder=16,Z.frustumCulled=!1,c.gruppe.add(Z),c.rahmen=Z.material.uniforms});let hg=Ke.farben.map(function(c,M){let E=Vc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let d={};return ie(li(M)).getRGB(d,xi),E.el.style.setProperty("--lw-f","rgb("+[d.r,d.g,d.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),Hl=[],Od=[],fg=new Float32Array(Re),Hd=new Float32Array(Re),Vd=w(),M0=w(),zi=w(),Ma=w();for(let c=0;c<Re;c++)Hl.push(w()),Od.push({x:0,y:0,w:0});let $c=new Qn,dg=new Float32Array(Re*6),Gd=new Float32Array(Re*2);$c.setAttribute("position",new Jt(dg,3).setUsage(jr)),$c.setAttribute("aA",new Jt(Gd,1).setUsage(jr));let b0=new Na($c,new en(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Rt)));b0.frustumCulled=!1,b0.renderOrder=5,Ht.add(b0);let Wd=-1,pg=0,S0=1.4,w0=null;function mg(){let c=Math.tan(Dl*Math.PI/360),M=At.aspect<.8;!w0&&Ya&&(w0=Ya.closest(".lw-text"));let E=w0?w0.offsetTop:0;return(E>20?1-2*Math.max(M?120:96,E-(M?26:58))/innerHeight:M?.7:.53)*6.2*c}function Bx(c,M){let E=Math.tan(At.fov*Math.PI/360),[d,P]=Un,X=ds,Z=M>4.7&&M<P.oben_s-3||!!X&&M>P.unten_s+4.6&&M<X.oben_s-2.4,J=st&&!u?p(se+.62,se+.9,M)*(1-p(se+1.9,se+2.3,M)):0;if(Z){At.getWorldDirection(Cs),Vd.setFromMatrixColumn(At.matrixWorld,0),M0.setFromMatrixColumn(At.matrixWorld,1);let me=0;for(let Je=0;Je<Re;Je++){let $e=Od[Je];ha(Je,M,qs,Hl[Je],Ma),$e.w=2*Math.max(.5,nr.copy(Hl[Je]).sub(At.position).dot(Cs))*E/innerHeight,nr.copy(Hl[Je]).project(At),$e.x=(nr.x*.5+.5)*innerWidth,$e.y=(-nr.y*.5+.5)*innerHeight,me=Math.max(me,$e.y),ha(Je,M+.85,qs,zi,Ma),zi.project(At),fg[Je]=(zi.x*.5+.5)*innerWidth}let Ie=me+(u?46:70);for(let Je=0;Je<Re;Je++)Hd[Je]=x(fg[Je],70,innerWidth-70);let Be=1-p(se+2.6,se+4.2,M);for(let Je=0;Je<Re;Je++){let $e=hg[Je],pe=Od[Je],rt=Pt(Je),on=u?4.9+.5*Je:5+.29*Je,Ct,De;if(u)Ct=p(rt-.83,rt-.63,M)*(Je<Re-1?1-p(rt-.05,rt+.13,M):1-p(rt+.35,rt+.7,M)),De=p(rt-.83,rt-.63,M);else{Ct=p(rt-.95,rt-.45,M)*Be,De=p(rt-.4,rt-.15,M)*(Je<Re-1?1-p(rt+Kn-.65,rt+Kn-.42,M):st?1-p(se+.3,se+.5,M):1)*(1-p(se+1.6,se+2.6,M)),De=Math.max(De,J);let Me=x(Math.round((M-cn)/Kn),0,Re-1),tn=p(cn-1.2,cn-.7,M)*(1-p(se+(st?.3:.4),se+(st?.7:1.2),M));Je!==Me&&(Ct*=1-.55*tn)}let Oe=Je===d.leit?d:P,_t=Je===d.leit?p(ps+.05,ps+1.05,M)*(1-p(d.oben_s-3.9,d.oben_s-2.7,M)):Je===P.leit?p(d.unten_s+5.2,d.unten_s+6.2,M)*(1-p(P.oben_s-3.9,P.oben_s-2.7,M)):0;if(X&&Je===X.leit){let Me=p(P.unten_s+5.2,P.unten_s+6.2,M)*(1-p(X.oben_s-3.9,X.oben_s-2.7,M));Me>_t&&(_t=Me,Oe=X)}Ct=Math.max(Ct,_t),De=Math.max(De,p(.5,1,_t));{let Me=_t>.02?Oe.leitText:st&&(u||M>se+.56)?st[Je]:Ke.farben[Je][1];$e.platz.textContent!==Me&&($e.el.classList.toggle("lw-leit",_t>.02),$e.el.classList.toggle("lw-konz",!!st&&Me===st[Je]),$e.platz.textContent=Me,$e.breit=Math.max($e.el.offsetWidth,$e.platz.offsetWidth)+8||0)}$e.sicht=Ct,$e.ort.copy(Hl[Je]).addScaledVector(Vd,(Hd[Je]-pe.x)*pe.w).addScaledVector(M0,(pe.y-Ie)*pe.w),Math.abs(De-$e.platzA)>.004&&($e.platzA=De,$e.platz.style.opacity=De.toFixed(3));let lt=(Ie-15-pe.y-10)/Math.max(1,Ie-pe.y);nr.copy(Hl[Je]).addScaledVector(M0,-10*pe.w),zi.copy(nr).addScaledVector(Vd,(Hd[Je]-pe.x)*pe.w*lt).addScaledVector(M0,-(Ie-15-pe.y-10)*pe.w),dg.set([nr.x,nr.y,nr.z,zi.x,zi.y,zi.z],Je*6),Gd[Je*2]=Ct*.22,Gd[Je*2+1]=Ct*.8}$c.attributes.position.needsUpdate=!0,$c.attributes.aA.needsUpdate=!0}else for(let me=0;me<Re;me++)hg[me].sicht=0;b0.visible=!1;let K=x(Math.floor((M-cn)/Kn)+1,0,Re);K>Wd&&Wd>=0&&Ni>0&&Yt-pg>.09&&(pg=Yt,un.ereignis("bahn",K-1)),Wd=K;let ge=p(qe-1.5,qe+1.2,M),fe=ju.material.uniforms;if(ju.visible=ge>.001,ju.visible){At.getWorldDirection(Cs);let me=2*Math.max(.5,nr.copy(o1).sub(At.position).dot(Cs))*E/innerHeight;S0+=(mg()-S0)*(1-Math.exp(-c*5)),fe.uStark.value=ge,fe.uGlimm.value=at.uPuls.value*.7,fe.uUnruhe.value=.8-.1*Fl,fe.uBunt.value=.6+.1*Fl,ad(ju,o1,3.2+Fl*1.5+at.uPuls.value*1.2,(24+Fl*13)*(u?.7:1),me)}}let gg=Zt?Rs(Zt.licht):null,Ir={t:0},Vl=Zt?Zt.baue({szene:Ht,kamera:At,renderer:de,U:at,KUNDE:hr,LEICHT:u,ADD:Rt,weich:p,klemme:x,tafel:Rs,v3:w,spektrum:ie,zuf:G,BAHN_X:Mt,S_ST:mr,ZONE:ds,L3:pt,wurzel:e,html:i,Klang:un,schild:Vc,leuchten:tr,korn:zo,param:n,bandOrt:(c,M,E,d)=>ha(c,M,qs,E,d)}):null;window.addEventListener("resize",Ed),Ed(),f0();let Jc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Qc=null,E0=-1,qd=Jc?(function(){let c=document.createElement("canvas"),M=c.getContext("2d");if(!M)return null;let E=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",c);let d=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],P=d.map(function(De){let Oe=document.createElement("canvas"),_t=96,lt=_t/2,Me=Oe.getContext("2d");Oe.width=Oe.height=_t;let tn=function(Et,Cn,Ze,mn,hn){let $n=Me.createRadialGradient(0,0,0,0,0,Ze);$n.addColorStop(0,mn),$n.addColorStop(.3,hn),$n.addColorStop(1,"rgba(0,0,0,0)"),Me.save(),Me.translate(lt,lt),Me.scale(Et,Cn),Me.fillStyle=$n,Me.beginPath(),Me.arc(0,0,Ze,0,6.2832),Me.fill(),Me.restore()};return Me.globalCompositeOperation="lighter",tn(1,1,lt*.5,"#ffffff",De),tn(1,.085,lt,"#ffffff",De),tn(.085,1,lt,"#ffffff",De),Oe}),X=[],Z=1,J=0,K=0,ge=!0,fe=0,me=Math.random(),Ie=0,Be=0,Je=0,$e=function(){Z=Math.min(u?1.25:1.5,window.devicePixelRatio||1),J=innerWidth,K=innerHeight,c.width=Math.round(J*Z),c.height=Math.round(K*Z),ge=!0};$e(),window.addEventListener("resize",$e);let pe=(De,Oe)=>De+(Oe-De)*Math.random(),rt=(Jc===2?120:64)*(u?.6:1),on=Jc===2?1.3:1;function Ct(De,Oe){let _t=De[2]-De[0],lt=De[3]-De[1],Me=Oe%1*2*(_t+lt);return Me<_t?[Me-_t/2,-lt/2]:Me<_t+lt?[_t/2,Me-_t-lt/2]:Me<2*_t+lt?[_t/2-(Me-_t-lt),lt/2]:[-_t/2,lt/2-(Me-2*_t-lt)]}return{stoss(De){let Oe=De[2]-De[0],_t=De[3]-De[1],lt=Math.hypot(Oe,_t)/2;Be=(De[0]+De[2])/2,Je=(De[1]+De[3])/2;for(let Me=0;Me<rt;Me++){let tn=Math.random()*6.2832,Et=pe(.42,1.12)*lt*(Math.random()<.2?1.2:1),Cn=pe(1.7,2.6);X.push({x:Math.cos(tn)*Oe*.04,y:Math.sin(tn)*_t*.04,vx:Math.cos(tn)*Et*Cn,vy:Math.sin(tn)*Et*Cn*.8-pe(0,30),zug:Cn,fall:pe(18,46)*on,r:pe(8,17)*(Math.random()<.14?1.6:1)*on*(u?.8:1),alt:-pe(0,.12),leben:pe(1.3,2.5),f:Me%d.length,ph:Math.random()*6.28,fl:pe(7,15),a:pe(.65,1)})}},bild(De,Oe,_t){if(Oe&&(Be=(Oe[0]+Oe[2])/2,Je=(Oe[1]+Oe[3])/2),Oe&&_t){if(fe-=De,fe<=0){fe=(Jc===2?.1:.2)*pe(.5,1.5);let lt;if(Math.random()<.45){let Me=Math.random()*6.2832,tn=u?12.5:14.4,Et=Math.min(Oe[2]-Oe[0],tn*22)/2+pe(6,22),Cn=tn*1.25+pe(6,16);lt=[Math.cos(Me)*Et,(Oe[3]-Oe[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-tn*1.25+Math.sin(Me)*Cn]}else lt=Ct(Oe,Math.random());X.push({x:lt[0],y:lt[1],vx:lt[0]*.012,vy:lt[1]*.012-4,zug:1,fall:0,r:pe(8,15)*on*(u?.8:1),alt:0,leben:pe(1,1.7),f:Math.floor(Math.random()*d.length),ph:Math.random()*6.28,fl:pe(5,9),a:pe(.6,.95)})}if(Jc===2&&(me=(me+De/4.4)%1,Ie-=De,Ie<=0)){Ie=.014;let lt=Ct(Oe,me);X.push({x:lt[0],y:lt[1],vx:0,vy:0,zug:1,fall:0,r:pe(9,15),alt:0,leben:pe(.4,.7),f:Math.random()<.5?7:Math.floor(me*7),ph:0,fl:0,a:.85})}}if(!X.length){ge||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,c.width,c.height),ge=!0);return}ge=!1,M.setTransform(Z,0,0,Z,0,0),M.clearRect(0,0,J,K),M.globalCompositeOperation="lighter",X.length>320&&X.splice(0,X.length-320);for(let lt=X.length-1;lt>=0;lt--){let Me=X[lt];if(Me.alt+=De,Me.alt>=Me.leben){X.splice(lt,1);continue}if(Me.alt<0)continue;let tn=Math.exp(-De*Me.zug);Me.vx*=tn,Me.vy=Me.vy*tn+Me.fall*De,Me.x+=Me.vx*De,Me.y+=Me.vy*De;let Et=Me.alt/Me.leben,Cn=Me.a*Math.min(1,Me.alt*14)*(Et>.55?1-(Et-.55)/.45:1)*(Me.fl?.62+.38*Math.sin(Me.ph+Me.alt*Me.fl):1),Ze=Me.r*(1-.35*Et);Cn<=.01||(M.globalAlpha=Cn,M.drawImage(P[Me.f],Be+Me.x-Ze,Je+Me.y-Ze,Ze*2,Ze*2))}M.globalAlpha=1}}})():null,Xd=new ll,jc=ve,Zd=!0,T0=!document.hidden,Yt=0,eu=null,A0=-99,Kd=null,R0=0,vg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){T0=!document.hidden,un.sicht&&un.sicht(T0),T0&&(Xd.getDelta(),C0(1500),Bt.letzt=0,requestAnimationFrame(Qd))}),window.addEventListener("resize",function(){C0(1500)});let Yd=w(),js=w(),tu=w(),$d=w(),io=new mi,Nx=new mi,kx=new mi,Ox=new bs,Jd=w(),Hx=new mi;function Vx(c,M){let E=1-p(-1.5,1.5,c),d=M&&Vn<$.zuend?1-p(oe+.0015,$.zuend-.005,Vn):0,P=M?1-d:1;Al.a.material.uniforms.uDa.value=P,Al.b.visible=d>.002,Al.b.material.uniforms.uDa.value=d,Rc.a.visible=E*P>.001,Rc.a.material.uniforms.uHell.value=E*P,Rc.b.visible=E*d>.002,Rc.b.material.uniforms.uHell.value=E*d,d>.002&&(Jd.set(0,-c,0),[Al.b,Rc.b].forEach(function(X){X.quaternion.copy(Nl),X.position.copy(Jd).applyQuaternion(Nl).negate().add(Jd)})),xs.quaternion.copy(M?Nl:Hx)}function Qd(){if(!T0)return;requestAnimationFrame(Qd);let c=Math.min(Xd.getDelta(),.05);if(is)return;Yt+=c,Vn<0?(xr=$a,Bc=xr):xr+=($a-xr)*(1-Math.exp(-c*6.5)),Math.abs($a-xr)<2e-5&&(xr=$a),Vn=Ft(xr),c0=an(xr),Ni+=((xr-Bc)/Math.max(c,.001)-Ni)*(1-Math.exp(-c*8)),Bc=xr;let M=gg?gg(c0):0,E=pd(Vn)+M,d=Dc(Vn)+M;O(d,Zd?9:c),R0+=((d-(Kd===null?d:Kd))/Math.max(c,.001)-R0)*(1-Math.exp(-c*10)),Kd=d,at.uZug.value=x(R0*.11,-1.3,1.3),at.uFront.value=d,at.uZeit.value=Yt,zo.uniforms.uZeit.value=Yt%10,at.uPuls.value*=Math.exp(-c*2.2),at.uFluss.value+=c*(.85+1.25*Math.max(0,R0)),at.uNebel.value=1-p(-3,2,d),xs.visible=at.uNebel.value>.001&&_.indexOf("nebel")<0,Ks+=(Ja-Ks)*(1-Math.exp(-c*3.5)),va+=(Qa-va)*(1-Math.exp(-c*3.5)),No+=((ja?1:0)-No)*(1-Math.exp(-c*5)),at.uMausAn.value=No,ja&&at.uMaus.value.set(Ja,-Qa),eo*=Math.exp(-c*1.4),Nc+=(eo-Nc)*(1-Math.exp(-c*5));let P=x(Ks+Nc,-1.4,1.4);ux(xr,P),cx(),eu===null?d>=0&&i.classList.add("lw-gebrochen"):eu<0&&d>=0?(A0=Yt,i.classList.add("lw-gebrochen"),at.uWelle0.value.set(Za.x,Za.y,Za.z,Yt),un.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):d<-.3&&eu>=-.3&&i.classList.remove("lw-gebrochen"),eu=d,vg!==null&&(A0=Yt-vg,at.uWelle0.value.set(Za.x,Za.y,Za.z,A0));let X=Yt-A0,Z=X<6?Math.exp(-X*1.7):0,J=X<2?Math.exp(-X*11):0,K=X<3?Math.exp(-X*2.4)*(1-Math.exp(-X*22)):0,ge=p(-2,-1.3,d),fe=p(-1.5,-1,d)*(1-p(14,22,d)),me=.44*(1-p(-1.6,-.9,d)),Ie=Math.exp(-Math.pow((d+.86)/.1,2));Pc.material.uniforms.uZeichne.value=ge,Pc.material.uniforms.uAn.value=1-p(12,20,d)*.9+Ie*1.5,Pc.visible=ge>0&&d<24,Fo.uniforms.uLicht.value=fe,u1.uniforms.uLicht.value=fe,Fo.uniforms.uBruch.value=Z,Fo.uniforms.uGlut.value=p(Ye-2.5,Ye+.1,d)*(1-p(10,20,d)*.7)+Z*1.2,Fo.uniforms.uFarbig.value=p(-.1,.3,d),Cc.visible=ld.visible=fe>.002,Lc.material.uniforms.uInnen.value=x((d-Ye)/-Ye,0,1)*1.15,Lc.visible=d>Ye&&d<26;let Be=p(-2,-1.3,d)*(1-p(.6,3.5,d)),Je=ve+(Math.sin(Yt*.5)*.012+Ks*.13)*Be;Math.abs(Je-jc)>1e-5&&(jc+=(Je-jc)*(1-Math.exp(-c*7)),Qv(jc)),Cl.rotation.z=jc-ve+me,Cl.rotation.x=va*.1*Be,Cl.rotation.y=Math.sin(Yt*.3)*.03+Ks*.06*Be,ma.material.uniforms.uBruch.value=Z,ma.material.uniforms.uGrell.value=J,ma.material.uniforms.uRest.value=p(-.05,.4,d)*(1-p(3,7,d)),ma.visible=d>-.1&&d<8,Xs.material.uniforms.uR.value=X*.16,Xs.material.uniforms.uA.value=X<5?Math.exp(-X*1.1)*1.4:0,Xs.visible=X<5,at.bandHell.value=1+Z*.9;let $e=-1,pe=-1,rt=0,on=0;if(Un.forEach((Ze,mn)=>{let hn=x((d-Ze.oben_s)/(Ze.unten_s+.4-Ze.oben_s),0,1),$n=p(Ze.s+1,Ze.s+2.6,E),gn=p(Ze.oben_s-2.2,Ze.oben_s-.3,d);Ze.auf=hn,Ze.fern=$n,Ze.flaeche.uAuf.value=hn,Ze.schein.uAn.value=p(.1,1,hn),Ze.rahmen.uZeichne.value=gn,Ze.rahmen.uAn.value=1-.8*p(.05,.9,hn),Ze.gruppe.visible=!Ce&&gn>0&&E<Ze.s+9,hn>.985&&$n<.03&&($e=mn),!Ce&&hn>.3&&$n<.6&&(pe=mn),hn>.805&&!Ze.fertig?(Ze.fertig=!0,eu!==null&&Ni>1e-5&&(Ze.moment=Yt,at.uWelle0.value.set(Mt,-Ze.s,0,Yt),at.uWelle1.value.set(Mt,-Ze.s,0,Yt),un.ereignis("werk",mn),E0=mn)):hn<.5&&(Ze.fertig=!1);let fn=Yt-Ze.moment,ci=fn<3?Math.exp(-fn*3.2)*(1-Math.exp(-fn*30)):0;Ze.flaeche.uBlitz.value=ci,Ze.schein.uAn.value*=1+2.6*ci,Ze.ring.visible=fn<4.5,Ze.ring.visible&&(Ze.ring.material.uniforms.uR.value=fn*.2+.12,Ze.ring.material.uniforms.uA.value=Math.exp(-fn*1.2)*1.1),rt=Math.max(rt,ci),on=Math.max(on,fn<3?Math.exp(-fn*2.6)*(1-Math.exp(-fn*22)):0);let Mi=$e===mn?1:0;Ze.gruppe.rotation.y+=(Ks*.09*Mi-Ze.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ze.gruppe.rotation.x+=(va*.06*Mi-Ze.gruppe.rotation.x)*(1-Math.exp(-c*4))}),!Ce&&d>nt[0]-9&&!Ka.length&&(Ka=fd.map(Ze=>n0(Ze,0))),$e===0&&Ka.length){r0+=c;let Ze=Un[0].flaeche;r0>4.2?(Ze.uBild.value=Ka[i0],i0=(i0+1)%Ka.length,Ze.uBild2.value=Ka[i0],Ze.uMisch.value=0,r0=0):Ze.uBild2.value!==Il&&(Ze.uMisch.value=p(3,4.2,r0))}if(!Ce&&d>nt[1]-12&&ix(),Cr){let Ze=Un[1].auf>.5&&Un[1].fern<.6;if(Ze&&Cr.paused){let hn=Cr.play();hn&&hn.catch&&hn.catch(function(){})}else!Ze&&!Cr.paused&&Cr.pause();let mn=Un[1].flaeche;mn.uMisch.value+=((Ic&&Ze?1:0)-mn.uMisch.value)*(1-Math.exp(-c*3))}let Ct=Qs>0&&Yt-Qs>=0&&Yt-Qs<2?Math.exp(-(Yt-Qs)*9)*.6:0;tr.strength=.5+.22*p(.3,1,Vn)+J*.9+Z*.2+rt*.45+Ct*.5,zo.uniforms.uSaum.value=7e-4*p(-.5,.5,d)+Z*.012+Math.min(.004,Math.abs(Ni)*.02)*p(-.6,.4,d);let De=y1(E),Oe=Yt-Qs,_t=Qs>0&&Oe>=0&&Oe<3?Math.exp(-Oe*2.6)*(1-Math.exp(-Oe*22)):0,lt=p1(E)+K*1.3+on*.55+_t*.45,Me=m1(E)+P*.3*De+Math.sin(Yt*.17)*.015*De,tn=g1(E)-va*.5*De+Math.sin(Yt*.23)*.03*De;if(js.set(_1(E)+Math.sin(Me)*lt,-E+tn,Math.cos(Me)*lt),zl.set(x1(E)+P*.42*De,-E-v1(E)-p(qe-6,qe-1,E)*S0-va*.2*De,0),K>.001&&(js.x+=Math.sin(X*41)*.05*K,js.y+=Math.cos(X*53)*.05*K),_t>.001&&(js.x+=Math.sin(Oe*37)*.025*_t,js.y+=Math.cos(Oe*47)*.03*_t),u){let Ze=Un[0],mn=p(ps-.2,ps+1.3,d)*(1-p(Ze.oben_s-7,Ze.oben_s-3.2,d))*1.05;js.x-=mn,zl.x-=mn}{let Ze=p(.15,.85,ye(Vn)),mn=Vn>=oe,hn=Ze*No*(1-p($.eng[0],$.zuend-.002,Vn));io.identity(),$d.set(0,1,0),Ze>.001&&Vn<$.zuend&&(tu.set(0,-d,0),mn||io.slerp(Nx.copy(Nl).invert(),Ze),io.multiply(kx.setFromEuler(Ox.set(va*.05*hn,Ks*.07*hn,0))),js.sub(tu).applyQuaternion(io).add(tu),zl.sub(tu).applyQuaternion(io).add(tu),$d.applyQuaternion(io)),Vx(d,mn)}At.position.copy(js),At.up.copy($d),At.lookAt(zl),xs.position.copy(js),at.uFokus.value=js.distanceTo(zl);let Et=p($.zuend-.004,$.zuend+.004,Vn)*(1-p(We-.01,We+.02,Vn));At.rotateZ(x(Ni*1.4,-.07,.07)*(1-.7*p(1,6,E))*(1-Et)-P*.055*De*(1-.6*Et));let Cn=Dl+x(Math.abs(Ni)*70,0,7)+K*6+on*3.5+_t*2.5;Math.abs(At.fov-Cn)>.01&&(At.fov+=(Cn-At.fov)*(1-Math.exp(-c*6)),At.updateProjectionMatrix()),Vl&&(Ir.t=c0,Ir.dt=c,Ir.zeit=Yt,Ir.front=d,Ir.tau=E,Ir.neig=P,Ir.zx=Ks,Ir.zy=va,Ir.tempo=Ni,Ir.pp=xr,Ir.p=Vn,Ir.hoch=At.aspect<.8,Ir.seit=At.aspect,Ir.ton=un,Vl.bild(Ir)),At.updateMatrixWorld(),Ux(c,Vn,d),Bx(c,d);for(let Ze=0;Ze<Ul.length;Ze++){let mn=Ul[Ze];mn.wo&&mn.zeige(mn.wo())}if(Qc=null,_d.forEach((Ze,mn)=>{let hn=Un[mn],$n=pe===mn;if($n){hn.gruppe.updateMatrixWorld();let gn=1e9,fn=1e9,ci=-1e9,Mi=-1e9;for(let Dr=0;Dr<4;Dr++){Yd.set((Dr%2?.5:-.5)*hn.b,(Dr<2?.5:-.5)*hn.h,0).applyMatrix4(hn.gruppe.matrixWorld).project(At);let Fr=(Yd.x*.5+.5)*innerWidth,hi=(-Yd.y*.5+.5)*innerHeight;gn=Math.min(gn,Fr),fn=Math.min(fn,hi),ci=Math.max(ci,Fr),Mi=Math.max(Mi,hi)}Ze.style.left=gn+"px",Ze.style.top=fn+"px",Ze.style.width=ci-gn+"px",Ze.style.height=Mi-fn+"px",Qc=[gn,fn,ci,Mi]}Ze.hidden===$n&&(Ze.hidden=!$n,!$n&&_a&&_a.classList.remove("lw-tauchen"))}),qd&&(E0>=0&&(Qc&&pe===E0&&qd.stoss(Qc),E0=-1),qd.bild(c,Qc,pe>=0&&Un[pe].fertig&&!is)),zc){let Ze=performance.now(),mn=Ze-gd,hn=!vd&&(Ce?Vn<Xe-.002:Vn<.02),$n=Ze<xd&&mn>250,gn=ko>.5&&Vn<oe,fn=i.classList.contains("lw-selbst"),ci=(hn||$n||mn>700&&Vn<s0-.04)&&!is&&Vn<s0-.005;if(zc.classList.toggle("lw-an",ci),zc.classList.toggle("lw-gross",hn||$n||gn&&mn>2600||!fn&&mn>3200),md){let Mi=hn?"Nach unten scrollen":pe>=0&&Vi?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":fn?"Ausprobieren oder weiter scrollen":"Weiter scrollen";md.textContent!==Mi&&(md.textContent=Mi)}}Vn<s0-.01&&(Ys*=Math.exp(-c*.8)),un.stille(Ys),un.takt(c,Vn,Ni,d>=0,p(.86,s0+.02,Vn)),Cc.visible&&(f1.forEach(Ze=>{Ze.userData.s=Ze.visible,Ze.visible=!1}),de.setRenderTarget(od),de.clear(),de.render(Ht,At),de.setRenderTarget(null),f1.forEach(Ze=>{Ze.visible=Ze.userData.s})),_.indexOf("komp")>=0&&!v?de.render(Ht,At):Pr.render(c),Zd&&(Zd=!1,i.classList.add("lw-bereit"),v?(at.uMenge.value=ht[Bt.stufe].menge,Bt.ruhBis=performance.now()+900,Bt.einmessBis=performance.now()+13e3,Bt.t=0,Bt.n=0):C0(u?5e3:3500),Ce||setTimeout(function(){Ka.length||(Ka=fd.map((mn,hn)=>n0(mn,hn*450)))},3200)),Gx()}let Bt={einmessBis:0,stufe:Wt,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function C0(c){Bt.ruhBis=Math.max(Bt.ruhBis,performance.now()+c),Bt.t=0,Bt.n=0}function jd(c){let M=Bt.stufe,E=ht[M],d=ht[c],P=performance.now();if(c>M&&P-Bt.hochZeit<2e4&&(Bt.gesperrt[M]=!0),c<M&&(Bt.hochZeit=P),Bt.stufe=c,Bt.gut=0,Bt.schlecht=0,Bt.wechsel++,i.setAttribute("data-lw-stufe",c),at.uMenge.value=d.menge,Pr.glaettung&&Pr.glaettung(d.ms||0),v&&!u&&(xn=d.ms?.75:.5,i.toggleAttribute("data-lw-spar",!d.ms)),d.pr!==E.pr||d.schein!==E.schein){zt=d.schein,de.setPixelRatio(d.pr);let X=Vn;Ed(),Vn=X,Bc=X}v&&P<Bt.einmessBis?(Bt.ruhBis=P+450,Bt.t=0,Bt.n=0):C0(1500)}let xg=n.has("mess")?(function(){let c=document.createElement("div");return c.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(c),c})():null,pr={t:0,n:0,mx:0,tief:999,hg:0};function Gx(){if(n.has("fest"))return;let c=performance.now(),M=Bt.letzt?(c-Bt.letzt)/1e3:0;if(Bt.letzt=c,xg&&M&&(pr.t+=M,pr.n++,M>pr.mx&&(pr.mx=M),M>.1&&pr.hg++,pr.t>=.5)){let P=pr.n/pr.t,X=ht[Bt.stufe];c>Bt.ruhBis+2e3&&P<pr.tief&&(pr.tief=P),xg.textContent=Math.round(P)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(pr.mx*1e3)+` ms
Stufe `+(Bt.stufe+1)+"/"+ht.length+" \xB7 Dichte "+X.pr+" von "+Math.round(Ue*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(pr.tief<999?Math.round(pr.tief):"\u2013")+" \xB7 H\xE4nger "+pr.hg+" \xB7 Ton "+(un.rate?un.rate():"\u2013")+`
`+f.replace(/^ANGLE \(|\)$/g,"").slice(0,44),pr.t=0,pr.n=0,pr.mx=0}if(!M||c<Bt.ruhBis){Bt.t=0,Bt.n=0;return}if(v?M>1.5:M>.2){Bt.t=0,Bt.n=0;return}Bt.t+=M,Bt.n||(Bt.liste.length=0),Bt.n++,Bt.liste.push(M);let E=v&&c<Bt.einmessBis;if(Bt.t<(v?E?.6:1:2)||v&&Bt.n<3)return;let d=v?1/Bt.liste.sort((P,X)=>P-X)[Bt.liste.length>>1]:Bt.n/Bt.t;if(Bt.bps=d,Bt.t=0,Bt.n=0,Bt.pruef&&(d<Bt.pruef*1.1&&!(v&&d<26)&&(Bt.fest=!0),Bt.pruef=0),d<(E?48:u||v?42:30)){if(Bt.gut=0,++Bt.schlecht>=(E||v&&d<22?1:u||v?2:3)&&Bt.stufe<ht.length-1&&!Bt.fest){let P=v?d<12?3:d<24?2:1:1;jd(Math.min(ht.length-1,Bt.stufe+P)),Bt.pruef=d}}else d>50?(Bt.schlecht=0,++Bt.gut>=(u?8:5)&&Bt.stufe>0&&!Bt.gesperrt[Bt.stufe-1]&&(Bt.fest=!1,jd(Bt.stufe-1))):(Bt.schlecht=0,Bt.gut=0)}n.has("p")&&(_s=x(parseFloat(n.get("p"))||0,0,je),$a=_s,Uc=Ft(_s));let ep=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Wx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(ep&&_s===null){let c=vr.find(M=>M.ort===ep[1])||vr.find(M=>M.ort===Wx[ep[1]]);c&&c.von>0&&(a0((c.von+c.bis)/2,!0),f0(),vd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Vn,pp:xr,t3:c0,ppMax:je,pS:Xe,ort:b1(Math.max(0,xr)),tau:pd(Math.max(0,Vn)),front:at.uFront.value,leicht:u,abstand:dd,ton:un.zustand(),pegel:un.pegel(),voraus:un.voraus?un.voraus():null,tonAn:un.laeuft(),leiser:un.leiser(),neigung:Ks+Nc,sEin:Ye,funke:[Fi.x,Fi.y,Fi.z],punktOk:yx}},wolke:function(){return Ut.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Zi.map(c=>[+Ut[c].vz.toFixed(2),+(Ut[c].g-Ut[c].reise).toFixed(3),+Ut[c].t.toFixed(2),Math.round(Ut[c].sx),Math.round(Ut[c].sy),Ut[c].zeigen?1:0,+Ut[c].lbl.toFixed(2),+(Ut[c].nah||0).toFixed(2),(Ut[c].spruch||"").replace(/<[^>]+>/g,""),+(Ut[c].bew||0).toFixed(2),Ut[c].schweif])},wolkeStand:function(){return{g:(Dc(Math.max(0,Vn))-te)/(be-te),geburt:ye(Math.max(0,Vn)),wunschLetzt:kl,wunschAb:Cd,zeit:Yt,roh:U1(Math.max(0,Vn)),dehnF:$s.f}},roh:function(c){return U1(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Oo.toFixed(2)};return Zi.forEach(M=>{let E=Ut[M];if(E.zeigen){c.zeigen++;return}if(E.t>0){c.fliegt++;return}if(E.sperre>Yt){c.sperre++;return}if(!(E.g-E.reise-Pd>.035)){c.baldLos++;return}if(!Bd(E,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return Zi.forEach(M=>{let E=Ut[M],d=E.schild;if(!d||!d.da)return;let P=+d.el.style.opacity;if(!(P>.05))return;let X=d.el.getBoundingClientRect();c.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(X.left),y0:Math.round(X.top),x1:Math.round(X.right),y1:Math.round(X.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(rs),funke:[Math.round(Lr),Math.round(ya)],tempo:+Oo.toFixed(3),g:+Pd.toFixed(3),winkel:+V1.toFixed(3),punkte:Ut.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Ho.toFixed(3),kEng:+ir.toFixed(3),koll:+Ps.toFixed(3),rRing:+v0.toFixed(3),ring:ui.visible,front:+at.uFront.value.toFixed(3),sZuend:Ve,zuendZeit:Qs,strahl:ji.visible,eingemuendet:+ug.toFixed(2),funke:[Rl.visible,+Rl.material.uniforms.uStark.value.toFixed(3),+Rl.scale.x.toFixed(4)],zufluesse:ms.map(c=>[+St(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:ji.material.uniforms.uKom.value.map(c=>c.toArray().map(M=>+M.toFixed(2))),hand:Vn>=oe,umweltGedreht:Al.b.visible?+Al.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=ht[Bt.stufe];return{stufe:Bt.stufe,von:ht.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(Bt.bps),wechsel:Bt.wechsel,gesperrt:Object.keys(Bt.gesperrt).join(",")}},stufe:function(c){return jd(x(c|0,0,ht.length-1)),ht[Bt.stufe]},szene:Ht,oeffne:C1,zu:l0,klang:un,schild:Vc,schilder:Ul,kamera:At,zeiger:function(c,M){Ja=c,Qa=M,ja=!0,Md=!0,P1+=.05},setze:function(c,M){if(c===null){_s=null,f0();return}_s=x(+c||0,0,je),$a=_s,Uc=Ft(_s),M&&(xr=_s,Vn=Uc,Bc=_s)}},(function(){let M=[],E=[],d=null,P=!1,X=function(J){try{i.style.setProperty("--lw-lade",J.toFixed(3)),i.classList.add("lw-lade-js");let K=document.querySelector(".lw-lade b");K&&(K.textContent=Math.round(J*100)+" %")}catch{}},Z=function(){if(!P){P=!0;try{de.setRenderTarget(d),de.render(Ht,At)}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J)}try{de.setRenderTarget(null),d&&d.dispose()}catch{}M.forEach(function(J){J.visible=!1}),E.forEach(function(J){J.frustumCulled=!0}),X(1),requestAnimationFrame(Qd)}};try{if(Ht.traverse(function(J){J.visible||(M.push(J),J.visible=!0),J.frustumCulled&&(E.push(J),J.frustumCulled=!1)}),d=new Oi(32,32,{type:ur}),X(.3),de.compileAsync&&de.extensions.has("KHR_parallel_shader_compile")&&!n.has("vwalt")){de.setRenderTarget(d);let J=de.compileAsync(Ht,At);de.setRenderTarget(null);let K=function(){clearInterval(ge),Z()},ge=setInterval(function(){let fe=de.info.programs||[],me=0;fe.forEach(function(Ie){(!Ie.isReady||Ie.isReady())&&me++}),X(.3+.65*(fe.length?me/fe.length:1)),me>=fe.length&&K()},120);J.then(K,K),setTimeout(K,4e4)}else Z()}catch(J){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",J),Z()}})()})();})();
