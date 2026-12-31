/* Lichtwerk by Leon Oßendorf, Vorführung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
(()=>{var v1=0,x0=1,x1=2;var y0=1,_0=2,Gs=3,os=0,Li=1,gi=2,Qr=0,Ro=1,Ts=2,M0=3,b0=4,ro=5,Hs=100,y1=101,_1=102,M1=103,b1=104,S1=200,Ma=201,w1=202,E1=203,Fh=204,Es=205,T1=206,A1=207,R1=208,C1=209,P1=210,L1=211,I1=212,F1=213,D1=214,uf=0,hf=1,ff=2,Co=3,df=4,pf=5,mf=6,gf=7,S0=0,z1=1,U1=2,As=0,vf=1,xf=2,yf=3,_f=4,k1=5,Mf=6,kl=7;var w0=300,ko=301,No=302,bf=303,Sf=304,ru=306,ga=1e3,Ya=1001,Dh=1002,gr=1003,N1=1004;var su=1005;var fi=1006,wf=1007;var Hr=1008;var Ws=1009,E0=1010,T0=1011,Nl=1012,Ef=1013,so=1014,cs=1015,Ii=1016,Tf=1017,Af=1018,Bo=1020,A0=35902,R0=1021,C0=1022,Fi=1023,P0=1024,L0=1025,Ao=1026,Po=1027,I0=1028,Rf=1029,F0=1030,Cf=1031;var Pf=1033,au=33776,ou=33777,lu=33778,cu=33779,Lf=35840,If=35841,Ff=35842,Df=35843,zf=36196,Uf=37492,kf=37496,Nf=37808,Bf=37809,Of=37810,Hf=37811,Vf=37812,Gf=37813,Wf=37814,qf=37815,Xf=37816,Zf=37817,Kf=37818,Yf=37819,$f=37820,Jf=37821,uu=36492,Qf=36494,jf=36495,D0=36283,ed=36284,td=36285,nd=36286;var Dc=2300,zh=2301,Ih=2302,a0=2400,o0=2401,l0=2402;var B1=3200,O1=3201;var H1=0,V1=1,Rs="",Mi="srgb",Lo="srgb-linear",zc="linear",jn="srgb";var To=7680;var c0=519,G1=512,W1=513,q1=514,z0=515,X1=516,Z1=517,K1=518,Y1=519,u0=35044,us=35048;var U0="300 es",Os=2e3,Uc=2001,va=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},dr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dp=Math.PI/180,Uh=180/Math.PI;function Bl(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dr[i&255]+dr[i>>8&255]+dr[i>>16&255]+dr[i>>24&255]+"-"+dr[e&255]+dr[e>>8&255]+"-"+dr[e>>16&15|64]+dr[e>>24&255]+"-"+dr[t&63|128]+dr[t>>8&255]+"-"+dr[t>>16&255]+dr[t>>24&255]+dr[n&255]+dr[n>>8&255]+dr[n>>16&255]+dr[n>>24&255]).toLowerCase()}function On(i,e,t){return Math.max(e,Math.min(t,i))}function z2(i,e){return(i%e+e)%e}function zp(i,e,t){return(1-t)*i+t*e}function Tc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Br(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class i{constructor(e,t,n,r,s,a,o,c,d){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d)}set(e,t,n,r,s,a,o,c,d){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],u=n[4],v=n[7],x=n[2],M=n[5],S=n[8],A=r[0],y=r[3],f=r[6],k=r[1],z=r[4],D=r[7],j=r[2],W=r[5],q=r[8];return s[0]=a*A+o*k+c*j,s[3]=a*y+o*z+c*W,s[6]=a*f+o*D+c*q,s[1]=d*A+u*k+v*j,s[4]=d*y+u*z+v*W,s[7]=d*f+u*D+v*q,s[2]=x*A+M*k+S*j,s[5]=x*y+M*z+S*W,s[8]=x*f+M*D+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*o*d-n*s*u+n*o*c+r*s*d-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=u*a-o*d,x=o*c-u*s,M=d*s-a*c,S=t*v+n*x+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(r*d-u*n)*A,e[2]=(o*n-r*a)*A,e[3]=x*A,e[4]=(u*t-r*c)*A,e[5]=(r*s-o*t)*A,e[6]=M*A,e[7]=(n*c-d*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-r*d,r*c,-r*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Up.makeScale(e,t)),this}rotate(e){return this.premultiply(Up.makeRotation(-e)),this}translate(e,t){return this.premultiply(Up.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Up=new Pn;function k0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $1(){let i=Cl("canvas");return i.style.display="block",i}var Hg={};function Oo(i){i in Hg||(Hg[i]=!0,console.warn(i))}function J1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Q1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function j1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Vg=new Pn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gg=new Pn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U2(){let i={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jn&&(r.r=ma(r.r),r.g=ma(r.g),r.b=ma(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jn&&(r.r=Al(r.r),r.g=Al(r.g),r.b=Al(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rs?zc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lo]:{primaries:e,whitePoint:n,transfer:zc,toXYZ:Vg,fromXYZ:Gg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:n,transfer:jn,toXYZ:Vg,fromXYZ:Gg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),i}var Gn=U2();function ma(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Al(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pl,kh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pl===void 0&&(pl=Cl("canvas")),pl.width=e.width,pl.height=e.height;let n=pl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ma(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ma(t[n]/255)*255):t[n]=ma(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k2=0,kc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k2++}),this.uuid=Bl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(kp(r[a].image)):s.push(kp(r[a]))}else s=kp(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function kp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N2=0,er=class i extends va{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ya,r=Ya,s=fi,a=Hr,o=Fi,c=Ws,d=i.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=Bl(),this.name="",this.source=new kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==w0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x=e.x-Math.floor(e.x);break;case Ya:e.x=e.x<0?0:1;break;case Dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y=e.y-Math.floor(e.y);break;case Ya:e.y=e.y<0?0:1;break;case Dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null;er.DEFAULT_MAPPING=w0;er.DEFAULT_ANISOTROPY=1;var Wn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,d=c[0],u=c[4],v=c[8],x=c[1],M=c[5],S=c[9],A=c[2],y=c[6],f=c[10];if(Math.abs(u-x)<.01&&Math.abs(v-A)<.01&&Math.abs(S-y)<.01){if(Math.abs(u+x)<.1&&Math.abs(v+A)<.1&&Math.abs(S+y)<.1&&Math.abs(d+M+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let z=(d+1)/2,D=(M+1)/2,j=(f+1)/2,W=(u+x)/4,q=(v+A)/4,K=(S+y)/4;return z>D&&z>j?z<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(z),r=W/n,s=q/n):D>j?D<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(D),n=W/r,s=K/r):j<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(j),n=q/s,r=K/s),this.set(n,r,s,t),this}let k=Math.sqrt((y-S)*(y-S)+(v-A)*(v-A)+(x-u)*(x-u));return Math.abs(k)<.001&&(k=1),this.x=(y-S)/k,this.y=(v-A)/k,this.z=(x-u)/k,this.w=Math.acos((d+M+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this.z=On(this.z,e.z,t.z),this.w=On(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this.z=On(this.z,e,t),this.w=On(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nh=class extends va{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wn(0,0,e,t),this.scissorTest=!1,this.viewport=new Wn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new er(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new kc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nc=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gr,this.minFilter=gr,this.wrapR=Ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gr,this.minFilter=gr,this.wrapR=Ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],d=n[r+1],u=n[r+2],v=n[r+3],x=s[a+0],M=s[a+1],S=s[a+2],A=s[a+3];if(o===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v;return}if(o===1){e[t+0]=x,e[t+1]=M,e[t+2]=S,e[t+3]=A;return}if(v!==A||c!==x||d!==M||u!==S){let y=1-o,f=c*x+d*M+u*S+v*A,k=f>=0?1:-1,z=1-f*f;if(z>Number.EPSILON){let j=Math.sqrt(z),W=Math.atan2(j,f*k);y=Math.sin(y*W)/j,o=Math.sin(o*W)/j}let D=o*k;if(c=c*y+x*D,d=d*y+M*D,u=u*y+S*D,v=v*y+A*D,y===1-o){let j=1/Math.sqrt(c*c+d*d+u*u+v*v);c*=j,d*=j,u*=j,v*=j}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],d=n[r+2],u=n[r+3],v=s[a],x=s[a+1],M=s[a+2],S=s[a+3];return e[t]=o*S+u*v+c*M-d*x,e[t+1]=c*S+u*x+d*v-o*M,e[t+2]=d*S+u*M+o*x-c*v,e[t+3]=u*S-o*v-c*x-d*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),u=o(r/2),v=o(s/2),x=c(n/2),M=c(r/2),S=c(s/2);switch(a){case"XYZ":this._x=x*u*v+d*M*S,this._y=d*M*v-x*u*S,this._z=d*u*S+x*M*v,this._w=d*u*v-x*M*S;break;case"YXZ":this._x=x*u*v+d*M*S,this._y=d*M*v-x*u*S,this._z=d*u*S-x*M*v,this._w=d*u*v+x*M*S;break;case"ZXY":this._x=x*u*v-d*M*S,this._y=d*M*v+x*u*S,this._z=d*u*S+x*M*v,this._w=d*u*v-x*M*S;break;case"ZYX":this._x=x*u*v-d*M*S,this._y=d*M*v+x*u*S,this._z=d*u*S-x*M*v,this._w=d*u*v+x*M*S;break;case"YZX":this._x=x*u*v+d*M*S,this._y=d*M*v+x*u*S,this._z=d*u*S-x*M*v,this._w=d*u*v-x*M*S;break;case"XZY":this._x=x*u*v-d*M*S,this._y=d*M*v-x*u*S,this._z=d*u*S+x*M*v,this._w=d*u*v+x*M*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],d=t[2],u=t[6],v=t[10],x=n+o+v;if(x>0){let M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(u-c)*M,this._y=(s-d)*M,this._z=(a-r)*M}else if(n>o&&n>v){let M=2*Math.sqrt(1+n-o-v);this._w=(u-c)/M,this._x=.25*M,this._y=(r+a)/M,this._z=(s+d)/M}else if(o>v){let M=2*Math.sqrt(1+o-n-v);this._w=(s-d)/M,this._x=(r+a)/M,this._y=.25*M,this._z=(c+u)/M}else{let M=2*Math.sqrt(1+v-n-o);this._w=(a-r)/M,this._x=(s+d)/M,this._y=(c+u)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*o+r*d-s*c,this._y=r*u+a*c+s*o-n*d,this._z=s*u+a*d+n*c-r*o,this._w=a*u-n*o-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let M=1-t;return this._w=M*a+t*this._w,this._x=M*n+t*this._x,this._y=M*r+t*this._y,this._z=M*s+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,o),v=Math.sin((1-t)*u)/d,x=Math.sin(t*u)/d;return this._w=a*v+this._w*x,this._x=n*v+this._x*x,this._y=r*v+this._y*x,this._z=s*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*r-o*n),u=2*(o*t-s*r),v=2*(s*n-a*t);return this.x=t+c*d+a*v-o*u,this.y=n+c*u+o*d-s*v,this.z=r+c*v+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=On(this.x,e.x,t.x),this.y=On(this.y,e.y,t.y),this.z=On(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=On(this.x,e,t),this.y=On(this.y,e,t),this.z=On(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(On(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Np.copy(this).projectOnVector(e),this.sub(Np)}reflect(e){return this.sub(Np.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Np=new ae,Wg=new pi,$a=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bs):bs.fromBufferAttribute(s,a),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oh.copy(n.boundingBox)),oh.applyMatrix4(e.matrixWorld),this.union(oh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ac),lh.subVectors(this.max,Ac),ml.subVectors(e.a,Ac),gl.subVectors(e.b,Ac),vl.subVectors(e.c,Ac),Va.subVectors(gl,ml),Ga.subVectors(vl,gl),bo.subVectors(ml,vl);let t=[0,-Va.z,Va.y,0,-Ga.z,Ga.y,0,-bo.z,bo.y,Va.z,0,-Va.x,Ga.z,0,-Ga.x,bo.z,0,-bo.x,-Va.y,Va.x,0,-Ga.y,Ga.x,0,-bo.y,bo.x,0];return!Bp(t,ml,gl,vl,lh)||(t=[1,0,0,0,1,0,0,0,1],!Bp(t,ml,gl,vl,lh))?!1:(ch.crossVectors(Va,Ga),t=[ch.x,ch.y,ch.z],Bp(t,ml,gl,vl,lh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ua=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],bs=new ae,oh=new $a,ml=new ae,gl=new ae,vl=new ae,Va=new ae,Ga=new ae,bo=new ae,Ac=new ae,lh=new ae,ch=new ae,So=new ae;function Bp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){So.fromArray(i,s);let o=r.x*Math.abs(So.x)+r.y*Math.abs(So.y)+r.z*Math.abs(So.z),c=e.dot(So),d=t.dot(So),u=n.dot(So);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>o)return!1}return!0}var B2=new $a,Rc=new ae,Op=new ae,Ja=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):B2.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rc.subVectors(e,this.center);let t=Rc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Rc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rc.copy(e.center).add(Op)),this.expandByPoint(Rc.copy(e.center).sub(Op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ha=new ae,Hp=new ae,uh=new ae,Wa=new ae,Vp=new ae,hh=new ae,Gp=new ae,Io=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ha)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ha.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ha.copy(this.origin).addScaledVector(this.direction,t),ha.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hp.copy(e).add(t).multiplyScalar(.5),uh.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(Hp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(uh),o=Wa.dot(this.direction),c=-Wa.dot(uh),d=Wa.lengthSq(),u=Math.abs(1-a*a),v,x,M,S;if(u>0)if(v=a*c-o,x=a*o-c,S=s*u,v>=0)if(x>=-S)if(x<=S){let A=1/u;v*=A,x*=A,M=v*(v+a*x+2*o)+x*(a*v+x+2*c)+d}else x=s,v=Math.max(0,-(a*x+o)),M=-v*v+x*(x+2*c)+d;else x=-s,v=Math.max(0,-(a*x+o)),M=-v*v+x*(x+2*c)+d;else x<=-S?(v=Math.max(0,-(-a*s+o)),x=v>0?-s:Math.min(Math.max(-s,-c),s),M=-v*v+x*(x+2*c)+d):x<=S?(v=0,x=Math.min(Math.max(-s,-c),s),M=x*(x+2*c)+d):(v=Math.max(0,-(a*s+o)),x=v>0?s:Math.min(Math.max(-s,-c),s),M=-v*v+x*(x+2*c)+d);else x=a>0?-s:s,v=Math.max(0,-(a*x+o)),M=-v*v+x*(x+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(Hp).addScaledVector(uh,x),M}intersectSphere(e,t){ha.subVectors(e.center,this.origin);let n=ha.dot(this.direction),r=ha.dot(ha)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,d=1/this.direction.x,u=1/this.direction.y,v=1/this.direction.z,x=this.origin;return d>=0?(n=(e.min.x-x.x)*d,r=(e.max.x-x.x)*d):(n=(e.max.x-x.x)*d,r=(e.min.x-x.x)*d),u>=0?(s=(e.min.y-x.y)*u,a=(e.max.y-x.y)*u):(s=(e.max.y-x.y)*u,a=(e.min.y-x.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),v>=0?(o=(e.min.z-x.z)*v,c=(e.max.z-x.z)*v):(o=(e.max.z-x.z)*v,c=(e.min.z-x.z)*v),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ha)!==null}intersectTriangle(e,t,n,r,s){Vp.subVectors(t,e),hh.subVectors(n,e),Gp.crossVectors(Vp,hh);let a=this.direction.dot(Gp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wa.subVectors(this.origin,e);let c=o*this.direction.dot(hh.crossVectors(Wa,hh));if(c<0)return null;let d=o*this.direction.dot(Vp.cross(Wa));if(d<0||c+d>a)return null;let u=-o*Wa.dot(Gp);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class i{constructor(e,t,n,r,s,a,o,c,d,u,v,x,M,S,A,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,d,u,v,x,M,S,A,y)}set(e,t,n,r,s,a,o,c,d,u,v,x,M,S,A,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=d,f[6]=u,f[10]=v,f[14]=x,f[3]=M,f[7]=S,f[11]=A,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/xl.setFromMatrixColumn(e,0).length(),s=1/xl.setFromMatrixColumn(e,1).length(),a=1/xl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),v=Math.sin(s);if(e.order==="XYZ"){let x=a*u,M=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=-c*v,t[8]=d,t[1]=M+S*d,t[5]=x-A*d,t[9]=-o*c,t[2]=A-x*d,t[6]=S+M*d,t[10]=a*c}else if(e.order==="YXZ"){let x=c*u,M=c*v,S=d*u,A=d*v;t[0]=x+A*o,t[4]=S*o-M,t[8]=a*d,t[1]=a*v,t[5]=a*u,t[9]=-o,t[2]=M*o-S,t[6]=A+x*o,t[10]=a*c}else if(e.order==="ZXY"){let x=c*u,M=c*v,S=d*u,A=d*v;t[0]=x-A*o,t[4]=-a*v,t[8]=S+M*o,t[1]=M+S*o,t[5]=a*u,t[9]=A-x*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let x=a*u,M=a*v,S=o*u,A=o*v;t[0]=c*u,t[4]=S*d-M,t[8]=x*d+A,t[1]=c*v,t[5]=A*d+x,t[9]=M*d-S,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let x=a*c,M=a*d,S=o*c,A=o*d;t[0]=c*u,t[4]=A-x*v,t[8]=S*v+M,t[1]=v,t[5]=a*u,t[9]=-o*u,t[2]=-d*u,t[6]=M*v+S,t[10]=x-A*v}else if(e.order==="XZY"){let x=a*c,M=a*d,S=o*c,A=o*d;t[0]=c*u,t[4]=-v,t[8]=d*u,t[1]=x*v+A,t[5]=a*u,t[9]=M*v-S,t[2]=S*v-M,t[6]=o*u,t[10]=A*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O2,e,H2)}lookAt(e,t,n){let r=this.elements;return Kr.subVectors(e,t),Kr.lengthSq()===0&&(Kr.z=1),Kr.normalize(),qa.crossVectors(n,Kr),qa.lengthSq()===0&&(Math.abs(n.z)===1?Kr.x+=1e-4:Kr.z+=1e-4,Kr.normalize(),qa.crossVectors(n,Kr)),qa.normalize(),fh.crossVectors(Kr,qa),r[0]=qa.x,r[4]=fh.x,r[8]=Kr.x,r[1]=qa.y,r[5]=fh.y,r[9]=Kr.y,r[2]=qa.z,r[6]=fh.z,r[10]=Kr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],u=n[1],v=n[5],x=n[9],M=n[13],S=n[2],A=n[6],y=n[10],f=n[14],k=n[3],z=n[7],D=n[11],j=n[15],W=r[0],q=r[4],K=r[8],I=r[12],R=r[1],V=r[5],_e=r[9],ue=r[13],ce=r[2],Z=r[6],me=r[10],Ve=r[14],xe=r[3],nt=r[7],pt=r[11],qe=r[15];return s[0]=a*W+o*R+c*ce+d*xe,s[4]=a*q+o*V+c*Z+d*nt,s[8]=a*K+o*_e+c*me+d*pt,s[12]=a*I+o*ue+c*Ve+d*qe,s[1]=u*W+v*R+x*ce+M*xe,s[5]=u*q+v*V+x*Z+M*nt,s[9]=u*K+v*_e+x*me+M*pt,s[13]=u*I+v*ue+x*Ve+M*qe,s[2]=S*W+A*R+y*ce+f*xe,s[6]=S*q+A*V+y*Z+f*nt,s[10]=S*K+A*_e+y*me+f*pt,s[14]=S*I+A*ue+y*Ve+f*qe,s[3]=k*W+z*R+D*ce+j*xe,s[7]=k*q+z*V+D*Z+j*nt,s[11]=k*K+z*_e+D*me+j*pt,s[15]=k*I+z*ue+D*Ve+j*qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],d=e[13],u=e[2],v=e[6],x=e[10],M=e[14],S=e[3],A=e[7],y=e[11],f=e[15];return S*(+s*c*v-r*d*v-s*o*x+n*d*x+r*o*M-n*c*M)+A*(+t*c*M-t*d*x+s*a*x-r*a*M+r*d*u-s*c*u)+y*(+t*d*v-t*o*M-s*a*v+n*a*M+s*o*u-n*d*u)+f*(-r*o*u-t*c*v+t*o*x+r*a*v-n*a*x+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],d=e[7],u=e[8],v=e[9],x=e[10],M=e[11],S=e[12],A=e[13],y=e[14],f=e[15],k=v*y*d-A*x*d+A*c*M-o*y*M-v*c*f+o*x*f,z=S*x*d-u*y*d-S*c*M+a*y*M+u*c*f-a*x*f,D=u*A*d-S*v*d+S*o*M-a*A*M-u*o*f+a*v*f,j=S*v*c-u*A*c-S*o*x+a*A*x+u*o*y-a*v*y,W=t*k+n*z+r*D+s*j;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return e[0]=k*q,e[1]=(A*x*s-v*y*s-A*r*M+n*y*M+v*r*f-n*x*f)*q,e[2]=(o*y*s-A*c*s+A*r*d-n*y*d-o*r*f+n*c*f)*q,e[3]=(v*c*s-o*x*s-v*r*d+n*x*d+o*r*M-n*c*M)*q,e[4]=z*q,e[5]=(u*y*s-S*x*s+S*r*M-t*y*M-u*r*f+t*x*f)*q,e[6]=(S*c*s-a*y*s-S*r*d+t*y*d+a*r*f-t*c*f)*q,e[7]=(a*x*s-u*c*s+u*r*d-t*x*d-a*r*M+t*c*M)*q,e[8]=D*q,e[9]=(S*v*s-u*A*s-S*n*M+t*A*M+u*n*f-t*v*f)*q,e[10]=(a*A*s-S*o*s+S*n*d-t*A*d-a*n*f+t*o*f)*q,e[11]=(u*o*s-a*v*s-u*n*d+t*v*d+a*n*M-t*o*M)*q,e[12]=j*q,e[13]=(u*A*r-S*v*r+S*n*x-t*A*x-u*n*y+t*v*y)*q,e[14]=(S*o*r-a*A*r-S*n*c+t*A*c+a*n*y-t*o*y)*q,e[15]=(a*v*r-u*o*r+u*n*c-t*v*c-a*n*x+t*o*x)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,d=s*a,u=s*o;return this.set(d*a+n,d*o-r*c,d*c+r*o,0,d*o+r*c,u*o+n,u*c-r*a,0,d*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,d=s+s,u=a+a,v=o+o,x=s*d,M=s*u,S=s*v,A=a*u,y=a*v,f=o*v,k=c*d,z=c*u,D=c*v,j=n.x,W=n.y,q=n.z;return r[0]=(1-(A+f))*j,r[1]=(M+D)*j,r[2]=(S-z)*j,r[3]=0,r[4]=(M-D)*W,r[5]=(1-(x+f))*W,r[6]=(y+k)*W,r[7]=0,r[8]=(S+z)*q,r[9]=(y-k)*q,r[10]=(1-(x+A))*q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=xl.set(r[0],r[1],r[2]).length(),a=xl.set(r[4],r[5],r[6]).length(),o=xl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ss.copy(this);let d=1/s,u=1/a,v=1/o;return Ss.elements[0]*=d,Ss.elements[1]*=d,Ss.elements[2]*=d,Ss.elements[4]*=u,Ss.elements[5]*=u,Ss.elements[6]*=u,Ss.elements[8]*=v,Ss.elements[9]*=v,Ss.elements[10]*=v,t.setFromRotationMatrix(Ss),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Os){let c=this.elements,d=2*s/(t-e),u=2*s/(n-r),v=(t+e)/(t-e),x=(n+r)/(n-r),M,S;if(o===Os)M=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Uc)M=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Os){let c=this.elements,d=1/(t-e),u=1/(n-r),v=1/(a-s),x=(t+e)*d,M=(n+r)*u,S,A;if(o===Os)S=(a+s)*v,A=-2*v;else if(o===Uc)S=s*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-M,c[2]=0,c[6]=0,c[10]=A,c[14]=-S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xl=new ae,Ss=new ai,O2=new ae(0,0,0),H2=new ae(1,1,1),qa=new ae,fh=new ae,Kr=new ae,qg=new ai,Xg=new pi,$r=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],d=r[5],u=r[9],v=r[2],x=r[6],M=r[10];switch(t){case"XYZ":this._y=Math.asin(On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,M),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,M),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-v,s),this._z=0);break;case"ZXY":this._x=Math.asin(On(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-On(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(On(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-v,s)):(this._x=0,this._y=Math.atan2(o,M));break;case"XZY":this._z=Math.asin(-On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xg.setFromEuler(this),this.setFromQuaternion(Xg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$r.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V2=0,Zg=new ae,yl=new pi,fa=new ai,dh=new ae,Cc=new ae,G2=new ae,W2=new pi,Kg=new ae(1,0,0),Yg=new ae(0,1,0),$g=new ae(0,0,1),Jg={type:"added"},q2={type:"removed"},_l={type:"childadded",child:null},Wp={type:"childremoved",child:null},Or=class i extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=Bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new $r,n=new pi,r=new ae(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ai},normalMatrix:{value:new Pn}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yl.setFromAxisAngle(e,t),this.quaternion.multiply(yl),this}rotateOnWorldAxis(e,t){return yl.setFromAxisAngle(e,t),this.quaternion.premultiply(yl),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis(Yg,e)}rotateZ(e){return this.rotateOnAxis($g,e)}translateOnAxis(e,t){return Zg.copy(e).applyQuaternion(this.quaternion),this.position.add(Zg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis(Yg,e)}translateZ(e){return this.translateOnAxis($g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dh.copy(e):dh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(Cc,dh,this.up):fa.lookAt(dh,Cc,this.up),this.quaternion.setFromRotationMatrix(fa),r&&(fa.extractRotation(r.matrixWorld),yl.setFromRotationMatrix(fa),this.quaternion.premultiply(yl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jg),_l.child=e,this.dispatchEvent(_l),_l.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q2),Wp.child=e,this.dispatchEvent(Wp),Wp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jg),_l.child=e,this.dispatchEvent(_l),_l.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cc,e,G2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cc,W2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let v=c[d];s(e.shapes,v)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),v=a(e.shapes),x=a(e.skeletons),M=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),v.length>0&&(n.shapes=v),x.length>0&&(n.skeletons=x),M.length>0&&(n.animations=M),S.length>0&&(n.nodes=S)}return n.object=r,n;function a(o){let c=[];for(let d in o){let u=o[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Or.DEFAULT_UP=new ae(0,1,0);Or.DEFAULT_MATRIX_AUTO_UPDATE=!0;Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ws=new ae,da=new ae,qp=new ae,pa=new ae,Ml=new ae,bl=new ae,Qg=new ae,Xp=new ae,Zp=new ae,Kp=new ae,Yp=new Wn,$p=new Wn,Jp=new Wn,Ka=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ws.subVectors(e,t),r.cross(ws);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ws.subVectors(r,t),da.subVectors(n,t),qp.subVectors(e,t);let a=ws.dot(ws),o=ws.dot(da),c=ws.dot(qp),d=da.dot(da),u=da.dot(qp),v=a*d-o*o;if(v===0)return s.set(0,0,0),null;let x=1/v,M=(d*c-o*u)*x,S=(a*u-o*c)*x;return s.set(1-M-S,S,M)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,pa)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pa.x),c.addScaledVector(a,pa.y),c.addScaledVector(o,pa.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Yp.setScalar(0),$p.setScalar(0),Jp.setScalar(0),Yp.fromBufferAttribute(e,t),$p.fromBufferAttribute(e,n),Jp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yp,s.x),a.addScaledVector($p,s.y),a.addScaledVector(Jp,s.z),a}static isFrontFacing(e,t,n,r){return ws.subVectors(n,t),da.subVectors(e,t),ws.cross(da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ws.subVectors(this.c,this.b),da.subVectors(this.a,this.b),ws.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ml.subVectors(r,n),bl.subVectors(s,n),Xp.subVectors(e,n);let c=Ml.dot(Xp),d=bl.dot(Xp);if(c<=0&&d<=0)return t.copy(n);Zp.subVectors(e,r);let u=Ml.dot(Zp),v=bl.dot(Zp);if(u>=0&&v<=u)return t.copy(r);let x=c*v-u*d;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ml,a);Kp.subVectors(e,s);let M=Ml.dot(Kp),S=bl.dot(Kp);if(S>=0&&M<=S)return t.copy(s);let A=M*d-c*S;if(A<=0&&d>=0&&S<=0)return o=d/(d-S),t.copy(n).addScaledVector(bl,o);let y=u*S-M*v;if(y<=0&&v-u>=0&&M-S>=0)return Qg.subVectors(s,r),o=(v-u)/(v-u+(M-S)),t.copy(r).addScaledVector(Qg,o);let f=1/(y+A+x);return a=A*f,o=x*f,t.copy(n).addScaledVector(Ml,a).addScaledVector(bl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ev={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},ph={h:0,s:0,l:0};function Qp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var wn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Gn.workingColorSpace){if(e=z2(e,1),t=On(t,0,1),n=On(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qp(a,s,e+1/3),this.g=Qp(a,s,e),this.b=Qp(a,s,e-1/3)}return Gn.toWorkingColorSpace(this,r),this}setStyle(e,t=Mi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){let n=ev[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}copyLinearToSRGB(e){return this.r=Al(e.r),this.g=Al(e.g),this.b=Al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Gn.fromWorkingColorSpace(pr.copy(this),e),Math.round(On(pr.r*255,0,255))*65536+Math.round(On(pr.g*255,0,255))*256+Math.round(On(pr.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gn.workingColorSpace){Gn.fromWorkingColorSpace(pr.copy(this),t);let n=pr.r,r=pr.g,s=pr.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,d,u=(o+a)/2;if(o===a)c=0,d=0;else{let v=a-o;switch(d=u<=.5?v/(a+o):v/(2-a-o),a){case n:c=(r-s)/v+(r<s?6:0);break;case r:c=(s-n)/v+2;break;case s:c=(n-r)/v+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Gn.workingColorSpace){return Gn.fromWorkingColorSpace(pr.copy(this),t),e.r=pr.r,e.g=pr.g,e.b=pr.b,e}getStyle(e=Mi){Gn.fromWorkingColorSpace(pr.copy(this),e);let t=pr.r,n=pr.g,r=pr.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xa),this.setHSL(Xa.h+e,Xa.s+t,Xa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xa),e.getHSL(ph);let n=zp(Xa.h,ph.h,t),r=zp(Xa.s,ph.s,t),s=zp(Xa.l,ph.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pr=new wn;wn.NAMES=ev;var X2=0,xa=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=Bl(),this.name="",this.type="Material",this.blending=Ro,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Es,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wn(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fh&&(n.blendSrc=this.blendSrc),this.blendDst!==Es&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==c0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(n.stencilFail=this.stencilFail),this.stencilZFail!==To&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qa=class extends xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=S0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pi=new ae,mh=new tt,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=u0,this.updateRanges=[],this.gpuType=cs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mh.fromBufferAttribute(this,t),mh.applyMatrix3(e),this.setXY(t,mh.x,mh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix3(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pi.fromBufferAttribute(this,t),Pi.applyMatrix4(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pi.fromBufferAttribute(this,t),Pi.applyNormalMatrix(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pi.fromBufferAttribute(this,t),Pi.transformDirection(e),this.setXYZ(t,Pi.x,Pi.y,Pi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Br(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tc(t,this.array)),t}setX(e,t){return this.normalized&&(t=Br(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tc(t,this.array)),t}setY(e,t){return this.normalized&&(t=Br(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Br(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tc(t,this.array)),t}setW(e,t){return this.normalized&&(t=Br(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Br(t,this.array),n=Br(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Br(t,this.array),n=Br(n,this.array),r=Br(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Br(t,this.array),n=Br(n,this.array),r=Br(r,this.array),s=Br(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==u0&&(e.usage=this.usage),e}};var Bc=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oc=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ui=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z2=0,ss=new ai,jp=new Or,Sl=new ae,Yr=new $a,Pc=new $a,ji=new ae,ti=class i extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=Bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k0(e)?Oc:Bc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Pn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ss.makeRotationFromQuaternion(e),this.applyMatrix4(ss),this}rotateX(e){return ss.makeRotationX(e),this.applyMatrix4(ss),this}rotateY(e){return ss.makeRotationY(e),this.applyMatrix4(ss),this}rotateZ(e){return ss.makeRotationZ(e),this.applyMatrix4(ss),this}translate(e,t,n){return ss.makeTranslation(e,t,n),this.applyMatrix4(ss),this}scale(e,t,n){return ss.makeScale(e,t,n),this.applyMatrix4(ss),this}lookAt(e){return jp.lookAt(e),jp.updateMatrix(),this.applyMatrix4(jp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sl).negate(),this.translate(Sl.x,Sl.y,Sl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ui(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Yr.setFromBufferAttribute(s),this.morphTargetsRelative?(ji.addVectors(this.boundingBox.min,Yr.min),this.boundingBox.expandByPoint(ji),ji.addVectors(this.boundingBox.max,Yr.max),this.boundingBox.expandByPoint(ji)):(this.boundingBox.expandByPoint(Yr.min),this.boundingBox.expandByPoint(Yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ja);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(Yr.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Pc.setFromBufferAttribute(o),this.morphTargetsRelative?(ji.addVectors(Yr.min,Pc.min),Yr.expandByPoint(ji),ji.addVectors(Yr.max,Pc.max),Yr.expandByPoint(ji)):(Yr.expandByPoint(Pc.min),Yr.expandByPoint(Pc.max))}Yr.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ji.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ji));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let d=0,u=o.count;d<u;d++)ji.fromBufferAttribute(o,d),c&&(Sl.fromBufferAttribute(e,d),ji.add(Sl)),r=Math.max(r,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let K=0;K<n.count;K++)o[K]=new ae,c[K]=new ae;let d=new ae,u=new ae,v=new ae,x=new tt,M=new tt,S=new tt,A=new ae,y=new ae;function f(K,I,R){d.fromBufferAttribute(n,K),u.fromBufferAttribute(n,I),v.fromBufferAttribute(n,R),x.fromBufferAttribute(s,K),M.fromBufferAttribute(s,I),S.fromBufferAttribute(s,R),u.sub(d),v.sub(d),M.sub(x),S.sub(x);let V=1/(M.x*S.y-S.x*M.y);isFinite(V)&&(A.copy(u).multiplyScalar(S.y).addScaledVector(v,-M.y).multiplyScalar(V),y.copy(v).multiplyScalar(M.x).addScaledVector(u,-S.x).multiplyScalar(V),o[K].add(A),o[I].add(A),o[R].add(A),c[K].add(y),c[I].add(y),c[R].add(y))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let K=0,I=k.length;K<I;++K){let R=k[K],V=R.start,_e=R.count;for(let ue=V,ce=V+_e;ue<ce;ue+=3)f(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}let z=new ae,D=new ae,j=new ae,W=new ae;function q(K){j.fromBufferAttribute(r,K),W.copy(j);let I=o[K];z.copy(I),z.sub(j.multiplyScalar(j.dot(I))).normalize(),D.crossVectors(W,I);let V=D.dot(c[K])<0?-1:1;a.setXYZW(K,z.x,z.y,z.z,V)}for(let K=0,I=k.length;K<I;++K){let R=k[K],V=R.start,_e=R.count;for(let ue=V,ce=V+_e;ue<ce;ue+=3)q(e.getX(ue+0)),q(e.getX(ue+1)),q(e.getX(ue+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,M=n.count;x<M;x++)n.setXYZ(x,0,0,0);let r=new ae,s=new ae,a=new ae,o=new ae,c=new ae,d=new ae,u=new ae,v=new ae;if(e)for(let x=0,M=e.count;x<M;x+=3){let S=e.getX(x+0),A=e.getX(x+1),y=e.getX(x+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,y),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,y),o.add(u),c.add(u),d.add(u),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let x=0,M=t.count;x<M;x+=3)r.fromBufferAttribute(t,x+0),s.fromBufferAttribute(t,x+1),a.fromBufferAttribute(t,x+2),u.subVectors(a,s),v.subVectors(r,s),u.cross(v),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,c){let d=o.array,u=o.itemSize,v=o.normalized,x=new d.constructor(c.length*u),M=0,S=0;for(let A=0,y=c.length;A<y;A++){o.isInterleavedBufferAttribute?M=c[A]*o.data.stride+o.offset:M=c[A]*u;for(let f=0;f<u;f++)x[S++]=d[M++]}return new sn(x,u,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],d=e(c,n);t.setAttribute(o,d)}let s=this.morphAttributes;for(let o in s){let c=[],d=s[o];for(let u=0,v=d.length;u<v;u++){let x=d[u],M=e(x,n);c.push(M)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let v=0,x=d.length;v<x;v++){let M=d[v];u.push(M.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let d in r){let u=r[d];this.setAttribute(d,u.clone(t))}let s=e.morphAttributes;for(let d in s){let u=[],v=s[d];for(let x=0,M=v.length;x<M;x++)u.push(v[x].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,u=a.length;d<u;d++){let v=a[d];this.addGroup(v.start,v.count,v.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jg=new ai,wo=new Io,gh=new Ja,e1=new ae,vh=new ae,xh=new ae,yh=new ae,e0=new ae,_h=new ae,t1=new ae,Mh=new ae,Fn=class extends Or{constructor(e=new ti,t=new Qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_h.set(0,0,0);for(let c=0,d=s.length;c<d;c++){let u=o[c],v=s[c];u!==0&&(e0.fromBufferAttribute(v,e),a?_h.addScaledVector(e0,u):_h.addScaledVector(e0.sub(t),u))}t.add(_h)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gh.copy(n.boundingSphere),gh.applyMatrix4(s),wo.copy(e.ray).recast(e.near),!(gh.containsPoint(wo.origin)===!1&&(wo.intersectSphere(gh,e1)===null||wo.origin.distanceToSquared(e1)>(e.far-e.near)**2))&&(jg.copy(s).invert(),wo.copy(e.ray).applyMatrix4(jg),!(n.boundingBox!==null&&wo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wo)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,v=s.attributes.normal,x=s.groups,M=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let y=x[S],f=a[y.materialIndex],k=Math.max(y.start,M.start),z=Math.min(o.count,Math.min(y.start+y.count,M.start+M.count));for(let D=k,j=z;D<j;D+=3){let W=o.getX(D),q=o.getX(D+1),K=o.getX(D+2);r=bh(this,f,e,n,d,u,v,W,q,K),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,M.start),A=Math.min(o.count,M.start+M.count);for(let y=S,f=A;y<f;y+=3){let k=o.getX(y),z=o.getX(y+1),D=o.getX(y+2);r=bh(this,a,e,n,d,u,v,k,z,D),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let S=0,A=x.length;S<A;S++){let y=x[S],f=a[y.materialIndex],k=Math.max(y.start,M.start),z=Math.min(c.count,Math.min(y.start+y.count,M.start+M.count));for(let D=k,j=z;D<j;D+=3){let W=D,q=D+1,K=D+2;r=bh(this,f,e,n,d,u,v,W,q,K),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let S=Math.max(0,M.start),A=Math.min(c.count,M.start+M.count);for(let y=S,f=A;y<f;y+=3){let k=y,z=y+1,D=y+2;r=bh(this,a,e,n,d,u,v,k,z,D),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function K2(i,e,t,n,r,s,a,o){let c;if(e.side===Li?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===os,o),c===null)return null;Mh.copy(o),Mh.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Mh);return d<t.near||d>t.far?null:{distance:d,point:Mh.clone(),object:i}}function bh(i,e,t,n,r,s,a,o,c,d){i.getVertexPosition(o,vh),i.getVertexPosition(c,xh),i.getVertexPosition(d,yh);let u=K2(i,e,t,n,vh,xh,yh,t1);if(u){let v=new ae;Ka.getBarycoord(t1,vh,xh,yh,v),r&&(u.uv=Ka.getInterpolatedAttribute(r,o,c,d,v,new tt)),s&&(u.uv1=Ka.getInterpolatedAttribute(s,o,c,d,v,new tt)),a&&(u.normal=Ka.getInterpolatedAttribute(a,o,c,d,v,new ae),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let x={a:o,b:c,c:d,normal:new ae,materialIndex:0};Ka.getNormal(vh,xh,yh,x.normal),u.face=x,u.barycoord=v}return u}var ja=class i extends ti{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],d=[],u=[],v=[],x=0,M=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,r,a,2),S("x","z","y",1,-1,e,n,-t,r,a,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ui(d,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(v,2));function S(A,y,f,k,z,D,j,W,q,K,I){let R=D/q,V=j/K,_e=D/2,ue=j/2,ce=W/2,Z=q+1,me=K+1,Ve=0,xe=0,nt=new ae;for(let pt=0;pt<me;pt++){let qe=pt*V-ue;for(let fn=0;fn<Z;fn++){let an=fn*R-_e;nt[A]=an*k,nt[y]=qe*z,nt[f]=ce,d.push(nt.x,nt.y,nt.z),nt[A]=0,nt[y]=0,nt[f]=W>0?1:-1,u.push(nt.x,nt.y,nt.z),v.push(fn/q),v.push(1-pt/K),Ve+=1}}for(let pt=0;pt<K;pt++)for(let qe=0;qe<q;qe++){let fn=x+qe+Z*pt,an=x+qe+Z*(pt+1),Pe=x+(qe+1)+Z*(pt+1),Je=x+(qe+1)+Z*pt;c.push(fn,an,Je),c.push(an,Pe,Je),xe+=6}o.addGroup(M,xe,I),M+=xe,x+=Ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ho(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vr(i){let e={};for(let t=0;t<i.length;t++){let n=Ho(i[t]);for(let r in n)e[r]=n[r]}return e}function Y2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function N0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gn.workingColorSpace}var ba={clone:Ho,merge:vr},$2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$2,this.fragmentShader=J2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=Y2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hc=class extends Or{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=Os}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Za=new ae,n1=new tt,i1=new tt,mr=class extends Hc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(Dp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Za.x,Za.y).multiplyScalar(-e/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Za.x,Za.y).multiplyScalar(-e/Za.z)}getViewSize(e,t){return this.getViewBounds(e,n1,i1),t.subVectors(i1,n1)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wl=-90,El=1,Ll=class extends Or{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mr(wl,El,e,t);r.layers=this.layers,this.add(r);let s=new mr(wl,El,e,t);s.layers=this.layers,this.add(s);let a=new mr(wl,El,e,t);a.layers=this.layers,this.add(a);let o=new mr(wl,El,e,t);o.layers=this.layers,this.add(o);let c=new mr(wl,El,e,t);c.layers=this.layers,this.add(c);let d=new mr(wl,El,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let d of t)this.remove(d);if(e===Os)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Uc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,d,u]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(v,x,M),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Vc=class extends er{constructor(e,t,n,r,s,a,o,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:ko,super(e,t,n,r,s,a,o,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ja(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:Ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Li,blending:Qr});s.uniforms.tEquirect.value=t;let a=new Fn(r,s),o=t.minFilter;return t.minFilter===Hr&&(t.minFilter=fi),new Ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var ya=class extends Or{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vs=class extends er{constructor(e=null,t=1,n=1,r,s,a,o,c,d=gr,u=gr,v,x){super(null,a,o,c,d,u,r,s,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var t0=new ae,Q2=new ae,j2=new Pn,as=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=t0.subVectors(n,t).cross(Q2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(t0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j2.getNormalMatrix(e),r=this.coplanarPoint(t0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Eo=new Ja,Sh=new ae,Gc=class{constructor(e=new as,t=new as,n=new as,r=new as,s=new as,a=new as){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Os){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],d=r[4],u=r[5],v=r[6],x=r[7],M=r[8],S=r[9],A=r[10],y=r[11],f=r[12],k=r[13],z=r[14],D=r[15];if(n[0].setComponents(c-s,x-d,y-M,D-f).normalize(),n[1].setComponents(c+s,x+d,y+M,D+f).normalize(),n[2].setComponents(c+a,x+u,y+S,D+k).normalize(),n[3].setComponents(c-a,x-u,y-S,D-k).normalize(),n[4].setComponents(c-o,x-v,y-A,D-z).normalize(),t===Os)n[5].setComponents(c+o,x+v,y+A,D+z).normalize();else if(t===Uc)n[5].setComponents(o,v,A,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(e){return Eo.center.set(0,0,0),Eo.radius=.7071067811865476,Eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sh.x=r.normal.x>0?e.max.x:e.min.x,Sh.y=r.normal.y>0?e.max.y:e.min.y,Sh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Oh=class extends xa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hh=new ae,Vh=new ae,r1=new ai,Lc=new Io,wh=new Ja,n0=new ae,s1=new ae,Gh=class extends Or{constructor(e=new ti,t=new Oh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Hh.fromBufferAttribute(t,r-1),Vh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Hh.distanceTo(Vh);e.setAttribute("lineDistance",new ui(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wh.copy(n.boundingSphere),wh.applyMatrix4(r),wh.radius+=s,e.ray.intersectsSphere(wh)===!1)return;r1.copy(r).invert(),Lc.copy(e.ray).applyMatrix4(r1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,u=n.index,x=n.attributes.position;if(u!==null){let M=Math.max(0,a.start),S=Math.min(u.count,a.start+a.count);for(let A=M,y=S-1;A<y;A+=d){let f=u.getX(A),k=u.getX(A+1),z=Eh(this,e,Lc,c,f,k);z&&t.push(z)}if(this.isLineLoop){let A=u.getX(S-1),y=u.getX(M),f=Eh(this,e,Lc,c,A,y);f&&t.push(f)}}else{let M=Math.max(0,a.start),S=Math.min(x.count,a.start+a.count);for(let A=M,y=S-1;A<y;A+=d){let f=Eh(this,e,Lc,c,A,A+1);f&&t.push(f)}if(this.isLineLoop){let A=Eh(this,e,Lc,c,S-1,M);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Eh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Hh.fromBufferAttribute(a,r),Vh.fromBufferAttribute(a,s),t.distanceSqToSegment(Hh,Vh,n0,s1)>n)return;n0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(n0);if(!(c<e.near||c>e.far))return{distance:c,point:s1.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var a1=new ae,o1=new ae,_a=class extends Gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)a1.fromBufferAttribute(t,r),o1.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+a1.distanceTo(o1);e.setAttribute("lineDistance",new ui(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wh=class extends xa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},l1=new ai,h0=new Io,Th=new Ja,Ah=new ae,eo=class extends Or{constructor(e=new ti,t=new Wh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Th.copy(n.boundingSphere),Th.applyMatrix4(r),Th.radius+=s,e.ray.intersectsSphere(Th)===!1)return;l1.copy(r).invert(),h0.copy(e.ray).applyMatrix4(l1);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=n.index,v=n.attributes.position;if(d!==null){let x=Math.max(0,a.start),M=Math.min(d.count,a.start+a.count);for(let S=x,A=M;S<A;S++){let y=d.getX(S);Ah.fromBufferAttribute(v,y),c1(Ah,y,c,r,e,t,this)}}else{let x=Math.max(0,a.start),M=Math.min(v.count,a.start+a.count);for(let S=x,A=M;S<A;S++)Ah.fromBufferAttribute(v,S),c1(Ah,S,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function c1(i,e,t,n,r,s,a){let o=h0.distanceSqToPoint(i);if(o<t){let c=new ae;h0.closestPointToPoint(i,c),c.applyMatrix4(n);let d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends Or{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wc=class extends er{constructor(e,t,n,r,s,a,o,c,d){super(e,t,n,r,s,a,o,c,d),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:fi,this.magFilter=s!==void 0?s:fi,this.generateMipmaps=!1;let u=this;function v(){u.needsUpdate=!0,e.requestVideoFrameCallback(v)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(v)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var qc=class extends er{constructor(e,t,n,r,s,a,o,c,d,u=Ao){if(u!==Ao&&u!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ao&&(n=so),n===void 0&&u===Po&&(n=Bo),super(null,r,s,a,o,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gr,this.minFilter=c!==void 0?c:gr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,d;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),d=n[r]-a,d<0)o=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],x=n[r+1]-u,M=(a-u)/x;return(r+M)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new tt:new ae);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ae,r=[],s=[],a=[],o=new ae,c=new ai;for(let M=0;M<=e;M++){let S=M/e;r[M]=this.getTangentAt(S,new ae)}s[0]=new ae,a[0]=new ae;let d=Number.MAX_VALUE,u=Math.abs(r[0].x),v=Math.abs(r[0].y),x=Math.abs(r[0].z);u<=d&&(d=u,n.set(1,0,0)),v<=d&&(d=v,n.set(0,1,0)),x<=d&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let M=1;M<=e;M++){if(s[M]=s[M-1].clone(),a[M]=a[M-1].clone(),o.crossVectors(r[M-1],r[M]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(On(r[M-1].dot(r[M]),-1,1));s[M].applyMatrix4(c.makeRotationAxis(o,S))}a[M].crossVectors(r[M],s[M])}if(t===!0){let M=Math.acos(On(s[0].dot(s[e]),-1,1));M/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(M=-M);for(let S=1;S<=e;S++)s[S].applyMatrix4(c.makeRotationAxis(r[S],M*S)),a[S].crossVectors(r[S],s[S])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fl=class extends Jr{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new tt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=c-this.aX,M=d-this.aY;c=x*u-M*v+this.aX,d=x*v+M*u+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qh=class extends Fl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function B0(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,d){r(a,o,d*(o-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,d,u,v){let x=(a-s)/d-(o-s)/(d+u)+(o-a)/u,M=(o-a)/u-(c-a)/(u+v)+(c-o)/v;x*=u,M*=u,r(a,o,x,M)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Rh=new ae,i0=new B0,r0=new B0,s0=new B0,Xh=class extends Jr{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new ae){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let d,u;this.closed||o>0?d=r[(o-1)%s]:(Rh.subVectors(r[0],r[1]).add(r[0]),d=Rh);let v=r[o%s],x=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Rh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,S=Math.pow(d.distanceToSquared(v),M),A=Math.pow(v.distanceToSquared(x),M),y=Math.pow(x.distanceToSquared(u),M);A<1e-4&&(A=1),S<1e-4&&(S=A),y<1e-4&&(y=A),i0.initNonuniformCatmullRom(d.x,v.x,x.x,u.x,S,A,y),r0.initNonuniformCatmullRom(d.y,v.y,x.y,u.y,S,A,y),s0.initNonuniformCatmullRom(d.z,v.z,x.z,u.z,S,A,y)}else this.curveType==="catmullrom"&&(i0.initCatmullRom(d.x,v.x,x.x,u.x,this.tension),r0.initCatmullRom(d.y,v.y,x.y,u.y,this.tension),s0.initCatmullRom(d.z,v.z,x.z,u.z,this.tension));return n.set(i0.calc(c),r0.calc(c),s0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u1(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function ey(i,e){let t=1-i;return t*t*e}function ty(i,e){return 2*(1-i)*i*e}function ny(i,e){return i*i*e}function Ic(i,e,t,n){return ey(i,e)+ty(i,t)+ny(i,n)}function iy(i,e){let t=1-i;return t*t*t*e}function ry(i,e){let t=1-i;return 3*t*t*i*e}function sy(i,e){return 3*(1-i)*i*i*e}function ay(i,e){return i*i*i*e}function Fc(i,e,t,n,r){return iy(i,e)+ry(i,t)+sy(i,n)+ay(i,r)}var Xc=class extends Jr{constructor(e=new tt,t=new tt,n=new tt,r=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new tt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Fc(e,r.x,s.x,a.x,o.x),Fc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zh=class extends Jr{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Fc(e,r.x,s.x,a.x,o.x),Fc(e,r.y,s.y,a.y,o.y),Fc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends Jr{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kh=class extends Jr{constructor(e=new ae,t=new ae){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Jr{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ic(e,r.x,s.x,a.x),Ic(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yh=class extends Jr{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ic(e,r.x,s.x,a.x),Ic(e,r.y,s.y,a.y),Ic(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Jr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],v=r[a>r.length-3?r.length-1:a+2];return n.set(u1(o,c.x,d.x,u.x,v.x),u1(o,c.y,d.y,u.y,v.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new tt().fromArray(r))}return this}},f0=Object.freeze({__proto__:null,ArcCurve:qh,CatmullRomCurve3:Xh,CubicBezierCurve:Xc,CubicBezierCurve3:Zh,EllipseCurve:Fl,LineCurve:Zc,LineCurve3:Kh,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:Yh,SplineCurve:Yc}),$h=class extends Jr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new f0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let u=c[d];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new f0[r.type]().fromJSON(r))}return this}},$c=class extends $h{constructor(e){super(),this.type="Path",this.currentPoint=new tt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zc(this.currentPoint.clone(),new tt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Kc(this.currentPoint.clone(),new tt(e,t),new tt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Xc(this.currentPoint.clone(),new tt(e,t),new tt(n,r),new tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let d=new Fl(e,t,n,r,s,a,o,c);if(this.curves.length>0){let v=d.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Fo=class extends $c{constructor(e){super(e),this.uuid=Bl(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new $c().fromJSON(r))}return this}},oy={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=tv(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,d,u,v,x,M;if(n&&(s=fy(i,e,s,t)),i.length>80*t){o=d=i[0],c=u=i[1];for(let S=t;S<r;S+=t)v=i[S],x=i[S+1],v<o&&(o=v),x<c&&(c=x),v>d&&(d=v),x>u&&(u=x);M=Math.max(d-o,u-c),M=M!==0?32767/M:0}return Jc(s,a,t,o,c,M,0),a}};function tv(i,e,t,n,r){let s,a;if(r===Sy(i,e,t,n)>0)for(s=e;s<t;s+=n)a=h1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=h1(s,i[s],i[s+1],a);return a&&id(a,a.next)&&(jc(a),a=a.next),a}function Do(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(id(t,t.next)||mi(t.prev,t,t.next)===0)){if(jc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jc(i,e,t,n,r,s,a){if(!i)return;!a&&s&&vy(i,n,r,s);let o=i,c,d;for(;i.prev!==i.next;){if(c=i.prev,d=i.next,s?cy(i,n,r,s):ly(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(d.i/t|0),jc(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=uy(Do(i),e,t),Jc(i,e,t,n,r,s,2)):a===2&&hy(i,e,t,n,r,s):Jc(Do(i),e,t,n,r,s,1);break}}}function ly(i){let e=i.prev,t=i,n=i.next;if(mi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,d=n.y,u=r<s?r<a?r:a:s<a?s:a,v=o<c?o<d?o:d:c<d?c:d,x=r>s?r>a?r:a:s>a?s:a,M=o>c?o>d?o:d:c>d?c:d,S=n.next;for(;S!==e;){if(S.x>=u&&S.x<=x&&S.y>=v&&S.y<=M&&Tl(r,o,s,c,a,d,S.x,S.y)&&mi(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function cy(i,e,t,n){let r=i.prev,s=i,a=i.next;if(mi(r,s,a)>=0)return!1;let o=r.x,c=s.x,d=a.x,u=r.y,v=s.y,x=a.y,M=o<c?o<d?o:d:c<d?c:d,S=u<v?u<x?u:x:v<x?v:x,A=o>c?o>d?o:d:c>d?c:d,y=u>v?u>x?u:x:v>x?v:x,f=d0(M,S,e,t,n),k=d0(A,y,e,t,n),z=i.prevZ,D=i.nextZ;for(;z&&z.z>=f&&D&&D.z<=k;){if(z.x>=M&&z.x<=A&&z.y>=S&&z.y<=y&&z!==r&&z!==a&&Tl(o,u,c,v,d,x,z.x,z.y)&&mi(z.prev,z,z.next)>=0||(z=z.prevZ,D.x>=M&&D.x<=A&&D.y>=S&&D.y<=y&&D!==r&&D!==a&&Tl(o,u,c,v,d,x,D.x,D.y)&&mi(D.prev,D,D.next)>=0))return!1;D=D.nextZ}for(;z&&z.z>=f;){if(z.x>=M&&z.x<=A&&z.y>=S&&z.y<=y&&z!==r&&z!==a&&Tl(o,u,c,v,d,x,z.x,z.y)&&mi(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;D&&D.z<=k;){if(D.x>=M&&D.x<=A&&D.y>=S&&D.y<=y&&D!==r&&D!==a&&Tl(o,u,c,v,d,x,D.x,D.y)&&mi(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function uy(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!id(r,s)&&nv(r,n,n.next,s)&&Qc(r,s)&&Qc(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),jc(n),jc(n.next),n=i=s),n=n.next}while(n!==i);return Do(n)}function hy(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_y(a,o)){let c=iv(a,o);a=Do(a,a.next),c=Do(c,c.next),Jc(a,e,t,n,r,s,0),Jc(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function fy(i,e,t,n){let r=[],s,a,o,c,d;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,d=tv(i,o,c,n,!1),d===d.next&&(d.steiner=!0),r.push(yy(d));for(r.sort(dy),s=0;s<r.length;s++)t=py(r[s],t);return t}function dy(i,e){return i.x-e.x}function py(i,e){let t=my(i,e);if(!t)return e;let n=iv(t,i);return Do(n,n.next),Do(t,t.next)}function my(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let x=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=s&&x>n&&(n=x,r=t.x<t.next.x?t:t.next,x===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,d=r.y,u=1/0,v;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Tl(a<d?s:n,a,c,d,a<d?n:s,a,t.x,t.y)&&(v=Math.abs(a-t.y)/(s-t.x),Qc(t,i)&&(v<u||v===u&&(t.x>r.x||t.x===r.x&&gy(r,t)))&&(r=t,u=v)),t=t.next;while(t!==o);return r}function gy(i,e){return mi(i.prev,i,e.prev)<0&&mi(e.next,i,i.next)<0}function vy(i,e,t,n){let r=i;do r.z===0&&(r.z=d0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,xy(r)}function xy(i){let e,t,n,r,s,a,o,c,d=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<d&&(o++,n=n.nextZ,!!n);e++);for(c=d;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,d*=2}while(a>1);return i}function d0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function _y(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!My(i,e)&&(Qc(i,e)&&Qc(e,i)&&by(i,e)&&(mi(i.prev,i,e.prev)||mi(i,e.prev,e))||id(i,e)&&mi(i.prev,i,i.next)>0&&mi(e.prev,e,e.next)>0)}function mi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function id(i,e){return i.x===e.x&&i.y===e.y}function nv(i,e,t,n){let r=Ph(mi(i,e,t)),s=Ph(mi(i,e,n)),a=Ph(mi(t,n,i)),o=Ph(mi(t,n,e));return!!(r!==s&&a!==o||r===0&&Ch(i,t,e)||s===0&&Ch(i,n,e)||a===0&&Ch(t,i,n)||o===0&&Ch(t,e,n))}function Ch(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ph(i){return i>0?1:i<0?-1:0}function My(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&nv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qc(i,e){return mi(i.prev,i,i.next)<0?mi(i,e,i.next)>=0&&mi(i,i.prev,e)>=0:mi(i,e,i.prev)<0||mi(i,i.next,e)<0}function by(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function iv(i,e){let t=new p0(i.i,i.x,i.y),n=new p0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function h1(i,e,t,n){let r=new p0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function jc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function p0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sy(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Rl=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];f1(e),d1(n,e);let a=e.length;t.forEach(f1);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,d1(n,t[c]);let o=oy.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function f1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function d1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Dl=class i extends ti{constructor(e=new Fo([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new ui(r,3)),this.setAttribute("uv",new ui(s,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1,x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,M=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:M-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:wy,z,D=!1,j,W,q,K;f&&(z=f.getSpacedPoints(u),D=!0,x=!1,j=f.computeFrenetFrames(u,!1),W=new ae,q=new ae,K=new ae),x||(y=0,M=0,S=0,A=0);let I=o.extractPoints(d),R=I.shape,V=I.holes;if(!Rl.isClockWise(R)){R=R.reverse();for(let oe=0,ye=V.length;oe<ye;oe++){let N=V[oe];Rl.isClockWise(N)&&(V[oe]=N.reverse())}}let ue=Rl.triangulateShape(R,V),ce=R;for(let oe=0,ye=V.length;oe<ye;oe++){let N=V[oe];R=R.concat(N)}function Z(oe,ye,N){return ye||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,N)}let me=R.length,Ve=ue.length;function xe(oe,ye,N){let Et,Xe,At,ut=oe.x-ye.x,pn=oe.y-ye.y,zt=N.x-oe.x,B=N.y-oe.y,L=ut*ut+pn*pn,fe=ut*B-pn*zt;if(Math.abs(fe)>Number.EPSILON){let Ae=Math.sqrt(L),Be=Math.sqrt(zt*zt+B*B),Ue=ye.x-pn/Ae,bt=ye.y+ut/Ae,yt=N.x-B/Be,St=N.y+zt/Be,We=((yt-Ue)*B-(St-bt)*zt)/(ut*B-pn*zt);Et=Ue+ut*We-oe.x,Xe=bt+pn*We-oe.y;let J=Et*Et+Xe*Xe;if(J<=2)return new tt(Et,Xe);At=Math.sqrt(J/2)}else{let Ae=!1;ut>Number.EPSILON?zt>Number.EPSILON&&(Ae=!0):ut<-Number.EPSILON?zt<-Number.EPSILON&&(Ae=!0):Math.sign(pn)===Math.sign(B)&&(Ae=!0),Ae?(Et=-pn,Xe=ut,At=Math.sqrt(L)):(Et=ut,Xe=pn,At=Math.sqrt(L/2))}return new tt(Et/At,Xe/At)}let nt=[];for(let oe=0,ye=ce.length,N=ye-1,Et=oe+1;oe<ye;oe++,N++,Et++)N===ye&&(N=0),Et===ye&&(Et=0),nt[oe]=xe(ce[oe],ce[N],ce[Et]);let pt=[],qe,fn=nt.concat();for(let oe=0,ye=V.length;oe<ye;oe++){let N=V[oe];qe=[];for(let Et=0,Xe=N.length,At=Xe-1,ut=Et+1;Et<Xe;Et++,At++,ut++)At===Xe&&(At=0),ut===Xe&&(ut=0),qe[Et]=xe(N[Et],N[At],N[ut]);pt.push(qe),fn=fn.concat(qe)}for(let oe=0;oe<y;oe++){let ye=oe/y,N=M*Math.cos(ye*Math.PI/2),Et=S*Math.sin(ye*Math.PI/2)+A;for(let Xe=0,At=ce.length;Xe<At;Xe++){let ut=Z(ce[Xe],nt[Xe],Et);Ye(ut.x,ut.y,-N)}for(let Xe=0,At=V.length;Xe<At;Xe++){let ut=V[Xe];qe=pt[Xe];for(let pn=0,zt=ut.length;pn<zt;pn++){let B=Z(ut[pn],qe[pn],Et);Ye(B.x,B.y,-N)}}}let an=S+A;for(let oe=0;oe<me;oe++){let ye=x?Z(R[oe],fn[oe],an):R[oe];D?(q.copy(j.normals[0]).multiplyScalar(ye.x),W.copy(j.binormals[0]).multiplyScalar(ye.y),K.copy(z[0]).add(q).add(W),Ye(K.x,K.y,K.z)):Ye(ye.x,ye.y,0)}for(let oe=1;oe<=u;oe++)for(let ye=0;ye<me;ye++){let N=x?Z(R[ye],fn[ye],an):R[ye];D?(q.copy(j.normals[oe]).multiplyScalar(N.x),W.copy(j.binormals[oe]).multiplyScalar(N.y),K.copy(z[oe]).add(q).add(W),Ye(K.x,K.y,K.z)):Ye(N.x,N.y,v/u*oe)}for(let oe=y-1;oe>=0;oe--){let ye=oe/y,N=M*Math.cos(ye*Math.PI/2),Et=S*Math.sin(ye*Math.PI/2)+A;for(let Xe=0,At=ce.length;Xe<At;Xe++){let ut=Z(ce[Xe],nt[Xe],Et);Ye(ut.x,ut.y,v+N)}for(let Xe=0,At=V.length;Xe<At;Xe++){let ut=V[Xe];qe=pt[Xe];for(let pn=0,zt=ut.length;pn<zt;pn++){let B=Z(ut[pn],qe[pn],Et);D?Ye(B.x,B.y+z[u-1].y,z[u-1].x+N):Ye(B.x,B.y,v+N)}}}Pe(),Je();function Pe(){let oe=r.length/3;if(x){let ye=0,N=me*ye;for(let Et=0;Et<Ve;Et++){let Xe=ue[Et];qt(Xe[2]+N,Xe[1]+N,Xe[0]+N)}ye=u+y*2,N=me*ye;for(let Et=0;Et<Ve;Et++){let Xe=ue[Et];qt(Xe[0]+N,Xe[1]+N,Xe[2]+N)}}else{for(let ye=0;ye<Ve;ye++){let N=ue[ye];qt(N[2],N[1],N[0])}for(let ye=0;ye<Ve;ye++){let N=ue[ye];qt(N[0]+me*u,N[1]+me*u,N[2]+me*u)}}n.addGroup(oe,r.length/3-oe,0)}function Je(){let oe=r.length/3,ye=0;Mt(ce,ye),ye+=ce.length;for(let N=0,Et=V.length;N<Et;N++){let Xe=V[N];Mt(Xe,ye),ye+=Xe.length}n.addGroup(oe,r.length/3-oe,1)}function Mt(oe,ye){let N=oe.length;for(;--N>=0;){let Et=N,Xe=N-1;Xe<0&&(Xe=oe.length-1);for(let At=0,ut=u+y*2;At<ut;At++){let pn=me*At,zt=me*(At+1),B=ye+Et+pn,L=ye+Xe+pn,fe=ye+Xe+zt,Ae=ye+Et+zt;Qt(B,L,fe,Ae)}}}function Ye(oe,ye,N){c.push(oe),c.push(ye),c.push(N)}function qt(oe,ye,N){Zt(oe),Zt(ye),Zt(N);let Et=r.length/3,Xe=k.generateTopUV(n,r,Et-3,Et-2,Et-1);Ne(Xe[0]),Ne(Xe[1]),Ne(Xe[2])}function Qt(oe,ye,N,Et){Zt(oe),Zt(ye),Zt(Et),Zt(ye),Zt(N),Zt(Et);let Xe=r.length/3,At=k.generateSideWallUV(n,r,Xe-6,Xe-3,Xe-2,Xe-1);Ne(At[0]),Ne(At[1]),Ne(At[3]),Ne(At[1]),Ne(At[2]),Ne(At[3])}function Zt(oe){r.push(c[oe*3+0]),r.push(c[oe*3+1]),r.push(c[oe*3+2])}function Ne(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ey(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new f0[r.type]().fromJSON(r)),new i(n,e.options)}},wy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[r*3],u=e[r*3+1];return[new tt(s,a),new tt(o,c),new tt(d,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],u=e[n*3+1],v=e[n*3+2],x=e[r*3],M=e[r*3+1],S=e[r*3+2],A=e[s*3],y=e[s*3+1],f=e[s*3+2];return Math.abs(o-u)<Math.abs(a-d)?[new tt(a,1-c),new tt(d,1-v),new tt(x,1-S),new tt(A,1-f)]:[new tt(o,1-c),new tt(u,1-v),new tt(M,1-S),new tt(y,1-f)]}};function Ey(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ei=class i extends ti{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),d=o+1,u=c+1,v=e/o,x=t/c,M=[],S=[],A=[],y=[];for(let f=0;f<u;f++){let k=f*x-a;for(let z=0;z<d;z++){let D=z*v-s;S.push(D,-k,0),A.push(0,0,1),y.push(z/o),y.push(1-f/c)}}for(let f=0;f<c;f++)for(let k=0;k<o;k++){let z=k+d*f,D=k+d*(f+1),j=k+1+d*(f+1),W=k+1+d*f;M.push(z,D,W),M.push(D,j,W)}this.setIndex(M),this.setAttribute("position",new ui(S,3)),this.setAttribute("normal",new ui(A,3)),this.setAttribute("uv",new ui(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zl=class i extends ti{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,u=[],v=new ae,x=new ae,M=[],S=[],A=[],y=[];for(let f=0;f<=n;f++){let k=[],z=f/n,D=0;f===0&&a===0?D=.5/t:f===n&&c===Math.PI&&(D=-.5/t);for(let j=0;j<=t;j++){let W=j/t;v.x=-e*Math.cos(r+W*s)*Math.sin(a+z*o),v.y=e*Math.cos(a+z*o),v.z=e*Math.sin(r+W*s)*Math.sin(a+z*o),S.push(v.x,v.y,v.z),x.copy(v).normalize(),A.push(x.x,x.y,x.z),y.push(W+D,1-z),k.push(d++)}u.push(k)}for(let f=0;f<n;f++)for(let k=0;k<t;k++){let z=u[f][k+1],D=u[f][k],j=u[f+1][k],W=u[f+1][k+1];(f!==0||a>0)&&M.push(z,D,W),(f!==n-1||c<Math.PI)&&M.push(D,j,W)}this.setIndex(M),this.setAttribute("position",new ui(S,3)),this.setAttribute("normal",new ui(A,3)),this.setAttribute("uv",new ui(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eu=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jh=class extends xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qh=class extends xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ty(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jh=class extends zo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:a0,endingEnd:a0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case o0:s=e,o=2*t-n;break;case l0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case o0:a=e,c=2*n-t;break;case l0:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let d=(n-t)*.5,u=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=this._offsetPrev,v=this._offsetNext,x=this._weightPrev,M=this._weightNext,S=(n-t)/(r-t),A=S*S,y=A*S,f=-x*y+2*x*A-x*S,k=(1+x)*y+(-1.5-2*x)*A+(-.5+x)*S+1,z=(-1-M)*y+(1.5+M)*A+.5*S,D=M*y-M*A;for(let j=0;j!==o;++j)s[j]=f*a[u+j]+k*a[d+j]+z*a[c+j]+D*a[v+j];return s}},ef=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,u=(n-t)/(r-t),v=1-u;for(let x=0;x!==o;++x)s[x]=a[d+x]*v+a[c+x]*u;return s}},tf=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ls=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lh(t,this.TimeBufferType),this.values=Lh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lh(e.times,Array),values:Lh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dc:t=this.InterpolantFactoryMethodDiscrete;break;case zh:t=this.InterpolantFactoryMethodLinear;break;case Ih:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dc;case this.InterpolantFactoryMethodLinear:return zh;case this.InterpolantFactoryMethodSmooth:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Ty(r))for(let o=0,c=r.length;o!==c;++o){let d=r[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ih,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,d=e[o],u=e[o+1];if(d!==u&&(o!==1||d!==e[0]))if(r)c=!0;else{let v=o*n,x=v-n,M=v+n;for(let S=0;S!==n;++S){let A=t[v+S];if(A!==t[x+S]||A!==t[M+S]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let v=o*n,x=a*n;for(let M=0;M!==n;++M)t[x+M]=t[v+M]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=zh;var to=class extends ls{constructor(e,t,n){super(e,t,n)}};to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=Dc;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends ls{};nf.prototype.ValueTypeName="color";var rf=class extends ls{};rf.prototype.ValueTypeName="number";var sf=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),d=e*o;for(let u=d+o;d!==u;d+=4)pi.slerpFlat(s,0,a,d-o,a,d,c);return s}},tu=class extends ls{InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};tu.prototype.ValueTypeName="quaternion";tu.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ls{constructor(e,t,n){super(e,t,n)}};no.prototype.ValueTypeName="string";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=Dc;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends ls{};af.prototype.ValueTypeName="vector";var m0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},of=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,v){return d.push(u,v),this},this.removeHandler=function(u){let v=d.indexOf(u);return v!==-1&&d.splice(v,2),this},this.getHandler=function(u){for(let v=0,x=d.length;v<x;v+=2){let M=d[v],S=d[v+1];if(M.global&&(M.lastIndex=0),M.test(u))return S}return null}}},rv=new of,Ul=class{constructor(e){this.manager=e!==void 0?e:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var lf=class extends Ul{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=m0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Cl("img");function c(){u(),m0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(v){u(),r&&r(v),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var nu=class extends Ul{constructor(e){super(e)}load(e,t,n,r){let s=new er,a=new lf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var io=class extends Hc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cf=class extends mr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=p1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=p1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function p1(){return performance.now()}var O0="\\[\\]\\.:\\/",Ay=new RegExp("["+O0+"]","g"),H0="[^"+O0+"]",Ry="[^"+O0.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",H0),Py=/(WCOD+)?/.source.replace("WCOD",Ry),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",H0),Iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",H0),Fy=new RegExp("^"+Cy+Py+Ly+Iy+"$"),Dy=["material","materials","bones","map"],g0=class{constructor(e,t,n){let r=n||ci.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ci=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ay,"")}static parseTrackName(e){let t=Fy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Dy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[r];if(a===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=g0;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lw=new Float32Array(1);var m1=new ai,iu=class{constructor(e,t,n=0,r=1/0){this.ray=new Io(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return m1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m1),this}intersectObject(e,t=!0,n=[]){return v0(e,this,n,t),n.sort(g1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)v0(e[r],this,n,t);return n.sort(g1),n}};function g1(i,e){return i.distance-e.distance}function v0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)v0(s[a],e,t,!0)}}function V0(i,e,t,n){let r=zy(n);switch(t){case R0:return i*e;case P0:return i*e;case L0:return i*e*2;case I0:return i*e/r.components*r.byteLength;case Rf:return i*e/r.components*r.byteLength;case F0:return i*e*2/r.components*r.byteLength;case Cf:return i*e*2/r.components*r.byteLength;case C0:return i*e*3/r.components*r.byteLength;case Fi:return i*e*4/r.components*r.byteLength;case Pf:return i*e*4/r.components*r.byteLength;case au:case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lu:case cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case If:case Df:return Math.max(i,16)*Math.max(e,8)/4;case Lf:case Ff:return Math.max(i,8)*Math.max(e,8)/2;case zf:case Uf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Of:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $f:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uu:case Qf:case jf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case D0:case ed:return Math.ceil(i/4)*Math.ceil(e/4)*8;case td:case nd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zy(i){switch(i){case Ws:case E0:return{byteLength:1,components:1};case Nl:case T0:case Ii:return{byteLength:2,components:1};case Tf:case Af:return{byteLength:2,components:4};case so:case Ef:case cs:return{byteLength:4,components:1};case A0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Rv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function qy(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,v=d.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,d,u),o.onUploadCallback();let M;if(d instanceof Float32Array)M=i.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)M=i.SHORT;else if(d instanceof Uint32Array)M=i.UNSIGNED_INT;else if(d instanceof Int32Array)M=i.INT;else if(d instanceof Int8Array)M=i.BYTE;else if(d instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:M,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:v}}function n(o,c,d){let u=c.array,v=c.updateRanges;if(i.bindBuffer(d,o),v.length===0)i.bufferSubData(d,0,u);else{v.sort((M,S)=>M.start-S.start);let x=0;for(let M=1;M<v.length;M++){let S=v[x],A=v[M];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++x,v[x]=A)}v.length=x+1;for(let M=0,S=v.length;M<S;M++){let A=v[M];i.bufferSubData(d,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:s,update:a}}var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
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
#endif`,jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e_=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m_=`#define PI 3.141592653589793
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
} // validated`,g_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,__=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",S_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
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
#endif`,W_=`struct PhysicalMaterial {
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
}`,q_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pM=`#ifdef USE_NORMALMAP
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
#endif`,mM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_M=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PM=`float getShadowMask() {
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
}`,LM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,FM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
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
#endif`,zM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,OM=`#ifdef USE_TRANSMISSION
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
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
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`#include <common>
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
}`,QM=`#if DEPTH_PACKING == 3200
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
}`,jM=`#define DISTANCE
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
}`,eb=`#define DISTANCE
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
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
}`,rb=`uniform vec3 diffuse;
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
}`,sb=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,hb=`#define NORMAL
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
}`,fb=`#define NORMAL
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
}`,db=`#define PHONG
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
}`,pb=`#define PHONG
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
}`,mb=`#define STANDARD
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
}`,gb=`#define STANDARD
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
}`,vb=`#define TOON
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
}`,xb=`#define TOON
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
}`,yb=`uniform float size;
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
}`,_b=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,bb=`uniform vec3 color;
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
}`,Sb=`uniform float rotation;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Dn={alphahash_fragment:Xy,alphahash_pars_fragment:Zy,alphamap_fragment:Ky,alphamap_pars_fragment:Yy,alphatest_fragment:$y,alphatest_pars_fragment:Jy,aomap_fragment:Qy,aomap_pars_fragment:jy,batching_pars_vertex:e_,batching_vertex:t_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:r_,iridescence_fragment:s_,bumpmap_pars_fragment:a_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:u_,color_fragment:h_,color_pars_fragment:f_,color_pars_vertex:d_,color_vertex:p_,common:m_,cube_uv_reflection_fragment:g_,defaultnormal_vertex:v_,displacementmap_pars_vertex:x_,displacementmap_vertex:y_,emissivemap_fragment:__,emissivemap_pars_fragment:M_,colorspace_fragment:b_,colorspace_pars_fragment:S_,envmap_fragment:w_,envmap_common_pars_fragment:E_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:N_,envmap_vertex:R_,fog_vertex:C_,fog_pars_vertex:P_,fog_fragment:L_,fog_pars_fragment:I_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:D_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:U_,lights_pars_begin:k_,lights_toon_fragment:B_,lights_toon_pars_fragment:O_,lights_phong_fragment:H_,lights_phong_pars_fragment:V_,lights_physical_fragment:G_,lights_physical_pars_fragment:W_,lights_fragment_begin:q_,lights_fragment_maps:X_,lights_fragment_end:Z_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:J_,map_fragment:Q_,map_pars_fragment:j_,map_particle_fragment:eM,map_particle_pars_fragment:tM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphinstance_vertex:rM,morphcolor_vertex:sM,morphnormal_vertex:aM,morphtarget_pars_vertex:oM,morphtarget_vertex:lM,normal_fragment_begin:cM,normal_fragment_maps:uM,normal_pars_fragment:hM,normal_pars_vertex:fM,normal_vertex:dM,normalmap_pars_fragment:pM,clearcoat_normal_fragment_begin:mM,clearcoat_normal_fragment_maps:gM,clearcoat_pars_fragment:vM,iridescence_pars_fragment:xM,opaque_fragment:yM,packing:_M,premultiplied_alpha_fragment:MM,project_vertex:bM,dithering_fragment:SM,dithering_pars_fragment:wM,roughnessmap_fragment:EM,roughnessmap_pars_fragment:TM,shadowmap_pars_fragment:AM,shadowmap_pars_vertex:RM,shadowmap_vertex:CM,shadowmask_pars_fragment:PM,skinbase_vertex:LM,skinning_pars_vertex:IM,skinning_vertex:FM,skinnormal_vertex:DM,specularmap_fragment:zM,specularmap_pars_fragment:UM,tonemapping_fragment:kM,tonemapping_pars_fragment:NM,transmission_fragment:BM,transmission_pars_fragment:OM,uv_pars_fragment:HM,uv_pars_vertex:VM,uv_vertex:GM,worldpos_vertex:WM,background_vert:qM,background_frag:XM,backgroundCube_vert:ZM,backgroundCube_frag:KM,cube_vert:YM,cube_frag:$M,depth_vert:JM,depth_frag:QM,distanceRGBA_vert:jM,distanceRGBA_frag:eb,equirect_vert:tb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:rb,meshbasic_vert:sb,meshbasic_frag:ab,meshlambert_vert:ob,meshlambert_frag:lb,meshmatcap_vert:cb,meshmatcap_frag:ub,meshnormal_vert:hb,meshnormal_frag:fb,meshphong_vert:db,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:vb,meshtoon_frag:xb,points_vert:yb,points_frag:_b,shadow_vert:Mb,shadow_frag:bb,sprite_vert:Sb,sprite_frag:wb},Dt={common:{diffuse:{value:new wn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pn},alphaMap:{value:null},alphaMapTransform:{value:new Pn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pn}},envmap:{envMap:{value:null},envMapRotation:{value:new Pn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pn},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pn},alphaTest:{value:0},uvTransform:{value:new Pn}},sprite:{diffuse:{value:new wn(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pn},alphaMap:{value:null},alphaMapTransform:{value:new Pn},alphaTest:{value:0}}},qs={basic:{uniforms:vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Dn.meshbasic_vert,fragmentShader:Dn.meshbasic_frag},lambert:{uniforms:vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new wn(0)}}]),vertexShader:Dn.meshlambert_vert,fragmentShader:Dn.meshlambert_frag},phong:{uniforms:vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new wn(0)},specular:{value:new wn(1118481)},shininess:{value:30}}]),vertexShader:Dn.meshphong_vert,fragmentShader:Dn.meshphong_frag},standard:{uniforms:vr([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new wn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dn.meshphysical_vert,fragmentShader:Dn.meshphysical_frag},toon:{uniforms:vr([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new wn(0)}}]),vertexShader:Dn.meshtoon_vert,fragmentShader:Dn.meshtoon_frag},matcap:{uniforms:vr([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Dn.meshmatcap_vert,fragmentShader:Dn.meshmatcap_frag},points:{uniforms:vr([Dt.points,Dt.fog]),vertexShader:Dn.points_vert,fragmentShader:Dn.points_frag},dashed:{uniforms:vr([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dn.linedashed_vert,fragmentShader:Dn.linedashed_frag},depth:{uniforms:vr([Dt.common,Dt.displacementmap]),vertexShader:Dn.depth_vert,fragmentShader:Dn.depth_frag},normal:{uniforms:vr([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Dn.meshnormal_vert,fragmentShader:Dn.meshnormal_frag},sprite:{uniforms:vr([Dt.sprite,Dt.fog]),vertexShader:Dn.sprite_vert,fragmentShader:Dn.sprite_frag},background:{uniforms:{uvTransform:{value:new Pn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dn.background_vert,fragmentShader:Dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pn}},vertexShader:Dn.backgroundCube_vert,fragmentShader:Dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dn.cube_vert,fragmentShader:Dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dn.equirect_vert,fragmentShader:Dn.equirect_frag},distanceRGBA:{uniforms:vr([Dt.common,Dt.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dn.distanceRGBA_vert,fragmentShader:Dn.distanceRGBA_frag},shadow:{uniforms:vr([Dt.lights,Dt.fog,{color:{value:new wn(0)},opacity:{value:1}}]),vertexShader:Dn.shadow_vert,fragmentShader:Dn.shadow_frag}};qs.physical={uniforms:vr([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pn},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pn},sheen:{value:0},sheenColor:{value:new wn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pn},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pn},attenuationDistance:{value:0},attenuationColor:{value:new wn(0)},specularColor:{value:new wn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pn},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pn}}]),vertexShader:Dn.meshphysical_vert,fragmentShader:Dn.meshphysical_frag};var rd={r:0,b:0,g:0},Vo=new $r,Eb=new ai;function Tb(i,e,t,n,r,s,a){let o=new wn(0),c=s===!0?0:1,d,u,v=null,x=0,M=null;function S(z){let D=z.isScene===!0?z.background:null;return D&&D.isTexture&&(D=(z.backgroundBlurriness>0?t:e).get(D)),D}function A(z){let D=!1,j=S(z);j===null?f(o,c):j&&j.isColor&&(f(j,1),D=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(z,D){let j=S(D);j&&(j.isCubeTexture||j.mapping===ru)?(u===void 0&&(u=new Fn(new ja(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ho(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(W,q,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Vo.copy(D.backgroundRotation),Vo.x*=-1,Vo.y*=-1,Vo.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Vo.y*=-1,Vo.z*=-1),u.material.uniforms.envMap.value=j,u.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(Vo)),u.material.toneMapped=Gn.getTransfer(j.colorSpace)!==jn,(v!==j||x!==j.version||M!==i.toneMapping)&&(u.material.needsUpdate=!0,v=j,x=j.version,M=i.toneMapping),u.layers.enableAll(),z.unshift(u,u.geometry,u.material,0,0,null)):j&&j.isTexture&&(d===void 0&&(d=new Fn(new Ei(2,2),new dn({name:"BackgroundMaterial",uniforms:Ho(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=j,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=Gn.getTransfer(j.colorSpace)!==jn,j.matrixAutoUpdate===!0&&j.updateMatrix(),d.material.uniforms.uvTransform.value.copy(j.matrix),(v!==j||x!==j.version||M!==i.toneMapping)&&(d.material.needsUpdate=!0,v=j,x=j.version,M=i.toneMapping),d.layers.enableAll(),z.unshift(d,d.geometry,d.material,0,0,null))}function f(z,D){z.getRGB(rd,N0(i)),n.buffers.color.setClear(rd.r,rd.g,rd.b,D,a)}function k(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(z,D=1){o.set(z),c=D,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(z){c=z,f(o,c)},render:A,addToRenderList:y,dispose:k}}function Ab(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=x(null),s=r,a=!1;function o(R,V,_e,ue,ce){let Z=!1,me=v(ue,_e,V);s!==me&&(s=me,d(s.object)),Z=M(R,ue,_e,ce),Z&&S(R,ue,_e,ce),ce!==null&&e.update(ce,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,D(R,V,_e,ue),ce!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function c(){return i.createVertexArray()}function d(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function v(R,V,_e){let ue=_e.wireframe===!0,ce=n[R.id];ce===void 0&&(ce={},n[R.id]=ce);let Z=ce[V.id];Z===void 0&&(Z={},ce[V.id]=Z);let me=Z[ue];return me===void 0&&(me=x(c()),Z[ue]=me),me}function x(R){let V=[],_e=[],ue=[];for(let ce=0;ce<t;ce++)V[ce]=0,_e[ce]=0,ue[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:_e,attributeDivisors:ue,object:R,attributes:{},index:null}}function M(R,V,_e,ue){let ce=s.attributes,Z=V.attributes,me=0,Ve=_e.getAttributes();for(let xe in Ve)if(Ve[xe].location>=0){let pt=ce[xe],qe=Z[xe];if(qe===void 0&&(xe==="instanceMatrix"&&R.instanceMatrix&&(qe=R.instanceMatrix),xe==="instanceColor"&&R.instanceColor&&(qe=R.instanceColor)),pt===void 0||pt.attribute!==qe||qe&&pt.data!==qe.data)return!0;me++}return s.attributesNum!==me||s.index!==ue}function S(R,V,_e,ue){let ce={},Z=V.attributes,me=0,Ve=_e.getAttributes();for(let xe in Ve)if(Ve[xe].location>=0){let pt=Z[xe];pt===void 0&&(xe==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),xe==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor));let qe={};qe.attribute=pt,pt&&pt.data&&(qe.data=pt.data),ce[xe]=qe,me++}s.attributes=ce,s.attributesNum=me,s.index=ue}function A(){let R=s.newAttributes;for(let V=0,_e=R.length;V<_e;V++)R[V]=0}function y(R){f(R,0)}function f(R,V){let _e=s.newAttributes,ue=s.enabledAttributes,ce=s.attributeDivisors;_e[R]=1,ue[R]===0&&(i.enableVertexAttribArray(R),ue[R]=1),ce[R]!==V&&(i.vertexAttribDivisor(R,V),ce[R]=V)}function k(){let R=s.newAttributes,V=s.enabledAttributes;for(let _e=0,ue=V.length;_e<ue;_e++)V[_e]!==R[_e]&&(i.disableVertexAttribArray(_e),V[_e]=0)}function z(R,V,_e,ue,ce,Z,me){me===!0?i.vertexAttribIPointer(R,V,_e,ce,Z):i.vertexAttribPointer(R,V,_e,ue,ce,Z)}function D(R,V,_e,ue){A();let ce=ue.attributes,Z=_e.getAttributes(),me=V.defaultAttributeValues;for(let Ve in Z){let xe=Z[Ve];if(xe.location>=0){let nt=ce[Ve];if(nt===void 0&&(Ve==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),Ve==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),nt!==void 0){let pt=nt.normalized,qe=nt.itemSize,fn=e.get(nt);if(fn===void 0)continue;let an=fn.buffer,Pe=fn.type,Je=fn.bytesPerElement,Mt=Pe===i.INT||Pe===i.UNSIGNED_INT||nt.gpuType===Ef;if(nt.isInterleavedBufferAttribute){let Ye=nt.data,qt=Ye.stride,Qt=nt.offset;if(Ye.isInstancedInterleavedBuffer){for(let Zt=0;Zt<xe.locationSize;Zt++)f(xe.location+Zt,Ye.meshPerAttribute);R.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Zt=0;Zt<xe.locationSize;Zt++)y(xe.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,an);for(let Zt=0;Zt<xe.locationSize;Zt++)z(xe.location+Zt,qe/xe.locationSize,Pe,pt,qt*Je,(Qt+qe/xe.locationSize*Zt)*Je,Mt)}else{if(nt.isInstancedBufferAttribute){for(let Ye=0;Ye<xe.locationSize;Ye++)f(xe.location+Ye,nt.meshPerAttribute);R.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ye=0;Ye<xe.locationSize;Ye++)y(xe.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,an);for(let Ye=0;Ye<xe.locationSize;Ye++)z(xe.location+Ye,qe/xe.locationSize,Pe,pt,qe*Je,qe/xe.locationSize*Ye*Je,Mt)}}else if(me!==void 0){let pt=me[Ve];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(xe.location,pt);break;case 3:i.vertexAttrib3fv(xe.location,pt);break;case 4:i.vertexAttrib4fv(xe.location,pt);break;default:i.vertexAttrib1fv(xe.location,pt)}}}}k()}function j(){K();for(let R in n){let V=n[R];for(let _e in V){let ue=V[_e];for(let ce in ue)u(ue[ce].object),delete ue[ce];delete V[_e]}delete n[R]}}function W(R){if(n[R.id]===void 0)return;let V=n[R.id];for(let _e in V){let ue=V[_e];for(let ce in ue)u(ue[ce].object),delete ue[ce];delete V[_e]}delete n[R.id]}function q(R){for(let V in n){let _e=n[V];if(_e[R.id]===void 0)continue;let ue=_e[R.id];for(let ce in ue)u(ue[ce].object),delete ue[ce];delete _e[R.id]}}function K(){I(),a=!0,s!==r&&(s=r,d(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:K,resetDefaultState:I,dispose:j,releaseStatesOfGeometry:W,releaseStatesOfProgram:q,initAttributes:A,enableAttribute:y,disableUnusedAttributes:k}}function Rb(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,v){v!==0&&(i.drawArraysInstanced(n,d,u,v),t.update(u,n,v))}function o(d,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,v);let M=0;for(let S=0;S<v;S++)M+=u[S];t.update(M,n,1)}function c(d,u,v,x){if(v===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<d.length;S++)a(d[S],u[S],x[S]);else{M.multiDrawArraysInstancedWEBGL(n,d,0,u,0,x,0,v);let S=0;for(let A=0;A<v;A++)S+=u[A]*x[A];t.update(S,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Cb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(q){return!(q!==Fi&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(q){let K=q===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==Ws&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==cs&&!K)}function c(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),j=S>0,W=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:k,maxVaryings:z,maxFragmentUniforms:D,vertexTextures:j,maxSamples:W}}function Pb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new as,o=new Pn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){let M=v.length!==0||x||n!==0||r;return r=x,n=v.length,M},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(v,x){t=u(v,x,0)},this.setState=function(v,x,M){let S=v.clippingPlanes,A=v.clipIntersection,y=v.clipShadows,f=i.get(v);if(!r||S===null||S.length===0||s&&!y)s?u(null):d();else{let k=s?0:n,z=k*4,D=f.clippingState||null;c.value=D,D=u(S,x,z,M);for(let j=0;j!==z;++j)D[j]=t[j];f.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=k}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(v,x,M,S){let A=v!==null?v.length:0,y=null;if(A!==0){if(y=c.value,S!==!0||y===null){let f=M+A*4,k=x.matrixWorldInverse;o.getNormalMatrix(k),(y===null||y.length<f)&&(y=new Float32Array(f));for(let z=0,D=M;z!==A;++z,D+=4)a.copy(v[z]).applyMatrix4(k,o),a.normal.toArray(y,D),y[D+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function Lb(i){let e=new WeakMap;function t(a,o){return o===bf?a.mapping=ko:o===Sf&&(a.mapping=No),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===bf||o===Sf)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let d=new Il(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Hl=4,sv=[.125,.215,.35,.446,.526,.582],qo=20,G0=new io,av=new wn,W0=null,q0=0,X0=0,Z0=!1,Wo=(1+Math.sqrt(5))/2,Ol=1/Wo,ov=[new ae(-Wo,Ol,0),new ae(Wo,Ol,0),new ae(-Ol,0,Wo),new ae(Ol,0,Wo),new ae(0,Wo,-Ol),new ae(0,Wo,Ol),new ae(-1,1,-1),new ae(1,1,-1),new ae(-1,1,1),new ae(1,1,1)],du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){W0=this._renderer.getRenderTarget(),q0=this._renderer.getActiveCubeFace(),X0=this._renderer.getActiveMipmapLevel(),Z0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(W0,q0,X0),this._renderer.xr.enabled=Z0,e.scissorTest=!1,sd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ko||e.mapping===No?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),W0=this._renderer.getRenderTarget(),q0=this._renderer.getActiveCubeFace(),X0=this._renderer.getActiveMipmapLevel(),Z0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Ii,format:Fi,colorSpace:Lo,depthBuffer:!1},r=lv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ib(s)),this._blurMaterial=Fb(s,e,t)}return r}_compileMaterial(e){let t=new Fn(this._lodPlanes[0],e);this._renderer.compile(t,G0)}_sceneToCubeUV(e,t,n,r){let o=new mr(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,v=u.autoClear,x=u.toneMapping;u.getClearColor(av),u.toneMapping=As,u.autoClear=!1;let M=new Qa({name:"PMREM.Background",side:Li,depthWrite:!1,depthTest:!1}),S=new Fn(new ja,M),A=!1,y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,A=!0):(M.color.copy(av),A=!0);for(let f=0;f<6;f++){let k=f%3;k===0?(o.up.set(0,c[f],0),o.lookAt(d[f],0,0)):k===1?(o.up.set(0,0,c[f]),o.lookAt(0,d[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,d[f]));let z=this._cubeSize;sd(r,k*z,f>2?z:0,z,z),u.setRenderTarget(r),A&&u.render(S,o),u.render(e,o)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=x,u.autoClear=v,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ko||e.mapping===No;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Fn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;sd(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,G0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ov[(r-s-1)%ov.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,v=new Fn(this._lodPlanes[r],d),x=d.uniforms,M=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*M):2*Math.PI/(2*qo-1),A=s/S,y=isFinite(s)?1+Math.floor(u*A):qo;y>qo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${qo}`);let f=[],k=0;for(let q=0;q<qo;++q){let K=q/A,I=Math.exp(-K*K/2);f.push(I),q===0?k+=I:q<y&&(k+=2*I)}for(let q=0;q<f.length;q++)f[q]=f[q]/k;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=f,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:z}=this;x.dTheta.value=S,x.mipInt.value=z-n;let D=this._sizeLods[r],j=3*D*(r>z-Hl?r-z+Hl:0),W=4*(this._cubeSize-D);sd(t,j,W,3*D,2*D),c.setRenderTarget(t),c.render(v,G0)}};function Ib(i){let e=[],t=[],n=[],r=i,s=i-Hl+1+sv.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Hl?c=sv[a-i+Hl-1]:a===0&&(c=0),n.push(c);let d=1/(o-2),u=-d,v=1+d,x=[u,u,v,u,v,v,u,u,v,v,u,v],M=6,S=6,A=3,y=2,f=1,k=new Float32Array(A*S*M),z=new Float32Array(y*S*M),D=new Float32Array(f*S*M);for(let W=0;W<M;W++){let q=W%3*2/3-1,K=W>2?0:-1,I=[q,K,0,q+2/3,K,0,q+2/3,K+1,0,q,K,0,q+2/3,K+1,0,q,K+1,0];k.set(I,A*S*W),z.set(x,y*S*W);let R=[W,W,W,W,W,W];D.set(R,f*S*W)}let j=new ti;j.setAttribute("position",new sn(k,A)),j.setAttribute("uv",new sn(z,y)),j.setAttribute("faceIndex",new sn(D,f)),e.push(j),r>Hl&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lv(i,e,t){let n=new di(i,e,t);return n.texture.mapping=ru,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Fb(i,e,t){let n=new Float32Array(qo),r=new ae(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:qo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:im(),fragmentShader:`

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
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function cv(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:im(),fragmentShader:`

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
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function uv(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:im(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qr,depthTest:!1,depthWrite:!1})}function im(){return`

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
	`}function Db(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,d=c===bf||c===Sf,u=c===ko||c===No;if(d||u){let v=e.get(o),x=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==x)return t===null&&(t=new du(i)),v=d?t.fromEquirectangular(o,v):t.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let M=o.image;return d&&M&&M.height>0||u&&M&&r(M)?(t===null&&(t=new du(i)),v=d?t.fromEquirectangular(o):t.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",s),v.texture):null}}}return o}function r(o){let c=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&c++;return c===d}function s(o){let c=o.target;c.removeEventListener("dispose",s);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ub(i,e,t,n){let r={},s=new WeakMap;function a(v){let x=v.target;x.index!==null&&e.remove(x.index);for(let S in x.attributes)e.remove(x.attributes[S]);x.removeEventListener("dispose",a),delete r[x.id];let M=s.get(x);M&&(e.remove(M),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(v,x){return r[x.id]===!0||(x.addEventListener("dispose",a),r[x.id]=!0,t.memory.geometries++),x}function c(v){let x=v.attributes;for(let M in x)e.update(x[M],i.ARRAY_BUFFER)}function d(v){let x=[],M=v.index,S=v.attributes.position,A=0;if(M!==null){let k=M.array;A=M.version;for(let z=0,D=k.length;z<D;z+=3){let j=k[z+0],W=k[z+1],q=k[z+2];x.push(j,W,W,q,q,j)}}else if(S!==void 0){let k=S.array;A=S.version;for(let z=0,D=k.length/3-1;z<D;z+=3){let j=z+0,W=z+1,q=z+2;x.push(j,W,W,q,q,j)}}else return;let y=new(k0(x)?Oc:Bc)(x,1);y.version=A;let f=s.get(v);f&&e.remove(f),s.set(v,y)}function u(v){let x=s.get(v);if(x){let M=v.index;M!==null&&x.version<M.version&&d(v)}else d(v);return s.get(v)}return{get:o,update:c,getWireframeAttribute:u}}function kb(i,e,t){let n;function r(x){n=x}let s,a;function o(x){s=x.type,a=x.bytesPerElement}function c(x,M){i.drawElements(n,M,s,x*a),t.update(M,n,1)}function d(x,M,S){S!==0&&(i.drawElementsInstanced(n,M,s,x*a,S),t.update(M,n,S))}function u(x,M,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,M,0,s,x,0,S);let y=0;for(let f=0;f<S;f++)y+=M[f];t.update(y,n,1)}function v(x,M,S,A){if(S===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let f=0;f<x.length;f++)d(x[f]/a,M[f],A[f]);else{y.multiDrawElementsInstancedWEBGL(n,M,0,s,x,0,A,0,S);let f=0;for(let k=0;k<S;k++)f+=M[k]*A[k];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=v}function Nb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Bb(i,e,t){let n=new WeakMap,r=new Wn;function s(a,o,c){let d=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=u!==void 0?u.length:0,x=n.get(o);if(x===void 0||x.count!==v){let I=function(){q.dispose(),n.delete(o),o.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let M=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],k=o.morphAttributes.color||[],z=0;M===!0&&(z=1),S===!0&&(z=2),A===!0&&(z=3);let D=o.attributes.position.count*z,j=1;D>e.maxTextureSize&&(j=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let W=new Float32Array(D*j*4*v),q=new Nc(W,D,j,v);q.type=cs,q.needsUpdate=!0;let K=z*4;for(let R=0;R<v;R++){let V=y[R],_e=f[R],ue=k[R],ce=D*j*4*R;for(let Z=0;Z<V.count;Z++){let me=Z*K;M===!0&&(r.fromBufferAttribute(V,Z),W[ce+me+0]=r.x,W[ce+me+1]=r.y,W[ce+me+2]=r.z,W[ce+me+3]=0),S===!0&&(r.fromBufferAttribute(_e,Z),W[ce+me+4]=r.x,W[ce+me+5]=r.y,W[ce+me+6]=r.z,W[ce+me+7]=0),A===!0&&(r.fromBufferAttribute(ue,Z),W[ce+me+8]=r.x,W[ce+me+9]=r.y,W[ce+me+10]=r.z,W[ce+me+11]=ue.itemSize===4?r.w:1)}}x={count:v,texture:q,size:new tt(D,j)},n.set(o,x),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let M=0;for(let A=0;A<d.length;A++)M+=d[A];let S=o.morphTargetsRelative?1:1-M;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:s}}function Ob(i,e,t,n){let r=new WeakMap;function s(c){let d=n.render.frame,u=c.geometry,v=e.get(c,u);if(r.get(v)!==d&&(e.update(v),r.set(v,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return v}function a(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}var Cv=new er,hv=new qc(1,1),Pv=new Nc,Lv=new Bh,Iv=new Vc,fv=[],dv=[],pv=new Float32Array(16),mv=new Float32Array(9),gv=new Float32Array(4);function Gl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=fv[r];if(s===void 0&&(s=new Float32Array(r),fv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Oi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Hi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ld(i,e){let t=dv[e];t===void 0&&(t=new Int32Array(e),dv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;i.uniform2fv(this.addr,e),Hi(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Oi(t,e))return;i.uniform3fv(this.addr,e),Hi(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;i.uniform4fv(this.addr,e),Hi(t,e)}}function qb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Oi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Hi(t,e)}else{if(Oi(t,n))return;gv.set(n),i.uniformMatrix2fv(this.addr,!1,gv),Hi(t,n)}}function Xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Oi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Hi(t,e)}else{if(Oi(t,n))return;mv.set(n),i.uniformMatrix3fv(this.addr,!1,mv),Hi(t,n)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Oi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Hi(t,e)}else{if(Oi(t,n))return;pv.set(n),i.uniformMatrix4fv(this.addr,!1,pv),Hi(t,n)}}function Kb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;i.uniform2iv(this.addr,e),Hi(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Oi(t,e))return;i.uniform3iv(this.addr,e),Hi(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;i.uniform4iv(this.addr,e),Hi(t,e)}}function Qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Oi(t,e))return;i.uniform2uiv(this.addr,e),Hi(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Oi(t,e))return;i.uniform3uiv(this.addr,e),Hi(t,e)}}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Oi(t,e))return;i.uniform4uiv(this.addr,e),Hi(t,e)}}function n3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hv.compareFunction=z0,s=hv):s=Cv,t.setTexture2D(e||s,r)}function i3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Lv,r)}function r3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Iv,r)}function s3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Pv,r)}function a3(i){switch(i){case 5126:return Hb;case 35664:return Vb;case 35665:return Gb;case 35666:return Wb;case 35674:return qb;case 35675:return Xb;case 35676:return Zb;case 5124:case 35670:return Kb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Jb;case 5125:return Qb;case 36294:return jb;case 36295:return e3;case 36296:return t3;case 35678:case 36198:case 36298:case 36306:case 35682:return n3;case 35679:case 36299:case 36307:return i3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return s3}}function o3(i,e){i.uniform1fv(this.addr,e)}function l3(i,e){let t=Gl(e,this.size,2);i.uniform2fv(this.addr,t)}function c3(i,e){let t=Gl(e,this.size,3);i.uniform3fv(this.addr,t)}function u3(i,e){let t=Gl(e,this.size,4);i.uniform4fv(this.addr,t)}function h3(i,e){let t=Gl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function f3(i,e){let t=Gl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d3(i,e){let t=Gl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p3(i,e){i.uniform1iv(this.addr,e)}function m3(i,e){i.uniform2iv(this.addr,e)}function g3(i,e){i.uniform3iv(this.addr,e)}function v3(i,e){i.uniform4iv(this.addr,e)}function x3(i,e){i.uniform1uiv(this.addr,e)}function y3(i,e){i.uniform2uiv(this.addr,e)}function _3(i,e){i.uniform3uiv(this.addr,e)}function M3(i,e){i.uniform4uiv(this.addr,e)}function b3(i,e,t){let n=this.cache,r=e.length,s=ld(t,r);Oi(n,s)||(i.uniform1iv(this.addr,s),Hi(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Cv,s[a])}function S3(i,e,t){let n=this.cache,r=e.length,s=ld(t,r);Oi(n,s)||(i.uniform1iv(this.addr,s),Hi(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Lv,s[a])}function w3(i,e,t){let n=this.cache,r=e.length,s=ld(t,r);Oi(n,s)||(i.uniform1iv(this.addr,s),Hi(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Iv,s[a])}function E3(i,e,t){let n=this.cache,r=e.length,s=ld(t,r);Oi(n,s)||(i.uniform1iv(this.addr,s),Hi(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Pv,s[a])}function T3(i){switch(i){case 5126:return o3;case 35664:return l3;case 35665:return c3;case 35666:return u3;case 35674:return h3;case 35675:return f3;case 35676:return d3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return g3;case 35669:case 35673:return v3;case 5125:return x3;case 36294:return y3;case 36295:return _3;case 36296:return M3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return E3}}var Y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a3(t.type)}},$0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T3(t.type)}},J0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},K0=/(\w+)(\])?(\[|\.)?/g;function vv(i,e){i.seq.push(e),i.map[e.id]=e}function A3(i,e,t){let n=i.name,r=n.length;for(K0.lastIndex=0;;){let s=K0.exec(n),a=K0.lastIndex,o=s[1],c=s[2]==="]",d=s[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===r){vv(t,d===void 0?new Y0(o,i,e):new $0(o,i,e));break}else{let v=t.map[o];v===void 0&&(v=new J0(o),vv(t,v)),t=v}}}var Vl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);A3(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R3=37297,C3=0;function P3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yv=new Pn;function L3(i){Gn._getMatrix(yv,Gn.workingColorSpace,i);let e=`mat3( ${yv.elements.map(t=>t.toFixed(4))} )`;switch(Gn.getTransfer(i)){case zc:return[e,"LinearTransferOETF"];case jn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _v(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+P3(i.getShaderSource(e),a)}else return r}function I3(i,e){let t=L3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F3(i,e){let t;switch(e){case vf:t="Linear";break;case xf:t="Reinhard";break;case yf:t="Cineon";break;case _f:t="ACESFilmic";break;case Mf:t="AgX";break;case kl:t="Neutral";break;case k1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ad=new ae;function D3(){Gn.getLuminanceCoefficients(ad);let i=ad.x.toFixed(4),e=ad.y.toFixed(4),t=ad.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hu).join(`
`)}function U3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hu(i){return i!==""}function Mv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Q0(i){return i.replace(N3,O3)}var B3=new Map;function O3(i,e){let t=Dn[e];if(t===void 0){let n=B3.get(e);if(n!==void 0)t=Dn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Q0(t)}var H3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sv(i){return i.replace(H3,V3)}function V3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function G3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===y0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gs&&(e="SHADOWMAP_TYPE_VSM"),e}function W3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ko:case No:e="ENVMAP_TYPE_CUBE";break;case ru:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===No&&(e="ENVMAP_MODE_REFRACTION"),e}function X3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case S0:e="ENVMAP_BLENDING_MULTIPLY";break;case z1:e="ENVMAP_BLENDING_MIX";break;case U1:e="ENVMAP_BLENDING_ADD";break}return e}function Z3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K3(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=G3(t),d=W3(t),u=q3(t),v=X3(t),x=Z3(t),M=z3(t),S=U3(s),A=r.createProgram(),y,f,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(hu).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(hu).join(`
`),f.length>0&&(f+=`
`)):(y=[wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hu).join(`
`),f=[wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==As?"#define TONE_MAPPING":"",t.toneMapping!==As?Dn.tonemapping_pars_fragment:"",t.toneMapping!==As?F3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dn.colorspace_pars_fragment,I3("linearToOutputTexel",t.outputColorSpace),D3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hu).join(`
`)),a=Q0(a),a=Mv(a,t),a=bv(a,t),o=Q0(o),o=Mv(o,t),o=bv(o,t),a=Sv(a),o=Sv(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let z=k+y+a,D=k+f+o,j=xv(r,r.VERTEX_SHADER,z),W=xv(r,r.FRAGMENT_SHADER,D);r.attachShader(A,j),r.attachShader(A,W),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function q(V){if(i.debug.checkShaderErrors){let _e=r.getProgramInfoLog(A).trim(),ue=r.getShaderInfoLog(j).trim(),ce=r.getShaderInfoLog(W).trim(),Z=!0,me=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,j,W);else{let Ve=_v(r,j,"vertex"),xe=_v(r,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+_e+`
`+Ve+`
`+xe)}else _e!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_e):(ue===""||ce==="")&&(me=!1);me&&(V.diagnostics={runnable:Z,programLog:_e,vertexShader:{log:ue,prefix:y},fragmentShader:{log:ce,prefix:f}})}r.deleteShader(j),r.deleteShader(W),K=new Vl(r,A),I=k3(r,A)}let K;this.getUniforms=function(){return K===void 0&&q(this),K};let I;this.getAttributes=function(){return I===void 0&&q(this),I};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(A,R3)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C3++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=j,this.fragmentShader=W,this}var Y3=0,j0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new em(e),t.set(e,n)),n}},em=class{constructor(e){this.id=Y3++,this.code=e,this.usedTimes=0}};function $3(i,e,t,n,r,s,a){let o=new Pl,c=new j0,d=new Set,u=[],v=r.logarithmicDepthBuffer,x=r.vertexTextures,M=r.precision,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(I){return d.add(I),I===0?"uv":`uv${I}`}function y(I,R,V,_e,ue){let ce=_e.fog,Z=ue.geometry,me=I.isMeshStandardMaterial?_e.environment:null,Ve=(I.isMeshStandardMaterial?t:e).get(I.envMap||me),xe=Ve&&Ve.mapping===ru?Ve.image.height:null,nt=S[I.type];I.precision!==null&&(M=r.getMaxPrecision(I.precision),M!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",M,"instead."));let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,qe=pt!==void 0?pt.length:0,fn=0;Z.morphAttributes.position!==void 0&&(fn=1),Z.morphAttributes.normal!==void 0&&(fn=2),Z.morphAttributes.color!==void 0&&(fn=3);let an,Pe,Je,Mt;if(nt){let En=qs[nt];an=En.vertexShader,Pe=En.fragmentShader}else an=I.vertexShader,Pe=I.fragmentShader,c.update(I),Je=c.getVertexShaderID(I),Mt=c.getFragmentShaderID(I);let Ye=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),Qt=ue.isInstancedMesh===!0,Zt=ue.isBatchedMesh===!0,Ne=!!I.map,oe=!!I.matcap,ye=!!Ve,N=!!I.aoMap,Et=!!I.lightMap,Xe=!!I.bumpMap,At=!!I.normalMap,ut=!!I.displacementMap,pn=!!I.emissiveMap,zt=!!I.metalnessMap,B=!!I.roughnessMap,L=I.anisotropy>0,fe=I.clearcoat>0,Ae=I.dispersion>0,Be=I.iridescence>0,Ue=I.sheen>0,bt=I.transmission>0,yt=L&&!!I.anisotropyMap,St=fe&&!!I.clearcoatMap,We=fe&&!!I.clearcoatNormalMap,J=fe&&!!I.clearcoatRoughnessMap,ht=Be&&!!I.iridescenceMap,vt=Be&&!!I.iridescenceThicknessMap,rt=Ue&&!!I.sheenColorMap,Pt=Ue&&!!I.sheenRoughnessMap,vn=!!I.specularMap,lt=!!I.specularColorMap,Tn=!!I.specularIntensityMap,ee=bt&&!!I.transmissionMap,xt=bt&&!!I.thicknessMap,Ee=!!I.gradientMap,Ie=!!I.alphaMap,wt=I.alphaTest>0,ot=!!I.alphaHash,xn=!!I.extensions,qn=As;I.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(qn=i.toneMapping);let Yn={shaderID:nt,shaderType:I.type,shaderName:I.name,vertexShader:an,fragmentShader:Pe,defines:I.defines,customVertexShaderID:Je,customFragmentShaderID:Mt,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:M,batching:Zt,batchingColor:Zt&&ue._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&ue.instanceColor!==null,instancingMorph:Qt&&ue.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:Ye===null?i.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Lo,alphaToCoverage:!!I.alphaToCoverage,map:Ne,matcap:oe,envMap:ye,envMapMode:ye&&Ve.mapping,envMapCubeUVHeight:xe,aoMap:N,lightMap:Et,bumpMap:Xe,normalMap:At,displacementMap:x&&ut,emissiveMap:pn,normalMapObjectSpace:At&&I.normalMapType===V1,normalMapTangentSpace:At&&I.normalMapType===H1,metalnessMap:zt,roughnessMap:B,anisotropy:L,anisotropyMap:yt,clearcoat:fe,clearcoatMap:St,clearcoatNormalMap:We,clearcoatRoughnessMap:J,dispersion:Ae,iridescence:Be,iridescenceMap:ht,iridescenceThicknessMap:vt,sheen:Ue,sheenColorMap:rt,sheenRoughnessMap:Pt,specularMap:vn,specularColorMap:lt,specularIntensityMap:Tn,transmission:bt,transmissionMap:ee,thicknessMap:xt,gradientMap:Ee,opaque:I.transparent===!1&&I.blending===Ro&&I.alphaToCoverage===!1,alphaMap:Ie,alphaTest:wt,alphaHash:ot,combine:I.combine,mapUv:Ne&&A(I.map.channel),aoMapUv:N&&A(I.aoMap.channel),lightMapUv:Et&&A(I.lightMap.channel),bumpMapUv:Xe&&A(I.bumpMap.channel),normalMapUv:At&&A(I.normalMap.channel),displacementMapUv:ut&&A(I.displacementMap.channel),emissiveMapUv:pn&&A(I.emissiveMap.channel),metalnessMapUv:zt&&A(I.metalnessMap.channel),roughnessMapUv:B&&A(I.roughnessMap.channel),anisotropyMapUv:yt&&A(I.anisotropyMap.channel),clearcoatMapUv:St&&A(I.clearcoatMap.channel),clearcoatNormalMapUv:We&&A(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&A(I.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&A(I.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&A(I.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&A(I.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&A(I.sheenRoughnessMap.channel),specularMapUv:vn&&A(I.specularMap.channel),specularColorMapUv:lt&&A(I.specularColorMap.channel),specularIntensityMapUv:Tn&&A(I.specularIntensityMap.channel),transmissionMapUv:ee&&A(I.transmissionMap.channel),thicknessMapUv:xt&&A(I.thicknessMap.channel),alphaMapUv:Ie&&A(I.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||L),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:ue.isPoints===!0&&!!Z.attributes.uv&&(Ne||Ie),fog:!!ce,useFog:I.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:qt,skinning:ue.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:qe,morphTextureStride:fn,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:qn,decodeVideoTexture:Ne&&I.map.isVideoTexture===!0&&Gn.getTransfer(I.map.colorSpace)===jn,decodeVideoTextureEmissive:pn&&I.emissiveMap.isVideoTexture===!0&&Gn.getTransfer(I.emissiveMap.colorSpace)===jn,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===gi,flipSided:I.side===Li,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:xn&&I.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xn&&I.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Yn.vertexUv1s=d.has(1),Yn.vertexUv2s=d.has(2),Yn.vertexUv3s=d.has(3),d.clear(),Yn}function f(I){let R=[];if(I.shaderID?R.push(I.shaderID):(R.push(I.customVertexShaderID),R.push(I.customFragmentShaderID)),I.defines!==void 0)for(let V in I.defines)R.push(V),R.push(I.defines[V]);return I.isRawShaderMaterial===!1&&(k(R,I),z(R,I),R.push(i.outputColorSpace)),R.push(I.customProgramCacheKey),R.join()}function k(I,R){I.push(R.precision),I.push(R.outputColorSpace),I.push(R.envMapMode),I.push(R.envMapCubeUVHeight),I.push(R.mapUv),I.push(R.alphaMapUv),I.push(R.lightMapUv),I.push(R.aoMapUv),I.push(R.bumpMapUv),I.push(R.normalMapUv),I.push(R.displacementMapUv),I.push(R.emissiveMapUv),I.push(R.metalnessMapUv),I.push(R.roughnessMapUv),I.push(R.anisotropyMapUv),I.push(R.clearcoatMapUv),I.push(R.clearcoatNormalMapUv),I.push(R.clearcoatRoughnessMapUv),I.push(R.iridescenceMapUv),I.push(R.iridescenceThicknessMapUv),I.push(R.sheenColorMapUv),I.push(R.sheenRoughnessMapUv),I.push(R.specularMapUv),I.push(R.specularColorMapUv),I.push(R.specularIntensityMapUv),I.push(R.transmissionMapUv),I.push(R.thicknessMapUv),I.push(R.combine),I.push(R.fogExp2),I.push(R.sizeAttenuation),I.push(R.morphTargetsCount),I.push(R.morphAttributeCount),I.push(R.numDirLights),I.push(R.numPointLights),I.push(R.numSpotLights),I.push(R.numSpotLightMaps),I.push(R.numHemiLights),I.push(R.numRectAreaLights),I.push(R.numDirLightShadows),I.push(R.numPointLightShadows),I.push(R.numSpotLightShadows),I.push(R.numSpotLightShadowsWithMaps),I.push(R.numLightProbes),I.push(R.shadowMapType),I.push(R.toneMapping),I.push(R.numClippingPlanes),I.push(R.numClipIntersection),I.push(R.depthPacking)}function z(I,R){o.disableAll(),R.supportsVertexTextures&&o.enable(0),R.instancing&&o.enable(1),R.instancingColor&&o.enable(2),R.instancingMorph&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),R.dispersion&&o.enable(20),R.batchingColor&&o.enable(21),I.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reverseDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),I.push(o.mask)}function D(I){let R=S[I.type],V;if(R){let _e=qs[R];V=ba.clone(_e.uniforms)}else V=I.uniforms;return V}function j(I,R){let V;for(let _e=0,ue=u.length;_e<ue;_e++){let ce=u[_e];if(ce.cacheKey===R){V=ce,++V.usedTimes;break}}return V===void 0&&(V=new K3(i,R,I,s),u.push(V)),V}function W(I){if(--I.usedTimes===0){let R=u.indexOf(I);u[R]=u[u.length-1],u.pop(),I.destroy()}}function q(I){c.remove(I)}function K(){c.dispose()}return{getParameters:y,getProgramCacheKey:f,getUniforms:D,acquireProgram:j,releaseProgram:W,releaseShaderCache:q,programs:u,dispose:K}}function J3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ev(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tv(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(v,x,M,S,A,y){let f=i[e];return f===void 0?(f={id:v.id,object:v,geometry:x,material:M,groupOrder:S,renderOrder:v.renderOrder,z:A,group:y},i[e]=f):(f.id=v.id,f.object=v,f.geometry=x,f.material=M,f.groupOrder=S,f.renderOrder=v.renderOrder,f.z=A,f.group=y),e++,f}function o(v,x,M,S,A,y){let f=a(v,x,M,S,A,y);M.transmission>0?n.push(f):M.transparent===!0?r.push(f):t.push(f)}function c(v,x,M,S,A,y){let f=a(v,x,M,S,A,y);M.transmission>0?n.unshift(f):M.transparent===!0?r.unshift(f):t.unshift(f)}function d(v,x){t.length>1&&t.sort(v||Q3),n.length>1&&n.sort(x||Ev),r.length>1&&r.sort(x||Ev)}function u(){for(let v=e,x=i.length;v<x;v++){let M=i[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:d}}function j3(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Tv,i.set(n,[a])):r>=s.length?(a=new Tv,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function eS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ae,color:new wn};break;case"SpotLight":t={position:new ae,direction:new ae,color:new wn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new wn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new wn,groundColor:new wn};break;case"RectAreaLight":t={color:new wn,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function tS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nS=0;function iS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rS(i){let e=new eS,t=tS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new ae);let r=new ae,s=new ai,a=new ai;function o(d){let u=0,v=0,x=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let M=0,S=0,A=0,y=0,f=0,k=0,z=0,D=0,j=0,W=0,q=0;d.sort(iS);for(let I=0,R=d.length;I<R;I++){let V=d[I],_e=V.color,ue=V.intensity,ce=V.distance,Z=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=_e.r*ue,v+=_e.g*ue,x+=_e.b*ue;else if(V.isLightProbe){for(let me=0;me<9;me++)n.probe[me].addScaledVector(V.sh.coefficients[me],ue);q++}else if(V.isDirectionalLight){let me=e.get(V);if(me.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Ve=V.shadow,xe=t.get(V);xe.shadowIntensity=Ve.intensity,xe.shadowBias=Ve.bias,xe.shadowNormalBias=Ve.normalBias,xe.shadowRadius=Ve.radius,xe.shadowMapSize=Ve.mapSize,n.directionalShadow[M]=xe,n.directionalShadowMap[M]=Z,n.directionalShadowMatrix[M]=V.shadow.matrix,k++}n.directional[M]=me,M++}else if(V.isSpotLight){let me=e.get(V);me.position.setFromMatrixPosition(V.matrixWorld),me.color.copy(_e).multiplyScalar(ue),me.distance=ce,me.coneCos=Math.cos(V.angle),me.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),me.decay=V.decay,n.spot[A]=me;let Ve=V.shadow;if(V.map&&(n.spotLightMap[j]=V.map,j++,Ve.updateMatrices(V),V.castShadow&&W++),n.spotLightMatrix[A]=Ve.matrix,V.castShadow){let xe=t.get(V);xe.shadowIntensity=Ve.intensity,xe.shadowBias=Ve.bias,xe.shadowNormalBias=Ve.normalBias,xe.shadowRadius=Ve.radius,xe.shadowMapSize=Ve.mapSize,n.spotShadow[A]=xe,n.spotShadowMap[A]=Z,D++}A++}else if(V.isRectAreaLight){let me=e.get(V);me.color.copy(_e).multiplyScalar(ue),me.halfWidth.set(V.width*.5,0,0),me.halfHeight.set(0,V.height*.5,0),n.rectArea[y]=me,y++}else if(V.isPointLight){let me=e.get(V);if(me.color.copy(V.color).multiplyScalar(V.intensity),me.distance=V.distance,me.decay=V.decay,V.castShadow){let Ve=V.shadow,xe=t.get(V);xe.shadowIntensity=Ve.intensity,xe.shadowBias=Ve.bias,xe.shadowNormalBias=Ve.normalBias,xe.shadowRadius=Ve.radius,xe.shadowMapSize=Ve.mapSize,xe.shadowCameraNear=Ve.camera.near,xe.shadowCameraFar=Ve.camera.far,n.pointShadow[S]=xe,n.pointShadowMap[S]=Z,n.pointShadowMatrix[S]=V.shadow.matrix,z++}n.point[S]=me,S++}else if(V.isHemisphereLight){let me=e.get(V);me.skyColor.copy(V.color).multiplyScalar(ue),me.groundColor.copy(V.groundColor).multiplyScalar(ue),n.hemi[f]=me,f++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=v,n.ambient[2]=x;let K=n.hash;(K.directionalLength!==M||K.pointLength!==S||K.spotLength!==A||K.rectAreaLength!==y||K.hemiLength!==f||K.numDirectionalShadows!==k||K.numPointShadows!==z||K.numSpotShadows!==D||K.numSpotMaps!==j||K.numLightProbes!==q)&&(n.directional.length=M,n.spot.length=A,n.rectArea.length=y,n.point.length=S,n.hemi.length=f,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=z,n.pointShadowMap.length=z,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=z,n.spotLightMatrix.length=D+j-W,n.spotLightMap.length=j,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=q,K.directionalLength=M,K.pointLength=S,K.spotLength=A,K.rectAreaLength=y,K.hemiLength=f,K.numDirectionalShadows=k,K.numPointShadows=z,K.numSpotShadows=D,K.numSpotMaps=j,K.numLightProbes=q,n.version=nS++)}function c(d,u){let v=0,x=0,M=0,S=0,A=0,y=u.matrixWorldInverse;for(let f=0,k=d.length;f<k;f++){let z=d[f];if(z.isDirectionalLight){let D=n.directional[v];D.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(y),v++}else if(z.isSpotLight){let D=n.spot[M];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(z.matrixWorld),r.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(y),M++}else if(z.isRectAreaLight){let D=n.rectArea[S];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),a.identity(),s.copy(z.matrixWorld),s.premultiply(y),a.extractRotation(s),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),S++}else if(z.isPointLight){let D=n.point[x];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),x++}else if(z.isHemisphereLight){let D=n.hemi[A];D.direction.setFromMatrixPosition(z.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:o,setupView:c,state:n}}function Av(i){let e=new rS(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function sS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Av(i),e.set(r,[o])):s>=a.length?(o=new Av(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oS=`uniform sampler2D shadow_pass;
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
}`;function lS(i,e,t){let n=new Gc,r=new tt,s=new tt,a=new Wn,o=new Jh({depthPacking:O1}),c=new Qh,d={},u=t.maxTextureSize,v={[os]:Li,[Li]:os,[gi]:gi},x=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:aS,fragmentShader:oS}),M=x.clone();M.defines.HORIZONTAL_PASS=1;let S=new ti;S.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Fn(S,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=y0;let f=this.type;this.render=function(W,q,K){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||W.length===0)return;let I=i.getRenderTarget(),R=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),_e=i.state;_e.setBlending(Qr),_e.buffers.color.setClear(1,1,1,1),_e.buffers.depth.setTest(!0),_e.setScissorTest(!1);let ue=f!==Gs&&this.type===Gs,ce=f===Gs&&this.type!==Gs;for(let Z=0,me=W.length;Z<me;Z++){let Ve=W[Z],xe=Ve.shadow;if(xe===void 0){console.warn("THREE.WebGLShadowMap:",Ve,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;r.copy(xe.mapSize);let nt=xe.getFrameExtents();if(r.multiply(nt),s.copy(xe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,xe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,xe.mapSize.y=s.y)),xe.map===null||ue===!0||ce===!0){let qe=this.type!==Gs?{minFilter:gr,magFilter:gr}:{};xe.map!==null&&xe.map.dispose(),xe.map=new di(r.x,r.y,qe),xe.map.texture.name=Ve.name+".shadowMap",xe.camera.updateProjectionMatrix()}i.setRenderTarget(xe.map),i.clear();let pt=xe.getViewportCount();for(let qe=0;qe<pt;qe++){let fn=xe.getViewport(qe);a.set(s.x*fn.x,s.y*fn.y,s.x*fn.z,s.y*fn.w),_e.viewport(a),xe.updateMatrices(Ve,qe),n=xe.getFrustum(),D(q,K,xe.camera,Ve,this.type)}xe.isPointLightShadow!==!0&&this.type===Gs&&k(xe,K),xe.needsUpdate=!1}f=this.type,y.needsUpdate=!1,i.setRenderTarget(I,R,V)};function k(W,q){let K=e.update(A);x.defines.VSM_SAMPLES!==W.blurSamples&&(x.defines.VSM_SAMPLES=W.blurSamples,M.defines.VSM_SAMPLES=W.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new di(r.x,r.y)),x.uniforms.shadow_pass.value=W.map.texture,x.uniforms.resolution.value=W.mapSize,x.uniforms.radius.value=W.radius,i.setRenderTarget(W.mapPass),i.clear(),i.renderBufferDirect(q,null,K,x,A,null),M.uniforms.shadow_pass.value=W.mapPass.texture,M.uniforms.resolution.value=W.mapSize,M.uniforms.radius.value=W.radius,i.setRenderTarget(W.map),i.clear(),i.renderBufferDirect(q,null,K,M,A,null)}function z(W,q,K,I){let R=null,V=K.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(V!==void 0)R=V;else if(R=K.isPointLight===!0?c:o,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0){let _e=R.uuid,ue=q.uuid,ce=d[_e];ce===void 0&&(ce={},d[_e]=ce);let Z=ce[ue];Z===void 0&&(Z=R.clone(),ce[ue]=Z,q.addEventListener("dispose",j)),R=Z}if(R.visible=q.visible,R.wireframe=q.wireframe,I===Gs?R.side=q.shadowSide!==null?q.shadowSide:q.side:R.side=q.shadowSide!==null?q.shadowSide:v[q.side],R.alphaMap=q.alphaMap,R.alphaTest=q.alphaTest,R.map=q.map,R.clipShadows=q.clipShadows,R.clippingPlanes=q.clippingPlanes,R.clipIntersection=q.clipIntersection,R.displacementMap=q.displacementMap,R.displacementScale=q.displacementScale,R.displacementBias=q.displacementBias,R.wireframeLinewidth=q.wireframeLinewidth,R.linewidth=q.linewidth,K.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let _e=i.properties.get(R);_e.light=K}return R}function D(W,q,K,I,R){if(W.visible===!1)return;if(W.layers.test(q.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&R===Gs)&&(!W.frustumCulled||n.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,W.matrixWorld);let ue=e.update(W),ce=W.material;if(Array.isArray(ce)){let Z=ue.groups;for(let me=0,Ve=Z.length;me<Ve;me++){let xe=Z[me],nt=ce[xe.materialIndex];if(nt&&nt.visible){let pt=z(W,nt,I,R);W.onBeforeShadow(i,W,q,K,ue,pt,xe),i.renderBufferDirect(K,null,ue,pt,W,xe),W.onAfterShadow(i,W,q,K,ue,pt,xe)}}}else if(ce.visible){let Z=z(W,ce,I,R);W.onBeforeShadow(i,W,q,K,ue,Z,null),i.renderBufferDirect(K,null,ue,Z,W,null),W.onAfterShadow(i,W,q,K,ue,Z,null)}}let _e=W.children;for(let ue=0,ce=_e.length;ue<ce;ue++)D(_e[ue],q,K,I,R)}function j(W){W.target.removeEventListener("dispose",j);for(let K in d){let I=d[K],R=W.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}var cS={[uf]:hf,[ff]:mf,[df]:gf,[Co]:pf,[hf]:uf,[mf]:ff,[gf]:df,[pf]:Co};function uS(i,e){function t(){let ee=!1,xt=new Wn,Ee=null,Ie=new Wn(0,0,0,0);return{setMask:function(wt){Ee!==wt&&!ee&&(i.colorMask(wt,wt,wt,wt),Ee=wt)},setLocked:function(wt){ee=wt},setClear:function(wt,ot,xn,qn,Yn){Yn===!0&&(wt*=qn,ot*=qn,xn*=qn),xt.set(wt,ot,xn,qn),Ie.equals(xt)===!1&&(i.clearColor(wt,ot,xn,qn),Ie.copy(xt))},reset:function(){ee=!1,Ee=null,Ie.set(-1,0,0,0)}}}function n(){let ee=!1,xt=!1,Ee=null,Ie=null,wt=null;return{setReversed:function(ot){if(xt!==ot){let xn=e.get("EXT_clip_control");xt?xn.clipControlEXT(xn.LOWER_LEFT_EXT,xn.ZERO_TO_ONE_EXT):xn.clipControlEXT(xn.LOWER_LEFT_EXT,xn.NEGATIVE_ONE_TO_ONE_EXT);let qn=wt;wt=null,this.setClear(qn)}xt=ot},getReversed:function(){return xt},setTest:function(ot){ot?Ye(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(ot){Ee!==ot&&!ee&&(i.depthMask(ot),Ee=ot)},setFunc:function(ot){if(xt&&(ot=cS[ot]),Ie!==ot){switch(ot){case uf:i.depthFunc(i.NEVER);break;case hf:i.depthFunc(i.ALWAYS);break;case ff:i.depthFunc(i.LESS);break;case Co:i.depthFunc(i.LEQUAL);break;case df:i.depthFunc(i.EQUAL);break;case pf:i.depthFunc(i.GEQUAL);break;case mf:i.depthFunc(i.GREATER);break;case gf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=ot}},setLocked:function(ot){ee=ot},setClear:function(ot){wt!==ot&&(xt&&(ot=1-ot),i.clearDepth(ot),wt=ot)},reset:function(){ee=!1,Ee=null,Ie=null,wt=null,xt=!1}}}function r(){let ee=!1,xt=null,Ee=null,Ie=null,wt=null,ot=null,xn=null,qn=null,Yn=null;return{setTest:function(En){ee||(En?Ye(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(En){xt!==En&&!ee&&(i.stencilMask(En),xt=En)},setFunc:function(En,Ln,Di){(Ee!==En||Ie!==Ln||wt!==Di)&&(i.stencilFunc(En,Ln,Di),Ee=En,Ie=Ln,wt=Di)},setOp:function(En,Ln,Di){(ot!==En||xn!==Ln||qn!==Di)&&(i.stencilOp(En,Ln,Di),ot=En,xn=Ln,qn=Di)},setLocked:function(En){ee=En},setClear:function(En){Yn!==En&&(i.clearStencil(En),Yn=En)},reset:function(){ee=!1,xt=null,Ee=null,Ie=null,wt=null,ot=null,xn=null,qn=null,Yn=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,d=new WeakMap,u={},v={},x=new WeakMap,M=[],S=null,A=!1,y=null,f=null,k=null,z=null,D=null,j=null,W=null,q=new wn(0,0,0),K=0,I=!1,R=null,V=null,_e=null,ue=null,ce=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),me=!1,Ve=0,xe=i.getParameter(i.VERSION);xe.indexOf("WebGL")!==-1?(Ve=parseFloat(/^WebGL (\d)/.exec(xe)[1]),me=Ve>=1):xe.indexOf("OpenGL ES")!==-1&&(Ve=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),me=Ve>=2);let nt=null,pt={},qe=i.getParameter(i.SCISSOR_BOX),fn=i.getParameter(i.VIEWPORT),an=new Wn().fromArray(qe),Pe=new Wn().fromArray(fn);function Je(ee,xt,Ee,Ie){let wt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(ee,ot),i.texParameteri(ee,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ee,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xn=0;xn<Ee;xn++)ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(xt+xn,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return ot}let Mt={};Mt[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ye(i.DEPTH_TEST),a.setFunc(Co),Xe(!1),At(x0),Ye(i.CULL_FACE),N(Qr);function Ye(ee){u[ee]!==!0&&(i.enable(ee),u[ee]=!0)}function qt(ee){u[ee]!==!1&&(i.disable(ee),u[ee]=!1)}function Qt(ee,xt){return v[ee]!==xt?(i.bindFramebuffer(ee,xt),v[ee]=xt,ee===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=xt),ee===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Zt(ee,xt){let Ee=M,Ie=!1;if(ee){Ee=x.get(xt),Ee===void 0&&(Ee=[],x.set(xt,Ee));let wt=ee.textures;if(Ee.length!==wt.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,xn=wt.length;ot<xn;ot++)Ee[ot]=i.COLOR_ATTACHMENT0+ot;Ee.length=wt.length,Ie=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Ee)}function Ne(ee){return S!==ee?(i.useProgram(ee),S=ee,!0):!1}let oe={[Hs]:i.FUNC_ADD,[y1]:i.FUNC_SUBTRACT,[_1]:i.FUNC_REVERSE_SUBTRACT};oe[M1]=i.MIN,oe[b1]=i.MAX;let ye={[S1]:i.ZERO,[Ma]:i.ONE,[w1]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[P1]:i.SRC_ALPHA_SATURATE,[R1]:i.DST_COLOR,[T1]:i.DST_ALPHA,[E1]:i.ONE_MINUS_SRC_COLOR,[Es]:i.ONE_MINUS_SRC_ALPHA,[C1]:i.ONE_MINUS_DST_COLOR,[A1]:i.ONE_MINUS_DST_ALPHA,[L1]:i.CONSTANT_COLOR,[I1]:i.ONE_MINUS_CONSTANT_COLOR,[F1]:i.CONSTANT_ALPHA,[D1]:i.ONE_MINUS_CONSTANT_ALPHA};function N(ee,xt,Ee,Ie,wt,ot,xn,qn,Yn,En){if(ee===Qr){A===!0&&(qt(i.BLEND),A=!1);return}if(A===!1&&(Ye(i.BLEND),A=!0),ee!==ro){if(ee!==y||En!==I){if((f!==Hs||D!==Hs)&&(i.blendEquation(i.FUNC_ADD),f=Hs,D=Hs),En)switch(ee){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case M0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case b0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case M0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case b0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}k=null,z=null,j=null,W=null,q.set(0,0,0),K=0,y=ee,I=En}return}wt=wt||xt,ot=ot||Ee,xn=xn||Ie,(xt!==f||wt!==D)&&(i.blendEquationSeparate(oe[xt],oe[wt]),f=xt,D=wt),(Ee!==k||Ie!==z||ot!==j||xn!==W)&&(i.blendFuncSeparate(ye[Ee],ye[Ie],ye[ot],ye[xn]),k=Ee,z=Ie,j=ot,W=xn),(qn.equals(q)===!1||Yn!==K)&&(i.blendColor(qn.r,qn.g,qn.b,Yn),q.copy(qn),K=Yn),y=ee,I=!1}function Et(ee,xt){ee.side===gi?qt(i.CULL_FACE):Ye(i.CULL_FACE);let Ee=ee.side===Li;xt&&(Ee=!Ee),Xe(Ee),ee.blending===Ro&&ee.transparent===!1?N(Qr):N(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),a.setFunc(ee.depthFunc),a.setTest(ee.depthTest),a.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let Ie=ee.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(ee.stencilWriteMask),o.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),o.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),pn(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?Ye(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(ee){R!==ee&&(ee?i.frontFace(i.CW):i.frontFace(i.CCW),R=ee)}function At(ee){ee!==v1?(Ye(i.CULL_FACE),ee!==V&&(ee===x0?i.cullFace(i.BACK):ee===x1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),V=ee}function ut(ee){ee!==_e&&(me&&i.lineWidth(ee),_e=ee)}function pn(ee,xt,Ee){ee?(Ye(i.POLYGON_OFFSET_FILL),(ue!==xt||ce!==Ee)&&(i.polygonOffset(xt,Ee),ue=xt,ce=Ee)):qt(i.POLYGON_OFFSET_FILL)}function zt(ee){ee?Ye(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function B(ee){ee===void 0&&(ee=i.TEXTURE0+Z-1),nt!==ee&&(i.activeTexture(ee),nt=ee)}function L(ee,xt,Ee){Ee===void 0&&(nt===null?Ee=i.TEXTURE0+Z-1:Ee=nt);let Ie=pt[Ee];Ie===void 0&&(Ie={type:void 0,texture:void 0},pt[Ee]=Ie),(Ie.type!==ee||Ie.texture!==xt)&&(nt!==Ee&&(i.activeTexture(Ee),nt=Ee),i.bindTexture(ee,xt||Mt[ee]),Ie.type=ee,Ie.texture=xt)}function fe(){let ee=pt[nt];ee!==void 0&&ee.type!==void 0&&(i.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ue(){try{i.texSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ht(){try{i.texImage2D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function vt(){try{i.texImage3D.apply(i,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function rt(ee){an.equals(ee)===!1&&(i.scissor(ee.x,ee.y,ee.z,ee.w),an.copy(ee))}function Pt(ee){Pe.equals(ee)===!1&&(i.viewport(ee.x,ee.y,ee.z,ee.w),Pe.copy(ee))}function vn(ee,xt){let Ee=d.get(xt);Ee===void 0&&(Ee=new WeakMap,d.set(xt,Ee));let Ie=Ee.get(ee);Ie===void 0&&(Ie=i.getUniformBlockIndex(xt,ee.name),Ee.set(ee,Ie))}function lt(ee,xt){let Ie=d.get(xt).get(ee);c.get(xt)!==Ie&&(i.uniformBlockBinding(xt,Ie,ee.__bindingPointIndex),c.set(xt,Ie))}function Tn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,pt={},v={},x=new WeakMap,M=[],S=null,A=!1,y=null,f=null,k=null,z=null,D=null,j=null,W=null,q=new wn(0,0,0),K=0,I=!1,R=null,V=null,_e=null,ue=null,ce=null,an.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ye,disable:qt,bindFramebuffer:Qt,drawBuffers:Zt,useProgram:Ne,setBlending:N,setMaterial:Et,setFlipSided:Xe,setCullFace:At,setLineWidth:ut,setPolygonOffset:pn,setScissorTest:zt,activeTexture:B,bindTexture:L,unbindTexture:fe,compressedTexImage2D:Ae,compressedTexImage3D:Be,texImage2D:ht,texImage3D:vt,updateUBOMapping:vn,uniformBlockBinding:lt,texStorage2D:We,texStorage3D:J,texSubImage2D:Ue,texSubImage3D:bt,compressedTexSubImage2D:yt,compressedTexSubImage3D:St,scissor:rt,viewport:Pt,reset:Tn}}function hS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new tt,u=new WeakMap,v,x=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(B,L){return M?new OffscreenCanvas(B,L):Cl("canvas")}function A(B,L,fe){let Ae=1,Be=zt(B);if((Be.width>fe||Be.height>fe)&&(Ae=fe/Math.max(Be.width,Be.height)),Ae<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ue=Math.floor(Ae*Be.width),bt=Math.floor(Ae*Be.height);v===void 0&&(v=S(Ue,bt));let yt=L?S(Ue,bt):v;return yt.width=Ue,yt.height=bt,yt.getContext("2d").drawImage(B,0,0,Ue,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+Ue+"x"+bt+")."),yt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),B;return B}function y(B){return B.generateMipmaps}function f(B){i.generateMipmap(B)}function k(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function z(B,L,fe,Ae,Be=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ue=L;if(L===i.RED&&(fe===i.FLOAT&&(Ue=i.R32F),fe===i.HALF_FLOAT&&(Ue=i.R16F),fe===i.UNSIGNED_BYTE&&(Ue=i.R8)),L===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ue=i.R8UI),fe===i.UNSIGNED_SHORT&&(Ue=i.R16UI),fe===i.UNSIGNED_INT&&(Ue=i.R32UI),fe===i.BYTE&&(Ue=i.R8I),fe===i.SHORT&&(Ue=i.R16I),fe===i.INT&&(Ue=i.R32I)),L===i.RG&&(fe===i.FLOAT&&(Ue=i.RG32F),fe===i.HALF_FLOAT&&(Ue=i.RG16F),fe===i.UNSIGNED_BYTE&&(Ue=i.RG8)),L===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ue=i.RG8UI),fe===i.UNSIGNED_SHORT&&(Ue=i.RG16UI),fe===i.UNSIGNED_INT&&(Ue=i.RG32UI),fe===i.BYTE&&(Ue=i.RG8I),fe===i.SHORT&&(Ue=i.RG16I),fe===i.INT&&(Ue=i.RG32I)),L===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ue=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(Ue=i.RGB16UI),fe===i.UNSIGNED_INT&&(Ue=i.RGB32UI),fe===i.BYTE&&(Ue=i.RGB8I),fe===i.SHORT&&(Ue=i.RGB16I),fe===i.INT&&(Ue=i.RGB32I)),L===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(Ue=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(Ue=i.RGBA16UI),fe===i.UNSIGNED_INT&&(Ue=i.RGBA32UI),fe===i.BYTE&&(Ue=i.RGBA8I),fe===i.SHORT&&(Ue=i.RGBA16I),fe===i.INT&&(Ue=i.RGBA32I)),L===i.RGB&&fe===i.UNSIGNED_INT_5_9_9_9_REV&&(Ue=i.RGB9_E5),L===i.RGBA){let bt=Be?zc:Gn.getTransfer(Ae);fe===i.FLOAT&&(Ue=i.RGBA32F),fe===i.HALF_FLOAT&&(Ue=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(Ue=bt===jn?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(Ue=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(Ue=i.RGB5_A1)}return(Ue===i.R16F||Ue===i.R32F||Ue===i.RG16F||Ue===i.RG32F||Ue===i.RGBA16F||Ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ue}function D(B,L){let fe;return B?L===null||L===so||L===Bo?fe=i.DEPTH24_STENCIL8:L===cs?fe=i.DEPTH32F_STENCIL8:L===Nl&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===so||L===Bo?fe=i.DEPTH_COMPONENT24:L===cs?fe=i.DEPTH_COMPONENT32F:L===Nl&&(fe=i.DEPTH_COMPONENT16),fe}function j(B,L){return y(B)===!0||B.isFramebufferTexture&&B.minFilter!==gr&&B.minFilter!==fi?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function W(B){let L=B.target;L.removeEventListener("dispose",W),K(L),L.isVideoTexture&&u.delete(L)}function q(B){let L=B.target;L.removeEventListener("dispose",q),R(L)}function K(B){let L=n.get(B);if(L.__webglInit===void 0)return;let fe=B.source,Ae=x.get(fe);if(Ae){let Be=Ae[L.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&I(B),Object.keys(Ae).length===0&&x.delete(fe)}n.remove(B)}function I(B){let L=n.get(B);i.deleteTexture(L.__webglTexture);let fe=B.source,Ae=x.get(fe);delete Ae[L.__cacheKey],a.memory.textures--}function R(B){let L=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Ae=0;Ae<6;Ae++){if(Array.isArray(L.__webglFramebuffer[Ae]))for(let Be=0;Be<L.__webglFramebuffer[Ae].length;Be++)i.deleteFramebuffer(L.__webglFramebuffer[Ae][Be]);else i.deleteFramebuffer(L.__webglFramebuffer[Ae]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Ae])}else{if(Array.isArray(L.__webglFramebuffer))for(let Ae=0;Ae<L.__webglFramebuffer.length;Ae++)i.deleteFramebuffer(L.__webglFramebuffer[Ae]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Ae=0;Ae<L.__webglColorRenderbuffer.length;Ae++)L.__webglColorRenderbuffer[Ae]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Ae]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let fe=B.textures;for(let Ae=0,Be=fe.length;Ae<Be;Ae++){let Ue=n.get(fe[Ae]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(fe[Ae])}n.remove(B)}let V=0;function _e(){V=0}function ue(){let B=V;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),V+=1,B}function ce(B){let L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function Z(B,L){let fe=n.get(B);if(B.isVideoTexture&&ut(B),B.isRenderTargetTexture===!1&&B.version>0&&fe.__version!==B.version){let Ae=B.image;if(Ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(fe,B,L);return}}t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+L)}function me(B,L){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){Pe(fe,B,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+L)}function Ve(B,L){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){Pe(fe,B,L);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+L)}function xe(B,L){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){Je(fe,B,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+L)}let nt={[ga]:i.REPEAT,[Ya]:i.CLAMP_TO_EDGE,[Dh]:i.MIRRORED_REPEAT},pt={[gr]:i.NEAREST,[N1]:i.NEAREST_MIPMAP_NEAREST,[su]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[wf]:i.LINEAR_MIPMAP_NEAREST,[Hr]:i.LINEAR_MIPMAP_LINEAR},qe={[G1]:i.NEVER,[Y1]:i.ALWAYS,[W1]:i.LESS,[z0]:i.LEQUAL,[q1]:i.EQUAL,[K1]:i.GEQUAL,[X1]:i.GREATER,[Z1]:i.NOTEQUAL};function fn(B,L){if(L.type===cs&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===fi||L.magFilter===wf||L.magFilter===su||L.magFilter===Hr||L.minFilter===fi||L.minFilter===wf||L.minFilter===su||L.minFilter===Hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,nt[L.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,nt[L.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,nt[L.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,pt[L.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,pt[L.minFilter]),L.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,qe[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===gr||L.minFilter!==su&&L.minFilter!==Hr||L.type===cs&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function an(B,L){let fe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",W));let Ae=L.source,Be=x.get(Ae);Be===void 0&&(Be={},x.set(Ae,Be));let Ue=ce(L);if(Ue!==B.__cacheKey){Be[Ue]===void 0&&(Be[Ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),Be[Ue].usedTimes++;let bt=Be[B.__cacheKey];bt!==void 0&&(Be[B.__cacheKey].usedTimes--,bt.usedTimes===0&&I(L)),B.__cacheKey=Ue,B.__webglTexture=Be[Ue].texture}return fe}function Pe(B,L,fe){let Ae=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ae=i.TEXTURE_3D);let Be=an(B,L),Ue=L.source;t.bindTexture(Ae,B.__webglTexture,i.TEXTURE0+fe);let bt=n.get(Ue);if(Ue.version!==bt.__version||Be===!0){t.activeTexture(i.TEXTURE0+fe);let yt=Gn.getPrimaries(Gn.workingColorSpace),St=L.colorSpace===Rs?null:Gn.getPrimaries(L.colorSpace),We=L.colorSpace===Rs||yt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let J=A(L.image,!1,r.maxTextureSize);J=pn(L,J);let ht=s.convert(L.format,L.colorSpace),vt=s.convert(L.type),rt=z(L.internalFormat,ht,vt,L.colorSpace,L.isVideoTexture);fn(Ae,L);let Pt,vn=L.mipmaps,lt=L.isVideoTexture!==!0,Tn=bt.__version===void 0||Be===!0,ee=Ue.dataReady,xt=j(L,J);if(L.isDepthTexture)rt=D(L.format===Po,L.type),Tn&&(lt?t.texStorage2D(i.TEXTURE_2D,1,rt,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,rt,J.width,J.height,0,ht,vt,null));else if(L.isDataTexture)if(vn.length>0){lt&&Tn&&t.texStorage2D(i.TEXTURE_2D,xt,rt,vn[0].width,vn[0].height);for(let Ee=0,Ie=vn.length;Ee<Ie;Ee++)Pt=vn[Ee],lt?ee&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,ht,vt,Pt.data):t.texImage2D(i.TEXTURE_2D,Ee,rt,Pt.width,Pt.height,0,ht,vt,Pt.data);L.generateMipmaps=!1}else lt?(Tn&&t.texStorage2D(i.TEXTURE_2D,xt,rt,J.width,J.height),ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,ht,vt,J.data)):t.texImage2D(i.TEXTURE_2D,0,rt,J.width,J.height,0,ht,vt,J.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){lt&&Tn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,rt,vn[0].width,vn[0].height,J.depth);for(let Ee=0,Ie=vn.length;Ee<Ie;Ee++)if(Pt=vn[Ee],L.format!==Fi)if(ht!==null)if(lt){if(ee)if(L.layerUpdates.size>0){let wt=V0(Pt.width,Pt.height,L.format,L.type);for(let ot of L.layerUpdates){let xn=Pt.data.subarray(ot*wt/Pt.data.BYTES_PER_ELEMENT,(ot+1)*wt/Pt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,ot,Pt.width,Pt.height,1,ht,xn)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Pt.width,Pt.height,J.depth,ht,Pt.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,rt,Pt.width,Pt.height,J.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Pt.width,Pt.height,J.depth,ht,vt,Pt.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,rt,Pt.width,Pt.height,J.depth,0,ht,vt,Pt.data)}else{lt&&Tn&&t.texStorage2D(i.TEXTURE_2D,xt,rt,vn[0].width,vn[0].height);for(let Ee=0,Ie=vn.length;Ee<Ie;Ee++)Pt=vn[Ee],L.format!==Fi?ht!==null?lt?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,ht,Pt.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,rt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?ee&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Pt.width,Pt.height,ht,vt,Pt.data):t.texImage2D(i.TEXTURE_2D,Ee,rt,Pt.width,Pt.height,0,ht,vt,Pt.data)}else if(L.isDataArrayTexture)if(lt){if(Tn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,rt,J.width,J.height,J.depth),ee)if(L.layerUpdates.size>0){let Ee=V0(J.width,J.height,L.format,L.type);for(let Ie of L.layerUpdates){let wt=J.data.subarray(Ie*Ee/J.data.BYTES_PER_ELEMENT,(Ie+1)*Ee/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,ht,vt,wt)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,vt,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,J.width,J.height,J.depth,0,ht,vt,J.data);else if(L.isData3DTexture)lt?(Tn&&t.texStorage3D(i.TEXTURE_3D,xt,rt,J.width,J.height,J.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,vt,J.data)):t.texImage3D(i.TEXTURE_3D,0,rt,J.width,J.height,J.depth,0,ht,vt,J.data);else if(L.isFramebufferTexture){if(Tn)if(lt)t.texStorage2D(i.TEXTURE_2D,xt,rt,J.width,J.height);else{let Ee=J.width,Ie=J.height;for(let wt=0;wt<xt;wt++)t.texImage2D(i.TEXTURE_2D,wt,rt,Ee,Ie,0,ht,vt,null),Ee>>=1,Ie>>=1}}else if(vn.length>0){if(lt&&Tn){let Ee=zt(vn[0]);t.texStorage2D(i.TEXTURE_2D,xt,rt,Ee.width,Ee.height)}for(let Ee=0,Ie=vn.length;Ee<Ie;Ee++)Pt=vn[Ee],lt?ee&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ht,vt,Pt):t.texImage2D(i.TEXTURE_2D,Ee,rt,ht,vt,Pt);L.generateMipmaps=!1}else if(lt){if(Tn){let Ee=zt(J);t.texStorage2D(i.TEXTURE_2D,xt,rt,Ee.width,Ee.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,vt,J)}else t.texImage2D(i.TEXTURE_2D,0,rt,ht,vt,J);y(L)&&f(Ae),bt.__version=Ue.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function Je(B,L,fe){if(L.image.length!==6)return;let Ae=an(B,L),Be=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+fe);let Ue=n.get(Be);if(Be.version!==Ue.__version||Ae===!0){t.activeTexture(i.TEXTURE0+fe);let bt=Gn.getPrimaries(Gn.workingColorSpace),yt=L.colorSpace===Rs?null:Gn.getPrimaries(L.colorSpace),St=L.colorSpace===Rs||bt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let We=L.isCompressedTexture||L.image[0].isCompressedTexture,J=L.image[0]&&L.image[0].isDataTexture,ht=[];for(let Ie=0;Ie<6;Ie++)!We&&!J?ht[Ie]=A(L.image[Ie],!0,r.maxCubemapSize):ht[Ie]=J?L.image[Ie].image:L.image[Ie],ht[Ie]=pn(L,ht[Ie]);let vt=ht[0],rt=s.convert(L.format,L.colorSpace),Pt=s.convert(L.type),vn=z(L.internalFormat,rt,Pt,L.colorSpace),lt=L.isVideoTexture!==!0,Tn=Ue.__version===void 0||Ae===!0,ee=Be.dataReady,xt=j(L,vt);fn(i.TEXTURE_CUBE_MAP,L);let Ee;if(We){lt&&Tn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,vn,vt.width,vt.height);for(let Ie=0;Ie<6;Ie++){Ee=ht[Ie].mipmaps;for(let wt=0;wt<Ee.length;wt++){let ot=Ee[wt];L.format!==Fi?rt!==null?lt?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt,0,0,ot.width,ot.height,rt,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt,vn,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt,0,0,ot.width,ot.height,rt,Pt,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt,vn,ot.width,ot.height,0,rt,Pt,ot.data)}}}else{if(Ee=L.mipmaps,lt&&Tn){Ee.length>0&&xt++;let Ie=zt(ht[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,vn,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(J){lt?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ht[Ie].width,ht[Ie].height,rt,Pt,ht[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,vn,ht[Ie].width,ht[Ie].height,0,rt,Pt,ht[Ie].data);for(let wt=0;wt<Ee.length;wt++){let xn=Ee[wt].image[Ie].image;lt?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt+1,0,0,xn.width,xn.height,rt,Pt,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt+1,vn,xn.width,xn.height,0,rt,Pt,xn.data)}}else{lt?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,rt,Pt,ht[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,vn,rt,Pt,ht[Ie]);for(let wt=0;wt<Ee.length;wt++){let ot=Ee[wt];lt?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt+1,0,0,rt,Pt,ot.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,wt+1,vn,rt,Pt,ot.image[Ie])}}}y(L)&&f(i.TEXTURE_CUBE_MAP),Ue.__version=Be.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function Mt(B,L,fe,Ae,Be,Ue){let bt=s.convert(fe.format,fe.colorSpace),yt=s.convert(fe.type),St=z(fe.internalFormat,bt,yt,fe.colorSpace),We=n.get(L),J=n.get(fe);if(J.__renderTarget=L,!We.__hasExternalTextures){let ht=Math.max(1,L.width>>Ue),vt=Math.max(1,L.height>>Ue);Be===i.TEXTURE_3D||Be===i.TEXTURE_2D_ARRAY?t.texImage3D(Be,Ue,St,ht,vt,L.depth,0,bt,yt,null):t.texImage2D(Be,Ue,St,ht,vt,0,bt,yt,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),At(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,Be,J.__webglTexture,0,Xe(L)):(Be===i.TEXTURE_2D||Be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,Be,J.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(B,L,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,B),L.depthBuffer){let Ae=L.depthTexture,Be=Ae&&Ae.isDepthTexture?Ae.type:null,Ue=D(L.stencilBuffer,Be),bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Xe(L);At(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Ue,L.width,L.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Ue,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,B)}else{let Ae=L.textures;for(let Be=0;Be<Ae.length;Be++){let Ue=Ae[Be],bt=s.convert(Ue.format,Ue.colorSpace),yt=s.convert(Ue.type),St=z(Ue.internalFormat,bt,yt,Ue.colorSpace),We=Xe(L);fe&&At(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,St,L.width,L.height):At(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,St,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,St,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(B,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Ae=n.get(L.depthTexture);Ae.__renderTarget=L,(!Ae.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),Z(L.depthTexture,0);let Be=Ae.__webglTexture,Ue=Xe(L);if(L.depthTexture.format===Ao)At(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Be,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Be,0);else if(L.depthTexture.format===Po)At(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Be,0,Ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function Qt(B){let L=n.get(B),fe=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){let Ae=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ae){let Be=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ae.removeEventListener("dispose",Be)};Ae.addEventListener("dispose",Be),L.__depthDisposeCallback=Be}L.__boundDepthTexture=Ae}if(B.depthTexture&&!L.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");qt(L.__webglFramebuffer,B)}else if(fe){L.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Ae]),L.__webglDepthbuffer[Ae]===void 0)L.__webglDepthbuffer[Ae]=i.createRenderbuffer(),Ye(L.__webglDepthbuffer[Ae],B,!1);else{let Be=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=L.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,Ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Ye(L.__webglDepthbuffer,B,!1);else{let Ae=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(B,L,fe){let Ae=n.get(B);L!==void 0&&Mt(Ae.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&Qt(B)}function Ne(B){let L=B.texture,fe=n.get(B),Ae=n.get(L);B.addEventListener("dispose",q);let Be=B.textures,Ue=B.isWebGLCubeRenderTarget===!0,bt=Be.length>1;if(bt||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=L.version,a.memory.textures++),Ue){fe.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(L.mipmaps&&L.mipmaps.length>0){fe.__webglFramebuffer[yt]=[];for(let St=0;St<L.mipmaps.length;St++)fe.__webglFramebuffer[yt][St]=i.createFramebuffer()}else fe.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){fe.__webglFramebuffer=[];for(let yt=0;yt<L.mipmaps.length;yt++)fe.__webglFramebuffer[yt]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(bt)for(let yt=0,St=Be.length;yt<St;yt++){let We=n.get(Be[yt]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&At(B)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let yt=0;yt<Be.length;yt++){let St=Be[yt];fe.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[yt]);let We=s.convert(St.format,St.colorSpace),J=s.convert(St.type),ht=z(St.internalFormat,We,J,St.colorSpace,B.isXRRenderTarget===!0),vt=Xe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ht,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,fe.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(fe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),fn(i.TEXTURE_CUBE_MAP,L);for(let yt=0;yt<6;yt++)if(L.mipmaps&&L.mipmaps.length>0)for(let St=0;St<L.mipmaps.length;St++)Mt(fe.__webglFramebuffer[yt][St],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St);else Mt(fe.__webglFramebuffer[yt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);y(L)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(bt){for(let yt=0,St=Be.length;yt<St;yt++){let We=Be[yt],J=n.get(We);t.bindTexture(i.TEXTURE_2D,J.__webglTexture),fn(i.TEXTURE_2D,We),Mt(fe.__webglFramebuffer,B,We,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),y(We)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let yt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(yt,Ae.__webglTexture),fn(yt,L),L.mipmaps&&L.mipmaps.length>0)for(let St=0;St<L.mipmaps.length;St++)Mt(fe.__webglFramebuffer[St],B,L,i.COLOR_ATTACHMENT0,yt,St);else Mt(fe.__webglFramebuffer,B,L,i.COLOR_ATTACHMENT0,yt,0);y(L)&&f(yt),t.unbindTexture()}B.depthBuffer&&Qt(B)}function oe(B){let L=B.textures;for(let fe=0,Ae=L.length;fe<Ae;fe++){let Be=L[fe];if(y(Be)){let Ue=k(B),bt=n.get(Be).__webglTexture;t.bindTexture(Ue,bt),f(Ue),t.unbindTexture()}}}let ye=[],N=[];function Et(B){if(B.samples>0){if(At(B)===!1){let L=B.textures,fe=B.width,Ae=B.height,Be=i.COLOR_BUFFER_BIT,Ue=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(B),yt=L.length>1;if(yt)for(let St=0;St<L.length;St++)t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<L.length;St++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Be|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Be|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let We=n.get(L[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,fe,Ae,0,0,fe,Ae,Be,i.NEAREST),c===!0&&(ye.length=0,N.length=0,ye.push(i.COLOR_ATTACHMENT0+St),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ye.push(Ue),N.push(Ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let St=0;St<L.length;St++){t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let We=n.get(L[St]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let L=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Xe(B){return Math.min(r.maxSamples,B.samples)}function At(B){let L=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ut(B){let L=a.render.frame;u.get(B)!==L&&(u.set(B,L),B.update())}function pn(B,L){let fe=B.colorSpace,Ae=B.format,Be=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||fe!==Lo&&fe!==Rs&&(Gn.getTransfer(fe)===jn?(Ae!==Fi||Be!==Ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),L}function zt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(d.width=B.naturalWidth||B.width,d.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(d.width=B.displayWidth,d.height=B.displayHeight):(d.width=B.width,d.height=B.height),d}this.allocateTextureUnit=ue,this.resetTextureUnits=_e,this.setTexture2D=Z,this.setTexture2DArray=me,this.setTexture3D=Ve,this.setTextureCube=xe,this.rebindTextures=Zt,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=At}function fS(i,e){function t(n,r=Rs){let s,a=Gn.getTransfer(r);if(n===Ws)return i.UNSIGNED_BYTE;if(n===Tf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Af)return i.UNSIGNED_SHORT_5_5_5_1;if(n===A0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===E0)return i.BYTE;if(n===T0)return i.SHORT;if(n===Nl)return i.UNSIGNED_SHORT;if(n===Ef)return i.INT;if(n===so)return i.UNSIGNED_INT;if(n===cs)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===R0)return i.ALPHA;if(n===C0)return i.RGB;if(n===Fi)return i.RGBA;if(n===P0)return i.LUMINANCE;if(n===L0)return i.LUMINANCE_ALPHA;if(n===Ao)return i.DEPTH_COMPONENT;if(n===Po)return i.DEPTH_STENCIL;if(n===I0)return i.RED;if(n===Rf)return i.RED_INTEGER;if(n===F0)return i.RG;if(n===Cf)return i.RG_INTEGER;if(n===Pf)return i.RGBA_INTEGER;if(n===au||n===ou||n===lu||n===cu)if(a===jn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===au)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===au)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ou)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lf||n===If||n===Ff||n===Df)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===If)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ff)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Df)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zf||n===Uf||n===kf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zf||n===Uf)return a===jn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nf||n===Bf||n===Of||n===Hf||n===Vf||n===Gf||n===Wf||n===qf||n===Xf||n===Zf||n===Kf||n===Yf||n===$f||n===Jf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Nf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Of)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$f)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jf)return a===jn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uu||n===Qf||n===jf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===uu)return a===jn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===D0||n===ed||n===td||n===nd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ed)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===td)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dS={type:"move"},fu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let A of e.hand.values()){let y=t.getJointPose(A,n),f=this._getHandJoint(d,A);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}let u=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],x=u.position.distanceTo(v.position),M=.02,S=.005;d.inputState.pinching&&x>M+S?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=M-S&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new er,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fn(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nm=class extends va{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,d=null,u=null,v=null,x=null,M=null,S=null,A=new tm,y=t.getContextAttributes(),f=null,k=null,z=[],D=[],j=new tt,W=null,q=new mr;q.viewport=new Wn;let K=new mr;K.viewport=new Wn;let I=[q,K],R=new cf,V=null,_e=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Pe){let Je=z[Pe];return Je===void 0&&(Je=new fu,z[Pe]=Je),Je.getTargetRaySpace()},this.getControllerGrip=function(Pe){let Je=z[Pe];return Je===void 0&&(Je=new fu,z[Pe]=Je),Je.getGripSpace()},this.getHand=function(Pe){let Je=z[Pe];return Je===void 0&&(Je=new fu,z[Pe]=Je),Je.getHandSpace()};function ue(Pe){let Je=D.indexOf(Pe.inputSource);if(Je===-1)return;let Mt=z[Je];Mt!==void 0&&(Mt.update(Pe.inputSource,Pe.frame,d||a),Mt.dispatchEvent({type:Pe.type,data:Pe.inputSource}))}function ce(){r.removeEventListener("select",ue),r.removeEventListener("selectstart",ue),r.removeEventListener("selectend",ue),r.removeEventListener("squeeze",ue),r.removeEventListener("squeezestart",ue),r.removeEventListener("squeezeend",ue),r.removeEventListener("end",ce),r.removeEventListener("inputsourceschange",Z);for(let Pe=0;Pe<z.length;Pe++){let Je=D[Pe];Je!==null&&(D[Pe]=null,z[Pe].disconnect(Je))}V=null,_e=null,A.reset(),e.setRenderTarget(f),M=null,x=null,v=null,r=null,k=null,an.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(j.width,j.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Pe){s=Pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Pe){o=Pe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Pe){d=Pe},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return v},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(Pe){if(r=Pe,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",ue),r.addEventListener("selectstart",ue),r.addEventListener("selectend",ue),r.addEventListener("squeeze",ue),r.addEventListener("squeezestart",ue),r.addEventListener("squeezeend",ue),r.addEventListener("end",ce),r.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(j),r.renderState.layers===void 0){let Je={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};M=new XRWebGLLayer(r,t,Je),r.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),k=new di(M.framebufferWidth,M.framebufferHeight,{format:Fi,type:Ws,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Je=null,Mt=null,Ye=null;y.depth&&(Ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=y.stencil?Po:Ao,Mt=y.stencil?Bo:so);let qt={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:s};v=new XRWebGLBinding(r,t),x=v.createProjectionLayer(qt),r.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),k=new di(x.textureWidth,x.textureHeight,{format:Fi,type:Ws,depthTexture:new qc(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(o),an.setContext(r),an.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Z(Pe){for(let Je=0;Je<Pe.removed.length;Je++){let Mt=Pe.removed[Je],Ye=D.indexOf(Mt);Ye>=0&&(D[Ye]=null,z[Ye].disconnect(Mt))}for(let Je=0;Je<Pe.added.length;Je++){let Mt=Pe.added[Je],Ye=D.indexOf(Mt);if(Ye===-1){for(let Qt=0;Qt<z.length;Qt++)if(Qt>=D.length){D.push(Mt),Ye=Qt;break}else if(D[Qt]===null){D[Qt]=Mt,Ye=Qt;break}if(Ye===-1)break}let qt=z[Ye];qt&&qt.connect(Mt)}}let me=new ae,Ve=new ae;function xe(Pe,Je,Mt){me.setFromMatrixPosition(Je.matrixWorld),Ve.setFromMatrixPosition(Mt.matrixWorld);let Ye=me.distanceTo(Ve),qt=Je.projectionMatrix.elements,Qt=Mt.projectionMatrix.elements,Zt=qt[14]/(qt[10]-1),Ne=qt[14]/(qt[10]+1),oe=(qt[9]+1)/qt[5],ye=(qt[9]-1)/qt[5],N=(qt[8]-1)/qt[0],Et=(Qt[8]+1)/Qt[0],Xe=Zt*N,At=Zt*Et,ut=Ye/(-N+Et),pn=ut*-N;if(Je.matrixWorld.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.translateX(pn),Pe.translateZ(ut),Pe.matrixWorld.compose(Pe.position,Pe.quaternion,Pe.scale),Pe.matrixWorldInverse.copy(Pe.matrixWorld).invert(),qt[10]===-1)Pe.projectionMatrix.copy(Je.projectionMatrix),Pe.projectionMatrixInverse.copy(Je.projectionMatrixInverse);else{let zt=Zt+ut,B=Ne+ut,L=Xe-pn,fe=At+(Ye-pn),Ae=oe*Ne/B*zt,Be=ye*Ne/B*zt;Pe.projectionMatrix.makePerspective(L,fe,Ae,Be,zt,B),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert()}}function nt(Pe,Je){Je===null?Pe.matrixWorld.copy(Pe.matrix):Pe.matrixWorld.multiplyMatrices(Je.matrixWorld,Pe.matrix),Pe.matrixWorldInverse.copy(Pe.matrixWorld).invert()}this.updateCamera=function(Pe){if(r===null)return;let Je=Pe.near,Mt=Pe.far;A.texture!==null&&(A.depthNear>0&&(Je=A.depthNear),A.depthFar>0&&(Mt=A.depthFar)),R.near=K.near=q.near=Je,R.far=K.far=q.far=Mt,(V!==R.near||_e!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),V=R.near,_e=R.far),q.layers.mask=Pe.layers.mask|2,K.layers.mask=Pe.layers.mask|4,R.layers.mask=q.layers.mask|K.layers.mask;let Ye=Pe.parent,qt=R.cameras;nt(R,Ye);for(let Qt=0;Qt<qt.length;Qt++)nt(qt[Qt],Ye);qt.length===2?xe(R,q,K):R.projectionMatrix.copy(q.projectionMatrix),pt(Pe,R,Ye)};function pt(Pe,Je,Mt){Mt===null?Pe.matrix.copy(Je.matrixWorld):(Pe.matrix.copy(Mt.matrixWorld),Pe.matrix.invert(),Pe.matrix.multiply(Je.matrixWorld)),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.updateMatrixWorld(!0),Pe.projectionMatrix.copy(Je.projectionMatrix),Pe.projectionMatrixInverse.copy(Je.projectionMatrixInverse),Pe.isPerspectiveCamera&&(Pe.fov=Uh*2*Math.atan(1/Pe.projectionMatrix.elements[5]),Pe.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&M===null))return c},this.setFoveation=function(Pe){c=Pe,x!==null&&(x.fixedFoveation=Pe),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Pe)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)};let qe=null;function fn(Pe,Je){if(u=Je.getViewerPose(d||a),S=Je,u!==null){let Mt=u.views;M!==null&&(e.setRenderTargetFramebuffer(k,M.framebuffer),e.setRenderTarget(k));let Ye=!1;Mt.length!==R.cameras.length&&(R.cameras.length=0,Ye=!0);for(let Qt=0;Qt<Mt.length;Qt++){let Zt=Mt[Qt],Ne=null;if(M!==null)Ne=M.getViewport(Zt);else{let ye=v.getViewSubImage(x,Zt);Ne=ye.viewport,Qt===0&&(e.setRenderTargetTextures(k,ye.colorTexture,x.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(k))}let oe=I[Qt];oe===void 0&&(oe=new mr,oe.layers.enable(Qt),oe.viewport=new Wn,I[Qt]=oe),oe.matrix.fromArray(Zt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Zt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Qt===0&&(R.matrix.copy(oe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ye===!0&&R.cameras.push(oe)}let qt=r.enabledFeatures;if(qt&&qt.includes("depth-sensing")){let Qt=v.getDepthInformation(Mt[0]);Qt&&Qt.isValid&&Qt.texture&&A.init(e,Qt,r.renderState)}}for(let Mt=0;Mt<z.length;Mt++){let Ye=D[Mt],qt=z[Mt];Ye!==null&&qt!==void 0&&qt.update(Ye,Je,d||a)}qe&&qe(Pe,Je),Je.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Je}),S=null}let an=new Rv;an.setAnimationLoop(fn),this.setAnimationLoop=function(Pe){qe=Pe},this.dispose=function(){}}},Go=new $r,gS=new ai;function vS(i,e){function t(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function n(y,f){f.color.getRGB(y.fogColor.value,N0(i)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function r(y,f,k,z,D){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(y,f):f.isMeshToonMaterial?(s(y,f),v(y,f)):f.isMeshPhongMaterial?(s(y,f),u(y,f)):f.isMeshStandardMaterial?(s(y,f),x(y,f),f.isMeshPhysicalMaterial&&M(y,f,D)):f.isMeshMatcapMaterial?(s(y,f),S(y,f)):f.isMeshDepthMaterial?s(y,f):f.isMeshDistanceMaterial?(s(y,f),A(y,f)):f.isMeshNormalMaterial?s(y,f):f.isLineBasicMaterial?(a(y,f),f.isLineDashedMaterial&&o(y,f)):f.isPointsMaterial?c(y,f,k,z):f.isSpriteMaterial?d(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,t(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===Li&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,t(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===Li&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,t(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,t(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);let k=e.get(f),z=k.envMap,D=k.envMapRotation;z&&(y.envMap.value=z,Go.copy(D),Go.x*=-1,Go.y*=-1,Go.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Go.y*=-1,Go.z*=-1),y.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(Go)),y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,y.aoMapTransform))}function a(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform))}function o(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function c(y,f,k,z){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*k,y.scale.value=z*.5,f.map&&(y.map.value=f.map,t(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function d(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function u(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function v(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function x(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function M(y,f,k){y.ior.value=f.ior,f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Li&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=k.texture,y.transmissionSamplerSize.value.set(k.width,k.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,f){f.matcap&&(y.matcap.value=f.matcap)}function A(y,f){let k=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(k.matrixWorld),y.nearDistance.value=k.shadow.camera.near,y.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function xS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(k,z){let D=z.program;n.uniformBlockBinding(k,D)}function d(k,z){let D=r[k.id];D===void 0&&(S(k),D=u(k),r[k.id]=D,k.addEventListener("dispose",y));let j=z.program;n.updateUBOMapping(k,j);let W=e.render.frame;s[k.id]!==W&&(x(k),s[k.id]=W)}function u(k){let z=v();k.__bindingPointIndex=z;let D=i.createBuffer(),j=k.__size,W=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,j,W),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,z,D),D}function v(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(k){let z=r[k.id],D=k.uniforms,j=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let W=0,q=D.length;W<q;W++){let K=Array.isArray(D[W])?D[W]:[D[W]];for(let I=0,R=K.length;I<R;I++){let V=K[I];if(M(V,W,I,j)===!0){let _e=V.__offset,ue=Array.isArray(V.value)?V.value:[V.value],ce=0;for(let Z=0;Z<ue.length;Z++){let me=ue[Z],Ve=A(me);typeof me=="number"||typeof me=="boolean"?(V.__data[0]=me,i.bufferSubData(i.UNIFORM_BUFFER,_e+ce,V.__data)):me.isMatrix3?(V.__data[0]=me.elements[0],V.__data[1]=me.elements[1],V.__data[2]=me.elements[2],V.__data[3]=0,V.__data[4]=me.elements[3],V.__data[5]=me.elements[4],V.__data[6]=me.elements[5],V.__data[7]=0,V.__data[8]=me.elements[6],V.__data[9]=me.elements[7],V.__data[10]=me.elements[8],V.__data[11]=0):(me.toArray(V.__data,ce),ce+=Ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_e,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(k,z,D,j){let W=k.value,q=z+"_"+D;if(j[q]===void 0)return typeof W=="number"||typeof W=="boolean"?j[q]=W:j[q]=W.clone(),!0;{let K=j[q];if(typeof W=="number"||typeof W=="boolean"){if(K!==W)return j[q]=W,!0}else if(K.equals(W)===!1)return K.copy(W),!0}return!1}function S(k){let z=k.uniforms,D=0,j=16;for(let q=0,K=z.length;q<K;q++){let I=Array.isArray(z[q])?z[q]:[z[q]];for(let R=0,V=I.length;R<V;R++){let _e=I[R],ue=Array.isArray(_e.value)?_e.value:[_e.value];for(let ce=0,Z=ue.length;ce<Z;ce++){let me=ue[ce],Ve=A(me),xe=D%j,nt=xe%Ve.boundary,pt=xe+nt;D+=nt,pt!==0&&j-pt<Ve.storage&&(D+=j-pt),_e.__data=new Float32Array(Ve.storage/Float32Array.BYTES_PER_ELEMENT),_e.__offset=D,D+=Ve.storage}}}let W=D%j;return W>0&&(D+=j-W),k.__size=D,k.__cache={},this}function A(k){let z={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(z.boundary=4,z.storage=4):k.isVector2?(z.boundary=8,z.storage=8):k.isVector3||k.isColor?(z.boundary=16,z.storage=12):k.isVector4?(z.boundary=16,z.storage=16):k.isMatrix3?(z.boundary=48,z.storage=48):k.isMatrix4?(z.boundary=64,z.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),z}function y(k){let z=k.target;z.removeEventListener("dispose",y);let D=a.indexOf(z.__bindingPointIndex);a.splice(D,1),i.deleteBuffer(r[z.id]),delete r[z.id],delete s[z.id]}function f(){for(let k in r)i.deleteBuffer(r[k]);a=[],r={},s={}}return{bind:c,update:d,dispose:f}}var od=class{constructor(e={}){let{canvas:t=$1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let S=new Uint32Array(4),A=new Int32Array(4),y=null,f=null,k=[],z=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=As,this.toneMappingExposure=1;let D=this,j=!1,W=0,q=0,K=null,I=-1,R=null,V=new Wn,_e=new Wn,ue=null,ce=new wn(0),Z=0,me=t.width,Ve=t.height,xe=1,nt=null,pt=null,qe=new Wn(0,0,me,Ve),fn=new Wn(0,0,me,Ve),an=!1,Pe=new Gc,Je=!1,Mt=!1,Ye=new ai,qt=new ai,Qt=new ae,Zt=new Wn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ye(){return K===null?xe:1}let N=n;function Et(F,le){return t.getContext(F,le)}try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",ot,!1),N===null){let le="webgl2";if(N=Et(le,F),N===null)throw Et(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Xe,At,ut,pn,zt,B,L,fe,Ae,Be,Ue,bt,yt,St,We,J,ht,vt,rt,Pt,vn,lt,Tn,ee;function xt(){Xe=new zb(N),Xe.init(),lt=new fS(N,Xe),At=new Cb(N,Xe,e,lt),ut=new uS(N,Xe),At.reverseDepthBuffer&&x&&ut.buffers.depth.setReversed(!0),pn=new Nb(N),zt=new J3,B=new hS(N,Xe,ut,zt,At,lt,pn),L=new Lb(D),fe=new Db(D),Ae=new qy(N),Tn=new Ab(N,Ae),Be=new Ub(N,Ae,pn,Tn),Ue=new Ob(N,Be,Ae,pn),rt=new Bb(N,At,B),J=new Pb(zt),bt=new $3(D,L,fe,Xe,At,Tn,J),yt=new vS(D,zt),St=new j3,We=new sS(Xe),vt=new Tb(D,L,fe,ut,Ue,M,c),ht=new lS(D,Ue,At),ee=new xS(N,pn,At,ut),Pt=new Rb(N,Xe,pn),vn=new kb(N,Xe,pn),pn.programs=bt.programs,D.capabilities=At,D.extensions=Xe,D.properties=zt,D.renderLists=St,D.shadowMap=ht,D.state=ut,D.info=pn}xt();let Ee=new nm(D,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=Xe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Xe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(F){F!==void 0&&(xe=F,this.setSize(me,Ve,!1))},this.getSize=function(F){return F.set(me,Ve)},this.setSize=function(F,le,Me=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}me=F,Ve=le,t.width=Math.floor(F*xe),t.height=Math.floor(le*xe),Me===!0&&(t.style.width=F+"px",t.style.height=le+"px"),this.setViewport(0,0,F,le)},this.getDrawingBufferSize=function(F){return F.set(me*xe,Ve*xe).floor()},this.setDrawingBufferSize=function(F,le,Me){me=F,Ve=le,xe=Me,t.width=Math.floor(F*Me),t.height=Math.floor(le*Me),this.setViewport(0,0,F,le)},this.getCurrentViewport=function(F){return F.copy(V)},this.getViewport=function(F){return F.copy(qe)},this.setViewport=function(F,le,Me,be){F.isVector4?qe.set(F.x,F.y,F.z,F.w):qe.set(F,le,Me,be),ut.viewport(V.copy(qe).multiplyScalar(xe).round())},this.getScissor=function(F){return F.copy(fn)},this.setScissor=function(F,le,Me,be){F.isVector4?fn.set(F.x,F.y,F.z,F.w):fn.set(F,le,Me,be),ut.scissor(_e.copy(fn).multiplyScalar(xe).round())},this.getScissorTest=function(){return an},this.setScissorTest=function(F){ut.setScissorTest(an=F)},this.setOpaqueSort=function(F){nt=F},this.setTransparentSort=function(F){pt=F},this.getClearColor=function(F){return F.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(F=!0,le=!0,Me=!0){let be=0;if(F){let he=!1;if(K!==null){let Fe=K.texture.format;he=Fe===Pf||Fe===Cf||Fe===Rf}if(he){let Fe=K.texture.type,Oe=Fe===Ws||Fe===so||Fe===Nl||Fe===Bo||Fe===Tf||Fe===Af,mt=vt.getClearColor(),Lt=vt.getClearAlpha(),Ht=mt.r,jt=mt.g,Kt=mt.b;Oe?(S[0]=Ht,S[1]=jt,S[2]=Kt,S[3]=Lt,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=Ht,A[1]=jt,A[2]=Kt,A[3]=Lt,N.clearBufferiv(N.COLOR,0,A))}else be|=N.COLOR_BUFFER_BIT}le&&(be|=N.DEPTH_BUFFER_BIT),Me&&(be|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),vt.dispose(),St.dispose(),We.dispose(),zt.dispose(),L.dispose(),fe.dispose(),Ue.dispose(),Tn.dispose(),ee.dispose(),bt.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Vi),Ee.removeEventListener("sessionend",Gi),Ti.stop()};function Ie(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;let F=pn.autoReset,le=ht.enabled,Me=ht.autoUpdate,be=ht.needsUpdate,he=ht.type;xt(),pn.autoReset=F,ht.enabled=le,ht.autoUpdate=Me,ht.needsUpdate=be,ht.type=he}function ot(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function xn(F){let le=F.target;le.removeEventListener("dispose",xn),qn(le)}function qn(F){Yn(F),zt.remove(F)}function Yn(F){let le=zt.get(F).programs;le!==void 0&&(le.forEach(function(Me){bt.releaseProgram(Me)}),F.isShaderMaterial&&bt.releaseShaderCache(F))}this.renderBufferDirect=function(F,le,Me,be,he,Fe){le===null&&(le=Ne);let Oe=he.isMesh&&he.matrixWorld.determinant()<0,mt=$s(F,le,Me,be,he);ut.setMaterial(be,Oe);let Lt=Me.index,Ht=1;if(be.wireframe===!0){if(Lt=Be.getWireframeAttribute(Me),Lt===void 0)return;Ht=2}let jt=Me.drawRange,Kt=Me.attributes.position,In=jt.start*Ht,Xt=(jt.start+jt.count)*Ht;Fe!==null&&(In=Math.max(In,Fe.start*Ht),Xt=Math.min(Xt,(Fe.start+Fe.count)*Ht)),Lt!==null?(In=Math.max(In,0),Xt=Math.min(Xt,Lt.count)):Kt!=null&&(In=Math.max(In,0),Xt=Math.min(Xt,Kt.count));let It=Xt-In;if(It<0||It===1/0)return;Tn.setup(he,be,mt,Me,Lt);let ct,Cn=Pt;if(Lt!==null&&(ct=Ae.get(Lt),Cn=vn,Cn.setIndex(ct)),he.isMesh)be.wireframe===!0?(ut.setLineWidth(be.wireframeLinewidth*ye()),Cn.setMode(N.LINES)):Cn.setMode(N.TRIANGLES);else if(he.isLine){let Bt=be.linewidth;Bt===void 0&&(Bt=1),ut.setLineWidth(Bt*ye()),he.isLineSegments?Cn.setMode(N.LINES):he.isLineLoop?Cn.setMode(N.LINE_LOOP):Cn.setMode(N.LINE_STRIP)}else he.isPoints?Cn.setMode(N.POINTS):he.isSprite&&Cn.setMode(N.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)Cn.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Cn.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let Bt=he._multiDrawStarts,Xn=he._multiDrawCounts,Hn=he._multiDrawCount,ar=Lt?Ae.get(Lt).bytesPerElement:1,gs=zt.get(be).currentProgram.getUniforms();for(let or=0;or<Hn;or++)gs.setValue(N,"_gl_DrawID",or),Cn.render(Bt[or]/ar,Xn[or])}else if(he.isInstancedMesh)Cn.renderInstances(In,It,he.count);else if(Me.isInstancedBufferGeometry){let Bt=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,Xn=Math.min(Me.instanceCount,Bt);Cn.renderInstances(In,It,Xn)}else Cn.render(In,It)};function En(F,le,Me){F.transparent===!0&&F.side===gi&&F.forceSinglePass===!1?(F.side=Li,F.needsUpdate=!0,Cs(F,le,Me),F.side=os,F.needsUpdate=!0,Cs(F,le,Me),F.side=gi):Cs(F,le,Me)}this.compile=function(F,le,Me=null){Me===null&&(Me=F),f=We.get(Me),f.init(le),z.push(f),Me.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(f.pushLight(he),he.castShadow&&f.pushShadow(he))}),F!==Me&&F.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(f.pushLight(he),he.castShadow&&f.pushShadow(he))}),f.setupLights();let be=new Set;return F.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Fe=he.material;if(Fe)if(Array.isArray(Fe))for(let Oe=0;Oe<Fe.length;Oe++){let mt=Fe[Oe];En(mt,Me,he),be.add(mt)}else En(Fe,Me,he),be.add(Fe)}),z.pop(),f=null,be},this.compileAsync=function(F,le,Me=null){let be=this.compile(F,le,Me);return new Promise(he=>{function Fe(){if(be.forEach(function(Oe){zt.get(Oe).currentProgram.isReady()&&be.delete(Oe)}),be.size===0){he(F);return}setTimeout(Fe,10)}Xe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ln=null;function Di(F){Ln&&Ln(F)}function Vi(){Ti.stop()}function Gi(){Ti.start()}let Ti=new Rv;Ti.setAnimationLoop(Di),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(F){Ln=F,Ee.setAnimationLoop(F),F===null?Ti.stop():Ti.start()},Ee.addEventListener("sessionstart",Vi),Ee.addEventListener("sessionend",Gi),this.render=function(F,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(le),le=Ee.getCamera()),F.isScene===!0&&F.onBeforeRender(D,F,le,K),f=We.get(F,z.length),f.init(le),z.push(f),qt.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Pe.setFromProjectionMatrix(qt),Mt=this.localClippingEnabled,Je=J.init(this.clippingPlanes,Mt),y=St.get(F,k.length),y.init(),k.push(y),Ee.enabled===!0&&Ee.isPresenting===!0){let Fe=D.xr.getDepthSensingMesh();Fe!==null&&Cr(Fe,le,-1/0,D.sortObjects)}Cr(F,le,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(nt,pt),oe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,oe&&vt.addToRenderList(y,F),this.info.render.frame++,Je===!0&&J.beginShadows();let Me=f.state.shadowsArray;ht.render(Me,F,le),Je===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=y.opaque,he=y.transmissive;if(f.setupLights(),le.isArrayCamera){let Fe=le.cameras;if(he.length>0)for(let Oe=0,mt=Fe.length;Oe<mt;Oe++){let Lt=Fe[Oe];oo(be,he,F,Lt)}oe&&vt.render(F);for(let Oe=0,mt=Fe.length;Oe<mt;Oe++){let Lt=Fe[Oe];wa(y,F,Lt,Lt.viewport)}}else he.length>0&&oo(be,he,F,le),oe&&vt.render(F),wa(y,F,le);K!==null&&(B.updateMultisampleRenderTarget(K),B.updateRenderTargetMipmap(K)),F.isScene===!0&&F.onAfterRender(D,F,le),Tn.resetDefaultState(),I=-1,R=null,z.pop(),z.length>0?(f=z[z.length-1],Je===!0&&J.setGlobalState(D.clippingPlanes,f.state.camera)):f=null,k.pop(),k.length>0?y=k[k.length-1]:y=null};function Cr(F,le,Me,be){if(F.visible===!1)return;if(F.layers.test(le.layers)){if(F.isGroup)Me=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(le);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Pe.intersectsSprite(F)){be&&Zt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(qt);let Oe=Ue.update(F),mt=F.material;mt.visible&&y.push(F,Oe,mt,Me,Zt.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Pe.intersectsObject(F))){let Oe=Ue.update(F),mt=F.material;if(be&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Zt.copy(F.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Zt.copy(Oe.boundingSphere.center)),Zt.applyMatrix4(F.matrixWorld).applyMatrix4(qt)),Array.isArray(mt)){let Lt=Oe.groups;for(let Ht=0,jt=Lt.length;Ht<jt;Ht++){let Kt=Lt[Ht],In=mt[Kt.materialIndex];In&&In.visible&&y.push(F,Oe,In,Me,Zt.z,Kt)}}else mt.visible&&y.push(F,Oe,mt,Me,Zt.z,null)}}let Fe=F.children;for(let Oe=0,mt=Fe.length;Oe<mt;Oe++)Cr(Fe[Oe],le,Me,be)}function wa(F,le,Me,be){let he=F.opaque,Fe=F.transmissive,Oe=F.transparent;f.setupLightsView(Me),Je===!0&&J.setGlobalState(D.clippingPlanes,Me),be&&ut.viewport(V.copy(be)),he.length>0&&Ks(he,le,Me),Fe.length>0&&Ks(Fe,le,Me),Oe.length>0&&Ks(Oe,le,Me),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function oo(F,le,Me,be){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[be.id]===void 0&&(f.state.transmissionRenderTarget[be.id]=new di(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Ii:Ws,minFilter:Hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gn.workingColorSpace}));let Fe=f.state.transmissionRenderTarget[be.id],Oe=be.viewport||V;Fe.setSize(Oe.z,Oe.w);let mt=D.getRenderTarget();D.setRenderTarget(Fe),D.getClearColor(ce),Z=D.getClearAlpha(),Z<1&&D.setClearColor(16777215,.5),D.clear(),oe&&vt.render(Me);let Lt=D.toneMapping;D.toneMapping=As;let Ht=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),f.setupLightsView(be),Je===!0&&J.setGlobalState(D.clippingPlanes,be),Ks(F,Me,be),B.updateMultisampleRenderTarget(Fe),B.updateRenderTargetMipmap(Fe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Kt=0,In=le.length;Kt<In;Kt++){let Xt=le[Kt],It=Xt.object,ct=Xt.geometry,Cn=Xt.material,Bt=Xt.group;if(Cn.side===gi&&It.layers.test(be.layers)){let Xn=Cn.side;Cn.side=Li,Cn.needsUpdate=!0,xr(It,Me,be,ct,Cn,Bt),Cn.side=Xn,Cn.needsUpdate=!0,jt=!0}}jt===!0&&(B.updateMultisampleRenderTarget(Fe),B.updateRenderTargetMipmap(Fe))}D.setRenderTarget(mt),D.setClearColor(ce,Z),Ht!==void 0&&(be.viewport=Ht),D.toneMapping=Lt}function Ks(F,le,Me){let be=le.isScene===!0?le.overrideMaterial:null;for(let he=0,Fe=F.length;he<Fe;he++){let Oe=F[he],mt=Oe.object,Lt=Oe.geometry,Ht=be===null?Oe.material:be,jt=Oe.group;mt.layers.test(Me.layers)&&xr(mt,le,Me,Lt,Ht,jt)}}function xr(F,le,Me,be,he,Fe){F.onBeforeRender(D,le,Me,be,he,Fe),F.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),he.onBeforeRender(D,le,Me,be,F,Fe),he.transparent===!0&&he.side===gi&&he.forceSinglePass===!1?(he.side=Li,he.needsUpdate=!0,D.renderBufferDirect(Me,le,be,he,F,Fe),he.side=os,he.needsUpdate=!0,D.renderBufferDirect(Me,le,be,he,F,Fe),he.side=gi):D.renderBufferDirect(Me,le,be,he,F,Fe),F.onAfterRender(D,le,Me,be,he,Fe)}function Cs(F,le,Me){le.isScene!==!0&&(le=Ne);let be=zt.get(F),he=f.state.lights,Fe=f.state.shadowsArray,Oe=he.state.version,mt=bt.getParameters(F,he.state,Fe,le,Me),Lt=bt.getProgramCacheKey(mt),Ht=be.programs;be.environment=F.isMeshStandardMaterial?le.environment:null,be.fog=le.fog,be.envMap=(F.isMeshStandardMaterial?fe:L).get(F.envMap||be.environment),be.envMapRotation=be.environment!==null&&F.envMap===null?le.environmentRotation:F.envMapRotation,Ht===void 0&&(F.addEventListener("dispose",xn),Ht=new Map,be.programs=Ht);let jt=Ht.get(Lt);if(jt!==void 0){if(be.currentProgram===jt&&be.lightsStateVersion===Oe)return ds(F,mt),jt}else mt.uniforms=bt.getUniforms(F),F.onBeforeCompile(mt,D),jt=bt.acquireProgram(mt,Lt),Ht.set(Lt,jt),be.uniforms=mt.uniforms;let Kt=be.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Kt.clippingPlanes=J.uniform),ds(F,mt),be.needsLights=Ta(F),be.lightsStateVersion=Oe,be.needsLights&&(Kt.ambientLightColor.value=he.state.ambient,Kt.lightProbe.value=he.state.probe,Kt.directionalLights.value=he.state.directional,Kt.directionalLightShadows.value=he.state.directionalShadow,Kt.spotLights.value=he.state.spot,Kt.spotLightShadows.value=he.state.spotShadow,Kt.rectAreaLights.value=he.state.rectArea,Kt.ltc_1.value=he.state.rectAreaLTC1,Kt.ltc_2.value=he.state.rectAreaLTC2,Kt.pointLights.value=he.state.point,Kt.pointLightShadows.value=he.state.pointShadow,Kt.hemisphereLights.value=he.state.hemi,Kt.directionalShadowMap.value=he.state.directionalShadowMap,Kt.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Kt.spotShadowMap.value=he.state.spotShadowMap,Kt.spotLightMatrix.value=he.state.spotLightMatrix,Kt.spotLightMap.value=he.state.spotLightMap,Kt.pointShadowMap.value=he.state.pointShadowMap,Kt.pointShadowMatrix.value=he.state.pointShadowMatrix),be.currentProgram=jt,be.uniformsList=null,jt}function Ys(F){if(F.uniformsList===null){let le=F.currentProgram.getUniforms();F.uniformsList=Vl.seqWithValue(le.seq,F.uniforms)}return F.uniformsList}function ds(F,le){let Me=zt.get(F);Me.outputColorSpace=le.outputColorSpace,Me.batching=le.batching,Me.batchingColor=le.batchingColor,Me.instancing=le.instancing,Me.instancingColor=le.instancingColor,Me.instancingMorph=le.instancingMorph,Me.skinning=le.skinning,Me.morphTargets=le.morphTargets,Me.morphNormals=le.morphNormals,Me.morphColors=le.morphColors,Me.morphTargetsCount=le.morphTargetsCount,Me.numClippingPlanes=le.numClippingPlanes,Me.numIntersection=le.numClipIntersection,Me.vertexAlphas=le.vertexAlphas,Me.vertexTangents=le.vertexTangents,Me.toneMapping=le.toneMapping}function $s(F,le,Me,be,he){le.isScene!==!0&&(le=Ne),B.resetTextureUnits();let Fe=le.fog,Oe=be.isMeshStandardMaterial?le.environment:null,mt=K===null?D.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Lo,Lt=(be.isMeshStandardMaterial?fe:L).get(be.envMap||Oe),Ht=be.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,jt=!!Me.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),Kt=!!Me.morphAttributes.position,In=!!Me.morphAttributes.normal,Xt=!!Me.morphAttributes.color,It=As;be.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(It=D.toneMapping);let ct=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,Cn=ct!==void 0?ct.length:0,Bt=zt.get(be),Xn=f.state.lights;if(Je===!0&&(Mt===!0||F!==R)){let lr=F===R&&be.id===I;J.setState(be,F,lr)}let Hn=!1;be.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Xn.state.version||Bt.outputColorSpace!==mt||he.isBatchedMesh&&Bt.batching===!1||!he.isBatchedMesh&&Bt.batching===!0||he.isBatchedMesh&&Bt.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&Bt.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&Bt.instancing===!1||!he.isInstancedMesh&&Bt.instancing===!0||he.isSkinnedMesh&&Bt.skinning===!1||!he.isSkinnedMesh&&Bt.skinning===!0||he.isInstancedMesh&&Bt.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Bt.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Bt.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Bt.instancingMorph===!1&&he.morphTexture!==null||Bt.envMap!==Lt||be.fog===!0&&Bt.fog!==Fe||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==J.numPlanes||Bt.numIntersection!==J.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==jt||Bt.morphTargets!==Kt||Bt.morphNormals!==In||Bt.morphColors!==Xt||Bt.toneMapping!==It||Bt.morphTargetsCount!==Cn)&&(Hn=!0):(Hn=!0,Bt.__version=be.version);let ar=Bt.currentProgram;Hn===!0&&(ar=Cs(be,le,he));let gs=!1,or=!1,es=!1,Zn=ar.getUniforms(),Vr=Bt.uniforms;if(ut.useProgram(ar.program)&&(gs=!0,or=!0,es=!0),be.id!==I&&(I=be.id,or=!0),gs||R!==F){ut.buffers.depth.getReversed()?(Ye.copy(F.projectionMatrix),Q1(Ye),j1(Ye),Zn.setValue(N,"projectionMatrix",Ye)):Zn.setValue(N,"projectionMatrix",F.projectionMatrix),Zn.setValue(N,"viewMatrix",F.matrixWorldInverse);let bi=Zn.map.cameraPosition;bi!==void 0&&bi.setValue(N,Qt.setFromMatrixPosition(F.matrixWorld)),At.logarithmicDepthBuffer&&Zn.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Zn.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),R!==F&&(R=F,or=!0,es=!0)}if(he.isSkinnedMesh){Zn.setOptional(N,he,"bindMatrix"),Zn.setOptional(N,he,"bindMatrixInverse");let lr=he.skeleton;lr&&(lr.boneTexture===null&&lr.computeBoneTexture(),Zn.setValue(N,"boneTexture",lr.boneTexture,B))}he.isBatchedMesh&&(Zn.setOptional(N,he,"batchingTexture"),Zn.setValue(N,"batchingTexture",he._matricesTexture,B),Zn.setOptional(N,he,"batchingIdTexture"),Zn.setValue(N,"batchingIdTexture",he._indirectTexture,B),Zn.setOptional(N,he,"batchingColorTexture"),he._colorsTexture!==null&&Zn.setValue(N,"batchingColorTexture",he._colorsTexture,B));let Gr=Me.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&rt.update(he,Me,ar),(or||Bt.receiveShadow!==he.receiveShadow)&&(Bt.receiveShadow=he.receiveShadow,Zn.setValue(N,"receiveShadow",he.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Vr.envMap.value=Lt,Vr.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&le.environment!==null&&(Vr.envMapIntensity.value=le.environmentIntensity),or&&(Zn.setValue(N,"toneMappingExposure",D.toneMappingExposure),Bt.needsLights&&Ea(Vr,es),Fe&&be.fog===!0&&yt.refreshFogUniforms(Vr,Fe),yt.refreshMaterialUniforms(Vr,be,xe,Ve,f.state.transmissionRenderTarget[F.id]),Vl.upload(N,Ys(Bt),Vr,B)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(Vl.upload(N,Ys(Bt),Vr,B),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Zn.setValue(N,"center",he.center),Zn.setValue(N,"modelViewMatrix",he.modelViewMatrix),Zn.setValue(N,"normalMatrix",he.normalMatrix),Zn.setValue(N,"modelMatrix",he.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let lr=be.uniformsGroups;for(let bi=0,Yo=lr.length;bi<Yo;bi++){let zi=lr[bi];ee.update(zi,ar),ee.bind(zi,ar)}}return ar}function Ea(F,le){F.ambientLightColor.needsUpdate=le,F.lightProbe.needsUpdate=le,F.directionalLights.needsUpdate=le,F.directionalLightShadows.needsUpdate=le,F.pointLights.needsUpdate=le,F.pointLightShadows.needsUpdate=le,F.spotLights.needsUpdate=le,F.spotLightShadows.needsUpdate=le,F.rectAreaLights.needsUpdate=le,F.hemisphereLights.needsUpdate=le}function Ta(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(F,le,Me){zt.get(F.texture).__webglTexture=le,zt.get(F.depthTexture).__webglTexture=Me;let be=zt.get(F);be.__hasExternalTextures=!0,be.__autoAllocateDepthBuffer=Me===void 0,be.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),be.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,le){let Me=zt.get(F);Me.__webglFramebuffer=le,Me.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(F,le=0,Me=0){K=F,W=le,q=Me;let be=!0,he=null,Fe=!1,Oe=!1;if(F){let Lt=zt.get(F);if(Lt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(N.FRAMEBUFFER,null),be=!1;else if(Lt.__webglFramebuffer===void 0)B.setupRenderTarget(F);else if(Lt.__hasExternalTextures)B.rebindTextures(F,zt.get(F.texture).__webglTexture,zt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Kt=F.depthTexture;if(Lt.__boundDepthTexture!==Kt){if(Kt!==null&&zt.has(Kt)&&(F.width!==Kt.image.width||F.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(F)}}let Ht=F.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Oe=!0);let jt=zt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(jt[le])?he=jt[le][Me]:he=jt[le],Fe=!0):F.samples>0&&B.useMultisampledRTT(F)===!1?he=zt.get(F).__webglMultisampledFramebuffer:Array.isArray(jt)?he=jt[Me]:he=jt,V.copy(F.viewport),_e.copy(F.scissor),ue=F.scissorTest}else V.copy(qe).multiplyScalar(xe).floor(),_e.copy(fn).multiplyScalar(xe).floor(),ue=an;if(ut.bindFramebuffer(N.FRAMEBUFFER,he)&&be&&ut.drawBuffers(F,he),ut.viewport(V),ut.scissor(_e),ut.setScissorTest(ue),Fe){let Lt=zt.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+le,Lt.__webglTexture,Me)}else if(Oe){let Lt=zt.get(F.texture),Ht=le||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,Me||0,Ht)}I=-1},this.readRenderTargetPixels=function(F,le,Me,be,he,Fe,Oe){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=zt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Oe!==void 0&&(mt=mt[Oe]),mt){ut.bindFramebuffer(N.FRAMEBUFFER,mt);try{let Lt=F.texture,Ht=Lt.format,jt=Lt.type;if(!At.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=F.width-be&&Me>=0&&Me<=F.height-he&&N.readPixels(le,Me,be,he,lt.convert(Ht),lt.convert(jt),Fe)}finally{let Lt=K!==null?zt.get(K).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(F,le,Me,be,he,Fe,Oe){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=zt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Oe!==void 0&&(mt=mt[Oe]),mt){let Lt=F.texture,Ht=Lt.format,jt=Lt.type;if(!At.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=F.width-be&&Me>=0&&Me<=F.height-he){ut.bindFramebuffer(N.FRAMEBUFFER,mt);let Kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.bufferData(N.PIXEL_PACK_BUFFER,Fe.byteLength,N.STREAM_READ),N.readPixels(le,Me,be,he,lt.convert(Ht),lt.convert(jt),0);let In=K!==null?zt.get(K).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,In);let Xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await J1(N,Xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Fe),N.deleteBuffer(Kt),N.deleteSync(Xt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,le=null,Me=0){F.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,F=arguments[1]);let be=Math.pow(2,-Me),he=Math.floor(F.image.width*be),Fe=Math.floor(F.image.height*be),Oe=le!==null?le.x:0,mt=le!==null?le.y:0;B.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,Me,0,0,Oe,mt,he,Fe),ut.unbindTexture()};let ps=N.createFramebuffer(),ms=N.createFramebuffer();this.copyTextureToTexture=function(F,le,Me=null,be=null,he=0,Fe=null){F.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),be=arguments[0]||null,F=arguments[1],le=arguments[2],Fe=arguments[3]||0,Me=null),Fe===null&&(he!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=he,he=0):Fe=0);let Oe,mt,Lt,Ht,jt,Kt,In,Xt,It,ct=F.isCompressedTexture?F.mipmaps[Fe]:F.image;if(Me!==null)Oe=Me.max.x-Me.min.x,mt=Me.max.y-Me.min.y,Lt=Me.isBox3?Me.max.z-Me.min.z:1,Ht=Me.min.x,jt=Me.min.y,Kt=Me.isBox3?Me.min.z:0;else{let Gr=Math.pow(2,-he);Oe=Math.floor(ct.width*Gr),mt=Math.floor(ct.height*Gr),F.isDataArrayTexture?Lt=ct.depth:F.isData3DTexture?Lt=Math.floor(ct.depth*Gr):Lt=1,Ht=0,jt=0,Kt=0}be!==null?(In=be.x,Xt=be.y,It=be.z):(In=0,Xt=0,It=0);let Cn=lt.convert(le.format),Bt=lt.convert(le.type),Xn;le.isData3DTexture?(B.setTexture3D(le,0),Xn=N.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(B.setTexture2DArray(le,0),Xn=N.TEXTURE_2D_ARRAY):(B.setTexture2D(le,0),Xn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,le.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,le.unpackAlignment);let Hn=N.getParameter(N.UNPACK_ROW_LENGTH),ar=N.getParameter(N.UNPACK_IMAGE_HEIGHT),gs=N.getParameter(N.UNPACK_SKIP_PIXELS),or=N.getParameter(N.UNPACK_SKIP_ROWS),es=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kt);let Zn=F.isDataArrayTexture||F.isData3DTexture,Vr=le.isDataArrayTexture||le.isData3DTexture;if(F.isDepthTexture){let Gr=zt.get(F),lr=zt.get(le),bi=zt.get(Gr.__renderTarget),Yo=zt.get(lr.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,bi.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yo.__webglFramebuffer);for(let zi=0;zi<Lt;zi++)Zn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,he,Kt+zi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(le).__webglTexture,Fe,It+zi)),N.blitFramebuffer(Ht,jt,Oe,mt,In,Xt,Oe,mt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(he!==0||F.isRenderTargetTexture||zt.has(F)){let Gr=zt.get(F),lr=zt.get(le);ut.bindFramebuffer(N.READ_FRAMEBUFFER,ps),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,ms);for(let bi=0;bi<Lt;bi++)Zn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gr.__webglTexture,he,Kt+bi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gr.__webglTexture,he),Vr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lr.__webglTexture,Fe,It+bi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,lr.__webglTexture,Fe),he!==0?N.blitFramebuffer(Ht,jt,Oe,mt,In,Xt,Oe,mt,N.COLOR_BUFFER_BIT,N.NEAREST):Vr?N.copyTexSubImage3D(Xn,Fe,In,Xt,It+bi,Ht,jt,Oe,mt):N.copyTexSubImage2D(Xn,Fe,In,Xt,Ht,jt,Oe,mt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Vr?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Xn,Fe,In,Xt,It,Oe,mt,Lt,Cn,Bt,ct.data):le.isCompressedArrayTexture?N.compressedTexSubImage3D(Xn,Fe,In,Xt,It,Oe,mt,Lt,Cn,ct.data):N.texSubImage3D(Xn,Fe,In,Xt,It,Oe,mt,Lt,Cn,Bt,ct):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Fe,In,Xt,Oe,mt,Cn,Bt,ct.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Fe,In,Xt,ct.width,ct.height,Cn,ct.data):N.texSubImage2D(N.TEXTURE_2D,Fe,In,Xt,Oe,mt,Cn,Bt,ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,Hn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ar),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gs),N.pixelStorei(N.UNPACK_SKIP_ROWS,or),N.pixelStorei(N.UNPACK_SKIP_IMAGES,es),Fe===0&&le.generateMipmaps&&N.generateMipmap(Xn),ut.unbindTexture()},this.copyTextureToTexture3D=function(F,le,Me=null,be=null,he=0){return F.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Me=arguments[0]||null,be=arguments[1]||null,F=arguments[2],le=arguments[3],he=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,le,Me,be,he)},this.initRenderTarget=function(F){zt.get(F).__webglFramebuffer===void 0&&B.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?B.setTextureCube(F,0):F.isData3DTexture?B.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?B.setTexture2DArray(F,0):B.setTexture2D(F,0),ut.unbindTexture()},this.resetState=function(){W=0,q=0,K=null,ut.reset(),Tn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gn._getUnpackColorSpace()}};var cd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yS=new io(-1,1,1,-1,0,1),rm=class extends ti{constructor(){super(),this.setAttribute("position",new ui([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ui([0,2,0,0,2,0],2))}},_S=new rm,Xs=class{constructor(e){this._mesh=new Fn(_S,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ql=class extends jr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ba.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pu=class extends jr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},ud=class extends jr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var hd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new tt);this._width=n.width,this._height=n.height,t=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(cd),this.copyPass.material.blending=Qr,this.clock=new Uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pu!==void 0&&(a instanceof pu?n=!0:a instanceof ud&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fd=class extends jr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Fv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Xl=class i extends jr{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new tt(e.x,e.y):new tt(256,256),this.clearColor=new wn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new di(s,a,{type:Ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){let x=new di(s,a,{type:Ii});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);let M=new di(s,a,{type:Ii});M.texture.name="UnrealBloomPass.v"+v,M.texture.generateMipmaps=!1,this.renderTargetsVertical.push(M),s=Math.round(s/2),a=Math.round(a/2)}let o=Fv;this.highPassUniforms=ba.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new tt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new ae(1,1,1),new ae(1,1,1),new ae(1,1,1),new ae(1,1,1),new ae(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=cd;this.copyUniforms=ba.clone(u.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wn,this.oldClearAlpha=1,this.basic=new Qa,this.fsQuad=new Xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new tt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Xl.BlurDirectionX=new tt(1,0);Xl.BlurDirectionY=new tt(0,1);var Dv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dd=class extends jr{constructor(){super();let e=Dv;this.uniforms=ba.clone(e.uniforms),this.material=new eu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gn.getTransfer(this._outputColorSpace)===jn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var tr={name:"imi",ort:"Wettringen",pfad:"imi",spektrum:{"0":["#c00d0d",.35]},worte:{funke:"eure neue Website",fest:["Zeigen, was <em>Licht</em> mit uns macht.","<em>imi-wave</em> gro\xDF ins Bild.","Jede <em>Oberfl\xE4che</em> von nah sehen.","Morgens und abends <em>zeigen</em>.","<em>Architekten</em> schnell zum Muster.","Referenzen, die <em>wirken</em>.","Das <em>Datenblatt</em> sofort finden.","Auf der <em>Messe</em> gro\xDF zeigen.","Neue <em>Leute</em> f\xFCr Wettringen finden.","Auch im <em>Ausland</em> verstanden werden.","Man soll die <em>Struktur</em> sp\xFCren.","Auf dem <em>Handy</em> genauso stark."],versteckt:["<em>imi-paper</em> im Streiflicht.","<em>imi-moon</em> ganz nah.","Der <em>Red Dot</em> geh\xF6rt nach vorn.","Stolz auf <em>Wettringen</em>.","<em>Muster</em> einfach bestellen.","Die <em>Ruhe</em> soll bleiben.","Nicht wie jeder <em>Katalog</em>.","Anfragen muss <em>ganz einfach</em> sein.","Am <em>gro\xDFen Bildschirm</em> zeigen.","<em>R\xE4ume</em> statt Tabellen.","<em>Vertrauen</em> auf den ersten Blick.","Den <em>Schatten</em> wandern sehen.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure Wand in 3D, im Licht des Tages.","Ganz nah an jeden Grat und jede Pore.","Die Sonne wandern lassen, mit einem Finger.","Oberfl\xE4che w\xE4hlen, Muster anfragen.","R\xE4ume, durch die man wirklich geht.","Technik und Datenblatt mit einem Griff.","Dieselbe Wand gro\xDF am Messestand.","Ein Knopf \xFCberall: bei euch arbeiten."],allgemeineDazu:16},konzept:null,station:{hinweis:"Scrollen: Der Tag vergeht",schild:"F\xFCr imi inszeniert",leitText:"ein Tag an eurer Wand"},leit:["der Referenz Engelshove Bau: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove Bau","Golfclub Euregio"]};var F5=Math.PI/180;var zv=-.06,nr=(i,e,t)=>Math.min(t,Math.max(e,i)),vi=(i,e,t)=>i+(e-i)*t,Zs=i=>i*i*(3-2*i),Ot=(i,e,t)=>Zs(nr((t-i)/(e-i),0,1)),Sa=(i,e,t)=>new ae(i,e,t);function mu(i,e=1){let t=i.length,n=i.map(o=>o[0]),r=i.map(o=>o[e]),s=[],a=new Array(t);for(let o=0;o<t-1;o++)s.push((r[o+1]-r[o])/(n[o+1]-n[o]));a[0]=0,a[t-1]=0;for(let o=1;o<t-1;o++)a[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=n[0])return r[0];if(o>=n[t-1])return r[t-1];let c=0;for(;o>n[c+1];)c++;let d=n[c+1]-n[c],u=(o-n[c])/d,v=u*u,x=v*u;return(2*x-3*v+1)*r[c]+(x-2*v+u)*d*a[c]+(-2*x+3*v)*r[c+1]+(x-v)*d*a[c+1]}}function Uv(i=6){let e=null;return(t,n)=>(e===null||n>.25?e=t:e+=(t-e)*(1-Math.exp(-n*i)),Math.abs(t-e)<1e-5&&(e=t),e)}function kv(i=-1){let e=[],t=0;for(let r=0;r<7;r++)e.push(r===i?2.4:1),t+=e[r];let n=0;return e.map(r=>{let s=[n/t,(n+r)/t];return n+=r,s})}var bS=`
  uniform vec3 uSp[7]; uniform float uGrenze[8]; uniform float uLeitA, uLeitB, uLeitC, uLeitNr;
  float leitHell(float i) { float lt = (1.0 - step(.5, abs(i))) * uLeitA + (1.0 - step(.5, abs(i - 4.0))) * uLeitB + (1.0 - step(.5, abs(i - uLeitNr))) * uLeitC;      /* das Leitband leuchtet st\xE4rker, die anderen treten zur\xFCck (genau wie im Kern) */
    return max(0.0, 1.0 + 1.6 * (.34 * lt - .3 * (uLeitA + uLeitB + uLeitC - lt))); }
  float h_(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float rausch_(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + vec2(1., 1.)), f.x), f.y); }
  float fbm_(vec2 p) { return .55 * rausch_(p) + .3 * rausch_(p * 2.03 + 7.1) + .15 * rausch_(p * 4.1 + 3.7); }`;function Nv(i,{ort:e,von:t,bis:n,reihen:r=160,quer:s=4,eltern:a,order:o=45,frei:c=1,leit:d=-1,tiefe:u=!0,koerner:v=9,gleich:x=[1e6,1000001,2e6,2000001],deckt:M=0,rund:S=0}){let A=s+1,y=7*r*A,f=new Float32Array(y*3),k=new Float32Array(y*3),z=new Float32Array(y*3),D=[],j=Sa(0,0,0),W=Sa(0,0,0),q=Sa(0,0,0),K=(n-t)/r*.2,I=0;for(let ue=0;ue<7;ue++)for(let ce=0;ce<r;ce++)for(let Z=0;Z<A;Z++,I++){let me=vi(t,n,ce/(r-1)),Ve=Z/s*2-1;e(ue,me,Ve,j),f.set([j.x,j.y,j.z],I*3),z.set([me,Ve,ue],I*3),e(ue,me+K,Ve,W),e(ue,me,Ve+(Ve>.5?-.02:.02),q),W.sub(j),q.sub(j),Ve>.5&&q.negate(),W.cross(q).normalize(),k.set([W.x,W.y,W.z],I*3),ce<r-1&&Z<s&&D.push(I,I+1,I+A,I+1,I+A+1,I+A)}let R=new ti;R.setAttribute("position",new sn(f,3)),R.setAttribute("normal",new sn(k,3)),R.setAttribute("aW",new sn(z,3)),R.setIndex(D);let V={vorn:{value:t-1},hinten:{value:t-9},hell:{value:1},schub:{value:0},frei:{value:c},gleich:{value:new Wn(...x)},deckt:{value:M}},_e=new Fn(R,new dn({side:gi,transparent:!0,depthWrite:M>0,depthTest:u,...M>0?{blending:ro,blendSrc:Ma,blendDst:Es}:{blending:Ts},uniforms:{uSp:i.U.uSp,uLeitA:i.U.uLeitA,uLeitB:i.U.uLeitB,uLeitC:i.U.uLeitC,uLeitNr:{value:d},uGrenze:{value:[0,0,0,0,0,0,0,0]},uZeit:i.U.uZeit,uVorn:V.vorn,uHinten:V.hinten,uHell:V.hell,uSchub:V.schub,uFrei:V.frei,uGleich:V.gleich,uDeckt:V.deckt},vertexShader:`attribute vec3 aW; varying vec3 vW; varying float vWeit; varying float vNdv;
      void main() { vW = aW; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = -mv.z; vNdv = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,fragmentShader:bS+`
      uniform float uZeit, uVorn, uHinten, uHell, uSchub, uFrei, uDeckt; uniform vec4 uGleich; varying vec3 vW; varying float vWeit; varying float vNdv;
      /* Schleier, F\xE4den und Lichtk\xF6rner (feine Striche mit hellem Kopf, die mitflie\xDFen) an der Stelle u quer, sF l\xE4ngs */
      vec3 muster(float u, float sF, float saat, float nr, float dick) { float lauf = sF * .5 - uZeit * .75, puls = .62 + .38 * sin(sF * 1.1 - uZeit * 2.6 + saat);
        float faden = smoothstep(.58, .9, rausch_(vec2(u * 6.0 + saat * 3.0, lauf * .2))) + .7 * smoothstep(.7, .97, rausch_(vec2(u * 15.0 - saat, lauf * .33 + 9.0)));
        float x = (u * .5 + .5) * ${v.toFixed(1)}, spur = floor(x), quer = fract(x) - .5, z1 = h_(vec2(spur + nr * 31.7, 3.1)), z2 = h_(vec2(spur * 1.7 + 5.3, nr * 7.7 + 1.9)), tempo = 1.6 + z1 * 3.4;
        float hinter = mod(uZeit * tempo + z2 * 60.0 - sF, 4.0 + 5.0 * z2), lang = .25 + tempo * .2;
        return vec3(fbm_(vec2(u * 1.5 + saat, lauf)), faden * puls, step(hinter, lang) * (1.0 - hinter / lang) * smoothstep(dick, 0.0, abs(quer + (z1 - .5) * .7)) * (.35 + .65 * z1) * .9); }
      void main() { float s = vW.x, u = clamp(vW.y, -1.0, 1.0), da = smoothstep(uVorn + .05, uVorn - .6, s) * smoothstep(uHinten - .05, uHinten + .3, s); if (da * uHell <= 0.0) discard;
        int i = int(vW.z + .5); vec3 farbe = uSp[i]; float vI = vW.z / 6.0, dick = max(fwidth(u) * ${(v/2).toFixed(2)}, .035), u4 = u * u * u * u, kante = mix(1.0, pow(max(0.0, 1.0 - u4), 1.6), uFrei);
        vec3 bild = muster(u, s - uSchub, vI * 23.7, vW.z, dick); ${S?`float naht = smoothstep(${(S-1.5).toFixed(4)}, ${S.toFixed(4)}, s); if (naht > 0.0) bild = mix(bild, muster(u, s - uSchub - ${S.toFixed(4)}, vI * 23.7, vW.z, dick), naht);`:""}
        float schleier = bild.x, faden = bild.y, kopf = exp(-max(uVorn - s, 0.0) * mix(1.2, 2.0, uFrei)) * step(s, uVorn + .05);
        float streif = mix(2.1, mix(.55, 1.3, uFrei), smoothstep(0.0, .75, vNdv)), stark = kante * (.14 + .2 * uFrei + .6 * schleier * schleier + 1.15 * faden) * streif * (1.0 + 1.3 * kopf * uFrei);
        vec3 c = farbe * stark + vec3(1.0, .98, .95) * kante * (faden * .16 + kopf * mix(.35, .2, uFrei));
        c *= mix(leitHell(vW.z), 1.0, smoothstep(uGleich.x, uGleich.y, s) * (1.0 - smoothstep(uGleich.z, uGleich.w, s)));
        c += mix(farbe, vec3(1.0), .55) * bild.z;
        c *= da * uHell * smoothstep(.3, 2.8, vWeit) * exp(-max(vWeit - 10.0, 0.0) * .045); gl_FragColor = vec4(clamp(c, 0.0, 20.0), ${M>0?"uDeckt * kante * da * uHell":"1.0"}); }`}));return _e.name="Lichtbahnen",_e.frustumCulled=!1,_e.renderOrder=o,(a||i.szene).add(_e),{netz:_e,wert:V}}function sm(i,e){let t=document.createElement("p");t.className=i,t.setAttribute("aria-hidden","true"),t.innerHTML=e;let n=document.querySelector("main.lw");n&&n.appendChild(t);let r=null;return t.zeig=s=>{let a=nr(s,0,1).toFixed(3);a!==r&&(r=a,t.style.opacity=a)},t}var SS=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4);function wS(i){let n=Math.min(...i),r=n<.08?n-6.25*n*n:.04;i=i.map(d=>d-r);let s=Math.max(...i);if(s<.76)return i;let a=1-.76,o=1-a*a/(s+a-.76);i=i.map(d=>d*o/s);let c=1-1/(.15*(s-o)+1);return i.map(d=>d*(1-c)+o*c)}function am(i){let e=[1,3,5].map(n=>SS(parseInt(i.slice(n,n+2),16)/255)),t=e.slice();for(let n=0;n<80;n++){let r=wS(t);t=t.map((s,a)=>Math.max(0,s+(e[a]-r[a])*.8))}return new ae(...t)}var Bv=["imi-wave","imi-paper","imi-groove","imi-moon"],ao=i=>(+i).toFixed(4),om=`
  uniform vec3 uSo, uSoF, uHiF, uBoF;          /* Richtung zur Sonne \xB7 Sonne (Farbe mal St\xE4rke) \xB7 Licht des Himmels durchs Fenster \xB7 R\xFCckwurf vom Boden */
  uniform vec4 uFe;                             /* Fenster: Teilung (m), verdeckte halbe Breite (m), seitlicher Zug je Meter Tiefe, weicher Rand (m) */
  uniform vec3 uFe2;                            /* Abstand Glas zur Wand, H\xF6he des Glases, Ort eines Pfostens */
  uniform float uZug;                           /* 0 = volles Fenster, 1 = Pfosten z\xE4hlen */
  uniform vec3 uBaF[7]; uniform vec4 uBa[7];    /* sieben Lichtb\xE4nder auf der Wand: Mitte x, halbe Breite, weicher Rand, unteres Ende (H\xF6he) */
  uniform float uBaAn, uHof;
  uniform vec4 uBank;                           /* Bank vor der Wand: Mitte x, Mitte z, halbe L\xE4nge, 1 = da */
  float h11(float n) { return fract(sin(n * 12.9898 + 4.137) * 43758.5453); }
  float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec3 h23(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h11(i), h11(i + 1.0), f); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
  /* Wie viel Sonne kommt durchs Fenster an diesen Ort (m)? Pfosten senkrecht, zwei Riegel, oben das Ende des Glases. Am 20. M\xE4rz liegt die Oberkante den ganzen Tag auf derselben H\xF6he */
  float WF = 1.0;      /* wie weich der Schatten der Pfosten ist (am Boden weicher) */
  float fenster(vec3 p) {
    float t = uFe2.x - p.z, x = p.x + uFe.z * t - uFe2.z, y = p.y + .776 * t, w = uFe.w * (.25 + .75 * clamp(t / uFe2.x, 0.0, 1.0)) * WF + .004;
    float d = abs(mod(x + uFe.x * .5, uFe.x) - uFe.x * .5) - uFe.y, off = smoothstep(-w, w, d), mitte = clamp(1.0 - 2.0 * uFe.y / uFe.x, 0.0, 1.0);
    off = mix(off, mitte, smoothstep(.30, .62, w / uFe.x));
    float wy = (.006 + .0045 * max(t, 0.0)) * WF, r = 1.0; for (int i = 0; i < 2; i++) { float yr = i == 0 ? 2.45 : 4.51, hb = i == 0 ? .035 : .060; r *= mix(1.0, smoothstep(-wy, wy, abs(y - yr) - hb), hb / (hb + wy * .4) + .1); }      /* der obere Riegel wirft seinen Schatten den ganzen Tag 1,25 m hoch auf die Wand */
    return mix(1.0, off * r, uZug) * (1.0 - uZug * smoothstep(uFe2.y - .08, uFe2.y + .08, y)) ; }
  /* Schatten der Bank: ein Strahl zur Sonne durch drei Quader (Sitz, zwei Wangen). Je weiter weg, desto weicher */
  float kiste(vec3 p, vec3 c, vec3 b) { vec3 L = uSo + step(abs(uSo), vec3(1e-4)) * 1e-4, n = (c - p) / L, k = b / abs(L), a = n - k, e = n + k; float tN = max(max(a.x, a.y), a.z), tF = min(min(e.x, e.y), e.z); if (tF <= 0.0) return 1.0; tN = max(tN, 0.0); return 1.0 - smoothstep(0.0, .012 + .075 * tN, tF - tN); }
  float bank(vec3 p) { if (uBank.w < .01 || p.y > .425) return 1.0; vec2 o = p.xz - uBank.xy; if (abs(o.x * uSo.z - o.y * uSo.x) > .74 * length(uSo.xz)) return 1.0; vec3 m = vec3(uBank.x, 0.0, uBank.y);      /* l\xE4uft der Strahl seitlich vorbei, ist nichts zu rechnen */
   float x = uBank.z - .14; return 1.0 - uBank.w + uBank.w * min(kiste(p, m + vec3(0.0, .395, 0.0), vec3(uBank.z, .025, .185)), min(kiste(p, m + vec3(-x, .185, 0.0), vec3(.025, .185, .150)), kiste(p, m + vec3(x, .185, 0.0), vec3(.025, .185, .150)))); }
  /* wie viel Himmel die Bank an diesem Ort verdeckt */
  float bankNah(vec3 p) { if (uBank.w < .01 || abs(p.x - uBank.x) > uBank.z + .7) return 1.0; vec3 d = max(abs(p - vec3(uBank.x, .20, uBank.y)) - vec3(uBank.z, .20, .185), 0.0); return 1.0 - .55 * uBank.w * exp(-length(d) / .13); }
  vec3 baender(vec2 p) { vec3 c = vec3(0.0); for (int i = 0; i < 7; i++) { vec4 b = uBa[i]; c += uBaF[i] * smoothstep(-b.z, b.z, b.y - abs(p.x - b.x)) * smoothstep(b.w - .05, b.w + .55, p.y); } return c * uBaAn; }
  vec3 hof(vec2 p, out float seite) { vec3 c = vec3(0.0); float a = 0.0, g = 0.0; for (int i = 0; i < 7; i++) { vec4 b = uBa[i]; float dx = b.x - p.x, dy = max(b.w - p.y, 0.0), d = sqrt(dx * dx * .8 + dy * dy + .03), w = .10 / (d * (1.0 + 2.2 * d)); c += uBaF[i] * w; a += w * dx / d; g += w; } seite = g > 0.0 ? a / g : 0.0; return c * uHof * (1.0 - smoothstep(4.6, 7.8, p.y)); }
`,ES=i=>`
  precision highp float; precision highp sampler2D;
  ${om}
  uniform sampler2D uKorn, uPaper, uPaper2, uPaper3, uGroove, uMoon, uLogo;
  uniform vec4 uKante;                          /* Wechsel der Platte: Ort der Lichtkante (m), Richtung, St\xE4rke des Lichts daran, \u2013 */
  uniform vec2 uVier;                           /* alle vier nebeneinander: linker Rand (m), Breite je Platte (m) */
  uniform vec2 uArt;                            /* vor der Kante, hinter der Kante */
  uniform vec4 uLo;                             /* Logo: Mitte x, Mitte H\xF6he, Breite (m), Relief 0 bis 1 */
  uniform vec4 uLoF;                            /* Logo: Farbe 0 bis 1 (l\xE4uft von links nach rechts), Grund hell 0 bis 1, \u2013 , \u2013 */
  uniform vec3 uRot, uGrau, uWeiss;             /* Farben des Logos und der Wand, durch die Tonwerte des Kerns zur\xFCckgerechnet: Im Bild steht genau der Wert aus der Datei */
  uniform vec2 uLinse;                          /* Sch\xE4rfe: Abstand (m), \xD6ffnung */
  uniform float uDeck, uDeckAb, uHell, uSchein;          /* deckt die Lichtb\xE4nder dahinter zu \xB7 nur \xFCber dieser H\xF6he \xB7 Gesamthelligkeit */
  uniform vec3 uFarbe;
  varying vec3 vP;
  const float RAP = 40.0;

  /* ---- Poren: kleine runde L\xF6cher mit scharfem Rand. Je K\xE4stchen von a mm h\xF6chstens eine ---- */
  float nest_(float y, float k) { return smoothstep(.42, .74, n2(vec2(y / 34.0, k * 7.3))) * .75 + .25 * smoothstep(.30, .80, n2(vec2(y / 9.0, k * 3.1 + 40.0))); }
  vec4 pore(vec2 P, float a, float dichte, float r0, float r1, float saat, float px) {      /* \u2192 Neigung x, y, Dunkel, Rand */
    vec2 g = P / a, i = floor(g); vec3 z = h23(i + saat); if (z.z > dichte) return vec4(0.0);
    float r = mix(r0, r1, z.z / max(dichte, .001) * fract(z.x * 7.7)); vec2 c = (i + .5 + (z.xy - .5) * (1.0 - 2.4 * r / a)) * a, q = (P - c) / r; q.y *= .85 + .3 * fract(z.y * 5.1); float d = length(q), w = max(px / r * .7, .10);
    float in_ = 1.0 - smoothstep(1.0 - w, 1.0 + w, d); return vec4(q * in_ * 1.15, in_ * (1.0 - .45 * min(d, 1.0)), exp(-pow((d - 1.18) / .22, 2.0)) * min(1.0, .8 / (1.0 + px / r))) * min(1.0, 1.4 * r / px); }

  /* ---- Licht auf einer Neigung ---- */
  struct Punkt { vec3 sonne; vec3 rund; };      /* rund: Himmel, Boden, Hof */

  float rille_(float x) { x += 10.0; return floor(x / 20.0) * 5.2 + clamp(mod(x, 20.0) - 10.0, -2.6, 2.6) + 2.6; }      /* Summe der Rillenbreite bis x: So l\xE4sst sich die Rille genau \xFCber einen Bildpunkt mitteln */
  void main() {
    vec2 P0 = vP.xy * 1000.0, dx = dFdx(P0), dy = dFdy(P0); vec3 blick = vP - cameraLokal_, v = normalize(blick); float ent = length(blick);
    /* Gr\xF6\xDFe eines Bildpunkts auf der Wand, dazu die Unsch\xE4rfe des Objektivs */
    float unsch = uLinse.y * abs(1.0 / max(ent, .02) - 1.0 / uLinse.x) * ent * 1000.0, lx = max(length(vec2(dx.x, dy.x)), 1e-4), ly = max(length(vec2(dx.y, dy.y)), 1e-4), px = max(lx, ly), streck = sqrt(1.0 + unsch * unsch / (px * px)); dx *= streck; dy *= streck; lx = sqrt(lx * lx + unsch * unsch); ly = sqrt(ly * ly + unsch * unsch); px = max(lx, ly); float pk = sqrt(lx * ly);
    /* Welche Platte? */
    float d_ = (vP.x - uKante.x) * uKante.y, artF = d_ > 0.0 ? uArt.x : uArt.y; float nr = floor(P0.x / 1000.0 + .5), rh = floor(P0.y / 2750.0); vec2 Q = vec2(P0.x - (nr - .5) * 1000.0, P0.y - rh * 2750.0); float saat = nr * 3.0 + rh * 17.0 + 60.0;      /* Q: Ort in der Platte, 0 bis 1000, 0 bis 2750 */
    int art = int(artF + .5); bool vier = art == 5; if (vier) { float n = floor((vP.x - uVier.x) / uVier.y); art = int(mod(n + 40.0, 4.0) + .5); saat = n * 3.0 + rh * 17.0 + 60.0; nr = n; Q.x = P0.x - (uVier.x + n * uVier.y) * 1000.0; }
    vec3 L = uSo; float senk = max(-v.z, .02); vec2 zieh = v.xy / senk;      /* so weit wandert der Blick je mm Tiefe */
    vec3 farbe = uFarbe; float kornStark = 1.0, sonneF = 0.0, hofF = 0.0, himF = 0.0, bodF = 0.0, seite = 0.0; vec2 kn; vec4 sand = vec4(0.0); float dunkel = 1.0; vec3 mitteN = vec3(0.0, 0.0, 1.0); float kontakt = 1.0, zurueck = 1.0, glF = 0.0, tiefL = 1.0 - smoothstep(.10, .42, L.z), ripp = vP.x;      /* ripp: Mitte der Rippe, damit die Lichtstreifen auf ganzen Rippen enden */
    vec3 hofFarbe = uHof > .001 ? hof(vP.xy, seite) : vec3(0.0); vec3 LH = normalize(vec3(seite * 2.6, .12, .34));

    /* ==================== Das Logo in der Welle ====================
       In den drei Buchstaben laufen dieselben Rillen waagerecht statt senkrecht, der Rand ist eine feine gefr\xE4ste Kerbe. Gerechnet wird mit getauschten Achsen (Ort, Blick, Licht), darum kostet es nichts extra */
    bool logoW = art == 6, imB = false, quer = false; float kerbe = 0.0, klein = 0.0, umfeld = 0.0, abst = 1e3; vec2 rand_ = vec2(0.0), PW = P0, dxW = dx, dyW = dy; vec3 LW_ = L; vec2 zW = zieh;
    if (logoW) { art = 0; saat = 60.0; vec2 lu = (vP.xy - uLo.xy) / uLo.z, luv = vec2(lu.x + .5, lu.y * 1.41 + .5), l1 = dFdx(luv) * ${ao(.75/1.12)}, l2 = dFdy(luv) * ${ao(.75/1.12)};
      if (abs(lu.x) < .53 && abs(luv.y - .5) < .54) { float tw = float(textureSize(uLogo, 0).x), mm = uLo.z * 1000.0, je = mm * 1.12 / tw, stufe = clamp(log2(max(pk, .01) * .8 / je), 0.0, 4.0); vec2 q = luv * ${ao(1/1.12)} + ${ao(.06/1.12)}, e = vec2(max(1.5, exp2(stufe)) / tw, 0.0), ey = vec2(0.0, e.x * 1.41);
        #define AB(p) ((textureLod(uLogo, p, stufe).b - .5) * 72.0 * je)
        abst = AB(q); if (abs(abst) < 9.0 + pk * 2.0) { rand_ = vec2(AB(q + e.xy) - AB(q - e.xy), AB(q + ey) - AB(q - ey)); rand_ /= max(length(rand_), .001); }
        if (luv.y > .155) { imB = abst > 0.0; float kb = ${i?"7.0":"6.0"}; kerbe = (1.0 - smoothstep(kb * .5, kb * .5 + max(pk, .8), abs(abst))) * min(1.0, kb / pk) * uLo.w; } else { klein = textureGrad(uLogo, q, l1, l2).g * uLo.w; umfeld = max(.62 * smoothstep(-26.0, -2.0, abst), smoothstep(-7.0, 3.0, AB(q - vec2(sign(-L.x) * 13.0 / (mm * 1.12), 0.0)))) * (1.0 - klein) * uLo.w; } } }
    /* Die Buchstaben tauchen mit der sinkenden Sonne auf (uLo.w): Solange das l\xE4uft, wird in ihnen beides gerechnet, senkrecht und waagerecht, und weich \xFCberblendet */
    int gaenge = imB && uLo.w > .001 && uLo.w < .999 ? 2 : 1; vec3 fa_ = vec3(0.0); vec4 li_ = vec4(0.0); float du_ = 1.0;
    for (int gang = 0; gang < gaenge; gang++) { quer = imB && uLo.w > .001 && (gaenge == 1 || gang == 1); farbe = uFarbe; dunkel = 1.0;
    if (quer) { P0 = vec2(P0.y - (uLo.y + (.19137 - .5) / 1.41 * uLo.z) * 1000.0, P0.x); dx = dx.yx; dy = dy.yx; float q = lx; lx = ly; ly = q; L = L.yxz; zieh = zieh.yx; }

    if (art == 0) {      /* ==================== imi-wave V1 ==================== */
      vec4 k1 = lx > 4.2 ? vec4(.5) : textureGrad(uKorn, P0 / 33.0, dx / 33.0, dy / 33.0); kn = (k1.xy - .5) * .60 + (vec2(h11(saat + 7.0), h11(saat + 8.0)) - .5) * .045;
      float ruhY = 1.0 - smoothstep(1.2, 3.6, ly), wackel = ruhY <= 0.0 ? 0.0 : ruhY * (n2(vec2(P0.y / 11.0, floor((P0.x + 20.0) / RAP) * 5.0)) - .5) * .30 + (1.0 - smoothstep(.7, 2.4, ly)) * (n1(P0.y / 2.3 + floor((P0.x + 20.0) / RAP) * 9.0) - .5) * .16;
      /* Gemittelt wird genau \xFCber anderthalb Bildpunkte: So bleibt jeder Grat eine scharfe Kante. F\xE4llt eine Rippe unter rund 4,5 Bildpunkte, z\xE4hlt immer mehr das gerechnete Mittel \xFCber eine ganze Rippe (kein Streifenmuster in der Ferne) */
      float w = lx * 1.5, X = P0.x + wackel, ganz = smoothstep(9.0, 13.0, lx); int n = w < 1.2 ? 2 : ${i?"5":"w < 4.6 || ganz > 0.0 ? 5 : 6"};
      vec3 LG = normalize(vec3(L.x, L.y, L.z + .30)); float sg = L.x > 0.0 ? 1.0 : -1.0, tanL = max(L.z, .0) / max(abs(L.x), .001), hochS = smoothstep(.34, .60, L.z), flanke = clamp(L.x / .07, -1.0, 1.0), sh = seite > 0.0 ? 1.0 : -1.0;
      vec4 sum = vec4(0.0), sum2 = vec4(0.0); vec3 rest = vec3(0.0), rest2 = vec3(0.0);
      for (int j = 0; j < ${i?10:13}; j++) { bool zwei = j >= ${i?5:7}; if (zwei ? ganz <= 0.0 : (j >= n || ganz >= 1.0)) { if (zwei) break; continue; }
        float q_ = (float(j) + .5) / float(n) - .5, ge = zwei ? 1.0 : 1.0 - 1.7 * abs(q_), u0 = zwei ? (float(j - ${i?5:7}) + .5) * ${i?"8.0":"6.6667"} - 20.0 : mod(X + q_ * w, RAP) - 20.0;      /* Grate bei \xB120: Der Sto\xDF zweier Platten liegt auf einem Grat (Platte beginnt bei 500 mm = 12,5 Rapporte) */
        float A = 1.0 + zieh.x * zieh.x, B = zieh.x * u0 + 34.641, C = u0 * u0 - 400.0, t = (-B + sqrt(max(B * B - A * C, 0.0))) / A, u = clamp(u0 + zieh.x * t, -20.0, 20.0);
        float wz = sqrt(1600.0 - u * u), z = 40.64 - wz, gr = smoothstep(19.15, 19.95, abs(u)); vec3 N = normalize(vec3(-u / wz * (1.0 - gr) - kn.x, -kn.y, 1.0));
        /* Schatten des Grats auf der Sonnenseite */
        float tanG = (6.0 + .10 * wackel - z) / max(20.0 - u * sg, .05), weichS = zwei ? .10 : .045 + .30 * w / float(n) / 40.0, s = smoothstep(-weichS, weichS, tanL - tanG);
        /* Um eine tiefe Sonne herum ist auch der Himmel hell (Dunst): Ihr Schein reicht weicher und tiefer in die Mulde als die Sonne selbst. So steht im Schatten ein runder Verlauf statt einer schwarzen Fl\xE4che */
        float dunst = smoothstep(-.46, .16, tanL - tanG) * max(dot(N, LG), 0.0);
        /* Hohe Sonne: kein langer Schatten mehr. Jede Rippe l\xE4uft ruhig von hell nach dunkel, und am Grat steht die messerscharfe Kante (ihr Foto wave-V1 frontal) */
        float dk = .5 + .5 * flanke * u / 20.0; s *= 1.0 - hochS * mix(.46 * (1.0 - u * u / 400.0), .46 * dk * dk + .20 * smoothstep(.80, 1.0, dk), abs(flanke));
        float hf = .60 + .40 * N.z + .09 * N.y + mix(-.075, .34, tiefL) * N.x * sg - 1.25 * (6.0 - z) / 40.0, ho = 0.0;
        if (uHof > .001) { float tH = (6.0 - z) / max(20.0 - u * sh, .05); ho = max(dot(N, LH), 0.0) * smoothstep(-.12, .12, LH.z / max(abs(LH.x), .02) - tH); }
        vec4 a = ge * vec4(max(dot(N, L), 0.0) * s, dunst, hf, 1.0); vec3 b = ge * vec3(.5 + .5 * N.z - .35 * N.y, ho, gr); if (zwei) { sum2 += a; rest2 += b; } else { sum += a; rest += b; } }
      sum /= max(sum.w, .001); rest /= ganz >= 1.0 ? 1.0 : (n == 2 ? 1.15 : n == 5 ? 2.96 : 3.45); if (ganz > 0.0) { sum2 /= sum2.w; rest2 /= ${i?"5.0":"6.0"}; sum = mix(sum, sum2, ganz); rest = mix(rest, rest2, ganz); }
      sonneF = sum.x; glF = sum.y; himF = sum.z; bodF = rest.x; hofF = rest.y; farbe *= 1.0 + (.10 + .14 * hochS) * rest.z * min(1.0, 1.5 / max(w, .4)) * (1.0 - ganz);
      /* Poren: sammeln sich in einem Streifen neben dem Grat, auf einer Flanke, von Rippe zu Rippe verschieden. Aus der Ferne nur ein ruhiger Mittelwert je Rippe, keine Flecken */
      float rp = floor(X / RAP), uM = mod(X, RAP) - 20.0, voll = h11(rp * 1.7 + 3.0), nahP = 1.0 - smoothstep(.45, 1.5, pk), fernP = smoothstep(.55, 1.5, pk);
      if (fernP < 1.0) { float streif = exp(-pow(max(uM + 17.0, 0.0) / 6.5, 2.0)) * (.22 + 1.25 * voll) + .055 + .05 * voll * exp(-pow((20.0 - uM) / 6.0, 2.0)), dichte = clamp(streif * (.30 + 1.45 * nest_(P0.y, rp)), 0.0, .95);
        vec4 a = pore(vec2(X, P0.y), 2.1, dichte * .80, .20, .55, 3.0, pk) + pore(vec2(X, P0.y) + 77.0, 1.35, dichte * .78, .11, .25, 9.0, pk) + pore(vec2(X, P0.y) + 131.0, 1.9, dichte * .42, .15, .42, 15.0, pk) + .6 * pore(vec2(X, P0.y) + 31.0, 4.3, .05 + .30 * dichte, .4, .95, 21.0, pk) * vec4(.55, .55, .10, 0.0);
        a *= nahP; float lichtP = dot(a.xy, L.xy); dunkel *= 1.0 - .80 * clamp(a.z, 0.0, 1.0); sonneF *= clamp(1.0 - lichtP * 1.0, .10, 1.5); sonneF *= 1.0 + .16 * a.w * clamp(dot(a.xy, vec2(1.0)), -1.0, 1.0); dunkel *= 1.0 - .16 * dichte * (1.0 - nahP) * (1.0 - fernP); }
      dunkel *= 1.0 - .16 * (.24 + .10 * voll) * fernP; kornStark = mix(1.0, .45, smoothstep(.8, 2.6, lx)); ripp = mix(floor((P0.x + 20.0) / RAP) * RAP * .001, vP.x, ganz); }

    else if (art == 4) {      /* ==================== ruhige Platte mit dem Logo als Relief ==================== */
      vec4 k1 = textureGrad(uKorn, P0 / 33.0, dx / 33.0, dy / 33.0); kn = (k1.xy - .5) * .50; vec3 N = vec3(-kn, 1.0); float schatten = 1.0;
      vec2 lu = (vP.xy - uLo.xy) / uLo.z, luv = vec2(lu.x + .5, lu.y * 1.41 + .5); vec2 g1 = dFdx(luv), g2 = dFdy(luv);
      if (uLo.w > .001 && abs(lu.x) < .62 && abs(lu.y) < .5) { float mm = uLo.z * 1000.0, e = max(2.2, pk * .8), tief = 5.0 * uLo.w; vec2 ex = vec2(e / mm, 0.0), ey = vec2(0.0, e / mm * 1.41);
        float stufe = clamp(log2(max(pk, .01) * 1.1 / (mm * 1.12 / float(textureSize(uLogo, 0).x))), 0.0, 4.0);
        #define HL(q) (tief * smoothstep(.37, .63, textureLod(uLogo, (q) * ${ao(1/1.12)} + ${ao(.06/1.12)}, stufe).b))
        float h0 = HL(luv), hx = HL(luv + ex) - HL(luv - ex), hy = HL(luv + ey) - HL(luv - ey); N += vec3(-vec2(hx, hy) / (2.0 * e), 0.0);
        float tl = max(L.z, .02) / max(length(L.xy), .02); vec2 ri = normalize(L.xy + 1e-5) / mm * vec2(1.0, 1.41); float r = 2.0; for (int j = 0; j < ${i?9:14}; j++) { float ho = HL(luv + ri * r) - h0 - r * tl; schatten = min(schatten, 1.0 - clamp(ho / (.25 + .05 * r), 0.0, 1.0)); r *= ${i?"1.42":"1.26"}; if (r * tl > tief) break; } }
      N = normalize(N); sonneF = max(dot(N, L), 0.0) * schatten; himF = 1.0 + .30 * dot(N, vec3(-.25 * sign(L.x), .30, 0.0)); bodF = 1.0 - .35 * N.y; hofF = max(dot(N, LH), 0.0);
      float nahP = 1.0 - smoothstep(.45, 1.5, pk); if (nahP > 0.0) { vec4 a = pore(P0, 2.6, .07, .15, .42, 5.0, pk) * nahP; dunkel *= 1.0 - .6 * a.z; } farbe *= 1.03; }

    else {      /* ==================== H\xF6henfelder: paper, groove, moon ==================== */
      vec2 T = art == 1 ? vec2(1000.0, 2750.0) : art == 2 ? vec2(500.0, 1000.0) : vec2(1000.0, 1375.0), ver = vec2(h11(saat), h11(saat + 5.0)); if (art == 2) ver.x = 0.0; vec2 sp = vec2(1.0, h11(saat + 9.0) > .5 && art != 3 ? -1.0 : 1.0); if (art == 1 && h11(saat + 2.0) > .5) sp.x = -1.0;
      vec2 uv = (Q * sp) / T + ver, gx = dx * sp / T, gy = dy * sp / T; float hoch = art == 1 ? 14.5 : art == 2 ? 4.5 : 7.0;
      float vorl = mod(nr + rh * 2.0 + 60.0, 3.0);      /* drei Vorlagen, nebeneinander und \xFCbereinander nie dieselbe */
      #define HOL(q) (art == 1 ? (vorl < .5 ? textureGrad(uPaper, q, gx, gy) : vorl < 1.5 ? textureGrad(uPaper2, q, gx, gy) : textureGrad(uPaper3, q, gx, gy)) : art == 2 ? textureGrad(uGroove, q, gx, gy) : textureGrad(uMoon, q, gx, gy))
      /* f\xFCr den Schattenstrahl reicht die einfach gefilterte Stufe: spart mehr als die H\xE4lfte der Rechenzeit, sieht gleich aus */
      float lodS = max(log2(max(px, .01) * float(textureSize(uPaper, 0).x) / T.x) - .25, 0.0);
      #define HOS(q) (art == 1 ? (vorl < .5 ? textureLod(uPaper, q, lodS) : vorl < 1.5 ? textureLod(uPaper2, q, lodS) : textureLod(uPaper3, q, lodS)) : art == 2 ? textureLod(uGroove, q, lodS) : textureLod(uMoon, q, lodS)).b
      vec4 r0 = HOL(uv); vec2 zu = zieh * sp / T; zu *= min(1.0, 4.0 / max(length(zieh), .01)); uv += zu * clamp(hoch - r0.b, 0.0, hoch) * .85; r0 = HOL(uv); uv += zu * (HOL(uv).b - r0.b) * -.5;
      float ko = art == 1 ? 46.0 : art == 2 ? 62.0 : 52.0; vec4 k1 = textureGrad(uKorn, P0 / ko, dx / ko, dy / ko); kn = (k1.xy - .5) * (art == 1 ? .58 : art == 2 ? .52 : .66);
      /* imi-paper: \xFCberall feines, sandiges Korn wie auf ihren Fotos. Drei Gr\xF6\xDFen \xFCbereinander, damit aus jeder Entfernung eine davon sichtbar ist; die feineren mitteln sich von selbst weg. Steht die Sonne tief, reicht weniger Neigung */
      if (art == 1) { vec2 pa = vec2(P0.x * .8 - P0.y * .6, P0.x * .6 + P0.y * .8), ax = vec2(dx.x * .8 - dx.y * .6, dx.x * .6 + dx.y * .8), ay = vec2(dy.x * .8 - dy.y * .6, dy.x * .6 + dy.y * .8);
        sand = textureGrad(uKorn, pa / 171.0, ax / 171.0, ay / 171.0); vec4 kg = textureGrad(uKorn, P0.yx / 520.0 + .21, dx.yx / 520.0, dy.yx / 520.0); vec2 sa = sand.xy - .5, sg_ = kg.yx - .5; sand = (sand - .5) * .6 + (kg - .5) * .7; float st = mix(.42, 1.0, smoothstep(.05, .55, L.z)); kn = (kn + vec2(sa.x * .8 + sa.y * .6, sa.y * .8 - sa.x * .6) * .62 + sg_ * .66) * st; }
      float da = art == 1 ? mix(.90, 2.7, smoothstep(.04, .70, L.z)) : art == 3 ? mix(1.0, 1.7, smoothstep(.25, .75, L.z)) : 1.0;      /* tiefe Sonne: die Falten bleiben Papier und werden kein Fels */
      vec3 N = normalize(vec3(-r0.rg * sp * da - kn, 1.0)); mitteN = N;
      /* Schatten: ein Strahl vom Punkt zur Sonne durch das H\xF6henfeld */
      float tl = max(L.z, .012) / max(length(L.xy), .02), s = 1.0, r = max(1.1, px * .9); vec2 ri = normalize(L.xy + 1e-5) * sp / T; float weit = (hoch - r0.b) / tl; for (int j = 0; j < ${i?9:15}; j++) { if (r > weit) break; float ho = (HOS(uv + ri * r) - r0.b) * da - r * tl; s = min(s, 1.0 - clamp(ho / (.10 + .045 * r), 0.0, 1.0)); r *= ${i?"1.55":"1.30"}; }
      if (art == 2) s = mix(s, 1.0, .60);      /* Sandkalk streut das Licht: Der Schatten in der Rille ist nie schwarz */
      sonneF = max(dot(N, L), 0.0) * s; himF = r0.a * (.55 + .45 * N.z + .30 * dot(N, vec3(-.25 * sign(L.x), .30, 0.0))) / .92; bodF = r0.a * (1.0 - .35 * N.y); hofF = max(dot(N, LH), 0.0) * r0.a;
      if (art == 1) { farbe *= vec3(.893, .902, .913) * (1.0 + sand.b * .20 + sand.a * .12); himF *= 1.0 + sand.b * .45; }      /* k\xFChles, helles Grau wie auf ihren Fotos: Mittags bleibt das Korn stehen, statt im Wei\xDF zu verschwinden */ if (art == 2) {      /* heller Sandkalk. In der Rille wird das Licht w\xE4rmer und weicher, wie auf ihrem Foto. Erst wo eine Rille nur noch wenige Bildpunkte misst, z\xE4hlt ihr gerechneter Anteil */
        float an = smoothstep(1.7, 4.2, lx), w = max(lx, .4), x = Q.x + zieh.x * -1.6, anteil = (rille_(x + w) - rille_(x - w)) / (2.0 * w), tiefe_ = mix(1.0 - smoothstep(.7, 3.1, r0.b), min(anteil * 1.15, 1.0) * .80, an); farbe *= vec3(1.062, .986, .893) * mix(vec3(1.0), vec3(.86, .75, .61), tiefe_);
        sonneF = mix(sonneF, max(L.z + .02, 0.0) * (1.0 - .45 * anteil * (1.0 - smoothstep(.2, .7, L.z))), an); himF = max(himF, .96); zurueck = 3.4; }
      if (art == 3) farbe *= vec3(.80, .762, .712) * (.90 + .20 * r0.a);
      kornStark = art == 1 ? 1.0 : 1.5; dunkel *= mix(1.0, r0.a, art == 3 ? .12 : .35); }

    if (gaenge == 2) { if (gang == 0) { fa_ = farbe; li_ = vec4(sonneF, glF, himF, bodF); du_ = dunkel; } else { float m = uLo.w; farbe = mix(fa_, farbe, m); vec4 q = mix(li_, vec4(sonneF, glF, himF, bodF), m); sonneF = q.x; glF = q.y; himF = q.z; bodF = q.w; dunkel = mix(du_, dunkel, m); } } }
    if (logoW && imB) { sonneF *= 1.0 + .26 * uLo.w * tiefL; glF *= 1.0 + .26 * uLo.w; }      /* Die waagerechten Rillen liegen genau in der Richtung der tiefen Sonne: Sie fangen das letzte Licht ein */
    if (logoW) { P0 = PW; dx = dxW; dy = dyW; L = LW_; zieh = zW; lx = length(vec2(dx.x, dy.x)); ly = length(vec2(dx.y, dy.y)); ripp = quer ? vP.x : ripp;
      if (kerbe > 0.0) { vec3 N = normalize(vec3(rand_ * (abst > 0.0 ? -1.0 : 1.0) * 1.1, 1.0)); sonneF = mix(sonneF, max(dot(N, L), 0.0) * .9, kerbe); glF *= 1.0 - .7 * kerbe; himF *= 1.0 - .42 * kerbe; bodF *= 1.0 - .3 * kerbe; }      /* die Kerbe: eine Flanke f\xE4ngt das Licht, die andere liegt im Schatten */
      { float ru = .42 * uLo.w * smoothstep(-.02, -.50, vP.y - uLo.y + uLo.z * .5 / 1.41); if (ru > 0.0) { sonneF = mix(sonneF, max(uLoF.z - glF * tiefL * .5, 0.0), ru); himF = mix(himF, .92, ru); } }      /* unter dem Logo laufen die Rillen flacher aus: Dort steht der Satz, und er braucht keinen Schein mehr */
      if (klein > 0.0) { float b = 1.0 - smoothstep(1.0, 4.0 + pk * .5, abst); vec3 N = normalize(vec3(-rand_ * b * .8 - kn * .4, 1.0)); sonneF = mix(sonneF, max(dot(N, L), 0.0) * .7 + .40 * tiefL, klein); glF = mix(glF, max(L.z, 0.0), klein); himF = mix(himF, 1.0, klein); bodF = mix(bodF, 1.0, klein); }      /* die kleine Zeile: glatte Buchstaben auf der H\xF6he der Grate */
      if (umfeld > 0.0) { sonneF *= 1.0 - .86 * umfeld; glF *= 1.0 - .8 * umfeld; himF *= 1.0 - .22 * umfeld; } }      /* sie stehen ein St\xFCck vor den Rillen und werfen einen weichen Schatten dahinter: So bleibt die Zeile lesbar */

    /* ---- Ungleichm\xE4\xDFig wie gewachsen: feine Sprenkel, Wolken, jede Platte eine Spur anders ---- */
    vec4 k2 = textureGrad(uKorn, P0.yx / 353.0, dx.yx / 353.0, dy.yx / 353.0), k3 = textureGrad(uKorn, P0 / 2310.0, dx / 2310.0, dy / 2310.0), k0 = textureGrad(uKorn, P0.yx / 83.0 + .37, dx.yx / 83.0, dy.yx / 83.0);
    farbe *= 1.0 + kornStark * ((k0.a - .5) * .16 + (k2.a - .5) * .15 + (k3.a - .5) * .07) + (n2(vP.xy * 1.7 + 9.0) - .5) * .030; if (art != 4 && !logoW) farbe *= 1.0 + (h11(saat) - .5) * .042;      /* jede Platte ist eine eigene: eine Spur heller oder dunkler, aber nie ein anderer Farbton */
    /* ---- Fuge: haarfein, und unten der Schattenspalt zum Boden ---- */
    float fb = art == 1 ? 2.4 : 1.8, fu = abs(mod(P0.x + 500.0 + 500.0, 1000.0) - 500.0), fh = abs(mod(P0.y + 1375.0, 2750.0) - 1375.0); if (P0.y < 1300.0) fh = 1e3; if (vier) { float b = uVier.y * 1000.0; fu = abs(mod(P0.x - uVier.x * 1000.0 + b * .5, b) - b * .5); fb = 3.0; } float fuge = max((1.0 - smoothstep(fb * .5, fb * .5 + lx * .7, fu)) * min(1.0, fb / max(lx, .01)), (1.0 - smoothstep(fb * .5, fb * .5 + ly * .7, fh)) * min(1.0, fb / max(ly, .01))); if (art == 4 || logoW) fuge = 0.0;
    float spalt = (1.0 - smoothstep(9.0, 14.0 + 1.3 * ly, P0.y)) * (uDeckAb > -5.0 ? 0.0 : 1.0); dunkel *= 1.0 - .82 * fuge; kontakt = 1.0 - .50 * exp(-P0.y / 95.0) - .22 * exp(-P0.y / 420.0);

    /* ---- Licht ---- */
    float fe = fenster(vP); if (vP.y < .95) { fe *= bank(vP); kontakt *= bankNah(vP); } vec3 kan = vec3(0.0); if (uKante.z > .001) { float k = d_ / .10; kan = vec3(1.0, .90, .74) * uKante.z * exp(-k * k); }
    float sonneG = sonneF + glF * tiefL * .50; vec3 E = uSoF * fe * sonneG + kan * (.25 + sonneF); if (uBaAn > .001) E += baender(vec2(ripp, vP.y)) * sonneG; if (uHof > .001) E += hofFarbe * hofF * 2.0;
    float fern = clamp(L.z, 0.0, 1.0); vec3 rueck = farbe * uSoF * fe * (.030 + .17 * fern) * zurueck * vec3(1.02, 1.0, .965);      /* Licht, das in der Mulde hin und her geht: macht die Schatten eine Spur warm */
    vec3 R = uHiF * himF * kontakt * (.62 + .38 * smoothstep(5.6, .6, vP.y)) + uBoF * bodF * kontakt * mix(1.35, .75, smoothstep(0.0, 2.6, vP.y)) + rueck * himF;
    vec3 c = farbe * dunkel * (E + R);
    /* matter Lack: nur flach gesehen heller, breit und k\xFChl */
    float flach = pow(1.0 - clamp(senk, 0.0, 1.0), 4.0); vec3 HV = normalize(L - v); float gl = pow(max(dot(mitteN, HV), 0.0), 9.0) * .045 * (1.0 + 7.0 * flach); c += (uHiF * vec3(.92, 1.0, 1.10) * .34 * flach * himF + uSoF * fe * gl * min(sonneF * 3.0, 1.0)) * dunkel;
    if (spalt > 0.0) c = mix(c, (uHiF * .118 + uSoF * .013 + uBoF * .22) * mix(1.0, .66, smoothstep(0.0, 11.0, P0.y)), spalt);      /* im Spalt liegt noch eine Spur Licht vom Boden, er ist nie ein schwarzer Strich */
    c *= uHell;

    /* ---- Logo in seinen echten Farben, genau wie das Original ---- */
    if ((art == 4 || logoW) && (uLoF.x > .001 || uLoF.y > .001)) { vec2 luv = vec2((vP.x - uLo.x) / uLo.z + .5, (vP.y - uLo.y) / uLo.z * 1.41 + .5); vec3 m = vec3(0.0);
      /* Kante: vier Proben je Bildpunkt aus der feinen Vorlage. So ist jeder Bogen glatt, und die Ecken bleiben scharf wie im Original */
      vec2 lp = luv * ${ao(1/1.12)} + ${ao(.06/1.12)}, l1 = dFdx(lp), l2 = dFdy(lp); float da = 0.0; if (luv.x > -.05 && luv.x < 1.05 && luv.y > -.05 && luv.y < 1.05) {
        #define LV(a, b) textureGrad(uLogo, lp + l1 * (a) + l2 * (b), l1 * .5, l2 * .5).rgb
        m = .25 * (LV(-.125, -.375) + LV(.375, -.125) + LV(.125, .375) + LV(-.375, .125)); da = clamp(max(m.r, m.g), 0.0, 1.0); } vec3 frei = m.r > m.g ? uRot : uGrau;
      /* Das Licht l\xE4uft von links \xFCber das Relief, hinter ihm steht die Farbe */
      float front = mix(-1.05, 2.05, uLoF.x), vor = front - luv.x, lauf = smoothstep(-.05, .05, vor), grund = max(smoothstep(-.10, .42, vor), smoothstep(.80, .98, uLoF.x)); float schein = exp(-vor * vor / .020) * smoothstep(0.0, .08, uLoF.x) * (1.0 - smoothstep(.92, 1.0, uLoF.x)); c *= 1.0 + .75 * schein;
      float mi = quer ? uLoF.w : klein > .5 ? max(L.z, .05) : uLoF.z, rel = clamp((sonneF + glF * tiefL * .5) / max(mi, .05), .35, 1.60) * (1.0 - .35 * kerbe);
      /* Die Wand wird hell, die Welle bleibt als weiches Relief stehen. Das Logo hat seine Farbe aus der Datei, die Rillen bleiben darin zu ahnen */
      vec3 gr = uWeiss * (.94 + (k0.a - .5) * .030 + (k2.a - .5) * .024) * mix(1.0, rel, .40); frei *= (1.0 + (k0.a - .5) * .06 + (k2.a - .5) * .04) * mix(1.0, rel, quer ? .30 : .12) * (quer ? .92 : .935);
      c = mix(c, gr * (1.0 + .10 * schein), grund); c = mix(c, frei * (1.0 + .5 * schein), da * lauf); }
    if (vP.y < uDeckAb - .003) discard; if (uDeckAb > -5.0 && vP.y < uDeckAb + .055) {      /* Unterkante der Platte: eine 5 cm hohe Fase, die sich nach unten wegdreht. Sie bekommt kein Fensterlicht mehr, daf\xFCr den Schein der B\xE4nder, die darunter austreten */
      float q = 1.0 - (vP.y - uDeckAb) / .055, f = smoothstep(.0, .10, q); vec3 g = vec3(0.0); for (int i = 0; i < 7; i++) { float d = (vP.x - ((float(i) + .5) / 7.0 - .5) * 2.4) / .343; g += uBaF[i] * (exp(-d * d * 1.5) + .12 / (1.0 + d * d * .5)); }
      c = mix(c, c * (.42 - .22 * q) + g * uSchein * (.05 + .30 * q * q), f); }
    float deck = uDeck;
    c = clamp(c, 0.0, 8.0); gl_FragColor = vec4(c, deck);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,TS=i=>`
  precision highp float; precision highp sampler2D;
  ${om}
  uniform sampler2D uKorn; uniform float uDeck, uHell, uAbend; uniform vec2 uLinse; uniform vec3 uFarbe; varying vec3 vP;
  void main() {
    vec2 P = vP.xz * 1000.0, dx = dFdx(P), dy = dFdy(P); vec3 blick = vP - cameraLokal_, v = normalize(blick); float ent = length(blick);
    float unsch = uLinse.y * abs(1.0 / max(ent, .02) - 1.0 / uLinse.x) * ent * 1000.0, px = max(length(dx), length(dy)), st = sqrt(1.0 + unsch * unsch / (px * px)); dx *= st; dy *= st;
    vec4 k0 = textureGrad(uKorn, P / 96.0, dx / 96.0, dy / 96.0), k1 = textureGrad(uKorn, P / 610.0, dx / 610.0, dy / 610.0), k2 = textureGrad(uKorn, P.yx / 3900.0, dx.yx / 3900.0, dy.yx / 3900.0);
    float wolke = n2(vP.xz * vec2(1.1, .8) + 3.0) * .5 + n2(vP.xz * 2.9 + 8.0) * .3 + n2(vP.xz * 7.3) * .2; vec3 farbe = vec3(.500, .489, .482) * (.86 + .28 * wolke) * (1.0 + (k0.a - .5) * .22 + (k1.a - .5) * .22 + (k2.a - .5) * .16);
    vec2 gx = dFdx(vP.xz), gy = dFdy(vP.xz); float fx = abs(mod(vP.x + 2.9, 3.0) - 1.5), fz = abs(vP.z - 2.4), wx = length(vec2(gx.x, gy.x)), wz = length(vec2(gx.y, gy.y)); float fuge = max((1.0 - smoothstep(.0016, .0016 + wx, fx)) * min(1.0, .0032 / wx), (1.0 - smoothstep(.0016, .0016 + wz, fz)) * min(1.0, .0032 / wz)); farbe *= 1.0 - .7 * fuge;
    WF = 2.6 - 1.1 * uAbend; float fe = fenster(vP); fe = 1.0 - (1.0 - fe) * mix(mix(.80, .40, smoothstep(.05, 1.1, vP.z)), mix(1.0, .74, smoothstep(.15, 1.5, vP.z)), uAbend); WF = 1.0; fe *= bank(vP); vec3 soB = mix(uSoF, vec3(dot(uSoF, vec3(.3, .6, .1))), .30 * uAbend);      /* abends: Lichtstreifen golden, dazwischen k\xFChl; vorn unter der Schrift ruhiger */ float ao = (1.0 - .45 * exp(-vP.z / .10) - .18 * exp(-vP.z / .6)) * (1.0 - .60 * exp(-vP.z / .022)) * bankNah(vP);
    vec3 E = soB * fe * (max(uSo.y, 0.0) * 1.15 + uAbend * .185) + uHiF * ao * (.55 + .30 * smoothstep(0.0, 4.0, vP.z)) * (1.0 - .12 * uAbend) + farbe * mix(uSoF, uHiF, uAbend) * .10 * ao; vec3 c = farbe * E;
    /* ge\xF6lter Estrich: Die Wand steht weich gespiegelt darin */
    vec3 r = vec3(v.x, -v.y, v.z) + vec3((k0.xy - .5) * .05, 0.0).xzy; float F = .028 + .50 * pow(1.0 - clamp(-v.y, 0.0, 1.0), 4.2); if (r.z < -.01) { float t = -vP.z / r.z; vec3 w = vP + r * t; w.z = 0.0; float hoehe = w.y; WF = 5.0 + 3.0 * t; float s = fenster(w); WF = 1.0; vec3 b = vec3(0.0); if (uBaAn > .001) { for (int i = 0; i < 3; i++) b += baender(w.xy + vec2(.10 * (1.0 + t), .16 * t) * (float(i) - 1.0)); b /= 3.0; }
      vec3 wand = vec3(.52) * (uSoF * s * (.10 + .80 * uSo.z) + uHiF * .8 + uBoF * .5 + b * .3) * smoothstep(0.0, .03 + .05 * t, hoehe); c += wand * F * (.75 + .5 * wolke) * ao; }
    /* nachts: farbiger Schein vom Fu\xDF der B\xE4nder */
    if (uHof > .001) { vec3 b = vec3(0.0); for (int i = 0; i < 7; i++) { float d = length(vec2((vP.x - uBa[i].x) * .9, vP.z + .02)), an = 1.0 - smoothstep(0.0, 1.4, uBa[i].w); b += uBaF[i] * an * .16 / (.10 + d * d * 2.4); } c += b * uHof * farbe * 1.4 * (.6 + .4 * ao); }
    c = clamp(c * uHell * (1.0 - smoothstep(4.6, 7.4, vP.z)), 0.0, 8.0); gl_FragColor = vec4(c, uDeck);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,AS=`
  precision highp float; precision highp sampler2D;
  ${om}
  uniform sampler2D uKorn; uniform float uHell, uWeg; varying vec3 vP, vN;
  void main() {
    if (vP.x < uWeg) discard;
    vec3 N0 = normalize(vN), N = N0, q = vec3(vP.x - uBank.x, vP.y, vP.z - uBank.y); bool steht = q.y < .369;      /* Wangen: Maserung senkrecht */
    /* Kanten 4 mm gerundet: Dort dreht sich die Fl\xE4che weich zur Nachbarfl\xE4che, so entsteht die feine Lichtkante */
    vec3 mi = steht ? vec3(sign(q.x) * .46, .185, 0.0) : vec3(0.0, .395, 0.0), hb = steht ? vec3(.025, .185, .150) : vec3(.60, .025, .185), pq = q - mi, ra = 1.0 - smoothstep(vec3(0.0), vec3(.0055 + .7 * length(fwidth(vP))), hb - abs(pq)); if (steht) ra.y = 0.0; N = normalize(N0 + sign(pq) * ra * (1.0 - abs(N0)) * .95);
    vec2 m = steht ? vec2(q.y, abs(N0.x) > .5 ? q.z : q.x + q.z) : vec2(q.x, abs(N0.y) > .5 ? q.z : q.y); m += sign(q.x) * (steht ? 3.0 : 0.0);
    float jahr = n2(vec2(m.x * 1.3, m.y * 34.0 + 2.2 * n2(m * vec2(1.6, 5.0)))) * .6 + n2(vec2(m.x * 5.0, m.y * 150.0)) * .4, korn = texture2D(uKorn, m * vec2(1.6, 14.0)).a;
    vec3 farbe = mix(vec3(.215, .148, .092), vec3(.365, .268, .178), jahr) * (.90 + .24 * (korn - .5)); if (!steht && abs(N0.x) > .5) {      /* Stirnseite: Hirnholz mit Jahresringen */
      vec2 h = vec2(q.z + .035, (q.y - .395) + .115); float rr = length(h) + (n2(h * 46.0) - .5) * .004, ring = fract(rr * 150.0), nn = n2(vec2(floor(rr * 150.0) * 3.1, 2.0)); farbe = mix(vec3(.285, .200, .128), vec3(.165, .108, .064), smoothstep(.45, .95, ring) * (.55 + .45 * nn)) * (.90 + .22 * (n2(q.zy * 900.0) - .5)); }
    vec3 p = vP + N * .004; float s = max(dot(N, uSo), 0.0), fe = fenster(p) * bank(p), innen = N0.y < -.5 ? .25 : 1.0; if (steht) innen = mix(.55, 1.0, smoothstep(.37, .05, q.y)) * (abs(N0.x) > .5 && N0.x * q.x < 0.0 ? .60 : 1.0);
    vec3 E = uSoF * fe * s * 1.05 + uHiF * innen * (.62 + .30 * N.y + .16 * N.z) + (uBoF * 1.4 + uSoF * .035) * innen * (.6 - .4 * N.y); vec3 c = farbe * E;
    vec3 v = normalize(vP - cameraPosition_), h = normalize(uSo - v); c += uSoF * fe * pow(max(dot(N, h), 0.0), 24.0) * .035 * step(.001, s);
    c *= 1.0 - .25 * (1.0 - smoothstep(0.0, .003, abs(q.y - .37)));
    gl_FragColor = vec4(clamp(c * uHell, 0.0, 8.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`.replace("cameraPosition_","uKam").replace("uniform sampler2D uKorn;","uniform vec3 uKam; uniform sampler2D uKorn;");function Ov(i){let n=20260320,r=()=>(n=n*48271%2147483647)/2147483647,s=()=>{let f=new Float32Array(262144);for(let k=0;k<f.length;k++)f[k]=r()+r()-1;return f},a=(f,k)=>{let z=[],D=0,j=Math.ceil(k*2.5);for(let K=-j;K<=j;K++){let I=Math.exp(-K*K/(2*k*k));z.push(I),D+=I}let W=new Float32Array(512*512),q=new Float32Array(512*512);for(let K=0;K<512;K++)for(let I=0;I<512;I++){let R=0;for(let V=-j;V<=j;V++)R+=f[K*512+(I+V&511)]*z[V+j];W[K*512+I]=R/D}for(let K=0;K<512;K++)for(let I=0;I<512;I++){let R=0;for(let V=-j;V<=j;V++)R+=W[(K+V&511)*512+I]*z[V+j];q[K*512+I]=R/D}return q},o=f=>{let k=0;for(let z of f)k+=z*z;return k=Math.sqrt(k/f.length),f.map(z=>z/k)},c=o(a(s(),1)),d=o(a(s(),2.3)),u=o(a(s(),6)),v=new Float32Array(512*512);for(let f=0;f<v.length;f++)v[f]=c[f]*.85+d[f]*.8+u[f]*.55;let x=o(a(s(),.75)),M=o(a(s(),1.9)),S=new Uint8Array(512*512*4),A=f=>Math.max(0,Math.min(255,Math.round(f)));for(let f=0;f<512;f++)for(let k=0;k<512;k++){let z=f*512+k;S[z*4]=A(127.5+(v[f*512+(k+1&511)]-v[f*512+(k-1&511)])*52),S[z*4+1]=A(127.5+(v[(f+1&511)*512+k]-v[(f-1&511)*512+k])*52),S[z*4+2]=A(127.5+v[z]*30);let D=x[z]*.8+M[z]*.6;S[z*4+3]=A(127.5+(D<0?D*46:D*28))}let y=new Vs(S,512,512,Fi);return y.wrapS=y.wrapT=ga,y.minFilter=Hr,y.magFilter=fi,y.generateMipmaps=!0,y.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),y.needsUpdate=!0,y}function Hv({renderer:i,eltern:e,LEICHT:t,bilder:n,hoehe:r=8.25,breite:s=26,tiefe:a=7.4,order:o=40}){let c=R=>({value:R}),d=(R,V,_e)=>new ae(R,V,_e),u=(R,V,_e,ue)=>new Wn(R,V,_e,ue),v={uSo:c(d(.9,.2,.3)),uSoF:c(d(1,1,1)),uHiF:c(d(.2,.2,.2)),uBoF:c(d(.05,.05,.05)),uFe:c(u(1.4,.05,0,.05)),uFe2:c(d(4.2,7.2,0)),uZug:c(1),uBaF:c(Array.from({length:7},()=>d(0,0,0))),uBa:c(Array.from({length:7},()=>u(0,.1,.02,-1))),uBaAn:c(0),uHof:c(0),uLinse:c(new tt(5,0)),uHell:c(1),uBank:c(u(-1.9,.3,.6,0)),uKorn:c(n.korn),uKam:c(d(0,0,1))},x={...v,uPaper:c(n.paper),uPaper2:c(n.paper2||n.paper),uPaper3:c(n.paper3||n.paper),uGroove:c(n.groove),uMoon:c(n.moon),uLogo:c(n.logo),uKante:c(u(-99,1,0,0)),uArt:c(new tt(0,0)),uVier:c(new tt(-2,1)),uLo:c(u(0,2.3,1.5,0)),uLoF:c(u(0,0,0,0)),uRot:c(am("#c00d0d")),uGrau:c(am("#4a4a49")),uWeiss:c(am("#f5f4f2")),uDeck:c(1),uDeckAb:c(-9),uSchein:c(0),uFarbe:c(d(.565,.565,.56))},M={...v,uAbend:c(0),uHell:c(1),uDeck:c(1),uFarbe:x.uFarbe},S=(R,V,_e)=>new dn({name:R,uniforms:V,transparent:!0,depthWrite:!0,depthTest:!0,blending:ro,blendEquation:Hs,blendSrc:Ma,blendDst:Es,blendSrcAlpha:Ma,blendDstAlpha:Es,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_e.replace(/cameraLokal_/g,"uKam").replace("varying vec3 vP;","uniform vec3 uKam; varying vec3 vP;")}),A=new Ei(s,r);A.translate(0,r/2,0);let y=new Fn(A,S("Wand",x,ES(t)));y.name="Wand",y.renderOrder=o,y.frustumCulled=!1,e.add(y);let f=new Ei(s,a);f.rotateX(-Math.PI/2),f.translate(0,0,a/2);let k=new Fn(f,S("Boden",M,TS(t)));k.name="Boden",k.renderOrder=o+1,k.frustumCulled=!1,e.add(k);let z={...v,uWeg:c(-99)},D=new dn({name:"Bank",transparent:!0,uniforms:z,vertexShader:"varying vec3 vP, vN; void main() { vP = position; vP.x = position.x + uBank.x; vP.z = position.z + uBank.y; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0); }".replace("varying","uniform vec4 uBank; varying"),fragmentShader:AS}),j=[[0,.395,0,1.2,.05,.37],[-.46,.185,0,.05,.37,.3],[.46,.185,0,.05,.37,.3]].map(([R,V,_e,ue,ce,Z])=>{let me=new ja(ue,ce,Z);return me.translate(R,V,_e),me}),W=new Rr;W.name="Bank",W.visible=!1,j.forEach(R=>{let V=new Fn(R,D);V.frustumCulled=!1,V.renderOrder=o+2,W.add(V)}),e.add(W),W.weg=z.uWeg;let q={uBaF:v.uBaF,uBreit:c(2.4),uAn:c(0)},K=new Ei(s,.06);K.rotateX(Math.PI/2),K.translate(0,0,-.03);let I=new Fn(K,new dn({name:"Unterkante",side:gi,uniforms:q,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uBaF[7]; uniform float uBreit, uAn; varying vec3 vP;
    void main() { vec3 c = vec3(0.0); for (int i = 0; i < 7; i++) { float d = (vP.x - ((float(i) + .5) / 7.0 - .5) * uBreit) / (uBreit / 7.0); c += uBaF[i] * (exp(-d * d * 1.6) + .16 / (1.0 + d * d * .6)); } c = vec3(.012) + c * .30 * uAn * (.35 + .65 * smoothstep(0.0, -.06, vP.z)); gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));return I.name="Unterkante",I.frustumCulled=!1,I.renderOrder=o+3,I.visible=!1,e.add(I),{wand:y,boden:k,u:x,uB:M,licht:v,bank:W,unterkante:I}}var RS=`
  precision highp float; varying vec2 vUv; uniform vec2 uT; uniform float uSaat;
  vec3 z3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  /* uSaat verschiebt den Zufall: So entstehen aus derselben Rechnung verschiedene Vorlagen */
  vec2 um(vec2 i, vec2 n) { return mod(mod(i, n) + n, n); }
  float g2(vec2 p, vec2 n, float s) { vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    #define G(o) dot(normalize(z3(um(i + o, n) + s + uSaat).xy - .5 + 1e-4), f - o)
    return mix(mix(G(vec2(0., 0.)), G(vec2(1., 0.)), u.x), mix(G(vec2(0., 1.)), G(vec2(1., 1.)), u.x), u.y) * 1.5; }
  /* weiches Minimum des Abstands zum Quadrat, dazu der Abstand zum n\xE4chsten Knick */
  vec2 zelle(vec2 q, vec2 n, float s, float k) { vec2 i = floor(q), f = fract(q); float su = 0.0, a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = o + .08 + .84 * z.xy - f; float d = dot(r, r) + (z.z - .5) * .22; su += exp(-k * d); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return vec2(-log(max(su, 1e-20)) / k, b - a); }
`,Vv=`
    /* ebene Fl\xE4chen, die an Knicken zusammensto\xDFen; k0, k1 = weichster und h\xE4rtester Knick */
    float falten(vec2 p, vec2 T, float c, float s, float k0, float k1) { vec2 n = floor(T / c + .5), q = p / T * n, m = floor(T / (c * 1.8) + .5); float kn = clamp(.5 + 1.1 * g2(p / T * m, m, s + 30.0), 0.0, 1.0); vec2 a = zelle(q, n, s, mix(k0, k1, kn)), b = zelle(q + .37, n, s + 11.0, mix(k1, k0, kn)); return a.x - b.x; }
    float weichDach(float h, float o) { return o * .5 * (1.0 + tanh((h - o * .5) / (o * .5))); }`,CS={paper:Vv+`
    /* Falte mit runder Kuppe: nach der einen Seite steiler, nach der anderen weich auslaufend */
    float kniff(float f, float steil, float sanft) { const float R = 6.0; float d = sqrt(f * f + R * R) - R; return exp(-d / mix(steil, sanft, smoothstep(-R, R, f))); }
    /* Abstand (mm) zum n\xE4chsten Knick eines Zellmusters mit Zellen von c mm */
    float knick(vec2 p, vec2 T, float c, float s) { vec2 n = floor(T / c + .5), m = T / n, q = p / m, i = floor(q), f = fract(q); vec2 mr = vec2(0.0), mg = vec2(0.0); float md = 1e9;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = (o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = o; } }
      float e = 1e9; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 o = mg + vec2(float(x), float(y)), r = (o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m; if (dot(mr - r, mr - r) > .01) e = min(e, dot(.5 * (mr + r), normalize(r - mr))); }
      return max(e, 0.0); }
    /* Falte: am Knick am h\xF6chsten (oder tiefsten), nach beiden Seiten l\xE4uft sie weich aus. rund = wie scharf der Knick ist (mm) */
    float falte(vec2 p, vec2 T, float c, float s, float lang, float rund) { float d = knick(p, T, c, s); return exp(-(sqrt(d * d + rund * rund) - rund) / lang); }
    /* Geknicktes Blatt: lauter ebene Fl\xE4chen, die an geraden Knicken zusammensto\xDFen; die Knicke treffen sich in Punkten.
       Am Punkt sind sie scharf, auf dem Weg zum n\xE4chsten werden manche weich. e0 = weich, e1 = scharf */
    float blatt(vec2 q, vec2 n, float s, float e0, float e1) { vec2 i = floor(q), f = fract(q); float d[9]; float a = 9.0, b = 9.0, c = 9.0; int j = 0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = o + .06 + .88 * z.xy - f; float e = dot(r, r) + (z.z - .5) * .20; d[j] = e; j++; if (e < a) { c = b; b = a; a = e; } else if (e < b) { c = b; b = e; } else if (e < c) c = e; }
      float k = mix(e1, e0, smoothstep(.02, .55, c - a)), su = 0.0; for (int l = 0; l < 9; l++) su += exp(-k * (d[l] - a)); return a - log(max(su, 1e-20)) / k; }
    float knicke(vec2 p, vec2 T, float c, float s, float e0, float e1) { vec2 n = floor(T / c + .5), q = p / T * n; return blatt(q, n, s, e0, e1) - blatt(q + .37, n, s + 11.0, e0, e1); }
    /* Lange Grate: gerade St\xFCcke zwischen zwei Knickpunkten, nie ein geschlossener Ring. Jeder f\xE4llt nach einer Seite steil ab und l\xE4uft nach der anderen weich aus; zu den Enden hin verliert er sich. anteil = wie viele St\xFCcke es gibt */
    float grat(vec2 p, vec2 T, float c, float s, float steil, float sanft, float anteil) { vec2 n = floor(T / c + .5), m = T / n, q = p / m, i = floor(q), f = fract(q), mr = vec2(0.0), mg = vec2(0.0); float md = 1e9, za = 0.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec3 z = z3(um(i + o, n) + s + uSaat); vec2 r = (o + .06 + .88 * z.xy - f) * m; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = o; za = z.z; } }
      float la = sqrt(md), e1 = 1e9, e2 = 1e9, h = 0.0; vec2 ia = um(i + mg, n);
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if ((x == 0 && y == 0) || x * x + y * y > 7) continue; vec2 o = mg + vec2(float(x), float(y)); float e = length((o + .06 + .88 * z3(um(i + o, n) + s + uSaat).xy - f) * m) - la; if (e < e1) { e2 = e1; e1 = e; } else if (e < e2) e2 = e; }
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if ((x == 0 && y == 0) || x * x + y * y > 7) continue; vec2 o = mg + vec2(float(x), float(y)), ib = um(i + o, n); vec3 w = z3(ia + ib + s + 40.0 + uSaat); if (w.x > anteil) continue; vec3 z = z3(ib + s + uSaat); vec2 r = (o + .06 + .88 * z.xy - f) * m; float e = length(r) - la, rest = e <= e1 + 1e-4 ? e2 : e1, d = max(dot(.5 * (mr + r), normalize(r - mr)), 0.0);
        h += (.45 + .55 * w.y) * smoothstep(0.0, .24 * c, rest) * exp(-(sqrt(d * d + 36.0) - 6.0) / (za > z.z ? steil : sanft)); }
      return h; }
    float hoehe(vec2 p, vec2 T) {
      vec2 n0_ = floor(T / 330.0 + .5), n1_ = floor(T / 190.0 + .5), n2_ = floor(T / 70.0 + .5), n3_ = floor(T / 24.0 + .5), g0 = p / T * n0_, g1 = p / T * n1_, g2_ = p / T * n2_, g3 = p / T * n3_;
      /* v = wie krumm die Knicke laufen: fast gerade, nur ein wenig Bogen */
      vec2 v = vec2(g2(g0, n0_, 1.0), g2(g0, n0_, 2.0)) * 8.0 + vec2(g2(g1, n1_, 3.0), g2(g1, n1_, 4.0)) * 3.0 + vec2(g2(g2_, n2_, 5.0), g2(g2_, n2_, 6.0)) * 2.6, q = p + v;
      float a = clamp(.5 + 1.7 * g2(g1 + .3, n1_, 9.0), 0.0, 1.0), b = clamp(.12 + 2.1 * g2(g0 + .7, n0_, 19.0), 0.0, 1.0), h = 0.0;
      /* gro\xDFe ebene Fl\xE4chen mit langen Knicken, dazwischen stellenweise kleinere */
      h += 22.0 * knicke(q, T, 330.0, 20.0, mix(24.0, 44.0, a), 120.0) + 6.0 * (.10 + .90 * a) * knicke(q + v.yx * .4, T, 190.0, 41.0, 18.0, 80.0) + 2.4 * b * b * knicke(q - v.yx * .3, T, 92.0, 67.0, 14.0, 44.0);
      /* lange Falten: ein Grat, eine Seite f\xE4llt steil ab, die andere l\xE4uft weich aus */
      h += 19.0 * (.25 + .75 * a) * grat(q, T, 480.0, 83.0, 26.0, 88.0, .66);
      /* und ein zweiter Satz, k\xFCrzer: breite weiche R\xFCcken mit einer scharfen Seite */
      h += 8.0 * (.15 + .85 * clamp(1.15 - a, 0.0, 1.0)) * grat(p - v * .5, T, 320.0, 97.0, 19.0, 62.0, .50);
      h += 2.6 * g2(g0, n0_, 13.0) + 1.5 * g2(g1, n1_, 14.0) + .40 * g2(g2_, n2_, 15.0) + .09 * g2(g3, n3_, 16.0);
      return weichDach(7.0 + h, 32.0) * .66; }`,groove:`
    float hoehe(vec2 p, vec2 T) {
      vec2 a = floor(T / 5.5 + .5), b = floor(T / 2.6 + .5), f = floor(T / 1.5 + .5), c = floor(T / 26.0 + .5), d = floor(T / 90.0 + .5); float w = g2(p / T * vec2(25.0, d.y), vec2(25.0, d.y), 2.0) * .45, x = mod(p.x + w, 20.0) - 10.0;
      /* breite, k\xF6rnige Stege, dazwischen weich ausgerundete Rillen; die Kanten sind br\xF6ckelig wie an ihrem Foto */
      float rau = g2(p / T * a, a, 5.0) * .42 + g2(p / T * b, b, 6.0) * .40 + g2(p / T * f, f, 7.0) * .18, bruch = smoothstep(.10, .55, g2(p / T * a, a, 9.0)), rand = 6.35 + g2(p / T * b, b, 8.0) * .55 - 1.15 * bruch, kr = abs(x);
      float q = clamp((kr - rand) / (10.0 - rand), 0.0, 1.0), delle = smoothstep(.30, .62, g2(p / T * a, a, 14.0));
      float oben = 3.6 + rau * .60 - delle * .30 + .20 * g2(p / T * c, c, 11.0) - .30 * smoothstep(rand - 1.6, rand, kr); return max(mix(oben, .9 + rau * .14, sin(q * 1.5708)), 0.0); }`,moon:Vv+`
    float schuppe(vec2 p, vec2 T, vec2 c, float s, float k) { vec2 n = floor(T / c + .5); return .42 - zelle(p / T * n, n, s, k).x; }
    float hoehe(vec2 p, vec2 T) {
      vec2 a = floor(T / 230.0 + .5), b = floor(T / 90.0 + .5), c = floor(T / 34.0 + .5), d = floor(T / 12.0 + .5), e = floor(T / 4.8 + .5), f = floor(T / 2.4 + .5);
      vec2 v = vec2(g2(p / T * b, b, 1.0), g2(p / T * b, b, 2.0)) * 13.0, w = vec2(g2(p / T * c, c, 3.0), g2(p / T * c, c, 4.0)) * 5.5, x = vec2(g2(p / T * d, d, 5.0), g2(p / T * d, d, 6.0)) * 2.4, q = p + v + w + x;
      float ga = g2(p / T * a, a, 21.0), rau = clamp(.92 + .75 * ga, .58, 1.4), h = 1.6 * g2(p / T * a, a, 7.0) + 1.5 * g2((p + w) / T * b, b, 8.0) + 1.1 * g2((p + w) / T * c, c, 9.0);
      h += 3.4 * falten(p + v + w, T, 74.0, 30.0, 40.0, 160.0) + rau * (2.0 * falten(p + w + x, T, 27.0, 44.0, 40.0, 160.0) + 1.7 * schuppe(q, T, vec2(24.0, 14.0), 50.0, 14.0) + 1.15 * schuppe(p + w + x * 1.5, T, vec2(12.0, 7.5), 57.0, 14.0) + .62 * schuppe(p + x, T, vec2(6.2, 4.4), 64.0, 14.0) + .40 * g2(p / T * e, e, 60.0) + .30 * g2(p / T * f, f, 61.0));
      return weichDach(3.0 + h, 7.0); }`},PS={paper:[1e3,2750,1024,2816],groove:[500,1e3,1024,2048],moon:[1e3,1375,1024,1408]};function Zl(i,e,t=1,n=0){let[r,s,a,o]=PS[e],c=Math.round(a*t),d=Math.round(o*t),u=new tt(r,s),v=new ya,x=new io(-1,1,1,-1,0,1),M=new Fn(new Ei(2,2));M.frustumCulled=!1,v.add(M);let S={type:Ii,format:Fi,depthBuffer:!1,wrapS:ga,wrapT:ga,minFilter:Hr,magFilter:fi,generateMipmaps:!0},A=new di(c,d,S),y=new di(c,d,{...S,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())}),f="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",k=(q,K)=>new dn({vertexShader:f,fragmentShader:q,uniforms:K,depthTest:!1,depthWrite:!1,blending:Qr,toneMapped:!1}),z=k(RS+CS[e]+"void main() { float h = hoehe(vUv * uT, uT); gl_FragColor = vec4(h, h, h, 1.0); }",{uT:{value:u},uSaat:{value:n}}),D=k(`precision highp float; varying vec2 vUv; uniform sampler2D uH; uniform vec2 uT, uP; uniform float uAo; float H(vec2 q) { return textureLod(uH, q, 0.0).r; } float HL(vec2 q, float l) { return textureLod(uH, q, l).r; }
    void main() { vec2 e = 1.0 / uP, mm = uT / uP; float h = H(vUv); vec2 s = vec2(H(vUv + vec2(e.x, 0.0)) - H(vUv - vec2(e.x, 0.0)), H(vUv + vec2(0.0, e.y)) - H(vUv - vec2(0.0, e.y))) / (2.0 * mm);
      float a = 1.0; for (int i = 0; i < 4; i++) { float l = 1.5 + float(i) * 1.1, r = exp2(l) * 1.1; vec2 o = e * r; float m = (HL(vUv + vec2(o.x, 0.0), l) + HL(vUv - vec2(o.x, 0.0), l) + HL(vUv + vec2(0.0, o.y), l) + HL(vUv - vec2(0.0, o.y), l)) * .25; a -= clamp((m - h) / (r * mm.x) * .9, -.05, .34); }
      gl_FragColor = vec4(s, h, clamp(a, uAo, 1.12)); }`,{uH:{value:A.texture},uT:{value:u},uP:{value:new tt(c,d)},uAo:{value:{paper:.55,groove:.64,moon:.42}[e]}}),j=i.getRenderTarget(),W=i.autoClear;return M.material=z,i.setRenderTarget(A),i.render(v,x),M.material=D,i.setRenderTarget(y),i.render(v,x),i.setRenderTarget(j),i.autoClear=W,A.dispose(),z.dispose(),D.dispose(),M.geometry.dispose(),y.texture}var gu=[177.62,125.97],Gv=[-82.39,-67.62],LS=[["#c00d0d","M103.27,84.31H83.09V67.62h20.18Zm-20.18,7.4h20.18v77.77H83.09Z"],["#c00d0d","M211.92,93.66a22.29,22.29,0,0,1,8.87,6.84,22,22,0,0,1,4.33,9.78,68.29,68.29,0,0,1,.69,11.24l-.14,48H205.29V121a15.89,15.89,0,0,0-1.4-7.12q-2.65-5.31-9.77-5.31-8.25,0-11.38,6.84a21.5,21.5,0,0,0-1.61,8.73v45.31h-20V124.17q0-6.76-1.39-9.84-2.52-5.52-9.85-5.52-8.5,0-11.45,5.52-1.6,3.14-1.6,9.35v45.8H116.62V91.85H136v12.77q3.71-5.93,7-8.45,5.81-4.45,15-4.46,8.73,0,14.11,3.84a22.37,22.37,0,0,1,6.56,9.14,25.22,25.22,0,0,1,9.7-9.84A29.57,29.57,0,0,1,202,91.71,26.54,26.54,0,0,1,211.92,93.66Z"],["#c00d0d","M259,84.31H238.82V67.62H259Zm-20.17,7.4H259v77.77H238.82Z"],["#4a4a49","M85.22,188.82a2.83,2.83,0,0,0,.54,1.45,3.11,3.11,0,0,0,2.51.88,5.55,5.55,0,0,0,1.74-.23,1.65,1.65,0,0,0,1.26-1.64,1.21,1.21,0,0,0-.62-1.09,6.55,6.55,0,0,0-2-.66l-1.53-.34a9.58,9.58,0,0,1-3.11-1.08,3.47,3.47,0,0,1-1.43-3.06,4.08,4.08,0,0,1,1.4-3.16,6,6,0,0,1,4.11-1.26A6.33,6.33,0,0,1,92,179.81a4.24,4.24,0,0,1,1.67,3.45H90.83a2,2,0,0,0-1.14-1.82,4,4,0,0,0-1.76-.35,3.32,3.32,0,0,0-1.87.46,1.43,1.43,0,0,0-.7,1.28,1.22,1.22,0,0,0,.69,1.14,8.66,8.66,0,0,0,1.88.58l2.48.59a6.19,6.19,0,0,1,2.45,1,3.45,3.45,0,0,1,1.27,2.88,4.08,4.08,0,0,1-1.5,3.23,6.37,6.37,0,0,1-4.24,1.28,6.9,6.9,0,0,1-4.4-1.27,4.18,4.18,0,0,1-1.6-3.47Z"],["#4a4a49","M96.49,179h3v8.69a4.94,4.94,0,0,0,.34,2.13,2.88,2.88,0,0,0,4.66,0,4.91,4.91,0,0,0,.35-2.13V179h3v8.7a7.23,7.23,0,0,1-.7,3.51q-1.31,2.31-5,2.31t-5-2.31a7.34,7.34,0,0,1-.7-3.51Z"],["#4a4a49","M120.05,179.41a3.35,3.35,0,0,1,1.33,1,4.09,4.09,0,0,1,.71,1.19,3.83,3.83,0,0,1,.26,1.48,4.24,4.24,0,0,1-.51,2,2.78,2.78,0,0,1-1.68,1.37,2.67,2.67,0,0,1,1.39,1.12,4.71,4.71,0,0,1,.41,2.22v.95A7.27,7.27,0,0,0,122,192a1.21,1.21,0,0,0,.54.81v.35h-3.26c-.09-.31-.15-.56-.19-.76a6.91,6.91,0,0,1-.13-1.22l0-1.31a2.7,2.7,0,0,0-.46-1.81,2.41,2.41,0,0,0-1.69-.45h-2.89v5.55h-2.89V179h6.77A6,6,0,0,1,120.05,179.41Zm-6.11,2.09v3.8h3.19a3.45,3.45,0,0,0,1.42-.23,1.59,1.59,0,0,0,.84-1.59,1.78,1.78,0,0,0-.81-1.73,2.91,2.91,0,0,0-1.37-.25Z"],["#4a4a49","M125.48,179.06h10.09v2.49h-7.15v3.25h6.27v2.46h-6.27v5.93h-2.94Z"],["#4a4a49","M141.83,179h3.35l5,14.15H147l-.94-2.91h-5.21l-1,2.91h-3.09Zm-.19,8.81h3.62l-1.79-5.57Z"],["#4a4a49","M153.63,180.52a6.59,6.59,0,0,1,9.52.6,5,5,0,0,1,1,2.64h-3a4,4,0,0,0-.73-1.54,3.21,3.21,0,0,0-4.83.38,6.33,6.33,0,0,0-.91,3.68,5.59,5.59,0,0,0,1,3.57A3,3,0,0,0,158.1,191a2.78,2.78,0,0,0,2.32-1,4.59,4.59,0,0,0,.73-1.64h2.94a6.44,6.44,0,0,1-2,3.77,5.67,5.67,0,0,1-4,1.45,6,6,0,0,1-4.75-2,7.91,7.91,0,0,1-1.73-5.4A7.83,7.83,0,0,1,153.63,180.52Z"],["#4a4a49","M177.08,181.55h-7.33v3h6.72V187h-6.72v3.64h7.68v2.54H166.86V179h10.22Z"],["#4a4a49","M194.23,179.35a4.71,4.71,0,0,1,2.41,1.79,6.43,6.43,0,0,1,1,2.29,10.92,10.92,0,0,1,.27,2.34,9.34,9.34,0,0,1-1.14,4.78,5.1,5.1,0,0,1-4.74,2.64h-6.1V179H192A7.73,7.73,0,0,1,194.23,179.35Zm-5.42,2.15v9.23h2.73a2.93,2.93,0,0,0,2.92-2.06,7.27,7.27,0,0,0,.45-2.7,6.51,6.51,0,0,0-.68-3.31,2.86,2.86,0,0,0-2.69-1.16Z"],["#4a4a49","M210.74,181.55h-7.33v3h6.72V187h-6.72v3.64h7.68v2.54H200.52V179h10.22Z"],["#4a4a49","M216,188.82a2.83,2.83,0,0,0,.54,1.45,3.12,3.12,0,0,0,2.52.88,5.48,5.48,0,0,0,1.73-.23,1.65,1.65,0,0,0,1.27-1.64,1.23,1.23,0,0,0-.62-1.09,6.74,6.74,0,0,0-2-.66l-1.53-.34a9.41,9.41,0,0,1-3.1-1.08,3.45,3.45,0,0,1-1.43-3.06,4,4,0,0,1,1.4-3.16,6,6,0,0,1,4.11-1.26,6.3,6.3,0,0,1,3.86,1.18,4.22,4.22,0,0,1,1.68,3.45h-2.84a2.06,2.06,0,0,0-1.15-1.82,4,4,0,0,0-1.76-.35,3.34,3.34,0,0,0-1.87.46,1.45,1.45,0,0,0-.7,1.28,1.22,1.22,0,0,0,.69,1.14,8.86,8.86,0,0,0,1.88.58l2.49.59a6.2,6.2,0,0,1,2.44,1,3.42,3.42,0,0,1,1.27,2.88,4.08,4.08,0,0,1-1.5,3.23,6.35,6.35,0,0,1-4.24,1.28,6.85,6.85,0,0,1-4.39-1.27,4.16,4.16,0,0,1-1.6-3.47Z"],["#4a4a49","M229.94,193.19H227V179h2.93Z"],["#4a4a49","M242.52,183.46a2.79,2.79,0,0,0-1.64-2,4.08,4.08,0,0,0-1.63-.31,3.53,3.53,0,0,0-2.8,1.28,5.83,5.83,0,0,0-1.1,3.88,4.78,4.78,0,0,0,1.19,3.69,3.9,3.9,0,0,0,2.7,1.08,3.49,3.49,0,0,0,2.44-.85,3.63,3.63,0,0,0,1.17-2.24h-3.27V185.6h5.89v7.59h-1.95l-.3-1.76a6.52,6.52,0,0,1-1.54,1.41,5.4,5.4,0,0,1-2.88.72,6,6,0,0,1-4.61-1.95,7.46,7.46,0,0,1-1.87-5.35,7.86,7.86,0,0,1,1.89-5.51,7.28,7.28,0,0,1,9.34-.7,5.07,5.07,0,0,1,1.88,3.41Z"],["#4a4a49","M248.54,179h3.1l5.62,9.87V179H260v14.15h-3l-5.76-10v10h-2.76Z"]];function Wv(i,e=2048){let n=e/(gu[0]*1.12),r=Math.round(e*gu[1]/gu[0]/1),s=document.createElement("canvas");s.width=e,s.height=r;let a=s.getContext("2d",{willReadFrequently:!0}),o=W=>(a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,e,r),a.setTransform(n,0,0,n,.06*gu[0]*n,.06*gu[1]*n),a.translate(Gv[0],Gv[1]),a.fillStyle="#fff",LS.forEach(q=>{(!W||q[0]===W)&&a.fill(new Path2D(q[1]))}),a.getImageData(0,0,e,r).data),c=o("#c00d0d").slice(),d=o("#4a4a49").slice(),u=e*r,v=new Uint8Array(u*4),x=e>>1,M=r>>1,S=1e9,A=W=>{let q=new Float32Array(x*M);for(let I=0;I<M;I++)for(let R=0;R<x;R++){let V=(I*2*e+R*2)*4,_e=Math.max(c[V],d[V])>127;q[I*x+R]=_e===W?0:S}let K=(I,R,V)=>{let _e=new Int32Array(V),ue=new Float32Array(V+1),ce=new Float32Array(V);for(let me=0;me<V;me++)ce[me]=I(me);let Z=0;_e[0]=0,ue[0]=-S,ue[1]=S;for(let me=1;me<V;me++){let Ve;do{let xe=_e[Z];Ve=(ce[me]+me*me-(ce[xe]+xe*xe))/(2*me-2*xe)}while(Ve<=ue[Z]&&--Z>-1);Z++,_e[Z]=me,ue[Z]=Ve,ue[Z+1]=S}Z=0;for(let me=0;me<V;me++){for(;ue[Z+1]<me;)Z++;let Ve=me-_e[Z];R(me,Ve*Ve+ce[_e[Z]])}};for(let I=0;I<x;I++)K(R=>q[R*x+I],(R,V)=>{q[R*x+I]=V},M);for(let I=0;I<M;I++)K(R=>q[I*x+R],(R,V)=>{q[I*x+R]=V},x);return q},y=A(!0),f=A(!1),k=18,z=new Float32Array(x*M);for(let W=0;W<z.length;W++)z[W]=Math.max(-k,Math.min(k,Math.sqrt(f[W])-Math.sqrt(y[W])));for(let W=0;W<3;W++)for(let[q,K]of[[1,0],[0,1]]){let I=new Float32Array(x*M);for(let R=0;R<M;R++)for(let V=0;V<x;V++){let _e=0;for(let ue=-2;ue<=2;ue++)_e+=z[Math.min(M-1,Math.max(0,R+ue*K))*x+Math.min(x-1,Math.max(0,V+ue*q))];I[R*x+V]=_e/5}z=I}let D=(W,q)=>z[Math.min(M-1,q)*x+Math.min(x-1,W)];for(let W=0;W<r;W++)for(let q=0;q<e;q++){let K=W*e+q,I=((r-1-W)*e+q)*4,R=q/2-.25,V=W/2-.25,_e=Math.max(0,Math.floor(R)),ue=Math.max(0,Math.floor(V)),ce=Math.max(0,R-_e),Z=Math.max(0,V-ue),me=(D(_e,ue)*(1-ce)+D(_e+1,ue)*ce)*(1-Z)+(D(_e,ue+1)*(1-ce)+D(_e+1,ue+1)*ce)*Z;v[I]=c[K*4],v[I+1]=d[K*4],v[I+2]=Math.max(0,Math.min(255,Math.round(127.5+me/k*127.5))),v[I+3]=255}let j=new Vs(v,e,r,Fi);return j.colorSpace=Rs,j.minFilter=Hr,j.magFilter=fi,j.generateMipmaps=!0,j.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),j.needsUpdate=!0,j}var Xo=[[6.57,1,-.015,-.012,0,0,1,.2,.02],[7,.996,.054,.077,.059,.045,1,.35,0],[8,.937,.211,.278,.486,.08,1,.77,.42],[9,.815,.352,.46,.714,.101,1,.89,.67],[10,.637,.47,.611,.827,.115,1,.94,.8],[11,.416,.555,.72,.885,.124,1,.96,.86],[12,.166,.602,.781,.911,.13,1,.97,.89],[13,-.095,.608,.788,.914,.131,1,.97,.9],[14,-.349,.573,.742,.895,.127,1,.96,.88],[15,-.58,.498,.645,.847,.118,1,.94,.82],[16,-.771,.389,.504,.754,.106,1,.91,.71],[17,-.909,.254,.329,.571,.087,1,.82,.51],[18,-.986,.101,.132,.19,.058,1,.55,.11],[18.72,-1,-.015,-.017,0,0,1,.2,.02]],Kl=(i,e,t)=>Math.min(t,Math.max(e,i)),vu=(i,e)=>{let t=0;for(;t<Xo.length-2&&i>Xo[t+1][0];)t++;let n=Xo[t],r=Xo[t+1],s=Kl((i-n[0])/(r[0]-n[0]),0,1);return n[e]+(r[e]-n[e])*s},IS=Xo[0][0],FS=Xo[Xo.length-1][0],pd=(i,e,t)=>(t=Kl((t-i)/(e-i),0,1),t*t*(3-2*t)),xu=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),DS=[1,1,1],zS=[1,.8,.72],US=[1,.665,.34],kS=[.99,.985,1.01],NS=[.9,.935,1.075],BS=[.9,.955,1.1];function qv(i){i=Kl(i,IS,FS);let e=[vu(i,1),vu(i,2),Math.max(vu(i,3),0)],t=Math.hypot(...e),n=e.map(A=>A/t),r=vu(i,4),s=vu(i,5),a=pd(11,15,i),o=1-pd(.06,.62,n[2]),c=xu(DS,xu(zS,US,a),Math.pow(o,.85)),d=xu(kS,xu(NS,BS,a),Math.pow(o,.9)),u=c[0]*.3+c[1]*.6+c[2]*.1,v=n[0]/Math.max(n[2],.02),x=1-Kl((n[2]-.08)/.24,0,1),M=2.12*Math.pow(Kl(r/.914,0,1),.3)*(1-.47*Math.pow(Kl((n[2]-.28)/.5,0,1),.8))*(1+.5*x*x)/Math.pow(u,.6)*(1+o*(.3*a-.1*(1-a))),S=.05+.235*Math.pow(s/.131,1.15)+.275*o*pd(6.62,7,i)*(1-pd(18.3,18.7,i));return{dir:n,sonne:c.map(A=>A*M),himmel:d.map(A=>A*S),boden:xu(c,d,.75*o*a).map(A=>A*.16*Math.pow(r/.914,.5)),zug:.86*Math.asinh(v),hoehe:Math.asin(n[1])*180/Math.PI,tief:o,abend:a}}function Xv(i,{bei:e,unten:t,breite:n,ende:r,order:s=61}){let a=i.LEICHT?.4:.25,o=Math.ceil((r-e)/a)+1,c=t+.8,d=r-.15,u=(x,M)=>{let S=nr((M-c)/(d-c),0,1);return[((x+.5)/7-.5)*n*(1-S),Math.max(.012,n/14*(1-S)*(1+1.8*S)),zv*(1-S)]},v=Nv(i,{ort:(x,M,S,A)=>{let y=u(x,M);A.set(y[0]+S*y[1],-M,y[2])},von:e,bis:e+(o-1)*a,reihen:o,quer:1,koerner:0,order:s,frei:0,leit:-1,tiefe:!1,gleich:[e-2,e-1,1e6,1000001]});return v.netz.name="Strom",v.netz.position.x=i.BAHN_X,v.wert.hinten.value=e-1,v.netz.visible=!1,v.netz.material.depthTest=!0,{netz:v.netz,setze(x,M,S=e){let A=M>.001&&x>0;v.netz.visible=A,A&&(v.wert.vorn.value=Math.min(S+x,r),v.wert.hell.value=M)}}}var Zo=(i,e,t)=>Math.min(t,Math.max(e,i)),OS=i=>`${Math.floor(i)}:${String(Math.floor(i%1*60)).padStart(2,"0")}`;function Zv({start:i,arten:e,tausche:t}){let n=i,r=!1,s="",a=!1,o=document.querySelector("main.lw")||document.body,c=document.documentElement,d=document.createElement("div");d.className="imi-flaeche",d.setAttribute("aria-hidden","true");let u=document.createElement("div");u.className="imi-feld",u.setAttribute("role","group"),u.setAttribute("aria-label","Sonne und Oberfl\xE4che einstellen"),u.innerHTML=`<div class="imi-bogen"><svg viewBox="0 0 320 70" aria-hidden="true"><path d="M20 58 Q160 -38 300 58"/><circle cx="20" cy="58" r="3.4"/><circle cx="300" cy="58" r="3.4"/></svg><p class="imi-zeit" aria-hidden="true"></p><span class="imi-ende imi-abend" aria-hidden="true">Abend</span><span class="imi-ende imi-morgen" aria-hidden="true">Morgen</span><div class="imi-sonne" role="slider" tabindex="0" aria-label="Uhrzeit" aria-valuemin="7" aria-valuemax="${18.25}"><i></i></div></div>
    <div class="imi-platten" role="radiogroup" aria-label="Oberfl\xE4che">${e.map((Ne,oe)=>`<button type="button" role="radio" aria-checked="${oe===0}" data-i="${oe}">${Ne}</button>`).join("")}</div>`,o.appendChild(d),o.appendChild(u);let v=u.querySelector(".imi-bogen"),x=u.querySelector(".imi-sonne"),M=u.querySelector(".imi-zeit"),S=[...u.querySelectorAll("button")],A=()=>{let Ne=Zo((n-7)/11.25,0,1),oe=1-Ne,ye=(1-oe)*(1-oe)*20+2*oe*(1-oe)*160+oe*oe*300,N=(1-oe)*(1-oe)*58+2*oe*(1-oe)*-38+oe*oe*58;x.style.left=(ye/320*100).toFixed(2)+"%",x.style.top=(N/70*100).toFixed(2)+"%";let Et=OS(n);Et!==s&&(s=Et,M.innerHTML=`<b>${Et}</b> Uhr`,x.setAttribute("aria-valuenow",n.toFixed(2)),x.setAttribute("aria-valuetext",Et+" Uhr"))},y=!1,f=!1,k=()=>{y||(y=!0,u.classList.add("benutzt"))},z=Ne=>{n=Zo(Ne,7,18.25),k(),A()},D=matchMedia("(prefers-reduced-motion: reduce)"),j=0,W=0,q=-1,K=0,I=null,R=()=>{j=0,W=0};["pointerdown","pointermove","touchstart","touchmove","wheel","keydown","scroll"].forEach(Ne=>addEventListener(Ne,R,{passive:!0,capture:!0}));let V=Ne=>{let oe=v.getBoundingClientRect();return 18.25-((Ne-oe.left)/oe.width*320-20)/280*(18.25-7)},_e=Ne=>Zo(V(Ne),7,18.25),ue=80,ce=null,Z=Ne=>ce.art==="flaeche"?ce.t0-(Ne-ce.x)/innerWidth*(a?9:11):V(Ne)-(ce.art==="griff"?ce.ab:0),me=()=>{let Ne=Zo(1-(performance.now()-ce.um0)/ue,0,1);return z(Zo(Z(ce.jx),7,18.25)+ce.rest*Ne*Ne),Ne>0},Ve=()=>{ce&&ce.los&&me()&&requestAnimationFrame(Ve)},xe=(Ne,oe)=>{ce.los=!0,ce.jx=Ne.clientX;try{oe.setPointerCapture(Ne.pointerId)}catch{}u.classList.add("zieht"),d.classList.add("zieht"),c.classList.add("imi-zieht"),k(),ce.um0=performance.now(),ce.rest=n-Zo(Z(Ne.clientX),7,18.25),Ve()},nt=()=>{ce=null,u.classList.remove("zieht"),d.classList.remove("zieht"),c.classList.remove("imi-zieht")},pt=(Ne,oe)=>{Ne.addEventListener("pointerdown",ye=>{if(ye.button||ce||oe==="bogen"&&ye.target.closest(".imi-sonne"))return;let N=ye.pointerType==="mouse";ce={id:ye.pointerId,art:oe,x:ye.clientX,y:ye.clientY,um:ye.timeStamp,los:!1,t0:n,ab:V(ye.clientX)-n},N&&ye.preventDefault(),N&&oe!=="flaeche"&&xe(ye,Ne)}),Ne.addEventListener("pointermove",ye=>{if(!(!ce||ce.id!==ye.pointerId||ce.art!==oe)){if(!ce.los){let N=Math.abs(ye.clientX-ce.x),Et=Math.abs(ye.clientY-ce.y);if(N<6||N<Et*1.1)return;xe(ye,Ne);return}ce.jx=ye.clientX,me()}}),Ne.addEventListener("pointerup",ye=>{!ce||ce.id!==ye.pointerId||ce.art!==oe||(!ce.los&&oe==="bogen"&&Math.hypot(ye.clientX-ce.x,ye.clientY-ce.y)<9&&ye.timeStamp-ce.um<600?z(_e(ye.clientX)):ce.los&&(ce.jx=ye.clientX,ce.rest=0,me()),nt())}),["pointercancel","lostpointercapture"].forEach(ye=>Ne.addEventListener(ye,N=>{ce&&ce.id===N.pointerId&&ce.art===oe&&(ye==="pointercancel"||N.target===Ne)&&nt()}))};pt(x,"griff"),pt(v,"bogen"),pt(d,"flaeche"),x.addEventListener("keydown",Ne=>{let oe={ArrowLeft:.25,ArrowUp:.25,ArrowRight:-.25,ArrowDown:-.25,PageUp:1,PageDown:-1}[Ne.key];if(oe)z(n+oe);else if(Ne.key==="Home")z(7);else if(Ne.key==="End")z(18.25);else return;Ne.preventDefault(),Ne.stopPropagation()}),addEventListener("keydown",Ne=>{if(Ne.key!=="Tab"||Ne.shiftKey||!r)return;let oe=document.activeElement;oe&&oe!==document.body&&oe!==document.documentElement||(Ne.preventDefault(),x.focus({preventScroll:!0}))});let qe=!1,fn=()=>{let Ne=document.activeElement;qe&&Ne&&u.contains(Ne)&&Ne.blur()};addEventListener("pointerdown",()=>{qe=!0},!0),addEventListener("keydown",()=>{qe=!1},!0),u.addEventListener("focusin",()=>{qe&&setTimeout(fn,0)}),["pointerup","click"].forEach(Ne=>addEventListener(Ne,()=>setTimeout(fn,0),!0));let an=[...document.querySelectorAll(".imi-jeplatte span")],Pe=[...document.querySelectorAll(".imi-vier span")],Je=Ne=>(Pe.forEach((oe,ye)=>oe.classList.toggle("da",f===!!ye)),Ne<4&&an.forEach(oe=>oe.classList.toggle("da",oe.dataset.p.split(" ").includes(String(Ne)))),S.forEach((oe,ye)=>{oe.setAttribute("aria-checked",ye===Ne),oe.tabIndex=ye===(Ne<4?Ne:0)?0:-1})),Mt=Ne=>{k(),f=!0,Je(Ne),t(Ne)};S.forEach((Ne,oe)=>{Ne.tabIndex=oe?-1:0,Ne.addEventListener("click",()=>Mt(oe)),Ne.addEventListener("keydown",ye=>{let N={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ye.key];if(!N)return;ye.preventDefault(),ye.stopPropagation();let Et=(oe+N+S.length)%S.length;Mt(Et),S[Et].focus({preventScroll:!0})})});let Ye=[...document.querySelectorAll(".lw-zeile.imi-selbst")],qt=Ye.map(()=>0),Qt=()=>Ye.forEach((Ne,oe)=>{let ye=Ne.querySelector("h2");if(!ye||!ye.offsetHeight)return;let N=Ne.getBoundingClientRect(),Et=ye.getBoundingClientRect();qt[oe]=Math.round(N.bottom-Et.top)}),Zt=()=>{let Ne=u.getBoundingClientRect();Ne.height>20&&o.style.setProperty("--imi-ueber",Math.round(innerHeight-Ne.top)+"px"),requestAnimationFrame(Qt)};if(window.ResizeObserver){let Ne=new ResizeObserver(Zt);[u,...Ye.map(oe=>oe.querySelector(".lw-text")||oe)].forEach(oe=>Ne.observe(oe))}return addEventListener("resize",Zt),setTimeout(Zt,0),A(),{ueberSatz:qt,zeit:()=>n,groesse(Ne){a=Ne,Zt()},licht(){},eigen:()=>y,eigenePlatte:()=>f,platte:Je,neu(){y=!1,f=!1,K=0,R(),u.classList.remove("benutzt")},wandern(Ne,oe,ye,N){Ne=Math.min(Ne,.1);let Et=oe&&!D.matches&&!ce;Et?j+=Ne:R();let Xe=I===null?0:Math.abs(N-I);if(I=N,Et&&j>=(y?90:20))W+=(.28-W)*Math.min(1,Ne*.8),n+=q*W*Ne,n<7.4&&(n=7.4,q=1),n>17.9&&(n=17.9,q=-1),K=n-ye,A();else if(!y){K=Xe>.8?0:K*Math.exp(-Xe*4);let At=Zo(ye+K,7,18.25);Math.abs(At-n)>.002&&(n+=(At-n)*(oe?1-Math.exp(-Ne*5):1),A())}},zeig(Ne,oe){let ye=oe&&Ne>.5;u.style.opacity=Ne.toFixed(3),!(ye===r&&u.dataset.da)&&(r=ye,u.dataset.da=1,u.classList.toggle("an",ye),d.classList.toggle("an",ye),document.documentElement.classList.toggle("imi-bedient",ye),u.inert=!ye,ye?Zt():nt())}}}function Kv({ziel:i,stand:e,platte:t,neu:n}){if(!/[?&]messe=1(&|$)/.test(location.search))return;document.documentElement.classList.add("imi-messe");let r=90,s=performance.now(),a=!1,o=0,c=document.querySelector(".lw-weg"),d=matchMedia("(prefers-reduced-motion: reduce)");["pointerdown","pointermove","touchstart","touchmove","wheel","keydown","input"].forEach(x=>addEventListener(x,()=>{s=performance.now(),a=!1,o++},{passive:!0,capture:!0}));let u=x=>{let M=window.LW.stand(),S=window.LW.roh(M.pS),A=window.LW.roh(M.pS+1e-6);return(S+(A-S)*x)*Math.max(1,(c?c.offsetHeight:document.documentElement.scrollHeight)-innerHeight)},v=x=>{let M=++o,S=scrollY,A=x-S,y=performance.now(),f=d.matches?0:1e3*Math.min(4.5,Math.max(1.4,Math.abs(A)/innerHeight*.4)),k=()=>{if(M!==o)return;let z=f?Math.min(1,(performance.now()-y)/f):1;window.scrollTo({top:S+A*(z<.5?4*z*z*z:1-Math.pow(2-2*z,3)/2),behavior:"instant"}),z<1&&requestAnimationFrame(k)};k()};setInterval(()=>{if(a||document.hidden||performance.now()-s<r*1e3)return;a=!0;let x=document.querySelector("#flw");if(x){x.reset(),x.classList.remove("gesendet");let S=x.querySelector(".form-status");S&&(S.textContent="")}document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur(),e()?(t(),setTimeout(n,1700)):n();let M=u(i);Math.abs(M-scrollY)>innerHeight*.25&&v(M)},1e3)}var yd=23.05,hs=i=>i/yd,md=17,Yv=[7.5,18.5],gd=2.4,vd=29.5,HS=2.9,lm=[2,3.4],cm=[22.47,23.01],yu=[11.85,17.78],VS=17.75,GS=mu([[4.2,7.3],[5,7.45],[5.9,7.7],[7.3,7.98],[8.25,8.3],[8.7,9.25],[9.05,11.2],[9.32,12.7],[9.62,14.3],[10,15.75],[10.5,16.7],[11.05,17.42],[11.55,18.05],[12,18.13]]),WS=mu([[11.8,17.75],[14.3,17.75],[15.1,16.2],[15.75,15.1],[16.55,8.1],[17.85,14.6]]),_u=[13.95,14.5],Mu=[15.9,16.5],Ko=[11.82,12.3],fs=[[17.95,18.6]],um=[18.6,19.3],bu=[20.25,21.3],$v=[18.6,19.15],Yl=22,qS=mu([[17.85,15],[18.6,15],[18.95,16.6],[19.3,17.72],[20.4,17.95],[23.1,17.98]]),xd={x:0,y:2.75,b:2.0098,bH:1.4617},XS=[[1.75,0,3.3,7,0,2.9,0,0],[3.2,-.25,2.2,5.6,0,1.85,0,.02],[4.25,-.55,1.6,4.7,0,1.35,0,.08],[5.2,-.44,1.25,2.5,-.08,1.25,0,.41],[5.85,-.32,1.15,1.76,-.08,1.15,0,.605],[6.35,-.28,1.17,1.68,-.04,1.18,0,.665],[6.74,-.26,1.34,1.05,.1,1.37,0,.2],[7.03,-.12,1.36,.6,.16,1.43,0,.04],[7.35,.02,1.26,.2,.125,1.355,0,0],[8.08,.14,1.26,.17,.235,1.345,0,0],[8.38,.2,1.36,.55,.4,1.42,0,.04],[8.72,.34,1.34,1.35,.52,1.34,0,.18],[9.05,.48,1.3,2.5,.34,1.3,0,.46],[9.45,.46,1.35,4,.1,1.35,0,.21],[9.9,.36,1.35,5,0,1.35,0,.121],[11.55,.06,1.35,4.95,-.1,1.35,0,.123],[12.3,.06,1.4,3.12,0,1.4,0,.375],[15.2,-.04,1.4,3.05,0,1.4,0,.39],[15.85,-.02,1.4,3.04,.02,1.4,0,.39],[16.7,.66,1.4,3.03,.66,1.4,0,.39],[17.8,.66,1.4,3.03,.66,1.4,0,.39],[18.1,.52,1.6,3.1,.52,1.6,0,.31],[18.75,0,2.44,3.62,0,2.44,0,0],[19.4,0,2.45,3.56,0,2.45,0,0],[20.3,0,2.45,3.5,0,2.45,0,0],[Yl,0,2.45,3.46,0,2.45,0,0],[22.3,0,.9,3.8,0,.9,0,0],[22.6,0,-2.7,4.9,0,-2.7,0,0],[23.01,0,-10.5,7.6,0,-10.8,0,0]],ZS=[[1.75,0,3,7,0,2.4,0,0],[3.2,-.1,2.1,5.8,0,1.5,0,.035],[4.25,-.35,1.6,5,.05,1.2,0,.14],[5.2,-.42,1.35,2.9,0,1.35,0,.36],[5.85,-.32,1.3,2,0,1.3,0,.48],[6.35,-.28,1.32,1.75,.04,1.33,0,.42],[6.72,-.2,1.34,1.1,.1,1.38,0,.16],[7.03,-.08,1.33,.54,.13,1.41,0,-.015],[7.35,.02,1.24,.29,.13,1.355,0,0],[8.08,.12,1.25,.25,.225,1.36,0,0],[8.38,.17,1.34,.55,.34,1.41,0,-.02],[8.72,.25,1.33,1.4,.4,1.33,0,.18],[9.05,.22,1.3,2.3,.1,1.3,0,.34],[9.45,-.06,1.35,3.4,-.16,1.35,0,.23],[9.9,-.26,1.35,4.1,-.32,1.35,0,.175],[11.55,-.34,1.35,4.05,-.34,1.35,0,.18],[12.3,.02,1.35,3,0,1.35,0,.38],[15.6,-.02,1.35,2.95,0,1.35,0,.39],[16.5,0,1.35,3.05,0,1.35,0,.39],[17.75,0,1.35,3.05,0,1.35,0,.39],[18.1,0,1.5,3.05,0,1.5,0,.32],[18.75,0,2.4,3.56,0,2.4,0,0],[19.4,0,2.4,3.5,0,2.4,0,0],[Yl,0,2.42,3.42,0,2.42,0,0],[22.3,0,.9,4,0,.9,0,0],[22.6,0,-2.9,5.2,0,-2.9,0,0],[23.01,0,-10.5,7.8,0,-10.8,0,0]];function KS(i){let e=i.korn,t=i.renderer;if(!e||e.uniforms.uRand)return;let n=o=>!o||!o.fragmentShader||!/d2 \* \.85/.test(o.fragmentShader)?!1:(e.uniforms.uRand={value:.85},o.uniforms.uRand=e.uniforms.uRand,o.fragmentShader=`uniform float uRand;
`+o.fragmentShader.replace(/d2 \* \.85/g,"d2 * uRand"),o.needsUpdate=!0,!0);if(n(e.material))return;let r=t.render,s=0,a=()=>{t.render=r};t.render=function(o,c){return o&&o.material&&o.material.uniforms===e.uniforms?(a(),n(o.material)):++s>4e3&&a(),r.call(t,o,c)}}var _d={weg:yd,laenge:vd,zone:Yv,breite:gd,leit:1,licht:[[0,0],[hs(1),2.6],[hs(1.6),6.6],[hs(1.9),9.8],[hs(2.15),12.6],[hs(2.4),14.2],[hs(2.8),15.3],[hs(3.3),15.85],[hs(3.7),16.35],[hs(4),md-.05],[hs(Yl),md-.05],[hs(22.35),20],[hs(22.65),25],[1,vd]],baue(i){let{szene:e,S_ST:t,BAHN_X:n,LEICHT:r,kamera:s,renderer:a}=i,o=i.KUNDE.station||{},c=t+md,d=new Rr;d.name="Station imi",d.position.set(n,-c,0),d.visible=!1,e.add(d);let u=r?.75:1,v={korn:Ov(a),paper:Zl(a,"paper",u),paper2:Zl(a,"paper",u,57),paper3:r?void 0:Zl(a,"paper",u,131),groove:Zl(a,"groove",u),moon:Zl(a,"moon",u),logo:Wv(a,r?1024:2048)},{wand:x,boden:M,u:S,uB:A,licht:y,bank:f,unterkante:k}=Hv({renderer:a,eltern:d,LEICHT:r,bilder:v}),z=Xv(i,{bei:c-2.4,unten:t+Yv[1],breite:gd,ende:60+vd}),D=kv(1).map(([We,J])=>[((We+J)/2-.5)*gd,(J-We)/2*gd]),j=i.U.uSp.value,W=We=>{let J=j[We];return J.isVector3?[J.x,J.y,J.z]:J.isColor?[J.r,J.g,J.b]:J},q=0,K=null,I=Zv({start:VS,arten:Bv,tausche(We){We!==(K?K.nach:q)&&(K&&(q=K.nach),K={von:q,nach:We,t:0,seite:y.uSo.value.x>0?1:-1})}}),R=!1;Kv({ziel:13/yd,stand:()=>R,platte:()=>{(q||K)&&(K&&(q=K.nach),K=q?{von:q,nach:0,t:0,seite:y.uSo.value.x>0?1:-1}:null,I.platte(0))},neu:()=>I.neu()}),KS(i);let V=Uv(9),_e=sm("ak-schild",`<i></i>${o.schild||"F\xFCr imi inszeniert"}`),ue=sm("imi-uhr",""),ce="",Z=0,me=!1,Ve=!1,xe=!1,nt=1,pt=0,qe=document.querySelector("main.lw")||document.body,fn=[[1.9,"ruhe"],[3.2,"wirbel"],[4.55,"stopp"],[4.85,"finale"]],an="aus",Pe=-1,Je=0,Mt=(We,J)=>{if(!We.ton||!We.ton.ereignis)return;let ht="aus";fn.forEach(([rt,Pt])=>{J>=rt&&(ht=Pt)});let vt=Math.round(nr((J-3.2)/1.35,0,1)*16)/16;vt!==Pe&&(Pe=vt,We.ton.ereignis("station-wirbel",vt)),ht!==an&&(an=ht,We.ton.ereignis("station",ht)),Je<$v[1]&&J>=$v[1]&&J-Je<.5&&We.ton.ereignis("station-akzent"),Je=J},Ye=!1,qt=0,Qt=1.6,Zt=!1,Ne=!1,oe=!1,ye=0,N=null,Et=92,Xe=!1,At=Sa(0,0,0),ut=Sa(0,0,0),pn=Sa(0,1,0),zt=Sa(0,0,0),B=new pi,L=new pi,fe=new ai,Ae=We=>[1,2,3,4,5,6,7].map(J=>mu(We,J)),Be=i.param&&i.param.get("ak")?i.param.get("ak").split("_").map(Number):null;function Ue(We,J){let ht=Zs(nr((We-lm[0])/(lm[1]-lm[0]),0,1))*(1-Zs(nr((We-cm[0])/(cm[1]-cm[0]),0,1)));if(ht>0||Be){let rt=N.map(ot=>ot(We)),Pt=2*Math.tan((Ye?60:45)*Math.PI/360),vn=Zs(ye)*Ot(12,12.4,We)*(1-Ot(17.4,17.9,We));if(vn>0){let ot=rt[1]/(rt[2]*Pt)+.5-rt[6],xn=vi(rt[1],1,vn),qn=vi(rt[2],Ye?1.7:1.5,vn);rt[4]+=xn-rt[1],rt[1]=xn,rt[3]=rt[0]+(rt[3]-rt[0])*qn/rt[2],rt[2]=qn,rt[6]=xn/(qn*Pt)+.5-ot}if((Ne||oe)&&(rt[6]+=(Ne?.032:.028)*Ot(9,9.45,We)*(1-Ot(11.3,11.8,We))),Ye){let ot=qt*Ot(11.6,12.4,We)*(1-Ot(17.95,18.7,We));rt[0]+=ot,rt[3]+=ot}if(Zt){let ot=Ot(18.2,18.8,We)*(1-Ot(Yl,21.85,We));rt[0]*=1-.65*Ot(15.6,16.2,We)*(1-Ot(16.2,16.6,We)),rt[6]+=(.15+.055*Ot(13.9,14.25,We))*Ot(11.9,12.4,We)*(1-Ot(17.9,18.4,We))+.1*ot+.09*Ot(9.1,9.5,We)*(1-Ot(11.2,11.8,We))+.075*Ot(4.4,5.2,We)*(1-Ot(6.35,6.7,We)),rt[2]*=1+.24*ot}let lt=I.ueberSatz,Tn=lt.length>2&&lt[0]?vi(vi(lt[0],lt[1],Ot(13.85,14.2,We)),lt[2],Ot(15.85,16.2,We)):0;Tn&&We>11.8&&We<18.4&&(rt[6]+=Math.max(0,rt[1]/(rt[2]*Pt)+.5-rt[6]-(1-(Tn+22)/innerHeight-.012))*Ot(11.85,12.3,We)*(1-Ot(17.85,18.3,We)));let ee=Ot(.5,3,rt[2]),xt=.25*ee*(1-Ot(18.3,18.9,We));At.set(n+rt[0]+J.zx*xt,-c+rt[1],rt[2]),ut.set(n+rt[3],-c+rt[4],rt[5]);let Ee=Be||globalThis.__ak;Ee&&(At.set(n+Ee[0],-c+Ee[1],Ee[2]),ut.set(n+Ee[3],-c+Ee[4],Ee[5])),fe.lookAt(At,ut,pn),L.setFromRotationMatrix(fe),zt.copy(s.position),B.copy(s.quaternion);let Ie=Ee?1:ht;s.position.copy(zt).lerp(At,Ie),s.quaternion.copy(B).slerp(L,Ie),s.fov=Ye?vi(Et,60,Ie):vi(s.fov,Et,Ie);let wt=s.aspect;s.setViewOffset(wt,1,0,Ee?Ee[6]||0:rt[6]*Ie,wt,1),Xe=!0}else Xe&&(Xe=!1,s.clearViewOffset());if(globalThis.__imiSpur){s.updateMatrixWorld();let rt=Sa(n,-J.front,0).project(s);globalThis.__imiSpur.push([We,J.front-t,s.position.y+c,s.position.z,rt.y])}{let rt=1.02*Qt*(Ye?3.521835:2.510052)/4;S.uVier.value.set((Ye?qt:.66)-2*rt,rt)}y.uKam.value.set(s.position.x-n,s.position.y+c,s.position.z);let vt=Math.hypot(At.x-ut.x,At.y-ut.y,At.z-ut.z);y.uLinse.value.set(Math.max(vt*.98,.05),.0026*(1-Ot(.5,1.6,vt)))}let bt=We=>{let J=0,ht=Math.hypot(We[0],We[1],We[2]+.3),vt=We[0]>0?1:-1,rt=We[2]/Math.max(Math.abs(We[0]),.001),Pt=1-Ot(.1,.42,We[2]);for(let vn=0;vn<16;vn++){let lt=(vn+.5)*2.5-20,Tn=Math.sqrt(1600-lt*lt),ee=40.64-Tn,xt=Math.hypot(lt/Tn,1),Ee=-lt/Tn/xt,Ie=1/xt,wt=rt-(6-ee)/Math.max(20-lt*vt,.05);J+=Math.max(Ee*We[0]+Ie*We[2],0)*Ot(-.1,.1,wt)+.5*Pt*Ot(-.46,.16,wt)*Math.max((Ee*We[0]+Ie*(We[2]+.3))/ht,0)}return J/16},yt=(We,J,ht=1)=>We.set(J[0]*ht,J[1]*ht,J[2]*ht),St=(We,J,ht)=>We.map((vt,rt)=>vi(vt,J[rt],ht));return{groesse(We){Ye=We<1,Qt=We,qt=Math.min(.72,.5*1.1547*2.95*We/1.19-.09),S.uLo.value.set(xd.x,xd.y,We<.66?xd.bH:xd.b,0),Zt=We>1&&innerHeight<=480,Ne=Ye&&innerWidth<=560&&innerHeight<=740,oe=!Ye&&!Zt&&innerHeight<=820,Et=nr(2*Math.atan(Math.tan(27*Math.PI/180)/We)*180/Math.PI,45,92),N=Ae(Ye?ZS:XS),I.groesse(Ye),y.uBank.value.set(Ye?-.75:Zt?-2.4:-1.92,.3,.6,1)},bild(We){let J=We.t*yd,ht=We.dt;Mt(We,J),_e.zeig(Ot(.25,.5,J)*(1-Ot(3.85,4.1,J)));let vt=J>.9&&We.t<1;if(d.visible=vt,!N)return;vt&&Ue(J,We);let rt=Ot(yu[0],yu[0]+.3,J)*(1-Ot(yu[1],yu[1]+.35,J));R=vt&&rt>.5,I.zeig(rt,vt),I.wandern(ht,rt>.9&&J<yu[1],WS(J),J);let Pt=V(I.zeit(),ht),vn=vi(vi(GS(J),Pt,Ot(Ko[0],Ko[1],J)),qS(J),Ot(17.85,18.5,J)),lt=qv(vn),Tn=`${Math.floor(vn)}:${String(Math.floor(vn%1*60)).padStart(2,"0")} Uhr`;Tn!==ce&&(ce=Tn,ue.textContent=Tn),ue.zeig(Ot(4.75,5.1,J)*(1-Ot(11.6,11.85,J)));let ee=1-.52*(1-Ot(8.6,9.25,J)),xt=lt.tief*lt.abend*Ot(8.6,9.2,J),Ee=.5+(s.position.y+c)/(2*Math.tan(s.fov*Math.PI/360)*Math.max(s.position.z,.1)),Ie=Oe=>Oe[0]*.2126+Oe[1]*.7152+Oe[2]*.0722,wt=.33*ee*(1-.16*ye)*(Ie(lt.sonne)*(lt.dir[1]*1.15+xt*.185)*.82+Ie(lt.himmel)*.8*(1-.12*xt)+vi(Ie(lt.sonne),Ie(lt.himmel),xt*.8)*.05),ot=J<Ko[0]||J>fs[0][0]?0:(K?K.nach:q)%5?K?K.nach:q:q===5?1:0,xn=(ot?1:vi(.44,.93,Ot(.12,.85,lt.dir[2]/Math.max(Math.abs(lt.dir[0]),.01))))*[.565,.505,.555,.375][ot]*((ot?lt.dir[2]*.95:bt(lt.dir))*Ie(lt.sonne)*.86+Ie(lt.himmel)*.92+Ie(lt.sonne)*.035),qn=vt&&J>8.5&&(J<9.25?!0:J>18.8?Ee>.09:wt>(me?.196:.212));qn!==me&&(me=qn,document.documentElement.classList.toggle("imi-hell",me));let Yn=vt&&J>8.5&&(J>18.8?Ee>.09:xn>(xe?.176:.186));Yn!==xe&&(xe=Yn,document.documentElement.classList.toggle("imi-kopf-hell",xe)),globalThis.__imiSpur&&(globalThis.__imiHell={h:J,t:vn,boden:+wt.toFixed(3),wand:+xn.toFixed(3),hell:me,kopfHell:xe});let En=vt&&J>18.6&&J<21.15;En!==Ve&&(Ve=En,document.documentElement.classList.toggle("imi-gold",En));let Ln=J>18.1&&J<18.8?1:J>21.77&&J<22.67?2:J>=18.8&&J<22.67?1:0;if(Ln!==pt){pt=Ln;let Oe=document.documentElement.classList;Oe.toggle("imi-kopf-weg",Ln===2),Oe.toggle("imi-logo-allein",Ln>0)}let Di=Math.round((1-.64*Ot(4.75,5.4,J))*(J>19.1?0:1)*25)/25+(J>19.1?1:0);if(Di!==nt&&(nt=Di,qe.style.setProperty("--lw-oben",J>19.1||Di>=1?"":String(+(Di*.85).toFixed(3)))),!vt){z.setze(0,0);return}i.korn&&i.korn.uniforms.uSaum&&(i.korn.uniforms.uSaum.value*=1-Ot(2.1,2.8,J)*(1-Ot(22.7,23,J)));let Vi=nr(lt.zug,-3.2,3.2),Gi=Ot(4.02,4.26,J),Ti=Zs(nr((J-4.3)/1.25,0,1)),Cr=Ot(5.55,6,J);y.uFe.value.set(1.4,.024+.018*Math.abs(Vi),Vi,.03+.035*Math.abs(Vi));let wa=y.uFe2.value.z-Vi*y.uFe2.value.x,oo=wa+.7-1.4*Math.round((wa+.7)/1.4),Ks=.7-y.uFe.value.y,xr=Ot(4.24,5.35,J),Cs=xr<1?St([.35,.3,1],lt.dir,Zs(xr)):lt.dir,Ys=Math.hypot(...Cs),ds=Cs.map(Oe=>Oe/Ys);y.uSo.value.set(...ds);let $s=bt(lt.dir),Ea=bt(ds),Ta=$s/Math.max(Ea,.05);for(let Oe=0;Oe<7;Oe++){let mt=W(Oe),Lt=D[Oe],Ht=4.24+(6-Oe)*.075,jt=Ot(Ht,Ht+.66,J),Kt=Math.max(mt[0],mt[1],mt[2],.001);y.uBa.value[Oe].set(vi(Lt[0],oo+(Oe-3)*1.4,Ti),vi(Lt[1],Ks,Ti),vi(.012,y.uFe.value.w,Ti),J<4.3?md-(We.front-t):-1);let In=mt.map((Xt,It)=>(Xt/Kt*HS*(1-jt)+lt.sonne[It]*jt)*Ta);y.uBaF.value[Oe].set(In[0],In[1],In[2])}y.uBaAn.value=(Gi+.55*Gi*(1-Gi))*(1-Cr),y.uHof.value=Ot(1.9,2.8,J)*.55*(1-Ot(4.3,5.2,J)),A.uAbend.value=lt.tief*lt.abend*Ot(8.6,9.2,J),S.uDeck.value=Gi,A.uDeck.value=Gi*(J>18.9?0:1),i.U.bandHell.value*=(1-.52*Ot(1.9,3,J)*(1-Ot(22.67,22.91,J)))*(1-Gi)+Gi*Ot(22.67,22.91,J);let ps=Ot(22.43,22.71,J);i.leuchten&&(i.leuchten.strength*=(1-.88*Ot(4.72,5,J)*(1-.3*Ot(6.05,6.55,J)*(1-Ot(8.6,9.1,J)))*(1-ps))*(1-Ot(18.1,18.8,J)*(1-ps))),i.korn&&i.korn.uniforms.uRand&&(i.korn.uniforms.uRand.value=vi(vi(vi(vi(.85,.6,Ot(4.7,5.4,J)),.26,Ot(8.7,9.25,J)),vi(.5,.08,Ot(bu[0],bu[1],J)),Ot(18.5,19.3,J)),.85,ps)),yt(y.uSoF.value,lt.sonne,Cr),yt(y.uHiF.value,lt.himmel,Ot(4.2,5.35,J)),yt(y.uBoF.value,lt.boden,Cr),y.uZug.value=1-Ot(18.1,18.8,J),A.uHell.value=ee,y.uHell.value=1-.1*Ot(6.55,7.15,J)*(1-Ot(8.25,8.85,J));let ms=(Oe,mt,Lt,Ht)=>{S.uArt.value.set(Oe,mt);let jt=Ye?1.5:2.7;S.uKante.value.set(s.position.x-n+Ht*vi(jt,-jt,Lt),-Ht,1.1*Math.sin(Math.PI*nr(Lt,0,1)),0)};if(K&&(K.t+=ht/1.6,(K.t>=1||J>fs[0][0])&&(q=K.nach,K=null)),!I.eigenePlatte()){let Oe=J>(Mu[0]+Mu[1])/2?5:J>(_u[0]+_u[1])/2?1:0;Oe!==q&&(q=Oe,K=null,I.platte(Oe))}{let Oe=(K?K.nach:q)===2?1:0;ye+=nr(Oe-ye,-ht/1.5,ht/1.5)}let F=J<Ko[0]?0:q,le=([Oe,mt])=>Zs(nr((J-Oe)/(mt-Oe),0,1));if(J>fs[0][0]&&J<fs[0][1])ms(F,6,Zs(nr((J-fs[0][0])/(fs[0][1]-fs[0][0]),0,1)),-1);else if(!I.eigenePlatte()&&J>_u[0]&&J<_u[1])ms(0,1,le(_u),-1);else if(!I.eigenePlatte()&&J>Mu[0]&&J<Mu[1])ms(1,5,le(Mu),1);else if(J>Ko[0]&&J<Ko[1]&&q)ms(0,q,le(Ko),-1);else if(K&&F===q&&J<fs[0][0])ms(K.von,K.nach,Zs(K.t),K.seite);else{let Oe=J>=fs[0][1]?6:F;S.uArt.value.set(Oe,Oe),S.uKante.value.set(-99,1,0,0)}S.uLo.value.w=nr((J-um[0]-.08)/(um[1]-um[0]-.08),0,1)**1.5,J>18.5&&S.uLoF.value.set(nr((J-bu[0])/(bu[1]-bu[0]),0,1),0,bt(lt.dir),bt([lt.dir[1],lt.dir[0],lt.dir[2]]));let Me=Math.pow(nr((J-Yl)/.75,0,1),1.25)*26,be=Ye?.3:Zt?.16:.93,he=J>19.6;if(S.uDeckAb.value=he?be:-9,k.position.y=be,k.visible=he,z.setze(Me,1-Ot(22.67,22.91,J),c-be),he){S.uSchein.value=k.material.uniforms.uAn.value=Ot(0,1.5,Me);for(let Oe=0;Oe<7;Oe++){let mt=W(Oe),Lt=Math.max(mt[0],mt[1],mt[2],.001);y.uBaF.value[Oe].set(mt[0]/Lt,mt[1]/Lt,mt[2]/Lt)}}let Fe=J>fs[0][0]?S.uKante.value.x:-99;f.visible=J>7.3&&J<fs[0][1]&&s.position.z>.8,f.weg.value=Fe;{let Oe=Ye?-.75:Zt?-2.4:-1.92,mt=Math.max(Ot(15.75,16.45,J),Ye&&Qt<.64?Ot(11.75,12.6,J):0),Lt=s.position.x-n-Math.tan(s.fov*Math.PI/360)*s.aspect*(s.position.z-.1)-.72;Z=mt,y.uBank.value.x=vi(Oe,Math.min(Oe,Lt),mt)}y.uBank.value.w=J>7.3&&J<fs[0][1]?(1-Ot(.25,.85,ye))*(1-Ot(-1,1.2,Fe-y.uBank.value.x))*(1-Ot(.35,.95,Z)):0,J>Yl&&(i.U.uFront.value=Math.max(We.front,J>22.65?60+vd:We.front)),x.visible=s.position.y+c>-5.5&&!0,M.visible=A.uDeck.value>.001||y.uHof.value>.001}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(l){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",l)}if(i.classList.contains("ruhig")){o("ruhig");return}let c=null;try{c=document.createElement("canvas").getContext("webgl2")}catch{}if(!c){o("kein-webgl2");return}i.classList.add("lw-3d");let d="";try{let l=c.getExtension("WEBGL_debug_renderer_info");l&&(d=String(c.getParameter(l.UNMASKED_RENDERER_WEBGL)||""));let _=c.getExtension("WEBGL_lose_context");_&&_.loseContext()}catch{}c=null,n.has("grafik")&&(d=n.get("grafik"));let u=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),v=!n.has("alt"),x=(n.get("aus")||"").split(","),M=ae,S=(l,_,E)=>new M(l,_,E),A=Math.PI*2,y=(l,_,E)=>Math.min(E,Math.max(_,l)),f=(l,_,E)=>{let p=y((E-l)/(_-l),0,1);return p*p*(3-2*p)},k=(()=>{let l=20261203;return()=>(l=l*1664525+1013904223>>>0,l/4294967296)})(),z=()=>{let l=0;for(let _=0;_<4;_++)l+=k();return(l-2)*.87},D=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(l=>new wn().setRGB(l[0],l[1],l[2],Mi));function j(l,_){l=y(l,0,1)*6;let E=Math.min(5,Math.floor(l));return(_||new wn).copy(D[E]).lerp(D[E+1],l-E)}Object.keys(tr.spektrum||{}).forEach(function(l){let _=tr.spektrum[l],E=new wn().setStyle(_[0],Mi),p={};E.getRGB(p,Mi);let P=Math.max(p.r,p.g,p.b,.001);E.setRGB(p.r/P,p.g/P,p.b/P,Mi),D[+l]&&D[+l].lerp(E,y(+_[1],0,1))});let W=new wn(1,.97,.92),q=l=>1.47+.15*l,K=1.05,I={x:0,z:.34};function R(l){let _=[];for(let E=0;E<3;E++){let p=l+E*A/3;_.push([I.x+K*Math.cos(p),I.z+K*Math.sin(p)])}return _}function V(l,_,E,p,P,X){let Y=-(l*E+_*p),te=P/X,Q=1-te*te*(1-Y*Y);if(Q<0)return null;let ve=te*Y-Math.sqrt(Q);return[te*l+ve*E,te*_+ve*p]}function _e(l,_){let E=R(l),p=-50,P=0,X=1,Y=0,te=!1,Q=[];for(let ve=0;ve<6;ve++){let de=null;for(let ge=0;ge<3;ge++){let ke=E[ge],He=E[(ge+1)%3],Qe=He[0]-ke[0],$e=He[1]-ke[1],pe=X*$e-Y*Qe;if(Math.abs(pe)<1e-9)continue;let st=((ke[0]-p)*$e-(ke[1]-P)*Qe)/pe,on=((ke[0]-p)*Y-(ke[1]-P)*X)/pe;if(st>1e-6&&on>=0&&on<=1&&(!de||st<de.t)){let Ct=$e,et=-Qe,ft=Math.hypot(Ct,et);Ct/=ft,et/=ft;let Nt=(ke[0]+He[0])/2-I.x,_t=(ke[1]+He[1])/2-I.z;Ct*Nt+et*_t<0&&(Ct=-Ct,et=-et),de={t:st,nx:Ct,nz:et,s:on,k:ge}}}if(!de)return null;if(p+=X*de.t,P+=Y*de.t,Q.push([p,P,de.s,de.k]),te){let ge=V(X,Y,-de.nx,-de.nz,_,1);if(ge)return{ein:Q[0],aus:[p,P],d:ge};let ke=X*de.nx+Y*de.nz;X-=2*ke*de.nx,Y-=2*ke*de.nz}else{let ge=V(X,Y,de.nx,de.nz,1,_);if(!ge)return null;X=ge[0],Y=ge[1],te=!0}}return null}let ue=0,ce=9;for(let l=-Math.PI;l<Math.PI;l+=.002){let _=_e(l,q(.5));if(!_)continue;let E=Math.atan2(_.d[1],_.d[0]);E>.2&&E<ce&&_.ein[2]>.3&&_.ein[2]<.7&&(ce=E,ue=l)}let Z={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:tr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},me=l=>y((l-Z.geburt[0])/(Z.geburt[1]-Z.geburt[0]),0,1),Ve=Z.bruch,xe=Z.ideen[1]+8e-4,nt={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(tr.worte){let l=tr.worte;l.funke&&(nt.funke=l.funke),l.fest&&l.fest.length&&(nt.fest=l.fest),l.linie&&l.linie.length===8&&(nt.linie=l.linie),l.versteckt&&l.versteckt.length&&(nt.versteckt=l.versteckt.concat(nt.versteckt.slice(0,l.allgemeineDazu||0)))}let pt=tr.konzept&&tr.konzept.length===7?tr.konzept:null,qe=7,fn=u?.4:.25,an=_d&&_d.baue?_d:null,Pe=!!an&&!n.has("ganz"),Je=.875,Mt=an?an.weg*100/1400:0,Ye=1+Mt,qt=l=>l>Je?l+Mt:l,Qt=l=>l<=Je?l:l<=Je+Mt?Je:l-Mt,Zt=l=>Mt?y((l-Je)/Mt,0,1):0,Ne=l=>/^s3:/.test(l)?Je+parseFloat(l.slice(3))*Mt:qt(+l),oe=-22,ye=[28,45],N=60,Et=an?an.laenge:0,Xe=N+Et,At=-18.5,ut=-4.6,pn=-8.6,zt=3.6,B=1.1,L=l=>zt*(1-.93*f(pn,ut,l)),fe=oe+.8,Ae=At-.75,Be=Ae+.3,Ue=2.6,bt=8,yt=1.26,St=u?1.4:1.9,We=.55,J=Be+Ue+2.45,ht=l=>J+l*yt,vt=8.6,rt=1,Pt=.35,vn=1.5,lt=9.4,Tn=1,ee=lt+(qe-1)*Tn,xt=l=>vt+(l-3)*rt,Ee=l=>vn*(l-3)*(l-3)/9,Ie=l=>2*vn*(l-3)/(9*rt),wt=l=>lt+l*Tn,ot=Math.ceil(Xe/fn)+1,xn=Math.ceil((ee+2)/fn)+1,qn=l=>l/(qe-1),Yn=[];for(let l=0;l<qe;l++)Yn.push(_e(ue,q(qn(l))));let En=Yn[0].ein[0],Ln=[{s:ye[0],b:5.2,h:3.25,u:.05,leit:0,leitText:tr.leit&&tr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:tr.werkNamen&&tr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:ye[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:tr.leit&&tr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ln.forEach(l=>{l.oben_s=l.s-l.h/2,l.unten_s=l.s+l.h/2,l.farbe=j(l.u)});let Di=Ln[1].unten_s+5,Vi=Ln.slice(),Gi=an?{s:Di+(an.zone[0]+an.zone[1])/2,b:an.breite,h:an.zone[1]-an.zone[0],oben_s:Di+an.zone[0],unten_s:Di+an.zone[1],leit:an.leit,leitText:tr.station&&tr.station.leitText||""}:null;Gi&&Vi.push(Gi);let Ti=new Float32Array(qe),Cr=u?ee+1.05:ee+(pt?2.3:.15);function wa(l,_,E){let p=Vi[l];return _!==p.leit?0:l===Vi.length-1?1-f(p.unten_s+.6,p.unten_s+3,E):1}let oo=S(),Ks=S(),xr=[0,0,0,0];function Cs(l,_,E){let p=_.d[1]/_.d[0],P=_.aus[1],X=_.aus[0],Y=xt(l),te=wt(l),Q=2*(X+(Y-P)/p)-te,ve=Math.max(te-Q,.5),de=y((E-Q)/ve,0,1);return E<=Q?(xr[0]=P+p*(E-X),xr[1]=p):E>=te?(xr[0]=Y,xr[1]=0):(xr[0]=P+p*(Q-X)+p*(E-Q-ve*de*de*de*(1-.5*de)),xr[1]=p*(1-de*de*(3-2*de))),xr[2]=de,xr[3]=Ee(l)*f(Q,te+1.5,E),xr}function Ys(l,_,E,p,P){let X=E[l],Y=f(1.5,6,_),te=(X.aus[0]+X.d[0]*_)*(1-Y)+_*Y,Q=Cs(l,X,te),ve=Q[0],de=Q[1],ge=Q[2],ke=Q[3],He=l===3?0:ke/Ee(l);p.set(ve,-te,ke),P.set(1,de,Ie(l)*He+.42*Math.sin(Math.PI*ge)).normalize();let Qe=l<qe-1?l+1:l-1;Q=Cs(Qe,E[Qe],te);let $e=Math.max(.012,Math.hypot(Q[0]-ve,Q[3]-ke)/Math.sqrt(1+de*de)*.52),pe=Math.min($e,Pt)*(1+(l===Ln[0].leit?.78:.55)*Ti[l]*f(lt-1.2,lt-.2,_)),st=1-f(.8,1.15,$e/Pt);for(let et=0;et<Vi.length;et++){let ft=Vi[et],Nt=et===Vi.length-1;if(_<ft.oben_s-7||!Nt&&_>ft.unten_s+6.4)continue;let _t=f(ft.oben_s-7,ft.oben_s-.8,_)*(Nt?1:1-f(ft.unten_s+.8,ft.unten_s+6.4,_)),Se=0,ln=0;for(let Rn=0;Rn<qe;Rn++){let Ke=1+1.4*wa(et,Rn,_);Se+=Ke,Rn<l&&(ln+=Ke)}let Rt=1+1.4*wa(et,l,_);oo.set(vt+((ln+Rt/2)/Se-.5)*ft.b,-_,-.06),p.lerp(oo,_t),Ks.set(1,0,0),P.lerp(Ks,_t).normalize(),pe+=(Rt/Se*ft.b/2*1.02-pe)*_t,st=Math.max(st,_t)}let on=Vi[Vi.length-1].unten_s+.8,Ct=y((_-on)/(Xe-.15-on),0,1);return Ct>0&&(p.x+=(vt-p.x)*Ct,p.z*=1-Ct,pe=Math.max(.012,pe*(1-Ct)*(1+1.8*Ct))),[pe,st]}let ds=new Float32Array(ot*qe*4),$s=new Float32Array(ot*qe*4),Ea=S(),Ta=S(),ps=Yn;function ms(l,_){ps=l;for(let E=0;E<qe;E++)for(let p=0;p<_;p++){let P=Ys(E,p*fn,l,Ea,Ta),X=(E*ot+p)*4;ds[X]=Ea.x,ds[X+1]=Ea.y,ds[X+2]=Ea.z,ds[X+3]=P[0],$s[X]=Ta.x,$s[X+1]=Ta.y,$s[X+2]=Ta.z,$s[X+3]=P[1]}}ms(Yn,ot);function F(l){let _=new Vs(l,ot,qe,Fi,cs);return _.minFilter=_.magFilter=gr,_.needsUpdate=!0,_}let le=F(ds),Me=F($s),be=!1;function he(l,_){let[E,p]=Ln,P=Gi,X=1-Math.exp(-_*7),Y=[f(Cr,Cr+.6,l)*(1-f(E.unten_s+2,E.unten_s+4,l)),f(E.unten_s+5.15,E.unten_s+5.75,l)*(1-f(p.unten_s+2,p.unten_s+4,l))];P&&Y.push(f(p.unten_s+5.15,p.unten_s+5.75,l)*(1-f(P.unten_s+2,P.unten_s+4,l)));let te=!1,Q=new Float32Array(qe);Vi.forEach((ve,de)=>{Q[ve.leit]=Math.max(Q[ve.leit],Y[de])}),Vi.map(ve=>ve.leit).filter((ve,de,ge)=>ge.indexOf(ve)===de).forEach(ve=>{let de=Ti[ve]+(Q[ve]-Ti[ve])*X;Math.abs(Q[ve]-de)<.002&&(de=Q[ve]),de!==Ti[ve]&&(Ti[ve]=de,te=!0)}),ct.uLeitA.value=Ti[E.leit],ct.uLeitB.value=Ti[p.leit],ct.uLeitC.value=P&&P.leit!==E.leit&&P.leit!==p.leit?Ti[P.leit]:0,(te||!be)&&(be=!0,ms(ps,ot),le.needsUpdate=!0,Me.needsUpdate=!0)}let Fe=new od({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Oe=window.devicePixelRatio||1,mt=Math.min(Oe,u?1.5:2),Lt=Math.min(Oe,u?1:1.25),Ht=v?(function(){let l=(p,P,X)=>({pr:Math.min(Oe,p),schein:1,menge:P,ms:X});if(u){let p=[1.5,1.25,1].filter(P=>P<=Oe+.01);return p.length||p.push(Oe),p.map(P=>l(P,1,0)).concat([l(.85,.55,0),l(.7,.4,0)])}let _=Math.min(Oe,2),E=[_];return[1.5,1.25,1].forEach(p=>{p<E[E.length-1]-.01&&E.push(p)}),E.map(p=>l(p,1,4)).concat([l(1,1,0),l(.8,.8,0),l(.65,.55,0),l(.5,.4,0)])})():(function(){let l=[mt];[1.5,1.25,1].forEach(p=>{p<l[l.length-1]-.01&&p>=Lt-.01&&l.push(p)});let _=l.map(p=>({pr:p,schein:1,menge:1})),E=l[l.length-1];return _.push({pr:E,schein:.62,menge:1},{pr:E,schein:.62,menge:.55}),_})(),jt=1,Kt=n.has("fest")?Math.max(0,Math.min(Ht.length-1,+n.get("fest")||0)):!v||u?0:/swiftshader|basic render|llvmpipe|softpipe/i.test(d)?Ht.length-1:/intel(?!.*arc)|radeon(\(tm\)|™)? (vega \d+ )?graphics|mali|adreno|videocore/i.test(d)?Ht.findIndex(l=>!l.ms):0,In=u||v&&!Ht[Kt].ms?.5:.75;v&&!u&&i.toggleAttribute("data-lw-spar",!Ht[Kt].ms),Fe.setPixelRatio(Ht[Kt].pr),Fe.setClearColor(0,1);let Xt=new ya,It=new mr(45,1,.05,300),ct={uFront:{value:oe},uZeit:{value:0},uMaus:{value:new tt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:D},tC:{value:le},tB:{value:Me},uWelle0:{value:new Wn(0,0,0,-99)},uWelle1:{value:new Wn(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new Wn(0,22,0,0)},uStrahlL:{value:new Wn(0,0,0,0)},uRingL:{value:new Wn(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},Cn=(l,_)=>{let E={};return l.forEach(p=>{E[p]=ct[p]}),Object.assign(E,_||{})},Bt={blending:Ts,depthWrite:!1,depthTest:!1,transparent:!0},Xn=`
    uniform float uZeit; uniform vec3 uSp[7];
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float rausch(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p) { return .55 * rausch(p) + .3 * rausch(p * 2.03 + 7.1) + .15 * rausch(p * 4.1 + 3.7); }
    float hash3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }      /* L: Rauschen im Raum (Lichtscheibe, Nebel) */
    float rausch3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(hash3(i), hash3(i + vec3(1., 0., 0.)), f.x), mix(hash3(i + vec3(0., 1., 0.)), hash3(i + vec3(1., 1., 0.)), f.x), f.y),
                 mix(mix(hash3(i + vec3(0., 0., 1.)), hash3(i + vec3(1., 0., 1.)), f.x), mix(hash3(i + vec3(0., 1., 1.)), hash3(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
    vec3 spektrum(float u) { float x = clamp(u, 0.0, 1.0) * 6.0; int i = int(min(floor(x), 5.0)); return mix(uSp[i], uSp[i + 1], x - float(i)); }`,Hn=`
    uniform vec2 uMaus; uniform float uSeit; uniform float uMausAn; uniform float uTanH; uniform vec4 uWelle0; uniform vec4 uWelle1;
    float zeigerNah(vec4 clip, out vec2 q) { q = clip.xy / max(clip.w, 1e-4) - uMaus; q.x *= uSeit; return exp(-dot(q, q) / .035) * uMausAn; }
    vec3 stoss(vec3 p, vec4 w, float tempo, out float ring) {
      float alter = uZeit - w.w; ring = 0.0; if (alter < 0.0 || alter > 5.0) return vec3(0.0);
      vec3 d = p - w.xyz; float l = length(d); ring = exp(-pow((l - alter * tempo) / (1.0 + alter * .6), 2.0)) * exp(-alter * .8);
      return d / max(l, .05) * ring; }`,ar=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,gs=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,or=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${ot}.0; const float NB = ${qe}.0; const float DS = ${fn.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ln[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ln[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${Gi?Gi.leit:99}.0))) * uLeitC) * smoothstep(${(lt-1.2).toFixed(2)}, ${(lt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(lt-1.2).toFixed(2)}, ${(lt-.2).toFixed(2)}, s); }`;(function(){let l=qe*ot*2,_=new Float32Array(l),E=new Float32Array(l),p=new Float32Array(l),P=[];for(let Ct=0,et=0;Ct<qe;Ct++)for(let ft=0;ft<ot;ft++)for(let Nt=0;Nt<2;Nt++,et++)_[et]=ft*fn,E[et]=Nt?1:-1,p[et]=Ct;for(let Ct=0;Ct<qe;Ct++)for(let et=0;et<ot-1;et++){let ft=(Ct*ot+et)*2;P.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}let X=new ti;X.setAttribute("position",new sn(new Float32Array(l*3),3)),X.setAttribute("aS",new sn(_,1)),X.setAttribute("aU",new sn(E,1)),X.setAttribute("aI",new sn(p,1)),X.setIndex(P);let Y=new Fn(X,new dn(Object.assign({side:gi,uniforms:Cn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:Xn+Hn+or+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:Xn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},Bt)));Y.frustumCulled=!1,Y.renderOrder=3,Xt.add(Y),ct.bandHell=Y.material.uniforms.uHell;let te=u?900:2600,Q=te*2,ve=new Float32Array(Q),de=new Float32Array(Q),ge=new Float32Array(Q),ke=new Float32Array(Q),He=new Float32Array(Q),Qe=new Float32Array(Q);for(let Ct=0;Ct<te;Ct++){let et=Math.floor(k()*qe),ft=k()*Xe,Nt=(k()*2-1)*.95,_t=1.6+k()*3.4,Se=k()*100;for(let ln=0;ln<2;ln++){let Rt=Ct*2+ln;ve[Rt]=et,de[Rt]=ft,ge[Rt]=Nt,ke[Rt]=_t,He[Rt]=Se,Qe[Rt]=ln}}let $e=new ti;$e.setAttribute("position",new sn(new Float32Array(Q*3),3)),[["aI",ve],["aS0",de],["aU",ge],["aV",ke],["aK",He],["aEnde",Qe]].forEach(Ct=>$e.setAttribute(Ct[0],new sn(Ct[1],1)));let pe=Ct=>new dn(Object.assign({uniforms:Cn(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:Xn+Hn+or+ar+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Xe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Ct?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Ct?gs+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},Bt)),st=new _a($e,pe(!1)),on=new eo($e,pe(!0));st.frustumCulled=on.frustumCulled=!1,st.renderOrder=on.renderOrder=4,Xt.add(st,on),ct.flussGroesse=on.material.uniforms.uGroesse})();let es=(function(){let l=u?240:420,_=l*2,E=new Float32Array(_),p=new Float32Array(_),P=[],X=Be-.3,Y=En+.02;for(let de=0;de<l;de++)for(let ge=0;ge<2;ge++)E[de*2+ge]=X+(Y-X)*de/(l-1),p[de*2+ge]=ge?1:-1;for(let de=0;de<l-1;de++){let ge=de*2;P.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let te=new ti;te.setAttribute("position",new sn(new Float32Array(_*3),3)),te.setAttribute("aS",new sn(E,1)),te.setAttribute("aSeite",new sn(p,1)),te.setIndex(P);let Q=[];for(let de=0;de<bt;de++)Q.push(new Wn(99,0,99,0));let ve=new Fn(te,new dn(Object.assign({side:gi,uniforms:Cn(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:Q}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:Xn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${bt}];
        uniform float uEnde; varying float vS; varying float vX; varying float vWpp;   /* uEnde = die Spitze des Lichts (der Funke) */
        void main() {
          if (vS > uEnde + .45 || uAn < .001) discard;
          float n = 0.0, stoss = 0.0;
          for (int j = 0; j < ${bt}; j++) { vec4 k = uKom[j]; n += k.y * smoothstep(k.z + .3, k.z - .05, vS); float dd = (vS - k.z) / .36; stoss += k.w * exp(-dd * dd); }   /* ein l\xE4ngliches Lichtpaket, keine Perle */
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
          I *= smoothstep(${(Be-.06).toFixed(3)}, ${(Be+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},Bt)));return ve.frustumCulled=!1,ve.renderOrder=6,ve.visible=!1,Xt.add(ve),ve})(),Zn=.46,Vr=S(1,0,0),Gr=S(0,Math.sin(Zn),-Math.cos(Zn)),lr=S(0,Math.cos(Zn),Math.sin(Zn)),bi=u?.7:1.02,Yo=.085,zi=new Fn(new Ei(2*bi+1.8,2*bi+1.8),new dn(Object.assign({side:gi,uniforms:{uZeit:ct.uZeit,uR:{value:bi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:bi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Xn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},Bt)));zi.rotation.x=-Math.PI/2+Zn,zi.renderOrder=5,zi.frustumCulled=!1,zi.visible=!1,Xt.add(zi);let Js=new Fn(new Ei(1,1),new dn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Bt)));Js.renderOrder=11,Js.frustumCulled=!1,Js.visible=!1,Xt.add(Js);let Qs=new Fn(new Ei(16,16),new dn(Object.assign({side:gi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},Bt)));Qs.rotation.x=-Math.PI/2+Zn,Qs.renderOrder=8,Qs.frustumCulled=!1,Qs.visible=!1,Xt.add(Qs);let lo=nt.linie.map((l,_)=>({text:l,j:_,seite:_%2?-1:1,p:[S(),S(),S(),S()],z:new Wn,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),Jv=(function(){let l=u?56:90,_=bt*l*2,E=new Float32Array(_),p=new Float32Array(_),P=new Float32Array(_),X=[];for(let ve=0,de=0;ve<bt;ve++)for(let ge=0;ge<l;ge++)for(let ke=0;ke<2;ke++,de++)E[de]=ve,p[de]=ge/(l-1),P[de]=ke?1:-1;for(let ve=0;ve<bt;ve++)for(let de=0;de<l-1;de++){let ge=(ve*l+de)*2;X.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}let Y=new ti;Y.setAttribute("position",new sn(new Float32Array(_*3),3)),Y.setAttribute("aJ",new sn(E,1)),Y.setAttribute("aT",new sn(p,1)),Y.setAttribute("aSeite",new sn(P,1)),Y.setIndex(X);let te=ve=>lo.map(de=>de.p[ve]),Q=new Fn(Y,new dn(Object.assign({side:gi,uniforms:Cn(["uFront","uZeit"],{uP0:{value:te(0)},uP1:{value:te(1)},uP2:{value:te(2)},uP3:{value:te(3)},uZ:{value:lo.map(ve=>ve.z)},uBreite:{value:u?.034:.03}}),vertexShader:`uniform vec3 uP0[${bt}]; uniform vec3 uP1[${bt}]; uniform vec3 uP2[${bt}]; uniform vec3 uP3[${bt}]; uniform vec4 uZ[${bt}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:Xn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},Bt)));return Q.frustumCulled=!1,Q.renderOrder=6,Q.visible=!1,Xt.add(Q),Q})();function hm(l,_,E){let p=1-_,[P,X,Y,te]=l.p;return E.set(p*p*p*P.x+3*p*p*_*X.x+3*p*_*_*Y.x+_*_*_*te.x,p*p*p*P.y+3*p*p*_*X.y+3*p*_*_*Y.y+_*_*_*te.y,p*p*p*P.z+3*p*p*_*X.z+3*p*_*_*Y.z+_*_*_*te.z)}function Qv(l){lo.forEach(function(_,E){let p=ht(E),P=(l?.98:1.5)+(l?.1:.2)*(E*7%3)/2,X=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][E]*(l?.45:1),Y=(l?1.75:2.05)+.14*(E*5%3),[te,Q,ve,de]=_.p;if(de.set(0,-(p-We),0),te.set(_.seite*P,de.y+Y,X),Q.set(te.x*.42,te.y-.22,te.z*.42),ve.copy(de),ve.y+=.95,a){let ge=new ae,ke=0,He=1;for(let pe=0;pe<22;pe++){let st=(ke+He)/2;hm(_,st,ge),Math.hypot(ge.x,ge.z)>.09?ke=st:He=st}hm(_,He,ge),_.pT=(_.pT||new ae).copy(ge);let Qe=0,$e=1;for(let pe=0;pe<22;pe++){let st=(Qe+$e)/2;st*st*(3-2*st)*.55+st*.45<He?Qe=st:$e=st}_.vor=(1-$e)*St}})}let $l=wd();$l.visible=!1;let Su=u?8:16,ts=14,co=(function(){let l=Su*(ts+1)*2,_=new Float32Array(l*3),E=new Float32Array(l*3),p=new Float32Array(l),P=new Float32Array(l),X=new Float32Array(l),Y=new Float32Array(l),te=[];for(let ge=0;ge<Su;ge++)for(let ke=0;ke<=ts;ke++)for(let He=0;He<2;He++){let Qe=(ge*(ts+1)+ke)*2+He;p[Qe]=He?1:-1,P[Qe]=ke/ts}for(let ge=0;ge<Su;ge++)for(let ke=0;ke<ts;ke++){let He=(ge*(ts+1)+ke)*2;te.push(He,He+1,He+2,He+1,He+3,He+2)}let Q=new ti;Q.setAttribute("position",new sn(_,3).setUsage(us)),Q.setAttribute("aTan",new sn(E,3).setUsage(us)),Q.setAttribute("aSeite",new sn(p,1)),Q.setAttribute("aK",new sn(P,1)),Q.setAttribute("aA",new sn(X,1).setUsage(us)),Q.setAttribute("aB",new sn(Y,1).setUsage(us)),Q.setIndex(te);let ve=new Fn(Q,new dn(Object.assign({side:gi,uniforms:Cn(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},Bt)));ve.frustumCulled=!1,ve.renderOrder=7,ve.visible=!1,Xt.add(ve);let de=[];for(let ge=Su-1;ge>=0;ge--)de.push(ge);return{m:ve,g:Q,pos:_,tan:E,aa:X,bb:Y,frei:de}})();function jv(){return co.frei.length?co.frei.pop():-1}function fm(l){l.schweif>=0&&(co.frei.push(l.schweif),l.schweif=-1)}let wu=[-1,-.9,1.5,1.6],Wi=u?88:156,Ut=[],ns=new ti,dm=new Float32Array(Wi*6),Md=new Float32Array(Wi*2),Eu=new Float32Array(Wi*2),pm=new Float32Array(Wi*2),bd=new Float32Array(Wi*2);(function(){let l=nt.ideen,_=u?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],E=[.24,.36,.48,.9],p=0,P=0;for(let Y=0;Y<Wi;Y++){let te=(Y+k()*.8)/Wi,Q=!1,ve=te<.55?.26+.58*te/.55:.84+.145*(te-.55)/.45,de,ge,ke;if(Q)de=_[Y][0],ge=_[Y][1],ke=_[Y][2];else{let ln=k()*A,Rt=(.55+.45*k())*(.85+.75*ve);de=Math.cos(ln)*Rt*(u?1:1.3),ge=Math.sin(ln)*Rt*(u?1.5:1),ge<.12&&(ge=.12+(.12-ge)*.7),ke=z()*1}let He=ve-.25*k()*k(),Qe=k()*A,$e=Math.acos(k()*2-1),pe=(u?1.3:1.75)+Math.pow(k(),.8)*(u?1.25:2.15),st=S(Math.sin($e)*Math.cos(Qe)*pe*(u?.85:1.25),Math.cos($e)*pe,Math.sin($e)*Math.sin(Qe)*pe);st.y<0?st.y*=.4:u&&(st.y*=1.4);let on="",Ct=ve>.84?.1+.04*k():.14+.04*k(),et=k()*100,ft=k(),Nt=Math.pow(k(),2.6),_t=.62+.45*ft+1*Nt,Se=.42+1.9*Nt;Ut.push({g:ve,auf:Math.max(0,ve-He),reise:Ct,ab:S(de,ge,ke),heim:S(),weit:st,k:et,gr:_t,hell:Se,text:on,versteckt:!Q,sicht:0,ort:S(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),pm[Y*2+1]=1}Ut.forEach(function(Y){let te=Y.k*.6180339%1;Y.geb=y(Math.min(.74*te,.06+1.5*(Y.g-Y.reise)-.1),0,.74)}),ns.setAttribute("position",new sn(dm,3).setUsage(us)),ns.setAttribute("aA",new sn(Md,1).setUsage(us)),ns.setAttribute("aG",new sn(Eu,1)),ns.setAttribute("aEnde",new sn(pm,1)),ns.setAttribute("aS",new sn(bd,1).setUsage(us));for(let Y=0;Y<Wi;Y++)Eu[Y*2]=Eu[Y*2+1]=Ut[Y].gr;let X=new Float32Array(Wi*2);for(let Y=0;Y<Wi;Y++)X[Y*2]=X[Y*2+1]=Ut[Y].k;ns.setAttribute("aK",new sn(X,1))})();let Sd=(function(){let l=p=>new dn(Object.assign({uniforms:Cn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:Xn+Hn+ar+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${p?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${p?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:p?gs+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},Bt)),_=new eo(ns,l(!0)),E=new _a(ns,l(!1));return _.frustumCulled=E.frustumCulled=!1,_.renderOrder=E.renderOrder=7,Xt.add(_,E),ct.ideenGroesse=_.material.uniforms.uGroesse,{punkte:_,striche:E}})(),$o=(function(){let l=u?3200:8200,_=new Float32Array(l*3),E=new Float32Array(l),p=new Float32Array(l),P=new Float32Array(l);for(let de=0;de<l;de++){let ge=oe-12+k()*(Xe-oe+26),ke=ge<3,He=(ke?5.2:5)+Math.pow(k(),.65)*17,Qe=k()*A;ke&&Math.sin(Qe)*He>1.2&&(Qe=-Qe),_.set([Math.cos(Qe)*He+vt*f(1,9,ge),-ge,Math.sin(Qe)*He],de*3),E[de]=k()*100,p[de]=(.2+k()*.42)*(1+1.6*f(0,Xe,ge)),P[de]=ge<0?0:f(0,20,ge)*(k()<.55?1:0)}let X=new ti;X.setAttribute("position",new sn(_,3)),X.setAttribute("aK",new sn(E,1)),X.setAttribute("aH",new sn(p,1)),X.setAttribute("aF",new sn(P,1));let Y={value:1},te=()=>{let de=new eo(X,new dn(Object.assign({uniforms:Cn(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:Y,uDa:{value:1}}),vertexShader:Xn+Hn+ar+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:gs+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},Bt)));return de.frustumCulled=!1,de.renderOrder=1,Xt.add(de),de},Q=te(),ve=te();return ve.visible=!1,ct.leereGroesse=Y,{a:Q,b:ve}})(),Jl=(function(){let l=u?1300:3400,_=u?8:20,E=u?260:620,p=l+_+E,P=new Float32Array(p*3),X=new Float32Array(p),Y=new Float32Array(p),te=new Float32Array(p);for(let He=0;He<l;He++){let Qe=k()<.2,$e=Qe?oe-5+k()*(Be+5-oe+5):oe-3+k()*(En+.5-oe+3),pe=Qe?3.8+k()*5.4:.3+3.3*k(),st=k()*A,on=Math.cos(st)*pe,Ct=Math.sin(st)*pe;Ct>.8&&Math.abs(on)<2.4&&(Ct=-Ct),P.set([on,-$e,Ct],He*3),X[He]=k()*100,Y[He]=.35+.9*Math.pow(k(),2.2)}{let He=($e,pe)=>{let st=Math.sin($e*12.9898+pe*78.233)*43758.5453;return st-Math.floor(st)},Qe=(fe+Ae)/2;for(let $e=0;$e<_;$e++){let pe=l+$e,st=He($e,1)*2-1,on=He($e,2)*A,Ct=Math.sqrt(1-st*st),et=4.3+1.2*He($e,3),ft=Ct*Math.cos(on),Nt=Ct*Math.sin(on)*.8,_t=st;_t>.55&&(_t=-_t),P.set([ft*et,-Qe+Nt*et,_t*et],pe*3),X[pe]=He($e,4)*100,Y[pe]=4+3*He($e,5)}for(let $e=0;$e<E;$e++){let pe=l+_+$e,st=He($e,6)*A,on=(He($e,7)<.7?.17:.5)*Math.sqrt(He($e,8)),Ct=Be+.2+He($e,9)*(En+.1-Be-.2);P.set([Math.cos(st)*on,-Ct,Math.sin(st)*on],pe*3),X[pe]=He($e,10)*100,Y[pe]=1,te[pe]=1}}let Q=new ti;Q.setAttribute("position",new sn(P,3)),Q.setAttribute("aK",new sn(X,1)),Q.setAttribute("aH",new sn(Y,1)),Q.setAttribute("aT",new sn(te,1));let ve={value:1},de=()=>{let He=new eo(Q,new dn(Object.assign({uniforms:Cn(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:ve,uHell:{value:1}}),vertexShader:Xn+Hn+ar+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(Zn).toFixed(4)}, ${Math.sin(Zn).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:gs+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},Bt)));return He.frustumCulled=!1,He.renderOrder=2,Xt.add(He),He},ge=de(),ke=de();return ke.visible=!1,ct.staubGroesse=ve,{a:ge,b:ke}})(),is=new Fn(new zl(150,40,20),new dn({side:Li,depthWrite:!1,depthTest:!1,blending:Ts,transparent:!0,uniforms:Cn(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Xn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));if(is.renderOrder=0,is.frustumCulled=!1,Xt.add(is),v&&x.indexOf("nebelbild")<0)try{let l=new Il(u?256:512,{type:Ii,generateMipmaps:!1,minFilter:fi,magFilter:fi}),_=new ya,E=is.material;_.add(is),new Ll(1,400,l).update(Fe,_),Xt.add(is),is.material=new dn({side:Li,depthWrite:!1,depthTest:!1,blending:Ts,transparent:!0,uniforms:{tN:{value:l.texture},uNebel:ct.uNebel},vertexShader:E.vertexShader,fragmentShader:"uniform samplerCube tN; uniform float uNebel; varying vec3 vR; void main() { gl_FragColor = vec4(textureCube(tN, vR).rgb * uNebel, 1.0); }"}),E.dispose()}catch{is.parent!==Xt&&Xt.add(is)}function wd(){let l=new Fn(new Ei(1,1),new dn(Object.assign({uniforms:{uZeit:ct.uZeit,uSp:ct.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new tt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:Xn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},Bt)));return l.frustumCulled=!1,l.renderOrder=9,Xt.add(l),l}function Ed(l,_,E,p,P){let X=l.material.uniforms,Y=2*(p*3.2+36);X.uKern.value=E,X.uHof.value=p,X.uPx.value=Y,l.position.copy(_),l.scale.setScalar(Y*P)}let Jo=wd(),Tu=wd(),mm=S(vt,-Xe,0),Aa=1,Qo=new Rr;Qo.position.set(I.z,-I.x,0);let jo=R(ue).map(l=>new tt(l[1]-I.z,-(l[0]-I.x))),gm=(function(){let l=new Fo(jo),_=new Dl(l,{depth:2*Aa-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return _.translate(0,0,-Aa+.07),_.computeVertexNormals(),_})(),vm=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Td=new di(4,4,{type:Ii,depthBuffer:!1}),uo=new dn({transparent:!0,depthWrite:!1,depthTest:!1,side:os,uniforms:{tHinter:{value:Td.texture},uAufl:{value:new tt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new ae},uZeit:ct.uZeit,uSp:ct.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:Xn+vm+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),xm=new dn(Object.assign({side:Li,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:vm+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},Bt)),Ql=new Fn(gm,uo),Ad=new Fn(gm,xm);Ql.renderOrder=12,Ad.renderOrder=8;let jl=(function(){let l=[],_=[],E=[];for(let te=0;te<3;te++){let Q=jo[te],ve=jo[(te+1)%3];E.push([Q.x,Q.y,Aa,ve.x,ve.y,Aa])}for(let te=0;te<3;te++){let Q=jo[te];E.push([Q.x,Q.y,Aa,Q.x,Q.y,-Aa])}for(let te=0;te<3;te++){let Q=jo[te],ve=jo[(te+1)%3];E.push([Q.x,Q.y,-Aa,ve.x,ve.y,-Aa])}let p=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],P=[.18,.36,.54,.7,.7,.7,.82,.91,1];E.forEach((te,Q)=>{let ve=Q<3?p[Q]:Q<6?.54:[.7,.8,.9][Q-6],de=Q<3?P[Q]:Q<6?.7:[.8,.9,1][Q-6];l.push(...te),_.push(ve,de)});let X=new ti;X.setAttribute("position",new ui(l,3)),X.setAttribute("aL",new ui(_,1));let Y=new _a(X,new dn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},Bt)));return Y.renderOrder=13,Y})();Qo.add(Ad,Ql,jl),Xt.add(Qo);let el=new ti,Rd=new Float32Array((qe+1)*2*3),Cd=new Float32Array((qe+1)*2*3),Pd=new Float32Array((qe+1)*2),Au=new wn;{let l=[];for(let _=0;_<qe;_++){let E=_*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}el.setIndex(l);for(let _=0;_<=qe;_++)j((_-.5)/(qe-1),Au).lerp(W,.35),Cd.set([1,.97,.92],_*6),Cd.set([Au.r,Au.g,Au.b],_*6+3),Pd[_*2]=0,Pd[_*2+1]=1}el.setAttribute("position",new sn(Rd,3).setUsage(us)),el.setAttribute("color",new sn(Cd,3)),el.setAttribute("aD",new sn(Pd,1));let ec=new Fn(el,new dn(Object.assign({side:gi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:ct.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},Bt)));ec.frustumCulled=!1,ec.renderOrder=10,Xt.add(ec);function ym(l){for(let E=0;E<=qe;E++){let p=l[Math.min(E,qe-1)],P=l[Math.max(E-1,0)],X=(E/qe-.5)*2*.07;Rd.set([p.ein[1]+X,-p.ein[0],0],E*6);let Y=(p.aus[1]+P.aus[1])/2,te=-(p.aus[0]+P.aus[0])/2,Q=E===0?p.aus[1]-(l[1].aus[1]-p.aus[1])*.5:E===qe?P.aus[1]+(P.aus[1]-l[qe-2].aus[1])*.5:Y,ve=E===0?-p.aus[0]+(l[1].aus[0]-p.aus[0])*.5:E===qe?-P.aus[0]-(P.aus[0]-l[qe-2].aus[0])*.5:te;Rd.set([Q,ve,0],E*6+3)}el.attributes.position.needsUpdate=!0}ym(Yn),uo.uniforms.uEin.value.set(Yn[0].ein[1],-Yn[0].ein[0],0);let Ra=S((Yn[0].aus[1]+Yn[qe-1].aus[1])/2,-(Yn[0].aus[0]+Yn[qe-1].aus[0])/2,0),js=new Fn(new Ei(15,15),new dn(Object.assign({uniforms:{uZeit:ct.uZeit,uSp:ct.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:Xn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},Bt)));js.position.copy(Ra),js.frustumCulled=!1,js.renderOrder=14,Xt.add(js);let Ps=new Fn(new Ei(56,56),new dn(Object.assign({side:gi,uniforms:{uSp:ct.uSp,uZeit:ct.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Xn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},Bt)));Ps.position.copy(Ra),Ps.frustumCulled=!1,Ps.renderOrder=14,Xt.add(Ps);let _m=[Ql,js,Ps];function ex(l){let _=[];for(let E=0;E<qe;E++)_.push(_e(l,q(qn(E)))||Yn[E]);ms(_,xn),le.needsUpdate=!0,Me.needsUpdate=!0,ym(_)}let tx=new nu,Ru=null;function nx(){return Ru||(Ru=new Promise(function(l){try{let _=navigator.userAgent,E=/^((?!chrome|android).)*safari/i.test(_),p=E?+(_.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||E&&p<17){l(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(P){let X=document.createElement("canvas");X.width=1,X.height=2;let Y=X.getContext("2d");Y.drawImage(P,0,0);let te=Y.getImageData(0,0,1,1).data;l(te[2]>200&&te[0]<50)},function(){l(!1)})}catch{l(!1)}}),Ru)}function Cu(l,_){let E=new er;E.colorSpace=Mi,E.anisotropy=4;let p=function(){let Y=function(){try{Fe.initTexture(E)}catch{}};window.requestIdleCallback?requestIdleCallback(Y,{timeout:1500}):setTimeout(Y,60)},P=function(){tx.load(l,function(Y){E.image=Y.image,E.flipY=!0,E.needsUpdate=!0,p()})},X=function(){nx().then(function(Y){if(!Y){P();return}fetch(l).then(function(te){if(!te.ok)throw new Error(te.status);return te.blob()}).then(function(te){return createImageBitmap(te,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(te){E.image=te,E.flipY=!1,E.needsUpdate=!0,p()}).catch(P)})};return _>0?setTimeout(X,_):X(),E}let tl=new Vs(new Uint8Array([6,7,10,255]),1,1);tl.needsUpdate=!0,Ln.forEach(function(l){let _=new Rr;_.position.set(vt,-l.s,0),Xt.add(_);let E=new Fn(new Ei(l.b,l.h),new dn({transparent:!0,depthWrite:!1,depthTest:!1,blending:ro,blendSrc:Ma,blendDst:Es,uniforms:{uBild:{value:tl},uBild2:{value:tl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:ct.uZeit,uSp:ct.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:Xn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));E.renderOrder=15,E.frustumCulled=!1;let p=new Fn(new Ei(l.b+5,l.h+5),new dn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:l.farbe},uB:{value:new tt(l.b/(l.b+5),l.h/(l.h+5))},uZeit:ct.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},Bt)));p.position.z=-.08,p.renderOrder=2,p.frustumCulled=!1,_.add(p,E);let P=new Fn(Ps.geometry,Ps.material.clone());P.position.z=-.12,P.renderOrder=14,P.frustumCulled=!1,P.visible=!1,_.add(P),l.ring=P,l.moment=-99,l.gruppe=_,l.flaeche=E.material.uniforms,l.schein=p.material.uniforms,l.auf=0,l.fern=0,l.fertig=!1});let Ld=["hero",1,2,4,5].map(l=>"bilder/ref-eh-"+l+".webp"),Ca=[],Pu=0,Lu=0,ix=Pe?tl:Cu(Ld[0]);Ln[0].flaeche.uBild.value=ix;let rx=Pe?tl:Cu("bilder/ref-golf-film.webp");Ln[1].flaeche.uBild.value=rx;let yr=null,tc=null;function sx(){yr||(yr=document.createElement("video"),yr.muted=!0,yr.loop=!0,yr.playsInline=!0,yr.setAttribute("playsinline",""),yr.preload="auto",yr.src="bilder/ref-golf-film.mp4",yr.addEventListener("playing",function(){tc||(tc=new Wc(yr),tc.colorSpace=Mi,Ln[1].flaeche.uBild2.value=tc)}))}let _r,qi,ho;if(v){Fe.toneMapping=As;let l=new Xs,_="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E=(pe,st)=>new dn({uniforms:pe,vertexShader:_,fragmentShader:st,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=pe=>new di(4,4,{type:Ii,depthBuffer:pe,minFilter:fi,magFilter:fi,generateMipmaps:!1}),P=p(!0);P.samples=Ht[Kt].ms||0;let X=7,Y=[.33,.8,.56,.32,.35,.11,.21],te=1.04,Q=[],ve=[],de=Ht[Kt].ms?0:1;for(let pe=0;pe<X;pe++)Q.push(p(!1)),pe<X-1&&ve.push(p(!1));let ge=E({tBild:{value:P.texture},uSchwelle:{value:.6},uWeich:{value:.38},uT:{value:new tt}},`uniform sampler2D tBild; uniform float uSchwelle; uniform float uWeich; uniform vec2 uT; varying vec2 vUv;
      vec3 hell(vec2 o) { vec3 c = texture2D(tBild, vUv + o).rgb; return c * smoothstep(uSchwelle, uSchwelle + uWeich, dot(c, vec3(.2126729, .7151522, .072175))); }
      void main() { gl_FragColor = vec4((hell(-uT) + hell(uT) + hell(vec2(uT.x, -uT.y)) + hell(vec2(-uT.x, uT.y))) * .25, 1.0); }`),ke=E({tBild:{value:null},uT:{value:new tt}},`uniform sampler2D tBild; uniform vec2 uT; varying vec2 vUv;
      void main() { vec3 s = texture2D(tBild, vUv).rgb * 4.0 + texture2D(tBild, vUv - uT).rgb + texture2D(tBild, vUv + uT).rgb
        + texture2D(tBild, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tBild, vUv + vec2(-uT.x, uT.y)).rgb; gl_FragColor = vec4(s * .125, 1.0); }`),He=E({tKlein:{value:null},tEbene:{value:null},uT:{value:new tt},uGew:{value:1},uGewKlein:{value:1}},`uniform sampler2D tKlein; uniform sampler2D tEbene; uniform vec2 uT; uniform float uGew; uniform float uGewKlein; varying vec2 vUv;
      void main() { vec3 s = texture2D(tKlein, vUv + vec2(uT.x * 2.0, 0.0)).rgb + texture2D(tKlein, vUv - vec2(uT.x * 2.0, 0.0)).rgb
        + texture2D(tKlein, vUv + vec2(0.0, uT.y * 2.0)).rgb + texture2D(tKlein, vUv - vec2(0.0, uT.y * 2.0)).rgb
        + 2.0 * (texture2D(tKlein, vUv + uT).rgb + texture2D(tKlein, vUv - uT).rgb + texture2D(tKlein, vUv + vec2(uT.x, -uT.y)).rgb + texture2D(tKlein, vUv + vec2(-uT.x, uT.y)).rgb);
        gl_FragColor = vec4(s * (uGewKlein / 12.0) + uGew * texture2D(tEbene, vUv).rgb, 1.0); }`),Qe=E({tBild:{value:P.texture},tSchein:{value:ve[de].texture},uTS:{value:new tt(1,1)},uStaerke:{value:.5},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},`uniform sampler2D tBild; uniform sampler2D tSchein; uniform vec2 uTS; uniform float uStaerke; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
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
        c = max(neutral(c + uStaerke * bik(tSchein, vUv, uTS)), 0.0);
        c = mix(pow(c, vec3(.41666)) * 1.055 - .055, c * 12.92, vec3(lessThanEqual(c, vec3(.0031308))));
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`);qi={strength:.5},ho={uniforms:Qe.uniforms};let $e=1;_r={setPixelRatio(pe){$e=pe},glaettung(pe){P.samples!==pe&&(P.samples=pe,P.dispose()),de=pe?0:1},setSize(pe,st){let on=Math.max(2,Math.round(pe*$e)),Ct=Math.max(2,Math.round(st*$e));P.setSize(on,Ct),ge.uniforms.uT.value.set(1/on,1/Ct),_r.w=on,_r.h=Ct;for(let et=0;et<X;et++){let ft=Math.max(2,Math.round(on*jt/(2<<et))),Nt=Math.max(2,Math.round(Ct*jt/(2<<et)));Q[et].setSize(ft,Nt),ve[et]&&ve[et].setSize(ft,Nt)}},render(){if(Fe.setRenderTarget(P),Fe.render(Xt,It),x.indexOf("schein")<0){l.material=ge,ge.uniforms.uT.value.set(de/_r.w,de/_r.h),Fe.setRenderTarget(Q[de]),l.render(Fe),l.material=ke;for(let pe=de+1;pe<X;pe++)ke.uniforms.tBild.value=Q[pe-1].texture,ke.uniforms.uT.value.set(1/Q[pe-1].width,1/Q[pe-1].height),Fe.setRenderTarget(Q[pe]),l.render(Fe);l.material=He;for(let pe=X-2;pe>=de;pe--){let st=pe===X-2?Q[X-1]:ve[pe+1],on=He.uniforms;on.tKlein.value=st.texture,on.tEbene.value=Q[pe].texture,on.uT.value.set(.5/st.width,.5/st.height),on.uGew.value=de&&pe===1?te:Y[pe],on.uGewKlein.value=pe===X-2?Y[X-1]:1,Fe.setRenderTarget(ve[pe]),l.render(Fe)}Qe.uniforms.uStaerke.value=qi.strength,Qe.uniforms.tSchein.value=ve[de].texture,Qe.uniforms.uTS.value.set(1/ve[de].width,1/ve[de].height)}else Qe.uniforms.uStaerke.value=0;l.material=Qe,Fe.setRenderTarget(null),l.render(Fe)}}}else{let l=new di(4,4,{type:Ii,samples:u?0:4});_r=new hd(Fe,l),_r.addPass(new fd(Xt,It)),qi=new Xl(new tt(256,256),.5,.6,.78),_r.addPass(qi),(function(){let _=[1.36,2.45,3.53,4.6,5.7];qi.separableBlurMaterials.forEach(E=>E.dispose()),qi.separableBlurMaterials=_.map(function(E){let p=Math.ceil(E*3)+1,P=qi.getSeperableBlurMaterial(p),X=[];for(let Y=0;Y<p;Y++)X.push(Math.exp(-.5*Y*Y/(E*E)));return P.uniforms.gaussianCoefficients.value=X,P}),qi.threshold=.6,qi.highPassUniforms.smoothWidth.value=.38})(),(function(){let _=qi.compositeMaterial;qi.radius=0,_.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],_.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new tt(1,1))};let E=(X,Y)=>`bik(blurTexture${X}, vUv, uTexel[${Y}])`,p=X=>`texture2D(blurTexture${X}, vUv)`;_.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${p(1)} + bloomFactors[1] * ${u?p(2):E(2,1)} + bloomFactors[2] * ${E(3,2)}
        + bloomFactors[3] * ${E(4,3)} + bloomFactors[4] * ${E(5,4)}); }`,_.needsUpdate=!0;let P=qi.setSize.bind(qi);qi.setSize=function(X,Y){P(Math.max(8,Math.round(X*jt)),Math.max(8,Math.round(Y*jt))),qi.renderTargetsVertical.forEach((te,Q)=>{_.uniforms.uTexel.value[Q].set(1/te.width,1/te.height)})}})(),Fe.toneMapping=kl,Fe.toneMappingExposure=1,_r.addPass(new dd),ho=new ql({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4},uRand:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; uniform float uRand; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * uRand; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`}),_r.addPass(ho),x.indexOf("schein")>=0&&(qi.enabled=!1),x.indexOf("korn")>=0&&(ho.enabled=!1)}function ax(l){let _=l==="p",E=_?4:8,p=null,P,X,Y,te,Q,ve,de,ge,ke,He,Qe,$e=[],pe=!1,st=!1,on=!1,Ct=0,et=0;try{pe=sessionStorage.getItem("lw-ton")==="aus"}catch{}let ft=_?.8:.5,Nt=()=>pe||on?0:ft*(1-.8*Ct)*(1-.85*et),_t=Ge=>440*Math.pow(2,(Ge-69)/12),Se=0,ln=0,Rt=0,Rn=0,Ke=0,yn=0,mn=0,ei=0,gn=0;function _n(Ge,Ze){let ze=Math.floor(p.sampleRate*Ge),it=p.createBuffer(2,ze,p.sampleRate);for(let Tt=0;Tt<2;Tt++){let at=it.getChannelData(Tt);for(let ne=0;ne<ze;ne++)at[ne]=(Math.random()*2-1)*(Ze?Math.pow(1-ne/ze,Ze):1)}return it}let ni={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},_i=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Sr=["F","C","Dm","Bb"],wr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},ii=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],Ir=60/76/4,Ki=0,en=0,Fr="Dm",Xr=!0,ki=0,_s=0,Ri=0,Ns=[],$t=[38,45,50,52,57,62,64,69],tn=[38,45,50,54,57,62,64,69],nn=[38,45,50,54,57,62,66,69],An=[33,45,52,57,61,64,69,73],Wt=[nn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],An],Nn=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],De=0,U=0,Te=0,je=2.5,kn=-1,cn=0,$n=0,Vt=0,oi=0,Ci=0,wi=0,zn=_?ni.Dm.pad:$t;function ri(){let Ge=window.AudioContext||window.webkitAudioContext;if(!Ge)return!1;p=(function(){try{return new Ge(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new Ge}})(),P=p.createGain(),P.gain.value=0;let Ze=p.createDynamicsCompressor();Ze.threshold.value=-16,Ze.ratio.value=4,Ze.attack.value=.01,Ze.release.value=.3,Y=p.createAnalyser(),Y.fftSize=1024,P.connect(Ze),Ze.connect(Y),Y.connect(p.destination),X=p.createConvolver(),X.buffer=_n(4.2,2.4);let ze=p.createGain();ze.gain.value=.55,X.connect(ze),ze.connect(P),Q=p.createBiquadFilter(),Q.type="lowpass",Q.frequency.value=220,Q.Q.value=.4,Q.connect(P),Q.connect(X),te=p.createGain(),te.gain.value=1,te.connect(Q),ve=p.createOscillator(),ve.frequency.value=5,de=p.createGain(),de.gain.value=0,ve.connect(de),de.connect(te.gain),ve.start();for(let at=0;at<E;at++){let ne=p.createGain();ne.gain.value=0,ne.connect(te);let bn=[-6,7].map(function(rr){let hi=p.createOscillator();return hi.type="sawtooth",hi.frequency.value=_t(zn[at]),hi.detune.value=rr+(at-E/2)*1.3,hi.connect(ne),hi.start(),hi}),Er=p.createOscillator(),li=p.createGain();Er.frequency.value=.05+at*.021,li.gain.value=.008,Er.connect(li),li.connect(ne.gain),Er.start(),$e.push({g:ne,os:bn})}Qe=_n(2,0);let it=p.createBufferSource();it.buffer=Qe,it.loop=!0,ke=p.createBiquadFilter(),ke.type="bandpass",ke.frequency.value=500,ke.Q.value=.7,ge=p.createGain(),ge.gain.value=0,it.connect(ke),ke.connect(ge),ge.connect(P),ge.connect(X);let Tt=p.createBiquadFilter();return Tt.type="highpass",Tt.frequency.value=4200,He=p.createGain(),He.gain.value=0,it.connect(Tt),Tt.connect(He),He.connect(P),He.connect(X),it.start(),!0}function rn(Ge,Ze,ze){zn=Ge,$e.forEach((it,Tt)=>it.os.forEach(at=>at.frequency.setTargetAtTime(_t(Ge[Tt]),ze,Ze)))}function we(Ge,Ze,ze){$e.forEach((it,Tt)=>it.g.gain.setTargetAtTime(Ge[Tt]||0,ze,Ze))}function Re(Ge,Ze,ze,it,Tt,at,ne){if(!st||pe||!(Ze>0))return;let bn=Math.max(p.currentTime,ze||0),Er=_t(Ge),li=it||1.6,rr=Tt||.006,hi=p.createGain();hi.gain.setValueAtTime(1e-4,bn),hi.gain.exponentialRampToValueAtTime(Ze,bn+rr),hi.gain.exponentialRampToValueAtTime(1e-4,bn+rr+li);let $i=p.createBiquadFilter();$i.type="lowpass",$i.frequency.value=Math.min(9e3,Er*(at||4)),$i.Q.value=.3,$i.connect(hi);let Kn=p.createOscillator();Kn.type=ne||"triangle",Kn.frequency.value=Er,Kn.connect($i);let aa=p.createOscillator(),ie=p.createGain();aa.type="sine",aa.frequency.value=Er*2,ie.gain.value=.16,aa.connect(ie),ie.connect($i);let gt=hi;if(p.createStereoPanner){let Zr=p.createStereoPanner();Zr.pan.value=Math.random()-.5,hi.connect(Zr),gt=Zr}let Vn=p.createGain();Vn.gain.value=.55,gt.connect(Vn),Vn.connect(P),gt.connect(X),Kn.start(bn),aa.start(bn),Kn.stop(bn+rr+li+.1),aa.stop(bn+rr+li+.1)}function Ce(Ge,Ze,ze,it){if(!st||pe||!(Ze>0))return;let Tt=Math.max(p.currentTime,ze||0),at=p.createOscillator(),ne=p.createGain();at.type="sine",at.frequency.value=_t(Ge),ne.gain.setValueAtTime(1e-4,Tt),ne.gain.exponentialRampToValueAtTime(Ze,Tt+.012),ne.gain.exponentialRampToValueAtTime(1e-4,Tt+it),at.connect(ne),ne.connect(P),at.start(Tt),at.stop(Tt+it+.1)}function Mn(Ge,Ze,ze,it,Tt,at,ne){if(!st||pe||!(Ge>0))return;let bn=Math.max(p.currentTime,Ze||0),Er=ne||.01,li=p.createBufferSource(),rr=p.createBiquadFilter(),hi=p.createGain();li.buffer=Qe,li.loop=!0,rr.type=it,rr.frequency.value=Tt,rr.Q.value=at||.7,hi.gain.setValueAtTime(1e-4,bn),hi.gain.exponentialRampToValueAtTime(Ge,bn+Er),hi.gain.exponentialRampToValueAtTime(1e-4,bn+Er+ze),li.connect(rr),rr.connect(hi),hi.connect(P),hi.connect(X),li.start(bn),li.stop(bn+Er+ze+.1)}function Jn(){if(pe||!p&&!ri())return!1;if(p.state==="suspended"&&p.resume(),!st){st=!0,P.gain.setTargetAtTime(Nt(),p.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function Yi(){return Se<=1?"Dm":Se===2?"As":Se===3?_i[Rt]:Se===4?"Cs":Sr[Math.floor(Math.max(0,Ri-1)/2)%4]}function un(Ge){let Ze=en%16;Ze===0&&Se===5&&Ri++;let ze=Yi();(ze!==Fr||Xr)&&(Fr=ze,Xr=!1,rn(ni[Fr].pad,.012,Ge));let it=ni[Fr],Tt=1-yn;if(Ns.length){let at=Ns.shift();Re(at[0],at[1],Ge,at[2]),at[3]&&Re(at[3],at[1]*.5,Ge+Ir,at[2])}else if(ki>0&&Se<=2){ki--;let at=y(Math.floor(ln*ii.length)+[0,1,0,2][_s++%4]-1,0,ii.length-1);Re(ii[at],.05+.04*ln,Ge,1.1)}if(Se===0)Ze%8===0&&Math.random()<.5&&Re(it.toene[Math.floor(Math.random()*4)],.04,Ge,2.6);else if(Se===1)Ze%8===0&&!ki&&Math.random()<.5&&Re(it.toene[Math.floor(Math.random()*3)]-12,.04,Ge,2.4);else if(Se===2)Ze%4===0&&Re(Ze%8?69:57,.03+.05*Ke,Ge,.9),Ze%8===0&&Ce(33,.08+.1*Ke,Ge,.8);else if(Se===3||Se===4){(Ze===0||Ze===8)&&Ce(it.pad[0]<34?it.pad[0]+12:it.pad[0],.12+.012*Rt,Ge,1.4);let at=Se===4&&Rn>.5&&mn>.2;if(mn>.06?at||Ze%2===0:Ze%4===0&&Math.random()<.6){let ne=_s++;Re(it.toene[[0,1,2,3,2,1][ne%6]]+(Se===4&&ne%12>5?12:0),(.028+.03*mn)*(1+.5*Rn),Ge,1)}Se===4&&Ze%4===0&&Ce(36,.05+.12*Rn,Ge,.5)}else{(Ze===0||Ze===8||Ze===14)&&Ce(it.pad[0]+12,(Ze===14?.1:.16)*(.4+.6*Tt),Ge,1.3),(Ze===0||Ze===8)&&mn>.05&&Ce(31,.16*Math.min(1,mn*2)*Tt,Ge,.22);let at=_s++;if((mn>.06?Ze%2===0:Ze%4===0)&&Re(it.toene[[0,2,1,3,2,1,3,2][at%8]]+(at%16>7?12:0),(.022+.03*mn)*(.3+.7*Tt),Ge,1.1),Ze===0||Ze===8){let ne=wr[Fr];ne&&Re(ne[Math.max(0,Ri-1)%2*2+(Ze?1:0)],.05*(.5+.5*Tt),Ge,2.6,.03,3)}}en++}function Ft(Ge,Ze){if(ei+=Ge,ei>.15){ei=0;let ze=Se===0?240:Se===1?240+420*ln:Se===2?700+500*Ke:Se===3?900+150*Rt:Se===4?2100+1500*Rn:500+2900*(1-.75*yn),it=Se<=1?.6+.3*ln:Se===2?.95:Se===3?.8+.04*Rt:Se===4?1.1+.2*Rn:1.15-.45*yn;Q.frequency.setTargetAtTime(ze+2400*gn,Ze,.4),we([.1,.085,.075,.065].map(Tt=>Tt*it),.6,Ze)}for(Ki<Ze-.5&&(Ki=Ze+.02);Ki<Ze+.14;)un(Ki),Ki+=Ir}function Yt(Ge,Ze){let ze=Se===4?f(.93,1,Rn):0;if(wi-=Ge,Se===5){if(Vt+=$n,Vt>1e3&&wi<=0){Vt=0,De=(De+1)%Wt.length;let Tt=1-.7*yn;Ce(Wt[De][0]+12,.12*Tt,Ze,1.8),Re(Wt[De][7]+12,.04*Tt,Ze,3,.08,3),gn=Math.max(gn,.25*Tt)}}else Vt=0;Se===5||Se===3?(oi+=$n,oi>130&&(oi=0,Re(zn[2+[0,2,1,3,2,4,3,5][Ci++%8]]+12,(.018+.03*mn)*(1-.6*yn)*(Se===3?.7:1),Ze,1.8,.02,3))):oi=0;let it=Se<=2?$t:Se===3?Rt>=5?nn:Rt>=2?tn:$t:Se===4?An:Wt[De];if(it!==zn&&rn(it,.015,Ze),ei+=Ge,ei>.12){ei=0;let Tt=Se===2||Se===4?1:.72+.6*mn,at=[.085,.075,.07,.06,.055,.05,.045,.04],ne=at.map(function(Er,li){let rr=Se===0?li<2?.5:0:Se===1?li<2?.5+.3*ln:y(ln*7-(li-2),0,1)*.9:Se===2?1+.15*Ke:Se===3?1+.05*Rt:Se===4?(1.25+.35*Rn)*(1-.75*ze):(1.2-.6*yn)*(li>5?.8:1);return Er*rr*Tt});we(ne,Se===4?.25:.4,Ze);let bn=Se===0?200:Se===1?200+700*ln:Se===2?950+400*Ke:Se===3?1100+170*Rt:Se===4?(2400+2200*Rn)*(1-.6*ze):600+2200*(1-.7*yn);Q.frequency.setTargetAtTime(bn*.6*(.8+.55*mn)+1300*gn,Ze,Se===4?.2:.35),de.gain.setTargetAtTime(Se===4?.3*Rn*(1-ze):0,Ze,.2),ve.frequency.setTargetAtTime(5+5*Rn,Ze,.3),He.gain.setTargetAtTime(Se===4?.02*Rn*(1-ze):Se===5?.005*(1-yn):0,Ze,.3)}Se===4&&(Te-=Ge,Te<=0&&(Te=.62-.36*Rn,Ce(33,(.06+.16*Rn)*(1-ze),Ze,.28))),je-=Ge,je<=0&&Se!==4&&Se!==2&&(je=Se===5?2+Math.random()*3:3.5+Math.random()*4,Re(zn[3+Math.floor(Math.random()*5)]+12,(Se===5?.028:.018)*(1-.5*yn),Ze,3.2,.12,3))}return{start:Jn,laeuft:()=>st&&!pe,aus:()=>pe,schalte(){pe=!pe;try{sessionStorage.setItem("lw-ton",pe?"aus":"an")}catch{}return pe?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),st=!1):Jn(),!pe},takt(Ge,Ze,ze,it,Tt){if(!st||pe)return;let at=p.currentTime;Math.abs((Tt||0)-Ct)>.02&&(Ct=Tt||0,on||P.gain.setTargetAtTime(Nt(),at,2.2)),Se=it?5:Ze<Z.ideen[0]?0:Ze<Z.ring[0]?1:Ze<Z.zuend?2:Ze<Z.linie?3:4,Ze<Z.loesungen-.02?Rt=0:Ze>=Z.linie&&(Rt=8),Ze<Z.ideen[0]?ln=0:Ze>=Z.ring[0]&&(ln=1),Rn=f(Z.linie,Ve,Ze),Ke=f(Z.ring[0],Z.zuend,Ze),yn=f(.84,.97,Ze);let ne=Math.min(1,Math.abs(ze)*9);if(mn+=(ne-mn)*(1-Math.exp(-Ge*4)),gn*=Math.exp(-Ge*.55),ge.gain.setTargetAtTime(ne*(_?.06:.1),at,.12),ke.frequency.setTargetAtTime(350+ne*1500,at,.2),!cn){let bn=document.querySelector(".lw-weg");cn=Math.max(4e3,(bn?bn.offsetHeight:0)-innerHeight)}$n=kn<0?0:Math.abs(Ze-kn)*cn,kn=Ze,_?Ft(Ge,at):Yt(Ge,at)},ereignis(Ge,Ze){if(!st||pe)return;let ze=p.currentTime;if(_)if(Ge==="idee")ln=y(Ze,0,1);else if(Ge==="wunsch"){let it=y(Math.floor(ln*ii.length),0,ii.length-1);Mn(.05,ze,.035,"bandpass",2600,1,.003),Re(ii[it],.095,ze,2.2,.004),Re(ii[it]+7,.045,ze+.09,2.2)}else if(Ge==="ring")Xr=!0,Re(69,.07,ze,3,.05),Re(76,.04,ze+.1,2.8,.05);else if(Ge==="enger")Mn(.035,ze,1,"bandpass",1400,.8,2.2);else if(Ge==="zuenden2")Se=3,Rt=0,en=0,Ki=ze+.03,Xr=!0,Ce(34,.42,ze,2.4),Ce(46,.2,ze,2),Mn(.1,ze,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((it,Tt)=>Re(it,.07,ze+.035*Tt,3.4)),gn=.4;else if(Ge==="muendung"){Rt=Math.max(Rt,Math.min(8,Ze+1)),Xr=!0;let it=ni[_i[Rt]];Re(it.toene[3]+12,.055,ze,2.6,.02),Ce(it.pad[0]<34?it.pad[0]+12:it.pad[0],.14,ze,1.6)}else if(Ge==="bruch")Se=5,Ri=0,en=0,Ki=ze+.03,Xr=!0,_s=0,Ce(29,.5,ze,3.2),Ce(41,.3,ze,2.8),Mn(.12,ze,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((it,Tt)=>Re(it,.075,ze+.03*Tt,4.2)),gn=1;else if(Ge==="bahn")Ns.length<4&&Ns.push([[65,67,69,72,74,77,81][Ze%7],.06,2.2]);else if(Ge==="werk"){let it=ni[Fr];Ce(it.pad[0]+12,.25,ze,2.2),Mn(.05,ze,2,"highpass",2500,.5,.25),it.toene.concat([it.toene[0]+12,it.toene[2]+12]).forEach((Tt,at)=>Re(Tt+12,.055,ze+.04*at,3.6)),gn=.5}else Ge==="welle"?Ns.length<3&&Ns.push([ni[Fr].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ge==="zuenden"?(Re(74,.09,ze,2.6),Re(81,.05,ze+.12,2.4)):Ge==="funke"?(Re(62,.08,ze,2.6),Re(69,.06,ze+.14,2.6),Re(74,.05,ze+.28,2.8)):Ge==="feld"?(Re(77,.04,ze,2.4),Re(81,.03,ze+.12,2.4)):Ge==="tipp"&&Re([72,74,77,79,81,84][Ze%6],.018,ze,.7);else if(Ge==="idee")ln=y(Ze,0,1);else if(Ge==="wunsch"){let it=Nn[y(Math.floor(ln*Nn.length),0,Nn.length-1)];Mn(.05,ze,.035,"bandpass",2600,1,.003),Re(it,.09,ze,2.6,.006,3),Re(it+7,.04,ze+.08,2.4,.01,3),te.gain.setTargetAtTime(1.18,ze,.03),te.gain.setTargetAtTime(1,ze+.09,.22)}else Ge==="ring"?(Re(69,.05,ze,3.6,.45,2.5),Re(76,.03,ze+.1,3.4,.5,2.5)):Ge==="enger"?Mn(.05,ze,1,"bandpass",1400,.8,2.2):Ge==="zuenden2"?(Ce(26,.5,ze,2.6),Ce(38,.3,ze,2.2),Mn(.14,ze,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((it,Tt)=>Re(it,.05,ze+.02*Tt,4,.15,2.5)),gn=.5):Ge==="muendung"?(Rt=Math.max(Rt,Math.min(8,Ze+1)),Re([62,64,66,69,71,74,76,78][Ze%8],.055,ze,3.2,.18,2.5),Ce(38,.1,ze,1.6)):Ge==="bruch"?(Se=5,De=0,U=0,Ce(26,.6,ze,3.6),Ce(38,.35,ze,3.2),Mn(.07,ze,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Tt)=>Re(it,.05,ze+.015*Tt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(it=>Re(it[0],.075,ze+it[1],it[2],.07,3.5)),gn=1):Ge==="bahn"?(De=[0,2,1,3,0,2,3][Ze%7],wi=2.5,Vt=0,Ce(Wt[De][0]+12,.16,ze,2),Mn(.03,ze,1.2,"highpass",2200,.5,.15),Re([62,66,69,74,78,81,86][Ze%7],.06,ze,2.8,.05,3),Re(Wt[De][5]+12,.035,ze+.12,2.6,.05,3),gn=Math.max(gn,.4)):Ge==="werk"?(De=0,wi=4,Vt=0,Ce(26,.42,ze,3),Ce(38,.3,ze,2.6),Mn(.05,ze,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((it,Tt)=>Re(it,.045,ze+.015*Tt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(it=>Re(it[0],.06,ze+it[1],it[2],.07,3.5)),gn=.8):Ge==="welle"?Re(zn[4+Math.floor(Math.random()*4)]+12,.035,ze,2.6,.06,2.5):Ge==="zuenden"?(Re(74,.06,ze,2.8,.02,3),Re(81,.03,ze+.1,2.6,.02,3)):Ge==="funke"?(Re(62,.05,ze,3,.05,3),Re(69,.04,ze+.15,3,.05,3),Re(74,.035,ze+.3,3,.05,3)):Ge==="feld"?(Re(74,.03,ze,2.4,.03,3),Re(81,.02,ze+.12,2.4,.03,3)):Ge==="tipp"&&Re([74,76,78,81,83,86][Ze%6],.014,ze,.7,.02,2.5)},ducke(Ge){on=Ge,p&&st&&P.gain.setTargetAtTime(Nt(),p.currentTime,Ge?.25:.8)},pegel(){if(!Y)return 0;let Ge=new Float32Array(Y.fftSize);Y.getFloatTimeDomainData(Ge);let Ze=0;for(let ze=0;ze<Ge.length;ze++)Ze+=Ge[ze]*Ge[ze];return Math.sqrt(Ze/Ge.length)},zustand(){return p?p.state:"keiner"},leiser(){return Ct},stille(Ge){Math.abs(Ge-et)<.01||(et=Ge,p&&st&&!on&&P.gain.setTargetAtTime(Nt(),p.currentTime,.6))},stilleWert(){return et}}}let hn=s==="p"||s==="q"?ax(s):(function(l){let _=/^s[2-5]$/.test(l)?+l[1]:0,E=_>=2;E&&(l="s");let p=null,P,X,Y,te,Q=[],ve,de,ge=!1,ke=!1,He=!1,Qe=0,$e=0,pe=0,st=0,on=1.5;try{ge=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Ct=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],et=l==="x"||l==="y",ft=l==="v"||l==="w"||et,Nt=l==="z"||l==="zz",_t=l==="zz",Se=/^z[1-4]$/.test(l),ln=Se?+l[1]:0,Rt=l==="x"||Nt?"t":l==="y"?"w":Se?["t","u","w","v"][ln-1]:l,Rn=l==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:l==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Rt==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Rt==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Rt==="t"?[Ct[2],Ct[3],Ct[0],Ct[1]]:Rt==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Ct,Ke=Rt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Rt==="u"||Rt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],yn=Rt==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Rt==="u"||Rt==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],mn=Rt==="t"?41:Rt==="w"?40:38,ei=Rt==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Rt==="u"||Rt==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],gn=1,_n=0,ni=null,_i=-1,Sr=null,wr=null,ii=0,Ir=l==="s"||l==="t"||l==="u"||ft||Nt||Se,Ki=l==="r"||Ir,en=1,Fr=.55,Xr=0,ki=()=>ge||He?0:Fr*(1-.8*Qe)*(1-.85*Xr)*(1-.75*ii),_s={};function Ri(h,g){let m=h+"/"+(g||0);if(_s[m])return _s[m];let b=Math.floor(p.sampleRate*h),w=_s[m]=p.createBuffer(2,b,p.sampleRate);for(let T=0;T<2;T++){let C=w.getChannelData(T);for(let O=0;O<b;O++)C[O]=(Math.random()*2-1)*(g?Math.pow(1-O/b,g):1)}return w}function Ns(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;p=(function(){try{return new h(u?v?{latencyHint:"playback",sampleRate:32e3}:{latencyHint:"playback"}:{})}catch{return new h}})(),P=p.createGain(),P.gain.value=0;let g=p.createDynamicsCompressor();g.threshold.value=-16,g.ratio.value=4,g.attack.value=.01,g.release.value=.3,te=p.createAnalyser(),te.fftSize=1024,P.connect(g),g.connect(te),te.connect(p.destination),Y=p.createConvolver(),Y.buffer=Ri(u?2.4:3.8,2.6);let m=p.createGain();m.gain.value=.6,Y.connect(m),m.connect(P),X=p.createBiquadFilter(),X.type="lowpass",X.frequency.value=230,X.Q.value=.5,X.connect(P),X.connect(Y),Rn[0].forEach(function(w,T){let C=p.createGain();C.gain.value=0,C.connect(X);let O=[-7,6].map(function(re){let se=p.createOscillator();return se.type="sawtooth",se.frequency.value=w,se.detune.value=re+(T-2)*1.5,se.connect(C),se.start(),se}),G=p.createOscillator(),$=p.createGain();G.frequency.value=.05+T*.023,$.gain.value=.012,G.connect($),$.connect(C.gain),G.start(),Q.push({g:C,os:O})});let b=p.createBufferSource();return b.buffer=Ri(2,0),b.loop=!0,de=p.createBiquadFilter(),de.type="bandpass",de.frequency.value=500,de.Q.value=.7,ve=p.createGain(),ve.gain.value=0,b.connect(de),de.connect(ve),ve.connect(P),ve.connect(Y),b.start(),ni=Ri(.05,1.5),Ki&&(Sr=Ri(.3,2),wr=Ri(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(w=>Ri(w[0],w[1])),!0}function $t(h,g,m,b,w){if(!ke||ge)return;let T=p.currentTime+(m||0),C=b||2.4;h*=en;let O=p.createGain();O.gain.setValueAtTime(0,T),O.gain.linearRampToValueAtTime(g,T+.008),O.gain.exponentialRampToValueAtTime(1e-4,T+C);let G=p.createOscillator();G.type="sine",G.frequency.value=h,G.connect(O);let $=p.createOscillator(),re=p.createGain();$.type="sine",$.frequency.value=h*2.76,re.gain.value=.22,$.connect(re),re.connect(O);let se=O;w&&(se=p.createGain(),O.connect(se),w.push({g:se,von:T,bis:T+C}));let H=se;if(p.createStereoPanner){let dt=p.createStereoPanner();dt.pan.value=Math.random()*1.4-.7,se.connect(dt),H=dt}let Le=p.createGain();Le.gain.value=.45,H.connect(Le),Le.connect(P),H.connect(Y),G.start(T),$.start(T),G.stop(T+C+.1),$.stop(T+C+.1)}function tn(h,g){if(!ke||ge)return;let m=p.currentTime;$t(h,g,0,1.1),h<900&&$t(h*2,g*.5,0,.8);let b=p.createBufferSource(),w=p.createBiquadFilter(),T=p.createGain();b.buffer=ni,w.type="bandpass",w.frequency.value=2600,w.Q.value=1,T.gain.setValueAtTime(g*1.1,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.04),b.connect(w),w.connect(T),T.connect(P),b.start(m)}let nn=h=>440*Math.pow(2,(h-69)/12)*en,An=h=>Math.max(p.currentTime,h||0),Wt=Se?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][ln-1]:Rt==="v"?[43,40,36,38]:Rt==="w"?[45,49,50,52]:Rt==="t"?[41,36,38,34]:Rt==="u"?[38,36,43,45]:[38,34,41,36],Nn=[38,41,43,45],De=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],U=60/(Se?[92,100,112,76][ln-1]:Rt==="u"?104:Rt==="w"?80:92)/2,Te=0,je=0,kn=0,cn=0,$n=0,Vt=0,oi=0,Ci=-1,wi=0,zn=0,ri=0,rn=0,we=0,Re=-1,Ce=-1,Mn=0,Jn=0,Yi=0,un=0,Ft=0,Yt=0,Ge=0,Ze=0,ze=0,it=[],Tt=!1;function at(h,g){pe=h;let m=An(g);Q.forEach((b,w)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(m),T.frequency.setTargetAtTime(Rn[h][w]*en,m,.04)}))}function ne(h,g,m,b,w,T){if(it.length>40){let dt=p?p.currentTime:0;it=it.filter(Jt=>Jt.bis>dt)}if(!ke||ge||!(g>0))return;g*=2.8;let C=An(m),O=nn(h),G=w||.07,$=Math.max(.2,b||1.2),re=p.createGain();re.gain.setValueAtTime(1e-4,C),re.gain.linearRampToValueAtTime(g,C+G),re.gain.setTargetAtTime(g*.7,C+G,.35),re.gain.setTargetAtTime(1e-4,C+$,.18);let se=p.createBiquadFilter();se.type="lowpass",se.Q.value=.4,se.frequency.value=Math.min(T?3200:2400,O*(T||3.2)),se.connect(re),[[O,"sawtooth",.5],[O,"triangle",.6],[O/2,"triangle",.45]].forEach(function(dt){let Jt=p.createOscillator(),Sn=p.createGain();Jt.type=dt[1],Jt.frequency.value=dt[0],Sn.gain.value=dt[2],Jt.connect(Sn),Sn.connect(se),Jt.start(C),Jt.stop(C+$+1.3)});let H=p.createGain();re.connect(H),it.push({g:H,von:C,bis:C+$+1.4});let Le=p.createGain();Le.gain.value=.5,H.connect(Le),Le.connect(P),H.connect(Y)}function bn(h){it.forEach(g=>{g.bis>h&&g.g.gain.setTargetAtTime(0,h,.045)}),it=[]}let Er=u?.45:.25,li=[],rr=0,hi=-9;function $i(h,g,m){if(!(g<p.currentTime+.03)&&(li.push({g:h,von:g,bis:m}),li.length>120)){let b=p.currentTime;li=li.filter(w=>w.von>b)}}function Kn(h){li.forEach(function(g){g.von>h+.012&&(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h))}),li=[],it=it.filter(function(g){return g.von>h+.012?(g.g.gain.cancelScheduledValues(h),g.g.gain.setValueAtTime(0,h),!1):!0})}function aa(h){for(un<h-.5&&(un=h+.02);un<h-.06;)Ft%8===0&&(Ft>>3)%4===0&&Yt++,Ft++,un+=U;for(;un<h+Er;)(Se?_2:Nt?f2:et?c2:ft?a2:l==="t"?t2:l==="u"?i2:E?A2:Qx)(un),un+=U}function ie(h,g,m){if(!ke||ge||!(g>0))return;g*=1.3;let b=An(m),w=nn(h),T=p.createOscillator(),C=p.createOscillator(),O=p.createGain(),G=p.createGain();T.type="sine",T.frequency.value=w,C.type="sine",C.frequency.value=w*2,O.gain.value=.5,C.connect(O),O.connect(G),T.connect(G),G.gain.setValueAtTime(1e-4,b),G.gain.exponentialRampToValueAtTime(g,b+.005),G.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=p.createGain();$.gain.value=.4,G.connect(P),G.connect($),$.connect(Y),T.start(b),C.start(b),T.stop(b+1.2),C.stop(b+1.2);let re=p.createBufferSource(),se=p.createBiquadFilter(),H=p.createGain();re.buffer=Sr,se.type="lowpass",se.frequency.value=260,se.Q.value=.7,H.gain.setValueAtTime(g*1.2,b),H.gain.exponentialRampToValueAtTime(1e-4,b+.22),re.connect(se),se.connect(H),H.connect(P),re.start(b),$i(G,b,b+1.2),$i(H,b,b+.3)}function gt(h,g,m){if(!ke||ge||!(g>0))return;g*=2.6;let b=An(m),w=nn(h),T=p.createGain(),C=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),C.type="lowpass",C.frequency.value=1e3,C.Q.value=.5,C.connect(T),[[w,.6],[w*2,.3]].forEach(function(G){let $=p.createOscillator(),re=p.createGain();$.type="sawtooth",$.frequency.value=G[0],re.gain.value=G[1],$.connect(re),re.connect(C),$.start(b),$.stop(b+.3)});let O=p.createGain();O.gain.value=.6,T.connect(O),O.connect(P),T.connect(Y),$i(T,b,b+.3)}function Vn(h,g){if(!ke||ge||!(h>0))return;let m=An(g),b=p.createBufferSource(),w=p.createBiquadFilter(),T=p.createGain();b.buffer=ni,w.type="bandpass",w.frequency.value=1500,w.Q.value=.6,T.gain.setValueAtTime(h,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.045),b.connect(w),w.connect(T),T.connect(P),T.connect(Y),b.start(m),$i(T,m,m+.1)}function Zr(h,g,m){if(!ke||ge)return;let b=An(g),w=p.createBufferSource(),T=p.createBiquadFilter(),C=p.createGain();w.buffer=wr,w.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(h,b+m),C.gain.exponentialRampToValueAtTime(1e-4,b+m+.08),w.connect(T),T.connect(C),C.connect(P),C.connect(Y),w.start(b),w.stop(b+m+.2)}function sr(h,g,m,b,w,T,C){(C||De)[h].forEach(function(O){ne(O[0],b,g+O[1]*m,O[2]*m*.95),T&&ne(O[0]-12,b*.55,g+O[1]*m,O[2]*m*.95,.06,4.2),w&&$t(nn(O[0]+12)/en,b*.5,Math.max(0,g+O[1]*m-p.currentTime),2.2,it)})}function Zx(h,g,m,b,w,T){if(!wi){let se=document.querySelector(".lw-weg");wi=Math.max(4e3,(se?se.offsetHeight:0)-innerHeight)}let C=Ci<0?0:g-Ci,O=Math.abs(C)*wi,G=C>0;Ci=g,oi=g,Te=b?5:g<Z.ideen[0]?0:g<Z.ring[0]?1:g<Z.zuend?2:g<Z.linie?3:4,g<Z.loesungen-.02?je=0:g>=Z.linie&&(je=8),g<Z.ideen[0]?_n=0:g>=Z.ring[0]&&(_n=1),kn=Te===4?y((g-Z.linie)/(Ve-Z.linie),0,1):0,cn=f(.84,.97,g),$n+=(T-$n)*(1-Math.exp(-h*4));let $=Math.min(1,$n*1.6);Vt+=($-Vt)*(1-Math.exp(-h*($>Vt?5:.7))),Ir&&w<Ge&&(Vt=Math.max(Vt,.7));let re=Te===4&&!Ir?f(.93,.985,kn):0;(Math.abs(re-ii)>.03||re===0!=(ii===0))&&(ii=re,He||P.gain.setTargetAtTime(ki(),w,.08)),E&&E2(h,w,T),l==="r"?Kx(O,G,w):aa(w)}function Kx(h,g,m){if(Te===0||Te===2)pe!==0&&m>Jn&&at(0),Mn=0;else if(Te===1){let w=Math.min(3,Math.floor(_n*4));w!==Mn&&(Mn=w,at(w),g&&(ne(Wt[w]+12,.05,0,2.8,.25),ie(Wt[w],.12)))}let b=-1;if(Te===4&&kn<.93&&(b=Math.min(31,Math.floor(kn/.93*32))),b!==Re){if(b>=0&&g&&m-we>.05){we=m;let w=b>>3;w!==Ce&&(Ce=w,at([0,2,1,0][w]),ne([69,72,74,76][w],.06+.012*w,0,2.4,.12),ie(Nn[w],.22+.06*w)),gt(Nn[w]+(b%2?12:0),(.05+.05*kn)*(b%4===0?1.3:1)),b%4===2&&ie(Nn[w],.08+.12*kn),b===26&&Zr(.05,0,1.2)}Re=b}if(Te!==4&&(Ce=-1),(Te===3||Te===5)&&m>Jn){zn+=h;let w=Te===3?115:95*(1+1.5*cn);if(zn>=w&&(zn=0,m-we>.07)){we=m;let T=ri%16,C=1-.65*cn;Te===5&&T===0&&ri>0&&(rn=(rn+1)%4,at(rn),ie(Wt[rn],.2*C),cn<.3&&m-Yi>1.7&&(Yi=m,sr(rn,m+.02,.36,.06,!1))),gt(Wt[pe]+[0,12,7,12][T%4],Te===3?.03+.03*$n:(.035+.045*$n)*C),ri++}}else zn=0}let Bs="aus",_p=0,Mp=1;function Rg(h){if(!ke||ge)return;let g=An(h),m=p.createBufferSource(),b=p.createBiquadFilter(),w=p.createGain();m.buffer=ni,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,w.gain.setValueAtTime(.42,g),w.gain.exponentialRampToValueAtTime(1e-4,g+.06),m.connect(b),b.connect(w),w.connect(P),m.start(g),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let C=p.createOscillator(),O=p.createGain();C.type="triangle",C.frequency.value=T[0],O.gain.setValueAtTime(T[1],g),O.gain.exponentialRampToValueAtTime(1e-4,g+T[2]),C.connect(O),O.connect(P),C.start(g),C.stop(g+.1)})}function Yx(h){let g=0;for(let m=un-U;m>h+.012;m-=U)g++;for(let m=1;m<=g;m++)(Ft-m)%32===0&&Yt--;Ft=Math.max(0,Ft-g),un-=g*U}function Cg(h,g,m){if(Bs==="ruhe")return g===0&&pe!==0&&at(0,h),(g===0||g===4)&&ie(38,g?.035:.06,h),g===0&&m%2===0&&(ne(57,.02,h,U*11,.5),ne(62,.014,h,U*11,.5)),!0;if(Bs==="wirbel"){let b=_p;g===0&&pe!==3&&at(3,h),g===0||g===4||b>.5&&(g===3||g===6)?ie(36,(g===0?.18:.11)+.14*b,h):b>.7&&ie(36,.05+.5*(b-.7),h),b>.84&&ie(36,.04+.42*(b-.7),h+U/2),gt(36+(g%2?12:0),.04+.05*b,h),b>.25&&(Vn(.012+.035*b,h),Vn(.008+.025*b,h+U/2));let w=Math.min(3,Math.floor(b*4));if(w!==Ce||g===0&&h-ze>U*3.5){let T=w!==Ce;Ce=w,ze=h,ne([67,69,70,72][w],.055+.04*b,h,U*(T&&g?5:7.5),.1),w===3&&(ne(60,.045,h,U*7.5,.12),ne(55,.045,h,U*7.5,.12))}return!0}if(Bs==="stopp")return g===0&&ie(36,.035,h),!0;if(Bs==="finale"){let b=[2,3,0,1][m],w=Wt[b],T=1.2,C=[.42,0,0,.18,.3,0,.22,.12][g];return g===0&&b!==pe&&at(b,h),C&&Math.abs(h-hi)>.05&&ie(w,C*T,h),g===0&&ie(w-12,.16*T,h),gt(w+(g%2?12:0),.075*T,h),g===0&&(sr(b,h,U*2,.1,!0,!0),[w+12,w+19,w+24].forEach(function(O){ne(O,.04,h,U*7.6,.08,4)})),!0}return!1}function $x(h,g){if(Bs!=="finale"||!ke||ge)return;let m=un;for(;m-U>g+.03;)m-=U;let b=Wt[pe];ie(b,.3,m),ie(b-12,.16,m),[[b+12,.04],[b+19,.034],[b+24,.036],[b+31,.028]].forEach(function(w){ne(w[0],w[1],m,U*6.5,.05,3.6)}),h==="klick"&&Rg(g+.015)}function Jx(h,g){let m=Bs;if(h!==m){Bs=h,Ce=-1;{let b=h==="aus"?1:.16;b!==Mp&&(Mp=b,fr())}if(h==="finale"&&(m==="stopp"||m==="wirbel")){let b=U*2,w=g+2*b;Kn(g),bn(g),Ft=0,Yt=0,Tt=!1,un=w,Vt=Math.max(Vt,.8),Ge=w+8*b,at(2,g),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ne(T[0],T[1],g+.015,b*2.3,.045,T[2])}),ie(41,.42,g+.015),ie(29,.22,g+.015),Rg(g+.015),ie(41,.15,g+b),gt(41,.07,g+b),ie(36,.2,g+1.5*b),gt(36,.08,g+1.5*b),ie(36,.25,g+1.75*b),gt(48,.09,g+1.75*b)}else Kn(g),(h!=="aus"||m!=="finale")&&bn(g),Yx(g)}}function Qx(h){let g=Ft%8,m=(Ft>>3)%4;if(g===0&&m===0&&Yt++,Bs!=="aus"&&Te===5&&Cg(h,g,m)){Ft++;return}let b=Te===0||Te===2||Te===4&&kn>.55,w=b?0:m,T=Wt[w],C=Vt,O=1-.7*cn;if(g===0&&w!==pe&&at(w,h),Te===0)g===0&&ie(38,.04,h);else if(Te===1)g===0&&(ie(T,.07+.1*C,h),ne(T+12,.023+.016*_n,h,U*7,.3)),C>.12&&gt(T+(g%2?12:0),.02+.035*C,h);else if(Te===2){let G=f(Z.ring[0],Z.zuend,oi);g%2===0&&ie(g%4?45:38,.06+.2*G,h),gt(38+(g%2?12:0),.03+.05*G,h),g===0&&ne(57,.04+.03*G,h,U*7,.2)}else if(Te===3)g===0?ie(T,.16+.1*C,h):g===4&&ie(T,.07+.06*C,h),gt(T+(g%2?12:0),.03+.04*C,h),g===0&&je>=[1,3,5,7][m]&&sr(m,h,U*2,.05+.03*C+.004*je,je>=7);else if(Te===4){let G=kn;if(ii<.5){g===0||g===4||G>.5&&(g===3||g===6)?ie(T,(g===0?.2:.12)+.14*G,h):G>.72&&ie(38,.05+.5*(G-.72),h),G>.84&&ie(38,.04+.45*(G-.72),h+U/2),gt(T+(g%2?12:0),.045+.05*G,h),G>.3&&(Vn(.012+.035*G,h),Vn(.008+.025*G,h+U/2));let $=Math.min(3,Math.floor(G*4));if($!==Ce||g===0&&h-ze>U*3.5){let re=$!==Ce;Ce=$,ze=h,ne([69,72,74,76][$],.06+.04*G,h,U*(re&&g?5:7.5),.1),$===3&&(ne(64,.05,h,U*7.5,.12),ne(57,.05,h,U*7.5,.12))}}}else{let G=(.25+.75*C)*O,$=[.4,0,0,.16,.28,0,.2,0][g],re=Yt===1&&Tt,se=Math.abs(h-hi)>.05;$&&se&&(cn<.6||g===0)&&ie(T,$*G,h),re&&g===0&&ie(T-12,.19*G,h),cn<.6&&se&&gt(T+(g%2?12:0),(.03+.05*C)*O,h),g===0&&(Yt%2===1&&cn<.5?sr(m,h,U*2,(.05+.05*C)*O,!0,re):ne(T+24,(.035+.02*C)*O,h,U*7.5,.25)),Yt%2===0&&(g===2||g===5)&&cn<.6&&$t(Ke[4+Ft*3%6],.03*G,Math.max(0,h-p.currentTime),2)}Te!==4&&(Ce=-1),Ft++}let oa=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],fl=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],jx=[69,67,74,76],e2=[[66,67,71,74],[69,72,74,76]],nh=[0,7,12,0,7,12,0,7],bp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],ih=0;function Sp(h){let g=Math.max(h,un);for(;g-U>h+.01;)g-=U;if(g-Ze>U*.9){Ze=g;let m=Wt[pe]||Wt[0];ie(m>46?m-12:m,.14,g),gt(m+12,.07,g)}}function Dr(h,g){let m=p.createBufferSource(),b=p.createBiquadFilter(),w=p.createGain();m.buffer=Ri(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,w.gain.setValueAtTime(1e-4,h),w.gain.exponentialRampToValueAtTime(g,h+.03),w.gain.exponentialRampToValueAtTime(1e-4,h+1.25),m.connect(b),b.connect(w),w.connect(P),w.connect(Y),m.start(h)}function t2(h){let g=Ft%8,m=(Ft>>3)%4;g===0&&m===0&&Yt++,en!==1&&Te!==5&&g===0&&(en=1,pe=-1);let b=Te===0||Te===2?0:Te===4&&kn>.55?1:m,w=Wt[b],T=Vt,C=1-.7*cn;if(g===0&&b!==pe&&at(b,h),Te===0)g===0&&ie(41,.04,h);else if(Te===1)g===0&&(ie(w,.07+.1*T,h),ne(w+12,.023+.016*_n,h,U*7,.3),ne(w+19,.011+.01*_n,h,U*7,.4)),T>.12&&gt(w+(g%2?12:0),.02+.035*T,h);else if(Te===2){let O=f(Z.ring[0],Z.zuend,oi);g%2===0&&ie(g%4?36:41,.06+.2*O,h),gt(41+(g%2?12:0),.03+.05*O,h),g===0&&ne(60,.04+.03*O,h,U*7,.2)}else if(Te===3)g===0?ie(w,.16+.1*T,h):g===4&&ie(w,.07+.06*T,h),gt(w+[0,12,7,12][g%4],.03+.04*T,h),g===0&&je>=[1,3,5,7][m]&&sr(m,h,U*2,.05+.03*T+.004*je,je>=7,!1,oa);else if(Te===4){let O=kn;g===0||g===4||O>.5&&(g===3||g===6)?ie(w,(g===0?.2:.12)+.14*O,h):O>.72&&ie(36,.05+.5*(O-.72),h),O>.84&&ie(36,.04+.45*(O-.72),h+U/2),gt(w+(g%2?12:0),.045+.05*O,h),O>.3&&(Vn(.012+.035*O,h),Vn(.008+.025*O,h+U/2));let G=Math.min(3,Math.floor(O*4));if(G!==Ce||g===0&&h-ze>U*3.5){let $=G!==Ce;Ce=G,ze=h,ne([67,72,74,76][G],.06+.04*O,h,U*($&&g?5:7.5),.1),G===3&&(ne(72,.042,h,U*7.5,.12),ne(67,.042,h,U*7.5,.12),ne(60,.036,h,U*7.5,.12))}}else{let O=(.25+.75*T)*C,G=[.42,0,0,.14,.28,0,.2,.1][g],$=Yt===1&&Tt,re=Yt%2===1;G&&(cn<.6||g===0)&&ie(w,G*O,h),$&&g===0&&ie(w-12,.19*O,h),cn<.6&&gt(w+[0,12,7,12][g%4],(.03+.05*T)*C,h),g===0&&(cn<.5?(ne(w+12,(.026+.02*T)*C,h,U*7.5,.2,4.5),sr(m,h,U*2,(.05+.05*T)*C,re||$,!re||$,re?oa:fl)):ne(w+24,(.035+.02*T)*C,h,U*7.5,.25))}Te!==4&&(Ce=-1),Ft++}function n2(h,g,m){let b=U*2;if(h==="ring")ne(48,.05,0,3.2,.3),ne(55,.04,0,3.2,.3),ie(48,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,g+1)),Sp(m);else if(h==="zuenden2")en=1,Kn(m),je=0,Te=3,Ft=0,un=m+.03,ie(29,.28),sr(0,m+.04,b,.08,!0,!1,oa);else if(h==="bruch"){let w=m+2*b;en=1,Kn(m),bn(m),Te=5,Ft=0,Yt=0,Tt=!0,un=w,Vt=Math.max(Vt,.8),Ge=w+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(41,.3,m+.015),ie(41,.15,m+b),gt(41,.07,m+b),ie(48,.2,m+1.5*b),gt(48,.08,m+1.5*b),ie(48,.25,m+1.75*b),gt(53,.09,m+1.75*b),Zr(.035,m+.9*b,1.05*b)}else if(h==="werk"){let w=m+2*b;Kn(m),bn(m),en=g?Math.pow(2,2/12):1,Ft=0,Yt=0,Tt=!0,un=w,Vt=Math.max(Vt,.7),Ge=w+8*b,at(0,m),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ne(T[0],T[1],m+.012,b*2.2,.04,T[2])),ie(41,.4,m+.012),ie(29,.2,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>$t(nn(T[0])/en,T[1],.015,4.5)),Dr(m,.06),ie(36,.14,m+b),ie(36,.19,m+1.5*b),gt(48,.07,m+1.5*b),ie(36,.25,m+1.75*b),gt(48,.09,m+1.75*b),Zr(.03,m+.9*b,1.05*b)}}function i2(h){let g=Ft%8,m=(Ft>>3)%4;g===0&&m===0&&Yt++;let b=Te===0||Te===2||Te===4&&kn>.55,w=b?0:m,T=Wt[w],C=Vt,O=1-.7*cn,G=g===0||g===3||g===6;if(g===0&&w!==pe&&at(w,h),Te===0)g===0&&ie(38,.04,h);else if(Te===1)g===0&&(ie(T,.07+.1*C,h),ne(T+12,.022+.015*_n,h,U*7,.3),ne(T+19,.013+.012*_n,h,U*7,.4)),C>.12&&Oa(T,.018+.03*C,h,g);else if(Te===2){let $=f(Z.ring[0],Z.zuend,oi);G&&ie(38,.06+.2*$,h),Oa(38,.03+.045*$,h,g),g===0&&(ne(57,.04+.03*$,h,U*7,.2),ne(50,.03+.02*$,h,U*7,.2))}else if(Te===3){if(g===0?ie(T,.16+.1*C,h):G&&ie(T,.06+.06*C,h),Oa(T,.028+.038*C,h,g,je>=5),g===0&&je>=[1,3,5,7][m]){let $=jx[m];ne($,.045+.03*C+.004*je,h,U*7.5,.2,4),ne($-12,.03+.015*C,h,U*7.5,.25,4),je>=7&&$t(nn($+12)/en,.03,Math.max(0,h-p.currentTime),2.6,it)}}else if(Te===4){let $=kn;G?ie(T,(g===0?.2:.11)+.14*$,h):$>.72&&ie(38,.05+.5*($-.72),h),$>.84&&ie(38,.04+.45*($-.72),h+U/2),Oa(T,.04+.045*$,h,g,$>.4),$>.3&&(Vn(.012+.035*$,h),Vn(.008+.025*$,h+U/2));let re=Math.min(3,Math.floor($*4));if(re!==Ce||g===0&&h-ze>U*3.5){let se=re!==Ce;Ce=re,ze=h,ne([69,71,74,76][re],.06+.04*$,h,U*(se&&g?5:7.5),.1),re===3&&(ne(69,.05,h,U*7.5,.12),ne(62,.05,h,U*7.5,.12))}}else{let $=(.25+.75*C)*O,re=[.44,0,0,.24,0,0,.3,0][g],se=Yt===1&&Tt,H=se||ih>0;if(re&&(cn<.6||g===0)&&ie(T,re*$,h),g===0&&(se||C>.5)&&ie(T-12,.17*$,h),cn<.6&&(Oa(T,(.03+.045*C)*O,h,g,H||C>.35),C>.3&&g%2&&Vn(.008+.02*C,h)),g===0){let Le=e2[(Yt+1)%2][m],dt=(.05+.045*C)*O;cn<.5?(ne(Le,dt,h,U*7.6,.16,4),ne(Le-12,dt*.6,h,U*7.6,.2,4.2),ne(T+12,dt*.5,h,U*7.6,.25,4.5),(H||Yt%2===0)&&$t(nn(Le+12)/en,dt*.5,Math.max(0,h-p.currentTime),3,it)):ne(T+24,(.035+.02*C)*O,h,U*7.5,.25)}}Te!==4&&(Ce=-1),Ft++}function r2(h,g,m){let b=U*2;if(h==="ring")ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),ie(45,.22);else if(h==="muendung")je=Math.max(je,Math.min(8,g+1)),Sp(m);else if(h==="zuenden2")Kn(m),je=0,Te=3,Ft=0,un=m+.03,ih=0,ie(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(w=>ne(w[0],w[1],m+.04,b*3.4,.08,4));else if(h==="bruch"){let w=m+2*b;Kn(m),bn(m),Te=5,Ft=0,Yt=0,Tt=!0,ih=0,un=w,Vt=Math.max(Vt,.8),Ge=w+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ne(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(38,.3,m+.015),gt(50,.06,m+b),gt(57,.075,m+1.5*b),gt(62,.09,m+1.75*b),Vn(.03,m+1.5*b),Vn(.04,m+1.75*b),Zr(.035,m+.9*b,1.05*b)}else if(h==="werk"){let w=m+2*b;Kn(m),bn(m),Ft=0,Yt=0,Tt=!0,ih=g?1:0,un=w,Vt=Math.max(Vt,.7),Ge=w+8*b,at(0,m),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ne(T[0],T[1],m+.012,b*2.6,.03,T[2])),ie(38,.42,m+.012),ie(26,.24,m+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>$t(nn(T[0])/en,T[1],.015,5)),Dr(m,.055),Vn(.025,m+1.5*b),Vn(.035,m+1.75*b),Zr(.03,m+.8*b,1.15*b)}}let si=ft?l==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;si&&!si.episch&&(si.episch=si.sanft);let wp=Z.werk1[0]+.68*(Z.werk1[1]-Z.werk1[0]),Ep=Z.werk2[0]+.68*(Z.werk2[1]-Z.werk2[0]),Bn=0,Ni=h=>h>46?h-12:h,s2=h=>h.map(g=>[g[0]-12,g[1],g[2]]);function Tp(){let h=oi;if(h<Z.werk1[0]-.01?Bn=0:h>Z.werk2[1]+.012?Bn=2:h>Z.werk1[1]+.012?Bn=h<Z.werk2[0]-.01?1:Math.max(1,Bn):Bn=Math.min(1,Bn),Te<2)return{m:Te,e:0};if(Te<4)return{m:2,e:0};if(Te===4)return{m:3,e:kn,halt:kn>.86};if(Bn===0){let g=y((h-Ve)/(wp-Ve),0,1);return{m:4,e:.4+.6*g,halt:g>.9}}if(Bn===1){let g=y((h-Z.werk1[2])/(Ep-Z.werk1[2]),0,1);return g>.08?{m:4,e:.4+.56*g,halt:g>.82}:{m:5,e:0}}return{m:5,e:0}}function Tr(h,g,m,b){if(it.length>60){let se=p?p.currentTime:0;it=it.filter(H=>H.bis>se)}if(!ke||ge||!(g>0))return;g*=2.2;let w=An(m),T=nn(h),C=Math.max(.3,b||1.2),O=p.createGain(),G=p.createBiquadFilter();O.gain.setValueAtTime(1e-4,w),O.gain.linearRampToValueAtTime(g,w+.014),O.gain.setTargetAtTime(g*.28,w+.014,.32),O.gain.setTargetAtTime(1e-4,w+C,.22),G.type="lowpass",G.Q.value=.3,G.frequency.value=Math.min(1900,T*3.6),G.connect(O),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(se){let H=p.createOscillator(),Le=p.createGain();H.type=se[1],H.frequency.value=se[0],Le.gain.value=se[2],H.connect(Le),Le.connect(G),H.start(w),H.stop(w+C+1.4)});let $=p.createGain();O.connect($),it.push({g:$,von:w,bis:w+C+1.4});let re=p.createGain();re.gain.value=.55,$.connect(re),re.connect(P),$.connect(Y)}function zr(h,g,m,b,w,T,C){let O=U*2;h.forEach(function(G){let $=g+G[1]*O,re=G[2]*O*.95;b===1?Tr(G[0],m,$,re+.4):ne(G[0],m,$,re,.07,C),w&&ne(G[0]-12,m*w,$,re,.06,4.2),T&&$t(nn(G[0]+12)/en,m*T,Math.max(0,$-p.currentTime),2.2,it)})}function a2(h){let g=Ft%8,m=(Ft>>3)%8,b=m%4;g===0&&m===0&&Yt++;let w=Tp(),T=Vt,C=1-.7*cn,O=l==="v",G=Te===5?si.hub:1;en!==G&&g===0&&(en=G,pe=-1);let $=w.m<2?0:w.halt?si.dom:(w.m===4||w.m===3&&w.e>.6?si.epischF:si.sanftF)[b],re=Wt[$],se=Ni(re);if(g===0&&$!==pe&&at($,h),g===0){let H=w.m<2?1:w.m===2?.85:w.m===3?.9+.25*w.e:w.m===4?.6+.55*w.e:.42;Math.abs(H-gn)>.04&&(gn=H,fr(w.m===5?.5:1.1))}if(w.m===0)g===0&&ie(se,.04,h);else if(w.m===1)g===0&&(ie(se,.06+.08*T,h),ne(re+12,.02+.014*_n,h,U*7,.3),ne(re+19,.01+.01*_n,h,U*7,.4));else if(w.m===2||w.m===5){let H=w.m===2&&Te===3,Le=w.m===5?.5*C:Te===2?1.1:.74+.035*je,dt=(.5+.5*T)*Le;g===0&&(ne(re+12,.022*dt,h,U*7.6,.3,3.6),H&&ie(se,(.05+.07*T)*Le,h),O?zr(si.sanft[m],h,(.044+.03*T)*Le,0,0,H&&je>=4?.4:0,3.2):zr(si.sanft[m],h,(.052+.03*T)*Le,1,0,0)),O?(T>.1||H)&&gt(re+[0,7,12,7,12,7,12,7][g],(.012+.028*T)*Le,h):(g%2===0&&si.tasten[$].forEach(Jt=>Tr(Jt,(.014+.012*T)*Le*(g===0?1.2:.85),h,U*1.8)),H&&je>=4&&T>.1&&gt(re+(g%2?12:0),(.008+.02*T)*Le,h))}else if(w.m===3){let H=w.e,Le=(.5+.5*T)*(1.15+.5*H),dt=1-f(.15,.55,H);g===0||g===4||H>.6&&(g===3||g===6)?ie(se,((g===0?.1:.06)+.16*H)*Le,h):w.halt&&ie(se,(.05+.5*(H-.72))*Le,h),H>.93&&ie(se,(.04+.45*(H-.72))*Le,h+U/2),gt(re+(g%2?12:0),(.028+.06*H)*Le,h),H>.5&&(Vn((.008+.03*H)*Le,h),H>.8&&Vn((.006+.02*H)*Le,h+U/2)),!O&&g%2===0&&!w.halt&&si.tasten[$].forEach(Jt=>Tr(Jt,.02*Le*(g===0?1.2:.85),h,U*1.8)),g===0&&(ne(re+12,(.03+.03*H)*Le,h,U*7.6,.25,4),w.halt?si.halt.forEach((Jt,Sn)=>ne(Jt,(.045+.04*H)*Le*(Sn===2?1:.8),h,U*7.6,.1)):O?(dt>.05&&zr(si.sanft[m],h,(.04+.025*T)*dt,0,0,0,3.2),H>.6?zr(si.episch[b],h,(.03+.05*H)*Le,0,.5,0):H>.3?zr(s2(si.episch[b%2]),h,(.036+.04*H)*Le,0,0,0,4):b%2===0&&zr([[50,0,1],[55,1,3]],h,(.034+.03*H)*Le,0,0,0,4)):(zr(si.sanft[m],h,.056*Le,1,0,0),H>.45?zr(si.sanft[m],h,(.02+.05*H)*Le,0,H>.7?.5:0,0):H>.12&&zr([[si.sanft[m][0][0]-12,0,2]],h,(.03+.03*H)*Le,0,0,0,4)))}else{let H=w.e,Le=Yt===1&&Tt,dt=(.3+.7*T)*(.6+H),Jt=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][g];w.halt?(ie(se,(g===0?.2:.06+.3*(H-.5))*dt,h),H>.93&&ie(se,(.05+.3*(H-.5))*dt,h+U/2)):Jt&&ie(se,.34*Jt*dt,h),g===0&&(Le||H>.7)&&se-12>=28&&ie(se-12,.16*dt,h),gt(re+(g%2?12:0),(.03+.05*H)*dt,h),H>.55&&gt(re+12+[0,7,12,7][g%4],(.018+.03*H)*dt,h),H>.8&&gt(re+(g%2?0:12),(.02+.03*H)*dt,h+U/2),H>.6&&(g%2&&Vn((.01+.03*H)*dt,h),H>.85&&Vn((.008+.02*H)*dt,h+U/2)),!O&&g%2===0&&si.tasten[$].forEach(Sn=>Tr(Sn,.02*dt,h,U*1.8)),g===0&&(ne(re+12,(.026+.02*H)*dt,h,U*7.6,.2,4.5),w.halt?si.halt.forEach((Sn,Bi)=>{ne(Sn,(.045+.035*H)*dt,h,U*7.6,.1),Bi===2&&ne(Sn+12,(.03+.03*H)*dt,h,U*7.6,.1)}):zr(si.episch[m],h,(.05+.05*H)*dt,0,Le||H>.5?.55:0,Le||H>.66?.5:0))}Ft++}function o2(h,g,m){let b=U*2,w=si.klang,T=Ni(Wt[0]);h==="ring"?(Kn(m),bn(m),Ft=0,Yt=0,un=m+.03,at(0,m),si.tasten&&w.slice(0,6).forEach((C,O)=>Tr(C,.034,m+.03+O*.09,3)),w.slice(0,6).forEach((C,O)=>ne(C,(.06-.004*O)*(si.tasten?.6:1),m+.02+O*.06,b*4.5,.35,3.8)),ie(T,.28,m+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,g+1)),Sp(m)):h==="zuenden2"?(en=1,Kn(m),bn(m),je=0,Te=3,Ft=0,Yt=0,un=m+.03,at(0,m),ie(T,.24,m+.02),ne(w[0],.042,m+.02,b*4,.12,4),ne(w[1],.03,m+.02,b*4,.12,4)):h==="bruch"?(Kn(m),bn(m),en=si.hub,Te=5,Bn=0,Ft=0,Yt=0,Tt=!0,un=m+.02,Vt=Math.max(Vt,.8),Ge=m+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),[[w[0],.034,5.5],[w[1],.024,5],[w[2],.032,5],[w[3],.026,4.5],[w[4],.024,4]].forEach(C=>ne(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&ie(T-12,.2,m+.015),Dr(m,.04)):h==="werk"&&(Kn(m),bn(m),Bn=g+1,Ft=0,Yt=0,Tt=!1,un=m+4*b,Ge=0,gn=.42,fr(.45),at(0,m),w.forEach((C,O)=>ne(C,[.042,.03,.042,.034,.034,.04,.034,.03,.034][O],m+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][O])),ie(T,.46,m+.012),T-12>=28&&ie(T-12,.26,m+.012),si.glocken.forEach((C,O)=>$t(nn(C)/en,[.09,.075,.065,.05][O],.015,5)),Dr(m,.065))}let Qn=!et&&!Nt?null:l!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:oa.concat(fl)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Ap=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],Ba=-99;function Rp(h,g,m,b,w){let T=Qn.tasten[h],C=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][g],O=m*(g===0?1.25:g===4?1.1:.8);Tr(C,O,b,U*2.4),w>0&&Tr(C+12,O*w*.7,b,U*2)}function Pg(h,g,m,b,w){let T=Ap[g%4][m];if(T<0||!(b>0))return;let C=Qn.tasten[h],O=[C[0]+24,C[1]+24,C[2]+24,C[0]+36,C[1]+36][T];$t(nn(O)/en,b,Math.max(0,w-p.currentTime),2.6,it),Tr(O-12,b*(m%4===0?.55:.4),w,U*3)}function l2(h,g){let m=Math.max(g,un);for(;m-U>g+.01;)m-=U;if(m<Ze+U*.9&&(m=Ze+U),m>g+U*6)return;Ze=m;let b=Qn.lsg[Math.max(0,Math.min(7,h))],w=Math.max(0,m-p.currentTime);Tr(b,.09,m,1.7),Tr(b-12,.04,m,1.5),$t(nn(b+12)/en,.075,w,3.2),$t(nn(b+19)/en,.028,w+U,2.4),h>=7&&$t(nn(b+24)/en,.03,w+2*U,3.2),ie(Ni(Wt[pe]||Wt[0]),.06,m)}function c2(h){let g=Ft%8,m=(Ft>>3)%8,b=m%4;g===0&&m===0&&Yt++;let w=Tp(),T=Vt,C=1-.7*cn,O=Te===5?Qn.hub:1;en!==O&&g===0&&(en=O,pe=-1);let G=w.m===3&&w.e>.55,$=w.m<2?0:w.halt||G?Qn.dom:Qn.folge[b],re=Wt[$],se=Ni(re);if(g===0&&$!==pe&&at($,h),g===0){let H=w.m<2?.5:w.m===2?.3:w.m===3?.3+.25*w.e:w.m===4?.32+.28*w.e:.1;Math.abs(H-gn)>.03&&(gn=H,fr(w.m===5?.5:1.1))}if(w.m===0)g===0&&ie(se,.04,h);else if(w.m===1)g===0&&(ie(se,.05+.07*T,h),ne(re+12,.018+.012*_n,h,U*7,.3,3.4)),g%2===0&&_n>.3&&Tr(Qn.tasten[0][(g>>1)%3],.01+.014*_n,h,U*2.4);else if(w.m===2){let H=Te===3,Le=H?.82+.04*je:.9,dt=(.6+.4*T)*Le;Rp($,g,(.02+.012*T)*Le,h,0),g===0&&(ne(re+12,.02*dt,h,U*7.6,.3,3.4),H&&ie(se,(.05+.06*T)*Le,h),zr(Qn.mel[m],h,(.056+.028*T)*Le,Qn.wie,Qn.wie?H&&je>=4?.35:0:H&&je>=6?.4:0,Qn.wie||H&&je>=3?.4:.22,3.2)),H&&je>=2&&gt(re+(g%2?12:0),(.006+.004*je+.016*T)*Le,h),H&&je>=5&&g===4&&ie(se,.045*Le,h)}else if(w.m===3){let H=w.e,Le=(.55+.45*T)*(1.15+.75*H)*(Qn.wie?1.35:1);if(g===0||g===4||H>.5&&(g===3||g===6)?ie(se,((g===0?.12:.07)+.16*H)*Le,h):H>.72&&ie(se,(.04+.5*(H-.72))*Le,h),H>.86&&ie(se,(.04+.45*(H-.72))*Le,h+U/2),gt(re+(g%2?12:0),(.03+.06*H)*Le,h),H>.4&&gt(re+12+[0,7,12,7][g%4],(.012+.035*H)*Le,h),H>.82&&gt(re+(g%2?0:12),(.02+.03*H)*Le,h+U/2),H>.3&&(Vn((.01+.03*H)*Le,h),H>.6&&Vn((.006+.022*H)*Le,h+U/2)),Rp($,g,(.022+.014*H)*Le,h,H>.3?H:0),!G)g===0&&(ne(re+12,(.03+.03*H)*Le,h,U*7.6,.25,3.8),zr(Qn.mel[m],h,(.06+.04*H)*Le,Qn.wie,Qn.wie?0:.3+.5*H,.4,3.4),Qn.wie&&H>.15&&zr(Qn.mel[m],h,(.02+.07*H)*Le,0,H>.35?.5:0,0,3.4));else{let dt=Math.min(3,Math.floor((H-.55)/.45*4));if(dt!==Ce||g===0&&h-ze>U*3.5){let Jt=dt!==Ce,Sn=U*(Jt&&g?5:7.5),Bi=Qn.steig[dt];Ce=dt,ze=h,ne(Bi,(.065+.045*H)*Le,h,Sn,.1),ne(Bi-12,(.04+.03*H)*Le,h,Sn,.1,4.2),Jt&&$t(nn(Bi+12)/en,.04,Math.max(0,h-p.currentTime),2.4,it),dt>=2&&ne(Qn.halt[0]-12,.04*Le,h,Sn,.12,4),dt===3&&Qn.halt.forEach(D2=>ne(D2,.044*Le,h,Sn,.12))}}}else if(w.m===4){let H=w.e,Le=Yt===1&&Tt,dt=(.3+.7*T)*(.75+1.25*H),Jt=[1,0,0,H>.45?.45:0,.6,0,H>.45?.5:0,H>.7?.3:0][g];w.halt?(ie(se,(g===0?.2:.06+.3*(H-.5))*dt,h),H>.93&&ie(se,(.05+.3*(H-.5))*dt,h+U/2)):Jt&&ie(se,.34*Jt*dt,h),g===0&&(Le||H>.7)&&se-12>=28&&ie(se-12,.16*dt,h),gt(re+(g%2?12:0),(.03+.05*H)*dt,h),H>.55&&gt(re+12+[0,7,12,7][g%4],(.018+.03*H)*dt,h),H>.8&&gt(re+(g%2?0:12),(.02+.03*H)*dt,h+U/2),H>.6&&(g%2&&Vn((.01+.03*H)*dt,h),H>.85&&Vn((.008+.02*H)*dt,h+U/2)),w.halt||Rp($,g,.026*dt,h,.7),g===0&&(ne(re+12,(.02+.014*H)*dt,h,U*7.6,.2,3.6),w.halt?Qn.halt.forEach((Sn,Bi)=>{ne(Sn,(.045+.035*H)*dt,h,U*7.6,.1),Bi===2&&ne(Sn+12,(.03+.03*H)*dt,h,U*7.6,.1)}):zr(Qn.mel[m],h,(.052+.05*H)*dt,0,Le||H>.5?.55:.25,Le||H>.66?.5:.28))}else{let H=f(0,8*U,h-Ba),Le=(.62+.38*T)*C*(.4+.6*H);Pg($,m,g,.085*Le,h),g===0&&(ne(re+12,.019*Le,h,U*7.6,.4,3.2),Tr(Qn.tasten[$][0],.032*Le,h,U*6),Tr(Qn.tasten[$][2],.022*Le,h,U*6))}G||(Ce=-1),Ft++}function u2(h,g,m){let b=U*2,w=Qn.klang,T=Ni(Wt[0]);h==="ring"?(Kn(m),bn(m),Ft=0,Yt=0,un=m+2*b,at(0,m),w.slice(1,8).forEach((C,O)=>Tr(C,(Qn.wie?.05:.04)+.003*O,m+.03+O*.085,3.2)),$t(nn(w[8])/en,.055,.03+7*.085,3.4),w.slice(0,5).forEach((C,O)=>ne(C,.034-.003*O,m+.02+O*.06,b*4,.35,3.6)),ie(T,.26,m+.02)):h==="muendung"?(je=Math.max(je,Math.min(8,g+1)),l2(g,m)):h==="zuenden2"?(en=1,Kn(m),bn(m),je=0,Te=3,Ft=0,Yt=0,un=m+.03,at(0,m),ie(T,.22,m+.02),ne(w[0],.036,m+.02,b*4,.12,3.8),ne(w[1],.026,m+.02,b*4,.12,3.8)):h==="bruch"?(Kn(m),bn(m),en=Qn.hub,Te=5,Bn=0,Ft=0,Yt=0,Tt=!0,un=m+.02,Vt=Math.max(Vt,.8),Ge=m+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),[[w[0],.034,5],[w[1],.024,4.6],[w[2],.032,4.6],[w[3],.026,4.2],[w[4],.024,4]].forEach(C=>ne(C[0],C[1],m+.015,b*3.2,.045,C[2])),T-12>=28&&ie(T-12,.2,m+.015),Dr(m,.04)):h==="werk"&&(Kn(m),bn(m),Bn=g+1,Ft=0,Yt=0,Tt=!1,un=m+2*b,Ge=0,Ba=m,gn=.1,fr(.45),at(0,m),w.forEach((C,O)=>ne(C,[.04,.028,.04,.034,.034,.04,.034,.03,.034][O],m+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][O])),ie(T,.46,m+.012),T-12>=28&&ie(T-12,.26,m+.012),Qn.glocken.forEach((C,O)=>$t(nn(C)/en,[.09,.075,.065,.05][O],.015,5)),Dr(m,.065))}let Lg=Math.pow(2,2/12);function h2(h,g){let m=Math.max(g,un);for(;m-U>g+.01;)m-=U;if(m<Ze+U*.9&&(m=Ze+U),m>g+U*6)return;Ze=m;let b=Qn.lsg[Math.max(0,Math.min(7,h))],w=Math.max(0,m-p.currentTime);ne(b,.062,m,.9,.025,5),ne(b-12,.03,m,.8,.03,4.4),$t(nn(b+12)/en,.07,w,2.8),h>=7&&$t(nn(b+19)/en,.03,w+U,2.6),ie(Ni(Wt[pe]||Wt[0]),.09,m)}function f2(h){let g=Ft%8,m=(Ft>>3)%8,b=m%4;g===0&&m===0&&Yt++;let w=Tp(),T=Vt,C=1-.7*cn,O=Te===5&&Bn>=2?Lg:1;en!==O&&g===0&&(en=O,pe=-1);let G=Te===4&&kn>.55,$=Te===5&&w.m===4&&w.halt,re=Te===0||Te===2?0:G||$?1:b,se=Wt[re];if(g===0&&re!==pe&&at(re,h),g===0){let H=Te<4?.45:Te===4?.4+.22*kn:w.m===4?.34+(_t?.32:.22)*w.e:.12;Math.abs(H-gn)>.03&&(gn=H,fr(w.m===5?.5:1.1))}if(Te===0)g===0&&ie(41,.04,h);else if(Te===1)g===0&&(ie(se,.07+.1*T,h),ne(se+12,.023+.016*_n,h,U*7,.3),ne(se+19,.011+.01*_n,h,U*7,.4)),T>.12&&gt(se+(g%2?12:0),.02+.035*T,h);else if(Te===2){let H=f(Z.ring[0],Z.zuend,oi);g%2===0&&ie(g%4?36:41,.06+.2*H,h),gt(41+(g%2?12:0),.03+.05*H,h),g===0&&ne(60,.04+.03*H,h,U*7,.2)}else if(Te===3){let H=.86+.035*je;g===0?ie(se,(.14+.1*T)*H,h):g===4&&ie(se,(.06+.06*T)*H,h),gt(se+[0,12,7,12][g%4],(.028+.04*T)*H,h),g===0&&(ne(se+12,.02*H,h,U*7.5,.25,3.6),sr(b,h,U*2,(.056+.03*T)*H,m===0||je>=3,_t&&je>=6,oa))}else if(Te===4){let H=kn,Le=_t?1.08+.32*H:1;g===0||g===4||H>.5&&(g===3||g===6)?ie(se,((g===0?.2:.12)+.14*H)*Le,h):H>.72&&ie(36,(.05+.5*(H-.72))*Le,h),H>.84&&ie(36,(.04+.45*(H-.72))*Le,h+U/2),gt(se+(g%2?12:0),(.045+.05*H)*Le,h),H>.3&&(Vn(.012+.035*H,h),Vn(.008+.025*H,h+U/2)),_t&&H>.4&&gt(se+12+[0,7,12,7][g%4],(.018+.04*H)*Le,h+U/2);let dt=Math.min(3,Math.floor(H*4));if(dt!==Ce||g===0&&h-ze>U*3.5){let Jt=dt!==Ce,Sn=U*(Jt&&g?5:7.5),Bi=[67,72,74,76][dt];Ce=dt,ze=h,ne(Bi,(.06+.04*H)*Le,h,Sn,.1),_t&&(ne(Bi-12,(.04+.03*H)*Le,h,Sn,.1,4.4),dt>=1&&ne(48,.04*Le,h,Sn,.12,4.6),Jt&&ie(36,.3*Le,h)),dt===3&&(ne(72,.042*Le,h,Sn,.12),ne(67,.042*Le,h,Sn,.12),ne(60,.036*Le,h,Sn,.12),_t&&ne(79,.03*Le,h,Sn,.12))}}else if(w.m===4){let H=w.e,Le=Yt===1&&Tt&&m<4,dt=m<4,Jt=(.3+.7*T)*C*(_t?.82+.78*H:.72+.62*H),Sn=[.42,0,0,H>.5?.22:.14,.28,0,.2,H>.7?.24:.1][g];$?(ie(36,(g===0?.22:.06+.34*(H-.5))*Jt,h),(H>.93||_t)&&ie(36,(.04+.3*(H-.5))*Jt,h+U/2)):Sn&&ie(se,Sn*1.1*Jt,h),g===0&&!$&&(Le||H>.7||_t)&&ie(se-12,.17*Jt,h),gt(se+[0,12,7,12][g%4],(.03+.05*H)*Jt,h),H>(_t?.5:.62)&&gt(se+12+[0,7,12,7][g%4],(.016+.03*H)*Jt,h+U/2),H>.6&&(g%2&&Vn((.01+.03*H)*Jt,h),H>.85&&Vn((.008+.02*H)*Jt,h+U/2)),g===0&&(ne(se+12,(.026+.02*H)*Jt,h,U*7.5,.2,4.5),_t&&ne(se+19,(.014+.014*H)*Jt,h,U*7.5,.25,4.2),$?([60,64,67].forEach(Bi=>ne(Bi,(.045+.035*H)*Jt,h,U*7.5,.1)),ne(76,(.03+.03*H)*Jt,h,U*7.5,.1),_t&&ne(79,(.024+.02*H)*Jt,h,U*7.5,.1)):sr(b,h,U*2,(.05+.042*H)*Jt,dt||Le,!dt||Le||_t&&H>.5,dt?oa:fl))}else{let H=f(0,8*U,h-Ba),Le=(.62+.38*T)*C*(.4+.6*H);Pg(re,m,g,(_t?.078:.068)*Le,h),g===0&&(ne(se+12,.021*Le,h,U*7.6,.4,3.2),ne(se+24,.011*Le,h,U*7.6,.5,3.2))}Te!==4&&(Ce=-1),Ft++}function d2(h,g,m){let b=U*2;if(h==="ring")Qn.klang.slice(0,6).forEach((w,T)=>Tr(w,.034,m+.03+T*.09,3)),Qn.klang.slice(0,6).forEach((w,T)=>ne(w,(.05-.004*T)*.7,m+.02+T*.06,b*4,.35,3.8)),ie(41,.26,m+.02);else if(h==="muendung")je=Math.max(je,Math.min(8,g+1)),h2(g,m);else if(h==="zuenden2")en=1,Kn(m),bn(m),je=0,Te=3,Ft=0,Yt=0,un=m+.03,Vt=Math.max(Vt,.7),Ge=m+4*b,ie(29,.28,m+.02);else if(h==="bruch"){let w=m+(_t?4:2)*b;if(en=1,Kn(m),bn(m),Te=5,Bn=0,Ft=0,Yt=0,Tt=!0,un=w,Vt=Math.max(Vt,_t?.85:.8),Ge=w+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),!_t)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ne(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(41,.3,m+.015),ie(41,.15,m+b),gt(41,.07,m+b),ie(48,.2,m+1.5*b),gt(48,.08,m+1.5*b),ie(48,.25,m+1.75*b),gt(53,.09,m+1.75*b),Zr(.035,m+.9*b,1.05*b);else{gn=.66,fr(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(C=>ne(C[0],C[1],m+.015,b*1.8,.045,C[2])),ie(41,.34,m+.015),ie(29,.22,m+.015),Dr(m,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(C){let O=m+C[1]*b;ne(C[0],C[3],O,C[2]*b*.95,.04,4.6),ne(C[0]-12,C[3]*.6,O,C[2]*b*.95,.05,4.6),ie(C[0]===60?36:41,.2+.06*C[1],O),gt(C[0]-24,.07,O)}),ne(53,.04,m+2*b,b*.95,.05,5),ne(41,.04,m+2*b,b*.95,.05,5.5);let T=m+3*b;at(1,T),ne(72,.09,T,b*.98,.04,4.4),ne(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(C=>ne(C,.04,T,b*.98,.05,5));for(let C=0;C<4;C++)ie(36,.14+.07*C,T+C*U/2),gt(36+(C%2?12:0),.06+.012*C,T+C*U/2);Zr(.04,T+.05,b*.9)}}else h==="werk"&&(Kn(m),bn(m),Bn=g+1,en=g?Lg:1,Ft=0,Yt=0,Tt=!1,un=m+2*b,Ge=0,Ba=m,gn=.12,fr(.45),at(0,m),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(w=>ne(w[0],w[1]*(_t?1.12:1),m+.012,b*2.6,.04,w[2])),ie(41,.42,m+.012),ie(29,.22,m+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(w=>$t(nn(w[0])/en,w[1],.015,4.5)),Dr(m,.06))}let Ji=Se?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:oa.concat(fl)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][ln-1]:null;function hr(h,g,m){let b=Ji.pc[h],w=[];for(let T=g;T<=m;T++)b.indexOf((T%12+12)%12)>=0&&w.push(T);return w}function Ig(h,g,m,b){let w=Ji.pc[h];return hr(h,g,m).filter(T=>T>=50||(T%12+12)%12===w[0]||(T%12+12)%12===w[2]).slice(0,b)}function Ur(h,g,m,b,w){if(it.length>80){let Jt=p?p.currentTime:0;it=it.filter(Sn=>Sn.bis>Jt)}if(!ke||ge||!(g>0))return;g*=1.5;let T=An(m),C=nn(h),O=w||.25,G=Math.max(.4,b||2),$=p.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(g,T+O),$.gain.setTargetAtTime(1e-4,T+G,.4);let re=p.createBiquadFilter();re.type="lowpass",re.frequency.value=Math.min(2800,C*5),re.Q.value=.3;let se=p.createBiquadFilter();se.type="peaking",se.frequency.value=780,se.Q.value=1.4,se.gain.value=7;let H=p.createBiquadFilter();H.type="peaking",H.frequency.value=1180,H.Q.value=1.8,H.gain.value=5,re.connect(se),se.connect(H),H.connect($),(u?[-7,7]:[-10,0,10]).forEach(function(Jt){let Sn=p.createOscillator(),Bi=p.createGain();Sn.type="sawtooth",Sn.frequency.value=C,Sn.detune.value=Jt,Bi.gain.value=u?.5:.36,Sn.connect(Bi),Bi.connect(re),Sn.start(T),Sn.stop(T+G+1.8)});let Le=p.createGain();$.connect(Le),it.push({g:Le,von:T,bis:T+G+1.8});let dt=p.createGain();dt.gain.value=.45,Le.connect(dt),dt.connect(P),Le.connect(Y)}function Qi(h,g){if(!ke||ge||!(h>0))return;h*=1.5;let m=An(g),b=p.createOscillator(),w=p.createGain();b.type="sine",b.frequency.value=nn(Ji?Ji.tr:29),w.gain.setValueAtTime(1e-4,m),w.gain.exponentialRampToValueAtTime(h,m+.006),w.gain.exponentialRampToValueAtTime(1e-4,m+.95);let T=p.createGain();T.gain.value=.3,b.connect(w),w.connect(P),w.connect(T),T.connect(Y),b.start(m),b.stop(m+1);let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=Sr,O.type="lowpass",O.frequency.value=520,O.Q.value=.6,G.gain.setValueAtTime(h*.9,m),G.gain.exponentialRampToValueAtTime(1e-4,m+.28),C.connect(O),O.connect(G),G.connect(P),G.connect(T),C.start(m),$i(w,m,m+1),$i(G,m,m+.3)}function Ar(h,g,m,b){if(!ke||ge||!(h>0))return;let w=An(g),T=m||2.6,C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createBiquadFilter(),$=p.createGain();C.buffer=wr,C.loop=!0,O.type="highpass",O.frequency.value=3e3,G.type="lowpass",G.frequency.value=8e3,$.gain.setValueAtTime(1e-4,w),b?($.gain.exponentialRampToValueAtTime(h,w+b),$.gain.exponentialRampToValueAtTime(1e-4,w+b+.08)):($.gain.exponentialRampToValueAtTime(h,w+.012),$.gain.exponentialRampToValueAtTime(1e-4,w+T)),C.connect(O),O.connect(G),G.connect($),$.connect(P),$.connect(Y),C.start(w),C.stop(w+(b?b+.2:T+.1)),$i($,w,w+(b||T))}function la(h,g,m,b){if(!ke||ge||!(g>0))return;g*=2;let w=An(m),T=nn(h),C=p.createGain(),O=p.createBiquadFilter();C.gain.setValueAtTime(1e-4,w),C.gain.exponentialRampToValueAtTime(g,w+.006),C.gain.exponentialRampToValueAtTime(g*.25,w+.11),C.gain.exponentialRampToValueAtTime(1e-4,w+U*.9),O.type="lowpass",O.Q.value=2,O.frequency.value=Math.min(3e3,500+2400*(b||.3)),O.connect(C),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(re){let se=p.createOscillator(),H=p.createGain();se.type=re[0],se.frequency.value=T,se.detune.value=re[1],H.gain.value=re[2],se.connect(H),H.connect(O),se.start(w),se.stop(w+U+.1)});let G=p.createGain();G.gain.value=.5,C.connect(G),G.connect(P);let $=p.createGain();$.gain.value=.5,C.connect($),$.connect(Y),$i(C,w,w+U)}function Fg(h,g,m){let b=p.createBufferSource(),w=p.createBiquadFilter(),T=p.createGain();b.buffer=wr,b.loop=!0,w.type="bandpass",w.frequency.value=1500,w.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(m,g),T.gain.exponentialRampToValueAtTime(1e-4,g+.06),b.connect(w),w.connect(T),T.connect(P),T.connect(Y),b.start(h),b.stop(g+.15)}function p2(h,g){let m=un;for(;m-U>g+.14;)m-=U;for(;m<g+.14;)m+=U;if(m<Ze+2*U&&(m=Ze+2*U),m>g+6*U)return;Ze=m;let b=Math.max(0,Ft+Math.round((m-un)/U)),w=Te===3?(b>>3)%4:pe>=0&&pe<4?pe:0,T=hr(w,55,86),C=T[Math.min(T.length-1,h)],O=Wt[w],G=Ji.stil;Fg(g,m,.028+.004*h),ie(Ni(O),.1+.01*h,m),G!=="weite"&&Qi(.08+.012*h,m),Ur(C,.05+.004*h,m,U*6,.03),Ur(C-12,.024,m,U*6,.05),ne(C,.03+.003*h,m,U*3,.05,3),G==="trailer"&&ne(Ni(O)+12,.05,m,U*2.5,.03,3.4),G==="puls"&&(la(C,.05,m,.6),la(C-12,.035,m+U,.4)),Dr(m,.012+.002*h)}function Oa(h,g,m,b,w,T){let C=Ji.stil;if(C==="trailer")gt(b+12+nh[g],w*bp[g],h),T&&gt(b+12+nh[g],w*.5,h+U/2);else if(C==="puls"){let O=hr(m,57,76),G=.25+Math.min(.45,w*8);la(O[[0,1,2,1,3,2,1,2][g]%O.length],w*(g%4===0?1.25:1),h,G),T&&la(O[[2,3,1,3,4,3,2,0][g]%O.length],w*.7,h+U/2,G)}else C==="weite"?(gt(b+[12,19,24,19][g%4],w*.9,h),T&&g%2===0&&gt(b+24,w*.4,h+U/2)):(gt(b+[0,12,7,12][g%4],w,h),T&&gt(b+12+[0,7,12,7][g%4],w*.55,h+U/2))}function Dg(h,g,m,b,w){let T=U*2;Ji.mel[h%8].forEach(function(C){let O=g+C[1]*T,G=C[2]*T*.95,$=C[0]+Ji.okt;ne($,m,O,G,.06,Ji.hf),b&&ne($-12,m*b,O,G,.06,4.2),w&&ne($+12,m*w,O,G,.08,3),Ji.stil==="puls"&&w&&la(C[0],m*.5,O,.5)})}function m2(h,g,m,b,w,T){let C=.8+.03*je,O=Ni(w);if(g===0?ie(O,(.12+.08*T)*C,h):g===4&&je>=2&&ie(O,(.05+.05*T)*C,h),je>=4&&g===0&&Qi(.08*C,h),je>=6&&g===4&&Qi(.05*C,h),Oa(h,g,b,w,(.012+.0035*je+.014*T)*C,je>=5),je>=6&&g%2&&Vn(.008+.002*je,h),g===0){let G=hr(b,55,86),$=Math.min(je,u?3:6);for(let re=Math.max(0,je-$);re<je;re++)Ur(G[Math.min(G.length-1,re)],.012+.0015*je,h,U*7.6,.2);ne(w+12,.018*C,h,U*7.5,.25,3.4),Dg(m,h,(.042+.022*T)*C,je>=7?.4:0,0)}}function g2(h,g,m){let b=Ji.dom,w=Wt[b],T=Ni(w),C=1+.7*m,O=Ji.stil;if((g%2===0||m>.35)&&ie(T,((g===0?.16:g%2?.05:.09)+.14*m)*C,h),m>.62&&ie(T,(.03+.3*(m-.62))*C,h+U/2),m>.86&&(ie(T,(.03+.3*(m-.62))*C,h+U/4),ie(T,(.03+.3*(m-.62))*C,h+3*U/4)),(g===0||m>.3&&g===4||m>.7&&g%2===0)&&Qi((.1+.14*m)*C,h),gt(w+(g%2?12:0),(.03+.05*m)*C,h),m>.3&&gt(w+12+[0,7,12,7][g%4],(.014+.035*m)*C,h+U/2),O==="puls"){let $=hr(b,57,76);la($[g%$.length],(.02+.04*m)*C,h,.3+.6*m),m>.4&&la($[(g+2)%$.length],(.015+.03*m)*C,h+U/2,.3+.6*m)}m>.25&&(Vn((.008+.03*m)*C,h),m>.55&&Vn((.006+.022*m)*C,h+U/2));let G=Math.min(3,Math.floor(m*4));if(G!==Ce||g===0&&h-ze>U*3.5){let $=G!==Ce,re=U*($&&g?5:7.5),se=Ji.steig[G];Ce=G,ze=h,ne(se,(.055+.04*m)*C,h,re,.08,3.6),ne(se-12,(.035+.03*m)*C,h,re,.08,4),$&&(ie(T,.22*C,h),Qi(.16*C,h))}g===0&&(hr(b,55,84).slice(0,u?3:6).forEach(($,re)=>Ur($,(.014+.03*m)*(1-.06*re),h,U*7.8,.15)),ne(w,(.03+.03*m)*C,h,U*7.6,.1,4.2),m>.5&&Ar(.008+.045*(m-.5),h,0,U*7.9))}function v2(h,g,m,b,w,T){let C=Wt[b],O=Ni(C),G=Ji.stil,$=(.6+.4*Vt)*(1.05+.6*w)*(T?1.2:1),re=G==="puls"?[1,0,.75,0,1,0,.75,0]:G==="trailer"?[1,0,0,.6,0,0,.8,0]:G==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];re[g]&&Qi(.16*re[g]*$,h),G==="trailer"&&w>.7&&g===7&&(Qi(.07*$,h),Qi(.1*$,h+U/2));let se=[.32,0,0,.12,.22,0,.16,.1][g];G==="puls"?g%4===2&&ie(O,.12*$,h):se&&ie(O,se*$,h),g===0&&O-12>=28&&ie(O-12,(T?.2:.12)*$,h),Oa(h,g,b,C,(.03+.03*w)*$,!0),(G==="puls"||w>.6)&&g%2&&Vn((.01+.02*w)*$,h),g===0&&(hr(b,55,84).slice(0,u?3:6).forEach((H,Le)=>Ur(H,(.018+.022*w)*$*(1-.06*Le),h,U*7.8,.12)),ne(C,(.035+.02*w)*$,h,U*7.6,.1,4.4),ne(C+7,(.02+.012*w)*$,h,U*7.6,.12,4),G==="trailer"&&m%2===0&&ne(O,.05*$,h,U*3,.03,3.2),Dg(m,h,(.055+.035*w)*$,.55,w>.55||T?.3:0),m%4===0&&Ar((T&&m===0?.045:.02)*$,h,2.4)),g===6&&m%4===3&&Ar(.012+.02*w,h,0,U*1.9)}function x2(h,g,m,b,w){let T=f(0,8*U,h-Ba),C=(.62+.38*Vt)*(1-.7*cn)*(.4+.6*T),O=Ap[m%4][g];if(O>=0){let G=hr(b,74,92);$t(nn(G[O%G.length])/en,.055*C,Math.max(0,h-p.currentTime),2.6,it)}g===0&&(ne(w+12,.018*C,h,U*7.6,.4,3.2),hr(b,60,72).slice(0,3).forEach(G=>Ur(G,.011*C,h,U*7.6,.5))),Ji.stil==="puls"&&g%2===0&&la(hr(b,57,70)[(g>>1)%3],.012*C,h,.2)}function y2(){let h=oi;if(h<Z.werk1[0]-.01?Bn=0:h>Z.werk2[1]+.012?Bn=2:h>Z.werk1[1]+.012?Bn=h<Z.werk2[0]-.01?1:Math.max(1,Bn):Bn=Math.min(1,Bn),Te<4)return{m:Te,e:0,bau:-1};if(Te===4)return{m:3,e:kn,bau:kn};if(Bn===0){let g=y((h-Ve)/(wp-Ve),0,1);return{m:4,e:.6+.4*Math.min(1,g/.7),bau:g>.7?(g-.7)/.3:-1}}if(Bn===1&&h>Z.werk1[2]){let g=y((h-Z.werk1[2])/(Ep-Z.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,g/.45),bau:g>.45?(g-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Cp=-1;function _2(h){let g=y2();Ft%8===0&&g.m===6&&Cp===5&&(Ft=0,Yt=0,Qi(.2,h),ie(Ni(Wt[0]),.2,h),Ar(.03,h,2.4)),Cp=g.m;let m=Ft%8,b=(Ft>>3)%8,w=b%4,T=Vt;m===0&&b===0&&Yt++,en!==1&&m===0&&(en=1,pe=-1);let C=Te===0||Te===2?0:g.bau>=0?Ji.dom:w,O=Wt[C];if(m===0){let G=Te<3?.4:Te===3?.3:g.m===3?.3+.25*g.e:g.m===4||g.m===6?.3+.2*g.e:.1;Math.abs(G-gn)>.03&&(gn=G,fr(g.m===5?.5:1.1))}if(m===0&&C!==pe&&at(C,h),Te===0)m===0&&ie(Ni(Wt[0]),.04,h);else if(Te===1)m===0&&(ie(Ni(O),.06+.08*T,h),ne(O+12,.02+.014*_n,h,U*7,.3,3.2),Ur(O+24,.008+.01*_n,h,U*7.6,.5)),T>.12&&m%2===0&&gt(O+12,.015+.025*T,h);else if(Te===2){let G=f(Z.ring[0],Z.zuend,oi),$=Wt[Ji.dom];m%2===0&&ie(Ni(m%4?$:O),.06+.18*G,h),gt(O+(m%2?12:0),.025+.045*G,h),m===0&&(ne(O+19,.035+.03*G,h,U*7,.2,3.2),Ur(O+24,.012+.015*G,h,U*7.6,.4))}else Te===3?m2(h,m,b,C,O,T):g.bau>=0?g2(h,m,g.bau):g.m===4||g.m===6?v2(h,m,b,C,g.e,Yt===1&&Tt&&b<4):x2(h,m,b,C,O);g.bau<0&&(Ce=-1),Ft++}function M2(h,g,m){let b=U*2,w=Ji.stil,T=Wt[0],C=Ni(T),O=C-12>=28?C-12:C;if(h==="ring")hr(0,T+12,T+36).slice(0,6).forEach((G,$)=>{ne(G,.032-.003*$,m+.02+$*.07,b*3.5,.3,3.4),Ur(G+12,.022,m+.05+$*.09,b*3.5,.4)}),ie(C,.24,m+.02),Dr(m+.02,.02);else if(h==="muendung")je=Math.max(je,Math.min(8,g+1)),p2(Math.min(7,g),m);else if(h==="zuenden2")en=1,Kn(m),bn(m),je=0,Te=3,Ft=0,Yt=0,un=m+.03,Vt=Math.max(Vt,.7),Ge=m+4*b,ie(O,.28,m+.02),Qi(.16,m+.02);else if(h==="bruch"){let G=w==="puls"?1:w==="trailer"?2:4,$=m+G*b,re=m+.015;if(en=1,Kn(m),bn(m),Te=5,Bn=0,Ft=0,Yt=0,Tt=!0,un=$,Vt=Math.max(Vt,.85),Ge=$+8*b,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),gn=.6,fr(.25),Ig(0,O,T+40,u?7:10).forEach((se,H)=>ne(se,H<2?.042:.03,re,b*Math.max(1.6,G*.95),.04,se<50?5:4)),hr(0,T+12,T+40).slice(0,u?4:7).forEach(se=>Ur(se,.03,re,b*Math.max(1.5,G*.95),.04)),Qi(.5,re),ie(C,.36,re),O!==C&&ie(O,.24,re),Ar(.07,re,3.4),Dr(m,.05),w==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(H){let Le=m+H[1]*b;ne(H[0],H[3],Le,H[2]*b*.95,.04,4.6),ne(H[0]-12,H[3]*.6,Le,H[2]*b*.95,.05,4.6),ie(H[0]===60?36:41,.2+.06*H[1],Le),Qi(.12+.04*H[1],Le)});let se=m+3*b;at(1,se),ne(72,.09,se,b*.98,.04,4.4),ne(60,.05,se,b*.98,.05,4.6),[36,48,55,64].forEach(H=>ne(H,.04,se,b*.98,.05,5)),hr(1,55,79).forEach(H=>Ur(H,.022,se,b*.98,.06));for(let H=0;H<4;H++)ie(36,.14+.07*H,se+H*U/2),gt(36+(H%2?12:0),.06+.012*H,se+H*U/2);Ar(.05,se+.02,0,b*.95)}else if(w==="trailer"){[C,C+7,C+12].forEach(se=>ne(se,.06,re,b*1.9,.05,3));for(let se=0;se<4;se++)Qi(.1+.05*se,m+b+se*U/2),ie(C,.1+.05*se,m+b+se*U/2);Ar(.05,m+b,0,b*.97)}else if(w==="puls")hr(0,57,76).slice(0,2).forEach((se,H)=>la(se,.05,m+b/2+H*U/2,.7)),Qi(.14,m+b/2),Ar(.035,m+.1,0,b*.85);else{for(let se=0;se<18;se++)ie(C,.05+.016*se,m+b+se*U/3);ne(T+12,.05,m+b,b*3,.3,4),ne(T+19,.04,m+b,b*3,.3,4),Ar(.06,m+b,0,b*2.97)}}else if(h==="werk"){Kn(m),bn(m),Bn=g+1,en=1,Ft=0,Yt=0,Tt=!1,un=m+2*b,Ge=0,Ba=m,gn=.12,fr(.45),Ce=-1,Cp=5,at(0,m);let G=m+.012;Ig(0,T,T+40,u?7:10).forEach($=>ne($,.03,G,b*2.6,.04,$<50?5:3.8)),hr(0,T+12,T+36).slice(0,u?3:5).forEach($=>Ur($,.022,G,b*2.2,.04)),Qi(.42,G),ie(C,.36,G),O!==C&&ie(O,.2,G),Ar(.05,G,3),hr(0,76,92).slice(0,4).forEach(($,re)=>$t(nn($)/en,[.08,.066,.056,.045][re],.015,4.5)),Dr(m,.06)}}let kr=1,Ec=0,Ms=null,Pp=0,rh=null,sh=null,Lp=0,Ip=0,zg=0,Nr=0,Ha=0,_o=-1,Mo=0,b2=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Ug=.585,S2=2,kg=.5,ah=.65;function Fp(h,g,m){let b=b2[h],w=[];for(let T=g;T<=m;T++)b.indexOf(T%12)>=0&&w.push(T);return w}function w2(){let h=p.createBufferSource(),g=p.createBiquadFilter(),m=p.createBiquadFilter(),b=p.createGain();Ms=p.createGain(),Ms.gain.value=0,h.buffer=wr,h.loop=!0,g.type="lowpass",g.frequency.value=260,g.Q.value=.8,m.type="lowpass",m.frequency.value=420,h.connect(g),g.connect(m),m.connect(Ms);let w=p.createBiquadFilter(),T=p.createGain();w.type="bandpass",w.frequency.value=520,w.Q.value=.5,T.gain.value=.22,h.connect(w),w.connect(T),T.connect(Ms),b.gain.value=.3,Ms.connect(P),Ms.connect(b),b.connect(Y),h.start();let C=O=>{let G=p.createGain(),$=p.createBiquadFilter(),re=p.createGain();return G.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(G),O.forEach((se,H)=>(u?[0]:[-6,6]).forEach(Le=>{let dt=p.createOscillator(),Jt=p.createGain();dt.type="sawtooth",dt.frequency.value=se,dt.detune.value=Le,Jt.gain.value=[.5,.42,.3][H]*(u?1.6:1),dt.connect(Jt),Jt.connect($),dt.start()})),re.gain.value=.5,G.connect(re),re.connect(P),G.connect(Y),G.tp=$,G};rh=C([73.42,110,146.83]),sh=C([65.41,98,130.81])}function E2(h,g,m){m>.03?Ec=0:Ec+=h;let b=Ec<.7||g<Ge?1:0;kr+=(b-kr)*(1-Math.exp(-h*(b>kr?14:2.2))),!b&&kr<.02&&(kr=0);let w=oi;w<Z.werk1[0]-.01?Bn=0:w>Z.werk2[1]+.012?Bn=2:w>Z.werk1[1]+.012?Bn=w<Z.werk2[0]-.01?1:Math.max(1,Bn):Bn=Math.min(1,Bn);let T=0;if(Nr=0,Ha=0,Te===3?T=je>=6?.1*(je-5):0:Te===4?T=.3+.7*kn:Te===5&&(Bn===0?(Ha=y((w-Ug)/(wp-Ug),0,1),Ha>0&&(Nr=1)):Bn===1?w<=Z.werk1[2]?Nr=2:(Nr=1,Ha=y((w-Z.werk1[2])/(Ep-Z.werk1[2]),0,1)):Nr=2,Nr===1&&(T=.8*Ha)),zg=T,!Ms&&wr&&w2(),Ms){let O=Math.pow(T,1.4)*kr;Math.abs(O-Pp)>.006&&(Pp=O,Ms.gain.setTargetAtTime(S2*O*(_>=3?.35:1),g,.1));let G=_>=3?0:1,$=Te===4?Math.pow(y((kn-.15)/.85,0,1),1.2)*kr*G:0,re=Nr===1?Math.pow(Ha,1.3)*kr*G:0;Math.abs($-Lp)>.006&&(Lp=$,rh.gain.setTargetAtTime(kg*$,g,.09),rh.tp.frequency.setTargetAtTime(420+830*$,g,.09)),Math.abs(re-Ip)>.006&&(Ip=re,sh.gain.setTargetAtTime(kg*.85*re,g,.09),sh.tp.frequency.setTargetAtTime(420+700*re,g,.09))}let C=Nr===2?.5:.4+.6*kr;Math.abs(C-gn)>.04&&(gn=C,fr(.8))}function T2(h,g,m){let b=U/2;un<m-.5&&aa(m);let w=un+Math.round((m+g-un)/b)*b;for(;w<m+.004;)w+=b;w<Ze+U&&(w=Ze+U),Ze=w,je=Math.max(je,Math.min(8,h+1));let T=Math.max(0,Ft+Math.round((w-un)/U)),C=Te===3?(T>>3)%4:pe>=0&&pe<4?pe:0,O=Fp(C,55,86),G=O[Math.min(O.length-1,h)],$=Wt[C];return w-m>.07&&Fg(m,w,.02+.003*h),ie(Ni($),.1+.01*h,w),Qi(.08+.012*h,w),Ur(G,.05+.004*h,w,U*6,.03),Ur(G-12,.024,w,U*6,.05),ne(G,.03+.003*h,w,U*3,.05,3),Dr(w,.012+.002*h),w-m}function A2(h){let g=Ft%8,m=(Ft>>3)%4;g===0&&m===0&&Yt++;let b=h<Ge?1:kr;if(Bs!=="aus"&&Te===5&&(b<=.08||Cg(h,g,m))){Ft++;return}if(Te===5&&Nr){R2(h,g,b),Ft++;return}_o=-1,Mo=0;let w=kn,T=Te===0||Te===2||Te===4&&w>.2,C=T?0:m,O=Wt[C],G=Vt,$=1-.7*cn;if(b<.03){Te!==4&&(Ce=-1),Ft++;return}if(g===0&&C!==pe&&at(C,h),Te===0)g===0&&ie(38,.04*b,h);else if(Te===1)g===0&&(ie(O,(.07+.1*G)*b,h),ne(O+12,(.023+.016*_n)*b,h,U*7,.3)),G>.12&&gt(O+(g%2?12:0),(.02+.035*G)*b,h);else if(Te===2){let re=f(Z.ring[0],Z.zuend,oi);g%2===0&&ie(g%4?45:38,(.06+.2*re)*b,h),gt(38+(g%2?12:0),(.03+.05*re)*b,h),g===0&&ne(57,(.04+.03*re)*b,h,U*7,.2)}else if(Te===3)g===0?ie(O,(.16+.1*G)*b,h):g===4?ie(O,(.07+.06*G)*b,h):(je>=6&&g===6||je>=7&&g===3||je>=8&&(g===2||g===7))&&ie(O,(.045+.012*(je-5)+.04*G)*b,h),gt(O+(g%2?12:0),(.03+.04*G)*b,h),g===0&&je>=3&&ne(O+12,(.01+.002*je)*b,h,U*7.5,.3),g===0&&je>=[1,3,5,7][m]&&sr(m,h,U*2,(.05+.03*G+.004*je)*b,je>=7);else if(Te===4){let re=(.9+.7*w)*b;g===0||g===4||w>.15&&(g===3||g===6)?ie(O,((g===0?.2:.12)+.14*w)*re,h):w>.3&&ie(38,ah*(.05+.3*(w-.3))*re,h),w>.55&&ie(38,ah*(.04+.4*(w-.55))*re,h+U/2),gt(O+(g%2?12:0),(.045+.05*w)*re,h),w>.45&&gt(O+12+(g%2?0:7),(.012+.03*w)*re,h+U/2),_>=3&&(Bg(w>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(w,1.2))*b,h),_===5&&w>.45&&ca(50,(.03+.3*(w-.45))*b,h+U/2)),w>.3&&(Vn((.008+.02*w)*b,h),Vn((.005+.015*w)*b,h+U/2));let se=Math.min(3,Math.floor(w*4));if(se!==Ce||g===0&&h-ze>U*3.5){let H=se!==Ce;Ce=se,ze=h,ne([69,72,74,76][se],(.06+.04*w)*re,h,U*(H&&g?5:7.5),.1),ne([57,60,62,64][se],(.03+.025*w)*re,h,U*(H&&g?5:7.5),.1,4),se===3&&(ne(64,.05*re,h,U*7.5,.12),ne(57,.05*re,h,U*7.5,.12))}}else if(_>=3)I2(h,g,m,b);else{let re=(.25+.75*G)*$*b,se=[.4,0,0,.16,.28,0,.2,0][g],H=Yt===1&&Tt;se&&(cn<.6||g===0)&&ie(O,se*re,h),H&&g===0&&ie(O-12,.19*re,h),cn<.6&&gt(O+(g%2?12:0),(.03+.05*G)*$*b,h),g===0&&(Yt%2===1&&cn<.5?sr(m,h,U*2,(.05+.05*G)*$*b,!0,H):ne(O+24,(.035+.02*G)*$*b,h,U*7.5,.25)),Yt%2===0&&(g===2||g===5)&&cn<.6&&$t(Ke[4+Ft*3%6],.03*re,Math.max(0,h-p.currentTime),2)}Te!==4&&(Ce=-1),Ft++}function R2(h,g,m){let b=Ft>>3,w=Vt;if(Nr===1){if(Mo=0,m<.03)return;let se=Ha;m*=.85+.75*se,_o<0&&(bn(h),at(3,h)),g%4===0?ie(36,((g===0?.15:.09)+.13*se)*m,h):(g%2===0?se>.15:se>.4)&&ie(36,ah*(.035+.15*se)*m,h),se>.55&&ie(36,ah*(.035+.4*(se-.55))*m,h+U/2),gt(36+(g%2?12:0),(.035+.05*se)*m,h),se>.35&&gt(48+(g%2?0:7),(.012+.03*se)*m,h+U/2),_>=3&&(Bg(se>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(se,1.2))*m,h),_===5&&se>.45&&ca(50,(.03+.25*(se-.45))*m,h+U/2));let H=Bn?[67,69,70,72]:[62,64,65,67],Le=Math.min(3,Math.floor(se*4));if(Le!==_o||g===0&&h-ze>U*3.5){let dt=Le!==_o,Jt=U*(dt&&g?5:7.5);_o=Le,ze=h,ne(H[Le],(.05+.035*se)*m,h,Jt,.1),ne(H[Le]-12,(.03+.02*se)*m,h,Jt,.1,4),ne(48,(.03+.02*se)*m,h,Jt,.15,4)}return}_o=-1,g===0&&(kr<.5&&h>=Ge?Mo++:Mo=0);let T=Math.max(m,1-f(8,16,Mo)),C=f(0,8*U,h-Ba),O=1.35*(.7+.3*w)*(1-.6*cn)*(.45+.55*C)*T;if(O<.02)return;let G=[2,3,0,1][b%4],$=Wt[G],re=(b>>2)%4;if(g===0&&(G!==pe&&at(G,h),ne($+12,.02*O,h,U*7.6,.4,3.2),ne($+19,.011*O,h,U*7.6,.5,3),b%2===0&&ie(Ni($),.045*O,h)),re%2===0){let se=Ap[(b+re)%4][g];if(se>=0){let H=Fp(G,74,92);$t(nn(H[se%H.length])/en,.05*O,Math.max(0,h-p.currentTime),2.6,it)}}else g===0&&(re===1?oa:fl)[b%4].forEach(se=>$t(nn(se[0]+12)/en,.055*O,Math.max(0,h+se[1]*U*2-p.currentTime),3,it))}function C2(h,g,m){if((h==="bruch"||h==="werk")&&(Ms&&([Ms,rh,sh].forEach(C=>{C.gain.cancelScheduledValues(m),C.gain.setTargetAtTime(0,m,.025)}),Pp=Lp=Ip=0),_o=-1,Ec=0),h==="muendung")return je=Math.max(je,Math.min(8,g+1)),!0;if(h==="bruch"&&_>=3){let C=U*2,O=m+2*C,G=m+.015,$=_===4;if(Kn(m),bn(m),Te=5,Ft=0,Yt=0,Tt=!0,un=O,Vt=Math.max(Vt,.8),Ge=O+8*C,Ce=-1,ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at($?2:0,m),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((re,se)=>ne(re,.052-.003*se,G,C*1.3,.03,3.6)),ie($?41:38,.34,G),Qi(.4,G),Ar(.05,G,3),_===3)[62,64,65,67,69,70,72,74].forEach((re,se)=>gt(re,.045+.006*se,m+C+se*U/4)),ie(45,.2,m+1.5*C),ie(45,.25,m+1.75*C);else if(_===4)[[60,1],[62,1.5],[64,1.75]].forEach(re=>{ne(re[0],.06,m+re[1]*C,U*.9,.03,3.4),ca(48,.12+.05*re[1],m+re[1]*C)});else for(let re=0;re<8;re++)ca(re<4?43:50,.07+.025*re,m+C+re*U/4);return Zr(.03,m+.9*C,1.05*C),!0}if(h!=="werk")return!1;let b=U*2,w=m+.012,T=g?.95:.87;return Kn(m),bn(m),Bn=g+1,Nr=2,Ft=0,Yt=0,Tt=!1,un=m+2*b,Vt=Math.max(Vt,.6),Ge=m+6*b,Ba=m,Mo=0,at(2,m),gn=.5,fr(.5),(_>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(g?[[77,.04,3]]:[]).forEach(C=>ne(C[0],C[1]*T,w,b*(_>=3?1.5:2.6),.04,C[2])),ie(41,.4*T,w),_<3&&ie(29,.22*T,w),Qi(.4*T,w),_>=3&&Ar(.04*T,w,2.6),[77,81,84,89].forEach((C,O)=>$t(nn(C)/en,[.085,.07,.06,.045][O]*T,.015,4.5)),Dr(m,.055),!0}function ca(h,g,m){if(!ke||ge||!(g>0))return;g*=1.4;let b=An(m),w=nn(h),T=p.createOscillator(),C=p.createGain();T.type="sine",T.frequency.value=w,C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(g,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+.42);let O=p.createGain();O.gain.value=.35,T.connect(C),C.connect(P),C.connect(O),O.connect(Y),T.start(b),T.stop(b+.45);let G=p.createBufferSource(),$=p.createBiquadFilter(),re=p.createGain();G.buffer=Sr,$.type="bandpass",$.frequency.value=Math.min(1400,w*4),$.Q.value=.8,re.gain.setValueAtTime(g*.8,b),re.gain.exponentialRampToValueAtTime(1e-4,b+.12),G.connect($),$.connect(re),re.connect(P),re.connect(O),G.start(b),$i(C,b,b+.45),$i(re,b,b+.15)}function dl(h,g,m){if(!ke||ge||!(g>0))return;g*=3;let b=An(m),w=nn(h),T=p.createGain(),C=p.createBiquadFilter(),O=p.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(g,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),C.type="lowpass",C.frequency.value=Math.min(3e3,w*9),C.Q.value=.7,O.type="highpass",O.frequency.value=140,C.connect(O),O.connect(T),[[w,.55,-4],[w,.4,5],[w*2,.25,0]].forEach(function(re){let se=p.createOscillator(),H=p.createGain();se.type="sawtooth",se.frequency.value=re[0],se.detune.value=re[2],H.gain.value=re[1],se.connect(H),H.connect(C),se.start(b),se.stop(b+.22)});let G=p.createGain();G.gain.value=.6,T.connect(G),G.connect(P);let $=p.createGain();$.gain.value=.5,T.connect($),$.connect(Y),$i(T,b,b+.22)}function Ng(h,g,m){h.forEach((b,w)=>ne(b,g*(1-.08*w),m,U*.9,.02,3.4))}function Bg(h,g,m){g>.002&&h.forEach(b=>{dl(b,g,m),dl(b,g*.85,m+U/2)})}let P2=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],L2={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function I2(h,g,m,b){let w=Vt,T=1.25*(1-.7*cn),C=1.4*(.4+.6*w)*T*b,O=Yt===1&&Tt,G=O?1.2:1;if(C<.02)return;let $=_===4?[2,3,0,1][m]:m,re=Wt[$],se=Ni(re),H=Fp($,re+12,re+26);if(g===0&&$!==pe&&at($,h),_===3){let Le=[re+12,re+12,re+24,re+12,re+19,re+12,re+24,re+19];cn<.7&&(dl(Le[2*g%8],(.03+.03*w)*T*b*(g%4===0?1.3:1),h),dl(Le[(2*g+1)%8],(.022+.024*w)*T*b,h+U/2)),(g===0||g===3||g===6)&&ca(g===0?se+7:se+12,(g===0?.2:.13)*C*G,h),g===0?ie(se,.28*C*G,h):g===4&&ie(se,.12*C,h),Yt%2===1&&cn<.5?g===0&&sr(m,h,U*2,(.05+.045*w)*T*b*G,!0):((g===0||g===3)&&cn<.6&&Ng(H.slice(0,3),(.04+.03*w)*C,h),g===0&&ne(re+24,(.03+.02*w)*T*b,h,U*7.5,.25)),m===3&&g===4&&cn<.6&&Ar(.012+.02*w,h,0,U*3.9)}else if(_===4){if(cn<.7&&(gt(re+12+(g%2?12:0),(.028+.03*w)*T*b,h),dl(re+24+(g%2?7:0),(.014+.022*w)*T*b,h+U/2)),g===0?ie(se,.26*C*G,h):g===4?ie(se,.14*C,h):(g===2||g===6)&&ca(43,.07*C,h),m%2===1&&g>=6&&cn<.6&&(ca(g===6?43:47,.12*C,h),ca(g===6?45:50,.14*C,h+U/2)),g===0&&m===0&&Ar((O?.035:.02)*C,h,2.4),g===0){let Le=Yt%2?oa:fl,dt=(.05+.04*w)*T*b*G;Le[m].forEach(Jt=>{let Sn=h+Jt[1]*U*2,Bi=Jt[2]*U*2*.95;ne(Jt[0],dt,Sn,Bi,.05,3.4),ne(Jt[0]+12,dt*.3,Sn,Bi,.07,2.6),Yt%2&&$t(nn(Jt[0]+12)/en,dt*.4,Math.max(0,Sn-p.currentTime),2,it)}),ne(re+19,(.016+.01*w)*T*b,h,U*7.5,.3,3)}}else{let Le=P2[m];[Le[2*g],Le[2*g+1]].forEach((dt,Jt)=>{let Sn=L2[dt];Sn&&(cn<.6||dt==="X")&&ca(Sn[0],Sn[1]*C*G,h+Jt*U/2)}),g===0&&ie(se,.2*C*G,h),cn<.7&&(gt(re+12+(g%2?7:0),(.03+.03*w)*T*b,h),dl(re+24,(.014+.02*w)*T*b,h+U/2)),Yt%2===1&&cn<.5?g===0&&sr(m,h,U*2,(.05+.04*w)*T*b*G,!0):cn<.6&&m%2===0&&g<2&&Ng([re+(g?31:24),re+(g?24:19)],(.05+.03*w)*C,h),g===0&&m===0&&Yt%2===1&&Ar(.025*C,h,2.4)}}function F2(h,g,m){if(h==="station-wirbel"){_p=+g||0;return}if(h==="station-akzent"){l==="s"&&$x(g,m);return}if(h==="station"){l==="s"&&(Jx(g,m),E&&g!=="aus"&&(Nr=0));return}if(Se){M2(h,g,m);return}if(Nt){d2(h,g,m);return}if(et){u2(h,g,m);return}if(ft){o2(h,g,m);return}if(l==="t"){n2(h,g,m);return}if(l==="u"){r2(h,g,m);return}if(!(E&&C2(h,g,m))){if(h==="ring"?(ne(45,.05,0,3.2,.3),ne(52,.04,0,3.2,.3),ie(45,.22)):h==="muendung"&&(je=Math.max(je,Math.min(8,g+1))),h==="werk"&&l==="r"&&(ie(38,.45),ie(26,.25),g===0?(at(3),[48,55,64].forEach(b=>ne(b,.06,0,3,.1))):(at(0),[50,57,62].forEach(b=>ne(b,.06,0,3,.1))),rn=pe,ri=1,Yi=m),l==="r"){if(h==="zuenden2")je=0,at(0),ie(38,.45),ie(26,.28),sr(0,m+.06,.3,.085,!0),Yi=m;else if(h==="muendung"){let b=g%4;at(b),ie(Wt[b],g>=4?.3:.16),sr(b,m+.03,.27,g>=4?.08:.06,g>=4),Yi=m,ri=0}else if(h==="bruch"){Te=5,ri=0,rn=0,zn=0;let b=.7,w=4*b,T=m+.3;Jn=T+4*w+2.5;for(let O=0;O<4;O++){let G=T+O*w;at(O,G),sr(O,G,b,.1,!0),ie(Wt[O],.42,G),ie(Wt[O],.2,G+2*b),ie(Wt[O],.14,G+3.5*b);for(let $=0;$<8;$++)gt(Wt[O]+($%2?12:0),.05,G+$*b/2)}let C=T+4*w;at(0,C),ne(74,.11,C,3.2),ne(62,.08,C,3.2),ie(38,.5,C),ie(26,.3,C),$t(nn(86),.06,C-p.currentTime,4)}}else if(h==="zuenden2")Kn(m),je=0,Te=3,Ft=0,un=m+.03,ie(26,.28),sr(0,m+.04,U*2,.08,!0);else if(h==="muendung"){let b=Math.max(m,un);for(;b-U>m+.01;)b-=U;b-Ze>U*.9&&(Ze=b,ie(Wt[pe],.14,b),gt(Wt[pe]+12,.07,b))}else if(h==="bruch"){let b=U*2,w=m+2*b;Kn(m),Te=5,Ft=0,Yt=0,Tt=!0,un=w,Vt=Math.max(Vt,.8),Ge=w+8*b,Ce=-1,bn(m),ii=0,He||P.gain.setTargetAtTime(ki(),m,.015),at(0,m),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ne(T[0],T[1],m+.015,b*2.3,.045,T[2])),ie(38,.3,m+.015),ie(38,.15,m+b),gt(38,.07,m+b),ie(45,.2,m+1.5*b),gt(45,.08,m+1.5*b),ie(45,.25,m+1.75*b),gt(50,.09,m+1.75*b),Zr(.035,m+.9*b,1.05*b)}else if(h==="werk"){let b=U*2,w=Wt[pe]||38,T=0;for(let C=un-U;C>m+.012;C-=U)T++;Kn(m),bn(m);for(let C=1;C<=T;C++)(Ft-C)%32===0&&Yt--;Ft=Math.max(0,Ft-T),un=m+.012,hi=un,Tt=!1,Vt=Math.max(Vt,.6),Ge=m+4*b,[[w,.05,5.5],[w+12,.06,5],[w+19,.05,5],[w+24,.06,4],[w+31,.045,3.4],[w+36,.05,3.2]].forEach(C=>ne(C[0],C[1],m+.012,b*2.1,.04,C[2])),ie(w,.4,m+.012),ie(w-12,.2,m+.012),[[w+36,.085],[w+43,.07],[w+48,.055]].forEach((C,O)=>$t(nn(C[0]),C[1],.015+O*.012,4.2));{let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=Ri(1.3,1.8),O.type="highpass",O.frequency.value=2600,O.Q.value=.5,G.gain.setValueAtTime(1e-4,m),G.gain.exponentialRampToValueAtTime(.055,m+.03),G.gain.exponentialRampToValueAtTime(1e-4,m+1.2),C.connect(O),O.connect(G),G.connect(P),G.connect(Y),C.start(m)}}}}function fr(h){if(!p)return;let g=p.currentTime,m=_>=3?1-.5*y($e/.5,0,1):1,b=[.17*m,.13*m,.1*$e,.085*$e,.07*$e];Q.forEach((w,T)=>{w.g.gain.setTargetAtTime(b[T]*gn*Mp,g,h||1.4)}),X.frequency.setTargetAtTime(230+(_>=3?1150:2500)*Math.pow($e,1.4),g,1)}function Og(){if(ge||!p&&!Ns())return!1;if(p.state==="suspended"&&p.resume(),!ke){ke=!0,P.gain.setTargetAtTime(ki(),p.currentTime,.9),fr();try{sessionStorage.setItem("lw-ton","an")}catch{}}return Ir&&!rr&&(rr=setInterval(function(){ke&&!ge&&!He&&!document.hidden&&p.state==="running"&&Ci>=0&&aa(p.currentTime)},90)),!0}return{start:Og,laeuft:()=>ke&&!ge,aus:()=>ge,voraus:()=>p&&Ir?+(un-p.currentTime).toFixed(3):null,schalte(){ge=!ge;try{sessionStorage.setItem("lw-ton",ge?"aus":"an")}catch{}return ge?(p&&P.gain.setTargetAtTime(0,p.currentTime,.15),ke=!1):Og(),!ge},takt(h,g,m,b,w){if(!ke||ge)return;let T=p.currentTime;Math.abs((w||0)-Qe)>.02&&(Qe=w||0,He||P.gain.setTargetAtTime(ki(),T,2.2));let C=(et?.55:Nt||Se?.62:1)*(b?(.35+.65*f(Ve+.005,.62,g))*(1-.72*f(.84,.97,g))*((ft||Nt||Se)&&Bn?.5:1):ft&&g>=Z.ring[0]?.2+.12*f(Z.linie,Ve,g):0);Math.abs(C-$e)>.02&&($e=C,fr());let O=Math.min(1,Math.abs(m)*9);ve.gain.setTargetAtTime(O*.16,T,.12),de.frequency.setTargetAtTime(350+O*1500,T,.2),Ki&&Zx(h,g,m,b,T,O);{let G=g>=Z.eng[0]&&g<Z.zuend?Math.floor((g-Z.eng[0])/(Z.zuend-Z.eng[0])*6):-1;G>_i&&G>=0&&m>0&&($t(yn[G],.03+.006*G,0,1.3),Ki&&ie(G%2?mn+7:mn,.1+.035*G)),_i=G}if(st+=h,!Ki&&st>13&&(st=0,pe=(pe+1)%Rn.length,Q.forEach((G,$)=>G.os.forEach(re=>re.frequency.setTargetAtTime(Rn[pe][$],T,1.3)))),on-=h*(1+O*2)*(E?.35+.65*kr:1),on<=0){on=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*Qe);let G=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((ft||Nt||Se)&&g>=Z.ring[0])&&!(E&&Nr===2)&&$t(Ke[G]*(pe===1&&!Ki?.943874:1),(b?.05:.035)*(1-.5*Qe)*(E?.6+.4*kr:1),0,3)}},ereignis(h,g){if(!ke||ge)return;let m=p.currentTime;if(Ki&&F2(h,g,m),h==="bruch"){let b=p.createOscillator(),w=p.createGain();b.type="sine",b.frequency.setValueAtTime(96,m),b.frequency.exponentialRampToValueAtTime(30,m+1.5);let T=ft||Se?.36:Ir?_>=3?.42:.6:1;w.gain.setValueAtTime(.9*T,m),w.gain.exponentialRampToValueAtTime(1e-4,m+2),b.connect(w),w.connect(P),b.start(m),b.stop(m+2.1);let C=p.createBufferSource(),O=p.createBiquadFilter(),G=p.createGain();C.buffer=Ri(1.6,1.5),O.type="lowpass",O.frequency.setValueAtTime(8e3,m),O.frequency.exponentialRampToValueAtTime(160,m+1.4),G.gain.value=.4*T,C.connect(O),O.connect(G),G.connect(P),G.connect(Y),C.start(m),(Rt==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Rt==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:l==="u"||l==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,re)=>$t($,(ft?.07:.11)*(T<1?.7:1),.03+re*.07,4.5)),$e=.5,fr()}else if(h==="werk"&&!Ir){let b=p.createOscillator(),w=p.createGain();b.type="sine",b.frequency.setValueAtTime(110,m),b.frequency.exponentialRampToValueAtTime(41,m+1.2),w.gain.setValueAtTime(.55,m),w.gain.exponentialRampToValueAtTime(1e-4,m+1.6),b.connect(w),w.connect(P),b.start(m),b.stop(m+1.7);let T=p.createBufferSource(),C=p.createBiquadFilter(),O=p.createGain();T.buffer=Ri(1.3,1.8),C.type="lowpass",C.frequency.setValueAtTime(400,m),C.frequency.exponentialRampToValueAtTime(5200,m+.5),O.gain.value=.16,T.connect(C),C.connect(O),O.connect(P),O.connect(Y),T.start(m),(l==="s"?g?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:g?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((G,$)=>$t(G,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){Rt==="w"?($t(1318.51,.075,0,3.6),$t(2637.02,.03,.02,3),$t(1760,.035,.09,3.2)):($t(1174.66,.075,0,3.6),$t(2349.32,.04,.02,3),$t(1760,.035,.09,3.2));let b=p.createBufferSource(),w=p.createBiquadFilter(),T=p.createGain();b.buffer=Ri(1.1,1.6),w.type="bandpass",w.Q.value=1.1,w.frequency.value=1500,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.04,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1),b.connect(w),w.connect(T),T.connect(P),T.connect(Y),b.start(m)}else if(h==="enger")$t(Rt==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=p.createOscillator(),w=p.createOscillator(),T=p.createGain();b.type="sine",w.type="sine",b.frequency.value=Rt==="v"?98:Rt==="w"?110:l==="z2"?73.42:65.41,w.frequency.value=b.frequency.value*2;let C=p.createGain();C.gain.value=.3,w.connect(C),C.connect(T),T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.4,m+.02),T.gain.exponentialRampToValueAtTime(1e-4,m+1.4),b.connect(T),T.connect(P),T.connect(Y),b.start(m),w.start(m),b.stop(m+1.5),w.stop(m+1.5);let O=p.createBufferSource(),G=p.createBiquadFilter(),$=p.createGain();O.buffer=Ri(.7,3),G.type="lowpass",G.frequency.value=1500,G.Q.value=.5,$.gain.value=.13,O.connect(G),G.connect($),$.connect(P),$.connect(Y),O.start(m),(Rt==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((re,se)=>$t(re[0],re[1],.02+se*.045,4.2))}else if(h==="muendung"&&!et&&!Nt&&!Se&&!E){let b=Ke[2+g%8];$t(b,.05,0,3.4),$t(b*1.5,.018,.06,2.6);let w=p.createOscillator(),T=p.createGain();w.type="sine",w.frequency.value=b/4,T.gain.setValueAtTime(1e-4,m),T.gain.exponentialRampToValueAtTime(.07,m+.12),T.gain.exponentialRampToValueAtTime(1e-4,m+1.6),w.connect(T),T.connect(P),w.start(m),w.stop(m+1.7)}else if(h==="zuenden")$t(1174.66,.11,0,3.6),$t(2349.32,.035,.015,2.2),$t(1760,.045,.11,3.2);else if(h==="welle")$t(Ke[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")$t(Ke[4+g%9],.016,0,.8);else if(h==="funke")$t(1174.66,.09,0,3),$t(1760,.06,.12,3.4);else if(h==="feld")$t(1174.66,.045,0,2.6),$t(1760,.03,.12,2.8);else if(h==="bahn")$t(Ke[2+g%7],.04,0,2.2);else if(h==="idee")_n=y(g,0,1);else if(h==="wunsch"){let b=ei[Math.min(ei.length-1,Math.floor(_n*ei.length))];tn(b,.13),$t(b*1.5,.04,.07,2.2)}},ducke(h){He=h,p&&ke&&P.gain.setTargetAtTime(ki(),p.currentTime,h?Ir?.7:.25:.8)},pegel(){if(!te)return 0;let h=new Float32Array(te.fftSize);te.getFloatTimeDomainData(h);let g=0;for(let m=0;m<h.length;m++)g+=h[m]*h[m];return Math.sqrt(g/h.length)},muendung(h,g){return E&&ke&&!ge&&p?T2(h,g,p.currentTime):null},s2(){return E?{wach:+kr.toFixed(2),mod:Nr,bau:+Ha.toFixed(2),spann:+zg.toFixed(2),zu:je,teil:Te,nachWerk:Bn,steh:+Ec.toFixed(1),ruhTakte:Mo,st:Bs,stAn:+_p.toFixed(2)}:null},zustand(){return p?p.state:"keiner"},rate(){return p?Math.round(p.sampleRate/1e3)+" kHz":"aus"},messer(){return te},leiser(){return Qe},stille(h){Math.abs(h-Xr)<.01||(Xr=h,p&&ke&&!He&&P.gain.setTargetAtTime(ki(),p.currentTime,.6))},stilleWert(){return Xr}}})(s);function vs(l){let _=l.length,E=[];for(let p=0;p<_;p++){let P=l[Math.max(0,p-1)],X=l[Math.min(_-1,p+1)],Y=(X[1]-P[1])/(X[0]-P[0]);if(p>0&&p<_-1){let te=(l[p][1]-P[1])/(l[p][0]-P[0]),Q=(X[1]-l[p][1])/(X[0]-l[p][0]);Y=te*Q<=0?0:Math.sign(te)*Math.min(Math.abs(Y),3*Math.abs(te),3*Math.abs(Q))}E.push(Y)}return function(p){let P=0;for(;P<_-2&&p>l[P+1][0];)P++;let X=l[P],Y=l[P+1],te=Y[0]-X[0],Q=y((p-X[0])/te,0,1),ve=Q*Q,de=ve*Q;return(2*de-3*ve+1)*X[1]+(de-2*ve+Q)*te*E[P]+(-2*de+3*ve)*Y[1]+(de-ve)*te*E[P+1]}}let ox=1.35,Mm=.25,Id=[5,5],Fd=null,nc=null,bm=null,Sm=null,wm=null,Em=null,Tm=null,Am=null,Rm=null,nl=45,lx=112;function cx(){let l=It.aspect,_=Math.tan(nl*Math.PI/360),E=l<.8;Id=Ln.map($e=>Math.max($e.b/((E?.94:.7)*2*_*l),$e.h/(.62*2*_)));let[p,P]=Ln,X=Id,Y=Xe,te=N,Q=Z,ve=E?1.25:1;nc=vs([[0,oe],[Q.auftakt,oe+.1],[Q.ideen[0],fe],[.106,fe+(Ae-fe)*.205],[.13,fe+(Ae-fe)*.494],[.152,fe+(Ae-fe)*.759],[Q.ideen[1],Ae],[Q.zuend,Be],[Q.schuss,Be+Ue],[Q.loesungen,Be+Ue+.55],[Q.linie,ht(bt-1)+.35],[.32,-2.3],[.347,-1.15],[Q.eintritt,En-.05],[Q.bruch,0],[.378,3.4],[.392,5.2],[Q.faecher,7.6],[Q.lenken[0],lt],[Q.lenken[1],ee],[Q.bahnen,ee+2.2],[.62,p.oben_s-2.8],[Q.werk1[0],p.oben_s],[Q.werk1[1],p.unten_s+.4],[Q.werk1[2],p.unten_s+1.3],[Q.andere,p.unten_s+4.8],[.762,P.oben_s-3.85],[Q.werk2[0],P.oben_s],[Q.werk2[1],P.unten_s+.4],[Q.werk2[2],P.unten_s+1.3],[.875,P.unten_s+5],[.915,te-2.5],[Q.schluss,te],[.945,te+1.5],[1,te+3]]);let de=E?.74:1,ge=[[0,.05,4.4],[Q.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[Q.ideen[1],.03,6.4],[.1815,-.02,5.95],[Q.zuend,-.06,5],[Q.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map($e=>[$e[0],nc($e[0])-$e[1]*2*$e[2]*de*_,$e[2]*de]),ke=$e=>[$e,nc($e)-ox];Fd=vs(ge.map($e=>[$e[0],$e[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],ke(.408),ke(Q.faecher),ke(Q.lenken[0]),ke(Q.lenken[1]),ke(Q.bahnen),ke(.62),[.638,p.s-2.9],[Q.werk1[1],p.s-.12],[Q.werk1[2],p.s+.45],ke(Q.andere),ke(.762),[.779,P.s-3],[Q.werk2[1],P.s-.12],[Q.werk2[2],P.s+.45],ke(.875),[.915,te-3.2],[.935,te-.1],[1,te]]));let He=E?(6*rt+1.6)/(2*_*l):Math.max(y(innerHeight/(224*_)*.93,6.4,9.2),4.9/(_*l)),Qe=6.2;lx=E?0:112,bm=vs(ge.map($e=>[$e[1],$e[2]]).concat([[-3.3,6.3*de],[-1.6,(E?5.3:6)*ve],[-.4,(E?5.35:5.45)*ve],[1.5,5.6*ve],[4.2,He*.94],[6.5,He],[p.s-6.2,He],[p.s-1.6,X[0]],[p.s+.8,X[0]],[p.s+5.5,He],[P.s-6.5,He],[P.s-1.6,X[1]],[P.s+.8,X[1]]].concat(an?[[P.s+5.5,He],[Y-14,He]]:[]).concat([[Y-2,Qe],[Y,Qe]]))),Sm=vs([[oe-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[Y,0]]),wm=vs([[oe-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[p.s-5.5,.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,.5],[P.s-5.5,.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,.5],[Y-6,.5],[Y-1,0],[Y,0]]),Em=vs([[oe-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[p.s-5.5,1.5],[p.s-1.2,0],[p.s+.8,0],[p.s+4.5,1.5],[P.s-5.5,1.5],[P.s-1.2,0],[P.s+.8,0],[P.s+4.5,1.5],[Y-6,1.5],[Y-1,0],[Y,0]]),$u=wg(),Tm=vs([[oe-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,vt],[Y,vt]]),Am=vs([[oe-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,vt],[Y,vt]]),Rm=vs([[oe-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[p.s-4,.42],[p.s-1.2,.24],[p.s+.8,.24],[p.s+5,.42],[P.s-4,.42],[P.s-1.2,.24],[P.s+.8,.24],[P.s+5,.42],[Y-3,.4],[Y-.5,.17],[Y,.17]]),Mm=.04*2*4.5*de*_*l,ct.uRadK.value=E?.85:1,Qv(E),wx()}let cr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(l=>{let _=l.hasAttribute("data-lw-st3"),E=l.getAttribute(_?"data-lw-st3":"data-lw-st").split(","),p=P=>_?Je+P*Mt:qt(P);return{el:l,von:p(+E[0]),bis:p(+E[1]),vonP:+E[0],d3:_,ort:l.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(l.querySelectorAll("[data-lw-ab]")).map(P=>({el:P,ab:p(+P.getAttribute("data-lw-ab"))})),bleibt:l.querySelector(".lw-bleibt")}}),Cm=cr.find(l=>l.ort==="anfrage"),Iu=Cm?Cm.vonP:.935;function Pm(l){let _=cr.length?cr[0].ort:"";return cr.forEach(E=>{E.ort&&l>=E.von-.004&&(_=E.ort)}),_}u&&cr.forEach(l=>{l.daV=!1,l.el.style.visibility="hidden"});let Lm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),fo=e.querySelector(".lw-weg"),po=0;function Im(){return po||(po=Math.max(1,(fo?fo.offsetHeight:i.scrollHeight)-innerHeight)),po}window.addEventListener("resize",function(){po=0}),window.addEventListener("load",function(){po=0});let ic=1,ux=0;function hx(){if(ic>cr.length||ux++%3)return;let l=ic>1?cr[ic-1]:null,_=cr[ic]||null;l&&!(l.sicht>0)&&(l.el.style.opacity="0",u&&(l.el.style.visibility="hidden")),_&&!(_.sicht>0)&&(_.el.style.visibility="visible",_.el.style.opacity=".012"),ic++}let Fm=-9,Dm=-9,zm=0;function fx(l,_){let E=innerHeight;Math.abs(l-Fm)<1e-6&&Math.abs(_-Dm)<.004&&E===zm||(Fm=l,Dm=_,zm=E,cr.forEach((p,P)=>{let X=p.dv||(p.dv=1/Hd(Qt(p.von))),Y=p.db||(p.db=1/Hd(Qt(p.bis))),te=p.von<=0?1:f(p.von-.004*X,p.von+.012*X,l),Q=p.bis>=Ye-1e-6?1:1-f(p.bis-.012*Y,p.bis+.004*Y,l),ve=Math.min(te,Q);if(ve<=0&&p.sicht===0&&!(p.bleibt&&l>p.bis&&l<p.bis+.06))return;let de=ve;if(p.bleibt){let ke=1-f(p.bis+.03*Y,p.bis+.044*Y,l),He=Math.min(te,ke);de=Math.max(ve,He);let Qe=de>.001?ve/de:0;p.el.style.setProperty("--lw-rest",Qe.toFixed(3)),p.el.style.setProperty("--lw-glanz",y((He-ve)*1.4,0,1).toFixed(3))}if(p.sicht=de,p.el.style.opacity=de.toFixed(3),u){let ke=de>.001;ke!==p.daV&&(p.daV=ke,p.el.style.visibility=ke?"":"hidden")}let ge=P===0?-f(0,Z.auftakt*1.12,l)*.12*E:(Q-te)*.07*E+((p.von+p.bis)/2-l)*60;p.el.style.transform="translate3d("+(p.ort==="anfrage"?0:-_*9).toFixed(1)+"px,"+ge.toFixed(1)+"px,0)",p.el.classList.toggle("lw-da",ve>.6),p.spaet.forEach(ke=>{ke.el.style.opacity=(f(ke.ab,ke.ab+.014/Hd(Qt(ke.ab)),l)*(p.bleibt&&de>.001?ve/de:1)).toFixed(3)})}),Lm.forEach(p=>{let P=Ne(p.getAttribute("data-lw-sprung"));p.setAttribute("aria-current",Math.abs(l-P)<.06?"true":"false")}))}function Fu(l,_){window.scrollTo({top:Wm(l)*Im(),behavior:_?"auto":"smooth"})}cr.forEach((l,_)=>{l.el.addEventListener("focusin",function(){l.el.classList.contains("lw-da")||Fu(_===0?0:(l.von+l.bis)/2,!0)})}),Lm.forEach(l=>{l.addEventListener("click",function(){Fu(Ne(l.getAttribute("data-lw-sprung")))})});let Um=document.querySelector("#menue [data-kontakt]");Um&&Um.addEventListener("click",function(l){l.preventDefault(),Fu(Ye)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(l=>{l.addEventListener("click",function(){let _=Pm(Math.max(0,ur));_==="loesungen"&&!/\/[opqrs]\/?$/.test(l.getAttribute("href").split("#")[0])&&(_="linie"),l.href=l.getAttribute("href").split("#")[0]+(_&&_!=="anfang"?"#zu="+_:"")})});let rc=e.querySelector(".lw-weiter"),Dd=rc?rc.querySelector("span"):null,km=performance.now(),zd=!1,Ud=0,YS=e.querySelector(".lw-start"),Ls=null;function ea(){let l=hn.laeuft();i.classList.toggle("lw-ton-an",l),Ls&&(Ls.setAttribute("aria-pressed",l?"true":"false"),Ls.setAttribute("aria-label",l?"Musik ausschalten":"Musik einschalten"),Ls.title=l?"Musik aus":"Musik an")}function Du(){i.classList.add("lw-gewaehlt"),Ud=performance.now()+6e3}(function(){let l=document.querySelector(".kopf-rechts");l&&(Ls=document.createElement("button"),Ls.type="button",Ls.className="rund lw-ton",Ls.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',l.insertBefore(Ls,l.firstChild),Ls.addEventListener("click",function(){hn.laeuft()||hn.aus()?hn.schalte():hn.start(),ea(),Du()}));let _=e.querySelector("[data-lw-los]"),E=e.querySelector("[data-lw-leise]");_&&_.addEventListener("click",function(){hn.aus()?hn.schalte():hn.start(),ea(),Du(),hn.ereignis("funke"),ct.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),E&&E.addEventListener("click",function(){hn.aus()||hn.schalte(),ea(),Du()});let p=te=>!!(te&&te.target&&te.target.closest&&te.target.closest(".lw-ton")),P="";try{P=sessionStorage.getItem("lw-ton")||""}catch{}if(P&&i.classList.add("lw-gewaehlt"),P==="an"){hn.start();let te=function(Q){p(Q)||(hn.start(),ea(),window.removeEventListener("pointerdown",te,!0),window.removeEventListener("keydown",te,!0))};window.addEventListener("pointerdown",te,!0),window.addEventListener("keydown",te,!0)}let X=["pointerdown","pointerup","touchend","keydown","click"],Y=function(te){if(p(te)||hn.aus())return;let Q=hn.laeuft();hn.start(),ea(),!Q&&hn.laeuft()&&Du(),hn.zustand()==="running"&&X.forEach(ve=>window.removeEventListener(ve,Y,!0))};X.forEach(te=>window.addEventListener(te,Y,!0)),ea()})();let kd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),Ai=e.querySelector(".lw-live"),Nd=Ai?Ai.querySelector("iframe"):null,dx=Ai?Ai.querySelector("[data-lw-live-name]"):null,px=Ai?Ai.querySelector("[data-lw-live-neu]"):null,Wr=!1;function Nm(l){let _=Ln[l],E=kd[l];if(!Ai||Wr)return;let p=E.getBoundingClientRect();Ai.style.setProperty("--x",p.left+"px"),Ai.style.setProperty("--y",p.top+"px"),Ai.style.setProperty("--w",p.width+"px"),Ai.style.setProperty("--h",p.height+"px"),dx.textContent=_.name,px.href=_.url.split("?")[0],Nd.title="Website "+_.name,Nd.src=_.url,Ai.hidden=!1,Ai.offsetWidth,Ai.classList.add("lw-auf"),i.classList.add("lw-fest"),Wr=!0,hn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+_.name);let P=Ai.querySelector("[data-lw-live-zu]");P&&P.focus()}function zu(l){if(Wr){if(Wr=!1,Ai.classList.remove("lw-auf"),i.classList.remove("lw-fest"),hn.ducke(!1),setTimeout(function(){Wr||(Ai.hidden=!0,Nd.src="about:blank")},520),!l)try{history.state&&history.state.lwLive&&history.back()}catch{}up.getDelta(),Ud=performance.now()+7e3}}if(kd.forEach((l,_)=>{l.addEventListener("click",function(){hn.start(),ea(),Nm(_)})}),Ai){let l=Ai.querySelector("[data-lw-live-zu]");l&&l.addEventListener("click",function(){zu(!1)})}window.addEventListener("popstate",function(){zu(!0)}),document.addEventListener("keydown",function(l){l.key==="Escape"&&Wr&&zu(!1)});let Pa=e.querySelector("form"),il=0,mx=0;function gx(){if(!Pa)return;let l=E=>{let p=Pa.querySelector('[name="'+E+'"]');return p&&p.value.trim()?1:0},_=l("name")+Math.min(1,l("email")+l("telefon"))+l("betrieb")+l("nachricht");_>il&&hn.ereignis("feld"),il=_,Pa.classList.toggle("lw-kann",!!(l("name")&&(l("email")||l("telefon"))))}Pa&&(Pa.addEventListener("input",function(){ct.uPuls.value=Math.min(1,ct.uPuls.value+.5),hn.ereignis("tipp",mx++),gx()}),Pa.addEventListener("focusin",function(){ct.uPuls.value=Math.max(ct.uPuls.value,.6),hn.start(),ea()}));let Bd=!1,La=0,ur=0,Uu=0,sc=0,Un=-1,ac=0,Si=0,Ia=0,Fa=0,Is=0,ta=0,Da=!1,rs=null,Bm=0,mo=0,za=0,oc=0;window.addEventListener("wheel",function(l){!Wr&&l.deltaX&&(za=y(za+l.deltaX*.0018,-1,1)),!Wr&&Un>.985&&l.deltaY&&(Fs=y(Fs+l.deltaY*.0011,0,1))},{passive:!0});let Fs=0,ku=null;window.addEventListener("touchstart",function(l){ku=l.touches[0]?l.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(l){if(ku===null||!l.touches[0]||Un<.985)return;let _=l.touches[0].clientY;Fs=y(Fs+(ku-_)*.0025,0,1),ku=_},{passive:!0}),document.addEventListener("keydown",function(l){Un<.985||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(l.key)?Fs=y(Fs+.15,0,1):/^(ArrowUp|PageUp)$/.test(l.key)&&(Fs=y(Fs-.15,0,1)))}),document.addEventListener("keydown",function(l){Wr||l.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(l.target.tagName)||(l.key==="ArrowLeft"?za=y(za-.55,-1,1):l.key==="ArrowRight"&&(za=y(za+.55,-1,1)))});let Om=1960,Hm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],vx=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Vm=l=>_=>{let E=0;for(;E<l.length-2&&_>l[E+1][0];)E++;let p=l[E],P=l[E+1];return p[1]+(P[1]-p[1])*f(p[0],P[0],_)},Nu=pt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Od=Vm((l=>{if(!Nu)return l;let _=l.findIndex(E=>E[0]>=Nu[0][0]);return l.slice(0,_).concat(Nu,l.slice(_)).map(E=>a&&(E[0]===.736||E[0]===.766)?[E[0],.9]:E)})(u?vx:Hm)),Ds={r:Om/1400},na=4e3,zs=new Float64Array(na+1);{let l=1/na,_=P=>{let X=0,Y=P(0);for(let te=1;te<=na;te++){let Q=P(te*l);X+=(Y+Q)*l/2,Y=Q}return X};Ds.f=1+(Ds.r-1)/_(Vm(Hm));let E=0,p=Od(0);for(let P=1;P<=na;P++){let X=Od(P*l);E+=(p+X)*l/2,p=X,zs[P]=E}if(u||Nu||Mt){Ds.r=1+(Ds.f-1)*E;let P=(Ds.r+Mt)*1400-Om;if(fo&&P>.5){let X=document.createElement("div");X.style.height=P.toFixed(1)+"vh",fo.appendChild(X),po=0}}for(let P=0;P<=na;P++)zs[P]=P*l+(Ds.f-1)*zs[P]}function Hd(l){return 1+(Ds.f-1)*Od(l)}function Vd(l){let _=y(l,0,1)*na,E=Math.min(na-1,Math.floor(_));return zs[E]+(zs[E+1]-zs[E])*(_-E)}function Gm(l){l=y(l,0,Ds.r);let _=0,E=na;for(;E-_>1;){let p=_+E>>1;zs[p]<=l?_=p:E=p}return y((_+(l-zs[_])/Math.max(1e-12,zs[E]-zs[_]))/na,0,1)}let xx=.87,lc=Ds.r+Mt,cc=Pe?Vd(xx):0;if(Pe&&fo){let l=document.createElement("div");l.style.height=(100+(lc*1400-100)*(lc-cc)/lc).toFixed(1)+"vh",fo.textContent="",fo.appendChild(l),po=0,i.classList.add("lw-gewaehlt")}function Wm(l){return l=y(l,0,Ye),y((Vd(Qt(l))+(l>Je?Math.min(l-Je,Mt):0)-cc)/(lc-cc),0,1)}function yx(l){let _=cc+y(l,0,1)*(lc-cc),E=Vd(Je);return _<=E?Gm(_):_<=E+Mt?Je+(_-E):Gm(_-Mt)+Mt}function qm(l){return Wm(qt(l))}function Bu(){La=rs!==null?rs:yx(y((window.scrollY||i.scrollTop)/Im(),0,1)),sc=Qt(La)}window.addEventListener("scroll",function(){Bu(),km=performance.now(),(window.scrollY||0)>30&&(zd=!0,sc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let ia=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(l){let _=l.clientX/innerWidth*2-1,E=l.clientY/innerHeight*2-1;if(Bm+=Math.hypot(_-Ia,E-Fa),Ia=_,Fa=E,Da=!0,Bd=l.pointerType==="mouse",ia&&l.pointerType==="mouse"){ia.style.transform="translate3d("+l.clientX+"px,"+l.clientY+"px,0)",ia.classList.add("lw-an");let p=l.target&&l.target.closest?l.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;ia.classList.toggle("lw-tauchen",!!(p&&p.hasAttribute("data-lw-tauch"))),ia.classList.toggle("lw-klick",!!(p&&!p.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){Da=!1,ia&&ia.classList.remove("lw-an")}),window.addEventListener("pointerup",function(l){l.pointerType!=="mouse"&&(Da=!1)});let Ou=new iu,JS=S(),xs=S(),Xm=new as,rl=S();function _x(l,_,E){return Ou.setFromCamera({x:l,y:-_},It),It.getWorldDirection(xs),Xm.setFromNormalAndCoplanarPoint(xs,rl),Ou.ray.intersectPlane(Xm,E)}window.addEventListener("pointerdown",function(l){if(Wr)return;let _=l.target;if(_&&_.closest&&_.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let E=_x(l.clientX/innerWidth*2-1,l.clientY/innerHeight*2-1,S());E&&(ct.uWelle1.value.set(E.x,E.y,E.z,ct.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!hn.aus()&&(hn.start(),ea()),hn.ereignis("welle"))});let Zm=e.querySelector(".lw-buehne"),Pr={w:0,h:0,pr:0,sch:0};function Gd(){let l=Zm.clientWidth||innerWidth,_=Zm.clientHeight||innerHeight,E=l/_,p=Fe.getPixelRatio(),P=_;u&&Pr.w===l&&Pr.pr===p&&Pr.sch===jt&&Math.abs(_-Pr.h)<Pr.h*.22&&(P=Pr.h),(Pr.w!==l||Pr.h!==P||Pr.pr!==p||Pr.sch!==jt)&&(Pr.w=l,Pr.h=P,Pr.pr=p,Pr.sch=jt,Fe.setSize(l,P,!1),_r.setPixelRatio(p),_r.setSize(l,P),Td.setSize(Math.max(2,Math.round(l*p*In)),Math.max(2,Math.round(P*p*In)))),uo.uniforms.uAufl.value.set(l*p,P*p),It.aspect=E,nl=E>=1.25?45:y(2*Math.atan(Math.tan(27*Math.PI/180)/E)*180/Math.PI,45,92),It.fov=nl,It.updateProjectionMatrix();let X=P*p;ct.uSeit.value=E,ct.uTanH.value=Math.tan(nl*Math.PI/360),ct.uBildPx.value=X,ct.leereGroesse.value=X*.012,ct.staubGroesse.value=X*.014,ct.ideenGroesse.value=X*.028,ct.flussGroesse.value=X*.01,cx(),Un=-1,sl.forEach(Y=>{Y.breit=0}),typeof hl<"u"&&hl&&hl.groesse&&hl.groesse(E)}let Km=e.querySelector(".lw-schilder"),sl=[],uc=S();function hc(l,_){let E=document.createElement("span");E.className="lw-schild"+(_?" "+_:""),E.innerHTML=l,Km&&Km.appendChild(E);let p={el:E,ort:S(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(P,X,Y){let te=y(P||0,0,1),Q=1;if(p.k=1,te>.004){uc.copy(p.ort).applyMatrix4(It.matrixWorldInverse);let ve=-uc.z;if(ve<.3)te=0;else{te*=f(p.nah*.5,p.nah,ve)*(1-f(p.fern*.7,p.fern,ve)),Q=p.fest?1:y(5.5/ve,p.kMin||.55,p.kMax||1.3),p.zug&&(Q*=1-.3*p.zug),p.k=Q,uc.applyMatrix4(It.projectionMatrix),p.breit||(p.breit=Math.max(E.offsetWidth,p.platz?p.platz.offsetWidth:0)||1);let de=p.breit*Q/2;p.x=p.randX?p.randX>0?innerWidth-16-de:16+de:y((uc.x*.5+.5)*innerWidth+(X||0)+p.seite*(de+p.luft),de+10,innerWidth-de-10),p.y=(-uc.y*.5+.5)*innerHeight+(Y||0)+p.hoch,te*=f(u?112:64,u?150:104,p.y)}}if(te<=.004){p.da&&(p.da=!1,E.style.opacity="0",E.style.visibility="hidden");return}p.da||(p.da=!0,E.style.visibility="visible"),E.style.opacity=te.toFixed(3),E.style.transform="translate3d("+p.x.toFixed(1)+"px,"+p.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+Q.toFixed(3)+")"}};return sl.push(p),p}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){sl.forEach(l=>{l.breit=0})});let Hu=e.querySelector(".lw-satzpunkt"),al=cr.length?cr[0].el:null,xi=S(),fc=S(),QS=S(),Xi=S(),go=0,jS=0,ew=0,tw=0,Mx=-1,vo=0,nw=0,Ym=0,$m=0,Jm=0,Ua=S(),Qm=S(),iw=S(),Lr=S(),jm=S(),ol=new pi,eg=new pi;function rw(l,_){if(go<.3)return-1;let E=-1,p=u?38:26;for(let P=0;P<Wi;P++){let X=Ut[P];if(X.sx<-900)continue;let Y=Math.hypot(X.sx-l,X.sy-_);Y<p&&(p=Y,E=P)}return E}let bx=null,sw=6,Vu=-9,Wd=.5,qd=2.2,Gu=-1,tg=0,Xd=!1,ng=0,ig=0,aw=null,ll=-9,Zd=-99,Kd=0,rg=.8,Sx=.02,sg=.095,Zi=0,ys=0,xo=0,Wu=bi,yo=null,Us=-99,Yd=-99,ka=null,$d=0,ag=new pi,og=new pi,Jd=S(),lg=new pi,dc=0,cl=0,Qd=-9,cg=!1,pc=S(0,-Be,0),mc=0,gc=0;function ug(l,_){let E=f(oe+.05,oe+.7,l)*(1-f(fe+.9,Ae-.45,l));return _.set(Math.sin((l-oe)*1.9)*Mm*E,-l,0)}function ow(l,_,E){Ou.setFromCamera({x:l/innerWidth*2-1,y:-(_/innerHeight*2-1)},It);let p=Ou.ray;return Math.abs(p.direction.z)<1e-5?null:E.copy(p.direction).multiplyScalar(-p.origin.z/p.direction.z).add(p.origin)}function wx(){Ut.forEach(function(l){ug(fe+(Ae-fe)*l.g,l.heim).add(l.ab)})}let vc=hc(nt.funke,u?"lw-marke lw-mittig":"lw-marke");u?vc.hoch=30:(vc.seite=1,vc.luft=20),vc.wo=function(){return vc.ort.copy(xi),f(Z.funke[0]+.001,Z.funke[0]+.012,Un)*(1-f(Z.funke[1]-.01,Z.funke[1]+.001,Un))};function qu(l,_){let E=hc(l,"lw-wunsch");return E.kMin=.98,u?(E.seite=_?1:-1,E.luft=-22,E.hoch=-19,E.kMax=1):(E.seite=_?1:-1,E.luft=13,E.el.classList.add(_?"lw-nach-rechts":"lw-nach-links")),E}let hg=l=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+l+'<span class="lw-q" aria-hidden="true">\u201C</span>',Ex=nt.fest.slice(),Xu=[];function Tx(){let l=Ex.shift();if(!l){let _=nt.versteckt.filter(E=>Xu.indexOf(E)<0);l=_[Math.floor(Math.random()*_.length)]||nt.versteckt[0]}return Xu.push(l),Xu.length>10&&Xu.shift(),l}let Ax=[];for(let l=0;l<6;l++){let _=qu("",!0);_.el.classList.add("lw-versteckt"),_.pt=-1,_.a=0,_.ziel=0,_.rechts=null,_.wo=function(){if(_.pt<0||_.a<.004)return 0;let E=Ut[_.pt];_.ort.copy(E.ort);let p=E.sx>=innerWidth/2;return p!==_.rechts&&(_.rechts=p,_.seite=p?1:-1,_.breit=0,u||(_.el.classList.toggle("lw-nach-rechts",p),_.el.classList.toggle("lw-nach-links",!p))),_.a},Ax.push(_)}let Ui=Ut.map((l,_)=>(l.spruch=null,l.schild=null,l.lbl=0,l.zeigen=!1,l.vz=0,_)),jd=(function(){let l=nt.versteckt.slice();for(let _=l.length-1;_>0;_--){let E=Math.floor(k()*(_+1)),p=l[_];l[_]=l[E],l[E]=p}return nt.fest.concat(l).map(function(_){let E=qu(hg(_),!0);E.el.classList.add("lw-versteckt"),E.text=_,E.id=null,E.hoch0=E.hoch;let p=null;return E.wo=function(){let P=E.id;return!P||P.lbl<.004?(p=null,E.zug=0,0):(E.ort.copy(P.ort),p===null&&(p=P.sx>=Mr||P.sx<-900,E.seite=u?0:p?1:-1,E.breit=0,u||(E.el.classList.toggle("lw-nach-rechts",p),E.el.classList.toggle("lw-nach-links",!p)),E.el.classList.remove("lw-plopp"),E.el.offsetWidth,E.el.classList.add("lw-plopp")),E.hoch=E.hoch0+(P.schieb||0),E.zug=P.zug||0,P.lbl*(P.dimm===void 0?1:P.dimm)*f(qr-8,qr-34,P.sy+E.hoch+12))},E})})(),Zu=()=>jd.find(l=>!l.id)||jd.find(l=>l.id.t>=1&&!l.id.zeigen&&l.id.lbl<.004)||jd.filter(l=>!l.id.zeigen&&l.id.lbl<.004&&!(l.id.t>0&&l.id.t<1)).sort((l,_)=>(l.id.seit||0)-(_.id.seit||0))[0];function Rx(l){if(l.schild)return!0;let _=Zu();return _?(_.id&&(_.id.schild=null,_.id.spruch=null),_.id=l,l.schild=_,l.spruch=_.text,!0):!1}Ut.forEach(function(l){if(!l.text)return;let _=qu(l.text,l.ab.x>0);if(!l.versteckt){_.wo=function(){return _.ort.copy(l.ort),l.sicht};return}_.el.classList.add("lw-versteckt");let E=null,p=!1;_.wo=function(){if(l.sicht<.004)return p=!1,0;p||(p=!0,_.el.innerHTML=hg(Tx()),_.breit=0),_.ort.copy(l.ort);let P=l.sx>=innerWidth/2;return P!==E&&(E=P,_.seite=P?1:-1,_.breit=0,u||(_.el.classList.toggle("lw-nach-rechts",P),_.el.classList.toggle("lw-nach-links",!P))),l.sicht}});let Mr=0,ra=0,ep=cr.find(l=>l.ort==="ideen")||null,fg=ep?ep.el.querySelector("h2"):null,qr=600,Cx=["funke","linie","loesungen"].map(l=>cr.find(_=>_.ort===l)).filter(Boolean).map(l=>({s:l,h2:l.el.querySelector("h2")})).filter(l=>l.h2);function Px(){let l=fg?fg.getBoundingClientRect().top-(ep.sicht<.5?innerHeight*.075:0):innerHeight*.74;Cx.forEach(_=>{_.s.sicht>.03&&(l=Math.min(l,_.h2.getBoundingClientRect().top))}),qr=l}function tp(l,_){let E=innerWidth,p=innerHeight;if(l.sx<-900)return!1;let P=l.schild||Zu(),X=(P&&(P.breit||P.el.offsetWidth)||230)*y(5.5/Math.max(.5,ct.uFokus.value-l.nah),.98,1.3);if(u)return(_?l.vz<.3||l.nah<.35||l.sy<172||l.sy>qr-60:l.vz<.1||l.sy<120||l.sy>qr-26)?!1:!(Math.abs(l.sy-19-ra)<32&&Math.abs(y(l.sx,X/2+10,E-X/2-10)-Mr)<X/2+22);if(_){if(l.vz<.3||l.nah<.38||l.sy<165||l.sy>Math.min(p*.69,qr-66))return!1}else if(l.vz<(l.vzMin===void 0?.1:l.vzMin)||l.sy<90||l.sy>qr-30||l.sx<8||l.sx>E-8)return!1;let Y=l.zeigen&&l.schild?l.schild.seite>0:l.sx>=Mr;if((Y?E-l.sx:l.sx)<13+X+(_?18:0))return!1;let te=Y?l.sx:l.sx-13-X,Q=Y?l.sx+13+X:l.sx;return!(Math.abs(l.sy-ra)<34&&Mr>te-26&&Mr<Q+26)}function Lx(l){let _=innerWidth;if(l.sx<-900||l.vz<-.2)return!1;if(u)return l.sy>=110&&l.sy<=qr-26&&l.sx>20&&l.sx<_-20;if(l.sy<80||l.sy>qr-30||l.sx<8||l.sx>_-8)return!1;let E=l.schild&&l.schild.breit||230;return(l.schild&&l.schild.seite>0?_-l.sx:l.sx)>=13+E*.9}let dg=new pi,np=S(),pg=S(),xc=S();function Ix(l){let _=vo;if(_<.05)return 1.5;pg.set(Lr.x/_,Lr.y/_,0),np.copy(l.weit).applyQuaternion(ol);let E=innerHeight/(2*Math.tan(It.fov*Math.PI/360)),p=ct.uFokus.value,P=Math.max(.01,np.length()),X=0;for(let Y=1;Y<=6;Y++){let te=Y*.25;dg.setFromAxisAngle(pg,_*te),xc.copy(np).applyQuaternion(dg);let Q=E/Math.max(1,p-xc.z),ve=Mr+xc.x*Q,de=ra-xc.y*Q;if(xc.z/P<.06||de<96||de>qr-36||ve<40||ve>innerWidth-40)break;X=te}return X}function Fx(l){let _=innerWidth;if(l.sx<-900||l.vz<.02||l.sy<140||l.sy>qr-56)return!1;if(u)return!0;let E=l.schild||Zu(),p=(E&&(E.breit||E.el.offsetWidth)||230)*1.06,P=l.sx>=Mr;if((P?_-l.sx:l.sx)<13+p+10)return!1;let X=P?l.sx:l.sx-13-p,Y=P?l.sx+13+p:l.sx;return!(Math.abs(l.sy-ra)<34&&Mr>X-26&&Mr<Y+26)}function Dx(l){let _=l.schild||Zu(),E=(_&&_.breit||230)*1.1,p=l.sx>=Mr,P=u?y(l.sx,E/2+10,innerWidth-E/2-10)-E/2:p?l.sx:l.sx-15-E,X=P+E+(u?0:15),Y=l.sy+(u?-19:0);for(let te=0;te<Ui.length;te++){let Q=Ut[Ui[te]];if(Q===l||!(Q.zeigen&&Q.t===0||Q.lbl>.02)||Q.sx<-900)continue;if(Math.abs(Q.sy-l.sy)<26&&Math.abs(Q.sx-l.sx)<70)return!1;let ve=Q.schild;if(!ve)continue;let de=(ve.breit||230)*(ve.k||1)/2,ge=ve.da?ve.x:Q.sx+(ve.seite||0)*(de+13),ke=ve.da?ve.y:Q.sy;if(Math.abs(ke-Y)<42&&P<ge+de+16&&X>ge-de-16)return!1}return!0}function mg(l){let _=l.schild;if(!_||l.sx<-900)return 0;let E=(_.breit||230)*(_.k||1)/2,p=(_.seite||0)*(E+(_.luft||13));for(let P=0;P<Ui.length;P++){let X=Ut[Ui[P]];if(X===l||!(X.lbl>.03)||!X.schild||!X.schild.da)continue;let Y=X.schild,te=Y.breit*(Y.k||1)/2;for(let Q=1;Q<=5;Q++){let ve=Q/6,de=l.sx+(Mr-l.sx)*ve+p,ge=l.sy+(ra-l.sy)*ve+(_.hoch||0);if(Math.abs(de-Y.x)<E+te+10&&Math.abs(ge-Y.y)<30)return 0}}return 1}lo.forEach(function(l,_){let E=qu(l.text,l.seite>0),p=ht(_),P=_===0,X=_===bt-1;E.el.classList.add("lw-antwort","lw-zufluss"),l.schild=E,u?(E.randX=l.seite,E.hoch=-34,E.el.classList.add(l.seite>0?"lw-rand-rechts":"lw-rand-links")):(E.luft=6,E.hoch=2),E.wo=function(){let Y=ct.uFront.value,te=Y-p;return!(Un>Z.zuend)||te<-St-yt||te>1.6?0:(E.ort.copy(l.p[0]),u?(P?f(-St+.05,-St+.3,te):f(-yt-.02,-yt+.08,te))*(1-(X?f(.25,.5,te):f(-.08,.02,te))):f(-St,-St+.28,te)*(1-f(.9,1.3,te)))}});let zx=1.9,gg=.14,Ux=.96,kx=2.2,vg=.995,ip=l=>vg-sg-l*Sx,xg=-9,yg=0;function Nx(l,_,E){let p=Math.tan(It.fov*Math.PI/360),P=y(E,oe,En);ug(P,fc),It.getWorldDirection(xs);let X=2*Math.max(.5,Xi.copy(fc).sub(It.position).dot(xs))*p/innerHeight,Y=1-f(fe+.9,Ae-.45,P);fc.x+=Is*20*X*Y*mo,fc.y-=ta*12*X*Y*mo,xi.copy(fc),yi.copy(xi).project(It),Mr=(yi.x*.5+.5)*innerWidth,ra=(-yi.y*.5+.5)*innerHeight;let te=Jo.material.uniforms,Q=1,ve=0,de=2.4,ge=_*.045/Z.auftakt,ke=Math.exp(-Math.pow((ge-.036)/.0055,2));ig<.034&&ge>=.034&&ge<.05&&Si>0&&(hn.ereignis("zuenden"),Vu=Gt,Wd=Gt*7.31%1),ig=ge,ge<.05?(Q=f(.031,.037,ge),ve=0,de=2.4,Hu&&(Hu.style.opacity=(1-f(.016,.025,ge)).toFixed(3)),al&&(al.style.setProperty("--lw-weg",f(.004,.026,ge).toFixed(3)),al.style.setProperty("--lw-fort",f(.002,.012,ge).toFixed(3))),Xd=!1):Xd||(Xd=!0,Hu&&(Hu.style.opacity="0"),al&&(al.style.setProperty("--lw-weg","1"),al.style.setProperty("--lw-fort","1")));let He=(E-fe)/(Ae-fe),Qe=me(_),$e=Qe>0&&_<xe;Kd=He;let pe=!$e&&_>=xe?Wi:0,st=0,on=0,Ct=0,et=!1;{let tn=y((_-Z.ring[0])/(Z.ring[1]-Z.ring[0]),0,1);xo=1-(1-tn)*(1-tn)*(1-tn)}{let tn=y((_-Z.eng[0])/(Z.zuend-Z.eng[0]),0,1);Zi=tn*tn*(.55+.45*tn)}if(ys=f(Z.zuend-.003,Z.zuend+.0015,_),Wu=(Yo+(bi-Yo)*Math.pow(1-Zi,1.25))*(.1+.9*xo),$e){let tn=ct.uZug.value*.18/(Ae-fe),nn=f(.03,.4,Math.abs(ct.uZug.value)),An=f(.3,1,Qe)*(1-f(xe-.0035,xe-4e-4,_));go=f(wu[0],wu[1],He)*(1-f(wu[2],wu[3],He));{let Nn=Da?Ia-Ym:0,De=Da?Fa-$m:0;Ym=Ia,$m=Fa;let U=Math.abs(Nn)<.4&&Math.abs(De)<.4?1:0,Te=1-Math.exp(-l*5),je=Math.max(l,.008),kn=1-Math.exp(-l*9);mc+=(Ia-mc)*kn,gc+=(Fa-gc)*kn;let cn=Math.max(Math.abs(mc),Math.abs(gc)),$n=Math.hypot(mc,gc)||1,Vt=zx*Math.pow(y((cn-gg)/(Ux-gg),0,1),kx)*mo*(Bd?1:0),oi=(-(Nn/je)*1.35*U-mc/$n*Vt-oc*1+(u?.3:.03))*An,Ci=(-(De/je)*1.35*U-gc/$n*Vt-y(Si*22,-.5,.5)*An*(1-f(.45,.62,He)))*An;Lr.x+=(Ci-Lr.x)*Te,Lr.y+=(oi-Lr.y)*Te;{let zn=Math.hypot(Lr.x,Lr.y);zn>3.4&&Lr.multiplyScalar(3.4/zn)}let wi=Math.hypot(Lr.x,Lr.y);wi>1e-5&&(jm.set(Lr.x/wi,Lr.y/wi,0),eg.setFromAxisAngle(jm,wi*l),ol.premultiply(eg).normalize(),Jm+=wi*l),vo=wi}It.getWorldDirection(xs),Qm.copy(It.position).sub(xi).normalize(),Jd.set(0,-E,0),ag.copy(lg).invert().premultiply(Na),lg.copy(Na);let Wt=co;for(let Nn=0;Nn<Wi;Nn++){let De=Ut[Nn],U=y((He-(De.g-De.reise))/De.reise,0,1);U>0&&!De.los&&(De.flugMit=!!(De.zeigen&&De.schild));let Te=U>0&&De.flugMit,je=Te?U*(.55+.45*U):U*U*(.3+.7*U);if(De.eFlug=je,U>0&&U<1){(De.eAlt===null||De.eAlt===void 0)&&(De.eAlt=je,De.ev=0,De.bew=0);let zn=(je-De.eAlt)/Math.max(l,.001),ri=Math.sign(De.ev)*f(.05,.25,Math.abs(De.ev));De.eAlt=je,De.ev+=(zn-De.ev)*(1-Math.exp(-l*6)),De.bew+=(ri-De.bew)*(1-Math.exp(-l*(ri*De.bew>=0&&Math.abs(ri)>Math.abs(De.bew)?7:4.5)))}else De.eAlt=null,De.ev=0,De.bew=0;let kn=f(De.geb,De.geb+.26,Qe);De.eb=kn;let cn=.8+.2*Math.sin(Gt*(.45+De.k%.9)+De.k)+.55*Math.pow(Math.max(0,Math.sin(Gt*(.11+De.k*7.7%.09)+De.k*3.1)),60),$n=kn*(1-f(.88,1,U)),Vt=.024*(1-je);if(Ua.copy(De.heim),!De.text||De.versteckt){yi.copy(xi).addScaledVector(De.weit,1+.6*(1-kn)*(1-kn)),Ua.lerp(yi,go);let zn=De.weit.dot(Qm),ri=zn/Math.max(.01,De.weit.length());De.dvz=(De.dvz||0)+((ri-(De.vz||0))/Math.max(l,.001)-(De.dvz||0))*(1-Math.exp(-l*4)),De.vz=ri,De.nah=zn}if(U>0){if(De.los||(De.los=S().copy(Ua),De.tVor=U,De.tBew=Gt,U<.7&&(De.flugMit||De.hell>1.2)&&(De.schweif=jv())),U>De.tVor+1e-6&&(De.tBew=Gt),Te){let zn=f(0,.4,U)*y((U-De.tVor)/Math.max(l,.001)/.25,0,1);zn>.001&&(og.identity().slerp(ag,zn),De.los.sub(Jd).applyQuaternion(og).add(Jd))}De.tVor=U,Ua.copy(De.los)}else De.los=null,De.flugMit=!1;if((U<=0||U>=1)&&De.schweif>=0){let zn=De.schweif*(ts+1)*2;for(let ri=0;ri<(ts+1)*2;ri++)Wt.aa[zn+ri]=0;fm(De)}De.t=U;let oi=Math.exp(-Math.max(0,Gt-De.klick)*1.6),Ci=y(U-tn/De.reise,0,1);De.ort.set(Ua.x+Math.sin(Gt*.33+De.k)*Vt,Ua.y+Math.sin(Gt*.29+De.k*1.7)*Vt,Ua.z).lerp(xi,je);{let zn=Te?Ci*(.55+.45*Ci):Ci*Ci*(.3+.7*Ci);Xi.copy(Ua).lerp(xi,zn)}if(De.schweif>=0&&De.los){let zn=Math.abs(De.bew||0),ri=(De.bew||0)<0,rn=(Te?.24:.17)*f(0,.7,zn),we=$n*f(0,.09,U)*(1-f(.8,.97,U))*(Te?.62:.2*Math.min(1.5,De.hell))*f(0,.45,zn),Re=(Te?7.5:4.2)*(u?.8:1);sa.copy(xi).sub(De.los).normalize();for(let Ce=0;Ce<=ts;Ce++){let Mn=(De.schweif*(ts+1)+Ce)*2,Jn=Ce*rn/ts,Yi=ri?Math.min(1,je+Jn):Math.max(0,je-Jn);yi.copy(De.los).lerp(xi,Yi),Wt.pos.set([yi.x,yi.y,yi.z,yi.x,yi.y,yi.z],Mn*3),Wt.tan.set([sa.x,sa.y,sa.z,sa.x,sa.y,sa.z],Mn*3),Wt.aa[Mn]=Wt.aa[Mn+1]=(ri?je+Jn<1:je>Jn)?we:0,Wt.bb[Mn]=Wt.bb[Mn+1]=Re*(1-.82*Ce/ts)}et=!0}$n>.05?(yi.copy(De.ort).project(It),De.sx=(yi.x*.5+.5)*innerWidth,De.sy=(-yi.y*.5+.5)*innerHeight):De.sx=-999,De.hov=De.lbl,dm.set([De.ort.x,De.ort.y,De.ort.z,Xi.x,Xi.y,Xi.z],Nn*6);let wi=De.schweif>=0&&U>0?f(0,.12,U)*f(0,.5,Math.abs(De.bew||0)):0;Md[Nn*2]=$n*De.hell*(cn+1.3*je)*(1+1.4*De.hov+2.2*oi+(Te?.9:.5)*wi),Md[Nn*2+1]=$n*De.hell*(U>0&&U<1?1:0)*nn*(De.schweif>=0?.35:1),Eu[Nn*2]=De.gr*(1+.6*De.hov+.9*oi+(Te?.35:.15)*wi),bd[Nn*2]=bd[Nn*2+1]=Math.min(1,De.hov*1.6+(Te?1:0)),De.sicht=De.versteckt?De.hov*$n:f(De.auf,De.auf+.07,He)*(1-f(.55,.92,U)),pe+=f(0,.028,He-De.g);{let zn=(He-De.g)/.06;zn>0&&zn<1&&(st+=Math.sin(zn*Math.PI)*(1-zn))}He>=De.g&&on++,U>=.94&&Ct++}st=Math.min(st,1.1),cl+=(st-cl)*(1-Math.exp(-l*5)),st=cl;{let Nn=u?2:6,De=1-Math.exp(-l*7),U=He>rg,Te=innerWidth,je=vo<.5,kn=je?1.5:.7;Px(),He<rg-.02&&Ut.forEach(rn=>{rn.fin=!1}),Ui.forEach(rn=>{let we=Ut[rn];we.t>=.985?we.zeigen&&(we.zeigen=!1,we.sperre=Gt+2):we.t>0&&we.t<.9&&Si<0&&we.flugMit&&!we.zeigen&&we.schild&&we.schild.id===we?(we.zeigen=!0,we.seit=Gt,we.dimm=1):we.zeigen&&we.t===0&&!(U&&we.fin?we.sx>0&&we.sx<Te&&we.sy>60&&we.sy<qr-24&&we.vz>-.3:Gt-we.seit<kn?Lx(we):tp(we,!1))&&(we.zeigen=!1,we.fin=!1,we.sperre=Gt+1.2)}),He<ll-.02&&(ll=-9);let cn=-1,$n=9;for(let rn=0;rn<Wi;rn++){let we=Ut[rn],Re=we.g-we.reise;we.t===0&&Re>He&&Re<$n&&($n=Re,cn=rn)}let Vt=(rn,we)=>mg(Ut[we])-mg(Ut[rn])||Ut[rn].seit-Ut[we].seit,oi=rn=>!Ui.some(we=>Ut[we].fin&&Ut[we].finPlatz===rn&&(Ut[we].zeigen||Ut[we].t>0&&Ut[we].t<1));if(U){let rn=Ui.filter(we=>{let Re=Ut[we];return Re.zeigen&&Re.t===0&&!Re.fin}).sort(Vt);for(let we=rn.length-1;we>=0;we--){let Re=Ut[rn[we]],Ce=0;for(;Ce<Nn&&!(oi(Ce)&&ip(Ce)>=He+.003);)Ce++;let Mn=Ce<Nn?ip(Ce):He+.003,Jn=Math.min(sg,vg-Mn);if(Jn<.03){Re.zeigen=!1;continue}Re.g=Mn+Jn,Re.reise=Jn,Re.fin=!0,Re.finPlatz=Ce<Nn?Ce:-1}}else if(cn>=0&&!Ut[cn].zeigen&&$n-He<.03&&Si>0&&$n-ll>.055){let rn=Ui.filter(Re=>Ut[Re].t>0&&Ut[Re].t<.985&&Ut[Re].flugMit&&Ut[Re].schild).map(Re=>Ut[Re].schild.seite),we=Ui.filter(Re=>{let Ce=Ut[Re];return Ce.zeigen&&Ce.t===0&&Ce.lbl>.5&&Gt-Ce.seit>.9&&(u?!rn.length:rn.indexOf(Ce.schild.seite)<0)}).sort(Vt)[0];if(we!==void 0){let Re=Ut[cn],Ce=Ut[we];[Re.g,Ce.g]=[Ce.g,Re.g],[Re.reise,Ce.reise]=[Ce.reise,Re.reise],Ce.reise=.17,Ce.g=$n+.17,ll=$n}}let Ci=Ui.filter(rn=>{let we=Ut[rn];return we.zeigen&&we.t===0||we.lbl>.02&&(!u||we.t===0)}).length,wi=je?Qe<.95?.4:.22:.14,zn=!U;if(U)for(let rn=0;rn<Nn;rn++)oi(rn)&&ip(rn)>=He+.03&&(zn=!0);let ri=U&&!zn&&Ci<2;if(ri&&(zn=!0),Ci<Nn&&zn&&Qe>.2&&Gt-Qd>wi){let rn=Ui.filter(we=>{let Re=Ut[we];return!Re.zeigen&&Re.t===0&&Re.eb>.55&&!(Re.sperre>Gt)&&(U&&!ri||Re.g-Re.reise-He>(ri?.015:.035))&&(je?tp(Re,!0):Fx(Re)&&(Re.dauer=Ix(Re))>=(Ci<2?.5:.75))}).sort((we,Re)=>je?Ut[Re].nah-Ut[we].nah:Ut[Re].dauer-Ut[we].dauer||Ut[Re].nah-Ut[we].nah);for(let we=0;we<rn.length&&Ci<Nn&&Gt-Qd>wi;we++){let Re=Ut[rn[we]];if(Dx(Re)&&Rx(Re)&&(Re.zeigen=!0,Re.seit=Gt,Re.schieb=0,Re.dimm=1,Re.fin=ri,Re.finPlatz=-1,Re.vzMin=je?.1:-.02,Ci++,Qd=Gt,vo>.2&&Gt-xg>.28&&(xg=Gt,hn.ereignis("tipp",rn[we])),!U)){let Ce=null;for(let Mn=0;Mn<Wi;Mn++){let Jn=Ut[Mn];!Jn.zeigen&&Jn.t===0&&(!Ce||Jn.g-Jn.reise>Ce.g-Ce.reise)&&(Ce=Jn)}Ce&&Ce.g-Ce.reise>Re.g-Re.reise&&([Re.g,Ce.g]=[Ce.g,Re.g],[Re.reise,Ce.reise]=[Ce.reise,Re.reise])}}}Ut.forEach(rn=>{rn.vorn=0}),Ui.forEach(rn=>{let we=Ut[rn];we.dimmZ=1,we.schiebZ=0});{let rn=Ui.filter(we=>Ut[we].lbl>.03&&Ut[we].schild&&Ut[we].schild.da);rn.forEach(we=>{let Re=Ut[we],Ce=Re.schild,Mn=Ce.breit*(Ce.k||1)/2+14,Jn=11*(Ce.k||1)+14;Math.abs(Mr-Ce.x)<Mn&&Math.abs(ra-Ce.y)<Jn&&(Re.dimmZ=0,Re.t>0&&(Re.wegF=!0))});for(let we=0;we<rn.length;we++)for(let Re=we+1;Re<rn.length;Re++){let Ce=Ut[rn[we]],Mn=Ut[rn[Re]],Jn=Ce.schild,Yi=Mn.schild,un=Jn.y-(Ce.schieb||0),Ft=Yi.y-(Mn.schieb||0),Yt=Ce.t>0&&Gt-(Ce.tBew||-9)<.4,Ge=Mn.t>0&&Gt-(Mn.tBew||-9)<.4,Ze=Yt||Ge;if(Math.abs(Jn.x-Yi.x)>(Jn.breit*(Jn.k||1)+Yi.breit*(Yi.k||1))/2+(Ze?34:12)||Math.abs(un-Ft)>=(Ze?62:44))continue;if(Ze){(Yt&&Ge?Ce.t>Mn.t?Ce:Mn:Yt?Mn:Ce).dimmZ=0;continue}let ze=(44-Math.abs(un-Ft))/2,it=un<=Ft?Ce:Mn,Tt=it===Ce?Mn:Ce;if(it.schiebZ-=ze,Tt.schiebZ+=ze,Math.abs(Jn.y-Yi.y)<(je?21:34)&&Math.abs(Jn.x-Yi.x)<(Jn.breit*(Jn.k||1)+Yi.breit*(Yi.k||1))/2+(je?-4:10)){let at=Ce.seit>Mn.seit?Ce:Mn;at.dimmZ=0,je||(at.dimm=Math.min(at.dimm===void 0?1:at.dimm,.5))}}Ui.forEach(we=>{let Re=Ut[we];Re.t>0&&Re.wegF?Re.dimmZ=0:Re.t===0&&(Re.wegF=!1)})}dc=0,Ui.forEach(rn=>{let we=Ut[rn];we.dimm=(we.dimm===void 0?1:we.dimm)+(we.dimmZ-(we.dimm===void 0?1:we.dimm))*(1-Math.exp(-l*(we.dimmZ<we.dimm?15:9))),we.schieb=(we.schieb||0)+(we.schiebZ-(we.schieb||0))*(1-Math.exp(-l*5));let Re=we.zeigen?(we.t>0?1:we.fin?f(-.35,-.05,we.vz):f(we.vzMin===void 0?.1:we.vzMin,(we.vzMin===void 0?.1:we.vzMin)+.2,we.vz))*f(.3,.7,go):0;if(we.lbl+=(Re-we.lbl)*De,we.t>0){let Ce=we.sx>-900?Math.hypot(we.sx-Mr,we.sy-ra):0;(we.d0===null||we.d0===void 0)&&(we.d0=Math.max(Ce,40));let Mn=Math.min(f(.08,.26,Ce/we.d0),f(22,58,Ce))*(1-f(.9,.975,we.t));Mn*=1-f(.15,.5,Xi.copy(we.ort).distanceTo(It.position)-xi.distanceTo(It.position)),we.lbl=Math.min(we.lbl,Mn),we.zug=1-Mn}else we.d0=null,we.zug=0;we.vorn=we.lbl,we.zeigen&&we.t>0&&(we.mit=!0),we.mit&&we.t<.985&&(dc=Math.max(dc,f(.8,.985,we.t))),we.mit&&we.t>=.95?(we.mit=!1,Si>0&&!we.wTon&&(we.wTon=!0,Zd=Gt,hn.ereignis("wunsch",rn))):we.t===0&&(we.mit=!1,we.wTon=!1)})}ns.attributes.position.needsUpdate=!0,ns.attributes.aA.needsUpdate=!0,ns.attributes.aG.needsUpdate=!0,ns.attributes.aS.needsUpdate=!0,Sd.striche.material.uniforms.uStrich.value=nn,(et||Wt.m.visible)&&["position","aTan","aA","aB"].forEach(Nn=>{Wt.g.attributes[Nn].needsUpdate=!0}),Wt.m.visible=et,Ct>Gu&&Gu>=0&&Si>0&&Gt-tg>.075&&(tg=Gt,hn.ereignis("idee",Ct/Wi)),Gu=Ct}else Gu=He<=-.02?0:Wi,go=0,Mx=-1,ll=-9,dc=0,vo=0,Lr.set(0,0,0),cl*=Math.exp(-l*1.6),_<xe&&(cl=0),st=cl,co.m.visible&&(co.m.visible=!1,co.aa.fill(0),Ut.forEach(fm)),Ui.forEach(tn=>{let nn=Ut[tn];nn.zeigen=!1,nn.lbl=0,nn.mit=!1,nn.zug=0});Sd.punkte.visible=Sd.striche.visible=$e;{let tn=$e&&go>.5&&!u;tn!==cg&&(cg=tn,i.classList.toggle("lw-o-wolke",tn))}yo!==null&&yo<Z.ring[0]&&_>=Z.ring[0]&&_<Z.eng[0]&&Si>0&&(Yd=Gt,hn.ereignis("ring")),yo!==null&&yo<Z.eng[0]+.003&&_>=Z.eng[0]+.003&&Si>0&&hn.ereignis("enger"),yo!==null&&yo<Z.zuend&&_>=Z.zuend&&Si>0&&(Us=Gt,ct.uWelle0.value.set(pc.x,pc.y,pc.z,Gt),hn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),yo=_;let ft=Gt-Us,Nt=Us>0&&ft>=0&&ft<4,_t=Nt?(1-Math.exp(-ft*30))*Math.exp(-ft*3):0,Se=Gt-Yd,ln=Yd>0&&Se>=0&&Se<3&&_<Z.zuend?(1-Math.exp(-Se*20))*Math.exp(-Se*2.4):0,Rt=zi.material.uniforms;zi.visible=xo>.002&&ys<1&&_<Z.zuend+.004,zi.visible&&(zi.position.copy(xi),Rt.uR.value=Wu,Rt.uB.value=(u?.019:.0165)*(1-.4*Zi)+.005,Rt.uA.value=f(0,.22,xo)*(.8+2*Zi*Zi+.55*ln)*(1-ys),Rt.uEng.value=Zi,Rt.uInnen.value=.1*xo+1.25*Math.pow(Zi,1.5));let Rn=Js.material.uniforms;if(Js.visible=Nt||Zi>.02&&ys<1,Js.visible){let tn=Nt?pc:xi,nn=2*Math.max(.5,Xi.copy(tn).sub(It.position).dot(xs))*p/innerHeight;Js.position.copy(tn),Rn.uPx.value=u?620:900,Js.scale.setScalar(Rn.uPx.value*nn),Rn.uA.value=Nt?ft:-1,Rn.uEng.value=Zi*Zi*(1-ys)}if(Qs.visible=Nt&&ft<1,Qs.visible){let tn=Qs.material.uniforms;Qs.position.copy(pc),tn.uR.value=.1+(u?2.4:3.2)*(1-Math.exp(-ft*4.5)),tn.uB.value=.012+.03*ft,tn.uA.value=Math.exp(-ft*5.5)*.55*(1-Math.exp(-ft*40))}let Ke=es.material.uniforms,yn=_>Z.zuend,mn=0,ei=-1,gn=0,_n=0;if(a&&($d+=((ka===null?0:(E-ka)/Math.max(l,.004))-$d)*(1-Math.exp(-l*9))),lo.forEach(function(tn,nn){let An=ht(nn),Wt=yn?y((E-(An-St))/St,0,1):0;tn.z.set(Wt*Wt*(3-2*Wt)*.55+Wt*.45,f(An+.05,An+1.05,E),f(An-St+.3,An-.2,E)*(1-f(An+.9,An+2.7,E)),yn?f(An-St,An-St+.32,E):0);let Nn=a?An-(tn.vor||0):An,De=yn?f(Nn,Nn+.32,E):0;if(mn+=De,a){if(E<Nn-.3||!yn)tn.tonDa=!1,tn.blitzZeit=-99,tn.tAn=-99;else if(!tn.tonDa)if(ka!==null&&ka<Nn&&Si>0){let $n=Math.min($d,(E-ka)/Math.max(l,.004)*1.5),Vt=E>=Nn?0:$n>1e-4?(Nn-E)/$n:9;if(Vt<.11){let oi=hn.muendung?hn.muendung(nn,Vt):null;(oi!==null||Vt===0)&&(tn.tonDa=!0,tn.blitzZeit=Gt+(oi||0),tn.tAn=-99)}}else E>=Nn&&(tn.tonDa=!0)}else ka!==null&&ka<An&&E>=An&&Si>0&&yn?(tn.blitzZeit=Gt,tn.tAn=-99,hn.ereignis("muendung",nn)):E<An-.05&&(tn.blitzZeit=-99,tn.tAn=-99);let U=Gt-tn.blitzZeit,Te=tn.blitzZeit>0&&U>=0&&U<4,je=Te?Math.exp(-U*2.1)*(1-Math.exp(-U*16)):0,kn=a&&tn.pT?-tn.pT.y:An-We,cn=Te?kn+U*2.6:99;if(tn.blitz=yn?.45*Math.exp(-Math.pow((E-Nn)/.38,2))+.9*je:0,Te&&cn>=E-.05&&tn.tAn<0&&(tn.tAn=Gt),Ke.uKom.value[nn].set(kn,De,cn,Te?Math.exp(-U*.9)*(1-Math.exp(-U*25))*(1-f(E-.1,E+.3,cn))*1.1:0),tn.tAn>0){let $n=Gt-tn.tAn;$n<2.5&&(_n=Math.max(_n,(1-Math.exp(-$n*14))*Math.exp(-$n*2.4)))}tn.blitz>gn&&(gn=tn.blitz,ei=nn)}),ka=E,Jv.visible=yn&&E>ht(0)-St-.05&&E<ht(bt-1)+2.8,$l.visible=gn>.01,$l.visible){let tn=lo[ei],nn=a&&tn.pT?tn.pT:tn.p[3],An=$l.material.uniforms,Wt=2*Math.max(.5,Xi.copy(nn).sub(It.position).dot(xs))*p/innerHeight;An.uStark.value=Math.min(.9,.75*gn),An.uUnruhe.value=.15,An.uGlimm.value=0,An.uSplit.value.set(9,0),An.uBunt.value=0,An.uWeich.value=1,Ed($l,nn,1.4+1.4*gn,(15+26*gn)*(u?.7:1),Wt)}let ni=2*Math.max(.5,Math.hypot(It.position.x,It.position.z))*p/innerHeight;es.visible=_>=Z.zuend-.001&&E>Be+.005&&E<30,es.visible&&(Ke.uKern.value=(u?1.3:1.55)*ni,Ke.uEnde.value=E,Ke.uAn.value=1,Ke.uZuend.value=Nt?Math.exp(-ft*5)*.6:0,Ke.uBreit.value=Math.min(1.8,((Ke.uKern.value*(1+bt*Ke.uSchritt.value)*2.7+2*ni)*2+4*ni)*2.8*3.4));let _i=pe/Wi,Sr=f(Be,ut,E),wr=1-f(.5,.9,_i),ii=Math.abs(Si);qd-=l,(qd<=0||ii>.02&&ng<=.02&&Gt-Vu>.7)&&wr>0&&Q>.9&&(Vu=Gt,Wd=Gt*7.31%1,qd=3+Gt*3.7%1*1.4),ng=ii;let Ir=Gt-Vu;te.uSplit.value.set(wr>0?Ir:9,Wd);let Ki=Gt-Zd,en=Math.max(dc,Ki>=0&&Ki<3.5?Math.exp(-Ki*2.3):0)*1.45;te.uGlimm.value=(Math.exp(-Ir*5)*.55+Math.min(.6,ii*7))*(.35+.65*wr)+st*.7+ct.uPuls.value*.5+ke*1.4+en*1.05+ln*.9+Zi*Zi*(1-ys)*.8+_t*1.2+_n*.9,te.uGlimm.value+=.7*f(.92,1,_i)*(1-ys),te.uUnruhe.value=(1-.62*_i)*(1-.5*Sr)+Zi*(1-ys)*.5,te.uFlach.value=ve,te.uStark.value=Q*(1-f(-.2,4,E)*.85);let Fr=f(Z.zuend-.0015,Z.zuend+.0025,_),Xr=1-.5*Math.pow(Zi,1.4),ki=f(.92,1,_i)*(1-Fr),_s=(ge<.05?de:2.4+4.6*_i+.6*Sr+st*.9)*(1+.9*ke+.36*en+.3*ln+.25*_n),Ri=(13+37*_i+14*Sr)*(1+st*.12+1.5*ke+.42*en+.3*ln+.18*_n)*(u?.65:1)*Xr*(1+.3*ki),Ns=(2.2+.22*mn)*(1+.35*_n)*(u?.85:1),$t=(13+1.6*mn)*(1+.45*_n+.35*_t)*(u?.75:1);Ed(Jo,xi,_s+(Ns-_s)*Fr,Ri+($t-Ri)*Fr,X),Jo.visible=te.uStark.value>.002,te.uWarm.value=f(0,.3,_i)*(1-Fr)*(1-.6*Zi),ct.uFunkeL.value.set(xi.x,xi.y,xi.z,te.uStark.value*(.6+.9*_i+.5*ln+.5*Zi*(1-ys)+1.6*_t+.6*_n)),ct.uRingL.value.set(xi.x,xi.y,xi.z,Wu),ct.uRingHell.value=zi.visible?f(0,.5,xo)*(.35+2*Zi)*(1-ys):0,ct.uStrahlL.value.set(Be,E,es.visible?(.42+.085*mn)*(1+1.5*_t):0,Ke.uKern.value*(1+Ke.uSchritt.value*mn)*2.7+2*ni),yg=mn}Ln.forEach(function(l){let _=l.b/2+.04,E=l.h/2+.04,p=[],P=[];[[0,E,_,E,0,.25],[_,E,_,-E,.25,.7],[_,-E,0,-E,.7,1]].forEach(te=>{[1,-1].forEach(Q=>{p.push(te[0]*Q,te[1],0,te[2]*Q,te[3],0),P.push(te[4],te[5])})});let X=new ti;X.setAttribute("position",new ui(p,3)),X.setAttribute("aL",new ui(P,1));let Y=new _a(X,jl.material.clone());Y.renderOrder=16,Y.frustumCulled=!1,l.gruppe.add(Y),l.rahmen=Y.material.uniforms});let _g=nt.farben.map(function(l,_){let E=hc("<b>"+l[0]+"</b><i>"+l[1]+"</i>","lw-farbe");E.fest=!0,E.platz=E.el.querySelector("i"),E.platzA=-1,E.sicht=0;let p={};return j(qn(_)).getRGB(p,Mi),E.el.style.setProperty("--lw-f","rgb("+[p.r,p.g,p.b].map(P=>Math.round((P*.42+.58)*255)).join(",")+")"),E.wo=function(){return E.sicht},E}),ul=[],rp=[],Mg=new Float32Array(qe),sp=new Float32Array(qe),ap=S(),Ku=S(),yi=S(),sa=S();for(let l=0;l<qe;l++)ul.push(S()),rp.push({x:0,y:0,w:0});let yc=new ti,bg=new Float32Array(qe*6),op=new Float32Array(qe*2);yc.setAttribute("position",new sn(bg,3).setUsage(us)),yc.setAttribute("aA",new sn(op,1).setUsage(us));let Yu=new _a(yc,new dn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},Bt)));Yu.frustumCulled=!1,Yu.renderOrder=5,Xt.add(Yu);let lp=-1,Sg=0,$u=1.4,Ju=null;function wg(){let l=Math.tan(nl*Math.PI/360),_=It.aspect<.8;!Ju&&Pa&&(Ju=Pa.closest(".lw-text"));let E=Ju?Ju.offsetTop:0;return(E>20?1-2*Math.max(_?120:96,E-(_?26:58))/innerHeight:_?.7:.53)*6.2*l}function Bx(l,_){let E=Math.tan(It.fov*Math.PI/360),[p,P]=Ln,X=Gi,Y=_>4.7&&_<P.oben_s-3||!!X&&_>P.unten_s+4.6&&_<X.oben_s-2.4,te=pt&&!u?f(ee+.62,ee+.9,_)*(1-f(ee+1.9,ee+2.3,_)):0;if(Y){It.getWorldDirection(xs),ap.setFromMatrixColumn(It.matrixWorld,0),Ku.setFromMatrixColumn(It.matrixWorld,1);let ge=0;for(let Qe=0;Qe<qe;Qe++){let $e=rp[Qe];Ys(Qe,_,ps,ul[Qe],sa),$e.w=2*Math.max(.5,Xi.copy(ul[Qe]).sub(It.position).dot(xs))*E/innerHeight,Xi.copy(ul[Qe]).project(It),$e.x=(Xi.x*.5+.5)*innerWidth,$e.y=(-Xi.y*.5+.5)*innerHeight,ge=Math.max(ge,$e.y),Ys(Qe,_+.85,ps,yi,sa),yi.project(It),Mg[Qe]=(yi.x*.5+.5)*innerWidth}let ke=ge+(u?46:70);for(let Qe=0;Qe<qe;Qe++)sp[Qe]=y(Mg[Qe],70,innerWidth-70);let He=1-f(ee+2.6,ee+4.2,_);for(let Qe=0;Qe<qe;Qe++){let $e=_g[Qe],pe=rp[Qe],st=wt(Qe),on=u?4.9+.5*Qe:5+.29*Qe,Ct,et;if(u)Ct=f(st-.83,st-.63,_)*(Qe<qe-1?1-f(st-.05,st+.13,_):1-f(st+.35,st+.7,_)),et=f(st-.83,st-.63,_);else{Ct=f(st-.95,st-.45,_)*He,et=f(st-.4,st-.15,_)*(Qe<qe-1?1-f(st+Tn-.65,st+Tn-.42,_):pt?1-f(ee+.3,ee+.5,_):1)*(1-f(ee+1.6,ee+2.6,_)),et=Math.max(et,te);let Se=y(Math.round((_-lt)/Tn),0,qe-1),ln=f(lt-1.2,lt-.7,_)*(1-f(ee+(pt?.3:.4),ee+(pt?.7:1.2),_));Qe!==Se&&(Ct*=1-.55*ln)}let ft=Qe===p.leit?p:P,Nt=Qe===p.leit?f(Cr+.05,Cr+1.05,_)*(1-f(p.oben_s-3.9,p.oben_s-2.7,_)):Qe===P.leit?f(p.unten_s+5.2,p.unten_s+6.2,_)*(1-f(P.oben_s-3.9,P.oben_s-2.7,_)):0;if(X&&Qe===X.leit){let Se=f(P.unten_s+5.2,P.unten_s+6.2,_)*(1-f(X.oben_s-3.9,X.oben_s-2.7,_));Se>Nt&&(Nt=Se,ft=X)}Ct=Math.max(Ct,Nt),et=Math.max(et,f(.5,1,Nt));{let Se=Nt>.02?ft.leitText:pt&&(u||_>ee+.56)?pt[Qe]:nt.farben[Qe][1];$e.platz.textContent!==Se&&($e.el.classList.toggle("lw-leit",Nt>.02),$e.el.classList.toggle("lw-konz",!!pt&&Se===pt[Qe]),$e.platz.textContent=Se,$e.breit=Math.max($e.el.offsetWidth,$e.platz.offsetWidth)+8||0)}$e.sicht=Ct,$e.ort.copy(ul[Qe]).addScaledVector(ap,(sp[Qe]-pe.x)*pe.w).addScaledVector(Ku,(pe.y-ke)*pe.w),Math.abs(et-$e.platzA)>.004&&($e.platzA=et,$e.platz.style.opacity=et.toFixed(3));let _t=(ke-15-pe.y-10)/Math.max(1,ke-pe.y);Xi.copy(ul[Qe]).addScaledVector(Ku,-10*pe.w),yi.copy(Xi).addScaledVector(ap,(sp[Qe]-pe.x)*pe.w*_t).addScaledVector(Ku,-(ke-15-pe.y-10)*pe.w),bg.set([Xi.x,Xi.y,Xi.z,yi.x,yi.y,yi.z],Qe*6),op[Qe*2]=Ct*.22,op[Qe*2+1]=Ct*.8}yc.attributes.position.needsUpdate=!0,yc.attributes.aA.needsUpdate=!0}else for(let ge=0;ge<qe;ge++)_g[ge].sicht=0;Yu.visible=!1;let Q=y(Math.floor((_-lt)/Tn)+1,0,qe);Q>lp&&lp>=0&&Si>0&&Gt-Sg>.09&&(Sg=Gt,hn.ereignis("bahn",Q-1)),lp=Q;let ve=f(Xe-1.5,Xe+1.2,_),de=Tu.material.uniforms;if(Tu.visible=ve>.001,Tu.visible){It.getWorldDirection(xs);let ge=2*Math.max(.5,Xi.copy(mm).sub(It.position).dot(xs))*E/innerHeight;$u+=(wg()-$u)*(1-Math.exp(-l*5)),de.uStark.value=ve,de.uGlimm.value=ct.uPuls.value*.7,de.uUnruhe.value=.8-.1*il,de.uBunt.value=.6+.1*il,Ed(Tu,mm,3.2+il*1.5+ct.uPuls.value*1.2,(24+il*13)*(u?.7:1),ge)}}let Eg=an?vs(an.licht):null,br={t:0},hl=an?an.baue({szene:Xt,kamera:It,renderer:Fe,U:ct,KUNDE:tr,LEICHT:u,ADD:Bt,weich:f,klemme:y,tafel:vs,v3:S,spektrum:j,zuf:k,BAHN_X:vt,S_ST:Di,ZONE:Gi,L3:Et,wurzel:e,html:i,Klang:hn,schild:hc,leuchten:qi,korn:ho,param:n,bandOrt:(l,_,E,p)=>Ys(l,_,ps,E,p)}):null;window.addEventListener("resize",Gd),Gd(),Bu();let _c=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,Mc=null,Qu=-1,cp=_c?(function(){let l=document.createElement("canvas"),_=l.getContext("2d");if(!_)return null;let E=getComputedStyle(t).zIndex;l.setAttribute("aria-hidden","true"),l.className="lw-funken",l.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(E==="auto"?"":"z-index:"+E),t.insertAdjacentElement("afterend",l);let p=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],P=p.map(function(et){let ft=document.createElement("canvas"),Nt=96,_t=Nt/2,Se=ft.getContext("2d");ft.width=ft.height=Nt;let ln=function(Rt,Rn,Ke,yn,mn){let ei=Se.createRadialGradient(0,0,0,0,0,Ke);ei.addColorStop(0,yn),ei.addColorStop(.3,mn),ei.addColorStop(1,"rgba(0,0,0,0)"),Se.save(),Se.translate(_t,_t),Se.scale(Rt,Rn),Se.fillStyle=ei,Se.beginPath(),Se.arc(0,0,Ke,0,6.2832),Se.fill(),Se.restore()};return Se.globalCompositeOperation="lighter",ln(1,1,_t*.5,"#ffffff",et),ln(1,.085,_t,"#ffffff",et),ln(.085,1,_t,"#ffffff",et),ft}),X=[],Y=1,te=0,Q=0,ve=!0,de=0,ge=Math.random(),ke=0,He=0,Qe=0,$e=function(){Y=Math.min(u?1.25:1.5,window.devicePixelRatio||1),te=innerWidth,Q=innerHeight,l.width=Math.round(te*Y),l.height=Math.round(Q*Y),ve=!0};$e(),window.addEventListener("resize",$e);let pe=(et,ft)=>et+(ft-et)*Math.random(),st=(_c===2?120:64)*(u?.6:1),on=_c===2?1.3:1;function Ct(et,ft){let Nt=et[2]-et[0],_t=et[3]-et[1],Se=ft%1*2*(Nt+_t);return Se<Nt?[Se-Nt/2,-_t/2]:Se<Nt+_t?[Nt/2,Se-Nt-_t/2]:Se<2*Nt+_t?[Nt/2-(Se-Nt-_t),_t/2]:[-Nt/2,_t/2-(Se-2*Nt-_t)]}return{stoss(et){let ft=et[2]-et[0],Nt=et[3]-et[1],_t=Math.hypot(ft,Nt)/2;He=(et[0]+et[2])/2,Qe=(et[1]+et[3])/2;for(let Se=0;Se<st;Se++){let ln=Math.random()*6.2832,Rt=pe(.42,1.12)*_t*(Math.random()<.2?1.2:1),Rn=pe(1.7,2.6);X.push({x:Math.cos(ln)*ft*.04,y:Math.sin(ln)*Nt*.04,vx:Math.cos(ln)*Rt*Rn,vy:Math.sin(ln)*Rt*Rn*.8-pe(0,30),zug:Rn,fall:pe(18,46)*on,r:pe(8,17)*(Math.random()<.14?1.6:1)*on*(u?.8:1),alt:-pe(0,.12),leben:pe(1.3,2.5),f:Se%p.length,ph:Math.random()*6.28,fl:pe(7,15),a:pe(.65,1)})}},bild(et,ft,Nt){if(ft&&(He=(ft[0]+ft[2])/2,Qe=(ft[1]+ft[3])/2),ft&&Nt){if(de-=et,de<=0){de=(_c===2?.1:.2)*pe(.5,1.5);let _t;if(Math.random()<.45){let Se=Math.random()*6.2832,ln=u?12.5:14.4,Rt=Math.min(ft[2]-ft[0],ln*22)/2+pe(6,22),Rn=ln*1.25+pe(6,16);_t=[Math.cos(Se)*Rt,(ft[3]-ft[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-ln*1.25+Math.sin(Se)*Rn]}else _t=Ct(ft,Math.random());X.push({x:_t[0],y:_t[1],vx:_t[0]*.012,vy:_t[1]*.012-4,zug:1,fall:0,r:pe(8,15)*on*(u?.8:1),alt:0,leben:pe(1,1.7),f:Math.floor(Math.random()*p.length),ph:Math.random()*6.28,fl:pe(5,9),a:pe(.6,.95)})}if(_c===2&&(ge=(ge+et/4.4)%1,ke-=et,ke<=0)){ke=.014;let _t=Ct(ft,ge);X.push({x:_t[0],y:_t[1],vx:0,vy:0,zug:1,fall:0,r:pe(9,15),alt:0,leben:pe(.4,.7),f:Math.random()<.5?7:Math.floor(ge*7),ph:0,fl:0,a:.85})}}if(!X.length){ve||(_.setTransform(1,0,0,1,0,0),_.clearRect(0,0,l.width,l.height),ve=!0);return}ve=!1,_.setTransform(Y,0,0,Y,0,0),_.clearRect(0,0,te,Q),_.globalCompositeOperation="lighter",X.length>320&&X.splice(0,X.length-320);for(let _t=X.length-1;_t>=0;_t--){let Se=X[_t];if(Se.alt+=et,Se.alt>=Se.leben){X.splice(_t,1);continue}if(Se.alt<0)continue;let ln=Math.exp(-et*Se.zug);Se.vx*=ln,Se.vy=Se.vy*ln+Se.fall*et,Se.x+=Se.vx*et,Se.y+=Se.vy*et;let Rt=Se.alt/Se.leben,Rn=Se.a*Math.min(1,Se.alt*14)*(Rt>.55?1-(Rt-.55)/.45:1)*(Se.fl?.62+.38*Math.sin(Se.ph+Se.alt*Se.fl):1),Ke=Se.r*(1-.35*Rt);Rn<=.01||(_.globalAlpha=Rn,_.drawImage(P[Se.f],He+Se.x-Ke,Qe+Se.y-Ke,Ke*2,Ke*2))}_.globalAlpha=1}}})():null,up=new Uo,bc=ue,hp=!0,fp=!document.hidden,Gt=0,Sc=null,ju=-99,dp=null,eh=0,Tg=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){fp=!document.hidden,fp&&(up.getDelta(),th(1500),kt.letzt=0,requestAnimationFrame(vp))}),window.addEventListener("resize",function(){th(1500)});let pp=S(),ks=S(),wc=S(),mp=S(),Na=new pi,Ox=new pi,Hx=new pi,Vx=new $r,gp=S(),Gx=new pi;function Wx(l,_){let E=1-f(-1.5,1.5,l),p=_&&Un<Z.zuend?1-f(xe+.0015,Z.zuend-.005,Un):0,P=_?1-p:1;$o.a.material.uniforms.uDa.value=P,$o.b.visible=p>.002,$o.b.material.uniforms.uDa.value=p,Jl.a.visible=E*P>.001,Jl.a.material.uniforms.uHell.value=E*P,Jl.b.visible=E*p>.002,Jl.b.material.uniforms.uHell.value=E*p,p>.002&&(gp.set(0,-l,0),[$o.b,Jl.b].forEach(function(X){X.quaternion.copy(ol),X.position.copy(gp).applyQuaternion(ol).negate().add(gp)})),is.quaternion.copy(_?ol:Gx)}function vp(){if(!fp)return;requestAnimationFrame(vp);let l=Math.min(up.getDelta(),.05);if(Wr)return;Gt+=l,Un<0?(ur=La,ac=ur):ur+=(La-ur)*(1-Math.exp(-l*6.5)),Math.abs(La-ur)<2e-5&&(ur=La),Un=Qt(ur),Uu=Zt(ur),Si+=((ur-ac)/Math.max(l,.001)-Si)*(1-Math.exp(-l*8)),ac=ur;let _=Eg?Eg(Uu):0,E=Fd(Un)+_,p=nc(Un)+_;he(p,hp?9:l),eh+=((p-(dp===null?p:dp))/Math.max(l,.001)-eh)*(1-Math.exp(-l*10)),dp=p,ct.uZug.value=y(eh*.11,-1.3,1.3),ct.uFront.value=p,ct.uZeit.value=Gt,ho.uniforms.uZeit.value=Gt%10,ct.uPuls.value*=Math.exp(-l*2.2),ct.uFluss.value+=l*(.85+1.25*Math.max(0,eh)),ct.uNebel.value=1-f(-3,2,p),is.visible=ct.uNebel.value>.001&&x.indexOf("nebel")<0,Is+=(Ia-Is)*(1-Math.exp(-l*3.5)),ta+=(Fa-ta)*(1-Math.exp(-l*3.5)),mo+=((Da?1:0)-mo)*(1-Math.exp(-l*5)),ct.uMausAn.value=mo,Da&&ct.uMaus.value.set(Ia,-Fa),za*=Math.exp(-l*1.4),oc+=(za-oc)*(1-Math.exp(-l*5));let P=y(Is+oc,-1.4,1.4);fx(ur,P),hx(),Sc===null?p>=0&&i.classList.add("lw-gebrochen"):Sc<0&&p>=0?(ju=Gt,i.classList.add("lw-gebrochen"),ct.uWelle0.value.set(Ra.x,Ra.y,Ra.z,Gt),hn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):p<-.3&&Sc>=-.3&&i.classList.remove("lw-gebrochen"),Sc=p,Tg!==null&&(ju=Gt-Tg,ct.uWelle0.value.set(Ra.x,Ra.y,Ra.z,ju));let X=Gt-ju,Y=X<6?Math.exp(-X*1.7):0,te=X<2?Math.exp(-X*11):0,Q=X<3?Math.exp(-X*2.4)*(1-Math.exp(-X*22)):0,ve=f(-2,-1.3,p),de=f(-1.5,-1,p)*(1-f(14,22,p)),ge=.44*(1-f(-1.6,-.9,p)),ke=Math.exp(-Math.pow((p+.86)/.1,2));jl.material.uniforms.uZeichne.value=ve,jl.material.uniforms.uAn.value=1-f(12,20,p)*.9+ke*1.5,jl.visible=ve>0&&p<24,uo.uniforms.uLicht.value=de,xm.uniforms.uLicht.value=de,uo.uniforms.uBruch.value=Y,uo.uniforms.uGlut.value=f(En-2.5,En+.1,p)*(1-f(10,20,p)*.7)+Y*1.2,uo.uniforms.uFarbig.value=f(-.1,.3,p),Ql.visible=Ad.visible=de>.002,ec.material.uniforms.uInnen.value=y((p-En)/-En,0,1)*1.15,ec.visible=p>En&&p<26;let He=f(-2,-1.3,p)*(1-f(.6,3.5,p)),Qe=ue+(Math.sin(Gt*.5)*.012+Is*.13)*He;Math.abs(Qe-bc)>1e-5&&(bc+=(Qe-bc)*(1-Math.exp(-l*7)),ex(bc)),Qo.rotation.z=bc-ue+ge,Qo.rotation.x=ta*.1*He,Qo.rotation.y=Math.sin(Gt*.3)*.03+Is*.06*He,js.material.uniforms.uBruch.value=Y,js.material.uniforms.uGrell.value=te,js.material.uniforms.uRest.value=f(-.05,.4,p)*(1-f(3,7,p)),js.visible=p>-.1&&p<8,Ps.material.uniforms.uR.value=X*.16,Ps.material.uniforms.uA.value=X<5?Math.exp(-X*1.1)*1.4:0,Ps.visible=X<5,ct.bandHell.value=1+Y*.9;let $e=-1,pe=-1,st=0,on=0;if(Ln.forEach((Ke,yn)=>{let mn=y((p-Ke.oben_s)/(Ke.unten_s+.4-Ke.oben_s),0,1),ei=f(Ke.s+1,Ke.s+2.6,E),gn=f(Ke.oben_s-2.2,Ke.oben_s-.3,p);Ke.auf=mn,Ke.fern=ei,Ke.flaeche.uAuf.value=mn,Ke.schein.uAn.value=f(.1,1,mn),Ke.rahmen.uZeichne.value=gn,Ke.rahmen.uAn.value=1-.8*f(.05,.9,mn),Ke.gruppe.visible=!Pe&&gn>0&&E<Ke.s+9,mn>.985&&ei<.03&&($e=yn),!Pe&&mn>.3&&ei<.6&&(pe=yn),mn>.805&&!Ke.fertig?(Ke.fertig=!0,Sc!==null&&Si>1e-5&&(Ke.moment=Gt,ct.uWelle0.value.set(vt,-Ke.s,0,Gt),ct.uWelle1.value.set(vt,-Ke.s,0,Gt),hn.ereignis("werk",yn),Qu=yn)):mn<.5&&(Ke.fertig=!1);let _n=Gt-Ke.moment,ni=_n<3?Math.exp(-_n*3.2)*(1-Math.exp(-_n*30)):0;Ke.flaeche.uBlitz.value=ni,Ke.schein.uAn.value*=1+2.6*ni,Ke.ring.visible=_n<4.5,Ke.ring.visible&&(Ke.ring.material.uniforms.uR.value=_n*.2+.12,Ke.ring.material.uniforms.uA.value=Math.exp(-_n*1.2)*1.1),st=Math.max(st,ni),on=Math.max(on,_n<3?Math.exp(-_n*2.6)*(1-Math.exp(-_n*22)):0);let _i=$e===yn?1:0;Ke.gruppe.rotation.y+=(Is*.09*_i-Ke.gruppe.rotation.y)*(1-Math.exp(-l*4)),Ke.gruppe.rotation.x+=(ta*.06*_i-Ke.gruppe.rotation.x)*(1-Math.exp(-l*4))}),!Pe&&p>ye[0]-9&&!Ca.length&&(Ca=Ld.map(Ke=>Cu(Ke,0))),$e===0&&Ca.length){Lu+=l;let Ke=Ln[0].flaeche;Lu>4.2?(Ke.uBild.value=Ca[Pu],Pu=(Pu+1)%Ca.length,Ke.uBild2.value=Ca[Pu],Ke.uMisch.value=0,Lu=0):Ke.uBild2.value!==tl&&(Ke.uMisch.value=f(3,4.2,Lu))}if(!Pe&&p>ye[1]-12&&sx(),yr){let Ke=Ln[1].auf>.5&&Ln[1].fern<.6;if(Ke&&yr.paused){let mn=yr.play();mn&&mn.catch&&mn.catch(function(){})}else!Ke&&!yr.paused&&yr.pause();let yn=Ln[1].flaeche;yn.uMisch.value+=((tc&&Ke?1:0)-yn.uMisch.value)*(1-Math.exp(-l*3))}let Ct=Us>0&&Gt-Us>=0&&Gt-Us<2?Math.exp(-(Gt-Us)*9)*.6:0;qi.strength=.5+.22*f(.3,1,Un)+te*.9+Y*.2+st*.45+Ct*.5,ho.uniforms.uSaum.value=7e-4*f(-.5,.5,p)+Y*.012+Math.min(.004,Math.abs(Si)*.02)*f(-.6,.4,p);let et=Rm(E),ft=Gt-Us,Nt=Us>0&&ft>=0&&ft<3?Math.exp(-ft*2.6)*(1-Math.exp(-ft*22)):0,_t=bm(E)+Q*1.3+on*.55+Nt*.45,Se=Sm(E)+P*.3*et+Math.sin(Gt*.17)*.015*et,ln=wm(E)-ta*.5*et+Math.sin(Gt*.23)*.03*et;if(ks.set(Am(E)+Math.sin(Se)*_t,-E+ln,Math.cos(Se)*_t),rl.set(Tm(E)+P*.42*et,-E-Em(E)-f(Xe-6,Xe-1,E)*$u-ta*.2*et,0),Q>.001&&(ks.x+=Math.sin(X*41)*.05*Q,ks.y+=Math.cos(X*53)*.05*Q),Nt>.001&&(ks.x+=Math.sin(ft*37)*.025*Nt,ks.y+=Math.cos(ft*47)*.03*Nt),u){let Ke=Ln[0],yn=f(Cr-.2,Cr+1.3,p)*(1-f(Ke.oben_s-7,Ke.oben_s-3.2,p))*1.05;ks.x-=yn,rl.x-=yn}{let Ke=f(.15,.85,me(Un)),yn=Un>=xe,mn=Ke*mo*(1-f(Z.eng[0],Z.zuend-.002,Un));Na.identity(),mp.set(0,1,0),Ke>.001&&Un<Z.zuend&&(wc.set(0,-p,0),yn||Na.slerp(Ox.copy(ol).invert(),Ke),Na.multiply(Hx.setFromEuler(Vx.set(ta*.05*mn,Is*.07*mn,0))),ks.sub(wc).applyQuaternion(Na).add(wc),rl.sub(wc).applyQuaternion(Na).add(wc),mp.applyQuaternion(Na)),Wx(p,yn)}It.position.copy(ks),It.up.copy(mp),It.lookAt(rl),is.position.copy(ks),ct.uFokus.value=ks.distanceTo(rl);let Rt=f(Z.zuend-.004,Z.zuend+.004,Un)*(1-f(Ve-.01,Ve+.02,Un));It.rotateZ(y(Si*1.4,-.07,.07)*(1-.7*f(1,6,E))*(1-Rt)-P*.055*et*(1-.6*Rt));let Rn=nl+y(Math.abs(Si)*70,0,7)+Q*6+on*3.5+Nt*2.5;Math.abs(It.fov-Rn)>.01&&(It.fov+=(Rn-It.fov)*(1-Math.exp(-l*6)),It.updateProjectionMatrix()),hl&&(br.t=Uu,br.dt=l,br.zeit=Gt,br.front=p,br.tau=E,br.neig=P,br.zx=Is,br.zy=ta,br.tempo=Si,br.pp=ur,br.p=Un,br.hoch=It.aspect<.8,br.seit=It.aspect,br.ton=hn,hl.bild(br)),It.updateMatrixWorld(),Nx(l,Un,p),Bx(l,p);for(let Ke=0;Ke<sl.length;Ke++){let yn=sl[Ke];yn.wo&&yn.zeige(yn.wo())}if(Mc=null,kd.forEach((Ke,yn)=>{let mn=Ln[yn],ei=pe===yn;if(ei){mn.gruppe.updateMatrixWorld();let gn=1e9,_n=1e9,ni=-1e9,_i=-1e9;for(let Sr=0;Sr<4;Sr++){pp.set((Sr%2?.5:-.5)*mn.b,(Sr<2?.5:-.5)*mn.h,0).applyMatrix4(mn.gruppe.matrixWorld).project(It);let wr=(pp.x*.5+.5)*innerWidth,ii=(-pp.y*.5+.5)*innerHeight;gn=Math.min(gn,wr),_n=Math.min(_n,ii),ni=Math.max(ni,wr),_i=Math.max(_i,ii)}Ke.style.left=gn+"px",Ke.style.top=_n+"px",Ke.style.width=ni-gn+"px",Ke.style.height=_i-_n+"px",Mc=[gn,_n,ni,_i]}Ke.hidden===ei&&(Ke.hidden=!ei,!ei&&ia&&ia.classList.remove("lw-tauchen"))}),cp&&(Qu>=0&&(Mc&&pe===Qu&&cp.stoss(Mc),Qu=-1),cp.bild(l,Mc,pe>=0&&Ln[pe].fertig&&!Wr)),rc){let Ke=performance.now(),yn=Ke-km,mn=!zd&&(Pe?Un<Je-.002:Un<.02),ei=Ke<Ud&&yn>250,gn=go>.5&&Un<xe,_n=(mn||ei||yn>(gn?900:1800)&&Un<Iu-.04)&&!Wr&&Un<Iu-.005;if(rc.classList.toggle("lw-an",_n),rc.classList.toggle("lw-gross",mn||ei||gn&&yn>2600),Dd){let ni=mn?"Nach unten scrollen":pe>=0&&Ai?u?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";Dd.textContent!==ni&&(Dd.textContent=ni)}}Un<Iu-.01&&(Fs*=Math.exp(-l*.8)),hn.stille(Fs),hn.takt(l,Un,Si,p>=0,f(.86,Iu+.02,Un)),Ql.visible&&(_m.forEach(Ke=>{Ke.userData.s=Ke.visible,Ke.visible=!1}),Fe.setRenderTarget(Td),Fe.clear(),Fe.render(Xt,It),Fe.setRenderTarget(null),_m.forEach(Ke=>{Ke.visible=Ke.userData.s})),x.indexOf("komp")>=0&&!v?Fe.render(Xt,It):_r.render(l),hp&&(hp=!1,i.classList.add("lw-bereit"),v?(ct.uMenge.value=Ht[kt.stufe].menge,kt.ruhBis=performance.now()+900,kt.einmessBis=performance.now()+13e3,kt.t=0,kt.n=0):th(u?5e3:3500),Pe||setTimeout(function(){Ca.length||(Ca=Ld.map((yn,mn)=>Cu(yn,mn*450)))},3200)),qx()}let kt={einmessBis:0,stufe:Kt,liste:[],gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function th(l){kt.ruhBis=Math.max(kt.ruhBis,performance.now()+l),kt.t=0,kt.n=0}function xp(l){let _=kt.stufe,E=Ht[_],p=Ht[l],P=performance.now();if(l>_&&P-kt.hochZeit<2e4&&(kt.gesperrt[_]=!0),l<_&&(kt.hochZeit=P),kt.stufe=l,kt.gut=0,kt.schlecht=0,kt.wechsel++,i.setAttribute("data-lw-stufe",l),ct.uMenge.value=p.menge,_r.glaettung&&_r.glaettung(p.ms||0),v&&!u&&(In=p.ms?.75:.5,i.toggleAttribute("data-lw-spar",!p.ms)),p.pr!==E.pr||p.schein!==E.schein){jt=p.schein,Fe.setPixelRatio(p.pr);let X=Un;Gd(),Un=X,ac=X}v&&P<kt.einmessBis?(kt.ruhBis=P+450,kt.t=0,kt.n=0):th(1500)}let Ag=n.has("mess")?(function(){let l=document.createElement("div");return l.style.cssText="position:fixed;left:6px;bottom:6px;z-index:2147483647;font:600 11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#b6ffb0;background:rgba(0,0,0,.66);padding:4px 7px;border-radius:5px;pointer-events:none;white-space:pre",document.body.appendChild(l),l})():null,ir={t:0,n:0,mx:0,tief:999,hg:0};function qx(){if(n.has("fest"))return;let l=performance.now(),_=kt.letzt?(l-kt.letzt)/1e3:0;if(kt.letzt=l,Ag&&_&&(ir.t+=_,ir.n++,_>ir.mx&&(ir.mx=_),_>.1&&ir.hg++,ir.t>=.5)){let P=ir.n/ir.t,X=Ht[kt.stufe];l>kt.ruhBis+2e3&&P<ir.tief&&(ir.tief=P),Ag.textContent=Math.round(P)+" Bilder/s \xB7 l\xE4ngstes "+Math.round(ir.mx*1e3)+` ms
Stufe `+(kt.stufe+1)+"/"+Ht.length+" \xB7 Dichte "+X.pr+" von "+Math.round(Oe*100)/100+(v?" \xB7 schlank":" \xB7 alt")+`
tiefster Wert `+(ir.tief<999?Math.round(ir.tief):"\u2013")+" \xB7 H\xE4nger "+ir.hg+" \xB7 Ton "+(hn.rate?hn.rate():"\u2013")+`
`+d.replace(/^ANGLE \(|\)$/g,"").slice(0,44),ir.t=0,ir.n=0,ir.mx=0}if(!_||l<kt.ruhBis){kt.t=0,kt.n=0;return}if(v?_>1.5:_>.2){kt.t=0,kt.n=0;return}kt.t+=_,kt.n||(kt.liste.length=0),kt.n++,kt.liste.push(_);let E=v&&l<kt.einmessBis;if(kt.t<(v?E?.6:1:2)||v&&kt.n<3)return;let p=v?1/kt.liste.sort((P,X)=>P-X)[kt.liste.length>>1]:kt.n/kt.t;if(kt.bps=p,kt.t=0,kt.n=0,kt.pruef&&(p<kt.pruef*1.1&&!(v&&p<26)&&(kt.fest=!0),kt.pruef=0),p<(E?48:u||v?42:30)){if(kt.gut=0,++kt.schlecht>=(E||v&&p<22?1:u||v?2:3)&&kt.stufe<Ht.length-1&&!kt.fest){let P=v?p<12?3:p<24?2:1:1;xp(Math.min(Ht.length-1,kt.stufe+P)),kt.pruef=p}}else p>50?(kt.schlecht=0,++kt.gut>=(u?8:5)&&kt.stufe>0&&!kt.gesperrt[kt.stufe-1]&&(kt.fest=!1,xp(kt.stufe-1))):(kt.schlecht=0,kt.gut=0)}n.has("p")&&(rs=y(parseFloat(n.get("p"))||0,0,Ye),La=rs,sc=Qt(rs));let yp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Xx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(yp&&rs===null){let l=cr.find(_=>_.ort===yp[1])||cr.find(_=>_.ort===Xx[yp[1]]);l&&l.von>0&&(Fu((l.von+l.bis)/2,!0),Bu(),zd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Un,pp:ur,t3:Uu,ppMax:Ye,pS:Je,ort:Pm(Math.max(0,ur)),tau:Fd(Math.max(0,Un)),front:ct.uFront.value,leicht:u,abstand:Id,ton:hn.zustand(),pegel:hn.pegel(),voraus:hn.voraus?hn.voraus():null,tonAn:hn.laeuft(),leiser:hn.leiser(),neigung:Is+oc,sEin:En,funke:[xi.x,xi.y,xi.z],punktOk:bx}},wolke:function(){return Ut.filter(l=>l.versteckt&&l.sx>-900).map(l=>[Math.round(l.sx),Math.round(l.sy),l.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return Ui.map(l=>[+Ut[l].vz.toFixed(2),+(Ut[l].g-Ut[l].reise).toFixed(3),+Ut[l].t.toFixed(2),Math.round(Ut[l].sx),Math.round(Ut[l].sy),Ut[l].zeigen?1:0,+Ut[l].lbl.toFixed(2),+(Ut[l].nah||0).toFixed(2),(Ut[l].spruch||"").replace(/<[^>]+>/g,""),+(Ut[l].bew||0).toFixed(2),Ut[l].schweif])},wolkeStand:function(){return{g:(nc(Math.max(0,Un))-fe)/(Ae-fe),geburt:me(Math.max(0,Un)),wunschLetzt:ll,wunschAb:Zd,zeit:Gt,roh:qm(Math.max(0,Un)),dehnF:Ds.f}},roh:function(l){return qm(l)},kand:function(){let l={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+vo.toFixed(2)};return Ui.forEach(_=>{let E=Ut[_];if(E.zeigen){l.zeigen++;return}if(E.t>0){l.fliegt++;return}if(E.sperre>Gt){l.sperre++;return}if(!(E.g-E.reise-Kd>.035)){l.baldLos++;return}if(!tp(E,!0)){l.platz++;return}l.ok++}),l},sprueche:function(){let l=[];return Ui.forEach(_=>{let E=Ut[_],p=E.schild;if(!p||!p.da)return;let P=+p.el.style.opacity;if(!(P>.05))return;let X=p.el.getBoundingClientRect();l.push({text:(E.spruch||"").replace(/<[^>]+>/g,""),a:+P.toFixed(2),x0:Math.round(X.left),y0:Math.round(X.top),x1:Math.round(X.right),y1:Math.round(X.bottom),t:+E.t.toFixed(2),vz:+E.vz.toFixed(2)})}),{liste:l,satzOben:Math.round(qr),funke:[Math.round(Mr),Math.round(ra)],tempo:+vo.toFixed(3),g:+Kd.toFixed(3),winkel:+Jm.toFixed(3),punkte:Ut.filter(_=>_.sx>-900).length}},zuendung:function(){return{ringDa:+xo.toFixed(3),kEng:+Zi.toFixed(3),koll:+ys.toFixed(3),rRing:+Wu.toFixed(3),ring:zi.visible,front:+ct.uFront.value.toFixed(3),sZuend:Be,zuendZeit:Us,strahl:es.visible,eingemuendet:+yg.toFixed(2),funke:[Jo.visible,+Jo.material.uniforms.uStark.value.toFixed(3),+Jo.scale.x.toFixed(4)],zufluesse:lo.map(l=>[+ht(l.j).toFixed(2),+l.z.x.toFixed(2),+l.blitz.toFixed(2)]),uKom:es.material.uniforms.uKom.value.map(l=>l.toArray().map(_=>+_.toFixed(2))),hand:Un>=xe,umweltGedreht:$o.b.visible?+$o.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let l=Ht[kt.stufe];return{stufe:kt.stufe,von:Ht.length,pr:l.pr,schein:l.schein,menge:l.menge,bps:Math.round(kt.bps),wechsel:kt.wechsel,gesperrt:Object.keys(kt.gesperrt).join(",")}},stufe:function(l){return xp(y(l|0,0,Ht.length-1)),Ht[kt.stufe]},szene:Xt,oeffne:Nm,zu,klang:hn,schild:hc,schilder:sl,kamera:It,zeiger:function(l,_){Ia=l,Fa=_,Da=!0,Bd=!0,Bm+=.05},setze:function(l,_){if(l===null){rs=null,Bu();return}rs=y(+l||0,0,Ye),La=rs,sc=Qt(rs),_&&(ur=rs,Un=sc,ac=rs)}},(function(){let _=[],E=[],p=null;try{Xt.traverse(function(P){P.visible||(_.push(P),P.visible=!0),P.frustumCulled&&(E.push(P),P.frustumCulled=!1)}),p=new di(32,32,{type:Ii}),Fe.setRenderTarget(p),Fe.render(Xt,It)}catch(P){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",P)}finally{try{Fe.setRenderTarget(null),p&&p.dispose()}catch{}_.forEach(function(P){P.visible=!1}),E.forEach(function(P){P.frustumCulled=!0})}})(),requestAnimationFrame(vp)})();})();
