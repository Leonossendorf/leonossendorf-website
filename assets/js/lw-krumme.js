/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var l1=0,b0=1,c1=2;var S0=1,bf=2,la=3,Ws=0,nr=1,zi=2,Xs=0,qo=1,Ps=2,E0=3,w0=4,Sf=5,po=100,u1=101,h1=102,f1=103,d1=104,p1=200,Ef=201,m1=202,g1=203,qh=204,Xl=205,v1=206,x1=207,_1=208,y1=209,M1=210,b1=211,S1=212,E1=213,w1=214,wf=0,Tf=1,Af=2,Xo=3,Rf=4,Cf=5,Pf=6,If=7,T0=0,T1=1,A1=2,Oa=0,Lf=1,Df=2,Uf=3,Ff=4,R1=5,Nf=6,sc=7;var A0=300,rl=301,sl=302,Bf=303,zf=304,Eu=306,Zl=1e3,ra=1001,Yl=1002,Br=1003,C1=1004;var wu=1005;var Ms=1006,kf=1007;var So=1008;var ca=1009,R0=1010,C0=1011,ac=1012,Of=1013,Eo=1014,Is=1015,kr=1016,Hf=1017,Vf=1018,al=1020,P0=35902,I0=1021,L0=1022,hs=1023,D0=1024,U0=1025,Wo=1026,Zo=1027,F0=1028,Gf=1029,N0=1030,Wf=1031;var qf=1033,Tu=33776,Au=33777,Ru=33778,Cu=33779,Xf=35840,Zf=35841,Yf=35842,Kf=35843,$f=36196,Jf=37492,Qf=37496,jf=37808,ed=37809,td=37810,nd=37811,id=37812,rd=37813,sd=37814,ad=37815,od=37816,ld=37817,cd=37818,ud=37819,hd=37820,fd=37821,Pu=36492,dd=36494,pd=36495,B0=36283,md=36284,gd=36285,vd=36286;var $c=2300,Xh=2301,Wh=2302,c0=2400,u0=2401,h0=2402;var P1=3200,I1=3201;var z0=0,L1=1,Ha="",Hi="srgb",Yo="srgb-linear",Jc="linear",pi="srgb";var Go=7680;var f0=519,D1=512,U1=513,F1=514,k0=515,N1=516,B1=517,z1=518,k1=519,d0=35044,Ls=35048;var O0="300 es",sa=2e3,Qc=2001,za=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ur=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fp=Math.PI/180,Zh=180/Math.PI;function oc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ur[i&255]+Ur[i>>8&255]+Ur[i>>16&255]+Ur[i>>24&255]+"-"+Ur[e&255]+Ur[e>>8&255]+"-"+Ur[e>>16&15|64]+Ur[e>>24&255]+"-"+Ur[t&63|128]+Ur[t>>8&255]+"-"+Ur[t>>16&255]+Ur[t>>24&255]+Ur[n&255]+Ur[n>>8&255]+Ur[n>>16&255]+Ur[n>>24&255]).toLowerCase()}function Kn(i,e,t){return Math.max(e,Math.min(t,i))}function c_(i,e){return(i%e+e)%e}function Np(i,e,t){return(1-t)*i+t*e}function Hc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var at=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Kn(this.x,e.x,t.x),this.y=Kn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Kn(this.x,e,t),this.y=Kn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class i{constructor(e,t,n,r,s,a,o,u,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c)}set(e,t,n,r,s,a,o,u,c){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],c=n[1],p=n[4],g=n[7],_=n[2],x=n[5],v=n[8],A=r[0],E=r[3],y=r[6],q=r[1],U=r[4],P=r[7],ee=r[2],W=r[5],J=r[8];return s[0]=a*A+o*q+u*ee,s[3]=a*E+o*U+u*W,s[6]=a*y+o*P+u*J,s[1]=c*A+p*q+g*ee,s[4]=c*E+p*U+g*W,s[7]=c*y+p*P+g*J,s[2]=_*A+x*q+v*ee,s[5]=_*E+x*U+v*W,s[8]=_*y+x*P+v*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8];return t*a*p-t*o*c-n*s*p+n*o*u+r*s*c-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=p*a-o*c,_=o*u-p*s,x=c*s-a*u,v=t*g+n*_+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=g*A,e[1]=(r*c-p*n)*A,e[2]=(o*n-r*a)*A,e[3]=_*A,e[4]=(p*t-r*u)*A,e[5]=(r*s-o*t)*A,e[6]=x*A,e[7]=(n*u-c*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*a+c*o)+a+e,-r*c,r*u,-r*(-c*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bp.makeScale(e,t)),this}rotate(e){return this.premultiply(Bp.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bp=new kn;function H0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O1(){let i=Kl("canvas");return i.style.display="block",i}var Cg={};function ol(i){i in Cg||(Cg[i]=!0,console.warn(i))}function H1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function V1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function G1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pg=new kn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ig=new kn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u_(){let i={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pi&&(r.r=Ba(r.r),r.g=Ba(r.g),r.b=Ba(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pi&&(r.r=Wl(r.r),r.g=Wl(r.g),r.b=Wl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ha?Jc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yo]:{primaries:e,whitePoint:n,transfer:Jc,toXYZ:Pg,fromXYZ:Ig,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hi},outputColorSpaceConfig:{drawingBufferColorSpace:Hi}},[Hi]:{primaries:e,whitePoint:n,transfer:pi,toXYZ:Pg,fromXYZ:Ig,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hi}}}),i}var ti=u_();function Ba(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Il,Yh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Il===void 0&&(Il=Kl("canvas")),Il.width=e.width,Il.height=e.height;let n=Il.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Il}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ba(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ba(t[n]/255)*255):t[n]=Ba(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h_=0,jc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=oc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zp(r[a].image)):s.push(zp(r[a]))}else s=zp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f_=0,lr=class i extends za{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ra,r=ra,s=Ms,a=So,o=hs,u=ca,c=i.DEFAULT_ANISOTROPY,p=Ha){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=oc(),this.name="",this.source=new jc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case ra:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case ra:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null;lr.DEFAULT_MAPPING=A0;lr.DEFAULT_ANISOTROPY=1;var Qn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,c=u[0],p=u[4],g=u[8],_=u[1],x=u[5],v=u[9],A=u[2],E=u[6],y=u[10];if(Math.abs(p-_)<.01&&Math.abs(g-A)<.01&&Math.abs(v-E)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+A)<.1&&Math.abs(v+E)<.1&&Math.abs(c+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(c+1)/2,P=(x+1)/2,ee=(y+1)/2,W=(p+_)/4,J=(g+A)/4,X=(v+E)/4;return U>P&&U>ee?U<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(U),r=W/n,s=J/n):P>ee?P<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(P),n=W/r,s=X/r):ee<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(ee),n=J/s,r=X/s),this.set(n,r,s,t),this}let q=Math.sqrt((E-v)*(E-v)+(g-A)*(g-A)+(_-p)*(_-p));return Math.abs(q)<.001&&(q=1),this.x=(E-v)/q,this.y=(g-A)/q,this.z=(_-p)/q,this.w=Math.acos((c+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Kn(this.x,e.x,t.x),this.y=Kn(this.y,e.y,t.y),this.z=Kn(this.z,e.z,t.z),this.w=Kn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Kn(this.x,e,t),this.y=Kn(this.y,e,t),this.z=Kn(this.z,e,t),this.w=Kn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kh=class extends za{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qn(0,0,e,t),this.scissorTest=!1,this.viewport=new Qn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ms,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new lr(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new jc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class extends Kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eu=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Br,this.minFilter=Br,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $h=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Br,this.minFilter=Br,this.wrapR=ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let u=n[r+0],c=n[r+1],p=n[r+2],g=n[r+3],_=s[a+0],x=s[a+1],v=s[a+2],A=s[a+3];if(o===0){e[t+0]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=x,e[t+2]=v,e[t+3]=A;return}if(g!==A||u!==_||c!==x||p!==v){let E=1-o,y=u*_+c*x+p*v+g*A,q=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){let ee=Math.sqrt(U),W=Math.atan2(ee,y*q);E=Math.sin(E*W)/ee,o=Math.sin(o*W)/ee}let P=o*q;if(u=u*E+_*P,c=c*E+x*P,p=p*E+v*P,g=g*E+A*P,E===1-o){let ee=1/Math.sqrt(u*u+c*c+p*p+g*g);u*=ee,c*=ee,p*=ee,g*=ee}}e[t]=u,e[t+1]=c,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],u=n[r+1],c=n[r+2],p=n[r+3],g=s[a],_=s[a+1],x=s[a+2],v=s[a+3];return e[t]=o*v+p*g+u*x-c*_,e[t+1]=u*v+p*_+c*g-o*x,e[t+2]=c*v+p*x+o*_-u*g,e[t+3]=p*v-o*g-u*_-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,c=o(n/2),p=o(r/2),g=o(s/2),_=u(n/2),x=u(r/2),v=u(s/2);switch(a){case"XYZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"YXZ":this._x=_*p*g+c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"ZXY":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g-_*x*v;break;case"ZYX":this._x=_*p*g-c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g+_*x*v;break;case"YZX":this._x=_*p*g+c*x*v,this._y=c*x*g+_*p*v,this._z=c*p*v-_*x*g,this._w=c*p*g-_*x*v;break;case"XZY":this._x=_*p*g-c*x*v,this._y=c*x*g-_*p*v,this._z=c*p*v+_*x*g,this._w=c*p*g+_*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],c=t[2],p=t[6],g=t[10],_=n+o+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-u)*x,this._y=(s-c)*x,this._z=(a-r)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(p-u)/x,this._x=.25*x,this._y=(r+a)/x,this._z=(s+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(s-c)/x,this._x=(r+a)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-r)/x,this._x=(s+c)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,c=t._z,p=t._w;return this._x=n*p+a*o+r*c-s*u,this._y=r*p+a*u+s*o-n*c,this._z=s*p+a*c+n*u-r*o,this._w=a*p-n*o-r*u-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let u=1-o*o;if(u<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let c=Math.sqrt(u),p=Math.atan2(c,o),g=Math.sin((1-t)*p)/c,_=Math.sin(t*p)/c;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=r*g+this._y*_,this._z=s*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,c=2*(a*r-o*n),p=2*(o*t-s*r),g=2*(s*n-a*t);return this.x=t+u*c+a*g-o*p,this.y=n+u*p+o*c-s*g,this.z=r+u*g+s*p-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Kn(this.x,e.x,t.x),this.y=Kn(this.y,e.y,t.y),this.z=Kn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Kn(this.x,e,t),this.y=Kn(this.y,e,t),this.z=Kn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kp.copy(this).projectOnVector(e),this.sub(kp)}reflect(e){return this.sub(kp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kp=new Z,Lg=new Bi,mo=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hs):Hs.fromBufferAttribute(s,a),Hs.applyMatrix4(e.matrixWorld),this.expandByPoint(Hs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_h.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_h.copy(n.boundingBox)),_h.applyMatrix4(e.matrixWorld),this.union(_h)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hs),Hs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vc),yh.subVectors(this.max,Vc),Ll.subVectors(e.a,Vc),Dl.subVectors(e.b,Vc),Ul.subVectors(e.c,Vc),ao.subVectors(Dl,Ll),oo.subVectors(Ul,Dl),ko.subVectors(Ll,Ul);let t=[0,-ao.z,ao.y,0,-oo.z,oo.y,0,-ko.z,ko.y,ao.z,0,-ao.x,oo.z,0,-oo.x,ko.z,0,-ko.x,-ao.y,ao.x,0,-oo.y,oo.x,0,-ko.y,ko.x,0];return!Op(t,Ll,Dl,Ul,yh)||(t=[1,0,0,0,1,0,0,0,1],!Op(t,Ll,Dl,Ul,yh))?!1:(Mh.crossVectors(ao,oo),t=[Mh.x,Mh.y,Mh.z],Op(t,Ll,Dl,Ul,yh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},La=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Hs=new Z,_h=new mo,Ll=new Z,Dl=new Z,Ul=new Z,ao=new Z,oo=new Z,ko=new Z,Vc=new Z,yh=new Z,Mh=new Z,Oo=new Z;function Op(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oo.fromArray(i,s);let o=r.x*Math.abs(Oo.x)+r.y*Math.abs(Oo.y)+r.z*Math.abs(Oo.z),u=e.dot(Oo),c=t.dot(Oo),p=n.dot(Oo);if(Math.max(-Math.max(u,c,p),Math.min(u,c,p))>o)return!1}return!0}var d_=new mo,Gc=new Z,Hp=new Z,go=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gc.subVectors(e,this.center);let t=Gc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Gc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gc.copy(e.center).add(Hp)),this.expandByPoint(Gc.copy(e.center).sub(Hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Da=new Z,Vp=new Z,bh=new Z,lo=new Z,Gp=new Z,Sh=new Z,Wp=new Z,Ko=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Da)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Da.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Da.copy(this.origin).addScaledVector(this.direction,t),Da.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vp.copy(e).add(t).multiplyScalar(.5),bh.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Vp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(bh),o=lo.dot(this.direction),u=-lo.dot(bh),c=lo.lengthSq(),p=Math.abs(1-a*a),g,_,x,v;if(p>0)if(g=a*u-o,_=a*o-u,v=s*p,g>=0)if(_>=-v)if(_<=v){let A=1/p;g*=A,_*=A,x=g*(g+a*_+2*o)+_*(a*g+_+2*u)+c}else _=s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _=-s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;else _<=-v?(g=Math.max(0,-(-a*s+o)),_=g>0?-s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c):_<=v?(g=0,_=Math.min(Math.max(-s,-u),s),x=_*(_+2*u)+c):(g=Math.max(0,-(a*s+o)),_=g>0?s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+c);else _=a>0?-s:s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Vp).addScaledVector(bh,_),x}intersectSphere(e,t){Da.subVectors(e.center,this.origin);let n=Da.dot(this.direction),r=Da.dot(Da)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,u,c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return c>=0?(n=(e.min.x-_.x)*c,r=(e.max.x-_.x)*c):(n=(e.max.x-_.x)*c,r=(e.min.x-_.x)*c),p>=0?(s=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(s=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Da)!==null}intersectTriangle(e,t,n,r,s){Gp.subVectors(t,e),Sh.subVectors(n,e),Wp.crossVectors(Gp,Sh);let a=this.direction.dot(Wp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;lo.subVectors(this.origin,e);let u=o*this.direction.dot(Sh.crossVectors(lo,Sh));if(u<0)return null;let c=o*this.direction.dot(Gp.cross(lo));if(c<0||u+c>a)return null;let p=-o*lo.dot(Wp);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class i{constructor(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E)}set(e,t,n,r,s,a,o,u,c,p,g,_,x,v,A,E){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=u,y[2]=c,y[6]=p,y[10]=g,y[14]=_,y[3]=x,y[7]=v,y[11]=A,y[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Fl.setFromMatrixColumn(e,0).length(),s=1/Fl.setFromMatrixColumn(e,1).length(),a=1/Fl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),c=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=-u*g,t[8]=c,t[1]=x+v*c,t[5]=_-A*c,t[9]=-o*u,t[2]=A-_*c,t[6]=v+x*c,t[10]=a*u}else if(e.order==="YXZ"){let _=u*p,x=u*g,v=c*p,A=c*g;t[0]=_+A*o,t[4]=v*o-x,t[8]=a*c,t[1]=a*g,t[5]=a*p,t[9]=-o,t[2]=x*o-v,t[6]=A+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*p,x=u*g,v=c*p,A=c*g;t[0]=_-A*o,t[4]=-a*g,t[8]=v+x*o,t[1]=x+v*o,t[5]=a*p,t[9]=A-_*o,t[2]=-a*c,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=v*c-x,t[8]=_*c+A,t[1]=u*g,t[5]=A*c+_,t[9]=x*c-v,t[2]=-c,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,x=a*c,v=o*u,A=o*c;t[0]=u*p,t[4]=A-_*g,t[8]=v*g+x,t[1]=g,t[5]=a*p,t[9]=-o*p,t[2]=-c*p,t[6]=x*g+v,t[10]=_-A*g}else if(e.order==="XZY"){let _=a*u,x=a*c,v=o*u,A=o*c;t[0]=u*p,t[4]=-g,t[8]=c*p,t[1]=_*g+A,t[5]=a*p,t[9]=x*g-v,t[2]=v*g-x,t[6]=o*p,t[10]=A*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p_,e,m_)}lookAt(e,t,n){let r=this.elements;return _s.subVectors(e,t),_s.lengthSq()===0&&(_s.z=1),_s.normalize(),co.crossVectors(n,_s),co.lengthSq()===0&&(Math.abs(n.z)===1?_s.x+=1e-4:_s.z+=1e-4,_s.normalize(),co.crossVectors(n,_s)),co.normalize(),Eh.crossVectors(_s,co),r[0]=co.x,r[4]=Eh.x,r[8]=_s.x,r[1]=co.y,r[5]=Eh.y,r[9]=_s.y,r[2]=co.z,r[6]=Eh.z,r[10]=_s.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],c=n[12],p=n[1],g=n[5],_=n[9],x=n[13],v=n[2],A=n[6],E=n[10],y=n[14],q=n[3],U=n[7],P=n[11],ee=n[15],W=r[0],J=r[4],X=r[8],B=r[12],L=r[1],Q=r[5],G=r[9],me=r[13],Me=r[2],ke=r[6],ve=r[10],et=r[14],he=r[3],Mt=r[7],ht=r[11],Ct=r[15];return s[0]=a*W+o*L+u*Me+c*he,s[4]=a*J+o*Q+u*ke+c*Mt,s[8]=a*X+o*G+u*ve+c*ht,s[12]=a*B+o*me+u*et+c*Ct,s[1]=p*W+g*L+_*Me+x*he,s[5]=p*J+g*Q+_*ke+x*Mt,s[9]=p*X+g*G+_*ve+x*ht,s[13]=p*B+g*me+_*et+x*Ct,s[2]=v*W+A*L+E*Me+y*he,s[6]=v*J+A*Q+E*ke+y*Mt,s[10]=v*X+A*G+E*ve+y*ht,s[14]=v*B+A*me+E*et+y*Ct,s[3]=q*W+U*L+P*Me+ee*he,s[7]=q*J+U*Q+P*ke+ee*Mt,s[11]=q*X+U*G+P*ve+ee*ht,s[15]=q*B+U*me+P*et+ee*Ct,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],c=e[13],p=e[2],g=e[6],_=e[10],x=e[14],v=e[3],A=e[7],E=e[11],y=e[15];return v*(+s*u*g-r*c*g-s*o*_+n*c*_+r*o*x-n*u*x)+A*(+t*u*x-t*c*_+s*a*_-r*a*x+r*c*p-s*u*p)+E*(+t*c*g-t*o*x-s*a*g+n*a*x+s*o*p-n*c*p)+y*(-r*o*p-t*u*g+t*o*_+r*a*g-n*a*_+n*u*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],c=e[7],p=e[8],g=e[9],_=e[10],x=e[11],v=e[12],A=e[13],E=e[14],y=e[15],q=g*E*c-A*_*c+A*u*x-o*E*x-g*u*y+o*_*y,U=v*_*c-p*E*c-v*u*x+a*E*x+p*u*y-a*_*y,P=p*A*c-v*g*c+v*o*x-a*A*x-p*o*y+a*g*y,ee=v*g*u-p*A*u-v*o*_+a*A*_+p*o*E-a*g*E,W=t*q+n*U+r*P+s*ee;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/W;return e[0]=q*J,e[1]=(A*_*s-g*E*s-A*r*x+n*E*x+g*r*y-n*_*y)*J,e[2]=(o*E*s-A*u*s+A*r*c-n*E*c-o*r*y+n*u*y)*J,e[3]=(g*u*s-o*_*s-g*r*c+n*_*c+o*r*x-n*u*x)*J,e[4]=U*J,e[5]=(p*E*s-v*_*s+v*r*x-t*E*x-p*r*y+t*_*y)*J,e[6]=(v*u*s-a*E*s-v*r*c+t*E*c+a*r*y-t*u*y)*J,e[7]=(a*_*s-p*u*s+p*r*c-t*_*c-a*r*x+t*u*x)*J,e[8]=P*J,e[9]=(v*g*s-p*A*s-v*n*x+t*A*x+p*n*y-t*g*y)*J,e[10]=(a*A*s-v*o*s+v*n*c-t*A*c-a*n*y+t*o*y)*J,e[11]=(p*o*s-a*g*s-p*n*c+t*g*c+a*n*x-t*o*x)*J,e[12]=ee*J,e[13]=(p*A*r-v*g*r+v*n*_-t*A*_-p*n*E+t*g*E)*J,e[14]=(v*o*r-a*A*r-v*n*u+t*A*u+a*n*E-t*o*E)*J,e[15]=(a*g*r-p*o*r+p*n*u-t*g*u-a*n*_+t*o*_)*J,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,c=s*a,p=s*o;return this.set(c*a+n,c*o-r*u,c*u+r*o,0,c*o+r*u,p*o+n,p*u-r*a,0,c*u-r*o,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,c=s+s,p=a+a,g=o+o,_=s*c,x=s*p,v=s*g,A=a*p,E=a*g,y=o*g,q=u*c,U=u*p,P=u*g,ee=n.x,W=n.y,J=n.z;return r[0]=(1-(A+y))*ee,r[1]=(x+P)*ee,r[2]=(v-U)*ee,r[3]=0,r[4]=(x-P)*W,r[5]=(1-(_+y))*W,r[6]=(E+q)*W,r[7]=0,r[8]=(v+U)*J,r[9]=(E-q)*J,r[10]=(1-(_+A))*J,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Fl.set(r[0],r[1],r[2]).length(),a=Fl.set(r[4],r[5],r[6]).length(),o=Fl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vs.copy(this);let c=1/s,p=1/a,g=1/o;return Vs.elements[0]*=c,Vs.elements[1]*=c,Vs.elements[2]*=c,Vs.elements[4]*=p,Vs.elements[5]*=p,Vs.elements[6]*=p,Vs.elements[8]*=g,Vs.elements[9]*=g,Vs.elements[10]*=g,t.setFromRotationMatrix(Vs),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=sa){let u=this.elements,c=2*s/(t-e),p=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),x,v;if(o===sa)x=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Qc)x=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=sa){let u=this.elements,c=1/(t-e),p=1/(n-r),g=1/(a-s),_=(t+e)*c,x=(n+r)*p,v,A;if(o===sa)v=(a+s)*g,A=-2*g;else if(o===Qc)v=s*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-x,u[2]=0,u[6]=0,u[10]=A,u[14]=-v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fl=new Z,Vs=new gi,p_=new Z(0,0,0),m_=new Z(1,1,1),co=new Z,Eh=new Z,_s=new Z,Dg=new gi,Ug=new Bi,$r=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],c=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Kn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$r.DEFAULT_ORDER="XYZ";var $l=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g_=0,Fg=new Z,Nl=new Bi,Ua=new gi,wh=new Z,Wc=new Z,v_=new Z,x_=new Bi,Ng=new Z(1,0,0),Bg=new Z(0,1,0),zg=new Z(0,0,1),kg={type:"added"},__={type:"removed"},Bl={type:"childadded",child:null},qp={type:"childremoved",child:null},yr=class i extends za{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=oc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new $r,n=new Bi,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gi},normalMatrix:{value:new kn}}),this.matrix=new gi,this.matrixWorld=new gi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nl.setFromAxisAngle(e,t),this.quaternion.multiply(Nl),this}rotateOnWorldAxis(e,t){return Nl.setFromAxisAngle(e,t),this.quaternion.premultiply(Nl),this}rotateX(e){return this.rotateOnAxis(Ng,e)}rotateY(e){return this.rotateOnAxis(Bg,e)}rotateZ(e){return this.rotateOnAxis(zg,e)}translateOnAxis(e,t){return Fg.copy(e).applyQuaternion(this.quaternion),this.position.add(Fg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ng,e)}translateY(e){return this.translateOnAxis(Bg,e)}translateZ(e){return this.translateOnAxis(zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ua.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wh.copy(e):wh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ua.lookAt(Wc,wh,this.up):Ua.lookAt(wh,Wc,this.up),this.quaternion.setFromRotationMatrix(Ua),r&&(Ua.extractRotation(r.matrixWorld),Nl.setFromRotationMatrix(Ua),this.quaternion.premultiply(Nl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kg),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(__),qp.child=e,this.dispatchEvent(qp),qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kg),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wc,e,v_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wc,x_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let c=0,p=u.length;c<p;c++){let g=u[c];s(e.shapes,g)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),c=a(e.textures),p=a(e.images),g=a(e.shapes),_=a(e.skeletons),x=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let u=[];for(let c in o){let p=o[c];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yr.DEFAULT_UP=new Z(0,1,0);yr.DEFAULT_MATRIX_AUTO_UPDATE=!0;yr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gs=new Z,Fa=new Z,Xp=new Z,Na=new Z,zl=new Z,kl=new Z,Og=new Z,Zp=new Z,Yp=new Z,Kp=new Z,$p=new Qn,Jp=new Qn,Qp=new Qn,fo=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gs.subVectors(e,t),r.cross(Gs);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Gs.subVectors(r,t),Fa.subVectors(n,t),Xp.subVectors(e,t);let a=Gs.dot(Gs),o=Gs.dot(Fa),u=Gs.dot(Xp),c=Fa.dot(Fa),p=Fa.dot(Xp),g=a*c-o*o;if(g===0)return s.set(0,0,0),null;let _=1/g,x=(c*u-o*p)*_,v=(a*p-o*u)*_;return s.set(1-x-v,v,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(e,t,n,r,s,a,o,u){return this.getBarycoord(e,t,n,r,Na)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Na.x),u.addScaledVector(a,Na.y),u.addScaledVector(o,Na.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return $p.setScalar(0),Jp.setScalar(0),Qp.setScalar(0),$p.fromBufferAttribute(e,t),Jp.fromBufferAttribute(e,n),Qp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($p,s.x),a.addScaledVector(Jp,s.y),a.addScaledVector(Qp,s.z),a}static isFrontFacing(e,t,n,r){return Gs.subVectors(n,t),Fa.subVectors(e,t),Gs.cross(Fa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gs.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),Gs.cross(Fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;zl.subVectors(r,n),kl.subVectors(s,n),Zp.subVectors(e,n);let u=zl.dot(Zp),c=kl.dot(Zp);if(u<=0&&c<=0)return t.copy(n);Yp.subVectors(e,r);let p=zl.dot(Yp),g=kl.dot(Yp);if(p>=0&&g<=p)return t.copy(r);let _=u*g-p*c;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(zl,a);Kp.subVectors(e,s);let x=zl.dot(Kp),v=kl.dot(Kp);if(v>=0&&x<=v)return t.copy(s);let A=x*c-u*v;if(A<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(kl,o);let E=p*v-x*g;if(E<=0&&g-p>=0&&x-v>=0)return Og.subVectors(s,r),o=(g-p)/(g-p+(x-v)),t.copy(r).addScaledVector(Og,o);let y=1/(E+A+_);return a=A*y,o=_*y,t.copy(n).addScaledVector(zl,a).addScaledVector(kl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},uo={h:0,s:0,l:0},Th={h:0,s:0,l:0};function jp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var cn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ti.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,ti.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ti.workingColorSpace){if(e=c_(e,1),t=Kn(t,0,1),n=Kn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=jp(a,s,e+1/3),this.g=jp(a,s,e),this.b=jp(a,s,e-1/3)}return ti.toWorkingColorSpace(this,r),this}setStyle(e,t=Hi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hi){let n=W1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}copyLinearToSRGB(e){return this.r=Wl(e.r),this.g=Wl(e.g),this.b=Wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hi){return ti.fromWorkingColorSpace(Fr.copy(this),e),Math.round(Kn(Fr.r*255,0,255))*65536+Math.round(Kn(Fr.g*255,0,255))*256+Math.round(Kn(Fr.b*255,0,255))}getHexString(e=Hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ti.workingColorSpace){ti.fromWorkingColorSpace(Fr.copy(this),t);let n=Fr.r,r=Fr.g,s=Fr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),u,c,p=(o+a)/2;if(o===a)u=0,c=0;else{let g=a-o;switch(c=p<=.5?g/(a+o):g/(2-a-o),a){case n:u=(r-s)/g+(r<s?6:0);break;case r:u=(s-n)/g+2;break;case s:u=(n-r)/g+4;break}u/=6}return e.h=u,e.s=c,e.l=p,e}getRGB(e,t=ti.workingColorSpace){return ti.fromWorkingColorSpace(Fr.copy(this),t),e.r=Fr.r,e.g=Fr.g,e.b=Fr.b,e}getStyle(e=Hi){ti.fromWorkingColorSpace(Fr.copy(this),e);let t=Fr.r,n=Fr.g,r=Fr.b;return e!==Hi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(uo),this.setHSL(uo.h+e,uo.s+t,uo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uo),e.getHSL(Th);let n=Np(uo.h,Th.h,t),r=Np(uo.s,Th.s,t),s=Np(uo.l,Th.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fr=new cn;cn.NAMES=W1;var y_=0,aa=class extends za{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=oc(),this.name="",this.type="Material",this.blending=qo,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Xl,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new cn(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qo&&(n.blending=this.blending),this.side!==Ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qh&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==po&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Go&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Go&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Go&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let u=s[o];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zr=class extends aa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new cn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=T0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var er=new Z,Ah=new at,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=Is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ah.fromBufferAttribute(this,t),Ah.applyMatrix3(e),this.setXY(t,Ah.x,Ah.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix4(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyNormalMatrix(e),this.setXYZ(t,er.x,er.y,er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.transformDirection(e),this.setXYZ(t,er.x,er.y,er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hc(t,this.array)),t}setX(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hc(t,this.array)),t}setY(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hc(t,this.array)),t}setW(e,t){return this.normalized&&(t=cs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),n=cs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),n=cs(n,this.array),r=cs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=cs(t,this.array),n=cs(n,this.array),r=cs(r,this.array),s=cs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d0&&(e.usage=this.usage),e}};var tu=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nu=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ni=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},M_=0,Rs=new gi,e0=new yr,Ol=new Z,ys=new mo,qc=new mo,_r=new Z,si=class i extends za{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=oc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?nu:tu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rs.makeRotationFromQuaternion(e),this.applyMatrix4(Rs),this}rotateX(e){return Rs.makeRotationX(e),this.applyMatrix4(Rs),this}rotateY(e){return Rs.makeRotationY(e),this.applyMatrix4(Rs),this}rotateZ(e){return Rs.makeRotationZ(e),this.applyMatrix4(Rs),this}translate(e,t,n){return Rs.makeTranslation(e,t,n),this.applyMatrix4(Rs),this}scale(e,t,n){return Rs.makeScale(e,t,n),this.applyMatrix4(Rs),this}lookAt(e){return e0.lookAt(e),e0.updateMatrix(),this.applyMatrix4(e0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ol).negate(),this.translate(Ol.x,Ol.y,Ol.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ni(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ys.setFromBufferAttribute(s),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,ys.min),this.boundingBox.expandByPoint(_r),_r.addVectors(this.boundingBox.max,ys.max),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(ys.min),this.boundingBox.expandByPoint(ys.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(ys.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];qc.setFromBufferAttribute(o),this.morphTargetsRelative?(_r.addVectors(ys.min,qc.min),ys.expandByPoint(_r),_r.addVectors(ys.max,qc.max),ys.expandByPoint(_r)):(ys.expandByPoint(qc.min),ys.expandByPoint(qc.max))}ys.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)_r.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_r));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],u=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)_r.fromBufferAttribute(o,c),u&&(Ol.fromBufferAttribute(e,c),_r.add(Ol)),r=Math.max(r,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let X=0;X<n.count;X++)o[X]=new Z,u[X]=new Z;let c=new Z,p=new Z,g=new Z,_=new at,x=new at,v=new at,A=new Z,E=new Z;function y(X,B,L){c.fromBufferAttribute(n,X),p.fromBufferAttribute(n,B),g.fromBufferAttribute(n,L),_.fromBufferAttribute(s,X),x.fromBufferAttribute(s,B),v.fromBufferAttribute(s,L),p.sub(c),g.sub(c),x.sub(_),v.sub(_);let Q=1/(x.x*v.y-v.x*x.y);isFinite(Q)&&(A.copy(p).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(Q),E.copy(g).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(Q),o[X].add(A),o[B].add(A),o[L].add(A),u[X].add(E),u[B].add(E),u[L].add(E))}let q=this.groups;q.length===0&&(q=[{start:0,count:e.count}]);for(let X=0,B=q.length;X<B;++X){let L=q[X],Q=L.start,G=L.count;for(let me=Q,Me=Q+G;me<Me;me+=3)y(e.getX(me+0),e.getX(me+1),e.getX(me+2))}let U=new Z,P=new Z,ee=new Z,W=new Z;function J(X){ee.fromBufferAttribute(r,X),W.copy(ee);let B=o[X];U.copy(B),U.sub(ee.multiplyScalar(ee.dot(B))).normalize(),P.crossVectors(W,B);let Q=P.dot(u[X])<0?-1:1;a.setXYZW(X,U.x,U.y,U.z,Q)}for(let X=0,B=q.length;X<B;++X){let L=q[X],Q=L.start,G=L.count;for(let me=Q,Me=Q+G;me<Me;me+=3)J(e.getX(me+0)),J(e.getX(me+1)),J(e.getX(me+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,x=n.count;_<x;_++)n.setXYZ(_,0,0,0);let r=new Z,s=new Z,a=new Z,o=new Z,u=new Z,c=new Z,p=new Z,g=new Z;if(e)for(let _=0,x=e.count;_<x;_+=3){let v=e.getX(_+0),A=e.getX(_+1),E=e.getX(_+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,E),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,A),c.fromBufferAttribute(n,E),o.add(p),u.add(p),c.add(p),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(E,c.x,c.y,c.z)}else for(let _=0,x=t.count;_<x;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function e(o,u){let c=o.array,p=o.itemSize,g=o.normalized,_=new c.constructor(u.length*p),x=0,v=0;for(let A=0,E=u.length;A<E;A++){o.isInterleavedBufferAttribute?x=u[A]*o.data.stride+o.offset:x=u[A]*p;for(let y=0;y<p;y++)_[v++]=c[x++]}return new tn(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let u=r[o],c=e(u,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let u=[],c=s[o];for(let p=0,g=c.length;p<g;p++){let _=c[p],x=e(_,n);u.push(x)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let c=n[u];e.data.attributes[u]=c.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],p=[];for(let g=0,_=c.length;g<_;g++){let x=c[g];p.push(x.toJSON(e.data))}p.length>0&&(r[u]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let p=r[c];this.setAttribute(c,p.clone(t))}let s=e.morphAttributes;for(let c in s){let p=[],g=s[c];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,p=a.length;c<p;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hg=new gi,Ho=new Ko,Rh=new go,Vg=new Z,Ch=new Z,Ph=new Z,Ih=new Z,t0=new Z,Lh=new Z,Gg=new Z,Dh=new Z,On=class extends yr{constructor(e=new si,t=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Lh.set(0,0,0);for(let u=0,c=s.length;u<c;u++){let p=o[u],g=s[u];p!==0&&(t0.fromBufferAttribute(g,e),a?Lh.addScaledVector(t0,p):Lh.addScaledVector(t0.sub(t),p))}t.add(Lh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rh.copy(n.boundingSphere),Rh.applyMatrix4(s),Ho.copy(e.ray).recast(e.near),!(Rh.containsPoint(Ho.origin)===!1&&(Ho.intersectSphere(Rh,Vg)===null||Ho.origin.distanceToSquared(Vg)>(e.far-e.near)**2))&&(Hg.copy(s).invert(),Ho.copy(e.ray).applyMatrix4(Hg),!(n.boundingBox!==null&&Ho.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ho)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,c=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,_=s.groups,x=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],q=Math.max(E.start,x.start),U=Math.min(o.count,Math.min(E.start+E.count,x.start+x.count));for(let P=q,ee=U;P<ee;P+=3){let W=o.getX(P),J=o.getX(P+1),X=o.getX(P+2);r=Uh(this,y,e,n,c,p,g,W,J,X),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(o.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let q=o.getX(E),U=o.getX(E+1),P=o.getX(E+2);r=Uh(this,a,e,n,c,p,g,q,U,P),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],q=Math.max(E.start,x.start),U=Math.min(u.count,Math.min(E.start+E.count,x.start+x.count));for(let P=q,ee=U;P<ee;P+=3){let W=P,J=P+1,X=P+2;r=Uh(this,y,e,n,c,p,g,W,J,X),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(u.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let q=E,U=E+1,P=E+2;r=Uh(this,a,e,n,c,p,g,q,U,P),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}}};function b_(i,e,t,n,r,s,a,o){let u;if(e.side===nr?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,e.side===Ws,o),u===null)return null;Dh.copy(o),Dh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dh);return c<t.near||c>t.far?null:{distance:c,point:Dh.clone(),object:i}}function Uh(i,e,t,n,r,s,a,o,u,c){i.getVertexPosition(o,Ch),i.getVertexPosition(u,Ph),i.getVertexPosition(c,Ih);let p=b_(i,e,t,n,Ch,Ph,Ih,Gg);if(p){let g=new Z;fo.getBarycoord(Gg,Ch,Ph,Ih,g),r&&(p.uv=fo.getInterpolatedAttribute(r,o,u,c,g,new at)),s&&(p.uv1=fo.getInterpolatedAttribute(s,o,u,c,g,new at)),a&&(p.normal=fo.getInterpolatedAttribute(a,o,u,c,g,new Z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:u,c,normal:new Z,materialIndex:0};fo.getNormal(Ch,Ph,Ih,_.normal),p.face=_,p.barycoord=g}return p}var oa=class i extends si{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],c=[],p=[],g=[],_=0,x=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new ni(c,3)),this.setAttribute("normal",new ni(p,3)),this.setAttribute("uv",new ni(g,2));function v(A,E,y,q,U,P,ee,W,J,X,B){let L=P/J,Q=ee/X,G=P/2,me=ee/2,Me=W/2,ke=J+1,ve=X+1,et=0,he=0,Mt=new Z;for(let ht=0;ht<ve;ht++){let Ct=ht*Q-me;for(let Wt=0;Wt<ke;Wt++){let Bn=Wt*L-G;Mt[A]=Bn*q,Mt[E]=Ct*U,Mt[y]=Me,c.push(Mt.x,Mt.y,Mt.z),Mt[A]=0,Mt[E]=0,Mt[y]=W>0?1:-1,p.push(Mt.x,Mt.y,Mt.z),g.push(Wt/J),g.push(1-ht/X),et+=1}}for(let ht=0;ht<X;ht++)for(let Ct=0;Ct<J;Ct++){let Wt=_+Ct+ke*ht,Bn=_+Ct+ke*(ht+1),Se=_+(Ct+1)+ke*(ht+1),ot=_+(Ct+1)+ke*ht;u.push(Wt,Bn,ot),u.push(Bn,Se,ot),he+=6}o.addGroup(x,he,B),x+=he,_+=et}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ll(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Or(i){let e={};for(let t=0;t<i.length;t++){let n=ll(i[t]);for(let r in n)e[r]=n[r]}return e}function S_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function V0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ti.workingColorSpace}var Va={clone:ll,merge:Or},E_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends aa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ll(e.uniforms),this.uniformsGroups=S_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},iu=class extends yr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gi,this.projectionMatrix=new gi,this.projectionMatrixInverse=new gi,this.coordinateSystem=sa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ho=new Z,Wg=new at,qg=new at,Rr=class extends iu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zh*2*Math.atan(Math.tan(Fp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ho.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ho.x,ho.y).multiplyScalar(-e/ho.z),ho.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ho.x,ho.y).multiplyScalar(-e/ho.z)}getViewSize(e,t){return this.getViewBounds(e,Wg,qg),t.subVectors(qg,Wg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/c,r*=a.width/u,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hl=-90,Vl=1,Jh=class extends yr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rr(Hl,Vl,e,t);r.layers=this.layers,this.add(r);let s=new Rr(Hl,Vl,e,t);s.layers=this.layers,this.add(s);let a=new Rr(Hl,Vl,e,t);a.layers=this.layers,this.add(a);let o=new Rr(Hl,Vl,e,t);o.layers=this.layers,this.add(o);let u=new Rr(Hl,Vl,e,t);u.layers=this.layers,this.add(u);let c=new Rr(Hl,Vl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,u]=t;for(let c of t)this.remove(c);if(e===sa)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Qc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,u,c,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(g,_,x),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ru=class extends lr{constructor(e,t,n,r,s,a,o,u,c,p){e=e!==void 0?e:[],t=t!==void 0?t:rl,super(e,t,n,r,s,a,o,u,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qh=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ru(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ms}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oa(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:ll(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nr,blending:Xs});s.uniforms.tEquirect.value=t;let a=new On(r,s),o=t.minFilter;return t.minFilter===So&&(t.minFilter=Ms),new Jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var $o=class extends yr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jl=class extends lr{constructor(e=null,t=1,n=1,r,s,a,o,u,c=Br,p=Br,g,_){super(null,a,o,u,c,p,r,s,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var n0=new Z,T_=new Z,A_=new kn,Nr=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=n0.subVectors(n,t).cross(T_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(n0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A_.getNormalMatrix(e),r=this.coplanarPoint(n0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vo=new go,Fh=new Z,Ql=class{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,s=new Nr,a=new Nr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sa){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],u=r[3],c=r[4],p=r[5],g=r[6],_=r[7],x=r[8],v=r[9],A=r[10],E=r[11],y=r[12],q=r[13],U=r[14],P=r[15];if(n[0].setComponents(u-s,_-c,E-x,P-y).normalize(),n[1].setComponents(u+s,_+c,E+x,P+y).normalize(),n[2].setComponents(u+a,_+p,E+v,P+q).normalize(),n[3].setComponents(u-a,_-p,E-v,P-q).normalize(),n[4].setComponents(u-o,_-g,E-A,P-U).normalize(),t===sa)n[5].setComponents(u+o,_+g,E+A,P+U).normalize();else if(t===Qc)n[5].setComponents(o,g,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vo)}intersectsSprite(e){return Vo.center.set(0,0,0),Vo.radius=.7071067811865476,Vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fh.x=r.normal.x>0?e.max.x:e.min.x,Fh.y=r.normal.y>0?e.max.y:e.min.y,Fh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jl=class extends aa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new cn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jh=new Z,ef=new Z,Xg=new gi,Xc=new Ko,Nh=new go,i0=new Z,Zg=new Z,tf=class extends yr{constructor(e=new si,t=new jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)jh.fromBufferAttribute(t,r-1),ef.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=jh.distanceTo(ef);e.setAttribute("lineDistance",new ni(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nh.copy(n.boundingSphere),Nh.applyMatrix4(r),Nh.radius+=s,e.ray.intersectsSphere(Nh)===!1)return;Xg.copy(r).invert(),Xc.copy(e.ray).applyMatrix4(Xg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let x=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=c){let y=p.getX(A),q=p.getX(A+1),U=Bh(this,e,Xc,u,y,q);U&&t.push(U)}if(this.isLineLoop){let A=p.getX(v-1),E=p.getX(x),y=Bh(this,e,Xc,u,A,E);y&&t.push(y)}}else{let x=Math.max(0,a.start),v=Math.min(_.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=c){let y=Bh(this,e,Xc,u,A,A+1);y&&t.push(y)}if(this.isLineLoop){let A=Bh(this,e,Xc,u,v-1,x);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(jh.fromBufferAttribute(a,r),ef.fromBufferAttribute(a,s),t.distanceSqToSegment(jh,ef,i0,Zg)>n)return;i0.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(i0);if(!(u<e.near||u>e.far))return{distance:u,point:Zg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Yg=new Z,Kg=new Z,qs=class extends tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Yg.fromBufferAttribute(t,r),Kg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yg.distanceTo(Kg);e.setAttribute("lineDistance",new ni(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nf=class extends aa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new cn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$g=new gi,p0=new Ko,zh=new go,kh=new Z,vo=class extends yr{constructor(e=new si,t=new nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(r),zh.radius+=s,e.ray.intersectsSphere(zh)===!1)return;$g.copy(r).invert(),p0.copy(e.ray).applyMatrix4($g);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,g=n.attributes.position;if(c!==null){let _=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let v=_,A=x;v<A;v++){let E=c.getX(v);kh.fromBufferAttribute(g,E),Jg(kh,E,u,r,e,t,this)}}else{let _=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=_,A=x;v<A;v++)kh.fromBufferAttribute(g,v),Jg(kh,v,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Jg(i,e,t,n,r,s,a){let o=p0.distanceSqToPoint(i);if(o<t){let u=new Z;p0.closestPointToPoint(i,u),u.applyMatrix4(n);let c=r.ray.origin.distanceTo(u);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var us=class extends yr{constructor(){super(),this.isGroup=!0,this.type="Group"}},su=class extends lr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Ms,this.magFilter=s!==void 0?s:Ms,this.generateMipmaps=!1;let p=this;function g(){p.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var au=class extends lr{constructor(e,t,n,r,s,a,o,u,c){super(e,t,n,r,s,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ou=class extends lr{constructor(e,t,n,r,s,a,o,u,c,p=Wo){if(p!==Wo&&p!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Wo&&(n=Eo),n===void 0&&p===Zo&&(n=al),super(null,r,s,a,o,u,p,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Br,this.minFilter=u!==void 0?u:Br,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,u=s-1,c;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let p=n[r],_=n[r+1]-p,x=(a-p)/_;return(r+x)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new at:new Z);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Z,r=[],s=[],a=[],o=new Z,u=new gi;for(let x=0;x<=e;x++){let v=x/e;r[x]=this.getTangentAt(v,new Z)}s[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=c&&(c=p,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),_<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let x=1;x<=e;x++){if(s[x]=s[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(r[x-1],r[x]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Kn(r[x-1].dot(r[x]),-1,1));s[x].applyMatrix4(u.makeRotationAxis(o,v))}a[x].crossVectors(r[x],s[x])}if(t===!0){let x=Math.acos(Kn(s[0].dot(s[e]),-1,1));x/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(x=-x);for(let v=1;v<=e;v++)s[v].applyMatrix4(u.makeRotationAxis(r[v],x*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ec=class extends bs{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new at){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,x=c-this.aY;u=_*p-x*g+this.aX,c=_*g+x*p+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rf=class extends ec{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function G0(){let i=0,e=0,t=0,n=0;function r(s,a,o,u){i=s,e=o,t=-3*s+3*a-2*o-u,n=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,c){r(a,o,c*(o-s),c*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,c,p,g){let _=(a-s)/c-(o-s)/(c+p)+(o-a)/p,x=(o-a)/p-(u-a)/(p+g)+(u-o)/g;_*=p,x*=p,r(a,o,_,x)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Oh=new Z,r0=new G0,s0=new G0,a0=new G0,tc=class extends bs{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let c,p;this.closed||o>0?c=r[(o-1)%s]:(Oh.subVectors(r[0],r[1]).add(r[0]),c=Oh);let g=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?p=r[(o+2)%s]:(Oh.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(g),x),A=Math.pow(g.distanceToSquared(_),x),E=Math.pow(_.distanceToSquared(p),x);A<1e-4&&(A=1),v<1e-4&&(v=A),E<1e-4&&(E=A),r0.initNonuniformCatmullRom(c.x,g.x,_.x,p.x,v,A,E),s0.initNonuniformCatmullRom(c.y,g.y,_.y,p.y,v,A,E),a0.initNonuniformCatmullRom(c.z,g.z,_.z,p.z,v,A,E)}else this.curveType==="catmullrom"&&(r0.initCatmullRom(c.x,g.x,_.x,p.x,this.tension),s0.initCatmullRom(c.y,g.y,_.y,p.y,this.tension),a0.initCatmullRom(c.z,g.z,_.z,p.z,this.tension));return n.set(r0.calc(u),s0.calc(u),a0.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qg(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,u=i*o;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*o+s*i+t}function R_(i,e){let t=1-i;return t*t*e}function C_(i,e){return 2*(1-i)*i*e}function P_(i,e){return i*i*e}function Yc(i,e,t,n){return R_(i,e)+C_(i,t)+P_(i,n)}function I_(i,e){let t=1-i;return t*t*t*e}function L_(i,e){let t=1-i;return 3*t*t*i*e}function D_(i,e){return 3*(1-i)*i*i*e}function U_(i,e){return i*i*i*e}function Kc(i,e,t,n,r){return I_(i,e)+L_(i,t)+D_(i,n)+U_(i,r)}var lu=class extends bs{constructor(e=new at,t=new at,n=new at,r=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new at){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Kc(e,r.x,s.x,a.x,o.x),Kc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sf=class extends bs{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Kc(e,r.x,s.x,a.x,o.x),Kc(e,r.y,s.y,a.y,o.y),Kc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends bs{constructor(e=new at,t=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new at){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new at){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},af=class extends bs{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends bs{constructor(e=new at,t=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new at){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Yc(e,r.x,s.x,a.x),Yc(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends bs{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Yc(e,r.x,s.x,a.x),Yc(e,r.y,s.y,a.y),Yc(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends bs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new at){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],c=r[a],p=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(Qg(o,u.x,c.x,p.x,g.x),Qg(o,u.y,c.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new at().fromArray(r))}return this}},of=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:tc,CubicBezierCurve:lu,CubicBezierCurve3:sf,EllipseCurve:ec,LineCurve:cu,LineCurve3:af,QuadraticBezierCurve:uu,QuadraticBezierCurve3:hu,SplineCurve:fu}),lf=class extends bs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],u=o.getLength(),c=u===0?0:1-a/u;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let c=0;c<u.length;c++){let p=u[c];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new of[r.type]().fromJSON(r))}return this}},Jo=class extends lf{constructor(e){super(),this.type="Path",this.currentPoint=new at,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cu(this.currentPoint.clone(),new at(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new uu(this.currentPoint.clone(),new at(e,t),new at(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new lu(this.currentPoint.clone(),new at(e,t),new at(n,r),new at(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,u){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,n,r,s,a,o,u),this}absellipse(e,t,n,r,s,a,o,u){let c=new ec(e,t,n,r,s,a,o,u);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var xo=class i extends si{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};let c=this;r=Math.floor(r),s=Math.floor(s);let p=[],g=[],_=[],x=[],v=0,A=[],E=n/2,y=0;q(),a===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(p),this.setAttribute("position",new ni(g,3)),this.setAttribute("normal",new ni(_,3)),this.setAttribute("uv",new ni(x,2));function q(){let P=new Z,ee=new Z,W=0,J=(t-e)/n;for(let X=0;X<=s;X++){let B=[],L=X/s,Q=L*(t-e)+e;for(let G=0;G<=r;G++){let me=G/r,Me=me*u+o,ke=Math.sin(Me),ve=Math.cos(Me);ee.x=Q*ke,ee.y=-L*n+E,ee.z=Q*ve,g.push(ee.x,ee.y,ee.z),P.set(ke,J,ve).normalize(),_.push(P.x,P.y,P.z),x.push(me,1-L),B.push(v++)}A.push(B)}for(let X=0;X<r;X++)for(let B=0;B<s;B++){let L=A[B][X],Q=A[B+1][X],G=A[B+1][X+1],me=A[B][X+1];(e>0||B!==0)&&(p.push(L,Q,me),W+=3),(t>0||B!==s-1)&&(p.push(Q,G,me),W+=3)}c.addGroup(y,W,0),y+=W}function U(P){let ee=v,W=new at,J=new Z,X=0,B=P===!0?e:t,L=P===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,E*L,0),_.push(0,L,0),x.push(.5,.5),v++;let Q=v;for(let G=0;G<=r;G++){let Me=G/r*u+o,ke=Math.cos(Me),ve=Math.sin(Me);J.x=B*ve,J.y=E*L,J.z=B*ke,g.push(J.x,J.y,J.z),_.push(0,L,0),W.x=ke*.5+.5,W.y=ve*.5*L+.5,x.push(W.x,W.y),v++}for(let G=0;G<r;G++){let me=ee+G,Me=Q+G;P===!0?p.push(Me,Me+1,me):p.push(Me+1,Me,me),X+=3}c.addGroup(y,X,P===!0?1:2),y+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _o=class extends Jo{constructor(e){super(e),this.uuid=oc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Jo().fromJSON(r))}return this}},F_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=q1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,u,c,p,g,_,x;if(n&&(s=O_(i,e,s,t)),i.length>80*t){o=c=i[0],u=p=i[1];for(let v=t;v<r;v+=t)g=i[v],_=i[v+1],g<o&&(o=g),_<u&&(u=_),g>c&&(c=g),_>p&&(p=_);x=Math.max(c-o,p-u),x=x!==0?32767/x:0}return du(s,a,t,o,u,x,0),a}};function q1(i,e,t,n,r){let s,a;if(r===J_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=jg(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=jg(s,i[s],i[s+1],a);return a&&xd(a,a.next)&&(mu(a),a=a.next),a}function Qo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xd(t,t.next)||Vi(t.prev,t,t.next)===0)){if(mu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function du(i,e,t,n,r,s,a){if(!i)return;!a&&s&&q_(i,n,r,s);let o=i,u,c;for(;i.prev!==i.next;){if(u=i.prev,c=i.next,s?B_(i,n,r,s):N_(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),mu(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=z_(Qo(i),e,t),du(i,e,t,n,r,s,2)):a===2&&k_(i,e,t,n,r,s):du(Qo(i),e,t,n,r,s,1);break}}}function N_(i){let e=i.prev,t=i,n=i.next;if(Vi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,u=t.y,c=n.y,p=r<s?r<a?r:a:s<a?s:a,g=o<u?o<c?o:c:u<c?u:c,_=r>s?r>a?r:a:s>a?s:a,x=o>u?o>c?o:c:u>c?u:c,v=n.next;for(;v!==e;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&Gl(r,o,s,u,a,c,v.x,v.y)&&Vi(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function B_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Vi(r,s,a)>=0)return!1;let o=r.x,u=s.x,c=a.x,p=r.y,g=s.y,_=a.y,x=o<u?o<c?o:c:u<c?u:c,v=p<g?p<_?p:_:g<_?g:_,A=o>u?o>c?o:c:u>c?u:c,E=p>g?p>_?p:_:g>_?g:_,y=m0(x,v,e,t,n),q=m0(A,E,e,t,n),U=i.prevZ,P=i.nextZ;for(;U&&U.z>=y&&P&&P.z<=q;){if(U.x>=x&&U.x<=A&&U.y>=v&&U.y<=E&&U!==r&&U!==a&&Gl(o,p,u,g,c,_,U.x,U.y)&&Vi(U.prev,U,U.next)>=0||(U=U.prevZ,P.x>=x&&P.x<=A&&P.y>=v&&P.y<=E&&P!==r&&P!==a&&Gl(o,p,u,g,c,_,P.x,P.y)&&Vi(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;U&&U.z>=y;){if(U.x>=x&&U.x<=A&&U.y>=v&&U.y<=E&&U!==r&&U!==a&&Gl(o,p,u,g,c,_,U.x,U.y)&&Vi(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;P&&P.z<=q;){if(P.x>=x&&P.x<=A&&P.y>=v&&P.y<=E&&P!==r&&P!==a&&Gl(o,p,u,g,c,_,P.x,P.y)&&Vi(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function z_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!xd(r,s)&&X1(r,n,n.next,s)&&pu(r,s)&&pu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),mu(n),mu(n.next),n=i=s),n=n.next}while(n!==i);return Qo(n)}function k_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Y_(a,o)){let u=Z1(a,o);a=Qo(a,a.next),u=Qo(u,u.next),du(a,e,t,n,r,s,0),du(u,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function O_(i,e,t,n){let r=[],s,a,o,u,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,u=s<a-1?e[s+1]*n:i.length,c=q1(i,o,u,n,!1),c===c.next&&(c.steiner=!0),r.push(Z_(c));for(r.sort(H_),s=0;s<r.length;s++)t=V_(r[s],t);return t}function H_(i,e){return i.x-e.x}function V_(i,e){let t=G_(i,e);if(!t)return e;let n=Z1(t,i);return Qo(n,n.next),Qo(t,t.next)}function G_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,u=r.x,c=r.y,p=1/0,g;t=r;do s>=t.x&&t.x>=u&&s!==t.x&&Gl(a<c?s:n,a,u,c,a<c?n:s,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(s-t.x),pu(t,i)&&(g<p||g===p&&(t.x>r.x||t.x===r.x&&W_(r,t)))&&(r=t,p=g)),t=t.next;while(t!==o);return r}function W_(i,e){return Vi(i.prev,i,e.prev)<0&&Vi(e.next,i,i.next)<0}function q_(i,e,t,n){let r=i;do r.z===0&&(r.z=m0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,X_(r)}function X_(i){let e,t,n,r,s,a,o,u,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(u=c;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function m0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Z_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Y_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K_(i,e)&&(pu(i,e)&&pu(e,i)&&$_(i,e)&&(Vi(i.prev,i,e.prev)||Vi(i,e.prev,e))||xd(i,e)&&Vi(i.prev,i,i.next)>0&&Vi(e.prev,e,e.next)>0)}function Vi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xd(i,e){return i.x===e.x&&i.y===e.y}function X1(i,e,t,n){let r=Vh(Vi(i,e,t)),s=Vh(Vi(i,e,n)),a=Vh(Vi(t,n,i)),o=Vh(Vi(t,n,e));return!!(r!==s&&a!==o||r===0&&Hh(i,t,e)||s===0&&Hh(i,n,e)||a===0&&Hh(t,i,n)||o===0&&Hh(t,e,n))}function Hh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vh(i){return i>0?1:i<0?-1:0}function K_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&X1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pu(i,e){return Vi(i.prev,i,i.next)<0?Vi(i,e,i.next)>=0&&Vi(i,i.prev,e)>=0:Vi(i,e,i.prev)<0||Vi(i,i.next,e)<0}function $_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Z1(i,e){let t=new g0(i.i,i.x,i.y),n=new g0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function jg(i,e,t,n){let r=new g0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function mu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function g0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var ql=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];e1(e),t1(n,e);let a=e.length;t.forEach(e1);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,t1(n,t[u]);let o=F_.triangulate(n,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}};function e1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function t1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jo=class i extends si{constructor(e=new _o([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){let c=e[o];a(c)}this.setAttribute("position",new ni(r,3)),this.setAttribute("uv",new ni(s,2)),this.computeVertexNormals();function a(o){let u=[],c=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:x-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,q=t.UVGenerator!==void 0?t.UVGenerator:Q_,U,P=!1,ee,W,J,X;y&&(U=y.getSpacedPoints(p),P=!0,_=!1,ee=y.computeFrenetFrames(p,!1),W=new Z,J=new Z,X=new Z),_||(E=0,x=0,v=0,A=0);let B=o.extractPoints(c),L=B.shape,Q=B.holes;if(!ql.isClockWise(L)){L=L.reverse();for(let He=0,_e=Q.length;He<_e;He++){let k=Q[He];ql.isClockWise(k)&&(Q[He]=k.reverse())}}let me=ql.triangulateShape(L,Q),Me=L;for(let He=0,_e=Q.length;He<_e;He++){let k=Q[He];L=L.concat(k)}function ke(He,_e,k){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),He.clone().addScaledVector(_e,k)}let ve=L.length,et=me.length;function he(He,_e,k){let $t,it,Ht,xt=He.x-_e.x,Vt=He.y-_e.y,St=k.x-He.x,N=k.y-He.y,R=xt*xt+Vt*Vt,fe=xt*N-Vt*St;if(Math.abs(fe)>Number.EPSILON){let Be=Math.sqrt(R),ze=Math.sqrt(St*St+N*N),Oe=_e.x-Vt/Be,_t=_e.y+xt/Be,ut=k.x-N/ze,wt=k.y+St/ze,Ln=((ut-Oe)*N-(wt-_t)*St)/(xt*N-Vt*St);$t=Oe+xt*Ln-He.x,it=_t+Vt*Ln-He.y;let lt=$t*$t+it*it;if(lt<=2)return new at($t,it);Ht=Math.sqrt(lt/2)}else{let Be=!1;xt>Number.EPSILON?St>Number.EPSILON&&(Be=!0):xt<-Number.EPSILON?St<-Number.EPSILON&&(Be=!0):Math.sign(Vt)===Math.sign(N)&&(Be=!0),Be?($t=-Vt,it=xt,Ht=Math.sqrt(R)):($t=xt,it=Vt,Ht=Math.sqrt(R/2))}return new at($t/Ht,it/Ht)}let Mt=[];for(let He=0,_e=Me.length,k=_e-1,$t=He+1;He<_e;He++,k++,$t++)k===_e&&(k=0),$t===_e&&($t=0),Mt[He]=he(Me[He],Me[k],Me[$t]);let ht=[],Ct,Wt=Mt.concat();for(let He=0,_e=Q.length;He<_e;He++){let k=Q[He];Ct=[];for(let $t=0,it=k.length,Ht=it-1,xt=$t+1;$t<it;$t++,Ht++,xt++)Ht===it&&(Ht=0),xt===it&&(xt=0),Ct[$t]=he(k[$t],k[Ht],k[xt]);ht.push(Ct),Wt=Wt.concat(Ct)}for(let He=0;He<E;He++){let _e=He/E,k=x*Math.cos(_e*Math.PI/2),$t=v*Math.sin(_e*Math.PI/2)+A;for(let it=0,Ht=Me.length;it<Ht;it++){let xt=ke(Me[it],Mt[it],$t);vt(xt.x,xt.y,-k)}for(let it=0,Ht=Q.length;it<Ht;it++){let xt=Q[it];Ct=ht[it];for(let Vt=0,St=xt.length;Vt<St;Vt++){let N=ke(xt[Vt],Ct[Vt],$t);vt(N.x,N.y,-k)}}}let Bn=v+A;for(let He=0;He<ve;He++){let _e=_?ke(L[He],Wt[He],Bn):L[He];P?(J.copy(ee.normals[0]).multiplyScalar(_e.x),W.copy(ee.binormals[0]).multiplyScalar(_e.y),X.copy(U[0]).add(J).add(W),vt(X.x,X.y,X.z)):vt(_e.x,_e.y,0)}for(let He=1;He<=p;He++)for(let _e=0;_e<ve;_e++){let k=_?ke(L[_e],Wt[_e],Bn):L[_e];P?(J.copy(ee.normals[He]).multiplyScalar(k.x),W.copy(ee.binormals[He]).multiplyScalar(k.y),X.copy(U[He]).add(J).add(W),vt(X.x,X.y,X.z)):vt(k.x,k.y,g/p*He)}for(let He=E-1;He>=0;He--){let _e=He/E,k=x*Math.cos(_e*Math.PI/2),$t=v*Math.sin(_e*Math.PI/2)+A;for(let it=0,Ht=Me.length;it<Ht;it++){let xt=ke(Me[it],Mt[it],$t);vt(xt.x,xt.y,g+k)}for(let it=0,Ht=Q.length;it<Ht;it++){let xt=Q[it];Ct=ht[it];for(let Vt=0,St=xt.length;Vt<St;Vt++){let N=ke(xt[Vt],Ct[Vt],$t);P?vt(N.x,N.y+U[p-1].y,U[p-1].x+k):vt(N.x,N.y,g+k)}}}Se(),ot();function Se(){let He=r.length/3;if(_){let _e=0,k=ve*_e;for(let $t=0;$t<et;$t++){let it=me[$t];Lt(it[2]+k,it[1]+k,it[0]+k)}_e=p+E*2,k=ve*_e;for(let $t=0;$t<et;$t++){let it=me[$t];Lt(it[0]+k,it[1]+k,it[2]+k)}}else{for(let _e=0;_e<et;_e++){let k=me[_e];Lt(k[2],k[1],k[0])}for(let _e=0;_e<et;_e++){let k=me[_e];Lt(k[0]+ve*p,k[1]+ve*p,k[2]+ve*p)}}n.addGroup(He,r.length/3-He,0)}function ot(){let He=r.length/3,_e=0;kt(Me,_e),_e+=Me.length;for(let k=0,$t=Q.length;k<$t;k++){let it=Q[k];kt(it,_e),_e+=it.length}n.addGroup(He,r.length/3-He,1)}function kt(He,_e){let k=He.length;for(;--k>=0;){let $t=k,it=k-1;it<0&&(it=He.length-1);for(let Ht=0,xt=p+E*2;Ht<xt;Ht++){let Vt=ve*Ht,St=ve*(Ht+1),N=_e+$t+Vt,R=_e+it+Vt,fe=_e+it+St,Be=_e+$t+St;_n(N,R,fe,Be)}}}function vt(He,_e,k){u.push(He),u.push(_e),u.push(k)}function Lt(He,_e,k){dn(He),dn(_e),dn(k);let $t=r.length/3,it=q.generateTopUV(n,r,$t-3,$t-2,$t-1);$n(it[0]),$n(it[1]),$n(it[2])}function _n(He,_e,k,$t){dn(He),dn(_e),dn($t),dn(_e),dn(k),dn($t);let it=r.length/3,Ht=q.generateSideWallUV(n,r,it-6,it-3,it-2,it-1);$n(Ht[0]),$n(Ht[1]),$n(Ht[3]),$n(Ht[1]),$n(Ht[2]),$n(Ht[3])}function dn(He){r.push(u[He*3+0]),r.push(u[He*3+1]),r.push(u[He*3+2])}function $n(He){s.push(He.x),s.push(He.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return j_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new of[r.type]().fromJSON(r)),new i(n,e.options)}},Q_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],c=e[r*3],p=e[r*3+1];return[new at(s,a),new at(o,u),new at(c,p)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],c=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[r*3],x=e[r*3+1],v=e[r*3+2],A=e[s*3],E=e[s*3+1],y=e[s*3+2];return Math.abs(o-p)<Math.abs(a-c)?[new at(a,1-u),new at(c,1-g),new at(_,1-v),new at(A,1-y)]:[new at(o,1-u),new at(p,1-g),new at(x,1-v),new at(E,1-y)]}};function j_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ki=class i extends si{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(r),c=o+1,p=u+1,g=e/o,_=t/u,x=[],v=[],A=[],E=[];for(let y=0;y<p;y++){let q=y*_-a;for(let U=0;U<c;U++){let P=U*g-s;v.push(P,-q,0),A.push(0,0,1),E.push(U/o),E.push(1-y/u)}}for(let y=0;y<u;y++)for(let q=0;q<o;q++){let U=q+c*y,P=q+c*(y+1),ee=q+1+c*(y+1),W=q+1+c*y;x.push(U,P,W),x.push(P,ee,W)}this.setIndex(x),this.setAttribute("position",new ni(v,3)),this.setAttribute("normal",new ni(A,3)),this.setAttribute("uv",new ni(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yo=class i extends si{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),c=0,p=[],g=new Z,_=new Z,x=[],v=[],A=[],E=[];for(let y=0;y<=n;y++){let q=[],U=y/n,P=0;y===0&&a===0?P=.5/t:y===n&&u===Math.PI&&(P=-.5/t);for(let ee=0;ee<=t;ee++){let W=ee/t;g.x=-e*Math.cos(r+W*s)*Math.sin(a+U*o),g.y=e*Math.cos(a+U*o),g.z=e*Math.sin(r+W*s)*Math.sin(a+U*o),v.push(g.x,g.y,g.z),_.copy(g).normalize(),A.push(_.x,_.y,_.z),E.push(W+P,1-U),q.push(c++)}p.push(q)}for(let y=0;y<n;y++)for(let q=0;q<t;q++){let U=p[y][q+1],P=p[y][q],ee=p[y+1][q],W=p[y+1][q+1];(y!==0||a>0)&&x.push(U,P,W),(y!==n-1||u<Math.PI)&&x.push(P,ee,W)}this.setIndex(x),this.setAttribute("position",new ni(v,3)),this.setAttribute("normal",new ni(A,3)),this.setAttribute("uv",new ni(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gu=class i extends si{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],u=[],c=[],p=new Z,g=new Z,_=new Z;for(let x=0;x<=n;x++)for(let v=0;v<=r;v++){let A=v/r*s,E=x/n*Math.PI*2;g.x=(e+t*Math.cos(E))*Math.cos(A),g.y=(e+t*Math.cos(E))*Math.sin(A),g.z=t*Math.sin(E),o.push(g.x,g.y,g.z),p.x=e*Math.cos(A),p.y=e*Math.sin(A),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),c.push(v/r),c.push(x/n)}for(let x=1;x<=n;x++)for(let v=1;v<=r;v++){let A=(r+1)*x+v-1,E=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,q=(r+1)*x+v;a.push(A,E,q),a.push(E,y,q)}this.setIndex(a),this.setAttribute("position",new ni(o,3)),this.setAttribute("normal",new ni(u,3)),this.setAttribute("uv",new ni(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vu=class i extends si{constructor(e=new hu(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,u=new Z,c=new at,p=new Z,g=[],_=[],x=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new ni(g,3)),this.setAttribute("normal",new ni(_,3)),this.setAttribute("uv",new ni(x,2));function A(){for(let U=0;U<t;U++)E(U);E(s===!1?t:0),q(),y()}function E(U){p=e.getPointAt(U/t,p);let P=a.normals[U],ee=a.binormals[U];for(let W=0;W<=r;W++){let J=W/r*Math.PI*2,X=Math.sin(J),B=-Math.cos(J);u.x=B*P.x+X*ee.x,u.y=B*P.y+X*ee.y,u.z=B*P.z+X*ee.z,u.normalize(),_.push(u.x,u.y,u.z),o.x=p.x+n*u.x,o.y=p.y+n*u.y,o.z=p.z+n*u.z,g.push(o.x,o.y,o.z)}}function y(){for(let U=1;U<=t;U++)for(let P=1;P<=r;P++){let ee=(r+1)*(U-1)+(P-1),W=(r+1)*U+(P-1),J=(r+1)*U+P,X=(r+1)*(U-1)+P;v.push(ee,W,X),v.push(W,J,X)}}function q(){for(let U=0;U<=t;U++)for(let P=0;P<=r;P++)c.x=U/t,c.y=P/r,x.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new of[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xu=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ka=class extends aa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new cn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=z0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_u=class extends ka{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new cn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new cn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new cn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cf=class extends aa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uf=class extends aa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ey(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var el=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hf=class extends el{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],u=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case u0:s=e,o=2*t-n;break;case h0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case u0:a=e,u=2*n-t;break;case h0:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,v=(n-t)/(r-t),A=v*v,E=A*v,y=-_*E+2*_*A-_*v,q=(1+_)*E+(-1.5-2*_)*A+(-.5+_)*v+1,U=(-1-x)*E+(1.5+x)*A+.5*v,P=x*E-x*A;for(let ee=0;ee!==o;++ee)s[ee]=y*a[p+ee]+q*a[c+ee]+U*a[u+ee]+P*a[g+ee];return s}},ff=class extends el{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,c=u-o,p=(n-t)/(r-t),g=1-p;for(let _=0;_!==o;++_)s[_]=a[c+_]*g+a[u+_]*p;return s}},df=class extends el{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cs=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gh(t,this.TimeBufferType),this.values=Gh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gh(e.times,Array),values:Gh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $c:t=this.InterpolantFactoryMethodDiscrete;break;case Xh:t=this.InterpolantFactoryMethodLinear;break;case Wh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $c;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(r!==void 0&&ey(r))for(let o=0,u=r.length;o!==u;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wh,s=e.length-1,a=1;for(let o=1;o<s;++o){let u=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(r)u=!0;else{let g=o*n,_=g-n,x=g+n;for(let v=0;v!==n;++v){let A=t[g+v];if(A!==t[_+v]||A!==t[x+v]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let x=0;x!==n;++x)t[_+x]=t[g+x]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,u=a*n,c=0;c!==n;++c)t[u+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Cs.prototype.TimeBufferType=Float32Array;Cs.prototype.ValueBufferType=Float32Array;Cs.prototype.DefaultInterpolation=Xh;var Mo=class extends Cs{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName="bool";Mo.prototype.ValueBufferType=Array;Mo.prototype.DefaultInterpolation=$c;Mo.prototype.InterpolantFactoryMethodLinear=void 0;Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends Cs{};pf.prototype.ValueTypeName="color";var mf=class extends Cs{};mf.prototype.ValueTypeName="number";var gf=class extends el{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(r-t),c=e*o;for(let p=c+o;c!==p;c+=4)Bi.slerpFlat(s,0,a,c-o,a,c,u);return s}},yu=class extends Cs{InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};yu.prototype.ValueTypeName="quaternion";yu.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Cs{constructor(e,t,n){super(e,t,n)}};bo.prototype.ValueTypeName="string";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=$c;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends Cs{};vf.prototype.ValueTypeName="vector";var v0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,u,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return c.push(p,g),this},this.removeHandler=function(p){let g=c.indexOf(p);return g!==-1&&c.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=c.length;g<_;g+=2){let x=c[g],v=c[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return v}return null}}},Y1=new xf,nc=class{constructor(e){this.manager=e!==void 0?e:Y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _f=class extends nc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=v0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Kl("img");function u(){p(),v0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(g){p(),r&&r(g),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Mu=class extends nc{constructor(e){super(e)}load(e,t,n,r){let s=new lr,a=new _f(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ic=class extends yr{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new cn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bu=class extends ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new cn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},o0=new gi,n1=new Z,i1=new Z,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new gi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ql,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Qn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;n1.setFromMatrixPosition(e.matrixWorld),t.position.copy(n1),i1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i1),t.updateMatrixWorld(),o0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var r1=new gi,Zc=new Z,l0=new Z,x0=class extends yf{constructor(){super(new Rr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Qn(2,1,1,1),new Qn(0,1,1,1),new Qn(3,1,1,1),new Qn(1,1,1,1),new Qn(3,0,1,1),new Qn(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Zc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zc),l0.copy(n.position),l0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(l0),n.updateMatrixWorld(),r.makeTranslation(-Zc.x,-Zc.y,-Zc.z),r1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r1)}},tl=class extends ic{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new x0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nl=class extends iu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_0=class extends yf{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yr.DEFAULT_UP),this.updateMatrix(),this.target=new yr,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mf=class extends Rr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},il=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=s1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=s1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function s1(){return performance.now()}var W0="\\[\\]\\.:\\/",ty=new RegExp("["+W0+"]","g"),q0="[^"+W0+"]",ny="[^"+W0.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",q0),ry=/(WCOD+)?/.source.replace("WCOD",ny),sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",q0),ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",q0),oy=new RegExp("^"+iy+ry+sy+ay+"$"),ly=["material","materials","bones","map"],y0=class{constructor(e,t,n){let r=n||Li.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Li=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(e){let t=oy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ly.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Li.Composite=y0;Li.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Li.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Li.prototype.GetterByBindingType=[Li.prototype._getValue_direct,Li.prototype._getValue_array,Li.prototype._getValue_arrayElement,Li.prototype._getValue_toArray];Li.prototype.SetterByBindingTypeAndVersioning=[[Li.prototype._setValue_direct,Li.prototype._setValue_direct_setNeedsUpdate,Li.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Li.prototype._setValue_array,Li.prototype._setValue_array_setNeedsUpdate,Li.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Li.prototype._setValue_arrayElement,Li.prototype._setValue_arrayElement_setNeedsUpdate,Li.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Li.prototype._setValue_fromArray,Li.prototype._setValue_fromArray_setNeedsUpdate,Li.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lE=new Float32Array(1);var a1=new gi,Su=class{constructor(e,t,n=0,r=1/0){this.ray=new Ko(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return a1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a1),this}intersectObject(e,t=!0,n=[]){return M0(e,this,n,t),n.sort(o1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)M0(e[r],this,n,t);return n.sort(o1),n}};function o1(i,e){return i.distance-e.distance}function M0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)M0(s[a],e,t,!0)}}function X0(i,e,t,n){let r=cy(n);switch(t){case I0:return i*e;case D0:return i*e;case U0:return i*e*2;case F0:return i*e/r.components*r.byteLength;case Gf:return i*e/r.components*r.byteLength;case N0:return i*e*2/r.components*r.byteLength;case Wf:return i*e*2/r.components*r.byteLength;case L0:return i*e*3/r.components*r.byteLength;case hs:return i*e*4/r.components*r.byteLength;case qf:return i*e*4/r.components*r.byteLength;case Tu:case Au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ru:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zf:case Kf:return Math.max(i,16)*Math.max(e,8)/4;case Xf:case Yf:return Math.max(i,8)*Math.max(e,8)/2;case $f:case Jf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ed:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case td:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case id:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ad:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case od:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ld:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pu:case dd:case pd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case B0:case md:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gd:case vd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cy(i){switch(i){case ca:case R0:return{byteLength:1,components:1};case ac:case C0:case kr:return{byteLength:2,components:1};case Hf:case Vf:return{byteLength:2,components:4};case Eo:case Of:case Is:return{byteLength:4,components:1};case P0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function xv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function vy(i){let e=new WeakMap;function t(o,u){let c=o.array,p=o.usage,g=c.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,c,p),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,c){let p=u.array,g=u.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,p);else{g.sort((x,v)=>x.start-v.start);let _=0;for(let x=1;x<g.length;x++){let v=g[_],A=g[x];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++_,g[_]=A)}g.length=_+1;for(let x=0,v=g.length;x<v;x++){let A=g[x];i.bufferSubData(c,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:r,remove:s,update:a}}var xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_y=`#ifdef USE_ALPHAHASH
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
#endif`,yy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,My=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,by=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ey=`#ifdef USE_AOMAP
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
#endif`,wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ty=`#ifdef USE_BATCHING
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
#endif`,Ay=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ry=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ly=`#ifdef USE_BUMPMAP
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
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hy=`#define PI 3.141592653589793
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
} // validated`,Vy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gy=`vec3 transformedNormal = objectNormal;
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
#endif`,Wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s2=`#ifdef USE_GRADIENTMAP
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
}`,a2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c2=`uniform bool receiveShadow;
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
#endif`,u2=`#ifdef USE_ENVMAP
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
#endif`,h2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m2=`PhysicalMaterial material;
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
#endif`,g2=`struct PhysicalMaterial {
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
}`,v2=`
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
#endif`,x2=`#if defined( RE_IndirectDiffuse )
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A2=`#if defined( USE_POINTS_UV )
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
#endif`,R2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D2=`#ifdef USE_MORPHTARGETS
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
#endif`,U2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O2=`#ifdef USE_NORMALMAP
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
#endif`,H2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nM=`float getShadowMask() {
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
}`,iM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,sM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,oM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`#include <common>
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
}`,EM=`#if DEPTH_PACKING == 3200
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
}`,wM=`#define DISTANCE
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
}`,TM=`#define DISTANCE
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,PM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#define LAMBERT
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
}`,UM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,NM=`#define MATCAP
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
}`,BM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,kM=`#define PHONG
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
}`,OM=`#define PHONG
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
}`,HM=`#define STANDARD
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
}`,VM=`#define STANDARD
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
}`,GM=`#define TOON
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
}`,WM=`#define TOON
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
}`,qM=`uniform float size;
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
}`,XM=`uniform vec3 diffuse;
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
}`,ZM=`#include <common>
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
}`,YM=`uniform vec3 color;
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
}`,KM=`uniform float rotation;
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
}`,$M=`uniform vec3 diffuse;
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
}`,Gn={alphahash_fragment:xy,alphahash_pars_fragment:_y,alphamap_fragment:yy,alphamap_pars_fragment:My,alphatest_fragment:by,alphatest_pars_fragment:Sy,aomap_fragment:Ey,aomap_pars_fragment:wy,batching_pars_vertex:Ty,batching_vertex:Ay,begin_vertex:Ry,beginnormal_vertex:Cy,bsdfs:Py,iridescence_fragment:Iy,bumpmap_pars_fragment:Ly,clipping_planes_fragment:Dy,clipping_planes_pars_fragment:Uy,clipping_planes_pars_vertex:Fy,clipping_planes_vertex:Ny,color_fragment:By,color_pars_fragment:zy,color_pars_vertex:ky,color_vertex:Oy,common:Hy,cube_uv_reflection_fragment:Vy,defaultnormal_vertex:Gy,displacementmap_pars_vertex:Wy,displacementmap_vertex:qy,emissivemap_fragment:Xy,emissivemap_pars_fragment:Zy,colorspace_fragment:Yy,colorspace_pars_fragment:Ky,envmap_fragment:$y,envmap_common_pars_fragment:Jy,envmap_pars_fragment:Qy,envmap_pars_vertex:jy,envmap_physical_pars_fragment:u2,envmap_vertex:e2,fog_vertex:t2,fog_pars_vertex:n2,fog_fragment:i2,fog_pars_fragment:r2,gradientmap_pars_fragment:s2,lightmap_pars_fragment:a2,lights_lambert_fragment:o2,lights_lambert_pars_fragment:l2,lights_pars_begin:c2,lights_toon_fragment:h2,lights_toon_pars_fragment:f2,lights_phong_fragment:d2,lights_phong_pars_fragment:p2,lights_physical_fragment:m2,lights_physical_pars_fragment:g2,lights_fragment_begin:v2,lights_fragment_maps:x2,lights_fragment_end:_2,logdepthbuf_fragment:y2,logdepthbuf_pars_fragment:M2,logdepthbuf_pars_vertex:b2,logdepthbuf_vertex:S2,map_fragment:E2,map_pars_fragment:w2,map_particle_fragment:T2,map_particle_pars_fragment:A2,metalnessmap_fragment:R2,metalnessmap_pars_fragment:C2,morphinstance_vertex:P2,morphcolor_vertex:I2,morphnormal_vertex:L2,morphtarget_pars_vertex:D2,morphtarget_vertex:U2,normal_fragment_begin:F2,normal_fragment_maps:N2,normal_pars_fragment:B2,normal_pars_vertex:z2,normal_vertex:k2,normalmap_pars_fragment:O2,clearcoat_normal_fragment_begin:H2,clearcoat_normal_fragment_maps:V2,clearcoat_pars_fragment:G2,iridescence_pars_fragment:W2,opaque_fragment:q2,packing:X2,premultiplied_alpha_fragment:Z2,project_vertex:Y2,dithering_fragment:K2,dithering_pars_fragment:$2,roughnessmap_fragment:J2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:j2,shadowmap_pars_vertex:eM,shadowmap_vertex:tM,shadowmask_pars_fragment:nM,skinbase_vertex:iM,skinning_pars_vertex:rM,skinning_vertex:sM,skinnormal_vertex:aM,specularmap_fragment:oM,specularmap_pars_fragment:lM,tonemapping_fragment:cM,tonemapping_pars_fragment:uM,transmission_fragment:hM,transmission_pars_fragment:fM,uv_pars_fragment:dM,uv_pars_vertex:pM,uv_vertex:mM,worldpos_vertex:gM,background_vert:vM,background_frag:xM,backgroundCube_vert:_M,backgroundCube_frag:yM,cube_vert:MM,cube_frag:bM,depth_vert:SM,depth_frag:EM,distanceRGBA_vert:wM,distanceRGBA_frag:TM,equirect_vert:AM,equirect_frag:RM,linedashed_vert:CM,linedashed_frag:PM,meshbasic_vert:IM,meshbasic_frag:LM,meshlambert_vert:DM,meshlambert_frag:UM,meshmatcap_vert:FM,meshmatcap_frag:NM,meshnormal_vert:BM,meshnormal_frag:zM,meshphong_vert:kM,meshphong_frag:OM,meshphysical_vert:HM,meshphysical_frag:VM,meshtoon_vert:GM,meshtoon_frag:WM,points_vert:qM,points_frag:XM,shadow_vert:ZM,shadow_frag:YM,sprite_vert:KM,sprite_frag:$M},Ft={common:{diffuse:{value:new cn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kn}},envmap:{envMap:{value:null},envMapRotation:{value:new kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kn},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new cn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new cn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0},uvTransform:{value:new kn}},sprite:{diffuse:{value:new cn(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}}},ua={basic:{uniforms:Or([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Gn.meshbasic_vert,fragmentShader:Gn.meshbasic_frag},lambert:{uniforms:Or([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new cn(0)}}]),vertexShader:Gn.meshlambert_vert,fragmentShader:Gn.meshlambert_frag},phong:{uniforms:Or([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new cn(0)},specular:{value:new cn(1118481)},shininess:{value:30}}]),vertexShader:Gn.meshphong_vert,fragmentShader:Gn.meshphong_frag},standard:{uniforms:Or([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new cn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag},toon:{uniforms:Or([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new cn(0)}}]),vertexShader:Gn.meshtoon_vert,fragmentShader:Gn.meshtoon_frag},matcap:{uniforms:Or([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Gn.meshmatcap_vert,fragmentShader:Gn.meshmatcap_frag},points:{uniforms:Or([Ft.points,Ft.fog]),vertexShader:Gn.points_vert,fragmentShader:Gn.points_frag},dashed:{uniforms:Or([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gn.linedashed_vert,fragmentShader:Gn.linedashed_frag},depth:{uniforms:Or([Ft.common,Ft.displacementmap]),vertexShader:Gn.depth_vert,fragmentShader:Gn.depth_frag},normal:{uniforms:Or([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gn.meshnormal_vert,fragmentShader:Gn.meshnormal_frag},sprite:{uniforms:Or([Ft.sprite,Ft.fog]),vertexShader:Gn.sprite_vert,fragmentShader:Gn.sprite_frag},background:{uniforms:{uvTransform:{value:new kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gn.background_vert,fragmentShader:Gn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kn}},vertexShader:Gn.backgroundCube_vert,fragmentShader:Gn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gn.cube_vert,fragmentShader:Gn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gn.equirect_vert,fragmentShader:Gn.equirect_frag},distanceRGBA:{uniforms:Or([Ft.common,Ft.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gn.distanceRGBA_vert,fragmentShader:Gn.distanceRGBA_frag},shadow:{uniforms:Or([Ft.lights,Ft.fog,{color:{value:new cn(0)},opacity:{value:1}}]),vertexShader:Gn.shadow_vert,fragmentShader:Gn.shadow_frag}};ua.physical={uniforms:Or([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kn},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kn},sheen:{value:0},sheenColor:{value:new cn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kn},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kn},attenuationDistance:{value:0},attenuationColor:{value:new cn(0)},specularColor:{value:new cn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kn},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kn}}]),vertexShader:Gn.meshphysical_vert,fragmentShader:Gn.meshphysical_frag};var _d={r:0,b:0,g:0},cl=new $r,JM=new gi;function QM(i,e,t,n,r,s,a){let o=new cn(0),u=s===!0?0:1,c,p,g=null,_=0,x=null;function v(U){let P=U.isScene===!0?U.background:null;return P&&P.isTexture&&(P=(U.backgroundBlurriness>0?t:e).get(P)),P}function A(U){let P=!1,ee=v(U);ee===null?y(o,u):ee&&ee.isColor&&(y(ee,1),P=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(U,P){let ee=v(P);ee&&(ee.isCubeTexture||ee.mapping===Eu)?(p===void 0&&(p=new On(new oa(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ll(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(W,J,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),cl.copy(P.backgroundRotation),cl.x*=-1,cl.y*=-1,cl.z*=-1,ee.isCubeTexture&&ee.isRenderTargetTexture===!1&&(cl.y*=-1,cl.z*=-1),p.material.uniforms.envMap.value=ee,p.material.uniforms.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(cl)),p.material.toneMapped=ti.getTransfer(ee.colorSpace)!==pi,(g!==ee||_!==ee.version||x!==i.toneMapping)&&(p.material.needsUpdate=!0,g=ee,_=ee.version,x=i.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):ee&&ee.isTexture&&(c===void 0&&(c=new On(new Ki(2,2),new In({name:"BackgroundMaterial",uniforms:ll(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=ee,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=ti.getTransfer(ee.colorSpace)!==pi,ee.matrixAutoUpdate===!0&&ee.updateMatrix(),c.material.uniforms.uvTransform.value.copy(ee.matrix),(g!==ee||_!==ee.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,g=ee,_=ee.version,x=i.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null))}function y(U,P){U.getRGB(_d,V0(i)),n.buffers.color.setClear(_d.r,_d.g,_d.b,P,a)}function q(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(U,P=1){o.set(U),u=P,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(U){u=U,y(o,u)},render:A,addToRenderList:E,dispose:q}}function jM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(L,Q,G,me,Me){let ke=!1,ve=g(me,G,Q);s!==ve&&(s=ve,c(s.object)),ke=x(L,me,G,Me),ke&&v(L,me,G,Me),Me!==null&&e.update(Me,i.ELEMENT_ARRAY_BUFFER),(ke||a)&&(a=!1,P(L,Q,G,me),Me!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Me).buffer))}function u(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function p(L){return i.deleteVertexArray(L)}function g(L,Q,G){let me=G.wireframe===!0,Me=n[L.id];Me===void 0&&(Me={},n[L.id]=Me);let ke=Me[Q.id];ke===void 0&&(ke={},Me[Q.id]=ke);let ve=ke[me];return ve===void 0&&(ve=_(u()),ke[me]=ve),ve}function _(L){let Q=[],G=[],me=[];for(let Me=0;Me<t;Me++)Q[Me]=0,G[Me]=0,me[Me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:G,attributeDivisors:me,object:L,attributes:{},index:null}}function x(L,Q,G,me){let Me=s.attributes,ke=Q.attributes,ve=0,et=G.getAttributes();for(let he in et)if(et[he].location>=0){let ht=Me[he],Ct=ke[he];if(Ct===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(Ct=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(Ct=L.instanceColor)),ht===void 0||ht.attribute!==Ct||Ct&&ht.data!==Ct.data)return!0;ve++}return s.attributesNum!==ve||s.index!==me}function v(L,Q,G,me){let Me={},ke=Q.attributes,ve=0,et=G.getAttributes();for(let he in et)if(et[he].location>=0){let ht=ke[he];ht===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor));let Ct={};Ct.attribute=ht,ht&&ht.data&&(Ct.data=ht.data),Me[he]=Ct,ve++}s.attributes=Me,s.attributesNum=ve,s.index=me}function A(){let L=s.newAttributes;for(let Q=0,G=L.length;Q<G;Q++)L[Q]=0}function E(L){y(L,0)}function y(L,Q){let G=s.newAttributes,me=s.enabledAttributes,Me=s.attributeDivisors;G[L]=1,me[L]===0&&(i.enableVertexAttribArray(L),me[L]=1),Me[L]!==Q&&(i.vertexAttribDivisor(L,Q),Me[L]=Q)}function q(){let L=s.newAttributes,Q=s.enabledAttributes;for(let G=0,me=Q.length;G<me;G++)Q[G]!==L[G]&&(i.disableVertexAttribArray(G),Q[G]=0)}function U(L,Q,G,me,Me,ke,ve){ve===!0?i.vertexAttribIPointer(L,Q,G,Me,ke):i.vertexAttribPointer(L,Q,G,me,Me,ke)}function P(L,Q,G,me){A();let Me=me.attributes,ke=G.getAttributes(),ve=Q.defaultAttributeValues;for(let et in ke){let he=ke[et];if(he.location>=0){let Mt=Me[et];if(Mt===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),Mt!==void 0){let ht=Mt.normalized,Ct=Mt.itemSize,Wt=e.get(Mt);if(Wt===void 0)continue;let Bn=Wt.buffer,Se=Wt.type,ot=Wt.bytesPerElement,kt=Se===i.INT||Se===i.UNSIGNED_INT||Mt.gpuType===Of;if(Mt.isInterleavedBufferAttribute){let vt=Mt.data,Lt=vt.stride,_n=Mt.offset;if(vt.isInstancedInterleavedBuffer){for(let dn=0;dn<he.locationSize;dn++)y(he.location+dn,vt.meshPerAttribute);L.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let dn=0;dn<he.locationSize;dn++)E(he.location+dn);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let dn=0;dn<he.locationSize;dn++)U(he.location+dn,Ct/he.locationSize,Se,ht,Lt*ot,(_n+Ct/he.locationSize*dn)*ot,kt)}else{if(Mt.isInstancedBufferAttribute){for(let vt=0;vt<he.locationSize;vt++)y(he.location+vt,Mt.meshPerAttribute);L.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let vt=0;vt<he.locationSize;vt++)E(he.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let vt=0;vt<he.locationSize;vt++)U(he.location+vt,Ct/he.locationSize,Se,ht,Ct*ot,Ct/he.locationSize*vt*ot,kt)}}else if(ve!==void 0){let ht=ve[et];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(he.location,ht);break;case 3:i.vertexAttrib3fv(he.location,ht);break;case 4:i.vertexAttrib4fv(he.location,ht);break;default:i.vertexAttrib1fv(he.location,ht)}}}}q()}function ee(){X();for(let L in n){let Q=n[L];for(let G in Q){let me=Q[G];for(let Me in me)p(me[Me].object),delete me[Me];delete Q[G]}delete n[L]}}function W(L){if(n[L.id]===void 0)return;let Q=n[L.id];for(let G in Q){let me=Q[G];for(let Me in me)p(me[Me].object),delete me[Me];delete Q[G]}delete n[L.id]}function J(L){for(let Q in n){let G=n[Q];if(G[L.id]===void 0)continue;let me=G[L.id];for(let Me in me)p(me[Me].object),delete me[Me];delete G[L.id]}}function X(){B(),a=!0,s!==r&&(s=r,c(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:X,resetDefaultState:B,dispose:ee,releaseStatesOfGeometry:W,releaseStatesOfProgram:J,initAttributes:A,enableAttribute:E,disableUnusedAttributes:q}}function eb(i,e,t){let n;function r(c){n=c}function s(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function a(c,p,g){g!==0&&(i.drawArraysInstanced(n,c,p,g),t.update(p,n,g))}function o(c,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,g);let x=0;for(let v=0;v<g;v++)x+=p[v];t.update(x,n,1)}function u(c,p,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)a(c[v],p[v],_[v]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,p,0,_,0,g);let v=0;for(let A=0;A<g;A++)v+=p[A]*_[A];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function tb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(J.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(J){return!(J!==hs&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(J){let X=J===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(J!==ca&&n.convert(J)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&J!==Is&&!X)}function u(J){if(J==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";J="mediump"}return J==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=u(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),q=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),ee=v>0,W=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:E,maxAttributes:y,maxVertexUniforms:q,maxVaryings:U,maxFragmentUniforms:P,vertexTextures:ee,maxSamples:W}}function nb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Nr,o=new kn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||n!==0||r;return r=_,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,x){let v=g.clippingPlanes,A=g.clipIntersection,E=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!E)s?p(null):c();else{let q=s?0:n,U=q*4,P=y.clippingState||null;u.value=P,P=p(v,_,U,x);for(let ee=0;ee!==U;++ee)P[ee]=t[ee];y.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=q}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,x,v){let A=g!==null?g.length:0,E=null;if(A!==0){if(E=u.value,v!==!0||E===null){let y=x+A*4,q=_.matrixWorldInverse;o.getNormalMatrix(q),(E===null||E.length<y)&&(E=new Float32Array(y));for(let U=0,P=x;U!==A;++U,P+=4)a.copy(g[U]).applyMatrix4(q,o),a.normal.toArray(E,P),E[P+3]=a.constant}u.value=E,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,E}}function ib(i){let e=new WeakMap;function t(a,o){return o===Bf?a.mapping=rl:o===zf&&(a.mapping=sl),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bf||o===zf)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let c=new Qh(u.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var cc=4,K1=[.125,.215,.35,.446,.526,.582],fl=20,Z0=new nl,$1=new cn,Y0=null,K0=0,$0=0,J0=!1,hl=(1+Math.sqrt(5))/2,lc=1/hl,J1=[new Z(-hl,lc,0),new Z(hl,lc,0),new Z(-lc,0,hl),new Z(lc,0,hl),new Z(0,hl,-lc),new Z(0,hl,lc),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Y0=this._renderer.getRenderTarget(),K0=this._renderer.getActiveCubeFace(),$0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Y0,K0,$0),this._renderer.xr.enabled=J0,e.scissorTest=!1,yd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rl||e.mapping===sl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Y0=this._renderer.getRenderTarget(),K0=this._renderer.getActiveCubeFace(),$0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ms,minFilter:Ms,generateMipmaps:!1,type:kr,format:hs,colorSpace:Yo,depthBuffer:!1},r=Q1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rb(s)),this._blurMaterial=sb(s,e,t)}return r}_compileMaterial(e){let t=new On(this._lodPlanes[0],e);this._renderer.compile(t,Z0)}_sceneToCubeUV(e,t,n,r){let o=new Rr(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor($1),p.toneMapping=Oa,p.autoClear=!1;let x=new zr({name:"PMREM.Background",side:nr,depthWrite:!1,depthTest:!1}),v=new On(new oa,x),A=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,A=!0):(x.color.copy($1),A=!0);for(let y=0;y<6;y++){let q=y%3;q===0?(o.up.set(0,u[y],0),o.lookAt(c[y],0,0)):q===1?(o.up.set(0,0,u[y]),o.lookAt(0,c[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,c[y]));let U=this._cubeSize;yd(r,q*U,y>2?U:0,U,U),p.setRenderTarget(r),A&&p.render(v,o),p.render(e,o)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===rl||e.mapping===sl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j1());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new On(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let u=this._cubeSize;yd(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Z0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=J1[(r-s-1)%J1.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let u=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new On(this._lodPlanes[r],c),_=c.uniforms,x=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*fl-1),A=s/v,E=isFinite(s)?1+Math.floor(p*A):fl;E>fl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${fl}`);let y=[],q=0;for(let J=0;J<fl;++J){let X=J/A,B=Math.exp(-X*X/2);y.push(B),J===0?q+=B:J<E&&(q+=2*B)}for(let J=0;J<y.length;J++)y[J]=y[J]/q;_.envMap.value=e.texture,_.samples.value=E,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:U}=this;_.dTheta.value=v,_.mipInt.value=U-n;let P=this._sizeLods[r],ee=3*P*(r>U-cc?r-U+cc:0),W=4*(this._cubeSize-P);yd(t,ee,W,3*P,2*P),u.setRenderTarget(t),u.render(g,Z0)}};function rb(i){let e=[],t=[],n=[],r=i,s=i-cc+1+K1.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let u=1/o;a>i-cc?u=K1[a-i+cc-1]:a===0&&(u=0),n.push(u);let c=1/(o-2),p=-c,g=1+c,_=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,v=6,A=3,E=2,y=1,q=new Float32Array(A*v*x),U=new Float32Array(E*v*x),P=new Float32Array(y*v*x);for(let W=0;W<x;W++){let J=W%3*2/3-1,X=W>2?0:-1,B=[J,X,0,J+2/3,X,0,J+2/3,X+1,0,J,X,0,J+2/3,X+1,0,J,X+1,0];q.set(B,A*v*W),U.set(_,E*v*W);let L=[W,W,W,W,W,W];P.set(L,y*v*W)}let ee=new si;ee.setAttribute("position",new tn(q,A)),ee.setAttribute("uv",new tn(U,E)),ee.setAttribute("faceIndex",new tn(P,y)),e.push(ee),r>cc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Q1(i,e,t){let n=new tr(i,e,t);return n.texture.mapping=Eu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function sb(i,e,t){let n=new Float32Array(fl),r=new Z(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:fl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:om(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function j1(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function ev(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function ab(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,c=u===Bf||u===zf,p=u===rl||u===sl;if(c||p){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new hc(i)),g=c?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let x=o.image;return c&&x&&x.height>0||p&&x&&r(x)?(t===null&&(t=new hc(i)),g=c?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",s),g.texture):null}}}return o}function r(o){let u=0,c=6;for(let p=0;p<c;p++)o[p]!==void 0&&u++;return u===c}function s(o){let u=o.target;u.removeEventListener("dispose",s);let c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ob(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ol("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function lb(i,e,t,n){let r={},s=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id];let x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function c(g){let _=[],x=g.index,v=g.attributes.position,A=0;if(x!==null){let q=x.array;A=x.version;for(let U=0,P=q.length;U<P;U+=3){let ee=q[U+0],W=q[U+1],J=q[U+2];_.push(ee,W,W,J,J,ee)}}else if(v!==void 0){let q=v.array;A=v.version;for(let U=0,P=q.length/3-1;U<P;U+=3){let ee=U+0,W=U+1,J=U+2;_.push(ee,W,W,J,J,ee)}}else return;let E=new(H0(_)?nu:tu)(_,1);E.version=A;let y=s.get(g);y&&e.remove(y),s.set(g,E)}function p(g){let _=s.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&c(g)}else c(g);return s.get(g)}return{get:o,update:u,getWireframeAttribute:p}}function cb(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function u(_,x){i.drawElements(n,x,s,_*a),t.update(x,n,1)}function c(_,x,v){v!==0&&(i.drawElementsInstanced(n,x,s,_*a,v),t.update(x,n,v))}function p(_,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,_,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,n,1)}function g(_,x,v,A){if(v===0)return;let E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<_.length;y++)c(_[y]/a,x[y],A[y]);else{E.multiDrawElementsInstancedWEBGL(n,x,0,s,_,0,A,0,v);let y=0;for(let q=0;q<v;q++)y+=x[q]*A[q];t.update(y,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function ub(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function hb(i,e,t){let n=new WeakMap,r=new Qn;function s(a,o,u){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==g){let B=function(){J.dispose(),n.delete(o),o.removeEventListener("dispose",B)};_!==void 0&&_.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],q=o.morphAttributes.color||[],U=0;x===!0&&(U=1),v===!0&&(U=2),A===!0&&(U=3);let P=o.attributes.position.count*U,ee=1;P>e.maxTextureSize&&(ee=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let W=new Float32Array(P*ee*4*g),J=new eu(W,P,ee,g);J.type=Is,J.needsUpdate=!0;let X=U*4;for(let L=0;L<g;L++){let Q=E[L],G=y[L],me=q[L],Me=P*ee*4*L;for(let ke=0;ke<Q.count;ke++){let ve=ke*X;x===!0&&(r.fromBufferAttribute(Q,ke),W[Me+ve+0]=r.x,W[Me+ve+1]=r.y,W[Me+ve+2]=r.z,W[Me+ve+3]=0),v===!0&&(r.fromBufferAttribute(G,ke),W[Me+ve+4]=r.x,W[Me+ve+5]=r.y,W[Me+ve+6]=r.z,W[Me+ve+7]=0),A===!0&&(r.fromBufferAttribute(me,ke),W[Me+ve+8]=r.x,W[Me+ve+9]=r.y,W[Me+ve+10]=r.z,W[Me+ve+11]=me.itemSize===4?r.w:1)}}_={count:g,texture:J,size:new at(P,ee)},n.set(o,_),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let A=0;A<c.length;A++)x+=c[A];let v=o.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function fb(i,e,t,n){let r=new WeakMap;function s(u){let c=n.render.frame,p=u.geometry,g=e.get(u,p);if(r.get(g)!==c&&(e.update(g),r.set(g,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let _=u.skeleton;r.get(_)!==c&&(_.update(),r.set(_,c))}return g}function a(){r=new WeakMap}function o(u){let c=u.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var _v=new lr,tv=new ou(1,1),yv=new eu,Mv=new $h,bv=new ru,nv=[],iv=[],rv=new Float32Array(16),sv=new Float32Array(9),av=new Float32Array(4);function fc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=nv[r];if(s===void 0&&(s=new Float32Array(r),nv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ur(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sd(i,e){let t=iv[e];t===void 0&&(t=new Int32Array(e),iv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2fv(this.addr,e),ur(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cr(t,e))return;i.uniform3fv(this.addr,e),ur(t,e)}}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4fv(this.addr,e),ur(t,e)}}function vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;av.set(n),i.uniformMatrix2fv(this.addr,!1,av),ur(t,n)}}function xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;sv.set(n),i.uniformMatrix3fv(this.addr,!1,sv),ur(t,n)}}function _b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ur(t,e)}else{if(cr(t,n))return;rv.set(n),i.uniformMatrix4fv(this.addr,!1,rv),ur(t,n)}}function yb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2iv(this.addr,e),ur(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cr(t,e))return;i.uniform3iv(this.addr,e),ur(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4iv(this.addr,e),ur(t,e)}}function Eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cr(t,e))return;i.uniform2uiv(this.addr,e),ur(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cr(t,e))return;i.uniform3uiv(this.addr,e),ur(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cr(t,e))return;i.uniform4uiv(this.addr,e),ur(t,e)}}function Rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(tv.compareFunction=k0,s=tv):s=_v,t.setTexture2D(e||s,r)}function Cb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mv,r)}function Pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bv,r)}function Ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yv,r)}function Lb(i){switch(i){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return vb;case 35675:return xb;case 35676:return _b;case 5124:case 35670:return yb;case 35667:case 35671:return Mb;case 35668:case 35672:return bb;case 35669:case 35673:return Sb;case 5125:return Eb;case 36294:return wb;case 36295:return Tb;case 36296:return Ab;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return Ib}}function Db(i,e){i.uniform1fv(this.addr,e)}function Ub(i,e){let t=fc(e,this.size,2);i.uniform2fv(this.addr,t)}function Fb(i,e){let t=fc(e,this.size,3);i.uniform3fv(this.addr,t)}function Nb(i,e){let t=fc(e,this.size,4);i.uniform4fv(this.addr,t)}function Bb(i,e){let t=fc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zb(i,e){let t=fc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kb(i,e){let t=fc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ob(i,e){i.uniform1iv(this.addr,e)}function Hb(i,e){i.uniform2iv(this.addr,e)}function Vb(i,e){i.uniform3iv(this.addr,e)}function Gb(i,e){i.uniform4iv(this.addr,e)}function Wb(i,e){i.uniform1uiv(this.addr,e)}function qb(i,e){i.uniform2uiv(this.addr,e)}function Xb(i,e){i.uniform3uiv(this.addr,e)}function Zb(i,e){i.uniform4uiv(this.addr,e)}function Yb(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||_v,s[a])}function Kb(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mv,s[a])}function $b(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bv,s[a])}function Jb(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);cr(n,s)||(i.uniform1iv(this.addr,s),ur(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yv,s[a])}function Qb(i){switch(i){case 5126:return Db;case 35664:return Ub;case 35665:return Fb;case 35666:return Nb;case 35674:return Bb;case 35675:return zb;case 35676:return kb;case 5124:case 35670:return Ob;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return qb;case 36295:return Xb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Jb}}var j0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}},em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qb(t.type)}},tm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Q0=/(\w+)(\])?(\[|\.)?/g;function ov(i,e){i.seq.push(e),i.map[e.id]=e}function jb(i,e,t){let n=i.name,r=n.length;for(Q0.lastIndex=0;;){let s=Q0.exec(n),a=Q0.lastIndex,o=s[1],u=s[2]==="]",c=s[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===r){ov(t,c===void 0?new j0(o,i,e):new em(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new tm(o),ov(t,g)),t=g}}}var uc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);jb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function lv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eS=37297,tS=0;function nS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cv=new kn;function iS(i){ti._getMatrix(cv,ti.workingColorSpace,i);let e=`mat3( ${cv.elements.map(t=>t.toFixed(4))} )`;switch(ti.getTransfer(i)){case Jc:return[e,"LinearTransferOETF"];case pi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+nS(i.getShaderSource(e),a)}else return r}function rS(i,e){let t=iS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sS(i,e){let t;switch(e){case Lf:t="Linear";break;case Df:t="Reinhard";break;case Uf:t="Cineon";break;case Ff:t="ACESFilmic";break;case Nf:t="AgX";break;case sc:t="Neutral";break;case R1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Md=new Z;function aS(){ti.getLuminanceCoefficients(Md);let i=Md.x.toFixed(4),e=Md.y.toFixed(4),t=Md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Iu).join(`
`)}function lS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Iu(i){return i!==""}function hv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function nm(i){return i.replace(uS,fS)}var hS=new Map;function fS(i,e){let t=Gn[e];if(t===void 0){let n=hS.get(e);if(n!==void 0)t=Gn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nm(t)}var dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(i){return i.replace(dS,pS)}function pS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===la&&(e="SHADOWMAP_TYPE_VSM"),e}function gS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rl:case sl:e="ENVMAP_TYPE_CUBE";break;case Eu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sl&&(e="ENVMAP_MODE_REFRACTION"),e}function xS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case T0:e="ENVMAP_BLENDING_MULTIPLY";break;case T1:e="ENVMAP_BLENDING_MIX";break;case A1:e="ENVMAP_BLENDING_ADD";break}return e}function _S(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,u=mS(t),c=gS(t),p=vS(t),g=xS(t),_=_S(t),x=oS(t),v=lS(s),A=r.createProgram(),E,y,q=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Iu).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Iu).join(`
`),y.length>0&&(y+=`
`)):(E=[pv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Iu).join(`
`),y=[pv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oa?"#define TONE_MAPPING":"",t.toneMapping!==Oa?Gn.tonemapping_pars_fragment:"",t.toneMapping!==Oa?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gn.colorspace_pars_fragment,rS("linearToOutputTexel",t.outputColorSpace),aS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Iu).join(`
`)),a=nm(a),a=hv(a,t),a=fv(a,t),o=nm(o),o=hv(o,t),o=fv(o,t),a=dv(a),o=dv(o),t.isRawShaderMaterial!==!0&&(q=`#version 300 es
`,E=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let U=q+E+a,P=q+y+o,ee=lv(r,r.VERTEX_SHADER,U),W=lv(r,r.FRAGMENT_SHADER,P);r.attachShader(A,ee),r.attachShader(A,W),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function J(Q){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(A).trim(),me=r.getShaderInfoLog(ee).trim(),Me=r.getShaderInfoLog(W).trim(),ke=!0,ve=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(ke=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,ee,W);else{let et=uv(r,ee,"vertex"),he=uv(r,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+G+`
`+et+`
`+he)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(me===""||Me==="")&&(ve=!1);ve&&(Q.diagnostics={runnable:ke,programLog:G,vertexShader:{log:me,prefix:E},fragmentShader:{log:Me,prefix:y}})}r.deleteShader(ee),r.deleteShader(W),X=new uc(r,A),B=cS(r,A)}let X;this.getUniforms=function(){return X===void 0&&J(this),X};let B;this.getAttributes=function(){return B===void 0&&J(this),B};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(A,eS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=ee,this.fragmentShader=W,this}var MS=0,im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rm(e),t.set(e,n)),n}},rm=class{constructor(e){this.id=MS++,this.code=e,this.usedTimes=0}};function bS(i,e,t,n,r,s,a){let o=new $l,u=new im,c=new Set,p=[],g=r.logarithmicDepthBuffer,_=r.vertexTextures,x=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(B){return c.add(B),B===0?"uv":`uv${B}`}function E(B,L,Q,G,me){let Me=G.fog,ke=me.geometry,ve=B.isMeshStandardMaterial?G.environment:null,et=(B.isMeshStandardMaterial?t:e).get(B.envMap||ve),he=et&&et.mapping===Eu?et.image.height:null,Mt=v[B.type];B.precision!==null&&(x=r.getMaxPrecision(B.precision),x!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",x,"instead."));let ht=ke.morphAttributes.position||ke.morphAttributes.normal||ke.morphAttributes.color,Ct=ht!==void 0?ht.length:0,Wt=0;ke.morphAttributes.position!==void 0&&(Wt=1),ke.morphAttributes.normal!==void 0&&(Wt=2),ke.morphAttributes.color!==void 0&&(Wt=3);let Bn,Se,ot,kt;if(Mt){let Wn=ua[Mt];Bn=Wn.vertexShader,Se=Wn.fragmentShader}else Bn=B.vertexShader,Se=B.fragmentShader,u.update(B),ot=u.getVertexShaderID(B),kt=u.getFragmentShaderID(B);let vt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),_n=me.isInstancedMesh===!0,dn=me.isBatchedMesh===!0,$n=!!B.map,He=!!B.matcap,_e=!!et,k=!!B.aoMap,$t=!!B.lightMap,it=!!B.bumpMap,Ht=!!B.normalMap,xt=!!B.displacementMap,Vt=!!B.emissiveMap,St=!!B.metalnessMap,N=!!B.roughnessMap,R=B.anisotropy>0,fe=B.clearcoat>0,Be=B.dispersion>0,ze=B.iridescence>0,Oe=B.sheen>0,_t=B.transmission>0,ut=R&&!!B.anisotropyMap,wt=fe&&!!B.clearcoatMap,Ln=fe&&!!B.clearcoatNormalMap,lt=fe&&!!B.clearcoatRoughnessMap,Gt=ze&&!!B.iridescenceMap,qt=ze&&!!B.iridescenceThicknessMap,Bt=Oe&&!!B.sheenColorMap,ft=Oe&&!!B.sheenRoughnessMap,Cn=!!B.specularMap,Nt=!!B.specularColorMap,ai=!!B.specularIntensityMap,oe=_t&&!!B.transmissionMap,dt=_t&&!!B.thicknessMap,Ie=!!B.gradientMap,We=!!B.alphaMap,pt=B.alphaTest>0,bt=!!B.alphaHash,Et=!!B.extensions,ii=Oa;B.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ii=i.toneMapping);let vi={shaderID:Mt,shaderType:B.type,shaderName:B.name,vertexShader:Bn,fragmentShader:Se,defines:B.defines,customVertexShaderID:ot,customFragmentShaderID:kt,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:x,batching:dn,batchingColor:dn&&me._colorsTexture!==null,instancing:_n,instancingColor:_n&&me.instanceColor!==null,instancingMorph:_n&&me.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Yo,alphaToCoverage:!!B.alphaToCoverage,map:$n,matcap:He,envMap:_e,envMapMode:_e&&et.mapping,envMapCubeUVHeight:he,aoMap:k,lightMap:$t,bumpMap:it,normalMap:Ht,displacementMap:_&&xt,emissiveMap:Vt,normalMapObjectSpace:Ht&&B.normalMapType===L1,normalMapTangentSpace:Ht&&B.normalMapType===z0,metalnessMap:St,roughnessMap:N,anisotropy:R,anisotropyMap:ut,clearcoat:fe,clearcoatMap:wt,clearcoatNormalMap:Ln,clearcoatRoughnessMap:lt,dispersion:Be,iridescence:ze,iridescenceMap:Gt,iridescenceThicknessMap:qt,sheen:Oe,sheenColorMap:Bt,sheenRoughnessMap:ft,specularMap:Cn,specularColorMap:Nt,specularIntensityMap:ai,transmission:_t,transmissionMap:oe,thicknessMap:dt,gradientMap:Ie,opaque:B.transparent===!1&&B.blending===qo&&B.alphaToCoverage===!1,alphaMap:We,alphaTest:pt,alphaHash:bt,combine:B.combine,mapUv:$n&&A(B.map.channel),aoMapUv:k&&A(B.aoMap.channel),lightMapUv:$t&&A(B.lightMap.channel),bumpMapUv:it&&A(B.bumpMap.channel),normalMapUv:Ht&&A(B.normalMap.channel),displacementMapUv:xt&&A(B.displacementMap.channel),emissiveMapUv:Vt&&A(B.emissiveMap.channel),metalnessMapUv:St&&A(B.metalnessMap.channel),roughnessMapUv:N&&A(B.roughnessMap.channel),anisotropyMapUv:ut&&A(B.anisotropyMap.channel),clearcoatMapUv:wt&&A(B.clearcoatMap.channel),clearcoatNormalMapUv:Ln&&A(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&A(B.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&A(B.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&A(B.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&A(B.sheenColorMap.channel),sheenRoughnessMapUv:ft&&A(B.sheenRoughnessMap.channel),specularMapUv:Cn&&A(B.specularMap.channel),specularColorMapUv:Nt&&A(B.specularColorMap.channel),specularIntensityMapUv:ai&&A(B.specularIntensityMap.channel),transmissionMapUv:oe&&A(B.transmissionMap.channel),thicknessMapUv:dt&&A(B.thicknessMap.channel),alphaMapUv:We&&A(B.alphaMap.channel),vertexTangents:!!ke.attributes.tangent&&(Ht||R),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!ke.attributes.color&&ke.attributes.color.itemSize===4,pointsUvs:me.isPoints===!0&&!!ke.attributes.uv&&($n||We),fog:!!Me,useFog:B.fog===!0,fogExp2:!!Me&&Me.isFogExp2,flatShading:B.flatShading===!0,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Lt,skinning:me.isSkinnedMesh===!0,morphTargets:ke.morphAttributes.position!==void 0,morphNormals:ke.morphAttributes.normal!==void 0,morphColors:ke.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Wt,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ii,decodeVideoTexture:$n&&B.map.isVideoTexture===!0&&ti.getTransfer(B.map.colorSpace)===pi,decodeVideoTextureEmissive:Vt&&B.emissiveMap.isVideoTexture===!0&&ti.getTransfer(B.emissiveMap.colorSpace)===pi,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===zi,flipSided:B.side===nr,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:Et&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&B.extensions.multiDraw===!0||dn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return vi.vertexUv1s=c.has(1),vi.vertexUv2s=c.has(2),vi.vertexUv3s=c.has(3),c.clear(),vi}function y(B){let L=[];if(B.shaderID?L.push(B.shaderID):(L.push(B.customVertexShaderID),L.push(B.customFragmentShaderID)),B.defines!==void 0)for(let Q in B.defines)L.push(Q),L.push(B.defines[Q]);return B.isRawShaderMaterial===!1&&(q(L,B),U(L,B),L.push(i.outputColorSpace)),L.push(B.customProgramCacheKey),L.join()}function q(B,L){B.push(L.precision),B.push(L.outputColorSpace),B.push(L.envMapMode),B.push(L.envMapCubeUVHeight),B.push(L.mapUv),B.push(L.alphaMapUv),B.push(L.lightMapUv),B.push(L.aoMapUv),B.push(L.bumpMapUv),B.push(L.normalMapUv),B.push(L.displacementMapUv),B.push(L.emissiveMapUv),B.push(L.metalnessMapUv),B.push(L.roughnessMapUv),B.push(L.anisotropyMapUv),B.push(L.clearcoatMapUv),B.push(L.clearcoatNormalMapUv),B.push(L.clearcoatRoughnessMapUv),B.push(L.iridescenceMapUv),B.push(L.iridescenceThicknessMapUv),B.push(L.sheenColorMapUv),B.push(L.sheenRoughnessMapUv),B.push(L.specularMapUv),B.push(L.specularColorMapUv),B.push(L.specularIntensityMapUv),B.push(L.transmissionMapUv),B.push(L.thicknessMapUv),B.push(L.combine),B.push(L.fogExp2),B.push(L.sizeAttenuation),B.push(L.morphTargetsCount),B.push(L.morphAttributeCount),B.push(L.numDirLights),B.push(L.numPointLights),B.push(L.numSpotLights),B.push(L.numSpotLightMaps),B.push(L.numHemiLights),B.push(L.numRectAreaLights),B.push(L.numDirLightShadows),B.push(L.numPointLightShadows),B.push(L.numSpotLightShadows),B.push(L.numSpotLightShadowsWithMaps),B.push(L.numLightProbes),B.push(L.shadowMapType),B.push(L.toneMapping),B.push(L.numClippingPlanes),B.push(L.numClipIntersection),B.push(L.depthPacking)}function U(B,L){o.disableAll(),L.supportsVertexTextures&&o.enable(0),L.instancing&&o.enable(1),L.instancingColor&&o.enable(2),L.instancingMorph&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),L.dispersion&&o.enable(20),L.batchingColor&&o.enable(21),B.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reverseDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),B.push(o.mask)}function P(B){let L=v[B.type],Q;if(L){let G=ua[L];Q=Va.clone(G.uniforms)}else Q=B.uniforms;return Q}function ee(B,L){let Q;for(let G=0,me=p.length;G<me;G++){let Me=p[G];if(Me.cacheKey===L){Q=Me,++Q.usedTimes;break}}return Q===void 0&&(Q=new yS(i,L,B,s),p.push(Q)),Q}function W(B){if(--B.usedTimes===0){let L=p.indexOf(B);p[L]=p[p.length-1],p.pop(),B.destroy()}}function J(B){u.remove(B)}function X(){u.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:P,acquireProgram:ee,releaseProgram:W,releaseShaderCache:J,programs:p,dispose:X}}function SS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ES(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(g,_,x,v,A,E){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:v,renderOrder:g.renderOrder,z:A,group:E},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=v,y.renderOrder=g.renderOrder,y.z=A,y.group=E),e++,y}function o(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.push(y):x.transparent===!0?r.push(y):t.push(y)}function u(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function c(g,_){t.length>1&&t.sort(g||ES),n.length>1&&n.sort(_||mv),r.length>1&&r.sort(_||mv)}function p(){for(let g=e,_=i.length;g<_;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:u,finish:p,sort:c}}function wS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new gv,i.set(n,[a])):r>=s.length?(a=new gv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function TS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new cn};break;case"SpotLight":t={position:new Z,direction:new Z,color:new cn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new cn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new cn,groundColor:new cn};break;case"RectAreaLight":t={color:new cn,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RS=0;function CS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PS(i){let e=new TS,t=AS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let r=new Z,s=new gi,a=new gi;function o(c){let p=0,g=0,_=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let x=0,v=0,A=0,E=0,y=0,q=0,U=0,P=0,ee=0,W=0,J=0;c.sort(CS);for(let B=0,L=c.length;B<L;B++){let Q=c[B],G=Q.color,me=Q.intensity,Me=Q.distance,ke=Q.shadow&&Q.shadow.map?Q.shadow.map.texture:null;if(Q.isAmbientLight)p+=G.r*me,g+=G.g*me,_+=G.b*me;else if(Q.isLightProbe){for(let ve=0;ve<9;ve++)n.probe[ve].addScaledVector(Q.sh.coefficients[ve],me);J++}else if(Q.isDirectionalLight){let ve=e.get(Q);if(ve.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let et=Q.shadow,he=t.get(Q);he.shadowIntensity=et.intensity,he.shadowBias=et.bias,he.shadowNormalBias=et.normalBias,he.shadowRadius=et.radius,he.shadowMapSize=et.mapSize,n.directionalShadow[x]=he,n.directionalShadowMap[x]=ke,n.directionalShadowMatrix[x]=Q.shadow.matrix,q++}n.directional[x]=ve,x++}else if(Q.isSpotLight){let ve=e.get(Q);ve.position.setFromMatrixPosition(Q.matrixWorld),ve.color.copy(G).multiplyScalar(me),ve.distance=Me,ve.coneCos=Math.cos(Q.angle),ve.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),ve.decay=Q.decay,n.spot[A]=ve;let et=Q.shadow;if(Q.map&&(n.spotLightMap[ee]=Q.map,ee++,et.updateMatrices(Q),Q.castShadow&&W++),n.spotLightMatrix[A]=et.matrix,Q.castShadow){let he=t.get(Q);he.shadowIntensity=et.intensity,he.shadowBias=et.bias,he.shadowNormalBias=et.normalBias,he.shadowRadius=et.radius,he.shadowMapSize=et.mapSize,n.spotShadow[A]=he,n.spotShadowMap[A]=ke,P++}A++}else if(Q.isRectAreaLight){let ve=e.get(Q);ve.color.copy(G).multiplyScalar(me),ve.halfWidth.set(Q.width*.5,0,0),ve.halfHeight.set(0,Q.height*.5,0),n.rectArea[E]=ve,E++}else if(Q.isPointLight){let ve=e.get(Q);if(ve.color.copy(Q.color).multiplyScalar(Q.intensity),ve.distance=Q.distance,ve.decay=Q.decay,Q.castShadow){let et=Q.shadow,he=t.get(Q);he.shadowIntensity=et.intensity,he.shadowBias=et.bias,he.shadowNormalBias=et.normalBias,he.shadowRadius=et.radius,he.shadowMapSize=et.mapSize,he.shadowCameraNear=et.camera.near,he.shadowCameraFar=et.camera.far,n.pointShadow[v]=he,n.pointShadowMap[v]=ke,n.pointShadowMatrix[v]=Q.shadow.matrix,U++}n.point[v]=ve,v++}else if(Q.isHemisphereLight){let ve=e.get(Q);ve.skyColor.copy(Q.color).multiplyScalar(me),ve.groundColor.copy(Q.groundColor).multiplyScalar(me),n.hemi[y]=ve,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;let X=n.hash;(X.directionalLength!==x||X.pointLength!==v||X.spotLength!==A||X.rectAreaLength!==E||X.hemiLength!==y||X.numDirectionalShadows!==q||X.numPointShadows!==U||X.numSpotShadows!==P||X.numSpotMaps!==ee||X.numLightProbes!==J)&&(n.directional.length=x,n.spot.length=A,n.rectArea.length=E,n.point.length=v,n.hemi.length=y,n.directionalShadow.length=q,n.directionalShadowMap.length=q,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=q,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=P+ee-W,n.spotLightMap.length=ee,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=J,X.directionalLength=x,X.pointLength=v,X.spotLength=A,X.rectAreaLength=E,X.hemiLength=y,X.numDirectionalShadows=q,X.numPointShadows=U,X.numSpotShadows=P,X.numSpotMaps=ee,X.numLightProbes=J,n.version=RS++)}function u(c,p){let g=0,_=0,x=0,v=0,A=0,E=p.matrixWorldInverse;for(let y=0,q=c.length;y<q;y++){let U=c[y];if(U.isDirectionalLight){let P=n.directional[g];P.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(E),g++}else if(U.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),P.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(E),x++}else if(U.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),a.identity(),s.copy(U.matrixWorld),s.premultiply(E),a.extractRotation(s),P.halfWidth.set(U.width*.5,0,0),P.halfHeight.set(0,U.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(U.isPointLight){let P=n.point[_];P.position.setFromMatrixPosition(U.matrixWorld),P.position.applyMatrix4(E),_++}else if(U.isHemisphereLight){let P=n.hemi[A];P.direction.setFromMatrixPosition(U.matrixWorld),P.direction.transformDirection(E),A++}}}return{setup:o,setupView:u,state:n}}function vv(i){let e=new PS(i),t=[],n=[];function r(p){c.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function IS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new vv(i),e.set(r,[o])):s>=a.length?(o=new vv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var LS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DS=`uniform sampler2D shadow_pass;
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
}`;function US(i,e,t){let n=new Ql,r=new at,s=new at,a=new Qn,o=new cf({depthPacking:I1}),u=new uf,c={},p=t.maxTextureSize,g={[Ws]:nr,[nr]:Ws,[zi]:zi},_=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:LS,fragmentShader:DS}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let v=new si;v.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new On(v,_),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let y=this.type;this.render=function(W,J,X){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||W.length===0)return;let B=i.getRenderTarget(),L=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Xs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let me=y!==la&&this.type===la,Me=y===la&&this.type!==la;for(let ke=0,ve=W.length;ke<ve;ke++){let et=W[ke],he=et.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let Mt=he.getFrameExtents();if(r.multiply(Mt),s.copy(he.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/Mt.x),r.x=s.x*Mt.x,he.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/Mt.y),r.y=s.y*Mt.y,he.mapSize.y=s.y)),he.map===null||me===!0||Me===!0){let Ct=this.type!==la?{minFilter:Br,magFilter:Br}:{};he.map!==null&&he.map.dispose(),he.map=new tr(r.x,r.y,Ct),he.map.texture.name=et.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let ht=he.getViewportCount();for(let Ct=0;Ct<ht;Ct++){let Wt=he.getViewport(Ct);a.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),G.viewport(a),he.updateMatrices(et,Ct),n=he.getFrustum(),P(J,X,he.camera,et,this.type)}he.isPointLightShadow!==!0&&this.type===la&&q(he,X),he.needsUpdate=!1}y=this.type,E.needsUpdate=!1,i.setRenderTarget(B,L,Q)};function q(W,J){let X=e.update(A);_.defines.VSM_SAMPLES!==W.blurSamples&&(_.defines.VSM_SAMPLES=W.blurSamples,x.defines.VSM_SAMPLES=W.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new tr(r.x,r.y)),_.uniforms.shadow_pass.value=W.map.texture,_.uniforms.resolution.value=W.mapSize,_.uniforms.radius.value=W.radius,i.setRenderTarget(W.mapPass),i.clear(),i.renderBufferDirect(J,null,X,_,A,null),x.uniforms.shadow_pass.value=W.mapPass.texture,x.uniforms.resolution.value=W.mapSize,x.uniforms.radius.value=W.radius,i.setRenderTarget(W.map),i.clear(),i.renderBufferDirect(J,null,X,x,A,null)}function U(W,J,X,B){let L=null,Q=X.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(Q!==void 0)L=Q;else if(L=X.isPointLight===!0?u:o,i.localClippingEnabled&&J.clipShadows===!0&&Array.isArray(J.clippingPlanes)&&J.clippingPlanes.length!==0||J.displacementMap&&J.displacementScale!==0||J.alphaMap&&J.alphaTest>0||J.map&&J.alphaTest>0){let G=L.uuid,me=J.uuid,Me=c[G];Me===void 0&&(Me={},c[G]=Me);let ke=Me[me];ke===void 0&&(ke=L.clone(),Me[me]=ke,J.addEventListener("dispose",ee)),L=ke}if(L.visible=J.visible,L.wireframe=J.wireframe,B===la?L.side=J.shadowSide!==null?J.shadowSide:J.side:L.side=J.shadowSide!==null?J.shadowSide:g[J.side],L.alphaMap=J.alphaMap,L.alphaTest=J.alphaTest,L.map=J.map,L.clipShadows=J.clipShadows,L.clippingPlanes=J.clippingPlanes,L.clipIntersection=J.clipIntersection,L.displacementMap=J.displacementMap,L.displacementScale=J.displacementScale,L.displacementBias=J.displacementBias,L.wireframeLinewidth=J.wireframeLinewidth,L.linewidth=J.linewidth,X.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let G=i.properties.get(L);G.light=X}return L}function P(W,J,X,B,L){if(W.visible===!1)return;if(W.layers.test(J.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&L===la)&&(!W.frustumCulled||n.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,W.matrixWorld);let me=e.update(W),Me=W.material;if(Array.isArray(Me)){let ke=me.groups;for(let ve=0,et=ke.length;ve<et;ve++){let he=ke[ve],Mt=Me[he.materialIndex];if(Mt&&Mt.visible){let ht=U(W,Mt,B,L);W.onBeforeShadow(i,W,J,X,me,ht,he),i.renderBufferDirect(X,null,me,ht,W,he),W.onAfterShadow(i,W,J,X,me,ht,he)}}}else if(Me.visible){let ke=U(W,Me,B,L);W.onBeforeShadow(i,W,J,X,me,ke,null),i.renderBufferDirect(X,null,me,ke,W,null),W.onAfterShadow(i,W,J,X,me,ke,null)}}let G=W.children;for(let me=0,Me=G.length;me<Me;me++)P(G[me],J,X,B,L)}function ee(W){W.target.removeEventListener("dispose",ee);for(let X in c){let B=c[X],L=W.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}var FS={[wf]:Tf,[Af]:Pf,[Rf]:If,[Xo]:Cf,[Tf]:wf,[Pf]:Af,[If]:Rf,[Cf]:Xo};function NS(i,e){function t(){let oe=!1,dt=new Qn,Ie=null,We=new Qn(0,0,0,0);return{setMask:function(pt){Ie!==pt&&!oe&&(i.colorMask(pt,pt,pt,pt),Ie=pt)},setLocked:function(pt){oe=pt},setClear:function(pt,bt,Et,ii,vi){vi===!0&&(pt*=ii,bt*=ii,Et*=ii),dt.set(pt,bt,Et,ii),We.equals(dt)===!1&&(i.clearColor(pt,bt,Et,ii),We.copy(dt))},reset:function(){oe=!1,Ie=null,We.set(-1,0,0,0)}}}function n(){let oe=!1,dt=!1,Ie=null,We=null,pt=null;return{setReversed:function(bt){if(dt!==bt){let Et=e.get("EXT_clip_control");dt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let ii=pt;pt=null,this.setClear(ii)}dt=bt},getReversed:function(){return dt},setTest:function(bt){bt?vt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(bt){Ie!==bt&&!oe&&(i.depthMask(bt),Ie=bt)},setFunc:function(bt){if(dt&&(bt=FS[bt]),We!==bt){switch(bt){case wf:i.depthFunc(i.NEVER);break;case Tf:i.depthFunc(i.ALWAYS);break;case Af:i.depthFunc(i.LESS);break;case Xo:i.depthFunc(i.LEQUAL);break;case Rf:i.depthFunc(i.EQUAL);break;case Cf:i.depthFunc(i.GEQUAL);break;case Pf:i.depthFunc(i.GREATER);break;case If:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=bt}},setLocked:function(bt){oe=bt},setClear:function(bt){pt!==bt&&(dt&&(bt=1-bt),i.clearDepth(bt),pt=bt)},reset:function(){oe=!1,Ie=null,We=null,pt=null,dt=!1}}}function r(){let oe=!1,dt=null,Ie=null,We=null,pt=null,bt=null,Et=null,ii=null,vi=null;return{setTest:function(Wn){oe||(Wn?vt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Wn){dt!==Wn&&!oe&&(i.stencilMask(Wn),dt=Wn)},setFunc:function(Wn,Di,$i){(Ie!==Wn||We!==Di||pt!==$i)&&(i.stencilFunc(Wn,Di,$i),Ie=Wn,We=Di,pt=$i)},setOp:function(Wn,Di,$i){(bt!==Wn||Et!==Di||ii!==$i)&&(i.stencilOp(Wn,Di,$i),bt=Wn,Et=Di,ii=$i)},setLocked:function(Wn){oe=Wn},setClear:function(Wn){vi!==Wn&&(i.clearStencil(Wn),vi=Wn)},reset:function(){oe=!1,dt=null,Ie=null,We=null,pt=null,bt=null,Et=null,ii=null,vi=null}}}let s=new t,a=new n,o=new r,u=new WeakMap,c=new WeakMap,p={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,q=null,U=null,P=null,ee=null,W=null,J=new cn(0,0,0),X=0,B=!1,L=null,Q=null,G=null,me=null,Me=null,ke=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ve=!1,et=0,he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(he)[1]),ve=et>=1):he.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),ve=et>=2);let Mt=null,ht={},Ct=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Bn=new Qn().fromArray(Ct),Se=new Qn().fromArray(Wt);function ot(oe,dt,Ie,We){let pt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(oe,bt),i.texParameteri(oe,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(oe,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Ie;Et++)oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(dt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return bt}let kt={};kt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Xo),it(!1),Ht(b0),vt(i.CULL_FACE),k(Xs);function vt(oe){p[oe]!==!0&&(i.enable(oe),p[oe]=!0)}function Lt(oe){p[oe]!==!1&&(i.disable(oe),p[oe]=!1)}function _n(oe,dt){return g[oe]!==dt?(i.bindFramebuffer(oe,dt),g[oe]=dt,oe===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=dt),oe===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function dn(oe,dt){let Ie=x,We=!1;if(oe){Ie=_.get(dt),Ie===void 0&&(Ie=[],_.set(dt,Ie));let pt=oe.textures;if(Ie.length!==pt.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Et=pt.length;bt<Et;bt++)Ie[bt]=i.COLOR_ATTACHMENT0+bt;Ie.length=pt.length,We=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,We=!0);We&&i.drawBuffers(Ie)}function $n(oe){return v!==oe?(i.useProgram(oe),v=oe,!0):!1}let He={[po]:i.FUNC_ADD,[u1]:i.FUNC_SUBTRACT,[h1]:i.FUNC_REVERSE_SUBTRACT};He[f1]=i.MIN,He[d1]=i.MAX;let _e={[p1]:i.ZERO,[Ef]:i.ONE,[m1]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[M1]:i.SRC_ALPHA_SATURATE,[_1]:i.DST_COLOR,[v1]:i.DST_ALPHA,[g1]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[y1]:i.ONE_MINUS_DST_COLOR,[x1]:i.ONE_MINUS_DST_ALPHA,[b1]:i.CONSTANT_COLOR,[S1]:i.ONE_MINUS_CONSTANT_COLOR,[E1]:i.CONSTANT_ALPHA,[w1]:i.ONE_MINUS_CONSTANT_ALPHA};function k(oe,dt,Ie,We,pt,bt,Et,ii,vi,Wn){if(oe===Xs){A===!0&&(Lt(i.BLEND),A=!1);return}if(A===!1&&(vt(i.BLEND),A=!0),oe!==Sf){if(oe!==E||Wn!==B){if((y!==po||P!==po)&&(i.blendEquation(i.FUNC_ADD),y=po,P=po),Wn)switch(oe){case qo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case w0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",oe);break}else switch(oe){case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case E0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case w0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",oe);break}q=null,U=null,ee=null,W=null,J.set(0,0,0),X=0,E=oe,B=Wn}return}pt=pt||dt,bt=bt||Ie,Et=Et||We,(dt!==y||pt!==P)&&(i.blendEquationSeparate(He[dt],He[pt]),y=dt,P=pt),(Ie!==q||We!==U||bt!==ee||Et!==W)&&(i.blendFuncSeparate(_e[Ie],_e[We],_e[bt],_e[Et]),q=Ie,U=We,ee=bt,W=Et),(ii.equals(J)===!1||vi!==X)&&(i.blendColor(ii.r,ii.g,ii.b,vi),J.copy(ii),X=vi),E=oe,B=!1}function $t(oe,dt){oe.side===zi?Lt(i.CULL_FACE):vt(i.CULL_FACE);let Ie=oe.side===nr;dt&&(Ie=!Ie),it(Ie),oe.blending===qo&&oe.transparent===!1?k(Xs):k(oe.blending,oe.blendEquation,oe.blendSrc,oe.blendDst,oe.blendEquationAlpha,oe.blendSrcAlpha,oe.blendDstAlpha,oe.blendColor,oe.blendAlpha,oe.premultipliedAlpha),a.setFunc(oe.depthFunc),a.setTest(oe.depthTest),a.setMask(oe.depthWrite),s.setMask(oe.colorWrite);let We=oe.stencilWrite;o.setTest(We),We&&(o.setMask(oe.stencilWriteMask),o.setFunc(oe.stencilFunc,oe.stencilRef,oe.stencilFuncMask),o.setOp(oe.stencilFail,oe.stencilZFail,oe.stencilZPass)),Vt(oe.polygonOffset,oe.polygonOffsetFactor,oe.polygonOffsetUnits),oe.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(oe){L!==oe&&(oe?i.frontFace(i.CW):i.frontFace(i.CCW),L=oe)}function Ht(oe){oe!==l1?(vt(i.CULL_FACE),oe!==Q&&(oe===b0?i.cullFace(i.BACK):oe===c1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),Q=oe}function xt(oe){oe!==G&&(ve&&i.lineWidth(oe),G=oe)}function Vt(oe,dt,Ie){oe?(vt(i.POLYGON_OFFSET_FILL),(me!==dt||Me!==Ie)&&(i.polygonOffset(dt,Ie),me=dt,Me=Ie)):Lt(i.POLYGON_OFFSET_FILL)}function St(oe){oe?vt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function N(oe){oe===void 0&&(oe=i.TEXTURE0+ke-1),Mt!==oe&&(i.activeTexture(oe),Mt=oe)}function R(oe,dt,Ie){Ie===void 0&&(Mt===null?Ie=i.TEXTURE0+ke-1:Ie=Mt);let We=ht[Ie];We===void 0&&(We={type:void 0,texture:void 0},ht[Ie]=We),(We.type!==oe||We.texture!==dt)&&(Mt!==Ie&&(i.activeTexture(Ie),Mt=Ie),i.bindTexture(oe,dt||kt[oe]),We.type=oe,We.texture=dt)}function fe(){let oe=ht[Mt];oe!==void 0&&oe.type!==void 0&&(i.bindTexture(oe.type,null),oe.type=void 0,oe.texture=void 0)}function Be(){try{i.compressedTexImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function ze(){try{i.compressedTexImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Oe(){try{i.texSubImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Ln(){try{i.texStorage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(oe){console.error("THREE.WebGLState:",oe)}}function Bt(oe){Bn.equals(oe)===!1&&(i.scissor(oe.x,oe.y,oe.z,oe.w),Bn.copy(oe))}function ft(oe){Se.equals(oe)===!1&&(i.viewport(oe.x,oe.y,oe.z,oe.w),Se.copy(oe))}function Cn(oe,dt){let Ie=c.get(dt);Ie===void 0&&(Ie=new WeakMap,c.set(dt,Ie));let We=Ie.get(oe);We===void 0&&(We=i.getUniformBlockIndex(dt,oe.name),Ie.set(oe,We))}function Nt(oe,dt){let We=c.get(dt).get(oe);u.get(dt)!==We&&(i.uniformBlockBinding(dt,We,oe.__bindingPointIndex),u.set(dt,We))}function ai(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Mt=null,ht={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,q=null,U=null,P=null,ee=null,W=null,J=new cn(0,0,0),X=0,B=!1,L=null,Q=null,G=null,me=null,Me=null,Bn.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Lt,bindFramebuffer:_n,drawBuffers:dn,useProgram:$n,setBlending:k,setMaterial:$t,setFlipSided:it,setCullFace:Ht,setLineWidth:xt,setPolygonOffset:Vt,setScissorTest:St,activeTexture:N,bindTexture:R,unbindTexture:fe,compressedTexImage2D:Be,compressedTexImage3D:ze,texImage2D:Gt,texImage3D:qt,updateUBOMapping:Cn,uniformBlockBinding:Nt,texStorage2D:Ln,texStorage3D:lt,texSubImage2D:Oe,texSubImage3D:_t,compressedTexSubImage2D:ut,compressedTexSubImage3D:wt,scissor:Bt,viewport:ft,reset:ai}}function BS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,p=new WeakMap,g,_=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,R){return x?new OffscreenCanvas(N,R):Kl("canvas")}function A(N,R,fe){let Be=1,ze=St(N);if((ze.width>fe||ze.height>fe)&&(Be=fe/Math.max(ze.width,ze.height)),Be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Oe=Math.floor(Be*ze.width),_t=Math.floor(Be*ze.height);g===void 0&&(g=v(Oe,_t));let ut=R?v(Oe,_t):g;return ut.width=Oe,ut.height=_t,ut.getContext("2d").drawImage(N,0,0,Oe,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ze.width+"x"+ze.height+") to ("+Oe+"x"+_t+")."),ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ze.width+"x"+ze.height+")."),N;return N}function E(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function q(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(N,R,fe,Be,ze=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe=R;if(R===i.RED&&(fe===i.FLOAT&&(Oe=i.R32F),fe===i.HALF_FLOAT&&(Oe=i.R16F),fe===i.UNSIGNED_BYTE&&(Oe=i.R8)),R===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Oe=i.R8UI),fe===i.UNSIGNED_SHORT&&(Oe=i.R16UI),fe===i.UNSIGNED_INT&&(Oe=i.R32UI),fe===i.BYTE&&(Oe=i.R8I),fe===i.SHORT&&(Oe=i.R16I),fe===i.INT&&(Oe=i.R32I)),R===i.RG&&(fe===i.FLOAT&&(Oe=i.RG32F),fe===i.HALF_FLOAT&&(Oe=i.RG16F),fe===i.UNSIGNED_BYTE&&(Oe=i.RG8)),R===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Oe=i.RG8UI),fe===i.UNSIGNED_SHORT&&(Oe=i.RG16UI),fe===i.UNSIGNED_INT&&(Oe=i.RG32UI),fe===i.BYTE&&(Oe=i.RG8I),fe===i.SHORT&&(Oe=i.RG16I),fe===i.INT&&(Oe=i.RG32I)),R===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Oe=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(Oe=i.RGB16UI),fe===i.UNSIGNED_INT&&(Oe=i.RGB32UI),fe===i.BYTE&&(Oe=i.RGB8I),fe===i.SHORT&&(Oe=i.RGB16I),fe===i.INT&&(Oe=i.RGB32I)),R===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Oe=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(Oe=i.RGBA16UI),fe===i.UNSIGNED_INT&&(Oe=i.RGBA32UI),fe===i.BYTE&&(Oe=i.RGBA8I),fe===i.SHORT&&(Oe=i.RGBA16I),fe===i.INT&&(Oe=i.RGBA32I)),R===i.RGB&&fe===i.UNSIGNED_INT_5_9_9_9_REV&&(Oe=i.RGB9_E5),R===i.RGBA){let _t=ze?Jc:ti.getTransfer(Be);fe===i.FLOAT&&(Oe=i.RGBA32F),fe===i.HALF_FLOAT&&(Oe=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(Oe=_t===pi?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(Oe=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(Oe=i.RGB5_A1)}return(Oe===i.R16F||Oe===i.R32F||Oe===i.RG16F||Oe===i.RG32F||Oe===i.RGBA16F||Oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Oe}function P(N,R){let fe;return N?R===null||R===Eo||R===al?fe=i.DEPTH24_STENCIL8:R===Is?fe=i.DEPTH32F_STENCIL8:R===ac&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Eo||R===al?fe=i.DEPTH_COMPONENT24:R===Is?fe=i.DEPTH_COMPONENT32F:R===ac&&(fe=i.DEPTH_COMPONENT16),fe}function ee(N,R){return E(N)===!0||N.isFramebufferTexture&&N.minFilter!==Br&&N.minFilter!==Ms?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function W(N){let R=N.target;R.removeEventListener("dispose",W),X(R),R.isVideoTexture&&p.delete(R)}function J(N){let R=N.target;R.removeEventListener("dispose",J),L(R)}function X(N){let R=n.get(N);if(R.__webglInit===void 0)return;let fe=N.source,Be=_.get(fe);if(Be){let ze=Be[R.__cacheKey];ze.usedTimes--,ze.usedTimes===0&&B(N),Object.keys(Be).length===0&&_.delete(fe)}n.remove(N)}function B(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let fe=N.source,Be=_.get(fe);delete Be[R.__cacheKey],a.memory.textures--}function L(N){let R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Be=0;Be<6;Be++){if(Array.isArray(R.__webglFramebuffer[Be]))for(let ze=0;ze<R.__webglFramebuffer[Be].length;ze++)i.deleteFramebuffer(R.__webglFramebuffer[Be][ze]);else i.deleteFramebuffer(R.__webglFramebuffer[Be]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Be])}else{if(Array.isArray(R.__webglFramebuffer))for(let Be=0;Be<R.__webglFramebuffer.length;Be++)i.deleteFramebuffer(R.__webglFramebuffer[Be]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Be=0;Be<R.__webglColorRenderbuffer.length;Be++)R.__webglColorRenderbuffer[Be]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Be]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let fe=N.textures;for(let Be=0,ze=fe.length;Be<ze;Be++){let Oe=n.get(fe[Be]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(fe[Be])}n.remove(N)}let Q=0;function G(){Q=0}function me(){let N=Q;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),Q+=1,N}function Me(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ke(N,R){let fe=n.get(N);if(N.isVideoTexture&&xt(N),N.isRenderTargetTexture===!1&&N.version>0&&fe.__version!==N.version){let Be=N.image;if(Be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Se(fe,N,R);return}}t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+R)}function ve(N,R){let fe=n.get(N);if(N.version>0&&fe.__version!==N.version){Se(fe,N,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+R)}function et(N,R){let fe=n.get(N);if(N.version>0&&fe.__version!==N.version){Se(fe,N,R);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+R)}function he(N,R){let fe=n.get(N);if(N.version>0&&fe.__version!==N.version){ot(fe,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+R)}let Mt={[Zl]:i.REPEAT,[ra]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},ht={[Br]:i.NEAREST,[C1]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[Ms]:i.LINEAR,[kf]:i.LINEAR_MIPMAP_NEAREST,[So]:i.LINEAR_MIPMAP_LINEAR},Ct={[D1]:i.NEVER,[k1]:i.ALWAYS,[U1]:i.LESS,[k0]:i.LEQUAL,[F1]:i.EQUAL,[z1]:i.GEQUAL,[N1]:i.GREATER,[B1]:i.NOTEQUAL};function Wt(N,R){if(R.type===Is&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ms||R.magFilter===kf||R.magFilter===wu||R.magFilter===So||R.minFilter===Ms||R.minFilter===kf||R.minFilter===wu||R.minFilter===So)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Mt[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Mt[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Mt[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ht[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ht[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Br||R.minFilter!==wu&&R.minFilter!==So||R.type===Is&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Bn(N,R){let fe=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",W));let Be=R.source,ze=_.get(Be);ze===void 0&&(ze={},_.set(Be,ze));let Oe=Me(R);if(Oe!==N.__cacheKey){ze[Oe]===void 0&&(ze[Oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),ze[Oe].usedTimes++;let _t=ze[N.__cacheKey];_t!==void 0&&(ze[N.__cacheKey].usedTimes--,_t.usedTimes===0&&B(R)),N.__cacheKey=Oe,N.__webglTexture=ze[Oe].texture}return fe}function Se(N,R,fe){let Be=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Be=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Be=i.TEXTURE_3D);let ze=Bn(N,R),Oe=R.source;t.bindTexture(Be,N.__webglTexture,i.TEXTURE0+fe);let _t=n.get(Oe);if(Oe.version!==_t.__version||ze===!0){t.activeTexture(i.TEXTURE0+fe);let ut=ti.getPrimaries(ti.workingColorSpace),wt=R.colorSpace===Ha?null:ti.getPrimaries(R.colorSpace),Ln=R.colorSpace===Ha||ut===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ln);let lt=A(R.image,!1,r.maxTextureSize);lt=Vt(R,lt);let Gt=s.convert(R.format,R.colorSpace),qt=s.convert(R.type),Bt=U(R.internalFormat,Gt,qt,R.colorSpace,R.isVideoTexture);Wt(Be,R);let ft,Cn=R.mipmaps,Nt=R.isVideoTexture!==!0,ai=_t.__version===void 0||ze===!0,oe=Oe.dataReady,dt=ee(R,lt);if(R.isDepthTexture)Bt=P(R.format===Zo,R.type),ai&&(Nt?t.texStorage2D(i.TEXTURE_2D,1,Bt,lt.width,lt.height):t.texImage2D(i.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Gt,qt,null));else if(R.isDataTexture)if(Cn.length>0){Nt&&ai&&t.texStorage2D(i.TEXTURE_2D,dt,Bt,Cn[0].width,Cn[0].height);for(let Ie=0,We=Cn.length;Ie<We;Ie++)ft=Cn[Ie],Nt?oe&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ft.width,ft.height,Gt,qt,ft.data):t.texImage2D(i.TEXTURE_2D,Ie,Bt,ft.width,ft.height,0,Gt,qt,ft.data);R.generateMipmaps=!1}else Nt?(ai&&t.texStorage2D(i.TEXTURE_2D,dt,Bt,lt.width,lt.height),oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Gt,qt,lt.data)):t.texImage2D(i.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Gt,qt,lt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Nt&&ai&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Cn[0].width,Cn[0].height,lt.depth);for(let Ie=0,We=Cn.length;Ie<We;Ie++)if(ft=Cn[Ie],R.format!==hs)if(Gt!==null)if(Nt){if(oe)if(R.layerUpdates.size>0){let pt=X0(ft.width,ft.height,R.format,R.type);for(let bt of R.layerUpdates){let Et=ft.data.subarray(bt*pt/ft.data.BYTES_PER_ELEMENT,(bt+1)*pt/ft.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,bt,ft.width,ft.height,1,Gt,Et)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ft.width,ft.height,lt.depth,Gt,ft.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,Bt,ft.width,ft.height,lt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ft.width,ft.height,lt.depth,Gt,qt,ft.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,Bt,ft.width,ft.height,lt.depth,0,Gt,qt,ft.data)}else{Nt&&ai&&t.texStorage2D(i.TEXTURE_2D,dt,Bt,Cn[0].width,Cn[0].height);for(let Ie=0,We=Cn.length;Ie<We;Ie++)ft=Cn[Ie],R.format!==hs?Gt!==null?Nt?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,ft.width,ft.height,Gt,ft.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,Bt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?oe&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ft.width,ft.height,Gt,qt,ft.data):t.texImage2D(i.TEXTURE_2D,Ie,Bt,ft.width,ft.height,0,Gt,qt,ft.data)}else if(R.isDataArrayTexture)if(Nt){if(ai&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,lt.width,lt.height,lt.depth),oe)if(R.layerUpdates.size>0){let Ie=X0(lt.width,lt.height,R.format,R.type);for(let We of R.layerUpdates){let pt=lt.data.subarray(We*Ie/lt.data.BYTES_PER_ELEMENT,(We+1)*Ie/lt.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,lt.width,lt.height,1,Gt,qt,pt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Gt,qt,lt.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,Gt,qt,lt.data);else if(R.isData3DTexture)Nt?(ai&&t.texStorage3D(i.TEXTURE_3D,dt,Bt,lt.width,lt.height,lt.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Gt,qt,lt.data)):t.texImage3D(i.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,Gt,qt,lt.data);else if(R.isFramebufferTexture){if(ai)if(Nt)t.texStorage2D(i.TEXTURE_2D,dt,Bt,lt.width,lt.height);else{let Ie=lt.width,We=lt.height;for(let pt=0;pt<dt;pt++)t.texImage2D(i.TEXTURE_2D,pt,Bt,Ie,We,0,Gt,qt,null),Ie>>=1,We>>=1}}else if(Cn.length>0){if(Nt&&ai){let Ie=St(Cn[0]);t.texStorage2D(i.TEXTURE_2D,dt,Bt,Ie.width,Ie.height)}for(let Ie=0,We=Cn.length;Ie<We;Ie++)ft=Cn[Ie],Nt?oe&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,Gt,qt,ft):t.texImage2D(i.TEXTURE_2D,Ie,Bt,Gt,qt,ft);R.generateMipmaps=!1}else if(Nt){if(ai){let Ie=St(lt);t.texStorage2D(i.TEXTURE_2D,dt,Bt,Ie.width,Ie.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,qt,lt)}else t.texImage2D(i.TEXTURE_2D,0,Bt,Gt,qt,lt);E(R)&&y(Be),_t.__version=Oe.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ot(N,R,fe){if(R.image.length!==6)return;let Be=Bn(N,R),ze=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+fe);let Oe=n.get(ze);if(ze.version!==Oe.__version||Be===!0){t.activeTexture(i.TEXTURE0+fe);let _t=ti.getPrimaries(ti.workingColorSpace),ut=R.colorSpace===Ha?null:ti.getPrimaries(R.colorSpace),wt=R.colorSpace===Ha||_t===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Ln=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,Gt=[];for(let We=0;We<6;We++)!Ln&&!lt?Gt[We]=A(R.image[We],!0,r.maxCubemapSize):Gt[We]=lt?R.image[We].image:R.image[We],Gt[We]=Vt(R,Gt[We]);let qt=Gt[0],Bt=s.convert(R.format,R.colorSpace),ft=s.convert(R.type),Cn=U(R.internalFormat,Bt,ft,R.colorSpace),Nt=R.isVideoTexture!==!0,ai=Oe.__version===void 0||Be===!0,oe=ze.dataReady,dt=ee(R,qt);Wt(i.TEXTURE_CUBE_MAP,R);let Ie;if(Ln){Nt&&ai&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Cn,qt.width,qt.height);for(let We=0;We<6;We++){Ie=Gt[We].mipmaps;for(let pt=0;pt<Ie.length;pt++){let bt=Ie[pt];R.format!==hs?Bt!==null?Nt?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt,0,0,bt.width,bt.height,Bt,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt,Cn,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt,0,0,bt.width,bt.height,Bt,ft,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt,Cn,bt.width,bt.height,0,Bt,ft,bt.data)}}}else{if(Ie=R.mipmaps,Nt&&ai){Ie.length>0&&dt++;let We=St(Gt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Cn,We.width,We.height)}for(let We=0;We<6;We++)if(lt){Nt?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Gt[We].width,Gt[We].height,Bt,ft,Gt[We].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Cn,Gt[We].width,Gt[We].height,0,Bt,ft,Gt[We].data);for(let pt=0;pt<Ie.length;pt++){let Et=Ie[pt].image[We].image;Nt?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt+1,0,0,Et.width,Et.height,Bt,ft,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt+1,Cn,Et.width,Et.height,0,Bt,ft,Et.data)}}else{Nt?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Bt,ft,Gt[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Cn,Bt,ft,Gt[We]);for(let pt=0;pt<Ie.length;pt++){let bt=Ie[pt];Nt?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt+1,0,0,Bt,ft,bt.image[We]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,pt+1,Cn,Bt,ft,bt.image[We])}}}E(R)&&y(i.TEXTURE_CUBE_MAP),Oe.__version=ze.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function kt(N,R,fe,Be,ze,Oe){let _t=s.convert(fe.format,fe.colorSpace),ut=s.convert(fe.type),wt=U(fe.internalFormat,_t,ut,fe.colorSpace),Ln=n.get(R),lt=n.get(fe);if(lt.__renderTarget=R,!Ln.__hasExternalTextures){let Gt=Math.max(1,R.width>>Oe),qt=Math.max(1,R.height>>Oe);ze===i.TEXTURE_3D||ze===i.TEXTURE_2D_ARRAY?t.texImage3D(ze,Oe,wt,Gt,qt,R.depth,0,_t,ut,null):t.texImage2D(ze,Oe,wt,Gt,qt,0,_t,ut,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ht(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ze,lt.__webglTexture,0,it(R)):(ze===i.TEXTURE_2D||ze>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ze<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Be,ze,lt.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(N,R,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let Be=R.depthTexture,ze=Be&&Be.isDepthTexture?Be.type:null,Oe=P(R.stencilBuffer,ze),_t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=it(R);Ht(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Oe,R.width,R.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Oe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,N)}else{let Be=R.textures;for(let ze=0;ze<Be.length;ze++){let Oe=Be[ze],_t=s.convert(Oe.format,Oe.colorSpace),ut=s.convert(Oe.type),wt=U(Oe.internalFormat,_t,ut,Oe.colorSpace),Ln=it(R);fe&&Ht(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ln,wt,R.width,R.height):Ht(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ln,wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,wt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Be=n.get(R.depthTexture);Be.__renderTarget=R,(!Be.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ke(R.depthTexture,0);let ze=Be.__webglTexture,Oe=it(R);if(R.depthTexture.format===Wo)Ht(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ze,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ze,0);else if(R.depthTexture.format===Zo)Ht(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ze,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ze,0);else throw new Error("Unknown depthTexture format")}function _n(N){let R=n.get(N),fe=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let Be=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Be){let ze=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Be.removeEventListener("dispose",ze)};Be.addEventListener("dispose",ze),R.__depthDisposeCallback=ze}R.__boundDepthTexture=Be}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");Lt(R.__webglFramebuffer,N)}else if(fe){R.__webglDepthbuffer=[];for(let Be=0;Be<6;Be++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Be]),R.__webglDepthbuffer[Be]===void 0)R.__webglDepthbuffer[Be]=i.createRenderbuffer(),vt(R.__webglDepthbuffer[Be],N,!1);else{let ze=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=R.__webglDepthbuffer[Be];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,Oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),vt(R.__webglDepthbuffer,N,!1);else{let Be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,ze)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(N,R,fe){let Be=n.get(N);R!==void 0&&kt(Be.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&_n(N)}function $n(N){let R=N.texture,fe=n.get(N),Be=n.get(R);N.addEventListener("dispose",J);let ze=N.textures,Oe=N.isWebGLCubeRenderTarget===!0,_t=ze.length>1;if(_t||(Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture()),Be.__version=R.version,a.memory.textures++),Oe){fe.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(R.mipmaps&&R.mipmaps.length>0){fe.__webglFramebuffer[ut]=[];for(let wt=0;wt<R.mipmaps.length;wt++)fe.__webglFramebuffer[ut][wt]=i.createFramebuffer()}else fe.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){fe.__webglFramebuffer=[];for(let ut=0;ut<R.mipmaps.length;ut++)fe.__webglFramebuffer[ut]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(_t)for(let ut=0,wt=ze.length;ut<wt;ut++){let Ln=n.get(ze[ut]);Ln.__webglTexture===void 0&&(Ln.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ht(N)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let ut=0;ut<ze.length;ut++){let wt=ze[ut];fe.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[ut]);let Ln=s.convert(wt.format,wt.colorSpace),lt=s.convert(wt.type),Gt=U(wt.internalFormat,Ln,lt,wt.colorSpace,N.isXRRenderTarget===!0),qt=it(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Gt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(fe.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Be.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,R);for(let ut=0;ut<6;ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)kt(fe.__webglFramebuffer[ut][wt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,wt);else kt(fe.__webglFramebuffer[ut],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);E(R)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_t){for(let ut=0,wt=ze.length;ut<wt;ut++){let Ln=ze[ut],lt=n.get(Ln);t.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Wt(i.TEXTURE_2D,Ln),kt(fe.__webglFramebuffer,N,Ln,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),E(Ln)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ut=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ut=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ut,Be.__webglTexture),Wt(ut,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)kt(fe.__webglFramebuffer[wt],N,R,i.COLOR_ATTACHMENT0,ut,wt);else kt(fe.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,ut,0);E(R)&&y(ut),t.unbindTexture()}N.depthBuffer&&_n(N)}function He(N){let R=N.textures;for(let fe=0,Be=R.length;fe<Be;fe++){let ze=R[fe];if(E(ze)){let Oe=q(N),_t=n.get(ze).__webglTexture;t.bindTexture(Oe,_t),y(Oe),t.unbindTexture()}}}let _e=[],k=[];function $t(N){if(N.samples>0){if(Ht(N)===!1){let R=N.textures,fe=N.width,Be=N.height,ze=i.COLOR_BUFFER_BIT,Oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(N),ut=R.length>1;if(ut)for(let wt=0;wt<R.length;wt++)t.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let wt=0;wt<R.length;wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ze|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ze|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[wt]);let Ln=n.get(R[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ln,0)}i.blitFramebuffer(0,0,fe,Be,0,0,fe,Be,ze,i.NEAREST),u===!0&&(_e.length=0,k.length=0,_e.push(i.COLOR_ATTACHMENT0+wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(_e.push(Oe),k.push(Oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let wt=0;wt<R.length;wt++){t.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[wt]);let Ln=n.get(R[wt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ln,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function it(N){return Math.min(r.maxSamples,N.samples)}function Ht(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xt(N){let R=a.render.frame;p.get(N)!==R&&(p.set(N,R),N.update())}function Vt(N,R){let fe=N.colorSpace,Be=N.format,ze=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||fe!==Yo&&fe!==Ha&&(ti.getTransfer(fe)===pi?(Be!==hs||ze!==ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),R}function St(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=G,this.setTexture2D=ke,this.setTexture2DArray=ve,this.setTexture3D=et,this.setTextureCube=he,this.rebindTextures=dn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Ht}function zS(i,e){function t(n,r=Ha){let s,a=ti.getTransfer(r);if(n===ca)return i.UNSIGNED_BYTE;if(n===Hf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===P0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===R0)return i.BYTE;if(n===C0)return i.SHORT;if(n===ac)return i.UNSIGNED_SHORT;if(n===Of)return i.INT;if(n===Eo)return i.UNSIGNED_INT;if(n===Is)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===I0)return i.ALPHA;if(n===L0)return i.RGB;if(n===hs)return i.RGBA;if(n===D0)return i.LUMINANCE;if(n===U0)return i.LUMINANCE_ALPHA;if(n===Wo)return i.DEPTH_COMPONENT;if(n===Zo)return i.DEPTH_STENCIL;if(n===F0)return i.RED;if(n===Gf)return i.RED_INTEGER;if(n===N0)return i.RG;if(n===Wf)return i.RG_INTEGER;if(n===qf)return i.RGBA_INTEGER;if(n===Tu||n===Au||n===Ru||n===Cu)if(a===pi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Tu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Au)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Tu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Au)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xf||n===Zf||n===Yf||n===Kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$f||n===Jf||n===Qf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$f||n===Jf)return a===pi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jf||n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===ad||n===od||n===ld||n===cd||n===ud||n===hd||n===fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jf)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ed)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===td)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===id)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ad)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===od)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ld)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ud)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fd)return a===pi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pu||n===dd||n===pd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pu)return a===pi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===B0||n===md||n===gd||n===vd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===md)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===al?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kS={type:"move"},Lu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let E=t.getJointPose(A,n),y=this._getHandJoint(c,A);E!==null&&(y.matrix.fromArray(E.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=E.radius),y.visible=E!==null}let p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,v=.005;c.inputState.pinching&&_>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&_<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kS)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},OS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HS=`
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

}`,sm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new lr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:OS,fragmentShader:HS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},am=class extends za{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",u=1,c=null,p=null,g=null,_=null,x=null,v=null,A=new sm,E=t.getContextAttributes(),y=null,q=null,U=[],P=[],ee=new at,W=null,J=new Rr;J.viewport=new Qn;let X=new Rr;X.viewport=new Qn;let B=[J,X],L=new Mf,Q=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Se){let ot=U[Se];return ot===void 0&&(ot=new Lu,U[Se]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Se){let ot=U[Se];return ot===void 0&&(ot=new Lu,U[Se]=ot),ot.getGripSpace()},this.getHand=function(Se){let ot=U[Se];return ot===void 0&&(ot=new Lu,U[Se]=ot),ot.getHandSpace()};function me(Se){let ot=P.indexOf(Se.inputSource);if(ot===-1)return;let kt=U[ot];kt!==void 0&&(kt.update(Se.inputSource,Se.frame,c||a),kt.dispatchEvent({type:Se.type,data:Se.inputSource}))}function Me(){r.removeEventListener("select",me),r.removeEventListener("selectstart",me),r.removeEventListener("selectend",me),r.removeEventListener("squeeze",me),r.removeEventListener("squeezestart",me),r.removeEventListener("squeezeend",me),r.removeEventListener("end",Me),r.removeEventListener("inputsourceschange",ke);for(let Se=0;Se<U.length;Se++){let ot=P[Se];ot!==null&&(P[Se]=null,U[Se].disconnect(ot))}Q=null,G=null,A.reset(),e.setRenderTarget(y),x=null,_=null,g=null,r=null,q=null,Bn.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Se){s=Se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Se){o=Se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Se){c=Se},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Se){if(r=Se,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",me),r.addEventListener("selectstart",me),r.addEventListener("selectend",me),r.addEventListener("squeeze",me),r.addEventListener("squeezestart",me),r.addEventListener("squeezeend",me),r.addEventListener("end",Me),r.addEventListener("inputsourceschange",ke),E.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(ee),r.renderState.layers===void 0){let ot={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,ot),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),q=new tr(x.framebufferWidth,x.framebufferHeight,{format:hs,type:ca,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let ot=null,kt=null,vt=null;E.depth&&(vt=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ot=E.stencil?Zo:Wo,kt=E.stencil?al:Eo);let Lt={colorFormat:t.RGBA8,depthFormat:vt,scaleFactor:s};g=new XRWebGLBinding(r,t),_=g.createProjectionLayer(Lt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),q=new tr(_.textureWidth,_.textureHeight,{format:hs,type:ca,depthTexture:new ou(_.textureWidth,_.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}q.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await r.requestReferenceSpace(o),Bn.setContext(r),Bn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ke(Se){for(let ot=0;ot<Se.removed.length;ot++){let kt=Se.removed[ot],vt=P.indexOf(kt);vt>=0&&(P[vt]=null,U[vt].disconnect(kt))}for(let ot=0;ot<Se.added.length;ot++){let kt=Se.added[ot],vt=P.indexOf(kt);if(vt===-1){for(let _n=0;_n<U.length;_n++)if(_n>=P.length){P.push(kt),vt=_n;break}else if(P[_n]===null){P[_n]=kt,vt=_n;break}if(vt===-1)break}let Lt=U[vt];Lt&&Lt.connect(kt)}}let ve=new Z,et=new Z;function he(Se,ot,kt){ve.setFromMatrixPosition(ot.matrixWorld),et.setFromMatrixPosition(kt.matrixWorld);let vt=ve.distanceTo(et),Lt=ot.projectionMatrix.elements,_n=kt.projectionMatrix.elements,dn=Lt[14]/(Lt[10]-1),$n=Lt[14]/(Lt[10]+1),He=(Lt[9]+1)/Lt[5],_e=(Lt[9]-1)/Lt[5],k=(Lt[8]-1)/Lt[0],$t=(_n[8]+1)/_n[0],it=dn*k,Ht=dn*$t,xt=vt/(-k+$t),Vt=xt*-k;if(ot.matrixWorld.decompose(Se.position,Se.quaternion,Se.scale),Se.translateX(Vt),Se.translateZ(xt),Se.matrixWorld.compose(Se.position,Se.quaternion,Se.scale),Se.matrixWorldInverse.copy(Se.matrixWorld).invert(),Lt[10]===-1)Se.projectionMatrix.copy(ot.projectionMatrix),Se.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let St=dn+xt,N=$n+xt,R=it-Vt,fe=Ht+(vt-Vt),Be=He*$n/N*St,ze=_e*$n/N*St;Se.projectionMatrix.makePerspective(R,fe,Be,ze,St,N),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert()}}function Mt(Se,ot){ot===null?Se.matrixWorld.copy(Se.matrix):Se.matrixWorld.multiplyMatrices(ot.matrixWorld,Se.matrix),Se.matrixWorldInverse.copy(Se.matrixWorld).invert()}this.updateCamera=function(Se){if(r===null)return;let ot=Se.near,kt=Se.far;A.texture!==null&&(A.depthNear>0&&(ot=A.depthNear),A.depthFar>0&&(kt=A.depthFar)),L.near=X.near=J.near=ot,L.far=X.far=J.far=kt,(Q!==L.near||G!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),Q=L.near,G=L.far),J.layers.mask=Se.layers.mask|2,X.layers.mask=Se.layers.mask|4,L.layers.mask=J.layers.mask|X.layers.mask;let vt=Se.parent,Lt=L.cameras;Mt(L,vt);for(let _n=0;_n<Lt.length;_n++)Mt(Lt[_n],vt);Lt.length===2?he(L,J,X):L.projectionMatrix.copy(J.projectionMatrix),ht(Se,L,vt)};function ht(Se,ot,kt){kt===null?Se.matrix.copy(ot.matrixWorld):(Se.matrix.copy(kt.matrixWorld),Se.matrix.invert(),Se.matrix.multiply(ot.matrixWorld)),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.updateMatrixWorld(!0),Se.projectionMatrix.copy(ot.projectionMatrix),Se.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Se.isPerspectiveCamera&&(Se.fov=Zh*2*Math.atan(1/Se.projectionMatrix.elements[5]),Se.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(_===null&&x===null))return u},this.setFoveation=function(Se){u=Se,_!==null&&(_.fixedFoveation=Se),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Se)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(L)};let Ct=null;function Wt(Se,ot){if(p=ot.getViewerPose(c||a),v=ot,p!==null){let kt=p.views;x!==null&&(e.setRenderTargetFramebuffer(q,x.framebuffer),e.setRenderTarget(q));let vt=!1;kt.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let _n=0;_n<kt.length;_n++){let dn=kt[_n],$n=null;if(x!==null)$n=x.getViewport(dn);else{let _e=g.getViewSubImage(_,dn);$n=_e.viewport,_n===0&&(e.setRenderTargetTextures(q,_e.colorTexture,_.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(q))}let He=B[_n];He===void 0&&(He=new Rr,He.layers.enable(_n),He.viewport=new Qn,B[_n]=He),He.matrix.fromArray(dn.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(dn.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set($n.x,$n.y,$n.width,$n.height),_n===0&&(L.matrix.copy(He.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(He)}let Lt=r.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let _n=g.getDepthInformation(kt[0]);_n&&_n.isValid&&_n.texture&&A.init(e,_n,r.renderState)}}for(let kt=0;kt<U.length;kt++){let vt=P[kt],Lt=U[kt];vt!==null&&Lt!==void 0&&Lt.update(vt,ot,c||a)}Ct&&Ct(Se,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),v=null}let Bn=new xv;Bn.setAnimationLoop(Wt),this.setAnimationLoop=function(Se){Ct=Se},this.dispose=function(){}}},ul=new $r,VS=new gi;function GS(i,e){function t(E,y){E.matrixAutoUpdate===!0&&E.updateMatrix(),y.value.copy(E.matrix)}function n(E,y){y.color.getRGB(E.fogColor.value,V0(i)),y.isFog?(E.fogNear.value=y.near,E.fogFar.value=y.far):y.isFogExp2&&(E.fogDensity.value=y.density)}function r(E,y,q,U,P){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(E,y):y.isMeshToonMaterial?(s(E,y),g(E,y)):y.isMeshPhongMaterial?(s(E,y),p(E,y)):y.isMeshStandardMaterial?(s(E,y),_(E,y),y.isMeshPhysicalMaterial&&x(E,y,P)):y.isMeshMatcapMaterial?(s(E,y),v(E,y)):y.isMeshDepthMaterial?s(E,y):y.isMeshDistanceMaterial?(s(E,y),A(E,y)):y.isMeshNormalMaterial?s(E,y):y.isLineBasicMaterial?(a(E,y),y.isLineDashedMaterial&&o(E,y)):y.isPointsMaterial?u(E,y,q,U):y.isSpriteMaterial?c(E,y):y.isShadowMaterial?(E.color.value.copy(y.color),E.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(E,y){E.opacity.value=y.opacity,y.color&&E.diffuse.value.copy(y.color),y.emissive&&E.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.bumpMap&&(E.bumpMap.value=y.bumpMap,t(y.bumpMap,E.bumpMapTransform),E.bumpScale.value=y.bumpScale,y.side===nr&&(E.bumpScale.value*=-1)),y.normalMap&&(E.normalMap.value=y.normalMap,t(y.normalMap,E.normalMapTransform),E.normalScale.value.copy(y.normalScale),y.side===nr&&E.normalScale.value.negate()),y.displacementMap&&(E.displacementMap.value=y.displacementMap,t(y.displacementMap,E.displacementMapTransform),E.displacementScale.value=y.displacementScale,E.displacementBias.value=y.displacementBias),y.emissiveMap&&(E.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,E.emissiveMapTransform)),y.specularMap&&(E.specularMap.value=y.specularMap,t(y.specularMap,E.specularMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest);let q=e.get(y),U=q.envMap,P=q.envMapRotation;U&&(E.envMap.value=U,ul.copy(P),ul.x*=-1,ul.y*=-1,ul.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ul.y*=-1,ul.z*=-1),E.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(ul)),E.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=y.reflectivity,E.ior.value=y.ior,E.refractionRatio.value=y.refractionRatio),y.lightMap&&(E.lightMap.value=y.lightMap,E.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,E.lightMapTransform)),y.aoMap&&(E.aoMap.value=y.aoMap,E.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,E.aoMapTransform))}function a(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform))}function o(E,y){E.dashSize.value=y.dashSize,E.totalSize.value=y.dashSize+y.gapSize,E.scale.value=y.scale}function u(E,y,q,U){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.size.value=y.size*q,E.scale.value=U*.5,y.map&&(E.map.value=y.map,t(y.map,E.uvTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function c(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.rotation.value=y.rotation,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function p(E,y){E.specular.value.copy(y.specular),E.shininess.value=Math.max(y.shininess,1e-4)}function g(E,y){y.gradientMap&&(E.gradientMap.value=y.gradientMap)}function _(E,y){E.metalness.value=y.metalness,y.metalnessMap&&(E.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,E.metalnessMapTransform)),E.roughness.value=y.roughness,y.roughnessMap&&(E.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,E.roughnessMapTransform)),y.envMap&&(E.envMapIntensity.value=y.envMapIntensity)}function x(E,y,q){E.ior.value=y.ior,y.sheen>0&&(E.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),E.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(E.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,E.sheenColorMapTransform)),y.sheenRoughnessMap&&(E.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,E.sheenRoughnessMapTransform))),y.clearcoat>0&&(E.clearcoat.value=y.clearcoat,E.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(E.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,E.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(E.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===nr&&E.clearcoatNormalScale.value.negate())),y.dispersion>0&&(E.dispersion.value=y.dispersion),y.iridescence>0&&(E.iridescence.value=y.iridescence,E.iridescenceIOR.value=y.iridescenceIOR,E.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(E.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,E.iridescenceMapTransform)),y.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),y.transmission>0&&(E.transmission.value=y.transmission,E.transmissionSamplerMap.value=q.texture,E.transmissionSamplerSize.value.set(q.width,q.height),y.transmissionMap&&(E.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,E.transmissionMapTransform)),E.thickness.value=y.thickness,y.thicknessMap&&(E.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=y.attenuationDistance,E.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(E.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(E.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=y.specularIntensity,E.specularColor.value.copy(y.specularColor),y.specularColorMap&&(E.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,E.specularColorMapTransform)),y.specularIntensityMap&&(E.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,E.specularIntensityMapTransform))}function v(E,y){y.matcap&&(E.matcap.value=y.matcap)}function A(E,y){let q=e.get(y).light;E.referencePosition.value.setFromMatrixPosition(q.matrixWorld),E.nearDistance.value=q.shadow.camera.near,E.farDistance.value=q.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function WS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(q,U){let P=U.program;n.uniformBlockBinding(q,P)}function c(q,U){let P=r[q.id];P===void 0&&(v(q),P=p(q),r[q.id]=P,q.addEventListener("dispose",E));let ee=U.program;n.updateUBOMapping(q,ee);let W=e.render.frame;s[q.id]!==W&&(_(q),s[q.id]=W)}function p(q){let U=g();q.__bindingPointIndex=U;let P=i.createBuffer(),ee=q.__size,W=q.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,ee,W),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,P),P}function g(){for(let q=0;q<o;q++)if(a.indexOf(q)===-1)return a.push(q),q;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(q){let U=r[q.id],P=q.uniforms,ee=q.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let W=0,J=P.length;W<J;W++){let X=Array.isArray(P[W])?P[W]:[P[W]];for(let B=0,L=X.length;B<L;B++){let Q=X[B];if(x(Q,W,B,ee)===!0){let G=Q.__offset,me=Array.isArray(Q.value)?Q.value:[Q.value],Me=0;for(let ke=0;ke<me.length;ke++){let ve=me[ke],et=A(ve);typeof ve=="number"||typeof ve=="boolean"?(Q.__data[0]=ve,i.bufferSubData(i.UNIFORM_BUFFER,G+Me,Q.__data)):ve.isMatrix3?(Q.__data[0]=ve.elements[0],Q.__data[1]=ve.elements[1],Q.__data[2]=ve.elements[2],Q.__data[3]=0,Q.__data[4]=ve.elements[3],Q.__data[5]=ve.elements[4],Q.__data[6]=ve.elements[5],Q.__data[7]=0,Q.__data[8]=ve.elements[6],Q.__data[9]=ve.elements[7],Q.__data[10]=ve.elements[8],Q.__data[11]=0):(ve.toArray(Q.__data,Me),Me+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,Q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(q,U,P,ee){let W=q.value,J=U+"_"+P;if(ee[J]===void 0)return typeof W=="number"||typeof W=="boolean"?ee[J]=W:ee[J]=W.clone(),!0;{let X=ee[J];if(typeof W=="number"||typeof W=="boolean"){if(X!==W)return ee[J]=W,!0}else if(X.equals(W)===!1)return X.copy(W),!0}return!1}function v(q){let U=q.uniforms,P=0,ee=16;for(let J=0,X=U.length;J<X;J++){let B=Array.isArray(U[J])?U[J]:[U[J]];for(let L=0,Q=B.length;L<Q;L++){let G=B[L],me=Array.isArray(G.value)?G.value:[G.value];for(let Me=0,ke=me.length;Me<ke;Me++){let ve=me[Me],et=A(ve),he=P%ee,Mt=he%et.boundary,ht=he+Mt;P+=Mt,ht!==0&&ee-ht<et.storage&&(P+=ee-ht),G.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=P,P+=et.storage}}}let W=P%ee;return W>0&&(P+=ee-W),q.__size=P,q.__cache={},this}function A(q){let U={boundary:0,storage:0};return typeof q=="number"||typeof q=="boolean"?(U.boundary=4,U.storage=4):q.isVector2?(U.boundary=8,U.storage=8):q.isVector3||q.isColor?(U.boundary=16,U.storage=12):q.isVector4?(U.boundary=16,U.storage=16):q.isMatrix3?(U.boundary=48,U.storage=48):q.isMatrix4?(U.boundary=64,U.storage=64):q.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",q),U}function E(q){let U=q.target;U.removeEventListener("dispose",E);let P=a.indexOf(U.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function y(){for(let q in r)i.deleteBuffer(r[q]);a=[],r={},s={}}return{bind:u,update:c,dispose:y}}var bd=class{constructor(e={}){let{canvas:t=O1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=new Uint32Array(4),A=new Int32Array(4),E=null,y=null,q=[],U=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hi,this.toneMapping=Oa,this.toneMappingExposure=1;let P=this,ee=!1,W=0,J=0,X=null,B=-1,L=null,Q=new Qn,G=new Qn,me=null,Me=new cn(0),ke=0,ve=t.width,et=t.height,he=1,Mt=null,ht=null,Ct=new Qn(0,0,ve,et),Wt=new Qn(0,0,ve,et),Bn=!1,Se=new Ql,ot=!1,kt=!1,vt=new gi,Lt=new gi,_n=new Z,dn=new Qn,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function _e(){return X===null?he:1}let k=n;function $t(D,ie){return t.getContext(D,ie)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",bt,!1),k===null){let ie="webgl2";if(k=$t(ie,D),k===null)throw $t(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let it,Ht,xt,Vt,St,N,R,fe,Be,ze,Oe,_t,ut,wt,Ln,lt,Gt,qt,Bt,ft,Cn,Nt,ai,oe;function dt(){it=new ob(k),it.init(),Nt=new zS(k,it),Ht=new tb(k,it,e,Nt),xt=new NS(k,it),Ht.reverseDepthBuffer&&_&&xt.buffers.depth.setReversed(!0),Vt=new ub(k),St=new SS,N=new BS(k,it,xt,St,Ht,Nt,Vt),R=new ib(P),fe=new ab(P),Be=new vy(k),ai=new jM(k,Be),ze=new lb(k,Be,Vt,ai),Oe=new fb(k,ze,Be,Vt),Bt=new hb(k,Ht,N),lt=new nb(St),_t=new bS(P,R,fe,it,Ht,ai,lt),ut=new GS(P,St),wt=new wS,Ln=new IS(it),qt=new QM(P,R,fe,xt,Oe,x,u),Gt=new US(P,Oe,Ht),oe=new WS(k,Vt,Ht,xt),ft=new eb(k,it,Vt),Cn=new cb(k,it,Vt),Vt.programs=_t.programs,P.capabilities=Ht,P.extensions=it,P.properties=St,P.renderLists=wt,P.shadowMap=Gt,P.state=xt,P.info=Vt}dt();let Ie=new am(P,k);this.xr=Ie,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=it.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=it.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(D){D!==void 0&&(he=D,this.setSize(ve,et,!1))},this.getSize=function(D){return D.set(ve,et)},this.setSize=function(D,ie,we=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ve=D,et=ie,t.width=Math.floor(D*he),t.height=Math.floor(ie*he),we===!0&&(t.style.width=D+"px",t.style.height=ie+"px"),this.setViewport(0,0,D,ie)},this.getDrawingBufferSize=function(D){return D.set(ve*he,et*he).floor()},this.setDrawingBufferSize=function(D,ie,we){ve=D,et=ie,he=we,t.width=Math.floor(D*we),t.height=Math.floor(ie*we),this.setViewport(0,0,D,ie)},this.getCurrentViewport=function(D){return D.copy(Q)},this.getViewport=function(D){return D.copy(Ct)},this.setViewport=function(D,ie,we,ye){D.isVector4?Ct.set(D.x,D.y,D.z,D.w):Ct.set(D,ie,we,ye),xt.viewport(Q.copy(Ct).multiplyScalar(he).round())},this.getScissor=function(D){return D.copy(Wt)},this.setScissor=function(D,ie,we,ye){D.isVector4?Wt.set(D.x,D.y,D.z,D.w):Wt.set(D,ie,we,ye),xt.scissor(G.copy(Wt).multiplyScalar(he).round())},this.getScissorTest=function(){return Bn},this.setScissorTest=function(D){xt.setScissorTest(Bn=D)},this.setOpaqueSort=function(D){Mt=D},this.setTransparentSort=function(D){ht=D},this.getClearColor=function(D){return D.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(D=!0,ie=!0,we=!0){let ye=0;if(D){let ue=!1;if(X!==null){let je=X.texture.format;ue=je===qf||je===Wf||je===Gf}if(ue){let je=X.texture.type,Tt=je===ca||je===Eo||je===ac||je===al||je===Hf||je===Vf,st=qt.getClearColor(),Ze=qt.getClearAlpha(),Ve=st.r,rn=st.g,Dt=st.b;Tt?(v[0]=Ve,v[1]=rn,v[2]=Dt,v[3]=Ze,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=Ve,A[1]=rn,A[2]=Dt,A[3]=Ze,k.clearBufferiv(k.COLOR,0,A))}else ye|=k.COLOR_BUFFER_BIT}ie&&(ye|=k.DEPTH_BUFFER_BIT),we&&(ye|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),qt.dispose(),wt.dispose(),Ln.dispose(),St.dispose(),R.dispose(),fe.dispose(),Oe.dispose(),ai.dispose(),oe.dispose(),_t.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",fs),Ie.removeEventListener("sessionend",Ji),Jr.stop()};function We(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ee=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),ee=!1;let D=Vt.autoReset,ie=Gt.enabled,we=Gt.autoUpdate,ye=Gt.needsUpdate,ue=Gt.type;dt(),Vt.autoReset=D,Gt.enabled=ie,Gt.autoUpdate=we,Gt.needsUpdate=ye,Gt.type=ue}function bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Et(D){let ie=D.target;ie.removeEventListener("dispose",Et),ii(ie)}function ii(D){vi(D),St.remove(D)}function vi(D){let ie=St.get(D).programs;ie!==void 0&&(ie.forEach(function(we){_t.releaseProgram(we)}),D.isShaderMaterial&&_t.releaseShaderCache(D))}this.renderBufferDirect=function(D,ie,we,ye,ue,je){ie===null&&(ie=$n);let Tt=ue.isMesh&&ue.matrixWorld.determinant()<0,st=fa(D,ie,we,ye,ue);xt.setMaterial(ye,Tt);let Ze=we.index,Ve=1;if(ye.wireframe===!0){if(Ze=ze.getWireframeAttribute(we),Ze===void 0)return;Ve=2}let rn=we.drawRange,Dt=we.attributes.position,vn=rn.start*Ve,Xn=(rn.start+rn.count)*Ve;je!==null&&(vn=Math.max(vn,je.start*Ve),Xn=Math.min(Xn,(je.start+je.count)*Ve)),Ze!==null?(vn=Math.max(vn,0),Xn=Math.min(Xn,Ze.count)):Dt!=null&&(vn=Math.max(vn,0),Xn=Math.min(Xn,Dt.count));let yi=Xn-vn;if(yi<0||yi===1/0)return;ai.setup(ue,ye,st,we,Ze);let oi,zn=ft;if(Ze!==null&&(oi=Be.get(Ze),zn=Cn,zn.setIndex(oi)),ue.isMesh)ye.wireframe===!0?(xt.setLineWidth(ye.wireframeLinewidth*_e()),zn.setMode(k.LINES)):zn.setMode(k.TRIANGLES);else if(ue.isLine){let Jt=ye.linewidth;Jt===void 0&&(Jt=1),xt.setLineWidth(Jt*_e()),ue.isLineSegments?zn.setMode(k.LINES):ue.isLineLoop?zn.setMode(k.LINE_LOOP):zn.setMode(k.LINE_STRIP)}else ue.isPoints?zn.setMode(k.POINTS):ue.isSprite&&zn.setMode(k.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)zn.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))zn.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let Jt=ue._multiDrawStarts,xi=ue._multiDrawCounts,ri=ue._multiDrawCount,Hr=Ze?Be.get(Ze).bytesPerElement:1,Ys=St.get(ye).currentProgram.getUniforms();for(let ki=0;ki<ri;ki++)Ys.setValue(k,"_gl_DrawID",ki),zn.render(Jt[ki]/Hr,xi[ki])}else if(ue.isInstancedMesh)zn.renderInstances(vn,yi,ue.count);else if(we.isInstancedBufferGeometry){let Jt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,xi=Math.min(we.instanceCount,Jt);zn.renderInstances(vn,yi,xi)}else zn.render(vn,yi)};function Wn(D,ie,we){D.transparent===!0&&D.side===zi&&D.forceSinglePass===!1?(D.side=nr,D.needsUpdate=!0,Si(D,ie,we),D.side=Ws,D.needsUpdate=!0,Si(D,ie,we),D.side=zi):Si(D,ie,we)}this.compile=function(D,ie,we=null){we===null&&(we=D),y=Ln.get(we),y.init(ie),U.push(y),we.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ie.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),D!==we&&D.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ie.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),y.setupLights();let ye=new Set;return D.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let je=ue.material;if(je)if(Array.isArray(je))for(let Tt=0;Tt<je.length;Tt++){let st=je[Tt];Wn(st,we,ue),ye.add(st)}else Wn(je,we,ue),ye.add(je)}),U.pop(),y=null,ye},this.compileAsync=function(D,ie,we=null){let ye=this.compile(D,ie,we);return new Promise(ue=>{function je(){if(ye.forEach(function(Tt){St.get(Tt).currentProgram.isReady()&&ye.delete(Tt)}),ye.size===0){ue(D);return}setTimeout(je,10)}it.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let Di=null;function $i(D){Di&&Di(D)}function fs(){Jr.stop()}function Ji(){Jr.start()}let Jr=new xv;Jr.setAnimationLoop($i),typeof self<"u"&&Jr.setContext(self),this.setAnimationLoop=function(D){Di=D,Ie.setAnimationLoop(D),D===null?Jr.stop():Jr.start()},Ie.addEventListener("sessionstart",fs),Ie.addEventListener("sessionend",Ji),this.render=function(D,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ee===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(ie),ie=Ie.getCamera()),D.isScene===!0&&D.onBeforeRender(P,D,ie,X),y=Ln.get(D,U.length),y.init(ie),U.push(y),Lt.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Se.setFromProjectionMatrix(Lt),kt=this.localClippingEnabled,ot=lt.init(this.clippingPlanes,kt),E=wt.get(D,q.length),E.init(),q.push(E),Ie.enabled===!0&&Ie.isPresenting===!0){let je=P.xr.getDepthSensingMesh();je!==null&&Tn(je,ie,-1/0,P.sortObjects)}Tn(D,ie,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(Mt,ht),He=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,He&&qt.addToRenderList(E,D),this.info.render.frame++,ot===!0&&lt.beginShadows();let we=y.state.shadowsArray;Gt.render(we,D,ie),ot===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=E.opaque,ue=E.transmissive;if(y.setupLights(),ie.isArrayCamera){let je=ie.cameras;if(ue.length>0)for(let Tt=0,st=je.length;Tt<st;Tt++){let Ze=je[Tt];Ci(ye,ue,D,Ze)}He&&qt.render(D);for(let Tt=0,st=je.length;Tt<st;Tt++){let Ze=je[Tt];Us(E,D,Ze,Ze.viewport)}}else ue.length>0&&Ci(ye,ue,D,ie),He&&qt.render(D),Us(E,D,ie);X!==null&&(N.updateMultisampleRenderTarget(X),N.updateRenderTargetMipmap(X)),D.isScene===!0&&D.onAfterRender(P,D,ie),ai.resetDefaultState(),B=-1,L=null,U.pop(),U.length>0?(y=U[U.length-1],ot===!0&&lt.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,q.pop(),q.length>0?E=q[q.length-1]:E=null};function Tn(D,ie,we,ye){if(D.visible===!1)return;if(D.layers.test(ie.layers)){if(D.isGroup)we=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ie);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Se.intersectsSprite(D)){ye&&dn.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Lt);let Tt=Oe.update(D),st=D.material;st.visible&&E.push(D,Tt,st,we,dn.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Se.intersectsObject(D))){let Tt=Oe.update(D),st=D.material;if(ye&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),dn.copy(D.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),dn.copy(Tt.boundingSphere.center)),dn.applyMatrix4(D.matrixWorld).applyMatrix4(Lt)),Array.isArray(st)){let Ze=Tt.groups;for(let Ve=0,rn=Ze.length;Ve<rn;Ve++){let Dt=Ze[Ve],vn=st[Dt.materialIndex];vn&&vn.visible&&E.push(D,Tt,vn,we,dn.z,Dt)}}else st.visible&&E.push(D,Tt,st,we,dn.z,null)}}let je=D.children;for(let Tt=0,st=je.length;Tt<st;Tt++)Tn(je[Tt],ie,we,ye)}function Us(D,ie,we,ye){let ue=D.opaque,je=D.transmissive,Tt=D.transparent;y.setupLightsView(we),ot===!0&&lt.setGlobalState(P.clippingPlanes,we),ye&&xt.viewport(Q.copy(ye)),ue.length>0&&hr(ue,ie,we),je.length>0&&hr(je,ie,we),Tt.length>0&&hr(Tt,ie,we),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ci(D,ie,we,ye){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ye.id]===void 0&&(y.state.transmissionRenderTarget[ye.id]=new tr(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?kr:ca,minFilter:So,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ti.workingColorSpace}));let je=y.state.transmissionRenderTarget[ye.id],Tt=ye.viewport||Q;je.setSize(Tt.z,Tt.w);let st=P.getRenderTarget();P.setRenderTarget(je),P.getClearColor(Me),ke=P.getClearAlpha(),ke<1&&P.setClearColor(16777215,.5),P.clear(),He&&qt.render(we);let Ze=P.toneMapping;P.toneMapping=Oa;let Ve=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),y.setupLightsView(ye),ot===!0&&lt.setGlobalState(P.clippingPlanes,ye),hr(D,we,ye),N.updateMultisampleRenderTarget(je),N.updateRenderTargetMipmap(je),it.has("WEBGL_multisampled_render_to_texture")===!1){let rn=!1;for(let Dt=0,vn=ie.length;Dt<vn;Dt++){let Xn=ie[Dt],yi=Xn.object,oi=Xn.geometry,zn=Xn.material,Jt=Xn.group;if(zn.side===zi&&yi.layers.test(ye.layers)){let xi=zn.side;zn.side=nr,zn.needsUpdate=!0,Fn(yi,we,ye,oi,zn,Jt),zn.side=xi,zn.needsUpdate=!0,rn=!0}}rn===!0&&(N.updateMultisampleRenderTarget(je),N.updateRenderTargetMipmap(je))}P.setRenderTarget(st),P.setClearColor(Me,ke),Ve!==void 0&&(ye.viewport=Ve),P.toneMapping=Ze}function hr(D,ie,we){let ye=ie.isScene===!0?ie.overrideMaterial:null;for(let ue=0,je=D.length;ue<je;ue++){let Tt=D[ue],st=Tt.object,Ze=Tt.geometry,Ve=ye===null?Tt.material:ye,rn=Tt.group;st.layers.test(we.layers)&&Fn(st,ie,we,Ze,Ve,rn)}}function Fn(D,ie,we,ye,ue,je){D.onBeforeRender(P,ie,we,ye,ue,je),D.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ue.onBeforeRender(P,ie,we,ye,D,je),ue.transparent===!0&&ue.side===zi&&ue.forceSinglePass===!1?(ue.side=nr,ue.needsUpdate=!0,P.renderBufferDirect(we,ie,ye,ue,D,je),ue.side=Ws,ue.needsUpdate=!0,P.renderBufferDirect(we,ie,ye,ue,D,je),ue.side=zi):P.renderBufferDirect(we,ie,ye,ue,D,je),D.onAfterRender(P,ie,we,ye,ue,je)}function Si(D,ie,we){ie.isScene!==!0&&(ie=$n);let ye=St.get(D),ue=y.state.lights,je=y.state.shadowsArray,Tt=ue.state.version,st=_t.getParameters(D,ue.state,je,ie,we),Ze=_t.getProgramCacheKey(st),Ve=ye.programs;ye.environment=D.isMeshStandardMaterial?ie.environment:null,ye.fog=ie.fog,ye.envMap=(D.isMeshStandardMaterial?fe:R).get(D.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&D.envMap===null?ie.environmentRotation:D.envMapRotation,Ve===void 0&&(D.addEventListener("dispose",Et),Ve=new Map,ye.programs=Ve);let rn=Ve.get(Ze);if(rn!==void 0){if(ye.currentProgram===rn&&ye.lightsStateVersion===Tt)return ha(D,st),rn}else st.uniforms=_t.getUniforms(D),D.onBeforeCompile(st,P),rn=_t.acquireProgram(st,Ze),Ve.set(Ze,rn),ye.uniforms=st.uniforms;let Dt=ye.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),ha(D,st),ye.needsLights=Cr(D),ye.lightsStateVersion=Tt,ye.needsLights&&(Dt.ambientLightColor.value=ue.state.ambient,Dt.lightProbe.value=ue.state.probe,Dt.directionalLights.value=ue.state.directional,Dt.directionalLightShadows.value=ue.state.directionalShadow,Dt.spotLights.value=ue.state.spot,Dt.spotLightShadows.value=ue.state.spotShadow,Dt.rectAreaLights.value=ue.state.rectArea,Dt.ltc_1.value=ue.state.rectAreaLTC1,Dt.ltc_2.value=ue.state.rectAreaLTC2,Dt.pointLights.value=ue.state.point,Dt.pointLightShadows.value=ue.state.pointShadow,Dt.hemisphereLights.value=ue.state.hemi,Dt.directionalShadowMap.value=ue.state.directionalShadowMap,Dt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Dt.spotShadowMap.value=ue.state.spotShadowMap,Dt.spotLightMatrix.value=ue.state.spotLightMatrix,Dt.spotLightMap.value=ue.state.spotLightMap,Dt.pointShadowMap.value=ue.state.pointShadowMap,Dt.pointShadowMatrix.value=ue.state.pointShadowMatrix),ye.currentProgram=rn,ye.uniformsList=null,rn}function Zs(D){if(D.uniformsList===null){let ie=D.currentProgram.getUniforms();D.uniformsList=uc.seqWithValue(ie.seq,D.uniforms)}return D.uniformsList}function ha(D,ie){let we=St.get(D);we.outputColorSpace=ie.outputColorSpace,we.batching=ie.batching,we.batchingColor=ie.batchingColor,we.instancing=ie.instancing,we.instancingColor=ie.instancingColor,we.instancingMorph=ie.instancingMorph,we.skinning=ie.skinning,we.morphTargets=ie.morphTargets,we.morphNormals=ie.morphNormals,we.morphColors=ie.morphColors,we.morphTargetsCount=ie.morphTargetsCount,we.numClippingPlanes=ie.numClippingPlanes,we.numIntersection=ie.numClipIntersection,we.vertexAlphas=ie.vertexAlphas,we.vertexTangents=ie.vertexTangents,we.toneMapping=ie.toneMapping}function fa(D,ie,we,ye,ue){ie.isScene!==!0&&(ie=$n),N.resetTextureUnits();let je=ie.fog,Tt=ye.isMeshStandardMaterial?ie.environment:null,st=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Yo,Ze=(ye.isMeshStandardMaterial?fe:R).get(ye.envMap||Tt),Ve=ye.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,rn=!!we.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Dt=!!we.morphAttributes.position,vn=!!we.morphAttributes.normal,Xn=!!we.morphAttributes.color,yi=Oa;ye.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(yi=P.toneMapping);let oi=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,zn=oi!==void 0?oi.length:0,Jt=St.get(ye),xi=y.state.lights;if(ot===!0&&(kt===!0||D!==L)){let Ui=D===L&&ye.id===B;lt.setState(ye,D,Ui)}let ri=!1;ye.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==xi.state.version||Jt.outputColorSpace!==st||ue.isBatchedMesh&&Jt.batching===!1||!ue.isBatchedMesh&&Jt.batching===!0||ue.isBatchedMesh&&Jt.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&Jt.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&Jt.instancing===!1||!ue.isInstancedMesh&&Jt.instancing===!0||ue.isSkinnedMesh&&Jt.skinning===!1||!ue.isSkinnedMesh&&Jt.skinning===!0||ue.isInstancedMesh&&Jt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Jt.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Jt.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Jt.instancingMorph===!1&&ue.morphTexture!==null||Jt.envMap!==Ze||ye.fog===!0&&Jt.fog!==je||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==lt.numPlanes||Jt.numIntersection!==lt.numIntersection)||Jt.vertexAlphas!==Ve||Jt.vertexTangents!==rn||Jt.morphTargets!==Dt||Jt.morphNormals!==vn||Jt.morphColors!==Xn||Jt.toneMapping!==yi||Jt.morphTargetsCount!==zn)&&(ri=!0):(ri=!0,Jt.__version=ye.version);let Hr=Jt.currentProgram;ri===!0&&(Hr=Si(ye,ie,ue));let Ys=!1,ki=!1,ds=!1,En=Hr.getUniforms(),fi=Jt.uniforms;if(xt.useProgram(Hr.program)&&(Ys=!0,ki=!0,ds=!0),ye.id!==B&&(B=ye.id,ki=!0),Ys||L!==D){xt.buffers.depth.getReversed()?(vt.copy(D.projectionMatrix),V1(vt),G1(vt),En.setValue(k,"projectionMatrix",vt)):En.setValue(k,"projectionMatrix",D.projectionMatrix),En.setValue(k,"viewMatrix",D.matrixWorldInverse);let Sr=En.map.cameraPosition;Sr!==void 0&&Sr.setValue(k,_n.setFromMatrixPosition(D.matrixWorld)),Ht.logarithmicDepthBuffer&&En.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&En.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),L!==D&&(L=D,ki=!0,ds=!0)}if(ue.isSkinnedMesh){En.setOptional(k,ue,"bindMatrix"),En.setOptional(k,ue,"bindMatrixInverse");let Ui=ue.skeleton;Ui&&(Ui.boneTexture===null&&Ui.computeBoneTexture(),En.setValue(k,"boneTexture",Ui.boneTexture,N))}ue.isBatchedMesh&&(En.setOptional(k,ue,"batchingTexture"),En.setValue(k,"batchingTexture",ue._matricesTexture,N),En.setOptional(k,ue,"batchingIdTexture"),En.setValue(k,"batchingIdTexture",ue._indirectTexture,N),En.setOptional(k,ue,"batchingColorTexture"),ue._colorsTexture!==null&&En.setValue(k,"batchingColorTexture",ue._colorsTexture,N));let Pi=we.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Bt.update(ue,we,Hr),(ki||Jt.receiveShadow!==ue.receiveShadow)&&(Jt.receiveShadow=ue.receiveShadow,En.setValue(k,"receiveShadow",ue.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(fi.envMap.value=Ze,fi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ie.environment!==null&&(fi.envMapIntensity.value=ie.environmentIntensity),ki&&(En.setValue(k,"toneMappingExposure",P.toneMappingExposure),Jt.needsLights&&da(fi,ds),je&&ye.fog===!0&&ut.refreshFogUniforms(fi,je),ut.refreshMaterialUniforms(fi,ye,he,et,y.state.transmissionRenderTarget[D.id]),uc.upload(k,Zs(Jt),fi,N)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(uc.upload(k,Zs(Jt),fi,N),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&En.setValue(k,"center",ue.center),En.setValue(k,"modelViewMatrix",ue.modelViewMatrix),En.setValue(k,"normalMatrix",ue.normalMatrix),En.setValue(k,"modelMatrix",ue.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let Ui=ye.uniformsGroups;for(let Sr=0,Ro=Ui.length;Sr<Ro;Sr++){let Ks=Ui[Sr];oe.update(Ks,Hr),oe.bind(Ks,Hr)}}return Hr}function da(D,ie){D.ambientLightColor.needsUpdate=ie,D.lightProbe.needsUpdate=ie,D.directionalLights.needsUpdate=ie,D.directionalLightShadows.needsUpdate=ie,D.pointLights.needsUpdate=ie,D.pointLightShadows.needsUpdate=ie,D.spotLights.needsUpdate=ie,D.spotLightShadows.needsUpdate=ie,D.rectAreaLights.needsUpdate=ie,D.hemisphereLights.needsUpdate=ie}function Cr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(D,ie,we){St.get(D.texture).__webglTexture=ie,St.get(D.depthTexture).__webglTexture=we;let ye=St.get(D);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=we===void 0,ye.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ie){let we=St.get(D);we.__webglFramebuffer=ie,we.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(D,ie=0,we=0){X=D,W=ie,J=we;let ye=!0,ue=null,je=!1,Tt=!1;if(D){let Ze=St.get(D);if(Ze.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(k.FRAMEBUFFER,null),ye=!1;else if(Ze.__webglFramebuffer===void 0)N.setupRenderTarget(D);else if(Ze.__hasExternalTextures)N.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Dt=D.depthTexture;if(Ze.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(D.width!==Dt.image.width||D.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(D)}}let Ve=D.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Tt=!0);let rn=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(rn[ie])?ue=rn[ie][we]:ue=rn[ie],je=!0):D.samples>0&&N.useMultisampledRTT(D)===!1?ue=St.get(D).__webglMultisampledFramebuffer:Array.isArray(rn)?ue=rn[we]:ue=rn,Q.copy(D.viewport),G.copy(D.scissor),me=D.scissorTest}else Q.copy(Ct).multiplyScalar(he).floor(),G.copy(Wt).multiplyScalar(he).floor(),me=Bn;if(xt.bindFramebuffer(k.FRAMEBUFFER,ue)&&ye&&xt.drawBuffers(D,ue),xt.viewport(Q),xt.scissor(G),xt.setScissorTest(me),je){let Ze=St.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ze.__webglTexture,we)}else if(Tt){let Ze=St.get(D.texture),Ve=ie||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,we||0,Ve)}B=-1},this.readRenderTargetPixels=function(D,ie,we,ye,ue,je,Tt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(st=st[Tt]),st){xt.bindFramebuffer(k.FRAMEBUFFER,st);try{let Ze=D.texture,Ve=Ze.format,rn=Ze.type;if(!Ht.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(rn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=D.width-ye&&we>=0&&we<=D.height-ue&&k.readPixels(ie,we,ye,ue,Nt.convert(Ve),Nt.convert(rn),je)}finally{let Ze=X!==null?St.get(X).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,ie,we,ye,ue,je,Tt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(st=st[Tt]),st){let Ze=D.texture,Ve=Ze.format,rn=Ze.type;if(!Ht.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(rn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=D.width-ye&&we>=0&&we<=D.height-ue){xt.bindFramebuffer(k.FRAMEBUFFER,st);let Dt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.bufferData(k.PIXEL_PACK_BUFFER,je.byteLength,k.STREAM_READ),k.readPixels(ie,we,ye,ue,Nt.convert(Ve),Nt.convert(rn),0);let vn=X!==null?St.get(X).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,vn);let Xn=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await H1(k,Xn,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Dt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,je),k.deleteBuffer(Dt),k.deleteSync(Xn),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ie=null,we=0){D.isTexture!==!0&&(ol("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,D=arguments[1]);let ye=Math.pow(2,-we),ue=Math.floor(D.image.width*ye),je=Math.floor(D.image.height*ye),Tt=ie!==null?ie.x:0,st=ie!==null?ie.y:0;N.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,we,0,0,Tt,st,ue,je),xt.unbindTexture()};let br=k.createFramebuffer(),Ao=k.createFramebuffer();this.copyTextureToTexture=function(D,ie,we=null,ye=null,ue=0,je=null){D.isTexture!==!0&&(ol("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,D=arguments[1],ie=arguments[2],je=arguments[3]||0,we=null),je===null&&(ue!==0?(ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),je=ue,ue=0):je=0);let Tt,st,Ze,Ve,rn,Dt,vn,Xn,yi,oi=D.isCompressedTexture?D.mipmaps[je]:D.image;if(we!==null)Tt=we.max.x-we.min.x,st=we.max.y-we.min.y,Ze=we.isBox3?we.max.z-we.min.z:1,Ve=we.min.x,rn=we.min.y,Dt=we.isBox3?we.min.z:0;else{let Pi=Math.pow(2,-ue);Tt=Math.floor(oi.width*Pi),st=Math.floor(oi.height*Pi),D.isDataArrayTexture?Ze=oi.depth:D.isData3DTexture?Ze=Math.floor(oi.depth*Pi):Ze=1,Ve=0,rn=0,Dt=0}ye!==null?(vn=ye.x,Xn=ye.y,yi=ye.z):(vn=0,Xn=0,yi=0);let zn=Nt.convert(ie.format),Jt=Nt.convert(ie.type),xi;ie.isData3DTexture?(N.setTexture3D(ie,0),xi=k.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(N.setTexture2DArray(ie,0),xi=k.TEXTURE_2D_ARRAY):(N.setTexture2D(ie,0),xi=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ie.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ie.unpackAlignment);let ri=k.getParameter(k.UNPACK_ROW_LENGTH),Hr=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ys=k.getParameter(k.UNPACK_SKIP_PIXELS),ki=k.getParameter(k.UNPACK_SKIP_ROWS),ds=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,oi.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oi.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),k.pixelStorei(k.UNPACK_SKIP_ROWS,rn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Dt);let En=D.isDataArrayTexture||D.isData3DTexture,fi=ie.isDataArrayTexture||ie.isData3DTexture;if(D.isDepthTexture){let Pi=St.get(D),Ui=St.get(ie),Sr=St.get(Pi.__renderTarget),Ro=St.get(Ui.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Sr.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let Ks=0;Ks<Ze;Ks++)En&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.get(D).__webglTexture,ue,Dt+Ks),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.get(ie).__webglTexture,je,yi+Ks)),k.blitFramebuffer(Ve,rn,Tt,st,vn,Xn,Tt,st,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ue!==0||D.isRenderTargetTexture||St.has(D)){let Pi=St.get(D),Ui=St.get(ie);xt.bindFramebuffer(k.READ_FRAMEBUFFER,br),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ao);for(let Sr=0;Sr<Ze;Sr++)En?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pi.__webglTexture,ue,Dt+Sr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pi.__webglTexture,ue),fi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ui.__webglTexture,je,yi+Sr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ui.__webglTexture,je),ue!==0?k.blitFramebuffer(Ve,rn,Tt,st,vn,Xn,Tt,st,k.COLOR_BUFFER_BIT,k.NEAREST):fi?k.copyTexSubImage3D(xi,je,vn,Xn,yi+Sr,Ve,rn,Tt,st):k.copyTexSubImage2D(xi,je,vn,Xn,Ve,rn,Tt,st);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fi?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(xi,je,vn,Xn,yi,Tt,st,Ze,zn,Jt,oi.data):ie.isCompressedArrayTexture?k.compressedTexSubImage3D(xi,je,vn,Xn,yi,Tt,st,Ze,zn,oi.data):k.texSubImage3D(xi,je,vn,Xn,yi,Tt,st,Ze,zn,Jt,oi):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,je,vn,Xn,Tt,st,zn,Jt,oi.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,je,vn,Xn,oi.width,oi.height,zn,oi.data):k.texSubImage2D(k.TEXTURE_2D,je,vn,Xn,Tt,st,zn,Jt,oi);k.pixelStorei(k.UNPACK_ROW_LENGTH,ri),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Hr),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ys),k.pixelStorei(k.UNPACK_SKIP_ROWS,ki),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ds),je===0&&ie.generateMipmaps&&k.generateMipmap(xi),xt.unbindTexture()},this.copyTextureToTexture3D=function(D,ie,we=null,ye=null,ue=0){return D.isTexture!==!0&&(ol("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,ye=arguments[1]||null,D=arguments[2],ie=arguments[3],ue=arguments[4]||0),ol('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ie,we,ye,ue)},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&N.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){W=0,J=0,X=null,xt.reset(),ai.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=ti._getUnpackColorSpace()}};var Ed={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ss=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qS=new nl(-1,1,1,-1,0,1),lm=class extends si{constructor(){super(),this.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ni([0,2,0,0,2,0],2))}},XS=new lm,wo=class{constructor(e){this._mesh=new On(XS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var dc=class extends Ss{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Va.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Du=class extends Ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},wd=class extends Ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Td=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new at);this._width=n.width,this._height=n.height,t=new tr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dc(Ed),this.copyPass.material.blending=Xs,this.clock=new il}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Du!==void 0&&(a instanceof Du?n=!0:a instanceof wd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ad=class extends Ss{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new cn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Ev={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new cn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var pc=class i extends Ss{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new at(e.x,e.y):new at(256,256),this.clearColor=new cn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tr(s,a,{type:kr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new tr(s,a,{type:kr});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let x=new tr(s,a,{type:kr});x.texture.name="UnrealBloomPass.v"+g,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),s=Math.round(s/2),a=Math.round(a/2)}let o=Ev;this.highPassUniforms=Va.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new at(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=Ed;this.copyUniforms=Va.clone(p.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Ps,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new cn,this.oldClearAlpha=1,this.basic=new zr,this.fsQuad=new wo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new at(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};pc.BlurDirectionX=new at(1,0);pc.BlurDirectionY=new at(0,1);var wv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rd=class extends Ss{constructor(){super();let e=wv;this.uniforms=Va.clone(e.uniforms),this.material=new xu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ti.getTransfer(this._outputColorSpace)===pi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Df?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mr={name:"Krumme",ort:"Stadtlohn",pfad:"krumme",spektrum:{"1":["#c98a4e",.45]},worte:{funke:"eure neue Website",fest:["Zeigen, was eine Krumme-K\xFCche <em>kann</em>.","Die sch\xF6nsten K\xFCchen <em>ganz oben</em>.","Echte <em>K\xFCchen</em> statt Musterbilder.","Die eigene <em>Schreinerei</em> zeigen.","<em>Material</em>, das man fast anfasst.","Auch in <em>Ahaus</em> und Vreden zu finden.","Zeigen, in welchen <em>H\xE4usern</em> sie stehen.","Schnell zum <em>Termin</em> im Studio.","Einen <em>Monteur</em> f\xFCrs Team finden.","Man soll die <em>Familie</em> dahinter sehen.","Von der Idee bis zur <em>Montage</em>.","Auf dem <em>Handy</em> genauso sch\xF6n."],versteckt:["Griffmulden statt <em>Griffe</em>.","<em>Keramik</em>, die man sp\xFCrt.","Stolz auf <em>Stadtlohn</em>.","Die <em>Ausstellung</em> zeigen.","K\xFCchen seit <em>1969</em>.","Die <em>3D-Planung</em> zeigen.","<em>Sonderma\xDFe</em> sind Alltag.","Nicht wie jedes <em>K\xFCchenstudio</em>.","Kunden kommen <em>wieder</em>.","<em>Landhaus</em> kann auch modern.","Marken, die man <em>kennt</em>.","W\xE4rme durch <em>Holz</em>.","Vom <em>Aufma\xDF</em> bis zur \xDCbergabe.","<em>Bewertungen</em> zeigen.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure besten K\xFCchen gro\xDF auf der Startseite.","Jede K\xFCche mit Ort, Material und Geschichte.","Die Schreinerei bekommt ihren eigenen Platz.","Keramik, Glas und Nussbaum ganz nah.","Eigene Seiten f\xFCr Ahaus, Vreden und Borken.","Eure K\xFCchen in den H\xE4usern von Engelshove.","Ein Knopf \xFCberall: Beratungstermin.","Bewerben in einer Minute, auch per WhatsApp."],allgemeineDazu:14},konzept:null,station:{breite:3.2,hinweis:"Scrollen: Die K\xFCche entsteht",schild:"F\xFCr Krumme inszeniert",mass:"Breite der Insel",leitText:"eure K\xFCchen, zum Greifen nah"},leit:["der Referenz Engelshove: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove","Golfclub Euregio"]};var Uu=new Z;function Ds(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),u=Math.PI/4;Uu.copy(e),Uu[n]=0,Uu.normalize();let c=.5*a/(a+o),p=1-Uu.angleTo(i)/u;return Math.sign(Uu[t])===1?p*c:o/(a+o)+c+c*(1-p)}var Cd=class extends oa{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Z,u=new Z,c=new Z(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,x=p.length/6,v=new Z,A=.5/r;for(let E=0,y=0;E<p.length;E+=3,y+=2)switch(o.fromArray(p,E),u.copy(o),u.x-=Math.sign(u.x)*A,u.y-=Math.sign(u.y)*A,u.z-=Math.sign(u.z)*A,u.normalize(),p[E+0]=c.x*Math.sign(o.x)+u.x*s,p[E+1]=c.y*Math.sign(o.y)+u.y*s,p[E+2]=c.z*Math.sign(o.z)+u.z*s,g[E+0]=u.x,g[E+1]=u.y,g[E+2]=u.z,Math.floor(E/x)){case 0:v.set(1,0,0),_[y+0]=Ds(v,u,"z","y",s,n),_[y+1]=1-Ds(v,u,"y","z",s,t);break;case 1:v.set(-1,0,0),_[y+0]=1-Ds(v,u,"z","y",s,n),_[y+1]=1-Ds(v,u,"y","z",s,t);break;case 2:v.set(0,1,0),_[y+0]=1-Ds(v,u,"x","z",s,e),_[y+1]=Ds(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),_[y+0]=1-Ds(v,u,"x","z",s,e),_[y+1]=1-Ds(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),_[y+0]=1-Ds(v,u,"x","y",s,e),_[y+1]=1-Ds(v,u,"y","x",s,t);break;case 5:v.set(0,0,-1),_[y+0]=Ds(v,u,"x","y",s,e),_[y+1]=1-Ds(v,u,"y","x",s,t);break}}};function Fu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,u=new si,c=0;for(let p=0;p<i.length;++p){let g=i[p],_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in g.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(g.attributes[x]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in g.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[x]===void 0&&(a[x]=[]),a[x].push(g.morphAttributes[x])}if(e){let x;if(t)x=g.index.count;else if(g.attributes.position!==void 0)x=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,x,p),c+=x}}if(t){let p=0,g=[];for(let _=0;_<i.length;++_){let x=i[_].index;for(let v=0;v<x.count;++v)g.push(x.getX(v)+p);p+=i[_].attributes.position.count}u.setIndex(g)}for(let p in s){let g=Tv(s[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let _=0;_<g;++_){let x=[];for(let A=0;A<a[p].length;++A)x.push(a[p][A][_]);let v=Tv(x);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(v)}}return u}function Tv(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let p=i[c];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*t}let a=new e(s),o=new tn(a,t,n),u=0;for(let c=0;c<i.length;++c){let p=i[c];if(p.isInterleavedBufferAttribute){let g=u/t;for(let _=0,x=p.count;_<x;_++)for(let v=0;v<t;v++){let A=p.getComponent(_,v);o.setComponent(_+g,v,A)}}else a.set(p.array,u);u+=p.count*t}return r!==void 0&&(o.gpuType=r),o}function Av(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,a=new Z,o=new Z,u=new Z;function c(A){let E=~~(A.x*n),y=~~(A.y*n),q=~~(A.z*n);return`${E},${y},${q}`}let p=i.index?i.toNonIndexed():i,g=p.attributes.position,_={};for(let A=0,E=g.count/3;A<E;A++){let y=3*A,q=r[0].fromBufferAttribute(g,y+0),U=r[1].fromBufferAttribute(g,y+1),P=r[2].fromBufferAttribute(g,y+2);s.subVectors(P,U),a.subVectors(q,U);let ee=new Z().crossVectors(s,a).normalize();for(let W=0;W<3;W++){let J=r[W],X=c(J);X in _||(_[X]=[]),_[X].push(ee)}}let x=new Float32Array(g.count*3),v=new tn(x,3,!1);for(let A=0,E=g.count/3;A<E;A++){let y=3*A,q=r[0].fromBufferAttribute(g,y+0),U=r[1].fromBufferAttribute(g,y+1),P=r[2].fromBufferAttribute(g,y+2);s.subVectors(P,U),a.subVectors(q,U),o.crossVectors(s,a).normalize();for(let ee=0;ee<3;ee++){let W=r[ee],J=c(W),X=_[J];u.set(0,0,0);for(let B=0,L=X.length;B<L;B++){let Q=X[B];o.dot(Q)>t&&u.add(Q)}u.normalize(),v.setXYZ(y+ee,u.x,u.y,u.z)}}return p.setAttribute("normal",v),p}var To=Math.PI/180,Es=Math.PI,cm=12.6,mc=i=>i/cm,Nu=8.5,Pd=.4,gn={l:3.2,t:1.2,h:.93,platte:.012,sockel:.09},Rv=21,Gi={an:[.6,1.75],stein:[1.5,2.7],raum:[3.25,3.75],hub:[3.78,4.55],hahn:[4.45,4.8],zug:[4.75,5.4],theke:[5.3,6.15],tisch:[5.5,6.1],dunkel:[9.5,10],fort:[10.3,10.7],gluehen:[11,11.35],schmilzt:[11.3,11.6],erlischt:[11.5,11.85],raus:[11.9,12.6]},Id=null,YS=[[.6,104,0,8.41,0,Id,.93],[1.5,100,0,5.8,0,Id,.93],[2.7,86,0,4.5,0,1.6,.93],[3.5,68,30,5,0,1.6,.8],[4.6,46,82,4.7,.05,1.55,.6],[5.6,30,120,4.6,.2,1.5,.5],[6.5,17,140,3.7,.25,1.45,.45],[7.9,17.5,142,3.55,.25,1.45,.45],[9.35,24,150,5.6,.4,1.5,.4],[10.4,42,235,5.7,.1,1.6,.55],[11.3,72,320,6,0,1.6,.8],[11.9,92,352,6.8,0,1.6,.93],[12.6,104,360,8.41,0,Id,.93]],Ld={weg:cm,laenge:Rv,zone:[Nu,Nu+Pd+gn.l+.3],breite:gn.t,leit:2,licht:[[0,0],[mc(.55),2.6],[mc(.95),6.6],[mc(Gi.stein[0]),Nu+Pd],[mc(Gi.stein[1]),Nu+Pd+gn.l],[mc(3.4),14.6],[mc(11.85),15],[1,Rv]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:u,LEICHT:c,KUNDE:p,spektrum:g,param:_}=i,x=p.station||{},v=_&&_.get("kk")?_.get("kk").split("_").map(Number):null,A=u+Nu+Pd,E=-.045,y=E-gn.h,q=(H,j,le)=>H+(j-H)*le,U=(H,j,le)=>new Z(H,j,le),P=(H,j)=>r(H[0],H[1],j);function ee(H,j){let le=H.length,Te=H.map($e=>$e[0]),Re=H.map($e=>$e[j]),de=[],xe=new Array(le);for(let $e=0;$e<le-1;$e++)de.push((Re[$e+1]-Re[$e])/(Te[$e+1]-Te[$e]));xe[0]=0,xe[le-1]=0;for(let $e=1;$e<le-1;$e++)xe[$e]=de[$e-1]*de[$e]<=0?0:2*de[$e-1]*de[$e]/(de[$e-1]+de[$e]);return $e=>{if($e<=Te[0])return Re[0];if($e>=Te[le-1])return Re[le-1];let Yt=0;for(;$e>Te[Yt+1];)Yt++;let un=Te[Yt+1]-Te[Yt],sn=($e-Te[Yt])/un,Pn=sn*sn,jn=Pn*sn;return(2*jn-3*Pn+1)*Re[Yt]+(jn-2*Pn+sn)*un*xe[Yt]+(-2*jn+3*Pn)*Re[Yt+1]+(jn-Pn)*un*xe[Yt+1]}}let W=[1,2,3,4,5,6].map(H=>ee(YS.map(j=>j.map(le=>le===Id?1.6:le)),H)),J=23,X=()=>(J=J*16807%2147483647,J/2147483647);function B(H,j,le,Te){let Re=document.createElement("canvas");Re.width=H,Re.height=j,le(Re.getContext("2d"),H,j);let de=new au(Re);return Te!==!1&&(de.colorSpace=Hi),de.anisotropy=8,de}function L(){let H=new $o,j=new yo(60,40,24),le=j.attributes.position,Te=new Float32Array(le.count*3);for(let $e=0;$e<le.count;$e++){let Yt=le.getZ($e)/60,un=r(-.1,.9,Yt),sn=Math.exp(-Math.pow(Yt/.22,2));Te[$e*3]=.012+un*.085+sn*.035,Te[$e*3+1]=.012+un*.075+sn*.034,Te[$e*3+2]=.014+un*.062+sn*.04}j.setAttribute("color",new tn(Te,3)),H.add(new On(j,new zr({vertexColors:!0,side:nr,toneMapped:!1})));let Re=($e,Yt,un,sn,Pn,jn,Hn,_i,Ei)=>{let Fi=new On(new Ki($e,Yt),new zr({color:new cn(un,sn,Pn),side:zi,toneMapped:!1}));Fi.position.set(jn,Hn,_i),Fi.up.set(0,Ei?1:0,Ei?0:1),Fi.lookAt(0,0,0),H.add(Fi)};Re(5.2,5,2,1.8,1.5,.9,1.5,16,!0),Re(5.2,5,2,1.8,1.5,.9,-5,16,!0),[-13,-6.5,0,6.5,13].forEach($e=>Re(5.2,8,.42,.45,.5,22,$e,5)),Re(17,9,3.3,3,2.6,-13,-17,5),Re(11,8,2,1.85,1.6,12,17,5),Re(10,8,1.9,1.7,1.4,-16,15,9),Re(9,7,1.5,1.45,1.4,3,-22,6);let de=new hc(n),xe=de.fromScene(H,.025);return de.dispose(),H.traverse($e=>{$e.geometry&&$e.geometry.dispose(),$e.material&&$e.material.dispose()}),xe.texture}let Q=L(),G=new rc(16771538,0),me=new rc(13622527,0),Me=new bu(12167314,2762274,0),ke=new tl(16770760,0,9,1.6),ve=new tl(16763274,0,6,1.8),et=new tl(16767406,0,3.2,1.6),he=U(-.42,.5,.76).normalize();me.position.set(.8,-.5,.45),Me.position.set(0,0,1),[G,G.target,me,Me].forEach(H=>e.add(H));let Mt=!c;if(Mt){n.shadowMap.enabled=!0,n.shadowMap.type=bf,G.castShadow=!0;let H=G.shadow;H.mapSize.set(2048,2048),H.bias=-4e-4,H.normalBias=.012,H.radius=3.5,H.autoUpdate=!1;let j=H.camera;j.left=-6,j.right=6,j.top=6,j.bottom=-6,j.near=2,j.far=30,j.updateProjectionMatrix()}n.localClippingEnabled=!0;let ht=new Nr(U(0,-1,0),1e6),Ct=new Nr(U(0,1,0),0),Wt={p:{mats:[],koerper:[],vor:[],wert:-1},r:{mats:[],koerper:[],vor:[],wert:-1},b:{mats:[],koerper:[],vor:[],wert:-1},d:{mats:[],koerper:[],vor:[],wert:-1}},Bn=(H,j,le)=>(j.envMap=Q,j.envMapIntensity=le??1,j.transparent=!0,Wt[H].mats.push(j),j),Se=(H,j,le,Te,Re)=>Bn(H,new ka({color:j,roughness:le,metalness:Te||0}),Re),ot=(H,j,le,Te,Re)=>Bn(H,c?new ka({color:j,roughness:le,metalness:0}):new _u({color:j,roughness:le,metalness:0,clearcoat:Re??.5,clearcoatRoughness:.12}),Te),kt=H=>{let j=new zr({color:0,transparent:!0});return Wt[H].mats.push(j),j},vt=new zr({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),Lt=(function(){let H=c?1024:2048,j=c?256:512,le=(xe,$e)=>{let Yt=xe.createLinearGradient(0,0,0,j);Yt.addColorStop(0,$e?"#7b7b7b":"#674732"),Yt.addColorStop(.35,$e?"#8a8a8a":"#735039"),Yt.addColorStop(.7,$e?"#787878":"#61422d"),Yt.addColorStop(1,$e?"#858585":"#6d4c37"),xe.fillStyle=Yt,xe.fillRect(0,0,H,j);for(let un=0;un<46;un++){let sn=X()*j,Pn=j*(.02+.09*X()),jn=X()<.6;xe.fillStyle=$e?jn?"rgba(40,40,40,.16)":"rgba(200,200,200,.12)":jn?"rgba(52,30,16,.13)":"rgba(168,118,74,.10)",xe.beginPath();let Hn=-20,_i=sn;xe.moveTo(Hn,_i);let Ei=X()*9,Fi=j*(.004+.02*X()),Er=.002+.004*X();for(;Hn<=H+20;Hn+=24)xe.lineTo(Hn,sn+Math.sin(Hn*Er+Ei)*Fi+Math.sin(Hn*Er*2.7+Ei*2)*Fi*.35);for(Hn=H+20;Hn>=-20;Hn-=24)xe.lineTo(Hn,sn+Pn*(.6+.4*Math.sin(Hn*Er*.7+Ei))+Math.sin(Hn*Er+Ei+.4)*Fi);xe.closePath(),xe.fill()}for(let un=0;un<7;un++){let sn=X()*H,Pn=X()*j,jn=H*(.08+.12*X()),Hn=j*(.05+.07*X());for(let _i=1;_i<9;_i++)xe.strokeStyle=$e?"rgba(30,30,30,"+(.05+.05*X()).toFixed(3)+")":"rgba(44,24,12,"+(.07+.08*X()).toFixed(3)+")",xe.lineWidth=1+X()*2.4,xe.beginPath(),xe.ellipse(sn,Pn,jn*_i/8,Hn*_i/8,0,Es*.5,Es*1.5),xe.stroke()}for(let un=0;un<(c?900:2400);un++){let sn=X()*j,Pn=X()*H,jn=H*(.03+.2*X()),Hn=X()<.62,_i=(.04+.1*X()).toFixed(3);xe.strokeStyle=$e?Hn?"rgba(20,20,20,"+_i+")":"rgba(235,235,235,"+_i+")":Hn?"rgba(38,20,10,"+_i+")":"rgba(196,144,96,"+_i+")",xe.lineWidth=.6+X()*1.3,xe.beginPath(),xe.moveTo(Pn,sn),xe.bezierCurveTo(Pn+jn*.33,sn+(X()-.5)*5,Pn+jn*.66,sn+(X()-.5)*5,Pn+jn,sn+(X()-.5)*4),xe.stroke()}for(let un=0;un<(c?2500:8e3);un++){let sn=X()*H,Pn=X()*j;xe.fillStyle=$e?"rgba(10,10,10,.22)":"rgba(30,16,8,.28)",xe.fillRect(sn,Pn,2+X()*7,1)}},Te=J,Re=B(H,j,xe=>le(xe,!1));J=Te;let de=B(H,j,xe=>le(xe,!0),!1);return[Re,de].forEach(xe=>{xe.wrapS=xe.wrapT=Yl}),{farbe:Re,hoehe:de}})(),_n=H=>Bn(H,new ka({map:Lt.farbe,bumpMap:Lt.hoehe,bumpScale:c?.6:.9,roughness:.62,metalness:0,color:15130070}),.4),dn=B(c?1024:2048,c?1024:2048,(H,j)=>{let le=j/4;H.fillStyle="#b9b3aa",H.fillRect(0,0,j,j);for(let Te=0;Te<4;Te++)for(let Re=0;Re<4;Re++){let de=178+Math.round(X()*7);H.fillStyle="rgb("+(de+5)+","+(de+1)+","+(de-6)+")",H.fillRect(Te*le,Re*le,le,le)}for(let Te=0;Te<260;Te++){let Re=X()*j,de=X()*j,xe=j*(.08+.2*X()),$e=H.createRadialGradient(Re,de,0,Re,de,xe),Yt=X()<.5;$e.addColorStop(0,Yt?"rgba(214,208,198,.035)":"rgba(120,114,106,.035)"),$e.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=$e,H.fillRect(Re-xe,de-xe,2*xe,2*xe)}for(let Te=0;Te<9e3;Te++)H.fillStyle=X()<.5?"rgba(90,86,80,.05)":"rgba(235,230,222,.05)",H.fillRect(X()*j,X()*j,1+X()*2,1+X()*2);H.strokeStyle="rgba(112,107,100,.85)",H.lineWidth=Math.max(1.5,j/900);for(let Te=0;Te<=4;Te++)H.beginPath(),H.moveTo(Te*le,0),H.lineTo(Te*le,j),H.stroke(),H.beginPath(),H.moveTo(0,Te*le),H.lineTo(j,Te*le),H.stroke()});dn.wrapS=dn.wrapT=Zl;let $n=B(128,128,(H,j)=>{let le=H.createRadialGradient(j/2,j/2,0,j/2,j/2,j/2);le.addColorStop(0,"rgba(255,255,255,1)"),le.addColorStop(.25,"rgba(255,255,255,.35)"),le.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=le,H.fillRect(0,0,j,j)}),He=B(128,128,(H,j)=>{let le=H.createRadialGradient(j/2,j/2,j*.12,j/2,j/2,j/2);le.addColorStop(0,"rgba(0,0,0,.9)"),le.addColorStop(.55,"rgba(0,0,0,.5)"),le.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=le,H.fillRect(0,0,j,j)}),_e={};_e.p={keramik:Se("p","#2b2b2d",.58,0,1),kochfeld:Se("p","#050506",.5,0,.25),becken:Se("p","#3a3c40",.34,.85,.8),weiss:Se("p","#a9a7a2",.5,0,.35),dunkel:Se("p","#0b0b0c",.8,0,.3)},_e.r={keramik:Se("r","#2b2b2d",.58,0,1),glas:Se("r","#313236",.34,0,1.05),korpus:Se("r","#0c0c0d",.8,0,.35),mulde:Se("r","#050506",.9,0,.2),lippe:Se("r","#4a4c50",.4,.2,.9),stahl:Se("r","#a3a7ae",.3,1,.6),grafit:Se("r","#1b1c1f",.14,.1,1.1),alu:Se("r","#1d1e21",.45,.7,.8),scheibe:Se("r","#030405",.3,0,.7),kupfer:Se("r","#4e3828",.4,.8,.7),birne:kt("r"),kasten:Se("r","#2e2f33",.55,.1,.6),boden:null,innen:Se("r","#4b4744",.6,0,.5),led:kt("r"),feld:kt("r"),spot:kt("r"),rahmen:Se("r","#b9bcc1",.32,1,.9)};let k=new Nr(U(0,0,1),0);_e.k={glas:Se("r","#313236",.34,0,1.05),korpus:Se("r","#0c0c0d",.8,0,.35),mulde:Se("r","#050506",.9,0,.2),lippe:Se("r","#4a4c50",.4,.2,.9),stahl:Se("r","#a3a7ae",.3,1,.6),kasten:Se("r","#2e2f33",.55,.1,.6)},Object.keys(_e.k).forEach(H=>{_e.k[H].clippingPlanes=[k]}),_e.d={feld:kt("d"),spot:kt("d"),rahmen:Se("d","#b9bcc1",.32,1,.9),kupfer:Se("d","#4e3828",.4,.8,.7),birne:kt("d"),kabel:Se("d","#0c0c0d",.8,0,.35)},_e.b={nuss:_n("b"),leder:Se("b","#1f1612",.7,0,.2),chrom:Se("b","#d9dbdf",.12,1,1)},[_e.p.keramik,_e.p.kochfeld,_e.p.becken,_e.p.weiss,_e.p.dunkel].forEach(H=>{H.clippingPlanes=[Ct,ht]});let $t=[],it=U(0,0,0),Ht=new Bi,xt=new $r,Vt=U(1,1,1),St=new gi;function N(H,j,le,Te,Re){let de=new us;return de.position.set(le||0,-(Te||0),Re||0),de.userData.teile=new Map,de.userData.f=j,H.add(de),$t.push(de),de}function R(H,j,le,Te,Re,de,xe,$e,Yt){let un=j.index?j.toNonIndexed():j;for(let Pn in un.attributes)Pn!=="position"&&Pn!=="normal"&&Pn!=="uv"&&un.deleteAttribute(Pn);un.applyMatrix4(St.compose(it.set(Te||0,-(Re||0),de||0),Ht.setFromEuler(xt.set(xe||0,$e||0,Yt||0)),Vt));let sn=H.userData.teile.get(le);return sn||H.userData.teile.set(le,sn=[]),sn.push(un),un}let fe=new Map,Be=H=>{let j=H.clippingPlanes&&H.clippingPlanes[0];if(!j)return vt;let le=fe.get(j);return le||(le=vt.clone(),le.clippingPlanes=H.clippingPlanes,fe.set(j,le)),le};function ze(H,j,le,Te,Re){let de=new On(j,le);de.renderOrder=Re||40,de.castShadow=de.receiveShadow=Mt,H.add(de),Wt[Te].koerper.push(de);let xe=new On(j,Be(le));return xe.visible=!1,xe.renderOrder=39,H.add(xe),Wt[Te].vor.push(xe),de}function Oe(){$t.forEach(H=>{H.userData.teile&&(H.userData.teile.forEach((j,le)=>{let Te=j.length>1?Fu(j,!1):j[0];j.length>1&&j.forEach(Re=>Re.dispose()),ze(H,Te,le,H.userData.f)}),H.userData.teile=null)})}let _t=(H,j,le,Te,Re)=>new Cd(H,j,le,Re??(c?1:2),Te??.002),ut=(H,j,le)=>new xo(H,H,j,le||20).rotateX(Es/2),wt=(H,j,le)=>new xo(H,H,j,le||16),Ln=(H,j,le)=>new xo(H,H,j,le||16).rotateZ(Es/2),lt=H=>Av(H,.6);function Gt(H,j,le,Te,Re,de){let xe=de||new _o;return xe.moveTo(H+Re,j),xe.lineTo(le-Re,j),xe.quadraticCurveTo(le,j,le,j+Re),xe.lineTo(le,Te-Re),xe.quadraticCurveTo(le,Te,le-Re,Te),xe.lineTo(H+Re,Te),xe.quadraticCurveTo(H,Te,H,Te-Re),xe.lineTo(H,j+Re),xe.quadraticCurveTo(H,j,H+Re,j),xe}function qt(H,j,le){let Te=H.index?H.toNonIndexed():H,Re=Te.attributes.position,de=Te.attributes.normal,xe=new Float32Array(Re.count*2),$e=2.6,Yt=.62,un=le||0;for(let sn=0;sn<Re.count;sn++){let Pn=Re.getX(sn),jn=Re.getY(sn),Hn=Re.getZ(sn),_i=Math.abs(de.getX(sn)),Ei=Math.abs(de.getY(sn)),Fi=Math.abs(de.getZ(sn)),Er,wr;j==="z"?(Er=Hn,wr=_i>=Ei?jn:Pn,Fi>_i&&Fi>Ei&&(Er=Pn*.25,wr=jn)):(Er=jn,wr=Fi>=_i?Pn:Hn+.31,Ei>_i&&Ei>Fi&&(Er=Pn*.22+Hn*.5,wr=Hn)),xe[sn*2]=Er/$e+un,xe[sn*2+1]=wr/Yt+un*.7}return Te.setAttribute("uv",new tn(xe,2)),Te}let Bt=new us;Bt.position.set(o,-A,y),Bt.visible=!1,e.add(Bt),Bt.add(ke,ve);let ft=N(Bt,"p",0,0,0),Cn=gn.t/2,Nt={u0:2.14,u1:2.66,x0:-.44,x1:-.04,tief:.2};{let H=Gt(-Cn-.004,-gn.l-.004,Cn+.004,.004,.003);H.holes.push(Gt(Nt.x0,-Nt.u1,Nt.x1,-Nt.u0,.018,new Jo));let j=new jo(H,{depth:gn.platte-.002,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:1,curveSegments:6});j.translate(0,0,gn.h-gn.platte+.001),R(ft,lt(j),_e.p.keramik,0,0,0);let le=(Nt.x0+Nt.x1)/2,Te=(Nt.u0+Nt.u1)/2,Re=Nt.x1-Nt.x0,de=Nt.u1-Nt.u0,xe=gn.h-gn.platte,$e=.012;R(ft,_t(Re+.02,de+.02,$e,.002,1),_e.p.becken,le,Te,xe-Nt.tief),[[le,Nt.u0-$e/2,Re+.02,$e],[le,Nt.u1+$e/2,Re+.02,$e]].forEach(Yt=>R(ft,_t(Yt[2],Yt[3],Nt.tief,.002,1),_e.p.becken,Yt[0],Yt[1],xe-Nt.tief/2)),[[Nt.x0-$e/2,Te],[Nt.x1+$e/2,Te]].forEach(Yt=>R(ft,_t($e,de+.04,Nt.tief,.002,1),_e.p.becken,Yt[0],Yt[1],xe-Nt.tief/2)),R(ft,ut(.045,.004,24),_e.p.dunkel,le,Te,xe-Nt.tief+.008),R(ft,_t(.52,.9,.003,.001,1),_e.p.kochfeld,-.2,.7,gn.h+.0012),R(ft,ut(.052,.006,28),_e.p.weiss,.3,2.1,gn.h+.002)}let ai=(function(){let j=[],le=new cn,Te=0;for(let Re=0;Re<7;Re++)j.push(Re===2?2.4:1),Te+=j[Re];return B(512,4,(Re,de,xe)=>{let $e=0;for(let Yt=0;Yt<7;Yt++){g(Yt/6,le);let un=j[Yt]/Te*de;Re.fillStyle="#"+le.clone().convertLinearToSRGB().getHexString(),Re.fillRect(Math.floor($e),0,Math.ceil(un)+1,xe),$e+=un}})})();ai.wrapS=ai.wrapT=ra,ai.anisotropy=1;let oe={uVorn:{value:0},uAn:{value:0},uHinten:{value:-9},uAn2:{value:0},uAn3:{value:0},uFarben:{value:ai}},dt=new On(new Ki(gn.t+.008,gn.l+.008),new In({transparent:!0,blending:Ps,depthWrite:!1,depthTest:!0,uniforms:oe,vertexShader:"varying vec2 vUv; varying float vU; void main() { vUv = uv; vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uVorn, uAn, uHinten, uAn2, uAn3; uniform sampler2D uFarben; varying vec2 vUv; varying float vU;
        void main() { float d = uVorn - vU, e = vU - uHinten; if (d < 0.0 || e < 0.0) discard; vec3 f = texture2D(uFarben, vec2(vUv.x, .5)).rgb;
          vec3 ganz = f * 1.15 * uAn3;      /* beim Hinausfahren leuchtet die ganze Platte gleichm\xE4\xDFig, wie die B\xE4nder darunter: Wird der Stein durchsichtig, bleibt genau dieses Licht */
          float glut = exp(-d / .62) * 1.25 + exp(-d / .09) * 1.1; vec3 c = (f * glut + vec3(1.0, .97, .9) * exp(-d / .03) * 1.6) * uAn;
          c += (f * (exp(-e / .7) * 1.3 + exp(-e / .1) * 1.1) + vec3(1.0, .97, .9) * exp(-e / .03) * 1.6) * uAn2;      /* beim Schmelzen gl\xFCht die Kante, an der der Stein wieder Licht wird */
          gl_FragColor = vec4(clamp(c + ganz, 0.0, 20.0), 1.0); }`}));dt.geometry.translate(0,-gn.l/2,0),dt.position.set(0,0,gn.h+.004),dt.renderOrder=47.5,dt.visible=!1,Bt.add(dt);let Ie=new On(new Ki(.52,.9),new zr({transparent:!0,opacity:0,depthWrite:!1,clippingPlanes:[Ct,ht],map:B(256,512,(H,j,le)=>{H.clearRect(0,0,j,le),H.strokeStyle="rgba(150,152,158,.55)",H.lineWidth=1.5,[[.3,.2,.16],[.3,.56,.16],[.72,.22,.12],[.72,.52,.15]].forEach(Te=>{H.beginPath(),H.arc(Te[0]*j,Te[1]*le,Te[2]*j,0,Es*2),H.stroke()}),H.fillStyle="rgba(150,152,158,.5)";for(let Te=0;Te<7;Te++)H.fillRect(j*(.2+Te*.09),le*.9,j*.05,2)})}));Ie.position.set(-.2,-.7,gn.h+.0031),Ie.renderOrder=41,Bt.add(Ie);let We=N(Bt,"r",0,0,0),pt=gn.h-gn.platte-gn.sockel,bt=gn.sockel+pt/2,Et=.019,ii=.003;R(We,_t(gn.t-.12,gn.l-.1,gn.sockel,.002,1),_e.k.korpus,0,gn.l/2,gn.sockel/2),R(We,_t(gn.t-2*Et-.004,gn.l-2*Et-.004,pt-.004,.002,1),_e.k.korpus,0,gn.l/2,bt),[0+Et/2,gn.l-Et/2].forEach(H=>R(We,_t(gn.t,Et,pt,.0025),_e.k.glas,0,H,bt)),R(We,_t(Et,gn.l-2*Et-2*ii,pt,.0025),_e.k.glas,Cn-Et/2,gn.l/2,bt);let vi=[[Et+ii,1.2,3],[1.2,1.8,1],[1.8,2.6,3],[2.6,gn.l-Et-ii,3]],Wn=[.135,(pt-.135)/2,(pt-.135)/2],Di=[];vi.forEach((H,j)=>{let le=H[0]+(j?ii/2:0),Te=H[1]-(j<3?ii/2:0),Re=Te-le,de=(le+Te)/2,xe=gn.sockel+pt;(H[2]===1?[pt]:Wn).forEach(($e,Yt)=>{let un=$e-ii,sn=xe-$e/2;xe-=$e;let Pn=N(We,"r",-Cn+Et/2,de,sn);if(R(Pn,_t(Et,Re,un,.0025),_e.k.glas,0,0,0),H[2]===1)R(Pn,wt(.008,Re-.08,14),_e.k.stahl,-Et/2-.034,0,un/2-.05),[-1,1].forEach(jn=>R(Pn,Ln(.006,.034,10),_e.k.stahl,-Et/2-.017,jn*(Re/2-.09),un/2-.05));else{let jn=un/2-.034;R(Pn,_t(.004,.15,.024,.0019,2),_e.k.mulde,-Et/2+.0012,0,jn),R(Pn,_t(.004,.146,.004,.0015,1),_e.k.lippe,-Et/2+6e-4,0,jn-.0125),R(Pn,_t(.46,Re-.05,Math.max(.06,un-.06),.003,1),_e.k.kasten,Et/2+.23,0,-.012)}H[2]!==1&&Yt===0&&Di.push({g:Pn,x0:-Cn+Et/2,nr:Di.length})})});let $i=(function(){let H=[],j=gn.t+.012,le=gn.l+.012,Te=.008,Re=(xe,$e,Yt,un)=>{let sn=new oa(xe,$e,Te).toNonIndexed();sn.translate(Yt,un,0),H.push(sn)};Re(j,.004,0,.006),Re(j,.004,0,-gn.l-.006),Re(.004,le,-Cn-.006,-gn.l/2),Re(.004,le,Cn+.006,-gn.l/2);let de=new On(Fu(H,!1),new zr({color:0,transparent:!0,blending:Ps,depthWrite:!1,depthTest:!0}));return de.renderOrder=46,de.visible=!1,Bt.add(de),de})(),fs=N(Bt,"r",.06,2.4,gn.h);R(fs,ut(.027,.035,24),_e.r.stahl,0,0,.0175),R(fs,ut(.0135,.27,18),_e.r.stahl,0,0,.17);{let H=new tc([U(0,0,.3),U(-.006,0,.355),U(-.05,0,.405),U(-.13,0,.415),U(-.2,0,.385),U(-.225,0,.33)]);R(fs,new vu(H,c?14:28,.0125,c?8:14,!1),_e.r.stahl,0,0,0),R(fs,ut(.015,.03,16),_e.r.stahl,-.226,0,.318),R(fs,_t(.012,.07,.012,.004,1),_e.r.stahl,0,-.045,.075)}let Ji={x0:.42,x1:.92,u0:-.06,u1:1.95,d:.065},Jr=N(Bt,"b",0,0,0);R(Jr,qt(_t(Ji.x1-Ji.x0,Ji.u1-Ji.u0,Ji.d,.003),"u"),_e.b.nuss,(Ji.x0+Ji.x1)/2,(Ji.u0+Ji.u1)/2,gn.h+Ji.d/2+5e-4);let Tn={x:2.5,u:1.3,l:2.4,b:.98,h:.76,d:.075},Us=N(Bt,"b",0,0,0);R(Us,qt(_t(Tn.b,Tn.l,Tn.d,.004),"u",.21),_e.b.nuss,Tn.x,Tn.u,Tn.h-Tn.d/2),[-1,1].forEach(H=>R(Us,qt(_t(Tn.b-.2,.075,Tn.h-Tn.d,.004),"z",.5+H*.13),_e.b.nuss,Tn.x,Tn.u+H*(Tn.l/2-.32),(Tn.h-Tn.d)/2));{let j=(xe,$e,Yt,un,sn,Pn,jn,Hn,_i)=>{let Ei=Yt.index?Yt.toNonIndexed():Yt;for(let Fi in Ei.attributes)Fi!=="position"&&Fi!=="normal"&&Fi!=="uv"&&Ei.deleteAttribute(Fi);Ei.applyMatrix4(St.compose(it.set(un,sn,Pn),Ht.setFromEuler(xt.set(jn||0,Hn||0,_i||0)),Vt)),xe.push(Ei)},le=[],Te=[];[-1,1].forEach(xe=>{j(le,0,Ln(.011,.46,10),.01,xe*.215,.011),j(le,0,ut(.011,.45,10),.235,xe*.215,.235),j(le,0,Ln(.011,.45,10),.015,xe*.215,.455),j(le,0,ut(.011,.47,10),-.215,xe*.215,.69,0,-.12,0)}),j(le,0,wt(.011,.43,10),-.215,0,.011),j(le,0,wt(.011,.43,10),.235,0,.011),j(Te,0,_t(.44,.43,.05,.015),.01,0,.485),j(Te,0,_t(.04,.43,.4,.015),-.235,0,.74,0,-.12,0);let Re=Fu(le,!1),de=Fu(Te,!1);[[-1,-.78],[-1,0],[-1,.78],[1,-.78],[1,0],[1,.78]].forEach(xe=>{let $e=new us;$e.position.set(Tn.x+xe[0]*(Tn.b/2+.13),-(Tn.u+xe[1]),0),$e.rotation.z=xe[0]<0?0:Es,Us.add($e),ze($e,Re,_e.b.chrom,"b"),ze($e,de,_e.b.leder,"b")})}let Ci={x:-.05,u:1.05,bx:.78,lu:1.52},hr=N(Bt,"r",0,0,0),Fn={x0:-4.6,x1:4.7,u0:-4.2,u1:7.7},Si=2.62,Zs=[.4,1.6],ha=H=>r(-4,-.6,H);{let H=new Ki(Fn.x1-Fn.x0+8,20,48,80),j=H.attributes.position,le=new Float32Array(j.count*3),Te=H.attributes.uv;H.translate((Fn.x0+Fn.x1)/2,-1.7,0);for(let de=0;de<j.count;de++){let xe=j.getX(de),$e=j.getY(de),Yt=-$e,un=Math.hypot((xe-Zs[0])/1.1,(Yt-Zs[1])*.8),sn=(.16+.84*Math.pow(1-r(1.2,7.5,un),1.5))*r(-8.2,-2.2,Yt)*(1-r(Fn.x1+.2,Fn.x1+3.5,xe))*(1-r(-Fn.x0+.2,-Fn.x0+3.5,-xe));le[de*3]=sn*.8,le[de*3+1]=sn*.775,le[de*3+2]=sn*.74,Te.setXY(de,(xe+.37)/3.2,($e+.11)/3.2)}H.setAttribute("color",new tn(le,3)),_e.r.boden=Bn("r",new ka({map:dn,vertexColors:!0,roughness:.62,metalness:0}),.1);let Re=ze(hr,H,_e.r.boden,"r");Re.castShadow=Re.receiveShadow=!1}let fa=(H,j,le,Te,Re)=>{typeof H!="string"&&(Re=Te,Te=le,le=j,j=H,H="r");let de=B(Math.round(j*Te),Math.round(le*Te),($e,Yt,un)=>Re($e,Yt,un,Te)),xe=new zr({map:de,transparent:!0,side:zi});return Wt[H].mats.push(xe),[new Ki(j,le),xe]},da=(H,j,le,Te,Re,de)=>{H.save(),H.translate(j,le),H.scale(Te,Re);let xe=H.createRadialGradient(0,0,0,0,0,1);xe.addColorStop(0,"rgba(255,232,198,"+de+")"),xe.addColorStop(.5,"rgba(255,232,198,"+(de*.42).toFixed(3)+")"),xe.addColorStop(1,"rgba(255,232,198,0)"),H.fillStyle=xe,H.fillRect(-1,-1,2,2),H.restore()},Cr=(H,j,le,Te,Re,de,xe)=>{let $e=H.createLinearGradient(j,le,Te,Re);$e.addColorStop(0,"rgba(0,0,0,"+de+")"),$e.addColorStop(1,"rgba(0,0,0,"+xe+")"),H.fillStyle=$e,H.fillRect(0,0,H.canvas.width,H.canvas.height)},br=N(Bt,"d",0,0,0),Ao=c?64:128,D=Fn.x1-Fn.x0,ie=Fn.u1-Fn.u0;{let[H,j]=fa(D,Si,Ao,(Te,Re,de,xe)=>{Te.fillStyle="#9a9086",Te.fillRect(0,0,Re,de),[1,2.9,4.8,6.7].forEach($e=>da(Te,$e*xe,-.1*xe,.95*xe,2.3*xe,.5)),Cr(Te,0,0,0,de,0,.38),Cr(Te,0,0,.9*xe,0,.42,0),Cr(Te,Re,0,Re-.9*xe,0,.42,0),Cr(Te,0,de,0,de-.35*xe,.3,0)});H.rotateX(Es/2),H.translate((Fn.x0+Fn.x1)/2,-Fn.u1,Si/2);let le=ze(hr,H,j,"r");le.castShadow=le.receiveShadow=!1}{let[H,j]=fa(ie,Si,Ao,(Te,Re,de,xe)=>{Te.fillStyle="#8f867c",Te.fillRect(0,0,Re,de),[.9,2.6,4.3,9.6,11].forEach(Yt=>da(Te,Re-Yt*xe,-.1*xe,.9*xe,2.2*xe,.42)),Cr(Te,0,0,0,de,0,.4),Cr(Te,Re,0,Re-.9*xe,0,.42,0),Cr(Te,0,de,0,de-.35*xe,.3,0);let $e=Te.createLinearGradient(0,0,3.6*xe,0);$e.addColorStop(0,"rgba(0,0,0,1)"),$e.addColorStop(1,"rgba(0,0,0,0)"),Te.fillStyle=$e,Te.fillRect(0,0,Re,de)});H.rotateX(Es/2),H.rotateZ(-Es/2),H.translate(Fn.x0,-(Fn.u0+Fn.u1)/2,Si/2);let le=ze(hr,H,j,"r");le.castShadow=le.receiveShadow=!1}{let[H,j]=fa("d",D,ie,c?32:64,(Te,Re,de,xe)=>{Te.fillStyle="#6f685f",Te.fillRect(0,0,Re,de),da(Te,(Ci.x-Fn.x0)*xe,(Ci.u-Fn.u0)*xe,3.2*xe,3.6*xe,.34),da(Te,(Tn.x-Fn.x0)*xe,(Tn.u-Fn.u0)*xe,1.8*xe,1.8*xe,.22),Cr(Te,0,0,1.1*xe,0,.3,0),Cr(Te,Re,0,Re-1.1*xe,0,.3,0),Cr(Te,0,de,0,de-1.1*xe,.3,0);let $e=Te.createLinearGradient(0,0,0,4*xe);$e.addColorStop(0,"rgba(0,0,0,1)"),$e.addColorStop(1,"rgba(0,0,0,0)"),Te.fillStyle=$e,Te.fillRect(0,0,Re,de)});H.rotateX(Es),H.rotateZ(Es),H.scale(-1,1,1),H.translate((Fn.x0+Fn.x1)/2,-(Fn.u0+Fn.u1)/2,Si);let le=ze(br,H,j,"d");le.material.side=zi,le.castShadow=le.receiveShadow=!1}[-1.75,.15,2.05,3.95,5.85,Fn.u1-.04].forEach(le=>R(hr,_t(.09,.075,Si,.003,1),_e.r.alu,Fn.x1-.045,le,Si/2)),[.04,Si-.04].forEach(le=>R(hr,_t(.09,Fn.u1- -1.75,.08,.003,1),_e.r.alu,Fn.x1-.045,(-1.75+Fn.u1)/2,le)),R(hr,_t(.012,Fn.u1- -1.75,Si,.001,1),_e.r.scheibe,Fn.x1-.03,(-1.75+Fn.u1)/2,Si/2);{let H=Si-.02;[[-1,0],[1,0]].forEach(j=>R(br,_t(.035,Ci.lu,.045,.003,1),_e.d.rahmen,Ci.x+j[0]*(Ci.bx/2-.0175),Ci.u,H)),[-1,0,1].forEach(j=>R(br,_t(Ci.bx-.07,.035,.045,.003,1),_e.d.rahmen,Ci.x,Ci.u+j*(Ci.lu/2-.0175),H)),[-1,1].forEach(j=>R(br,_t(Ci.bx-.075,Ci.lu/2-.058,.006,.001,1),_e.d.feld,Ci.x,Ci.u+j*(Ci.lu/4-.0045),H+.012)),ke.position.set(Ci.x,-Ci.u,Si-.35)}[[-1.6,-.4],[-1.6,1.1],[-1.6,2.6],[-1.6,4.1],[-1.6,5.6],[1.45,-.7],[1.45,.6],[1.45,1.9],[1.45,3.2],[1.45,4.5],[3.75,-.4],[3.75,1.3],[3.75,3],[3.75,4.7],[-2.4,7.1],[-.5,7.1],[1.4,7.1],[3.3,7.1],[-.05,3.6],[-.05,5.2]].forEach(H=>{R(br,ut(.04,.004,20),_e.d.spot,H[0],H[1],Si-.004),R(br,new gu(.046,.006,6,24),_e.d.rahmen,H[0],H[1],Si-.004)}),R(br,ut(.004,Si-1.62-.3,6),_e.d.kabel,Tn.x,Tn.u,(Si+1.62+.3)/2),R(br,ut(.05,.03,16),_e.d.kupfer,Tn.x,Tn.u,Si-.015),[[.07,.17,.3],[.12,.235,.21],[.15,.255,.12],[.14,.225,.03],[.1,.17,-.05]].forEach(j=>{let le=new xo(j[0],j[1],.12,c?18:30,1,!0).rotateX(Es/2);R(br,le,_e.d.kupfer,Tn.x,Tn.u,1.62+j[2])}),R(br,new yo(.06,16,10),_e.d.birne,Tn.x,Tn.u,1.62+.08),_e.d.kupfer.side=zi,ve.position.set(Tn.x,-Tn.u,1.62-.12),Oe(),ft.traverse(H=>{H.isMesh&&(H.material===_e.p.becken||H.material===_e.p.dunkel)&&(H.renderOrder=47)});let ye=_e.p.keramik.clone();ye.clippingPlanes=[],ye.opacity=0,ye.transparent=!0;let ue=new On(_t(Nt.x1-Nt.x0+.004,Nt.u1-Nt.u0+.004,gn.platte,.001,1),ye);ue.position.set((Nt.x0+Nt.x1)/2,-(Nt.u0+Nt.u1)/2,gn.h-gn.platte/2+6e-4),ue.renderOrder=46.5,ue.visible=!1,Bt.add(ue),Bt.traverse(H=>{let j=H;for(;j&&j!==hr&&j!==br;)j=j.parent;j&&H.isMesh&&(H.castShadow=!1)});let je=[[0,1.6,2.5,4.9,"k"],[(Ji.x0+Ji.x1)/2+.15,.95,.9,2.6,"t"],[Tn.x,Tn.u,2.6,3.9,"ti"]].map(H=>{let j=new On(new Ki(H[2],H[3]),new zr({map:He,transparent:!0,depthWrite:!1,color:0,opacity:0}));return j.position.set(H[0],-H[1],.004),j.renderOrder=41,j.userData.art=H[4],Bt.add(j),j}),Tt=new si;Tt.setAttribute("position",new tn(new Float32Array(18),3));let st=new qs(Tt,new jl({color:16777215,transparent:!0,opacity:0,blending:Ps,depthWrite:!1,depthTest:!1}));st.renderOrder=48,st.frustumCulled=!1,Bt.add(st);let Ze=document.querySelector("main.lw"),Ve=(H,j,le)=>{let Te=document.createElement(H);return Te.className=j,Te.setAttribute("aria-hidden","true"),Te.innerHTML=le,Ze&&Ze.appendChild(Te),Te},rn=Ve("p","kr-schild","<i></i>"+(x.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),Dt=Ve("p","kr-hinweis","<i></i>"+(x.hinweis||"Scrollen: Die K\xFCche entsteht")),vn=Ve("p","kr-mass","<b>0,00 m</b><span>"+(x.mass||"Breite der Insel")+"</span>"),Xn=vn.querySelector("b"),yi="",oi=a(),zn=a(),Jt=a(),xi=a(),ri=new Bi,Hr=new Bi,Ys=new gi,ki=1.78,ds={zu:"aus",wirbel:-1},En=-1,fi=-1,Pi=-1;["r","b"].forEach(H=>Wt[H].mats.forEach(j=>{j.userData.env0=j.envMapIntensity,j.userData.gemalt=!!(j.isMeshBasicMaterial&&j.map)}));let Ui=a(),Sr=a(),Ro=a(),Ks=a(),dl=a();function pa(H,j){let le=Wt[H];if(j===le.wert)return;le.wert=j,le.mats.forEach(Re=>{Re.opacity=j});let Te=j>.001&&j<.999;le.vor.forEach(Re=>{Re.visible=Te}),le.koerper.forEach(Re=>{Re.visible=j>.001})}let Oi=H=>H*H*(3-2*H);return{groesse(H){ki=H},bild(H){let j=H.t,le=j*cm,Te=le>.45&&j<.9995;Bt.visible=Te;let Re=Oi(P(Gi.an,le)),de=Re*(1-Oi(P(Gi.raus,le))),xe=1-P(Gi.fort,le),$e=1;if(H.ton&&H.ton.ereignis){let wi=le<=.13||le>Gi.dunkel[1]?"aus":le<5.4?"ruhe":le<6.3?"wirbel":le<6.48?"stopp":"finale",li=Math.round(s((le-5.4)/.9,0,1)*16)/16;li!==ds.wirbel&&(ds.wirbel=li,H.ton.ereignis("station-wirbel",li)),wi!==ds.zu&&(ds.zu=wi,H.ton.ereignis("station",wi))}if(rn.style.opacity=(r(2,2.4,le)*(1-r(9.3,9.6,le))).toFixed(3),!Te){vn.style.opacity=0,Dt.style.opacity=0;return}let Yt=H.front-A,un=Oi(P(Gi.gluehen,le)),sn=Oi(P(Gi.schmilzt,le)),Pn=Oi(P(Gi.erlischt,le));Ct.constant=H.front,ht.constant=1e6,pa("p",1-sn),oe.uVorn.value=Yt,oe.uAn.value=1-r(gn.l+.2,gn.l+4.5,Yt),oe.uHinten.value=-9,oe.uAn2.value=0,oe.uAn3.value=un*(1-Pn),dt.visible=Pn<1&&(Yt>0&&Yt<gn.l+6||un>0);let jn=P(Gi.raum,le)*xe;pa("r",jn);let Hn=1-.97*P(Gi.dunkel,le);Hn!==Pi&&(Pi=Hn,["r","b","d"].forEach(wi=>Wt[wi].mats.forEach(li=>{li.userData.gemalt?li.color.setScalar(Hn):li.userData.env0!=null&&li.envMap&&(li.envMapIntensity=li.userData.env0*Hn)}))),Ie.material.opacity=.8*(1-sn);let _i=r(10.05,10.35,le)*(1-sn);ue.visible=_i>.001,ye.opacity=_i;let Ei=P(Gi.hub,le),Fi=H.dt>.25||En<0?1:1-Math.exp(-H.dt*6);En=En<0?Ei:En+(Ei-En)*Fi;let Er=(gn.h-gn.platte)*(1-En)-.004*En;k.constant=-(y+Er),We.visible=jn>.001&&En>.002;let wr=r(0,.06,En)*(1-r(.93,.995,En))*jn;$i.visible=wr>.001,$i.position.z=Er,$i.material.color.setRGB(2.4*wr,2.1*wr,1.6*wr);let Co=Oi(P(Gi.hahn,le));fs.scale.z=Math.max(.001,Co),fs.visible=Co>.002&&jn>.001&&le<10.1,Di.forEach(wi=>{let li=(le-Gi.zug[0])/(Gi.zug[1]-Gi.zug[0])*1.9-wi.nr*.3,ya=li>0&&li<1?Math.sin(li*Es):0;wi.g.position.x=wi.x0-.26*ya*ya});let Qr=P(Gi.raum,le)*(1-P(Gi.dunkel,le)),ws=(c?1.25:1.7)*Qr;_e.d.feld.color.setRGB(ws,ws*.93,ws*.8),_e.d.spot.color.setRGB(2*Qr,1.75*Qr,1.35*Qr),ke.intensity=14*Qr*r(2.45,2.15,t.position.z-y),G.intensity=2.3*(.25+.75*Qr)*(.35+.65*Hn),me.intensity=.7*Hn,Me.intensity=.75*Qr+.12*$e,_e.d.birne.color.setRGB(3*Qr,2.2*Qr,1.3*Qr);let ma=P(Gi.theke,le),Ga=H.dt>.25||fi<0?1:1-Math.exp(-H.dt*6);fi=fi<0?ma:fi+(ma-fi)*Ga;let pl=Oi(fi),ml=P(Gi.tisch,le);Jr.position.x=(1-pl)*1.5,Jr.visible=fi>.002,Us.visible=ml>.002,Us.position.z=-(1-Oi(ml))*0,pa("b",Math.min(r(0,.35,fi),1)*xe),ve.intensity=4*Qr,je.forEach(wi=>{let li=wi.userData.art;wi.material.opacity=(li==="k"?Oi(En)*.62:li==="t"?pl*.32:Oi(ml)*.5)*jn,li==="t"&&(wi.position.x=(Ji.x0+Ji.x1)/2+.15+(1-pl)*1.5)}),G.target.position.set(o,-A-1.6,y+.6),G.position.copy(G.target.position).addScaledVector(he,14),Mt&&(G.shadow.needsUpdate=!0);let Wa=s(Yt,0,gn.l),ga=Tt.attributes.position.array,va=-Cn-.012,Ts=gn.h+.004;ga.set([va,0,Ts,va,-Wa,Ts,va-.1,0,Ts,va+.1,0,Ts,va-.1,-Wa,Ts,va+.1,-Wa,Ts]),Tt.attributes.position.needsUpdate=!0;let gl=r(Gi.stein[0]+.1,Gi.stein[0]+.3,le)*(1-r(3.3,3.6,le));st.material.opacity=gl*.8;let xa=(Wa/gn.l*(x.breite||3.2)).toFixed(2).replace(".",",")+" m";xa!==yi&&(yi=xa,Xn.textContent=xa),vn.style.opacity=gl.toFixed(3),Dt.style.opacity=(r(3.3,3.6,le)*(1-r(5,5.4,le))).toFixed(3);let _a=ki<1,ps=W[0](le)*To,vl=W[1](le)*To,gc=1-r(1.5,2.7,le)+r(11.85,12.4,le),qa=W[2](le)*(_a?1.08:1),Xa=-Math.sin(vl),vc=Math.cos(vl);zn.set(o+W[3](le),-A-q(W[4](le),Yt+.16,s(gc,0,1)),y+W[5](le)-(_a?.14*r(80*To,55*To,ps):0)),oi.set(zn.x+qa*Xa*Math.cos(ps)+H.zx*.22*(1-r(80*To,95*To,ps)),zn.y-qa*vc*Math.cos(ps),zn.z+qa*Math.sin(ps)-H.zy*.1*(1-r(80*To,95*To,ps))),Jt.set(-Xa*Math.sin(ps),vc*Math.sin(ps),Math.cos(ps)),v&&(oi.set(o+v[0],-A-v[1],y+v[2]),zn.set(o+v[3],-A-v[4],y+v[5]),Jt.set(0,0,1));let $s=r(2.45,2.15,oi.z-y)*xe;if(pa("d",P(Gi.raum,le)*$s),de>0&&(Ys.lookAt(oi,zn,Jt),Hr.setFromRotationMatrix(Ys),xi.copy(t.position),ri.copy(t.quaternion),t.position.copy(xi).lerp(oi,de),t.quaternion.copy(ri).slerp(Hr,de),_&&_.has("kdebug"))){let wi=U(0,0,-1).applyQuaternion(t.quaternion),li=U(0,1,0).applyQuaternion(t.quaternion),ya=t.position;window.__kern={h:+le.toFixed(3),p:[ya.x-o,-ya.y-A,ya.z-y].map(Po=>+Po.toFixed(3)),f:[wi.x,-wi.y,wi.z].map(Po=>+Po.toFixed(3)),u:[li.x,-li.y,li.z].map(Po=>+Po.toFixed(3)),an:+de.toFixed(3)}}}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let c=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=Z,g=(l,M,w)=>new p(l,M,w),_=Math.PI*2,x=(l,M,w)=>Math.min(w,Math.max(M,l)),v=(l,M,w)=>{let f=x((w-l)/(M-l),0,1);return f*f*(3-2*f)},A=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),E=()=>{let l=0;for(let M=0;M<4;M++)l+=A();return(l-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new cn().setRGB(l[0],l[1],l[2],Hi));function q(l,M){l=x(l,0,1)*6;let w=Math.min(5,Math.floor(l));return(M||new cn).copy(y[w]).lerp(y[w+1],l-w)}Object.keys(Mr.spektrum||{}).forEach(function(l){let M=Mr.spektrum[l],w=new cn().setStyle(M[0],Hi),f={};w.getRGB(f,Hi);let I=Math.max(f.r,f.g,f.b,.001);w.setRGB(f.r/I,f.g/I,f.b/I,Hi),y[+l]&&y[+l].lerp(w,x(+M[1],0,1))});let U=new cn(1,.97,.92),P=l=>1.47+.15*l,ee=1.05,W={x:0,z:.34};function J(l){let M=[];for(let w=0;w<3;w++){let f=l+w*_/3;M.push([W.x+ee*Math.cos(f),W.z+ee*Math.sin(f)])}return M}function X(l,M,w,f,I,Y){let K=-(l*w+M*f),ce=I/Y,te=1-ce*ce*(1-K*K);if(te<0)return null;let Ae=ce*K-Math.sqrt(te);return[ce*l+Ae*w,ce*M+Ae*f]}function B(l,M){let w=J(l),f=-50,I=0,Y=1,K=0,ce=!1,te=[];for(let Ae=0;Ae<6;Ae++){let pe=null;for(let ge=0;ge<3;ge++){let Xe=w[ge],qe=w[(ge+1)%3],tt=qe[0]-Xe[0],Qe=qe[1]-Xe[1],Ce=Y*Qe-K*tt;if(Math.abs(Ce)<1e-9)continue;let mt=((Xe[0]-f)*Qe-(Xe[1]-I)*tt)/Ce,Dn=((Xe[0]-f)*K-(Xe[1]-I)*Y)/Ce;if(mt>1e-6&&Dn>=0&&Dn<=1&&(!pe||mt<pe.t)){let zt=Qe,ct=-tt,yt=Math.hypot(zt,ct);zt/=yt,ct/=yt;let Ot=(Xe[0]+qe[0])/2-W.x,Rt=(Xe[1]+qe[1])/2-W.z;zt*Ot+ct*Rt<0&&(zt=-zt,ct=-ct),pe={t:mt,nx:zt,nz:ct,s:Dn,k:ge}}}if(!pe)return null;if(f+=Y*pe.t,I+=K*pe.t,te.push([f,I,pe.s,pe.k]),ce){let ge=X(Y,K,-pe.nx,-pe.nz,M,1);if(ge)return{ein:te[0],aus:[f,I],d:ge};let Xe=Y*pe.nx+K*pe.nz;Y-=2*Xe*pe.nx,K-=2*Xe*pe.nz}else{let ge=X(Y,K,pe.nx,pe.nz,1,M);if(!ge)return null;Y=ge[0],K=ge[1],ce=!0}}return null}let L=0,Q=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let M=B(l,P(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<Q&&M.ein[2]>.3&&M.ein[2]<.7&&(Q=w,L=l)}let G={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:Mr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},me=l=>x((l-G.geburt[0])/(G.geburt[1]-G.geburt[0]),0,1),Me=G.bruch,ke=G.ideen[1]+8e-4,ve={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(Mr.worte){let l=Mr.worte;l.funke&&(ve.funke=l.funke),l.fest&&l.fest.length&&(ve.fest=l.fest),l.linie&&l.linie.length===8&&(ve.linie=l.linie),l.versteckt&&l.versteckt.length&&(ve.versteckt=l.versteckt.concat(ve.versteckt.slice(0,l.allgemeineDazu||0)))}let et=Mr.konzept&&Mr.konzept.length===7?Mr.konzept:null,he=7,Mt=c?.4:.25,ht=Ld&&Ld.baue?Ld:null,Ct=.875,Wt=ht?ht.weg*100/1400:0,Bn=1+Wt,Se=l=>l>Ct?l+Wt:l,ot=l=>l<=Ct?l:l<=Ct+Wt?Ct:l-Wt,kt=l=>Wt?x((l-Ct)/Wt,0,1):0,vt=l=>/^s3:/.test(l)?Ct+parseFloat(l.slice(3))*Wt:Se(+l),Lt=-22,_n=[28,45],dn=60,$n=ht?ht.laenge:0,He=dn+$n,_e=-18.5,k=-4.6,$t=-8.6,it=3.6,Ht=1.1,xt=l=>it*(1-.93*v($t,k,l)),Vt=Lt+.8,St=_e-.75,N=St+.3,R=2.6,fe=8,Be=1.26,ze=c?1.4:1.9,Oe=.55,_t=N+R+2.45,ut=l=>_t+l*Be,wt=8.6,Ln=1,lt=.35,Gt=1.5,qt=9.4,Bt=1,ft=qt+(he-1)*Bt,Cn=l=>wt+(l-3)*Ln,Nt=l=>Gt*(l-3)*(l-3)/9,ai=l=>2*Gt*(l-3)/(9*Ln),oe=l=>qt+l*Bt,dt=Math.ceil(He/Mt)+1,Ie=Math.ceil((ft+2)/Mt)+1,We=l=>l/(he-1),pt=[];for(let l=0;l<he;l++)pt.push(B(L,P(We(l))));let bt=pt[0].ein[0],Et=[{s:_n[0],b:5.2,h:3.25,u:.05,leit:0,leitText:Mr.leit&&Mr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:Mr.werkNamen&&Mr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:_n[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:Mr.leit&&Mr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Et.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=q(l.u)});let ii=Et[1].unten_s+5,vi=Et.slice(),Wn=ht?{s:ii+(ht.zone[0]+ht.zone[1])/2,b:ht.breite,h:ht.zone[1]-ht.zone[0],oben_s:ii+ht.zone[0],unten_s:ii+ht.zone[1],leit:ht.leit,leitText:Mr.station&&Mr.station.leitText||""}:null;Wn&&vi.push(Wn);let Di=new Float32Array(he),$i=c?ft+1.05:ft+(et?2.3:.15);function fs(l,M,w){let f=vi[l];return M!==f.leit?0:l===vi.length-1?1-v(f.unten_s+.6,f.unten_s+3,w):1}let Ji=g(),Jr=g(),Tn=[0,0,0,0];function Us(l,M,w){let f=M.d[1]/M.d[0],I=M.aus[1],Y=M.aus[0],K=Cn(l),ce=oe(l),te=2*(Y+(K-I)/f)-ce,Ae=Math.max(ce-te,.5),pe=x((w-te)/Ae,0,1);return w<=te?(Tn[0]=I+f*(w-Y),Tn[1]=f):w>=ce?(Tn[0]=K,Tn[1]=0):(Tn[0]=I+f*(te-Y)+f*(w-te-Ae*pe*pe*pe*(1-.5*pe)),Tn[1]=f*(1-pe*pe*(3-2*pe))),Tn[2]=pe,Tn[3]=Nt(l)*v(te,ce+1.5,w),Tn}function Ci(l,M,w,f,I){let Y=w[l],K=v(1.5,6,M),ce=(Y.aus[0]+Y.d[0]*M)*(1-K)+M*K,te=Us(l,Y,ce),Ae=te[0],pe=te[1],ge=te[2],Xe=te[3],qe=l===3?0:Xe/Nt(l);f.set(Ae,-ce,Xe),I.set(1,pe,ai(l)*qe+.42*Math.sin(Math.PI*ge)).normalize();let tt=l<he-1?l+1:l-1;te=Us(tt,w[tt],ce);let Qe=Math.max(.012,Math.hypot(te[0]-Ae,te[3]-Xe)/Math.sqrt(1+pe*pe)*.52),Ce=Math.min(Qe,lt)*(1+(l===Et[0].leit?.78:.55)*Di[l]*v(qt-1.2,qt-.2,M)),mt=1-v(.8,1.15,Qe/lt);for(let ct=0;ct<vi.length;ct++){let yt=vi[ct],Ot=ct===vi.length-1;if(M<yt.oben_s-7||!Ot&&M>yt.unten_s+6.4)continue;let Rt=v(yt.oben_s-7,yt.oben_s-.8,M)*(Ot?1:1-v(yt.unten_s+.8,yt.unten_s+6.4,M)),be=0,hn=0;for(let Nn=0;Nn<he;Nn++){let Ke=1+1.4*fs(ct,Nn,M);be+=Ke,Nn<l&&(hn+=Ke)}let It=1+1.4*fs(ct,l,M);Ji.set(wt+((hn+It/2)/be-.5)*yt.b,-M,-.06),f.lerp(Ji,Rt),Jr.set(1,0,0),I.lerp(Jr,Rt).normalize(),Ce+=(It/be*yt.b/2*1.02-Ce)*Rt,mt=Math.max(mt,Rt)}let Dn=vi[vi.length-1].unten_s+.8,zt=x((M-Dn)/(He-.15-Dn),0,1);return zt>0&&(f.x+=(wt-f.x)*zt,f.z*=1-zt,Ce=Math.max(.012,Ce*(1-zt)*(1+1.8*zt))),[Ce,mt]}let hr=new Float32Array(dt*he*4),Fn=new Float32Array(dt*he*4),Si=g(),Zs=g(),ha=pt;function fa(l,M){ha=l;for(let w=0;w<he;w++)for(let f=0;f<M;f++){let I=Ci(w,f*Mt,l,Si,Zs),Y=(w*dt+f)*4;hr[Y]=Si.x,hr[Y+1]=Si.y,hr[Y+2]=Si.z,hr[Y+3]=I[0],Fn[Y]=Zs.x,Fn[Y+1]=Zs.y,Fn[Y+2]=Zs.z,Fn[Y+3]=I[1]}}fa(pt,dt);function da(l){let M=new Jl(l,dt,he,hs,Is);return M.minFilter=M.magFilter=Br,M.needsUpdate=!0,M}let Cr=da(hr),br=da(Fn),Ao=!1;function D(l,M){let[w,f]=Et,I=Wn,Y=1-Math.exp(-M*7),K=[v($i,$i+.6,l)*(1-v(w.unten_s+2,w.unten_s+4,l)),v(w.unten_s+5.15,w.unten_s+5.75,l)*(1-v(f.unten_s+2,f.unten_s+4,l))];I&&K.push(v(f.unten_s+5.15,f.unten_s+5.75,l)*(1-v(I.unten_s+2,I.unten_s+4,l)));let ce=!1,te=new Float32Array(he);vi.forEach((Ae,pe)=>{te[Ae.leit]=Math.max(te[Ae.leit],K[pe])}),vi.map(Ae=>Ae.leit).filter((Ae,pe,ge)=>ge.indexOf(Ae)===pe).forEach(Ae=>{let pe=Di[Ae]+(te[Ae]-Di[Ae])*Y;Math.abs(te[Ae]-pe)<.002&&(pe=te[Ae]),pe!==Di[Ae]&&(Di[Ae]=pe,ce=!0)}),Ve.uLeitA.value=Di[w.leit],Ve.uLeitB.value=Di[f.leit],Ve.uLeitC.value=I&&I.leit!==w.leit&&I.leit!==f.leit?Di[I.leit]:0,(ce||!Ao)&&(Ao=!0,fa(ha,dt),Cr.needsUpdate=!0,br.needsUpdate=!0)}let ie=new bd({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),we=window.devicePixelRatio||1,ye=Math.min(we,c?1.5:2),ue=Math.min(we,c?1:1.25),je=(function(){let l=[ye];[1.5,1.25,1].forEach(f=>{f<l[l.length-1]-.01&&f>=ue-.01&&l.push(f)});let M=l.map(f=>({pr:f,schein:1,menge:1})),w=l[l.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),Tt=1;ie.setPixelRatio(je[0].pr),ie.setClearColor(0,1);let st=new $o,Ze=new Rr(45,1,.05,300),Ve={uFront:{value:Lt},uZeit:{value:0},uMaus:{value:new at(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:Cr},tB:{value:br},uWelle0:{value:new Qn(0,0,0,-99)},uWelle1:{value:new Qn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Qn(0,22,0,0)},uStrahlL:{value:new Qn(0,0,0,0)},uRingL:{value:new Qn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},rn=(l,M)=>{let w={};return l.forEach(f=>{w[f]=Ve[f]}),Object.assign(w,M||{})},Dt={blending:Ps,depthWrite:!1,depthTest:!1,transparent:!0},vn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Xn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,yi=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,oi=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,zn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${dt}.0; const float NB = ${he}.0; const float DS = ${Mt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Et[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Et[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Wn?Wn.leit:99}.0))) * uLeitC) * smoothstep(${(qt-1.2).toFixed(2)}, ${(qt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(qt-1.2).toFixed(2)}, ${(qt-.2).toFixed(2)}, s); }`;(function(){let l=he*dt*2,M=new Float32Array(l),w=new Float32Array(l),f=new Float32Array(l),I=[];for(let zt=0,ct=0;zt<he;zt++)for(let yt=0;yt<dt;yt++)for(let Ot=0;Ot<2;Ot++,ct++)M[ct]=yt*Mt,w[ct]=Ot?1:-1,f[ct]=zt;for(let zt=0;zt<he;zt++)for(let ct=0;ct<dt-1;ct++){let yt=(zt*dt+ct)*2;I.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2)}let Y=new si;Y.setAttribute("position",new tn(new Float32Array(l*3),3)),Y.setAttribute("aS",new tn(M,1)),Y.setAttribute("aU",new tn(w,1)),Y.setAttribute("aI",new tn(f,1)),Y.setIndex(I);let K=new On(Y,new In(Object.assign({side:zi,uniforms:rn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:vn+Xn+zn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},Dt)));K.frustumCulled=!1,K.renderOrder=3,st.add(K),Ve.bandHell=K.material.uniforms.uHell;let ce=c?900:2600,te=ce*2,Ae=new Float32Array(te),pe=new Float32Array(te),ge=new Float32Array(te),Xe=new Float32Array(te),qe=new Float32Array(te),tt=new Float32Array(te);for(let zt=0;zt<ce;zt++){let ct=Math.floor(A()*he),yt=A()*He,Ot=(A()*2-1)*.95,Rt=1.6+A()*3.4,be=A()*100;for(let hn=0;hn<2;hn++){let It=zt*2+hn;Ae[It]=ct,pe[It]=yt,ge[It]=Ot,Xe[It]=Rt,qe[It]=be,tt[It]=hn}}let Qe=new si;Qe.setAttribute("position",new tn(new Float32Array(te*3),3)),[["aI",Ae],["aS0",pe],["aU",ge],["aV",Xe],["aK",qe],["aEnde",tt]].forEach(zt=>Qe.setAttribute(zt[0],new tn(zt[1],1)));let Ce=zt=>new In(Object.assign({uniforms:rn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:vn+Xn+zn+yi+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${He.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${zt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:zt?oi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},Dt)),mt=new qs(Qe,Ce(!1)),Dn=new vo(Qe,Ce(!0));mt.frustumCulled=Dn.frustumCulled=!1,mt.renderOrder=Dn.renderOrder=4,st.add(mt,Dn),Ve.flussGroesse=Dn.material.uniforms.uGroesse})();let Jt=(function(){let l=c?240:420,M=l*2,w=new Float32Array(M),f=new Float32Array(M),I=[],Y=N-.3,K=bt+.02;for(let pe=0;pe<l;pe++)for(let ge=0;ge<2;ge++)w[pe*2+ge]=Y+(K-Y)*pe/(l-1),f[pe*2+ge]=ge?1:-1;for(let pe=0;pe<l-1;pe++){let ge=pe*2;I.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let ce=new si;ce.setAttribute("position",new tn(new Float32Array(M*3),3)),ce.setAttribute("aS",new tn(w,1)),ce.setAttribute("aSeite",new tn(f,1)),ce.setIndex(I);let te=[];for(let pe=0;pe<fe;pe++)te.push(new Qn(99,0,99,0));let Ae=new On(ce,new In(Object.assign({side:zi,uniforms:rn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:te}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${fe}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${fe}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(N-.06).toFixed(3)}, ${(N+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Dt)));return Ae.frustumCulled=!1,Ae.renderOrder=6,Ae.visible=!1,st.add(Ae),Ae})(),xi=.46,ri=g(1,0,0),Hr=g(0,Math.sin(xi),-Math.cos(xi)),Ys=g(0,Math.cos(xi),Math.sin(xi)),ki=c?.7:1.02,ds=.085,En=new On(new Ki(2*ki+1.8,2*ki+1.8),new In(Object.assign({side:zi,uniforms:{uZeit:Ve.uZeit,uR:{value:ki},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:ki+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Dt)));En.rotation.x=-Math.PI/2+xi,En.renderOrder=5,En.frustumCulled=!1,En.visible=!1,st.add(En);let fi=new On(new Ki(1,1),new In(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Dt)));fi.renderOrder=11,fi.frustumCulled=!1,fi.visible=!1,st.add(fi);let Pi=new On(new Ki(16,16),new In(Object.assign({side:zi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Dt)));Pi.rotation.x=-Math.PI/2+xi,Pi.renderOrder=8,Pi.frustumCulled=!1,Pi.visible=!1,st.add(Pi);let Ui=ve.linie.map((l,M)=>({text:l,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new Qn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Sr=(function(){let l=c?56:90,M=fe*l*2,w=new Float32Array(M),f=new Float32Array(M),I=new Float32Array(M),Y=[];for(let Ae=0,pe=0;Ae<fe;Ae++)for(let ge=0;ge<l;ge++)for(let Xe=0;Xe<2;Xe++,pe++)w[pe]=Ae,f[pe]=ge/(l-1),I[pe]=Xe?1:-1;for(let Ae=0;Ae<fe;Ae++)for(let pe=0;pe<l-1;pe++){let ge=(Ae*l+pe)*2;Y.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let K=new si;K.setAttribute("position",new tn(new Float32Array(M*3),3)),K.setAttribute("aJ",new tn(w,1)),K.setAttribute("aT",new tn(f,1)),K.setAttribute("aSeite",new tn(I,1)),K.setIndex(Y);let ce=Ae=>Ui.map(pe=>pe.p[Ae]),te=new On(K,new In(Object.assign({side:zi,uniforms:rn(["uFront","uZeit"],{uP0:{value:ce(0)},uP1:{value:ce(1)},uP2:{value:ce(2)},uP3:{value:ce(3)},uZ:{value:Ui.map(Ae=>Ae.z)},uBreite:{value:c?.034:.03}}),vertexShader:`uniform vec3 uP0[${fe}]; uniform vec3 uP1[${fe}]; uniform vec3 uP2[${fe}]; uniform vec3 uP3[${fe}]; uniform vec4 uZ[${fe}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:vn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Dt)));return te.frustumCulled=!1,te.renderOrder=6,te.visible=!1,st.add(te),te})();function Ro(l,M,w){let f=1-M,[I,Y,K,ce]=l.p;return w.set(f*f*f*I.x+3*f*f*M*Y.x+3*f*M*M*K.x+M*M*M*ce.x,f*f*f*I.y+3*f*f*M*Y.y+3*f*M*M*K.y+M*M*M*ce.y,f*f*f*I.z+3*f*f*M*Y.z+3*f*M*M*K.z+M*M*M*ce.z)}function Ks(l){Ui.forEach(function(M,w){let f=ut(w),I=(l?.98:1.5)+(l?.1:.2)*(w*7%3)/2,Y=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(l?.45:1),K=(l?1.75:2.05)+.14*(w*5%3),[ce,te,Ae,pe]=M.p;if(pe.set(0,-(f-Oe),0),ce.set(M.seite*I,pe.y+K,Y),te.set(ce.x*.42,ce.y-.22,ce.z*.42),Ae.copy(pe),Ae.y+=.95,a){let ge=new Z,Xe=0,qe=1;for(let Ce=0;Ce<22;Ce++){let mt=(Xe+qe)/2;Ro(M,mt,ge),Math.hypot(ge.x,ge.z)>.09?Xe=mt:qe=mt}Ro(M,qe,ge),M.pT=(M.pT||new Z).copy(ge);let tt=0,Qe=1;for(let Ce=0;Ce<22;Ce++){let mt=(tt+Qe)/2;mt*mt*(3-2*mt)*.55+mt*.45<qe?tt=mt:Qe=mt}M.vor=(1-Qe)*ze}})}let dl=Fi();dl.visible=!1;let pa=c?8:16,Oi=14,H=(function(){let l=pa*(Oi+1)*2,M=new Float32Array(l*3),w=new Float32Array(l*3),f=new Float32Array(l),I=new Float32Array(l),Y=new Float32Array(l),K=new Float32Array(l),ce=[];for(let ge=0;ge<pa;ge++)for(let Xe=0;Xe<=Oi;Xe++)for(let qe=0;qe<2;qe++){let tt=(ge*(Oi+1)+Xe)*2+qe;f[tt]=qe?1:-1,I[tt]=Xe/Oi}for(let ge=0;ge<pa;ge++)for(let Xe=0;Xe<Oi;Xe++){let qe=(ge*(Oi+1)+Xe)*2;ce.push(qe,qe+1,qe+2,qe+1,qe+3,qe+2)}let te=new si;te.setAttribute("position",new tn(M,3).setUsage(Ls)),te.setAttribute("aTan",new tn(w,3).setUsage(Ls)),te.setAttribute("aSeite",new tn(f,1)),te.setAttribute("aK",new tn(I,1)),te.setAttribute("aA",new tn(Y,1).setUsage(Ls)),te.setAttribute("aB",new tn(K,1).setUsage(Ls)),te.setIndex(ce);let Ae=new On(te,new In(Object.assign({side:zi,uniforms:rn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Dt)));Ae.frustumCulled=!1,Ae.renderOrder=7,Ae.visible=!1,st.add(Ae);let pe=[];for(let ge=pa-1;ge>=0;ge--)pe.push(ge);return{m:Ae,g:te,pos:M,tan:w,aa:Y,bb:K,frei:pe}})();function j(){return H.frei.length?H.frei.pop():-1}function le(l){l.schweif>=0&&(H.frei.push(l.schweif),l.schweif=-1)}let Te=[-1,-.9,1.5,1.6],Re=c?88:156,de=[],xe=new si,$e=new Float32Array(Re*6),Yt=new Float32Array(Re*2),un=new Float32Array(Re*2),sn=new Float32Array(Re*2),Pn=new Float32Array(Re*2);(function(){let l=ve.ideen,M=c?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],f=0,I=0;for(let K=0;K<Re;K++){let ce=(K+A()*.8)/Re,te=!1,Ae=ce<.55?.26+.58*ce/.55:.84+.145*(ce-.55)/.45,pe,ge,Xe;if(te)pe=M[K][0],ge=M[K][1],Xe=M[K][2];else{let hn=A()*_,It=(.55+.45*A())*(.85+.75*Ae);pe=Math.cos(hn)*It*(c?1:1.3),ge=Math.sin(hn)*It*(c?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),Xe=E()*1}let qe=Ae-.25*A()*A(),tt=A()*_,Qe=Math.acos(A()*2-1),Ce=(c?1.3:1.75)+Math.pow(A(),.8)*(c?1.25:2.15),mt=g(Math.sin(Qe)*Math.cos(tt)*Ce*(c?.85:1.25),Math.cos(Qe)*Ce,Math.sin(Qe)*Math.sin(tt)*Ce);mt.y<0?mt.y*=.4:c&&(mt.y*=1.4);let Dn="",zt=Ae>.84?.1+.04*A():.14+.04*A(),ct=A()*100,yt=A(),Ot=Math.pow(A(),2.6),Rt=.62+.45*yt+1*Ot,be=.42+1.9*Ot;de.push({g:Ae,auf:Math.max(0,Ae-qe),reise:zt,ab:g(pe,ge,Xe),heim:g(),weit:mt,k:ct,gr:Rt,hell:be,text:Dn,versteckt:!te,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),sn[K*2+1]=1}de.forEach(function(K){let ce=K.k*.6180339%1;K.geb=x(Math.min(.74*ce,.06+1.5*(K.g-K.reise)-.1),0,.74)}),xe.setAttribute("position",new tn($e,3).setUsage(Ls)),xe.setAttribute("aA",new tn(Yt,1).setUsage(Ls)),xe.setAttribute("aG",new tn(un,1)),xe.setAttribute("aEnde",new tn(sn,1)),xe.setAttribute("aS",new tn(Pn,1).setUsage(Ls));for(let K=0;K<Re;K++)un[K*2]=un[K*2+1]=de[K].gr;let Y=new Float32Array(Re*2);for(let K=0;K<Re;K++)Y[K*2]=Y[K*2+1]=de[K].k;xe.setAttribute("aK",new tn(Y,1))})();let jn=(function(){let l=f=>new In(Object.assign({uniforms:rn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:vn+Xn+yi+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?oi+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Dt)),M=new vo(xe,l(!0)),w=new qs(xe,l(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,st.add(M,w),Ve.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Hn=(function(){let l=c?3200:8200,M=new Float32Array(l*3),w=new Float32Array(l),f=new Float32Array(l),I=new Float32Array(l);for(let pe=0;pe<l;pe++){let ge=Lt-12+A()*(He-Lt+26),Xe=ge<3,qe=(Xe?5.2:5)+Math.pow(A(),.65)*17,tt=A()*_;Xe&&Math.sin(tt)*qe>1.2&&(tt=-tt),M.set([Math.cos(tt)*qe+wt*v(1,9,ge),-ge,Math.sin(tt)*qe],pe*3),w[pe]=A()*100,f[pe]=(.2+A()*.42)*(1+1.6*v(0,He,ge)),I[pe]=ge<0?0:v(0,20,ge)*(A()<.55?1:0)}let Y=new si;Y.setAttribute("position",new tn(M,3)),Y.setAttribute("aK",new tn(w,1)),Y.setAttribute("aH",new tn(f,1)),Y.setAttribute("aF",new tn(I,1));let K={value:1},ce=()=>{let pe=new vo(Y,new In(Object.assign({uniforms:rn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:K,uDa:{value:1}}),vertexShader:vn+Xn+yi+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:oi+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},Dt)));return pe.frustumCulled=!1,pe.renderOrder=1,st.add(pe),pe},te=ce(),Ae=ce();return Ae.visible=!1,Ve.leereGroesse=K,{a:te,b:Ae}})(),_i=(function(){let l=c?1300:3400,M=c?8:20,w=c?260:620,f=l+M+w,I=new Float32Array(f*3),Y=new Float32Array(f),K=new Float32Array(f),ce=new Float32Array(f);for(let qe=0;qe<l;qe++){let tt=A()<.2,Qe=tt?Lt-5+A()*(N+5-Lt+5):Lt-3+A()*(bt+.5-Lt+3),Ce=tt?3.8+A()*5.4:.3+3.3*A(),mt=A()*_,Dn=Math.cos(mt)*Ce,zt=Math.sin(mt)*Ce;zt>.8&&Math.abs(Dn)<2.4&&(zt=-zt),I.set([Dn,-Qe,zt],qe*3),Y[qe]=A()*100,K[qe]=.35+.9*Math.pow(A(),2.2)}{let qe=(Qe,Ce)=>{let mt=Math.sin(Qe*12.9898+Ce*78.233)*43758.5453;return mt-Math.floor(mt)},tt=(Vt+St)/2;for(let Qe=0;Qe<M;Qe++){let Ce=l+Qe,mt=qe(Qe,1)*2-1,Dn=qe(Qe,2)*_,zt=Math.sqrt(1-mt*mt),ct=4.3+1.2*qe(Qe,3),yt=zt*Math.cos(Dn),Ot=zt*Math.sin(Dn)*.8,Rt=mt;Rt>.55&&(Rt=-Rt),I.set([yt*ct,-tt+Ot*ct,Rt*ct],Ce*3),Y[Ce]=qe(Qe,4)*100,K[Ce]=4+3*qe(Qe,5)}for(let Qe=0;Qe<w;Qe++){let Ce=l+M+Qe,mt=qe(Qe,6)*_,Dn=(qe(Qe,7)<.7?.17:.5)*Math.sqrt(qe(Qe,8)),zt=N+.2+qe(Qe,9)*(bt+.1-N-.2);I.set([Math.cos(mt)*Dn,-zt,Math.sin(mt)*Dn],Ce*3),Y[Ce]=qe(Qe,10)*100,K[Ce]=1,ce[Ce]=1}}let te=new si;te.setAttribute("position",new tn(I,3)),te.setAttribute("aK",new tn(Y,1)),te.setAttribute("aH",new tn(K,1)),te.setAttribute("aT",new tn(ce,1));let Ae={value:1},pe=()=>{let qe=new vo(te,new In(Object.assign({uniforms:rn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Ae,uHell:{value:1}}),vertexShader:vn+Xn+yi+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(xi).toFixed(4)}, ${Math.sin(xi).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:oi+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Dt)));return qe.frustumCulled=!1,qe.renderOrder=2,st.add(qe),qe},ge=pe(),Xe=pe();return Xe.visible=!1,Ve.staubGroesse=Ae,{a:ge,b:Xe}})(),Ei=new On(new yo(150,40,20),new In({side:nr,depthWrite:!1,depthTest:!1,blending:Ps,transparent:!0,uniforms:rn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Ei.renderOrder=0,Ei.frustumCulled=!1,st.add(Ei);function Fi(){let l=new On(new Ki(1,1),new In(Object.assign({uniforms:{uZeit:Ve.uZeit,uSp:Ve.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new at(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:vn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Dt)));return l.frustumCulled=!1,l.renderOrder=9,st.add(l),l}function Er(l,M,w,f,I){let Y=l.material.uniforms,K=2*(f*3.2+36);Y.uKern.value=w,Y.uHof.value=f,Y.uPx.value=K,l.position.copy(M),l.scale.setScalar(K*I)}let wr=Fi(),Co=Fi(),Qr=g(wt,-He,0),ws=1,ma=new us;ma.position.set(W.z,-W.x,0);let Ga=J(L).map(l=>new at(l[1]-W.z,-(l[0]-W.x))),pl=(function(){let l=new _o(Ga),M=new jo(l,{depth:2*ws-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-ws+.07),M.computeVertexNormals(),M})(),ml=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Wa=new tr(4,4,{type:kr,depthBuffer:!1}),ga=new In({transparent:!0,depthWrite:!1,depthTest:!1,side:Ws,uniforms:{tHinter:{value:Wa.texture},uAufl:{value:new at(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new Z},uZeit:Ve.uZeit,uSp:Ve.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:vn+ml+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),va=new In(Object.assign({side:nr,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:ml+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Dt)),Ts=new On(pl,ga),gl=new On(pl,va);Ts.renderOrder=12,gl.renderOrder=8;let xa=(function(){let l=[],M=[],w=[];for(let ce=0;ce<3;ce++){let te=Ga[ce],Ae=Ga[(ce+1)%3];w.push([te.x,te.y,ws,Ae.x,Ae.y,ws])}for(let ce=0;ce<3;ce++){let te=Ga[ce];w.push([te.x,te.y,ws,te.x,te.y,-ws])}for(let ce=0;ce<3;ce++){let te=Ga[ce],Ae=Ga[(ce+1)%3];w.push([te.x,te.y,-ws,Ae.x,Ae.y,-ws])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],I=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((ce,te)=>{let Ae=te<3?f[te]:te<6?.54:[.7,.8,.9][te-6],pe=te<3?I[te]:te<6?.7:[.8,.9,1][te-6];l.push(...ce),M.push(Ae,pe)});let Y=new si;Y.setAttribute("position",new ni(l,3)),Y.setAttribute("aL",new ni(M,1));let K=new qs(Y,new In(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Dt)));return K.renderOrder=13,K})();ma.add(gl,Ts,xa),st.add(ma);let _a=new si,ps=new Float32Array((he+1)*2*3),vl=new Float32Array((he+1)*2*3),gc=new Float32Array((he+1)*2),qa=new cn;{let l=[];for(let M=0;M<he;M++){let w=M*2;l.push(w,w+1,w+2,w+1,w+3,w+2)}_a.setIndex(l);for(let M=0;M<=he;M++)q((M-.5)/(he-1),qa).lerp(U,.35),vl.set([1,.97,.92],M*6),vl.set([qa.r,qa.g,qa.b],M*6+3),gc[M*2]=0,gc[M*2+1]=1}_a.setAttribute("position",new tn(ps,3).setUsage(Ls)),_a.setAttribute("color",new tn(vl,3)),_a.setAttribute("aD",new tn(gc,1));let Xa=new On(_a,new In(Object.assign({side:zi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:Ve.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Dt)));Xa.frustumCulled=!1,Xa.renderOrder=10,st.add(Xa);function vc(l){for(let w=0;w<=he;w++){let f=l[Math.min(w,he-1)],I=l[Math.max(w-1,0)],Y=(w/he-.5)*2*.07;ps.set([f.ein[1]+Y,-f.ein[0],0],w*6);let K=(f.aus[1]+I.aus[1])/2,ce=-(f.aus[0]+I.aus[0])/2,te=w===0?f.aus[1]-(l[1].aus[1]-f.aus[1])*.5:w===he?I.aus[1]+(I.aus[1]-l[he-2].aus[1])*.5:K,Ae=w===0?-f.aus[0]+(l[1].aus[0]-f.aus[0])*.5:w===he?-I.aus[0]-(I.aus[0]-l[he-2].aus[0])*.5:ce;ps.set([te,Ae,0],w*6+3)}_a.attributes.position.needsUpdate=!0}vc(pt),ga.uniforms.uEin.value.set(pt[0].ein[1],-pt[0].ein[0],0);let $s=g((pt[0].aus[1]+pt[he-1].aus[1])/2,-(pt[0].aus[0]+pt[he-1].aus[0])/2,0),wi=new On(new Ki(15,15),new In(Object.assign({uniforms:{uZeit:Ve.uZeit,uSp:Ve.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:vn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Dt)));wi.position.copy($s),wi.frustumCulled=!1,wi.renderOrder=14,st.add(wi);let li=new On(new Ki(56,56),new In(Object.assign({side:zi,uniforms:{uSp:Ve.uSp,uZeit:Ve.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Dt)));li.position.copy($s),li.frustumCulled=!1,li.renderOrder=14,st.add(li);let ya=[Ts,wi,li];function Po(l){let M=[];for(let w=0;w<he;w++)M.push(B(l,P(We(w)))||pt[w]);fa(M,Ie),Cr.needsUpdate=!0,br.needsUpdate=!0,vc(M)}let Cv=new Mu,Bu=null;function Pv(){return Bu||(Bu=new Promise(function(l){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),f=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&f<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(I){let Y=document.createElement("canvas");Y.width=1,Y.height=2;let K=Y.getContext("2d");K.drawImage(I,0,0);let ce=K.getImageData(0,0,1,1).data;l(ce[2]>200&&ce[0]<50)},function(){l(!1)})}catch{l(!1)}}),Bu)}function zu(l,M){let w=new lr;w.colorSpace=Hi,w.anisotropy=4;let f=function(){let K=function(){try{ie.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(K,{timeout:1500}):setTimeout(K,60)},I=function(){Cv.load(l,function(K){w.image=K.image,w.flipY=!0,w.needsUpdate=!0,f()})},Y=function(){Pv().then(function(K){if(!K){I();return}fetch(l).then(function(ce){if(!ce.ok)throw new Error(ce.status);return ce.blob()}).then(function(ce){return createImageBitmap(ce,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(ce){w.image=ce,w.flipY=!1,w.needsUpdate=!0,f()}).catch(I)})};return M>0?setTimeout(Y,M):Y(),w}let ku=new Jl(new Uint8Array([6,7,10,255]),1,1);ku.needsUpdate=!0,Et.forEach(function(l){let M=new us;M.position.set(wt,-l.s,0),st.add(M);let w=new On(new Ki(l.b,l.h),new In({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sf,blendSrc:Ef,blendDst:Xl,uniforms:{uBild:{value:ku},uBild2:{value:ku},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:Ve.uZeit,uSp:Ve.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:vn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let f=new On(new Ki(l.b+5,l.h+5),new In(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new at(l.b/(l.b+5),l.h/(l.h+5))},uZeit:Ve.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Dt)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,w);let I=new On(li.geometry,li.material.clone());I.position.z=-.12,I.renderOrder=14,I.frustumCulled=!1,I.visible=!1,M.add(I),l.ring=I,l.moment=-99,l.gruppe=M,l.flaeche=w.material.uniforms,l.schein=f.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Dd=["hero",1,2,4,5].map(l=>"/assets/img/ref-eh-"+l+".webp"),Za=[],Ou=0,Hu=0,Iv=zu(Dd[0]);Et[0].flaeche.uBild.value=Iv;let Lv=zu("/assets/img/ref-golf-film.webp");Et[1].flaeche.uBild.value=Lv;let Vr=null,xc=null;function Dv(){Vr||(Vr=document.createElement("video"),Vr.muted=!0,Vr.loop=!0,Vr.playsInline=!0,Vr.setAttribute("playsinline",""),Vr.preload="auto",Vr.src="/assets/img/ref-golf-film.mp4",Vr.addEventListener("playing",function(){xc||(xc=new su(Vr),xc.colorSpace=Hi,Et[1].flaeche.uBild2.value=xc)}))}let Uv=new tr(4,4,{type:kr,samples:c?0:4}),Io=new Td(ie,Uv);Io.addPass(new Ad(st,Ze));let jr=new pc(new at(256,256),.5,.6,.78);Io.addPass(jr),(function(){let l=[1.36,2.45,3.53,4.6,5.7];jr.separableBlurMaterials.forEach(M=>M.dispose()),jr.separableBlurMaterials=l.map(function(M){let w=Math.ceil(M*3)+1,f=jr.getSeperableBlurMaterial(w),I=[];for(let Y=0;Y<w;Y++)I.push(Math.exp(-.5*Y*Y/(M*M)));return f.uniforms.gaussianCoefficients.value=I,f}),jr.threshold=.6,jr.highPassUniforms.smoothWidth.value=.38})(),(function(){let l=jr.compositeMaterial;jr.radius=0,l.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],l.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new at(1,1))};let M=(I,Y)=>`bik(blurTexture${I}, vUv, uTexel[${Y}])`,w=I=>`texture2D(blurTexture${I}, vUv)`;l.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${c?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,l.needsUpdate=!0;let f=jr.setSize.bind(jr);jr.setSize=function(I,Y){f(Math.max(8,Math.round(I*Tt)),Math.max(8,Math.round(Y*Tt))),jr.renderTargetsVertical.forEach((K,ce)=>{l.uniforms.uTexel.value[ce].set(1/K.width,1/K.height)})}})(),ie.toneMapping=sc,ie.toneMappingExposure=1,Io.addPass(new Rd);let Vu=new dc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});Io.addPass(Vu);function Fv(l){let M=l==="p",w=M?4:8,f=null,I,Y,K,ce,te,Ae,pe,ge,Xe,qe,tt,Qe=[],Ce=!1,mt=!1,Dn=!1,zt=0,ct=0;try{Ce=sessionStorage.getItem("lw-ton")==="aus"}catch{}let yt=M?.8:.5,Ot=()=>Ce||Dn?0:yt*(1-.8*zt)*(1-.85*ct),Rt=Ge=>440*Math.pow(2,(Ge-69)/12),be=0,hn=0,It=0,Nn=0,Ke=0,bn=0,yn=0,mi=0,Mn=0;function Sn(Ge,Ye){let Ne=Math.floor(f.sampleRate*Ge),nt=f.createBuffer(2,Ne,f.sampleRate);for(let Pt=0;Pt<2;Pt++){let rt=nt.getChannelData(Pt);for(let ne=0;ne<Ne;ne++)rt[ne]=(Math.random()*2-1)*(Ye?Math.pow(1-ne/Ne,Ye):1)}return nt}let Mi={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Xi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],qr=["F","C","Dm","Bb"],Xr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},bi=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],ns=60/76/4,pr=0,nn=0,is="Dm",vs=!0,sr=0,ks=0,Qi=0,ia=[],jt=[38,45,50,52,57,62,64,69],an=[38,45,50,54,57,62,64,69],on=[38,45,50,54,57,62,66,69],Un=[33,45,52,57,61,64,69,73],Kt=[on,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Un],Yn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Fe=0,F=0,Pe=0,Je=2.5,qn=-1,fn=0,ui=0,Xt=0,Ri=0,ji=0,Yi=0,Vn=M?Mi.Dm.pad:jt;function Ti(){let Ge=window.AudioContext||window.webkitAudioContext;if(!Ge)return!1;f=(function(){try{return new Ge(c?{latencyHint:"playback"}:{})}catch{return new Ge}})(),I=f.createGain(),I.gain.value=0;let Ye=f.createDynamicsCompressor();Ye.threshold.value=-16,Ye.ratio.value=4,Ye.attack.value=.01,Ye.release.value=.3,K=f.createAnalyser(),K.fftSize=1024,I.connect(Ye),Ye.connect(K),K.connect(f.destination),Y=f.createConvolver(),Y.buffer=Sn(4.2,2.4);let Ne=f.createGain();Ne.gain.value=.55,Y.connect(Ne),Ne.connect(I),te=f.createBiquadFilter(),te.type="lowpass",te.frequency.value=220,te.Q.value=.4,te.connect(I),te.connect(Y),ce=f.createGain(),ce.gain.value=1,ce.connect(te),Ae=f.createOscillator(),Ae.frequency.value=5,pe=f.createGain(),pe.gain.value=0,Ae.connect(pe),pe.connect(ce.gain),Ae.start();for(let rt=0;rt<w;rt++){let ne=f.createGain();ne.gain.value=0,ne.connect(ce);let An=[-6,7].map(function(Tr){let Ni=f.createOscillator();return Ni.type="sawtooth",Ni.frequency.value=Rt(Vn[rt]),Ni.detune.value=Tr+(rt-w/2)*1.3,Ni.connect(ne),Ni.start(),Ni}),Zr=f.createOscillator(),Ii=f.createGain();Zr.frequency.value=.05+rt*.021,Ii.gain.value=.008,Zr.connect(Ii),Ii.connect(ne.gain),Zr.start(),Qe.push({g:ne,os:An})}tt=Sn(2,0);let nt=f.createBufferSource();nt.buffer=tt,nt.loop=!0,Xe=f.createBiquadFilter(),Xe.type="bandpass",Xe.frequency.value=500,Xe.Q.value=.7,ge=f.createGain(),ge.gain.value=0,nt.connect(Xe),Xe.connect(ge),ge.connect(I),ge.connect(Y);let Pt=f.createBiquadFilter();return Pt.type="highpass",Pt.frequency.value=4200,qe=f.createGain(),qe.gain.value=0,nt.connect(Pt),Pt.connect(qe),qe.connect(I),qe.connect(Y),nt.start(),!0}function ln(Ge,Ye,Ne){Vn=Ge,Qe.forEach((nt,Pt)=>nt.os.forEach(rt=>rt.frequency.setTargetAtTime(Rt(Ge[Pt]),Ne,Ye)))}function Ee(Ge,Ye,Ne){Qe.forEach((nt,Pt)=>nt.g.gain.setTargetAtTime(Ge[Pt]||0,Ne,Ye))}function Le(Ge,Ye,Ne,nt,Pt,rt,ne){if(!mt||Ce||!(Ye>0))return;let An=Math.max(f.currentTime,Ne||0),Zr=Rt(Ge),Ii=nt||1.6,Tr=Pt||.006,Ni=f.createGain();Ni.gain.setValueAtTime(1e-4,An),Ni.gain.exponentialRampToValueAtTime(Ye,An+Tr),Ni.gain.exponentialRampToValueAtTime(1e-4,An+Tr+Ii);let gr=f.createBiquadFilter();gr.type="lowpass",gr.frequency.value=Math.min(9e3,Zr*(rt||4)),gr.Q.value=.3,gr.connect(Ni);let ci=f.createOscillator();ci.type=ne||"triangle",ci.frequency.value=Zr,ci.connect(gr);let Aa=f.createOscillator(),se=f.createGain();Aa.type="sine",Aa.frequency.value=Zr*2,se.gain.value=.16,Aa.connect(se),se.connect(gr);let At=Ni;if(f.createStereoPanner){let xs=f.createStereoPanner();xs.pan.value=Math.random()-.5,Ni.connect(xs),At=xs}let ei=f.createGain();ei.gain.value=.55,At.connect(ei),ei.connect(I),At.connect(Y),ci.start(An),Aa.start(An),ci.stop(An+Tr+Ii+.1),Aa.stop(An+Tr+Ii+.1)}function De(Ge,Ye,Ne,nt){if(!mt||Ce||!(Ye>0))return;let Pt=Math.max(f.currentTime,Ne||0),rt=f.createOscillator(),ne=f.createGain();rt.type="sine",rt.frequency.value=Rt(Ge),ne.gain.setValueAtTime(1e-4,Pt),ne.gain.exponentialRampToValueAtTime(Ye,Pt+.012),ne.gain.exponentialRampToValueAtTime(1e-4,Pt+nt),rt.connect(ne),ne.connect(I),rt.start(Pt),rt.stop(Pt+nt+.1)}function wn(Ge,Ye,Ne,nt,Pt,rt,ne){if(!mt||Ce||!(Ge>0))return;let An=Math.max(f.currentTime,Ye||0),Zr=ne||.01,Ii=f.createBufferSource(),Tr=f.createBiquadFilter(),Ni=f.createGain();Ii.buffer=tt,Ii.loop=!0,Tr.type=nt,Tr.frequency.value=Pt,Tr.Q.value=rt||.7,Ni.gain.setValueAtTime(1e-4,An),Ni.gain.exponentialRampToValueAtTime(Ge,An+Zr),Ni.gain.exponentialRampToValueAtTime(1e-4,An+Zr+Ne),Ii.connect(Tr),Tr.connect(Ni),Ni.connect(I),Ni.connect(Y),Ii.start(An),Ii.stop(An+Zr+Ne+.1)}function hi(){if(Ce||!f&&!Ti())return!1;if(f.state==="suspended"&&f.resume(),!mt){mt=!0,I.gain.setTargetAtTime(Ot(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function mr(){return be<=1?"Dm":be===2?"As":be===3?Xi[It]:be===4?"Cs":qr[Math.floor(Math.max(0,Qi-1)/2)%4]}function mn(Ge){let Ye=nn%16;Ye===0&&be===5&&Qi++;let Ne=mr();(Ne!==is||vs)&&(is=Ne,vs=!1,ln(Mi[is].pad,.012,Ge));let nt=Mi[is],Pt=1-bn;if(ia.length){let rt=ia.shift();Le(rt[0],rt[1],Ge,rt[2]),rt[3]&&Le(rt[3],rt[1]*.5,Ge+ns,rt[2])}else if(sr>0&&be<=2){sr--;let rt=x(Math.floor(hn*bi.length)+[0,1,0,2][ks++%4]-1,0,bi.length-1);Le(bi[rt],.05+.04*hn,Ge,1.1)}if(be===0)Ye%8===0&&Math.random()<.5&&Le(nt.toene[Math.floor(Math.random()*4)],.04,Ge,2.6);else if(be===1)Ye%8===0&&!sr&&Math.random()<.5&&Le(nt.toene[Math.floor(Math.random()*3)]-12,.04,Ge,2.4);else if(be===2)Ye%4===0&&Le(Ye%8?69:57,.03+.05*Ke,Ge,.9),Ye%8===0&&De(33,.08+.1*Ke,Ge,.8);else if(be===3||be===4){(Ye===0||Ye===8)&&De(nt.pad[0]<34?nt.pad[0]+12:nt.pad[0],.12+.012*It,Ge,1.4);let rt=be===4&&Nn>.5&&yn>.2;if(yn>.06?rt||Ye%2===0:Ye%4===0&&Math.random()<.6){let ne=ks++;Le(nt.toene[[0,1,2,3,2,1][ne%6]]+(be===4&&ne%12>5?12:0),(.028+.03*yn)*(1+.5*Nn),Ge,1)}be===4&&Ye%4===0&&De(36,.05+.12*Nn,Ge,.5)}else{(Ye===0||Ye===8||Ye===14)&&De(nt.pad[0]+12,(Ye===14?.1:.16)*(.4+.6*Pt),Ge,1.3),(Ye===0||Ye===8)&&yn>.05&&De(31,.16*Math.min(1,yn*2)*Pt,Ge,.22);let rt=ks++;if((yn>.06?Ye%2===0:Ye%4===0)&&Le(nt.toene[[0,2,1,3,2,1,3,2][rt%8]]+(rt%16>7?12:0),(.022+.03*yn)*(.3+.7*Pt),Ge,1.1),Ye===0||Ye===8){let ne=Xr[is];ne&&Le(ne[Math.max(0,Qi-1)%2*2+(Ye?1:0)],.05*(.5+.5*Pt),Ge,2.6,.03,3)}}nn++}function Ut(Ge,Ye){if(mi+=Ge,mi>.15){mi=0;let Ne=be===0?240:be===1?240+420*hn:be===2?700+500*Ke:be===3?900+150*It:be===4?2100+1500*Nn:500+2900*(1-.75*bn),nt=be<=1?.6+.3*hn:be===2?.95:be===3?.8+.04*It:be===4?1.1+.2*Nn:1.15-.45*bn;te.frequency.setTargetAtTime(Ne+2400*Mn,Ye,.4),Ee([.1,.085,.075,.065].map(Pt=>Pt*nt),.6,Ye)}for(pr<Ye-.5&&(pr=Ye+.02);pr<Ye+.14;)mn(pr),pr+=ns}function Qt(Ge,Ye){let Ne=be===4?v(.93,1,Nn):0;if(Yi-=Ge,be===5){if(Xt+=ui,Xt>1e3&&Yi<=0){Xt=0,Fe=(Fe+1)%Kt.length;let Pt=1-.7*bn;De(Kt[Fe][0]+12,.12*Pt,Ye,1.8),Le(Kt[Fe][7]+12,.04*Pt,Ye,3,.08,3),Mn=Math.max(Mn,.25*Pt)}}else Xt=0;be===5||be===3?(Ri+=ui,Ri>130&&(Ri=0,Le(Vn[2+[0,2,1,3,2,4,3,5][ji++%8]]+12,(.018+.03*yn)*(1-.6*bn)*(be===3?.7:1),Ye,1.8,.02,3))):Ri=0;let nt=be<=2?jt:be===3?It>=5?on:It>=2?an:jt:be===4?Un:Kt[Fe];if(nt!==Vn&&ln(nt,.015,Ye),mi+=Ge,mi>.12){mi=0;let Pt=be===2||be===4?1:.72+.6*yn,rt=[.085,.075,.07,.06,.055,.05,.045,.04],ne=rt.map(function(Zr,Ii){let Tr=be===0?Ii<2?.5:0:be===1?Ii<2?.5+.3*hn:x(hn*7-(Ii-2),0,1)*.9:be===2?1+.15*Ke:be===3?1+.05*It:be===4?(1.25+.35*Nn)*(1-.75*Ne):(1.2-.6*bn)*(Ii>5?.8:1);return Zr*Tr*Pt});Ee(ne,be===4?.25:.4,Ye);let An=be===0?200:be===1?200+700*hn:be===2?950+400*Ke:be===3?1100+170*It:be===4?(2400+2200*Nn)*(1-.6*Ne):600+2200*(1-.7*bn);te.frequency.setTargetAtTime(An*.6*(.8+.55*yn)+1300*Mn,Ye,be===4?.2:.35),pe.gain.setTargetAtTime(be===4?.3*Nn*(1-Ne):0,Ye,.2),Ae.frequency.setTargetAtTime(5+5*Nn,Ye,.3),qe.gain.setTargetAtTime(be===4?.02*Nn*(1-Ne):be===5?.005*(1-bn):0,Ye,.3)}be===4&&(Pe-=Ge,Pe<=0&&(Pe=.62-.36*Nn,De(33,(.06+.16*Nn)*(1-Ne),Ye,.28))),Je-=Ge,Je<=0&&be!==4&&be!==2&&(Je=be===5?2+Math.random()*3:3.5+Math.random()*4,Le(Vn[3+Math.floor(Math.random()*5)]+12,(be===5?.028:.018)*(1-.5*bn),Ye,3.2,.12,3))}return{start:hi,laeuft:()=>mt&&!Ce,aus:()=>Ce,schalte(){Ce=!Ce;try{sessionStorage.setItem("lw-ton",Ce?"aus":"an")}catch{}return Ce?(f&&I.gain.setTargetAtTime(0,f.currentTime,.15),mt=!1):hi(),!Ce},takt(Ge,Ye,Ne,nt,Pt){if(!mt||Ce)return;let rt=f.currentTime;Math.abs((Pt||0)-zt)>.02&&(zt=Pt||0,Dn||I.gain.setTargetAtTime(Ot(),rt,2.2)),be=nt?5:Ye<G.ideen[0]?0:Ye<G.ring[0]?1:Ye<G.zuend?2:Ye<G.linie?3:4,Ye<G.loesungen-.02?It=0:Ye>=G.linie&&(It=8),Ye<G.ideen[0]?hn=0:Ye>=G.ring[0]&&(hn=1),Nn=v(G.linie,Me,Ye),Ke=v(G.ring[0],G.zuend,Ye),bn=v(.84,.97,Ye);let ne=Math.min(1,Math.abs(Ne)*9);if(yn+=(ne-yn)*(1-Math.exp(-Ge*4)),Mn*=Math.exp(-Ge*.55),ge.gain.setTargetAtTime(ne*(M?.06:.1),rt,.12),Xe.frequency.setTargetAtTime(350+ne*1500,rt,.2),!fn){let An=document.querySelector(".lw-weg");fn=Math.max(4e3,(An?An.offsetHeight:0)-innerHeight)}ui=qn<0?0:Math.abs(Ye-qn)*fn,qn=Ye,M?Ut(Ge,rt):Qt(Ge,rt)},ereignis(Ge,Ye){if(!mt||Ce)return;let Ne=f.currentTime;if(M)if(Ge==="idee")hn=x(Ye,0,1);else if(Ge==="wunsch"){let nt=x(Math.floor(hn*bi.length),0,bi.length-1);wn(.05,Ne,.035,"bandpass",2600,1,.003),Le(bi[nt],.095,Ne,2.2,.004),Le(bi[nt]+7,.045,Ne+.09,2.2)}else if(Ge==="ring")vs=!0,Le(69,.07,Ne,3,.05),Le(76,.04,Ne+.1,2.8,.05);else if(Ge==="enger")wn(.035,Ne,1,"bandpass",1400,.8,2.2);else if(Ge==="zuenden2")be=3,It=0,nn=0,pr=Ne+.03,vs=!0,De(34,.42,Ne,2.4),De(46,.2,Ne,2),wn(.1,Ne,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((nt,Pt)=>Le(nt,.07,Ne+.035*Pt,3.4)),Mn=.4;else if(Ge==="muendung"){It=Math.max(It,Math.min(8,Ye+1)),vs=!0;let nt=Mi[Xi[It]];Le(nt.toene[3]+12,.055,Ne,2.6,.02),De(nt.pad[0]<34?nt.pad[0]+12:nt.pad[0],.14,Ne,1.6)}else if(Ge==="bruch")be=5,Qi=0,nn=0,pr=Ne+.03,vs=!0,ks=0,De(29,.5,Ne,3.2),De(41,.3,Ne,2.8),wn(.12,Ne,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((nt,Pt)=>Le(nt,.075,Ne+.03*Pt,4.2)),Mn=1;else if(Ge==="bahn")ia.length<4&&ia.push([[65,67,69,72,74,77,81][Ye%7],.06,2.2]);else if(Ge==="werk"){let nt=Mi[is];De(nt.pad[0]+12,.25,Ne,2.2),wn(.05,Ne,2,"highpass",2500,.5,.25),nt.toene.concat([nt.toene[0]+12,nt.toene[2]+12]).forEach((Pt,rt)=>Le(Pt+12,.055,Ne+.04*rt,3.6)),Mn=.5}else Ge==="welle"?ia.length<3&&ia.push([Mi[is].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ge==="zuenden"?(Le(74,.09,Ne,2.6),Le(81,.05,Ne+.12,2.4)):Ge==="funke"?(Le(62,.08,Ne,2.6),Le(69,.06,Ne+.14,2.6),Le(74,.05,Ne+.28,2.8)):Ge==="feld"?(Le(77,.04,Ne,2.4),Le(81,.03,Ne+.12,2.4)):Ge==="tipp"&&Le([72,74,77,79,81,84][Ye%6],.018,Ne,.7);else if(Ge==="idee")hn=x(Ye,0,1);else if(Ge==="wunsch"){let nt=Yn[x(Math.floor(hn*Yn.length),0,Yn.length-1)];wn(.05,Ne,.035,"bandpass",2600,1,.003),Le(nt,.09,Ne,2.6,.006,3),Le(nt+7,.04,Ne+.08,2.4,.01,3),ce.gain.setTargetAtTime(1.18,Ne,.03),ce.gain.setTargetAtTime(1,Ne+.09,.22)}else Ge==="ring"?(Le(69,.05,Ne,3.6,.45,2.5),Le(76,.03,Ne+.1,3.4,.5,2.5)):Ge==="enger"?wn(.05,Ne,1,"bandpass",1400,.8,2.2):Ge==="zuenden2"?(De(26,.5,Ne,2.6),De(38,.3,Ne,2.2),wn(.14,Ne,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((nt,Pt)=>Le(nt,.05,Ne+.02*Pt,4,.15,2.5)),Mn=.5):Ge==="muendung"?(It=Math.max(It,Math.min(8,Ye+1)),Le([62,64,66,69,71,74,76,78][Ye%8],.055,Ne,3.2,.18,2.5),De(38,.1,Ne,1.6)):Ge==="bruch"?(be=5,Fe=0,F=0,De(26,.6,Ne,3.6),De(38,.35,Ne,3.2),wn(.07,Ne,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((nt,Pt)=>Le(nt,.05,Ne+.015*Pt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(nt=>Le(nt[0],.075,Ne+nt[1],nt[2],.07,3.5)),Mn=1):Ge==="bahn"?(Fe=[0,2,1,3,0,2,3][Ye%7],Yi=2.5,Xt=0,De(Kt[Fe][0]+12,.16,Ne,2),wn(.03,Ne,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][Ye%7],.06,Ne,2.8,.05,3),Le(Kt[Fe][5]+12,.035,Ne+.12,2.6,.05,3),Mn=Math.max(Mn,.4)):Ge==="werk"?(Fe=0,Yi=4,Xt=0,De(26,.42,Ne,3),De(38,.3,Ne,2.6),wn(.05,Ne,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((nt,Pt)=>Le(nt,.045,Ne+.015*Pt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(nt=>Le(nt[0],.06,Ne+nt[1],nt[2],.07,3.5)),Mn=.8):Ge==="welle"?Le(Vn[4+Math.floor(Math.random()*4)]+12,.035,Ne,2.6,.06,2.5):Ge==="zuenden"?(Le(74,.06,Ne,2.8,.02,3),Le(81,.03,Ne+.1,2.6,.02,3)):Ge==="funke"?(Le(62,.05,Ne,3,.05,3),Le(69,.04,Ne+.15,3,.05,3),Le(74,.035,Ne+.3,3,.05,3)):Ge==="feld"?(Le(74,.03,Ne,2.4,.03,3),Le(81,.02,Ne+.12,2.4,.03,3)):Ge==="tipp"&&Le([74,76,78,81,83,86][Ye%6],.014,Ne,.7,.02,2.5)},ducke(Ge){Dn=Ge,f&&mt&&I.gain.setTargetAtTime(Ot(),f.currentTime,Ge?.25:.8)},pegel(){if(!K)return 0;let Ge=new Float32Array(K.fftSize);K.getFloatTimeDomainData(Ge);let Ye=0;for(let Ne=0;Ne<Ge.length;Ne++)Ye+=Ge[Ne]*Ge[Ne];return Math.sqrt(Ye/Ge.length)},zustand(){return f?f.state:"keiner"},leiser(){return zt},stille(Ge){Math.abs(Ge-ct)<.01||(ct=Ge,f&&mt&&!Dn&&I.gain.setTargetAtTime(Ot(),f.currentTime,.6))},stilleWert(){return ct}}}let xn=s==="p"||s==="q"?Fv(s):(function(l){let M=/^s[2-5]$/.test(l)?+l[1]:0,w=M>=2;w&&(l="s");let f=null,I,Y,K,ce,te=[],Ae,pe,ge=!1,Xe=!1,qe=!1,tt=0,Qe=0,Ce=0,mt=0,Dn=1.5;try{ge=sessionStorage.getItem("lw-ton")==="aus"}catch{}let zt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ct=l==="x"||l==="y",yt=l==="v"||l==="w"||ct,Ot=l==="z"||l==="zz",Rt=l==="zz",be=/^z[1-4]$/.test(l),hn=be?+l[1]:0,It=l==="x"||Ot?"t":l==="y"?"w":be?["t","u","w","v"][hn-1]:l,Nn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:It==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:It==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:It==="t"?[zt[2],zt[3],zt[0],zt[1]]:It==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:zt,Ke=It==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:It==="u"||It==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],bn=It==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:It==="u"||It==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],yn=It==="t"?41:It==="w"?40:38,mi=It==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:It==="u"||It==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],Mn=1,Sn=0,Mi=null,Xi=-1,qr=null,Xr=null,bi=0,ns=l==="s"||l==="t"||l==="u"||yt||Ot||be,pr=l==="r"||ns,nn=1,is=.55,vs=0,sr=()=>ge||qe?0:is*(1-.8*tt)*(1-.85*vs)*(1-.75*bi),ks={};function Qi(h,m){let d=h+"/"+(m||0);if(ks[d])return ks[d];let b=Math.floor(f.sampleRate*h),S=ks[d]=f.createBuffer(2,b,f.sampleRate);for(let T=0;T<2;T++){let C=S.getChannelData(T);for(let z=0;z<b;z++)C[z]=(Math.random()*2-1)*(m?Math.pow(1-z/b,m):1)}return S}function ia(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(c?{latencyHint:"playback"}:{})}catch{return new h}})(),I=f.createGain(),I.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,ce=f.createAnalyser(),ce.fftSize=1024,I.connect(m),m.connect(ce),ce.connect(f.destination),K=f.createConvolver(),K.buffer=Qi(c?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,K.connect(d),d.connect(I),Y=f.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=230,Y.Q.value=.5,Y.connect(I),Y.connect(K),Nn[0].forEach(function(S,T){let C=f.createGain();C.gain.value=0,C.connect(Y);let z=[-7,6].map(function(re){let ae=f.createOscillator();return ae.type="sawtooth",ae.frequency.value=S,ae.detune.value=re+(T-2)*1.5,ae.connect(C),ae.start(),ae}),V=f.createOscillator(),$=f.createGain();V.frequency.value=.05+T*.023,$.gain.value=.012,V.connect($),$.connect(C.gain),V.start(),te.push({g:C,os:z})});let b=f.createBufferSource();return b.buffer=Qi(2,0),b.loop=!0,pe=f.createBiquadFilter(),pe.type="bandpass",pe.frequency.value=500,pe.Q.value=.7,Ae=f.createGain(),Ae.gain.value=0,b.connect(pe),pe.connect(Ae),Ae.connect(I),Ae.connect(K),b.start(),Mi=Qi(.05,1.5),pr&&(qr=Qi(.3,2),Xr=Qi(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>Qi(S[0],S[1])),!0}function jt(h,m,d,b,S){if(!Xe||ge)return;let T=f.currentTime+(d||0),C=b||2.4;h*=nn;let z=f.createGain();z.gain.setValueAtTime(0,T),z.gain.linearRampToValueAtTime(m,T+.008),z.gain.exponentialRampToValueAtTime(1e-4,T+C);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(z);let $=f.createOscillator(),re=f.createGain();$.type="sine",$.frequency.value=h*2.76,re.gain.value=.22,$.connect(re),re.connect(z);let ae=z;S&&(ae=f.createGain(),z.connect(ae),S.push({g:ae,von:T,bis:T+C}));let O=ae;if(f.createStereoPanner){let gt=f.createStereoPanner();gt.pan.value=Math.random()*1.4-.7,ae.connect(gt),O=gt}let Ue=f.createGain();Ue.gain.value=.45,O.connect(Ue),Ue.connect(I),O.connect(K),V.start(T),$.start(T),V.stop(T+C+.1),$.stop(T+C+.1)}function an(h,m){if(!Xe||ge)return;let d=f.currentTime;jt(h,m,0,1.1),h<900&&jt(h*2,m*.5,0,.8);let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Mi,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.04),b.connect(S),S.connect(T),T.connect(I),b.start(d)}let on=h=>440*Math.pow(2,(h-69)/12)*nn,Un=h=>Math.max(f.currentTime,h||0),Kt=be?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][hn-1]:It==="v"?[43,40,36,38]:It==="w"?[45,49,50,52]:It==="t"?[41,36,38,34]:It==="u"?[38,36,43,45]:[38,34,41,36],Yn=[38,41,43,45],Fe=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],F=60/(be?[92,100,112,76][hn-1]:It==="u"?104:It==="w"?80:92)/2,Pe=0,Je=0,qn=0,fn=0,ui=0,Xt=0,Ri=0,ji=-1,Yi=0,Vn=0,Ti=0,ln=0,Ee=0,Le=-1,De=-1,wn=0,hi=0,mr=0,mn=0,Ut=0,Qt=0,Ge=0,Ye=0,Ne=0,nt=[],Pt=!1;function rt(h,m){Ce=h;let d=Un(m);te.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(d),T.frequency.setTargetAtTime(Nn[h][S]*nn,d,.04)}))}function ne(h,m,d,b,S,T){if(nt.length>40){let gt=f?f.currentTime:0;nt=nt.filter(en=>en.bis>gt)}if(!Xe||ge||!(m>0))return;m*=2.8;let C=Un(d),z=on(h),V=S||.07,$=Math.max(.2,b||1.2),re=f.createGain();re.gain.setValueAtTime(1e-4,C),re.gain.linearRampToValueAtTime(m,C+V),re.gain.setTargetAtTime(m*.7,C+V,.35),re.gain.setTargetAtTime(1e-4,C+$,.18);let ae=f.createBiquadFilter();ae.type="lowpass",ae.Q.value=.4,ae.frequency.value=Math.min(T?3200:2400,z*(T||3.2)),ae.connect(re),[[z,"sawtooth",.5],[z,"triangle",.6],[z/2,"triangle",.45]].forEach(function(gt){let en=f.createOscillator(),Rn=f.createGain();en.type=gt[1],en.frequency.value=gt[0],Rn.gain.value=gt[2],en.connect(Rn),Rn.connect(ae),en.start(C),en.stop(C+$+1.3)});let O=f.createGain();re.connect(O),nt.push({g:O,von:C,bis:C+$+1.4});let Ue=f.createGain();Ue.gain.value=.5,O.connect(Ue),Ue.connect(I),O.connect(K)}function An(h){nt.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),nt=[]}let Zr=c?.45:.25,Ii=[],Tr=0,Ni=-9;function gr(h,m,d){if(!(m<f.currentTime+.03)&&(Ii.push({g:h,von:m,bis:d}),Ii.length>120)){let b=f.currentTime;Ii=Ii.filter(S=>S.von>b)}}function ci(h){Ii.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),Ii=[],nt=nt.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Aa(h){for(mn<h-.5&&(mn=h+.02);mn<h-.06;)Ut%8===0&&(Ut>>3)%4===0&&Qt++,Ut++,mn+=F;for(;mn<h+Zr;)(be?Yx:Ot?Ox:ct?Bx:yt?Ux:l==="t"?Cx:l==="u"?Ix:w?t_:Tx)(mn),mn+=F}function se(h,m,d){if(!Xe||ge||!(m>0))return;m*=1.3;let b=Un(d),S=on(h),T=f.createOscillator(),C=f.createOscillator(),z=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=S,C.type="sine",C.frequency.value=S*2,z.gain.value=.5,C.connect(z),z.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,b),V.gain.exponentialRampToValueAtTime(m,b+.005),V.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=f.createGain();$.gain.value=.4,V.connect(I),V.connect($),$.connect(K),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let re=f.createBufferSource(),ae=f.createBiquadFilter(),O=f.createGain();re.buffer=qr,ae.type="lowpass",ae.frequency.value=260,ae.Q.value=.7,O.gain.setValueAtTime(m*1.2,b),O.gain.exponentialRampToValueAtTime(1e-4,b+.22),re.connect(ae),ae.connect(O),O.connect(I),re.start(b),gr(V,b,b+1.2),gr(O,b,b+.3)}function At(h,m,d){if(!Xe||ge||!(m>0))return;m*=2.6;let b=Un(d),S=on(h),T=f.createGain(),C=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[S,.6],[S*2,.3]].forEach(function(V){let $=f.createOscillator(),re=f.createGain();$.type="sawtooth",$.frequency.value=V[0],re.gain.value=V[1],$.connect(re),re.connect(C),$.start(b),$.stop(b+.3)});let z=f.createGain();z.gain.value=.6,T.connect(z),z.connect(I),T.connect(K),gr(T,b,b+.3)}function ei(h,m){if(!Xe||ge||!(h>0))return;let d=Un(m),b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Mi,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.045),b.connect(S),S.connect(T),T.connect(I),T.connect(K),b.start(d),gr(T,d,d+.1)}function xs(h,m,d){if(!Xe||ge)return;let b=Un(m),S=f.createBufferSource(),T=f.createBiquadFilter(),C=f.createGain();S.buffer=Xr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(h,b+d),C.gain.exponentialRampToValueAtTime(1e-4,b+d+.08),S.connect(T),T.connect(C),C.connect(I),C.connect(K),S.start(b),S.stop(b+d+.2)}function Ar(h,m,d,b,S,T,C){(C||Fe)[h].forEach(function(z){ne(z[0],b,m+z[1]*d,z[2]*d*.95),T&&ne(z[0]-12,b*.55,m+z[1]*d,z[2]*d*.95,.06,4.2),S&&jt(on(z[0]+12)/nn,b*.5,Math.max(0,m+z[1]*d-f.currentTime),2.2,nt)})}function Mx(h,m,d,b,S,T){if(!Yi){let ae=document.querySelector(".lw-weg");Yi=Math.max(4e3,(ae?ae.offsetHeight:0)-innerHeight)}let C=ji<0?0:m-ji,z=Math.abs(C)*Yi,V=C>0;ji=m,Ri=m,Pe=b?5:m<G.ideen[0]?0:m<G.ring[0]?1:m<G.zuend?2:m<G.linie?3:4,m<G.loesungen-.02?Je=0:m>=G.linie&&(Je=8),m<G.ideen[0]?Sn=0:m>=G.ring[0]&&(Sn=1),qn=Pe===4?x((m-G.linie)/(Me-G.linie),0,1):0,fn=v(.84,.97,m),ui+=(T-ui)*(1-Math.exp(-h*4));let $=Math.min(1,ui*1.6);Xt+=($-Xt)*(1-Math.exp(-h*($>Xt?5:.7))),ns&&S<Ge&&(Xt=Math.max(Xt,.7));let re=Pe===4&&!ns?v(.93,.985,qn):0;(Math.abs(re-bi)>.03||re===0!=(bi===0))&&(bi=re,qe||I.gain.setTargetAtTime(sr(),S,.08)),w&&jx(h,S,T),l==="r"?bx(z,V,S):Aa(S)}function bx(h,m,d){if(Pe===0||Pe===2)Ce!==0&&d>hi&&rt(0),wn=0;else if(Pe===1){let S=Math.min(3,Math.floor(Sn*4));S!==wn&&(wn=S,rt(S),m&&(ne(Kt[S]+12,.05,0,2.8,.25),se(Kt[S],.12)))}let b=-1;if(Pe===4&&qn<.93&&(b=Math.min(31,Math.floor(qn/.93*32))),b!==Le){if(b>=0&&m&&d-Ee>.05){Ee=d;let S=b>>3;S!==De&&(De=S,rt([0,2,1,0][S]),ne([69,72,74,76][S],.06+.012*S,0,2.4,.12),se(Yn[S],.22+.06*S)),At(Yn[S]+(b%2?12:0),(.05+.05*qn)*(b%4===0?1.3:1)),b%4===2&&se(Yn[S],.08+.12*qn),b===26&&xs(.05,0,1.2)}Le=b}if(Pe!==4&&(De=-1),(Pe===3||Pe===5)&&d>hi){Vn+=h;let S=Pe===3?115:95*(1+1.5*fn);if(Vn>=S&&(Vn=0,d-Ee>.07)){Ee=d;let T=Ti%16,C=1-.65*fn;Pe===5&&T===0&&Ti>0&&(ln=(ln+1)%4,rt(ln),se(Kt[ln],.2*C),fn<.3&&d-mr>1.7&&(mr=d,Ar(ln,d+.02,.36,.06,!1))),At(Kt[Ce]+[0,12,7,12][T%4],Pe===3?.03+.03*ui:(.035+.045*ui)*C),Ti++}}else Vn=0}let Ra="aus",Mp=0,bp=1;function Sx(h){if(!Xe||ge)return;let m=Un(h),d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=Mi,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),d.connect(b),b.connect(S),S.connect(I),d.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=f.createOscillator(),z=f.createGain();C.type="triangle",C.frequency.value=T[0],z.gain.setValueAtTime(T[1],m),z.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),C.connect(z),z.connect(I),C.start(m),C.stop(m+.1)})}function Ex(h){let m=0;for(let d=mn-F;d>h+.012;d-=F)m++;for(let d=1;d<=m;d++)(Ut-d)%32===0&&Qt--;Ut=Math.max(0,Ut-m),mn-=m*F}function vg(h,m,d){if(Ra==="ruhe")return m===0&&Ce!==0&&rt(0,h),(m===0||m===4)&&se(38,m?.035:.06,h),m===0&&d%2===0&&(ne(57,.02,h,F*11,.5),ne(62,.014,h,F*11,.5)),!0;if(Ra==="wirbel"){let b=Mp;m===0&&Ce!==3&&rt(3,h),m===0||m===4||b>.5&&(m===3||m===6)?se(36,(m===0?.18:.11)+.14*b,h):b>.7&&se(36,.05+.5*(b-.7),h),b>.84&&se(36,.04+.42*(b-.7),h+F/2),At(36+(m%2?12:0),.04+.05*b,h),b>.25&&(ei(.012+.035*b,h),ei(.008+.025*b,h+F/2));let S=Math.min(3,Math.floor(b*4));if(S!==De||m===0&&h-Ne>F*3.5){let T=S!==De;De=S,Ne=h,ne([67,69,70,72][S],.055+.04*b,h,F*(T&&m?5:7.5),.1),S===3&&(ne(60,.045,h,F*7.5,.12),ne(55,.045,h,F*7.5,.12))}return!0}if(Ra==="stopp")return m===0&&se(36,.035,h),!0;if(Ra==="finale"){let b=[2,3,0,1][d],S=Kt[b],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==Ce&&rt(b,h),C&&Math.abs(h-Ni)>.05&&se(S,C*T,h),m===0&&se(S-12,.16*T,h),At(S+(m%2?12:0),.075*T,h),m===0&&(Ar(b,h,F*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(z){ne(z,.04,h,F*7.6,.08,4)})),!0}return!1}function wx(h,m){let d=Ra;if(h!==d){Ra=h,De=-1;{let b=h==="aus"?1:.16;b!==bp&&(bp=b,Dr())}if(h==="finale"&&(d==="stopp"||d==="wirbel")){let b=F*2,S=m+2*b;ci(m),An(m),Ut=0,Qt=0,Pt=!1,mn=S,Xt=Math.max(Xt,.8),Ge=S+8*b,rt(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ne(T[0],T[1],m+.015,b*2.3,.045,T[2])}),se(41,.42,m+.015),se(29,.22,m+.015),Sx(m+.015),se(41,.15,m+b),At(41,.07,m+b),se(36,.2,m+1.5*b),At(36,.08,m+1.5*b),se(36,.25,m+1.75*b),At(48,.09,m+1.75*b)}else ci(m),(h!=="aus"||d!=="finale")&&An(m),Ex(m)}}function Tx(h){let m=Ut%8,d=(Ut>>3)%4;if(m===0&&d===0&&Qt++,Ra!=="aus"&&Pe===5&&vg(h,m,d)){Ut++;return}let b=Pe===0||Pe===2||Pe===4&&qn>.55,S=b?0:d,T=Kt[S],C=Xt,z=1-.7*fn;if(m===0&&S!==Ce&&rt(S,h),Pe===0)m===0&&se(38,.04,h);else if(Pe===1)m===0&&(se(T,.07+.1*C,h),ne(T+12,.023+.016*Sn,h,F*7,.3)),C>.12&&At(T+(m%2?12:0),.02+.035*C,h);else if(Pe===2){let V=v(G.ring[0],G.zuend,Ri);m%2===0&&se(m%4?45:38,.06+.2*V,h),At(38+(m%2?12:0),.03+.05*V,h),m===0&&ne(57,.04+.03*V,h,F*7,.2)}else if(Pe===3)m===0?se(T,.16+.1*C,h):m===4&&se(T,.07+.06*C,h),At(T+(m%2?12:0),.03+.04*C,h),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,F*2,.05+.03*C+.004*Je,Je>=7);else if(Pe===4){let V=qn;if(bi<.5){m===0||m===4||V>.5&&(m===3||m===6)?se(T,(m===0?.2:.12)+.14*V,h):V>.72&&se(38,.05+.5*(V-.72),h),V>.84&&se(38,.04+.45*(V-.72),h+F/2),At(T+(m%2?12:0),.045+.05*V,h),V>.3&&(ei(.012+.035*V,h),ei(.008+.025*V,h+F/2));let $=Math.min(3,Math.floor(V*4));if($!==De||m===0&&h-Ne>F*3.5){let re=$!==De;De=$,Ne=h,ne([69,72,74,76][$],.06+.04*V,h,F*(re&&m?5:7.5),.1),$===3&&(ne(64,.05,h,F*7.5,.12),ne(57,.05,h,F*7.5,.12))}}}else{let V=(.25+.75*C)*z,$=[.4,0,0,.16,.28,0,.2,0][m],re=Qt===1&&Pt,ae=Math.abs(h-Ni)>.05;$&&ae&&(fn<.6||m===0)&&se(T,$*V,h),re&&m===0&&se(T-12,.19*V,h),fn<.6&&ae&&At(T+(m%2?12:0),(.03+.05*C)*z,h),m===0&&(Qt%2===1&&fn<.5?Ar(d,h,F*2,(.05+.05*C)*z,!0,re):ne(T+24,(.035+.02*C)*z,h,F*7.5,.25)),Qt%2===0&&(m===2||m===5)&&fn<.6&&jt(Ke[4+Ut*3%6],.03*V,Math.max(0,h-f.currentTime),2)}Pe!==4&&(De=-1),Ut++}let Ca=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Cl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Ax=[69,67,74,76],Rx=[[66,67,71,74],[69,72,74,76]],ph=[0,7,12,0,7,12,0,7],Sp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],mh=0;function Ep(h){let m=Math.max(h,mn);for(;m-F>h+.01;)m-=F;if(m-Ye>F*.9){Ye=m;let d=Kt[Ce]||Kt[0];se(d>46?d-12:d,.14,m),At(d+12,.07,m)}}function rs(h,m){let d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=Qi(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(b),b.connect(S),S.connect(I),S.connect(K),d.start(h)}function Cx(h){let m=Ut%8,d=(Ut>>3)%4;m===0&&d===0&&Qt++,nn!==1&&Pe!==5&&m===0&&(nn=1,Ce=-1);let b=Pe===0||Pe===2?0:Pe===4&&qn>.55?1:d,S=Kt[b],T=Xt,C=1-.7*fn;if(m===0&&b!==Ce&&rt(b,h),Pe===0)m===0&&se(41,.04,h);else if(Pe===1)m===0&&(se(S,.07+.1*T,h),ne(S+12,.023+.016*Sn,h,F*7,.3),ne(S+19,.011+.01*Sn,h,F*7,.4)),T>.12&&At(S+(m%2?12:0),.02+.035*T,h);else if(Pe===2){let z=v(G.ring[0],G.zuend,Ri);m%2===0&&se(m%4?36:41,.06+.2*z,h),At(41+(m%2?12:0),.03+.05*z,h),m===0&&ne(60,.04+.03*z,h,F*7,.2)}else if(Pe===3)m===0?se(S,.16+.1*T,h):m===4&&se(S,.07+.06*T,h),At(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,F*2,.05+.03*T+.004*Je,Je>=7,!1,Ca);else if(Pe===4){let z=qn;m===0||m===4||z>.5&&(m===3||m===6)?se(S,(m===0?.2:.12)+.14*z,h):z>.72&&se(36,.05+.5*(z-.72),h),z>.84&&se(36,.04+.45*(z-.72),h+F/2),At(S+(m%2?12:0),.045+.05*z,h),z>.3&&(ei(.012+.035*z,h),ei(.008+.025*z,h+F/2));let V=Math.min(3,Math.floor(z*4));if(V!==De||m===0&&h-Ne>F*3.5){let $=V!==De;De=V,Ne=h,ne([67,72,74,76][V],.06+.04*z,h,F*($&&m?5:7.5),.1),V===3&&(ne(72,.042,h,F*7.5,.12),ne(67,.042,h,F*7.5,.12),ne(60,.036,h,F*7.5,.12))}}else{let z=(.25+.75*T)*C,V=[.42,0,0,.14,.28,0,.2,.1][m],$=Qt===1&&Pt,re=Qt%2===1;V&&(fn<.6||m===0)&&se(S,V*z,h),$&&m===0&&se(S-12,.19*z,h),fn<.6&&At(S+[0,12,7,12][m%4],(.03+.05*T)*C,h),m===0&&(fn<.5?(ne(S+12,(.026+.02*T)*C,h,F*7.5,.2,4.5),Ar(d,h,F*2,(.05+.05*T)*C,re||$,!re||$,re?Ca:Cl)):ne(S+24,(.035+.02*T)*C,h,F*7.5,.25))}Pe!==4&&(De=-1),Ut++}function Px(h,m,d){let b=F*2;if(h==="ring")ne(48,.05,0,3.2,.3),ne(55,.04,0,3.2,.3),se(48,.22);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),Ep(d);else if(h==="zuenden2")nn=1,ci(d),Je=0,Pe=3,Ut=0,mn=d+.03,se(29,.28),Ar(0,d+.04,b,.08,!0,!1,Ca);else if(h==="bruch"){let S=d+2*b;nn=1,ci(d),An(d),Pe=5,Ut=0,Qt=0,Pt=!0,mn=S,Xt=Math.max(Xt,.8),Ge=S+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),se(41,.3,d+.015),se(41,.15,d+b),At(41,.07,d+b),se(48,.2,d+1.5*b),At(48,.08,d+1.5*b),se(48,.25,d+1.75*b),At(53,.09,d+1.75*b),xs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;ci(d),An(d),nn=m?Math.pow(2,2/12):1,Ut=0,Qt=0,Pt=!0,mn=S,Xt=Math.max(Xt,.7),Ge=S+8*b,rt(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ne(T[0],T[1],d+.012,b*2.2,.04,T[2])),se(41,.4,d+.012),se(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>jt(on(T[0])/nn,T[1],.015,4.5)),rs(d,.06),se(36,.14,d+b),se(36,.19,d+1.5*b),At(48,.07,d+1.5*b),se(36,.25,d+1.75*b),At(48,.09,d+1.75*b),xs(.03,d+.9*b,1.05*b)}}function Ix(h){let m=Ut%8,d=(Ut>>3)%4;m===0&&d===0&&Qt++;let b=Pe===0||Pe===2||Pe===4&&qn>.55,S=b?0:d,T=Kt[S],C=Xt,z=1-.7*fn,V=m===0||m===3||m===6;if(m===0&&S!==Ce&&rt(S,h),Pe===0)m===0&&se(38,.04,h);else if(Pe===1)m===0&&(se(T,.07+.1*C,h),ne(T+12,.022+.015*Sn,h,F*7,.3),ne(T+19,.013+.012*Sn,h,F*7,.4)),C>.12&&ro(T,.018+.03*C,h,m);else if(Pe===2){let $=v(G.ring[0],G.zuend,Ri);V&&se(38,.06+.2*$,h),ro(38,.03+.045*$,h,m),m===0&&(ne(57,.04+.03*$,h,F*7,.2),ne(50,.03+.02*$,h,F*7,.2))}else if(Pe===3){if(m===0?se(T,.16+.1*C,h):V&&se(T,.06+.06*C,h),ro(T,.028+.038*C,h,m,Je>=5),m===0&&Je>=[1,3,5,7][d]){let $=Ax[d];ne($,.045+.03*C+.004*Je,h,F*7.5,.2,4),ne($-12,.03+.015*C,h,F*7.5,.25,4),Je>=7&&jt(on($+12)/nn,.03,Math.max(0,h-f.currentTime),2.6,nt)}}else if(Pe===4){let $=qn;V?se(T,(m===0?.2:.11)+.14*$,h):$>.72&&se(38,.05+.5*($-.72),h),$>.84&&se(38,.04+.45*($-.72),h+F/2),ro(T,.04+.045*$,h,m,$>.4),$>.3&&(ei(.012+.035*$,h),ei(.008+.025*$,h+F/2));let re=Math.min(3,Math.floor($*4));if(re!==De||m===0&&h-Ne>F*3.5){let ae=re!==De;De=re,Ne=h,ne([69,71,74,76][re],.06+.04*$,h,F*(ae&&m?5:7.5),.1),re===3&&(ne(69,.05,h,F*7.5,.12),ne(62,.05,h,F*7.5,.12))}}else{let $=(.25+.75*C)*z,re=[.44,0,0,.24,0,0,.3,0][m],ae=Qt===1&&Pt,O=ae||mh>0;if(re&&(fn<.6||m===0)&&se(T,re*$,h),m===0&&(ae||C>.5)&&se(T-12,.17*$,h),fn<.6&&(ro(T,(.03+.045*C)*z,h,m,O||C>.35),C>.3&&m%2&&ei(.008+.02*C,h)),m===0){let Ue=Rx[(Qt+1)%2][d],gt=(.05+.045*C)*z;fn<.5?(ne(Ue,gt,h,F*7.6,.16,4),ne(Ue-12,gt*.6,h,F*7.6,.2,4.2),ne(T+12,gt*.5,h,F*7.6,.25,4.5),(O||Qt%2===0)&&jt(on(Ue+12)/nn,gt*.5,Math.max(0,h-f.currentTime),3,nt)):ne(T+24,(.035+.02*C)*z,h,F*7.5,.25)}}Pe!==4&&(De=-1),Ut++}function Lx(h,m,d){let b=F*2;if(h==="ring")ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),se(45,.22);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),Ep(d);else if(h==="zuenden2")ci(d),Je=0,Pe=3,Ut=0,mn=d+.03,mh=0,se(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ne(S[0],S[1],d+.04,b*3.4,.08,4));else if(h==="bruch"){let S=d+2*b;ci(d),An(d),Pe=5,Ut=0,Qt=0,Pt=!0,mh=0,mn=S,Xt=Math.max(Xt,.8),Ge=S+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),se(38,.3,d+.015),At(50,.06,d+b),At(57,.075,d+1.5*b),At(62,.09,d+1.75*b),ei(.03,d+1.5*b),ei(.04,d+1.75*b),xs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;ci(d),An(d),Ut=0,Qt=0,Pt=!0,mh=m?1:0,mn=S,Xt=Math.max(Xt,.7),Ge=S+8*b,rt(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ne(T[0],T[1],d+.012,b*2.6,.03,T[2])),se(38,.42,d+.012),se(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>jt(on(T[0])/nn,T[1],.015,5)),rs(d,.055),ei(.025,d+1.5*b),ei(.035,d+1.75*b),xs(.03,d+.8*b,1.15*b)}}let Ai=yt?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ai&&!Ai.episch&&(Ai.episch=Ai.sanft);let wp=G.werk1[0]+.68*(G.werk1[1]-G.werk1[0]),Tp=G.werk2[0]+.68*(G.werk2[1]-G.werk2[0]),Jn=0,ar=h=>h>46?h-12:h,Dx=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function Ap(){let h=Ri;if(h<G.werk1[0]-.01?Jn=0:h>G.werk2[1]+.012?Jn=2:h>G.werk1[1]+.012?Jn=h<G.werk2[0]-.01?1:Math.max(1,Jn):Jn=Math.min(1,Jn),Pe<2)return{m:Pe,e:0};if(Pe<4)return{m:2,e:0};if(Pe===4)return{m:3,e:qn,halt:qn>.86};if(Jn===0){let m=x((h-Me)/(wp-Me),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(Jn===1){let m=x((h-G.werk1[2])/(Tp-G.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Yr(h,m,d,b){if(nt.length>60){let ae=f?f.currentTime:0;nt=nt.filter(O=>O.bis>ae)}if(!Xe||ge||!(m>0))return;m*=2.2;let S=Un(d),T=on(h),C=Math.max(.3,b||1.2),z=f.createGain(),V=f.createBiquadFilter();z.gain.setValueAtTime(1e-4,S),z.gain.linearRampToValueAtTime(m,S+.014),z.gain.setTargetAtTime(m*.28,S+.014,.32),z.gain.setTargetAtTime(1e-4,S+C,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(z),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(ae){let O=f.createOscillator(),Ue=f.createGain();O.type=ae[1],O.frequency.value=ae[0],Ue.gain.value=ae[2],O.connect(Ue),Ue.connect(V),O.start(S),O.stop(S+C+1.4)});let $=f.createGain();z.connect($),nt.push({g:$,von:S,bis:S+C+1.4});let re=f.createGain();re.gain.value=.55,$.connect(re),re.connect(I),$.connect(K)}function ss(h,m,d,b,S,T,C){let z=F*2;h.forEach(function(V){let $=m+V[1]*z,re=V[2]*z*.95;b===1?Yr(V[0],d,$,re+.4):ne(V[0],d,$,re,.07,C),S&&ne(V[0]-12,d*S,$,re,.06,4.2),T&&jt(on(V[0]+12)/nn,d*T,Math.max(0,$-f.currentTime),2.2,nt)})}function Ux(h){let m=Ut%8,d=(Ut>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Xt,C=1-.7*fn,z=l==="v",V=Pe===5?Ai.hub:1;nn!==V&&m===0&&(nn=V,Ce=-1);let $=S.m<2?0:S.halt?Ai.dom:(S.m===4||S.m===3&&S.e>.6?Ai.epischF:Ai.sanftF)[b],re=Kt[$],ae=ar(re);if(m===0&&$!==Ce&&rt($,h),m===0){let O=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(O-Mn)>.04&&(Mn=O,Dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&se(ae,.04,h);else if(S.m===1)m===0&&(se(ae,.06+.08*T,h),ne(re+12,.02+.014*Sn,h,F*7,.3),ne(re+19,.01+.01*Sn,h,F*7,.4));else if(S.m===2||S.m===5){let O=S.m===2&&Pe===3,Ue=S.m===5?.5*C:Pe===2?1.1:.74+.035*Je,gt=(.5+.5*T)*Ue;m===0&&(ne(re+12,.022*gt,h,F*7.6,.3,3.6),O&&se(ae,(.05+.07*T)*Ue,h),z?ss(Ai.sanft[d],h,(.044+.03*T)*Ue,0,0,O&&Je>=4?.4:0,3.2):ss(Ai.sanft[d],h,(.052+.03*T)*Ue,1,0,0)),z?(T>.1||O)&&At(re+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Ue,h):(m%2===0&&Ai.tasten[$].forEach(en=>Yr(en,(.014+.012*T)*Ue*(m===0?1.2:.85),h,F*1.8)),O&&Je>=4&&T>.1&&At(re+(m%2?12:0),(.008+.02*T)*Ue,h))}else if(S.m===3){let O=S.e,Ue=(.5+.5*T)*(1.15+.5*O),gt=1-v(.15,.55,O);m===0||m===4||O>.6&&(m===3||m===6)?se(ae,((m===0?.1:.06)+.16*O)*Ue,h):S.halt&&se(ae,(.05+.5*(O-.72))*Ue,h),O>.93&&se(ae,(.04+.45*(O-.72))*Ue,h+F/2),At(re+(m%2?12:0),(.028+.06*O)*Ue,h),O>.5&&(ei((.008+.03*O)*Ue,h),O>.8&&ei((.006+.02*O)*Ue,h+F/2)),!z&&m%2===0&&!S.halt&&Ai.tasten[$].forEach(en=>Yr(en,.02*Ue*(m===0?1.2:.85),h,F*1.8)),m===0&&(ne(re+12,(.03+.03*O)*Ue,h,F*7.6,.25,4),S.halt?Ai.halt.forEach((en,Rn)=>ne(en,(.045+.04*O)*Ue*(Rn===2?1:.8),h,F*7.6,.1)):z?(gt>.05&&ss(Ai.sanft[d],h,(.04+.025*T)*gt,0,0,0,3.2),O>.6?ss(Ai.episch[b],h,(.03+.05*O)*Ue,0,.5,0):O>.3?ss(Dx(Ai.episch[b%2]),h,(.036+.04*O)*Ue,0,0,0,4):b%2===0&&ss([[50,0,1],[55,1,3]],h,(.034+.03*O)*Ue,0,0,0,4)):(ss(Ai.sanft[d],h,.056*Ue,1,0,0),O>.45?ss(Ai.sanft[d],h,(.02+.05*O)*Ue,0,O>.7?.5:0,0):O>.12&&ss([[Ai.sanft[d][0][0]-12,0,2]],h,(.03+.03*O)*Ue,0,0,0,4)))}else{let O=S.e,Ue=Qt===1&&Pt,gt=(.3+.7*T)*(.6+O),en=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][m];S.halt?(se(ae,(m===0?.2:.06+.3*(O-.5))*gt,h),O>.93&&se(ae,(.05+.3*(O-.5))*gt,h+F/2)):en&&se(ae,.34*en*gt,h),m===0&&(Ue||O>.7)&&ae-12>=28&&se(ae-12,.16*gt,h),At(re+(m%2?12:0),(.03+.05*O)*gt,h),O>.55&&At(re+12+[0,7,12,7][m%4],(.018+.03*O)*gt,h),O>.8&&At(re+(m%2?0:12),(.02+.03*O)*gt,h+F/2),O>.6&&(m%2&&ei((.01+.03*O)*gt,h),O>.85&&ei((.008+.02*O)*gt,h+F/2)),!z&&m%2===0&&Ai.tasten[$].forEach(Rn=>Yr(Rn,.02*gt,h,F*1.8)),m===0&&(ne(re+12,(.026+.02*O)*gt,h,F*7.6,.2,4.5),S.halt?Ai.halt.forEach((Rn,or)=>{ne(Rn,(.045+.035*O)*gt,h,F*7.6,.1),or===2&&ne(Rn+12,(.03+.03*O)*gt,h,F*7.6,.1)}):ss(Ai.episch[d],h,(.05+.05*O)*gt,0,Ue||O>.5?.55:0,Ue||O>.66?.5:0))}Ut++}function Fx(h,m,d){let b=F*2,S=Ai.klang,T=ar(Kt[0]);h==="ring"?(ci(d),An(d),Ut=0,Qt=0,mn=d+.03,rt(0,d),Ai.tasten&&S.slice(0,6).forEach((C,z)=>Yr(C,.034,d+.03+z*.09,3)),S.slice(0,6).forEach((C,z)=>ne(C,(.06-.004*z)*(Ai.tasten?.6:1),d+.02+z*.06,b*4.5,.35,3.8)),se(T,.28,d+.02)):h==="muendung"?(Je=Math.max(Je,Math.min(8,m+1)),Ep(d)):h==="zuenden2"?(nn=1,ci(d),An(d),Je=0,Pe=3,Ut=0,Qt=0,mn=d+.03,rt(0,d),se(T,.24,d+.02),ne(S[0],.042,d+.02,b*4,.12,4),ne(S[1],.03,d+.02,b*4,.12,4)):h==="bruch"?(ci(d),An(d),nn=Ai.hub,Pe=5,Jn=0,Ut=0,Qt=0,Pt=!0,mn=d+.02,Xt=Math.max(Xt,.8),Ge=d+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(C=>ne(C[0],C[1],d+.015,b*3.2,.045,C[2])),T-12>=28&&se(T-12,.2,d+.015),rs(d,.04)):h==="werk"&&(ci(d),An(d),Jn=m+1,Ut=0,Qt=0,Pt=!1,mn=d+4*b,Ge=0,Mn=.42,Dr(.45),rt(0,d),S.forEach((C,z)=>ne(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][z])),se(T,.46,d+.012),T-12>=28&&se(T-12,.26,d+.012),Ai.glocken.forEach((C,z)=>jt(on(C)/nn,[.09,.075,.065,.05][z],.015,5)),rs(d,.065))}let di=!ct&&!Ot?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ca.concat(Cl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Rp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],io=-99;function Cp(h,m,d,b,S){let T=di.tasten[h],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],z=d*(m===0?1.25:m===4?1.1:.8);Yr(C,z,b,F*2.4),S>0&&Yr(C+12,z*S*.7,b,F*2)}function xg(h,m,d,b,S){let T=Rp[m%4][d];if(T<0||!(b>0))return;let C=di.tasten[h],z=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];jt(on(z)/nn,b,Math.max(0,S-f.currentTime),2.6,nt),Yr(z-12,b*(d%4===0?.55:.4),S,F*3)}function Nx(h,m){let d=Math.max(m,mn);for(;d-F>m+.01;)d-=F;if(d<Ye+F*.9&&(d=Ye+F),d>m+F*6)return;Ye=d;let b=di.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);Yr(b,.09,d,1.7),Yr(b-12,.04,d,1.5),jt(on(b+12)/nn,.075,S,3.2),jt(on(b+19)/nn,.028,S+F,2.4),h>=7&&jt(on(b+24)/nn,.03,S+2*F,3.2),se(ar(Kt[Ce]||Kt[0]),.06,d)}function Bx(h){let m=Ut%8,d=(Ut>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Xt,C=1-.7*fn,z=Pe===5?di.hub:1;nn!==z&&m===0&&(nn=z,Ce=-1);let V=S.m===3&&S.e>.55,$=S.m<2?0:S.halt||V?di.dom:di.folge[b],re=Kt[$],ae=ar(re);if(m===0&&$!==Ce&&rt($,h),m===0){let O=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(O-Mn)>.03&&(Mn=O,Dr(S.m===5?.5:1.1))}if(S.m===0)m===0&&se(ae,.04,h);else if(S.m===1)m===0&&(se(ae,.05+.07*T,h),ne(re+12,.018+.012*Sn,h,F*7,.3,3.4)),m%2===0&&Sn>.3&&Yr(di.tasten[0][(m>>1)%3],.01+.014*Sn,h,F*2.4);else if(S.m===2){let O=Pe===3,Ue=O?.82+.04*Je:.9,gt=(.6+.4*T)*Ue;Cp($,m,(.02+.012*T)*Ue,h,0),m===0&&(ne(re+12,.02*gt,h,F*7.6,.3,3.4),O&&se(ae,(.05+.06*T)*Ue,h),ss(di.mel[d],h,(.056+.028*T)*Ue,di.wie,di.wie?O&&Je>=4?.35:0:O&&Je>=6?.4:0,di.wie||O&&Je>=3?.4:.22,3.2)),O&&Je>=2&&At(re+(m%2?12:0),(.006+.004*Je+.016*T)*Ue,h),O&&Je>=5&&m===4&&se(ae,.045*Ue,h)}else if(S.m===3){let O=S.e,Ue=(.55+.45*T)*(1.15+.75*O)*(di.wie?1.35:1);if(m===0||m===4||O>.5&&(m===3||m===6)?se(ae,((m===0?.12:.07)+.16*O)*Ue,h):O>.72&&se(ae,(.04+.5*(O-.72))*Ue,h),O>.86&&se(ae,(.04+.45*(O-.72))*Ue,h+F/2),At(re+(m%2?12:0),(.03+.06*O)*Ue,h),O>.4&&At(re+12+[0,7,12,7][m%4],(.012+.035*O)*Ue,h),O>.82&&At(re+(m%2?0:12),(.02+.03*O)*Ue,h+F/2),O>.3&&(ei((.01+.03*O)*Ue,h),O>.6&&ei((.006+.022*O)*Ue,h+F/2)),Cp($,m,(.022+.014*O)*Ue,h,O>.3?O:0),!V)m===0&&(ne(re+12,(.03+.03*O)*Ue,h,F*7.6,.25,3.8),ss(di.mel[d],h,(.06+.04*O)*Ue,di.wie,di.wie?0:.3+.5*O,.4,3.4),di.wie&&O>.15&&ss(di.mel[d],h,(.02+.07*O)*Ue,0,O>.35?.5:0,0,3.4));else{let gt=Math.min(3,Math.floor((O-.55)/.45*4));if(gt!==De||m===0&&h-Ne>F*3.5){let en=gt!==De,Rn=F*(en&&m?5:7.5),or=di.steig[gt];De=gt,Ne=h,ne(or,(.065+.045*O)*Ue,h,Rn,.1),ne(or-12,(.04+.03*O)*Ue,h,Rn,.1,4.2),en&&jt(on(or+12)/nn,.04,Math.max(0,h-f.currentTime),2.4,nt),gt>=2&&ne(di.halt[0]-12,.04*Ue,h,Rn,.12,4),gt===3&&di.halt.forEach(l_=>ne(l_,.044*Ue,h,Rn,.12))}}}else if(S.m===4){let O=S.e,Ue=Qt===1&&Pt,gt=(.3+.7*T)*(.75+1.25*O),en=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][m];S.halt?(se(ae,(m===0?.2:.06+.3*(O-.5))*gt,h),O>.93&&se(ae,(.05+.3*(O-.5))*gt,h+F/2)):en&&se(ae,.34*en*gt,h),m===0&&(Ue||O>.7)&&ae-12>=28&&se(ae-12,.16*gt,h),At(re+(m%2?12:0),(.03+.05*O)*gt,h),O>.55&&At(re+12+[0,7,12,7][m%4],(.018+.03*O)*gt,h),O>.8&&At(re+(m%2?0:12),(.02+.03*O)*gt,h+F/2),O>.6&&(m%2&&ei((.01+.03*O)*gt,h),O>.85&&ei((.008+.02*O)*gt,h+F/2)),S.halt||Cp($,m,.026*gt,h,.7),m===0&&(ne(re+12,(.02+.014*O)*gt,h,F*7.6,.2,3.6),S.halt?di.halt.forEach((Rn,or)=>{ne(Rn,(.045+.035*O)*gt,h,F*7.6,.1),or===2&&ne(Rn+12,(.03+.03*O)*gt,h,F*7.6,.1)}):ss(di.mel[d],h,(.052+.05*O)*gt,0,Ue||O>.5?.55:.25,Ue||O>.66?.5:.28))}else{let O=v(0,8*F,h-io),Ue=(.62+.38*T)*C*(.4+.6*O);xg($,d,m,.085*Ue,h),m===0&&(ne(re+12,.019*Ue,h,F*7.6,.4,3.2),Yr(di.tasten[$][0],.032*Ue,h,F*6),Yr(di.tasten[$][2],.022*Ue,h,F*6))}V||(De=-1),Ut++}function zx(h,m,d){let b=F*2,S=di.klang,T=ar(Kt[0]);h==="ring"?(ci(d),An(d),Ut=0,Qt=0,mn=d+2*b,rt(0,d),S.slice(1,8).forEach((C,z)=>Yr(C,(di.wie?.05:.04)+.003*z,d+.03+z*.085,3.2)),jt(on(S[8])/nn,.055,.03+7*.085,3.4),S.slice(0,5).forEach((C,z)=>ne(C,.034-.003*z,d+.02+z*.06,b*4,.35,3.6)),se(T,.26,d+.02)):h==="muendung"?(Je=Math.max(Je,Math.min(8,m+1)),Nx(m,d)):h==="zuenden2"?(nn=1,ci(d),An(d),Je=0,Pe=3,Ut=0,Qt=0,mn=d+.03,rt(0,d),se(T,.22,d+.02),ne(S[0],.036,d+.02,b*4,.12,3.8),ne(S[1],.026,d+.02,b*4,.12,3.8)):h==="bruch"?(ci(d),An(d),nn=di.hub,Pe=5,Jn=0,Ut=0,Qt=0,Pt=!0,mn=d+.02,Xt=Math.max(Xt,.8),Ge=d+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(C=>ne(C[0],C[1],d+.015,b*3.2,.045,C[2])),T-12>=28&&se(T-12,.2,d+.015),rs(d,.04)):h==="werk"&&(ci(d),An(d),Jn=m+1,Ut=0,Qt=0,Pt=!1,mn=d+2*b,Ge=0,io=d,Mn=.1,Dr(.45),rt(0,d),S.forEach((C,z)=>ne(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][z])),se(T,.46,d+.012),T-12>=28&&se(T-12,.26,d+.012),di.glocken.forEach((C,z)=>jt(on(C)/nn,[.09,.075,.065,.05][z],.015,5)),rs(d,.065))}let _g=Math.pow(2,2/12);function kx(h,m){let d=Math.max(m,mn);for(;d-F>m+.01;)d-=F;if(d<Ye+F*.9&&(d=Ye+F),d>m+F*6)return;Ye=d;let b=di.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);ne(b,.062,d,.9,.025,5),ne(b-12,.03,d,.8,.03,4.4),jt(on(b+12)/nn,.07,S,2.8),h>=7&&jt(on(b+19)/nn,.03,S+F,2.6),se(ar(Kt[Ce]||Kt[0]),.09,d)}function Ox(h){let m=Ut%8,d=(Ut>>3)%8,b=d%4;m===0&&d===0&&Qt++;let S=Ap(),T=Xt,C=1-.7*fn,z=Pe===5&&Jn>=2?_g:1;nn!==z&&m===0&&(nn=z,Ce=-1);let V=Pe===4&&qn>.55,$=Pe===5&&S.m===4&&S.halt,re=Pe===0||Pe===2?0:V||$?1:b,ae=Kt[re];if(m===0&&re!==Ce&&rt(re,h),m===0){let O=Pe<4?.45:Pe===4?.4+.22*qn:S.m===4?.34+(Rt?.32:.22)*S.e:.12;Math.abs(O-Mn)>.03&&(Mn=O,Dr(S.m===5?.5:1.1))}if(Pe===0)m===0&&se(41,.04,h);else if(Pe===1)m===0&&(se(ae,.07+.1*T,h),ne(ae+12,.023+.016*Sn,h,F*7,.3),ne(ae+19,.011+.01*Sn,h,F*7,.4)),T>.12&&At(ae+(m%2?12:0),.02+.035*T,h);else if(Pe===2){let O=v(G.ring[0],G.zuend,Ri);m%2===0&&se(m%4?36:41,.06+.2*O,h),At(41+(m%2?12:0),.03+.05*O,h),m===0&&ne(60,.04+.03*O,h,F*7,.2)}else if(Pe===3){let O=.86+.035*Je;m===0?se(ae,(.14+.1*T)*O,h):m===4&&se(ae,(.06+.06*T)*O,h),At(ae+[0,12,7,12][m%4],(.028+.04*T)*O,h),m===0&&(ne(ae+12,.02*O,h,F*7.5,.25,3.6),Ar(b,h,F*2,(.056+.03*T)*O,d===0||Je>=3,Rt&&Je>=6,Ca))}else if(Pe===4){let O=qn,Ue=Rt?1.08+.32*O:1;m===0||m===4||O>.5&&(m===3||m===6)?se(ae,((m===0?.2:.12)+.14*O)*Ue,h):O>.72&&se(36,(.05+.5*(O-.72))*Ue,h),O>.84&&se(36,(.04+.45*(O-.72))*Ue,h+F/2),At(ae+(m%2?12:0),(.045+.05*O)*Ue,h),O>.3&&(ei(.012+.035*O,h),ei(.008+.025*O,h+F/2)),Rt&&O>.4&&At(ae+12+[0,7,12,7][m%4],(.018+.04*O)*Ue,h+F/2);let gt=Math.min(3,Math.floor(O*4));if(gt!==De||m===0&&h-Ne>F*3.5){let en=gt!==De,Rn=F*(en&&m?5:7.5),or=[67,72,74,76][gt];De=gt,Ne=h,ne(or,(.06+.04*O)*Ue,h,Rn,.1),Rt&&(ne(or-12,(.04+.03*O)*Ue,h,Rn,.1,4.4),gt>=1&&ne(48,.04*Ue,h,Rn,.12,4.6),en&&se(36,.3*Ue,h)),gt===3&&(ne(72,.042*Ue,h,Rn,.12),ne(67,.042*Ue,h,Rn,.12),ne(60,.036*Ue,h,Rn,.12),Rt&&ne(79,.03*Ue,h,Rn,.12))}}else if(S.m===4){let O=S.e,Ue=Qt===1&&Pt&&d<4,gt=d<4,en=(.3+.7*T)*C*(Rt?.82+.78*O:.72+.62*O),Rn=[.42,0,0,O>.5?.22:.14,.28,0,.2,O>.7?.24:.1][m];$?(se(36,(m===0?.22:.06+.34*(O-.5))*en,h),(O>.93||Rt)&&se(36,(.04+.3*(O-.5))*en,h+F/2)):Rn&&se(ae,Rn*1.1*en,h),m===0&&!$&&(Ue||O>.7||Rt)&&se(ae-12,.17*en,h),At(ae+[0,12,7,12][m%4],(.03+.05*O)*en,h),O>(Rt?.5:.62)&&At(ae+12+[0,7,12,7][m%4],(.016+.03*O)*en,h+F/2),O>.6&&(m%2&&ei((.01+.03*O)*en,h),O>.85&&ei((.008+.02*O)*en,h+F/2)),m===0&&(ne(ae+12,(.026+.02*O)*en,h,F*7.5,.2,4.5),Rt&&ne(ae+19,(.014+.014*O)*en,h,F*7.5,.25,4.2),$?([60,64,67].forEach(or=>ne(or,(.045+.035*O)*en,h,F*7.5,.1)),ne(76,(.03+.03*O)*en,h,F*7.5,.1),Rt&&ne(79,(.024+.02*O)*en,h,F*7.5,.1)):Ar(b,h,F*2,(.05+.042*O)*en,gt||Ue,!gt||Ue||Rt&&O>.5,gt?Ca:Cl))}else{let O=v(0,8*F,h-io),Ue=(.62+.38*T)*C*(.4+.6*O);xg(re,d,m,(Rt?.078:.068)*Ue,h),m===0&&(ne(ae+12,.021*Ue,h,F*7.6,.4,3.2),ne(ae+24,.011*Ue,h,F*7.6,.5,3.2))}Pe!==4&&(De=-1),Ut++}function Hx(h,m,d){let b=F*2;if(h==="ring")di.klang.slice(0,6).forEach((S,T)=>Yr(S,.034,d+.03+T*.09,3)),di.klang.slice(0,6).forEach((S,T)=>ne(S,(.05-.004*T)*.7,d+.02+T*.06,b*4,.35,3.8)),se(41,.26,d+.02);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),kx(m,d);else if(h==="zuenden2")nn=1,ci(d),An(d),Je=0,Pe=3,Ut=0,Qt=0,mn=d+.03,Xt=Math.max(Xt,.7),Ge=d+4*b,se(29,.28,d+.02);else if(h==="bruch"){let S=d+(Rt?4:2)*b;if(nn=1,ci(d),An(d),Pe=5,Jn=0,Ut=0,Qt=0,Pt=!0,mn=S,Xt=Math.max(Xt,Rt?.85:.8),Ge=S+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),!Rt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),se(41,.3,d+.015),se(41,.15,d+b),At(41,.07,d+b),se(48,.2,d+1.5*b),At(48,.08,d+1.5*b),se(48,.25,d+1.75*b),At(53,.09,d+1.75*b),xs(.035,d+.9*b,1.05*b);else{Mn=.66,Dr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>ne(C[0],C[1],d+.015,b*1.8,.045,C[2])),se(41,.34,d+.015),se(29,.22,d+.015),rs(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let z=d+C[1]*b;ne(C[0],C[3],z,C[2]*b*.95,.04,4.6),ne(C[0]-12,C[3]*.6,z,C[2]*b*.95,.05,4.6),se(C[0]===60?36:41,.2+.06*C[1],z),At(C[0]-24,.07,z)}),ne(53,.04,d+2*b,b*.95,.05,5),ne(41,.04,d+2*b,b*.95,.05,5.5);let T=d+3*b;rt(1,T),ne(72,.09,T,b*.98,.04,4.4),ne(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>ne(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)se(36,.14+.07*C,T+C*F/2),At(36+(C%2?12:0),.06+.012*C,T+C*F/2);xs(.04,T+.05,b*.9)}}else h==="werk"&&(ci(d),An(d),Jn=m+1,nn=m?_g:1,Ut=0,Qt=0,Pt=!1,mn=d+2*b,Ge=0,io=d,Mn=.12,Dr(.45),rt(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ne(S[0],S[1]*(Rt?1.12:1),d+.012,b*2.6,.04,S[2])),se(41,.42,d+.012),se(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>jt(on(S[0])/nn,S[1],.015,4.5)),rs(d,.06))}let vr=be?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ca.concat(Cl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][hn-1]:null;function Lr(h,m,d){let b=vr.pc[h],S=[];for(let T=m;T<=d;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function yg(h,m,d,b){let S=vr.pc[h];return Lr(h,m,d).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function as(h,m,d,b,S){if(nt.length>80){let en=f?f.currentTime:0;nt=nt.filter(Rn=>Rn.bis>en)}if(!Xe||ge||!(m>0))return;m*=1.5;let T=Un(d),C=on(h),z=S||.25,V=Math.max(.4,b||2),$=f.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(m,T+z),$.gain.setTargetAtTime(1e-4,T+V,.4);let re=f.createBiquadFilter();re.type="lowpass",re.frequency.value=Math.min(2800,C*5),re.Q.value=.3;let ae=f.createBiquadFilter();ae.type="peaking",ae.frequency.value=780,ae.Q.value=1.4,ae.gain.value=7;let O=f.createBiquadFilter();O.type="peaking",O.frequency.value=1180,O.Q.value=1.8,O.gain.value=5,re.connect(ae),ae.connect(O),O.connect($),(c?[-7,7]:[-10,0,10]).forEach(function(en){let Rn=f.createOscillator(),or=f.createGain();Rn.type="sawtooth",Rn.frequency.value=C,Rn.detune.value=en,or.gain.value=c?.5:.36,Rn.connect(or),or.connect(re),Rn.start(T),Rn.stop(T+V+1.8)});let Ue=f.createGain();$.connect(Ue),nt.push({g:Ue,von:T,bis:T+V+1.8});let gt=f.createGain();gt.gain.value=.45,Ue.connect(gt),gt.connect(I),Ue.connect(K)}function xr(h,m){if(!Xe||ge||!(h>0))return;h*=1.5;let d=Un(m),b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.value=on(vr?vr.tr:29),S.gain.setValueAtTime(1e-4,d),S.gain.exponentialRampToValueAtTime(h,d+.006),S.gain.exponentialRampToValueAtTime(1e-4,d+.95);let T=f.createGain();T.gain.value=.3,b.connect(S),S.connect(I),S.connect(T),T.connect(K),b.start(d),b.stop(d+1);let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=qr,z.type="lowpass",z.frequency.value=520,z.Q.value=.6,V.gain.setValueAtTime(h*.9,d),V.gain.exponentialRampToValueAtTime(1e-4,d+.28),C.connect(z),z.connect(V),V.connect(I),V.connect(T),C.start(d),gr(S,d,d+1),gr(V,d,d+.3)}function Kr(h,m,d,b){if(!Xe||ge||!(h>0))return;let S=Un(m),T=d||2.6,C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createBiquadFilter(),$=f.createGain();C.buffer=Xr,C.loop=!0,z.type="highpass",z.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,$.gain.setValueAtTime(1e-4,S),b?($.gain.exponentialRampToValueAtTime(h,S+b),$.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):($.gain.exponentialRampToValueAtTime(h,S+.012),$.gain.exponentialRampToValueAtTime(1e-4,S+T)),C.connect(z),z.connect(V),V.connect($),$.connect(I),$.connect(K),C.start(S),C.stop(S+(b?b+.2:T+.1)),gr($,S,S+(b||T))}function Pa(h,m,d,b){if(!Xe||ge||!(m>0))return;m*=2;let S=Un(d),T=on(h),C=f.createGain(),z=f.createBiquadFilter();C.gain.setValueAtTime(1e-4,S),C.gain.exponentialRampToValueAtTime(m,S+.006),C.gain.exponentialRampToValueAtTime(m*.25,S+.11),C.gain.exponentialRampToValueAtTime(1e-4,S+F*.9),z.type="lowpass",z.Q.value=2,z.frequency.value=Math.min(3e3,500+2400*(b||.3)),z.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(re){let ae=f.createOscillator(),O=f.createGain();ae.type=re[0],ae.frequency.value=T,ae.detune.value=re[1],O.gain.value=re[2],ae.connect(O),O.connect(z),ae.start(S),ae.stop(S+F+.1)});let V=f.createGain();V.gain.value=.5,C.connect(V),V.connect(I);let $=f.createGain();$.gain.value=.5,C.connect($),$.connect(K),gr(C,S,S+F)}function Mg(h,m,d){let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Xr,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(d,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(S),S.connect(T),T.connect(I),T.connect(K),b.start(h),b.stop(m+.15)}function Vx(h,m){let d=mn;for(;d-F>m+.14;)d-=F;for(;d<m+.14;)d+=F;if(d<Ye+2*F&&(d=Ye+2*F),d>m+6*F)return;Ye=d;let b=Math.max(0,Ut+Math.round((d-mn)/F)),S=Pe===3?(b>>3)%4:Ce>=0&&Ce<4?Ce:0,T=Lr(S,55,86),C=T[Math.min(T.length-1,h)],z=Kt[S],V=vr.stil;Mg(m,d,.028+.004*h),se(ar(z),.1+.01*h,d),V!=="weite"&&xr(.08+.012*h,d),as(C,.05+.004*h,d,F*6,.03),as(C-12,.024,d,F*6,.05),ne(C,.03+.003*h,d,F*3,.05,3),V==="trailer"&&ne(ar(z)+12,.05,d,F*2.5,.03,3.4),V==="puls"&&(Pa(C,.05,d,.6),Pa(C-12,.035,d+F,.4)),rs(d,.012+.002*h)}function ro(h,m,d,b,S,T){let C=vr.stil;if(C==="trailer")At(b+12+ph[m],S*Sp[m],h),T&&At(b+12+ph[m],S*.5,h+F/2);else if(C==="puls"){let z=Lr(d,57,76),V=.25+Math.min(.45,S*8);Pa(z[[0,1,2,1,3,2,1,2][m]%z.length],S*(m%4===0?1.25:1),h,V),T&&Pa(z[[2,3,1,3,4,3,2,0][m]%z.length],S*.7,h+F/2,V)}else C==="weite"?(At(b+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&At(b+24,S*.4,h+F/2)):(At(b+[0,12,7,12][m%4],S,h),T&&At(b+12+[0,7,12,7][m%4],S*.55,h+F/2))}function bg(h,m,d,b,S){let T=F*2;vr.mel[h%8].forEach(function(C){let z=m+C[1]*T,V=C[2]*T*.95,$=C[0]+vr.okt;ne($,d,z,V,.06,vr.hf),b&&ne($-12,d*b,z,V,.06,4.2),S&&ne($+12,d*S,z,V,.08,3),vr.stil==="puls"&&S&&Pa(C[0],d*.5,z,.5)})}function Gx(h,m,d,b,S,T){let C=.8+.03*Je,z=ar(S);if(m===0?se(z,(.12+.08*T)*C,h):m===4&&Je>=2&&se(z,(.05+.05*T)*C,h),Je>=4&&m===0&&xr(.08*C,h),Je>=6&&m===4&&xr(.05*C,h),ro(h,m,b,S,(.012+.0035*Je+.014*T)*C,Je>=5),Je>=6&&m%2&&ei(.008+.002*Je,h),m===0){let V=Lr(b,55,86),$=Math.min(Je,c?3:6);for(let re=Math.max(0,Je-$);re<Je;re++)as(V[Math.min(V.length-1,re)],.012+.0015*Je,h,F*7.6,.2);ne(S+12,.018*C,h,F*7.5,.25,3.4),bg(d,h,(.042+.022*T)*C,Je>=7?.4:0,0)}}function Wx(h,m,d){let b=vr.dom,S=Kt[b],T=ar(S),C=1+.7*d,z=vr.stil;if((m%2===0||d>.35)&&se(T,((m===0?.16:m%2?.05:.09)+.14*d)*C,h),d>.62&&se(T,(.03+.3*(d-.62))*C,h+F/2),d>.86&&(se(T,(.03+.3*(d-.62))*C,h+F/4),se(T,(.03+.3*(d-.62))*C,h+3*F/4)),(m===0||d>.3&&m===4||d>.7&&m%2===0)&&xr((.1+.14*d)*C,h),At(S+(m%2?12:0),(.03+.05*d)*C,h),d>.3&&At(S+12+[0,7,12,7][m%4],(.014+.035*d)*C,h+F/2),z==="puls"){let $=Lr(b,57,76);Pa($[m%$.length],(.02+.04*d)*C,h,.3+.6*d),d>.4&&Pa($[(m+2)%$.length],(.015+.03*d)*C,h+F/2,.3+.6*d)}d>.25&&(ei((.008+.03*d)*C,h),d>.55&&ei((.006+.022*d)*C,h+F/2));let V=Math.min(3,Math.floor(d*4));if(V!==De||m===0&&h-Ne>F*3.5){let $=V!==De,re=F*($&&m?5:7.5),ae=vr.steig[V];De=V,Ne=h,ne(ae,(.055+.04*d)*C,h,re,.08,3.6),ne(ae-12,(.035+.03*d)*C,h,re,.08,4),$&&(se(T,.22*C,h),xr(.16*C,h))}m===0&&(Lr(b,55,84).slice(0,c?3:6).forEach(($,re)=>as($,(.014+.03*d)*(1-.06*re),h,F*7.8,.15)),ne(S,(.03+.03*d)*C,h,F*7.6,.1,4.2),d>.5&&Kr(.008+.045*(d-.5),h,0,F*7.9))}function qx(h,m,d,b,S,T){let C=Kt[b],z=ar(C),V=vr.stil,$=(.6+.4*Xt)*(1.05+.6*S)*(T?1.2:1),re=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];re[m]&&xr(.16*re[m]*$,h),V==="trailer"&&S>.7&&m===7&&(xr(.07*$,h),xr(.1*$,h+F/2));let ae=[.32,0,0,.12,.22,0,.16,.1][m];V==="puls"?m%4===2&&se(z,.12*$,h):ae&&se(z,ae*$,h),m===0&&z-12>=28&&se(z-12,(T?.2:.12)*$,h),ro(h,m,b,C,(.03+.03*S)*$,!0),(V==="puls"||S>.6)&&m%2&&ei((.01+.02*S)*$,h),m===0&&(Lr(b,55,84).slice(0,c?3:6).forEach((O,Ue)=>as(O,(.018+.022*S)*$*(1-.06*Ue),h,F*7.8,.12)),ne(C,(.035+.02*S)*$,h,F*7.6,.1,4.4),ne(C+7,(.02+.012*S)*$,h,F*7.6,.12,4),V==="trailer"&&d%2===0&&ne(z,.05*$,h,F*3,.03,3.2),bg(d,h,(.055+.035*S)*$,.55,S>.55||T?.3:0),d%4===0&&Kr((T&&d===0?.045:.02)*$,h,2.4)),m===6&&d%4===3&&Kr(.012+.02*S,h,0,F*1.9)}function Xx(h,m,d,b,S){let T=v(0,8*F,h-io),C=(.62+.38*Xt)*(1-.7*fn)*(.4+.6*T),z=Rp[d%4][m];if(z>=0){let V=Lr(b,74,92);jt(on(V[z%V.length])/nn,.055*C,Math.max(0,h-f.currentTime),2.6,nt)}m===0&&(ne(S+12,.018*C,h,F*7.6,.4,3.2),Lr(b,60,72).slice(0,3).forEach(V=>as(V,.011*C,h,F*7.6,.5))),vr.stil==="puls"&&m%2===0&&Pa(Lr(b,57,70)[(m>>1)%3],.012*C,h,.2)}function Zx(){let h=Ri;if(h<G.werk1[0]-.01?Jn=0:h>G.werk2[1]+.012?Jn=2:h>G.werk1[1]+.012?Jn=h<G.werk2[0]-.01?1:Math.max(1,Jn):Jn=Math.min(1,Jn),Pe<4)return{m:Pe,e:0,bau:-1};if(Pe===4)return{m:3,e:qn,bau:qn};if(Jn===0){let m=x((h-Me)/(wp-Me),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(Jn===1&&h>G.werk1[2]){let m=x((h-G.werk1[2])/(Tp-G.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Pp=-1;function Yx(h){let m=Zx();Ut%8===0&&m.m===6&&Pp===5&&(Ut=0,Qt=0,xr(.2,h),se(ar(Kt[0]),.2,h),Kr(.03,h,2.4)),Pp=m.m;let d=Ut%8,b=(Ut>>3)%8,S=b%4,T=Xt;d===0&&b===0&&Qt++,nn!==1&&d===0&&(nn=1,Ce=-1);let C=Pe===0||Pe===2?0:m.bau>=0?vr.dom:S,z=Kt[C];if(d===0){let V=Pe<3?.4:Pe===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(V-Mn)>.03&&(Mn=V,Dr(m.m===5?.5:1.1))}if(d===0&&C!==Ce&&rt(C,h),Pe===0)d===0&&se(ar(Kt[0]),.04,h);else if(Pe===1)d===0&&(se(ar(z),.06+.08*T,h),ne(z+12,.02+.014*Sn,h,F*7,.3,3.2),as(z+24,.008+.01*Sn,h,F*7.6,.5)),T>.12&&d%2===0&&At(z+12,.015+.025*T,h);else if(Pe===2){let V=v(G.ring[0],G.zuend,Ri),$=Kt[vr.dom];d%2===0&&se(ar(d%4?$:z),.06+.18*V,h),At(z+(d%2?12:0),.025+.045*V,h),d===0&&(ne(z+19,.035+.03*V,h,F*7,.2,3.2),as(z+24,.012+.015*V,h,F*7.6,.4))}else Pe===3?Gx(h,d,b,C,z,T):m.bau>=0?Wx(h,d,m.bau):m.m===4||m.m===6?qx(h,d,b,C,m.e,Qt===1&&Pt&&b<4):Xx(h,d,b,C,z);m.bau<0&&(De=-1),Ut++}function Kx(h,m,d){let b=F*2,S=vr.stil,T=Kt[0],C=ar(T),z=C-12>=28?C-12:C;if(h==="ring")Lr(0,T+12,T+36).slice(0,6).forEach((V,$)=>{ne(V,.032-.003*$,d+.02+$*.07,b*3.5,.3,3.4),as(V+12,.022,d+.05+$*.09,b*3.5,.4)}),se(C,.24,d+.02),rs(d+.02,.02);else if(h==="muendung")Je=Math.max(Je,Math.min(8,m+1)),Vx(Math.min(7,m),d);else if(h==="zuenden2")nn=1,ci(d),An(d),Je=0,Pe=3,Ut=0,Qt=0,mn=d+.03,Xt=Math.max(Xt,.7),Ge=d+4*b,se(z,.28,d+.02),xr(.16,d+.02);else if(h==="bruch"){let V=S==="puls"?1:S==="trailer"?2:4,$=d+V*b,re=d+.015;if(nn=1,ci(d),An(d),Pe=5,Jn=0,Ut=0,Qt=0,Pt=!0,mn=$,Xt=Math.max(Xt,.85),Ge=$+8*b,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),Mn=.6,Dr(.25),yg(0,z,T+40,c?7:10).forEach((ae,O)=>ne(ae,O<2?.042:.03,re,b*Math.max(1.6,V*.95),.04,ae<50?5:4)),Lr(0,T+12,T+40).slice(0,c?4:7).forEach(ae=>as(ae,.03,re,b*Math.max(1.5,V*.95),.04)),xr(.5,re),se(C,.36,re),z!==C&&se(z,.24,re),Kr(.07,re,3.4),rs(d,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(O){let Ue=d+O[1]*b;ne(O[0],O[3],Ue,O[2]*b*.95,.04,4.6),ne(O[0]-12,O[3]*.6,Ue,O[2]*b*.95,.05,4.6),se(O[0]===60?36:41,.2+.06*O[1],Ue),xr(.12+.04*O[1],Ue)});let ae=d+3*b;rt(1,ae),ne(72,.09,ae,b*.98,.04,4.4),ne(60,.05,ae,b*.98,.05,4.6),[36,48,55,64].forEach(O=>ne(O,.04,ae,b*.98,.05,5)),Lr(1,55,79).forEach(O=>as(O,.022,ae,b*.98,.06));for(let O=0;O<4;O++)se(36,.14+.07*O,ae+O*F/2),At(36+(O%2?12:0),.06+.012*O,ae+O*F/2);Kr(.05,ae+.02,0,b*.95)}else if(S==="trailer"){[C,C+7,C+12].forEach(ae=>ne(ae,.06,re,b*1.9,.05,3));for(let ae=0;ae<4;ae++)xr(.1+.05*ae,d+b+ae*F/2),se(C,.1+.05*ae,d+b+ae*F/2);Kr(.05,d+b,0,b*.97)}else if(S==="puls")Lr(0,57,76).slice(0,2).forEach((ae,O)=>Pa(ae,.05,d+b/2+O*F/2,.7)),xr(.14,d+b/2),Kr(.035,d+.1,0,b*.85);else{for(let ae=0;ae<18;ae++)se(C,.05+.016*ae,d+b+ae*F/3);ne(T+12,.05,d+b,b*3,.3,4),ne(T+19,.04,d+b,b*3,.3,4),Kr(.06,d+b,0,b*2.97)}}else if(h==="werk"){ci(d),An(d),Jn=m+1,nn=1,Ut=0,Qt=0,Pt=!1,mn=d+2*b,Ge=0,io=d,Mn=.12,Dr(.45),De=-1,Pp=5,rt(0,d);let V=d+.012;yg(0,T,T+40,c?7:10).forEach($=>ne($,.03,V,b*2.6,.04,$<50?5:3.8)),Lr(0,T+12,T+36).slice(0,c?3:5).forEach($=>as($,.022,V,b*2.2,.04)),xr(.42,V),se(C,.36,V),z!==C&&se(z,.2,V),Kr(.05,V,3),Lr(0,76,92).slice(0,4).forEach(($,re)=>jt(on($)/nn,[.08,.066,.056,.045][re],.015,4.5)),rs(d,.06)}}let os=1,Oc=0,Os=null,Ip=0,gh=null,vh=null,Lp=0,Dp=0,Sg=0,ls=0,so=0,Bo=-1,zo=0,$x=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Eg=.585,Jx=2,wg=.5,xh=.65;function Up(h,m,d){let b=$x[h],S=[];for(let T=m;T<=d;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function Qx(){let h=f.createBufferSource(),m=f.createBiquadFilter(),d=f.createBiquadFilter(),b=f.createGain();Os=f.createGain(),Os.gain.value=0,h.buffer=Xr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(m),m.connect(d),d.connect(Os);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Os),b.gain.value=.3,Os.connect(I),Os.connect(b),b.connect(K),h.start();let C=z=>{let V=f.createGain(),$=f.createBiquadFilter(),re=f.createGain();return V.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(V),z.forEach((ae,O)=>(c?[0]:[-6,6]).forEach(Ue=>{let gt=f.createOscillator(),en=f.createGain();gt.type="sawtooth",gt.frequency.value=ae,gt.detune.value=Ue,en.gain.value=[.5,.42,.3][O]*(c?1.6:1),gt.connect(en),en.connect($),gt.start()})),re.gain.value=.5,V.connect(re),re.connect(I),V.connect(K),V.tp=$,V};gh=C([73.42,110,146.83]),vh=C([65.41,98,130.81])}function jx(h,m,d){d>.03?Oc=0:Oc+=h;let b=Oc<.7||m<Ge?1:0;os+=(b-os)*(1-Math.exp(-h*(b>os?14:2.2))),!b&&os<.02&&(os=0);let S=Ri;S<G.werk1[0]-.01?Jn=0:S>G.werk2[1]+.012?Jn=2:S>G.werk1[1]+.012?Jn=S<G.werk2[0]-.01?1:Math.max(1,Jn):Jn=Math.min(1,Jn);let T=0;if(ls=0,so=0,Pe===3?T=Je>=6?.1*(Je-5):0:Pe===4?T=.3+.7*qn:Pe===5&&(Jn===0?(so=x((S-Eg)/(wp-Eg),0,1),so>0&&(ls=1)):Jn===1?S<=G.werk1[2]?ls=2:(ls=1,so=x((S-G.werk1[2])/(Tp-G.werk1[2]),0,1)):ls=2,ls===1&&(T=.8*so)),Sg=T,!Os&&Xr&&Qx(),Os){let z=Math.pow(T,1.4)*os;Math.abs(z-Ip)>.006&&(Ip=z,Os.gain.setTargetAtTime(Jx*z*(M>=3?.35:1),m,.1));let V=M>=3?0:1,$=Pe===4?Math.pow(x((qn-.15)/.85,0,1),1.2)*os*V:0,re=ls===1?Math.pow(so,1.3)*os*V:0;Math.abs($-Lp)>.006&&(Lp=$,gh.gain.setTargetAtTime(wg*$,m,.09),gh.tp.frequency.setTargetAtTime(420+830*$,m,.09)),Math.abs(re-Dp)>.006&&(Dp=re,vh.gain.setTargetAtTime(wg*.85*re,m,.09),vh.tp.frequency.setTargetAtTime(420+700*re,m,.09))}let C=ls===2?.5:.4+.6*os;Math.abs(C-Mn)>.04&&(Mn=C,Dr(.8))}function e_(h,m,d){let b=F/2;mn<d-.5&&Aa(d);let S=mn+Math.round((d+m-mn)/b)*b;for(;S<d+.004;)S+=b;S<Ye+F&&(S=Ye+F),Ye=S,Je=Math.max(Je,Math.min(8,h+1));let T=Math.max(0,Ut+Math.round((S-mn)/F)),C=Pe===3?(T>>3)%4:Ce>=0&&Ce<4?Ce:0,z=Up(C,55,86),V=z[Math.min(z.length-1,h)],$=Kt[C];return S-d>.07&&Mg(d,S,.02+.003*h),se(ar($),.1+.01*h,S),xr(.08+.012*h,S),as(V,.05+.004*h,S,F*6,.03),as(V-12,.024,S,F*6,.05),ne(V,.03+.003*h,S,F*3,.05,3),rs(S,.012+.002*h),S-d}function t_(h){let m=Ut%8,d=(Ut>>3)%4;m===0&&d===0&&Qt++;let b=h<Ge?1:os;if(Ra!=="aus"&&Pe===5&&(b<=.08||vg(h,m,d))){Ut++;return}if(Pe===5&&ls){n_(h,m,b),Ut++;return}Bo=-1,zo=0;let S=qn,T=Pe===0||Pe===2||Pe===4&&S>.2,C=T?0:d,z=Kt[C],V=Xt,$=1-.7*fn;if(b<.03){Pe!==4&&(De=-1),Ut++;return}if(m===0&&C!==Ce&&rt(C,h),Pe===0)m===0&&se(38,.04*b,h);else if(Pe===1)m===0&&(se(z,(.07+.1*V)*b,h),ne(z+12,(.023+.016*Sn)*b,h,F*7,.3)),V>.12&&At(z+(m%2?12:0),(.02+.035*V)*b,h);else if(Pe===2){let re=v(G.ring[0],G.zuend,Ri);m%2===0&&se(m%4?45:38,(.06+.2*re)*b,h),At(38+(m%2?12:0),(.03+.05*re)*b,h),m===0&&ne(57,(.04+.03*re)*b,h,F*7,.2)}else if(Pe===3)m===0?se(z,(.16+.1*V)*b,h):m===4?se(z,(.07+.06*V)*b,h):(Je>=6&&m===6||Je>=7&&m===3||Je>=8&&(m===2||m===7))&&se(z,(.045+.012*(Je-5)+.04*V)*b,h),At(z+(m%2?12:0),(.03+.04*V)*b,h),m===0&&Je>=3&&ne(z+12,(.01+.002*Je)*b,h,F*7.5,.3),m===0&&Je>=[1,3,5,7][d]&&Ar(d,h,F*2,(.05+.03*V+.004*Je)*b,Je>=7);else if(Pe===4){let re=(.9+.7*S)*b;m===0||m===4||S>.15&&(m===3||m===6)?se(z,((m===0?.2:.12)+.14*S)*re,h):S>.3&&se(38,xh*(.05+.3*(S-.3))*re,h),S>.55&&se(38,xh*(.04+.4*(S-.55))*re,h+F/2),At(z+(m%2?12:0),(.045+.05*S)*re,h),S>.45&&At(z+12+(m%2?0:7),(.012+.03*S)*re,h+F/2),M>=3&&(Ag(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Ia(50,(.03+.3*(S-.45))*b,h+F/2)),S>.3&&(ei((.008+.02*S)*b,h),ei((.005+.015*S)*b,h+F/2));let ae=Math.min(3,Math.floor(S*4));if(ae!==De||m===0&&h-Ne>F*3.5){let O=ae!==De;De=ae,Ne=h,ne([69,72,74,76][ae],(.06+.04*S)*re,h,F*(O&&m?5:7.5),.1),ne([57,60,62,64][ae],(.03+.025*S)*re,h,F*(O&&m?5:7.5),.1,4),ae===3&&(ne(64,.05*re,h,F*7.5,.12),ne(57,.05*re,h,F*7.5,.12))}}else if(M>=3)a_(h,m,d,b);else{let re=(.25+.75*V)*$*b,ae=[.4,0,0,.16,.28,0,.2,0][m],O=Qt===1&&Pt;ae&&(fn<.6||m===0)&&se(z,ae*re,h),O&&m===0&&se(z-12,.19*re,h),fn<.6&&At(z+(m%2?12:0),(.03+.05*V)*$*b,h),m===0&&(Qt%2===1&&fn<.5?Ar(d,h,F*2,(.05+.05*V)*$*b,!0,O):ne(z+24,(.035+.02*V)*$*b,h,F*7.5,.25)),Qt%2===0&&(m===2||m===5)&&fn<.6&&jt(Ke[4+Ut*3%6],.03*re,Math.max(0,h-f.currentTime),2)}Pe!==4&&(De=-1),Ut++}function n_(h,m,d){let b=Ut>>3,S=Xt;if(ls===1){if(zo=0,d<.03)return;let ae=so;d*=.85+.75*ae,Bo<0&&(An(h),rt(3,h)),m%4===0?se(36,((m===0?.15:.09)+.13*ae)*d,h):(m%2===0?ae>.15:ae>.4)&&se(36,xh*(.035+.15*ae)*d,h),ae>.55&&se(36,xh*(.035+.4*(ae-.55))*d,h+F/2),At(36+(m%2?12:0),(.035+.05*ae)*d,h),ae>.35&&At(48+(m%2?0:7),(.012+.03*ae)*d,h+F/2),M>=3&&(Ag(ae>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(ae,1.2))*d,h),M===5&&ae>.45&&Ia(50,(.03+.25*(ae-.45))*d,h+F/2));let O=Jn?[67,69,70,72]:[62,64,65,67],Ue=Math.min(3,Math.floor(ae*4));if(Ue!==Bo||m===0&&h-Ne>F*3.5){let gt=Ue!==Bo,en=F*(gt&&m?5:7.5);Bo=Ue,Ne=h,ne(O[Ue],(.05+.035*ae)*d,h,en,.1),ne(O[Ue]-12,(.03+.02*ae)*d,h,en,.1,4),ne(48,(.03+.02*ae)*d,h,en,.15,4)}return}Bo=-1,m===0&&(os<.5&&h>=Ge?zo++:zo=0);let T=Math.max(d,1-v(8,16,zo)),C=v(0,8*F,h-io),z=1.35*(.7+.3*S)*(1-.6*fn)*(.45+.55*C)*T;if(z<.02)return;let V=[2,3,0,1][b%4],$=Kt[V],re=(b>>2)%4;if(m===0&&(V!==Ce&&rt(V,h),ne($+12,.02*z,h,F*7.6,.4,3.2),ne($+19,.011*z,h,F*7.6,.5,3),b%2===0&&se(ar($),.045*z,h)),re%2===0){let ae=Rp[(b+re)%4][m];if(ae>=0){let O=Up(V,74,92);jt(on(O[ae%O.length])/nn,.05*z,Math.max(0,h-f.currentTime),2.6,nt)}}else m===0&&(re===1?Ca:Cl)[b%4].forEach(ae=>jt(on(ae[0]+12)/nn,.055*z,Math.max(0,h+ae[1]*F*2-f.currentTime),3,nt))}function i_(h,m,d){if((h==="bruch"||h==="werk")&&(Os&&([Os,gh,vh].forEach(C=>{C.gain.cancelScheduledValues(d),C.gain.setTargetAtTime(0,d,.025)}),Ip=Lp=Dp=0),Bo=-1,Oc=0),h==="muendung")return Je=Math.max(Je,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let C=F*2,z=d+2*C,V=d+.015,$=M===4;if(ci(d),An(d),Pe=5,Ut=0,Qt=0,Pt=!0,mn=z,Xt=Math.max(Xt,.8),Ge=z+8*C,De=-1,bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt($?2:0,d),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((re,ae)=>ne(re,.052-.003*ae,V,C*1.3,.03,3.6)),se($?41:38,.34,V),xr(.4,V),Kr(.05,V,3),M===3)[62,64,65,67,69,70,72,74].forEach((re,ae)=>At(re,.045+.006*ae,d+C+ae*F/4)),se(45,.2,d+1.5*C),se(45,.25,d+1.75*C);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(re=>{ne(re[0],.06,d+re[1]*C,F*.9,.03,3.4),Ia(48,.12+.05*re[1],d+re[1]*C)});else for(let re=0;re<8;re++)Ia(re<4?43:50,.07+.025*re,d+C+re*F/4);return xs(.03,d+.9*C,1.05*C),!0}if(h!=="werk")return!1;let b=F*2,S=d+.012,T=m?.95:.87;return ci(d),An(d),Jn=m+1,ls=2,Ut=0,Qt=0,Pt=!1,mn=d+2*b,Xt=Math.max(Xt,.6),Ge=d+6*b,io=d,zo=0,rt(2,d),Mn=.5,Dr(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(C=>ne(C[0],C[1]*T,S,b*(M>=3?1.5:2.6),.04,C[2])),se(41,.4*T,S),M<3&&se(29,.22*T,S),xr(.4*T,S),M>=3&&Kr(.04*T,S,2.6),[77,81,84,89].forEach((C,z)=>jt(on(C)/nn,[.085,.07,.06,.045][z]*T,.015,4.5)),rs(d,.055),!0}function Ia(h,m,d){if(!Xe||ge||!(m>0))return;m*=1.4;let b=Un(d),S=on(h),T=f.createOscillator(),C=f.createGain();T.type="sine",T.frequency.value=S,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(m,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let z=f.createGain();z.gain.value=.35,T.connect(C),C.connect(I),C.connect(z),z.connect(K),T.start(b),T.stop(b+.45);let V=f.createBufferSource(),$=f.createBiquadFilter(),re=f.createGain();V.buffer=qr,$.type="bandpass",$.frequency.value=Math.min(1400,S*4),$.Q.value=.8,re.gain.setValueAtTime(m*.8,b),re.gain.exponentialRampToValueAtTime(1e-4,b+.12),V.connect($),$.connect(re),re.connect(I),re.connect(z),V.start(b),gr(C,b,b+.45),gr(re,b,b+.15)}function Pl(h,m,d){if(!Xe||ge||!(m>0))return;m*=3;let b=Un(d),S=on(h),T=f.createGain(),C=f.createBiquadFilter(),z=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,S*9),C.Q.value=.7,z.type="highpass",z.frequency.value=140,C.connect(z),z.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(re){let ae=f.createOscillator(),O=f.createGain();ae.type="sawtooth",ae.frequency.value=re[0],ae.detune.value=re[2],O.gain.value=re[1],ae.connect(O),O.connect(C),ae.start(b),ae.stop(b+.22)});let V=f.createGain();V.gain.value=.6,T.connect(V),V.connect(I);let $=f.createGain();$.gain.value=.5,T.connect($),$.connect(K),gr(T,b,b+.22)}function Tg(h,m,d){h.forEach((b,S)=>ne(b,m*(1-.08*S),d,F*.9,.02,3.4))}function Ag(h,m,d){m>.002&&h.forEach(b=>{Pl(b,m,d),Pl(b,m*.85,d+F/2)})}let r_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],s_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function a_(h,m,d,b){let S=Xt,T=1.25*(1-.7*fn),C=1.4*(.4+.6*S)*T*b,z=Qt===1&&Pt,V=z?1.2:1;if(C<.02)return;let $=M===4?[2,3,0,1][d]:d,re=Kt[$],ae=ar(re),O=Up($,re+12,re+26);if(m===0&&$!==Ce&&rt($,h),M===3){let Ue=[re+12,re+12,re+24,re+12,re+19,re+12,re+24,re+19];fn<.7&&(Pl(Ue[2*m%8],(.03+.03*S)*T*b*(m%4===0?1.3:1),h),Pl(Ue[(2*m+1)%8],(.022+.024*S)*T*b,h+F/2)),(m===0||m===3||m===6)&&Ia(m===0?ae+7:ae+12,(m===0?.2:.13)*C*V,h),m===0?se(ae,.28*C*V,h):m===4&&se(ae,.12*C,h),Qt%2===1&&fn<.5?m===0&&Ar(d,h,F*2,(.05+.045*S)*T*b*V,!0):((m===0||m===3)&&fn<.6&&Tg(O.slice(0,3),(.04+.03*S)*C,h),m===0&&ne(re+24,(.03+.02*S)*T*b,h,F*7.5,.25)),d===3&&m===4&&fn<.6&&Kr(.012+.02*S,h,0,F*3.9)}else if(M===4){if(fn<.7&&(At(re+12+(m%2?12:0),(.028+.03*S)*T*b,h),Pl(re+24+(m%2?7:0),(.014+.022*S)*T*b,h+F/2)),m===0?se(ae,.26*C*V,h):m===4?se(ae,.14*C,h):(m===2||m===6)&&Ia(43,.07*C,h),d%2===1&&m>=6&&fn<.6&&(Ia(m===6?43:47,.12*C,h),Ia(m===6?45:50,.14*C,h+F/2)),m===0&&d===0&&Kr((z?.035:.02)*C,h,2.4),m===0){let Ue=Qt%2?Ca:Cl,gt=(.05+.04*S)*T*b*V;Ue[d].forEach(en=>{let Rn=h+en[1]*F*2,or=en[2]*F*2*.95;ne(en[0],gt,Rn,or,.05,3.4),ne(en[0]+12,gt*.3,Rn,or,.07,2.6),Qt%2&&jt(on(en[0]+12)/nn,gt*.4,Math.max(0,Rn-f.currentTime),2,nt)}),ne(re+19,(.016+.01*S)*T*b,h,F*7.5,.3,3)}}else{let Ue=r_[d];[Ue[2*m],Ue[2*m+1]].forEach((gt,en)=>{let Rn=s_[gt];Rn&&(fn<.6||gt==="X")&&Ia(Rn[0],Rn[1]*C*V,h+en*F/2)}),m===0&&se(ae,.2*C*V,h),fn<.7&&(At(re+12+(m%2?7:0),(.03+.03*S)*T*b,h),Pl(re+24,(.014+.02*S)*T*b,h+F/2)),Qt%2===1&&fn<.5?m===0&&Ar(d,h,F*2,(.05+.04*S)*T*b*V,!0):fn<.6&&d%2===0&&m<2&&Tg([re+(m?31:24),re+(m?24:19)],(.05+.03*S)*C,h),m===0&&d===0&&Qt%2===1&&Kr(.025*C,h,2.4)}}function o_(h,m,d){if(h==="station-wirbel"){Mp=+m||0;return}if(h==="station"){l==="s"&&(wx(m,d),w&&m!=="aus"&&(ls=0));return}if(be){Kx(h,m,d);return}if(Ot){Hx(h,m,d);return}if(ct){zx(h,m,d);return}if(yt){Fx(h,m,d);return}if(l==="t"){Px(h,m,d);return}if(l==="u"){Lx(h,m,d);return}if(!(w&&i_(h,m,d))){if(h==="ring"?(ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),se(45,.22)):h==="muendung"&&(Je=Math.max(Je,Math.min(8,m+1))),h==="werk"&&l==="r"&&(se(38,.45),se(26,.25),m===0?(rt(3),[48,55,64].forEach(b=>ne(b,.06,0,3,.1))):(rt(0),[50,57,62].forEach(b=>ne(b,.06,0,3,.1))),ln=Ce,Ti=1,mr=d),l==="r"){if(h==="zuenden2")Je=0,rt(0),se(38,.45),se(26,.28),Ar(0,d+.06,.3,.085,!0),mr=d;else if(h==="muendung"){let b=m%4;rt(b),se(Kt[b],m>=4?.3:.16),Ar(b,d+.03,.27,m>=4?.08:.06,m>=4),mr=d,Ti=0}else if(h==="bruch"){Pe=5,Ti=0,ln=0,Vn=0;let b=.7,S=4*b,T=d+.3;hi=T+4*S+2.5;for(let z=0;z<4;z++){let V=T+z*S;rt(z,V),Ar(z,V,b,.1,!0),se(Kt[z],.42,V),se(Kt[z],.2,V+2*b),se(Kt[z],.14,V+3.5*b);for(let $=0;$<8;$++)At(Kt[z]+($%2?12:0),.05,V+$*b/2)}let C=T+4*S;rt(0,C),ne(74,.11,C,3.2),ne(62,.08,C,3.2),se(38,.5,C),se(26,.3,C),jt(on(86),.06,C-f.currentTime,4)}}else if(h==="zuenden2")ci(d),Je=0,Pe=3,Ut=0,mn=d+.03,se(26,.28),Ar(0,d+.04,F*2,.08,!0);else if(h==="muendung"){let b=Math.max(d,mn);for(;b-F>d+.01;)b-=F;b-Ye>F*.9&&(Ye=b,se(Kt[Ce],.14,b),At(Kt[Ce]+12,.07,b))}else if(h==="bruch"){let b=F*2,S=d+2*b;ci(d),Pe=5,Ut=0,Qt=0,Pt=!0,mn=S,Xt=Math.max(Xt,.8),Ge=S+8*b,De=-1,An(d),bi=0,qe||I.gain.setTargetAtTime(sr(),d,.015),rt(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ne(T[0],T[1],d+.015,b*2.3,.045,T[2])),se(38,.3,d+.015),se(38,.15,d+b),At(38,.07,d+b),se(45,.2,d+1.5*b),At(45,.08,d+1.5*b),se(45,.25,d+1.75*b),At(50,.09,d+1.75*b),xs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let b=F*2,S=Kt[Ce]||38,T=0;for(let C=mn-F;C>d+.012;C-=F)T++;ci(d),An(d);for(let C=1;C<=T;C++)(Ut-C)%32===0&&Qt--;Ut=Math.max(0,Ut-T),mn=d+.012,Ni=mn,Pt=!1,Xt=Math.max(Xt,.6),Ge=d+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(C=>ne(C[0],C[1],d+.012,b*2.1,.04,C[2])),se(S,.4,d+.012),se(S-12,.2,d+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((C,z)=>jt(on(C[0]),C[1],.015+z*.012,4.2));{let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=Qi(1.3,1.8),z.type="highpass",z.frequency.value=2600,z.Q.value=.5,V.gain.setValueAtTime(1e-4,d),V.gain.exponentialRampToValueAtTime(.055,d+.03),V.gain.exponentialRampToValueAtTime(1e-4,d+1.2),C.connect(z),z.connect(V),V.connect(I),V.connect(K),C.start(d)}}}}function Dr(h){if(!f)return;let m=f.currentTime,d=M>=3?1-.5*x(Qe/.5,0,1):1,b=[.17*d,.13*d,.1*Qe,.085*Qe,.07*Qe];te.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*Mn*bp,m,h||1.4)}),Y.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(Qe,1.4),m,1)}function Rg(){if(ge||!f&&!ia())return!1;if(f.state==="suspended"&&f.resume(),!Xe){Xe=!0,I.gain.setTargetAtTime(sr(),f.currentTime,.9),Dr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return ns&&!Tr&&(Tr=setInterval(function(){Xe&&!ge&&!qe&&!document.hidden&&f.state==="running"&&ji>=0&&Aa(f.currentTime)},90)),!0}return{start:Rg,laeuft:()=>Xe&&!ge,aus:()=>ge,voraus:()=>f&&ns?+(mn-f.currentTime).toFixed(3):null,schalte(){ge=!ge;try{sessionStorage.setItem("lw-ton",ge?"aus":"an")}catch{}return ge?(f&&I.gain.setTargetAtTime(0,f.currentTime,.15),Xe=!1):Rg(),!ge},takt(h,m,d,b,S){if(!Xe||ge)return;let T=f.currentTime;Math.abs((S||0)-tt)>.02&&(tt=S||0,qe||I.gain.setTargetAtTime(sr(),T,2.2));let C=(ct?.55:Ot||be?.62:1)*(b?(.35+.65*v(Me+.005,.62,m))*(1-.72*v(.84,.97,m))*((yt||Ot||be)&&Jn?.5:1):yt&&m>=G.ring[0]?.2+.12*v(G.linie,Me,m):0);Math.abs(C-Qe)>.02&&(Qe=C,Dr());let z=Math.min(1,Math.abs(d)*9);Ae.gain.setTargetAtTime(z*.16,T,.12),pe.frequency.setTargetAtTime(350+z*1500,T,.2),pr&&Mx(h,m,d,b,T,z);{let V=m>=G.eng[0]&&m<G.zuend?Math.floor((m-G.eng[0])/(G.zuend-G.eng[0])*6):-1;V>Xi&&V>=0&&d>0&&(jt(bn[V],.03+.006*V,0,1.3),pr&&se(V%2?yn+7:yn,.1+.035*V)),Xi=V}if(mt+=h,!pr&&mt>13&&(mt=0,Ce=(Ce+1)%Nn.length,te.forEach((V,$)=>V.os.forEach(re=>re.frequency.setTargetAtTime(Nn[Ce][$],T,1.3)))),Dn-=h*(1+z*2)*(w?.35+.65*os:1),Dn<=0){Dn=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*tt);let V=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((yt||Ot||be)&&m>=G.ring[0])&&!(w&&ls===2)&&jt(Ke[V]*(Ce===1&&!pr?.943874:1),(b?.05:.035)*(1-.5*tt)*(w?.6+.4*os:1),0,3)}},ereignis(h,m){if(!Xe||ge)return;let d=f.currentTime;if(pr&&o_(h,m,d),h==="bruch"){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,d),b.frequency.exponentialRampToValueAtTime(30,d+1.5);let T=yt||be?.36:ns?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,d),S.gain.exponentialRampToValueAtTime(1e-4,d+2),b.connect(S),S.connect(I),b.start(d),b.stop(d+2.1);let C=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();C.buffer=Qi(1.6,1.5),z.type="lowpass",z.frequency.setValueAtTime(8e3,d),z.frequency.exponentialRampToValueAtTime(160,d+1.4),V.gain.value=.4*T,C.connect(z),z.connect(V),V.connect(I),V.connect(K),C.start(d),(It==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:It==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,re)=>jt($,(yt?.07:.11)*(T<1?.7:1),.03+re*.07,4.5)),Qe=.5,Dr()}else if(h==="werk"&&!ns){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,d),b.frequency.exponentialRampToValueAtTime(41,d+1.2),S.gain.setValueAtTime(.55,d),S.gain.exponentialRampToValueAtTime(1e-4,d+1.6),b.connect(S),S.connect(I),b.start(d),b.stop(d+1.7);let T=f.createBufferSource(),C=f.createBiquadFilter(),z=f.createGain();T.buffer=Qi(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,d),C.frequency.exponentialRampToValueAtTime(5200,d+.5),z.gain.value=.16,T.connect(C),C.connect(z),z.connect(I),z.connect(K),T.start(d),(l==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,$)=>jt(V,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){It==="w"?(jt(1318.51,.075,0,3.6),jt(2637.02,.03,.02,3),jt(1760,.035,.09,3.2)):(jt(1174.66,.075,0,3.6),jt(2349.32,.04,.02,3),jt(1760,.035,.09,3.2));let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Qi(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.04,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1),b.connect(S),S.connect(T),T.connect(I),T.connect(K),b.start(d)}else if(h==="enger")jt(It==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),S=f.createOscillator(),T=f.createGain();b.type="sine",S.type="sine",b.frequency.value=It==="v"?98:It==="w"?110:l==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let C=f.createGain();C.gain.value=.3,S.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.4,d+.02),T.gain.exponentialRampToValueAtTime(1e-4,d+1.4),b.connect(T),T.connect(I),T.connect(K),b.start(d),S.start(d),b.stop(d+1.5),S.stop(d+1.5);let z=f.createBufferSource(),V=f.createBiquadFilter(),$=f.createGain();z.buffer=Qi(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,$.gain.value=.13,z.connect(V),V.connect($),$.connect(I),$.connect(K),z.start(d),(It==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((re,ae)=>jt(re[0],re[1],.02+ae*.045,4.2))}else if(h==="muendung"&&!ct&&!Ot&&!be&&!w){let b=Ke[2+m%8];jt(b,.05,0,3.4),jt(b*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.07,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1.6),S.connect(T),T.connect(I),S.start(d),S.stop(d+1.7)}else if(h==="zuenden")jt(1174.66,.11,0,3.6),jt(2349.32,.035,.015,2.2),jt(1760,.045,.11,3.2);else if(h==="welle")jt(Ke[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")jt(Ke[4+m%9],.016,0,.8);else if(h==="funke")jt(1174.66,.09,0,3),jt(1760,.06,.12,3.4);else if(h==="feld")jt(1174.66,.045,0,2.6),jt(1760,.03,.12,2.8);else if(h==="bahn")jt(Ke[2+m%7],.04,0,2.2);else if(h==="idee")Sn=x(m,0,1);else if(h==="wunsch"){let b=mi[Math.min(mi.length-1,Math.floor(Sn*mi.length))];an(b,.13),jt(b*1.5,.04,.07,2.2)}},ducke(h){qe=h,f&&Xe&&I.gain.setTargetAtTime(sr(),f.currentTime,h?ns?.7:.25:.8)},pegel(){if(!ce)return 0;let h=new Float32Array(ce.fftSize);ce.getFloatTimeDomainData(h);let m=0;for(let d=0;d<h.length;d++)m+=h[d]*h[d];return Math.sqrt(m/h.length)},muendung(h,m){return w&&Xe&&!ge&&f?e_(h,m,f.currentTime):null},s2(){return w?{wach:+os.toFixed(2),mod:ls,bau:+so.toFixed(2),spann:+Sg.toFixed(2),zu:Je,teil:Pe,nachWerk:Jn,steh:+Oc.toFixed(1),ruhTakte:zo,st:Ra,stAn:+Mp.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},messer(){return ce},leiser(){return tt},stille(h){Math.abs(h-vs)<.01||(vs=h,f&&Xe&&!qe&&I.gain.setTargetAtTime(sr(),f.currentTime,.6))},stilleWert(){return vs}}})(s);function Fs(l){let M=l.length,w=[];for(let f=0;f<M;f++){let I=l[Math.max(0,f-1)],Y=l[Math.min(M-1,f+1)],K=(Y[1]-I[1])/(Y[0]-I[0]);if(f>0&&f<M-1){let ce=(l[f][1]-I[1])/(l[f][0]-I[0]),te=(Y[1]-l[f][1])/(Y[0]-l[f][0]);K=ce*te<=0?0:Math.sign(ce)*Math.min(Math.abs(K),3*Math.abs(ce),3*Math.abs(te))}w.push(K)}return function(f){let I=0;for(;I<M-2&&f>l[I+1][0];)I++;let Y=l[I],K=l[I+1],ce=K[0]-Y[0],te=x((f-Y[0])/ce,0,1),Ae=te*te,pe=Ae*te;return(2*pe-3*Ae+1)*Y[1]+(pe-2*Ae+te)*ce*w[I]+(-2*pe+3*Ae)*K[1]+(pe-Ae)*ce*w[I+1]}}let Nv=1.35,um=.25,Ud=[5,5],Fd=null,_c=null,hm=null,fm=null,dm=null,pm=null,mm=null,gm=null,vm=null,xl=45,Bv=112;function zv(){let l=Ze.aspect,M=Math.tan(xl*Math.PI/360),w=l<.8;Ud=Et.map(Qe=>Math.max(Qe.b/((w?.94:.7)*2*M*l),Qe.h/(.62*2*M)));let[f,I]=Et,Y=Ud,K=He,ce=dn,te=G,Ae=w?1.25:1;_c=Fs([[0,Lt],[te.auftakt,Lt+.1],[te.ideen[0],Vt],[.106,Vt+(St-Vt)*.205],[.13,Vt+(St-Vt)*.494],[.152,Vt+(St-Vt)*.759],[te.ideen[1],St],[te.zuend,N],[te.schuss,N+R],[te.loesungen,N+R+.55],[te.linie,ut(fe-1)+.35],[.32,-2.3],[.347,-1.15],[te.eintritt,bt-.05],[te.bruch,0],[.378,3.4],[.392,5.2],[te.faecher,7.6],[te.lenken[0],qt],[te.lenken[1],ft],[te.bahnen,ft+2.2],[.62,f.oben_s-2.8],[te.werk1[0],f.oben_s],[te.werk1[1],f.unten_s+.4],[te.werk1[2],f.unten_s+1.3],[te.andere,f.unten_s+4.8],[.762,I.oben_s-3.85],[te.werk2[0],I.oben_s],[te.werk2[1],I.unten_s+.4],[te.werk2[2],I.unten_s+1.3],[.875,I.unten_s+5],[.915,ce-2.5],[te.schluss,ce],[.945,ce+1.5],[1,ce+3]]);let pe=w?.74:1,ge=[[0,.05,4.4],[te.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[te.ideen[1],.03,6.4],[.1815,-.02,5.95],[te.zuend,-.06,5],[te.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(Qe=>[Qe[0],_c(Qe[0])-Qe[1]*2*Qe[2]*pe*M,Qe[2]*pe]),Xe=Qe=>[Qe,_c(Qe)-Nv];Fd=Fs(ge.map(Qe=>[Qe[0],Qe[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],Xe(.408),Xe(te.faecher),Xe(te.lenken[0]),Xe(te.lenken[1]),Xe(te.bahnen),Xe(.62),[.638,f.s-2.9],[te.werk1[1],f.s-.12],[te.werk1[2],f.s+.45],Xe(te.andere),Xe(.762),[.779,I.s-3],[te.werk2[1],I.s-.12],[te.werk2[2],I.s+.45],Xe(.875),[.915,ce-3.2],[.935,ce-.1],[1,ce]]));let qe=w?(6*Ln+1.6)/(2*M*l):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*l)),tt=6.2;Bv=w?0:112,hm=Fs(ge.map(Qe=>[Qe[1],Qe[2]]).concat([[-3.3,6.3*pe],[-1.6,(w?5.3:6)*Ae],[-.4,(w?5.35:5.45)*Ae],[1.5,5.6*Ae],[4.2,qe*.94],[6.5,qe],[f.s-6.2,qe],[f.s-1.6,Y[0]],[f.s+.8,Y[0]],[f.s+5.5,qe],[I.s-6.5,qe],[I.s-1.6,Y[1]],[I.s+.8,Y[1]]].concat(ht?[[I.s+5.5,qe],[K-14,qe]]:[]).concat([[K-2,tt],[K,tt]]))),fm=Fs([[Lt-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[K,0]]),dm=Fs([[Lt-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[I.s-5.5,.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,.5],[K-6,.5],[K-1,0],[K,0]]),pm=Fs([[Lt-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[I.s-5.5,1.5],[I.s-1.2,0],[I.s+.8,0],[I.s+4.5,1.5],[K-6,1.5],[K-1,0],[K,0]]),lh=pg(),mm=Fs([[Lt-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,wt],[K,wt]]),gm=Fs([[Lt-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,wt],[K,wt]]),vm=Fs([[Lt-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[I.s-4,.42],[I.s-1.2,.24],[I.s+.8,.24],[I.s+5,.42],[K-3,.4],[K-.5,.17],[K,.17]]),um=.04*2*4.5*pe*M*l,Ve.uRadK.value=w?.85:1,Ks(w),Qv()}let Pr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let M=l.hasAttribute("data-lw-st3"),w=l.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=I=>M?Ct+I*Wt:Se(I);return{el:l,von:f(+w[0]),bis:f(+w[1]),vonP:+w[0],d3:M,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(I=>({el:I,ab:f(+I.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),xm=Pr.find(l=>l.ort==="anfrage"),Gu=xm?xm.vonP:.935;function _m(l){let M=Pr.length?Pr[0].ort:"";return Pr.forEach(w=>{w.ort&&l>=w.von-.004&&(M=w.ort)}),M}c&&Pr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let ym=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Wu=e.querySelector(".lw-weg"),_l=0;function Mm(){return _l||(_l=Math.max(1,(Wu?Wu.offsetHeight:i.scrollHeight)-innerHeight)),_l}window.addEventListener("resize",function(){_l=0}),window.addEventListener("load",function(){_l=0});let yc=1,kv=0;function Ov(){if(yc>Pr.length||kv++%3)return;let l=yc>1?Pr[yc-1]:null,M=Pr[yc]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",c&&(l.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),yc++}let bm=-9,Sm=-9,Em=0;function Hv(l,M){let w=innerHeight;Math.abs(l-bm)<1e-6&&Math.abs(M-Sm)<.004&&w===Em||(bm=l,Sm=M,Em=w,Pr.forEach((f,I)=>{let Y=f.dv||(f.dv=1/Gd(ot(f.von))),K=f.db||(f.db=1/Gd(ot(f.bis))),ce=f.von<=0?1:v(f.von-.004*Y,f.von+.012*Y,l),te=f.bis>=Bn-1e-6?1:1-v(f.bis-.012*K,f.bis+.004*K,l),Ae=Math.min(ce,te);if(Ae<=0&&f.sicht===0&&!(f.bleibt&&l>f.bis&&l<f.bis+.06))return;let pe=Ae;if(f.bleibt){let Xe=1-v(f.bis+.03*K,f.bis+.044*K,l),qe=Math.min(ce,Xe);pe=Math.max(Ae,qe);let tt=pe>.001?Ae/pe:0;f.el.style.setProperty("--lw-rest",tt.toFixed(3)),f.el.style.setProperty("--lw-glanz",x((qe-Ae)*1.4,0,1).toFixed(3))}if(f.sicht=pe,f.el.style.opacity=pe.toFixed(3),c){let Xe=pe>.001;Xe!==f.daV&&(f.daV=Xe,f.el.style.visibility=Xe?"":"hidden")}let ge=I===0?-v(0,G.auftakt*1.12,l)*.12*w:(te-ce)*.07*w+((f.von+f.bis)/2-l)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",Ae>.6),f.spaet.forEach(Xe=>{Xe.el.style.opacity=(v(Xe.ab,Xe.ab+.014/Gd(ot(Xe.ab)),l)*(f.bleibt&&pe>.001?Ae/pe:1)).toFixed(3)})}),ym.forEach(f=>{let I=vt(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(l-I)<.06?"true":"false")}))}function qu(l,M){window.scrollTo({top:Um(l)*Mm(),behavior:M?"auto":"smooth"})}Pr.forEach((l,M)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||qu(M===0?0:(l.von+l.bis)/2,!0)})}),ym.forEach(l=>{l.addEventListener("click",function(){qu(vt(l.getAttribute("data-lw-sprung")))})});let wm=document.querySelector("#menue [data-kontakt]");wm&&wm.addEventListener("click",function(l){l.preventDefault(),qu(Bn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let M=_m(Math.max(0,Ir));M==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(M="linie"),l.href=l.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Mc=e.querySelector(".lw-weiter"),Nd=Mc?Mc.querySelector("span"):null,Tm=performance.now(),Bd=!1,zd=0,KS=e.querySelector(".lw-start"),Js=null;function Ma(){let l=xn.laeuft();i.classList.toggle("lw-ton-an",l),Js&&(Js.setAttribute("aria-pressed",l?"true":"false"),Js.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),Js.title=l?"Musik aus":"Musik an")}function Xu(){i.classList.add("lw-gewaehlt"),zd=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(Js=document.createElement("button"),Js.type="button",Js.className="rund lw-ton",Js.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(Js,l.firstChild),Js.addEventListener("click",function(){xn.laeuft()||xn.aus()?xn.schalte():xn.start(),Ma(),Xu()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){xn.aus()?xn.schalte():xn.start(),Ma(),Xu(),xn.ereignis("funke"),Ve.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){xn.aus()||xn.schalte(),Ma(),Xu()});let f="";try{f=sessionStorage.getItem("lw-ton")||""}catch{}if(f&&i.classList.add("lw-gewaehlt"),f==="an"){xn.start();let K=function(){xn.start(),Ma(),window.removeEventListener("pointerdown",K,!0),window.removeEventListener("keydown",K,!0)};window.addEventListener("pointerdown",K,!0),window.addEventListener("keydown",K,!0)}let I=["pointerdown","pointerup","touchend","keydown","click"],Y=function(){if(xn.aus())return;let K=xn.laeuft();xn.start(),Ma(),!K&&xn.laeuft()&&Xu(),xn.zustand()==="running"&&I.forEach(ce=>window.removeEventListener(ce,Y,!0))};I.forEach(K=>window.addEventListener(K,Y,!0)),Ma()})();let kd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),ir=e.querySelector(".lw-live"),Od=ir?ir.querySelector("iframe"):null,Vv=ir?ir.querySelector("[data-lw-live-name]"):null,Gv=ir?ir.querySelector("[data-lw-live-neu]"):null,ms=!1;function Am(l){let M=Et[l],w=kd[l];if(!ir||ms)return;let f=w.getBoundingClientRect();ir.style.setProperty("--x",f.left+"px"),ir.style.setProperty("--y",f.top+"px"),ir.style.setProperty("--w",f.width+"px"),ir.style.setProperty("--h",f.height+"px"),Vv.textContent=M.name,Gv.href=M.url.split("?")[0],Od.title="Website "+M.name,Od.src=M.url,ir.hidden=!1,ir.offsetWidth,ir.classList.add("lw-auf"),i.classList.add("lw-fest"),ms=!0,xn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let I=ir.querySelector("[data-lw-live-zu]");I&&I.focus()}function Zu(l){if(ms){if(ms=!1,ir.classList.remove("lw-auf"),i.classList.remove("lw-fest"),xn.ducke(!1),setTimeout(function(){ms||(ir.hidden=!0,Od.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}hp.getDelta(),zd=performance.now()+7e3}}if(kd.forEach((l,M)=>{l.addEventListener("click",function(){xn.start(),Ma(),Am(M)})}),ir){let l=ir.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){Zu(!1)})}window.addEventListener("popstate",function(){Zu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&ms&&Zu(!1)});let Ya=e.querySelector("form"),yl=0,Wv=0;function qv(){if(!Ya)return;let l=w=>{let f=Ya.querySelector('[name="'+w+'"]');return f&&f.value.trim()?1:0},M=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");M>yl&&xn.ereignis("feld"),yl=M,Ya.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Ya&&(Ya.addEventListener("input",function(){Ve.uPuls.value=Math.min(1,Ve.uPuls.value+.5),xn.ereignis("tipp",Wv++),qv()}),Ya.addEventListener("focusin",function(){Ve.uPuls.value=Math.max(Ve.uPuls.value,.6),xn.start(),Ma()}));let Hd=!1,Ka=0,Ir=0,Yu=0,bc=0,Zn=-1,Sc=0,Zi=0,$a=0,Ja=0,Qs=0,ba=0,Qa=!1,As=null,Rm=0,Lo=0,ja=0,Ec=0;window.addEventListener("wheel",function(l){!ms&&l.deltaX&&(ja=x(ja+l.deltaX*.0018,-1,1)),!ms&&Zn>.985&&l.deltaY&&(js=x(js+l.deltaY*.0011,0,1))},{passive:!0});let js=0,Ku=null;window.addEventListener("touchstart",function(l){Ku=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(Ku===null||!l.touches[0]||Zn<.985)return;let M=l.touches[0].clientY;js=x(js+(Ku-M)*.0025,0,1),Ku=M},{passive:!0}),document.addEventListener("keydown",function(l){Zn<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?js=x(js+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(js=x(js-.15,0,1)))}),document.addEventListener("keydown",function(l){ms||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?ja=x(ja-.55,-1,1):l.key==="ArrowRight"&&(ja=x(ja+.55,-1,1)))});let Cm=1960,Pm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Xv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Im=l=>M=>{let w=0;for(;w<l.length-2&&M>l[w+1][0];)w++;let f=l[w],I=l[w+1];return f[1]+(I[1]-f[1])*v(f[0],I[0],M)},$u=et?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Vd=Im((l=>{if(!$u)return l;let M=l.findIndex(w=>w[0]>=$u[0][0]);return l.slice(0,M).concat($u,l.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(c?Xv:Pm)),Ns={r:Cm/1400},Sa=4e3,ea=new Float64Array(Sa+1);{let l=1/Sa,M=I=>{let Y=0,K=I(0);for(let ce=1;ce<=Sa;ce++){let te=I(ce*l);Y+=(K+te)*l/2,K=te}return Y};Ns.f=1+(Ns.r-1)/M(Im(Pm));let w=0,f=Vd(0);for(let I=1;I<=Sa;I++){let Y=Vd(I*l);w+=(f+Y)*l/2,f=Y,ea[I]=w}if(c||$u||Wt){Ns.r=1+(Ns.f-1)*w;let I=(Ns.r+Wt)*1400-Cm;if(Wu&&I>.5){let Y=document.createElement("div");Y.style.height=I.toFixed(1)+"vh",Wu.appendChild(Y),_l=0}}for(let I=0;I<=Sa;I++)ea[I]=I*l+(Ns.f-1)*ea[I]}function Gd(l){return 1+(Ns.f-1)*Vd(l)}function Lm(l){let M=x(l,0,1)*Sa,w=Math.min(Sa-1,Math.floor(M));return ea[w]+(ea[w+1]-ea[w])*(M-w)}function Dm(l){l=x(l,0,Ns.r);let M=0,w=Sa;for(;w-M>1;){let f=M+w>>1;ea[f]<=l?M=f:w=f}return x((M+(l-ea[M])/Math.max(1e-12,ea[w]-ea[M]))/Sa,0,1)}function Um(l){return l=x(l,0,Bn),x((Lm(ot(l))+(l>Ct?Math.min(l-Ct,Wt):0))/(Ns.r+Wt),0,1)}function Zv(l){let M=x(l,0,1)*(Ns.r+Wt),w=Lm(Ct);return M<=w?Dm(M):M<=w+Wt?Ct+(M-w):Dm(M-Wt)+Wt}function Fm(l){return Um(Se(l))}function Ju(){Ka=As!==null?As:Zv(x((window.scrollY||i.scrollTop)/Mm(),0,1)),bc=ot(Ka)}window.addEventListener("scroll",function(){Ju(),Tm=performance.now(),(window.scrollY||0)>30&&(Bd=!0,bc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Ea=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let M=l.clientX/innerWidth*2-1,w=l.clientY/innerHeight*2-1;if(Rm+=Math.hypot(M-$a,w-Ja),$a=M,Ja=w,Qa=!0,Hd=l.pointerType==="mouse",Ea&&l.pointerType==="mouse"){Ea.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",Ea.classList.add("lw-an");let f=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Ea.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),Ea.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Qa=!1,Ea&&Ea.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Qa=!1)});let Qu=new Su,JS=g(),Bs=g(),Nm=new Nr,Ml=g();function Yv(l,M,w){return Qu.setFromCamera({x:l,y:-M},Ze),Ze.getWorldDirection(Bs),Nm.setFromNormalAndCoplanarPoint(Bs,Ml),Qu.ray.intersectPlane(Nm,w)}window.addEventListener("pointerdown",function(l){if(ms)return;let M=l.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Yv(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,g());w&&(Ve.uWelle1.value.set(w.x,w.y,w.z,Ve.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!xn.aus()&&(xn.start(),Ma()),xn.ereignis("welle"))});let Bm=e.querySelector(".lw-buehne"),es={w:0,h:0,pr:0,sch:0};function Wd(){let l=Bm.clientWidth||innerWidth,M=Bm.clientHeight||innerHeight,w=l/M,f=ie.getPixelRatio(),I=M;c&&es.w===l&&es.pr===f&&es.sch===Tt&&Math.abs(M-es.h)<es.h*.22&&(I=es.h),(es.w!==l||es.h!==I||es.pr!==f||es.sch!==Tt)&&(es.w=l,es.h=I,es.pr=f,es.sch=Tt,ie.setSize(l,I,!1),Io.setPixelRatio(f),Io.setSize(l,I),Wa.setSize(Math.max(2,Math.round(l*f*(c?.5:.75))),Math.max(2,Math.round(I*f*(c?.5:.75))))),ga.uniforms.uAufl.value.set(l*f,I*f),Ze.aspect=w,xl=w>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Ze.fov=xl,Ze.updateProjectionMatrix();let Y=I*f;Ve.uSeit.value=w,Ve.uTanH.value=Math.tan(xl*Math.PI/360),Ve.uBildPx.value=Y,Ve.leereGroesse.value=Y*.012,Ve.staubGroesse.value=Y*.014,Ve.ideenGroesse.value=Y*.028,Ve.flussGroesse.value=Y*.01,zv(),Zn=-1,bl.forEach(K=>{K.breit=0}),typeof Rl<"u"&&Rl&&Rl.groesse&&Rl.groesse(w)}let zm=e.querySelector(".lw-schilder"),bl=[],wc=g();function Tc(l,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=l,zm&&zm.appendChild(w);let f={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(I,Y,K){let ce=x(I||0,0,1),te=1;if(f.k=1,ce>.004){wc.copy(f.ort).applyMatrix4(Ze.matrixWorldInverse);let Ae=-wc.z;if(Ae<.3)ce=0;else{ce*=v(f.nah*.5,f.nah,Ae)*(1-v(f.fern*.7,f.fern,Ae)),te=f.fest?1:x(5.5/Ae,f.kMin||.55,f.kMax||1.3),f.zug&&(te*=1-.3*f.zug),f.k=te,wc.applyMatrix4(Ze.projectionMatrix),f.breit||(f.breit=Math.max(w.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let pe=f.breit*te/2;f.x=f.randX?f.randX>0?innerWidth-16-pe:16+pe:x((wc.x*.5+.5)*innerWidth+(Y||0)+f.seite*(pe+f.luft),pe+10,innerWidth-pe-10),f.y=(-wc.y*.5+.5)*innerHeight+(K||0)+f.hoch,ce*=v(c?112:64,c?150:104,f.y)}}if(ce<=.004){f.da&&(f.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}f.da||(f.da=!0,w.style.visibility="visible"),w.style.opacity=ce.toFixed(3),w.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+te.toFixed(3)+")"}};return bl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){bl.forEach(l=>{l.breit=0})});let ju=e.querySelector(".lw-satzpunkt"),Sl=Pr.length?Pr[0].el:null,Wi=g(),Ac=g(),QS=g(),fr=g(),Do=0,jS=0,eE=0,tE=0,Kv=-1,Uo=0,nE=0,km=0,Om=0,Hm=0,eo=g(),Vm=g(),iE=g(),ts=g(),Gm=g(),El=new Bi,Wm=new Bi;function rE(l,M){if(Do<.3)return-1;let w=-1,f=c?38:26;for(let I=0;I<Re;I++){let Y=de[I];if(Y.sx<-900)continue;let K=Math.hypot(Y.sx-l,Y.sy-M);K<f&&(f=K,w=I)}return w}let $v=null,sE=6,eh=-9,qd=.5,Xd=2.2,th=-1,qm=0,Zd=!1,Xm=0,Zm=0,aE=null,wl=-9,Yd=-99,Kd=0,Ym=.8,Jv=.02,Km=.095,dr=0,zs=0,Fo=0,nh=ki,No=null,ta=-99,$d=-99,to=null,Jd=0,$m=new Bi,Jm=new Bi,Qd=g(),Qm=new Bi,Rc=0,Tl=0,jd=-9,jm=!1,Cc=g(0,-N,0),Pc=0,Ic=0;function eg(l,M){let w=v(Lt+.05,Lt+.7,l)*(1-v(Vt+.9,St-.45,l));return M.set(Math.sin((l-Lt)*1.9)*um*w,-l,0)}function oE(l,M,w){Qu.setFromCamera({x:l/innerWidth*2-1,y:-(M/innerHeight*2-1)},Ze);let f=Qu.ray;return Math.abs(f.direction.z)<1e-5?null:w.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function Qv(){de.forEach(function(l){eg(Vt+(St-Vt)*l.g,l.heim).add(l.ab)})}let Lc=Tc(ve.funke,c?"lw-marke lw-mittig":"lw-marke");c?Lc.hoch=30:(Lc.seite=1,Lc.luft=20),Lc.wo=function(){return Lc.ort.copy(Wi),v(G.funke[0]+.001,G.funke[0]+.012,Zn)*(1-v(G.funke[1]-.01,G.funke[1]+.001,Zn))};function ih(l,M){let w=Tc(l,"lw-wunsch");return w.kMin=.98,c?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let tg=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',jv=ve.fest.slice(),rh=[];function ex(){let l=jv.shift();if(!l){let M=ve.versteckt.filter(w=>rh.indexOf(w)<0);l=M[Math.floor(Math.random()*M.length)]||ve.versteckt[0]}return rh.push(l),rh.length>10&&rh.shift(),l}let tx=[];for(let l=0;l<6;l++){let M=ih("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=de[M.pt];M.ort.copy(w.ort);let f=w.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},tx.push(M)}let rr=de.map((l,M)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,M)),ep=(function(){let l=ve.versteckt.slice();for(let M=l.length-1;M>0;M--){let w=Math.floor(A()*(M+1)),f=l[M];l[M]=l[w],l[w]=f}return ve.fest.concat(l).map(function(M){let w=ih(tg(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let f=null;return w.wo=function(){let I=w.id;return!I||I.lbl<.004?(f=null,w.zug=0,0):(w.ort.copy(I.ort),f===null&&(f=I.sx>=Gr||I.sx<-900,w.seite=c?0:f?1:-1,w.breit=0,c||(w.el.classList.toggle("lw-nach-rechts",f),w.el.classList.toggle("lw-nach-links",!f)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(I.schieb||0),w.zug=I.zug||0,I.lbl*(I.dimm===void 0?1:I.dimm)*v(gs-8,gs-34,I.sy+w.hoch+12))},w})})(),sh=()=>ep.find(l=>!l.id)||ep.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||ep.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,M)=>(l.id.seit||0)-(M.id.seit||0))[0];function nx(l){if(l.schild)return!0;let M=sh();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=l,l.schild=M,l.spruch=M.text,!0):!1}de.forEach(function(l){if(!l.text)return;let M=ih(l.text,l.ab.x>0);if(!l.versteckt){M.wo=function(){return M.ort.copy(l.ort),l.sicht};return}M.el.classList.add("lw-versteckt");let w=null,f=!1;M.wo=function(){if(l.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=tg(ex()),M.breit=0),M.ort.copy(l.ort);let I=l.sx>=innerWidth/2;return I!==w&&(w=I,M.seite=I?1:-1,M.breit=0,c||(M.el.classList.toggle("lw-nach-rechts",I),M.el.classList.toggle("lw-nach-links",!I))),l.sicht}});let Gr=0,wa=0,tp=Pr.find(l=>l.ort==="ideen")||null,ng=tp?tp.el.querySelector("h2"):null,gs=600,ix=["funke","linie","loesungen"].map(l=>Pr.find(M=>M.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function rx(){let l=ng?ng.getBoundingClientRect().top-(tp.sicht<.5?innerHeight*.075:0):innerHeight*.74;ix.forEach(M=>{M.s.sicht>.03&&(l=Math.min(l,M.h2.getBoundingClientRect().top))}),gs=l}function np(l,M){let w=innerWidth,f=innerHeight;if(l.sx<-900)return!1;let I=l.schild||sh(),Y=(I&&(I.breit||I.el.offsetWidth)||230)*x(5.5/Math.max(.5,Ve.uFokus.value-l.nah),.98,1.3);if(c)return(M?l.vz<.3||l.nah<.35||l.sy<172||l.sy>gs-60:l.vz<.1||l.sy<120||l.sy>gs-26)?!1:!(Math.abs(l.sy-19-wa)<32&&Math.abs(x(l.sx,Y/2+10,w-Y/2-10)-Gr)<Y/2+22);if(M){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(f*.69,gs-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>gs-30||l.sx<8||l.sx>w-8)return!1;let K=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Gr;if((K?w-l.sx:l.sx)<13+Y+(M?18:0))return!1;let ce=K?l.sx:l.sx-13-Y,te=K?l.sx+13+Y:l.sx;return!(Math.abs(l.sy-wa)<34&&Gr>ce-26&&Gr<te+26)}function sx(l){let M=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(c)return l.sy>=110&&l.sy<=gs-26&&l.sx>20&&l.sx<M-20;if(l.sy<80||l.sy>gs-30||l.sx<8||l.sx>M-8)return!1;let w=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?M-l.sx:l.sx)>=13+w*.9}let ig=new Bi,ip=g(),rg=g(),Dc=g();function ax(l){let M=Uo;if(M<.05)return 1.5;rg.set(ts.x/M,ts.y/M,0),ip.copy(l.weit).applyQuaternion(El);let w=innerHeight/(2*Math.tan(Ze.fov*Math.PI/360)),f=Ve.uFokus.value,I=Math.max(.01,ip.length()),Y=0;for(let K=1;K<=6;K++){let ce=K*.25;ig.setFromAxisAngle(rg,M*ce),Dc.copy(ip).applyQuaternion(ig);let te=w/Math.max(1,f-Dc.z),Ae=Gr+Dc.x*te,pe=wa-Dc.y*te;if(Dc.z/I<.06||pe<96||pe>gs-36||Ae<40||Ae>innerWidth-40)break;Y=ce}return Y}function ox(l){let M=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>gs-56)return!1;if(c)return!0;let w=l.schild||sh(),f=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,I=l.sx>=Gr;if((I?M-l.sx:l.sx)<13+f+10)return!1;let Y=I?l.sx:l.sx-13-f,K=I?l.sx+13+f:l.sx;return!(Math.abs(l.sy-wa)<34&&Gr>Y-26&&Gr<K+26)}function lx(l){let M=l.schild||sh(),w=(M&&M.breit||230)*1.1,f=l.sx>=Gr,I=c?x(l.sx,w/2+10,innerWidth-w/2-10)-w/2:f?l.sx:l.sx-15-w,Y=I+w+(c?0:15),K=l.sy+(c?-19:0);for(let ce=0;ce<rr.length;ce++){let te=de[rr[ce]];if(te===l||!(te.zeigen&&te.t===0||te.lbl>.02)||te.sx<-900)continue;if(Math.abs(te.sy-l.sy)<26&&Math.abs(te.sx-l.sx)<70)return!1;let Ae=te.schild;if(!Ae)continue;let pe=(Ae.breit||230)*(Ae.k||1)/2,ge=Ae.da?Ae.x:te.sx+(Ae.seite||0)*(pe+13),Xe=Ae.da?Ae.y:te.sy;if(Math.abs(Xe-K)<42&&I<ge+pe+16&&Y>ge-pe-16)return!1}return!0}function sg(l){let M=l.schild;if(!M||l.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(w+(M.luft||13));for(let I=0;I<rr.length;I++){let Y=de[rr[I]];if(Y===l||!(Y.lbl>.03)||!Y.schild||!Y.schild.da)continue;let K=Y.schild,ce=K.breit*(K.k||1)/2;for(let te=1;te<=5;te++){let Ae=te/6,pe=l.sx+(Gr-l.sx)*Ae+f,ge=l.sy+(wa-l.sy)*Ae+(M.hoch||0);if(Math.abs(pe-K.x)<w+ce+10&&Math.abs(ge-K.y)<30)return 0}}return 1}Ui.forEach(function(l,M){let w=ih(l.text,l.seite>0),f=ut(M),I=M===0,Y=M===fe-1;w.el.classList.add("lw-antwort","lw-zufluss"),l.schild=w,c?(w.randX=l.seite,w.hoch=-34,w.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let K=Ve.uFront.value,ce=K-f;return!(Zn>G.zuend)||ce<-ze-Be||ce>1.6?0:(w.ort.copy(l.p[0]),c?(I?v(-ze+.05,-ze+.3,ce):v(-Be-.02,-Be+.08,ce))*(1-(Y?v(.25,.5,ce):v(-.08,.02,ce))):v(-ze,-ze+.28,ce)*(1-v(.9,1.3,ce)))}});let cx=1.9,ag=.14,ux=.96,hx=2.2,og=.995,rp=l=>og-Km-l*Jv,lg=-9,cg=0;function fx(l,M,w){let f=Math.tan(Ze.fov*Math.PI/360),I=x(w,Lt,bt);eg(I,Ac),Ze.getWorldDirection(Bs);let Y=2*Math.max(.5,fr.copy(Ac).sub(Ze.position).dot(Bs))*f/innerHeight,K=1-v(Vt+.9,St-.45,I);Ac.x+=Qs*20*Y*K*Lo,Ac.y-=ba*12*Y*K*Lo,Wi.copy(Ac),qi.copy(Wi).project(Ze),Gr=(qi.x*.5+.5)*innerWidth,wa=(-qi.y*.5+.5)*innerHeight;let ce=wr.material.uniforms,te=1,Ae=0,pe=2.4,ge=M*.045/G.auftakt,Xe=Math.exp(-Math.pow((ge-.036)/.0055,2));Zm<.034&&ge>=.034&&ge<.05&&Zi>0&&(xn.ereignis("zuenden"),eh=Zt,qd=Zt*7.31%1),Zm=ge,ge<.05?(te=v(.031,.037,ge),Ae=0,pe=2.4,ju&&(ju.style.opacity=(1-v(.016,.025,ge)).toFixed(3)),Sl&&(Sl.style.setProperty("--lw-weg",v(.004,.026,ge).toFixed(3)),Sl.style.setProperty("--lw-fort",v(.002,.012,ge).toFixed(3))),Zd=!1):Zd||(Zd=!0,ju&&(ju.style.opacity="0"),Sl&&(Sl.style.setProperty("--lw-weg","1"),Sl.style.setProperty("--lw-fort","1")));let qe=(w-Vt)/(St-Vt),tt=me(M),Qe=tt>0&&M<ke;Kd=qe;let Ce=!Qe&&M>=ke?Re:0,mt=0,Dn=0,zt=0,ct=!1;{let an=x((M-G.ring[0])/(G.ring[1]-G.ring[0]),0,1);Fo=1-(1-an)*(1-an)*(1-an)}{let an=x((M-G.eng[0])/(G.zuend-G.eng[0]),0,1);dr=an*an*(.55+.45*an)}if(zs=v(G.zuend-.003,G.zuend+.0015,M),nh=(ds+(ki-ds)*Math.pow(1-dr,1.25))*(.1+.9*Fo),Qe){let an=Ve.uZug.value*.18/(St-Vt),on=v(.03,.4,Math.abs(Ve.uZug.value)),Un=v(.3,1,tt)*(1-v(ke-.0035,ke-4e-4,M));Do=v(Te[0],Te[1],qe)*(1-v(Te[2],Te[3],qe));{let Yn=Qa?$a-km:0,Fe=Qa?Ja-Om:0;km=$a,Om=Ja;let F=Math.abs(Yn)<.4&&Math.abs(Fe)<.4?1:0,Pe=1-Math.exp(-l*5),Je=Math.max(l,.008),qn=1-Math.exp(-l*9);Pc+=($a-Pc)*qn,Ic+=(Ja-Ic)*qn;let fn=Math.max(Math.abs(Pc),Math.abs(Ic)),ui=Math.hypot(Pc,Ic)||1,Xt=cx*Math.pow(x((fn-ag)/(ux-ag),0,1),hx)*Lo*(Hd?1:0),Ri=(-(Yn/Je)*1.35*F-Pc/ui*Xt-Ec*1+(c?.3:.03))*Un,ji=(-(Fe/Je)*1.35*F-Ic/ui*Xt-x(Zi*22,-.5,.5)*Un*(1-v(.45,.62,qe)))*Un;ts.x+=(ji-ts.x)*Pe,ts.y+=(Ri-ts.y)*Pe;{let Vn=Math.hypot(ts.x,ts.y);Vn>3.4&&ts.multiplyScalar(3.4/Vn)}let Yi=Math.hypot(ts.x,ts.y);Yi>1e-5&&(Gm.set(ts.x/Yi,ts.y/Yi,0),Wm.setFromAxisAngle(Gm,Yi*l),El.premultiply(Wm).normalize(),Hm+=Yi*l),Uo=Yi}Ze.getWorldDirection(Bs),Vm.copy(Ze.position).sub(Wi).normalize(),Qd.set(0,-w,0),$m.copy(Qm).invert().premultiply(no),Qm.copy(no);let Kt=H;for(let Yn=0;Yn<Re;Yn++){let Fe=de[Yn],F=x((qe-(Fe.g-Fe.reise))/Fe.reise,0,1);F>0&&!Fe.los&&(Fe.flugMit=!!(Fe.zeigen&&Fe.schild));let Pe=F>0&&Fe.flugMit,Je=Pe?F*(.55+.45*F):F*F*(.3+.7*F);if(Fe.eFlug=Je,F>0&&F<1){(Fe.eAlt===null||Fe.eAlt===void 0)&&(Fe.eAlt=Je,Fe.ev=0,Fe.bew=0);let Vn=(Je-Fe.eAlt)/Math.max(l,.001),Ti=Math.sign(Fe.ev)*v(.05,.25,Math.abs(Fe.ev));Fe.eAlt=Je,Fe.ev+=(Vn-Fe.ev)*(1-Math.exp(-l*6)),Fe.bew+=(Ti-Fe.bew)*(1-Math.exp(-l*(Ti*Fe.bew>=0&&Math.abs(Ti)>Math.abs(Fe.bew)?7:4.5)))}else Fe.eAlt=null,Fe.ev=0,Fe.bew=0;let qn=v(Fe.geb,Fe.geb+.26,tt);Fe.eb=qn;let fn=.8+.2*Math.sin(Zt*(.45+Fe.k%.9)+Fe.k)+.55*Math.pow(Math.max(0,Math.sin(Zt*(.11+Fe.k*7.7%.09)+Fe.k*3.1)),60),ui=qn*(1-v(.88,1,F)),Xt=.024*(1-Je);if(eo.copy(Fe.heim),!Fe.text||Fe.versteckt){qi.copy(Wi).addScaledVector(Fe.weit,1+.6*(1-qn)*(1-qn)),eo.lerp(qi,Do);let Vn=Fe.weit.dot(Vm),Ti=Vn/Math.max(.01,Fe.weit.length());Fe.dvz=(Fe.dvz||0)+((Ti-(Fe.vz||0))/Math.max(l,.001)-(Fe.dvz||0))*(1-Math.exp(-l*4)),Fe.vz=Ti,Fe.nah=Vn}if(F>0){if(Fe.los||(Fe.los=g().copy(eo),Fe.tVor=F,Fe.tBew=Zt,F<.7&&(Fe.flugMit||Fe.hell>1.2)&&(Fe.schweif=j())),F>Fe.tVor+1e-6&&(Fe.tBew=Zt),Pe){let Vn=v(0,.4,F)*x((F-Fe.tVor)/Math.max(l,.001)/.25,0,1);Vn>.001&&(Jm.identity().slerp($m,Vn),Fe.los.sub(Qd).applyQuaternion(Jm).add(Qd))}Fe.tVor=F,eo.copy(Fe.los)}else Fe.los=null,Fe.flugMit=!1;if((F<=0||F>=1)&&Fe.schweif>=0){let Vn=Fe.schweif*(Oi+1)*2;for(let Ti=0;Ti<(Oi+1)*2;Ti++)Kt.aa[Vn+Ti]=0;le(Fe)}Fe.t=F;let Ri=Math.exp(-Math.max(0,Zt-Fe.klick)*1.6),ji=x(F-an/Fe.reise,0,1);Fe.ort.set(eo.x+Math.sin(Zt*.33+Fe.k)*Xt,eo.y+Math.sin(Zt*.29+Fe.k*1.7)*Xt,eo.z).lerp(Wi,Je);{let Vn=Pe?ji*(.55+.45*ji):ji*ji*(.3+.7*ji);fr.copy(eo).lerp(Wi,Vn)}if(Fe.schweif>=0&&Fe.los){let Vn=Math.abs(Fe.bew||0),Ti=(Fe.bew||0)<0,ln=(Pe?.24:.17)*v(0,.7,Vn),Ee=ui*v(0,.09,F)*(1-v(.8,.97,F))*(Pe?.62:.2*Math.min(1.5,Fe.hell))*v(0,.45,Vn),Le=(Pe?7.5:4.2)*(c?.8:1);Ta.copy(Wi).sub(Fe.los).normalize();for(let De=0;De<=Oi;De++){let wn=(Fe.schweif*(Oi+1)+De)*2,hi=De*ln/Oi,mr=Ti?Math.min(1,Je+hi):Math.max(0,Je-hi);qi.copy(Fe.los).lerp(Wi,mr),Kt.pos.set([qi.x,qi.y,qi.z,qi.x,qi.y,qi.z],wn*3),Kt.tan.set([Ta.x,Ta.y,Ta.z,Ta.x,Ta.y,Ta.z],wn*3),Kt.aa[wn]=Kt.aa[wn+1]=(Ti?Je+hi<1:Je>hi)?Ee:0,Kt.bb[wn]=Kt.bb[wn+1]=Le*(1-.82*De/Oi)}ct=!0}ui>.05?(qi.copy(Fe.ort).project(Ze),Fe.sx=(qi.x*.5+.5)*innerWidth,Fe.sy=(-qi.y*.5+.5)*innerHeight):Fe.sx=-999,Fe.hov=Fe.lbl,$e.set([Fe.ort.x,Fe.ort.y,Fe.ort.z,fr.x,fr.y,fr.z],Yn*6);let Yi=Fe.schweif>=0&&F>0?v(0,.12,F)*v(0,.5,Math.abs(Fe.bew||0)):0;Yt[Yn*2]=ui*Fe.hell*(fn+1.3*Je)*(1+1.4*Fe.hov+2.2*Ri+(Pe?.9:.5)*Yi),Yt[Yn*2+1]=ui*Fe.hell*(F>0&&F<1?1:0)*on*(Fe.schweif>=0?.35:1),un[Yn*2]=Fe.gr*(1+.6*Fe.hov+.9*Ri+(Pe?.35:.15)*Yi),Pn[Yn*2]=Pn[Yn*2+1]=Math.min(1,Fe.hov*1.6+(Pe?1:0)),Fe.sicht=Fe.versteckt?Fe.hov*ui:v(Fe.auf,Fe.auf+.07,qe)*(1-v(.55,.92,F)),Ce+=v(0,.028,qe-Fe.g);{let Vn=(qe-Fe.g)/.06;Vn>0&&Vn<1&&(mt+=Math.sin(Vn*Math.PI)*(1-Vn))}qe>=Fe.g&&Dn++,F>=.94&&zt++}mt=Math.min(mt,1.1),Tl+=(mt-Tl)*(1-Math.exp(-l*5)),mt=Tl;{let Yn=c?2:6,Fe=1-Math.exp(-l*7),F=qe>Ym,Pe=innerWidth,Je=Uo<.5,qn=Je?1.5:.7;rx(),qe<Ym-.02&&de.forEach(ln=>{ln.fin=!1}),rr.forEach(ln=>{let Ee=de[ln];Ee.t>=.985?Ee.zeigen&&(Ee.zeigen=!1,Ee.sperre=Zt+2):Ee.t>0&&Ee.t<.9&&Zi<0&&Ee.flugMit&&!Ee.zeigen&&Ee.schild&&Ee.schild.id===Ee?(Ee.zeigen=!0,Ee.seit=Zt,Ee.dimm=1):Ee.zeigen&&Ee.t===0&&!(F&&Ee.fin?Ee.sx>0&&Ee.sx<Pe&&Ee.sy>60&&Ee.sy<gs-24&&Ee.vz>-.3:Zt-Ee.seit<qn?sx(Ee):np(Ee,!1))&&(Ee.zeigen=!1,Ee.fin=!1,Ee.sperre=Zt+1.2)}),qe<wl-.02&&(wl=-9);let fn=-1,ui=9;for(let ln=0;ln<Re;ln++){let Ee=de[ln],Le=Ee.g-Ee.reise;Ee.t===0&&Le>qe&&Le<ui&&(ui=Le,fn=ln)}let Xt=(ln,Ee)=>sg(de[Ee])-sg(de[ln])||de[ln].seit-de[Ee].seit,Ri=ln=>!rr.some(Ee=>de[Ee].fin&&de[Ee].finPlatz===ln&&(de[Ee].zeigen||de[Ee].t>0&&de[Ee].t<1));if(F){let ln=rr.filter(Ee=>{let Le=de[Ee];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(Xt);for(let Ee=ln.length-1;Ee>=0;Ee--){let Le=de[ln[Ee]],De=0;for(;De<Yn&&!(Ri(De)&&rp(De)>=qe+.003);)De++;let wn=De<Yn?rp(De):qe+.003,hi=Math.min(Km,og-wn);if(hi<.03){Le.zeigen=!1;continue}Le.g=wn+hi,Le.reise=hi,Le.fin=!0,Le.finPlatz=De<Yn?De:-1}}else if(fn>=0&&!de[fn].zeigen&&ui-qe<.03&&Zi>0&&ui-wl>.055){let ln=rr.filter(Le=>de[Le].t>0&&de[Le].t<.985&&de[Le].flugMit&&de[Le].schild).map(Le=>de[Le].schild.seite),Ee=rr.filter(Le=>{let De=de[Le];return De.zeigen&&De.t===0&&De.lbl>.5&&Zt-De.seit>.9&&(c?!ln.length:ln.indexOf(De.schild.seite)<0)}).sort(Xt)[0];if(Ee!==void 0){let Le=de[fn],De=de[Ee];[Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise],De.reise=.17,De.g=ui+.17,wl=ui}}let ji=rr.filter(ln=>{let Ee=de[ln];return Ee.zeigen&&Ee.t===0||Ee.lbl>.02&&(!c||Ee.t===0)}).length,Yi=Je?tt<.95?.4:.22:.14,Vn=!F;if(F)for(let ln=0;ln<Yn;ln++)Ri(ln)&&rp(ln)>=qe+.03&&(Vn=!0);let Ti=F&&!Vn&&ji<2;if(Ti&&(Vn=!0),ji<Yn&&Vn&&tt>.2&&Zt-jd>Yi){let ln=rr.filter(Ee=>{let Le=de[Ee];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Zt)&&(F&&!Ti||Le.g-Le.reise-qe>(Ti?.015:.035))&&(Je?np(Le,!0):ox(Le)&&(Le.dauer=ax(Le))>=(ji<2?.5:.75))}).sort((Ee,Le)=>Je?de[Le].nah-de[Ee].nah:de[Le].dauer-de[Ee].dauer||de[Le].nah-de[Ee].nah);for(let Ee=0;Ee<ln.length&&ji<Yn&&Zt-jd>Yi;Ee++){let Le=de[ln[Ee]];if(lx(Le)&&nx(Le)&&(Le.zeigen=!0,Le.seit=Zt,Le.schieb=0,Le.dimm=1,Le.fin=Ti,Le.finPlatz=-1,Le.vzMin=Je?.1:-.02,ji++,jd=Zt,Uo>.2&&Zt-lg>.28&&(lg=Zt,xn.ereignis("tipp",ln[Ee])),!F)){let De=null;for(let wn=0;wn<Re;wn++){let hi=de[wn];!hi.zeigen&&hi.t===0&&(!De||hi.g-hi.reise>De.g-De.reise)&&(De=hi)}De&&De.g-De.reise>Le.g-Le.reise&&([Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise])}}}de.forEach(ln=>{ln.vorn=0}),rr.forEach(ln=>{let Ee=de[ln];Ee.dimmZ=1,Ee.schiebZ=0});{let ln=rr.filter(Ee=>de[Ee].lbl>.03&&de[Ee].schild&&de[Ee].schild.da);ln.forEach(Ee=>{let Le=de[Ee],De=Le.schild,wn=De.breit*(De.k||1)/2+14,hi=11*(De.k||1)+14;Math.abs(Gr-De.x)<wn&&Math.abs(wa-De.y)<hi&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Ee=0;Ee<ln.length;Ee++)for(let Le=Ee+1;Le<ln.length;Le++){let De=de[ln[Ee]],wn=de[ln[Le]],hi=De.schild,mr=wn.schild,mn=hi.y-(De.schieb||0),Ut=mr.y-(wn.schieb||0),Qt=De.t>0&&Zt-(De.tBew||-9)<.4,Ge=wn.t>0&&Zt-(wn.tBew||-9)<.4,Ye=Qt||Ge;if(Math.abs(hi.x-mr.x)>(hi.breit*(hi.k||1)+mr.breit*(mr.k||1))/2+(Ye?34:12)||Math.abs(mn-Ut)>=(Ye?62:44))continue;if(Ye){(Qt&&Ge?De.t>wn.t?De:wn:Qt?wn:De).dimmZ=0;continue}let Ne=(44-Math.abs(mn-Ut))/2,nt=mn<=Ut?De:wn,Pt=nt===De?wn:De;if(nt.schiebZ-=Ne,Pt.schiebZ+=Ne,Math.abs(hi.y-mr.y)<(Je?21:34)&&Math.abs(hi.x-mr.x)<(hi.breit*(hi.k||1)+mr.breit*(mr.k||1))/2+(Je?-4:10)){let rt=De.seit>wn.seit?De:wn;rt.dimmZ=0,Je||(rt.dimm=Math.min(rt.dimm===void 0?1:rt.dimm,.5))}}rr.forEach(Ee=>{let Le=de[Ee];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}Rc=0,rr.forEach(ln=>{let Ee=de[ln];Ee.dimm=(Ee.dimm===void 0?1:Ee.dimm)+(Ee.dimmZ-(Ee.dimm===void 0?1:Ee.dimm))*(1-Math.exp(-l*(Ee.dimmZ<Ee.dimm?15:9))),Ee.schieb=(Ee.schieb||0)+(Ee.schiebZ-(Ee.schieb||0))*(1-Math.exp(-l*5));let Le=Ee.zeigen?(Ee.t>0?1:Ee.fin?v(-.35,-.05,Ee.vz):v(Ee.vzMin===void 0?.1:Ee.vzMin,(Ee.vzMin===void 0?.1:Ee.vzMin)+.2,Ee.vz))*v(.3,.7,Do):0;if(Ee.lbl+=(Le-Ee.lbl)*Fe,Ee.t>0){let De=Ee.sx>-900?Math.hypot(Ee.sx-Gr,Ee.sy-wa):0;(Ee.d0===null||Ee.d0===void 0)&&(Ee.d0=Math.max(De,40));let wn=Math.min(v(.08,.26,De/Ee.d0),v(22,58,De))*(1-v(.9,.975,Ee.t));wn*=1-v(.15,.5,fr.copy(Ee.ort).distanceTo(Ze.position)-Wi.distanceTo(Ze.position)),Ee.lbl=Math.min(Ee.lbl,wn),Ee.zug=1-wn}else Ee.d0=null,Ee.zug=0;Ee.vorn=Ee.lbl,Ee.zeigen&&Ee.t>0&&(Ee.mit=!0),Ee.mit&&Ee.t<.985&&(Rc=Math.max(Rc,v(.8,.985,Ee.t))),Ee.mit&&Ee.t>=.95?(Ee.mit=!1,Zi>0&&!Ee.wTon&&(Ee.wTon=!0,Yd=Zt,xn.ereignis("wunsch",ln))):Ee.t===0&&(Ee.mit=!1,Ee.wTon=!1)})}xe.attributes.position.needsUpdate=!0,xe.attributes.aA.needsUpdate=!0,xe.attributes.aG.needsUpdate=!0,xe.attributes.aS.needsUpdate=!0,jn.striche.material.uniforms.uStrich.value=on,(ct||Kt.m.visible)&&["position","aTan","aA","aB"].forEach(Yn=>{Kt.g.attributes[Yn].needsUpdate=!0}),Kt.m.visible=ct,zt>th&&th>=0&&Zi>0&&Zt-qm>.075&&(qm=Zt,xn.ereignis("idee",zt/Re)),th=zt}else th=qe<=-.02?0:Re,Do=0,Kv=-1,wl=-9,Rc=0,Uo=0,ts.set(0,0,0),Tl*=Math.exp(-l*1.6),M<ke&&(Tl=0),mt=Tl,H.m.visible&&(H.m.visible=!1,H.aa.fill(0),de.forEach(le)),rr.forEach(an=>{let on=de[an];on.zeigen=!1,on.lbl=0,on.mit=!1,on.zug=0});jn.punkte.visible=jn.striche.visible=Qe;{let an=Qe&&Do>.5&&!c;an!==jm&&(jm=an,i.classList.toggle("lw-o-wolke",an))}No!==null&&No<G.ring[0]&&M>=G.ring[0]&&M<G.eng[0]&&Zi>0&&($d=Zt,xn.ereignis("ring")),No!==null&&No<G.eng[0]+.003&&M>=G.eng[0]+.003&&Zi>0&&xn.ereignis("enger"),No!==null&&No<G.zuend&&M>=G.zuend&&Zi>0&&(ta=Zt,Ve.uWelle0.value.set(Cc.x,Cc.y,Cc.z,Zt),xn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),No=M;let yt=Zt-ta,Ot=ta>0&&yt>=0&&yt<4,Rt=Ot?(1-Math.exp(-yt*30))*Math.exp(-yt*3):0,be=Zt-$d,hn=$d>0&&be>=0&&be<3&&M<G.zuend?(1-Math.exp(-be*20))*Math.exp(-be*2.4):0,It=En.material.uniforms;En.visible=Fo>.002&&zs<1&&M<G.zuend+.004,En.visible&&(En.position.copy(Wi),It.uR.value=nh,It.uB.value=(c?.019:.0165)*(1-.4*dr)+.005,It.uA.value=v(0,.22,Fo)*(.8+2*dr*dr+.55*hn)*(1-zs),It.uEng.value=dr,It.uInnen.value=.1*Fo+1.25*Math.pow(dr,1.5));let Nn=fi.material.uniforms;if(fi.visible=Ot||dr>.02&&zs<1,fi.visible){let an=Ot?Cc:Wi,on=2*Math.max(.5,fr.copy(an).sub(Ze.position).dot(Bs))*f/innerHeight;fi.position.copy(an),Nn.uPx.value=c?620:900,fi.scale.setScalar(Nn.uPx.value*on),Nn.uA.value=Ot?yt:-1,Nn.uEng.value=dr*dr*(1-zs)}if(Pi.visible=Ot&&yt<1,Pi.visible){let an=Pi.material.uniforms;Pi.position.copy(Cc),an.uR.value=.1+(c?2.4:3.2)*(1-Math.exp(-yt*4.5)),an.uB.value=.012+.03*yt,an.uA.value=Math.exp(-yt*5.5)*.55*(1-Math.exp(-yt*40))}let Ke=Jt.material.uniforms,bn=M>G.zuend,yn=0,mi=-1,Mn=0,Sn=0;if(a&&(Jd+=((to===null?0:(w-to)/Math.max(l,.004))-Jd)*(1-Math.exp(-l*9))),Ui.forEach(function(an,on){let Un=ut(on),Kt=bn?x((w-(Un-ze))/ze,0,1):0;an.z.set(Kt*Kt*(3-2*Kt)*.55+Kt*.45,v(Un+.05,Un+1.05,w),v(Un-ze+.3,Un-.2,w)*(1-v(Un+.9,Un+2.7,w)),bn?v(Un-ze,Un-ze+.32,w):0);let Yn=a?Un-(an.vor||0):Un,Fe=bn?v(Yn,Yn+.32,w):0;if(yn+=Fe,a){if(w<Yn-.3||!bn)an.tonDa=!1,an.blitzZeit=-99,an.tAn=-99;else if(!an.tonDa)if(to!==null&&to<Yn&&Zi>0){let ui=Math.min(Jd,(w-to)/Math.max(l,.004)*1.5),Xt=w>=Yn?0:ui>1e-4?(Yn-w)/ui:9;if(Xt<.11){let Ri=xn.muendung?xn.muendung(on,Xt):null;(Ri!==null||Xt===0)&&(an.tonDa=!0,an.blitzZeit=Zt+(Ri||0),an.tAn=-99)}}else w>=Yn&&(an.tonDa=!0)}else to!==null&&to<Un&&w>=Un&&Zi>0&&bn?(an.blitzZeit=Zt,an.tAn=-99,xn.ereignis("muendung",on)):w<Un-.05&&(an.blitzZeit=-99,an.tAn=-99);let F=Zt-an.blitzZeit,Pe=an.blitzZeit>0&&F>=0&&F<4,Je=Pe?Math.exp(-F*2.1)*(1-Math.exp(-F*16)):0,qn=a&&an.pT?-an.pT.y:Un-Oe,fn=Pe?qn+F*2.6:99;if(an.blitz=bn?.45*Math.exp(-Math.pow((w-Yn)/.38,2))+.9*Je:0,Pe&&fn>=w-.05&&an.tAn<0&&(an.tAn=Zt),Ke.uKom.value[on].set(qn,Fe,fn,Pe?Math.exp(-F*.9)*(1-Math.exp(-F*25))*(1-v(w-.1,w+.3,fn))*1.1:0),an.tAn>0){let ui=Zt-an.tAn;ui<2.5&&(Sn=Math.max(Sn,(1-Math.exp(-ui*14))*Math.exp(-ui*2.4)))}an.blitz>Mn&&(Mn=an.blitz,mi=on)}),to=w,Sr.visible=bn&&w>ut(0)-ze-.05&&w<ut(fe-1)+2.8,dl.visible=Mn>.01,dl.visible){let an=Ui[mi],on=a&&an.pT?an.pT:an.p[3],Un=dl.material.uniforms,Kt=2*Math.max(.5,fr.copy(on).sub(Ze.position).dot(Bs))*f/innerHeight;Un.uStark.value=Math.min(.9,.75*Mn),Un.uUnruhe.value=.15,Un.uGlimm.value=0,Un.uSplit.value.set(9,0),Un.uBunt.value=0,Un.uWeich.value=1,Er(dl,on,1.4+1.4*Mn,(15+26*Mn)*(c?.7:1),Kt)}let Mi=2*Math.max(.5,Math.hypot(Ze.position.x,Ze.position.z))*f/innerHeight;Jt.visible=M>=G.zuend-.001&&w>N+.005&&w<30,Jt.visible&&(Ke.uKern.value=(c?1.3:1.55)*Mi,Ke.uEnde.value=w,Ke.uAn.value=1,Ke.uZuend.value=Ot?Math.exp(-yt*5)*.6:0,Ke.uBreit.value=Math.min(1.8,((Ke.uKern.value*(1+fe*Ke.uSchritt.value)*2.7+2*Mi)*2+4*Mi)*2.8*3.4));let Xi=Ce/Re,qr=v(N,k,w),Xr=1-v(.5,.9,Xi),bi=Math.abs(Zi);Xd-=l,(Xd<=0||bi>.02&&Xm<=.02&&Zt-eh>.7)&&Xr>0&&te>.9&&(eh=Zt,qd=Zt*7.31%1,Xd=3+Zt*3.7%1*1.4),Xm=bi;let ns=Zt-eh;ce.uSplit.value.set(Xr>0?ns:9,qd);let pr=Zt-Yd,nn=Math.max(Rc,pr>=0&&pr<3.5?Math.exp(-pr*2.3):0)*1.45;ce.uGlimm.value=(Math.exp(-ns*5)*.55+Math.min(.6,bi*7))*(.35+.65*Xr)+mt*.7+Ve.uPuls.value*.5+Xe*1.4+nn*1.05+hn*.9+dr*dr*(1-zs)*.8+Rt*1.2+Sn*.9,ce.uGlimm.value+=.7*v(.92,1,Xi)*(1-zs),ce.uUnruhe.value=(1-.62*Xi)*(1-.5*qr)+dr*(1-zs)*.5,ce.uFlach.value=Ae,ce.uStark.value=te*(1-v(-.2,4,w)*.85);let is=v(G.zuend-.0015,G.zuend+.0025,M),vs=1-.5*Math.pow(dr,1.4),sr=v(.92,1,Xi)*(1-is),ks=(ge<.05?pe:2.4+4.6*Xi+.6*qr+mt*.9)*(1+.9*Xe+.36*nn+.3*hn+.25*Sn),Qi=(13+37*Xi+14*qr)*(1+mt*.12+1.5*Xe+.42*nn+.3*hn+.18*Sn)*(c?.65:1)*vs*(1+.3*sr),ia=(2.2+.22*yn)*(1+.35*Sn)*(c?.85:1),jt=(13+1.6*yn)*(1+.45*Sn+.35*Rt)*(c?.75:1);Er(wr,Wi,ks+(ia-ks)*is,Qi+(jt-Qi)*is,Y),wr.visible=ce.uStark.value>.002,ce.uWarm.value=v(0,.3,Xi)*(1-is)*(1-.6*dr),Ve.uFunkeL.value.set(Wi.x,Wi.y,Wi.z,ce.uStark.value*(.6+.9*Xi+.5*hn+.5*dr*(1-zs)+1.6*Rt+.6*Sn)),Ve.uRingL.value.set(Wi.x,Wi.y,Wi.z,nh),Ve.uRingHell.value=En.visible?v(0,.5,Fo)*(.35+2*dr)*(1-zs):0,Ve.uStrahlL.value.set(N,w,Jt.visible?(.42+.085*yn)*(1+1.5*Rt):0,Ke.uKern.value*(1+Ke.uSchritt.value*yn)*2.7+2*Mi),cg=yn}Et.forEach(function(l){let M=l.b/2+.04,w=l.h/2+.04,f=[],I=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(ce=>{[1,-1].forEach(te=>{f.push(ce[0]*te,ce[1],0,ce[2]*te,ce[3],0),I.push(ce[4],ce[5])})});let Y=new si;Y.setAttribute("position",new ni(f,3)),Y.setAttribute("aL",new ni(I,1));let K=new qs(Y,xa.material.clone());K.renderOrder=16,K.frustumCulled=!1,l.gruppe.add(K),l.rahmen=K.material.uniforms});let ug=ve.farben.map(function(l,M){let w=Tc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let f={};return q(We(M)).getRGB(f,Hi),w.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(I=>Math.round((I*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Al=[],sp=[],hg=new Float32Array(he),ap=new Float32Array(he),op=g(),ah=g(),qi=g(),Ta=g();for(let l=0;l<he;l++)Al.push(g()),sp.push({x:0,y:0,w:0});let Uc=new si,fg=new Float32Array(he*6),lp=new Float32Array(he*2);Uc.setAttribute("position",new tn(fg,3).setUsage(Ls)),Uc.setAttribute("aA",new tn(lp,1).setUsage(Ls));let oh=new qs(Uc,new In(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Dt)));oh.frustumCulled=!1,oh.renderOrder=5,st.add(oh);let cp=-1,dg=0,lh=1.4,ch=null;function pg(){let l=Math.tan(xl*Math.PI/360),M=Ze.aspect<.8;!ch&&Ya&&(ch=Ya.closest(".lw-text"));let w=ch?ch.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*l}function dx(l,M){let w=Math.tan(Ze.fov*Math.PI/360),[f,I]=Et,Y=Wn,K=M>4.7&&M<I.oben_s-3||!!Y&&M>I.unten_s+4.6&&M<Y.oben_s-2.4,ce=et&&!c?v(ft+.62,ft+.9,M)*(1-v(ft+1.9,ft+2.3,M)):0;if(K){Ze.getWorldDirection(Bs),op.setFromMatrixColumn(Ze.matrixWorld,0),ah.setFromMatrixColumn(Ze.matrixWorld,1);let ge=0;for(let tt=0;tt<he;tt++){let Qe=sp[tt];Ci(tt,M,ha,Al[tt],Ta),Qe.w=2*Math.max(.5,fr.copy(Al[tt]).sub(Ze.position).dot(Bs))*w/innerHeight,fr.copy(Al[tt]).project(Ze),Qe.x=(fr.x*.5+.5)*innerWidth,Qe.y=(-fr.y*.5+.5)*innerHeight,ge=Math.max(ge,Qe.y),Ci(tt,M+.85,ha,qi,Ta),qi.project(Ze),hg[tt]=(qi.x*.5+.5)*innerWidth}let Xe=ge+(c?46:70);for(let tt=0;tt<he;tt++)ap[tt]=x(hg[tt],70,innerWidth-70);let qe=1-v(ft+2.6,ft+4.2,M);for(let tt=0;tt<he;tt++){let Qe=ug[tt],Ce=sp[tt],mt=oe(tt),Dn=c?4.9+.5*tt:5+.29*tt,zt,ct;if(c)zt=v(mt-.83,mt-.63,M)*(tt<he-1?1-v(mt-.05,mt+.13,M):1-v(mt+.35,mt+.7,M)),ct=v(mt-.83,mt-.63,M);else{zt=v(mt-.95,mt-.45,M)*qe,ct=v(mt-.4,mt-.15,M)*(tt<he-1?1-v(mt+Bt-.65,mt+Bt-.42,M):et?1-v(ft+.3,ft+.5,M):1)*(1-v(ft+1.6,ft+2.6,M)),ct=Math.max(ct,ce);let be=x(Math.round((M-qt)/Bt),0,he-1),hn=v(qt-1.2,qt-.7,M)*(1-v(ft+(et?.3:.4),ft+(et?.7:1.2),M));tt!==be&&(zt*=1-.55*hn)}let yt=tt===f.leit?f:I,Ot=tt===f.leit?v($i+.05,$i+1.05,M)*(1-v(f.oben_s-3.9,f.oben_s-2.7,M)):tt===I.leit?v(f.unten_s+5.2,f.unten_s+6.2,M)*(1-v(I.oben_s-3.9,I.oben_s-2.7,M)):0;if(Y&&tt===Y.leit){let be=v(I.unten_s+5.2,I.unten_s+6.2,M)*(1-v(Y.oben_s-3.9,Y.oben_s-2.7,M));be>Ot&&(Ot=be,yt=Y)}zt=Math.max(zt,Ot),ct=Math.max(ct,v(.5,1,Ot));{let be=Ot>.02?yt.leitText:et&&(c||M>ft+.56)?et[tt]:ve.farben[tt][1];Qe.platz.textContent!==be&&(Qe.el.classList.toggle("lw-leit",Ot>.02),Qe.el.classList.toggle("lw-konz",!!et&&be===et[tt]),Qe.platz.textContent=be,Qe.breit=Math.max(Qe.el.offsetWidth,Qe.platz.offsetWidth)+8||0)}Qe.sicht=zt,Qe.ort.copy(Al[tt]).addScaledVector(op,(ap[tt]-Ce.x)*Ce.w).addScaledVector(ah,(Ce.y-Xe)*Ce.w),Math.abs(ct-Qe.platzA)>.004&&(Qe.platzA=ct,Qe.platz.style.opacity=ct.toFixed(3));let Rt=(Xe-15-Ce.y-10)/Math.max(1,Xe-Ce.y);fr.copy(Al[tt]).addScaledVector(ah,-10*Ce.w),qi.copy(fr).addScaledVector(op,(ap[tt]-Ce.x)*Ce.w*Rt).addScaledVector(ah,-(Xe-15-Ce.y-10)*Ce.w),fg.set([fr.x,fr.y,fr.z,qi.x,qi.y,qi.z],tt*6),lp[tt*2]=zt*.22,lp[tt*2+1]=zt*.8}Uc.attributes.position.needsUpdate=!0,Uc.attributes.aA.needsUpdate=!0}else for(let ge=0;ge<he;ge++)ug[ge].sicht=0;oh.visible=!1;let te=x(Math.floor((M-qt)/Bt)+1,0,he);te>cp&&cp>=0&&Zi>0&&Zt-dg>.09&&(dg=Zt,xn.ereignis("bahn",te-1)),cp=te;let Ae=v(He-1.5,He+1.2,M),pe=Co.material.uniforms;if(Co.visible=Ae>.001,Co.visible){Ze.getWorldDirection(Bs);let ge=2*Math.max(.5,fr.copy(Qr).sub(Ze.position).dot(Bs))*w/innerHeight;lh+=(pg()-lh)*(1-Math.exp(-l*5)),pe.uStark.value=Ae,pe.uGlimm.value=Ve.uPuls.value*.7,pe.uUnruhe.value=.8-.1*yl,pe.uBunt.value=.6+.1*yl,Er(Co,Qr,3.2+yl*1.5+Ve.uPuls.value*1.2,(24+yl*13)*(c?.7:1),ge)}}let mg=ht?Fs(ht.licht):null,Wr={t:0},Rl=ht?ht.baue({szene:st,kamera:Ze,renderer:ie,U:Ve,KUNDE:Mr,LEICHT:c,ADD:Dt,weich:v,klemme:x,tafel:Fs,v3:g,spektrum:q,zuf:A,BAHN_X:wt,S_ST:ii,ZONE:Wn,L3:$n,wurzel:e,html:i,Klang:xn,schild:Tc,leuchten:jr,korn:Vu,param:n,bandOrt:(l,M,w,f)=>Ci(l,M,ha,w,f)}):null;window.addEventListener("resize",Wd),Wd(),Ju();let Fc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Nc=null,uh=-1,up=Fc?(function(){let l=document.createElement("canvas"),M=l.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",l);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],I=f.map(function(ct){let yt=document.createElement("canvas"),Ot=96,Rt=Ot/2,be=yt.getContext("2d");yt.width=yt.height=Ot;let hn=function(It,Nn,Ke,bn,yn){let mi=be.createRadialGradient(0,0,0,0,0,Ke);mi.addColorStop(0,bn),mi.addColorStop(.3,yn),mi.addColorStop(1,"rgba(0,0,0,0)"),be.save(),be.translate(Rt,Rt),be.scale(It,Nn),be.fillStyle=mi,be.beginPath(),be.arc(0,0,Ke,0,6.2832),be.fill(),be.restore()};return be.globalCompositeOperation="lighter",hn(1,1,Rt*.5,"#ffffff",ct),hn(1,.085,Rt,"#ffffff",ct),hn(.085,1,Rt,"#ffffff",ct),yt}),Y=[],K=1,ce=0,te=0,Ae=!0,pe=0,ge=Math.random(),Xe=0,qe=0,tt=0,Qe=function(){K=Math.min(c?1.25:1.5,window.devicePixelRatio||1),ce=innerWidth,te=innerHeight,l.width=Math.round(ce*K),l.height=Math.round(te*K),Ae=!0};Qe(),window.addEventListener("resize",Qe);let Ce=(ct,yt)=>ct+(yt-ct)*Math.random(),mt=(Fc===2?120:64)*(c?.6:1),Dn=Fc===2?1.3:1;function zt(ct,yt){let Ot=ct[2]-ct[0],Rt=ct[3]-ct[1],be=yt%1*2*(Ot+Rt);return be<Ot?[be-Ot/2,-Rt/2]:be<Ot+Rt?[Ot/2,be-Ot-Rt/2]:be<2*Ot+Rt?[Ot/2-(be-Ot-Rt),Rt/2]:[-Ot/2,Rt/2-(be-2*Ot-Rt)]}return{stoss(ct){let yt=ct[2]-ct[0],Ot=ct[3]-ct[1],Rt=Math.hypot(yt,Ot)/2;qe=(ct[0]+ct[2])/2,tt=(ct[1]+ct[3])/2;for(let be=0;be<mt;be++){let hn=Math.random()*6.2832,It=Ce(.42,1.12)*Rt*(Math.random()<.2?1.2:1),Nn=Ce(1.7,2.6);Y.push({x:Math.cos(hn)*yt*.04,y:Math.sin(hn)*Ot*.04,vx:Math.cos(hn)*It*Nn,vy:Math.sin(hn)*It*Nn*.8-Ce(0,30),zug:Nn,fall:Ce(18,46)*Dn,r:Ce(8,17)*(Math.random()<.14?1.6:1)*Dn*(c?.8:1),alt:-Ce(0,.12),leben:Ce(1.3,2.5),f:be%f.length,ph:Math.random()*6.28,fl:Ce(7,15),a:Ce(.65,1)})}},bild(ct,yt,Ot){if(yt&&(qe=(yt[0]+yt[2])/2,tt=(yt[1]+yt[3])/2),yt&&Ot){if(pe-=ct,pe<=0){pe=(Fc===2?.1:.2)*Ce(.5,1.5);let Rt;if(Math.random()<.45){let be=Math.random()*6.2832,hn=c?12.5:14.4,It=Math.min(yt[2]-yt[0],hn*22)/2+Ce(6,22),Nn=hn*1.25+Ce(6,16);Rt=[Math.cos(be)*It,(yt[3]-yt[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-hn*1.25+Math.sin(be)*Nn]}else Rt=zt(yt,Math.random());Y.push({x:Rt[0],y:Rt[1],vx:Rt[0]*.012,vy:Rt[1]*.012-4,zug:1,fall:0,r:Ce(8,15)*Dn*(c?.8:1),alt:0,leben:Ce(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:Ce(5,9),a:Ce(.6,.95)})}if(Fc===2&&(ge=(ge+ct/4.4)%1,Xe-=ct,Xe<=0)){Xe=.014;let Rt=zt(yt,ge);Y.push({x:Rt[0],y:Rt[1],vx:0,vy:0,zug:1,fall:0,r:Ce(9,15),alt:0,leben:Ce(.4,.7),f:Math.random()<.5?7:Math.floor(ge*7),ph:0,fl:0,a:.85})}}if(!Y.length){Ae||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,l.width,l.height),Ae=!0);return}Ae=!1,M.setTransform(K,0,0,K,0,0),M.clearRect(0,0,ce,te),M.globalCompositeOperation="lighter",Y.length>320&&Y.splice(0,Y.length-320);for(let Rt=Y.length-1;Rt>=0;Rt--){let be=Y[Rt];if(be.alt+=ct,be.alt>=be.leben){Y.splice(Rt,1);continue}if(be.alt<0)continue;let hn=Math.exp(-ct*be.zug);be.vx*=hn,be.vy=be.vy*hn+be.fall*ct,be.x+=be.vx*ct,be.y+=be.vy*ct;let It=be.alt/be.leben,Nn=be.a*Math.min(1,be.alt*14)*(It>.55?1-(It-.55)/.45:1)*(be.fl?.62+.38*Math.sin(be.ph+be.alt*be.fl):1),Ke=be.r*(1-.35*It);Nn<=.01||(M.globalAlpha=Nn,M.drawImage(I[be.f],qe+be.x-Ke,tt+be.y-Ke,Ke*2,Ke*2))}M.globalAlpha=1}}})():null,hp=new il,Bc=L,fp=!0,dp=!document.hidden,Zt=0,zc=null,hh=-99,pp=null,fh=0,gg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){dp=!document.hidden,dp&&(hp.getDelta(),dh(1500),pn.letzt=0,requestAnimationFrame(xp))}),window.addEventListener("resize",function(){dh(1500)});let mp=g(),na=g(),kc=g(),gp=g(),no=new Bi,px=new Bi,mx=new Bi,gx=new $r,vp=g(),vx=new Bi;function xx(l,M){let w=1-v(-1.5,1.5,l),f=M&&Zn<G.zuend?1-v(ke+.0015,G.zuend-.005,Zn):0,I=M?1-f:1;Hn.a.material.uniforms.uDa.value=I,Hn.b.visible=f>.002,Hn.b.material.uniforms.uDa.value=f,_i.a.visible=w*I>.001,_i.a.material.uniforms.uHell.value=w*I,_i.b.visible=w*f>.002,_i.b.material.uniforms.uHell.value=w*f,f>.002&&(vp.set(0,-l,0),[Hn.b,_i.b].forEach(function(Y){Y.quaternion.copy(El),Y.position.copy(vp).applyQuaternion(El).negate().add(vp)})),Ei.quaternion.copy(M?El:vx)}function xp(){if(!dp)return;requestAnimationFrame(xp);let l=Math.min(hp.getDelta(),.05);if(ms)return;Zt+=l,Zn<0?(Ir=Ka,Sc=Ir):Ir+=(Ka-Ir)*(1-Math.exp(-l*6.5)),Math.abs(Ka-Ir)<2e-5&&(Ir=Ka),Zn=ot(Ir),Yu=kt(Ir),Zi+=((Ir-Sc)/Math.max(l,.001)-Zi)*(1-Math.exp(-l*8)),Sc=Ir;let M=mg?mg(Yu):0,w=Fd(Zn)+M,f=_c(Zn)+M;D(f,fp?9:l),fh+=((f-(pp===null?f:pp))/Math.max(l,.001)-fh)*(1-Math.exp(-l*10)),pp=f,Ve.uZug.value=x(fh*.11,-1.3,1.3),Ve.uFront.value=f,Ve.uZeit.value=Zt,Vu.uniforms.uZeit.value=Zt%10,Ve.uPuls.value*=Math.exp(-l*2.2),Ve.uFluss.value+=l*(.85+1.25*Math.max(0,fh)),Ve.uNebel.value=1-v(-3,2,f),Ei.visible=Ve.uNebel.value>.001,Qs+=($a-Qs)*(1-Math.exp(-l*3.5)),ba+=(Ja-ba)*(1-Math.exp(-l*3.5)),Lo+=((Qa?1:0)-Lo)*(1-Math.exp(-l*5)),Ve.uMausAn.value=Lo,Qa&&Ve.uMaus.value.set($a,-Ja),ja*=Math.exp(-l*1.4),Ec+=(ja-Ec)*(1-Math.exp(-l*5));let I=x(Qs+Ec,-1.4,1.4);Hv(Ir,I),Ov(),zc===null?f>=0&&i.classList.add("lw-gebrochen"):zc<0&&f>=0?(hh=Zt,i.classList.add("lw-gebrochen"),Ve.uWelle0.value.set($s.x,$s.y,$s.z,Zt),xn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&zc>=-.3&&i.classList.remove("lw-gebrochen"),zc=f,gg!==null&&(hh=Zt-gg,Ve.uWelle0.value.set($s.x,$s.y,$s.z,hh));let Y=Zt-hh,K=Y<6?Math.exp(-Y*1.7):0,ce=Y<2?Math.exp(-Y*11):0,te=Y<3?Math.exp(-Y*2.4)*(1-Math.exp(-Y*22)):0,Ae=v(-2,-1.3,f),pe=v(-1.5,-1,f)*(1-v(14,22,f)),ge=.44*(1-v(-1.6,-.9,f)),Xe=Math.exp(-Math.pow((f+.86)/.1,2));xa.material.uniforms.uZeichne.value=Ae,xa.material.uniforms.uAn.value=1-v(12,20,f)*.9+Xe*1.5,xa.visible=Ae>0&&f<24,ga.uniforms.uLicht.value=pe,va.uniforms.uLicht.value=pe,ga.uniforms.uBruch.value=K,ga.uniforms.uGlut.value=v(bt-2.5,bt+.1,f)*(1-v(10,20,f)*.7)+K*1.2,ga.uniforms.uFarbig.value=v(-.1,.3,f),Ts.visible=gl.visible=pe>.002,Xa.material.uniforms.uInnen.value=x((f-bt)/-bt,0,1)*1.15,Xa.visible=f>bt&&f<26;let qe=v(-2,-1.3,f)*(1-v(.6,3.5,f)),tt=L+(Math.sin(Zt*.5)*.012+Qs*.13)*qe;Math.abs(tt-Bc)>1e-5&&(Bc+=(tt-Bc)*(1-Math.exp(-l*7)),Po(Bc)),ma.rotation.z=Bc-L+ge,ma.rotation.x=ba*.1*qe,ma.rotation.y=Math.sin(Zt*.3)*.03+Qs*.06*qe,wi.material.uniforms.uBruch.value=K,wi.material.uniforms.uGrell.value=ce,wi.material.uniforms.uRest.value=v(-.05,.4,f)*(1-v(3,7,f)),wi.visible=f>-.1&&f<8,li.material.uniforms.uR.value=Y*.16,li.material.uniforms.uA.value=Y<5?Math.exp(-Y*1.1)*1.4:0,li.visible=Y<5,Ve.bandHell.value=1+K*.9;let Qe=-1,Ce=-1,mt=0,Dn=0;if(Et.forEach((Ke,bn)=>{let yn=x((f-Ke.oben_s)/(Ke.unten_s+.4-Ke.oben_s),0,1),mi=v(Ke.s+1,Ke.s+2.6,w),Mn=v(Ke.oben_s-2.2,Ke.oben_s-.3,f);Ke.auf=yn,Ke.fern=mi,Ke.flaeche.uAuf.value=yn,Ke.schein.uAn.value=v(.1,1,yn),Ke.rahmen.uZeichne.value=Mn,Ke.rahmen.uAn.value=1-.8*v(.05,.9,yn),Ke.gruppe.visible=Mn>0&&w<Ke.s+9,yn>.985&&mi<.03&&(Qe=bn),yn>.3&&mi<.6&&(Ce=bn),yn>.805&&!Ke.fertig?(Ke.fertig=!0,zc!==null&&Zi>1e-5&&(Ke.moment=Zt,Ve.uWelle0.value.set(wt,-Ke.s,0,Zt),Ve.uWelle1.value.set(wt,-Ke.s,0,Zt),xn.ereignis("werk",bn),uh=bn)):yn<.5&&(Ke.fertig=!1);let Sn=Zt-Ke.moment,Mi=Sn<3?Math.exp(-Sn*3.2)*(1-Math.exp(-Sn*30)):0;Ke.flaeche.uBlitz.value=Mi,Ke.schein.uAn.value*=1+2.6*Mi,Ke.ring.visible=Sn<4.5,Ke.ring.visible&&(Ke.ring.material.uniforms.uR.value=Sn*.2+.12,Ke.ring.material.uniforms.uA.value=Math.exp(-Sn*1.2)*1.1),mt=Math.max(mt,Mi),Dn=Math.max(Dn,Sn<3?Math.exp(-Sn*2.6)*(1-Math.exp(-Sn*22)):0);let Xi=Qe===bn?1:0;Ke.gruppe.rotation.y+=(Qs*.09*Xi-Ke.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ke.gruppe.rotation.x+=(ba*.06*Xi-Ke.gruppe.rotation.x)*(1-Math.exp(-l*4))}),f>_n[0]-9&&!Za.length&&(Za=Dd.map(Ke=>zu(Ke,0))),Qe===0&&Za.length){Hu+=l;let Ke=Et[0].flaeche;Hu>4.2?(Ke.uBild.value=Za[Ou],Ou=(Ou+1)%Za.length,Ke.uBild2.value=Za[Ou],Ke.uMisch.value=0,Hu=0):Ke.uBild2.value!==ku&&(Ke.uMisch.value=v(3,4.2,Hu))}if(f>_n[1]-12&&Dv(),Vr){let Ke=Et[1].auf>.5&&Et[1].fern<.6;if(Ke&&Vr.paused){let yn=Vr.play();yn&&yn.catch&&yn.catch(function(){})}else!Ke&&!Vr.paused&&Vr.pause();let bn=Et[1].flaeche;bn.uMisch.value+=((xc&&Ke?1:0)-bn.uMisch.value)*(1-Math.exp(-l*3))}let zt=ta>0&&Zt-ta>=0&&Zt-ta<2?Math.exp(-(Zt-ta)*9)*.6:0;jr.strength=.5+.22*v(.3,1,Zn)+ce*.9+K*.2+mt*.45+zt*.5,Vu.uniforms.uSaum.value=7e-4*v(-.5,.5,f)+K*.012+Math.min(.004,Math.abs(Zi)*.02)*v(-.6,.4,f);let ct=vm(w),yt=Zt-ta,Ot=ta>0&&yt>=0&&yt<3?Math.exp(-yt*2.6)*(1-Math.exp(-yt*22)):0,Rt=hm(w)+te*1.3+Dn*.55+Ot*.45,be=fm(w)+I*.3*ct+Math.sin(Zt*.17)*.015*ct,hn=dm(w)-ba*.5*ct+Math.sin(Zt*.23)*.03*ct;if(na.set(gm(w)+Math.sin(be)*Rt,-w+hn,Math.cos(be)*Rt),Ml.set(mm(w)+I*.42*ct,-w-pm(w)-v(He-6,He-1,w)*lh-ba*.2*ct,0),te>.001&&(na.x+=Math.sin(Y*41)*.05*te,na.y+=Math.cos(Y*53)*.05*te),Ot>.001&&(na.x+=Math.sin(yt*37)*.025*Ot,na.y+=Math.cos(yt*47)*.03*Ot),c){let Ke=Et[0],bn=v($i-.2,$i+1.3,f)*(1-v(Ke.oben_s-7,Ke.oben_s-3.2,f))*1.05;na.x-=bn,Ml.x-=bn}{let Ke=v(.15,.85,me(Zn)),bn=Zn>=ke,yn=Ke*Lo*(1-v(G.eng[0],G.zuend-.002,Zn));no.identity(),gp.set(0,1,0),Ke>.001&&Zn<G.zuend&&(kc.set(0,-f,0),bn||no.slerp(px.copy(El).invert(),Ke),no.multiply(mx.setFromEuler(gx.set(ba*.05*yn,Qs*.07*yn,0))),na.sub(kc).applyQuaternion(no).add(kc),Ml.sub(kc).applyQuaternion(no).add(kc),gp.applyQuaternion(no)),xx(f,bn)}Ze.position.copy(na),Ze.up.copy(gp),Ze.lookAt(Ml),Ei.position.copy(na),Ve.uFokus.value=na.distanceTo(Ml);let It=v(G.zuend-.004,G.zuend+.004,Zn)*(1-v(Me-.01,Me+.02,Zn));Ze.rotateZ(x(Zi*1.4,-.07,.07)*(1-.7*v(1,6,w))*(1-It)-I*.055*ct*(1-.6*It));let Nn=xl+x(Math.abs(Zi)*70,0,7)+te*6+Dn*3.5+Ot*2.5;Math.abs(Ze.fov-Nn)>.01&&(Ze.fov+=(Nn-Ze.fov)*(1-Math.exp(-l*6)),Ze.updateProjectionMatrix()),Rl&&(Wr.t=Yu,Wr.dt=l,Wr.zeit=Zt,Wr.front=f,Wr.tau=w,Wr.neig=I,Wr.zx=Qs,Wr.zy=ba,Wr.tempo=Zi,Wr.pp=Ir,Wr.p=Zn,Wr.hoch=Ze.aspect<.8,Wr.seit=Ze.aspect,Wr.ton=xn,Rl.bild(Wr)),Ze.updateMatrixWorld(),fx(l,Zn,f),dx(l,f);for(let Ke=0;Ke<bl.length;Ke++){let bn=bl[Ke];bn.wo&&bn.zeige(bn.wo())}if(Nc=null,kd.forEach((Ke,bn)=>{let yn=Et[bn],mi=Ce===bn;if(mi){yn.gruppe.updateMatrixWorld();let Mn=1e9,Sn=1e9,Mi=-1e9,Xi=-1e9;for(let qr=0;qr<4;qr++){mp.set((qr%2?.5:-.5)*yn.b,(qr<2?.5:-.5)*yn.h,0).applyMatrix4(yn.gruppe.matrixWorld).project(Ze);let Xr=(mp.x*.5+.5)*innerWidth,bi=(-mp.y*.5+.5)*innerHeight;Mn=Math.min(Mn,Xr),Sn=Math.min(Sn,bi),Mi=Math.max(Mi,Xr),Xi=Math.max(Xi,bi)}Ke.style.left=Mn+"px",Ke.style.top=Sn+"px",Ke.style.width=Mi-Mn+"px",Ke.style.height=Xi-Sn+"px",Nc=[Mn,Sn,Mi,Xi]}Ke.hidden===mi&&(Ke.hidden=!mi,!mi&&Ea&&Ea.classList.remove("lw-tauchen"))}),up&&(uh>=0&&(Nc&&Ce===uh&&up.stoss(Nc),uh=-1),up.bild(l,Nc,Ce>=0&&Et[Ce].fertig&&!ms)),Mc){let Ke=performance.now(),bn=Ke-Tm,yn=!Bd&&Zn<.02,mi=Ke<zd&&bn>250,Mn=Do>.5&&Zn<ke,Sn=(yn||mi||bn>(Mn?900:1800)&&Zn<Gu-.04)&&!ms&&Zn<Gu-.005;if(Mc.classList.toggle("lw-an",Sn),Mc.classList.toggle("lw-gross",yn||mi||Mn&&bn>2600),Nd){let Mi=yn?"Nach unten scrollen":Ce>=0?c?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Nd.textContent!==Mi&&(Nd.textContent=Mi)}}Zn<Gu-.01&&(js*=Math.exp(-l*.8)),xn.stille(js),xn.takt(l,Zn,Zi,f>=0,v(.86,Gu+.02,Zn)),Ts.visible&&(ya.forEach(Ke=>{Ke.userData.s=Ke.visible,Ke.visible=!1}),ie.setRenderTarget(Wa),ie.clear(),ie.render(st,Ze),ie.setRenderTarget(null),ya.forEach(Ke=>{Ke.visible=Ke.userData.s})),Io.render(l),fp&&(fp=!1,i.classList.add("lw-bereit"),dh(c?5e3:3500),setTimeout(function(){Za.length||(Za=Dd.map((bn,yn)=>zu(bn,yn*450)))},3200)),_x()}let pn={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function dh(l){pn.ruhBis=Math.max(pn.ruhBis,performance.now()+l),pn.t=0,pn.n=0}function _p(l){let M=pn.stufe,w=je[M],f=je[l],I=performance.now();if(l>M&&I-pn.hochZeit<2e4&&(pn.gesperrt[M]=!0),l<M&&(pn.hochZeit=I),pn.stufe=l,pn.gut=0,pn.schlecht=0,pn.wechsel++,i.setAttribute("data-lw-stufe",l),Ve.uMenge.value=f.menge,f.pr!==w.pr||f.schein!==w.schein){Tt=f.schein,ie.setPixelRatio(f.pr);let Y=Zn;Wd(),Zn=Y,Sc=Y}dh(1500)}function _x(){let l=performance.now(),M=pn.letzt?(l-pn.letzt)/1e3:0;if(pn.letzt=l,!M||l<pn.ruhBis){pn.t=0,pn.n=0;return}if(M>.2){pn.t=0,pn.n=0;return}if(pn.t+=M,pn.n++,pn.t<2)return;let w=pn.n/pn.t;pn.bps=w,pn.t=0,pn.n=0,pn.pruef&&(w<pn.pruef*1.1&&(pn.fest=!0),pn.pruef=0),w<(c?42:30)?(pn.gut=0,++pn.schlecht>=(c?2:3)&&pn.stufe<je.length-1&&!pn.fest&&(_p(pn.stufe+1),pn.pruef=w)):w>50?(pn.schlecht=0,++pn.gut>=(c?8:5)&&pn.stufe>0&&!pn.gesperrt[pn.stufe-1]&&(pn.fest=!1,_p(pn.stufe-1))):(pn.schlecht=0,pn.gut=0)}n.has("p")&&(As=x(parseFloat(n.get("p"))||0,0,Bn),Ka=As,bc=ot(As));let yp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),yx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(yp&&As===null){let l=Pr.find(M=>M.ort===yp[1])||Pr.find(M=>M.ort===yx[yp[1]]);l&&l.von>0&&(qu((l.von+l.bis)/2,!0),Ju(),Bd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Zn,pp:Ir,t3:Yu,ppMax:Bn,pS:Ct,ort:_m(Math.max(0,Ir)),tau:Fd(Math.max(0,Zn)),front:Ve.uFront.value,leicht:c,abstand:Ud,ton:xn.zustand(),pegel:xn.pegel(),voraus:xn.voraus?xn.voraus():null,tonAn:xn.laeuft(),leiser:xn.leiser(),neigung:Qs+Ec,sEin:bt,funke:[Wi.x,Wi.y,Wi.z],punktOk:$v}},wolke:function(){return de.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return rr.map(l=>[+de[l].vz.toFixed(2),+(de[l].g-de[l].reise).toFixed(3),+de[l].t.toFixed(2),Math.round(de[l].sx),Math.round(de[l].sy),de[l].zeigen?1:0,+de[l].lbl.toFixed(2),+(de[l].nah||0).toFixed(2),(de[l].spruch||"").replace(/<[^>]+>/g,""),+(de[l].bew||0).toFixed(2),de[l].schweif])},wolkeStand:function(){return{g:(_c(Math.max(0,Zn))-Vt)/(St-Vt),geburt:me(Math.max(0,Zn)),wunschLetzt:wl,wunschAb:Yd,zeit:Zt,roh:Fm(Math.max(0,Zn)),dehnF:Ns.f}},roh:function(l){return Fm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+Uo.toFixed(2)};return rr.forEach(M=>{let w=de[M];if(w.zeigen){l.zeigen++;return}if(w.t>0){l.fliegt++;return}if(w.sperre>Zt){l.sperre++;return}if(!(w.g-w.reise-Kd>.035)){l.baldLos++;return}if(!np(w,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return rr.forEach(M=>{let w=de[M],f=w.schild;if(!f||!f.da)return;let I=+f.el.style.opacity;if(!(I>.05))return;let Y=f.el.getBoundingClientRect();l.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+I.toFixed(2),x0:Math.round(Y.left),y0:Math.round(Y.top),x1:Math.round(Y.right),y1:Math.round(Y.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(gs),funke:[Math.round(Gr),Math.round(wa)],tempo:+Uo.toFixed(3),g:+Kd.toFixed(3),winkel:+Hm.toFixed(3),punkte:de.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Fo.toFixed(3),kEng:+dr.toFixed(3),koll:+zs.toFixed(3),rRing:+nh.toFixed(3),ring:En.visible,front:+Ve.uFront.value.toFixed(3),sZuend:N,zuendZeit:ta,strahl:Jt.visible,eingemuendet:+cg.toFixed(2),funke:[wr.visible,+wr.material.uniforms.uStark.value.toFixed(3),+wr.scale.x.toFixed(4)],zufluesse:Ui.map(l=>[+ut(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:Jt.material.uniforms.uKom.value.map(l=>l.toArray().map(M=>+M.toFixed(2))),hand:Zn>=ke,umweltGedreht:Hn.b.visible?+Hn.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=je[pn.stufe];return{stufe:pn.stufe,von:je.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(pn.bps),wechsel:pn.wechsel,gesperrt:Object.keys(pn.gesperrt).join(",")}},stufe:function(l){return _p(x(l|0,0,je.length-1)),je[pn.stufe]},szene:st,oeffne:Am,zu:Zu,klang:xn,schild:Tc,schilder:bl,kamera:Ze,zeiger:function(l,M){$a=l,Ja=M,Qa=!0,Hd=!0,Rm+=.05},setze:function(l,M){if(l===null){As=null,Ju();return}As=x(+l||0,0,Bn),Ka=As,bc=ot(As),M&&(Ir=As,Zn=bc,Sc=As)}},(function(){let M=[],w=[],f=null;try{st.traverse(function(I){I.visible||(M.push(I),I.visible=!0),I.frustumCulled&&(w.push(I),I.frustumCulled=!1)}),f=new tr(32,32,{type:kr}),ie.setRenderTarget(f),ie.render(st,Ze)}catch(I){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",I)}finally{try{ie.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(I){I.visible=!1}),w.forEach(function(I){I.frustumCulled=!0})}})(),requestAnimationFrame(xp)})();
