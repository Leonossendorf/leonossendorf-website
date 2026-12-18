/* Lichtwerk by Leon Oßendorf, persönliche Fassung. Enthält three.js r171 (MIT-Lizenz, https://threejs.org). */
var h1=0,E0=1,f1=2;var w0=1,Ef=2,pa=3,js=0,ir=1,Bi=2,ea=0,$o=1,As=2,T0=3,A0=4,wf=5,go=100,d1=101,p1=102,m1=103,g1=104,v1=200,Tf=201,x1=202,_1=203,Zh=204,Kl=205,y1=206,M1=207,b1=208,S1=209,E1=210,w1=211,T1=212,A1=213,R1=214,Af=0,Rf=1,Cf=2,Jo=3,Pf=4,If=5,Lf=6,Df=7,R0=0,C1=1,P1=2,Va=0,Ff=1,Uf=2,Nf=3,Bf=4,I1=5,zf=6,lc=7;var C0=300,cl=301,ul=302,kf=303,Of=304,Au=306,$l=1e3,ua=1001,Jl=1002,kr=1003,L1=1004;var Ru=1005;var ws=1006,Hf=1007;var wo=1008;var ma=1009,P0=1010,I0=1011,cc=1012,Vf=1013,To=1014,Ns=1015,Hr=1016,Gf=1017,Wf=1018,hl=1020,L0=35902,D0=1021,F0=1022,ps=1023,U0=1024,N0=1025,Ko=1026,Qo=1027,B0=1028,qf=1029,z0=1030,Xf=1031;var Zf=1033,Cu=33776,Pu=33777,Iu=33778,Lu=33779,Yf=35840,Kf=35841,$f=35842,Jf=35843,Qf=36196,jf=37492,ed=37496,td=37808,nd=37809,id=37810,rd=37811,sd=37812,ad=37813,od=37814,ld=37815,cd=37816,ud=37817,hd=37818,fd=37819,dd=37820,pd=37821,Du=36492,md=36494,gd=36495,k0=36283,vd=36284,xd=36285,_d=36286;var jc=2300,Yh=2301,Xh=2302,h0=2400,f0=2401,d0=2402;var D1=3200,F1=3201;var O0=0,U1=1,Ga="",Hi="srgb",jo="srgb-linear",eu="linear",mi="srgb";var Yo=7680;var p0=519,N1=512,B1=513,z1=514,H0=515,k1=516,O1=517,H1=518,V1=519,m0=35044,Bs=35048;var V0="300 es",ha=2e3,tu=2001,Oa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Nr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bp=Math.PI/180,Kh=180/Math.PI;function uc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nr[i&255]+Nr[i>>8&255]+Nr[i>>16&255]+Nr[i>>24&255]+"-"+Nr[e&255]+Nr[e>>8&255]+"-"+Nr[e>>16&15|64]+Nr[e>>24&255]+"-"+Nr[t&63|128]+Nr[t>>8&255]+"-"+Nr[t>>16&255]+Nr[t>>24&255]+Nr[n&255]+Nr[n>>8&255]+Nr[n>>16&255]+Nr[n>>24&255]).toLowerCase()}function Jn(i,e,t){return Math.max(e,Math.min(t,i))}function u_(i,e){return(i%e+e)%e}function zp(i,e,t){return(1-t)*i+t*e}function Wc(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class i{constructor(e,t,n,r,s,a,o,u,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,l)}set(e,t,n,r,s,a,o,u,l){let p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],l=n[1],p=n[4],g=n[7],_=n[2],x=n[5],v=n[8],A=r[0],E=r[3],y=r[6],X=r[1],F=r[4],P=r[7],te=r[2],W=r[5],Q=r[8];return s[0]=a*A+o*X+u*te,s[3]=a*E+o*F+u*W,s[6]=a*y+o*P+u*Q,s[1]=l*A+p*X+g*te,s[4]=l*E+p*F+g*W,s[7]=l*y+p*P+g*Q,s[2]=_*A+x*X+v*te,s[5]=_*E+x*F+v*W,s[8]=_*y+x*P+v*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],p=e[8];return t*a*p-t*o*l-n*s*p+n*o*u+r*s*l-r*a*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],p=e[8],g=p*a-o*l,_=o*u-p*s,x=l*s-a*u,v=t*g+n*_+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=g*A,e[1]=(r*l-p*n)*A,e[2]=(o*n-r*a)*A,e[3]=_*A,e[4]=(p*t-r*u)*A,e[5]=(r*s-o*t)*A,e[6]=x*A,e[7]=(n*u-l*t)*A,e[8]=(a*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*a+l*o)+a+e,-r*l,r*u,-r*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kp.makeScale(e,t)),this}rotate(e){return this.premultiply(kp.makeRotation(-e)),this}translate(e,t){return this.premultiply(kp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kp=new kn;function G0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ql(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function G1(){let i=Ql("canvas");return i.style.display="block",i}var Lg={};function fl(i){i in Lg||(Lg[i]=!0,console.warn(i))}function W1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function q1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function X1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dg=new kn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fg=new kn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h_(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mi&&(r.r=ka(r.r),r.g=ka(r.g),r.b=ka(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mi&&(r.r=Zl(r.r),r.g=Zl(r.g),r.b=Zl(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ga?eu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:e,whitePoint:n,transfer:eu,toXYZ:Dg,fromXYZ:Fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hi},outputColorSpaceConfig:{drawingBufferColorSpace:Hi}},[Hi]:{primaries:e,whitePoint:n,transfer:mi,toXYZ:Dg,fromXYZ:Fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hi}}}),i}var ri=h_();function ka(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fl,$h=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fl===void 0&&(Fl=Ql("canvas")),Fl.width=e.width,Fl.height=e.height;let n=Fl.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ql("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ka(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ka(t[n]/255)*255):t[n]=ka(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f_=0,nu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=uc(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Op(r[a].image)):s.push(Op(r[a]))}else s=Op(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Op(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d_=0,hr=class i extends Oa{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ua,r=ua,s=ws,a=wo,o=ps,u=ma,l=i.DEFAULT_ANISOTROPY,p=Ga){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=uc(),this.name="",this.source=new nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case ua:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case ua:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hr.DEFAULT_IMAGE=null;hr.DEFAULT_MAPPING=C0;hr.DEFAULT_ANISOTROPY=1;var ti=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,l=u[0],p=u[4],g=u[8],_=u[1],x=u[5],v=u[9],A=u[2],E=u[6],y=u[10];if(Math.abs(p-_)<.01&&Math.abs(g-A)<.01&&Math.abs(v-E)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+A)<.1&&Math.abs(v+E)<.1&&Math.abs(l+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(l+1)/2,P=(x+1)/2,te=(y+1)/2,W=(p+_)/4,Q=(g+A)/4,q=(v+E)/4;return F>P&&F>te?F<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(F),r=W/n,s=Q/n):P>te?P<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(P),n=W/r,s=q/r):te<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(te),n=Q/s,r=q/s),this.set(n,r,s,t),this}let X=Math.sqrt((E-v)*(E-v)+(g-A)*(g-A)+(_-p)*(_-p));return Math.abs(X)<.001&&(X=1),this.x=(E-v)/X,this.y=(g-A)/X,this.z=(_-p)/X,this.w=Math.acos((l+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this.z=Jn(this.z,e.z,t.z),this.w=Jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this.z=Jn(this.z,e,t),this.w=Jn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jh=class extends Oa{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ti(0,0,e,t),this.scissorTest=!1,this.viewport=new ti(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ws,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hr(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new nu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends Jh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},iu=class extends hr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kr,this.minFilter=kr,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qh=class extends hr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kr,this.minFilter=kr,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let u=n[r+0],l=n[r+1],p=n[r+2],g=n[r+3],_=s[a+0],x=s[a+1],v=s[a+2],A=s[a+3];if(o===0){e[t+0]=u,e[t+1]=l,e[t+2]=p,e[t+3]=g;return}if(o===1){e[t+0]=_,e[t+1]=x,e[t+2]=v,e[t+3]=A;return}if(g!==A||u!==_||l!==x||p!==v){let E=1-o,y=u*_+l*x+p*v+g*A,X=y>=0?1:-1,F=1-y*y;if(F>Number.EPSILON){let te=Math.sqrt(F),W=Math.atan2(te,y*X);E=Math.sin(E*W)/te,o=Math.sin(o*W)/te}let P=o*X;if(u=u*E+_*P,l=l*E+x*P,p=p*E+v*P,g=g*E+A*P,E===1-o){let te=1/Math.sqrt(u*u+l*l+p*p+g*g);u*=te,l*=te,p*=te,g*=te}}e[t]=u,e[t+1]=l,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],u=n[r+1],l=n[r+2],p=n[r+3],g=s[a],_=s[a+1],x=s[a+2],v=s[a+3];return e[t]=o*v+p*g+u*x-l*_,e[t+1]=u*v+p*_+l*g-o*x,e[t+2]=l*v+p*x+o*_-u*g,e[t+3]=p*v-o*g-u*_-l*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(n/2),p=o(r/2),g=o(s/2),_=u(n/2),x=u(r/2),v=u(s/2);switch(a){case"XYZ":this._x=_*p*g+l*x*v,this._y=l*x*g-_*p*v,this._z=l*p*v+_*x*g,this._w=l*p*g-_*x*v;break;case"YXZ":this._x=_*p*g+l*x*v,this._y=l*x*g-_*p*v,this._z=l*p*v-_*x*g,this._w=l*p*g+_*x*v;break;case"ZXY":this._x=_*p*g-l*x*v,this._y=l*x*g+_*p*v,this._z=l*p*v+_*x*g,this._w=l*p*g-_*x*v;break;case"ZYX":this._x=_*p*g-l*x*v,this._y=l*x*g+_*p*v,this._z=l*p*v-_*x*g,this._w=l*p*g+_*x*v;break;case"YZX":this._x=_*p*g+l*x*v,this._y=l*x*g+_*p*v,this._z=l*p*v-_*x*g,this._w=l*p*g-_*x*v;break;case"XZY":this._x=_*p*g-l*x*v,this._y=l*x*g-_*p*v,this._z=l*p*v+_*x*g,this._w=l*p*g+_*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],l=t[2],p=t[6],g=t[10],_=n+o+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-u)*x,this._y=(s-l)*x,this._z=(a-r)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(p-u)/x,this._x=.25*x,this._y=(r+a)/x,this._z=(s+l)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(s-l)/x,this._x=(r+a)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-r)/x,this._x=(s+l)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,l=t._z,p=t._w;return this._x=n*p+a*o+r*l-s*u,this._y=r*p+a*u+s*o-n*l,this._z=s*p+a*l+n*u-r*o,this._w=a*p-n*o-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let u=1-o*o;if(u<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let l=Math.sqrt(u),p=Math.atan2(l,o),g=Math.sin((1-t)*p)/l,_=Math.sin(t*p)/l;return this._w=a*g+this._w*_,this._x=n*g+this._x*_,this._y=r*g+this._y*_,this._z=s*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*r-o*n),p=2*(o*t-s*r),g=2*(s*n-a*t);return this.x=t+u*l+a*g-o*p,this.y=n+u*p+o*l-s*g,this.z=r+u*g+s*p-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jn(this.x,e.x,t.x),this.y=Jn(this.y,e.y,t.y),this.z=Jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jn(this.x,e,t),this.y=Jn(this.y,e,t),this.z=Jn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hp.copy(this).projectOnVector(e),this.sub(Hp)}reflect(e){return this.sub(Hp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hp=new Z,Ug=new Ni,vo=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($s.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($s.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$s.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$s):$s.fromBufferAttribute(s,a),$s.applyMatrix4(e.matrixWorld),this.expandByPoint($s);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mh.copy(n.boundingBox)),Mh.applyMatrix4(e.matrixWorld),this.union(Mh)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$s),$s.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qc),bh.subVectors(this.max,qc),Ul.subVectors(e.a,qc),Nl.subVectors(e.b,qc),Bl.subVectors(e.c,qc),lo.subVectors(Nl,Ul),co.subVectors(Bl,Nl),Wo.subVectors(Ul,Bl);let t=[0,-lo.z,lo.y,0,-co.z,co.y,0,-Wo.z,Wo.y,lo.z,0,-lo.x,co.z,0,-co.x,Wo.z,0,-Wo.x,-lo.y,lo.x,0,-co.y,co.x,0,-Wo.y,Wo.x,0];return!Vp(t,Ul,Nl,Bl,bh)||(t=[1,0,0,0,1,0,0,0,1],!Vp(t,Ul,Nl,Bl,bh))?!1:(Sh.crossVectors(lo,co),t=[Sh.x,Sh.y,Sh.z],Vp(t,Ul,Nl,Bl,bh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$s).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($s).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fa=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],$s=new Z,Mh=new vo,Ul=new Z,Nl=new Z,Bl=new Z,lo=new Z,co=new Z,Wo=new Z,qc=new Z,bh=new Z,Sh=new Z,qo=new Z;function Vp(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){qo.fromArray(i,s);let o=r.x*Math.abs(qo.x)+r.y*Math.abs(qo.y)+r.z*Math.abs(qo.z),u=e.dot(qo),l=t.dot(qo),p=n.dot(qo);if(Math.max(-Math.max(u,l,p),Math.min(u,l,p))>o)return!1}return!0}var p_=new vo,Xc=new Z,Gp=new Z,xo=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p_.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xc.subVectors(e,this.center);let t=Xc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xc.copy(e.center).add(Gp)),this.expandByPoint(Xc.copy(e.center).sub(Gp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ua=new Z,Wp=new Z,Eh=new Z,uo=new Z,qp=new Z,wh=new Z,Xp=new Z,el=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ua)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ua.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ua.copy(this.origin).addScaledVector(this.direction,t),Ua.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wp.copy(e).add(t).multiplyScalar(.5),Eh.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Wp);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Eh),o=uo.dot(this.direction),u=-uo.dot(Eh),l=uo.lengthSq(),p=Math.abs(1-a*a),g,_,x,v;if(p>0)if(g=a*u-o,_=a*o-u,v=s*p,g>=0)if(_>=-v)if(_<=v){let A=1/p;g*=A,_*=A,x=g*(g+a*_+2*o)+_*(a*g+_+2*u)+l}else _=s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+l;else _=-s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+l;else _<=-v?(g=Math.max(0,-(-a*s+o)),_=g>0?-s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+l):_<=v?(g=0,_=Math.min(Math.max(-s,-u),s),x=_*(_+2*u)+l):(g=Math.max(0,-(a*s+o)),_=g>0?s:Math.min(Math.max(-s,-u),s),x=-g*g+_*(_+2*u)+l);else _=a>0?-s:s,g=Math.max(0,-(a*_+o)),x=-g*g+_*(_+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Wp).addScaledVector(Eh,_),x}intersectSphere(e,t){Ua.subVectors(e.center,this.origin);let n=Ua.dot(this.direction),r=Ua.dot(Ua)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,u,l=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return l>=0?(n=(e.min.x-_.x)*l,r=(e.max.x-_.x)*l):(n=(e.max.x-_.x)*l,r=(e.min.x-_.x)*l),p>=0?(s=(e.min.y-_.y)*p,a=(e.max.y-_.y)*p):(s=(e.max.y-_.y)*p,a=(e.min.y-_.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(e.min.z-_.z)*g,u=(e.max.z-_.z)*g):(o=(e.max.z-_.z)*g,u=(e.min.z-_.z)*g),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ua)!==null}intersectTriangle(e,t,n,r,s){qp.subVectors(t,e),wh.subVectors(n,e),Xp.crossVectors(qp,wh);let a=this.direction.dot(Xp),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;uo.subVectors(this.origin,e);let u=o*this.direction.dot(wh.crossVectors(uo,wh));if(u<0)return null;let l=o*this.direction.dot(qp.cross(uo));if(l<0||u+l>a)return null;let p=-o*uo.dot(Xp);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class i{constructor(e,t,n,r,s,a,o,u,l,p,g,_,x,v,A,E){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,l,p,g,_,x,v,A,E)}set(e,t,n,r,s,a,o,u,l,p,g,_,x,v,A,E){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=u,y[2]=l,y[6]=p,y[10]=g,y[14]=_,y[3]=x,y[7]=v,y[11]=A,y[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zl.setFromMatrixColumn(e,0).length(),s=1/zl.setFromMatrixColumn(e,1).length(),a=1/zl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),l=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=-u*g,t[8]=l,t[1]=x+v*l,t[5]=_-A*l,t[9]=-o*u,t[2]=A-_*l,t[6]=v+x*l,t[10]=a*u}else if(e.order==="YXZ"){let _=u*p,x=u*g,v=l*p,A=l*g;t[0]=_+A*o,t[4]=v*o-x,t[8]=a*l,t[1]=a*g,t[5]=a*p,t[9]=-o,t[2]=x*o-v,t[6]=A+_*o,t[10]=a*u}else if(e.order==="ZXY"){let _=u*p,x=u*g,v=l*p,A=l*g;t[0]=_-A*o,t[4]=-a*g,t[8]=v+x*o,t[1]=x+v*o,t[5]=a*p,t[9]=A-_*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let _=a*p,x=a*g,v=o*p,A=o*g;t[0]=u*p,t[4]=v*l-x,t[8]=_*l+A,t[1]=u*g,t[5]=A*l+_,t[9]=x*l-v,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let _=a*u,x=a*l,v=o*u,A=o*l;t[0]=u*p,t[4]=A-_*g,t[8]=v*g+x,t[1]=g,t[5]=a*p,t[9]=-o*p,t[2]=-l*p,t[6]=x*g+v,t[10]=_-A*g}else if(e.order==="XZY"){let _=a*u,x=a*l,v=o*u,A=o*l;t[0]=u*p,t[4]=-g,t[8]=l*p,t[1]=_*g+A,t[5]=a*p,t[9]=x*g-v,t[2]=v*g-x,t[6]=o*p,t[10]=A*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m_,e,g_)}lookAt(e,t,n){let r=this.elements;return Ss.subVectors(e,t),Ss.lengthSq()===0&&(Ss.z=1),Ss.normalize(),ho.crossVectors(n,Ss),ho.lengthSq()===0&&(Math.abs(n.z)===1?Ss.x+=1e-4:Ss.z+=1e-4,Ss.normalize(),ho.crossVectors(n,Ss)),ho.normalize(),Th.crossVectors(Ss,ho),r[0]=ho.x,r[4]=Th.x,r[8]=Ss.x,r[1]=ho.y,r[5]=Th.y,r[9]=Ss.y,r[2]=ho.z,r[6]=Th.z,r[10]=Ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],l=n[12],p=n[1],g=n[5],_=n[9],x=n[13],v=n[2],A=n[6],E=n[10],y=n[14],X=n[3],F=n[7],P=n[11],te=n[15],W=r[0],Q=r[4],q=r[8],N=r[12],D=r[1],j=r[5],G=r[9],pe=r[13],_e=r[2],ke=r[6],xe=r[10],nt=r[14],he=r[3],yt=r[7],ht=r[11],At=r[15];return s[0]=a*W+o*D+u*_e+l*he,s[4]=a*Q+o*j+u*ke+l*yt,s[8]=a*q+o*G+u*xe+l*ht,s[12]=a*N+o*pe+u*nt+l*At,s[1]=p*W+g*D+_*_e+x*he,s[5]=p*Q+g*j+_*ke+x*yt,s[9]=p*q+g*G+_*xe+x*ht,s[13]=p*N+g*pe+_*nt+x*At,s[2]=v*W+A*D+E*_e+y*he,s[6]=v*Q+A*j+E*ke+y*yt,s[10]=v*q+A*G+E*xe+y*ht,s[14]=v*N+A*pe+E*nt+y*At,s[3]=X*W+F*D+P*_e+te*he,s[7]=X*Q+F*j+P*ke+te*yt,s[11]=X*q+F*G+P*xe+te*ht,s[15]=X*N+F*pe+P*nt+te*At,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],l=e[13],p=e[2],g=e[6],_=e[10],x=e[14],v=e[3],A=e[7],E=e[11],y=e[15];return v*(+s*u*g-r*l*g-s*o*_+n*l*_+r*o*x-n*u*x)+A*(+t*u*x-t*l*_+s*a*_-r*a*x+r*l*p-s*u*p)+E*(+t*l*g-t*o*x-s*a*g+n*a*x+s*o*p-n*l*p)+y*(-r*o*p-t*u*g+t*o*_+r*a*g-n*a*_+n*u*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],p=e[8],g=e[9],_=e[10],x=e[11],v=e[12],A=e[13],E=e[14],y=e[15],X=g*E*l-A*_*l+A*u*x-o*E*x-g*u*y+o*_*y,F=v*_*l-p*E*l-v*u*x+a*E*x+p*u*y-a*_*y,P=p*A*l-v*g*l+v*o*x-a*A*x-p*o*y+a*g*y,te=v*g*u-p*A*u-v*o*_+a*A*_+p*o*E-a*g*E,W=t*X+n*F+r*P+s*te;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/W;return e[0]=X*Q,e[1]=(A*_*s-g*E*s-A*r*x+n*E*x+g*r*y-n*_*y)*Q,e[2]=(o*E*s-A*u*s+A*r*l-n*E*l-o*r*y+n*u*y)*Q,e[3]=(g*u*s-o*_*s-g*r*l+n*_*l+o*r*x-n*u*x)*Q,e[4]=F*Q,e[5]=(p*E*s-v*_*s+v*r*x-t*E*x-p*r*y+t*_*y)*Q,e[6]=(v*u*s-a*E*s-v*r*l+t*E*l+a*r*y-t*u*y)*Q,e[7]=(a*_*s-p*u*s+p*r*l-t*_*l-a*r*x+t*u*x)*Q,e[8]=P*Q,e[9]=(v*g*s-p*A*s-v*n*x+t*A*x+p*n*y-t*g*y)*Q,e[10]=(a*A*s-v*o*s+v*n*l-t*A*l-a*n*y+t*o*y)*Q,e[11]=(p*o*s-a*g*s-p*n*l+t*g*l+a*n*x-t*o*x)*Q,e[12]=te*Q,e[13]=(p*A*r-v*g*r+v*n*_-t*A*_-p*n*E+t*g*E)*Q,e[14]=(v*o*r-a*A*r-v*n*u+t*A*u+a*n*E-t*o*E)*Q,e[15]=(a*g*r-p*o*r+p*n*u-t*g*u-a*n*_+t*o*_)*Q,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,l=s*a,p=s*o;return this.set(l*a+n,l*o-r*u,l*u+r*o,0,l*o+r*u,p*o+n,p*u-r*a,0,l*u-r*o,p*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,l=s+s,p=a+a,g=o+o,_=s*l,x=s*p,v=s*g,A=a*p,E=a*g,y=o*g,X=u*l,F=u*p,P=u*g,te=n.x,W=n.y,Q=n.z;return r[0]=(1-(A+y))*te,r[1]=(x+P)*te,r[2]=(v-F)*te,r[3]=0,r[4]=(x-P)*W,r[5]=(1-(_+y))*W,r[6]=(E+X)*W,r[7]=0,r[8]=(v+F)*Q,r[9]=(E-X)*Q,r[10]=(1-(_+A))*Q,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=zl.set(r[0],r[1],r[2]).length(),a=zl.set(r[4],r[5],r[6]).length(),o=zl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Js.copy(this);let l=1/s,p=1/a,g=1/o;return Js.elements[0]*=l,Js.elements[1]*=l,Js.elements[2]*=l,Js.elements[4]*=p,Js.elements[5]*=p,Js.elements[6]*=p,Js.elements[8]*=g,Js.elements[9]*=g,Js.elements[10]*=g,t.setFromRotationMatrix(Js),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ha){let u=this.elements,l=2*s/(t-e),p=2*s/(n-r),g=(t+e)/(t-e),_=(n+r)/(n-r),x,v;if(o===ha)x=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===tu)x=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ha){let u=this.elements,l=1/(t-e),p=1/(n-r),g=1/(a-s),_=(t+e)*l,x=(n+r)*p,v,A;if(o===ha)v=(a+s)*g,A=-2*g;else if(o===tu)v=s*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=2*l,u[4]=0,u[8]=0,u[12]=-_,u[1]=0,u[5]=2*p,u[9]=0,u[13]=-x,u[2]=0,u[6]=0,u[10]=A,u[14]=-v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zl=new Z,Js=new yi,m_=new Z(0,0,0),g_=new Z(1,1,1),ho=new Z,Th=new Z,Ss=new Z,Ng=new yi,Bg=new Ni,jr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],l=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Jn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ng.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ng,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jr.DEFAULT_ORDER="XYZ";var jl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v_=0,zg=new Z,kl=new Ni,Na=new yi,Ah=new Z,Zc=new Z,x_=new Z,__=new Ni,kg=new Z(1,0,0),Og=new Z(0,1,0),Hg=new Z(0,0,1),Vg={type:"added"},y_={type:"removed"},Ol={type:"childadded",child:null},Zp={type:"childremoved",child:null},Er=class i extends Oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=uc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new jr,n=new Ni,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yi},normalMatrix:{value:new kn}}),this.matrix=new yi,this.matrixWorld=new yi,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kl.setFromAxisAngle(e,t),this.quaternion.multiply(kl),this}rotateOnWorldAxis(e,t){return kl.setFromAxisAngle(e,t),this.quaternion.premultiply(kl),this}rotateX(e){return this.rotateOnAxis(kg,e)}rotateY(e){return this.rotateOnAxis(Og,e)}rotateZ(e){return this.rotateOnAxis(Hg,e)}translateOnAxis(e,t){return zg.copy(e).applyQuaternion(this.quaternion),this.position.add(zg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kg,e)}translateY(e){return this.translateOnAxis(Og,e)}translateZ(e){return this.translateOnAxis(Hg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Na.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ah.copy(e):Ah.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Na.lookAt(Zc,Ah,this.up):Na.lookAt(Ah,Zc,this.up),this.quaternion.setFromRotationMatrix(Na),r&&(Na.extractRotation(r.matrixWorld),kl.setFromRotationMatrix(Na),this.quaternion.premultiply(kl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vg),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y_),Zp.child=e,this.dispatchEvent(Zp),Zp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Na.multiply(e.parent.matrixWorld)),e.applyMatrix4(Na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vg),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zc,e,x_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zc,__,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let l=0,p=u.length;l<p;l++){let g=u[l];s(e.shapes,g)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),l=a(e.textures),p=a(e.images),g=a(e.shapes),_=a(e.skeletons),x=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let u=[];for(let l in o){let p=o[l];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Er.DEFAULT_UP=new Z(0,1,0);Er.DEFAULT_MATRIX_AUTO_UPDATE=!0;Er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qs=new Z,Ba=new Z,Yp=new Z,za=new Z,Hl=new Z,Vl=new Z,Gg=new Z,Kp=new Z,$p=new Z,Jp=new Z,Qp=new ti,jp=new ti,e0=new ti,mo=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qs.subVectors(e,t),r.cross(Qs);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qs.subVectors(r,t),Ba.subVectors(n,t),Yp.subVectors(e,t);let a=Qs.dot(Qs),o=Qs.dot(Ba),u=Qs.dot(Yp),l=Ba.dot(Ba),p=Ba.dot(Yp),g=a*l-o*o;if(g===0)return s.set(0,0,0),null;let _=1/g,x=(l*u-o*p)*_,v=(a*p-o*u)*_;return s.set(1-x-v,v,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,t,n,r,s,a,o,u){return this.getBarycoord(e,t,n,r,za)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,za.x),u.addScaledVector(a,za.y),u.addScaledVector(o,za.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return Qp.setScalar(0),jp.setScalar(0),e0.setScalar(0),Qp.fromBufferAttribute(e,t),jp.fromBufferAttribute(e,n),e0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qp,s.x),a.addScaledVector(jp,s.y),a.addScaledVector(e0,s.z),a}static isFrontFacing(e,t,n,r){return Qs.subVectors(n,t),Ba.subVectors(e,t),Qs.cross(Ba).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qs.subVectors(this.c,this.b),Ba.subVectors(this.a,this.b),Qs.cross(Ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Hl.subVectors(r,n),Vl.subVectors(s,n),Kp.subVectors(e,n);let u=Hl.dot(Kp),l=Vl.dot(Kp);if(u<=0&&l<=0)return t.copy(n);$p.subVectors(e,r);let p=Hl.dot($p),g=Vl.dot($p);if(p>=0&&g<=p)return t.copy(r);let _=u*g-p*l;if(_<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Hl,a);Jp.subVectors(e,s);let x=Hl.dot(Jp),v=Vl.dot(Jp);if(v>=0&&x<=v)return t.copy(s);let A=x*l-u*v;if(A<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Vl,o);let E=p*v-x*g;if(E<=0&&g-p>=0&&x-v>=0)return Gg.subVectors(s,r),o=(g-p)/(g-p+(x-v)),t.copy(r).addScaledVector(Gg,o);let y=1/(E+A+_);return a=A*y,o=_*y,t.copy(n).addScaledVector(Hl,a).addScaledVector(Vl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Z1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fo={h:0,s:0,l:0},Rh={h:0,s:0,l:0};function t0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ri.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ri.workingColorSpace){return this.r=e,this.g=t,this.b=n,ri.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ri.workingColorSpace){if(e=u_(e,1),t=Jn(t,0,1),n=Jn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=t0(a,s,e+1/3),this.g=t0(a,s,e),this.b=t0(a,s,e-1/3)}return ri.toWorkingColorSpace(this,r),this}setStyle(e,t=Hi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hi){let n=Z1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=Zl(e.r),this.g=Zl(e.g),this.b=Zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hi){return ri.fromWorkingColorSpace(Br.copy(this),e),Math.round(Jn(Br.r*255,0,255))*65536+Math.round(Jn(Br.g*255,0,255))*256+Math.round(Jn(Br.b*255,0,255))}getHexString(e=Hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ri.workingColorSpace){ri.fromWorkingColorSpace(Br.copy(this),t);let n=Br.r,r=Br.g,s=Br.b,a=Math.max(n,r,s),o=Math.min(n,r,s),u,l,p=(o+a)/2;if(o===a)u=0,l=0;else{let g=a-o;switch(l=p<=.5?g/(a+o):g/(2-a-o),a){case n:u=(r-s)/g+(r<s?6:0);break;case r:u=(s-n)/g+2;break;case s:u=(n-r)/g+4;break}u/=6}return e.h=u,e.s=l,e.l=p,e}getRGB(e,t=ri.workingColorSpace){return ri.fromWorkingColorSpace(Br.copy(this),t),e.r=Br.r,e.g=Br.g,e.b=Br.b,e}getStyle(e=Hi){ri.fromWorkingColorSpace(Br.copy(this),e);let t=Br.r,n=Br.g,r=Br.b;return e!==Hi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(fo),this.setHSL(fo.h+e,fo.s+t,fo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fo),e.getHSL(Rh);let n=zp(fo.h,Rh.h,t),r=zp(fo.s,Rh.s,t),s=zp(fo.l,Rh.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Br=new dn;dn.NAMES=Z1;var M_=0,fa=class extends Oa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=uc(),this.name="",this.type="Material",this.blending=$o,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kl,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dn(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(n.blending=this.blending),this.side!==js&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zh&&(n.blendSrc=this.blendSrc),this.blendDst!==Kl&&(n.blendDst=this.blendDst),this.blendEquation!==go&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let u=s[o];delete u.metadata,a.push(u)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Or=class extends fa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tr=new Z,Ch=new lt,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=m0,this.updateRanges=[],this.gpuType=Ns,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix3(e),this.setXY(t,Ch.x,Ch.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix4(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyNormalMatrix(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.transformDirection(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fs(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wc(t,this.array)),t}setX(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wc(t,this.array)),t}setY(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wc(t,this.array)),t}setW(e,t){return this.normalized&&(t=fs(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=fs(t,this.array),n=fs(n,this.array),r=fs(r,this.array),s=fs(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==m0&&(e.usage=this.usage),e}};var ru=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var su=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var si=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},b_=0,Ds=new yi,n0=new Er,Gl=new Z,Es=new vo,Yc=new vo,Sr=new Z,ai=class i extends Oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=uc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(G0(e)?su:ru)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new kn().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ds.makeRotationFromQuaternion(e),this.applyMatrix4(Ds),this}rotateX(e){return Ds.makeRotationX(e),this.applyMatrix4(Ds),this}rotateY(e){return Ds.makeRotationY(e),this.applyMatrix4(Ds),this}rotateZ(e){return Ds.makeRotationZ(e),this.applyMatrix4(Ds),this}translate(e,t,n){return Ds.makeTranslation(e,t,n),this.applyMatrix4(Ds),this}scale(e,t,n){return Ds.makeScale(e,t,n),this.applyMatrix4(Ds),this}lookAt(e){return n0.lookAt(e),n0.updateMatrix(),this.applyMatrix4(n0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gl).negate(),this.translate(Gl.x,Gl.y,Gl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Es.setFromBufferAttribute(s),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,Es.min),this.boundingBox.expandByPoint(Sr),Sr.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(Sr)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Es.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yc.setFromBufferAttribute(o),this.morphTargetsRelative?(Sr.addVectors(Es.min,Yc.min),Es.expandByPoint(Sr),Sr.addVectors(Es.max,Yc.max),Es.expandByPoint(Sr)):(Es.expandByPoint(Yc.min),Es.expandByPoint(Yc.max))}Es.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Sr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Sr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],u=this.morphTargetsRelative;for(let l=0,p=o.count;l<p;l++)Sr.fromBufferAttribute(o,l),u&&(Gl.fromBufferAttribute(e,l),Sr.add(Gl)),r=Math.max(r,n.distanceToSquared(Sr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],u=[];for(let q=0;q<n.count;q++)o[q]=new Z,u[q]=new Z;let l=new Z,p=new Z,g=new Z,_=new lt,x=new lt,v=new lt,A=new Z,E=new Z;function y(q,N,D){l.fromBufferAttribute(n,q),p.fromBufferAttribute(n,N),g.fromBufferAttribute(n,D),_.fromBufferAttribute(s,q),x.fromBufferAttribute(s,N),v.fromBufferAttribute(s,D),p.sub(l),g.sub(l),x.sub(_),v.sub(_);let j=1/(x.x*v.y-v.x*x.y);isFinite(j)&&(A.copy(p).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(j),E.copy(g).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(j),o[q].add(A),o[N].add(A),o[D].add(A),u[q].add(E),u[N].add(E),u[D].add(E))}let X=this.groups;X.length===0&&(X=[{start:0,count:e.count}]);for(let q=0,N=X.length;q<N;++q){let D=X[q],j=D.start,G=D.count;for(let pe=j,_e=j+G;pe<_e;pe+=3)y(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}let F=new Z,P=new Z,te=new Z,W=new Z;function Q(q){te.fromBufferAttribute(r,q),W.copy(te);let N=o[q];F.copy(N),F.sub(te.multiplyScalar(te.dot(N))).normalize(),P.crossVectors(W,N);let j=P.dot(u[q])<0?-1:1;a.setXYZW(q,F.x,F.y,F.z,j)}for(let q=0,N=X.length;q<N;++q){let D=X[q],j=D.start,G=D.count;for(let pe=j,_e=j+G;pe<_e;pe+=3)Q(e.getX(pe+0)),Q(e.getX(pe+1)),Q(e.getX(pe+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,x=n.count;_<x;_++)n.setXYZ(_,0,0,0);let r=new Z,s=new Z,a=new Z,o=new Z,u=new Z,l=new Z,p=new Z,g=new Z;if(e)for(let _=0,x=e.count;_<x;_+=3){let v=e.getX(_+0),A=e.getX(_+1),E=e.getX(_+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,A),a.fromBufferAttribute(t,E),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,A),l.fromBufferAttribute(n,E),o.add(p),u.add(p),l.add(p),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(E,l.x,l.y,l.z)}else for(let _=0,x=t.count;_<x;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),a.fromBufferAttribute(t,_+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sr.fromBufferAttribute(e,t),Sr.normalize(),e.setXYZ(t,Sr.x,Sr.y,Sr.z)}toNonIndexed(){function e(o,u){let l=o.array,p=o.itemSize,g=o.normalized,_=new l.constructor(u.length*p),x=0,v=0;for(let A=0,E=u.length;A<E;A++){o.isInterleavedBufferAttribute?x=u[A]*o.data.stride+o.offset:x=u[A]*p;for(let y=0;y<p;y++)_[v++]=l[x++]}return new jt(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let u=r[o],l=e(u,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let u=[],l=s[o];for(let p=0,g=l.length;p<g;p++){let _=l[p],x=e(_,n);u.push(x)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let l=n[u];e.data.attributes[u]=l.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],p=[];for(let g=0,_=l.length;g<_;g++){let x=l[g];p.push(x.toJSON(e.data))}p.length>0&&(r[u]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let p=r[l];this.setAttribute(l,p.clone(t))}let s=e.morphAttributes;for(let l in s){let p=[],g=s[l];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(t));this.morphAttributes[l]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,p=a.length;l<p;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wg=new yi,Xo=new el,Ph=new xo,qg=new Z,Ih=new Z,Lh=new Z,Dh=new Z,i0=new Z,Fh=new Z,Xg=new Z,Uh=new Z,On=class extends Er{constructor(e=new ai,t=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Fh.set(0,0,0);for(let u=0,l=s.length;u<l;u++){let p=o[u],g=s[u];p!==0&&(i0.fromBufferAttribute(g,e),a?Fh.addScaledVector(i0,p):Fh.addScaledVector(i0.sub(t),p))}t.add(Fh)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ph.copy(n.boundingSphere),Ph.applyMatrix4(s),Xo.copy(e.ray).recast(e.near),!(Ph.containsPoint(Xo.origin)===!1&&(Xo.intersectSphere(Ph,qg)===null||Xo.origin.distanceToSquared(qg)>(e.far-e.near)**2))&&(Wg.copy(s).invert(),Xo.copy(e.ray).applyMatrix4(Wg),!(n.boundingBox!==null&&Xo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xo)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,l=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,_=s.groups,x=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],X=Math.max(E.start,x.start),F=Math.min(o.count,Math.min(E.start+E.count,x.start+x.count));for(let P=X,te=F;P<te;P+=3){let W=o.getX(P),Q=o.getX(P+1),q=o.getX(P+2);r=Nh(this,y,e,n,l,p,g,W,Q,q),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(o.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let X=o.getX(E),F=o.getX(E+1),P=o.getX(E+2);r=Nh(this,a,e,n,l,p,g,X,F,P),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let v=0,A=_.length;v<A;v++){let E=_[v],y=a[E.materialIndex],X=Math.max(E.start,x.start),F=Math.min(u.count,Math.min(E.start+E.count,x.start+x.count));for(let P=X,te=F;P<te;P+=3){let W=P,Q=P+1,q=P+2;r=Nh(this,y,e,n,l,p,g,W,Q,q),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=E.materialIndex,t.push(r))}}else{let v=Math.max(0,x.start),A=Math.min(u.count,x.start+x.count);for(let E=v,y=A;E<y;E+=3){let X=E,F=E+1,P=E+2;r=Nh(this,a,e,n,l,p,g,X,F,P),r&&(r.faceIndex=Math.floor(E/3),t.push(r))}}}};function S_(i,e,t,n,r,s,a,o){let u;if(e.side===ir?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,e.side===js,o),u===null)return null;Uh.copy(o),Uh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Uh);return l<t.near||l>t.far?null:{distance:l,point:Uh.clone(),object:i}}function Nh(i,e,t,n,r,s,a,o,u,l){i.getVertexPosition(o,Ih),i.getVertexPosition(u,Lh),i.getVertexPosition(l,Dh);let p=S_(i,e,t,n,Ih,Lh,Dh,Xg);if(p){let g=new Z;mo.getBarycoord(Xg,Ih,Lh,Dh,g),r&&(p.uv=mo.getInterpolatedAttribute(r,o,u,l,g,new lt)),s&&(p.uv1=mo.getInterpolatedAttribute(s,o,u,l,g,new lt)),a&&(p.normal=mo.getInterpolatedAttribute(a,o,u,l,g,new Z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let _={a:o,b:u,c:l,normal:new Z,materialIndex:0};mo.getNormal(Ih,Lh,Dh,_.normal),p.face=_,p.barycoord=g}return p}var da=class i extends ai{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let u=[],l=[],p=[],g=[],_=0,x=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new si(l,3)),this.setAttribute("normal",new si(p,3)),this.setAttribute("uv",new si(g,2));function v(A,E,y,X,F,P,te,W,Q,q,N){let D=P/Q,j=te/q,G=P/2,pe=te/2,_e=W/2,ke=Q+1,xe=q+1,nt=0,he=0,yt=new Z;for(let ht=0;ht<xe;ht++){let At=ht*j-pe;for(let Vt=0;Vt<ke;Vt++){let Bn=Vt*D-G;yt[A]=Bn*X,yt[E]=At*F,yt[y]=_e,l.push(yt.x,yt.y,yt.z),yt[A]=0,yt[E]=0,yt[y]=W>0?1:-1,p.push(yt.x,yt.y,yt.z),g.push(Vt/Q),g.push(1-ht/q),nt+=1}}for(let ht=0;ht<q;ht++)for(let At=0;At<Q;At++){let Vt=_+At+ke*ht,Bn=_+At+ke*(ht+1),be=_+(At+1)+ke*(ht+1),ct=_+(At+1)+ke*ht;u.push(Vt,Bn,ct),u.push(Bn,be,ct),he+=6}o.addGroup(x,he,N),x+=he,_+=nt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vr(i){let e={};for(let t=0;t<i.length;t++){let n=dl(i[t]);for(let r in n)e[r]=n[r]}return e}function E_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function W0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ri.workingColorSpace}var Wa={clone:dl,merge:Vr},w_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends fa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w_,this.fragmentShader=T_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dl(e.uniforms),this.uniformsGroups=E_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},au=class extends Er{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yi,this.projectionMatrix=new yi,this.projectionMatrixInverse=new yi,this.coordinateSystem=ha}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},po=new Z,Zg=new lt,Yg=new lt,Pr=class extends au{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Bp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){po.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(po.x,po.y).multiplyScalar(-e/po.z),po.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(po.x,po.y).multiplyScalar(-e/po.z)}getViewSize(e,t){return this.getViewBounds(e,Zg,Yg),t.subVectors(Yg,Zg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bp*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/l,r*=a.width/u,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wl=-90,ql=1,jh=class extends Er{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pr(Wl,ql,e,t);r.layers=this.layers,this.add(r);let s=new Pr(Wl,ql,e,t);s.layers=this.layers,this.add(s);let a=new Pr(Wl,ql,e,t);a.layers=this.layers,this.add(a);let o=new Pr(Wl,ql,e,t);o.layers=this.layers,this.add(o);let u=new Pr(Wl,ql,e,t);u.layers=this.layers,this.add(u);let l=new Pr(Wl,ql,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,u]=t;for(let l of t)this.remove(l);if(e===ha)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===tu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,u,l,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,r),e.render(t,p),e.setRenderTarget(g,_,x),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ou=class extends hr{constructor(e,t,n,r,s,a,o,u,l,p){e=e!==void 0?e:[],t=t!==void 0?t:cl,super(e,t,n,r,s,a,o,u,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ef=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ou(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ws}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new da(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:dl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ir,blending:ea});s.uniforms.tEquirect.value=t;let a=new On(r,s),o=t.minFilter;return t.minFilter===wo&&(t.minFilter=ws),new jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var tl=class extends Er{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ec=class extends hr{constructor(e=null,t=1,n=1,r,s,a,o,u,l=kr,p=kr,g,_){super(null,a,o,u,l,p,r,s,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var r0=new Z,A_=new Z,R_=new kn,zr=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=r0.subVectors(n,t).cross(A_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(r0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R_.getNormalMatrix(e),r=this.coplanarPoint(r0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zo=new xo,Bh=new Z,tc=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,s=new zr,a=new zr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ha){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],u=r[3],l=r[4],p=r[5],g=r[6],_=r[7],x=r[8],v=r[9],A=r[10],E=r[11],y=r[12],X=r[13],F=r[14],P=r[15];if(n[0].setComponents(u-s,_-l,E-x,P-y).normalize(),n[1].setComponents(u+s,_+l,E+x,P+y).normalize(),n[2].setComponents(u+a,_+p,E+v,P+X).normalize(),n[3].setComponents(u-a,_-p,E-v,P-X).normalize(),n[4].setComponents(u-o,_-g,E-A,P-F).normalize(),t===ha)n[5].setComponents(u+o,_+g,E+A,P+F).normalize();else if(t===tu)n[5].setComponents(o,g,A,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zo)}intersectsSprite(e){return Zo.center.set(0,0,0),Zo.radius=.7071067811865476,Zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bh.x=r.normal.x>0?e.max.x:e.min.x,Bh.y=r.normal.y>0?e.max.y:e.min.y,Bh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nc=class extends fa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tf=new Z,nf=new Z,Kg=new yi,Kc=new el,zh=new xo,s0=new Z,$g=new Z,rf=class extends Er{constructor(e=new ai,t=new nc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)tf.fromBufferAttribute(t,r-1),nf.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=tf.distanceTo(nf);e.setAttribute("lineDistance",new si(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(r),zh.radius+=s,e.ray.intersectsSphere(zh)===!1)return;Kg.copy(r).invert(),Kc.copy(e.ray).applyMatrix4(Kg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,p=n.index,_=n.attributes.position;if(p!==null){let x=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=l){let y=p.getX(A),X=p.getX(A+1),F=kh(this,e,Kc,u,y,X);F&&t.push(F)}if(this.isLineLoop){let A=p.getX(v-1),E=p.getX(x),y=kh(this,e,Kc,u,A,E);y&&t.push(y)}}else{let x=Math.max(0,a.start),v=Math.min(_.count,a.start+a.count);for(let A=x,E=v-1;A<E;A+=l){let y=kh(this,e,Kc,u,A,A+1);y&&t.push(y)}if(this.isLineLoop){let A=kh(this,e,Kc,u,v-1,x);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function kh(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(tf.fromBufferAttribute(a,r),nf.fromBufferAttribute(a,s),t.distanceSqToSegment(tf,nf,s0,$g)>n)return;s0.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(s0);if(!(u<e.near||u>e.far))return{distance:u,point:$g.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Jg=new Z,Qg=new Z,Fs=class extends rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Jg.fromBufferAttribute(t,r),Qg.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Jg.distanceTo(Qg);e.setAttribute("lineDistance",new si(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sf=class extends fa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jg=new yi,g0=new el,Oh=new xo,Hh=new Z,_o=class extends Er{constructor(e=new ai,t=new sf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oh.copy(n.boundingSphere),Oh.applyMatrix4(r),Oh.radius+=s,e.ray.intersectsSphere(Oh)===!1)return;jg.copy(r).invert(),g0.copy(e.ray).applyMatrix4(jg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=n.index,g=n.attributes.position;if(l!==null){let _=Math.max(0,a.start),x=Math.min(l.count,a.start+a.count);for(let v=_,A=x;v<A;v++){let E=l.getX(v);Hh.fromBufferAttribute(g,E),e1(Hh,E,u,r,e,t,this)}}else{let _=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=_,A=x;v<A;v++)Hh.fromBufferAttribute(g,v),e1(Hh,v,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function e1(i,e,t,n,r,s,a){let o=g0.distanceSqToPoint(i);if(o<t){let u=new Z;g0.closestPointToPoint(i,u),u.applyMatrix4(n);let l=r.ray.origin.distanceTo(u);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ds=class extends Er{constructor(){super(),this.isGroup=!0,this.type="Group"}},lu=class extends hr{constructor(e,t,n,r,s,a,o,u,l){super(e,t,n,r,s,a,o,u,l),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:ws,this.magFilter=s!==void 0?s:ws,this.generateMipmaps=!1;let p=this;function g(){p.needsUpdate=!0,e.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(g)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var cu=class extends hr{constructor(e,t,n,r,s,a,o,u,l){super(e,t,n,r,s,a,o,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},uu=class extends hr{constructor(e,t,n,r,s,a,o,u,l,p=Ko){if(p!==Ko&&p!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===Ko&&(n=To),n===void 0&&p===Qo&&(n=hl),super(null,r,s,a,o,u,p,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kr,this.minFilter=u!==void 0?u:kr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ts=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,u=s-1,l;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)u=r-1;else{u=r;break}if(r=u,n[r]===a)return r/(s-1);let p=n[r],_=n[r+1]-p,x=(a-p)/_;return(r+x)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),u=t||(a.isVector2?new lt:new Z);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new Z,r=[],s=[],a=[],o=new Z,u=new yi;for(let x=0;x<=e;x++){let v=x/e;r[x]=this.getTangentAt(v,new Z)}s[0]=new Z,a[0]=new Z;let l=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=l&&(l=p,n.set(1,0,0)),g<=l&&(l=g,n.set(0,1,0)),_<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let x=1;x<=e;x++){if(s[x]=s[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(r[x-1],r[x]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Jn(r[x-1].dot(r[x]),-1,1));s[x].applyMatrix4(u.makeRotationAxis(o,v))}a[x].crossVectors(r[x],s[x])}if(t===!0){let x=Math.acos(Jn(s[0].dot(s[e]),-1,1));x/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(x=-x);for(let v=1;v<=e;v++)s[v].applyMatrix4(u.makeRotationAxis(r[v],x*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ic=class extends Ts{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new lt){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,x=l-this.aY;u=_*p-x*g+this.aX,l=_*g+x*p+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},af=class extends ic{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function q0(){let i=0,e=0,t=0,n=0;function r(s,a,o,u){i=s,e=o,t=-3*s+3*a-2*o-u,n=2*s-2*a+o+u}return{initCatmullRom:function(s,a,o,u,l){r(a,o,l*(o-s),l*(u-a))},initNonuniformCatmullRom:function(s,a,o,u,l,p,g){let _=(a-s)/l-(o-s)/(l+p)+(o-a)/p,x=(o-a)/p-(u-a)/(p+g)+(u-o)/g;_*=p,x*=p,r(a,o,_,x)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Vh=new Z,a0=new q0,o0=new q0,l0=new q0,rc=class extends Ts{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:u===0&&o===s-1&&(o=s-2,u=1);let l,p;this.closed||o>0?l=r[(o-1)%s]:(Vh.subVectors(r[0],r[1]).add(r[0]),l=Vh);let g=r[o%s],_=r[(o+1)%s];if(this.closed||o+2<s?p=r[(o+2)%s]:(Vh.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(g),x),A=Math.pow(g.distanceToSquared(_),x),E=Math.pow(_.distanceToSquared(p),x);A<1e-4&&(A=1),v<1e-4&&(v=A),E<1e-4&&(E=A),a0.initNonuniformCatmullRom(l.x,g.x,_.x,p.x,v,A,E),o0.initNonuniformCatmullRom(l.y,g.y,_.y,p.y,v,A,E),l0.initNonuniformCatmullRom(l.z,g.z,_.z,p.z,v,A,E)}else this.curveType==="catmullrom"&&(a0.initCatmullRom(l.x,g.x,_.x,p.x,this.tension),o0.initCatmullRom(l.y,g.y,_.y,p.y,this.tension),l0.initCatmullRom(l.z,g.z,_.z,p.z,this.tension));return n.set(a0.calc(u),o0.calc(u),l0.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function t1(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,u=i*o;return(2*t-2*n+s+a)*u+(-3*t+3*n-2*s-a)*o+s*i+t}function C_(i,e){let t=1-i;return t*t*e}function P_(i,e){return 2*(1-i)*i*e}function I_(i,e){return i*i*e}function Jc(i,e,t,n){return C_(i,e)+P_(i,t)+I_(i,n)}function L_(i,e){let t=1-i;return t*t*t*e}function D_(i,e){let t=1-i;return 3*t*t*i*e}function F_(i,e){return 3*(1-i)*i*i*e}function U_(i,e){return i*i*i*e}function Qc(i,e,t,n,r){return L_(i,e)+D_(i,t)+F_(i,n)+U_(i,r)}var hu=class extends Ts{constructor(e=new lt,t=new lt,n=new lt,r=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qc(e,r.x,s.x,a.x,o.x),Qc(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},of=class extends Ts{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qc(e,r.x,s.x,a.x,o.x),Qc(e,r.y,s.y,a.y,o.y),Qc(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fu=class extends Ts{constructor(e=new lt,t=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new lt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new lt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lf=class extends Ts{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends Ts{constructor(e=new lt,t=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new lt){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Jc(e,r.x,s.x,a.x),Jc(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Ts{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Jc(e,r.x,s.x,a.x),Jc(e,r.y,s.y,a.y),Jc(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new lt){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,u=r[a===0?a:a-1],l=r[a],p=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(t1(o,u.x,l.x,p.x,g.x),t1(o,u.y,l.y,p.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new lt().fromArray(r))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:rc,CubicBezierCurve:hu,CubicBezierCurve3:of,EllipseCurve:ic,LineCurve:fu,LineCurve3:lf,QuadraticBezierCurve:du,QuadraticBezierCurve3:pu,SplineCurve:mu}),uf=class extends Ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],u=o.getLength(),l=u===0?0:1-a/u;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let l=0;l<u.length;l++){let p=u[l];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new cf[r.type]().fromJSON(r))}return this}},nl=class extends uf{constructor(e){super(),this.type="Path",this.currentPoint=new lt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fu(this.currentPoint.clone(),new lt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new du(this.currentPoint.clone(),new lt(e,t),new lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new hu(this.currentPoint.clone(),new lt(e,t),new lt(n,r),new lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,u){let l=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+l,t+p,n,r,s,a,o,u),this}absellipse(e,t,n,r,s,a,o,u){let l=new ic(e,t,n,r,s,a,o,u);if(this.curves.length>0){let g=l.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(l);let p=l.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var yo=class i extends ai{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};let l=this;r=Math.floor(r),s=Math.floor(s);let p=[],g=[],_=[],x=[],v=0,A=[],E=n/2,y=0;X(),a===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(p),this.setAttribute("position",new si(g,3)),this.setAttribute("normal",new si(_,3)),this.setAttribute("uv",new si(x,2));function X(){let P=new Z,te=new Z,W=0,Q=(t-e)/n;for(let q=0;q<=s;q++){let N=[],D=q/s,j=D*(t-e)+e;for(let G=0;G<=r;G++){let pe=G/r,_e=pe*u+o,ke=Math.sin(_e),xe=Math.cos(_e);te.x=j*ke,te.y=-D*n+E,te.z=j*xe,g.push(te.x,te.y,te.z),P.set(ke,Q,xe).normalize(),_.push(P.x,P.y,P.z),x.push(pe,1-D),N.push(v++)}A.push(N)}for(let q=0;q<r;q++)for(let N=0;N<s;N++){let D=A[N][q],j=A[N+1][q],G=A[N+1][q+1],pe=A[N][q+1];(e>0||N!==0)&&(p.push(D,j,pe),W+=3),(t>0||N!==s-1)&&(p.push(j,G,pe),W+=3)}l.addGroup(y,W,0),y+=W}function F(P){let te=v,W=new lt,Q=new Z,q=0,N=P===!0?e:t,D=P===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,E*D,0),_.push(0,D,0),x.push(.5,.5),v++;let j=v;for(let G=0;G<=r;G++){let _e=G/r*u+o,ke=Math.cos(_e),xe=Math.sin(_e);Q.x=N*xe,Q.y=E*D,Q.z=N*ke,g.push(Q.x,Q.y,Q.z),_.push(0,D,0),W.x=ke*.5+.5,W.y=xe*.5*D+.5,x.push(W.x,W.y),v++}for(let G=0;G<r;G++){let pe=te+G,_e=j+G;P===!0?p.push(_e,_e+1,pe):p.push(_e+1,_e,pe),q+=3}l.addGroup(y,q,P===!0?1:2),y+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mo=class extends nl{constructor(e){super(e),this.uuid=uc(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new nl().fromJSON(r))}return this}},N_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Y1(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,u,l,p,g,_,x;if(n&&(s=H_(i,e,s,t)),i.length>80*t){o=l=i[0],u=p=i[1];for(let v=t;v<r;v+=t)g=i[v],_=i[v+1],g<o&&(o=g),_<u&&(u=_),g>l&&(l=g),_>p&&(p=_);x=Math.max(l-o,p-u),x=x!==0?32767/x:0}return gu(s,a,t,o,u,x,0),a}};function Y1(i,e,t,n,r){let s,a;if(r===Q_(i,e,t,n)>0)for(s=e;s<t;s+=n)a=n1(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=n1(s,i[s],i[s+1],a);return a&&yd(a,a.next)&&(xu(a),a=a.next),a}function il(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yd(t,t.next)||Vi(t.prev,t,t.next)===0)){if(xu(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gu(i,e,t,n,r,s,a){if(!i)return;!a&&s&&X_(i,n,r,s);let o=i,u,l;for(;i.prev!==i.next;){if(u=i.prev,l=i.next,s?z_(i,n,r,s):B_(i)){e.push(u.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),xu(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=k_(il(i),e,t),gu(i,e,t,n,r,s,2)):a===2&&O_(i,e,t,n,r,s):gu(il(i),e,t,n,r,s,1);break}}}function B_(i){let e=i.prev,t=i,n=i.next;if(Vi(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,u=t.y,l=n.y,p=r<s?r<a?r:a:s<a?s:a,g=o<u?o<l?o:l:u<l?u:l,_=r>s?r>a?r:a:s>a?s:a,x=o>u?o>l?o:l:u>l?u:l,v=n.next;for(;v!==e;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&Xl(r,o,s,u,a,l,v.x,v.y)&&Vi(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function z_(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Vi(r,s,a)>=0)return!1;let o=r.x,u=s.x,l=a.x,p=r.y,g=s.y,_=a.y,x=o<u?o<l?o:l:u<l?u:l,v=p<g?p<_?p:_:g<_?g:_,A=o>u?o>l?o:l:u>l?u:l,E=p>g?p>_?p:_:g>_?g:_,y=v0(x,v,e,t,n),X=v0(A,E,e,t,n),F=i.prevZ,P=i.nextZ;for(;F&&F.z>=y&&P&&P.z<=X;){if(F.x>=x&&F.x<=A&&F.y>=v&&F.y<=E&&F!==r&&F!==a&&Xl(o,p,u,g,l,_,F.x,F.y)&&Vi(F.prev,F,F.next)>=0||(F=F.prevZ,P.x>=x&&P.x<=A&&P.y>=v&&P.y<=E&&P!==r&&P!==a&&Xl(o,p,u,g,l,_,P.x,P.y)&&Vi(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;F&&F.z>=y;){if(F.x>=x&&F.x<=A&&F.y>=v&&F.y<=E&&F!==r&&F!==a&&Xl(o,p,u,g,l,_,F.x,F.y)&&Vi(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;P&&P.z<=X;){if(P.x>=x&&P.x<=A&&P.y>=v&&P.y<=E&&P!==r&&P!==a&&Xl(o,p,u,g,l,_,P.x,P.y)&&Vi(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function k_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!yd(r,s)&&K1(r,n,n.next,s)&&vu(r,s)&&vu(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),xu(n),xu(n.next),n=i=s),n=n.next}while(n!==i);return il(n)}function O_(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K_(a,o)){let u=$1(a,o);a=il(a,a.next),u=il(u,u.next),gu(a,e,t,n,r,s,0),gu(u,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function H_(i,e,t,n){let r=[],s,a,o,u,l;for(s=0,a=e.length;s<a;s++)o=e[s]*n,u=s<a-1?e[s+1]*n:i.length,l=Y1(i,o,u,n,!1),l===l.next&&(l.steiner=!0),r.push(Y_(l));for(r.sort(V_),s=0;s<r.length;s++)t=G_(r[s],t);return t}function V_(i,e){return i.x-e.x}function G_(i,e){let t=W_(i,e);if(!t)return e;let n=$1(t,i);return il(n,n.next),il(t,t.next)}function W_(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>n&&(n=_,r=t.x<t.next.x?t:t.next,_===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,u=r.x,l=r.y,p=1/0,g;t=r;do s>=t.x&&t.x>=u&&s!==t.x&&Xl(a<l?s:n,a,u,l,a<l?n:s,a,t.x,t.y)&&(g=Math.abs(a-t.y)/(s-t.x),vu(t,i)&&(g<p||g===p&&(t.x>r.x||t.x===r.x&&q_(r,t)))&&(r=t,p=g)),t=t.next;while(t!==o);return r}function q_(i,e){return Vi(i.prev,i,e.prev)<0&&Vi(e.next,i,i.next)<0}function X_(i,e,t,n){let r=i;do r.z===0&&(r.z=v0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Z_(r)}function Z_(i){let e,t,n,r,s,a,o,u,l=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(u=l;o>0||u>0&&n;)o!==0&&(u===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(a>1);return i}function v0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Y_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xl(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function K_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$_(i,e)&&(vu(i,e)&&vu(e,i)&&J_(i,e)&&(Vi(i.prev,i,e.prev)||Vi(i,e.prev,e))||yd(i,e)&&Vi(i.prev,i,i.next)>0&&Vi(e.prev,e,e.next)>0)}function Vi(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yd(i,e){return i.x===e.x&&i.y===e.y}function K1(i,e,t,n){let r=Wh(Vi(i,e,t)),s=Wh(Vi(i,e,n)),a=Wh(Vi(t,n,i)),o=Wh(Vi(t,n,e));return!!(r!==s&&a!==o||r===0&&Gh(i,t,e)||s===0&&Gh(i,n,e)||a===0&&Gh(t,i,n)||o===0&&Gh(t,e,n))}function Gh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wh(i){return i>0?1:i<0?-1:0}function $_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&K1(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vu(i,e){return Vi(i.prev,i,i.next)<0?Vi(i,e,i.next)>=0&&Vi(i,i.prev,e)>=0:Vi(i,e,i.prev)<0||Vi(i,i.next,e)<0}function J_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $1(i,e){let t=new x0(i.i,i.x,i.y),n=new x0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function n1(i,e,t,n){let r=new x0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xu(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function x0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Yl=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];i1(e),r1(n,e);let a=e.length;t.forEach(i1);for(let u=0;u<t.length;u++)r.push(a),a+=t[u].length,r1(n,t[u]);let o=N_.triangulate(n,r);for(let u=0;u<o.length;u+=3)s.push(o.slice(u,u+3));return s}};function i1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function r1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rl=class i extends ai{constructor(e=new Mo([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,u=e.length;o<u;o++){let l=e[o];a(l)}this.setAttribute("position",new si(r,3)),this.setAttribute("uv",new si(s,2)),this.computeVertexNormals();function a(o){let u=[],l=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,_=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:x-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,X=t.UVGenerator!==void 0?t.UVGenerator:j_,F,P=!1,te,W,Q,q;y&&(F=y.getSpacedPoints(p),P=!0,_=!1,te=y.computeFrenetFrames(p,!1),W=new Z,Q=new Z,q=new Z),_||(E=0,x=0,v=0,A=0);let N=o.extractPoints(l),D=N.shape,j=N.holes;if(!Yl.isClockWise(D)){D=D.reverse();for(let Oe=0,me=j.length;Oe<me;Oe++){let k=j[Oe];Yl.isClockWise(k)&&(j[Oe]=k.reverse())}}let pe=Yl.triangulateShape(D,j),_e=D;for(let Oe=0,me=j.length;Oe<me;Oe++){let k=j[Oe];D=D.concat(k)}function ke(Oe,me,k){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),Oe.clone().addScaledVector(me,k)}let xe=D.length,nt=pe.length;function he(Oe,me,k){let qt,at,zt,xt=Oe.x-me.x,Ht=Oe.y-me.y,bt=k.x-Oe.x,B=k.y-Oe.y,C=xt*xt+Ht*Ht,fe=xt*B-Ht*bt;if(Math.abs(fe)>Number.EPSILON){let Ie=Math.sqrt(C),ge=Math.sqrt(bt*bt+B*B),ze=me.x-Ht/Ie,$t=me.y+xt/Ie,ft=k.x-B/ge,wt=k.y+bt/ge,Xt=((ft-ze)*B-(wt-$t)*bt)/(xt*B-Ht*bt);qt=ze+xt*Xt-Oe.x,at=$t+Ht*Xt-Oe.y;let je=qt*qt+at*at;if(je<=2)return new lt(qt,at);zt=Math.sqrt(je/2)}else{let Ie=!1;xt>Number.EPSILON?bt>Number.EPSILON&&(Ie=!0):xt<-Number.EPSILON?bt<-Number.EPSILON&&(Ie=!0):Math.sign(Ht)===Math.sign(B)&&(Ie=!0),Ie?(qt=-Ht,at=xt,zt=Math.sqrt(C)):(qt=xt,at=Ht,zt=Math.sqrt(C/2))}return new lt(qt/zt,at/zt)}let yt=[];for(let Oe=0,me=_e.length,k=me-1,qt=Oe+1;Oe<me;Oe++,k++,qt++)k===me&&(k=0),qt===me&&(qt=0),yt[Oe]=he(_e[Oe],_e[k],_e[qt]);let ht=[],At,Vt=yt.concat();for(let Oe=0,me=j.length;Oe<me;Oe++){let k=j[Oe];At=[];for(let qt=0,at=k.length,zt=at-1,xt=qt+1;qt<at;qt++,zt++,xt++)zt===at&&(zt=0),xt===at&&(xt=0),At[qt]=he(k[qt],k[zt],k[xt]);ht.push(At),Vt=Vt.concat(At)}for(let Oe=0;Oe<E;Oe++){let me=Oe/E,k=x*Math.cos(me*Math.PI/2),qt=v*Math.sin(me*Math.PI/2)+A;for(let at=0,zt=_e.length;at<zt;at++){let xt=ke(_e[at],yt[at],qt);vt(xt.x,xt.y,-k)}for(let at=0,zt=j.length;at<zt;at++){let xt=j[at];At=ht[at];for(let Ht=0,bt=xt.length;Ht<bt;Ht++){let B=ke(xt[Ht],At[Ht],qt);vt(B.x,B.y,-k)}}}let Bn=v+A;for(let Oe=0;Oe<xe;Oe++){let me=_?ke(D[Oe],Vt[Oe],Bn):D[Oe];P?(Q.copy(te.normals[0]).multiplyScalar(me.x),W.copy(te.binormals[0]).multiplyScalar(me.y),q.copy(F[0]).add(Q).add(W),vt(q.x,q.y,q.z)):vt(me.x,me.y,0)}for(let Oe=1;Oe<=p;Oe++)for(let me=0;me<xe;me++){let k=_?ke(D[me],Vt[me],Bn):D[me];P?(Q.copy(te.normals[Oe]).multiplyScalar(k.x),W.copy(te.binormals[Oe]).multiplyScalar(k.y),q.copy(F[Oe]).add(Q).add(W),vt(q.x,q.y,q.z)):vt(k.x,k.y,g/p*Oe)}for(let Oe=E-1;Oe>=0;Oe--){let me=Oe/E,k=x*Math.cos(me*Math.PI/2),qt=v*Math.sin(me*Math.PI/2)+A;for(let at=0,zt=_e.length;at<zt;at++){let xt=ke(_e[at],yt[at],qt);vt(xt.x,xt.y,g+k)}for(let at=0,zt=j.length;at<zt;at++){let xt=j[at];At=ht[at];for(let Ht=0,bt=xt.length;Ht<bt;Ht++){let B=ke(xt[Ht],At[Ht],qt);P?vt(B.x,B.y+F[p-1].y,F[p-1].x+k):vt(B.x,B.y,g+k)}}}be(),ct();function be(){let Oe=r.length/3;if(_){let me=0,k=xe*me;for(let qt=0;qt<nt;qt++){let at=pe[qt];Pt(at[2]+k,at[1]+k,at[0]+k)}me=p+E*2,k=xe*me;for(let qt=0;qt<nt;qt++){let at=pe[qt];Pt(at[0]+k,at[1]+k,at[2]+k)}}else{for(let me=0;me<nt;me++){let k=pe[me];Pt(k[2],k[1],k[0])}for(let me=0;me<nt;me++){let k=pe[me];Pt(k[0]+xe*p,k[1]+xe*p,k[2]+xe*p)}}n.addGroup(Oe,r.length/3-Oe,0)}function ct(){let Oe=r.length/3,me=0;Bt(_e,me),me+=_e.length;for(let k=0,qt=j.length;k<qt;k++){let at=j[k];Bt(at,me),me+=at.length}n.addGroup(Oe,r.length/3-Oe,1)}function Bt(Oe,me){let k=Oe.length;for(;--k>=0;){let qt=k,at=k-1;at<0&&(at=Oe.length-1);for(let zt=0,xt=p+E*2;zt<xt;zt++){let Ht=xe*zt,bt=xe*(zt+1),B=me+qt+Ht,C=me+at+Ht,fe=me+at+bt,Ie=me+qt+bt;bn(B,C,fe,Ie)}}}function vt(Oe,me,k){u.push(Oe),u.push(me),u.push(k)}function Pt(Oe,me,k){gn(Oe),gn(me),gn(k);let qt=r.length/3,at=X.generateTopUV(n,r,qt-3,qt-2,qt-1);Qn(at[0]),Qn(at[1]),Qn(at[2])}function bn(Oe,me,k,qt){gn(Oe),gn(me),gn(qt),gn(me),gn(k),gn(qt);let at=r.length/3,zt=X.generateSideWallUV(n,r,at-6,at-3,at-2,at-1);Qn(zt[0]),Qn(zt[1]),Qn(zt[3]),Qn(zt[1]),Qn(zt[2]),Qn(zt[3])}function gn(Oe){r.push(u[Oe*3+0]),r.push(u[Oe*3+1]),r.push(u[Oe*3+2])}function Qn(Oe){s.push(Oe.x),s.push(Oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ey(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cf[r.type]().fromJSON(r)),new i(n,e.options)}},j_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],l=e[r*3],p=e[r*3+1];return[new lt(s,a),new lt(o,u),new lt(l,p)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],l=e[n*3],p=e[n*3+1],g=e[n*3+2],_=e[r*3],x=e[r*3+1],v=e[r*3+2],A=e[s*3],E=e[s*3+1],y=e[s*3+2];return Math.abs(o-p)<Math.abs(a-l)?[new lt(a,1-u),new lt(l,1-g),new lt(_,1-v),new lt(A,1-y)]:[new lt(o,1-u),new lt(p,1-g),new lt(x,1-v),new lt(E,1-y)]}};function ey(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ji=class i extends ai{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(r),l=o+1,p=u+1,g=e/o,_=t/u,x=[],v=[],A=[],E=[];for(let y=0;y<p;y++){let X=y*_-a;for(let F=0;F<l;F++){let P=F*g-s;v.push(P,-X,0),A.push(0,0,1),E.push(F/o),E.push(1-y/u)}}for(let y=0;y<u;y++)for(let X=0;X<o;X++){let F=X+l*y,P=X+l*(y+1),te=X+1+l*(y+1),W=X+1+l*y;x.push(F,P,W),x.push(P,te,W)}this.setIndex(x),this.setAttribute("position",new si(v,3)),this.setAttribute("normal",new si(A,3)),this.setAttribute("uv",new si(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bo=class i extends ai{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),l=0,p=[],g=new Z,_=new Z,x=[],v=[],A=[],E=[];for(let y=0;y<=n;y++){let X=[],F=y/n,P=0;y===0&&a===0?P=.5/t:y===n&&u===Math.PI&&(P=-.5/t);for(let te=0;te<=t;te++){let W=te/t;g.x=-e*Math.cos(r+W*s)*Math.sin(a+F*o),g.y=e*Math.cos(a+F*o),g.z=e*Math.sin(r+W*s)*Math.sin(a+F*o),v.push(g.x,g.y,g.z),_.copy(g).normalize(),A.push(_.x,_.y,_.z),E.push(W+P,1-F),X.push(l++)}p.push(X)}for(let y=0;y<n;y++)for(let X=0;X<t;X++){let F=p[y][X+1],P=p[y][X],te=p[y+1][X],W=p[y+1][X+1];(y!==0||a>0)&&x.push(F,P,W),(y!==n-1||u<Math.PI)&&x.push(P,te,W)}this.setIndex(x),this.setAttribute("position",new si(v,3)),this.setAttribute("normal",new si(A,3)),this.setAttribute("uv",new si(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _u=class i extends ai{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],u=[],l=[],p=new Z,g=new Z,_=new Z;for(let x=0;x<=n;x++)for(let v=0;v<=r;v++){let A=v/r*s,E=x/n*Math.PI*2;g.x=(e+t*Math.cos(E))*Math.cos(A),g.y=(e+t*Math.cos(E))*Math.sin(A),g.z=t*Math.sin(E),o.push(g.x,g.y,g.z),p.x=e*Math.cos(A),p.y=e*Math.sin(A),_.subVectors(g,p).normalize(),u.push(_.x,_.y,_.z),l.push(v/r),l.push(x/n)}for(let x=1;x<=n;x++)for(let v=1;v<=r;v++){let A=(r+1)*x+v-1,E=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,X=(r+1)*x+v;a.push(A,E,X),a.push(E,y,X)}this.setIndex(a),this.setAttribute("position",new si(o,3)),this.setAttribute("normal",new si(u,3)),this.setAttribute("uv",new si(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yu=class i extends ai{constructor(e=new pu(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,u=new Z,l=new lt,p=new Z,g=[],_=[],x=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new si(g,3)),this.setAttribute("normal",new si(_,3)),this.setAttribute("uv",new si(x,2));function A(){for(let F=0;F<t;F++)E(F);E(s===!1?t:0),X(),y()}function E(F){p=e.getPointAt(F/t,p);let P=a.normals[F],te=a.binormals[F];for(let W=0;W<=r;W++){let Q=W/r*Math.PI*2,q=Math.sin(Q),N=-Math.cos(Q);u.x=N*P.x+q*te.x,u.y=N*P.y+q*te.y,u.z=N*P.z+q*te.z,u.normalize(),_.push(u.x,u.y,u.z),o.x=p.x+n*u.x,o.y=p.y+n*u.y,o.z=p.z+n*u.z,g.push(o.x,o.y,o.z)}}function y(){for(let F=1;F<=t;F++)for(let P=1;P<=r;P++){let te=(r+1)*(F-1)+(P-1),W=(r+1)*F+(P-1),Q=(r+1)*F+P,q=(r+1)*(F-1)+P;v.push(te,W,q),v.push(W,Q,q)}}function X(){for(let F=0;F<=t;F++)for(let P=0;P<=r;P++)l.x=F/t,l.y=P/r,x.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mu=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ha=class extends fa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=O0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bu=class extends Ha{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hf=class extends fa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ff=class extends fa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qh(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ty(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},df=class extends sl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:h0,endingEnd:h0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],u=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case f0:s=e,o=2*t-n;break;case d0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case f0:a=e,u=2*n-t;break;case d0:a=1,u=n+r[1]-r[0];break;default:a=e-1,u=t}let l=(n-t)*.5,p=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,v=(n-t)/(r-t),A=v*v,E=A*v,y=-_*E+2*_*A-_*v,X=(1+_)*E+(-1.5-2*_)*A+(-.5+_)*v+1,F=(-1-x)*E+(1.5+x)*A+.5*v,P=x*E-x*A;for(let te=0;te!==o;++te)s[te]=y*a[p+te]+X*a[l+te]+F*a[u+te]+P*a[g+te];return s}},pf=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,l=u-o,p=(n-t)/(r-t),g=1-p;for(let _=0;_!==o;++_)s[_]=a[l+_]*g+a[u+_]*p;return s}},mf=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Us=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qh(t,this.TimeBufferType),this.values=qh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qh(e.times,Array),values:qh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new df(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jc:t=this.InterpolantFactoryMethodDiscrete;break;case Yh:t=this.InterpolantFactoryMethodLinear;break;case Xh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jc;case this.InterpolantFactoryMethodLinear:return Yh;case this.InterpolantFactoryMethodSmooth:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(r!==void 0&&ty(r))for(let o=0,u=r.length;o!==u;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Xh,s=e.length-1,a=1;for(let o=1;o<s;++o){let u=!1,l=e[o],p=e[o+1];if(l!==p&&(o!==1||l!==e[0]))if(r)u=!0;else{let g=o*n,_=g-n,x=g+n;for(let v=0;v!==n;++v){let A=t[g+v];if(A!==t[_+v]||A!==t[x+v]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let g=o*n,_=a*n;for(let x=0;x!==n;++x)t[_+x]=t[g+x]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,u=a*n,l=0;l!==n;++l)t[u+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Us.prototype.TimeBufferType=Float32Array;Us.prototype.ValueBufferType=Float32Array;Us.prototype.DefaultInterpolation=Yh;var So=class extends Us{constructor(e,t,n){super(e,t,n)}};So.prototype.ValueTypeName="bool";So.prototype.ValueBufferType=Array;So.prototype.DefaultInterpolation=jc;So.prototype.InterpolantFactoryMethodLinear=void 0;So.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Us{};gf.prototype.ValueTypeName="color";var vf=class extends Us{};vf.prototype.ValueTypeName="number";var xf=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(r-t),l=e*o;for(let p=l+o;l!==p;l+=4)Ni.slerpFlat(s,0,a,l-o,a,l,u);return s}},Su=class extends Us{InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Su.prototype.ValueTypeName="quaternion";Su.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Us{constructor(e,t,n){super(e,t,n)}};Eo.prototype.ValueTypeName="string";Eo.prototype.ValueBufferType=Array;Eo.prototype.DefaultInterpolation=jc;Eo.prototype.InterpolantFactoryMethodLinear=void 0;Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends Us{};_f.prototype.ValueTypeName="vector";var _0={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yf=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,u,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){o++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return l.push(p,g),this},this.removeHandler=function(p){let g=l.indexOf(p);return g!==-1&&l.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=l.length;g<_;g+=2){let x=l[g],v=l[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return v}return null}}},J1=new yf,sc=class{constructor(e){this.manager=e!==void 0?e:J1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mf=class extends sc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=_0.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Ql("img");function u(){p(),_0.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(g){p(),r&&r(g),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Eu=class extends sc{constructor(e){super(e)}load(e,t,n,r){let s=new hr,a=new Mf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ac=class extends Er{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dn(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wu=class extends ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},c0=new yi,s1=new Z,a1=new Z,bf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new yi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ti(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;s1.setFromMatrixPosition(e.matrixWorld),t.position.copy(s1),a1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a1),t.updateMatrixWorld(),c0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(c0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(c0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var o1=new yi,$c=new Z,u0=new Z,y0=class extends bf{constructor(){super(new Pr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ti(2,1,1,1),new ti(0,1,1,1),new ti(3,1,1,1),new ti(1,1,1,1),new ti(3,0,1,1),new ti(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$c.setFromMatrixPosition(e.matrixWorld),n.position.copy($c),u0.copy(n.position),u0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(u0),n.updateMatrixWorld(),r.makeTranslation(-$c.x,-$c.y,-$c.z),o1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o1)}},al=class extends ac{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ol=class extends au{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},M0=class extends bf{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.target=new Er,this.shadow=new M0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Sf=class extends Pr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ll=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=l1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=l1();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function l1(){return performance.now()}var X0="\\[\\]\\.:\\/",ny=new RegExp("["+X0+"]","g"),Z0="[^"+X0+"]",iy="[^"+X0.replace("\\.","")+"]",ry=/((?:WC+[\/:])*)/.source.replace("WC",Z0),sy=/(WCOD+)?/.source.replace("WCOD",iy),ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Z0),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Z0),ly=new RegExp("^"+ry+sy+ay+oy+"$"),cy=["material","materials","bones","map"],b0=class{constructor(e,t,n){let r=n||Di.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Di=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ny,"")}static parseTrackName(e){let t=ly.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);cy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===l){l=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Di.Composite=b0;Di.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Di.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Di.prototype.GetterByBindingType=[Di.prototype._getValue_direct,Di.prototype._getValue_array,Di.prototype._getValue_arrayElement,Di.prototype._getValue_toArray];Di.prototype.SetterByBindingTypeAndVersioning=[[Di.prototype._setValue_direct,Di.prototype._setValue_direct_setNeedsUpdate,Di.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_array,Di.prototype._setValue_array_setNeedsUpdate,Di.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_arrayElement,Di.prototype._setValue_arrayElement_setNeedsUpdate,Di.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_fromArray,Di.prototype._setValue_fromArray_setNeedsUpdate,Di.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cE=new Float32Array(1);var c1=new yi,Tu=class{constructor(e,t,n=0,r=1/0){this.ray=new el(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return c1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c1),this}intersectObject(e,t=!0,n=[]){return S0(e,this,n,t),n.sort(u1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)S0(e[r],this,n,t);return n.sort(u1),n}};function u1(i,e){return i.distance-e.distance}function S0(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)S0(s[a],e,t,!0)}}function Y0(i,e,t,n){let r=uy(n);switch(t){case D0:return i*e;case U0:return i*e;case N0:return i*e*2;case B0:return i*e/r.components*r.byteLength;case qf:return i*e/r.components*r.byteLength;case z0:return i*e*2/r.components*r.byteLength;case Xf:return i*e*2/r.components*r.byteLength;case F0:return i*e*3/r.components*r.byteLength;case ps:return i*e*4/r.components*r.byteLength;case Zf:return i*e*4/r.components*r.byteLength;case Cu:case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kf:case Jf:return Math.max(i,16)*Math.max(e,8)/4;case Yf:case $f:return Math.max(i,8)*Math.max(e,8)/2;case Qf:case jf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ed:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case id:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ad:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case od:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Du:case md:case gd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case k0:case vd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xd:case _d:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(i){switch(i){case ma:case P0:return{byteLength:1,components:1};case cc:case I0:case Hr:return{byteLength:2,components:1};case Gf:case Wf:return{byteLength:2,components:4};case To:case Vf:case Ns:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Mv(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xy(i){let e=new WeakMap;function t(o,u){let l=o.array,p=o.usage,g=l.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,l,p),o.onUploadCallback();let x;if(l instanceof Float32Array)x=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=i.SHORT;else if(l instanceof Uint32Array)x=i.UNSIGNED_INT;else if(l instanceof Int32Array)x=i.INT;else if(l instanceof Int8Array)x=i.BYTE;else if(l instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:_,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,u,l){let p=u.array,g=u.updateRanges;if(i.bindBuffer(l,o),g.length===0)i.bufferSubData(l,0,p);else{g.sort((x,v)=>x.start-v.start);let _=0;for(let x=1;x<g.length;x++){let v=g[_],A=g[x];A.start<=v.start+v.count+1?v.count=Math.max(v.count,A.start+A.count-v.start):(++_,g[_]=A)}g.length=_+1;for(let x=0,v=g.length;x<v;x++){let A=g[x];i.bufferSubData(l,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,u),l.version=o.version}}return{get:r,remove:s,update:a}}var _y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yy=`#ifdef USE_ALPHAHASH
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
#endif`,My=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,by=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wy=`#ifdef USE_AOMAP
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
#endif`,Ty=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ay=`#ifdef USE_BATCHING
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
#endif`,Ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Py=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ly=`#ifdef USE_IRIDESCENCE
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
#endif`,Dy=`#ifdef USE_BUMPMAP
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vy=`#define PI 3.141592653589793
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
} // validated`,Gy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wy=`vec3 transformedNormal = objectNormal;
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
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",$y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,e2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t2=`#ifdef USE_ENVMAP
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
#endif`,n2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a2=`#ifdef USE_GRADIENTMAP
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
}`,o2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u2=`uniform bool receiveShadow;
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
#endif`,h2=`#ifdef USE_ENVMAP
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
#endif`,f2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g2=`PhysicalMaterial material;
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
#endif`,v2=`struct PhysicalMaterial {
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
}`,x2=`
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
#endif`,_2=`#if defined( RE_IndirectDiffuse )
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
#endif`,y2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R2=`#if defined( USE_POINTS_UV )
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
#endif`,C2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`#ifdef USE_MORPHTARGETS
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
#endif`,N2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H2=`#ifdef USE_NORMALMAP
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
#endif`,V2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iM=`float getShadowMask() {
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
}`,rM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_M=`uniform sampler2D t2D;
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,wM=`#if DEPTH_PACKING == 3200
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
}`,TM=`#define DISTANCE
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
}`,AM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`uniform float scale;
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
}`,IM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,DM=`uniform vec3 diffuse;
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
}`,FM=`#define LAMBERT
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
}`,NM=`#define MATCAP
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
}`,BM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,kM=`#define NORMAL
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
}`,OM=`#define PHONG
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
}`,HM=`#define PHONG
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
}`,VM=`#define STANDARD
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
}`,GM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,qM=`#define TOON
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
}`,XM=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,JM=`uniform vec3 diffuse;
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
}`,Xn={alphahash_fragment:_y,alphahash_pars_fragment:yy,alphamap_fragment:My,alphamap_pars_fragment:by,alphatest_fragment:Sy,alphatest_pars_fragment:Ey,aomap_fragment:wy,aomap_pars_fragment:Ty,batching_pars_vertex:Ay,batching_vertex:Ry,begin_vertex:Cy,beginnormal_vertex:Py,bsdfs:Iy,iridescence_fragment:Ly,bumpmap_pars_fragment:Dy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Uy,clipping_planes_pars_vertex:Ny,clipping_planes_vertex:By,color_fragment:zy,color_pars_fragment:ky,color_pars_vertex:Oy,color_vertex:Hy,common:Vy,cube_uv_reflection_fragment:Gy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:qy,displacementmap_vertex:Xy,emissivemap_fragment:Zy,emissivemap_pars_fragment:Yy,colorspace_fragment:Ky,colorspace_pars_fragment:$y,envmap_fragment:Jy,envmap_common_pars_fragment:Qy,envmap_pars_fragment:jy,envmap_pars_vertex:e2,envmap_physical_pars_fragment:h2,envmap_vertex:t2,fog_vertex:n2,fog_pars_vertex:i2,fog_fragment:r2,fog_pars_fragment:s2,gradientmap_pars_fragment:a2,lightmap_pars_fragment:o2,lights_lambert_fragment:l2,lights_lambert_pars_fragment:c2,lights_pars_begin:u2,lights_toon_fragment:f2,lights_toon_pars_fragment:d2,lights_phong_fragment:p2,lights_phong_pars_fragment:m2,lights_physical_fragment:g2,lights_physical_pars_fragment:v2,lights_fragment_begin:x2,lights_fragment_maps:_2,lights_fragment_end:y2,logdepthbuf_fragment:M2,logdepthbuf_pars_fragment:b2,logdepthbuf_pars_vertex:S2,logdepthbuf_vertex:E2,map_fragment:w2,map_pars_fragment:T2,map_particle_fragment:A2,map_particle_pars_fragment:R2,metalnessmap_fragment:C2,metalnessmap_pars_fragment:P2,morphinstance_vertex:I2,morphcolor_vertex:L2,morphnormal_vertex:D2,morphtarget_pars_vertex:F2,morphtarget_vertex:U2,normal_fragment_begin:N2,normal_fragment_maps:B2,normal_pars_fragment:z2,normal_pars_vertex:k2,normal_vertex:O2,normalmap_pars_fragment:H2,clearcoat_normal_fragment_begin:V2,clearcoat_normal_fragment_maps:G2,clearcoat_pars_fragment:W2,iridescence_pars_fragment:q2,opaque_fragment:X2,packing:Z2,premultiplied_alpha_fragment:Y2,project_vertex:K2,dithering_fragment:$2,dithering_pars_fragment:J2,roughnessmap_fragment:Q2,roughnessmap_pars_fragment:j2,shadowmap_pars_fragment:eM,shadowmap_pars_vertex:tM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:rM,skinning_pars_vertex:sM,skinning_vertex:aM,skinnormal_vertex:oM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:uM,tonemapping_pars_fragment:hM,transmission_fragment:fM,transmission_pars_fragment:dM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:vM,background_vert:xM,background_frag:_M,backgroundCube_vert:yM,backgroundCube_frag:MM,cube_vert:bM,cube_frag:SM,depth_vert:EM,depth_frag:wM,distanceRGBA_vert:TM,distanceRGBA_frag:AM,equirect_vert:RM,equirect_frag:CM,linedashed_vert:PM,linedashed_frag:IM,meshbasic_vert:LM,meshbasic_frag:DM,meshlambert_vert:FM,meshlambert_frag:UM,meshmatcap_vert:NM,meshmatcap_frag:BM,meshnormal_vert:zM,meshnormal_frag:kM,meshphong_vert:OM,meshphong_frag:HM,meshphysical_vert:VM,meshphysical_frag:GM,meshtoon_vert:WM,meshtoon_frag:qM,points_vert:XM,points_frag:ZM,shadow_vert:YM,shadow_frag:KM,sprite_vert:$M,sprite_frag:JM},Dt={common:{diffuse:{value:new dn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kn}},envmap:{envMap:{value:null},envMapRotation:{value:new kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kn},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0},uvTransform:{value:new kn}},sprite:{diffuse:{value:new dn(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kn},alphaMap:{value:null},alphaMapTransform:{value:new kn},alphaTest:{value:0}}},ga={basic:{uniforms:Vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Xn.meshbasic_vert,fragmentShader:Xn.meshbasic_frag},lambert:{uniforms:Vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new dn(0)}}]),vertexShader:Xn.meshlambert_vert,fragmentShader:Xn.meshlambert_frag},phong:{uniforms:Vr([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new dn(0)},specular:{value:new dn(1118481)},shininess:{value:30}}]),vertexShader:Xn.meshphong_vert,fragmentShader:Xn.meshphong_frag},standard:{uniforms:Vr([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new dn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xn.meshphysical_vert,fragmentShader:Xn.meshphysical_frag},toon:{uniforms:Vr([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new dn(0)}}]),vertexShader:Xn.meshtoon_vert,fragmentShader:Xn.meshtoon_frag},matcap:{uniforms:Vr([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Xn.meshmatcap_vert,fragmentShader:Xn.meshmatcap_frag},points:{uniforms:Vr([Dt.points,Dt.fog]),vertexShader:Xn.points_vert,fragmentShader:Xn.points_frag},dashed:{uniforms:Vr([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xn.linedashed_vert,fragmentShader:Xn.linedashed_frag},depth:{uniforms:Vr([Dt.common,Dt.displacementmap]),vertexShader:Xn.depth_vert,fragmentShader:Xn.depth_frag},normal:{uniforms:Vr([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Xn.meshnormal_vert,fragmentShader:Xn.meshnormal_frag},sprite:{uniforms:Vr([Dt.sprite,Dt.fog]),vertexShader:Xn.sprite_vert,fragmentShader:Xn.sprite_frag},background:{uniforms:{uvTransform:{value:new kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xn.background_vert,fragmentShader:Xn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kn}},vertexShader:Xn.backgroundCube_vert,fragmentShader:Xn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xn.cube_vert,fragmentShader:Xn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xn.equirect_vert,fragmentShader:Xn.equirect_frag},distanceRGBA:{uniforms:Vr([Dt.common,Dt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xn.distanceRGBA_vert,fragmentShader:Xn.distanceRGBA_frag},shadow:{uniforms:Vr([Dt.lights,Dt.fog,{color:{value:new dn(0)},opacity:{value:1}}]),vertexShader:Xn.shadow_vert,fragmentShader:Xn.shadow_frag}};ga.physical={uniforms:Vr([ga.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kn},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kn},sheen:{value:0},sheenColor:{value:new dn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kn},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kn},attenuationDistance:{value:0},attenuationColor:{value:new dn(0)},specularColor:{value:new dn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kn},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kn}}]),vertexShader:Xn.meshphysical_vert,fragmentShader:Xn.meshphysical_frag};var Md={r:0,b:0,g:0},pl=new jr,QM=new yi;function jM(i,e,t,n,r,s,a){let o=new dn(0),u=s===!0?0:1,l,p,g=null,_=0,x=null;function v(F){let P=F.isScene===!0?F.background:null;return P&&P.isTexture&&(P=(F.backgroundBlurriness>0?t:e).get(P)),P}function A(F){let P=!1,te=v(F);te===null?y(o,u):te&&te.isColor&&(y(te,1),P=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(F,P){let te=v(P);te&&(te.isCubeTexture||te.mapping===Au)?(p===void 0&&(p=new On(new da(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:dl(ga.backgroundCube.uniforms),vertexShader:ga.backgroundCube.vertexShader,fragmentShader:ga.backgroundCube.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(W,Q,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),pl.copy(P.backgroundRotation),pl.x*=-1,pl.y*=-1,pl.z*=-1,te.isCubeTexture&&te.isRenderTargetTexture===!1&&(pl.y*=-1,pl.z*=-1),p.material.uniforms.envMap.value=te,p.material.uniforms.flipEnvMap.value=te.isCubeTexture&&te.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(pl)),p.material.toneMapped=ri.getTransfer(te.colorSpace)!==mi,(g!==te||_!==te.version||x!==i.toneMapping)&&(p.material.needsUpdate=!0,g=te,_=te.version,x=i.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):te&&te.isTexture&&(l===void 0&&(l=new On(new Ji(2,2),new Pn({name:"BackgroundMaterial",uniforms:dl(ga.background.uniforms),vertexShader:ga.background.vertexShader,fragmentShader:ga.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=te,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ri.getTransfer(te.colorSpace)!==mi,te.matrixAutoUpdate===!0&&te.updateMatrix(),l.material.uniforms.uvTransform.value.copy(te.matrix),(g!==te||_!==te.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,g=te,_=te.version,x=i.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null))}function y(F,P){F.getRGB(Md,W0(i)),n.buffers.color.setClear(Md.r,Md.g,Md.b,P,a)}function X(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(F,P=1){o.set(F),u=P,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(F){u=F,y(o,u)},render:A,addToRenderList:E,dispose:X}}function eb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(D,j,G,pe,_e){let ke=!1,xe=g(pe,G,j);s!==xe&&(s=xe,l(s.object)),ke=x(D,pe,G,_e),ke&&v(D,pe,G,_e),_e!==null&&e.update(_e,i.ELEMENT_ARRAY_BUFFER),(ke||a)&&(a=!1,P(D,j,G,pe),_e!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_e).buffer))}function u(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function p(D){return i.deleteVertexArray(D)}function g(D,j,G){let pe=G.wireframe===!0,_e=n[D.id];_e===void 0&&(_e={},n[D.id]=_e);let ke=_e[j.id];ke===void 0&&(ke={},_e[j.id]=ke);let xe=ke[pe];return xe===void 0&&(xe=_(u()),ke[pe]=xe),xe}function _(D){let j=[],G=[],pe=[];for(let _e=0;_e<t;_e++)j[_e]=0,G[_e]=0,pe[_e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:G,attributeDivisors:pe,object:D,attributes:{},index:null}}function x(D,j,G,pe){let _e=s.attributes,ke=j.attributes,xe=0,nt=G.getAttributes();for(let he in nt)if(nt[he].location>=0){let ht=_e[he],At=ke[he];if(At===void 0&&(he==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),he==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),ht===void 0||ht.attribute!==At||At&&ht.data!==At.data)return!0;xe++}return s.attributesNum!==xe||s.index!==pe}function v(D,j,G,pe){let _e={},ke=j.attributes,xe=0,nt=G.getAttributes();for(let he in nt)if(nt[he].location>=0){let ht=ke[he];ht===void 0&&(he==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),he==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let At={};At.attribute=ht,ht&&ht.data&&(At.data=ht.data),_e[he]=At,xe++}s.attributes=_e,s.attributesNum=xe,s.index=pe}function A(){let D=s.newAttributes;for(let j=0,G=D.length;j<G;j++)D[j]=0}function E(D){y(D,0)}function y(D,j){let G=s.newAttributes,pe=s.enabledAttributes,_e=s.attributeDivisors;G[D]=1,pe[D]===0&&(i.enableVertexAttribArray(D),pe[D]=1),_e[D]!==j&&(i.vertexAttribDivisor(D,j),_e[D]=j)}function X(){let D=s.newAttributes,j=s.enabledAttributes;for(let G=0,pe=j.length;G<pe;G++)j[G]!==D[G]&&(i.disableVertexAttribArray(G),j[G]=0)}function F(D,j,G,pe,_e,ke,xe){xe===!0?i.vertexAttribIPointer(D,j,G,_e,ke):i.vertexAttribPointer(D,j,G,pe,_e,ke)}function P(D,j,G,pe){A();let _e=pe.attributes,ke=G.getAttributes(),xe=j.defaultAttributeValues;for(let nt in ke){let he=ke[nt];if(he.location>=0){let yt=_e[nt];if(yt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),yt!==void 0){let ht=yt.normalized,At=yt.itemSize,Vt=e.get(yt);if(Vt===void 0)continue;let Bn=Vt.buffer,be=Vt.type,ct=Vt.bytesPerElement,Bt=be===i.INT||be===i.UNSIGNED_INT||yt.gpuType===Vf;if(yt.isInterleavedBufferAttribute){let vt=yt.data,Pt=vt.stride,bn=yt.offset;if(vt.isInstancedInterleavedBuffer){for(let gn=0;gn<he.locationSize;gn++)y(he.location+gn,vt.meshPerAttribute);D.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let gn=0;gn<he.locationSize;gn++)E(he.location+gn);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let gn=0;gn<he.locationSize;gn++)F(he.location+gn,At/he.locationSize,be,ht,Pt*ct,(bn+At/he.locationSize*gn)*ct,Bt)}else{if(yt.isInstancedBufferAttribute){for(let vt=0;vt<he.locationSize;vt++)y(he.location+vt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let vt=0;vt<he.locationSize;vt++)E(he.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Bn);for(let vt=0;vt<he.locationSize;vt++)F(he.location+vt,At/he.locationSize,be,ht,At*ct,At/he.locationSize*vt*ct,Bt)}}else if(xe!==void 0){let ht=xe[nt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(he.location,ht);break;case 3:i.vertexAttrib3fv(he.location,ht);break;case 4:i.vertexAttrib4fv(he.location,ht);break;default:i.vertexAttrib1fv(he.location,ht)}}}}X()}function te(){q();for(let D in n){let j=n[D];for(let G in j){let pe=j[G];for(let _e in pe)p(pe[_e].object),delete pe[_e];delete j[G]}delete n[D]}}function W(D){if(n[D.id]===void 0)return;let j=n[D.id];for(let G in j){let pe=j[G];for(let _e in pe)p(pe[_e].object),delete pe[_e];delete j[G]}delete n[D.id]}function Q(D){for(let j in n){let G=n[j];if(G[D.id]===void 0)continue;let pe=G[D.id];for(let _e in pe)p(pe[_e].object),delete pe[_e];delete G[D.id]}}function q(){N(),a=!0,s!==r&&(s=r,l(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:q,resetDefaultState:N,dispose:te,releaseStatesOfGeometry:W,releaseStatesOfProgram:Q,initAttributes:A,enableAttribute:E,disableUnusedAttributes:X}}function tb(i,e,t){let n;function r(l){n=l}function s(l,p){i.drawArrays(n,l,p),t.update(p,n,1)}function a(l,p,g){g!==0&&(i.drawArraysInstanced(n,l,p,g),t.update(p,n,g))}function o(l,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,p,0,g);let x=0;for(let v=0;v<g;v++)x+=p[v];t.update(x,n,1)}function u(l,p,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<l.length;v++)a(l[v],p[v],_[v]);else{x.multiDrawArraysInstancedWEBGL(n,l,0,p,0,_,0,g);let v=0;for(let A=0;A<g;A++)v+=p[A]*_[A];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function nb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(Q){return!(Q!==ps&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(Q){let q=Q===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(Q!==ma&&n.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Ns&&!q)}function u(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",p=u(l);p!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);let g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),E=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),X=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),te=v>0,W=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:E,maxAttributes:y,maxVertexUniforms:X,maxVaryings:F,maxFragmentUniforms:P,vertexTextures:te,maxSamples:W}}function ib(i){let e=this,t=null,n=0,r=!1,s=!1,a=new zr,o=new kn,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||n!==0||r;return r=_,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,x){let v=g.clippingPlanes,A=g.clipIntersection,E=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!E)s?p(null):l();else{let X=s?0:n,F=X*4,P=y.clippingState||null;u.value=P,P=p(v,_,F,x);for(let te=0;te!==F;++te)P[te]=t[te];y.clippingState=P,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=X}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,x,v){let A=g!==null?g.length:0,E=null;if(A!==0){if(E=u.value,v!==!0||E===null){let y=x+A*4,X=_.matrixWorldInverse;o.getNormalMatrix(X),(E===null||E.length<y)&&(E=new Float32Array(y));for(let F=0,P=x;F!==A;++F,P+=4)a.copy(g[F]).applyMatrix4(X,o),a.normal.toArray(E,P),E[P+3]=a.constant}u.value=E,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,E}}function rb(i){let e=new WeakMap;function t(a,o){return o===kf?a.mapping=cl:o===Of&&(a.mapping=ul),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kf||o===Of)if(e.has(a)){let u=e.get(a).texture;return t(u,a.mapping)}else{let u=a.image;if(u&&u.height>0){let l=new ef(u.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var fc=4,Q1=[.125,.215,.35,.446,.526,.582],vl=20,K0=new ol,j1=new dn,$0=null,J0=0,Q0=0,j0=!1,gl=(1+Math.sqrt(5))/2,hc=1/gl,ev=[new Z(-gl,hc,0),new Z(gl,hc,0),new Z(-hc,0,gl),new Z(hc,0,gl),new Z(0,gl,-hc),new Z(0,gl,hc),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){$0=this._renderer.getRenderTarget(),J0=this._renderer.getActiveCubeFace(),Q0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($0,J0,Q0),this._renderer.xr.enabled=j0,e.scissorTest=!1,bd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cl||e.mapping===ul?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$0=this._renderer.getRenderTarget(),J0=this._renderer.getActiveCubeFace(),Q0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ws,minFilter:ws,generateMipmaps:!1,type:Hr,format:ps,colorSpace:jo,depthBuffer:!1},r=tv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tv(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sb(s)),this._blurMaterial=ab(s,e,t)}return r}_compileMaterial(e){let t=new On(this._lodPlanes[0],e);this._renderer.compile(t,K0)}_sceneToCubeUV(e,t,n,r){let o=new Pr(90,1,t,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(j1),p.toneMapping=Va,p.autoClear=!1;let x=new Or({name:"PMREM.Background",side:ir,depthWrite:!1,depthTest:!1}),v=new On(new da,x),A=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,A=!0):(x.color.copy(j1),A=!0);for(let y=0;y<6;y++){let X=y%3;X===0?(o.up.set(0,u[y],0),o.lookAt(l[y],0,0)):X===1?(o.up.set(0,0,u[y]),o.lookAt(0,l[y],0)):(o.up.set(0,u[y],0),o.lookAt(0,0,l[y]));let F=this._cubeSize;bd(r,X*F,y>2?F:0,F,F),p.setRenderTarget(r),A&&p.render(v,o),p.render(e,o)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cl||e.mapping===ul;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=iv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nv());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new On(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let u=this._cubeSize;bd(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,K0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ev[(r-s-1)%ev.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new On(this._lodPlanes[r],l),_=l.uniforms,x=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*vl-1),A=s/v,E=isFinite(s)?1+Math.floor(p*A):vl;E>vl&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${vl}`);let y=[],X=0;for(let Q=0;Q<vl;++Q){let q=Q/A,N=Math.exp(-q*q/2);y.push(N),Q===0?X+=N:Q<E&&(X+=2*N)}for(let Q=0;Q<y.length;Q++)y[Q]=y[Q]/X;_.envMap.value=e.texture,_.samples.value=E,_.weights.value=y,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:F}=this;_.dTheta.value=v,_.mipInt.value=F-n;let P=this._sizeLods[r],te=3*P*(r>F-fc?r-F+fc:0),W=4*(this._cubeSize-P);bd(t,te,W,3*P,2*P),u.setRenderTarget(t),u.render(g,K0)}};function sb(i){let e=[],t=[],n=[],r=i,s=i-fc+1+Q1.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let u=1/o;a>i-fc?u=Q1[a-i+fc-1]:a===0&&(u=0),n.push(u);let l=1/(o-2),p=-l,g=1+l,_=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,v=6,A=3,E=2,y=1,X=new Float32Array(A*v*x),F=new Float32Array(E*v*x),P=new Float32Array(y*v*x);for(let W=0;W<x;W++){let Q=W%3*2/3-1,q=W>2?0:-1,N=[Q,q,0,Q+2/3,q,0,Q+2/3,q+1,0,Q,q,0,Q+2/3,q+1,0,Q,q+1,0];X.set(N,A*v*W),F.set(_,E*v*W);let D=[W,W,W,W,W,W];P.set(D,y*v*W)}let te=new ai;te.setAttribute("position",new jt(X,A)),te.setAttribute("uv",new jt(F,E)),te.setAttribute("faceIndex",new jt(P,y)),e.push(te),r>fc&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tv(i,e,t){let n=new nr(i,e,t);return n.texture.mapping=Au,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ab(i,e,t){let n=new Float32Array(vl),r=new Z(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:vl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cm(),fragmentShader:`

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
		`,blending:ea,depthTest:!1,depthWrite:!1})}function nv(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:ea,depthTest:!1,depthWrite:!1})}function iv(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ea,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function ob(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let u=o.mapping,l=u===kf||u===Of,p=u===cl||u===ul;if(l||p){let g=e.get(o),_=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return t===null&&(t=new pc(i)),g=l?t.fromEquirectangular(o,g):t.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),g.texture;if(g!==void 0)return g.texture;{let x=o.image;return l&&x&&x.height>0||p&&x&&r(x)?(t===null&&(t=new pc(i)),g=l?t.fromEquirectangular(o):t.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,e.set(o,g),o.addEventListener("dispose",s),g.texture):null}}}return o}function r(o){let u=0,l=6;for(let p=0;p<l;p++)o[p]!==void 0&&u++;return u===l}function s(o){let u=o.target;u.removeEventListener("dispose",s);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function lb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function cb(i,e,t,n){let r={},s=new WeakMap;function a(g){let _=g.target;_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id];let x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(g,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,t.memory.geometries++),_}function u(g){let _=g.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function l(g){let _=[],x=g.index,v=g.attributes.position,A=0;if(x!==null){let X=x.array;A=x.version;for(let F=0,P=X.length;F<P;F+=3){let te=X[F+0],W=X[F+1],Q=X[F+2];_.push(te,W,W,Q,Q,te)}}else if(v!==void 0){let X=v.array;A=v.version;for(let F=0,P=X.length/3-1;F<P;F+=3){let te=F+0,W=F+1,Q=F+2;_.push(te,W,W,Q,Q,te)}}else return;let E=new(G0(_)?su:ru)(_,1);E.version=A;let y=s.get(g);y&&e.remove(y),s.set(g,E)}function p(g){let _=s.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&l(g)}else l(g);return s.get(g)}return{get:o,update:u,getWireframeAttribute:p}}function ub(i,e,t){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function u(_,x){i.drawElements(n,x,s,_*a),t.update(x,n,1)}function l(_,x,v){v!==0&&(i.drawElementsInstanced(n,x,s,_*a,v),t.update(x,n,v))}function p(_,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,_,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,n,1)}function g(_,x,v,A){if(v===0)return;let E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<_.length;y++)l(_[y]/a,x[y],A[y]);else{E.multiDrawElementsInstancedWEBGL(n,x,0,s,_,0,A,0,v);let y=0;for(let X=0;X<v;X++)y+=x[X]*A[X];t.update(y,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function hb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function fb(i,e,t){let n=new WeakMap,r=new ti;function s(a,o,u){let l=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,_=n.get(o);if(_===void 0||_.count!==g){let N=function(){Q.dispose(),n.delete(o),o.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,E=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],X=o.morphAttributes.color||[],F=0;x===!0&&(F=1),v===!0&&(F=2),A===!0&&(F=3);let P=o.attributes.position.count*F,te=1;P>e.maxTextureSize&&(te=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let W=new Float32Array(P*te*4*g),Q=new iu(W,P,te,g);Q.type=Ns,Q.needsUpdate=!0;let q=F*4;for(let D=0;D<g;D++){let j=E[D],G=y[D],pe=X[D],_e=P*te*4*D;for(let ke=0;ke<j.count;ke++){let xe=ke*q;x===!0&&(r.fromBufferAttribute(j,ke),W[_e+xe+0]=r.x,W[_e+xe+1]=r.y,W[_e+xe+2]=r.z,W[_e+xe+3]=0),v===!0&&(r.fromBufferAttribute(G,ke),W[_e+xe+4]=r.x,W[_e+xe+5]=r.y,W[_e+xe+6]=r.z,W[_e+xe+7]=0),A===!0&&(r.fromBufferAttribute(pe,ke),W[_e+xe+8]=r.x,W[_e+xe+9]=r.y,W[_e+xe+10]=r.z,W[_e+xe+11]=pe.itemSize===4?r.w:1)}}_={count:g,texture:Q,size:new lt(P,te)},n.set(o,_),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let A=0;A<l.length;A++)x+=l[A];let v=o.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function db(i,e,t,n){let r=new WeakMap;function s(u){let l=n.render.frame,p=u.geometry,g=e.get(u,p);if(r.get(g)!==l&&(e.update(g),r.set(g,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let _=u.skeleton;r.get(_)!==l&&(_.update(),r.set(_,l))}return g}function a(){r=new WeakMap}function o(u){let l=u.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var bv=new hr,rv=new uu(1,1),Sv=new iu,Ev=new Qh,wv=new ou,sv=[],av=[],ov=new Float32Array(16),lv=new Float32Array(9),cv=new Float32Array(4);function mc(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sv[r];if(s===void 0&&(s=new Float32Array(r),sv[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function fr(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dr(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wd(i,e){let t=av[e];t===void 0&&(t=new Int32Array(e),av[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fr(t,e))return;i.uniform2fv(this.addr,e),dr(t,e)}}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fr(t,e))return;i.uniform3fv(this.addr,e),dr(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fr(t,e))return;i.uniform4fv(this.addr,e),dr(t,e)}}function xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fr(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dr(t,e)}else{if(fr(t,n))return;cv.set(n),i.uniformMatrix2fv(this.addr,!1,cv),dr(t,n)}}function _b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fr(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dr(t,e)}else{if(fr(t,n))return;lv.set(n),i.uniformMatrix3fv(this.addr,!1,lv),dr(t,n)}}function yb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fr(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dr(t,e)}else{if(fr(t,n))return;ov.set(n),i.uniformMatrix4fv(this.addr,!1,ov),dr(t,n)}}function Mb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fr(t,e))return;i.uniform2iv(this.addr,e),dr(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fr(t,e))return;i.uniform3iv(this.addr,e),dr(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fr(t,e))return;i.uniform4iv(this.addr,e),dr(t,e)}}function wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fr(t,e))return;i.uniform2uiv(this.addr,e),dr(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fr(t,e))return;i.uniform3uiv(this.addr,e),dr(t,e)}}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fr(t,e))return;i.uniform4uiv(this.addr,e),dr(t,e)}}function Cb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rv.compareFunction=H0,s=rv):s=bv,t.setTexture2D(e||s,r)}function Pb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ev,r)}function Ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||wv,r)}function Lb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sv,r)}function Db(i){switch(i){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return vb;case 35674:return xb;case 35675:return _b;case 35676:return yb;case 5124:case 35670:return Mb;case 35667:case 35671:return bb;case 35668:case 35672:return Sb;case 35669:case 35673:return Eb;case 5125:return wb;case 36294:return Tb;case 36295:return Ab;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Lb}}function Fb(i,e){i.uniform1fv(this.addr,e)}function Ub(i,e){let t=mc(e,this.size,2);i.uniform2fv(this.addr,t)}function Nb(i,e){let t=mc(e,this.size,3);i.uniform3fv(this.addr,t)}function Bb(i,e){let t=mc(e,this.size,4);i.uniform4fv(this.addr,t)}function zb(i,e){let t=mc(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kb(i,e){let t=mc(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ob(i,e){let t=mc(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hb(i,e){i.uniform1iv(this.addr,e)}function Vb(i,e){i.uniform2iv(this.addr,e)}function Gb(i,e){i.uniform3iv(this.addr,e)}function Wb(i,e){i.uniform4iv(this.addr,e)}function qb(i,e){i.uniform1uiv(this.addr,e)}function Xb(i,e){i.uniform2uiv(this.addr,e)}function Zb(i,e){i.uniform3uiv(this.addr,e)}function Yb(i,e){i.uniform4uiv(this.addr,e)}function Kb(i,e,t){let n=this.cache,r=e.length,s=wd(t,r);fr(n,s)||(i.uniform1iv(this.addr,s),dr(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||bv,s[a])}function $b(i,e,t){let n=this.cache,r=e.length,s=wd(t,r);fr(n,s)||(i.uniform1iv(this.addr,s),dr(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ev,s[a])}function Jb(i,e,t){let n=this.cache,r=e.length,s=wd(t,r);fr(n,s)||(i.uniform1iv(this.addr,s),dr(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||wv,s[a])}function Qb(i,e,t){let n=this.cache,r=e.length,s=wd(t,r);fr(n,s)||(i.uniform1iv(this.addr,s),dr(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Sv,s[a])}function jb(i){switch(i){case 5126:return Fb;case 35664:return Ub;case 35665:return Nb;case 35666:return Bb;case 35674:return zb;case 35675:return kb;case 35676:return Ob;case 5124:case 35670:return Hb;case 35667:case 35671:return Vb;case 35668:case 35672:return Gb;case 35669:case 35673:return Wb;case 5125:return qb;case 36294:return Xb;case 36295:return Zb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}var tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Db(t.type)}},nm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}},im=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},em=/(\w+)(\])?(\[|\.)?/g;function uv(i,e){i.seq.push(e),i.map[e.id]=e}function eS(i,e,t){let n=i.name,r=n.length;for(em.lastIndex=0;;){let s=em.exec(n),a=em.lastIndex,o=s[1],u=s[2]==="]",l=s[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===r){uv(t,l===void 0?new tm(o,i,e):new nm(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new im(o),uv(t,g)),t=g}}}var dc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);eS(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function hv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tS=37297,nS=0;function iS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fv=new kn;function rS(i){ri._getMatrix(fv,ri.workingColorSpace,i);let e=`mat3( ${fv.elements.map(t=>t.toFixed(4))} )`;switch(ri.getTransfer(i)){case eu:return[e,"LinearTransferOETF"];case mi:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+iS(i.getShaderSource(e),a)}else return r}function sS(i,e){let t=rS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function aS(i,e){let t;switch(e){case Ff:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case Bf:t="ACESFilmic";break;case zf:t="AgX";break;case lc:t="Neutral";break;case I1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sd=new Z;function oS(){ri.getLuminanceCoefficients(Sd);let i=Sd.x.toFixed(4),e=Sd.y.toFixed(4),t=Sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fu).join(`
`)}function cS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fu(i){return i!==""}function pv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(i){return i.replace(hS,dS)}var fS=new Map;function dS(i,e){let t=Xn[e];if(t===void 0){let n=fS.get(e);if(n!==void 0)t=Xn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rm(t)}var pS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(i){return i.replace(pS,mS)}function mS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===w0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pa&&(e="SHADOWMAP_TYPE_VSM"),e}function vS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cl:case ul:e="ENVMAP_TYPE_CUBE";break;case Au:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ul&&(e="ENVMAP_MODE_REFRACTION"),e}function _S(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case R0:e="ENVMAP_BLENDING_MULTIPLY";break;case C1:e="ENVMAP_BLENDING_MIX";break;case P1:e="ENVMAP_BLENDING_ADD";break}return e}function yS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function MS(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,u=gS(t),l=vS(t),p=xS(t),g=_S(t),_=yS(t),x=lS(t),v=cS(s),A=r.createProgram(),E,y,X=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Fu).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Fu).join(`
`),y.length>0&&(y+=`
`)):(E=[vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fu).join(`
`),y=[vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Va?"#define TONE_MAPPING":"",t.toneMapping!==Va?Xn.tonemapping_pars_fragment:"",t.toneMapping!==Va?aS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xn.colorspace_pars_fragment,sS("linearToOutputTexel",t.outputColorSpace),oS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fu).join(`
`)),a=rm(a),a=pv(a,t),a=mv(a,t),o=rm(o),o=pv(o,t),o=mv(o,t),a=gv(a),o=gv(o),t.isRawShaderMaterial!==!0&&(X=`#version 300 es
`,E=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===V0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===V0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let F=X+E+a,P=X+y+o,te=hv(r,r.VERTEX_SHADER,F),W=hv(r,r.FRAGMENT_SHADER,P);r.attachShader(A,te),r.attachShader(A,W),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function Q(j){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(A).trim(),pe=r.getShaderInfoLog(te).trim(),_e=r.getShaderInfoLog(W).trim(),ke=!0,xe=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(ke=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,A,te,W);else{let nt=dv(r,te,"vertex"),he=dv(r,W,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+G+`
`+nt+`
`+he)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(pe===""||_e==="")&&(xe=!1);xe&&(j.diagnostics={runnable:ke,programLog:G,vertexShader:{log:pe,prefix:E},fragmentShader:{log:_e,prefix:y}})}r.deleteShader(te),r.deleteShader(W),q=new dc(r,A),N=uS(r,A)}let q;this.getUniforms=function(){return q===void 0&&Q(this),q};let N;this.getAttributes=function(){return N===void 0&&Q(this),N};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(A,tS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nS++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=te,this.fragmentShader=W,this}var bS=0,sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new am(e),t.set(e,n)),n}},am=class{constructor(e){this.id=bS++,this.code=e,this.usedTimes=0}};function SS(i,e,t,n,r,s,a){let o=new jl,u=new sm,l=new Set,p=[],g=r.logarithmicDepthBuffer,_=r.vertexTextures,x=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(N){return l.add(N),N===0?"uv":`uv${N}`}function E(N,D,j,G,pe){let _e=G.fog,ke=pe.geometry,xe=N.isMeshStandardMaterial?G.environment:null,nt=(N.isMeshStandardMaterial?t:e).get(N.envMap||xe),he=nt&&nt.mapping===Au?nt.image.height:null,yt=v[N.type];N.precision!==null&&(x=r.getMaxPrecision(N.precision),x!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",x,"instead."));let ht=ke.morphAttributes.position||ke.morphAttributes.normal||ke.morphAttributes.color,At=ht!==void 0?ht.length:0,Vt=0;ke.morphAttributes.position!==void 0&&(Vt=1),ke.morphAttributes.normal!==void 0&&(Vt=2),ke.morphAttributes.color!==void 0&&(Vt=3);let Bn,be,ct,Bt;if(yt){let cn=ga[yt];Bn=cn.vertexShader,be=cn.fragmentShader}else Bn=N.vertexShader,be=N.fragmentShader,u.update(N),ct=u.getVertexShaderID(N),Bt=u.getFragmentShaderID(N);let vt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),bn=pe.isInstancedMesh===!0,gn=pe.isBatchedMesh===!0,Qn=!!N.map,Oe=!!N.matcap,me=!!nt,k=!!N.aoMap,qt=!!N.lightMap,at=!!N.bumpMap,zt=!!N.normalMap,xt=!!N.displacementMap,Ht=!!N.emissiveMap,bt=!!N.metalnessMap,B=!!N.roughnessMap,C=N.anisotropy>0,fe=N.clearcoat>0,Ie=N.dispersion>0,ge=N.iridescence>0,ze=N.sheen>0,$t=N.transmission>0,ft=C&&!!N.anisotropyMap,wt=fe&&!!N.clearcoatMap,Xt=fe&&!!N.clearcoatNormalMap,je=fe&&!!N.clearcoatRoughnessMap,kt=ge&&!!N.iridescenceMap,Gt=ge&&!!N.iridescenceThicknessMap,vn=ze&&!!N.sheenColorMap,St=ze&&!!N.sheenRoughnessMap,Vn=!!N.specularMap,Yt=!!N.specularColorMap,jn=!!N.specularIntensityMap,le=$t&&!!N.transmissionMap,Xe=$t&&!!N.thicknessMap,Re=!!N.gradientMap,Ge=!!N.alphaMap,dt=N.alphaTest>0,mt=!!N.alphaHash,Ut=!!N.extensions,ni=Va;N.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ni=i.toneMapping);let fi={shaderID:yt,shaderType:N.type,shaderName:N.name,vertexShader:Bn,fragmentShader:be,defines:N.defines,customVertexShaderID:ct,customFragmentShaderID:Bt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:x,batching:gn,batchingColor:gn&&pe._colorsTexture!==null,instancing:bn,instancingColor:bn&&pe.instanceColor!==null,instancingMorph:bn&&pe.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:jo,alphaToCoverage:!!N.alphaToCoverage,map:Qn,matcap:Oe,envMap:me,envMapMode:me&&nt.mapping,envMapCubeUVHeight:he,aoMap:k,lightMap:qt,bumpMap:at,normalMap:zt,displacementMap:_&&xt,emissiveMap:Ht,normalMapObjectSpace:zt&&N.normalMapType===U1,normalMapTangentSpace:zt&&N.normalMapType===O0,metalnessMap:bt,roughnessMap:B,anisotropy:C,anisotropyMap:ft,clearcoat:fe,clearcoatMap:wt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:je,dispersion:Ie,iridescence:ge,iridescenceMap:kt,iridescenceThicknessMap:Gt,sheen:ze,sheenColorMap:vn,sheenRoughnessMap:St,specularMap:Vn,specularColorMap:Yt,specularIntensityMap:jn,transmission:$t,transmissionMap:le,thicknessMap:Xe,gradientMap:Re,opaque:N.transparent===!1&&N.blending===$o&&N.alphaToCoverage===!1,alphaMap:Ge,alphaTest:dt,alphaHash:mt,combine:N.combine,mapUv:Qn&&A(N.map.channel),aoMapUv:k&&A(N.aoMap.channel),lightMapUv:qt&&A(N.lightMap.channel),bumpMapUv:at&&A(N.bumpMap.channel),normalMapUv:zt&&A(N.normalMap.channel),displacementMapUv:xt&&A(N.displacementMap.channel),emissiveMapUv:Ht&&A(N.emissiveMap.channel),metalnessMapUv:bt&&A(N.metalnessMap.channel),roughnessMapUv:B&&A(N.roughnessMap.channel),anisotropyMapUv:ft&&A(N.anisotropyMap.channel),clearcoatMapUv:wt&&A(N.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&A(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&A(N.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&A(N.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&A(N.iridescenceThicknessMap.channel),sheenColorMapUv:vn&&A(N.sheenColorMap.channel),sheenRoughnessMapUv:St&&A(N.sheenRoughnessMap.channel),specularMapUv:Vn&&A(N.specularMap.channel),specularColorMapUv:Yt&&A(N.specularColorMap.channel),specularIntensityMapUv:jn&&A(N.specularIntensityMap.channel),transmissionMapUv:le&&A(N.transmissionMap.channel),thicknessMapUv:Xe&&A(N.thicknessMap.channel),alphaMapUv:Ge&&A(N.alphaMap.channel),vertexTangents:!!ke.attributes.tangent&&(zt||C),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ke.attributes.color&&ke.attributes.color.itemSize===4,pointsUvs:pe.isPoints===!0&&!!ke.attributes.uv&&(Qn||Ge),fog:!!_e,useFog:N.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Pt,skinning:pe.isSkinnedMesh===!0,morphTargets:ke.morphAttributes.position!==void 0,morphNormals:ke.morphAttributes.normal!==void 0,morphColors:ke.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Vt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:N.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:ni,decodeVideoTexture:Qn&&N.map.isVideoTexture===!0&&ri.getTransfer(N.map.colorSpace)===mi,decodeVideoTextureEmissive:Ht&&N.emissiveMap.isVideoTexture===!0&&ri.getTransfer(N.emissiveMap.colorSpace)===mi,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Bi,flipSided:N.side===ir,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Ut&&N.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&N.extensions.multiDraw===!0||gn)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return fi.vertexUv1s=l.has(1),fi.vertexUv2s=l.has(2),fi.vertexUv3s=l.has(3),l.clear(),fi}function y(N){let D=[];if(N.shaderID?D.push(N.shaderID):(D.push(N.customVertexShaderID),D.push(N.customFragmentShaderID)),N.defines!==void 0)for(let j in N.defines)D.push(j),D.push(N.defines[j]);return N.isRawShaderMaterial===!1&&(X(D,N),F(D,N),D.push(i.outputColorSpace)),D.push(N.customProgramCacheKey),D.join()}function X(N,D){N.push(D.precision),N.push(D.outputColorSpace),N.push(D.envMapMode),N.push(D.envMapCubeUVHeight),N.push(D.mapUv),N.push(D.alphaMapUv),N.push(D.lightMapUv),N.push(D.aoMapUv),N.push(D.bumpMapUv),N.push(D.normalMapUv),N.push(D.displacementMapUv),N.push(D.emissiveMapUv),N.push(D.metalnessMapUv),N.push(D.roughnessMapUv),N.push(D.anisotropyMapUv),N.push(D.clearcoatMapUv),N.push(D.clearcoatNormalMapUv),N.push(D.clearcoatRoughnessMapUv),N.push(D.iridescenceMapUv),N.push(D.iridescenceThicknessMapUv),N.push(D.sheenColorMapUv),N.push(D.sheenRoughnessMapUv),N.push(D.specularMapUv),N.push(D.specularColorMapUv),N.push(D.specularIntensityMapUv),N.push(D.transmissionMapUv),N.push(D.thicknessMapUv),N.push(D.combine),N.push(D.fogExp2),N.push(D.sizeAttenuation),N.push(D.morphTargetsCount),N.push(D.morphAttributeCount),N.push(D.numDirLights),N.push(D.numPointLights),N.push(D.numSpotLights),N.push(D.numSpotLightMaps),N.push(D.numHemiLights),N.push(D.numRectAreaLights),N.push(D.numDirLightShadows),N.push(D.numPointLightShadows),N.push(D.numSpotLightShadows),N.push(D.numSpotLightShadowsWithMaps),N.push(D.numLightProbes),N.push(D.shadowMapType),N.push(D.toneMapping),N.push(D.numClippingPlanes),N.push(D.numClipIntersection),N.push(D.depthPacking)}function F(N,D){o.disableAll(),D.supportsVertexTextures&&o.enable(0),D.instancing&&o.enable(1),D.instancingColor&&o.enable(2),D.instancingMorph&&o.enable(3),D.matcap&&o.enable(4),D.envMap&&o.enable(5),D.normalMapObjectSpace&&o.enable(6),D.normalMapTangentSpace&&o.enable(7),D.clearcoat&&o.enable(8),D.iridescence&&o.enable(9),D.alphaTest&&o.enable(10),D.vertexColors&&o.enable(11),D.vertexAlphas&&o.enable(12),D.vertexUv1s&&o.enable(13),D.vertexUv2s&&o.enable(14),D.vertexUv3s&&o.enable(15),D.vertexTangents&&o.enable(16),D.anisotropy&&o.enable(17),D.alphaHash&&o.enable(18),D.batching&&o.enable(19),D.dispersion&&o.enable(20),D.batchingColor&&o.enable(21),N.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.reverseDepthBuffer&&o.enable(4),D.skinning&&o.enable(5),D.morphTargets&&o.enable(6),D.morphNormals&&o.enable(7),D.morphColors&&o.enable(8),D.premultipliedAlpha&&o.enable(9),D.shadowMapEnabled&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.decodeVideoTextureEmissive&&o.enable(20),D.alphaToCoverage&&o.enable(21),N.push(o.mask)}function P(N){let D=v[N.type],j;if(D){let G=ga[D];j=Wa.clone(G.uniforms)}else j=N.uniforms;return j}function te(N,D){let j;for(let G=0,pe=p.length;G<pe;G++){let _e=p[G];if(_e.cacheKey===D){j=_e,++j.usedTimes;break}}return j===void 0&&(j=new MS(i,D,N,s),p.push(j)),j}function W(N){if(--N.usedTimes===0){let D=p.indexOf(N);p[D]=p[p.length-1],p.pop(),N.destroy()}}function Q(N){u.remove(N)}function q(){u.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:P,acquireProgram:te,releaseProgram:W,releaseShaderCache:Q,programs:p,dispose:q}}function ES(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function wS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _v(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(g,_,x,v,A,E){let y=i[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:v,renderOrder:g.renderOrder,z:A,group:E},i[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=v,y.renderOrder=g.renderOrder,y.z=A,y.group=E),e++,y}function o(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.push(y):x.transparent===!0?r.push(y):t.push(y)}function u(g,_,x,v,A,E){let y=a(g,_,x,v,A,E);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function l(g,_){t.length>1&&t.sort(g||wS),n.length>1&&n.sort(_||xv),r.length>1&&r.sort(_||xv)}function p(){for(let g=e,_=i.length;g<_;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:u,finish:p,sort:l}}function TS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new _v,i.set(n,[a])):r>=s.length?(a=new _v,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new dn};break;case"SpotLight":t={position:new Z,direction:new Z,color:new dn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new dn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new dn,groundColor:new dn};break;case"RectAreaLight":t={color:new dn,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function RS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CS=0;function PS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function IS(i){let e=new AS,t=RS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);let r=new Z,s=new yi,a=new yi;function o(l){let p=0,g=0,_=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let x=0,v=0,A=0,E=0,y=0,X=0,F=0,P=0,te=0,W=0,Q=0;l.sort(PS);for(let N=0,D=l.length;N<D;N++){let j=l[N],G=j.color,pe=j.intensity,_e=j.distance,ke=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)p+=G.r*pe,g+=G.g*pe,_+=G.b*pe;else if(j.isLightProbe){for(let xe=0;xe<9;xe++)n.probe[xe].addScaledVector(j.sh.coefficients[xe],pe);Q++}else if(j.isDirectionalLight){let xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let nt=j.shadow,he=t.get(j);he.shadowIntensity=nt.intensity,he.shadowBias=nt.bias,he.shadowNormalBias=nt.normalBias,he.shadowRadius=nt.radius,he.shadowMapSize=nt.mapSize,n.directionalShadow[x]=he,n.directionalShadowMap[x]=ke,n.directionalShadowMatrix[x]=j.shadow.matrix,X++}n.directional[x]=xe,x++}else if(j.isSpotLight){let xe=e.get(j);xe.position.setFromMatrixPosition(j.matrixWorld),xe.color.copy(G).multiplyScalar(pe),xe.distance=_e,xe.coneCos=Math.cos(j.angle),xe.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),xe.decay=j.decay,n.spot[A]=xe;let nt=j.shadow;if(j.map&&(n.spotLightMap[te]=j.map,te++,nt.updateMatrices(j),j.castShadow&&W++),n.spotLightMatrix[A]=nt.matrix,j.castShadow){let he=t.get(j);he.shadowIntensity=nt.intensity,he.shadowBias=nt.bias,he.shadowNormalBias=nt.normalBias,he.shadowRadius=nt.radius,he.shadowMapSize=nt.mapSize,n.spotShadow[A]=he,n.spotShadowMap[A]=ke,P++}A++}else if(j.isRectAreaLight){let xe=e.get(j);xe.color.copy(G).multiplyScalar(pe),xe.halfWidth.set(j.width*.5,0,0),xe.halfHeight.set(0,j.height*.5,0),n.rectArea[E]=xe,E++}else if(j.isPointLight){let xe=e.get(j);if(xe.color.copy(j.color).multiplyScalar(j.intensity),xe.distance=j.distance,xe.decay=j.decay,j.castShadow){let nt=j.shadow,he=t.get(j);he.shadowIntensity=nt.intensity,he.shadowBias=nt.bias,he.shadowNormalBias=nt.normalBias,he.shadowRadius=nt.radius,he.shadowMapSize=nt.mapSize,he.shadowCameraNear=nt.camera.near,he.shadowCameraFar=nt.camera.far,n.pointShadow[v]=he,n.pointShadowMap[v]=ke,n.pointShadowMatrix[v]=j.shadow.matrix,F++}n.point[v]=xe,v++}else if(j.isHemisphereLight){let xe=e.get(j);xe.skyColor.copy(j.color).multiplyScalar(pe),xe.groundColor.copy(j.groundColor).multiplyScalar(pe),n.hemi[y]=xe,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;let q=n.hash;(q.directionalLength!==x||q.pointLength!==v||q.spotLength!==A||q.rectAreaLength!==E||q.hemiLength!==y||q.numDirectionalShadows!==X||q.numPointShadows!==F||q.numSpotShadows!==P||q.numSpotMaps!==te||q.numLightProbes!==Q)&&(n.directional.length=x,n.spot.length=A,n.rectArea.length=E,n.point.length=v,n.hemi.length=y,n.directionalShadow.length=X,n.directionalShadowMap.length=X,n.pointShadow.length=F,n.pointShadowMap.length=F,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=X,n.pointShadowMatrix.length=F,n.spotLightMatrix.length=P+te-W,n.spotLightMap.length=te,n.numSpotLightShadowsWithMaps=W,n.numLightProbes=Q,q.directionalLength=x,q.pointLength=v,q.spotLength=A,q.rectAreaLength=E,q.hemiLength=y,q.numDirectionalShadows=X,q.numPointShadows=F,q.numSpotShadows=P,q.numSpotMaps=te,q.numLightProbes=Q,n.version=CS++)}function u(l,p){let g=0,_=0,x=0,v=0,A=0,E=p.matrixWorldInverse;for(let y=0,X=l.length;y<X;y++){let F=l[y];if(F.isDirectionalLight){let P=n.directional[g];P.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(E),g++}else if(F.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(E),P.direction.setFromMatrixPosition(F.matrixWorld),r.setFromMatrixPosition(F.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(E),x++}else if(F.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(E),a.identity(),s.copy(F.matrixWorld),s.premultiply(E),a.extractRotation(s),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(F.isPointLight){let P=n.point[_];P.position.setFromMatrixPosition(F.matrixWorld),P.position.applyMatrix4(E),_++}else if(F.isHemisphereLight){let P=n.hemi[A];P.direction.setFromMatrixPosition(F.matrixWorld),P.direction.transformDirection(E),A++}}}return{setup:o,setupView:u,state:n}}function yv(i){let e=new IS(i),t=[],n=[];function r(p){l.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function LS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new yv(i),e.set(r,[o])):s>=a.length?(o=new yv(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var DS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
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
}`;function US(i,e,t){let n=new tc,r=new lt,s=new lt,a=new ti,o=new hf({depthPacking:F1}),u=new ff,l={},p=t.maxTextureSize,g={[js]:ir,[ir]:js,[Bi]:Bi},_=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:DS,fragmentShader:FS}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let v=new ai;v.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new On(v,_),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w0;let y=this.type;this.render=function(W,Q,q){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||W.length===0)return;let N=i.getRenderTarget(),D=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ea),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let pe=y!==pa&&this.type===pa,_e=y===pa&&this.type!==pa;for(let ke=0,xe=W.length;ke<xe;ke++){let nt=W[ke],he=nt.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let yt=he.getFrameExtents();if(r.multiply(yt),s.copy(he.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/yt.x),r.x=s.x*yt.x,he.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/yt.y),r.y=s.y*yt.y,he.mapSize.y=s.y)),he.map===null||pe===!0||_e===!0){let At=this.type!==pa?{minFilter:kr,magFilter:kr}:{};he.map!==null&&he.map.dispose(),he.map=new nr(r.x,r.y,At),he.map.texture.name=nt.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let ht=he.getViewportCount();for(let At=0;At<ht;At++){let Vt=he.getViewport(At);a.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),G.viewport(a),he.updateMatrices(nt,At),n=he.getFrustum(),P(Q,q,he.camera,nt,this.type)}he.isPointLightShadow!==!0&&this.type===pa&&X(he,q),he.needsUpdate=!1}y=this.type,E.needsUpdate=!1,i.setRenderTarget(N,D,j)};function X(W,Q){let q=e.update(A);_.defines.VSM_SAMPLES!==W.blurSamples&&(_.defines.VSM_SAMPLES=W.blurSamples,x.defines.VSM_SAMPLES=W.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),W.mapPass===null&&(W.mapPass=new nr(r.x,r.y)),_.uniforms.shadow_pass.value=W.map.texture,_.uniforms.resolution.value=W.mapSize,_.uniforms.radius.value=W.radius,i.setRenderTarget(W.mapPass),i.clear(),i.renderBufferDirect(Q,null,q,_,A,null),x.uniforms.shadow_pass.value=W.mapPass.texture,x.uniforms.resolution.value=W.mapSize,x.uniforms.radius.value=W.radius,i.setRenderTarget(W.map),i.clear(),i.renderBufferDirect(Q,null,q,x,A,null)}function F(W,Q,q,N){let D=null,j=q.isPointLight===!0?W.customDistanceMaterial:W.customDepthMaterial;if(j!==void 0)D=j;else if(D=q.isPointLight===!0?u:o,i.localClippingEnabled&&Q.clipShadows===!0&&Array.isArray(Q.clippingPlanes)&&Q.clippingPlanes.length!==0||Q.displacementMap&&Q.displacementScale!==0||Q.alphaMap&&Q.alphaTest>0||Q.map&&Q.alphaTest>0){let G=D.uuid,pe=Q.uuid,_e=l[G];_e===void 0&&(_e={},l[G]=_e);let ke=_e[pe];ke===void 0&&(ke=D.clone(),_e[pe]=ke,Q.addEventListener("dispose",te)),D=ke}if(D.visible=Q.visible,D.wireframe=Q.wireframe,N===pa?D.side=Q.shadowSide!==null?Q.shadowSide:Q.side:D.side=Q.shadowSide!==null?Q.shadowSide:g[Q.side],D.alphaMap=Q.alphaMap,D.alphaTest=Q.alphaTest,D.map=Q.map,D.clipShadows=Q.clipShadows,D.clippingPlanes=Q.clippingPlanes,D.clipIntersection=Q.clipIntersection,D.displacementMap=Q.displacementMap,D.displacementScale=Q.displacementScale,D.displacementBias=Q.displacementBias,D.wireframeLinewidth=Q.wireframeLinewidth,D.linewidth=Q.linewidth,q.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let G=i.properties.get(D);G.light=q}return D}function P(W,Q,q,N,D){if(W.visible===!1)return;if(W.layers.test(Q.layers)&&(W.isMesh||W.isLine||W.isPoints)&&(W.castShadow||W.receiveShadow&&D===pa)&&(!W.frustumCulled||n.intersectsObject(W))){W.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,W.matrixWorld);let pe=e.update(W),_e=W.material;if(Array.isArray(_e)){let ke=pe.groups;for(let xe=0,nt=ke.length;xe<nt;xe++){let he=ke[xe],yt=_e[he.materialIndex];if(yt&&yt.visible){let ht=F(W,yt,N,D);W.onBeforeShadow(i,W,Q,q,pe,ht,he),i.renderBufferDirect(q,null,pe,ht,W,he),W.onAfterShadow(i,W,Q,q,pe,ht,he)}}}else if(_e.visible){let ke=F(W,_e,N,D);W.onBeforeShadow(i,W,Q,q,pe,ke,null),i.renderBufferDirect(q,null,pe,ke,W,null),W.onAfterShadow(i,W,Q,q,pe,ke,null)}}let G=W.children;for(let pe=0,_e=G.length;pe<_e;pe++)P(G[pe],Q,q,N,D)}function te(W){W.target.removeEventListener("dispose",te);for(let q in l){let N=l[q],D=W.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}var NS={[Af]:Rf,[Cf]:Lf,[Pf]:Df,[Jo]:If,[Rf]:Af,[Lf]:Cf,[Df]:Pf,[If]:Jo};function BS(i,e){function t(){let le=!1,Xe=new ti,Re=null,Ge=new ti(0,0,0,0);return{setMask:function(dt){Re!==dt&&!le&&(i.colorMask(dt,dt,dt,dt),Re=dt)},setLocked:function(dt){le=dt},setClear:function(dt,mt,Ut,ni,fi){fi===!0&&(dt*=ni,mt*=ni,Ut*=ni),Xe.set(dt,mt,Ut,ni),Ge.equals(Xe)===!1&&(i.clearColor(dt,mt,Ut,ni),Ge.copy(Xe))},reset:function(){le=!1,Re=null,Ge.set(-1,0,0,0)}}}function n(){let le=!1,Xe=!1,Re=null,Ge=null,dt=null;return{setReversed:function(mt){if(Xe!==mt){let Ut=e.get("EXT_clip_control");Xe?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let ni=dt;dt=null,this.setClear(ni)}Xe=mt},getReversed:function(){return Xe},setTest:function(mt){mt?vt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(mt){Re!==mt&&!le&&(i.depthMask(mt),Re=mt)},setFunc:function(mt){if(Xe&&(mt=NS[mt]),Ge!==mt){switch(mt){case Af:i.depthFunc(i.NEVER);break;case Rf:i.depthFunc(i.ALWAYS);break;case Cf:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case Pf:i.depthFunc(i.EQUAL);break;case If:i.depthFunc(i.GEQUAL);break;case Lf:i.depthFunc(i.GREATER);break;case Df:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ge=mt}},setLocked:function(mt){le=mt},setClear:function(mt){dt!==mt&&(Xe&&(mt=1-mt),i.clearDepth(mt),dt=mt)},reset:function(){le=!1,Re=null,Ge=null,dt=null,Xe=!1}}}function r(){let le=!1,Xe=null,Re=null,Ge=null,dt=null,mt=null,Ut=null,ni=null,fi=null;return{setTest:function(cn){le||(cn?vt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(cn){Xe!==cn&&!le&&(i.stencilMask(cn),Xe=cn)},setFunc:function(cn,wi,pr){(Re!==cn||Ge!==wi||dt!==pr)&&(i.stencilFunc(cn,wi,pr),Re=cn,Ge=wi,dt=pr)},setOp:function(cn,wi,pr){(mt!==cn||Ut!==wi||ni!==pr)&&(i.stencilOp(cn,wi,pr),mt=cn,Ut=wi,ni=pr)},setLocked:function(cn){le=cn},setClear:function(cn){fi!==cn&&(i.clearStencil(cn),fi=cn)},reset:function(){le=!1,Xe=null,Re=null,Ge=null,dt=null,mt=null,Ut=null,ni=null,fi=null}}}let s=new t,a=new n,o=new r,u=new WeakMap,l=new WeakMap,p={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,X=null,F=null,P=null,te=null,W=null,Q=new dn(0,0,0),q=0,N=!1,D=null,j=null,G=null,pe=null,_e=null,ke=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xe=!1,nt=0,he=i.getParameter(i.VERSION);he.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(he)[1]),xe=nt>=1):he.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),xe=nt>=2);let yt=null,ht={},At=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Bn=new ti().fromArray(At),be=new ti().fromArray(Vt);function ct(le,Xe,Re,Ge){let dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(le,mt),i.texParameteri(le,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(le,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Re;Ut++)le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?i.texImage3D(Xe,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Xe+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}let Bt={};Bt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Jo),at(!1),zt(E0),vt(i.CULL_FACE),k(ea);function vt(le){p[le]!==!0&&(i.enable(le),p[le]=!0)}function Pt(le){p[le]!==!1&&(i.disable(le),p[le]=!1)}function bn(le,Xe){return g[le]!==Xe?(i.bindFramebuffer(le,Xe),g[le]=Xe,le===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Xe),le===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Xe),!0):!1}function gn(le,Xe){let Re=x,Ge=!1;if(le){Re=_.get(Xe),Re===void 0&&(Re=[],_.set(Xe,Re));let dt=le.textures;if(Re.length!==dt.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=dt.length;mt<Ut;mt++)Re[mt]=i.COLOR_ATTACHMENT0+mt;Re.length=dt.length,Ge=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ge=!0);Ge&&i.drawBuffers(Re)}function Qn(le){return v!==le?(i.useProgram(le),v=le,!0):!1}let Oe={[go]:i.FUNC_ADD,[d1]:i.FUNC_SUBTRACT,[p1]:i.FUNC_REVERSE_SUBTRACT};Oe[m1]=i.MIN,Oe[g1]=i.MAX;let me={[v1]:i.ZERO,[Tf]:i.ONE,[x1]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[E1]:i.SRC_ALPHA_SATURATE,[b1]:i.DST_COLOR,[y1]:i.DST_ALPHA,[_1]:i.ONE_MINUS_SRC_COLOR,[Kl]:i.ONE_MINUS_SRC_ALPHA,[S1]:i.ONE_MINUS_DST_COLOR,[M1]:i.ONE_MINUS_DST_ALPHA,[w1]:i.CONSTANT_COLOR,[T1]:i.ONE_MINUS_CONSTANT_COLOR,[A1]:i.CONSTANT_ALPHA,[R1]:i.ONE_MINUS_CONSTANT_ALPHA};function k(le,Xe,Re,Ge,dt,mt,Ut,ni,fi,cn){if(le===ea){A===!0&&(Pt(i.BLEND),A=!1);return}if(A===!1&&(vt(i.BLEND),A=!0),le!==wf){if(le!==E||cn!==N){if((y!==go||P!==go)&&(i.blendEquation(i.FUNC_ADD),y=go,P=go),cn)switch(le){case $o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case T0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case A0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}else switch(le){case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case T0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case A0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",le);break}X=null,F=null,te=null,W=null,Q.set(0,0,0),q=0,E=le,N=cn}return}dt=dt||Xe,mt=mt||Re,Ut=Ut||Ge,(Xe!==y||dt!==P)&&(i.blendEquationSeparate(Oe[Xe],Oe[dt]),y=Xe,P=dt),(Re!==X||Ge!==F||mt!==te||Ut!==W)&&(i.blendFuncSeparate(me[Re],me[Ge],me[mt],me[Ut]),X=Re,F=Ge,te=mt,W=Ut),(ni.equals(Q)===!1||fi!==q)&&(i.blendColor(ni.r,ni.g,ni.b,fi),Q.copy(ni),q=fi),E=le,N=!1}function qt(le,Xe){le.side===Bi?Pt(i.CULL_FACE):vt(i.CULL_FACE);let Re=le.side===ir;Xe&&(Re=!Re),at(Re),le.blending===$o&&le.transparent===!1?k(ea):k(le.blending,le.blendEquation,le.blendSrc,le.blendDst,le.blendEquationAlpha,le.blendSrcAlpha,le.blendDstAlpha,le.blendColor,le.blendAlpha,le.premultipliedAlpha),a.setFunc(le.depthFunc),a.setTest(le.depthTest),a.setMask(le.depthWrite),s.setMask(le.colorWrite);let Ge=le.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(le.stencilWriteMask),o.setFunc(le.stencilFunc,le.stencilRef,le.stencilFuncMask),o.setOp(le.stencilFail,le.stencilZFail,le.stencilZPass)),Ht(le.polygonOffset,le.polygonOffsetFactor,le.polygonOffsetUnits),le.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(le){D!==le&&(le?i.frontFace(i.CW):i.frontFace(i.CCW),D=le)}function zt(le){le!==h1?(vt(i.CULL_FACE),le!==j&&(le===E0?i.cullFace(i.BACK):le===f1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),j=le}function xt(le){le!==G&&(xe&&i.lineWidth(le),G=le)}function Ht(le,Xe,Re){le?(vt(i.POLYGON_OFFSET_FILL),(pe!==Xe||_e!==Re)&&(i.polygonOffset(Xe,Re),pe=Xe,_e=Re)):Pt(i.POLYGON_OFFSET_FILL)}function bt(le){le?vt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function B(le){le===void 0&&(le=i.TEXTURE0+ke-1),yt!==le&&(i.activeTexture(le),yt=le)}function C(le,Xe,Re){Re===void 0&&(yt===null?Re=i.TEXTURE0+ke-1:Re=yt);let Ge=ht[Re];Ge===void 0&&(Ge={type:void 0,texture:void 0},ht[Re]=Ge),(Ge.type!==le||Ge.texture!==Xe)&&(yt!==Re&&(i.activeTexture(Re),yt=Re),i.bindTexture(le,Xe||Bt[le]),Ge.type=le,Ge.texture=Xe)}function fe(){let le=ht[yt];le!==void 0&&le.type!==void 0&&(i.bindTexture(le.type,null),le.type=void 0,le.texture=void 0)}function Ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ze(){try{i.texSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function je(){try{i.texStorage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function kt(){try{i.texImage2D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(le){console.error("THREE.WebGLState:",le)}}function vn(le){Bn.equals(le)===!1&&(i.scissor(le.x,le.y,le.z,le.w),Bn.copy(le))}function St(le){be.equals(le)===!1&&(i.viewport(le.x,le.y,le.z,le.w),be.copy(le))}function Vn(le,Xe){let Re=l.get(Xe);Re===void 0&&(Re=new WeakMap,l.set(Xe,Re));let Ge=Re.get(le);Ge===void 0&&(Ge=i.getUniformBlockIndex(Xe,le.name),Re.set(le,Ge))}function Yt(le,Xe){let Ge=l.get(Xe).get(le);u.get(Xe)!==Ge&&(i.uniformBlockBinding(Xe,Ge,le.__bindingPointIndex),u.set(Xe,Ge))}function jn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},yt=null,ht={},g={},_=new WeakMap,x=[],v=null,A=!1,E=null,y=null,X=null,F=null,P=null,te=null,W=null,Q=new dn(0,0,0),q=0,N=!1,D=null,j=null,G=null,pe=null,_e=null,Bn.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Pt,bindFramebuffer:bn,drawBuffers:gn,useProgram:Qn,setBlending:k,setMaterial:qt,setFlipSided:at,setCullFace:zt,setLineWidth:xt,setPolygonOffset:Ht,setScissorTest:bt,activeTexture:B,bindTexture:C,unbindTexture:fe,compressedTexImage2D:Ie,compressedTexImage3D:ge,texImage2D:kt,texImage3D:Gt,updateUBOMapping:Vn,uniformBlockBinding:Yt,texStorage2D:Xt,texStorage3D:je,texSubImage2D:ze,texSubImage3D:$t,compressedTexSubImage2D:ft,compressedTexSubImage3D:wt,scissor:vn,viewport:St,reset:jn}}function zS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,p=new WeakMap,g,_=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(B,C){return x?new OffscreenCanvas(B,C):Ql("canvas")}function A(B,C,fe){let Ie=1,ge=bt(B);if((ge.width>fe||ge.height>fe)&&(Ie=fe/Math.max(ge.width,ge.height)),Ie<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ze=Math.floor(Ie*ge.width),$t=Math.floor(Ie*ge.height);g===void 0&&(g=v(ze,$t));let ft=C?v(ze,$t):g;return ft.width=ze,ft.height=$t,ft.getContext("2d").drawImage(B,0,0,ze,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ze+"x"+$t+")."),ft}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),B;return B}function E(B){return B.generateMipmaps}function y(B){i.generateMipmap(B)}function X(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(B,C,fe,Ie,ge=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ze=C;if(C===i.RED&&(fe===i.FLOAT&&(ze=i.R32F),fe===i.HALF_FLOAT&&(ze=i.R16F),fe===i.UNSIGNED_BYTE&&(ze=i.R8)),C===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ze=i.R8UI),fe===i.UNSIGNED_SHORT&&(ze=i.R16UI),fe===i.UNSIGNED_INT&&(ze=i.R32UI),fe===i.BYTE&&(ze=i.R8I),fe===i.SHORT&&(ze=i.R16I),fe===i.INT&&(ze=i.R32I)),C===i.RG&&(fe===i.FLOAT&&(ze=i.RG32F),fe===i.HALF_FLOAT&&(ze=i.RG16F),fe===i.UNSIGNED_BYTE&&(ze=i.RG8)),C===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ze=i.RG8UI),fe===i.UNSIGNED_SHORT&&(ze=i.RG16UI),fe===i.UNSIGNED_INT&&(ze=i.RG32UI),fe===i.BYTE&&(ze=i.RG8I),fe===i.SHORT&&(ze=i.RG16I),fe===i.INT&&(ze=i.RG32I)),C===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ze=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(ze=i.RGB16UI),fe===i.UNSIGNED_INT&&(ze=i.RGB32UI),fe===i.BYTE&&(ze=i.RGB8I),fe===i.SHORT&&(ze=i.RGB16I),fe===i.INT&&(ze=i.RGB32I)),C===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(ze=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(ze=i.RGBA16UI),fe===i.UNSIGNED_INT&&(ze=i.RGBA32UI),fe===i.BYTE&&(ze=i.RGBA8I),fe===i.SHORT&&(ze=i.RGBA16I),fe===i.INT&&(ze=i.RGBA32I)),C===i.RGB&&fe===i.UNSIGNED_INT_5_9_9_9_REV&&(ze=i.RGB9_E5),C===i.RGBA){let $t=ge?eu:ri.getTransfer(Ie);fe===i.FLOAT&&(ze=i.RGBA32F),fe===i.HALF_FLOAT&&(ze=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(ze=$t===mi?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT_4_4_4_4&&(ze=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(ze=i.RGB5_A1)}return(ze===i.R16F||ze===i.R32F||ze===i.RG16F||ze===i.RG32F||ze===i.RGBA16F||ze===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ze}function P(B,C){let fe;return B?C===null||C===To||C===hl?fe=i.DEPTH24_STENCIL8:C===Ns?fe=i.DEPTH32F_STENCIL8:C===cc&&(fe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===To||C===hl?fe=i.DEPTH_COMPONENT24:C===Ns?fe=i.DEPTH_COMPONENT32F:C===cc&&(fe=i.DEPTH_COMPONENT16),fe}function te(B,C){return E(B)===!0||B.isFramebufferTexture&&B.minFilter!==kr&&B.minFilter!==ws?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function W(B){let C=B.target;C.removeEventListener("dispose",W),q(C),C.isVideoTexture&&p.delete(C)}function Q(B){let C=B.target;C.removeEventListener("dispose",Q),D(C)}function q(B){let C=n.get(B);if(C.__webglInit===void 0)return;let fe=B.source,Ie=_.get(fe);if(Ie){let ge=Ie[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&N(B),Object.keys(Ie).length===0&&_.delete(fe)}n.remove(B)}function N(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let fe=B.source,Ie=_.get(fe);delete Ie[C.__cacheKey],a.memory.textures--}function D(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Ie=0;Ie<6;Ie++){if(Array.isArray(C.__webglFramebuffer[Ie]))for(let ge=0;ge<C.__webglFramebuffer[Ie].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[Ie][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[Ie]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let Ie=0;Ie<C.__webglFramebuffer.length;Ie++)i.deleteFramebuffer(C.__webglFramebuffer[Ie]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Ie=0;Ie<C.__webglColorRenderbuffer.length;Ie++)C.__webglColorRenderbuffer[Ie]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Ie]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=B.textures;for(let Ie=0,ge=fe.length;Ie<ge;Ie++){let ze=n.get(fe[Ie]);ze.__webglTexture&&(i.deleteTexture(ze.__webglTexture),a.memory.textures--),n.remove(fe[Ie])}n.remove(B)}let j=0;function G(){j=0}function pe(){let B=j;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),j+=1,B}function _e(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function ke(B,C){let fe=n.get(B);if(B.isVideoTexture&&xt(B),B.isRenderTargetTexture===!1&&B.version>0&&fe.__version!==B.version){let Ie=B.image;if(Ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(fe,B,C);return}}t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+C)}function xe(B,C){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){be(fe,B,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+C)}function nt(B,C){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){be(fe,B,C);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+C)}function he(B,C){let fe=n.get(B);if(B.version>0&&fe.__version!==B.version){ct(fe,B,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+C)}let yt={[$l]:i.REPEAT,[ua]:i.CLAMP_TO_EDGE,[Jl]:i.MIRRORED_REPEAT},ht={[kr]:i.NEAREST,[L1]:i.NEAREST_MIPMAP_NEAREST,[Ru]:i.NEAREST_MIPMAP_LINEAR,[ws]:i.LINEAR,[Hf]:i.LINEAR_MIPMAP_NEAREST,[wo]:i.LINEAR_MIPMAP_LINEAR},At={[N1]:i.NEVER,[V1]:i.ALWAYS,[B1]:i.LESS,[H0]:i.LEQUAL,[z1]:i.EQUAL,[H1]:i.GEQUAL,[k1]:i.GREATER,[O1]:i.NOTEQUAL};function Vt(B,C){if(C.type===Ns&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===ws||C.magFilter===Hf||C.magFilter===Ru||C.magFilter===wo||C.minFilter===ws||C.minFilter===Hf||C.minFilter===Ru||C.minFilter===wo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,yt[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,yt[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,yt[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ht[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ht[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,At[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kr||C.minFilter!==Ru&&C.minFilter!==wo||C.type===Ns&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Bn(B,C){let fe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",W));let Ie=C.source,ge=_.get(Ie);ge===void 0&&(ge={},_.set(Ie,ge));let ze=_e(C);if(ze!==B.__cacheKey){ge[ze]===void 0&&(ge[ze]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,fe=!0),ge[ze].usedTimes++;let $t=ge[B.__cacheKey];$t!==void 0&&(ge[B.__cacheKey].usedTimes--,$t.usedTimes===0&&N(C)),B.__cacheKey=ze,B.__webglTexture=ge[ze].texture}return fe}function be(B,C,fe){let Ie=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ie=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ie=i.TEXTURE_3D);let ge=Bn(B,C),ze=C.source;t.bindTexture(Ie,B.__webglTexture,i.TEXTURE0+fe);let $t=n.get(ze);if(ze.version!==$t.__version||ge===!0){t.activeTexture(i.TEXTURE0+fe);let ft=ri.getPrimaries(ri.workingColorSpace),wt=C.colorSpace===Ga?null:ri.getPrimaries(C.colorSpace),Xt=C.colorSpace===Ga||ft===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let je=A(C.image,!1,r.maxTextureSize);je=Ht(C,je);let kt=s.convert(C.format,C.colorSpace),Gt=s.convert(C.type),vn=F(C.internalFormat,kt,Gt,C.colorSpace,C.isVideoTexture);Vt(Ie,C);let St,Vn=C.mipmaps,Yt=C.isVideoTexture!==!0,jn=$t.__version===void 0||ge===!0,le=ze.dataReady,Xe=te(C,je);if(C.isDepthTexture)vn=P(C.format===Qo,C.type),jn&&(Yt?t.texStorage2D(i.TEXTURE_2D,1,vn,je.width,je.height):t.texImage2D(i.TEXTURE_2D,0,vn,je.width,je.height,0,kt,Gt,null));else if(C.isDataTexture)if(Vn.length>0){Yt&&jn&&t.texStorage2D(i.TEXTURE_2D,Xe,vn,Vn[0].width,Vn[0].height);for(let Re=0,Ge=Vn.length;Re<Ge;Re++)St=Vn[Re],Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,St.width,St.height,kt,Gt,St.data):t.texImage2D(i.TEXTURE_2D,Re,vn,St.width,St.height,0,kt,Gt,St.data);C.generateMipmaps=!1}else Yt?(jn&&t.texStorage2D(i.TEXTURE_2D,Xe,vn,je.width,je.height),le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,je.width,je.height,kt,Gt,je.data)):t.texImage2D(i.TEXTURE_2D,0,vn,je.width,je.height,0,kt,Gt,je.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Yt&&jn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,vn,Vn[0].width,Vn[0].height,je.depth);for(let Re=0,Ge=Vn.length;Re<Ge;Re++)if(St=Vn[Re],C.format!==ps)if(kt!==null)if(Yt){if(le)if(C.layerUpdates.size>0){let dt=Y0(St.width,St.height,C.format,C.type);for(let mt of C.layerUpdates){let Ut=St.data.subarray(mt*dt/St.data.BYTES_PER_ELEMENT,(mt+1)*dt/St.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,mt,St.width,St.height,1,kt,Ut)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,St.width,St.height,je.depth,kt,St.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,vn,St.width,St.height,je.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,St.width,St.height,je.depth,kt,Gt,St.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,vn,St.width,St.height,je.depth,0,kt,Gt,St.data)}else{Yt&&jn&&t.texStorage2D(i.TEXTURE_2D,Xe,vn,Vn[0].width,Vn[0].height);for(let Re=0,Ge=Vn.length;Re<Ge;Re++)St=Vn[Re],C.format!==ps?kt!==null?Yt?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,St.width,St.height,kt,St.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,vn,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,St.width,St.height,kt,Gt,St.data):t.texImage2D(i.TEXTURE_2D,Re,vn,St.width,St.height,0,kt,Gt,St.data)}else if(C.isDataArrayTexture)if(Yt){if(jn&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,vn,je.width,je.height,je.depth),le)if(C.layerUpdates.size>0){let Re=Y0(je.width,je.height,C.format,C.type);for(let Ge of C.layerUpdates){let dt=je.data.subarray(Ge*Re/je.data.BYTES_PER_ELEMENT,(Ge+1)*Re/je.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,je.width,je.height,1,kt,Gt,dt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,je.width,je.height,je.depth,kt,Gt,je.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,vn,je.width,je.height,je.depth,0,kt,Gt,je.data);else if(C.isData3DTexture)Yt?(jn&&t.texStorage3D(i.TEXTURE_3D,Xe,vn,je.width,je.height,je.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,je.width,je.height,je.depth,kt,Gt,je.data)):t.texImage3D(i.TEXTURE_3D,0,vn,je.width,je.height,je.depth,0,kt,Gt,je.data);else if(C.isFramebufferTexture){if(jn)if(Yt)t.texStorage2D(i.TEXTURE_2D,Xe,vn,je.width,je.height);else{let Re=je.width,Ge=je.height;for(let dt=0;dt<Xe;dt++)t.texImage2D(i.TEXTURE_2D,dt,vn,Re,Ge,0,kt,Gt,null),Re>>=1,Ge>>=1}}else if(Vn.length>0){if(Yt&&jn){let Re=bt(Vn[0]);t.texStorage2D(i.TEXTURE_2D,Xe,vn,Re.width,Re.height)}for(let Re=0,Ge=Vn.length;Re<Ge;Re++)St=Vn[Re],Yt?le&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,kt,Gt,St):t.texImage2D(i.TEXTURE_2D,Re,vn,kt,Gt,St);C.generateMipmaps=!1}else if(Yt){if(jn){let Re=bt(je);t.texStorage2D(i.TEXTURE_2D,Xe,vn,Re.width,Re.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Gt,je)}else t.texImage2D(i.TEXTURE_2D,0,vn,kt,Gt,je);E(C)&&y(Ie),$t.__version=ze.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function ct(B,C,fe){if(C.image.length!==6)return;let Ie=Bn(B,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+fe);let ze=n.get(ge);if(ge.version!==ze.__version||Ie===!0){t.activeTexture(i.TEXTURE0+fe);let $t=ri.getPrimaries(ri.workingColorSpace),ft=C.colorSpace===Ga?null:ri.getPrimaries(C.colorSpace),wt=C.colorSpace===Ga||$t===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Xt=C.isCompressedTexture||C.image[0].isCompressedTexture,je=C.image[0]&&C.image[0].isDataTexture,kt=[];for(let Ge=0;Ge<6;Ge++)!Xt&&!je?kt[Ge]=A(C.image[Ge],!0,r.maxCubemapSize):kt[Ge]=je?C.image[Ge].image:C.image[Ge],kt[Ge]=Ht(C,kt[Ge]);let Gt=kt[0],vn=s.convert(C.format,C.colorSpace),St=s.convert(C.type),Vn=F(C.internalFormat,vn,St,C.colorSpace),Yt=C.isVideoTexture!==!0,jn=ze.__version===void 0||Ie===!0,le=ge.dataReady,Xe=te(C,Gt);Vt(i.TEXTURE_CUBE_MAP,C);let Re;if(Xt){Yt&&jn&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Vn,Gt.width,Gt.height);for(let Ge=0;Ge<6;Ge++){Re=kt[Ge].mipmaps;for(let dt=0;dt<Re.length;dt++){let mt=Re[dt];C.format!==ps?vn!==null?Yt?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt,0,0,mt.width,mt.height,vn,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt,Vn,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt,0,0,mt.width,mt.height,vn,St,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt,Vn,mt.width,mt.height,0,vn,St,mt.data)}}}else{if(Re=C.mipmaps,Yt&&jn){Re.length>0&&Xe++;let Ge=bt(kt[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Vn,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(je){Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,kt[Ge].width,kt[Ge].height,vn,St,kt[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Vn,kt[Ge].width,kt[Ge].height,0,vn,St,kt[Ge].data);for(let dt=0;dt<Re.length;dt++){let Ut=Re[dt].image[Ge].image;Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt+1,0,0,Ut.width,Ut.height,vn,St,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt+1,Vn,Ut.width,Ut.height,0,vn,St,Ut.data)}}else{Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,vn,St,kt[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Vn,vn,St,kt[Ge]);for(let dt=0;dt<Re.length;dt++){let mt=Re[dt];Yt?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt+1,0,0,vn,St,mt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,dt+1,Vn,vn,St,mt.image[Ge])}}}E(C)&&y(i.TEXTURE_CUBE_MAP),ze.__version=ge.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Bt(B,C,fe,Ie,ge,ze){let $t=s.convert(fe.format,fe.colorSpace),ft=s.convert(fe.type),wt=F(fe.internalFormat,$t,ft,fe.colorSpace),Xt=n.get(C),je=n.get(fe);if(je.__renderTarget=C,!Xt.__hasExternalTextures){let kt=Math.max(1,C.width>>ze),Gt=Math.max(1,C.height>>ze);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,ze,wt,kt,Gt,C.depth,0,$t,ft,null):t.texImage2D(ge,ze,wt,kt,Gt,0,$t,ft,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,ge,je.__webglTexture,0,at(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ie,ge,je.__webglTexture,ze),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(B,C,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let Ie=C.depthTexture,ge=Ie&&Ie.isDepthTexture?Ie.type:null,ze=P(C.stencilBuffer,ge),$t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=at(C);zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,ze,C.width,C.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ze,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ze,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,B)}else{let Ie=C.textures;for(let ge=0;ge<Ie.length;ge++){let ze=Ie[ge],$t=s.convert(ze.format,ze.colorSpace),ft=s.convert(ze.type),wt=F(ze.internalFormat,$t,ft,ze.colorSpace),Xt=at(C);fe&&zt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,wt,C.width,C.height):zt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,wt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,wt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Ie=n.get(C.depthTexture);Ie.__renderTarget=C,(!Ie.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ke(C.depthTexture,0);let ge=Ie.__webglTexture,ze=at(C);if(C.depthTexture.format===Ko)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ze):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(C.depthTexture.format===Qo)zt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ze):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function bn(B){let C=n.get(B),fe=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let Ie=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ie){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ie.removeEventListener("dispose",ge)};Ie.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=Ie}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(fe)throw new Error("target.depthTexture not supported in Cube render targets");Pt(C.__webglFramebuffer,B)}else if(fe){C.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Ie]),C.__webglDepthbuffer[Ie]===void 0)C.__webglDepthbuffer[Ie]=i.createRenderbuffer(),vt(C.__webglDepthbuffer[Ie],B,!1);else{let ge=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=C.__webglDepthbuffer[Ie];i.bindRenderbuffer(i.RENDERBUFFER,ze),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,ze)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),vt(C.__webglDepthbuffer,B,!1);else{let Ie=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(B,C,fe){let Ie=n.get(B);C!==void 0&&Bt(Ie.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&bn(B)}function Qn(B){let C=B.texture,fe=n.get(B),Ie=n.get(C);B.addEventListener("dispose",Q);let ge=B.textures,ze=B.isWebGLCubeRenderTarget===!0,$t=ge.length>1;if($t||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture()),Ie.__version=C.version,a.memory.textures++),ze){fe.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0){fe.__webglFramebuffer[ft]=[];for(let wt=0;wt<C.mipmaps.length;wt++)fe.__webglFramebuffer[ft][wt]=i.createFramebuffer()}else fe.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){fe.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)fe.__webglFramebuffer[ft]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if($t)for(let ft=0,wt=ge.length;ft<wt;ft++){let Xt=n.get(ge[ft]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&zt(B)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let ft=0;ft<ge.length;ft++){let wt=ge[ft];fe.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[ft]);let Xt=s.convert(wt.format,wt.colorSpace),je=s.convert(wt.type),kt=F(wt.internalFormat,Xt,je,wt.colorSpace,B.isXRRenderTarget===!0),Gt=at(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,kt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(fe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ze){t.bindTexture(i.TEXTURE_CUBE_MAP,Ie.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,C);for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0)for(let wt=0;wt<C.mipmaps.length;wt++)Bt(fe.__webglFramebuffer[ft][wt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,wt);else Bt(fe.__webglFramebuffer[ft],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);E(C)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($t){for(let ft=0,wt=ge.length;ft<wt;ft++){let Xt=ge[ft],je=n.get(Xt);t.bindTexture(i.TEXTURE_2D,je.__webglTexture),Vt(i.TEXTURE_2D,Xt),Bt(fe.__webglFramebuffer,B,Xt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),E(Xt)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ft=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ft,Ie.__webglTexture),Vt(ft,C),C.mipmaps&&C.mipmaps.length>0)for(let wt=0;wt<C.mipmaps.length;wt++)Bt(fe.__webglFramebuffer[wt],B,C,i.COLOR_ATTACHMENT0,ft,wt);else Bt(fe.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,ft,0);E(C)&&y(ft),t.unbindTexture()}B.depthBuffer&&bn(B)}function Oe(B){let C=B.textures;for(let fe=0,Ie=C.length;fe<Ie;fe++){let ge=C[fe];if(E(ge)){let ze=X(B),$t=n.get(ge).__webglTexture;t.bindTexture(ze,$t),y(ze),t.unbindTexture()}}}let me=[],k=[];function qt(B){if(B.samples>0){if(zt(B)===!1){let C=B.textures,fe=B.width,Ie=B.height,ge=i.COLOR_BUFFER_BIT,ze=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(B),ft=C.length>1;if(ft)for(let wt=0;wt<C.length;wt++)t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let wt=0;wt<C.length;wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[wt]);let Xt=n.get(C[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,fe,Ie,0,0,fe,Ie,ge,i.NEAREST),u===!0&&(me.length=0,k.length=0,me.push(i.COLOR_ATTACHMENT0+wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(me.push(ze),k.push(ze),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let wt=0;wt<C.length;wt++){t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[wt]);let Xt=n.get(C[wt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Xt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&u){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function at(B){return Math.min(r.maxSamples,B.samples)}function zt(B){let C=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xt(B){let C=a.render.frame;p.get(B)!==C&&(p.set(B,C),B.update())}function Ht(B,C){let fe=B.colorSpace,Ie=B.format,ge=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||fe!==jo&&fe!==Ga&&(ri.getTransfer(fe)===mi?(Ie!==ps||ge!==ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",fe)),C}function bt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=pe,this.resetTextureUnits=G,this.setTexture2D=ke,this.setTexture2DArray=xe,this.setTexture3D=nt,this.setTextureCube=he,this.rebindTextures=gn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=zt}function kS(i,e){function t(n,r=Ga){let s,a=ri.getTransfer(r);if(n===ma)return i.UNSIGNED_BYTE;if(n===Gf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===L0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===P0)return i.BYTE;if(n===I0)return i.SHORT;if(n===cc)return i.UNSIGNED_SHORT;if(n===Vf)return i.INT;if(n===To)return i.UNSIGNED_INT;if(n===Ns)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===D0)return i.ALPHA;if(n===F0)return i.RGB;if(n===ps)return i.RGBA;if(n===U0)return i.LUMINANCE;if(n===N0)return i.LUMINANCE_ALPHA;if(n===Ko)return i.DEPTH_COMPONENT;if(n===Qo)return i.DEPTH_STENCIL;if(n===B0)return i.RED;if(n===qf)return i.RED_INTEGER;if(n===z0)return i.RG;if(n===Xf)return i.RG_INTEGER;if(n===Zf)return i.RGBA_INTEGER;if(n===Cu||n===Pu||n===Iu||n===Lu)if(a===mi)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Cu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Cu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yf||n===Kf||n===$f||n===Jf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$f)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qf||n===jf||n===ed)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qf||n===jf)return a===mi?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ed)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===td||n===nd||n===id||n===rd||n===sd||n===ad||n===od||n===ld||n===cd||n===ud||n===hd||n===fd||n===dd||n===pd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===td)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===id)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ad)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===od)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ld)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ud)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pd)return a===mi?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Du||n===md||n===gd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Du)return a===mi?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===md)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===k0||n===vd||n===xd||n===_d)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Du)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_d)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var OS={type:"move"},Uu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let A of e.hand.values()){let E=t.getJointPose(A,n),y=this._getHandJoint(l,A);E!==null&&(y.matrix.fromArray(E.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=E.radius),y.visible=E!==null}let p=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,v=.005;l.inputState.pinching&&_>x+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&_<=x-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(OS)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},HS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VS=`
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

}`,om=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new hr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:HS,fragmentShader:VS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lm=class extends Oa{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",u=1,l=null,p=null,g=null,_=null,x=null,v=null,A=new om,E=t.getContextAttributes(),y=null,X=null,F=[],P=[],te=new lt,W=null,Q=new Pr;Q.viewport=new ti;let q=new Pr;q.viewport=new ti;let N=[Q,q],D=new Sf,j=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(be){let ct=F[be];return ct===void 0&&(ct=new Uu,F[be]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(be){let ct=F[be];return ct===void 0&&(ct=new Uu,F[be]=ct),ct.getGripSpace()},this.getHand=function(be){let ct=F[be];return ct===void 0&&(ct=new Uu,F[be]=ct),ct.getHandSpace()};function pe(be){let ct=P.indexOf(be.inputSource);if(ct===-1)return;let Bt=F[ct];Bt!==void 0&&(Bt.update(be.inputSource,be.frame,l||a),Bt.dispatchEvent({type:be.type,data:be.inputSource}))}function _e(){r.removeEventListener("select",pe),r.removeEventListener("selectstart",pe),r.removeEventListener("selectend",pe),r.removeEventListener("squeeze",pe),r.removeEventListener("squeezestart",pe),r.removeEventListener("squeezeend",pe),r.removeEventListener("end",_e),r.removeEventListener("inputsourceschange",ke);for(let be=0;be<F.length;be++){let ct=P[be];ct!==null&&(P[be]=null,F[be].disconnect(ct))}j=null,G=null,A.reset(),e.setRenderTarget(y),x=null,_=null,g=null,r=null,X=null,Bn.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(te.width,te.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(be){s=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(be){o=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(be){l=be},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(be){if(r=be,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",pe),r.addEventListener("selectstart",pe),r.addEventListener("selectend",pe),r.addEventListener("squeeze",pe),r.addEventListener("squeezestart",pe),r.addEventListener("squeezeend",pe),r.addEventListener("end",_e),r.addEventListener("inputsourceschange",ke),E.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(te),r.renderState.layers===void 0){let ct={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,ct),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),X=new nr(x.framebufferWidth,x.framebufferHeight,{format:ps,type:ma,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let ct=null,Bt=null,vt=null;E.depth&&(vt=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ct=E.stencil?Qo:Ko,Bt=E.stencil?hl:To);let Pt={colorFormat:t.RGBA8,depthFormat:vt,scaleFactor:s};g=new XRWebGLBinding(r,t),_=g.createProjectionLayer(Pt),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),X=new nr(_.textureWidth,_.textureHeight,{format:ps,type:ma,depthTexture:new uu(_.textureWidth,_.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}X.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await r.requestReferenceSpace(o),Bn.setContext(r),Bn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ke(be){for(let ct=0;ct<be.removed.length;ct++){let Bt=be.removed[ct],vt=P.indexOf(Bt);vt>=0&&(P[vt]=null,F[vt].disconnect(Bt))}for(let ct=0;ct<be.added.length;ct++){let Bt=be.added[ct],vt=P.indexOf(Bt);if(vt===-1){for(let bn=0;bn<F.length;bn++)if(bn>=P.length){P.push(Bt),vt=bn;break}else if(P[bn]===null){P[bn]=Bt,vt=bn;break}if(vt===-1)break}let Pt=F[vt];Pt&&Pt.connect(Bt)}}let xe=new Z,nt=new Z;function he(be,ct,Bt){xe.setFromMatrixPosition(ct.matrixWorld),nt.setFromMatrixPosition(Bt.matrixWorld);let vt=xe.distanceTo(nt),Pt=ct.projectionMatrix.elements,bn=Bt.projectionMatrix.elements,gn=Pt[14]/(Pt[10]-1),Qn=Pt[14]/(Pt[10]+1),Oe=(Pt[9]+1)/Pt[5],me=(Pt[9]-1)/Pt[5],k=(Pt[8]-1)/Pt[0],qt=(bn[8]+1)/bn[0],at=gn*k,zt=gn*qt,xt=vt/(-k+qt),Ht=xt*-k;if(ct.matrixWorld.decompose(be.position,be.quaternion,be.scale),be.translateX(Ht),be.translateZ(xt),be.matrixWorld.compose(be.position,be.quaternion,be.scale),be.matrixWorldInverse.copy(be.matrixWorld).invert(),Pt[10]===-1)be.projectionMatrix.copy(ct.projectionMatrix),be.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let bt=gn+xt,B=Qn+xt,C=at-Ht,fe=zt+(vt-Ht),Ie=Oe*Qn/B*bt,ge=me*Qn/B*bt;be.projectionMatrix.makePerspective(C,fe,Ie,ge,bt,B),be.projectionMatrixInverse.copy(be.projectionMatrix).invert()}}function yt(be,ct){ct===null?be.matrixWorld.copy(be.matrix):be.matrixWorld.multiplyMatrices(ct.matrixWorld,be.matrix),be.matrixWorldInverse.copy(be.matrixWorld).invert()}this.updateCamera=function(be){if(r===null)return;let ct=be.near,Bt=be.far;A.texture!==null&&(A.depthNear>0&&(ct=A.depthNear),A.depthFar>0&&(Bt=A.depthFar)),D.near=q.near=Q.near=ct,D.far=q.far=Q.far=Bt,(j!==D.near||G!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),j=D.near,G=D.far),Q.layers.mask=be.layers.mask|2,q.layers.mask=be.layers.mask|4,D.layers.mask=Q.layers.mask|q.layers.mask;let vt=be.parent,Pt=D.cameras;yt(D,vt);for(let bn=0;bn<Pt.length;bn++)yt(Pt[bn],vt);Pt.length===2?he(D,Q,q):D.projectionMatrix.copy(Q.projectionMatrix),ht(be,D,vt)};function ht(be,ct,Bt){Bt===null?be.matrix.copy(ct.matrixWorld):(be.matrix.copy(Bt.matrixWorld),be.matrix.invert(),be.matrix.multiply(ct.matrixWorld)),be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(ct.projectionMatrix),be.projectionMatrixInverse.copy(ct.projectionMatrixInverse),be.isPerspectiveCamera&&(be.fov=Kh*2*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(_===null&&x===null))return u},this.setFoveation=function(be){u=be,_!==null&&(_.fixedFoveation=be),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=be)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(D)};let At=null;function Vt(be,ct){if(p=ct.getViewerPose(l||a),v=ct,p!==null){let Bt=p.views;x!==null&&(e.setRenderTargetFramebuffer(X,x.framebuffer),e.setRenderTarget(X));let vt=!1;Bt.length!==D.cameras.length&&(D.cameras.length=0,vt=!0);for(let bn=0;bn<Bt.length;bn++){let gn=Bt[bn],Qn=null;if(x!==null)Qn=x.getViewport(gn);else{let me=g.getViewSubImage(_,gn);Qn=me.viewport,bn===0&&(e.setRenderTargetTextures(X,me.colorTexture,_.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(X))}let Oe=N[bn];Oe===void 0&&(Oe=new Pr,Oe.layers.enable(bn),Oe.viewport=new ti,N[bn]=Oe),Oe.matrix.fromArray(gn.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(gn.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Qn.x,Qn.y,Qn.width,Qn.height),bn===0&&(D.matrix.copy(Oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),vt===!0&&D.cameras.push(Oe)}let Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let bn=g.getDepthInformation(Bt[0]);bn&&bn.isValid&&bn.texture&&A.init(e,bn,r.renderState)}}for(let Bt=0;Bt<F.length;Bt++){let vt=P[Bt],Pt=F[Bt];vt!==null&&Pt!==void 0&&Pt.update(vt,ct,l||a)}At&&At(be,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),v=null}let Bn=new Mv;Bn.setAnimationLoop(Vt),this.setAnimationLoop=function(be){At=be},this.dispose=function(){}}},ml=new jr,GS=new yi;function WS(i,e){function t(E,y){E.matrixAutoUpdate===!0&&E.updateMatrix(),y.value.copy(E.matrix)}function n(E,y){y.color.getRGB(E.fogColor.value,W0(i)),y.isFog?(E.fogNear.value=y.near,E.fogFar.value=y.far):y.isFogExp2&&(E.fogDensity.value=y.density)}function r(E,y,X,F,P){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(E,y):y.isMeshToonMaterial?(s(E,y),g(E,y)):y.isMeshPhongMaterial?(s(E,y),p(E,y)):y.isMeshStandardMaterial?(s(E,y),_(E,y),y.isMeshPhysicalMaterial&&x(E,y,P)):y.isMeshMatcapMaterial?(s(E,y),v(E,y)):y.isMeshDepthMaterial?s(E,y):y.isMeshDistanceMaterial?(s(E,y),A(E,y)):y.isMeshNormalMaterial?s(E,y):y.isLineBasicMaterial?(a(E,y),y.isLineDashedMaterial&&o(E,y)):y.isPointsMaterial?u(E,y,X,F):y.isSpriteMaterial?l(E,y):y.isShadowMaterial?(E.color.value.copy(y.color),E.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(E,y){E.opacity.value=y.opacity,y.color&&E.diffuse.value.copy(y.color),y.emissive&&E.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.bumpMap&&(E.bumpMap.value=y.bumpMap,t(y.bumpMap,E.bumpMapTransform),E.bumpScale.value=y.bumpScale,y.side===ir&&(E.bumpScale.value*=-1)),y.normalMap&&(E.normalMap.value=y.normalMap,t(y.normalMap,E.normalMapTransform),E.normalScale.value.copy(y.normalScale),y.side===ir&&E.normalScale.value.negate()),y.displacementMap&&(E.displacementMap.value=y.displacementMap,t(y.displacementMap,E.displacementMapTransform),E.displacementScale.value=y.displacementScale,E.displacementBias.value=y.displacementBias),y.emissiveMap&&(E.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,E.emissiveMapTransform)),y.specularMap&&(E.specularMap.value=y.specularMap,t(y.specularMap,E.specularMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest);let X=e.get(y),F=X.envMap,P=X.envMapRotation;F&&(E.envMap.value=F,ml.copy(P),ml.x*=-1,ml.y*=-1,ml.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(ml.y*=-1,ml.z*=-1),E.envMapRotation.value.setFromMatrix4(GS.makeRotationFromEuler(ml)),E.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=y.reflectivity,E.ior.value=y.ior,E.refractionRatio.value=y.refractionRatio),y.lightMap&&(E.lightMap.value=y.lightMap,E.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,E.lightMapTransform)),y.aoMap&&(E.aoMap.value=y.aoMap,E.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,E.aoMapTransform))}function a(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform))}function o(E,y){E.dashSize.value=y.dashSize,E.totalSize.value=y.dashSize+y.gapSize,E.scale.value=y.scale}function u(E,y,X,F){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.size.value=y.size*X,E.scale.value=F*.5,y.map&&(E.map.value=y.map,t(y.map,E.uvTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function l(E,y){E.diffuse.value.copy(y.color),E.opacity.value=y.opacity,E.rotation.value=y.rotation,y.map&&(E.map.value=y.map,t(y.map,E.mapTransform)),y.alphaMap&&(E.alphaMap.value=y.alphaMap,t(y.alphaMap,E.alphaMapTransform)),y.alphaTest>0&&(E.alphaTest.value=y.alphaTest)}function p(E,y){E.specular.value.copy(y.specular),E.shininess.value=Math.max(y.shininess,1e-4)}function g(E,y){y.gradientMap&&(E.gradientMap.value=y.gradientMap)}function _(E,y){E.metalness.value=y.metalness,y.metalnessMap&&(E.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,E.metalnessMapTransform)),E.roughness.value=y.roughness,y.roughnessMap&&(E.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,E.roughnessMapTransform)),y.envMap&&(E.envMapIntensity.value=y.envMapIntensity)}function x(E,y,X){E.ior.value=y.ior,y.sheen>0&&(E.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),E.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(E.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,E.sheenColorMapTransform)),y.sheenRoughnessMap&&(E.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,E.sheenRoughnessMapTransform))),y.clearcoat>0&&(E.clearcoat.value=y.clearcoat,E.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(E.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,E.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(E.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ir&&E.clearcoatNormalScale.value.negate())),y.dispersion>0&&(E.dispersion.value=y.dispersion),y.iridescence>0&&(E.iridescence.value=y.iridescence,E.iridescenceIOR.value=y.iridescenceIOR,E.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(E.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,E.iridescenceMapTransform)),y.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),y.transmission>0&&(E.transmission.value=y.transmission,E.transmissionSamplerMap.value=X.texture,E.transmissionSamplerSize.value.set(X.width,X.height),y.transmissionMap&&(E.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,E.transmissionMapTransform)),E.thickness.value=y.thickness,y.thicknessMap&&(E.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=y.attenuationDistance,E.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(E.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(E.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=y.specularIntensity,E.specularColor.value.copy(y.specularColor),y.specularColorMap&&(E.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,E.specularColorMapTransform)),y.specularIntensityMap&&(E.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,E.specularIntensityMapTransform))}function v(E,y){y.matcap&&(E.matcap.value=y.matcap)}function A(E,y){let X=e.get(y).light;E.referencePosition.value.setFromMatrixPosition(X.matrixWorld),E.nearDistance.value=X.shadow.camera.near,E.farDistance.value=X.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function qS(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(X,F){let P=F.program;n.uniformBlockBinding(X,P)}function l(X,F){let P=r[X.id];P===void 0&&(v(X),P=p(X),r[X.id]=P,X.addEventListener("dispose",E));let te=F.program;n.updateUBOMapping(X,te);let W=e.render.frame;s[X.id]!==W&&(_(X),s[X.id]=W)}function p(X){let F=g();X.__bindingPointIndex=F;let P=i.createBuffer(),te=X.__size,W=X.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,te,W),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,F,P),P}function g(){for(let X=0;X<o;X++)if(a.indexOf(X)===-1)return a.push(X),X;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(X){let F=r[X.id],P=X.uniforms,te=X.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let W=0,Q=P.length;W<Q;W++){let q=Array.isArray(P[W])?P[W]:[P[W]];for(let N=0,D=q.length;N<D;N++){let j=q[N];if(x(j,W,N,te)===!0){let G=j.__offset,pe=Array.isArray(j.value)?j.value:[j.value],_e=0;for(let ke=0;ke<pe.length;ke++){let xe=pe[ke],nt=A(xe);typeof xe=="number"||typeof xe=="boolean"?(j.__data[0]=xe,i.bufferSubData(i.UNIFORM_BUFFER,G+_e,j.__data)):xe.isMatrix3?(j.__data[0]=xe.elements[0],j.__data[1]=xe.elements[1],j.__data[2]=xe.elements[2],j.__data[3]=0,j.__data[4]=xe.elements[3],j.__data[5]=xe.elements[4],j.__data[6]=xe.elements[5],j.__data[7]=0,j.__data[8]=xe.elements[6],j.__data[9]=xe.elements[7],j.__data[10]=xe.elements[8],j.__data[11]=0):(xe.toArray(j.__data,_e),_e+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(X,F,P,te){let W=X.value,Q=F+"_"+P;if(te[Q]===void 0)return typeof W=="number"||typeof W=="boolean"?te[Q]=W:te[Q]=W.clone(),!0;{let q=te[Q];if(typeof W=="number"||typeof W=="boolean"){if(q!==W)return te[Q]=W,!0}else if(q.equals(W)===!1)return q.copy(W),!0}return!1}function v(X){let F=X.uniforms,P=0,te=16;for(let Q=0,q=F.length;Q<q;Q++){let N=Array.isArray(F[Q])?F[Q]:[F[Q]];for(let D=0,j=N.length;D<j;D++){let G=N[D],pe=Array.isArray(G.value)?G.value:[G.value];for(let _e=0,ke=pe.length;_e<ke;_e++){let xe=pe[_e],nt=A(xe),he=P%te,yt=he%nt.boundary,ht=he+yt;P+=yt,ht!==0&&te-ht<nt.storage&&(P+=te-ht),G.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=P,P+=nt.storage}}}let W=P%te;return W>0&&(P+=te-W),X.__size=P,X.__cache={},this}function A(X){let F={boundary:0,storage:0};return typeof X=="number"||typeof X=="boolean"?(F.boundary=4,F.storage=4):X.isVector2?(F.boundary=8,F.storage=8):X.isVector3||X.isColor?(F.boundary=16,F.storage=12):X.isVector4?(F.boundary=16,F.storage=16):X.isMatrix3?(F.boundary=48,F.storage=48):X.isMatrix4?(F.boundary=64,F.storage=64):X.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",X),F}function E(X){let F=X.target;F.removeEventListener("dispose",E);let P=a.indexOf(F.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(r[F.id]),delete r[F.id],delete s[F.id]}function y(){for(let X in r)i.deleteBuffer(r[X]);a=[],r={},s={}}return{bind:u,update:l,dispose:y}}var Ed=class{constructor(e={}){let{canvas:t=G1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=new Uint32Array(4),A=new Int32Array(4),E=null,y=null,X=[],F=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hi,this.toneMapping=Va,this.toneMappingExposure=1;let P=this,te=!1,W=0,Q=0,q=null,N=-1,D=null,j=new ti,G=new ti,pe=null,_e=new dn(0),ke=0,xe=t.width,nt=t.height,he=1,yt=null,ht=null,At=new ti(0,0,xe,nt),Vt=new ti(0,0,xe,nt),Bn=!1,be=new tc,ct=!1,Bt=!1,vt=new yi,Pt=new yi,bn=new Z,gn=new ti,Qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function me(){return q===null?he:1}let k=n;function qt(I,ee){return t.getContext(I,ee)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",mt,!1),k===null){let ee="webgl2";if(k=qt(ee,I),k===null)throw qt(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let at,zt,xt,Ht,bt,B,C,fe,Ie,ge,ze,$t,ft,wt,Xt,je,kt,Gt,vn,St,Vn,Yt,jn,le;function Xe(){at=new lb(k),at.init(),Yt=new kS(k,at),zt=new nb(k,at,e,Yt),xt=new BS(k,at),zt.reverseDepthBuffer&&_&&xt.buffers.depth.setReversed(!0),Ht=new hb(k),bt=new ES,B=new zS(k,at,xt,bt,zt,Yt,Ht),C=new rb(P),fe=new ob(P),Ie=new xy(k),jn=new eb(k,Ie),ge=new cb(k,Ie,Ht,jn),ze=new db(k,ge,Ie,Ht),vn=new fb(k,zt,B),je=new ib(bt),$t=new SS(P,C,fe,at,zt,jn,je),ft=new WS(P,bt),wt=new TS,Xt=new LS(at),Gt=new jM(P,C,fe,xt,ze,x,u),kt=new US(P,ze,zt),le=new qS(k,Ht,zt,xt),St=new tb(k,at,Ht),Vn=new ub(k,at,Ht),Ht.programs=$t.programs,P.capabilities=zt,P.extensions=at,P.properties=bt,P.renderLists=wt,P.shadowMap=kt,P.state=xt,P.info=Ht}Xe();let Re=new lm(P,k);this.xr=Re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(I){I!==void 0&&(he=I,this.setSize(xe,nt,!1))},this.getSize=function(I){return I.set(xe,nt)},this.setSize=function(I,ee,ye=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xe=I,nt=ee,t.width=Math.floor(I*he),t.height=Math.floor(ee*he),ye===!0&&(t.style.width=I+"px",t.style.height=ee+"px"),this.setViewport(0,0,I,ee)},this.getDrawingBufferSize=function(I){return I.set(xe*he,nt*he).floor()},this.setDrawingBufferSize=function(I,ee,ye){xe=I,nt=ee,he=ye,t.width=Math.floor(I*ye),t.height=Math.floor(ee*ye),this.setViewport(0,0,I,ee)},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(At)},this.setViewport=function(I,ee,ye,Ee){I.isVector4?At.set(I.x,I.y,I.z,I.w):At.set(I,ee,ye,Ee),xt.viewport(j.copy(At).multiplyScalar(he).round())},this.getScissor=function(I){return I.copy(Vt)},this.setScissor=function(I,ee,ye,Ee){I.isVector4?Vt.set(I.x,I.y,I.z,I.w):Vt.set(I,ee,ye,Ee),xt.scissor(G.copy(Vt).multiplyScalar(he).round())},this.getScissorTest=function(){return Bn},this.setScissorTest=function(I){xt.setScissorTest(Bn=I)},this.setOpaqueSort=function(I){yt=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(I=!0,ee=!0,ye=!0){let Ee=0;if(I){let ue=!1;if(q!==null){let tt=q.texture.format;ue=tt===Zf||tt===Xf||tt===qf}if(ue){let tt=q.texture.type,Mt=tt===ma||tt===To||tt===cc||tt===hl||tt===Gf||tt===Wf,ot=Gt.getClearColor(),Ze=Gt.getClearAlpha(),He=ot.r,ln=ot.g,It=ot.b;Mt?(v[0]=He,v[1]=ln,v[2]=It,v[3]=Ze,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=He,A[1]=ln,A[2]=It,A[3]=Ze,k.clearBufferiv(k.COLOR,0,A))}else Ee|=k.COLOR_BUFFER_BIT}ee&&(Ee|=k.DEPTH_BUFFER_BIT),ye&&(Ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",mt,!1),Gt.dispose(),wt.dispose(),Xt.dispose(),bt.dispose(),C.dispose(),fe.dispose(),ze.dispose(),jn.dispose(),le.dispose(),$t.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Co),Re.removeEventListener("sessionend",va),es.stop()};function Ge(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),te=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),te=!1;let I=Ht.autoReset,ee=kt.enabled,ye=kt.autoUpdate,Ee=kt.needsUpdate,ue=kt.type;Xe(),Ht.autoReset=I,kt.enabled=ee,kt.autoUpdate=ye,kt.needsUpdate=Ee,kt.type=ue}function mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ut(I){let ee=I.target;ee.removeEventListener("dispose",Ut),ni(ee)}function ni(I){fi(I),bt.remove(I)}function fi(I){let ee=bt.get(I).programs;ee!==void 0&&(ee.forEach(function(ye){$t.releaseProgram(ye)}),I.isShaderMaterial&&$t.releaseShaderCache(I))}this.renderBufferDirect=function(I,ee,ye,Ee,ue,tt){ee===null&&(ee=Qn);let Mt=ue.isMesh&&ue.matrixWorld.determinant()<0,ot=zi(I,ee,ye,Ee,ue);xt.setMaterial(Ee,Mt);let Ze=ye.index,He=1;if(Ee.wireframe===!0){if(Ze=ge.getWireframeAttribute(ye),Ze===void 0)return;He=2}let ln=ye.drawRange,It=ye.attributes.position,yn=ln.start*He,Zn=(ln.start+ln.count)*He;tt!==null&&(yn=Math.max(yn,tt.start*He),Zn=Math.min(Zn,(tt.start+tt.count)*He)),Ze!==null?(yn=Math.max(yn,0),Zn=Math.min(Zn,Ze.count)):It!=null&&(yn=Math.max(yn,0),Zn=Math.min(Zn,It.count));let di=Zn-yn;if(di<0||di===1/0)return;jn.setup(ue,Ee,ot,ye,Ze);let ci,Gn=St;if(Ze!==null&&(ci=Ie.get(Ze),Gn=Vn,Gn.setIndex(ci)),ue.isMesh)Ee.wireframe===!0?(xt.setLineWidth(Ee.wireframeLinewidth*me()),Gn.setMode(k.LINES)):Gn.setMode(k.TRIANGLES);else if(ue.isLine){let en=Ee.linewidth;en===void 0&&(en=1),xt.setLineWidth(en*me()),ue.isLineSegments?Gn.setMode(k.LINES):ue.isLineLoop?Gn.setMode(k.LINE_LOOP):Gn.setMode(k.LINE_STRIP)}else ue.isPoints?Gn.setMode(k.POINTS):ue.isSprite&&Gn.setMode(k.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)Gn.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Gn.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let en=ue._multiDrawStarts,gi=ue._multiDrawCounts,oi=ue._multiDrawCount,Wr=Ze?Ie.get(Ze).bytesPerElement:1,Hs=bt.get(Ee).currentProgram.getUniforms();for(let Gi=0;Gi<oi;Gi++)Hs.setValue(k,"_gl_DrawID",Gi),Gn.render(en[Gi]/Wr,gi[Gi])}else if(ue.isInstancedMesh)Gn.renderInstances(yn,di,ue.count);else if(ye.isInstancedBufferGeometry){let en=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,gi=Math.min(ye.instanceCount,en);Gn.renderInstances(yn,di,gi)}else Gn.render(yn,di)};function cn(I,ee,ye){I.transparent===!0&&I.side===Bi&&I.forceSinglePass===!1?(I.side=ir,I.needsUpdate=!0,Ti(I,ee,ye),I.side=js,I.needsUpdate=!0,Ti(I,ee,ye),I.side=Bi):Ti(I,ee,ye)}this.compile=function(I,ee,ye=null){ye===null&&(ye=I),y=Xt.get(ye),y.init(ee),F.push(y),ye.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),I!==ye&&I.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(y.pushLight(ue),ue.castShadow&&y.pushShadow(ue))}),y.setupLights();let Ee=new Set;return I.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let tt=ue.material;if(tt)if(Array.isArray(tt))for(let Mt=0;Mt<tt.length;Mt++){let ot=tt[Mt];cn(ot,ye,ue),Ee.add(ot)}else cn(tt,ye,ue),Ee.add(tt)}),F.pop(),y=null,Ee},this.compileAsync=function(I,ee,ye=null){let Ee=this.compile(I,ee,ye);return new Promise(ue=>{function tt(){if(Ee.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&Ee.delete(Mt)}),Ee.size===0){ue(I);return}setTimeout(tt,10)}at.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let wi=null;function pr(I){wi&&wi(I)}function Co(){es.stop()}function va(){es.start()}let es=new Mv;es.setAnimationLoop(pr),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(I){wi=I,Re.setAnimationLoop(I),I===null?es.stop():es.start()},Re.addEventListener("sessionstart",Co),Re.addEventListener("sessionend",va),this.render=function(I,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(te===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(ee),ee=Re.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,ee,q),y=Xt.get(I,F.length),y.init(ee),F.push(y),Pt.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),be.setFromProjectionMatrix(Pt),Bt=this.localClippingEnabled,ct=je.init(this.clippingPlanes,Bt),E=wt.get(I,X.length),E.init(),X.push(E),Re.enabled===!0&&Re.isPresenting===!0){let tt=P.xr.getDepthSensingMesh();tt!==null&&Zi(tt,ee,-1/0,P.sortObjects)}Zi(I,ee,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(yt,ht),Oe=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Oe&&Gt.addToRenderList(E,I),this.info.render.frame++,ct===!0&&je.beginShadows();let ye=y.state.shadowsArray;kt.render(ye,I,ee),ct===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ee=E.opaque,ue=E.transmissive;if(y.setupLights(),ee.isArrayCamera){let tt=ee.cameras;if(ue.length>0)for(let Mt=0,ot=tt.length;Mt<ot;Mt++){let Ze=tt[Mt];Os(Ee,ue,I,Ze)}Oe&&Gt.render(I);for(let Mt=0,ot=tt.length;Mt<ot;Mt++){let Ze=tt[Mt];Qi(E,I,Ze,Ze.viewport)}}else ue.length>0&&Os(Ee,ue,I,ee),Oe&&Gt.render(I),Qi(E,I,ee);q!==null&&(B.updateMultisampleRenderTarget(q),B.updateRenderTargetMipmap(q)),I.isScene===!0&&I.onAfterRender(P,I,ee),jn.resetDefaultState(),N=-1,D=null,F.pop(),F.length>0?(y=F[F.length-1],ct===!0&&je.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,X.pop(),X.length>0?E=X[X.length-1]:E=null};function Zi(I,ee,ye,Ee){if(I.visible===!1)return;if(I.layers.test(ee.layers)){if(I.isGroup)ye=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ee);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||be.intersectsSprite(I)){Ee&&gn.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Pt);let Mt=ze.update(I),ot=I.material;ot.visible&&E.push(I,Mt,ot,ye,gn.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||be.intersectsObject(I))){let Mt=ze.update(I),ot=I.material;if(Ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),gn.copy(I.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),gn.copy(Mt.boundingSphere.center)),gn.applyMatrix4(I.matrixWorld).applyMatrix4(Pt)),Array.isArray(ot)){let Ze=Mt.groups;for(let He=0,ln=Ze.length;He<ln;He++){let It=Ze[He],yn=ot[It.materialIndex];yn&&yn.visible&&E.push(I,Mt,yn,ye,gn.z,It)}}else ot.visible&&E.push(I,Mt,ot,ye,gn.z,null)}}let tt=I.children;for(let Mt=0,ot=tt.length;Mt<ot;Mt++)Zi(tt[Mt],ee,ye,Ee)}function Qi(I,ee,ye,Ee){let ue=I.opaque,tt=I.transmissive,Mt=I.transparent;y.setupLightsView(ye),ct===!0&&je.setGlobalState(P.clippingPlanes,ye),Ee&&xt.viewport(j.copy(Ee)),ue.length>0&&Fn(ue,ee,ye),tt.length>0&&Fn(tt,ee,ye),Mt.length>0&&Fn(Mt,ee,ye),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Os(I,ee,ye,Ee){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Ee.id]===void 0&&(y.state.transmissionRenderTarget[Ee.id]=new nr(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Hr:ma,minFilter:wo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ri.workingColorSpace}));let tt=y.state.transmissionRenderTarget[Ee.id],Mt=Ee.viewport||j;tt.setSize(Mt.z,Mt.w);let ot=P.getRenderTarget();P.setRenderTarget(tt),P.getClearColor(_e),ke=P.getClearAlpha(),ke<1&&P.setClearColor(16777215,.5),P.clear(),Oe&&Gt.render(ye);let Ze=P.toneMapping;P.toneMapping=Va;let He=Ee.viewport;if(Ee.viewport!==void 0&&(Ee.viewport=void 0),y.setupLightsView(Ee),ct===!0&&je.setGlobalState(P.clippingPlanes,Ee),Fn(I,ye,Ee),B.updateMultisampleRenderTarget(tt),B.updateRenderTargetMipmap(tt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ln=!1;for(let It=0,yn=ee.length;It<yn;It++){let Zn=ee[It],di=Zn.object,ci=Zn.geometry,Gn=Zn.material,en=Zn.group;if(Gn.side===Bi&&di.layers.test(Ee.layers)){let gi=Gn.side;Gn.side=ir,Gn.needsUpdate=!0,ts(di,ye,Ee,ci,Gn,en),Gn.side=gi,Gn.needsUpdate=!0,ln=!0}}ln===!0&&(B.updateMultisampleRenderTarget(tt),B.updateRenderTargetMipmap(tt))}P.setRenderTarget(ot),P.setClearColor(_e,ke),He!==void 0&&(Ee.viewport=He),P.toneMapping=Ze}function Fn(I,ee,ye){let Ee=ee.isScene===!0?ee.overrideMaterial:null;for(let ue=0,tt=I.length;ue<tt;ue++){let Mt=I[ue],ot=Mt.object,Ze=Mt.geometry,He=Ee===null?Mt.material:Ee,ln=Mt.group;ot.layers.test(ye.layers)&&ts(ot,ee,ye,Ze,He,ln)}}function ts(I,ee,ye,Ee,ue,tt){I.onBeforeRender(P,ee,ye,Ee,ue,tt),I.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ue.onBeforeRender(P,ee,ye,Ee,I,tt),ue.transparent===!0&&ue.side===Bi&&ue.forceSinglePass===!1?(ue.side=ir,ue.needsUpdate=!0,P.renderBufferDirect(ye,ee,Ee,ue,I,tt),ue.side=js,ue.needsUpdate=!0,P.renderBufferDirect(ye,ee,Ee,ue,I,tt),ue.side=Bi):P.renderBufferDirect(ye,ee,Ee,ue,I,tt),I.onAfterRender(P,ee,ye,Ee,ue,tt)}function Ti(I,ee,ye){ee.isScene!==!0&&(ee=Qn);let Ee=bt.get(I),ue=y.state.lights,tt=y.state.shadowsArray,Mt=ue.state.version,ot=$t.getParameters(I,ue.state,tt,ee,ye),Ze=$t.getProgramCacheKey(ot),He=Ee.programs;Ee.environment=I.isMeshStandardMaterial?ee.environment:null,Ee.fog=ee.fog,Ee.envMap=(I.isMeshStandardMaterial?fe:C).get(I.envMap||Ee.environment),Ee.envMapRotation=Ee.environment!==null&&I.envMap===null?ee.environmentRotation:I.envMapRotation,He===void 0&&(I.addEventListener("dispose",Ut),He=new Map,Ee.programs=He);let ln=He.get(Ze);if(ln!==void 0){if(Ee.currentProgram===ln&&Ee.lightsStateVersion===Mt)return Un(I,ot),ln}else ot.uniforms=$t.getUniforms(I),I.onBeforeCompile(ot,P),ln=$t.acquireProgram(ot,Ze),He.set(Ze,ln),Ee.uniforms=ot.uniforms;let It=Ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(It.clippingPlanes=je.uniform),Un(I,ot),Ee.needsLights=xl(I),Ee.lightsStateVersion=Mt,Ee.needsLights&&(It.ambientLightColor.value=ue.state.ambient,It.lightProbe.value=ue.state.probe,It.directionalLights.value=ue.state.directional,It.directionalLightShadows.value=ue.state.directionalShadow,It.spotLights.value=ue.state.spot,It.spotLightShadows.value=ue.state.spotShadow,It.rectAreaLights.value=ue.state.rectArea,It.ltc_1.value=ue.state.rectAreaLTC1,It.ltc_2.value=ue.state.rectAreaLTC2,It.pointLights.value=ue.state.point,It.pointLightShadows.value=ue.state.pointShadow,It.hemisphereLights.value=ue.state.hemi,It.directionalShadowMap.value=ue.state.directionalShadowMap,It.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,It.spotShadowMap.value=ue.state.spotShadowMap,It.spotLightMatrix.value=ue.state.spotLightMatrix,It.spotLightMap.value=ue.state.spotLightMap,It.pointShadowMap.value=ue.state.pointShadowMap,It.pointShadowMatrix.value=ue.state.pointShadowMatrix),Ee.currentProgram=ln,Ee.uniformsList=null,ln}function Gr(I){if(I.uniformsList===null){let ee=I.currentProgram.getUniforms();I.uniformsList=dc.seqWithValue(ee.seq,I.uniforms)}return I.uniformsList}function Un(I,ee){let ye=bt.get(I);ye.outputColorSpace=ee.outputColorSpace,ye.batching=ee.batching,ye.batchingColor=ee.batchingColor,ye.instancing=ee.instancing,ye.instancingColor=ee.instancingColor,ye.instancingMorph=ee.instancingMorph,ye.skinning=ee.skinning,ye.morphTargets=ee.morphTargets,ye.morphNormals=ee.morphNormals,ye.morphColors=ee.morphColors,ye.morphTargetsCount=ee.morphTargetsCount,ye.numClippingPlanes=ee.numClippingPlanes,ye.numIntersection=ee.numClipIntersection,ye.vertexAlphas=ee.vertexAlphas,ye.vertexTangents=ee.vertexTangents,ye.toneMapping=ee.toneMapping}function zi(I,ee,ye,Ee,ue){ee.isScene!==!0&&(ee=Qn),B.resetTextureUnits();let tt=ee.fog,Mt=Ee.isMeshStandardMaterial?ee.environment:null,ot=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:jo,Ze=(Ee.isMeshStandardMaterial?fe:C).get(Ee.envMap||Mt),He=Ee.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,ln=!!ye.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),It=!!ye.morphAttributes.position,yn=!!ye.morphAttributes.normal,Zn=!!ye.morphAttributes.color,di=Va;Ee.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(di=P.toneMapping);let ci=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Gn=ci!==void 0?ci.length:0,en=bt.get(Ee),gi=y.state.lights;if(ct===!0&&(Bt===!0||I!==D)){let Pi=I===D&&Ee.id===N;je.setState(Ee,I,Pi)}let oi=!1;Ee.version===en.__version?(en.needsLights&&en.lightsStateVersion!==gi.state.version||en.outputColorSpace!==ot||ue.isBatchedMesh&&en.batching===!1||!ue.isBatchedMesh&&en.batching===!0||ue.isBatchedMesh&&en.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&en.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&en.instancing===!1||!ue.isInstancedMesh&&en.instancing===!0||ue.isSkinnedMesh&&en.skinning===!1||!ue.isSkinnedMesh&&en.skinning===!0||ue.isInstancedMesh&&en.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&en.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&en.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&en.instancingMorph===!1&&ue.morphTexture!==null||en.envMap!==Ze||Ee.fog===!0&&en.fog!==tt||en.numClippingPlanes!==void 0&&(en.numClippingPlanes!==je.numPlanes||en.numIntersection!==je.numIntersection)||en.vertexAlphas!==He||en.vertexTangents!==ln||en.morphTargets!==It||en.morphNormals!==yn||en.morphColors!==Zn||en.toneMapping!==di||en.morphTargetsCount!==Gn)&&(oi=!0):(oi=!0,en.__version=Ee.version);let Wr=en.currentProgram;oi===!0&&(Wr=Ti(Ee,ee,ue));let Hs=!1,Gi=!1,Vs=!1,zn=Wr.getUniforms(),Mi=en.uniforms;if(xt.useProgram(Wr.program)&&(Hs=!0,Gi=!0,Vs=!0),Ee.id!==N&&(N=Ee.id,Gi=!0),Hs||D!==I){xt.buffers.depth.getReversed()?(vt.copy(I.projectionMatrix),q1(vt),X1(vt),zn.setValue(k,"projectionMatrix",vt)):zn.setValue(k,"projectionMatrix",I.projectionMatrix),zn.setValue(k,"viewMatrix",I.matrixWorldInverse);let rr=zn.map.cameraPosition;rr!==void 0&&rr.setValue(k,bn.setFromMatrixPosition(I.matrixWorld)),zt.logarithmicDepthBuffer&&zn.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&zn.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,Gi=!0,Vs=!0)}if(ue.isSkinnedMesh){zn.setOptional(k,ue,"bindMatrix"),zn.setOptional(k,ue,"bindMatrixInverse");let Pi=ue.skeleton;Pi&&(Pi.boneTexture===null&&Pi.computeBoneTexture(),zn.setValue(k,"boneTexture",Pi.boneTexture,B))}ue.isBatchedMesh&&(zn.setOptional(k,ue,"batchingTexture"),zn.setValue(k,"batchingTexture",ue._matricesTexture,B),zn.setOptional(k,ue,"batchingIdTexture"),zn.setValue(k,"batchingIdTexture",ue._indirectTexture,B),zn.setOptional(k,ue,"batchingColorTexture"),ue._colorsTexture!==null&&zn.setValue(k,"batchingColorTexture",ue._colorsTexture,B));let Ci=ye.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&vn.update(ue,ye,Wr),(Gi||en.receiveShadow!==ue.receiveShadow)&&(en.receiveShadow=ue.receiveShadow,zn.setValue(k,"receiveShadow",ue.receiveShadow)),Ee.isMeshGouraudMaterial&&Ee.envMap!==null&&(Mi.envMap.value=Ze,Mi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),Ee.isMeshStandardMaterial&&Ee.envMap===null&&ee.environment!==null&&(Mi.envMapIntensity.value=ee.environmentIntensity),Gi&&(zn.setValue(k,"toneMappingExposure",P.toneMappingExposure),en.needsLights&&Po(Mi,Vs),tt&&Ee.fog===!0&&ft.refreshFogUniforms(Mi,tt),ft.refreshMaterialUniforms(Mi,Ee,he,nt,y.state.transmissionRenderTarget[I.id]),dc.upload(k,Gr(en),Mi,B)),Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(dc.upload(k,Gr(en),Mi,B),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&zn.setValue(k,"center",ue.center),zn.setValue(k,"modelViewMatrix",ue.modelViewMatrix),zn.setValue(k,"normalMatrix",ue.normalMatrix),zn.setValue(k,"modelMatrix",ue.matrixWorld),Ee.isShaderMaterial||Ee.isRawShaderMaterial){let Pi=Ee.uniformsGroups;for(let rr=0,ya=Pi.length;rr<ya;rr++){let Cs=Pi[rr];le.update(Cs,Wr),le.bind(Cs,Wr)}}return Wr}function Po(I,ee){I.ambientLightColor.needsUpdate=ee,I.lightProbe.needsUpdate=ee,I.directionalLights.needsUpdate=ee,I.directionalLightShadows.needsUpdate=ee,I.pointLights.needsUpdate=ee,I.pointLightShadows.needsUpdate=ee,I.spotLights.needsUpdate=ee,I.spotLightShadows.needsUpdate=ee,I.rectAreaLights.needsUpdate=ee,I.hemisphereLights.needsUpdate=ee}function xl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,ee,ye){bt.get(I.texture).__webglTexture=ee,bt.get(I.depthTexture).__webglTexture=ye;let Ee=bt.get(I);Ee.__hasExternalTextures=!0,Ee.__autoAllocateDepthBuffer=ye===void 0,Ee.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,ee){let ye=bt.get(I);ye.__webglFramebuffer=ee,ye.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(I,ee=0,ye=0){q=I,W=ee,Q=ye;let Ee=!0,ue=null,tt=!1,Mt=!1;if(I){let Ze=bt.get(I);if(Ze.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(k.FRAMEBUFFER,null),Ee=!1;else if(Ze.__webglFramebuffer===void 0)B.setupRenderTarget(I);else if(Ze.__hasExternalTextures)B.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let It=I.depthTexture;if(Ze.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(I.width!==It.image.width||I.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(I)}}let He=I.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Mt=!0);let ln=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ln[ee])?ue=ln[ee][ye]:ue=ln[ee],tt=!0):I.samples>0&&B.useMultisampledRTT(I)===!1?ue=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(ln)?ue=ln[ye]:ue=ln,j.copy(I.viewport),G.copy(I.scissor),pe=I.scissorTest}else j.copy(At).multiplyScalar(he).floor(),G.copy(Vt).multiplyScalar(he).floor(),pe=Bn;if(xt.bindFramebuffer(k.FRAMEBUFFER,ue)&&Ee&&xt.drawBuffers(I,ue),xt.viewport(j),xt.scissor(G),xt.setScissorTest(pe),tt){let Ze=bt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ze.__webglTexture,ye)}else if(Mt){let Ze=bt.get(I.texture),He=ee||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,ye||0,He)}N=-1},this.readRenderTargetPixels=function(I,ee,ye,Ee,ue,tt,Mt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Mt!==void 0&&(ot=ot[Mt]),ot){xt.bindFramebuffer(k.FRAMEBUFFER,ot);try{let Ze=I.texture,He=Ze.format,ln=Ze.type;if(!zt.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ln)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=I.width-Ee&&ye>=0&&ye<=I.height-ue&&k.readPixels(ee,ye,Ee,ue,Yt.convert(He),Yt.convert(ln),tt)}finally{let Ze=q!==null?bt.get(q).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,ee,ye,Ee,ue,tt,Mt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Mt!==void 0&&(ot=ot[Mt]),ot){let Ze=I.texture,He=Ze.format,ln=Ze.type;if(!zt.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ln))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=I.width-Ee&&ye>=0&&ye<=I.height-ue){xt.bindFramebuffer(k.FRAMEBUFFER,ot);let It=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.bufferData(k.PIXEL_PACK_BUFFER,tt.byteLength,k.STREAM_READ),k.readPixels(ee,ye,Ee,ue,Yt.convert(He),Yt.convert(ln),0);let yn=q!==null?bt.get(q).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,yn);let Zn=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await W1(k,Zn,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,tt),k.deleteBuffer(It),k.deleteSync(Zn),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,ee=null,ye=0){I.isTexture!==!0&&(fl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,I=arguments[1]);let Ee=Math.pow(2,-ye),ue=Math.floor(I.image.width*Ee),tt=Math.floor(I.image.height*Ee),Mt=ee!==null?ee.x:0,ot=ee!==null?ee.y:0;B.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,ye,0,0,Mt,ot,ue,tt),xt.unbindTexture()};let xa=k.createFramebuffer(),_a=k.createFramebuffer();this.copyTextureToTexture=function(I,ee,ye=null,Ee=null,ue=0,tt=null){I.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture function signature has changed."),Ee=arguments[0]||null,I=arguments[1],ee=arguments[2],tt=arguments[3]||0,ye=null),tt===null&&(ue!==0?(fl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=ue,ue=0):tt=0);let Mt,ot,Ze,He,ln,It,yn,Zn,di,ci=I.isCompressedTexture?I.mipmaps[tt]:I.image;if(ye!==null)Mt=ye.max.x-ye.min.x,ot=ye.max.y-ye.min.y,Ze=ye.isBox3?ye.max.z-ye.min.z:1,He=ye.min.x,ln=ye.min.y,It=ye.isBox3?ye.min.z:0;else{let Ci=Math.pow(2,-ue);Mt=Math.floor(ci.width*Ci),ot=Math.floor(ci.height*Ci),I.isDataArrayTexture?Ze=ci.depth:I.isData3DTexture?Ze=Math.floor(ci.depth*Ci):Ze=1,He=0,ln=0,It=0}Ee!==null?(yn=Ee.x,Zn=Ee.y,di=Ee.z):(yn=0,Zn=0,di=0);let Gn=Yt.convert(ee.format),en=Yt.convert(ee.type),gi;ee.isData3DTexture?(B.setTexture3D(ee,0),gi=k.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(B.setTexture2DArray(ee,0),gi=k.TEXTURE_2D_ARRAY):(B.setTexture2D(ee,0),gi=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);let oi=k.getParameter(k.UNPACK_ROW_LENGTH),Wr=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Hs=k.getParameter(k.UNPACK_SKIP_PIXELS),Gi=k.getParameter(k.UNPACK_SKIP_ROWS),Vs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ci.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ci.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,He),k.pixelStorei(k.UNPACK_SKIP_ROWS,ln),k.pixelStorei(k.UNPACK_SKIP_IMAGES,It);let zn=I.isDataArrayTexture||I.isData3DTexture,Mi=ee.isDataArrayTexture||ee.isData3DTexture;if(I.isDepthTexture){let Ci=bt.get(I),Pi=bt.get(ee),rr=bt.get(Ci.__renderTarget),ya=bt.get(Pi.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,rr.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ya.__webglFramebuffer);for(let Cs=0;Cs<Ze;Cs++)zn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,ue,It+Cs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.get(ee).__webglTexture,tt,di+Cs)),k.blitFramebuffer(He,ln,Mt,ot,yn,Zn,Mt,ot,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ue!==0||I.isRenderTargetTexture||bt.has(I)){let Ci=bt.get(I),Pi=bt.get(ee);xt.bindFramebuffer(k.READ_FRAMEBUFFER,xa),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,_a);for(let rr=0;rr<Ze;rr++)zn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ci.__webglTexture,ue,It+rr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ci.__webglTexture,ue),Mi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pi.__webglTexture,tt,di+rr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pi.__webglTexture,tt),ue!==0?k.blitFramebuffer(He,ln,Mt,ot,yn,Zn,Mt,ot,k.COLOR_BUFFER_BIT,k.NEAREST):Mi?k.copyTexSubImage3D(gi,tt,yn,Zn,di+rr,He,ln,Mt,ot):k.copyTexSubImage2D(gi,tt,yn,Zn,He,ln,Mt,ot);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Mi?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(gi,tt,yn,Zn,di,Mt,ot,Ze,Gn,en,ci.data):ee.isCompressedArrayTexture?k.compressedTexSubImage3D(gi,tt,yn,Zn,di,Mt,ot,Ze,Gn,ci.data):k.texSubImage3D(gi,tt,yn,Zn,di,Mt,ot,Ze,Gn,en,ci):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,tt,yn,Zn,Mt,ot,Gn,en,ci.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,tt,yn,Zn,ci.width,ci.height,Gn,ci.data):k.texSubImage2D(k.TEXTURE_2D,tt,yn,Zn,Mt,ot,Gn,en,ci);k.pixelStorei(k.UNPACK_ROW_LENGTH,oi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wr),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Hs),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Vs),tt===0&&ee.generateMipmaps&&k.generateMipmap(gi),xt.unbindTexture()},this.copyTextureToTexture3D=function(I,ee,ye=null,Ee=null,ue=0){return I.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,Ee=arguments[1]||null,I=arguments[2],ee=arguments[3],ue=arguments[4]||0),fl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,ee,ye,Ee,ue)},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&B.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?B.setTextureCube(I,0):I.isData3DTexture?B.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?B.setTexture2DArray(I,0):B.setTexture2D(I,0),xt.unbindTexture()},this.resetState=function(){W=0,Q=0,q=null,xt.reset(),jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ri._getDrawingBufferColorSpace(e),t.unpackColorSpace=ri._getUnpackColorSpace()}};var Td={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rs=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},XS=new ol(-1,1,1,-1,0,1),um=class extends ai{constructor(){super(),this.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new si([0,2,0,0,2,0],2))}},ZS=new um,Ao=class{constructor(e){this._mesh=new On(ZS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,XS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gc=class extends Rs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wa.clone(e.uniforms),this.material=new Pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ao(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Nu=class extends Rs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Ad=class extends Rs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Rd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new lt);this._width=n.width,this._height=n.height,t=new nr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(Td),this.copyPass.material.blending=ea,this.clock=new ll}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Nu!==void 0&&(a instanceof Nu?n=!0:a instanceof Ad&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cd=class extends Rs{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dn}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Av={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vc=class i extends Rs{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new dn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nr(s,a,{type:Hr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let _=new nr(s,a,{type:Hr});_.texture.name="UnrealBloomPass.h"+g,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);let x=new nr(s,a,{type:Hr});x.texture.name="UnrealBloomPass.v"+g,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),s=Math.round(s/2),a=Math.round(a/2)}let o=Av;this.highPassUniforms=Wa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(u[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new lt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let p=Td;this.copyUniforms=Wa.clone(p.uniforms),this.blendMaterial=new Pn({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:As,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dn,this.oldClearAlpha=1,this.basic=new Or,this.fsQuad=new Ao(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this.fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[u];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Pn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};vc.BlurDirectionX=new lt(1,0);vc.BlurDirectionY=new lt(0,1);var Rv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Pd=class extends Rs{constructor(){super();let e=Rv;this.uniforms=Wa.clone(e.uniforms),this.material=new Mu({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ao(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===mi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ff?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wr={name:"Krumme",ort:"Stadtlohn",pfad:"krumme",spektrum:{"1":["#c98a4e",.45]},worte:{funke:"eure neue Website",fest:["Zeigen, was eine Krumme-K\xFCche <em>kann</em>.","Die sch\xF6nsten K\xFCchen <em>ganz oben</em>.","Echte <em>K\xFCchen</em> statt Musterbilder.","Die eigene <em>Schreinerei</em> zeigen.","<em>Material</em>, das man fast anfasst.","Auch in <em>Ahaus</em> und Vreden zu finden.","Zeigen, in welchen <em>H\xE4usern</em> sie stehen.","Schnell zum <em>Termin</em> im Studio.","Einen <em>Monteur</em> f\xFCrs Team finden.","Man soll die <em>Familie</em> dahinter sehen.","Von der Idee bis zur <em>Montage</em>.","Auf dem <em>Handy</em> genauso sch\xF6n."],versteckt:["Griffmulden statt <em>Griffe</em>.","<em>Keramik</em>, die man sp\xFCrt.","Stolz auf <em>Stadtlohn</em>.","Die <em>Ausstellung</em> zeigen.","K\xFCchen seit <em>1969</em>.","Die <em>3D-Planung</em> zeigen.","<em>Sonderma\xDFe</em> sind Alltag.","Nicht wie jedes <em>K\xFCchenstudio</em>.","Kunden kommen <em>wieder</em>.","<em>Landhaus</em> kann auch modern.","Marken, die man <em>kennt</em>.","W\xE4rme durch <em>Holz</em>.","Vom <em>Aufma\xDF</em> bis zur \xDCbergabe.","<em>Bewertungen</em> zeigen.","Anfragen muss <em>ganz einfach</em> sein.","Ein bisschen <em>Wow</em>, aber ehrlich."],linie:["Eure besten K\xFCchen gro\xDF auf der Startseite.","Jede K\xFCche mit Ort, Material und Geschichte.","Die Schreinerei bekommt ihren eigenen Platz.","Keramik, Glas und Nussbaum ganz nah.","Eigene Seiten f\xFCr Ahaus, Vreden und Borken.","Eure K\xFCchen in den H\xE4usern von Engelshove.","Ein Knopf \xFCberall: Beratungstermin.","Bewerben in einer Minute, auch per WhatsApp."],allgemeineDazu:14},konzept:null,station:{breite:3.2,hinweis:"Scrollen: Die K\xFCche entsteht",schild:"F\xFCr Krumme inszeniert",mass:"Breite der Insel",leitText:"eure K\xFCchen, zum Greifen nah"},leit:["der Referenz Engelshove: vom Entwurf bis zum Zuhause aus einer Hand","der Referenz Golfclub Euregio: die Freude am Spiel"],werkNamen:["Engelshove","Golfclub Euregio"]};var Bu=new Z;function zs(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),u=Math.PI/4;Bu.copy(e),Bu[n]=0,Bu.normalize();let l=.5*a/(a+o),p=1-Bu.angleTo(i)/u;return Math.sign(Bu[t])===1?p*l:o/(a+o)+l+l*(1-p)}var Id=class extends da{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new Z,u=new Z,l=new Z(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,x=p.length/6,v=new Z,A=.5/r;for(let E=0,y=0;E<p.length;E+=3,y+=2)switch(o.fromArray(p,E),u.copy(o),u.x-=Math.sign(u.x)*A,u.y-=Math.sign(u.y)*A,u.z-=Math.sign(u.z)*A,u.normalize(),p[E+0]=l.x*Math.sign(o.x)+u.x*s,p[E+1]=l.y*Math.sign(o.y)+u.y*s,p[E+2]=l.z*Math.sign(o.z)+u.z*s,g[E+0]=u.x,g[E+1]=u.y,g[E+2]=u.z,Math.floor(E/x)){case 0:v.set(1,0,0),_[y+0]=zs(v,u,"z","y",s,n),_[y+1]=1-zs(v,u,"y","z",s,t);break;case 1:v.set(-1,0,0),_[y+0]=1-zs(v,u,"z","y",s,n),_[y+1]=1-zs(v,u,"y","z",s,t);break;case 2:v.set(0,1,0),_[y+0]=1-zs(v,u,"x","z",s,e),_[y+1]=zs(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),_[y+0]=1-zs(v,u,"x","z",s,e),_[y+1]=1-zs(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),_[y+0]=1-zs(v,u,"x","y",s,e),_[y+1]=1-zs(v,u,"y","x",s,t);break;case 5:v.set(0,0,-1),_[y+0]=zs(v,u,"x","y",s,e),_[y+1]=1-zs(v,u,"y","x",s,t);break}}};function zu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,u=new ai,l=0;for(let p=0;p<i.length;++p){let g=i[p],_=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in g.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(g.attributes[x]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in g.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[x]===void 0&&(a[x]=[]),a[x].push(g.morphAttributes[x])}if(e){let x;if(t)x=g.index.count;else if(g.attributes.position!==void 0)x=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(l,x,p),l+=x}}if(t){let p=0,g=[];for(let _=0;_<i.length;++_){let x=i[_].index;for(let v=0;v<x.count;++v)g.push(x.getX(v)+p);p+=i[_].attributes.position.count}u.setIndex(g)}for(let p in s){let g=Cv(s[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let _=0;_<g;++_){let x=[];for(let A=0;A<a[p].length;++A)x.push(a[p][A][_]);let v=Cv(x);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(v)}}return u}function Cv(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let p=i[l];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*t}let a=new e(s),o=new jt(a,t,n),u=0;for(let l=0;l<i.length;++l){let p=i[l];if(p.isInterleavedBufferAttribute){let g=u/t;for(let _=0,x=p.count;_<x;_++)for(let v=0;v<t;v++){let A=p.getComponent(_,v);o.setComponent(_+g,v,A)}}else a.set(p.array,u);u+=p.count*t}return r!==void 0&&(o.gpuType=r),o}function Pv(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,a=new Z,o=new Z,u=new Z;function l(A){let E=~~(A.x*n),y=~~(A.y*n),X=~~(A.z*n);return`${E},${y},${X}`}let p=i.index?i.toNonIndexed():i,g=p.attributes.position,_={};for(let A=0,E=g.count/3;A<E;A++){let y=3*A,X=r[0].fromBufferAttribute(g,y+0),F=r[1].fromBufferAttribute(g,y+1),P=r[2].fromBufferAttribute(g,y+2);s.subVectors(P,F),a.subVectors(X,F);let te=new Z().crossVectors(s,a).normalize();for(let W=0;W<3;W++){let Q=r[W],q=l(Q);q in _||(_[q]=[]),_[q].push(te)}}let x=new Float32Array(g.count*3),v=new jt(x,3,!1);for(let A=0,E=g.count/3;A<E;A++){let y=3*A,X=r[0].fromBufferAttribute(g,y+0),F=r[1].fromBufferAttribute(g,y+1),P=r[2].fromBufferAttribute(g,y+2);s.subVectors(P,F),a.subVectors(X,F),o.crossVectors(s,a).normalize();for(let te=0;te<3;te++){let W=r[te],Q=l(W),q=_[Q];u.set(0,0,0);for(let N=0,D=q.length;N<D;N++){let j=q[N];o.dot(j)>t&&u.add(j)}u.normalize(),v.setXYZ(y+te,u.x,u.y,u.z)}}return p.setAttribute("normal",v),p}var Ro=Math.PI/180,ks=Math.PI,fm=12.6,ku=i=>i/fm,xc=8.5,Ou=.4,sn={l:3.2,t:1.2,h:.93,platte:.012,sockel:.09},Iv=21,hm=3.14,bi={an:[.6,1.75],stein:[1.5,2.7],raum:[3.25,3.75],hub:[3.78,4.55],hahn:[4.45,4.8],zug:[4.6,6.4],theke:[5.3,6.15],tisch:[5.5,6.1],dunkel:[9.5,10.15],fort:[10.25,10.65],morph:[10.75,11.6],strom:[11.5,12.6],raus:[11.9,12.6]},Ld=null,KS=[[.6,104,0,8.41,0,Ld,.93],[1.5,100,0,5.8,0,Ld,.93],[2.7,86,0,4.5,0,1.6,.93],[3.5,68,30,5,0,1.6,.8],[4.6,46,82,4.7,.05,1.55,.6],[5.6,30,120,4.6,.2,1.5,.5],[6.5,17,140,3.7,.25,1.45,.45],[7.9,17.5,142,3.55,.25,1.45,.45],[9.35,24,150,5.6,.4,1.5,.4],[10.4,42,235,5.7,.1,1.6,.55],[11.3,72,320,6,0,1.6,.8],[11.9,92,352,6.8,0,1.6,.93],[12.6,104,360,8.41,0,Ld,.93]],Dd={weg:fm,laenge:Iv,zone:[xc,xc+Ou+sn.l+.3],breite:sn.t,leit:2,licht:[[0,0],[ku(.55),2.6],[ku(.95),6.6],[ku(bi.stein[0]),xc+Ou],[ku(bi.stein[1]),xc+Ou+hm],[ku(bi.strom[0]),xc+Ou+hm+.005],[1,Iv]],baue(i){let{szene:e,kamera:t,renderer:n,weich:r,klemme:s,v3:a,BAHN_X:o,S_ST:u,LEICHT:l,KUNDE:p,spektrum:g,param:_}=i,x=p.station||{},v=_&&_.get("kk")?_.get("kk").split("_").map(Number):null,A=u+xc+Ou,E=-.045,y=E-sn.h,X=(H,J,re)=>H+(J-H)*re,F=(H,J,re)=>new Z(H,J,re),P=(H,J)=>r(H[0],H[1],J);function te(H,J){let re=H.length,we=H.map($e=>$e[0]),Fe=H.map($e=>$e[J]),Je=[],Te=new Array(re);for(let $e=0;$e<re-1;$e++)Je.push((Fe[$e+1]-Fe[$e])/(we[$e+1]-we[$e]));Te[0]=0,Te[re-1]=0;for(let $e=1;$e<re-1;$e++)Te[$e]=Je[$e-1]*Je[$e]<=0?0:2*Je[$e-1]*Je[$e]/(Je[$e-1]+Je[$e]);return $e=>{if($e<=we[0])return Fe[0];if($e>=we[re-1])return Fe[re-1];let Jt=0;for(;$e>we[Jt+1];)Jt++;let Qt=we[Jt+1]-we[Jt],an=($e-we[Jt])/Qt,In=an*an,Hn=In*an;return(2*Hn-3*In+1)*Fe[Jt]+(Hn-2*In+an)*Qt*Te[Jt]+(-2*Hn+3*In)*Fe[Jt+1]+(Hn-In)*Qt*Te[Jt+1]}}let W=[1,2,3,4,5,6].map(H=>te(KS.map(J=>J.map(re=>re===Ld?1.6:re)),H)),Q=23,q=()=>(Q=Q*16807%2147483647,Q/2147483647);function N(H,J,re,we){let Fe=document.createElement("canvas");Fe.width=H,Fe.height=J,re(Fe.getContext("2d"),H,J);let Je=new cu(Fe);return we!==!1&&(Je.colorSpace=Hi),Je.anisotropy=8,Je}function D(){let H=new tl,J=new bo(60,40,24),re=J.attributes.position,we=new Float32Array(re.count*3);for(let $e=0;$e<re.count;$e++){let Jt=re.getZ($e)/60,Qt=r(-.1,.9,Jt),an=Math.exp(-Math.pow(Jt/.22,2));we[$e*3]=.012+Qt*.085+an*.035,we[$e*3+1]=.012+Qt*.075+an*.034,we[$e*3+2]=.014+Qt*.062+an*.04}J.setAttribute("color",new jt(we,3)),H.add(new On(J,new Or({vertexColors:!0,side:ir,toneMapped:!1})));let Fe=($e,Jt,Qt,an,In,Hn,Wn,vi,ki)=>{let Oi=new On(new Ji($e,Jt),new Or({color:new dn(Qt,an,In),side:Bi,toneMapped:!1}));Oi.position.set(Hn,Wn,vi),Oi.up.set(0,ki?1:0,ki?0:1),Oi.lookAt(0,0,0),H.add(Oi)};Fe(5.2,5,2,1.8,1.5,.9,1.5,16,!0),Fe(5.2,5,2,1.8,1.5,.9,-5,16,!0),[-13,-6.5,0,6.5,13].forEach($e=>Fe(5.2,8,.42,.45,.5,22,$e,5)),Fe(17,9,3.3,3,2.6,-13,-17,5),Fe(11,8,2,1.85,1.6,12,17,5),Fe(10,8,1.9,1.7,1.4,-16,15,9),Fe(9,7,1.5,1.45,1.4,3,-22,6);let Je=new pc(n),Te=Je.fromScene(H,.025);return Je.dispose(),H.traverse($e=>{$e.geometry&&$e.geometry.dispose(),$e.material&&$e.material.dispose()}),Te.texture}let j=D(),G=new oc(16771538,0),pe=new oc(13622527,0),_e=new wu(12167314,2762274,0),ke=new al(16770760,0,9,1.6),xe=new al(16763274,0,6,1.8),nt=new al(16767406,0,3.2,1.6),he=F(-.42,.5,.76).normalize();pe.position.set(.8,-.5,.45),_e.position.set(0,0,1),[G,G.target,pe,_e].forEach(H=>e.add(H));let yt=!l;if(yt){n.shadowMap.enabled=!0,n.shadowMap.type=Ef,G.castShadow=!0;let H=G.shadow;H.mapSize.set(2048,2048),H.bias=-4e-4,H.normalBias=.012,H.radius=3.5,H.autoUpdate=!1;let J=H.camera;J.left=-6,J.right=6,J.top=6,J.bottom=-6,J.near=2,J.far=30,J.updateProjectionMatrix()}n.localClippingEnabled=!0;let ht=new zr(F(0,-1,0),1e6),At=new zr(F(0,1,0),0),Vt={p:{mats:[],koerper:[],vor:[],wert:-1},r:{mats:[],koerper:[],vor:[],wert:-1},b:{mats:[],koerper:[],vor:[],wert:-1},d:{mats:[],koerper:[],vor:[],wert:-1}},Bn=(H,J,re)=>(J.envMap=j,J.envMapIntensity=re??1,J.transparent=!0,Vt[H].mats.push(J),J),be=(H,J,re,we,Fe)=>Bn(H,new Ha({color:J,roughness:re,metalness:we||0}),Fe),ct=(H,J,re,we,Fe)=>Bn(H,l?new Ha({color:J,roughness:re,metalness:0}):new bu({color:J,roughness:re,metalness:0,clearcoat:Fe??.5,clearcoatRoughness:.12}),we),Bt=H=>{let J=new Or({color:0,transparent:!0});return Vt[H].mats.push(J),J},vt=new Or({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),Pt=(function(){let H=l?1024:2048,J=l?256:512,re=(Te,$e)=>{let Jt=Te.createLinearGradient(0,0,0,J);Jt.addColorStop(0,$e?"#7b7b7b":"#674732"),Jt.addColorStop(.35,$e?"#8a8a8a":"#735039"),Jt.addColorStop(.7,$e?"#787878":"#61422d"),Jt.addColorStop(1,$e?"#858585":"#6d4c37"),Te.fillStyle=Jt,Te.fillRect(0,0,H,J);for(let Qt=0;Qt<46;Qt++){let an=q()*J,In=J*(.02+.09*q()),Hn=q()<.6;Te.fillStyle=$e?Hn?"rgba(40,40,40,.16)":"rgba(200,200,200,.12)":Hn?"rgba(52,30,16,.13)":"rgba(168,118,74,.10)",Te.beginPath();let Wn=-20,vi=an;Te.moveTo(Wn,vi);let ki=q()*9,Oi=J*(.004+.02*q()),Tr=.002+.004*q();for(;Wn<=H+20;Wn+=24)Te.lineTo(Wn,an+Math.sin(Wn*Tr+ki)*Oi+Math.sin(Wn*Tr*2.7+ki*2)*Oi*.35);for(Wn=H+20;Wn>=-20;Wn-=24)Te.lineTo(Wn,an+In*(.6+.4*Math.sin(Wn*Tr*.7+ki))+Math.sin(Wn*Tr+ki+.4)*Oi);Te.closePath(),Te.fill()}for(let Qt=0;Qt<7;Qt++){let an=q()*H,In=q()*J,Hn=H*(.08+.12*q()),Wn=J*(.05+.07*q());for(let vi=1;vi<9;vi++)Te.strokeStyle=$e?"rgba(30,30,30,"+(.05+.05*q()).toFixed(3)+")":"rgba(44,24,12,"+(.07+.08*q()).toFixed(3)+")",Te.lineWidth=1+q()*2.4,Te.beginPath(),Te.ellipse(an,In,Hn*vi/8,Wn*vi/8,0,ks*.5,ks*1.5),Te.stroke()}for(let Qt=0;Qt<(l?900:2400);Qt++){let an=q()*J,In=q()*H,Hn=H*(.03+.2*q()),Wn=q()<.62,vi=(.04+.1*q()).toFixed(3);Te.strokeStyle=$e?Wn?"rgba(20,20,20,"+vi+")":"rgba(235,235,235,"+vi+")":Wn?"rgba(38,20,10,"+vi+")":"rgba(196,144,96,"+vi+")",Te.lineWidth=.6+q()*1.3,Te.beginPath(),Te.moveTo(In,an),Te.bezierCurveTo(In+Hn*.33,an+(q()-.5)*5,In+Hn*.66,an+(q()-.5)*5,In+Hn,an+(q()-.5)*4),Te.stroke()}for(let Qt=0;Qt<(l?2500:8e3);Qt++){let an=q()*H,In=q()*J;Te.fillStyle=$e?"rgba(10,10,10,.22)":"rgba(30,16,8,.28)",Te.fillRect(an,In,2+q()*7,1)}},we=Q,Fe=N(H,J,Te=>re(Te,!1));Q=we;let Je=N(H,J,Te=>re(Te,!0),!1);return[Fe,Je].forEach(Te=>{Te.wrapS=Te.wrapT=Jl}),{farbe:Fe,hoehe:Je}})(),bn=H=>Bn(H,new Ha({map:Pt.farbe,bumpMap:Pt.hoehe,bumpScale:l?.6:.9,roughness:.62,metalness:0,color:15130070}),.4),gn=N(l?1024:2048,l?1024:2048,(H,J)=>{let re=J/4;H.fillStyle="#b9b3aa",H.fillRect(0,0,J,J);for(let we=0;we<4;we++)for(let Fe=0;Fe<4;Fe++){let Je=178+Math.round(q()*7);H.fillStyle="rgb("+(Je+5)+","+(Je+1)+","+(Je-6)+")",H.fillRect(we*re,Fe*re,re,re)}for(let we=0;we<260;we++){let Fe=q()*J,Je=q()*J,Te=J*(.08+.2*q()),$e=H.createRadialGradient(Fe,Je,0,Fe,Je,Te),Jt=q()<.5;$e.addColorStop(0,Jt?"rgba(214,208,198,.035)":"rgba(120,114,106,.035)"),$e.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=$e,H.fillRect(Fe-Te,Je-Te,2*Te,2*Te)}for(let we=0;we<9e3;we++)H.fillStyle=q()<.5?"rgba(90,86,80,.05)":"rgba(235,230,222,.05)",H.fillRect(q()*J,q()*J,1+q()*2,1+q()*2);H.strokeStyle="rgba(112,107,100,.85)",H.lineWidth=Math.max(1.5,J/900);for(let we=0;we<=4;we++)H.beginPath(),H.moveTo(we*re,0),H.lineTo(we*re,J),H.stroke(),H.beginPath(),H.moveTo(0,we*re),H.lineTo(J,we*re),H.stroke()});gn.wrapS=gn.wrapT=$l;let Qn=N(128,128,(H,J)=>{let re=H.createRadialGradient(J/2,J/2,0,J/2,J/2,J/2);re.addColorStop(0,"rgba(255,255,255,1)"),re.addColorStop(.25,"rgba(255,255,255,.35)"),re.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=re,H.fillRect(0,0,J,J)}),Oe=N(128,128,(H,J)=>{let re=H.createRadialGradient(J/2,J/2,J*.12,J/2,J/2,J/2);re.addColorStop(0,"rgba(0,0,0,.9)"),re.addColorStop(.55,"rgba(0,0,0,.5)"),re.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=re,H.fillRect(0,0,J,J)}),me={};me.p={keramik:be("p","#2b2b2d",.58,0,1),kochfeld:be("p","#050506",.5,0,.25),becken:be("p","#3a3c40",.34,.85,.8),weiss:be("p","#a9a7a2",.5,0,.35),dunkel:be("p","#0b0b0c",.8,0,.3)},me.r={keramik:be("r","#2b2b2d",.58,0,1),glas:be("r","#313236",.34,0,1.05),korpus:be("r","#0c0c0d",.8,0,.35),mulde:be("r","#050506",.9,0,.2),lippe:be("r","#4a4c50",.4,.2,.9),stahl:be("r","#a3a7ae",.3,1,.6),grafit:be("r","#1b1c1f",.14,.1,1.1),alu:be("r","#1d1e21",.45,.7,.8),scheibe:be("r","#030405",.3,0,.7),kupfer:be("r","#4e3828",.4,.8,.7),birne:Bt("r"),kasten:be("r","#2e2f33",.55,.1,.6),boden:null,innen:be("r","#4b4744",.6,0,.5),led:Bt("r"),feld:Bt("r"),spot:Bt("r"),rahmen:be("r","#b9bcc1",.32,1,.9)};let k=new zr(F(0,0,1),0);me.k={glas:be("r","#313236",.34,0,1.05),korpus:be("r","#0c0c0d",.8,0,.35),mulde:be("r","#050506",.9,0,.2),lippe:be("r","#4a4c50",.4,.2,.9),stahl:be("r","#a3a7ae",.3,1,.6),kasten:be("r","#2e2f33",.55,.1,.6)},Object.keys(me.k).forEach(H=>{me.k[H].clippingPlanes=[k]}),me.d={feld:Bt("d"),spot:Bt("d"),rahmen:be("d","#b9bcc1",.32,1,.9),kupfer:be("d","#4e3828",.4,.8,.7),birne:Bt("d"),kabel:be("d","#0c0c0d",.8,0,.35)},me.b={nuss:bn("b"),leder:be("b","#1f1612",.7,0,.2),chrom:be("b","#d9dbdf",.12,1,1)},[me.p.keramik,me.p.kochfeld,me.p.becken,me.p.weiss,me.p.dunkel].forEach(H=>{H.clippingPlanes=[At,ht]});let qt={uMorph:{value:-9},uMorphAn:{value:0},uMorphDir:{value:1},uMorphFarben:{value:null}},at=`uniform float uMorph, uMorphAn, uMorphDir; uniform sampler2D uMorphFarben; varying vec3 vMP;
      float mhash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float mnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mhash(i), mhash(i + vec2(1.0, 0.0)), f.x), mix(mhash(i + vec2(0.0, 1.0)), mhash(i + vec2(1.0, 1.0)), f.x), f.y); }
      float mfeld() { vec2 q = vec2(vMP.x, -vMP.y); return q.y + (mnoise(q * vec2(4.2, 1.9)) - .5) * .62 + (mnoise(q * 15.0 + 7.3) - .5) * .2 + (mnoise(q * 48.0) - .5) * .05 - uMorph; }`;function zt(H){H.onBeforeCompile=J=>{Object.assign(J.uniforms,qt),J.vertexShader=`varying vec3 vMP;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMP = position;`),J.fragmentShader=at+`
`+J.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 float mF = mfeld() * uMorphDir; if (uMorphAn > .5 && mF < 0.0) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
            if (uMorphAn > .5) { vec3 mc = texture2D(uMorphFarben, vec2(clamp((vMP.x + ${(sn.t/2).toFixed(3)}) / ${sn.t.toFixed(3)}, .02, .98), .5)).rgb;
              float rand = 1.0 - smoothstep(0.0, .085, mF), kern = 1.0 - smoothstep(0.0, .018, mF);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * .35, smoothstep(.25, 0.0, mF)) + mc * rand * 3.2 + vec3(1.0, .96, .9) * kern * 4.0; }`)},H.customProgramCacheKey=()=>"krumme-morph"}[me.p.keramik,me.p.kochfeld,me.p.becken,me.p.weiss,me.p.dunkel].forEach(zt);let xt=[],Ht=F(0,0,0),bt=new Ni,B=new jr,C=F(1,1,1),fe=new yi;function Ie(H,J,re,we,Fe){let Je=new ds;return Je.position.set(re||0,-(we||0),Fe||0),Je.userData.teile=new Map,Je.userData.f=J,H.add(Je),xt.push(Je),Je}function ge(H,J,re,we,Fe,Je,Te,$e,Jt){let Qt=J.index?J.toNonIndexed():J;for(let In in Qt.attributes)In!=="position"&&In!=="normal"&&In!=="uv"&&Qt.deleteAttribute(In);Qt.applyMatrix4(fe.compose(Ht.set(we||0,-(Fe||0),Je||0),bt.setFromEuler(B.set(Te||0,$e||0,Jt||0)),C));let an=H.userData.teile.get(re);return an||H.userData.teile.set(re,an=[]),an.push(Qt),Qt}let ze=new Map,$t=H=>{let J=H.clippingPlanes&&H.clippingPlanes[0];if(!J)return vt;let re=ze.get(J);return re||(re=vt.clone(),re.clippingPlanes=H.clippingPlanes,ze.set(J,re)),re};function ft(H,J,re,we,Fe){let Je=new On(J,re);Je.renderOrder=Fe||40,Je.castShadow=Je.receiveShadow=yt,H.add(Je),Vt[we].koerper.push(Je);let Te=new On(J,$t(re));return Te.visible=!1,Te.renderOrder=39,H.add(Te),Vt[we].vor.push(Te),Je}function wt(){xt.forEach(H=>{H.userData.teile&&(H.userData.teile.forEach((J,re)=>{let we=J.length>1?zu(J,!1):J[0];J.length>1&&J.forEach(Fe=>Fe.dispose()),ft(H,we,re,H.userData.f)}),H.userData.teile=null)})}let Xt=(H,J,re,we,Fe)=>new Id(H,J,re,Fe??(l?1:2),we??.002),je=(H,J,re)=>new yo(H,H,J,re||20).rotateX(ks/2),kt=(H,J,re)=>new yo(H,H,J,re||16),Gt=(H,J,re)=>new yo(H,H,J,re||16).rotateZ(ks/2),vn=H=>Pv(H,.6);function St(H,J,re,we,Fe,Je){let Te=Je||new Mo;return Te.moveTo(H+Fe,J),Te.lineTo(re-Fe,J),Te.quadraticCurveTo(re,J,re,J+Fe),Te.lineTo(re,we-Fe),Te.quadraticCurveTo(re,we,re-Fe,we),Te.lineTo(H+Fe,we),Te.quadraticCurveTo(H,we,H,we-Fe),Te.lineTo(H,J+Fe),Te.quadraticCurveTo(H,J,H+Fe,J),Te}function Vn(H,J,re){let we=H.index?H.toNonIndexed():H,Fe=we.attributes.position,Je=we.attributes.normal,Te=new Float32Array(Fe.count*2),$e=2.6,Jt=.62,Qt=re||0;for(let an=0;an<Fe.count;an++){let In=Fe.getX(an),Hn=Fe.getY(an),Wn=Fe.getZ(an),vi=Math.abs(Je.getX(an)),ki=Math.abs(Je.getY(an)),Oi=Math.abs(Je.getZ(an)),Tr,mr;J==="z"?(Tr=Wn,mr=vi>=ki?Hn:In,Oi>vi&&Oi>ki&&(Tr=In*.25,mr=Hn)):(Tr=Hn,mr=Oi>=vi?In:Wn+.31,ki>vi&&ki>Oi&&(Tr=In*.22+Wn*.5,mr=Wn)),Te[an*2]=Tr/$e+Qt,Te[an*2+1]=mr/Jt+Qt*.7}return we.setAttribute("uv",new jt(Te,2)),we}let Yt=new ds;Yt.position.set(o,-A,y),Yt.visible=!1,e.add(Yt),Yt.add(ke,xe);let jn=Ie(Yt,"p",0,0,0),le=sn.t/2,Xe={u0:2.14,u1:2.66,x0:-.44,x1:-.04,tief:.2};{let H=St(-le-.004,-sn.l-.004,le+.004,.004,.003);H.holes.push(St(Xe.x0,-Xe.u1,Xe.x1,-Xe.u0,.018,new nl));let J=new rl(H,{depth:sn.platte-.002,bevelEnabled:!0,bevelThickness:.001,bevelSize:.001,bevelSegments:1,curveSegments:6});J.translate(0,0,sn.h-sn.platte+.001),ge(jn,vn(J),me.p.keramik,0,0,0);let re=(Xe.x0+Xe.x1)/2,we=(Xe.u0+Xe.u1)/2,Fe=Xe.x1-Xe.x0,Je=Xe.u1-Xe.u0,Te=sn.h-sn.platte,$e=.012;ge(jn,Xt(Fe+.02,Je+.02,$e,.002,1),me.p.becken,re,we,Te-Xe.tief),[[re,Xe.u0-$e/2,Fe+.02,$e],[re,Xe.u1+$e/2,Fe+.02,$e]].forEach(Jt=>ge(jn,Xt(Jt[2],Jt[3],Xe.tief,.002,1),me.p.becken,Jt[0],Jt[1],Te-Xe.tief/2)),[[Xe.x0-$e/2,we],[Xe.x1+$e/2,we]].forEach(Jt=>ge(jn,Xt($e,Je+.04,Xe.tief,.002,1),me.p.becken,Jt[0],Jt[1],Te-Xe.tief/2)),ge(jn,je(.045,.004,24),me.p.dunkel,re,we,Te-Xe.tief+.008),ge(jn,Xt(.52,.9,.003,.001,1),me.p.kochfeld,-.2,.7,sn.h+.0012),ge(jn,je(.052,.006,28),me.p.weiss,.3,2.1,sn.h+.002)}let Re=(function(){let J=[],re=new dn,we=0;for(let Fe=0;Fe<7;Fe++)J.push(Fe===2?2.4:1),we+=J[Fe];return N(512,4,(Fe,Je,Te)=>{let $e=0;for(let Jt=0;Jt<7;Jt++){g(Jt/6,re);let Qt=J[Jt]/we*Je;Fe.fillStyle="#"+re.clone().convertLinearToSRGB().getHexString(),Fe.fillRect(Math.floor($e),0,Math.ceil(Qt)+1,Te),$e+=Qt}})})();Re.wrapS=Re.wrapT=ua,Re.anisotropy=1,qt.uMorphFarben.value=Re;let Ge={uVorn:{value:0},uAn:{value:0},uHinten:{value:-9},uAn2:{value:0},uAn3:{value:0},uFarben:{value:Re}},dt=new On(new Ji(sn.t+.008,sn.l+.008),new Pn({transparent:!0,blending:As,depthWrite:!1,depthTest:!0,uniforms:Ge,vertexShader:"varying vec2 vUv; varying float vU; void main() { vUv = uv; vU = -position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uVorn, uAn, uHinten, uAn2, uAn3; uniform sampler2D uFarben; varying vec2 vUv; varying float vU;
        void main() { float d = uVorn - vU, e = vU - uHinten; if (d < 0.0 || e < 0.0) discard; vec3 f = texture2D(uFarben, vec2(vUv.x, .5)).rgb;
          vec3 ganz = f * 1.15 * uAn3;      /* beim Hinausfahren leuchtet die ganze Platte gleichm\xE4\xDFig, wie die B\xE4nder darunter: Wird der Stein durchsichtig, bleibt genau dieses Licht */
          float glut = exp(-d / .62) * 1.25 + exp(-d / .09) * 1.1; vec3 c = (f * glut + vec3(1.0, .97, .9) * exp(-d / .03) * 1.6) * uAn;
          c += (f * (exp(-e / .7) * 1.3 + exp(-e / .1) * 1.1) + vec3(1.0, .97, .9) * exp(-e / .03) * 1.6) * uAn2;      /* beim Schmelzen gl\xFCht die Kante, an der der Stein wieder Licht wird */
          gl_FragColor = vec4(clamp(c + ganz, 0.0, 20.0), 1.0); }`}));dt.geometry.translate(0,-sn.l/2,0),dt.position.set(0,0,sn.h+.004),dt.renderOrder=47.5,dt.visible=!1,Yt.add(dt);let mt=new On(new Ji(.52,.9),new Or({transparent:!0,opacity:0,depthWrite:!1,clippingPlanes:[At,ht],map:N(256,512,(H,J,re)=>{H.clearRect(0,0,J,re),H.strokeStyle="rgba(150,152,158,.55)",H.lineWidth=1.5,[[.3,.2,.16],[.3,.56,.16],[.72,.22,.12],[.72,.52,.15]].forEach(we=>{H.beginPath(),H.arc(we[0]*J,we[1]*re,we[2]*J,0,ks*2),H.stroke()}),H.fillStyle="rgba(150,152,158,.5)";for(let we=0;we<7;we++)H.fillRect(J*(.2+we*.09),re*.9,J*.05,2)})}));mt.geometry.translate(-.2,-.7,sn.h+.0031),mt.renderOrder=41,Yt.add(mt),zt(mt.material);let Ut=Ie(Yt,"r",0,0,0),ni=sn.h-sn.platte-sn.sockel,fi=sn.sockel+ni/2,cn=.019,wi=.003;ge(Ut,Xt(sn.t-.12,sn.l-.1,sn.sockel,.002,1),me.k.korpus,0,sn.l/2,sn.sockel/2),ge(Ut,Xt(sn.t-2*cn-.004,sn.l-2*cn-.004,ni-.004,.002,1),me.k.korpus,0,sn.l/2,fi),[0+cn/2,sn.l-cn/2].forEach(H=>ge(Ut,Xt(sn.t,cn,ni,.0025),me.k.glas,0,H,fi)),ge(Ut,Xt(cn,sn.l-2*cn-2*wi,ni,.0025),me.k.glas,le-cn/2,sn.l/2,fi);let pr=[[cn+wi,1.2,3],[1.2,1.8,1],[1.8,2.6,3],[2.6,sn.l-cn-wi,3]],Co=[.135,(ni-.135)/2,(ni-.135)/2],va=[];pr.forEach((H,J)=>{let re=H[0]+(J?wi/2:0),we=H[1]-(J<3?wi/2:0),Fe=we-re,Je=(re+we)/2,Te=sn.sockel+ni;(H[2]===1?[ni]:Co).forEach(($e,Jt)=>{let Qt=$e-wi,an=Te-$e/2;Te-=$e;let In=Ie(Ut,"r",-le+cn/2,Je,an);if(ge(In,Xt(cn,Fe,Qt,.0025),me.k.glas,0,0,0),H[2]===1)ge(In,kt(.008,Fe-.08,14),me.k.stahl,-cn/2-.034,0,Qt/2-.05),[-1,1].forEach(Hn=>ge(In,Gt(.006,.034,10),me.k.stahl,-cn/2-.017,Hn*(Fe/2-.09),Qt/2-.05));else{let Hn=Qt/2-.034;ge(In,Xt(.004,.15,.024,.0019,2),me.k.mulde,-cn/2+.0012,0,Hn),ge(In,Xt(.004,.146,.004,.0015,1),me.k.lippe,-cn/2+6e-4,0,Hn-.0125),ge(In,Xt(.46,Fe-.05,Math.max(.06,Qt-.06),.003,1),me.k.kasten,cn/2+.23,0,-.012)}H[2]!==1&&Jt===0&&va.push({g:In,x0:-le+cn/2,nr:va.length})})});let es=(function(){let H=[],J=sn.t+.012,re=sn.l+.012,we=.008,Fe=(Te,$e,Jt,Qt)=>{let an=new da(Te,$e,we).toNonIndexed();an.translate(Jt,Qt,0),H.push(an)};Fe(J,.004,0,.006),Fe(J,.004,0,-sn.l-.006),Fe(.004,re,-le-.006,-sn.l/2),Fe(.004,re,le+.006,-sn.l/2);let Je=new On(zu(H,!1),new Or({color:0,transparent:!0,blending:As,depthWrite:!1,depthTest:!0}));return Je.renderOrder=46,Je.visible=!1,Yt.add(Je),Je})(),Zi=Ie(Yt,"r",.06,2.4,sn.h);ge(Zi,je(.027,.035,24),me.r.stahl,0,0,.0175),ge(Zi,je(.0135,.27,18),me.r.stahl,0,0,.17);{let H=new rc([F(0,0,.3),F(-.006,0,.355),F(-.05,0,.405),F(-.13,0,.415),F(-.2,0,.385),F(-.225,0,.33)]);ge(Zi,new yu(H,l?14:28,.0125,l?8:14,!1),me.r.stahl,0,0,0),ge(Zi,je(.015,.03,16),me.r.stahl,-.226,0,.318),ge(Zi,Xt(.012,.07,.012,.004,1),me.r.stahl,0,-.045,.075)}let Qi={x0:.42,x1:.92,u0:-.06,u1:1.95,d:.065},Os=Ie(Yt,"b",0,0,0);ge(Os,Vn(Xt(Qi.x1-Qi.x0,Qi.u1-Qi.u0,Qi.d,.003),"u"),me.b.nuss,(Qi.x0+Qi.x1)/2,(Qi.u0+Qi.u1)/2,sn.h+Qi.d/2+5e-4);let Fn={x:2.5,u:1.3,l:2.4,b:.98,h:.76,d:.075},ts=Ie(Yt,"b",0,0,0);ge(ts,Vn(Xt(Fn.b,Fn.l,Fn.d,.004),"u",.21),me.b.nuss,Fn.x,Fn.u,Fn.h-Fn.d/2),[-1,1].forEach(H=>ge(ts,Vn(Xt(Fn.b-.2,.075,Fn.h-Fn.d,.004),"z",.5+H*.13),me.b.nuss,Fn.x,Fn.u+H*(Fn.l/2-.32),(Fn.h-Fn.d)/2));{let J=(Te,$e,Jt,Qt,an,In,Hn,Wn,vi)=>{let ki=Jt.index?Jt.toNonIndexed():Jt;for(let Oi in ki.attributes)Oi!=="position"&&Oi!=="normal"&&Oi!=="uv"&&ki.deleteAttribute(Oi);ki.applyMatrix4(fe.compose(Ht.set(Qt,an,In),bt.setFromEuler(B.set(Hn||0,Wn||0,vi||0)),C)),Te.push(ki)},re=[],we=[];[-1,1].forEach(Te=>{J(re,0,Gt(.011,.46,10),.01,Te*.215,.011),J(re,0,je(.011,.45,10),.235,Te*.215,.235),J(re,0,Gt(.011,.45,10),.015,Te*.215,.455),J(re,0,je(.011,.47,10),-.215,Te*.215,.69,0,-.12,0)}),J(re,0,kt(.011,.43,10),-.215,0,.011),J(re,0,kt(.011,.43,10),.235,0,.011),J(we,0,Xt(.44,.43,.05,.015),.01,0,.485),J(we,0,Xt(.04,.43,.4,.015),-.235,0,.74,0,-.12,0);let Fe=zu(re,!1),Je=zu(we,!1);[[-1,-.78],[-1,0],[-1,.78],[1,-.78],[1,0],[1,.78]].forEach(Te=>{let $e=new ds;$e.position.set(Fn.x+Te[0]*(Fn.b/2+.13),-(Fn.u+Te[1]),0),$e.rotation.z=Te[0]<0?0:ks,ts.add($e),ft($e,Fe,me.b.chrom,"b"),ft($e,Je,me.b.leder,"b")})}let Ti={x:-.05,u:1.05,bx:.78,lu:1.52},Gr=Ie(Yt,"r",0,0,0),Un={x0:-4.6,x1:4.7,u0:-4.2,u1:7.7},zi=2.62,Po=[.4,1.6],xl=H=>r(-4,-.6,H);{let H=new Ji(Un.x1-Un.x0+8,20,48,80),J=H.attributes.position,re=new Float32Array(J.count*3),we=H.attributes.uv;H.translate((Un.x0+Un.x1)/2,-1.7,0);for(let Je=0;Je<J.count;Je++){let Te=J.getX(Je),$e=J.getY(Je),Jt=-$e,Qt=Math.hypot((Te-Po[0])/1.1,(Jt-Po[1])*.8),an=(.16+.84*Math.pow(1-r(1.2,7.5,Qt),1.5))*r(-8.2,-2.2,Jt)*(1-r(Un.x1+.2,Un.x1+3.5,Te))*(1-r(-Un.x0+.2,-Un.x0+3.5,-Te));re[Je*3]=an*.8,re[Je*3+1]=an*.775,re[Je*3+2]=an*.74,we.setXY(Je,(Te+.37)/3.2,($e+.11)/3.2)}H.setAttribute("color",new jt(re,3)),me.r.boden=Bn("r",new Ha({map:gn,vertexColors:!0,roughness:.62,metalness:0}),.1);let Fe=ft(Gr,H,me.r.boden,"r");Fe.castShadow=Fe.receiveShadow=!1}let xa=(H,J,re,we,Fe)=>{typeof H!="string"&&(Fe=we,we=re,re=J,J=H,H="r");let Je=N(Math.round(J*we),Math.round(re*we),($e,Jt,Qt)=>Fe($e,Jt,Qt,we)),Te=new Or({map:Je,transparent:!0,side:Bi});return Vt[H].mats.push(Te),[new Ji(J,re),Te]},_a=(H,J,re,we,Fe,Je)=>{H.save(),H.translate(J,re),H.scale(we,Fe);let Te=H.createRadialGradient(0,0,0,0,0,1);Te.addColorStop(0,"rgba(255,232,198,"+Je+")"),Te.addColorStop(.5,"rgba(255,232,198,"+(Je*.42).toFixed(3)+")"),Te.addColorStop(1,"rgba(255,232,198,0)"),H.fillStyle=Te,H.fillRect(-1,-1,2,2),H.restore()},I=(H,J,re,we,Fe,Je,Te)=>{let $e=H.createLinearGradient(J,re,we,Fe);$e.addColorStop(0,"rgba(0,0,0,"+Je+")"),$e.addColorStop(1,"rgba(0,0,0,"+Te+")"),H.fillStyle=$e,H.fillRect(0,0,H.canvas.width,H.canvas.height)},ee=Ie(Yt,"d",0,0,0),ye=l?64:128,Ee=Un.x1-Un.x0,ue=Un.u1-Un.u0;{let[H,J]=xa(Ee,zi,ye,(we,Fe,Je,Te)=>{we.fillStyle="#9a9086",we.fillRect(0,0,Fe,Je),[1,2.9,4.8,6.7].forEach($e=>_a(we,$e*Te,-.1*Te,.95*Te,2.3*Te,.5)),I(we,0,0,0,Je,0,.38),I(we,0,0,.9*Te,0,.42,0),I(we,Fe,0,Fe-.9*Te,0,.42,0),I(we,0,Je,0,Je-.35*Te,.3,0)});H.rotateX(ks/2),H.translate((Un.x0+Un.x1)/2,-Un.u1,zi/2);let re=ft(Gr,H,J,"r");re.castShadow=re.receiveShadow=!1}{let[H,J]=xa(ue,zi,ye,(we,Fe,Je,Te)=>{we.fillStyle="#8f867c",we.fillRect(0,0,Fe,Je),[.9,2.6,4.3,9.6,11].forEach(Jt=>_a(we,Fe-Jt*Te,-.1*Te,.9*Te,2.2*Te,.42)),I(we,0,0,0,Je,0,.4),I(we,Fe,0,Fe-.9*Te,0,.42,0),I(we,0,Je,0,Je-.35*Te,.3,0);let $e=we.createLinearGradient(0,0,3.6*Te,0);$e.addColorStop(0,"rgba(0,0,0,1)"),$e.addColorStop(1,"rgba(0,0,0,0)"),we.fillStyle=$e,we.fillRect(0,0,Fe,Je)});H.rotateX(ks/2),H.rotateZ(-ks/2),H.translate(Un.x0,-(Un.u0+Un.u1)/2,zi/2);let re=ft(Gr,H,J,"r");re.castShadow=re.receiveShadow=!1}{let[H,J]=xa("d",Ee,ue,l?32:64,(we,Fe,Je,Te)=>{we.fillStyle="#6f685f",we.fillRect(0,0,Fe,Je),_a(we,(Ti.x-Un.x0)*Te,(Ti.u-Un.u0)*Te,3.2*Te,3.6*Te,.34),_a(we,(Fn.x-Un.x0)*Te,(Fn.u-Un.u0)*Te,1.8*Te,1.8*Te,.22),I(we,0,0,1.1*Te,0,.3,0),I(we,Fe,0,Fe-1.1*Te,0,.3,0),I(we,0,Je,0,Je-1.1*Te,.3,0);let $e=we.createLinearGradient(0,0,0,4*Te);$e.addColorStop(0,"rgba(0,0,0,1)"),$e.addColorStop(1,"rgba(0,0,0,0)"),we.fillStyle=$e,we.fillRect(0,0,Fe,Je)});H.rotateX(ks),H.rotateZ(ks),H.scale(-1,1,1),H.translate((Un.x0+Un.x1)/2,-(Un.u0+Un.u1)/2,zi);let re=ft(ee,H,J,"d");re.material.side=Bi,re.castShadow=re.receiveShadow=!1}[-1.75,.15,2.05,3.95,5.85,Un.u1-.04].forEach(re=>ge(Gr,Xt(.09,.075,zi,.003,1),me.r.alu,Un.x1-.045,re,zi/2)),[.04,zi-.04].forEach(re=>ge(Gr,Xt(.09,Un.u1- -1.75,.08,.003,1),me.r.alu,Un.x1-.045,(-1.75+Un.u1)/2,re)),ge(Gr,Xt(.012,Un.u1- -1.75,zi,.001,1),me.r.scheibe,Un.x1-.03,(-1.75+Un.u1)/2,zi/2);{let H=zi-.02;[[-1,0],[1,0]].forEach(J=>ge(ee,Xt(.035,Ti.lu,.045,.003,1),me.d.rahmen,Ti.x+J[0]*(Ti.bx/2-.0175),Ti.u,H)),[-1,0,1].forEach(J=>ge(ee,Xt(Ti.bx-.07,.035,.045,.003,1),me.d.rahmen,Ti.x,Ti.u+J*(Ti.lu/2-.0175),H)),[-1,1].forEach(J=>ge(ee,Xt(Ti.bx-.075,Ti.lu/2-.058,.006,.001,1),me.d.feld,Ti.x,Ti.u+J*(Ti.lu/4-.0045),H+.012)),ke.position.set(Ti.x,-Ti.u,zi-.35)}[[-1.6,-.4],[-1.6,1.1],[-1.6,2.6],[-1.6,4.1],[-1.6,5.6],[1.45,-.7],[1.45,.6],[1.45,1.9],[1.45,3.2],[1.45,4.5],[3.75,-.4],[3.75,1.3],[3.75,3],[3.75,4.7],[-2.4,7.1],[-.5,7.1],[1.4,7.1],[3.3,7.1],[-.05,3.6],[-.05,5.2]].forEach(H=>{ge(ee,je(.04,.004,20),me.d.spot,H[0],H[1],zi-.004),ge(ee,new _u(.046,.006,6,24),me.d.rahmen,H[0],H[1],zi-.004)}),ge(ee,je(.004,zi-1.62-.3,6),me.d.kabel,Fn.x,Fn.u,(zi+1.62+.3)/2),ge(ee,je(.05,.03,16),me.d.kupfer,Fn.x,Fn.u,zi-.015),[[.07,.17,.3],[.12,.235,.21],[.15,.255,.12],[.14,.225,.03],[.1,.17,-.05]].forEach(J=>{let re=new yo(J[0],J[1],.12,l?18:30,1,!0).rotateX(ks/2);ge(ee,re,me.d.kupfer,Fn.x,Fn.u,1.62+J[2])}),ge(ee,new bo(.06,16,10),me.d.birne,Fn.x,Fn.u,1.62+.08),me.d.kupfer.side=Bi,xe.position.set(Fn.x,-Fn.u,1.62-.12),wt(),jn.traverse(H=>{H.isMesh&&(H.material===me.p.becken||H.material===me.p.dunkel)&&(H.renderOrder=47)});let Mt=me.p.keramik.clone();Mt.clippingPlanes=[],Mt.opacity=0,Mt.transparent=!0,zt(Mt);let ot=new On(Xt(Xe.x1-Xe.x0+.004,Xe.u1-Xe.u0+.004,sn.platte,.001,1).translate((Xe.x0+Xe.x1)/2,-(Xe.u0+Xe.u1)/2,sn.h-sn.platte/2+6e-4),Mt);ot.renderOrder=46.5,ot.visible=!1,Yt.add(ot),Yt.traverse(H=>{let J=H;for(;J&&J!==Gr&&J!==ee;)J=J.parent;J&&H.isMesh&&(H.castShadow=!1)});let Ze=[[0,1.6,2.5,4.9,"k"],[(Qi.x0+Qi.x1)/2+.15,.95,.9,2.6,"t"],[Fn.x,Fn.u,2.6,3.9,"ti"]].map(H=>{let J=new On(new Ji(H[2],H[3]),new Or({map:Oe,transparent:!0,depthWrite:!1,color:0,opacity:0}));return J.position.set(H[0],-H[1],.004),J.renderOrder=41,J.userData.art=H[4],Yt.add(J),J}),He=l?700:2200,ln=new Float32Array(He*6),It=new Float32Array(He*2*4);for(let H=0;H<He;H++){let J=(q()-.5)*(sn.t-.03),re=q()*sn.l,we=.6+q()*1.6,Fe=.06+q()*.3,Je=q();ln.set([J,-re,0,J,-re,0],H*6),It.set([0,we,Fe,Je,1,we,Fe,Je],H*8)}let yn=new ai;yn.setAttribute("position",new jt(ln,3)),yn.setAttribute("aF",new jt(It,4));let Zn={uMorph:qt.uMorph,uAn:{value:0},uFarben:{value:Re},uZ:{value:sn.h}},di=new Fs(yn,new Pn({transparent:!0,blending:As,depthWrite:!1,depthTest:!0,uniforms:Zn,vertexShader:`attribute vec4 aF; uniform float uMorph, uAn, uZ; uniform sampler2D uFarben; varying vec3 vC;
        float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main() { vec2 q = vec2(position.x, -position.y); float feld = q.y + (n1(q * vec2(4.2, 1.9)) - .5) * .62 + (n1(q * 15.0 + 7.3) - .5) * .2;
          float d = uMorph - feld, an = smoothstep(0.0, .04, d) * exp(-d / (.45 + .5 * aF.w)) * uAn;
          float weg = d * aF.y + d * d * .9, kopf = q.y + weg, laenge = aF.z * (.3 + 1.6 * min(d, 1.0)), u = kopf - (1.0 - aF.x) * laenge;
          vec3 p = vec3(position.x, -u, uZ + .006 + .05 * aF.w * smoothstep(0.0, .8, d) * (1.0 - aF.x));
          vC = texture2D(uFarben, vec2(clamp((position.x + ${(sn.t/2).toFixed(3)}) / ${sn.t.toFixed(3)}, .02, .98), .5)).rgb * mix(1.0, .25, 1.0 - aF.x) * an * 2.4 + vec3(.9, .85, .8) * aF.x * an * .9;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(d > 0.0 ? p : vec3(0.0), 1.0); }`,fragmentShader:"varying vec3 vC; void main() { gl_FragColor = vec4(clamp(vC, 0.0, 20.0), 1.0); }"}));di.renderOrder=47,di.frustumCulled=!1,di.visible=!1,Yt.add(di);let ci=new ai;ci.setAttribute("position",new jt(new Float32Array(18),3));let Gn=new Fs(ci,new nc({color:16777215,transparent:!0,opacity:0,blending:As,depthWrite:!1,depthTest:!1}));Gn.renderOrder=48,Gn.frustumCulled=!1,Yt.add(Gn);let en=document.querySelector("main.lw"),gi=(H,J,re)=>{let we=document.createElement(H);return we.className=J,we.setAttribute("aria-hidden","true"),we.innerHTML=re,en&&en.appendChild(we),we},oi=gi("p","kr-schild","<i></i>"+(x.schild||"F\xFCr "+(p.name||"euch")+" inszeniert")),Wr=gi("p","kr-hinweis","<i></i>"+(x.hinweis||"Scrollen: Die K\xFCche entsteht")),Hs=gi("p","kr-mass","<b>0,00 m</b><span>"+(x.mass||"Breite der Insel")+"</span>"),Gi=Hs.querySelector("b"),Vs="",zn=a(),Mi=a(),Ci=a(),Pi=a(),rr=new Ni,ya=new Ni,Cs=new yi,qa=1.78,Ma={zu:"aus",wirbel:-1},Fi=-1,Ir=-1,Hu=-1;["r","b"].forEach(H=>Vt[H].mats.forEach(J=>{J.userData.env0=J.envMapIntensity,J.userData.gemalt=!!(J.isMeshBasicMaterial&&J.map)}));let Fd=a(),_c=a(),sr=a(),Ft=a(),ms=a();function Io(H,J){let re=Vt[H];if(J===re.wert)return;re.wert=J,re.mats.forEach(Fe=>{Fe.opacity=J});let we=J>.001&&J<.999;re.vor.forEach(Fe=>{Fe.visible=we}),re.koerper.forEach(Fe=>{Fe.visible=J>.001})}let gs=H=>H*H*(3-2*H);return{groesse(H){qa=H},bild(H){let J=H.t,re=J*fm,we=re>.45&&J<.9995;Yt.visible=we;let Fe=gs(P(bi.an,re)),Je=Fe*(1-gs(P(bi.raus,re))),Te=1-P(bi.fort,re),$e=1;if(H.ton&&H.ton.ereignis){let Yi=re<=.13||re>bi.dunkel[1]?"aus":re<5.4?"ruhe":re<6.3?"wirbel":re<6.48?"stopp":"finale",xi=Math.round(s((re-5.4)/.9,0,1)*16)/16;xi!==Ma.wirbel&&(Ma.wirbel=xi,H.ton.ereignis("station-wirbel",xi)),Yi!==Ma.zu&&(Ma.zu=Yi,H.ton.ereignis("station",Yi))}if(oi.style.opacity=(r(2,2.4,re)*(1-r(9.3,9.6,re))).toFixed(3),!we){Hs.style.opacity=0,Wr.style.opacity=0;return}let Jt=H.front-A,Qt=P(bi.morph,re),an=Qt>=1?1:0;At.constant=1e6,ht.constant=1e6;let In=re<bi.stein[1]+.4;qt.uMorphAn.value=In||Qt>0?1:0,qt.uMorphDir.value=In?-1:1,qt.uMorph.value=In?Jt-.75+1.5*r(bi.stein[1]-.1,bi.stein[1]+.38,re):X(-.6,sn.l+.75,Qt),Zn.uAn.value=Qt>0?1-r(.85,1,Qt):0,di.visible=Qt>0&&Qt<1,Io("p",1-an),Ge.uVorn.value=Jt,Ge.uAn.value=1-r(2.7,3.3,re),Ge.uHinten.value=-9,Ge.uAn2.value=0,Ge.uAn3.value=0,dt.visible=!1;let Hn=P(bi.raum,re)*Te;Io("r",Hn);let Wn=1-.985*P(bi.dunkel,re);Wn!==Hu&&(Hu=Wn,["r","b","d"].forEach(Yi=>Vt[Yi].mats.forEach(xi=>{xi.userData.gemalt?xi.color.setScalar(Wn):xi.userData.env0!=null&&xi.envMap&&(xi.envMapIntensity=xi.userData.env0*Wn)}))),mt.material.opacity=.8*(1-an);let vi=r(9.95,10.2,re)*(1-an);ot.visible=vi>.001,Mt.opacity=vi;let ki=P(bi.hub,re),Oi=H.dt>.25||Fi<0?1:1-Math.exp(-H.dt*6);Fi=Fi<0?ki:Fi+(ki-Fi)*Oi;let Tr=(sn.h-sn.platte)*(1-Fi)-.004*Fi;k.constant=-(y+Tr),Ut.visible=Hn>.001&&Fi>.002&&re<bi.fort[0];let mr=r(0,.06,Fi)*(1-r(.93,.995,Fi))*Hn;es.visible=mr>.001,es.position.z=Tr,es.material.color.setRGB(2.4*mr,2.1*mr,1.6*mr);let yc=gs(P(bi.hahn,re));Zi.scale.z=Math.max(.001,yc),Zi.visible=yc>.002&&Hn>.001&&re<bi.fort[0],va.forEach(Yi=>{let xi=(re-bi.zug[0])/(bi.zug[1]-bi.zug[0])*1.75-Yi.nr*.25,ta=gs(s(xi/.38,0,1))*(1-gs(s((xi-.62)/.38,0,1)));Yi.g.position.x=Yi.x0-.3*ta});let Ar=P(bi.raum,re)*(1-P(bi.dunkel,re)),Lo=(l?1.25:1.7)*Ar;me.d.feld.color.setRGB(Lo,Lo*.93,Lo*.8),me.d.spot.color.setRGB(2*Ar,1.75*Ar,1.35*Ar),ke.intensity=14*Ar*r(2.45,2.15,t.position.z-y),G.intensity=2.3*(.25+.75*Ar)*(.35+.65*Wn),pe.intensity=.7*Wn,_e.intensity=.75*Ar+.12*$e,me.d.birne.color.setRGB(3*Ar,2.2*Ar,1.3*Ar);let Xa=P(bi.theke,re),Za=H.dt>.25||Ir<0?1:1-Math.exp(-H.dt*6);Ir=Ir<0?Xa:Ir+(Xa-Ir)*Za;let Do=gs(Ir),Fo=P(bi.tisch,re);Os.position.x=(1-Do)*1.5,Os.visible=Ir>.002&&re<bi.fort[0],ts.visible=Fo>.002&&re<bi.fort[0],ts.position.z=-(1-gs(Fo))*0,Io("b",Math.min(r(0,.35,Ir),1)*Te),xe.intensity=4*Ar,Ze.forEach(Yi=>{let xi=Yi.userData.art;Yi.material.opacity=(xi==="k"?gs(Fi)*.62:xi==="t"?Do*.32:gs(Fo)*.5)*Hn,xi==="t"&&(Yi.position.x=(Qi.x0+Qi.x1)/2+.15+(1-Do)*1.5)}),G.target.position.set(o,-A-1.6,y+.6),G.position.copy(G.target.position).addScaledVector(he,14),yt&&(G.shadow.needsUpdate=!0);let Ya=s(Jt*sn.l/hm,0,sn.l),_l=ci.attributes.position.array,Ps=-le-.012,ba=sn.h+.004;_l.set([Ps,0,ba,Ps,-Ya,ba,Ps-.1,0,ba,Ps+.1,0,ba,Ps-.1,-Ya,ba,Ps+.1,-Ya,ba]),ci.attributes.position.needsUpdate=!0;let Gs=r(bi.stein[0]+.1,bi.stein[0]+.3,re)*(1-r(3.3,3.6,re));Gn.material.opacity=Gs*.8;let vs=(Ya/sn.l*(x.breite||3.2)).toFixed(2).replace(".",",")+" m";vs!==Vs&&(Vs=vs,Gi.textContent=vs),Hs.style.opacity=Gs.toFixed(3),Wr.style.opacity=(r(3.3,3.6,re)*(1-r(5,5.4,re))).toFixed(3);let xs=qa<1,Is=W[0](re)*Ro,Vu=W[1](re)*Ro,Ud=1-r(1.5,2.7,re)+r(11.85,12.4,re),Ka=W[2](re)*(xs?1.08:1),Gu=-Math.sin(Vu),Uo=Math.cos(Vu);Mi.set(o+W[3](re),-A-X(W[4](re),Jt+.16,s(Ud,0,1)),y+W[5](re)-(xs?.14*r(80*Ro,55*Ro,Is):0)),zn.set(Mi.x+Ka*Gu*Math.cos(Is)+H.zx*.22*(1-r(80*Ro,95*Ro,Is)),Mi.y-Ka*Uo*Math.cos(Is),Mi.z+Ka*Math.sin(Is)-H.zy*.1*(1-r(80*Ro,95*Ro,Is))),Ci.set(-Gu*Math.sin(Is),Uo*Math.sin(Is),Math.cos(Is)),v&&(zn.set(o+v[0],-A-v[1],y+v[2]),Mi.set(o+v[3],-A-v[4],y+v[5]),Ci.set(0,0,1));let yl=r(2.45,2.15,zn.z-y)*Te;if(Io("d",P(bi.raum,re)*yl),Je>0&&(Cs.lookAt(zn,Mi,Ci),ya.setFromRotationMatrix(Cs),Pi.copy(t.position),rr.copy(t.quaternion),t.position.copy(Pi).lerp(zn,Je),t.quaternion.copy(rr).slerp(ya,Je),_&&_.has("kdebug"))){let Yi=F(0,0,-1).applyQuaternion(t.quaternion),xi=F(0,1,0).applyQuaternion(t.quaternion),ta=t.position;window.__kern={h:+re.toFixed(3),p:[ta.x-o,-ta.y-A,ta.z-y].map(na=>+na.toFixed(3)),f:[Yi.x,-Yi.y,Yi.z].map(na=>+na.toFixed(3)),u:[xi.x,-xi.y,xi.z].map(na=>+na.toFixed(3)),an:+Je.toFixed(3)}}}}}};(function(){"use strict";let i=document.documentElement,e=document.querySelector(".lw");if(!e)return;let t=e.querySelector("canvas"),n=new URLSearchParams(location.search),r=e.getAttribute("data-lw-konzept")||"",s=e.getAttribute("data-lw-klang")||"o",a=/^s[2-5]$/.test(s);function o(c){i.classList.remove("lw-3d"),i.setAttribute("data-lw-ohne",c)}if(i.classList.contains("ruhig")){o("ruhig");return}let u=null;try{u=document.createElement("canvas").getContext("webgl2")}catch{}if(!u){o("kein-webgl2");return}i.classList.add("lw-3d");let l=matchMedia("(max-width: 860px), (pointer: coarse)").matches||n.has("leicht"),p=Z,g=(c,M,w)=>new p(c,M,w),_=Math.PI*2,x=(c,M,w)=>Math.min(w,Math.max(M,c)),v=(c,M,w)=>{let f=x((w-c)/(M-c),0,1);return f*f*(3-2*f)},A=(()=>{let c=20261203;return()=>(c=c*1664525+1013904223>>>0,c/4294967296)})(),E=()=>{let c=0;for(let M=0;M<4;M++)c+=A();return(c-2)*.87},y=[[1,.06,.04],[1,.36,.02],[1,.8,.05],[.08,1,.28],[.42,.84,1],[.12,.2,1],[.56,.1,1]].map(c=>new dn().setRGB(c[0],c[1],c[2],Hi));function X(c,M){c=x(c,0,1)*6;let w=Math.min(5,Math.floor(c));return(M||new dn).copy(y[w]).lerp(y[w+1],c-w)}Object.keys(wr.spektrum||{}).forEach(function(c){let M=wr.spektrum[c],w=new dn().setStyle(M[0],Hi),f={};w.getRGB(f,Hi);let L=Math.max(f.r,f.g,f.b,.001);w.setRGB(f.r/L,f.g/L,f.b/L,Hi),y[+c]&&y[+c].lerp(w,x(+M[1],0,1))});let F=new dn(1,.97,.92),P=c=>1.47+.15*c,te=1.05,W={x:0,z:.34};function Q(c){let M=[];for(let w=0;w<3;w++){let f=c+w*_/3;M.push([W.x+te*Math.cos(f),W.z+te*Math.sin(f)])}return M}function q(c,M,w,f,L,Y){let K=-(c*w+M*f),ce=L/Y,ne=1-ce*ce*(1-K*K);if(ne<0)return null;let Ae=ce*K-Math.sqrt(ne);return[ce*c+Ae*w,ce*M+Ae*f]}function N(c,M){let w=Q(c),f=-50,L=0,Y=1,K=0,ce=!1,ne=[];for(let Ae=0;Ae<6;Ae++){let de=null;for(let ve=0;ve<3;ve++){let qe=w[ve],We=w[(ve+1)%3],it=We[0]-qe[0],et=We[1]-qe[1],Ce=Y*et-K*it;if(Math.abs(Ce)<1e-9)continue;let pt=((qe[0]-f)*et-(qe[1]-L)*it)/Ce,Ln=((qe[0]-f)*K-(qe[1]-L)*Y)/Ce;if(pt>1e-6&&Ln>=0&&Ln<=1&&(!de||pt<de.t)){let Nt=et,ut=-it,_t=Math.hypot(Nt,ut);Nt/=_t,ut/=_t;let Ot=(qe[0]+We[0])/2-W.x,Tt=(qe[1]+We[1])/2-W.z;Nt*Ot+ut*Tt<0&&(Nt=-Nt,ut=-ut),de={t:pt,nx:Nt,nz:ut,s:Ln,k:ve}}}if(!de)return null;if(f+=Y*de.t,L+=K*de.t,ne.push([f,L,de.s,de.k]),ce){let ve=q(Y,K,-de.nx,-de.nz,M,1);if(ve)return{ein:ne[0],aus:[f,L],d:ve};let qe=Y*de.nx+K*de.nz;Y-=2*qe*de.nx,K-=2*qe*de.nz}else{let ve=q(Y,K,de.nx,de.nz,1,M);if(!ve)return null;Y=ve[0],K=ve[1],ce=!0}}return null}let D=0,j=9;for(let c=-Math.PI;c<Math.PI;c+=.002){let M=N(c,P(.5));if(!M)continue;let w=Math.atan2(M.d[1],M.d[0]);w>.2&&w<j&&M.ein[2]>.3&&M.ein[2]<.7&&(j=w,D=c)}let G={auftakt:.04,funke:[.046,.085],geburt:[.078,.108],ideen:[.089,.172],ring:[.1745,.1815],eng:[.1835,.197],zuend:.197,schuss:.209,loesungen:.2165,linie:.286,eintritt:.354,bruch:.36,faecher:.418,lenken:[.44,.525],bahnen:wr.konzept?.578:.59,werk1:[.63,.655,.715],andere:.74,werk2:[.778,.8,.855],schluss:.93},pe=c=>x((c-G.geburt[0])/(G.geburt[1]-G.geburt[0]),0,1),_e=G.bruch,ke=G.ideen[1]+8e-4,xe={funke:"eine erste Idee",ideen:["","","",""],fest:["Ein <em>Auftritt</em>, der h\xE4ngen bleibt.","Man soll sofort sehen: Das sind <em>wir</em>.","Unsere <em>Geschichte</em> erz\xE4hlen.","Unsere <em>Werte</em> sp\xFCrbar machen.","<em>Qualit\xE4t</em>, die man sp\xFCrt.","Am liebsten mit <em>Film</em>.","Echte <em>Bilder</em> statt Stockfotos.","Unser Produkt von <em>allen Seiten</em> zeigen.","Die Seite soll <em>lebendig</em> wirken.","Man soll uns auch <em>h\xF6ren</em>.","Auf dem <em>Handy</em> genauso stark.","Anfragen muss <em>ganz einfach</em> sein."],versteckt:["Nicht wie alle anderen.","Ein bisschen <em>Wow</em>, aber mit Stil.","Edel, aber nicht steif.","Gro\xDFe <em>Bilder</em>, die wirken.","Ein Gef\xFChl wie bei uns <em>vor Ort</em>.","Mehr <em>Anfragen</em>, weniger Erkl\xE4ren.","Die richtigen <em>Bewerber</em> finden.","<em>Termine</em> mit einem Klick.","Zeigen, wof\xFCr wir <em>stehen</em>.","Modern, ohne <em>kalt</em> zu wirken.","Weniger Text, mehr <em>Gef\xFChl</em>.","Hochwertig, ohne zu protzen.","Ein <em>Erlebnis</em>, kein Prospekt.","Unsere <em>Arbeit</em> soll f\xFCr sich sprechen.","Lust machen, uns <em>kennenzulernen</em>.","Die <em>Leidenschaft</em> sp\xFCrbar machen.","Einfach, aber <em>besonders</em>.","Etwas, das man <em>weitererz\xE4hlt</em>.","Zeigen, was wir <em>k\xF6nnen</em>.","Uns <em>entlasten</em>.","Man soll uns sofort <em>erkennen</em>.","Endlich <em>zeitgem\xE4\xDF</em>.","Ein <em>Wow</em> beim ersten Blick.","Seri\xF6s, aber nicht <em>langweilig</em>.","Endlich so gut wie unsere <em>Arbeit</em>.","<em>Neugierig</em> machen.","Warm und <em>einladend</em>.","Leicht und <em>verspielt</em>.","Edel und <em>zur\xFCckhaltend</em>.","Ein Ort zum <em>St\xF6bern</em>.","Wie ein <em>Besuch</em> bei uns.","Unsere <em>Projekte</em> gro\xDF zeigen.","Echte <em>Menschen</em> statt Models.","Unsere Geschichte in <em>Bildern</em>.","Mehr Anfragen von den <em>Richtigen</em>.","Weniger Telefon, mehr <em>online</em>.","Neue <em>Zielgruppen</em> erreichen.","<em>Junge</em> Leute ansprechen.","<em>Fachkr\xE4fte</em> begeistern.","Alles auf einen <em>Blick</em>.","Wir wollen <em>anders</em> sein.","Die beste Website der <em>Branche</em>.","Ein Auftritt f\xFCr die n\xE4chsten <em>Jahre</em>.","Die <em>Konkurrenz</em> soll staunen.","Einfach <em>besser</em> als vorher.","Ein Auftritt, der <em>T\xFCren</em> \xF6ffnet."],linie:["Ein Film statt eines Fotos ganz oben.","Ein Fotoshooting bei euch vor Ort.","Euer Produkt in 3D zum Drehen.","Eure Geschichte als Zeitleiste.","Inhalte, die beim Scrollen weich einblenden.","Ein eigener Klang f\xFCr eure Marke.","F\xFCrs Handy optimiert.","Ein Anfrage-Knopf auf jeder Seite."],farben:[["Botschaft","was ihr sagen wollt"],["Geschichte","woher ihr kommt"],["Bildsprache","wie man euch sieht"],["Erlebnis","was man bei euch erlebt"],["Gef\xFChl","wie es sich anf\xFChlt"],["Wirkung","was bei anderen ankommt"],["Ziel","wohin es f\xFChrt"]]};if(wr.worte){let c=wr.worte;c.funke&&(xe.funke=c.funke),c.fest&&c.fest.length&&(xe.fest=c.fest),c.linie&&c.linie.length===8&&(xe.linie=c.linie),c.versteckt&&c.versteckt.length&&(xe.versteckt=c.versteckt.concat(xe.versteckt.slice(0,c.allgemeineDazu||0)))}let nt=wr.konzept&&wr.konzept.length===7?wr.konzept:null,he=7,yt=l?.4:.25,ht=Dd&&Dd.baue?Dd:null,At=.875,Vt=ht?ht.weg*100/1400:0,Bn=1+Vt,be=c=>c>At?c+Vt:c,ct=c=>c<=At?c:c<=At+Vt?At:c-Vt,Bt=c=>Vt?x((c-At)/Vt,0,1):0,vt=c=>/^s3:/.test(c)?At+parseFloat(c.slice(3))*Vt:be(+c),Pt=-22,bn=[28,45],gn=60,Qn=ht?ht.laenge:0,Oe=gn+Qn,me=-18.5,k=-4.6,qt=-8.6,at=3.6,zt=1.1,xt=c=>at*(1-.93*v(qt,k,c)),Ht=Pt+.8,bt=me-.75,B=bt+.3,C=2.6,fe=8,Ie=1.26,ge=l?1.4:1.9,ze=.55,$t=B+C+2.45,ft=c=>$t+c*Ie,wt=8.6,Xt=1,je=.35,kt=1.5,Gt=9.4,vn=1,St=Gt+(he-1)*vn,Vn=c=>wt+(c-3)*Xt,Yt=c=>kt*(c-3)*(c-3)/9,jn=c=>2*kt*(c-3)/(9*Xt),le=c=>Gt+c*vn,Xe=Math.ceil(Oe/yt)+1,Re=Math.ceil((St+2)/yt)+1,Ge=c=>c/(he-1),dt=[];for(let c=0;c<he;c++)dt.push(N(D,P(Ge(c))));let mt=dt[0].ein[0],Ut=[{s:bn[0],b:5.2,h:3.25,u:.05,leit:0,leitText:wr.leit&&wr.leit[0]||"vom Entwurf bis zum Zuhause aus einer Hand",name:wr.werkNamen&&wr.werkNamen[0]||"Engelshove Bau",url:"https://www.engelshove.de/"},{s:bn[1],b:5.4,h:5.4*9/16,u:.5,leit:4,leitText:wr.leit&&wr.leit[1]||"die Freude am Spiel",name:"Golfclub Euregio",url:"https://www.golfclub-euregio.de/?ton=an"}];Ut.forEach(c=>{c.oben_s=c.s-c.h/2,c.unten_s=c.s+c.h/2,c.farbe=X(c.u)});let ni=Ut[1].unten_s+5,fi=Ut.slice(),cn=ht?{s:ni+(ht.zone[0]+ht.zone[1])/2,b:ht.breite,h:ht.zone[1]-ht.zone[0],oben_s:ni+ht.zone[0],unten_s:ni+ht.zone[1],leit:ht.leit,leitText:wr.station&&wr.station.leitText||""}:null;cn&&fi.push(cn);let wi=new Float32Array(he),pr=l?St+1.05:St+(nt?2.3:.15);function Co(c,M,w){let f=fi[c];return M!==f.leit?0:c===fi.length-1?1-v(f.unten_s+.6,f.unten_s+3,w):1}let va=g(),es=g(),Zi=[0,0,0,0];function Qi(c,M,w){let f=M.d[1]/M.d[0],L=M.aus[1],Y=M.aus[0],K=Vn(c),ce=le(c),ne=2*(Y+(K-L)/f)-ce,Ae=Math.max(ce-ne,.5),de=x((w-ne)/Ae,0,1);return w<=ne?(Zi[0]=L+f*(w-Y),Zi[1]=f):w>=ce?(Zi[0]=K,Zi[1]=0):(Zi[0]=L+f*(ne-Y)+f*(w-ne-Ae*de*de*de*(1-.5*de)),Zi[1]=f*(1-de*de*(3-2*de))),Zi[2]=de,Zi[3]=Yt(c)*v(ne,ce+1.5,w),Zi}function Os(c,M,w,f,L){let Y=w[c],K=v(1.5,6,M),ce=(Y.aus[0]+Y.d[0]*M)*(1-K)+M*K,ne=Qi(c,Y,ce),Ae=ne[0],de=ne[1],ve=ne[2],qe=ne[3],We=c===3?0:qe/Yt(c);f.set(Ae,-ce,qe),L.set(1,de,jn(c)*We+.42*Math.sin(Math.PI*ve)).normalize();let it=c<he-1?c+1:c-1;ne=Qi(it,w[it],ce);let et=Math.max(.012,Math.hypot(ne[0]-Ae,ne[3]-qe)/Math.sqrt(1+de*de)*.52),Ce=Math.min(et,je)*(1+(c===Ut[0].leit?.78:.55)*wi[c]*v(Gt-1.2,Gt-.2,M)),pt=1-v(.8,1.15,et/je);for(let ut=0;ut<fi.length;ut++){let _t=fi[ut],Ot=ut===fi.length-1;if(M<_t.oben_s-7||!Ot&&M>_t.unten_s+6.4)continue;let Tt=v(_t.oben_s-7,_t.oben_s-.8,M)*(Ot?1:1-v(_t.unten_s+.8,_t.unten_s+6.4,M)),Me=0,pn=0;for(let Nn=0;Nn<he;Nn++){let Ke=1+1.4*Co(ut,Nn,M);Me+=Ke,Nn<c&&(pn+=Ke)}let Ct=1+1.4*Co(ut,c,M);va.set(wt+((pn+Ct/2)/Me-.5)*_t.b,-M,-.06),f.lerp(va,Tt),es.set(1,0,0),L.lerp(es,Tt).normalize(),Ce+=(Ct/Me*_t.b/2*1.02-Ce)*Tt,pt=Math.max(pt,Tt)}let Ln=fi[fi.length-1].unten_s+.8,Nt=x((M-Ln)/(Oe-.15-Ln),0,1);return Nt>0&&(f.x+=(wt-f.x)*Nt,f.z*=1-Nt,Ce=Math.max(.012,Ce*(1-Nt)*(1+1.8*Nt))),[Ce,pt]}let Fn=new Float32Array(Xe*he*4),ts=new Float32Array(Xe*he*4),Ti=g(),Gr=g(),Un=dt;function zi(c,M){Un=c;for(let w=0;w<he;w++)for(let f=0;f<M;f++){let L=Os(w,f*yt,c,Ti,Gr),Y=(w*Xe+f)*4;Fn[Y]=Ti.x,Fn[Y+1]=Ti.y,Fn[Y+2]=Ti.z,Fn[Y+3]=L[0],ts[Y]=Gr.x,ts[Y+1]=Gr.y,ts[Y+2]=Gr.z,ts[Y+3]=L[1]}}zi(dt,Xe);function Po(c){let M=new ec(c,Xe,he,ps,Ns);return M.minFilter=M.magFilter=kr,M.needsUpdate=!0,M}let xl=Po(Fn),xa=Po(ts),_a=!1;function I(c,M){let[w,f]=Ut,L=cn,Y=1-Math.exp(-M*7),K=[v(pr,pr+.6,c)*(1-v(w.unten_s+2,w.unten_s+4,c)),v(w.unten_s+5.15,w.unten_s+5.75,c)*(1-v(f.unten_s+2,f.unten_s+4,c))];L&&K.push(v(f.unten_s+5.15,f.unten_s+5.75,c)*(1-v(L.unten_s+2,L.unten_s+4,c)));let ce=!1,ne=new Float32Array(he);fi.forEach((Ae,de)=>{ne[Ae.leit]=Math.max(ne[Ae.leit],K[de])}),fi.map(Ae=>Ae.leit).filter((Ae,de,ve)=>ve.indexOf(Ae)===de).forEach(Ae=>{let de=wi[Ae]+(ne[Ae]-wi[Ae])*Y;Math.abs(ne[Ae]-de)<.002&&(de=ne[Ae]),de!==wi[Ae]&&(wi[Ae]=de,ce=!0)}),He.uLeitA.value=wi[w.leit],He.uLeitB.value=wi[f.leit],He.uLeitC.value=L&&L.leit!==w.leit&&L.leit!==f.leit?wi[L.leit]:0,(ce||!_a)&&(_a=!0,zi(Un,Xe),xl.needsUpdate=!0,xa.needsUpdate=!0)}let ee=new Ed({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),ye=window.devicePixelRatio||1,Ee=Math.min(ye,l?1.5:2),ue=Math.min(ye,l?1:1.25),tt=(function(){let c=[Ee];[1.5,1.25,1].forEach(f=>{f<c[c.length-1]-.01&&f>=ue-.01&&c.push(f)});let M=c.map(f=>({pr:f,schein:1,menge:1})),w=c[c.length-1];return M.push({pr:w,schein:.62,menge:1},{pr:w,schein:.62,menge:.55}),M})(),Mt=1;ee.setPixelRatio(tt[0].pr),ee.setClearColor(0,1);let ot=new tl,Ze=new Pr(45,1,.05,300),He={uFront:{value:Pt},uZeit:{value:0},uMaus:{value:new lt(9,9)},uSeit:{value:1},uMausAn:{value:0},uTanH:{value:.41},uSp:{value:y},tC:{value:xl},tB:{value:xa},uWelle0:{value:new ti(0,0,0,-99)},uWelle1:{value:new ti(0,0,0,-99)},uPuls:{value:0},uZug:{value:0},uRadK:{value:1},uBildPx:{value:810},uFokus:{value:6},uLeitA:{value:0},uLeitB:{value:0},uLeitC:{value:0},uFunkeL:{value:new ti(0,22,0,0)},uStrahlL:{value:new ti(0,0,0,0)},uRingL:{value:new ti(0,0,0,1)},uRingHell:{value:0},uFluss:{value:0},uNebel:{value:1},uMenge:{value:1}},ln=(c,M)=>{let w={};return c.forEach(f=>{w[f]=He[f]}),Object.assign(w,M||{})},It={blending:As,depthWrite:!1,depthTest:!1,transparent:!0},yn=`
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
      return d / max(l, .05) * ring; }`,di=`
    uniform float uBildPx; uniform float uFokus; varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktFlaeche(float d, float tief, float u, float hof) {        /* hof = wie weit der Schein reicht (in Kernradien; schwache Punkte brauchen weniger Fl\xE4che) */
      float s = uBildPx / 810.0;
      vKern = clamp(d * .19, .9 * max(s, 1.0), 2.4 * s);   /* O3: der Kern ist nie schmaler als 0,9 Ger\xE4tepixel (vorher .75): Ein feiner Punkt flimmert nicht und wird kein Klecks, er wird nur blasser */
      vCoc = min(uBildPx * .065 * u * max(0.0, 1.0 / max(tief, .3) - 1.0 / max(uFokus, 1.0)), 40.0 * s);   /* O3: Unsch\xE4rfekreise h\xF6chstens 40 statt 64 Bildpunkte im Radius */
      vRs = vKern * hof + 1.5; vR = max(vRs, vCoc + 2.0); gl_PointSize = 2.0 * vR;
      return max(1.2 * s * s, .1555 * d * d) / (9.9 * vKern * vKern); }`,ci=`
    varying float vR; varying float vRs; varying float vKern; varying float vCoc;
    float punktLicht() {
      float px = length(gl_PointCoord - .5) * 2.0 * vR; if (px >= vR) return -1.0;
      float k = vKern, rs = vRs;
      float scharf = (exp(-.5 * px * px / (k * k)) + .1 * exp(-px / (2.4 * k))) * (1.0 - smoothstep(rs * .7, rs, px));
      float c = max(vCoc, k), w = smoothstep(1.4, 4.0, vCoc / k);
      /* O3: eine gleichm\xE4\xDFige Scheibe mit weichem Rand und einem Hauch hellerem Saum, wie durch ein Objektiv (vorher ein Kegel: graue, matschige Flecken); gleiche Lichtmenge */
      float b = (1.0 - smoothstep(c * .45, c, px)) * (.85 + .15 * smoothstep(c * .2, c * .7, px)), unscharf = b * 3.6 * k * k / (c * c);
      return mix(scharf, unscharf, w); }`,Gn=`
    uniform sampler2D tC; uniform sampler2D tB;
    const float REIHEN = ${Xe}.0; const float NB = ${he}.0; const float DS = ${yt.toFixed(3)};
    vec4 hol(sampler2D t, float s, float i) { float x = clamp(s / DS, 0.0, REIHEN - 1.001); float x0 = floor(x); float v = (i + .5) / NB;
      return mix(texture2D(t, vec2((x0 + .5) / REIHEN, v)), texture2D(t, vec2((x0 + 1.5) / REIHEN, v)), x - x0); }
    vec3 bandPunkt(float s, float i, float u, out vec3 nrm, out float frei) {
      vec4 c = hol(tC, s, i); vec4 b = hol(tB, s, i); vec3 t = normalize(hol(tC, s + DS, i).xyz - hol(tC, s - DS, i).xyz + vec3(0., -1e-5, 0.));
      vec3 B = normalize(b.xyz); nrm = normalize(cross(B, t)); frei = 1.0 - b.w;
      return c.xyz + B * u * c.w; }                                     /* die B\xE4nder stehen fest: Im Stillstand flie\xDFt nur das Licht in ihnen */
    uniform float uLeitA; uniform float uLeitB; uniform float uLeitC;           /* H 07.12.: auch das Leuchten des Leitpfeilers h\xE4ngt am Stand des Lichts, nicht am Ort im Band */
    float leit(float s, float i) { return ((1.0 - step(.5, abs(i - ${Ut[0].leit}.0))) * uLeitA + (1.0 - step(.5, abs(i - ${Ut[1].leit}.0))) * uLeitB + (1.0 - step(.5, abs(i - ${cn?cn.leit:99}.0))) * uLeitC) * smoothstep(${(Gt-1.2).toFixed(2)}, ${(Gt-.2).toFixed(2)}, s); }
    float leitZone(float s) { return (uLeitA + uLeitB + uLeitC) * smoothstep(${(Gt-1.2).toFixed(2)}, ${(Gt-.2).toFixed(2)}, s); }`;(function(){let c=he*Xe*2,M=new Float32Array(c),w=new Float32Array(c),f=new Float32Array(c),L=[];for(let Nt=0,ut=0;Nt<he;Nt++)for(let _t=0;_t<Xe;_t++)for(let Ot=0;Ot<2;Ot++,ut++)M[ut]=_t*yt,w[ut]=Ot?1:-1,f[ut]=Nt;for(let Nt=0;Nt<he;Nt++)for(let ut=0;ut<Xe-1;ut++){let _t=(Nt*Xe+ut)*2;L.push(_t,_t+1,_t+2,_t+1,_t+3,_t+2)}let Y=new ai;Y.setAttribute("position",new jt(new Float32Array(c*3),3)),Y.setAttribute("aS",new jt(M,1)),Y.setAttribute("aU",new jt(w,1)),Y.setAttribute("aI",new jt(f,1)),Y.setIndex(L);let K=new On(Y,new Pn(Object.assign({side:Bi,uniforms:ln(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uLeitA","uLeitB","uLeitC"],{uHell:{value:1}}),vertexShader:yn+Zn+Gn+`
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
          gl_Position = projectionMatrix * mv; }`,fragmentShader:yn+`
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
          gl_FragColor = vec4(clamp(c, 0.0, 40.0), 1.0); }`},It)));K.frustumCulled=!1,K.renderOrder=3,ot.add(K),He.bandHell=K.material.uniforms.uHell;let ce=l?900:2600,ne=ce*2,Ae=new Float32Array(ne),de=new Float32Array(ne),ve=new Float32Array(ne),qe=new Float32Array(ne),We=new Float32Array(ne),it=new Float32Array(ne);for(let Nt=0;Nt<ce;Nt++){let ut=Math.floor(A()*he),_t=A()*Oe,Ot=(A()*2-1)*.95,Tt=1.6+A()*3.4,Me=A()*100;for(let pn=0;pn<2;pn++){let Ct=Nt*2+pn;Ae[Ct]=ut,de[Ct]=_t,ve[Ct]=Ot,qe[Ct]=Tt,We[Ct]=Me,it[Ct]=pn}}let et=new ai;et.setAttribute("position",new jt(new Float32Array(ne*3),3)),[["aI",Ae],["aS0",de],["aU",ve],["aV",qe],["aK",We],["aEnde",it]].forEach(Nt=>et.setAttribute(Nt[0],new jt(Nt[1],1)));let Ce=Nt=>new Pn(Object.assign({uniforms:ln(["uFront","uZeit","uSp","tC","tB","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1}}),vertexShader:yn+Zn+Gn+di+`
        attribute float aI; attribute float aS0; attribute float aU; attribute float aV; attribute float aK; attribute float aEnde;
        uniform float uFront; uniform float uGroesse; varying vec3 vC; varying float vA;
        void main() {
          float L = ${Oe.toFixed(1)}; float s = mod(aS0 + uZeit * aV, L); float sT = max(s - aEnde * (.2 + aV * .2), 0.0);
          vec3 n; float frei; vec3 p = bandPunkt(sT, aI, aU, n, frei); p += n * (fract(aK * 3.3) - .5) * .14;
          vec4 mv = viewMatrix * vec4(p, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          vA = step(s, uFront - .3) * smoothstep(0.0, 1.2, s) * (1.0 - smoothstep(L - 2.0, L, s)) * (.35 + .65 * fract(aK * 9.1)) * (1.0 + 1.6 * nah) * smoothstep(.2, 1.4, -mv.z) * exp(-max(-mv.z - 10.0, 0.0) * .05);
          ${Nt?"vA *= (1.0 - aEnde) * 1.3 * punktFlaeche(min(uGroesse * (.5 + fract(aK * 7.3)) / max(-mv.z, .3), uGroesse * .5), -mv.z, 0.0, 5.0); if (aEnde > .5) gl_PointSize = 0.0;":"vA *= mix(.9, .0, aEnde);"}
          vC = mix(spektrum(aI / (NB - 1.0)), vec3(1.0), .45); gl_Position = projectionMatrix * mv; }`,fragmentShader:Nt?ci+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }":"varying vec3 vC; varying float vA; void main() { gl_FragColor = vec4(clamp(vC * vA * .8, 0.0, 40.0), 1.0); }"},It)),pt=new Fs(et,Ce(!1)),Ln=new _o(et,Ce(!0));pt.frustumCulled=Ln.frustumCulled=!1,pt.renderOrder=Ln.renderOrder=4,ot.add(pt,Ln),He.flussGroesse=Ln.material.uniforms.uGroesse})();let en=(function(){let c=l?240:420,M=c*2,w=new Float32Array(M),f=new Float32Array(M),L=[],Y=B-.3,K=mt+.02;for(let de=0;de<c;de++)for(let ve=0;ve<2;ve++)w[de*2+ve]=Y+(K-Y)*de/(c-1),f[de*2+ve]=ve?1:-1;for(let de=0;de<c-1;de++){let ve=de*2;L.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let ce=new ai;ce.setAttribute("position",new jt(new Float32Array(M*3),3)),ce.setAttribute("aS",new jt(w,1)),ce.setAttribute("aSeite",new jt(f,1)),ce.setIndex(L);let ne=[];for(let de=0;de<fe;de++)ne.push(new ti(99,0,99,0));let Ae=new On(ce,new Pn(Object.assign({side:Bi,uniforms:ln(["uZeit","uBildPx","uTanH","uPuls","uFluss"],{uBreit:{value:1},uKern:{value:.006},uSchritt:{value:.48},uAn:{value:0},uZuend:{value:0},uEnde:{value:0},uKom:{value:ne}}),vertexShader:`attribute float aS; attribute float aSeite; uniform float uBreit; uniform float uBildPx; uniform float uTanH; varying float vS; varying float vX; varying float vWpp;
        void main() { vec3 p = vec3(0.0, -aS, 0.0); vec3 quer = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - p) + vec3(1e-5, 0.0, 0.0)); p += quer * aSeite * uBreit;
          vS = aS; vX = aSeite * uBreit; vec4 mv = viewMatrix * vec4(p, 1.0); vWpp = 2.0 * max(-mv.z, .1) * uTanH / uBildPx; gl_Position = projectionMatrix * mv; }`,fragmentShader:yn+`uniform float uKern; uniform float uSchritt; uniform float uAn; uniform float uZuend; uniform float uPuls; uniform float uFluss; uniform vec4 uKom[${fe}];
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
          I *= smoothstep(${(B-.06).toFixed(3)}, ${(B+.35).toFixed(3)}, vS) * uAn * (1.0 + uZuend * 1.4 + uPuls * .3);
          gl_FragColor = vec4(vec3(1.0, .97, .92) * I, 1.0); }`},It)));return Ae.frustumCulled=!1,Ae.renderOrder=6,Ae.visible=!1,ot.add(Ae),Ae})(),gi=.46,oi=g(1,0,0),Wr=g(0,Math.sin(gi),-Math.cos(gi)),Hs=g(0,Math.cos(gi),Math.sin(gi)),Gi=l?.7:1.02,Vs=.085,zn=new On(new Ji(2*Gi+1.8,2*Gi+1.8),new Pn(Object.assign({side:Bi,uniforms:{uZeit:He.uZeit,uR:{value:Gi},uB:{value:.02},uA:{value:0},uEng:{value:0},uInnen:{value:0},uRand:{value:Gi+.9}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yn+`uniform float uR; uniform float uB; uniform float uA; uniform float uEng; uniform float uInnen; uniform float uRand; varying vec2 vQ;
      void main() {
        float r = length(vQ), x = r - uR; vec2 dir = vQ / max(r, 1e-4);
        float fl = .8 + .2 * rausch(dir * 2.6 + vec2(uZeit * .21, -uZeit * .16)) + .12 * rausch(dir * 7.0 - vec2(uZeit * .33, uZeit * .27));   /* das Licht l\xE4uft leise im Ring um (nur Helligkeit) */
        float linie = exp(-x * x / (uB * uB));                                             /* die klare Linie */
        float saum = exp(-abs(x) / (uB * 3.5 + .03)) * .2 + exp(-abs(x) / (uB * 12.0 + .12)) * .045;   /* weicher Schein */
        float innen = (1.0 - smoothstep(-uB, uB, x)) * (exp(-max(-x, 0.0) / (uR * .32 + .02)) * .5 + .08) * uInnen;   /* Licht, das der Ring nach innen zieht */
        vec3 c = vec3(1.0, .965, .9) * (linie * fl * (1.0 + .7 * uEng) + saum) + vec3(1.0, .91, .76) * innen;
        gl_FragColor = vec4(c * uA * (1.0 - smoothstep(uRand * .82, uRand, r)), 1.0); }`},It)));zn.rotation.x=-Math.PI/2+gi,zn.renderOrder=5,zn.frustumCulled=!1,zn.visible=!1,ot.add(zn);let Mi=new On(new Ji(1,1),new Pn(Object.assign({uniforms:{uA:{value:99},uPx:{value:900},uEng:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uA; uniform float uPx; uniform float uEng; varying vec2 vUv;
      void main() { vec2 q = (vUv - .5) * uPx; float d = length(q);
        float grell = uA < 0.0 ? 0.0 : exp(-uA * 9.0), nach = uA < 0.0 ? 0.0 : exp(-uA * 3.2);
        float kern = exp(-d * d / 60.0) * 2.2 * grell + exp(-d * d / 700.0) * .5 * grell;
        float weit = exp(-d / 42.0) * .1 * nach;
        float streif = exp(-abs(q.y) / 1.1) * exp(-abs(q.x) / 27.0) * .32 * grell;
        float vor = uEng * exp(-d / 20.0) * .3;
        vec3 c = vec3(1.0, .96, .9) * (kern + weit + vor) + vec3(.9, .93, 1.0) * streif;
        gl_FragColor = vec4(c * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},It)));Mi.renderOrder=11,Mi.frustumCulled=!1,Mi.visible=!1,ot.add(Mi);let Ci=new On(new Ji(16,16),new Pn(Object.assign({side:Bi,uniforms:{uR:{value:0},uA:{value:0},uB:{value:.05}},vertexShader:"varying vec2 vQ; void main() { vQ = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uR; uniform float uA; uniform float uB; varying vec2 vQ;
      void main() { float r = length(vQ), x = r - uR;
        float ring = exp(-x * x / (uB * uB)) + exp(-x * x / (uB * uB * 10.0)) * .16;
        gl_FragColor = vec4(vec3(1.0, .95, .88) * ring * uA * (1.0 - smoothstep(6.5, 8.0, r)), 1.0); }`},It)));Ci.rotation.x=-Math.PI/2+gi,Ci.renderOrder=8,Ci.frustumCulled=!1,Ci.visible=!1,ot.add(Ci);let Pi=xe.linie.map((c,M)=>({text:c,j:M,seite:M%2?-1:1,p:[g(),g(),g(),g()],z:new ti,blitzZeit:-99,tAn:-99,blitz:0,schild:null})),rr=(function(){let c=l?56:90,M=fe*c*2,w=new Float32Array(M),f=new Float32Array(M),L=new Float32Array(M),Y=[];for(let Ae=0,de=0;Ae<fe;Ae++)for(let ve=0;ve<c;ve++)for(let qe=0;qe<2;qe++,de++)w[de]=Ae,f[de]=ve/(c-1),L[de]=qe?1:-1;for(let Ae=0;Ae<fe;Ae++)for(let de=0;de<c-1;de++){let ve=(Ae*c+de)*2;Y.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2)}let K=new ai;K.setAttribute("position",new jt(new Float32Array(M*3),3)),K.setAttribute("aJ",new jt(w,1)),K.setAttribute("aT",new jt(f,1)),K.setAttribute("aSeite",new jt(L,1)),K.setIndex(Y);let ce=Ae=>Pi.map(de=>de.p[Ae]),ne=new On(K,new Pn(Object.assign({side:Bi,uniforms:ln(["uFront","uZeit"],{uP0:{value:ce(0)},uP1:{value:ce(1)},uP2:{value:ce(2)},uP3:{value:ce(3)},uZ:{value:Pi.map(Ae=>Ae.z)},uBreite:{value:l?.034:.03}}),vertexShader:`uniform vec3 uP0[${fe}]; uniform vec3 uP1[${fe}]; uniform vec3 uP2[${fe}]; uniform vec3 uP3[${fe}]; uniform vec4 uZ[${fe}]; uniform float uBreite;
        attribute float aJ; attribute float aT; attribute float aSeite; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
        void main() { int j = int(aJ + .5); float t = aT, m = 1.0 - t; vec3 a = uP0[j], b = uP1[j], c = uP2[j], d = uP3[j];
          vec3 p = m * m * m * a + 3.0 * m * m * t * b + 3.0 * m * t * t * c + t * t * t * d;
          vec3 tg = normalize(3.0 * m * m * (b - a) + 6.0 * m * t * (c - b) + 3.0 * t * t * (d - c) + vec3(0.0, -1e-4, 0.0));
          vec3 quer = normalize(cross(tg, normalize(cameraPosition - p)));
          p += quer * aSeite * uBreite * 6.0;
          vT = t; vX = aSeite * 6.0; vJ = aJ; vZ = uZ[j]; vL = length(d - a) * 1.35;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:yn+`uniform float uFront; varying float vT; varying float vX; varying float vJ; varying vec4 vZ; varying float vL;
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
          gl_FragColor = vec4(c * (1.0 - smoothstep(.7, 1.0, abs(u) / 6.0)), 1.0); }`},It)));return ne.frustumCulled=!1,ne.renderOrder=6,ne.visible=!1,ot.add(ne),ne})();function ya(c,M,w){let f=1-M,[L,Y,K,ce]=c.p;return w.set(f*f*f*L.x+3*f*f*M*Y.x+3*f*M*M*K.x+M*M*M*ce.x,f*f*f*L.y+3*f*f*M*Y.y+3*f*M*M*K.y+M*M*M*ce.y,f*f*f*L.z+3*f*f*M*Y.z+3*f*M*M*K.z+M*M*M*ce.z)}function Cs(c){Pi.forEach(function(M,w){let f=ft(w),L=(c?.98:1.5)+(c?.1:.2)*(w*7%3)/2,Y=[.55,-.6,.3,-.75,.6,-.35,.75,-.5][w]*(c?.45:1),K=(c?1.75:2.05)+.14*(w*5%3),[ce,ne,Ae,de]=M.p;if(de.set(0,-(f-ze),0),ce.set(M.seite*L,de.y+K,Y),ne.set(ce.x*.42,ce.y-.22,ce.z*.42),Ae.copy(de),Ae.y+=.95,a){let ve=new Z,qe=0,We=1;for(let Ce=0;Ce<22;Ce++){let pt=(qe+We)/2;ya(M,pt,ve),Math.hypot(ve.x,ve.z)>.09?qe=pt:We=pt}ya(M,We,ve),M.pT=(M.pT||new Z).copy(ve);let it=0,et=1;for(let Ce=0;Ce<22;Ce++){let pt=(it+et)/2;pt*pt*(3-2*pt)*.55+pt*.45<We?it=pt:et=pt}M.vor=(1-et)*ge}})}let qa=$e();qa.visible=!1;let Ma=l?8:16,Fi=14,Ir=(function(){let c=Ma*(Fi+1)*2,M=new Float32Array(c*3),w=new Float32Array(c*3),f=new Float32Array(c),L=new Float32Array(c),Y=new Float32Array(c),K=new Float32Array(c),ce=[];for(let ve=0;ve<Ma;ve++)for(let qe=0;qe<=Fi;qe++)for(let We=0;We<2;We++){let it=(ve*(Fi+1)+qe)*2+We;f[it]=We?1:-1,L[it]=qe/Fi}for(let ve=0;ve<Ma;ve++)for(let qe=0;qe<Fi;qe++){let We=(ve*(Fi+1)+qe)*2;ce.push(We,We+1,We+2,We+1,We+3,We+2)}let ne=new ai;ne.setAttribute("position",new jt(M,3).setUsage(Bs)),ne.setAttribute("aTan",new jt(w,3).setUsage(Bs)),ne.setAttribute("aSeite",new jt(f,1)),ne.setAttribute("aK",new jt(L,1)),ne.setAttribute("aA",new jt(Y,1).setUsage(Bs)),ne.setAttribute("aB",new jt(K,1).setUsage(Bs)),ne.setIndex(ce);let Ae=new On(ne,new Pn(Object.assign({side:Bi,uniforms:ln(["uTanH","uBildPx"]),vertexShader:`attribute vec3 aTan; attribute float aSeite; attribute float aK; attribute float aA; attribute float aB; uniform float uTanH; uniform float uBildPx;
        varying float vK; varying float vV; varying float vA;
        void main() { vec4 mv = viewMatrix * vec4(position, 1.0); vec3 t = mat3(viewMatrix) * aTan; vec2 q = vec2(-t.y, t.x); q /= max(length(q), 1e-5);
          mv.xy += q * aSeite * aB * 2.0 * max(-mv.z, .2) * uTanH / 810.0;                        /* aB in Bildpunkten bei 810 Bildpunkten Bildh\xF6he */
          vK = aK; vV = aSeite; vA = aA * smoothstep(.25, 1.2, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vK; varying float vV; varying float vA;
        void main() { float quer = exp(-vV * vV * 3.2), lang = pow(clamp(1.0 - vK, 0.0, 1.0), 1.7) * smoothstep(0.0, .1, vK + .02);   /* nie pow aus einer negativen Zahl */
          gl_FragColor = vec4(mix(vec3(1.0, .97, .92), vec3(.93, .95, 1.0), vK) * quer * lang * vA, 1.0); }`},It)));Ae.frustumCulled=!1,Ae.renderOrder=7,Ae.visible=!1,ot.add(Ae);let de=[];for(let ve=Ma-1;ve>=0;ve--)de.push(ve);return{m:Ae,g:ne,pos:M,tan:w,aa:Y,bb:K,frei:de}})();function Hu(){return Ir.frei.length?Ir.frei.pop():-1}function Fd(c){c.schweif>=0&&(Ir.frei.push(c.schweif),c.schweif=-1)}let _c=[-1,-.9,1.5,1.6],sr=l?88:156,Ft=[],ms=new ai,Io=new Float32Array(sr*6),gs=new Float32Array(sr*2),H=new Float32Array(sr*2),J=new Float32Array(sr*2),re=new Float32Array(sr*2);(function(){let c=xe.ideen,M=l?[[1.15,.85,.2],[-1.1,1.95,-.2],[1.15,1.5,.1],[-1.15,1.8,.25]]:[[1.5,.42,.25],[-1.55,.78,-.3],[1.35,1,-.15],[-1.4,.3,.3]],w=[.24,.36,.48,.9],f=0,L=0;for(let K=0;K<sr;K++){let ce=(K+A()*.8)/sr,ne=!1,Ae=ce<.55?.26+.58*ce/.55:.84+.145*(ce-.55)/.45,de,ve,qe;if(ne)de=M[K][0],ve=M[K][1],qe=M[K][2];else{let pn=A()*_,Ct=(.55+.45*A())*(.85+.75*Ae);de=Math.cos(pn)*Ct*(l?1:1.3),ve=Math.sin(pn)*Ct*(l?1.5:1),ve<.12&&(ve=.12+(.12-ve)*.7),qe=E()*1}let We=Ae-.25*A()*A(),it=A()*_,et=Math.acos(A()*2-1),Ce=(l?1.3:1.75)+Math.pow(A(),.8)*(l?1.25:2.15),pt=g(Math.sin(et)*Math.cos(it)*Ce*(l?.85:1.25),Math.cos(et)*Ce,Math.sin(et)*Math.sin(it)*Ce);pt.y<0?pt.y*=.4:l&&(pt.y*=1.4);let Ln="",Nt=Ae>.84?.1+.04*A():.14+.04*A(),ut=A()*100,_t=A(),Ot=Math.pow(A(),2.6),Tt=.62+.45*_t+1*Ot,Me=.42+1.9*Ot;Ft.push({g:Ae,auf:Math.max(0,Ae-We),reise:Nt,ab:g(de,ve,qe),heim:g(),weit:pt,k:ut,gr:Tt,hell:Me,text:Ln,versteckt:!ne,sicht:0,ort:g(),t:0,sx:-999,sy:-999,hov:0,vorn:0,klick:-99,los:null,vz:0,geb:0,nah:0,mit:!1,schweif:-1,eb:0,fin:!1}),J[K*2+1]=1}Ft.forEach(function(K){let ce=K.k*.6180339%1;K.geb=x(Math.min(.74*ce,.06+1.5*(K.g-K.reise)-.1),0,.74)}),ms.setAttribute("position",new jt(Io,3).setUsage(Bs)),ms.setAttribute("aA",new jt(gs,1).setUsage(Bs)),ms.setAttribute("aG",new jt(H,1)),ms.setAttribute("aEnde",new jt(J,1)),ms.setAttribute("aS",new jt(re,1).setUsage(Bs));for(let K=0;K<sr;K++)H[K*2]=H[K*2+1]=Ft[K].gr;let Y=new Float32Array(sr*2);for(let K=0;K<sr;K++)Y[K*2]=Y[K*2+1]=Ft[K].k;ms.setAttribute("aK",new jt(Y,1))})();let we=(function(){let c=f=>new Pn(Object.assign({uniforms:ln(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus"],{uGroesse:{value:1},uStrich:{value:0}}),vertexShader:yn+Zn+di+`attribute float aA; attribute float aG; attribute float aEnde; attribute float aK; attribute float aS; uniform float uGroesse; uniform float uStrich; varying float vA; varying vec3 vFarbe;
        void main() { float r1; stoss(position, uWelle1, 7.0, r1); vec4 mv = viewMatrix * vec4(position, 1.0); vec2 q; float nah = zeigerNah(projectionMatrix * mv, q);
          mv.xy -= q * nah * .09 * (-mv.z) * uTanH; float tief = -mv.z;
          vA = aA * (1.0 + 1.8 * nah + 2.5 * r1) * smoothstep(.3, 1.5, tief) * ${f?"(1.0 - aEnde)":"mix(.9, 0.0, aEnde) * uStrich"};   /* L: Striche nur beim Scrollen (vorher zog jeder Punkt im Stillstand einen kurzen Strich zu seinem Ruheplatz) */
          /* H 07.12.: jede Idee hat ihre eigene, leicht andere Lichtfarbe (warmwei\xDF bis k\xFChlwei\xDF) */
          /* O (Leon 07.12. mittags zu M: \u201EDie farbigen Punkte passen nicht, das ist doof.\u201C): vor dem Prisma nur wei\xDFes bis warmwei\xDFes Licht, kein Blau, kein Farbschein */
          vFarbe = mix(vec3(1.0, .955, .9), vec3(.96, .975, 1.0), fract(aK * 7.13));
          ${f?"vA *= 2.0 * punktFlaeche(min(uGroesse * aG / max(tief, .3), uGroesse * .6), tief, 1.2 * (1.0 - aS), 6.5); if (aEnde > .5) gl_PointSize = 0.0;":""}   /* L: nahe Punkte etwas st\xE4rker unscharf (mehr Tiefe) */   /* O3: weniger (1,2 statt 1,45); ein Punkt mit Spruch ist immer scharf (aS) */
          vFarbe = mix(vec3(1.0, .99, .98), vFarbe, smoothstep(.05, .5, vA));   /* O3: schwache Punkte bleiben wei\xDF (weniger Licht statt dunkler, br\xE4unlicher Farbe) */
          gl_Position = projectionMatrix * mv; }`,fragmentShader:f?ci+`varying float vA; varying vec3 vFarbe; void main() { float l = punktLicht(); if (l < 0.0) discard;
          gl_FragColor = vec4(vFarbe * vA * l, 1.0); }`:"varying float vA; varying vec3 vFarbe; void main() { gl_FragColor = vec4(vFarbe * vA, 1.0); }"},It)),M=new _o(ms,c(!0)),w=new Fs(ms,c(!1));return M.frustumCulled=w.frustumCulled=!1,M.renderOrder=w.renderOrder=7,ot.add(M,w),He.ideenGroesse=M.material.uniforms.uGroesse,{punkte:M,striche:w}})(),Fe=(function(){let c=l?3200:8200,M=new Float32Array(c*3),w=new Float32Array(c),f=new Float32Array(c),L=new Float32Array(c);for(let de=0;de<c;de++){let ve=Pt-12+A()*(Oe-Pt+26),qe=ve<3,We=(qe?5.2:5)+Math.pow(A(),.65)*17,it=A()*_;qe&&Math.sin(it)*We>1.2&&(it=-it),M.set([Math.cos(it)*We+wt*v(1,9,ve),-ve,Math.sin(it)*We],de*3),w[de]=A()*100,f[de]=(.2+A()*.42)*(1+1.6*v(0,Oe,ve)),L[de]=ve<0?0:v(0,20,ve)*(A()<.55?1:0)}let Y=new ai;Y.setAttribute("position",new jt(M,3)),Y.setAttribute("aK",new jt(w,1)),Y.setAttribute("aH",new jt(f,1)),Y.setAttribute("aF",new jt(L,1));let K={value:1},ce=()=>{let de=new _o(Y,new Pn(Object.assign({uniforms:ln(["uFront","uZeit","uSp","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uPuls","uBildPx","uFokus","uMenge"],{uGroesse:K,uDa:{value:1}}),vertexShader:yn+Zn+di+`attribute float aK; attribute float aH; attribute float aF; uniform float uFront; uniform float uGroesse; uniform float uPuls; uniform float uDa; uniform float uMenge; varying vec3 vC; varying float vA;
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
          if (fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ci+"varying vec3 vC; varying float vA; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(clamp(vC * vA * l, 0.0, 40.0), 1.0); }"},It)));return de.frustumCulled=!1,de.renderOrder=1,ot.add(de),de},ne=ce(),Ae=ce();return Ae.visible=!1,He.leereGroesse=K,{a:ne,b:Ae}})(),Je=(function(){let c=l?1300:3400,M=l?8:20,w=l?260:620,f=c+M+w,L=new Float32Array(f*3),Y=new Float32Array(f),K=new Float32Array(f),ce=new Float32Array(f);for(let We=0;We<c;We++){let it=A()<.2,et=it?Pt-5+A()*(B+5-Pt+5):Pt-3+A()*(mt+.5-Pt+3),Ce=it?3.8+A()*5.4:.3+3.3*A(),pt=A()*_,Ln=Math.cos(pt)*Ce,Nt=Math.sin(pt)*Ce;Nt>.8&&Math.abs(Ln)<2.4&&(Nt=-Nt),L.set([Ln,-et,Nt],We*3),Y[We]=A()*100,K[We]=.35+.9*Math.pow(A(),2.2)}{let We=(et,Ce)=>{let pt=Math.sin(et*12.9898+Ce*78.233)*43758.5453;return pt-Math.floor(pt)},it=(Ht+bt)/2;for(let et=0;et<M;et++){let Ce=c+et,pt=We(et,1)*2-1,Ln=We(et,2)*_,Nt=Math.sqrt(1-pt*pt),ut=4.3+1.2*We(et,3),_t=Nt*Math.cos(Ln),Ot=Nt*Math.sin(Ln)*.8,Tt=pt;Tt>.55&&(Tt=-Tt),L.set([_t*ut,-it+Ot*ut,Tt*ut],Ce*3),Y[Ce]=We(et,4)*100,K[Ce]=4+3*We(et,5)}for(let et=0;et<w;et++){let Ce=c+M+et,pt=We(et,6)*_,Ln=(We(et,7)<.7?.17:.5)*Math.sqrt(We(et,8)),Nt=B+.2+We(et,9)*(mt+.1-B-.2);L.set([Math.cos(pt)*Ln,-Nt,Math.sin(pt)*Ln],Ce*3),Y[Ce]=We(et,10)*100,K[Ce]=1,ce[Ce]=1}}let ne=new ai;ne.setAttribute("position",new jt(L,3)),ne.setAttribute("aK",new jt(Y,1)),ne.setAttribute("aH",new jt(K,1)),ne.setAttribute("aT",new jt(ce,1));let Ae={value:1},de=()=>{let We=new _o(ne,new Pn(Object.assign({uniforms:ln(["uZeit","uMaus","uSeit","uMausAn","uTanH","uWelle0","uWelle1","uBildPx","uFokus","uFunkeL","uStrahlL","uRingL","uRingHell","uMenge"],{uGroesse:Ae,uHell:{value:1}}),vertexShader:yn+Zn+di+`attribute float aK; attribute float aH; attribute float aT; uniform float uGroesse; uniform float uHell; uniform vec4 uFunkeL; uniform vec4 uStrahlL; uniform vec4 uRingL; uniform float uRingHell; uniform float uMenge;
        varying float vA; varying vec3 vC;
        void main() {
          vec3 p = position + vec3(sin(uZeit * .13 + aK), sin(uZeit * .11 + aK * 1.7), cos(uZeit * .12 + aK * 2.3)) * mix(.06, .04, aT);
          p = (modelMatrix * vec4(p, 1.0)).xyz;                                               /* O: Ort in der Welt */
          float r0, r1; vec3 st = stoss(p, uWelle0, 6.0, r0) * .8; stoss(p, uWelle1, 7.0, r1); p += st;   /* die Z\xFCndung (und das Brechen) schiebt sie ein St\xFCck fort */
          vec4 mv = viewMatrix * vec4(p, 1.0); float tief = -mv.z;
          vec3 df = p - uFunkeL.xyz; float lf = uFunkeL.w / (1.0 + dot(df, df) * .9);
          float s = -p.y, ra = length(p.xz), auf = smoothstep(uStrahlL.x - .3, uStrahlL.x + .8, s) * smoothstep(uStrahlL.y + .4, uStrahlL.y - .3, s), ls = uStrahlL.z * auf / (1.0 + ra * ra * 3.2);
          vec3 q = p - uRingL.xyz, nS = vec3(0.0, ${Math.cos(gi).toFixed(4)}, ${Math.sin(gi).toFixed(4)}); float h = dot(q, nS), dr = length(q - h * nS) - uRingL.w;
          float lsch = uRingHell / (1.0 + (dr * dr + h * h) * 4.0);
          float licht = lf + ls + lsch;
          float rb = uStrahlL.w, imStrahl = (exp(-ra * ra / (rb * rb)) + .25 * exp(-ra / (rb * 2.5))) * auf * uStrahlL.z * 2.4 * (.5 + .5 * sin(uZeit * (1.1 + fract(aK) * 1.7) + aK * 5.0));   /* wie in M: glimmt nur im Strahl, funkelt */
          vA = uHell * aH * mix(.06 + licht, imStrahl, aT) * (1.0 + 2.0 * r0 + 1.5 * r1) * smoothstep(.15, .9, tief) * exp(-max(tief - 16.0, 0.0) * .06);
          vC = mix(mix(vec3(.93, .95, 1.0), vec3(1.0, .975, .94), clamp(licht * 1.6, 0.0, 1.0)), vec3(1.0, .97, .93), aT);   /* O3: wei\xDF bis warmwei\xDF (vorher bl\xE4ulich, im Licht des Funkens br\xE4unlich) */
          vA *= punktFlaeche(min(uGroesse * (.45 + fract(aK * 7.3) * .5) / max(tief, .3), uGroesse * .45), tief, mix(1.15, .5, aT), 4.0);   /* nahe K\xF6rnchen deutlich unscharf */   /* O3: etwas weniger (1,15 statt 1,5) */
          gl_Position = projectionMatrix * mv;
          if (aT < .5 && fract(aK * 3.731) > uMenge) gl_Position = vec4(9.0, 9.0, 9.0, 1.0); }`,fragmentShader:ci+"varying float vA; varying vec3 vC; void main() { float l = punktLicht(); if (l < 0.0) discard; gl_FragColor = vec4(vC * vA * l, 1.0); }"},It)));return We.frustumCulled=!1,We.renderOrder=2,ot.add(We),We},ve=de(),qe=de();return qe.visible=!1,He.staubGroesse=Ae,{a:ve,b:qe}})(),Te=new On(new bo(150,40,20),new Pn({side:ir,depthWrite:!1,depthTest:!1,blending:As,transparent:!0,uniforms:ln(["uZeit","uSp","uNebel"]),vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yn+`uniform float uNebel; varying vec3 vR;
      void main() { vec3 r = normalize(vR);
        float n = rausch3(r * 2.1 + 3.0) * .55 + rausch3(r * 4.6 + 11.0) * .3 + rausch3(r * 9.7 + 5.0) * .15, m = rausch3(r * 1.25 + 7.0);
        float faser = pow(1.0 - abs(2.0 * rausch3(r * 5.3 + 2.0) - 1.0), 3.0);              /* feine Schlieren statt runder Flecken */
        float wolke = smoothstep(.42, .85, n) * (.35 + .65 * m) * (.35 + .65 * faser);
        vec3 c = mix(vec3(.5, .52, .56), vec3(.58, .55, .52), smoothstep(.35, .8, m)) * wolke * wolke;   /* O3: neutral (vorher blau und violett: hob das Schwarz ins Blaue, \u201Everwaschen\u201C) */
        gl_FragColor = vec4(c * .026 * uNebel, 1.0); }`}));Te.renderOrder=0,Te.frustumCulled=!1,ot.add(Te);function $e(){let c=new On(new Ji(1,1),new Pn(Object.assign({uniforms:{uZeit:He.uZeit,uSp:He.uSp,uBunt:{value:0},uKern:{value:2.4},uHof:{value:12},uPx:{value:160},uStark:{value:0},uUnruhe:{value:1},uGlimm:{value:0},uFlach:{value:0},uSplit:{value:new lt(9,0)},uWeich:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:yn+`uniform float uKern; uniform float uHof; uniform float uPx; uniform float uStark; uniform float uUnruhe; uniform float uGlimm; uniform float uFlach; uniform float uBunt; uniform vec2 uSplit; uniform float uWeich; uniform float uWarm; varying vec2 vUv;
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
          gl_FragColor = vec4(farbe * uStark * (1.0 - smoothstep(.4, .5, d / uPx)), 1.0); }`},It)));return c.frustumCulled=!1,c.renderOrder=9,ot.add(c),c}function Jt(c,M,w,f,L){let Y=c.material.uniforms,K=2*(f*3.2+36);Y.uKern.value=w,Y.uHof.value=f,Y.uPx.value=K,c.position.copy(M),c.scale.setScalar(K*L)}let Qt=$e(),an=$e(),In=g(wt,-Oe,0),Hn=1,Wn=new ds;Wn.position.set(W.z,-W.x,0);let vi=Q(D).map(c=>new lt(c[1]-W.z,-(c[0]-W.x))),ki=(function(){let c=new Mo(vi),M=new rl(c,{depth:2*Hn-.14,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelOffset:-.06,bevelSegments:4,steps:1});return M.translate(0,0,-Hn+.07),M.computeVertexNormals(),M})(),Oi=`
    float studio(vec3 r) {
      float oben = smoothstep(.55, .98, r.y) * 1.2;
      float band = exp(-pow((r.y - .15) / .05, 2.)) * .9 * smoothstep(-.9, .3, r.x);
      float seite = smoothstep(.6, .96, abs(r.x)) * smoothstep(-.4, .4, r.y) * .6;
      float tief = exp(-pow((r.y + .35) / .1, 2.)) * .14;
      return oben + band + seite + tief + .01; }`,Tr=new nr(4,4,{type:Hr,depthBuffer:!1}),mr=new Pn({transparent:!0,depthWrite:!1,depthTest:!1,side:js,uniforms:{tHinter:{value:Tr.texture},uAufl:{value:new lt(1,1)},uLicht:{value:0},uBruch:{value:0},uGlut:{value:0},uFarbig:{value:0},uEin:{value:new Z},uZeit:He.uZeit,uSp:He.uSp},vertexShader:`varying vec3 vNv; varying vec3 vPv; varying vec3 vNw; varying vec3 vPw;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vPv = mv.xyz; vNv = normalize(mat3(viewMatrix) * vNw); gl_Position = projectionMatrix * mv; }`,fragmentShader:yn+Oi+`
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
        gl_FragColor = vec4(farbe, uLicht); }`}),yc=new Pn(Object.assign({side:ir,uniforms:{uLicht:{value:0}},vertexShader:"varying vec3 vNw; varying vec3 vPw; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vPw = w.xyz; vNw = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Oi+`uniform float uLicht; varying vec3 vNw; varying vec3 vPw;
      void main() { vec3 n = -normalize(vNw), v = normalize(cameraPosition - vPw); float ndv = max(dot(n, v), 0.0); float f = .03 + .97 * pow(1.0 - ndv, 4.0);
        gl_FragColor = vec4(vec3(studio(reflect(-v, n))) * f * .55 * uLicht, 1.0); }`},It)),Ar=new On(ki,mr),Lo=new On(ki,yc);Ar.renderOrder=12,Lo.renderOrder=8;let Xa=(function(){let c=[],M=[],w=[];for(let ce=0;ce<3;ce++){let ne=vi[ce],Ae=vi[(ce+1)%3];w.push([ne.x,ne.y,Hn,Ae.x,Ae.y,Hn])}for(let ce=0;ce<3;ce++){let ne=vi[ce];w.push([ne.x,ne.y,Hn,ne.x,ne.y,-Hn])}for(let ce=0;ce<3;ce++){let ne=vi[ce],Ae=vi[(ce+1)%3];w.push([ne.x,ne.y,-Hn,Ae.x,Ae.y,-Hn])}let f=[0,.18,.36,.54,.54,.54,.7,.7,.7,.82],L=[.18,.36,.54,.7,.7,.7,.82,.91,1];w.forEach((ce,ne)=>{let Ae=ne<3?f[ne]:ne<6?.54:[.7,.8,.9][ne-6],de=ne<3?L[ne]:ne<6?.7:[.8,.9,1][ne-6];c.push(...ce),M.push(Ae,de)});let Y=new ai;Y.setAttribute("position",new si(c,3)),Y.setAttribute("aL",new si(M,1));let K=new Fs(Y,new Pn(Object.assign({uniforms:{uZeichne:{value:0},uAn:{value:1}},vertexShader:"attribute float aL; varying float vL; void main() { vL = aL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uZeichne; uniform float uAn; varying float vL; void main() { float da = step(vL, uZeichne); float spitze = exp(-max(uZeichne - vL, 0.0) * 26.0) * step(uZeichne, .999);
        gl_FragColor = vec4(vec3(.84, .9, 1.0) * da * (.85 * uAn + spitze * 3.0), 1.0); }`},It)));return K.renderOrder=13,K})();Wn.add(Lo,Ar,Xa),ot.add(Wn);let Za=new ai,Do=new Float32Array((he+1)*2*3),Fo=new Float32Array((he+1)*2*3),Ya=new Float32Array((he+1)*2),_l=new dn;{let c=[];for(let M=0;M<he;M++){let w=M*2;c.push(w,w+1,w+2,w+1,w+3,w+2)}Za.setIndex(c);for(let M=0;M<=he;M++)X((M-.5)/(he-1),_l).lerp(F,.35),Fo.set([1,.97,.92],M*6),Fo.set([_l.r,_l.g,_l.b],M*6+3),Ya[M*2]=0,Ya[M*2+1]=1}Za.setAttribute("position",new jt(Do,3).setUsage(Bs)),Za.setAttribute("color",new jt(Fo,3)),Za.setAttribute("aD",new jt(Ya,1));let Ps=new On(Za,new Pn(Object.assign({side:Bi,vertexColors:!0,uniforms:{uInnen:{value:0},uZeit:He.uZeit},vertexShader:"attribute float aD; varying float vD; varying vec3 vC; void main() { vD = aD; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uInnen; uniform float uZeit; varying float vD; varying vec3 vC; void main() { float da = smoothstep(uInnen + .02, uInnen - .12, vD) * step(.001, uInnen); gl_FragColor = vec4(vC * da * (1.5 + .3 * sin(vD * 18.0 - uZeit * 9.0)), 1.0); }"},It)));Ps.frustumCulled=!1,Ps.renderOrder=10,ot.add(Ps);function ba(c){for(let w=0;w<=he;w++){let f=c[Math.min(w,he-1)],L=c[Math.max(w-1,0)],Y=(w/he-.5)*2*.07;Do.set([f.ein[1]+Y,-f.ein[0],0],w*6);let K=(f.aus[1]+L.aus[1])/2,ce=-(f.aus[0]+L.aus[0])/2,ne=w===0?f.aus[1]-(c[1].aus[1]-f.aus[1])*.5:w===he?L.aus[1]+(L.aus[1]-c[he-2].aus[1])*.5:K,Ae=w===0?-f.aus[0]+(c[1].aus[0]-f.aus[0])*.5:w===he?-L.aus[0]-(L.aus[0]-c[he-2].aus[0])*.5:ce;Do.set([ne,Ae,0],w*6+3)}Za.attributes.position.needsUpdate=!0}ba(dt),mr.uniforms.uEin.value.set(dt[0].ein[1],-dt[0].ein[0],0);let Gs=g((dt[0].aus[1]+dt[he-1].aus[1])/2,-(dt[0].aus[0]+dt[he-1].aus[0])/2,0),vs=new On(new Ji(15,15),new Pn(Object.assign({uniforms:{uZeit:He.uZeit,uSp:He.uSp,uBruch:{value:0},uRest:{value:0},uGrell:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:yn+`uniform float uBruch; uniform float uRest; uniform float uGrell; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x); vec2 kreis = vec2(cos(w), sin(w));
        float kern = exp(-d * d / .003) * 5.0; float weit = exp(-d * d / .03) * .7;
        float streif = exp(-abs(q.y) * 110.0) * exp(-abs(q.x) * 3.4) * 1.8 + exp(-abs(q.x) * 150.0) * exp(-abs(q.y) * 6.0) * .5;
        float strahlen = pow(rausch(kreis * 4.0 + uZeit * .18), 5.0) * exp(-d * 4.4) * 4.0 + pow(rausch(kreis * 9.0 - uZeit * .11 + 5.0), 7.0) * exp(-d * 3.0) * 3.0;
        vec3 c = vec3(1.0, .98, .95) * ((kern + streif) * (uGrell * 1.5 + uBruch * .22 + uRest * .06) + weit * uGrell * 1.6) + spektrum(fract(w / 6.2832 + .5 + uZeit * .02)) * strahlen * (uBruch * 1.15 + uRest * .035);
        gl_FragColor = vec4(c * (1.0 - smoothstep(.8, 1.0, d)), 1.0); }`},It)));vs.position.copy(Gs),vs.frustumCulled=!1,vs.renderOrder=14,ot.add(vs);let xs=new On(new Ji(56,56),new Pn(Object.assign({side:Bi,uniforms:{uSp:He.uSp,uZeit:He.uZeit,uR:{value:0},uA:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yn+`uniform float uR; uniform float uA; varying vec2 vUv;
      void main() { vec2 q = vUv - .5; float d = length(q) * 2.0; float w = atan(q.y, q.x);
        float ring = exp(-pow((d - uR) / .006, 2.0)) * 1.6 + exp(-pow((d - uR) / .03, 2.0)) * .35 + exp(-pow((d - uR * .72) / .012, 2.0)) * .4;
        gl_FragColor = vec4(mix(spektrum(fract(w / 6.2832 + uR * 1.5)), vec3(1.0), .35) * ring * uA, 1.0); }`},It)));xs.position.copy(Gs),xs.frustumCulled=!1,xs.renderOrder=14,ot.add(xs);let Is=[Ar,vs,xs];function Vu(c){let M=[];for(let w=0;w<he;w++)M.push(N(c,P(Ge(w)))||dt[w]);zi(M,Re),xl.needsUpdate=!0,xa.needsUpdate=!0,ba(M)}let Ud=new Eu,Ka=null;function Gu(){return Ka||(Ka=new Promise(function(c){try{let M=navigator.userAgent,w=/^((?!chrome|android).)*safari/i.test(M),f=w?+(M.match(/Version\/(\d+)/)||[0,0])[1]:99;if(!window.createImageBitmap||!window.fetch||w&&f<17){c(!1);return}createImageBitmap(new ImageData(new Uint8ClampedArray([255,0,0,255,0,0,255,255]),1,2),{imageOrientation:"flipY",premultiplyAlpha:"none"}).then(function(L){let Y=document.createElement("canvas");Y.width=1,Y.height=2;let K=Y.getContext("2d");K.drawImage(L,0,0);let ce=K.getImageData(0,0,1,1).data;c(ce[2]>200&&ce[0]<50)},function(){c(!1)})}catch{c(!1)}}),Ka)}function Uo(c,M){let w=new hr;w.colorSpace=Hi,w.anisotropy=4;let f=function(){let K=function(){try{ee.initTexture(w)}catch{}};window.requestIdleCallback?requestIdleCallback(K,{timeout:1500}):setTimeout(K,60)},L=function(){Ud.load(c,function(K){w.image=K.image,w.flipY=!0,w.needsUpdate=!0,f()})},Y=function(){Gu().then(function(K){if(!K){L();return}fetch(c).then(function(ce){if(!ce.ok)throw new Error(ce.status);return ce.blob()}).then(function(ce){return createImageBitmap(ce,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}).then(function(ce){w.image=ce,w.flipY=!1,w.needsUpdate=!0,f()}).catch(L)})};return M>0?setTimeout(Y,M):Y(),w}let yl=new ec(new Uint8Array([6,7,10,255]),1,1);yl.needsUpdate=!0,Ut.forEach(function(c){let M=new ds;M.position.set(wt,-c.s,0),ot.add(M);let w=new On(new Ji(c.b,c.h),new Pn({transparent:!0,depthWrite:!1,depthTest:!1,blending:wf,blendSrc:Tf,blendDst:Kl,uniforms:{uBild:{value:yl},uBild2:{value:yl},uMisch:{value:0},uAuf:{value:0},uBlitz:{value:0},uZeit:He.uZeit,uSp:He.uSp},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:yn+`uniform sampler2D uBild; uniform sampler2D uBild2; uniform float uMisch; uniform float uAuf; uniform float uBlitz; varying vec2 vUv;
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
          gl_FragColor = vec4(c * alpha, alpha); }`}));w.renderOrder=15,w.frustumCulled=!1;let f=new On(new Ji(c.b+5,c.h+5),new Pn(Object.assign({uniforms:{uAn:{value:0},uFarbe:{value:c.farbe},uB:{value:new lt(c.b/(c.b+5),c.h/(c.h+5))},uZeit:He.uZeit},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAn; uniform vec3 uFarbe; uniform vec2 uB; uniform float uZeit; varying vec2 vUv;
        void main() { vec2 q = abs(vUv - .5) * 2.0; vec2 a = max(q - uB, 0.0) / (1.0 - uB); float d = length(a); float innen = step(q.x, uB.x) * step(q.y, uB.y);
          gl_FragColor = vec4(mix(uFarbe, vec3(1.0), .35) * uAn * (exp(-d * 5.0) * .22 * (1.0 - innen) + exp(-d * 60.0) * .5 * (1.0 - innen)) * (.9 + .1 * sin(uZeit * 1.3)), 1.0); }`},It)));f.position.z=-.08,f.renderOrder=2,f.frustumCulled=!1,M.add(f,w);let L=new On(xs.geometry,xs.material.clone());L.position.z=-.12,L.renderOrder=14,L.frustumCulled=!1,L.visible=!1,M.add(L),c.ring=L,c.moment=-99,c.gruppe=M,c.flaeche=w.material.uniforms,c.schein=f.material.uniforms,c.auf=0,c.fern=0,c.fertig=!1});let Yi=["hero",1,2,4,5].map(c=>"/assets/img/ref-eh-"+c+".webp"),xi=[],ta=0,na=0,Lv=Uo(Yi[0]);Ut[0].flaeche.uBild.value=Lv;let Dv=Uo("/assets/img/ref-golf-film.webp");Ut[1].flaeche.uBild.value=Dv;let qr=null,Mc=null;function Fv(){qr||(qr=document.createElement("video"),qr.muted=!0,qr.loop=!0,qr.playsInline=!0,qr.setAttribute("playsinline",""),qr.preload="auto",qr.src="/assets/img/ref-golf-film.mp4",qr.addEventListener("playing",function(){Mc||(Mc=new lu(qr),Mc.colorSpace=Hi,Ut[1].flaeche.uBild2.value=Mc)}))}let Uv=new nr(4,4,{type:Hr,samples:l?0:4}),No=new Rd(ee,Uv);No.addPass(new Cd(ot,Ze));let ns=new vc(new lt(256,256),.5,.6,.78);No.addPass(ns),(function(){let c=[1.36,2.45,3.53,4.6,5.7];ns.separableBlurMaterials.forEach(M=>M.dispose()),ns.separableBlurMaterials=c.map(function(M){let w=Math.ceil(M*3)+1,f=ns.getSeperableBlurMaterial(w),L=[];for(let Y=0;Y<w;Y++)L.push(Math.exp(-.5*Y*Y/(M*M)));return f.uniforms.gaussianCoefficients.value=L,f}),ns.threshold=.6,ns.highPassUniforms.smoothWidth.value=.38})(),(function(){let c=ns.compositeMaterial;ns.radius=0,c.uniforms.bloomFactors.value=[1,.6,.32,.16,.08],c.uniforms.uTexel={value:[0,1,2,3,4].map(()=>new lt(1,1))};let M=(L,Y)=>`bik(blurTexture${L}, vUv, uTexel[${Y}])`,w=L=>`texture2D(blurTexture${L}, vUv)`;c.fragmentShader=`varying vec2 vUv; uniform sampler2D blurTexture1; uniform sampler2D blurTexture2; uniform sampler2D blurTexture3; uniform sampler2D blurTexture4; uniform sampler2D blurTexture5;
      uniform float bloomStrength; uniform float bloomFactors[NUM_MIPS]; uniform vec2 uTexel[NUM_MIPS];
      vec4 bik(sampler2D t, vec2 uv, vec2 tx) {
        vec2 st = uv / tx - .5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0, w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0, w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0, w3 = f3 / 6.0;
        vec2 s0 = w0 + w1, s1 = w2 + w3, h0 = (i - .5 + w1 / s0) * tx, h1 = (i + 1.5 + w3 / s1) * tx;
        return s0.y * (s0.x * texture2D(t, h0) + s1.x * texture2D(t, vec2(h1.x, h0.y))) + s1.y * (s0.x * texture2D(t, vec2(h0.x, h1.y)) + s1.x * texture2D(t, h1)); }
      void main() { gl_FragColor = bloomStrength * (bloomFactors[0] * ${w(1)} + bloomFactors[1] * ${l?w(2):M(2,1)} + bloomFactors[2] * ${M(3,2)}
        + bloomFactors[3] * ${M(4,3)} + bloomFactors[4] * ${M(5,4)}); }`,c.needsUpdate=!0;let f=ns.setSize.bind(ns);ns.setSize=function(L,Y){f(Math.max(8,Math.round(L*Mt)),Math.max(8,Math.round(Y*Mt))),ns.renderTargetsVertical.forEach((K,ce)=>{c.uniforms.uTexel.value[ce].set(1/K.width,1/K.height)})}})(),ee.toneMapping=lc,ee.toneMappingExposure=1,No.addPass(new Pd);let Wu=new gc({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uSaum:{value:7e-4}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uZeit; uniform float uSaum; varying vec2 vUv;
      float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() { vec2 q = vUv - .5; float d2 = dot(q, q); vec2 v = q * d2 * uSaum * 40.0;
        vec3 c = vec3(texture2D(tDiffuse, vUv - v).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + v).b);
        c *= 1.0 - d2 * .85; vec2 f = gl_FragCoord.xy + floor(fract(uZeit * 7.13) * 64.0) * vec2(17.0, 29.0);
        c += (h(f) + h(f + 41.7) - 1.0) / 255.0; gl_FragColor = vec4(c, 1.0); }`});No.addPass(Wu);function Nv(c){let M=c==="p",w=M?4:8,f=null,L,Y,K,ce,ne,Ae,de,ve,qe,We,it,et=[],Ce=!1,pt=!1,Ln=!1,Nt=0,ut=0;try{Ce=sessionStorage.getItem("lw-ton")==="aus"}catch{}let _t=M?.8:.5,Ot=()=>Ce||Ln?0:_t*(1-.8*Nt)*(1-.85*ut),Tt=Ve=>440*Math.pow(2,(Ve-69)/12),Me=0,pn=0,Ct=0,Nn=0,Ke=0,wn=0,Sn=0,_i=0,En=0;function Tn(Ve,Ye){let Be=Math.floor(f.sampleRate*Ve),rt=f.createBuffer(2,Be,f.sampleRate);for(let Rt=0;Rt<2;Rt++){let st=rt.getChannelData(Rt);for(let ie=0;ie<Be;ie++)st[ie]=(Math.random()*2-1)*(Ye?Math.pow(1-ie/Be,Ye):1)}return rt}let Si={Dm:{pad:[38,45,53,57],toene:[62,65,69,74]},As:{pad:[33,45,52,57],toene:[57,62,64,69]},Bb:{pad:[34,46,53,58],toene:[58,62,65,70]},C:{pad:[36,48,55,60],toene:[60,64,67,72]},F:{pad:[29,41,48,57],toene:[60,65,69,72]},Gm:{pad:[31,43,50,58],toene:[58,62,67,70]},Cs:{pad:[36,48,55,60],toene:[60,65,67,72]}},Xi=["Bb","C","Dm","Bb","C","Dm","F","Gm","Cs"],Yr=["F","C","Dm","Bb"],Kr={F:[81,84,81,77],C:[79,76,79,84],Dm:[81,77,74,77],Bb:[74,77,82,81]},Ei=[62,65,67,69,72,74,77,79,81,84,86,89,91,93,96],ss=60/76/4,xr=0,on=0,as="Dm",Ms=!0,lr=0,Ys=0,ji=0,ca=[],nn=[38,45,50,52,57,62,64,69],un=[38,45,50,54,57,62,64,69],hn=[38,45,50,54,57,62,66,69],Dn=[33,45,52,57,61,64,69,73],Kt=[hn,[35,47,50,54,59,62,66,71],[31,43,50,55,59,62,67,71],Dn],$n=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95],Ne=0,U=0,Pe=0,Qe=2.5,Yn=-1,mn=0,ui=0,Wt=0,Ii=0,er=0,$i=0,qn=M?Si.Dm.pad:nn;function Ai(){let Ve=window.AudioContext||window.webkitAudioContext;if(!Ve)return!1;f=(function(){try{return new Ve(l?{latencyHint:"playback"}:{})}catch{return new Ve}})(),L=f.createGain(),L.gain.value=0;let Ye=f.createDynamicsCompressor();Ye.threshold.value=-16,Ye.ratio.value=4,Ye.attack.value=.01,Ye.release.value=.3,K=f.createAnalyser(),K.fftSize=1024,L.connect(Ye),Ye.connect(K),K.connect(f.destination),Y=f.createConvolver(),Y.buffer=Tn(4.2,2.4);let Be=f.createGain();Be.gain.value=.55,Y.connect(Be),Be.connect(L),ne=f.createBiquadFilter(),ne.type="lowpass",ne.frequency.value=220,ne.Q.value=.4,ne.connect(L),ne.connect(Y),ce=f.createGain(),ce.gain.value=1,ce.connect(ne),Ae=f.createOscillator(),Ae.frequency.value=5,de=f.createGain(),de.gain.value=0,Ae.connect(de),de.connect(ce.gain),Ae.start();for(let st=0;st<w;st++){let ie=f.createGain();ie.gain.value=0,ie.connect(ce);let Rn=[-6,7].map(function(Rr){let Ui=f.createOscillator();return Ui.type="sawtooth",Ui.frequency.value=Tt(qn[st]),Ui.detune.value=Rr+(st-w/2)*1.3,Ui.connect(ie),Ui.start(),Ui}),$r=f.createOscillator(),Li=f.createGain();$r.frequency.value=.05+st*.021,Li.gain.value=.008,$r.connect(Li),Li.connect(ie.gain),$r.start(),et.push({g:ie,os:Rn})}it=Tn(2,0);let rt=f.createBufferSource();rt.buffer=it,rt.loop=!0,qe=f.createBiquadFilter(),qe.type="bandpass",qe.frequency.value=500,qe.Q.value=.7,ve=f.createGain(),ve.gain.value=0,rt.connect(qe),qe.connect(ve),ve.connect(L),ve.connect(Y);let Rt=f.createBiquadFilter();return Rt.type="highpass",Rt.frequency.value=4200,We=f.createGain(),We.gain.value=0,rt.connect(Rt),Rt.connect(We),We.connect(L),We.connect(Y),rt.start(),!0}function fn(Ve,Ye,Be){qn=Ve,et.forEach((rt,Rt)=>rt.os.forEach(st=>st.frequency.setTargetAtTime(Tt(Ve[Rt]),Be,Ye)))}function Se(Ve,Ye,Be){et.forEach((rt,Rt)=>rt.g.gain.setTargetAtTime(Ve[Rt]||0,Be,Ye))}function Le(Ve,Ye,Be,rt,Rt,st,ie){if(!pt||Ce||!(Ye>0))return;let Rn=Math.max(f.currentTime,Be||0),$r=Tt(Ve),Li=rt||1.6,Rr=Rt||.006,Ui=f.createGain();Ui.gain.setValueAtTime(1e-4,Rn),Ui.gain.exponentialRampToValueAtTime(Ye,Rn+Rr),Ui.gain.exponentialRampToValueAtTime(1e-4,Rn+Rr+Li);let yr=f.createBiquadFilter();yr.type="lowpass",yr.frequency.value=Math.min(9e3,$r*(st||4)),yr.Q.value=.3,yr.connect(Ui);let li=f.createOscillator();li.type=ie||"triangle",li.frequency.value=$r,li.connect(yr);let Ca=f.createOscillator(),ae=f.createGain();Ca.type="sine",Ca.frequency.value=$r*2,ae.gain.value=.16,Ca.connect(ae),ae.connect(yr);let Et=Ui;if(f.createStereoPanner){let bs=f.createStereoPanner();bs.pan.value=Math.random()-.5,Ui.connect(bs),Et=bs}let ii=f.createGain();ii.gain.value=.55,Et.connect(ii),ii.connect(L),Et.connect(Y),li.start(Rn),Ca.start(Rn),li.stop(Rn+Rr+Li+.1),Ca.stop(Rn+Rr+Li+.1)}function De(Ve,Ye,Be,rt){if(!pt||Ce||!(Ye>0))return;let Rt=Math.max(f.currentTime,Be||0),st=f.createOscillator(),ie=f.createGain();st.type="sine",st.frequency.value=Tt(Ve),ie.gain.setValueAtTime(1e-4,Rt),ie.gain.exponentialRampToValueAtTime(Ye,Rt+.012),ie.gain.exponentialRampToValueAtTime(1e-4,Rt+rt),st.connect(ie),ie.connect(L),st.start(Rt),st.stop(Rt+rt+.1)}function An(Ve,Ye,Be,rt,Rt,st,ie){if(!pt||Ce||!(Ve>0))return;let Rn=Math.max(f.currentTime,Ye||0),$r=ie||.01,Li=f.createBufferSource(),Rr=f.createBiquadFilter(),Ui=f.createGain();Li.buffer=it,Li.loop=!0,Rr.type=rt,Rr.frequency.value=Rt,Rr.Q.value=st||.7,Ui.gain.setValueAtTime(1e-4,Rn),Ui.gain.exponentialRampToValueAtTime(Ve,Rn+$r),Ui.gain.exponentialRampToValueAtTime(1e-4,Rn+$r+Be),Li.connect(Rr),Rr.connect(Ui),Ui.connect(L),Ui.connect(Y),Li.start(Rn),Li.stop(Rn+$r+Be+.1)}function hi(){if(Ce||!f&&!Ai())return!1;if(f.state==="suspended"&&f.resume(),!pt){pt=!0,L.gain.setTargetAtTime(Ot(),f.currentTime,.9);try{sessionStorage.setItem("lw-ton","an")}catch{}}return!0}function _r(){return Me<=1?"Dm":Me===2?"As":Me===3?Xi[Ct]:Me===4?"Cs":Yr[Math.floor(Math.max(0,ji-1)/2)%4]}function _n(Ve){let Ye=on%16;Ye===0&&Me===5&&ji++;let Be=_r();(Be!==as||Ms)&&(as=Be,Ms=!1,fn(Si[as].pad,.012,Ve));let rt=Si[as],Rt=1-wn;if(ca.length){let st=ca.shift();Le(st[0],st[1],Ve,st[2]),st[3]&&Le(st[3],st[1]*.5,Ve+ss,st[2])}else if(lr>0&&Me<=2){lr--;let st=x(Math.floor(pn*Ei.length)+[0,1,0,2][Ys++%4]-1,0,Ei.length-1);Le(Ei[st],.05+.04*pn,Ve,1.1)}if(Me===0)Ye%8===0&&Math.random()<.5&&Le(rt.toene[Math.floor(Math.random()*4)],.04,Ve,2.6);else if(Me===1)Ye%8===0&&!lr&&Math.random()<.5&&Le(rt.toene[Math.floor(Math.random()*3)]-12,.04,Ve,2.4);else if(Me===2)Ye%4===0&&Le(Ye%8?69:57,.03+.05*Ke,Ve,.9),Ye%8===0&&De(33,.08+.1*Ke,Ve,.8);else if(Me===3||Me===4){(Ye===0||Ye===8)&&De(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.12+.012*Ct,Ve,1.4);let st=Me===4&&Nn>.5&&Sn>.2;if(Sn>.06?st||Ye%2===0:Ye%4===0&&Math.random()<.6){let ie=Ys++;Le(rt.toene[[0,1,2,3,2,1][ie%6]]+(Me===4&&ie%12>5?12:0),(.028+.03*Sn)*(1+.5*Nn),Ve,1)}Me===4&&Ye%4===0&&De(36,.05+.12*Nn,Ve,.5)}else{(Ye===0||Ye===8||Ye===14)&&De(rt.pad[0]+12,(Ye===14?.1:.16)*(.4+.6*Rt),Ve,1.3),(Ye===0||Ye===8)&&Sn>.05&&De(31,.16*Math.min(1,Sn*2)*Rt,Ve,.22);let st=Ys++;if((Sn>.06?Ye%2===0:Ye%4===0)&&Le(rt.toene[[0,2,1,3,2,1,3,2][st%8]]+(st%16>7?12:0),(.022+.03*Sn)*(.3+.7*Rt),Ve,1.1),Ye===0||Ye===8){let ie=Kr[as];ie&&Le(ie[Math.max(0,ji-1)%2*2+(Ye?1:0)],.05*(.5+.5*Rt),Ve,2.6,.03,3)}}on++}function Lt(Ve,Ye){if(_i+=Ve,_i>.15){_i=0;let Be=Me===0?240:Me===1?240+420*pn:Me===2?700+500*Ke:Me===3?900+150*Ct:Me===4?2100+1500*Nn:500+2900*(1-.75*wn),rt=Me<=1?.6+.3*pn:Me===2?.95:Me===3?.8+.04*Ct:Me===4?1.1+.2*Nn:1.15-.45*wn;ne.frequency.setTargetAtTime(Be+2400*En,Ye,.4),Se([.1,.085,.075,.065].map(Rt=>Rt*rt),.6,Ye)}for(xr<Ye-.5&&(xr=Ye+.02);xr<Ye+.14;)_n(xr),xr+=ss}function tn(Ve,Ye){let Be=Me===4?v(.93,1,Nn):0;if($i-=Ve,Me===5){if(Wt+=ui,Wt>1e3&&$i<=0){Wt=0,Ne=(Ne+1)%Kt.length;let Rt=1-.7*wn;De(Kt[Ne][0]+12,.12*Rt,Ye,1.8),Le(Kt[Ne][7]+12,.04*Rt,Ye,3,.08,3),En=Math.max(En,.25*Rt)}}else Wt=0;Me===5||Me===3?(Ii+=ui,Ii>130&&(Ii=0,Le(qn[2+[0,2,1,3,2,4,3,5][er++%8]]+12,(.018+.03*Sn)*(1-.6*wn)*(Me===3?.7:1),Ye,1.8,.02,3))):Ii=0;let rt=Me<=2?nn:Me===3?Ct>=5?hn:Ct>=2?un:nn:Me===4?Dn:Kt[Ne];if(rt!==qn&&fn(rt,.015,Ye),_i+=Ve,_i>.12){_i=0;let Rt=Me===2||Me===4?1:.72+.6*Sn,st=[.085,.075,.07,.06,.055,.05,.045,.04],ie=st.map(function($r,Li){let Rr=Me===0?Li<2?.5:0:Me===1?Li<2?.5+.3*pn:x(pn*7-(Li-2),0,1)*.9:Me===2?1+.15*Ke:Me===3?1+.05*Ct:Me===4?(1.25+.35*Nn)*(1-.75*Be):(1.2-.6*wn)*(Li>5?.8:1);return $r*Rr*Rt});Se(ie,Me===4?.25:.4,Ye);let Rn=Me===0?200:Me===1?200+700*pn:Me===2?950+400*Ke:Me===3?1100+170*Ct:Me===4?(2400+2200*Nn)*(1-.6*Be):600+2200*(1-.7*wn);ne.frequency.setTargetAtTime(Rn*.6*(.8+.55*Sn)+1300*En,Ye,Me===4?.2:.35),de.gain.setTargetAtTime(Me===4?.3*Nn*(1-Be):0,Ye,.2),Ae.frequency.setTargetAtTime(5+5*Nn,Ye,.3),We.gain.setTargetAtTime(Me===4?.02*Nn*(1-Be):Me===5?.005*(1-wn):0,Ye,.3)}Me===4&&(Pe-=Ve,Pe<=0&&(Pe=.62-.36*Nn,De(33,(.06+.16*Nn)*(1-Be),Ye,.28))),Qe-=Ve,Qe<=0&&Me!==4&&Me!==2&&(Qe=Me===5?2+Math.random()*3:3.5+Math.random()*4,Le(qn[3+Math.floor(Math.random()*5)]+12,(Me===5?.028:.018)*(1-.5*wn),Ye,3.2,.12,3))}return{start:hi,laeuft:()=>pt&&!Ce,aus:()=>Ce,schalte(){Ce=!Ce;try{sessionStorage.setItem("lw-ton",Ce?"aus":"an")}catch{}return Ce?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),pt=!1):hi(),!Ce},takt(Ve,Ye,Be,rt,Rt){if(!pt||Ce)return;let st=f.currentTime;Math.abs((Rt||0)-Nt)>.02&&(Nt=Rt||0,Ln||L.gain.setTargetAtTime(Ot(),st,2.2)),Me=rt?5:Ye<G.ideen[0]?0:Ye<G.ring[0]?1:Ye<G.zuend?2:Ye<G.linie?3:4,Ye<G.loesungen-.02?Ct=0:Ye>=G.linie&&(Ct=8),Ye<G.ideen[0]?pn=0:Ye>=G.ring[0]&&(pn=1),Nn=v(G.linie,_e,Ye),Ke=v(G.ring[0],G.zuend,Ye),wn=v(.84,.97,Ye);let ie=Math.min(1,Math.abs(Be)*9);if(Sn+=(ie-Sn)*(1-Math.exp(-Ve*4)),En*=Math.exp(-Ve*.55),ve.gain.setTargetAtTime(ie*(M?.06:.1),st,.12),qe.frequency.setTargetAtTime(350+ie*1500,st,.2),!mn){let Rn=document.querySelector(".lw-weg");mn=Math.max(4e3,(Rn?Rn.offsetHeight:0)-innerHeight)}ui=Yn<0?0:Math.abs(Ye-Yn)*mn,Yn=Ye,M?Lt(Ve,st):tn(Ve,st)},ereignis(Ve,Ye){if(!pt||Ce)return;let Be=f.currentTime;if(M)if(Ve==="idee")pn=x(Ye,0,1);else if(Ve==="wunsch"){let rt=x(Math.floor(pn*Ei.length),0,Ei.length-1);An(.05,Be,.035,"bandpass",2600,1,.003),Le(Ei[rt],.095,Be,2.2,.004),Le(Ei[rt]+7,.045,Be+.09,2.2)}else if(Ve==="ring")Ms=!0,Le(69,.07,Be,3,.05),Le(76,.04,Be+.1,2.8,.05);else if(Ve==="enger")An(.035,Be,1,"bandpass",1400,.8,2.2);else if(Ve==="zuenden2")Me=3,Ct=0,on=0,xr=Be+.03,Ms=!0,De(34,.42,Be,2.4),De(46,.2,Be,2),An(.1,Be,.9,"lowpass",900,.5,.01),[58,62,65,70,74,77].forEach((rt,Rt)=>Le(rt,.07,Be+.035*Rt,3.4)),En=.4;else if(Ve==="muendung"){Ct=Math.max(Ct,Math.min(8,Ye+1)),Ms=!0;let rt=Si[Xi[Ct]];Le(rt.toene[3]+12,.055,Be,2.6,.02),De(rt.pad[0]<34?rt.pad[0]+12:rt.pad[0],.14,Be,1.6)}else if(Ve==="bruch")Me=5,ji=0,on=0,xr=Be+.03,Ms=!0,Ys=0,De(29,.5,Be,3.2),De(41,.3,Be,2.8),An(.12,Be,3,"highpass",2500,.5,.01),[53,57,60,65,69,72,77,81,84].forEach((rt,Rt)=>Le(rt,.075,Be+.03*Rt,4.2)),En=1;else if(Ve==="bahn")ca.length<4&&ca.push([[65,67,69,72,74,77,81][Ye%7],.06,2.2]);else if(Ve==="werk"){let rt=Si[as];De(rt.pad[0]+12,.25,Be,2.2),An(.05,Be,2,"highpass",2500,.5,.25),rt.toene.concat([rt.toene[0]+12,rt.toene[2]+12]).forEach((Rt,st)=>Le(Rt+12,.055,Be+.04*st,3.6)),En=.5}else Ve==="welle"?ca.length<3&&ca.push([Si[as].toene[Math.floor(Math.random()*4)]+12,.06,2.4]):Ve==="zuenden"?(Le(74,.09,Be,2.6),Le(81,.05,Be+.12,2.4)):Ve==="funke"?(Le(62,.08,Be,2.6),Le(69,.06,Be+.14,2.6),Le(74,.05,Be+.28,2.8)):Ve==="feld"?(Le(77,.04,Be,2.4),Le(81,.03,Be+.12,2.4)):Ve==="tipp"&&Le([72,74,77,79,81,84][Ye%6],.018,Be,.7);else if(Ve==="idee")pn=x(Ye,0,1);else if(Ve==="wunsch"){let rt=$n[x(Math.floor(pn*$n.length),0,$n.length-1)];An(.05,Be,.035,"bandpass",2600,1,.003),Le(rt,.09,Be,2.6,.006,3),Le(rt+7,.04,Be+.08,2.4,.01,3),ce.gain.setTargetAtTime(1.18,Be,.03),ce.gain.setTargetAtTime(1,Be+.09,.22)}else Ve==="ring"?(Le(69,.05,Be,3.6,.45,2.5),Le(76,.03,Be+.1,3.4,.5,2.5)):Ve==="enger"?An(.05,Be,1,"bandpass",1400,.8,2.2):Ve==="zuenden2"?(De(26,.5,Be,2.6),De(38,.3,Be,2.2),An(.14,Be,1.2,"lowpass",500,.5,.01),[62,69,74].forEach((rt,Rt)=>Le(rt,.05,Be+.02*Rt,4,.15,2.5)),En=.5):Ve==="muendung"?(Ct=Math.max(Ct,Math.min(8,Ye+1)),Le([62,64,66,69,71,74,76,78][Ye%8],.055,Be,3.2,.18,2.5),De(38,.1,Be,1.6)):Ve==="bruch"?(Me=5,Ne=0,U=0,De(26,.6,Be,3.6),De(38,.35,Be,3.2),An(.07,Be,3.2,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,Rt)=>Le(rt,.05,Be+.015*Rt,5,.06,3)),[[62,0,1.6],[69,.45,1.6],[74,.9,1.8],[78,1.5,3.6]].forEach(rt=>Le(rt[0],.075,Be+rt[1],rt[2],.07,3.5)),En=1):Ve==="bahn"?(Ne=[0,2,1,3,0,2,3][Ye%7],$i=2.5,Wt=0,De(Kt[Ne][0]+12,.16,Be,2),An(.03,Be,1.2,"highpass",2200,.5,.15),Le([62,66,69,74,78,81,86][Ye%7],.06,Be,2.8,.05,3),Le(Kt[Ne][5]+12,.035,Be+.12,2.6,.05,3),En=Math.max(En,.4)):Ve==="werk"?(Ne=0,$i=4,Wt=0,De(26,.42,Be,3),De(38,.3,Be,2.6),An(.05,Be,2.6,"highpass",2200,.5,.01),[50,57,62,66,69,74].forEach((rt,Rt)=>Le(rt,.045,Be+.015*Rt,4.5,.06,3)),[[69,.35,1.4],[74,.7,1.4],[78,1.1,3.2]].forEach(rt=>Le(rt[0],.06,Be+rt[1],rt[2],.07,3.5)),En=.8):Ve==="welle"?Le(qn[4+Math.floor(Math.random()*4)]+12,.035,Be,2.6,.06,2.5):Ve==="zuenden"?(Le(74,.06,Be,2.8,.02,3),Le(81,.03,Be+.1,2.6,.02,3)):Ve==="funke"?(Le(62,.05,Be,3,.05,3),Le(69,.04,Be+.15,3,.05,3),Le(74,.035,Be+.3,3,.05,3)):Ve==="feld"?(Le(74,.03,Be,2.4,.03,3),Le(81,.02,Be+.12,2.4,.03,3)):Ve==="tipp"&&Le([74,76,78,81,83,86][Ye%6],.014,Be,.7,.02,2.5)},ducke(Ve){Ln=Ve,f&&pt&&L.gain.setTargetAtTime(Ot(),f.currentTime,Ve?.25:.8)},pegel(){if(!K)return 0;let Ve=new Float32Array(K.fftSize);K.getFloatTimeDomainData(Ve);let Ye=0;for(let Be=0;Be<Ve.length;Be++)Ye+=Ve[Be]*Ve[Be];return Math.sqrt(Ye/Ve.length)},zustand(){return f?f.state:"keiner"},leiser(){return Nt},stille(Ve){Math.abs(Ve-ut)<.01||(ut=Ve,f&&pt&&!Ln&&L.gain.setTargetAtTime(Ot(),f.currentTime,.6))},stilleWert(){return ut}}}let Mn=s==="p"||s==="q"?Nv(s):(function(c){let M=/^s[2-5]$/.test(c)?+c[1]:0,w=M>=2;w&&(c="s");let f=null,L,Y,K,ce,ne=[],Ae,de,ve=!1,qe=!1,We=!1,it=0,et=0,Ce=0,pt=0,Ln=1.5;try{ve=sessionStorage.getItem("lw-ton")==="aus"}catch{}let Nt=[[73.42,110,174.61,261.63,329.63],[58.27,87.31,146.83,220,261.63],[87.31,130.81,220,329.63,392],[65.41,98,164.81,246.94,293.66]],ut=c==="x"||c==="y",_t=c==="v"||c==="w"||ut,Ot=c==="z"||c==="zz",Tt=c==="zz",Me=/^z[1-4]$/.test(c),pn=Me?+c[1]:0,Ct=c==="x"||Ot?"t":c==="y"?"w":Me?["t","u","w","v"][pn-1]:c,Nn=c==="z2"?[[73.42,110,146.83,185,220],[61.74,92.5,123.47,146.83,185],[98,146.83,196,246.94,293.66],[110,164.81,220,277.18,329.63]]:c==="z3"?[[110,164.81,220,277.18,329.63],[82.41,123.47,164.81,207.65,246.94],[92.5,138.59,185,220,277.18],[73.42,110,146.83,185,220]]:Ct==="v"?[[98,146.83,196,246.94,293.66],[82.41,123.47,196,246.94,329.63],[65.41,130.81,196,261.63,329.63],[73.42,146.83,220,293.66,369.99]]:Ct==="w"?[[110,164.81,220,277.18,329.63],[138.59,164.81,220,277.18,329.63],[73.42,146.83,220,293.66,369.99],[82.41,123.47,207.65,246.94,329.63]]:Ct==="t"?[Nt[2],Nt[3],Nt[0],Nt[1]]:Ct==="u"?[[73.42,110,185,293.66,329.63],[65.41,98,164.81,261.63,293.66],[98,146.83,246.94,293.66,392],[110,164.81,220,293.66,329.63]]:Nt,Ke=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98],wn=Ct==="w"?[554.37,659.25,739.99,880,987.77,1108.73]:Ct==="u"||Ct==="v"?[587.33,659.25,783.99,880,987.77,1174.66]:[587.33,698.46,783.99,880,1046.5,1174.66],Sn=Ct==="t"?41:Ct==="w"?40:38,_i=Ct==="w"?[277.18,329.63,369.99,440,493.88,554.37,659.25,739.99,880,987.77,1108.73,1318.51,1479.98,1760,1975.53]:Ct==="u"||Ct==="v"?[293.66,329.63,392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51,1567.98,1760,1975.53]:[293.66,349.23,392,440,523.25,587.33,698.46,783.99,880,1046.5,1174.66,1396.91,1567.98,1760,2093],En=1,Tn=0,Si=null,Xi=-1,Yr=null,Kr=null,Ei=0,ss=c==="s"||c==="t"||c==="u"||_t||Ot||Me,xr=c==="r"||ss,on=1,as=.55,Ms=0,lr=()=>ve||We?0:as*(1-.8*it)*(1-.85*Ms)*(1-.75*Ei),Ys={};function ji(h,m){let d=h+"/"+(m||0);if(Ys[d])return Ys[d];let b=Math.floor(f.sampleRate*h),S=Ys[d]=f.createBuffer(2,b,f.sampleRate);for(let T=0;T<2;T++){let R=S.getChannelData(T);for(let z=0;z<b;z++)R[z]=(Math.random()*2-1)*(m?Math.pow(1-z/b,m):1)}return S}function ca(){let h=window.AudioContext||window.webkitAudioContext;if(!h)return!1;f=(function(){try{return new h(l?{latencyHint:"playback"}:{})}catch{return new h}})(),L=f.createGain(),L.gain.value=0;let m=f.createDynamicsCompressor();m.threshold.value=-16,m.ratio.value=4,m.attack.value=.01,m.release.value=.3,ce=f.createAnalyser(),ce.fftSize=1024,L.connect(m),m.connect(ce),ce.connect(f.destination),K=f.createConvolver(),K.buffer=ji(l?2.4:3.8,2.6);let d=f.createGain();d.gain.value=.6,K.connect(d),d.connect(L),Y=f.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=230,Y.Q.value=.5,Y.connect(L),Y.connect(K),Nn[0].forEach(function(S,T){let R=f.createGain();R.gain.value=0,R.connect(Y);let z=[-7,6].map(function(se){let oe=f.createOscillator();return oe.type="sawtooth",oe.frequency.value=S,oe.detune.value=se+(T-2)*1.5,oe.connect(R),oe.start(),oe}),V=f.createOscillator(),$=f.createGain();V.frequency.value=.05+T*.023,$.gain.value=.012,V.connect($),$.connect(R.gain),V.start(),ne.push({g:R,os:z})});let b=f.createBufferSource();return b.buffer=ji(2,0),b.loop=!0,de=f.createBiquadFilter(),de.type="bandpass",de.frequency.value=500,de.Q.value=.7,Ae=f.createGain(),Ae.gain.value=0,b.connect(de),de.connect(Ae),Ae.connect(L),Ae.connect(K),b.start(),Si=ji(.05,1.5),xr&&(Yr=ji(.3,2),Kr=ji(2,0)),[[1.6,1.5],[1.3,1.8],[1.1,1.6],[.7,3]].forEach(S=>ji(S[0],S[1])),!0}function nn(h,m,d,b,S){if(!qe||ve)return;let T=f.currentTime+(d||0),R=b||2.4;h*=on;let z=f.createGain();z.gain.setValueAtTime(0,T),z.gain.linearRampToValueAtTime(m,T+.008),z.gain.exponentialRampToValueAtTime(1e-4,T+R);let V=f.createOscillator();V.type="sine",V.frequency.value=h,V.connect(z);let $=f.createOscillator(),se=f.createGain();$.type="sine",$.frequency.value=h*2.76,se.gain.value=.22,$.connect(se),se.connect(z);let oe=z;S&&(oe=f.createGain(),z.connect(oe),S.push({g:oe,von:T,bis:T+R}));let O=oe;if(f.createStereoPanner){let gt=f.createStereoPanner();gt.pan.value=Math.random()*1.4-.7,oe.connect(gt),O=gt}let Ue=f.createGain();Ue.gain.value=.45,O.connect(Ue),Ue.connect(L),O.connect(K),V.start(T),$.start(T),V.stop(T+R+.1),$.stop(T+R+.1)}function un(h,m){if(!qe||ve)return;let d=f.currentTime;nn(h,m,0,1.1),h<900&&nn(h*2,m*.5,0,.8);let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Si,S.type="bandpass",S.frequency.value=2600,S.Q.value=1,T.gain.setValueAtTime(m*1.1,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.04),b.connect(S),S.connect(T),T.connect(L),b.start(d)}let hn=h=>440*Math.pow(2,(h-69)/12)*on,Dn=h=>Math.max(f.currentTime,h||0),Kt=Me?[[41,36,38,34],[38,35,43,45],[45,40,42,38],[43,40,36,38]][pn-1]:Ct==="v"?[43,40,36,38]:Ct==="w"?[45,49,50,52]:Ct==="t"?[41,36,38,34]:Ct==="u"?[38,36,43,45]:[38,34,41,36],$n=[38,41,43,45],Ne=[[[62,0,1],[65,1,1],[69,2,2]],[[70,0,1.5],[69,1.5,.5],[65,2,2]],[[69,0,1],[72,1,1],[77,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]]],U=60/(Me?[92,100,112,76][pn-1]:Ct==="u"?104:Ct==="w"?80:92)/2,Pe=0,Qe=0,Yn=0,mn=0,ui=0,Wt=0,Ii=0,er=-1,$i=0,qn=0,Ai=0,fn=0,Se=0,Le=-1,De=-1,An=0,hi=0,_r=0,_n=0,Lt=0,tn=0,Ve=0,Ye=0,Be=0,rt=[],Rt=!1;function st(h,m){Ce=h;let d=Dn(m);ne.forEach((b,S)=>b.os.forEach(function(T){T.frequency.cancelScheduledValues(d),T.frequency.setTargetAtTime(Nn[h][S]*on,d,.04)}))}function ie(h,m,d,b,S,T){if(rt.length>40){let gt=f?f.currentTime:0;rt=rt.filter(rn=>rn.bis>gt)}if(!qe||ve||!(m>0))return;m*=2.8;let R=Dn(d),z=hn(h),V=S||.07,$=Math.max(.2,b||1.2),se=f.createGain();se.gain.setValueAtTime(1e-4,R),se.gain.linearRampToValueAtTime(m,R+V),se.gain.setTargetAtTime(m*.7,R+V,.35),se.gain.setTargetAtTime(1e-4,R+$,.18);let oe=f.createBiquadFilter();oe.type="lowpass",oe.Q.value=.4,oe.frequency.value=Math.min(T?3200:2400,z*(T||3.2)),oe.connect(se),[[z,"sawtooth",.5],[z,"triangle",.6],[z/2,"triangle",.45]].forEach(function(gt){let rn=f.createOscillator(),Cn=f.createGain();rn.type=gt[1],rn.frequency.value=gt[0],Cn.gain.value=gt[2],rn.connect(Cn),Cn.connect(oe),rn.start(R),rn.stop(R+$+1.3)});let O=f.createGain();se.connect(O),rt.push({g:O,von:R,bis:R+$+1.4});let Ue=f.createGain();Ue.gain.value=.5,O.connect(Ue),Ue.connect(L),O.connect(K)}function Rn(h){rt.forEach(m=>{m.bis>h&&m.g.gain.setTargetAtTime(0,h,.045)}),rt=[]}let $r=l?.45:.25,Li=[],Rr=0,Ui=-9;function yr(h,m,d){if(!(m<f.currentTime+.03)&&(Li.push({g:h,von:m,bis:d}),Li.length>120)){let b=f.currentTime;Li=Li.filter(S=>S.von>b)}}function li(h){Li.forEach(function(m){m.von>h+.012&&(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h))}),Li=[],rt=rt.filter(function(m){return m.von>h+.012?(m.g.gain.cancelScheduledValues(h),m.g.gain.setValueAtTime(0,h),!1):!0})}function Ca(h){for(_n<h-.5&&(_n=h+.02);_n<h-.06;)Lt%8===0&&(Lt>>3)%4===0&&tn++,Lt++,_n+=U;for(;_n<h+$r;)(Me?Kx:Ot?Hx:ut?zx:_t?Ux:c==="t"?Px:c==="u"?Lx:w?n_:Ax)(_n),_n+=U}function ae(h,m,d){if(!qe||ve||!(m>0))return;m*=1.3;let b=Dn(d),S=hn(h),T=f.createOscillator(),R=f.createOscillator(),z=f.createGain(),V=f.createGain();T.type="sine",T.frequency.value=S,R.type="sine",R.frequency.value=S*2,z.gain.value=.5,R.connect(z),z.connect(V),T.connect(V),V.gain.setValueAtTime(1e-4,b),V.gain.exponentialRampToValueAtTime(m,b+.005),V.gain.exponentialRampToValueAtTime(1e-4,b+1.1);let $=f.createGain();$.gain.value=.4,V.connect(L),V.connect($),$.connect(K),T.start(b),R.start(b),T.stop(b+1.2),R.stop(b+1.2);let se=f.createBufferSource(),oe=f.createBiquadFilter(),O=f.createGain();se.buffer=Yr,oe.type="lowpass",oe.frequency.value=260,oe.Q.value=.7,O.gain.setValueAtTime(m*1.2,b),O.gain.exponentialRampToValueAtTime(1e-4,b+.22),se.connect(oe),oe.connect(O),O.connect(L),se.start(b),yr(V,b,b+1.2),yr(O,b,b+.3)}function Et(h,m,d){if(!qe||ve||!(m>0))return;m*=2.6;let b=Dn(d),S=hn(h),T=f.createGain(),R=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.01),T.gain.exponentialRampToValueAtTime(1e-4,b+.24),R.type="lowpass",R.frequency.value=1e3,R.Q.value=.5,R.connect(T),[[S,.6],[S*2,.3]].forEach(function(V){let $=f.createOscillator(),se=f.createGain();$.type="sawtooth",$.frequency.value=V[0],se.gain.value=V[1],$.connect(se),se.connect(R),$.start(b),$.stop(b+.3)});let z=f.createGain();z.gain.value=.6,T.connect(z),z.connect(L),T.connect(K),yr(T,b,b+.3)}function ii(h,m){if(!qe||ve||!(h>0))return;let d=Dn(m),b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Si,S.type="bandpass",S.frequency.value=1500,S.Q.value=.6,T.gain.setValueAtTime(h,d),T.gain.exponentialRampToValueAtTime(1e-4,d+.045),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(d),yr(T,d,d+.1)}function bs(h,m,d){if(!qe||ve)return;let b=Dn(m),S=f.createBufferSource(),T=f.createBiquadFilter(),R=f.createGain();S.buffer=Kr,S.loop=!0,T.type="bandpass",T.frequency.value=2600,T.Q.value=.4,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(h,b+d),R.gain.exponentialRampToValueAtTime(1e-4,b+d+.08),S.connect(T),T.connect(R),R.connect(L),R.connect(K),S.start(b),S.stop(b+d+.2)}function Cr(h,m,d,b,S,T,R){(R||Ne)[h].forEach(function(z){ie(z[0],b,m+z[1]*d,z[2]*d*.95),T&&ie(z[0]-12,b*.55,m+z[1]*d,z[2]*d*.95,.06,4.2),S&&nn(hn(z[0]+12)/on,b*.5,Math.max(0,m+z[1]*d-f.currentTime),2.2,rt)})}function bx(h,m,d,b,S,T){if(!$i){let oe=document.querySelector(".lw-weg");$i=Math.max(4e3,(oe?oe.offsetHeight:0)-innerHeight)}let R=er<0?0:m-er,z=Math.abs(R)*$i,V=R>0;er=m,Ii=m,Pe=b?5:m<G.ideen[0]?0:m<G.ring[0]?1:m<G.zuend?2:m<G.linie?3:4,m<G.loesungen-.02?Qe=0:m>=G.linie&&(Qe=8),m<G.ideen[0]?Tn=0:m>=G.ring[0]&&(Tn=1),Yn=Pe===4?x((m-G.linie)/(_e-G.linie),0,1):0,mn=v(.84,.97,m),ui+=(T-ui)*(1-Math.exp(-h*4));let $=Math.min(1,ui*1.6);Wt+=($-Wt)*(1-Math.exp(-h*($>Wt?5:.7))),ss&&S<Ve&&(Wt=Math.max(Wt,.7));let se=Pe===4&&!ss?v(.93,.985,Yn):0;(Math.abs(se-Ei)>.03||se===0!=(Ei===0))&&(Ei=se,We||L.gain.setTargetAtTime(lr(),S,.08)),w&&e_(h,S,T),c==="r"?Sx(z,V,S):Ca(S)}function Sx(h,m,d){if(Pe===0||Pe===2)Ce!==0&&d>hi&&st(0),An=0;else if(Pe===1){let S=Math.min(3,Math.floor(Tn*4));S!==An&&(An=S,st(S),m&&(ie(Kt[S]+12,.05,0,2.8,.25),ae(Kt[S],.12)))}let b=-1;if(Pe===4&&Yn<.93&&(b=Math.min(31,Math.floor(Yn/.93*32))),b!==Le){if(b>=0&&m&&d-Se>.05){Se=d;let S=b>>3;S!==De&&(De=S,st([0,2,1,0][S]),ie([69,72,74,76][S],.06+.012*S,0,2.4,.12),ae($n[S],.22+.06*S)),Et($n[S]+(b%2?12:0),(.05+.05*Yn)*(b%4===0?1.3:1)),b%4===2&&ae($n[S],.08+.12*Yn),b===26&&bs(.05,0,1.2)}Le=b}if(Pe!==4&&(De=-1),(Pe===3||Pe===5)&&d>hi){qn+=h;let S=Pe===3?115:95*(1+1.5*mn);if(qn>=S&&(qn=0,d-Se>.07)){Se=d;let T=Ai%16,R=1-.65*mn;Pe===5&&T===0&&Ai>0&&(fn=(fn+1)%4,st(fn),ae(Kt[fn],.2*R),mn<.3&&d-_r>1.7&&(_r=d,Cr(fn,d+.02,.36,.06,!1))),Et(Kt[Ce]+[0,12,7,12][T%4],Pe===3?.03+.03*ui:(.035+.045*ui)*R),Ai++}}else qn=0}let Pa="aus",Sp=0,Ep=1;function Ex(h){if(!qe||ve)return;let m=Dn(h),d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=Si,b.type="bandpass",b.frequency.value=2300,b.Q.value=2.5,S.gain.setValueAtTime(.42,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.06),d.connect(b),b.connect(S),S.connect(L),d.start(m),[[820,.08,.05],[1730,.04,.035]].forEach(function(T){let R=f.createOscillator(),z=f.createGain();R.type="triangle",R.frequency.value=T[0],z.gain.setValueAtTime(T[1],m),z.gain.exponentialRampToValueAtTime(1e-4,m+T[2]),R.connect(z),z.connect(L),R.start(m),R.stop(m+.1)})}function wx(h){let m=0;for(let d=_n-U;d>h+.012;d-=U)m++;for(let d=1;d<=m;d++)(Lt-d)%32===0&&tn--;Lt=Math.max(0,Lt-m),_n-=m*U}function yg(h,m,d){if(Pa==="ruhe")return m===0&&Ce!==0&&st(0,h),(m===0||m===4)&&ae(38,m?.035:.06,h),m===0&&d%2===0&&(ie(57,.02,h,U*11,.5),ie(62,.014,h,U*11,.5)),!0;if(Pa==="wirbel"){let b=Sp;m===0&&Ce!==3&&st(3,h),m===0||m===4||b>.5&&(m===3||m===6)?ae(36,(m===0?.18:.11)+.14*b,h):b>.7&&ae(36,.05+.5*(b-.7),h),b>.84&&ae(36,.04+.42*(b-.7),h+U/2),Et(36+(m%2?12:0),.04+.05*b,h),b>.25&&(ii(.012+.035*b,h),ii(.008+.025*b,h+U/2));let S=Math.min(3,Math.floor(b*4));if(S!==De||m===0&&h-Be>U*3.5){let T=S!==De;De=S,Be=h,ie([67,69,70,72][S],.055+.04*b,h,U*(T&&m?5:7.5),.1),S===3&&(ie(60,.045,h,U*7.5,.12),ie(55,.045,h,U*7.5,.12))}return!0}if(Pa==="stopp")return m===0&&ae(36,.035,h),!0;if(Pa==="finale"){let b=[2,3,0,1][d],S=Kt[b],T=1.2,R=[.42,0,0,.18,.3,0,.22,.12][m];return m===0&&b!==Ce&&st(b,h),R&&Math.abs(h-Ui)>.05&&ae(S,R*T,h),m===0&&ae(S-12,.16*T,h),Et(S+(m%2?12:0),.075*T,h),m===0&&(Cr(b,h,U*2,.1,!0,!0),[S+12,S+19,S+24].forEach(function(z){ie(z,.04,h,U*7.6,.08,4)})),!0}return!1}function Tx(h,m){let d=Pa;if(h!==d){Pa=h,De=-1;{let b=h==="aus"?1:.16;b!==Ep&&(Ep=b,Ur())}if(h==="finale"&&(d==="stopp"||d==="wirbel")){let b=U*2,S=m+2*b;li(m),Rn(m),Lt=0,tn=0,Rt=!1,_n=S,Wt=Math.max(Wt,.8),Ve=S+8*b,st(2,m),[[41,.045,5.5],[48,.03,5],[53,.045,5],[57,.036,5],[60,.04,4],[65,.04,3.6],[69,.034,3.2],[72,.034,3.2],[77,.04,3.2]].forEach(function(T){ie(T[0],T[1],m+.015,b*2.3,.045,T[2])}),ae(41,.42,m+.015),ae(29,.22,m+.015),Ex(m+.015),ae(41,.15,m+b),Et(41,.07,m+b),ae(36,.2,m+1.5*b),Et(36,.08,m+1.5*b),ae(36,.25,m+1.75*b),Et(48,.09,m+1.75*b)}else li(m),(h!=="aus"||d!=="finale")&&Rn(m),wx(m)}}function Ax(h){let m=Lt%8,d=(Lt>>3)%4;if(m===0&&d===0&&tn++,Pa!=="aus"&&Pe===5&&yg(h,m,d)){Lt++;return}let b=Pe===0||Pe===2||Pe===4&&Yn>.55,S=b?0:d,T=Kt[S],R=Wt,z=1-.7*mn;if(m===0&&S!==Ce&&st(S,h),Pe===0)m===0&&ae(38,.04,h);else if(Pe===1)m===0&&(ae(T,.07+.1*R,h),ie(T+12,.023+.016*Tn,h,U*7,.3)),R>.12&&Et(T+(m%2?12:0),.02+.035*R,h);else if(Pe===2){let V=v(G.ring[0],G.zuend,Ii);m%2===0&&ae(m%4?45:38,.06+.2*V,h),Et(38+(m%2?12:0),.03+.05*V,h),m===0&&ie(57,.04+.03*V,h,U*7,.2)}else if(Pe===3)m===0?ae(T,.16+.1*R,h):m===4&&ae(T,.07+.06*R,h),Et(T+(m%2?12:0),.03+.04*R,h),m===0&&Qe>=[1,3,5,7][d]&&Cr(d,h,U*2,.05+.03*R+.004*Qe,Qe>=7);else if(Pe===4){let V=Yn;if(Ei<.5){m===0||m===4||V>.5&&(m===3||m===6)?ae(T,(m===0?.2:.12)+.14*V,h):V>.72&&ae(38,.05+.5*(V-.72),h),V>.84&&ae(38,.04+.45*(V-.72),h+U/2),Et(T+(m%2?12:0),.045+.05*V,h),V>.3&&(ii(.012+.035*V,h),ii(.008+.025*V,h+U/2));let $=Math.min(3,Math.floor(V*4));if($!==De||m===0&&h-Be>U*3.5){let se=$!==De;De=$,Be=h,ie([69,72,74,76][$],.06+.04*V,h,U*(se&&m?5:7.5),.1),$===3&&(ie(64,.05,h,U*7.5,.12),ie(57,.05,h,U*7.5,.12))}}}else{let V=(.25+.75*R)*z,$=[.4,0,0,.16,.28,0,.2,0][m],se=tn===1&&Rt,oe=Math.abs(h-Ui)>.05;$&&oe&&(mn<.6||m===0)&&ae(T,$*V,h),se&&m===0&&ae(T-12,.19*V,h),mn<.6&&oe&&Et(T+(m%2?12:0),(.03+.05*R)*z,h),m===0&&(tn%2===1&&mn<.5?Cr(d,h,U*2,(.05+.05*R)*z,!0,se):ie(T+24,(.035+.02*R)*z,h,U*7.5,.25)),tn%2===0&&(m===2||m===5)&&mn<.6&&nn(Ke[4+Lt*3%6],.03*V,Math.max(0,h-f.currentTime),2)}Pe!==4&&(De=-1),Lt++}let Ia=[[[65,0,1],[69,1,1],[72,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,1],[74,1,1],[77,2,2]],[[77,0,1.5],[74,1.5,.5],[70,2,1],[72,3,1]]],Ll=[[[72,0,1.5],[69,1.5,.5],[77,2,2]],[[76,0,1],[79,1,1],[76,2,2]],[[77,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[70,1,1],[72,2,2]]],Rx=[69,67,74,76],Cx=[[66,67,71,74],[69,72,74,76]],gh=[0,7,12,0,7,12,0,7],wp=[1.4,.8,.85,1.25,.8,.85,1.25,.8],vh=0;function Tp(h){let m=Math.max(h,_n);for(;m-U>h+.01;)m-=U;if(m-Ye>U*.9){Ye=m;let d=Kt[Ce]||Kt[0];ae(d>46?d-12:d,.14,m),Et(d+12,.07,m)}}function os(h,m){let d=f.createBufferSource(),b=f.createBiquadFilter(),S=f.createGain();d.buffer=ji(1.3,1.8),b.type="highpass",b.frequency.value=3200,b.Q.value=.5,S.gain.setValueAtTime(1e-4,h),S.gain.exponentialRampToValueAtTime(m,h+.03),S.gain.exponentialRampToValueAtTime(1e-4,h+1.25),d.connect(b),b.connect(S),S.connect(L),S.connect(K),d.start(h)}function Px(h){let m=Lt%8,d=(Lt>>3)%4;m===0&&d===0&&tn++,on!==1&&Pe!==5&&m===0&&(on=1,Ce=-1);let b=Pe===0||Pe===2?0:Pe===4&&Yn>.55?1:d,S=Kt[b],T=Wt,R=1-.7*mn;if(m===0&&b!==Ce&&st(b,h),Pe===0)m===0&&ae(41,.04,h);else if(Pe===1)m===0&&(ae(S,.07+.1*T,h),ie(S+12,.023+.016*Tn,h,U*7,.3),ie(S+19,.011+.01*Tn,h,U*7,.4)),T>.12&&Et(S+(m%2?12:0),.02+.035*T,h);else if(Pe===2){let z=v(G.ring[0],G.zuend,Ii);m%2===0&&ae(m%4?36:41,.06+.2*z,h),Et(41+(m%2?12:0),.03+.05*z,h),m===0&&ie(60,.04+.03*z,h,U*7,.2)}else if(Pe===3)m===0?ae(S,.16+.1*T,h):m===4&&ae(S,.07+.06*T,h),Et(S+[0,12,7,12][m%4],.03+.04*T,h),m===0&&Qe>=[1,3,5,7][d]&&Cr(d,h,U*2,.05+.03*T+.004*Qe,Qe>=7,!1,Ia);else if(Pe===4){let z=Yn;m===0||m===4||z>.5&&(m===3||m===6)?ae(S,(m===0?.2:.12)+.14*z,h):z>.72&&ae(36,.05+.5*(z-.72),h),z>.84&&ae(36,.04+.45*(z-.72),h+U/2),Et(S+(m%2?12:0),.045+.05*z,h),z>.3&&(ii(.012+.035*z,h),ii(.008+.025*z,h+U/2));let V=Math.min(3,Math.floor(z*4));if(V!==De||m===0&&h-Be>U*3.5){let $=V!==De;De=V,Be=h,ie([67,72,74,76][V],.06+.04*z,h,U*($&&m?5:7.5),.1),V===3&&(ie(72,.042,h,U*7.5,.12),ie(67,.042,h,U*7.5,.12),ie(60,.036,h,U*7.5,.12))}}else{let z=(.25+.75*T)*R,V=[.42,0,0,.14,.28,0,.2,.1][m],$=tn===1&&Rt,se=tn%2===1;V&&(mn<.6||m===0)&&ae(S,V*z,h),$&&m===0&&ae(S-12,.19*z,h),mn<.6&&Et(S+[0,12,7,12][m%4],(.03+.05*T)*R,h),m===0&&(mn<.5?(ie(S+12,(.026+.02*T)*R,h,U*7.5,.2,4.5),Cr(d,h,U*2,(.05+.05*T)*R,se||$,!se||$,se?Ia:Ll)):ie(S+24,(.035+.02*T)*R,h,U*7.5,.25))}Pe!==4&&(De=-1),Lt++}function Ix(h,m,d){let b=U*2;if(h==="ring")ie(48,.05,0,3.2,.3),ie(55,.04,0,3.2,.3),ae(48,.22);else if(h==="muendung")Qe=Math.max(Qe,Math.min(8,m+1)),Tp(d);else if(h==="zuenden2")on=1,li(d),Qe=0,Pe=3,Lt=0,_n=d+.03,ae(29,.28),Cr(0,d+.04,b,.08,!0,!1,Ia);else if(h==="bruch"){let S=d+2*b;on=1,li(d),Rn(d),Pe=5,Lt=0,tn=0,Rt=!0,_n=S,Wt=Math.max(Wt,.8),Ve=S+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Et(41,.07,d+b),ae(48,.2,d+1.5*b),Et(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Et(53,.09,d+1.75*b),bs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;li(d),Rn(d),on=m?Math.pow(2,2/12):1,Lt=0,tn=0,Rt=!0,_n=S,Wt=Math.max(Wt,.7),Ve=S+8*b,st(0,d),[[41,.032,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(T=>ie(T[0],T[1],d+.012,b*2.2,.04,T[2])),ae(41,.4,d+.012),ae(29,.2,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(T=>nn(hn(T[0])/on,T[1],.015,4.5)),os(d,.06),ae(36,.14,d+b),ae(36,.19,d+1.5*b),Et(48,.07,d+1.5*b),ae(36,.25,d+1.75*b),Et(48,.09,d+1.75*b),bs(.03,d+.9*b,1.05*b)}}function Lx(h){let m=Lt%8,d=(Lt>>3)%4;m===0&&d===0&&tn++;let b=Pe===0||Pe===2||Pe===4&&Yn>.55,S=b?0:d,T=Kt[S],R=Wt,z=1-.7*mn,V=m===0||m===3||m===6;if(m===0&&S!==Ce&&st(S,h),Pe===0)m===0&&ae(38,.04,h);else if(Pe===1)m===0&&(ae(T,.07+.1*R,h),ie(T+12,.022+.015*Tn,h,U*7,.3),ie(T+19,.013+.012*Tn,h,U*7,.4)),R>.12&&ao(T,.018+.03*R,h,m);else if(Pe===2){let $=v(G.ring[0],G.zuend,Ii);V&&ae(38,.06+.2*$,h),ao(38,.03+.045*$,h,m),m===0&&(ie(57,.04+.03*$,h,U*7,.2),ie(50,.03+.02*$,h,U*7,.2))}else if(Pe===3){if(m===0?ae(T,.16+.1*R,h):V&&ae(T,.06+.06*R,h),ao(T,.028+.038*R,h,m,Qe>=5),m===0&&Qe>=[1,3,5,7][d]){let $=Rx[d];ie($,.045+.03*R+.004*Qe,h,U*7.5,.2,4),ie($-12,.03+.015*R,h,U*7.5,.25,4),Qe>=7&&nn(hn($+12)/on,.03,Math.max(0,h-f.currentTime),2.6,rt)}}else if(Pe===4){let $=Yn;V?ae(T,(m===0?.2:.11)+.14*$,h):$>.72&&ae(38,.05+.5*($-.72),h),$>.84&&ae(38,.04+.45*($-.72),h+U/2),ao(T,.04+.045*$,h,m,$>.4),$>.3&&(ii(.012+.035*$,h),ii(.008+.025*$,h+U/2));let se=Math.min(3,Math.floor($*4));if(se!==De||m===0&&h-Be>U*3.5){let oe=se!==De;De=se,Be=h,ie([69,71,74,76][se],.06+.04*$,h,U*(oe&&m?5:7.5),.1),se===3&&(ie(69,.05,h,U*7.5,.12),ie(62,.05,h,U*7.5,.12))}}else{let $=(.25+.75*R)*z,se=[.44,0,0,.24,0,0,.3,0][m],oe=tn===1&&Rt,O=oe||vh>0;if(se&&(mn<.6||m===0)&&ae(T,se*$,h),m===0&&(oe||R>.5)&&ae(T-12,.17*$,h),mn<.6&&(ao(T,(.03+.045*R)*z,h,m,O||R>.35),R>.3&&m%2&&ii(.008+.02*R,h)),m===0){let Ue=Cx[(tn+1)%2][d],gt=(.05+.045*R)*z;mn<.5?(ie(Ue,gt,h,U*7.6,.16,4),ie(Ue-12,gt*.6,h,U*7.6,.2,4.2),ie(T+12,gt*.5,h,U*7.6,.25,4.5),(O||tn%2===0)&&nn(hn(Ue+12)/on,gt*.5,Math.max(0,h-f.currentTime),3,rt)):ie(T+24,(.035+.02*R)*z,h,U*7.5,.25)}}Pe!==4&&(De=-1),Lt++}function Dx(h,m,d){let b=U*2;if(h==="ring")ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),ae(45,.22);else if(h==="muendung")Qe=Math.max(Qe,Math.min(8,m+1)),Tp(d);else if(h==="zuenden2")li(d),Qe=0,Pe=3,Lt=0,_n=d+.03,vh=0,ae(26,.28),[[50,.05],[57,.045],[62,.05],[69,.034]].forEach(S=>ie(S[0],S[1],d+.04,b*3.4,.08,4));else if(h==="bruch"){let S=d+2*b;li(d),Rn(d),Pe=5,Lt=0,tn=0,Rt=!0,vh=0,_n=S,Wt=Math.max(Wt,.8),Ve=S+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),[[38,.04,5.5],[45,.026,5],[50,.04,5],[57,.03,5],[62,.04,4.2],[66,.036,4],[69,.03,3.6],[74,.032,3.4],[78,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),Et(50,.06,d+b),Et(57,.075,d+1.5*b),Et(62,.09,d+1.75*b),ii(.03,d+1.5*b),ii(.04,d+1.75*b),bs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let S=d+2*b;li(d),Rn(d),Lt=0,tn=0,Rt=!0,vh=m?1:0,_n=S,Wt=Math.max(Wt,.7),Ve=S+8*b,st(0,d),[[38,.04,6.5],[45,.03,6],[50,.04,6],[57,.03,5],[62,.034,4.4],[66,.034,4],[74,.03,3.6],[78,.03,3.4]].forEach(T=>ie(T[0],T[1],d+.012,b*2.6,.03,T[2])),ae(38,.42,d+.012),ae(26,.24,d+.012),[[74,.08],[78,.07],[81,.06],[88,.045]].forEach(T=>nn(hn(T[0])/on,T[1],.015,5)),os(d,.055),ii(.025,d+1.5*b),ii(.035,d+1.75*b),bs(.03,d+.8*b,1.15*b)}}let Ri=_t?c==="v"?{sanftF:[0,1,2,3],epischF:[0,3,1,2],dom:3,hub:1,halt:[62,66,69],klang:[43,50,55,59,62,67,71,74,79],glocken:[79,83,86,91],tasten:null,sanft:[[[71,0,1.5],[69,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[76,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[76,3,1]],[[74,0,3],[69,3,1]],[[74,0,1.5],[71,1.5,.5],[67,2,2]],[[67,0,1],[71,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[69,0,2],[74,2,2]]],episch:[[[62,0,1],[67,1,2],[69,3,1]],[[71,0,1],[69,1,3]],[[67,0,1],[71,1,2],[72,3,1]],[[76,0,1.5],[74,1.5,.5],[72,2,1],[74,3,1]],[[71,0,1],[74,1,1],[79,2,2]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[76,1,1],[79,2,2]],[[79,0,1.5],[76,1.5,.5],[74,2,2]]]}:{sanftF:[0,1,2,3],epischF:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),halt:[64,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],sanft:[[[61,0,2],[64,2,2]],[[69,0,3],[68,3,1]],[[66,0,2],[69,2,2]],[[68,0,2],[71,2,2]],[[73,0,2],[71,2,1],[69,3,1]],[[64,0,3],[66,3,1]],[[69,0,2],[66,2,2]],[[64,0,4]]]}:null;Ri&&!Ri.episch&&(Ri.episch=Ri.sanft);let Ap=G.werk1[0]+.68*(G.werk1[1]-G.werk1[0]),Rp=G.werk2[0]+.68*(G.werk2[1]-G.werk2[0]),ei=0,cr=h=>h>46?h-12:h,Fx=h=>h.map(m=>[m[0]-12,m[1],m[2]]);function Cp(){let h=Ii;if(h<G.werk1[0]-.01?ei=0:h>G.werk2[1]+.012?ei=2:h>G.werk1[1]+.012?ei=h<G.werk2[0]-.01?1:Math.max(1,ei):ei=Math.min(1,ei),Pe<2)return{m:Pe,e:0};if(Pe<4)return{m:2,e:0};if(Pe===4)return{m:3,e:Yn,halt:Yn>.86};if(ei===0){let m=x((h-_e)/(Ap-_e),0,1);return{m:4,e:.4+.6*m,halt:m>.9}}if(ei===1){let m=x((h-G.werk1[2])/(Rp-G.werk1[2]),0,1);return m>.08?{m:4,e:.4+.56*m,halt:m>.82}:{m:5,e:0}}return{m:5,e:0}}function Jr(h,m,d,b){if(rt.length>60){let oe=f?f.currentTime:0;rt=rt.filter(O=>O.bis>oe)}if(!qe||ve||!(m>0))return;m*=2.2;let S=Dn(d),T=hn(h),R=Math.max(.3,b||1.2),z=f.createGain(),V=f.createBiquadFilter();z.gain.setValueAtTime(1e-4,S),z.gain.linearRampToValueAtTime(m,S+.014),z.gain.setTargetAtTime(m*.28,S+.014,.32),z.gain.setTargetAtTime(1e-4,S+R,.22),V.type="lowpass",V.Q.value=.3,V.frequency.value=Math.min(1900,T*3.6),V.connect(z),[[T,"triangle",.75],[T,"sine",.4],[T*2,"sine",.16]].forEach(function(oe){let O=f.createOscillator(),Ue=f.createGain();O.type=oe[1],O.frequency.value=oe[0],Ue.gain.value=oe[2],O.connect(Ue),Ue.connect(V),O.start(S),O.stop(S+R+1.4)});let $=f.createGain();z.connect($),rt.push({g:$,von:S,bis:S+R+1.4});let se=f.createGain();se.gain.value=.55,$.connect(se),se.connect(L),$.connect(K)}function ls(h,m,d,b,S,T,R){let z=U*2;h.forEach(function(V){let $=m+V[1]*z,se=V[2]*z*.95;b===1?Jr(V[0],d,$,se+.4):ie(V[0],d,$,se,.07,R),S&&ie(V[0]-12,d*S,$,se,.06,4.2),T&&nn(hn(V[0]+12)/on,d*T,Math.max(0,$-f.currentTime),2.2,rt)})}function Ux(h){let m=Lt%8,d=(Lt>>3)%8,b=d%4;m===0&&d===0&&tn++;let S=Cp(),T=Wt,R=1-.7*mn,z=c==="v",V=Pe===5?Ri.hub:1;on!==V&&m===0&&(on=V,Ce=-1);let $=S.m<2?0:S.halt?Ri.dom:(S.m===4||S.m===3&&S.e>.6?Ri.epischF:Ri.sanftF)[b],se=Kt[$],oe=cr(se);if(m===0&&$!==Ce&&st($,h),m===0){let O=S.m<2?1:S.m===2?.85:S.m===3?.9+.25*S.e:S.m===4?.6+.55*S.e:.42;Math.abs(O-En)>.04&&(En=O,Ur(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(oe,.04,h);else if(S.m===1)m===0&&(ae(oe,.06+.08*T,h),ie(se+12,.02+.014*Tn,h,U*7,.3),ie(se+19,.01+.01*Tn,h,U*7,.4));else if(S.m===2||S.m===5){let O=S.m===2&&Pe===3,Ue=S.m===5?.5*R:Pe===2?1.1:.74+.035*Qe,gt=(.5+.5*T)*Ue;m===0&&(ie(se+12,.022*gt,h,U*7.6,.3,3.6),O&&ae(oe,(.05+.07*T)*Ue,h),z?ls(Ri.sanft[d],h,(.044+.03*T)*Ue,0,0,O&&Qe>=4?.4:0,3.2):ls(Ri.sanft[d],h,(.052+.03*T)*Ue,1,0,0)),z?(T>.1||O)&&Et(se+[0,7,12,7,12,7,12,7][m],(.012+.028*T)*Ue,h):(m%2===0&&Ri.tasten[$].forEach(rn=>Jr(rn,(.014+.012*T)*Ue*(m===0?1.2:.85),h,U*1.8)),O&&Qe>=4&&T>.1&&Et(se+(m%2?12:0),(.008+.02*T)*Ue,h))}else if(S.m===3){let O=S.e,Ue=(.5+.5*T)*(1.15+.5*O),gt=1-v(.15,.55,O);m===0||m===4||O>.6&&(m===3||m===6)?ae(oe,((m===0?.1:.06)+.16*O)*Ue,h):S.halt&&ae(oe,(.05+.5*(O-.72))*Ue,h),O>.93&&ae(oe,(.04+.45*(O-.72))*Ue,h+U/2),Et(se+(m%2?12:0),(.028+.06*O)*Ue,h),O>.5&&(ii((.008+.03*O)*Ue,h),O>.8&&ii((.006+.02*O)*Ue,h+U/2)),!z&&m%2===0&&!S.halt&&Ri.tasten[$].forEach(rn=>Jr(rn,.02*Ue*(m===0?1.2:.85),h,U*1.8)),m===0&&(ie(se+12,(.03+.03*O)*Ue,h,U*7.6,.25,4),S.halt?Ri.halt.forEach((rn,Cn)=>ie(rn,(.045+.04*O)*Ue*(Cn===2?1:.8),h,U*7.6,.1)):z?(gt>.05&&ls(Ri.sanft[d],h,(.04+.025*T)*gt,0,0,0,3.2),O>.6?ls(Ri.episch[b],h,(.03+.05*O)*Ue,0,.5,0):O>.3?ls(Fx(Ri.episch[b%2]),h,(.036+.04*O)*Ue,0,0,0,4):b%2===0&&ls([[50,0,1],[55,1,3]],h,(.034+.03*O)*Ue,0,0,0,4)):(ls(Ri.sanft[d],h,.056*Ue,1,0,0),O>.45?ls(Ri.sanft[d],h,(.02+.05*O)*Ue,0,O>.7?.5:0,0):O>.12&&ls([[Ri.sanft[d][0][0]-12,0,2]],h,(.03+.03*O)*Ue,0,0,0,4)))}else{let O=S.e,Ue=tn===1&&Rt,gt=(.3+.7*T)*(.6+O),rn=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][m];S.halt?(ae(oe,(m===0?.2:.06+.3*(O-.5))*gt,h),O>.93&&ae(oe,(.05+.3*(O-.5))*gt,h+U/2)):rn&&ae(oe,.34*rn*gt,h),m===0&&(Ue||O>.7)&&oe-12>=28&&ae(oe-12,.16*gt,h),Et(se+(m%2?12:0),(.03+.05*O)*gt,h),O>.55&&Et(se+12+[0,7,12,7][m%4],(.018+.03*O)*gt,h),O>.8&&Et(se+(m%2?0:12),(.02+.03*O)*gt,h+U/2),O>.6&&(m%2&&ii((.01+.03*O)*gt,h),O>.85&&ii((.008+.02*O)*gt,h+U/2)),!z&&m%2===0&&Ri.tasten[$].forEach(Cn=>Jr(Cn,.02*gt,h,U*1.8)),m===0&&(ie(se+12,(.026+.02*O)*gt,h,U*7.6,.2,4.5),S.halt?Ri.halt.forEach((Cn,ur)=>{ie(Cn,(.045+.035*O)*gt,h,U*7.6,.1),ur===2&&ie(Cn+12,(.03+.03*O)*gt,h,U*7.6,.1)}):ls(Ri.episch[d],h,(.05+.05*O)*gt,0,Ue||O>.5?.55:0,Ue||O>.66?.5:0))}Lt++}function Nx(h,m,d){let b=U*2,S=Ri.klang,T=cr(Kt[0]);h==="ring"?(li(d),Rn(d),Lt=0,tn=0,_n=d+.03,st(0,d),Ri.tasten&&S.slice(0,6).forEach((R,z)=>Jr(R,.034,d+.03+z*.09,3)),S.slice(0,6).forEach((R,z)=>ie(R,(.06-.004*z)*(Ri.tasten?.6:1),d+.02+z*.06,b*4.5,.35,3.8)),ae(T,.28,d+.02)):h==="muendung"?(Qe=Math.max(Qe,Math.min(8,m+1)),Tp(d)):h==="zuenden2"?(on=1,li(d),Rn(d),Qe=0,Pe=3,Lt=0,tn=0,_n=d+.03,st(0,d),ae(T,.24,d+.02),ie(S[0],.042,d+.02,b*4,.12,4),ie(S[1],.03,d+.02,b*4,.12,4)):h==="bruch"?(li(d),Rn(d),on=Ri.hub,Pe=5,ei=0,Lt=0,tn=0,Rt=!0,_n=d+.02,Wt=Math.max(Wt,.8),Ve=d+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),[[S[0],.034,5.5],[S[1],.024,5],[S[2],.032,5],[S[3],.026,4.5],[S[4],.024,4]].forEach(R=>ie(R[0],R[1],d+.015,b*3.2,.045,R[2])),T-12>=28&&ae(T-12,.2,d+.015),os(d,.04)):h==="werk"&&(li(d),Rn(d),ei=m+1,Lt=0,tn=0,Rt=!1,_n=d+4*b,Ve=0,En=.42,Ur(.45),st(0,d),S.forEach((R,z)=>ie(R,[.042,.03,.042,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5.5,5,5,4.6,4.4,4.2,4,3.6,3.4][z])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),Ri.glocken.forEach((R,z)=>nn(hn(R)/on,[.09,.075,.065,.05][z],.015,5)),os(d,.065))}let pi=!ut&&!Ot?null:c!=="y"?{folge:[0,1,2,3],dom:1,hub:1,wie:0,halt:[60,64,67],steig:[67,72,74,76],klang:[41,48,53,57,60,65,69,72,77],glocken:[77,81,84,89],tasten:[[53,57,60],[52,55,60],[53,57,62],[53,58,62]],lsg:[60,62,65,67,69,72,74,77],mel:Ia.concat(Ll)}:{folge:[0,1,2,3],dom:3,hub:Math.pow(2,2/12),wie:1,halt:[64,68,71],steig:[64,66,68,71],klang:[45,52,57,61,64,69,73,76,81],glocken:[81,85,88,93],tasten:[[57,61,64],[61,64,69],[57,62,66],[56,59,64]],lsg:[64,66,69,71,73,76,78,81],mel:[[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[76,0,2],[73,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[78,3,1]],[[76,0,3],[71,3,1]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[81,0,2],[80,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,1],[71,3,1]],[[71,0,2],[76,2,2]]]},Pp=[[4,-1,2,3,-1,1,2,-1],[3,2,-1,4,2,-1,1,-1],[2,-1,3,4,-1,3,-1,2],[4,-1,3,-1,2,1,0,-1]],so=-99;function Ip(h,m,d,b,S){let T=pi.tasten[h],R=[T[0],T[1],T[2],T[1],T[0]+12,T[1],T[2],T[1]][m],z=d*(m===0?1.25:m===4?1.1:.8);Jr(R,z,b,U*2.4),S>0&&Jr(R+12,z*S*.7,b,U*2)}function Mg(h,m,d,b,S){let T=Pp[m%4][d];if(T<0||!(b>0))return;let R=pi.tasten[h],z=[R[0]+24,R[1]+24,R[2]+24,R[0]+36,R[1]+36][T];nn(hn(z)/on,b,Math.max(0,S-f.currentTime),2.6,rt),Jr(z-12,b*(d%4===0?.55:.4),S,U*3)}function Bx(h,m){let d=Math.max(m,_n);for(;d-U>m+.01;)d-=U;if(d<Ye+U*.9&&(d=Ye+U),d>m+U*6)return;Ye=d;let b=pi.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);Jr(b,.09,d,1.7),Jr(b-12,.04,d,1.5),nn(hn(b+12)/on,.075,S,3.2),nn(hn(b+19)/on,.028,S+U,2.4),h>=7&&nn(hn(b+24)/on,.03,S+2*U,3.2),ae(cr(Kt[Ce]||Kt[0]),.06,d)}function zx(h){let m=Lt%8,d=(Lt>>3)%8,b=d%4;m===0&&d===0&&tn++;let S=Cp(),T=Wt,R=1-.7*mn,z=Pe===5?pi.hub:1;on!==z&&m===0&&(on=z,Ce=-1);let V=S.m===3&&S.e>.55,$=S.m<2?0:S.halt||V?pi.dom:pi.folge[b],se=Kt[$],oe=cr(se);if(m===0&&$!==Ce&&st($,h),m===0){let O=S.m<2?.5:S.m===2?.3:S.m===3?.3+.25*S.e:S.m===4?.32+.28*S.e:.1;Math.abs(O-En)>.03&&(En=O,Ur(S.m===5?.5:1.1))}if(S.m===0)m===0&&ae(oe,.04,h);else if(S.m===1)m===0&&(ae(oe,.05+.07*T,h),ie(se+12,.018+.012*Tn,h,U*7,.3,3.4)),m%2===0&&Tn>.3&&Jr(pi.tasten[0][(m>>1)%3],.01+.014*Tn,h,U*2.4);else if(S.m===2){let O=Pe===3,Ue=O?.82+.04*Qe:.9,gt=(.6+.4*T)*Ue;Ip($,m,(.02+.012*T)*Ue,h,0),m===0&&(ie(se+12,.02*gt,h,U*7.6,.3,3.4),O&&ae(oe,(.05+.06*T)*Ue,h),ls(pi.mel[d],h,(.056+.028*T)*Ue,pi.wie,pi.wie?O&&Qe>=4?.35:0:O&&Qe>=6?.4:0,pi.wie||O&&Qe>=3?.4:.22,3.2)),O&&Qe>=2&&Et(se+(m%2?12:0),(.006+.004*Qe+.016*T)*Ue,h),O&&Qe>=5&&m===4&&ae(oe,.045*Ue,h)}else if(S.m===3){let O=S.e,Ue=(.55+.45*T)*(1.15+.75*O)*(pi.wie?1.35:1);if(m===0||m===4||O>.5&&(m===3||m===6)?ae(oe,((m===0?.12:.07)+.16*O)*Ue,h):O>.72&&ae(oe,(.04+.5*(O-.72))*Ue,h),O>.86&&ae(oe,(.04+.45*(O-.72))*Ue,h+U/2),Et(se+(m%2?12:0),(.03+.06*O)*Ue,h),O>.4&&Et(se+12+[0,7,12,7][m%4],(.012+.035*O)*Ue,h),O>.82&&Et(se+(m%2?0:12),(.02+.03*O)*Ue,h+U/2),O>.3&&(ii((.01+.03*O)*Ue,h),O>.6&&ii((.006+.022*O)*Ue,h+U/2)),Ip($,m,(.022+.014*O)*Ue,h,O>.3?O:0),!V)m===0&&(ie(se+12,(.03+.03*O)*Ue,h,U*7.6,.25,3.8),ls(pi.mel[d],h,(.06+.04*O)*Ue,pi.wie,pi.wie?0:.3+.5*O,.4,3.4),pi.wie&&O>.15&&ls(pi.mel[d],h,(.02+.07*O)*Ue,0,O>.35?.5:0,0,3.4));else{let gt=Math.min(3,Math.floor((O-.55)/.45*4));if(gt!==De||m===0&&h-Be>U*3.5){let rn=gt!==De,Cn=U*(rn&&m?5:7.5),ur=pi.steig[gt];De=gt,Be=h,ie(ur,(.065+.045*O)*Ue,h,Cn,.1),ie(ur-12,(.04+.03*O)*Ue,h,Cn,.1,4.2),rn&&nn(hn(ur+12)/on,.04,Math.max(0,h-f.currentTime),2.4,rt),gt>=2&&ie(pi.halt[0]-12,.04*Ue,h,Cn,.12,4),gt===3&&pi.halt.forEach(c_=>ie(c_,.044*Ue,h,Cn,.12))}}}else if(S.m===4){let O=S.e,Ue=tn===1&&Rt,gt=(.3+.7*T)*(.75+1.25*O),rn=[1,0,0,O>.45?.45:0,.6,0,O>.45?.5:0,O>.7?.3:0][m];S.halt?(ae(oe,(m===0?.2:.06+.3*(O-.5))*gt,h),O>.93&&ae(oe,(.05+.3*(O-.5))*gt,h+U/2)):rn&&ae(oe,.34*rn*gt,h),m===0&&(Ue||O>.7)&&oe-12>=28&&ae(oe-12,.16*gt,h),Et(se+(m%2?12:0),(.03+.05*O)*gt,h),O>.55&&Et(se+12+[0,7,12,7][m%4],(.018+.03*O)*gt,h),O>.8&&Et(se+(m%2?0:12),(.02+.03*O)*gt,h+U/2),O>.6&&(m%2&&ii((.01+.03*O)*gt,h),O>.85&&ii((.008+.02*O)*gt,h+U/2)),S.halt||Ip($,m,.026*gt,h,.7),m===0&&(ie(se+12,(.02+.014*O)*gt,h,U*7.6,.2,3.6),S.halt?pi.halt.forEach((Cn,ur)=>{ie(Cn,(.045+.035*O)*gt,h,U*7.6,.1),ur===2&&ie(Cn+12,(.03+.03*O)*gt,h,U*7.6,.1)}):ls(pi.mel[d],h,(.052+.05*O)*gt,0,Ue||O>.5?.55:.25,Ue||O>.66?.5:.28))}else{let O=v(0,8*U,h-so),Ue=(.62+.38*T)*R*(.4+.6*O);Mg($,d,m,.085*Ue,h),m===0&&(ie(se+12,.019*Ue,h,U*7.6,.4,3.2),Jr(pi.tasten[$][0],.032*Ue,h,U*6),Jr(pi.tasten[$][2],.022*Ue,h,U*6))}V||(De=-1),Lt++}function kx(h,m,d){let b=U*2,S=pi.klang,T=cr(Kt[0]);h==="ring"?(li(d),Rn(d),Lt=0,tn=0,_n=d+2*b,st(0,d),S.slice(1,8).forEach((R,z)=>Jr(R,(pi.wie?.05:.04)+.003*z,d+.03+z*.085,3.2)),nn(hn(S[8])/on,.055,.03+7*.085,3.4),S.slice(0,5).forEach((R,z)=>ie(R,.034-.003*z,d+.02+z*.06,b*4,.35,3.6)),ae(T,.26,d+.02)):h==="muendung"?(Qe=Math.max(Qe,Math.min(8,m+1)),Bx(m,d)):h==="zuenden2"?(on=1,li(d),Rn(d),Qe=0,Pe=3,Lt=0,tn=0,_n=d+.03,st(0,d),ae(T,.22,d+.02),ie(S[0],.036,d+.02,b*4,.12,3.8),ie(S[1],.026,d+.02,b*4,.12,3.8)):h==="bruch"?(li(d),Rn(d),on=pi.hub,Pe=5,ei=0,Lt=0,tn=0,Rt=!0,_n=d+.02,Wt=Math.max(Wt,.8),Ve=d+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),[[S[0],.034,5],[S[1],.024,4.6],[S[2],.032,4.6],[S[3],.026,4.2],[S[4],.024,4]].forEach(R=>ie(R[0],R[1],d+.015,b*3.2,.045,R[2])),T-12>=28&&ae(T-12,.2,d+.015),os(d,.04)):h==="werk"&&(li(d),Rn(d),ei=m+1,Lt=0,tn=0,Rt=!1,_n=d+2*b,Ve=0,so=d,En=.1,Ur(.45),st(0,d),S.forEach((R,z)=>ie(R,[.04,.028,.04,.034,.034,.04,.034,.03,.034][z],d+.012,b*3,.035,[5,4.6,4.6,4.4,4.2,4.2,4,3.6,3.4][z])),ae(T,.46,d+.012),T-12>=28&&ae(T-12,.26,d+.012),pi.glocken.forEach((R,z)=>nn(hn(R)/on,[.09,.075,.065,.05][z],.015,5)),os(d,.065))}let bg=Math.pow(2,2/12);function Ox(h,m){let d=Math.max(m,_n);for(;d-U>m+.01;)d-=U;if(d<Ye+U*.9&&(d=Ye+U),d>m+U*6)return;Ye=d;let b=pi.lsg[Math.max(0,Math.min(7,h))],S=Math.max(0,d-f.currentTime);ie(b,.062,d,.9,.025,5),ie(b-12,.03,d,.8,.03,4.4),nn(hn(b+12)/on,.07,S,2.8),h>=7&&nn(hn(b+19)/on,.03,S+U,2.6),ae(cr(Kt[Ce]||Kt[0]),.09,d)}function Hx(h){let m=Lt%8,d=(Lt>>3)%8,b=d%4;m===0&&d===0&&tn++;let S=Cp(),T=Wt,R=1-.7*mn,z=Pe===5&&ei>=2?bg:1;on!==z&&m===0&&(on=z,Ce=-1);let V=Pe===4&&Yn>.55,$=Pe===5&&S.m===4&&S.halt,se=Pe===0||Pe===2?0:V||$?1:b,oe=Kt[se];if(m===0&&se!==Ce&&st(se,h),m===0){let O=Pe<4?.45:Pe===4?.4+.22*Yn:S.m===4?.34+(Tt?.32:.22)*S.e:.12;Math.abs(O-En)>.03&&(En=O,Ur(S.m===5?.5:1.1))}if(Pe===0)m===0&&ae(41,.04,h);else if(Pe===1)m===0&&(ae(oe,.07+.1*T,h),ie(oe+12,.023+.016*Tn,h,U*7,.3),ie(oe+19,.011+.01*Tn,h,U*7,.4)),T>.12&&Et(oe+(m%2?12:0),.02+.035*T,h);else if(Pe===2){let O=v(G.ring[0],G.zuend,Ii);m%2===0&&ae(m%4?36:41,.06+.2*O,h),Et(41+(m%2?12:0),.03+.05*O,h),m===0&&ie(60,.04+.03*O,h,U*7,.2)}else if(Pe===3){let O=.86+.035*Qe;m===0?ae(oe,(.14+.1*T)*O,h):m===4&&ae(oe,(.06+.06*T)*O,h),Et(oe+[0,12,7,12][m%4],(.028+.04*T)*O,h),m===0&&(ie(oe+12,.02*O,h,U*7.5,.25,3.6),Cr(b,h,U*2,(.056+.03*T)*O,d===0||Qe>=3,Tt&&Qe>=6,Ia))}else if(Pe===4){let O=Yn,Ue=Tt?1.08+.32*O:1;m===0||m===4||O>.5&&(m===3||m===6)?ae(oe,((m===0?.2:.12)+.14*O)*Ue,h):O>.72&&ae(36,(.05+.5*(O-.72))*Ue,h),O>.84&&ae(36,(.04+.45*(O-.72))*Ue,h+U/2),Et(oe+(m%2?12:0),(.045+.05*O)*Ue,h),O>.3&&(ii(.012+.035*O,h),ii(.008+.025*O,h+U/2)),Tt&&O>.4&&Et(oe+12+[0,7,12,7][m%4],(.018+.04*O)*Ue,h+U/2);let gt=Math.min(3,Math.floor(O*4));if(gt!==De||m===0&&h-Be>U*3.5){let rn=gt!==De,Cn=U*(rn&&m?5:7.5),ur=[67,72,74,76][gt];De=gt,Be=h,ie(ur,(.06+.04*O)*Ue,h,Cn,.1),Tt&&(ie(ur-12,(.04+.03*O)*Ue,h,Cn,.1,4.4),gt>=1&&ie(48,.04*Ue,h,Cn,.12,4.6),rn&&ae(36,.3*Ue,h)),gt===3&&(ie(72,.042*Ue,h,Cn,.12),ie(67,.042*Ue,h,Cn,.12),ie(60,.036*Ue,h,Cn,.12),Tt&&ie(79,.03*Ue,h,Cn,.12))}}else if(S.m===4){let O=S.e,Ue=tn===1&&Rt&&d<4,gt=d<4,rn=(.3+.7*T)*R*(Tt?.82+.78*O:.72+.62*O),Cn=[.42,0,0,O>.5?.22:.14,.28,0,.2,O>.7?.24:.1][m];$?(ae(36,(m===0?.22:.06+.34*(O-.5))*rn,h),(O>.93||Tt)&&ae(36,(.04+.3*(O-.5))*rn,h+U/2)):Cn&&ae(oe,Cn*1.1*rn,h),m===0&&!$&&(Ue||O>.7||Tt)&&ae(oe-12,.17*rn,h),Et(oe+[0,12,7,12][m%4],(.03+.05*O)*rn,h),O>(Tt?.5:.62)&&Et(oe+12+[0,7,12,7][m%4],(.016+.03*O)*rn,h+U/2),O>.6&&(m%2&&ii((.01+.03*O)*rn,h),O>.85&&ii((.008+.02*O)*rn,h+U/2)),m===0&&(ie(oe+12,(.026+.02*O)*rn,h,U*7.5,.2,4.5),Tt&&ie(oe+19,(.014+.014*O)*rn,h,U*7.5,.25,4.2),$?([60,64,67].forEach(ur=>ie(ur,(.045+.035*O)*rn,h,U*7.5,.1)),ie(76,(.03+.03*O)*rn,h,U*7.5,.1),Tt&&ie(79,(.024+.02*O)*rn,h,U*7.5,.1)):Cr(b,h,U*2,(.05+.042*O)*rn,gt||Ue,!gt||Ue||Tt&&O>.5,gt?Ia:Ll))}else{let O=v(0,8*U,h-so),Ue=(.62+.38*T)*R*(.4+.6*O);Mg(se,d,m,(Tt?.078:.068)*Ue,h),m===0&&(ie(oe+12,.021*Ue,h,U*7.6,.4,3.2),ie(oe+24,.011*Ue,h,U*7.6,.5,3.2))}Pe!==4&&(De=-1),Lt++}function Vx(h,m,d){let b=U*2;if(h==="ring")pi.klang.slice(0,6).forEach((S,T)=>Jr(S,.034,d+.03+T*.09,3)),pi.klang.slice(0,6).forEach((S,T)=>ie(S,(.05-.004*T)*.7,d+.02+T*.06,b*4,.35,3.8)),ae(41,.26,d+.02);else if(h==="muendung")Qe=Math.max(Qe,Math.min(8,m+1)),Ox(m,d);else if(h==="zuenden2")on=1,li(d),Rn(d),Qe=0,Pe=3,Lt=0,tn=0,_n=d+.03,Wt=Math.max(Wt,.7),Ve=d+4*b,ae(29,.28,d+.02);else if(h==="bruch"){let S=d+(Tt?4:2)*b;if(on=1,li(d),Rn(d),Pe=5,ei=0,Lt=0,tn=0,Rt=!0,_n=S,Wt=Math.max(Wt,Tt?.85:.8),Ve=S+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),!Tt)[[41,.04,5.5],[48,.026,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.026,3.2],[77,.036,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(41,.3,d+.015),ae(41,.15,d+b),Et(41,.07,d+b),ae(48,.2,d+1.5*b),Et(48,.08,d+1.5*b),ae(48,.25,d+1.75*b),Et(53,.09,d+1.75*b),bs(.035,d+.9*b,1.05*b);else{En=.66,Ur(.25),[[29,.03,6],[41,.042,5.5],[48,.028,5],[53,.04,5],[57,.032,5],[60,.03,4.5],[65,.04,4],[69,.034,3.6],[72,.028,3.2],[77,.034,3.2]].forEach(R=>ie(R[0],R[1],d+.015,b*1.8,.045,R[2])),ae(41,.34,d+.015),ae(29,.22,d+.015),os(d,.05),[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(R){let z=d+R[1]*b;ie(R[0],R[3],z,R[2]*b*.95,.04,4.6),ie(R[0]-12,R[3]*.6,z,R[2]*b*.95,.05,4.6),ae(R[0]===60?36:41,.2+.06*R[1],z),Et(R[0]-24,.07,z)}),ie(53,.04,d+2*b,b*.95,.05,5),ie(41,.04,d+2*b,b*.95,.05,5.5);let T=d+3*b;st(1,T),ie(72,.09,T,b*.98,.04,4.4),ie(60,.05,T,b*.98,.05,4.6),[36,48,55,64].forEach(R=>ie(R,.04,T,b*.98,.05,5));for(let R=0;R<4;R++)ae(36,.14+.07*R,T+R*U/2),Et(36+(R%2?12:0),.06+.012*R,T+R*U/2);bs(.04,T+.05,b*.9)}}else h==="werk"&&(li(d),Rn(d),ei=m+1,on=m?bg:1,Lt=0,tn=0,Rt=!1,_n=d+2*b,Ve=0,so=d,En=.12,Ur(.45),st(0,d),[[41,.034,5.5],[53,.036,5],[57,.03,5],[60,.028,4.5],[65,.036,4.2],[69,.032,4],[72,.028,3.6],[77,.032,3.4],[81,.024,3.2]].forEach(S=>ie(S[0],S[1]*(Tt?1.12:1),d+.012,b*2.6,.04,S[2])),ae(41,.42,d+.012),ae(29,.22,d+.012),[[77,.085],[81,.07],[84,.06],[89,.05]].forEach(S=>nn(hn(S[0])/on,S[1],.015,4.5)),os(d,.06))}let Mr=Me?[{stil:"hymne",pc:[[5,9,0],[0,4,7],[2,5,9],[10,2,5]],dom:1,tr:29,okt:0,hf:3.4,steig:[67,72,74,76],mel:Ia.concat(Ll)},{stil:"trailer",pc:[[2,6,9],[11,2,6],[7,11,2],[9,1,4]],dom:3,tr:33,okt:0,hf:3.6,steig:[64,69,73,76],mel:[[[62,0,1],[69,1,1],[74,2,2]],[[71,0,1.5],[69,1.5,.5],[66,2,2]],[[67,0,1],[71,1,1],[74,2,2]],[[73,0,1.5],[71,1.5,.5],[69,2,1],[76,3,1]],[[78,0,1.5],[76,1.5,.5],[74,2,2]],[[74,0,1],[71,1,1],[78,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[76,0,2],[73,2,1],[69,3,1]]]},{stil:"puls",pc:[[9,1,4],[4,8,11],[6,9,1],[2,6,9]],dom:1,tr:33,okt:-12,hf:4.2,steig:[64,68,71,76],mel:[[[69,0,.5],[73,.5,.5],[76,1,1],[73,2,.5],[76,2.5,1.5]],[[71,0,.5],[76,.5,.5],[80,1,1],[76,2,.5],[71,2.5,1.5]],[[73,0,.5],[78,.5,.5],[81,1,1],[78,2,.5],[76,2.5,1.5]],[[74,0,.5],[78,.5,.5],[81,1,1],[78,2,1],[76,3,1]],[[81,0,1.5],[80,1.5,.5],[76,2,2]],[[76,0,1],[80,1,1],[83,2,2]],[[81,0,1.5],[78,1.5,.5],[73,2,2]],[[74,0,1],[78,1,1],[76,2,2]]]},{stil:"weite",pc:[[7,11,2],[4,7,11],[0,4,7],[2,6,9]],dom:3,tr:31,okt:0,hf:3.2,steig:[66,69,74,78],mel:[[[67,0,2],[71,2,1],[74,3,1]],[[76,0,3],[71,3,1]],[[72,0,2],[76,2,1],[79,3,1]],[[78,0,2],[74,2,2]],[[79,0,1.5],[78,1.5,.5],[74,2,2]],[[71,0,1],[74,1,1],[79,2,2]],[[76,0,1.5],[74,1.5,.5],[72,2,2]],[[74,0,2],[78,2,1],[81,3,1]]]}][pn-1]:null;function Fr(h,m,d){let b=Mr.pc[h],S=[];for(let T=m;T<=d;T++)b.indexOf((T%12+12)%12)>=0&&S.push(T);return S}function Sg(h,m,d,b){let S=Mr.pc[h];return Fr(h,m,d).filter(T=>T>=50||(T%12+12)%12===S[0]||(T%12+12)%12===S[2]).slice(0,b)}function cs(h,m,d,b,S){if(rt.length>80){let rn=f?f.currentTime:0;rt=rt.filter(Cn=>Cn.bis>rn)}if(!qe||ve||!(m>0))return;m*=1.5;let T=Dn(d),R=hn(h),z=S||.25,V=Math.max(.4,b||2),$=f.createGain();$.gain.setValueAtTime(1e-4,T),$.gain.linearRampToValueAtTime(m,T+z),$.gain.setTargetAtTime(1e-4,T+V,.4);let se=f.createBiquadFilter();se.type="lowpass",se.frequency.value=Math.min(2800,R*5),se.Q.value=.3;let oe=f.createBiquadFilter();oe.type="peaking",oe.frequency.value=780,oe.Q.value=1.4,oe.gain.value=7;let O=f.createBiquadFilter();O.type="peaking",O.frequency.value=1180,O.Q.value=1.8,O.gain.value=5,se.connect(oe),oe.connect(O),O.connect($),(l?[-7,7]:[-10,0,10]).forEach(function(rn){let Cn=f.createOscillator(),ur=f.createGain();Cn.type="sawtooth",Cn.frequency.value=R,Cn.detune.value=rn,ur.gain.value=l?.5:.36,Cn.connect(ur),ur.connect(se),Cn.start(T),Cn.stop(T+V+1.8)});let Ue=f.createGain();$.connect(Ue),rt.push({g:Ue,von:T,bis:T+V+1.8});let gt=f.createGain();gt.gain.value=.45,Ue.connect(gt),gt.connect(L),Ue.connect(K)}function br(h,m){if(!qe||ve||!(h>0))return;h*=1.5;let d=Dn(m),b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.value=hn(Mr?Mr.tr:29),S.gain.setValueAtTime(1e-4,d),S.gain.exponentialRampToValueAtTime(h,d+.006),S.gain.exponentialRampToValueAtTime(1e-4,d+.95);let T=f.createGain();T.gain.value=.3,b.connect(S),S.connect(L),S.connect(T),T.connect(K),b.start(d),b.stop(d+1);let R=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();R.buffer=Yr,z.type="lowpass",z.frequency.value=520,z.Q.value=.6,V.gain.setValueAtTime(h*.9,d),V.gain.exponentialRampToValueAtTime(1e-4,d+.28),R.connect(z),z.connect(V),V.connect(L),V.connect(T),R.start(d),yr(S,d,d+1),yr(V,d,d+.3)}function Qr(h,m,d,b){if(!qe||ve||!(h>0))return;let S=Dn(m),T=d||2.6,R=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createBiquadFilter(),$=f.createGain();R.buffer=Kr,R.loop=!0,z.type="highpass",z.frequency.value=3e3,V.type="lowpass",V.frequency.value=8e3,$.gain.setValueAtTime(1e-4,S),b?($.gain.exponentialRampToValueAtTime(h,S+b),$.gain.exponentialRampToValueAtTime(1e-4,S+b+.08)):($.gain.exponentialRampToValueAtTime(h,S+.012),$.gain.exponentialRampToValueAtTime(1e-4,S+T)),R.connect(z),z.connect(V),V.connect($),$.connect(L),$.connect(K),R.start(S),R.stop(S+(b?b+.2:T+.1)),yr($,S,S+(b||T))}function La(h,m,d,b){if(!qe||ve||!(m>0))return;m*=2;let S=Dn(d),T=hn(h),R=f.createGain(),z=f.createBiquadFilter();R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(m,S+.006),R.gain.exponentialRampToValueAtTime(m*.25,S+.11),R.gain.exponentialRampToValueAtTime(1e-4,S+U*.9),z.type="lowpass",z.Q.value=2,z.frequency.value=Math.min(3e3,500+2400*(b||.3)),z.connect(R),[["sawtooth",-5,.5],["square",5,.35]].forEach(function(se){let oe=f.createOscillator(),O=f.createGain();oe.type=se[0],oe.frequency.value=T,oe.detune.value=se[1],O.gain.value=se[2],oe.connect(O),O.connect(z),oe.start(S),oe.stop(S+U+.1)});let V=f.createGain();V.gain.value=.5,R.connect(V),V.connect(L);let $=f.createGain();$.gain.value=.5,R.connect($),$.connect(K),yr(R,S,S+U)}function Eg(h,m,d){let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=Kr,b.loop=!0,S.type="bandpass",S.frequency.value=1500,S.Q.value=.5,T.gain.setValueAtTime(1e-4,h),T.gain.exponentialRampToValueAtTime(d,m),T.gain.exponentialRampToValueAtTime(1e-4,m+.06),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(h),b.stop(m+.15)}function Gx(h,m){let d=_n;for(;d-U>m+.14;)d-=U;for(;d<m+.14;)d+=U;if(d<Ye+2*U&&(d=Ye+2*U),d>m+6*U)return;Ye=d;let b=Math.max(0,Lt+Math.round((d-_n)/U)),S=Pe===3?(b>>3)%4:Ce>=0&&Ce<4?Ce:0,T=Fr(S,55,86),R=T[Math.min(T.length-1,h)],z=Kt[S],V=Mr.stil;Eg(m,d,.028+.004*h),ae(cr(z),.1+.01*h,d),V!=="weite"&&br(.08+.012*h,d),cs(R,.05+.004*h,d,U*6,.03),cs(R-12,.024,d,U*6,.05),ie(R,.03+.003*h,d,U*3,.05,3),V==="trailer"&&ie(cr(z)+12,.05,d,U*2.5,.03,3.4),V==="puls"&&(La(R,.05,d,.6),La(R-12,.035,d+U,.4)),os(d,.012+.002*h)}function ao(h,m,d,b,S,T){let R=Mr.stil;if(R==="trailer")Et(b+12+gh[m],S*wp[m],h),T&&Et(b+12+gh[m],S*.5,h+U/2);else if(R==="puls"){let z=Fr(d,57,76),V=.25+Math.min(.45,S*8);La(z[[0,1,2,1,3,2,1,2][m]%z.length],S*(m%4===0?1.25:1),h,V),T&&La(z[[2,3,1,3,4,3,2,0][m]%z.length],S*.7,h+U/2,V)}else R==="weite"?(Et(b+[12,19,24,19][m%4],S*.9,h),T&&m%2===0&&Et(b+24,S*.4,h+U/2)):(Et(b+[0,12,7,12][m%4],S,h),T&&Et(b+12+[0,7,12,7][m%4],S*.55,h+U/2))}function wg(h,m,d,b,S){let T=U*2;Mr.mel[h%8].forEach(function(R){let z=m+R[1]*T,V=R[2]*T*.95,$=R[0]+Mr.okt;ie($,d,z,V,.06,Mr.hf),b&&ie($-12,d*b,z,V,.06,4.2),S&&ie($+12,d*S,z,V,.08,3),Mr.stil==="puls"&&S&&La(R[0],d*.5,z,.5)})}function Wx(h,m,d,b,S,T){let R=.8+.03*Qe,z=cr(S);if(m===0?ae(z,(.12+.08*T)*R,h):m===4&&Qe>=2&&ae(z,(.05+.05*T)*R,h),Qe>=4&&m===0&&br(.08*R,h),Qe>=6&&m===4&&br(.05*R,h),ao(h,m,b,S,(.012+.0035*Qe+.014*T)*R,Qe>=5),Qe>=6&&m%2&&ii(.008+.002*Qe,h),m===0){let V=Fr(b,55,86),$=Math.min(Qe,l?3:6);for(let se=Math.max(0,Qe-$);se<Qe;se++)cs(V[Math.min(V.length-1,se)],.012+.0015*Qe,h,U*7.6,.2);ie(S+12,.018*R,h,U*7.5,.25,3.4),wg(d,h,(.042+.022*T)*R,Qe>=7?.4:0,0)}}function qx(h,m,d){let b=Mr.dom,S=Kt[b],T=cr(S),R=1+.7*d,z=Mr.stil;if((m%2===0||d>.35)&&ae(T,((m===0?.16:m%2?.05:.09)+.14*d)*R,h),d>.62&&ae(T,(.03+.3*(d-.62))*R,h+U/2),d>.86&&(ae(T,(.03+.3*(d-.62))*R,h+U/4),ae(T,(.03+.3*(d-.62))*R,h+3*U/4)),(m===0||d>.3&&m===4||d>.7&&m%2===0)&&br((.1+.14*d)*R,h),Et(S+(m%2?12:0),(.03+.05*d)*R,h),d>.3&&Et(S+12+[0,7,12,7][m%4],(.014+.035*d)*R,h+U/2),z==="puls"){let $=Fr(b,57,76);La($[m%$.length],(.02+.04*d)*R,h,.3+.6*d),d>.4&&La($[(m+2)%$.length],(.015+.03*d)*R,h+U/2,.3+.6*d)}d>.25&&(ii((.008+.03*d)*R,h),d>.55&&ii((.006+.022*d)*R,h+U/2));let V=Math.min(3,Math.floor(d*4));if(V!==De||m===0&&h-Be>U*3.5){let $=V!==De,se=U*($&&m?5:7.5),oe=Mr.steig[V];De=V,Be=h,ie(oe,(.055+.04*d)*R,h,se,.08,3.6),ie(oe-12,(.035+.03*d)*R,h,se,.08,4),$&&(ae(T,.22*R,h),br(.16*R,h))}m===0&&(Fr(b,55,84).slice(0,l?3:6).forEach(($,se)=>cs($,(.014+.03*d)*(1-.06*se),h,U*7.8,.15)),ie(S,(.03+.03*d)*R,h,U*7.6,.1,4.2),d>.5&&Qr(.008+.045*(d-.5),h,0,U*7.9))}function Xx(h,m,d,b,S,T){let R=Kt[b],z=cr(R),V=Mr.stil,$=(.6+.4*Wt)*(1.05+.6*S)*(T?1.2:1),se=V==="puls"?[1,0,.75,0,1,0,.75,0]:V==="trailer"?[1,0,0,.6,0,0,.8,0]:V==="weite"?[1,0,0,0,0,0,.7,0]:[1,0,0,0,.7,0,0,0];se[m]&&br(.16*se[m]*$,h),V==="trailer"&&S>.7&&m===7&&(br(.07*$,h),br(.1*$,h+U/2));let oe=[.32,0,0,.12,.22,0,.16,.1][m];V==="puls"?m%4===2&&ae(z,.12*$,h):oe&&ae(z,oe*$,h),m===0&&z-12>=28&&ae(z-12,(T?.2:.12)*$,h),ao(h,m,b,R,(.03+.03*S)*$,!0),(V==="puls"||S>.6)&&m%2&&ii((.01+.02*S)*$,h),m===0&&(Fr(b,55,84).slice(0,l?3:6).forEach((O,Ue)=>cs(O,(.018+.022*S)*$*(1-.06*Ue),h,U*7.8,.12)),ie(R,(.035+.02*S)*$,h,U*7.6,.1,4.4),ie(R+7,(.02+.012*S)*$,h,U*7.6,.12,4),V==="trailer"&&d%2===0&&ie(z,.05*$,h,U*3,.03,3.2),wg(d,h,(.055+.035*S)*$,.55,S>.55||T?.3:0),d%4===0&&Qr((T&&d===0?.045:.02)*$,h,2.4)),m===6&&d%4===3&&Qr(.012+.02*S,h,0,U*1.9)}function Zx(h,m,d,b,S){let T=v(0,8*U,h-so),R=(.62+.38*Wt)*(1-.7*mn)*(.4+.6*T),z=Pp[d%4][m];if(z>=0){let V=Fr(b,74,92);nn(hn(V[z%V.length])/on,.055*R,Math.max(0,h-f.currentTime),2.6,rt)}m===0&&(ie(S+12,.018*R,h,U*7.6,.4,3.2),Fr(b,60,72).slice(0,3).forEach(V=>cs(V,.011*R,h,U*7.6,.5))),Mr.stil==="puls"&&m%2===0&&La(Fr(b,57,70)[(m>>1)%3],.012*R,h,.2)}function Yx(){let h=Ii;if(h<G.werk1[0]-.01?ei=0:h>G.werk2[1]+.012?ei=2:h>G.werk1[1]+.012?ei=h<G.werk2[0]-.01?1:Math.max(1,ei):ei=Math.min(1,ei),Pe<4)return{m:Pe,e:0,bau:-1};if(Pe===4)return{m:3,e:Yn,bau:Yn};if(ei===0){let m=x((h-_e)/(Ap-_e),0,1);return{m:4,e:.6+.4*Math.min(1,m/.7),bau:m>.7?(m-.7)/.3:-1}}if(ei===1&&h>G.werk1[2]){let m=x((h-G.werk1[2])/(Rp-G.werk1[2]),0,1);return{m:6,e:.35+.65*Math.min(1,m/.45),bau:m>.45?(m-.45)/.55:-1}}return{m:5,e:0,bau:-1}}let Lp=-1;function Kx(h){let m=Yx();Lt%8===0&&m.m===6&&Lp===5&&(Lt=0,tn=0,br(.2,h),ae(cr(Kt[0]),.2,h),Qr(.03,h,2.4)),Lp=m.m;let d=Lt%8,b=(Lt>>3)%8,S=b%4,T=Wt;d===0&&b===0&&tn++,on!==1&&d===0&&(on=1,Ce=-1);let R=Pe===0||Pe===2?0:m.bau>=0?Mr.dom:S,z=Kt[R];if(d===0){let V=Pe<3?.4:Pe===3?.3:m.m===3?.3+.25*m.e:m.m===4||m.m===6?.3+.2*m.e:.1;Math.abs(V-En)>.03&&(En=V,Ur(m.m===5?.5:1.1))}if(d===0&&R!==Ce&&st(R,h),Pe===0)d===0&&ae(cr(Kt[0]),.04,h);else if(Pe===1)d===0&&(ae(cr(z),.06+.08*T,h),ie(z+12,.02+.014*Tn,h,U*7,.3,3.2),cs(z+24,.008+.01*Tn,h,U*7.6,.5)),T>.12&&d%2===0&&Et(z+12,.015+.025*T,h);else if(Pe===2){let V=v(G.ring[0],G.zuend,Ii),$=Kt[Mr.dom];d%2===0&&ae(cr(d%4?$:z),.06+.18*V,h),Et(z+(d%2?12:0),.025+.045*V,h),d===0&&(ie(z+19,.035+.03*V,h,U*7,.2,3.2),cs(z+24,.012+.015*V,h,U*7.6,.4))}else Pe===3?Wx(h,d,b,R,z,T):m.bau>=0?qx(h,d,m.bau):m.m===4||m.m===6?Xx(h,d,b,R,m.e,tn===1&&Rt&&b<4):Zx(h,d,b,R,z);m.bau<0&&(De=-1),Lt++}function $x(h,m,d){let b=U*2,S=Mr.stil,T=Kt[0],R=cr(T),z=R-12>=28?R-12:R;if(h==="ring")Fr(0,T+12,T+36).slice(0,6).forEach((V,$)=>{ie(V,.032-.003*$,d+.02+$*.07,b*3.5,.3,3.4),cs(V+12,.022,d+.05+$*.09,b*3.5,.4)}),ae(R,.24,d+.02),os(d+.02,.02);else if(h==="muendung")Qe=Math.max(Qe,Math.min(8,m+1)),Gx(Math.min(7,m),d);else if(h==="zuenden2")on=1,li(d),Rn(d),Qe=0,Pe=3,Lt=0,tn=0,_n=d+.03,Wt=Math.max(Wt,.7),Ve=d+4*b,ae(z,.28,d+.02),br(.16,d+.02);else if(h==="bruch"){let V=S==="puls"?1:S==="trailer"?2:4,$=d+V*b,se=d+.015;if(on=1,li(d),Rn(d),Pe=5,ei=0,Lt=0,tn=0,Rt=!0,_n=$,Wt=Math.max(Wt,.85),Ve=$+8*b,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),En=.6,Ur(.25),Sg(0,z,T+40,l?7:10).forEach((oe,O)=>ie(oe,O<2?.042:.03,se,b*Math.max(1.6,V*.95),.04,oe<50?5:4)),Fr(0,T+12,T+40).slice(0,l?4:7).forEach(oe=>cs(oe,.03,se,b*Math.max(1.5,V*.95),.04)),br(.5,se),ae(R,.36,se),z!==R&&ae(z,.24,se),Qr(.07,se,3.4),os(d,.05),S==="hymne"){[[60,1,.5,.07],[65,1.5,.5,.078],[69,2,1,.088]].forEach(function(O){let Ue=d+O[1]*b;ie(O[0],O[3],Ue,O[2]*b*.95,.04,4.6),ie(O[0]-12,O[3]*.6,Ue,O[2]*b*.95,.05,4.6),ae(O[0]===60?36:41,.2+.06*O[1],Ue),br(.12+.04*O[1],Ue)});let oe=d+3*b;st(1,oe),ie(72,.09,oe,b*.98,.04,4.4),ie(60,.05,oe,b*.98,.05,4.6),[36,48,55,64].forEach(O=>ie(O,.04,oe,b*.98,.05,5)),Fr(1,55,79).forEach(O=>cs(O,.022,oe,b*.98,.06));for(let O=0;O<4;O++)ae(36,.14+.07*O,oe+O*U/2),Et(36+(O%2?12:0),.06+.012*O,oe+O*U/2);Qr(.05,oe+.02,0,b*.95)}else if(S==="trailer"){[R,R+7,R+12].forEach(oe=>ie(oe,.06,se,b*1.9,.05,3));for(let oe=0;oe<4;oe++)br(.1+.05*oe,d+b+oe*U/2),ae(R,.1+.05*oe,d+b+oe*U/2);Qr(.05,d+b,0,b*.97)}else if(S==="puls")Fr(0,57,76).slice(0,2).forEach((oe,O)=>La(oe,.05,d+b/2+O*U/2,.7)),br(.14,d+b/2),Qr(.035,d+.1,0,b*.85);else{for(let oe=0;oe<18;oe++)ae(R,.05+.016*oe,d+b+oe*U/3);ie(T+12,.05,d+b,b*3,.3,4),ie(T+19,.04,d+b,b*3,.3,4),Qr(.06,d+b,0,b*2.97)}}else if(h==="werk"){li(d),Rn(d),ei=m+1,on=1,Lt=0,tn=0,Rt=!1,_n=d+2*b,Ve=0,so=d,En=.12,Ur(.45),De=-1,Lp=5,st(0,d);let V=d+.012;Sg(0,T,T+40,l?7:10).forEach($=>ie($,.03,V,b*2.6,.04,$<50?5:3.8)),Fr(0,T+12,T+36).slice(0,l?3:5).forEach($=>cs($,.022,V,b*2.2,.04)),br(.42,V),ae(R,.36,V),z!==R&&ae(z,.2,V),Qr(.05,V,3),Fr(0,76,92).slice(0,4).forEach(($,se)=>nn(hn($)/on,[.08,.066,.056,.045][se],.015,4.5)),os(d,.06)}}let us=1,Gc=0,Ks=null,Dp=0,xh=null,_h=null,Fp=0,Up=0,Tg=0,hs=0,oo=0,Vo=-1,Go=0,Jx=[[2,5,9],[10,2,5],[5,9,0],[0,4,7]],Ag=.585,Qx=2,Rg=.5,yh=.65;function Np(h,m,d){let b=Jx[h],S=[];for(let T=m;T<=d;T++)b.indexOf(T%12)>=0&&S.push(T);return S}function jx(){let h=f.createBufferSource(),m=f.createBiquadFilter(),d=f.createBiquadFilter(),b=f.createGain();Ks=f.createGain(),Ks.gain.value=0,h.buffer=Kr,h.loop=!0,m.type="lowpass",m.frequency.value=260,m.Q.value=.8,d.type="lowpass",d.frequency.value=420,h.connect(m),m.connect(d),d.connect(Ks);let S=f.createBiquadFilter(),T=f.createGain();S.type="bandpass",S.frequency.value=520,S.Q.value=.5,T.gain.value=.22,h.connect(S),S.connect(T),T.connect(Ks),b.gain.value=.3,Ks.connect(L),Ks.connect(b),b.connect(K),h.start();let R=z=>{let V=f.createGain(),$=f.createBiquadFilter(),se=f.createGain();return V.gain.value=0,$.type="lowpass",$.frequency.value=420,$.Q.value=.4,$.connect(V),z.forEach((oe,O)=>(l?[0]:[-6,6]).forEach(Ue=>{let gt=f.createOscillator(),rn=f.createGain();gt.type="sawtooth",gt.frequency.value=oe,gt.detune.value=Ue,rn.gain.value=[.5,.42,.3][O]*(l?1.6:1),gt.connect(rn),rn.connect($),gt.start()})),se.gain.value=.5,V.connect(se),se.connect(L),V.connect(K),V.tp=$,V};xh=R([73.42,110,146.83]),_h=R([65.41,98,130.81])}function e_(h,m,d){d>.03?Gc=0:Gc+=h;let b=Gc<.7||m<Ve?1:0;us+=(b-us)*(1-Math.exp(-h*(b>us?14:2.2))),!b&&us<.02&&(us=0);let S=Ii;S<G.werk1[0]-.01?ei=0:S>G.werk2[1]+.012?ei=2:S>G.werk1[1]+.012?ei=S<G.werk2[0]-.01?1:Math.max(1,ei):ei=Math.min(1,ei);let T=0;if(hs=0,oo=0,Pe===3?T=Qe>=6?.1*(Qe-5):0:Pe===4?T=.3+.7*Yn:Pe===5&&(ei===0?(oo=x((S-Ag)/(Ap-Ag),0,1),oo>0&&(hs=1)):ei===1?S<=G.werk1[2]?hs=2:(hs=1,oo=x((S-G.werk1[2])/(Rp-G.werk1[2]),0,1)):hs=2,hs===1&&(T=.8*oo)),Tg=T,!Ks&&Kr&&jx(),Ks){let z=Math.pow(T,1.4)*us;Math.abs(z-Dp)>.006&&(Dp=z,Ks.gain.setTargetAtTime(Qx*z*(M>=3?.35:1),m,.1));let V=M>=3?0:1,$=Pe===4?Math.pow(x((Yn-.15)/.85,0,1),1.2)*us*V:0,se=hs===1?Math.pow(oo,1.3)*us*V:0;Math.abs($-Fp)>.006&&(Fp=$,xh.gain.setTargetAtTime(Rg*$,m,.09),xh.tp.frequency.setTargetAtTime(420+830*$,m,.09)),Math.abs(se-Up)>.006&&(Up=se,_h.gain.setTargetAtTime(Rg*.85*se,m,.09),_h.tp.frequency.setTargetAtTime(420+700*se,m,.09))}let R=hs===2?.5:.4+.6*us;Math.abs(R-En)>.04&&(En=R,Ur(.8))}function t_(h,m,d){let b=U/2;_n<d-.5&&Ca(d);let S=_n+Math.round((d+m-_n)/b)*b;for(;S<d+.004;)S+=b;S<Ye+U&&(S=Ye+U),Ye=S,Qe=Math.max(Qe,Math.min(8,h+1));let T=Math.max(0,Lt+Math.round((S-_n)/U)),R=Pe===3?(T>>3)%4:Ce>=0&&Ce<4?Ce:0,z=Np(R,55,86),V=z[Math.min(z.length-1,h)],$=Kt[R];return S-d>.07&&Eg(d,S,.02+.003*h),ae(cr($),.1+.01*h,S),br(.08+.012*h,S),cs(V,.05+.004*h,S,U*6,.03),cs(V-12,.024,S,U*6,.05),ie(V,.03+.003*h,S,U*3,.05,3),os(S,.012+.002*h),S-d}function n_(h){let m=Lt%8,d=(Lt>>3)%4;m===0&&d===0&&tn++;let b=h<Ve?1:us;if(Pa!=="aus"&&Pe===5&&(b<=.08||yg(h,m,d))){Lt++;return}if(Pe===5&&hs){i_(h,m,b),Lt++;return}Vo=-1,Go=0;let S=Yn,T=Pe===0||Pe===2||Pe===4&&S>.2,R=T?0:d,z=Kt[R],V=Wt,$=1-.7*mn;if(b<.03){Pe!==4&&(De=-1),Lt++;return}if(m===0&&R!==Ce&&st(R,h),Pe===0)m===0&&ae(38,.04*b,h);else if(Pe===1)m===0&&(ae(z,(.07+.1*V)*b,h),ie(z+12,(.023+.016*Tn)*b,h,U*7,.3)),V>.12&&Et(z+(m%2?12:0),(.02+.035*V)*b,h);else if(Pe===2){let se=v(G.ring[0],G.zuend,Ii);m%2===0&&ae(m%4?45:38,(.06+.2*se)*b,h),Et(38+(m%2?12:0),(.03+.05*se)*b,h),m===0&&ie(57,(.04+.03*se)*b,h,U*7,.2)}else if(Pe===3)m===0?ae(z,(.16+.1*V)*b,h):m===4?ae(z,(.07+.06*V)*b,h):(Qe>=6&&m===6||Qe>=7&&m===3||Qe>=8&&(m===2||m===7))&&ae(z,(.045+.012*(Qe-5)+.04*V)*b,h),Et(z+(m%2?12:0),(.03+.04*V)*b,h),m===0&&Qe>=3&&ie(z+12,(.01+.002*Qe)*b,h,U*7.5,.3),m===0&&Qe>=[1,3,5,7][d]&&Cr(d,h,U*2,(.05+.03*V+.004*Qe)*b,Qe>=7);else if(Pe===4){let se=(.9+.7*S)*b;m===0||m===4||S>.15&&(m===3||m===6)?ae(z,((m===0?.2:.12)+.14*S)*se,h):S>.3&&ae(38,yh*(.05+.3*(S-.3))*se,h),S>.55&&ae(38,yh*(.04+.4*(S-.55))*se,h+U/2),Et(z+(m%2?12:0),(.045+.05*S)*se,h),S>.45&&Et(z+12+(m%2?0:7),(.012+.03*S)*se,h+U/2),M>=3&&(Pg(S>.5?[50,57,62]:[50,57],(.006+.032*Math.pow(S,1.2))*b,h),M===5&&S>.45&&Da(50,(.03+.3*(S-.45))*b,h+U/2)),S>.3&&(ii((.008+.02*S)*b,h),ii((.005+.015*S)*b,h+U/2));let oe=Math.min(3,Math.floor(S*4));if(oe!==De||m===0&&h-Be>U*3.5){let O=oe!==De;De=oe,Be=h,ie([69,72,74,76][oe],(.06+.04*S)*se,h,U*(O&&m?5:7.5),.1),ie([57,60,62,64][oe],(.03+.025*S)*se,h,U*(O&&m?5:7.5),.1,4),oe===3&&(ie(64,.05*se,h,U*7.5,.12),ie(57,.05*se,h,U*7.5,.12))}}else if(M>=3)o_(h,m,d,b);else{let se=(.25+.75*V)*$*b,oe=[.4,0,0,.16,.28,0,.2,0][m],O=tn===1&&Rt;oe&&(mn<.6||m===0)&&ae(z,oe*se,h),O&&m===0&&ae(z-12,.19*se,h),mn<.6&&Et(z+(m%2?12:0),(.03+.05*V)*$*b,h),m===0&&(tn%2===1&&mn<.5?Cr(d,h,U*2,(.05+.05*V)*$*b,!0,O):ie(z+24,(.035+.02*V)*$*b,h,U*7.5,.25)),tn%2===0&&(m===2||m===5)&&mn<.6&&nn(Ke[4+Lt*3%6],.03*se,Math.max(0,h-f.currentTime),2)}Pe!==4&&(De=-1),Lt++}function i_(h,m,d){let b=Lt>>3,S=Wt;if(hs===1){if(Go=0,d<.03)return;let oe=oo;d*=.85+.75*oe,Vo<0&&(Rn(h),st(3,h)),m%4===0?ae(36,((m===0?.15:.09)+.13*oe)*d,h):(m%2===0?oe>.15:oe>.4)&&ae(36,yh*(.035+.15*oe)*d,h),oe>.55&&ae(36,yh*(.035+.4*(oe-.55))*d,h+U/2),Et(36+(m%2?12:0),(.035+.05*oe)*d,h),oe>.35&&Et(48+(m%2?0:7),(.012+.03*oe)*d,h+U/2),M>=3&&(Pg(oe>.5?[48,55,60]:[48,55],(.005+.024*Math.pow(oe,1.2))*d,h),M===5&&oe>.45&&Da(50,(.03+.25*(oe-.45))*d,h+U/2));let O=ei?[67,69,70,72]:[62,64,65,67],Ue=Math.min(3,Math.floor(oe*4));if(Ue!==Vo||m===0&&h-Be>U*3.5){let gt=Ue!==Vo,rn=U*(gt&&m?5:7.5);Vo=Ue,Be=h,ie(O[Ue],(.05+.035*oe)*d,h,rn,.1),ie(O[Ue]-12,(.03+.02*oe)*d,h,rn,.1,4),ie(48,(.03+.02*oe)*d,h,rn,.15,4)}return}Vo=-1,m===0&&(us<.5&&h>=Ve?Go++:Go=0);let T=Math.max(d,1-v(8,16,Go)),R=v(0,8*U,h-so),z=1.35*(.7+.3*S)*(1-.6*mn)*(.45+.55*R)*T;if(z<.02)return;let V=[2,3,0,1][b%4],$=Kt[V],se=(b>>2)%4;if(m===0&&(V!==Ce&&st(V,h),ie($+12,.02*z,h,U*7.6,.4,3.2),ie($+19,.011*z,h,U*7.6,.5,3),b%2===0&&ae(cr($),.045*z,h)),se%2===0){let oe=Pp[(b+se)%4][m];if(oe>=0){let O=Np(V,74,92);nn(hn(O[oe%O.length])/on,.05*z,Math.max(0,h-f.currentTime),2.6,rt)}}else m===0&&(se===1?Ia:Ll)[b%4].forEach(oe=>nn(hn(oe[0]+12)/on,.055*z,Math.max(0,h+oe[1]*U*2-f.currentTime),3,rt))}function r_(h,m,d){if((h==="bruch"||h==="werk")&&(Ks&&([Ks,xh,_h].forEach(R=>{R.gain.cancelScheduledValues(d),R.gain.setTargetAtTime(0,d,.025)}),Dp=Fp=Up=0),Vo=-1,Gc=0),h==="muendung")return Qe=Math.max(Qe,Math.min(8,m+1)),!0;if(h==="bruch"&&M>=3){let R=U*2,z=d+2*R,V=d+.015,$=M===4;if(li(d),Rn(d),Pe=5,Lt=0,tn=0,Rt=!0,_n=z,Wt=Math.max(Wt,.8),Ve=z+8*R,De=-1,Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st($?2:0,d),($?[53,57,60,65,69,72,77]:[50,57,62,65,69,74]).forEach((se,oe)=>ie(se,.052-.003*oe,V,R*1.3,.03,3.6)),ae($?41:38,.34,V),br(.4,V),Qr(.05,V,3),M===3)[62,64,65,67,69,70,72,74].forEach((se,oe)=>Et(se,.045+.006*oe,d+R+oe*U/4)),ae(45,.2,d+1.5*R),ae(45,.25,d+1.75*R);else if(M===4)[[60,1],[62,1.5],[64,1.75]].forEach(se=>{ie(se[0],.06,d+se[1]*R,U*.9,.03,3.4),Da(48,.12+.05*se[1],d+se[1]*R)});else for(let se=0;se<8;se++)Da(se<4?43:50,.07+.025*se,d+R+se*U/4);return bs(.03,d+.9*R,1.05*R),!0}if(h!=="werk")return!1;let b=U*2,S=d+.012,T=m?.95:.87;return li(d),Rn(d),ei=m+1,hs=2,Lt=0,tn=0,Rt=!1,_n=d+2*b,Wt=Math.max(Wt,.6),Ve=d+6*b,so=d,Go=0,st(2,d),En=.5,Ur(.5),(M>=3?[[53,.055,3.8],[57,.05,3.6],[60,.055,3.6],[65,.06,3.4],[69,.05,3.2],[72,.04,3]]:[[41,.05,5.5],[48,.045,5],[53,.055,4.6],[57,.045,4.2],[60,.05,4],[65,.055,3.6],[69,.045,3.4],[72,.035,3.2]]).concat(m?[[77,.04,3]]:[]).forEach(R=>ie(R[0],R[1]*T,S,b*(M>=3?1.5:2.6),.04,R[2])),ae(41,.4*T,S),M<3&&ae(29,.22*T,S),br(.4*T,S),M>=3&&Qr(.04*T,S,2.6),[77,81,84,89].forEach((R,z)=>nn(hn(R)/on,[.085,.07,.06,.045][z]*T,.015,4.5)),os(d,.055),!0}function Da(h,m,d){if(!qe||ve||!(m>0))return;m*=1.4;let b=Dn(d),S=hn(h),T=f.createOscillator(),R=f.createGain();T.type="sine",T.frequency.value=S,R.gain.setValueAtTime(1e-4,b),R.gain.exponentialRampToValueAtTime(m,b+.004),R.gain.exponentialRampToValueAtTime(1e-4,b+.42);let z=f.createGain();z.gain.value=.35,T.connect(R),R.connect(L),R.connect(z),z.connect(K),T.start(b),T.stop(b+.45);let V=f.createBufferSource(),$=f.createBiquadFilter(),se=f.createGain();V.buffer=Yr,$.type="bandpass",$.frequency.value=Math.min(1400,S*4),$.Q.value=.8,se.gain.setValueAtTime(m*.8,b),se.gain.exponentialRampToValueAtTime(1e-4,b+.12),V.connect($),$.connect(se),se.connect(L),se.connect(z),V.start(b),yr(R,b,b+.45),yr(se,b,b+.15)}function Dl(h,m,d){if(!qe||ve||!(m>0))return;m*=3;let b=Dn(d),S=hn(h),T=f.createGain(),R=f.createBiquadFilter(),z=f.createBiquadFilter();T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(m,b+.006),T.gain.exponentialRampToValueAtTime(1e-4,b+.19),R.type="lowpass",R.frequency.value=Math.min(3e3,S*9),R.Q.value=.7,z.type="highpass",z.frequency.value=140,R.connect(z),z.connect(T),[[S,.55,-4],[S,.4,5],[S*2,.25,0]].forEach(function(se){let oe=f.createOscillator(),O=f.createGain();oe.type="sawtooth",oe.frequency.value=se[0],oe.detune.value=se[2],O.gain.value=se[1],oe.connect(O),O.connect(R),oe.start(b),oe.stop(b+.22)});let V=f.createGain();V.gain.value=.6,T.connect(V),V.connect(L);let $=f.createGain();$.gain.value=.5,T.connect($),$.connect(K),yr(T,b,b+.22)}function Cg(h,m,d){h.forEach((b,S)=>ie(b,m*(1-.08*S),d,U*.9,.02,3.4))}function Pg(h,m,d){m>.002&&h.forEach(b=>{Dl(b,m,d),Dl(b,m*.85,d+U/2)})}let s_=["X..mM..mX.m.M.m.","X..mM..mX.m.MmHH","X..mM..mX.m.M.m.","X.mmM.mmXmMmHHHH"],a_={X:[38,.26],x:[38,.12],M:[43,.22],m:[43,.1],H:[50,.18]};function o_(h,m,d,b){let S=Wt,T=1.25*(1-.7*mn),R=1.4*(.4+.6*S)*T*b,z=tn===1&&Rt,V=z?1.2:1;if(R<.02)return;let $=M===4?[2,3,0,1][d]:d,se=Kt[$],oe=cr(se),O=Np($,se+12,se+26);if(m===0&&$!==Ce&&st($,h),M===3){let Ue=[se+12,se+12,se+24,se+12,se+19,se+12,se+24,se+19];mn<.7&&(Dl(Ue[2*m%8],(.03+.03*S)*T*b*(m%4===0?1.3:1),h),Dl(Ue[(2*m+1)%8],(.022+.024*S)*T*b,h+U/2)),(m===0||m===3||m===6)&&Da(m===0?oe+7:oe+12,(m===0?.2:.13)*R*V,h),m===0?ae(oe,.28*R*V,h):m===4&&ae(oe,.12*R,h),tn%2===1&&mn<.5?m===0&&Cr(d,h,U*2,(.05+.045*S)*T*b*V,!0):((m===0||m===3)&&mn<.6&&Cg(O.slice(0,3),(.04+.03*S)*R,h),m===0&&ie(se+24,(.03+.02*S)*T*b,h,U*7.5,.25)),d===3&&m===4&&mn<.6&&Qr(.012+.02*S,h,0,U*3.9)}else if(M===4){if(mn<.7&&(Et(se+12+(m%2?12:0),(.028+.03*S)*T*b,h),Dl(se+24+(m%2?7:0),(.014+.022*S)*T*b,h+U/2)),m===0?ae(oe,.26*R*V,h):m===4?ae(oe,.14*R,h):(m===2||m===6)&&Da(43,.07*R,h),d%2===1&&m>=6&&mn<.6&&(Da(m===6?43:47,.12*R,h),Da(m===6?45:50,.14*R,h+U/2)),m===0&&d===0&&Qr((z?.035:.02)*R,h,2.4),m===0){let Ue=tn%2?Ia:Ll,gt=(.05+.04*S)*T*b*V;Ue[d].forEach(rn=>{let Cn=h+rn[1]*U*2,ur=rn[2]*U*2*.95;ie(rn[0],gt,Cn,ur,.05,3.4),ie(rn[0]+12,gt*.3,Cn,ur,.07,2.6),tn%2&&nn(hn(rn[0]+12)/on,gt*.4,Math.max(0,Cn-f.currentTime),2,rt)}),ie(se+19,(.016+.01*S)*T*b,h,U*7.5,.3,3)}}else{let Ue=s_[d];[Ue[2*m],Ue[2*m+1]].forEach((gt,rn)=>{let Cn=a_[gt];Cn&&(mn<.6||gt==="X")&&Da(Cn[0],Cn[1]*R*V,h+rn*U/2)}),m===0&&ae(oe,.2*R*V,h),mn<.7&&(Et(se+12+(m%2?7:0),(.03+.03*S)*T*b,h),Dl(se+24,(.014+.02*S)*T*b,h+U/2)),tn%2===1&&mn<.5?m===0&&Cr(d,h,U*2,(.05+.04*S)*T*b*V,!0):mn<.6&&d%2===0&&m<2&&Cg([se+(m?31:24),se+(m?24:19)],(.05+.03*S)*R,h),m===0&&d===0&&tn%2===1&&Qr(.025*R,h,2.4)}}function l_(h,m,d){if(h==="station-wirbel"){Sp=+m||0;return}if(h==="station"){c==="s"&&(Tx(m,d),w&&m!=="aus"&&(hs=0));return}if(Me){$x(h,m,d);return}if(Ot){Vx(h,m,d);return}if(ut){kx(h,m,d);return}if(_t){Nx(h,m,d);return}if(c==="t"){Ix(h,m,d);return}if(c==="u"){Dx(h,m,d);return}if(!(w&&r_(h,m,d))){if(h==="ring"?(ie(45,.05,0,3.2,.3),ie(52,.04,0,3.2,.3),ae(45,.22)):h==="muendung"&&(Qe=Math.max(Qe,Math.min(8,m+1))),h==="werk"&&c==="r"&&(ae(38,.45),ae(26,.25),m===0?(st(3),[48,55,64].forEach(b=>ie(b,.06,0,3,.1))):(st(0),[50,57,62].forEach(b=>ie(b,.06,0,3,.1))),fn=Ce,Ai=1,_r=d),c==="r"){if(h==="zuenden2")Qe=0,st(0),ae(38,.45),ae(26,.28),Cr(0,d+.06,.3,.085,!0),_r=d;else if(h==="muendung"){let b=m%4;st(b),ae(Kt[b],m>=4?.3:.16),Cr(b,d+.03,.27,m>=4?.08:.06,m>=4),_r=d,Ai=0}else if(h==="bruch"){Pe=5,Ai=0,fn=0,qn=0;let b=.7,S=4*b,T=d+.3;hi=T+4*S+2.5;for(let z=0;z<4;z++){let V=T+z*S;st(z,V),Cr(z,V,b,.1,!0),ae(Kt[z],.42,V),ae(Kt[z],.2,V+2*b),ae(Kt[z],.14,V+3.5*b);for(let $=0;$<8;$++)Et(Kt[z]+($%2?12:0),.05,V+$*b/2)}let R=T+4*S;st(0,R),ie(74,.11,R,3.2),ie(62,.08,R,3.2),ae(38,.5,R),ae(26,.3,R),nn(hn(86),.06,R-f.currentTime,4)}}else if(h==="zuenden2")li(d),Qe=0,Pe=3,Lt=0,_n=d+.03,ae(26,.28),Cr(0,d+.04,U*2,.08,!0);else if(h==="muendung"){let b=Math.max(d,_n);for(;b-U>d+.01;)b-=U;b-Ye>U*.9&&(Ye=b,ae(Kt[Ce],.14,b),Et(Kt[Ce]+12,.07,b))}else if(h==="bruch"){let b=U*2,S=d+2*b;li(d),Pe=5,Lt=0,tn=0,Rt=!0,_n=S,Wt=Math.max(Wt,.8),Ve=S+8*b,De=-1,Rn(d),Ei=0,We||L.gain.setTargetAtTime(lr(),d,.015),st(0,d),[[38,.042,5.5],[45,.028,5],[50,.045,5],[57,.034,5],[62,.045,4],[65,.034,3.6],[69,.034,3.2],[74,.04,3.2]].forEach(T=>ie(T[0],T[1],d+.015,b*2.3,.045,T[2])),ae(38,.3,d+.015),ae(38,.15,d+b),Et(38,.07,d+b),ae(45,.2,d+1.5*b),Et(45,.08,d+1.5*b),ae(45,.25,d+1.75*b),Et(50,.09,d+1.75*b),bs(.035,d+.9*b,1.05*b)}else if(h==="werk"){let b=U*2,S=Kt[Ce]||38,T=0;for(let R=_n-U;R>d+.012;R-=U)T++;li(d),Rn(d);for(let R=1;R<=T;R++)(Lt-R)%32===0&&tn--;Lt=Math.max(0,Lt-T),_n=d+.012,Ui=_n,Rt=!1,Wt=Math.max(Wt,.6),Ve=d+4*b,[[S,.05,5.5],[S+12,.06,5],[S+19,.05,5],[S+24,.06,4],[S+31,.045,3.4],[S+36,.05,3.2]].forEach(R=>ie(R[0],R[1],d+.012,b*2.1,.04,R[2])),ae(S,.4,d+.012),ae(S-12,.2,d+.012),[[S+36,.085],[S+43,.07],[S+48,.055]].forEach((R,z)=>nn(hn(R[0]),R[1],.015+z*.012,4.2));{let R=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();R.buffer=ji(1.3,1.8),z.type="highpass",z.frequency.value=2600,z.Q.value=.5,V.gain.setValueAtTime(1e-4,d),V.gain.exponentialRampToValueAtTime(.055,d+.03),V.gain.exponentialRampToValueAtTime(1e-4,d+1.2),R.connect(z),z.connect(V),V.connect(L),V.connect(K),R.start(d)}}}}function Ur(h){if(!f)return;let m=f.currentTime,d=M>=3?1-.5*x(et/.5,0,1):1,b=[.17*d,.13*d,.1*et,.085*et,.07*et];ne.forEach((S,T)=>{S.g.gain.setTargetAtTime(b[T]*En*Ep,m,h||1.4)}),Y.frequency.setTargetAtTime(230+(M>=3?1150:2500)*Math.pow(et,1.4),m,1)}function Ig(){if(ve||!f&&!ca())return!1;if(f.state==="suspended"&&f.resume(),!qe){qe=!0,L.gain.setTargetAtTime(lr(),f.currentTime,.9),Ur();try{sessionStorage.setItem("lw-ton","an")}catch{}}return ss&&!Rr&&(Rr=setInterval(function(){qe&&!ve&&!We&&!document.hidden&&f.state==="running"&&er>=0&&Ca(f.currentTime)},90)),!0}return{start:Ig,laeuft:()=>qe&&!ve,aus:()=>ve,voraus:()=>f&&ss?+(_n-f.currentTime).toFixed(3):null,schalte(){ve=!ve;try{sessionStorage.setItem("lw-ton",ve?"aus":"an")}catch{}return ve?(f&&L.gain.setTargetAtTime(0,f.currentTime,.15),qe=!1):Ig(),!ve},takt(h,m,d,b,S){if(!qe||ve)return;let T=f.currentTime;Math.abs((S||0)-it)>.02&&(it=S||0,We||L.gain.setTargetAtTime(lr(),T,2.2));let R=(ut?.55:Ot||Me?.62:1)*(b?(.35+.65*v(_e+.005,.62,m))*(1-.72*v(.84,.97,m))*((_t||Ot||Me)&&ei?.5:1):_t&&m>=G.ring[0]?.2+.12*v(G.linie,_e,m):0);Math.abs(R-et)>.02&&(et=R,Ur());let z=Math.min(1,Math.abs(d)*9);Ae.gain.setTargetAtTime(z*.16,T,.12),de.frequency.setTargetAtTime(350+z*1500,T,.2),xr&&bx(h,m,d,b,T,z);{let V=m>=G.eng[0]&&m<G.zuend?Math.floor((m-G.eng[0])/(G.zuend-G.eng[0])*6):-1;V>Xi&&V>=0&&d>0&&(nn(wn[V],.03+.006*V,0,1.3),xr&&ae(V%2?Sn+7:Sn,.1+.035*V)),Xi=V}if(pt+=h,!xr&&pt>13&&(pt=0,Ce=(Ce+1)%Nn.length,ne.forEach((V,$)=>V.os.forEach(se=>se.frequency.setTargetAtTime(Nn[Ce][$],T,1.3)))),Ln-=h*(1+z*2)*(w?.35+.65*us:1),Ln<=0){Ln=((b?.7:1.8)+Math.random()*(b?1.9:3.2))*(1+2.5*it);let V=b?4+Math.floor(Math.random()*9):Math.floor(Math.random()*5);!((_t||Ot||Me)&&m>=G.ring[0])&&!(w&&hs===2)&&nn(Ke[V]*(Ce===1&&!xr?.943874:1),(b?.05:.035)*(1-.5*it)*(w?.6+.4*us:1),0,3)}},ereignis(h,m){if(!qe||ve)return;let d=f.currentTime;if(xr&&l_(h,m,d),h==="bruch"){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(96,d),b.frequency.exponentialRampToValueAtTime(30,d+1.5);let T=_t||Me?.36:ss?M>=3?.42:.6:1;S.gain.setValueAtTime(.9*T,d),S.gain.exponentialRampToValueAtTime(1e-4,d+2),b.connect(S),S.connect(L),b.start(d),b.stop(d+2.1);let R=f.createBufferSource(),z=f.createBiquadFilter(),V=f.createGain();R.buffer=ji(1.6,1.5),z.type="lowpass",z.frequency.setValueAtTime(8e3,d),z.frequency.exponentialRampToValueAtTime(160,d+1.4),V.gain.value=.4*T,R.connect(z),z.connect(V),V.connect(L),V.connect(K),R.start(d),(Ct==="v"?[587.33,783.99,987.77,1174.66,1567.98,1975.53,2349.32]:Ct==="w"?[554.37,659.25,880,1108.73,1318.51,1760,2217.46]:c==="u"||c==="z2"?[587.33,880,1174.66,1318.51,1479.98,1760,2349.32]:[587.33,880,1174.66,1318.51,1396.91,2093,2349.32]).forEach(($,se)=>nn($,(_t?.07:.11)*(T<1?.7:1),.03+se*.07,4.5)),et=.5,Ur()}else if(h==="werk"&&!ss){let b=f.createOscillator(),S=f.createGain();b.type="sine",b.frequency.setValueAtTime(110,d),b.frequency.exponentialRampToValueAtTime(41,d+1.2),S.gain.setValueAtTime(.55,d),S.gain.exponentialRampToValueAtTime(1e-4,d+1.6),b.connect(S),S.connect(L),b.start(d),b.stop(d+1.7);let T=f.createBufferSource(),R=f.createBiquadFilter(),z=f.createGain();T.buffer=ji(1.3,1.8),R.type="lowpass",R.frequency.setValueAtTime(400,d),R.frequency.exponentialRampToValueAtTime(5200,d+.5),z.gain.value=.16,T.connect(R),R.connect(z),z.connect(L),z.connect(K),T.start(d),(c==="s"?m?[587.33,880,1174.66,1760,2349.32]:[440,587.33,880,1174.66,1760]:m?[587.33,783.99,1174.66,1567.98,2349.32]:[493.88,659.25,987.77,1318.51,1975.53]).forEach((V,$)=>nn(V,.1-$*.012,.04+$*.09,4.2))}else if(h==="ring"){Ct==="w"?(nn(1318.51,.075,0,3.6),nn(2637.02,.03,.02,3),nn(1760,.035,.09,3.2)):(nn(1174.66,.075,0,3.6),nn(2349.32,.04,.02,3),nn(1760,.035,.09,3.2));let b=f.createBufferSource(),S=f.createBiquadFilter(),T=f.createGain();b.buffer=ji(1.1,1.6),S.type="bandpass",S.Q.value=1.1,S.frequency.value=1500,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.04,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1),b.connect(S),S.connect(T),T.connect(L),T.connect(K),b.start(d)}else if(h==="enger")nn(Ct==="w"?659.25:587.33,.03,.1,2);else if(h==="zuenden2"){let b=f.createOscillator(),S=f.createOscillator(),T=f.createGain();b.type="sine",S.type="sine",b.frequency.value=Ct==="v"?98:Ct==="w"?110:c==="z2"?73.42:65.41,S.frequency.value=b.frequency.value*2;let R=f.createGain();R.gain.value=.3,S.connect(R),R.connect(T),T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.4,d+.02),T.gain.exponentialRampToValueAtTime(1e-4,d+1.4),b.connect(T),T.connect(L),T.connect(K),b.start(d),S.start(d),b.stop(d+1.5),S.stop(d+1.5);let z=f.createBufferSource(),V=f.createBiquadFilter(),$=f.createGain();z.buffer=ji(.7,3),V.type="lowpass",V.frequency.value=1500,V.Q.value=.5,$.gain.value=.13,z.connect(V),V.connect($),$.connect(L),$.connect(K),z.start(d),(Ct==="w"?[[659.25,.075],[880,.07],[1318.51,.07],[1760,.05],[2637.02,.028]]:[[587.33,.075],[880,.07],[1174.66,.07],[1760,.05],[2349.32,.034]]).forEach((se,oe)=>nn(se[0],se[1],.02+oe*.045,4.2))}else if(h==="muendung"&&!ut&&!Ot&&!Me&&!w){let b=Ke[2+m%8];nn(b,.05,0,3.4),nn(b*1.5,.018,.06,2.6);let S=f.createOscillator(),T=f.createGain();S.type="sine",S.frequency.value=b/4,T.gain.setValueAtTime(1e-4,d),T.gain.exponentialRampToValueAtTime(.07,d+.12),T.gain.exponentialRampToValueAtTime(1e-4,d+1.6),S.connect(T),T.connect(L),S.start(d),S.stop(d+1.7)}else if(h==="zuenden")nn(1174.66,.11,0,3.6),nn(2349.32,.035,.015,2.2),nn(1760,.045,.11,3.2);else if(h==="welle")nn(Ke[5+Math.floor(Math.random()*6)],.08,0,2.6);else if(h==="tipp")nn(Ke[4+m%9],.016,0,.8);else if(h==="funke")nn(1174.66,.09,0,3),nn(1760,.06,.12,3.4);else if(h==="feld")nn(1174.66,.045,0,2.6),nn(1760,.03,.12,2.8);else if(h==="bahn")nn(Ke[2+m%7],.04,0,2.2);else if(h==="idee")Tn=x(m,0,1);else if(h==="wunsch"){let b=_i[Math.min(_i.length-1,Math.floor(Tn*_i.length))];un(b,.13),nn(b*1.5,.04,.07,2.2)}},ducke(h){We=h,f&&qe&&L.gain.setTargetAtTime(lr(),f.currentTime,h?ss?.7:.25:.8)},pegel(){if(!ce)return 0;let h=new Float32Array(ce.fftSize);ce.getFloatTimeDomainData(h);let m=0;for(let d=0;d<h.length;d++)m+=h[d]*h[d];return Math.sqrt(m/h.length)},muendung(h,m){return w&&qe&&!ve&&f?t_(h,m,f.currentTime):null},s2(){return w?{wach:+us.toFixed(2),mod:hs,bau:+oo.toFixed(2),spann:+Tg.toFixed(2),zu:Qe,teil:Pe,nachWerk:ei,steh:+Gc.toFixed(1),ruhTakte:Go,st:Pa,stAn:+Sp.toFixed(2)}:null},zustand(){return f?f.state:"keiner"},messer(){return ce},leiser(){return it},stille(h){Math.abs(h-Ms)<.01||(Ms=h,f&&qe&&!We&&L.gain.setTargetAtTime(lr(),f.currentTime,.6))},stilleWert(){return Ms}}})(s);function Ws(c){let M=c.length,w=[];for(let f=0;f<M;f++){let L=c[Math.max(0,f-1)],Y=c[Math.min(M-1,f+1)],K=(Y[1]-L[1])/(Y[0]-L[0]);if(f>0&&f<M-1){let ce=(c[f][1]-L[1])/(c[f][0]-L[0]),ne=(Y[1]-c[f][1])/(Y[0]-c[f][0]);K=ce*ne<=0?0:Math.sign(ce)*Math.min(Math.abs(K),3*Math.abs(ce),3*Math.abs(ne))}w.push(K)}return function(f){let L=0;for(;L<M-2&&f>c[L+1][0];)L++;let Y=c[L],K=c[L+1],ce=K[0]-Y[0],ne=x((f-Y[0])/ce,0,1),Ae=ne*ne,de=Ae*ne;return(2*de-3*Ae+1)*Y[1]+(de-2*Ae+ne)*ce*w[L]+(-2*de+3*Ae)*K[1]+(de-Ae)*ce*w[L+1]}}let Bv=1.35,dm=.25,Nd=[5,5],Bd=null,bc=null,pm=null,mm=null,gm=null,vm=null,xm=null,_m=null,ym=null,Ml=45,zv=112;function kv(){let c=Ze.aspect,M=Math.tan(Ml*Math.PI/360),w=c<.8;Nd=Ut.map(et=>Math.max(et.b/((w?.94:.7)*2*M*c),et.h/(.62*2*M)));let[f,L]=Ut,Y=Nd,K=Oe,ce=gn,ne=G,Ae=w?1.25:1;bc=Ws([[0,Pt],[ne.auftakt,Pt+.1],[ne.ideen[0],Ht],[.106,Ht+(bt-Ht)*.205],[.13,Ht+(bt-Ht)*.494],[.152,Ht+(bt-Ht)*.759],[ne.ideen[1],bt],[ne.zuend,B],[ne.schuss,B+C],[ne.loesungen,B+C+.55],[ne.linie,ft(fe-1)+.35],[.32,-2.3],[.347,-1.15],[ne.eintritt,mt-.05],[ne.bruch,0],[.378,3.4],[.392,5.2],[ne.faecher,7.6],[ne.lenken[0],Gt],[ne.lenken[1],St],[ne.bahnen,St+2.2],[.62,f.oben_s-2.8],[ne.werk1[0],f.oben_s],[ne.werk1[1],f.unten_s+.4],[ne.werk1[2],f.unten_s+1.3],[ne.andere,f.unten_s+4.8],[.762,L.oben_s-3.85],[ne.werk2[0],L.oben_s],[ne.werk2[1],L.unten_s+.4],[ne.werk2[2],L.unten_s+1.3],[.875,L.unten_s+5],[.915,ce-2.5],[ne.schluss,ce],[.945,ce+1.5],[1,ce+3]]);let de=w?.74:1,ve=[[0,.05,4.4],[ne.auftakt,.05,4.4],[.072,.05,4.55],[.082,.047,4.8],[.093,.04,5.4],[.104,.033,5.95],[.116,.03,6.2],[.143,.03,6.4],[ne.ideen[1],.03,6.4],[.1815,-.02,5.95],[ne.zuend,-.06,5],[ne.schuss,.17,5.2],[.226,.14,5.6],[.26,.13,6.3],[.277,.06,6.6]].map(et=>[et[0],bc(et[0])-et[1]*2*et[2]*de*M,et[2]*de]),qe=et=>[et,bc(et)-Bv];Bd=Ws(ve.map(et=>[et[0],et[1]]).concat([[.3067,-3.3],[.32,-1.45],[.329,-1.05],[.3467,-.72],[.376,.2],[.392,3],qe(.408),qe(ne.faecher),qe(ne.lenken[0]),qe(ne.lenken[1]),qe(ne.bahnen),qe(.62),[.638,f.s-2.9],[ne.werk1[1],f.s-.12],[ne.werk1[2],f.s+.45],qe(ne.andere),qe(.762),[.779,L.s-3],[ne.werk2[1],L.s-.12],[ne.werk2[2],L.s+.45],qe(.875),[.915,ce-3.2],[.935,ce-.1],[1,ce]]));let We=w?(6*Xt+1.6)/(2*M*c):Math.max(x(innerHeight/(224*M)*.93,6.4,9.2),4.9/(M*c)),it=6.2;zv=w?0:112,pm=Ws(ve.map(et=>[et[1],et[2]]).concat([[-3.3,6.3*de],[-1.6,(w?5.3:6)*Ae],[-.4,(w?5.35:5.45)*Ae],[1.5,5.6*Ae],[4.2,We*.94],[6.5,We],[f.s-6.2,We],[f.s-1.6,Y[0]],[f.s+.8,Y[0]],[f.s+5.5,We],[L.s-6.5,We],[L.s-1.6,Y[1]],[L.s+.8,Y[1]]].concat(ht?[[L.s+5.5,We],[K-14,We]]:[]).concat([[K-2,it],[K,it]]))),mm=Ws([[Pt-1,0],[-4.5,0],[-1.5,-.24],[1.5,-.14],[3.2,0],[K,0]]),gm=Ws([[Pt-1,0],[-3.4,0],[-1.5,.3],[1.5,.3],[5,.5],[f.s-5.5,.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,.5],[L.s-5.5,.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,.5],[K-6,.5],[K-1,0],[K,0]]),vm=Ws([[Pt-1,0],[-3.4,0],[-1.5,.6],[1.5,.6],[5,1.5],[f.s-5.5,1.5],[f.s-1.2,0],[f.s+.8,0],[f.s+4.5,1.5],[L.s-5.5,1.5],[L.s-1.2,0],[L.s+.8,0],[L.s+4.5,1.5],[K-6,1.5],[K-1,0],[K,0]]),uh=vg(),xm=Ws([[Pt-1,0],[-3.6,0],[-1.5,.34],[1.5,.7],[2.9,3.1],[5.85,6.3],[8,7.7],[10.5,wt],[K,wt]]),_m=Ws([[Pt-1,0],[1.5,0],[2.9,2.6],[5.85,6.3],[8,7.7],[10.5,wt],[K,wt]]),ym=Ws([[Pt-1,.08],[-1.5,.08],[1,.5],[2,.5],[6,.42],[f.s-4,.42],[f.s-1.2,.24],[f.s+.8,.24],[f.s+5,.42],[L.s-4,.42],[L.s-1.2,.24],[L.s+.8,.24],[L.s+5,.42],[K-3,.4],[K-.5,.17],[K,.17]]),dm=.04*2*4.5*de*M*c,He.uRadK.value=w?.85:1,Cs(w),jv()}let Lr=[].slice.call(e.querySelectorAll("[data-lw-st],[data-lw-st3]")).map(c=>{let M=c.hasAttribute("data-lw-st3"),w=c.getAttribute(M?"data-lw-st3":"data-lw-st").split(","),f=L=>M?At+L*Vt:be(L);return{el:c,von:f(+w[0]),bis:f(+w[1]),vonP:+w[0],d3:M,ort:c.getAttribute("data-lw-ort")||"",sicht:-1,spaet:[].slice.call(c.querySelectorAll("[data-lw-ab]")).map(L=>({el:L,ab:f(+L.getAttribute("data-lw-ab"))})),bleibt:c.querySelector(".lw-bleibt")}}),Mm=Lr.find(c=>c.ort==="anfrage"),qu=Mm?Mm.vonP:.935;function bm(c){let M=Lr.length?Lr[0].ort:"";return Lr.forEach(w=>{w.ort&&c>=w.von-.004&&(M=w.ort)}),M}l&&Lr.forEach(c=>{c.daV=!1,c.el.style.visibility="hidden"});let Sm=[].slice.call(e.querySelectorAll("[data-lw-sprung]")),Xu=e.querySelector(".lw-weg"),bl=0;function Em(){return bl||(bl=Math.max(1,(Xu?Xu.offsetHeight:i.scrollHeight)-innerHeight)),bl}window.addEventListener("resize",function(){bl=0}),window.addEventListener("load",function(){bl=0});let Sc=1,Ov=0;function Hv(){if(Sc>Lr.length||Ov++%3)return;let c=Sc>1?Lr[Sc-1]:null,M=Lr[Sc]||null;c&&!(c.sicht>0)&&(c.el.style.opacity="0",l&&(c.el.style.visibility="hidden")),M&&!(M.sicht>0)&&(M.el.style.visibility="visible",M.el.style.opacity=".012"),Sc++}let wm=-9,Tm=-9,Am=0;function Vv(c,M){let w=innerHeight;Math.abs(c-wm)<1e-6&&Math.abs(M-Tm)<.004&&w===Am||(wm=c,Tm=M,Am=w,Lr.forEach((f,L)=>{let Y=f.dv||(f.dv=1/qd(ct(f.von))),K=f.db||(f.db=1/qd(ct(f.bis))),ce=f.von<=0?1:v(f.von-.004*Y,f.von+.012*Y,c),ne=f.bis>=Bn-1e-6?1:1-v(f.bis-.012*K,f.bis+.004*K,c),Ae=Math.min(ce,ne);if(Ae<=0&&f.sicht===0&&!(f.bleibt&&c>f.bis&&c<f.bis+.06))return;let de=Ae;if(f.bleibt){let qe=1-v(f.bis+.03*K,f.bis+.044*K,c),We=Math.min(ce,qe);de=Math.max(Ae,We);let it=de>.001?Ae/de:0;f.el.style.setProperty("--lw-rest",it.toFixed(3)),f.el.style.setProperty("--lw-glanz",x((We-Ae)*1.4,0,1).toFixed(3))}if(f.sicht=de,f.el.style.opacity=de.toFixed(3),l){let qe=de>.001;qe!==f.daV&&(f.daV=qe,f.el.style.visibility=qe?"":"hidden")}let ve=L===0?-v(0,G.auftakt*1.12,c)*.12*w:(ne-ce)*.07*w+((f.von+f.bis)/2-c)*60;f.el.style.transform="translate3d("+(f.ort==="anfrage"?0:-M*9).toFixed(1)+"px,"+ve.toFixed(1)+"px,0)",f.el.classList.toggle("lw-da",Ae>.6),f.spaet.forEach(qe=>{qe.el.style.opacity=(v(qe.ab,qe.ab+.014/qd(ct(qe.ab)),c)*(f.bleibt&&de>.001?Ae/de:1)).toFixed(3)})}),Sm.forEach(f=>{let L=vt(f.getAttribute("data-lw-sprung"));f.setAttribute("aria-current",Math.abs(c-L)<.06?"true":"false")}))}function Zu(c,M){window.scrollTo({top:Bm(c)*Em(),behavior:M?"auto":"smooth"})}Lr.forEach((c,M)=>{c.el.addEventListener("focusin",function(){c.el.classList.contains("lw-da")||Zu(M===0?0:(c.von+c.bis)/2,!0)})}),Sm.forEach(c=>{c.addEventListener("click",function(){Zu(vt(c.getAttribute("data-lw-sprung")))})});let Rm=document.querySelector("#menue [data-kontakt]");Rm&&Rm.addEventListener("click",function(c){c.preventDefault(),Zu(Bn)}),[].slice.call(document.querySelectorAll(".lw-wahl a")).forEach(c=>{c.addEventListener("click",function(){let M=bm(Math.max(0,Dr));M==="loesungen"&&!/\/[opqrs]\/?$/.test(c.getAttribute("href").split("#")[0])&&(M="linie"),c.href=c.getAttribute("href").split("#")[0]+(M&&M!=="anfang"?"#zu="+M:"")})});let Ec=e.querySelector(".lw-weiter"),zd=Ec?Ec.querySelector("span"):null,Cm=performance.now(),kd=!1,Od=0,$S=e.querySelector(".lw-start"),ia=null;function Sa(){let c=Mn.laeuft();i.classList.toggle("lw-ton-an",c),ia&&(ia.setAttribute("aria-pressed",c?"true":"false"),ia.setAttribute("aria-label",c?"Musik ausschalten":"Musik einschalten"),ia.title=c?"Musik aus":"Musik an")}function Yu(){i.classList.add("lw-gewaehlt"),Od=performance.now()+6e3}(function(){let c=document.querySelector(".kopf-rechts");c&&(ia=document.createElement("button"),ia.type="button",ia.className="rund lw-ton",ia.innerHTML='<span class="lw-balken" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',c.insertBefore(ia,c.firstChild),ia.addEventListener("click",function(){Mn.laeuft()||Mn.aus()?Mn.schalte():Mn.start(),Sa(),Yu()}));let M=e.querySelector("[data-lw-los]"),w=e.querySelector("[data-lw-leise]");M&&M.addEventListener("click",function(){Mn.aus()?Mn.schalte():Mn.start(),Sa(),Yu(),Mn.ereignis("funke"),He.uPuls.value=1,window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: mit Ton gestartet")}),w&&w.addEventListener("click",function(){Mn.aus()||Mn.schalte(),Sa(),Yu()});let f="";try{f=sessionStorage.getItem("lw-ton")||""}catch{}if(f&&i.classList.add("lw-gewaehlt"),f==="an"){Mn.start();let K=function(){Mn.start(),Sa(),window.removeEventListener("pointerdown",K,!0),window.removeEventListener("keydown",K,!0)};window.addEventListener("pointerdown",K,!0),window.addEventListener("keydown",K,!0)}let L=["pointerdown","pointerup","touchend","keydown","click"],Y=function(){if(Mn.aus())return;let K=Mn.laeuft();Mn.start(),Sa(),!K&&Mn.laeuft()&&Yu(),Mn.zustand()==="running"&&L.forEach(ce=>window.removeEventListener(ce,Y,!0))};L.forEach(K=>window.addEventListener(K,Y,!0)),Sa()})();let Hd=[].slice.call(e.querySelectorAll("[data-lw-tauch]")),ar=e.querySelector(".lw-live"),Vd=ar?ar.querySelector("iframe"):null,Gv=ar?ar.querySelector("[data-lw-live-name]"):null,Wv=ar?ar.querySelector("[data-lw-live-neu]"):null,_s=!1;function Pm(c){let M=Ut[c],w=Hd[c];if(!ar||_s)return;let f=w.getBoundingClientRect();ar.style.setProperty("--x",f.left+"px"),ar.style.setProperty("--y",f.top+"px"),ar.style.setProperty("--w",f.width+"px"),ar.style.setProperty("--h",f.height+"px"),Gv.textContent=M.name,Wv.href=M.url.split("?")[0],Vd.title="Website "+M.name,Vd.src=M.url,ar.hidden=!1,ar.offsetWidth,ar.classList.add("lw-auf"),i.classList.add("lw-fest"),_s=!0,Mn.ducke(!0);try{history.pushState({lwLive:1},"")}catch{}window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: eingetaucht in "+M.name);let L=ar.querySelector("[data-lw-live-zu]");L&&L.focus()}function Ku(c){if(_s){if(_s=!1,ar.classList.remove("lw-auf"),i.classList.remove("lw-fest"),Mn.ducke(!1),setTimeout(function(){_s||(ar.hidden=!0,Vd.src="about:blank")},520),!c)try{history.state&&history.state.lwLive&&history.back()}catch{}dp.getDelta(),Od=performance.now()+7e3}}if(Hd.forEach((c,M)=>{c.addEventListener("click",function(){Mn.start(),Sa(),Pm(M)})}),ar){let c=ar.querySelector("[data-lw-live-zu]");c&&c.addEventListener("click",function(){Ku(!1)})}window.addEventListener("popstate",function(){Ku(!0)}),document.addEventListener("keydown",function(c){c.key==="Escape"&&_s&&Ku(!1)});let $a=e.querySelector("form"),Sl=0,qv=0;function Xv(){if(!$a)return;let c=w=>{let f=$a.querySelector('[name="'+w+'"]');return f&&f.value.trim()?1:0},M=c("name")+Math.min(1,c("email")+c("telefon"))+c("betrieb")+c("nachricht");M>Sl&&Mn.ereignis("feld"),Sl=M,$a.classList.toggle("lw-kann",!!(c("name")&&(c("email")||c("telefon"))))}$a&&($a.addEventListener("input",function(){He.uPuls.value=Math.min(1,He.uPuls.value+.5),Mn.ereignis("tipp",qv++),Xv()}),$a.addEventListener("focusin",function(){He.uPuls.value=Math.max(He.uPuls.value,.6),Mn.start(),Sa()}));let Gd=!1,Ja=0,Dr=0,$u=0,wc=0,Kn=-1,Tc=0,Ki=0,Qa=0,ja=0,ra=0,Ea=0,eo=!1,Ls=null,Im=0,Bo=0,to=0,Ac=0;window.addEventListener("wheel",function(c){!_s&&c.deltaX&&(to=x(to+c.deltaX*.0018,-1,1)),!_s&&Kn>.985&&c.deltaY&&(sa=x(sa+c.deltaY*.0011,0,1))},{passive:!0});let sa=0,Ju=null;window.addEventListener("touchstart",function(c){Ju=c.touches[0]?c.touches[0].clientY:null},{passive:!0}),window.addEventListener("touchmove",function(c){if(Ju===null||!c.touches[0]||Kn<.985)return;let M=c.touches[0].clientY;sa=x(sa+(Ju-M)*.0025,0,1),Ju=M},{passive:!0}),document.addEventListener("keydown",function(c){Kn<.985||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(/^(ArrowDown|PageDown|End| )$/.test(c.key)?sa=x(sa+.15,0,1):/^(ArrowUp|PageUp)$/.test(c.key)&&(sa=x(sa-.15,0,1)))}),document.addEventListener("keydown",function(c){_s||c.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.target.tagName)||(c.key==="ArrowLeft"?to=x(to-.55,-1,1):c.key==="ArrowRight"&&(to=x(to+.55,-1,1)))});let Lm=1960,Dm=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.3],[.222,.62],[.283,.62],[.298,.55],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Zv=[[0,0],[.07,0],[.084,1],[.163,1],[.175,.85],[.193,.85],[.199,.3],[.207,.3],[.214,.6],[.222,1.36],[.283,1.36],[.298,.6],[.31,0],[.72,0],[.736,.6],[.766,.6],[.782,0],[1,0]],Fm=c=>M=>{let w=0;for(;w<c.length-2&&M>c[w+1][0];)w++;let f=c[w],L=c[w+1];return f[1]+(L[1]-f[1])*v(f[0],L[0],M)},Qu=nt?[[.528,0],[.54,.7],[.616,.7],[.626,0]]:[[.546,0],[.556,.75],[.616,.75],[.626,0]],Wd=Fm((c=>{if(!Qu)return c;let M=c.findIndex(w=>w[0]>=Qu[0][0]);return c.slice(0,M).concat(Qu,c.slice(M)).map(w=>a&&(w[0]===.736||w[0]===.766)?[w[0],.9]:w)})(l?Zv:Dm)),qs={r:Lm/1400},wa=4e3,aa=new Float64Array(wa+1);{let c=1/wa,M=L=>{let Y=0,K=L(0);for(let ce=1;ce<=wa;ce++){let ne=L(ce*c);Y+=(K+ne)*c/2,K=ne}return Y};qs.f=1+(qs.r-1)/M(Fm(Dm));let w=0,f=Wd(0);for(let L=1;L<=wa;L++){let Y=Wd(L*c);w+=(f+Y)*c/2,f=Y,aa[L]=w}if(l||Qu||Vt){qs.r=1+(qs.f-1)*w;let L=(qs.r+Vt)*1400-Lm;if(Xu&&L>.5){let Y=document.createElement("div");Y.style.height=L.toFixed(1)+"vh",Xu.appendChild(Y),bl=0}}for(let L=0;L<=wa;L++)aa[L]=L*c+(qs.f-1)*aa[L]}function qd(c){return 1+(qs.f-1)*Wd(c)}function Um(c){let M=x(c,0,1)*wa,w=Math.min(wa-1,Math.floor(M));return aa[w]+(aa[w+1]-aa[w])*(M-w)}function Nm(c){c=x(c,0,qs.r);let M=0,w=wa;for(;w-M>1;){let f=M+w>>1;aa[f]<=c?M=f:w=f}return x((M+(c-aa[M])/Math.max(1e-12,aa[w]-aa[M]))/wa,0,1)}function Bm(c){return c=x(c,0,Bn),x((Um(ct(c))+(c>At?Math.min(c-At,Vt):0))/(qs.r+Vt),0,1)}function Yv(c){let M=x(c,0,1)*(qs.r+Vt),w=Um(At);return M<=w?Nm(M):M<=w+Vt?At+(M-w):Nm(M-Vt)+Vt}function zm(c){return Bm(be(c))}function ju(){Ja=Ls!==null?Ls:Yv(x((window.scrollY||i.scrollTop)/Em(),0,1)),wc=ct(Ja)}window.addEventListener("scroll",function(){ju(),Cm=performance.now(),(window.scrollY||0)>30&&(kd=!0,wc>.03&&i.classList.add("lw-gewaehlt"))},{passive:!0});let Ta=e.querySelector(".lw-zeiger");window.addEventListener("pointermove",function(c){let M=c.clientX/innerWidth*2-1,w=c.clientY/innerHeight*2-1;if(Im+=Math.hypot(M-Qa,w-ja),Qa=M,ja=w,eo=!0,Gd=c.pointerType==="mouse",Ta&&c.pointerType==="mouse"){Ta.style.transform="translate3d("+c.clientX+"px,"+c.clientY+"px,0)",Ta.classList.add("lw-an");let f=c.target&&c.target.closest?c.target.closest("[data-lw-tauch],a,button,input,textarea,label"):null;Ta.classList.toggle("lw-tauchen",!!(f&&f.hasAttribute("data-lw-tauch"))),Ta.classList.toggle("lw-klick",!!(f&&!f.hasAttribute("data-lw-tauch")))}},{passive:!0}),document.addEventListener("mouseleave",function(){eo=!1,Ta&&Ta.classList.remove("lw-an")}),window.addEventListener("pointerup",function(c){c.pointerType!=="mouse"&&(eo=!1)});let eh=new Tu,QS=g(),Xs=g(),km=new zr,El=g();function Kv(c,M,w){return eh.setFromCamera({x:c,y:-M},Ze),Ze.getWorldDirection(Xs),km.setFromNormalAndCoplanarPoint(Xs,El),eh.ray.intersectPlane(km,w)}window.addEventListener("pointerdown",function(c){if(_s)return;let M=c.target;if(M&&M.closest&&M.closest("a,button,input,textarea,label,form,.kopf,.vorhang,.klappe,dialog"))return;let w=Kv(c.clientX/innerWidth*2-1,c.clientY/innerHeight*2-1,g());w&&(He.uWelle1.value.set(w.x,w.y,w.z,He.uZeit.value),!i.classList.contains("lw-gewaehlt")&&!Mn.aus()&&(Mn.start(),Sa()),Mn.ereignis("welle"))});let Om=e.querySelector(".lw-buehne"),is={w:0,h:0,pr:0,sch:0};function Xd(){let c=Om.clientWidth||innerWidth,M=Om.clientHeight||innerHeight,w=c/M,f=ee.getPixelRatio(),L=M;l&&is.w===c&&is.pr===f&&is.sch===Mt&&Math.abs(M-is.h)<is.h*.22&&(L=is.h),(is.w!==c||is.h!==L||is.pr!==f||is.sch!==Mt)&&(is.w=c,is.h=L,is.pr=f,is.sch=Mt,ee.setSize(c,L,!1),No.setPixelRatio(f),No.setSize(c,L),Tr.setSize(Math.max(2,Math.round(c*f*(l?.5:.75))),Math.max(2,Math.round(L*f*(l?.5:.75))))),mr.uniforms.uAufl.value.set(c*f,L*f),Ze.aspect=w,Ml=w>=1.25?45:x(2*Math.atan(Math.tan(27*Math.PI/180)/w)*180/Math.PI,45,92),Ze.fov=Ml,Ze.updateProjectionMatrix();let Y=L*f;He.uSeit.value=w,He.uTanH.value=Math.tan(Ml*Math.PI/360),He.uBildPx.value=Y,He.leereGroesse.value=Y*.012,He.staubGroesse.value=Y*.014,He.ideenGroesse.value=Y*.028,He.flussGroesse.value=Y*.01,kv(),Kn=-1,wl.forEach(K=>{K.breit=0}),typeof Il<"u"&&Il&&Il.groesse&&Il.groesse(w)}let Hm=e.querySelector(".lw-schilder"),wl=[],Rc=g();function Cc(c,M){let w=document.createElement("span");w.className="lw-schild"+(M?" "+M:""),w.innerHTML=c,Hm&&Hm.appendChild(w);let f={el:w,ort:g(),wo:null,nah:1.2,fern:26,da:!1,x:0,y:0,seite:0,luft:12,hoch:0,breit:0,zeige:function(L,Y,K){let ce=x(L||0,0,1),ne=1;if(f.k=1,ce>.004){Rc.copy(f.ort).applyMatrix4(Ze.matrixWorldInverse);let Ae=-Rc.z;if(Ae<.3)ce=0;else{ce*=v(f.nah*.5,f.nah,Ae)*(1-v(f.fern*.7,f.fern,Ae)),ne=f.fest?1:x(5.5/Ae,f.kMin||.55,f.kMax||1.3),f.zug&&(ne*=1-.3*f.zug),f.k=ne,Rc.applyMatrix4(Ze.projectionMatrix),f.breit||(f.breit=Math.max(w.offsetWidth,f.platz?f.platz.offsetWidth:0)||1);let de=f.breit*ne/2;f.x=f.randX?f.randX>0?innerWidth-16-de:16+de:x((Rc.x*.5+.5)*innerWidth+(Y||0)+f.seite*(de+f.luft),de+10,innerWidth-de-10),f.y=(-Rc.y*.5+.5)*innerHeight+(K||0)+f.hoch,ce*=v(l?112:64,l?150:104,f.y)}}if(ce<=.004){f.da&&(f.da=!1,w.style.opacity="0",w.style.visibility="hidden");return}f.da||(f.da=!0,w.style.visibility="visible"),w.style.opacity=ce.toFixed(3),w.style.transform="translate3d("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px,0) translate(-50%,-50%) scale("+ne.toFixed(3)+")"}};return wl.push(f),f}document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){wl.forEach(c=>{c.breit=0})});let th=e.querySelector(".lw-satzpunkt"),Tl=Lr.length?Lr[0].el:null,Wi=g(),Pc=g(),jS=g(),gr=g(),zo=0,eE=0,tE=0,nE=0,$v=-1,ko=0,iE=0,Vm=0,Gm=0,Wm=0,no=g(),qm=g(),rE=g(),rs=g(),Xm=g(),Al=new Ni,Zm=new Ni;function sE(c,M){if(zo<.3)return-1;let w=-1,f=l?38:26;for(let L=0;L<sr;L++){let Y=Ft[L];if(Y.sx<-900)continue;let K=Math.hypot(Y.sx-c,Y.sy-M);K<f&&(f=K,w=L)}return w}let Jv=null,aE=6,nh=-9,Zd=.5,Yd=2.2,ih=-1,Ym=0,Kd=!1,Km=0,$m=0,oE=null,Rl=-9,$d=-99,Jd=0,Jm=.8,Qv=.02,Qm=.095,vr=0,Zs=0,Oo=0,rh=Gi,Ho=null,oa=-99,Qd=-99,io=null,jd=0,jm=new Ni,eg=new Ni,ep=g(),tg=new Ni,Ic=0,Cl=0,tp=-9,ng=!1,Lc=g(0,-B,0),Dc=0,Fc=0;function ig(c,M){let w=v(Pt+.05,Pt+.7,c)*(1-v(Ht+.9,bt-.45,c));return M.set(Math.sin((c-Pt)*1.9)*dm*w,-c,0)}function lE(c,M,w){eh.setFromCamera({x:c/innerWidth*2-1,y:-(M/innerHeight*2-1)},Ze);let f=eh.ray;return Math.abs(f.direction.z)<1e-5?null:w.copy(f.direction).multiplyScalar(-f.origin.z/f.direction.z).add(f.origin)}function jv(){Ft.forEach(function(c){ig(Ht+(bt-Ht)*c.g,c.heim).add(c.ab)})}let Uc=Cc(xe.funke,l?"lw-marke lw-mittig":"lw-marke");l?Uc.hoch=30:(Uc.seite=1,Uc.luft=20),Uc.wo=function(){return Uc.ort.copy(Wi),v(G.funke[0]+.001,G.funke[0]+.012,Kn)*(1-v(G.funke[1]-.01,G.funke[1]+.001,Kn))};function sh(c,M){let w=Cc(c,"lw-wunsch");return w.kMin=.98,l?(w.seite=M?1:-1,w.luft=-22,w.hoch=-19,w.kMax=1):(w.seite=M?1:-1,w.luft=13,w.el.classList.add(M?"lw-nach-rechts":"lw-nach-links")),w}let rg=c=>'<span class="lw-q" aria-hidden="true">\u201E</span>'+c+'<span class="lw-q" aria-hidden="true">\u201C</span>',ex=xe.fest.slice(),ah=[];function tx(){let c=ex.shift();if(!c){let M=xe.versteckt.filter(w=>ah.indexOf(w)<0);c=M[Math.floor(Math.random()*M.length)]||xe.versteckt[0]}return ah.push(c),ah.length>10&&ah.shift(),c}let nx=[];for(let c=0;c<6;c++){let M=sh("",!0);M.el.classList.add("lw-versteckt"),M.pt=-1,M.a=0,M.ziel=0,M.rechts=null,M.wo=function(){if(M.pt<0||M.a<.004)return 0;let w=Ft[M.pt];M.ort.copy(w.ort);let f=w.sx>=innerWidth/2;return f!==M.rechts&&(M.rechts=f,M.seite=f?1:-1,M.breit=0,l||(M.el.classList.toggle("lw-nach-rechts",f),M.el.classList.toggle("lw-nach-links",!f))),M.a},nx.push(M)}let or=Ft.map((c,M)=>(c.spruch=null,c.schild=null,c.lbl=0,c.zeigen=!1,c.vz=0,M)),np=(function(){let c=xe.versteckt.slice();for(let M=c.length-1;M>0;M--){let w=Math.floor(A()*(M+1)),f=c[M];c[M]=c[w],c[w]=f}return xe.fest.concat(c).map(function(M){let w=sh(rg(M),!0);w.el.classList.add("lw-versteckt"),w.text=M,w.id=null,w.hoch0=w.hoch;let f=null;return w.wo=function(){let L=w.id;return!L||L.lbl<.004?(f=null,w.zug=0,0):(w.ort.copy(L.ort),f===null&&(f=L.sx>=Xr||L.sx<-900,w.seite=l?0:f?1:-1,w.breit=0,l||(w.el.classList.toggle("lw-nach-rechts",f),w.el.classList.toggle("lw-nach-links",!f)),w.el.classList.remove("lw-plopp"),w.el.offsetWidth,w.el.classList.add("lw-plopp")),w.hoch=w.hoch0+(L.schieb||0),w.zug=L.zug||0,L.lbl*(L.dimm===void 0?1:L.dimm)*v(ys-8,ys-34,L.sy+w.hoch+12))},w})})(),oh=()=>np.find(c=>!c.id)||np.find(c=>c.id.t>=1&&!c.id.zeigen&&c.id.lbl<.004)||np.filter(c=>!c.id.zeigen&&c.id.lbl<.004&&!(c.id.t>0&&c.id.t<1)).sort((c,M)=>(c.id.seit||0)-(M.id.seit||0))[0];function ix(c){if(c.schild)return!0;let M=oh();return M?(M.id&&(M.id.schild=null,M.id.spruch=null),M.id=c,c.schild=M,c.spruch=M.text,!0):!1}Ft.forEach(function(c){if(!c.text)return;let M=sh(c.text,c.ab.x>0);if(!c.versteckt){M.wo=function(){return M.ort.copy(c.ort),c.sicht};return}M.el.classList.add("lw-versteckt");let w=null,f=!1;M.wo=function(){if(c.sicht<.004)return f=!1,0;f||(f=!0,M.el.innerHTML=rg(tx()),M.breit=0),M.ort.copy(c.ort);let L=c.sx>=innerWidth/2;return L!==w&&(w=L,M.seite=L?1:-1,M.breit=0,l||(M.el.classList.toggle("lw-nach-rechts",L),M.el.classList.toggle("lw-nach-links",!L))),c.sicht}});let Xr=0,Aa=0,ip=Lr.find(c=>c.ort==="ideen")||null,sg=ip?ip.el.querySelector("h2"):null,ys=600,rx=["funke","linie","loesungen"].map(c=>Lr.find(M=>M.ort===c)).filter(Boolean).map(c=>({s:c,h2:c.el.querySelector("h2")})).filter(c=>c.h2);function sx(){let c=sg?sg.getBoundingClientRect().top-(ip.sicht<.5?innerHeight*.075:0):innerHeight*.74;rx.forEach(M=>{M.s.sicht>.03&&(c=Math.min(c,M.h2.getBoundingClientRect().top))}),ys=c}function rp(c,M){let w=innerWidth,f=innerHeight;if(c.sx<-900)return!1;let L=c.schild||oh(),Y=(L&&(L.breit||L.el.offsetWidth)||230)*x(5.5/Math.max(.5,He.uFokus.value-c.nah),.98,1.3);if(l)return(M?c.vz<.3||c.nah<.35||c.sy<172||c.sy>ys-60:c.vz<.1||c.sy<120||c.sy>ys-26)?!1:!(Math.abs(c.sy-19-Aa)<32&&Math.abs(x(c.sx,Y/2+10,w-Y/2-10)-Xr)<Y/2+22);if(M){if(c.vz<.3||c.nah<.38||c.sy<165||c.sy>Math.min(f*.69,ys-66))return!1}else if(c.vz<(c.vzMin===void 0?.1:c.vzMin)||c.sy<90||c.sy>ys-30||c.sx<8||c.sx>w-8)return!1;let K=c.zeigen&&c.schild?c.schild.seite>0:c.sx>=Xr;if((K?w-c.sx:c.sx)<13+Y+(M?18:0))return!1;let ce=K?c.sx:c.sx-13-Y,ne=K?c.sx+13+Y:c.sx;return!(Math.abs(c.sy-Aa)<34&&Xr>ce-26&&Xr<ne+26)}function ax(c){let M=innerWidth;if(c.sx<-900||c.vz<-.2)return!1;if(l)return c.sy>=110&&c.sy<=ys-26&&c.sx>20&&c.sx<M-20;if(c.sy<80||c.sy>ys-30||c.sx<8||c.sx>M-8)return!1;let w=c.schild&&c.schild.breit||230;return(c.schild&&c.schild.seite>0?M-c.sx:c.sx)>=13+w*.9}let ag=new Ni,sp=g(),og=g(),Nc=g();function ox(c){let M=ko;if(M<.05)return 1.5;og.set(rs.x/M,rs.y/M,0),sp.copy(c.weit).applyQuaternion(Al);let w=innerHeight/(2*Math.tan(Ze.fov*Math.PI/360)),f=He.uFokus.value,L=Math.max(.01,sp.length()),Y=0;for(let K=1;K<=6;K++){let ce=K*.25;ag.setFromAxisAngle(og,M*ce),Nc.copy(sp).applyQuaternion(ag);let ne=w/Math.max(1,f-Nc.z),Ae=Xr+Nc.x*ne,de=Aa-Nc.y*ne;if(Nc.z/L<.06||de<96||de>ys-36||Ae<40||Ae>innerWidth-40)break;Y=ce}return Y}function lx(c){let M=innerWidth;if(c.sx<-900||c.vz<.02||c.sy<140||c.sy>ys-56)return!1;if(l)return!0;let w=c.schild||oh(),f=(w&&(w.breit||w.el.offsetWidth)||230)*1.06,L=c.sx>=Xr;if((L?M-c.sx:c.sx)<13+f+10)return!1;let Y=L?c.sx:c.sx-13-f,K=L?c.sx+13+f:c.sx;return!(Math.abs(c.sy-Aa)<34&&Xr>Y-26&&Xr<K+26)}function cx(c){let M=c.schild||oh(),w=(M&&M.breit||230)*1.1,f=c.sx>=Xr,L=l?x(c.sx,w/2+10,innerWidth-w/2-10)-w/2:f?c.sx:c.sx-15-w,Y=L+w+(l?0:15),K=c.sy+(l?-19:0);for(let ce=0;ce<or.length;ce++){let ne=Ft[or[ce]];if(ne===c||!(ne.zeigen&&ne.t===0||ne.lbl>.02)||ne.sx<-900)continue;if(Math.abs(ne.sy-c.sy)<26&&Math.abs(ne.sx-c.sx)<70)return!1;let Ae=ne.schild;if(!Ae)continue;let de=(Ae.breit||230)*(Ae.k||1)/2,ve=Ae.da?Ae.x:ne.sx+(Ae.seite||0)*(de+13),qe=Ae.da?Ae.y:ne.sy;if(Math.abs(qe-K)<42&&L<ve+de+16&&Y>ve-de-16)return!1}return!0}function lg(c){let M=c.schild;if(!M||c.sx<-900)return 0;let w=(M.breit||230)*(M.k||1)/2,f=(M.seite||0)*(w+(M.luft||13));for(let L=0;L<or.length;L++){let Y=Ft[or[L]];if(Y===c||!(Y.lbl>.03)||!Y.schild||!Y.schild.da)continue;let K=Y.schild,ce=K.breit*(K.k||1)/2;for(let ne=1;ne<=5;ne++){let Ae=ne/6,de=c.sx+(Xr-c.sx)*Ae+f,ve=c.sy+(Aa-c.sy)*Ae+(M.hoch||0);if(Math.abs(de-K.x)<w+ce+10&&Math.abs(ve-K.y)<30)return 0}}return 1}Pi.forEach(function(c,M){let w=sh(c.text,c.seite>0),f=ft(M),L=M===0,Y=M===fe-1;w.el.classList.add("lw-antwort","lw-zufluss"),c.schild=w,l?(w.randX=c.seite,w.hoch=-34,w.el.classList.add(c.seite>0?"lw-rand-rechts":"lw-rand-links")):(w.luft=6,w.hoch=2),w.wo=function(){let K=He.uFront.value,ce=K-f;return!(Kn>G.zuend)||ce<-ge-Ie||ce>1.6?0:(w.ort.copy(c.p[0]),l?(L?v(-ge+.05,-ge+.3,ce):v(-Ie-.02,-Ie+.08,ce))*(1-(Y?v(.25,.5,ce):v(-.08,.02,ce))):v(-ge,-ge+.28,ce)*(1-v(.9,1.3,ce)))}});let ux=1.9,cg=.14,hx=.96,fx=2.2,ug=.995,ap=c=>ug-Qm-c*Qv,hg=-9,fg=0;function dx(c,M,w){let f=Math.tan(Ze.fov*Math.PI/360),L=x(w,Pt,mt);ig(L,Pc),Ze.getWorldDirection(Xs);let Y=2*Math.max(.5,gr.copy(Pc).sub(Ze.position).dot(Xs))*f/innerHeight,K=1-v(Ht+.9,bt-.45,L);Pc.x+=ra*20*Y*K*Bo,Pc.y-=Ea*12*Y*K*Bo,Wi.copy(Pc),qi.copy(Wi).project(Ze),Xr=(qi.x*.5+.5)*innerWidth,Aa=(-qi.y*.5+.5)*innerHeight;let ce=Qt.material.uniforms,ne=1,Ae=0,de=2.4,ve=M*.045/G.auftakt,qe=Math.exp(-Math.pow((ve-.036)/.0055,2));$m<.034&&ve>=.034&&ve<.05&&Ki>0&&(Mn.ereignis("zuenden"),nh=Zt,Zd=Zt*7.31%1),$m=ve,ve<.05?(ne=v(.031,.037,ve),Ae=0,de=2.4,th&&(th.style.opacity=(1-v(.016,.025,ve)).toFixed(3)),Tl&&(Tl.style.setProperty("--lw-weg",v(.004,.026,ve).toFixed(3)),Tl.style.setProperty("--lw-fort",v(.002,.012,ve).toFixed(3))),Kd=!1):Kd||(Kd=!0,th&&(th.style.opacity="0"),Tl&&(Tl.style.setProperty("--lw-weg","1"),Tl.style.setProperty("--lw-fort","1")));let We=(w-Ht)/(bt-Ht),it=pe(M),et=it>0&&M<ke;Jd=We;let Ce=!et&&M>=ke?sr:0,pt=0,Ln=0,Nt=0,ut=!1;{let un=x((M-G.ring[0])/(G.ring[1]-G.ring[0]),0,1);Oo=1-(1-un)*(1-un)*(1-un)}{let un=x((M-G.eng[0])/(G.zuend-G.eng[0]),0,1);vr=un*un*(.55+.45*un)}if(Zs=v(G.zuend-.003,G.zuend+.0015,M),rh=(Vs+(Gi-Vs)*Math.pow(1-vr,1.25))*(.1+.9*Oo),et){let un=He.uZug.value*.18/(bt-Ht),hn=v(.03,.4,Math.abs(He.uZug.value)),Dn=v(.3,1,it)*(1-v(ke-.0035,ke-4e-4,M));zo=v(_c[0],_c[1],We)*(1-v(_c[2],_c[3],We));{let $n=eo?Qa-Vm:0,Ne=eo?ja-Gm:0;Vm=Qa,Gm=ja;let U=Math.abs($n)<.4&&Math.abs(Ne)<.4?1:0,Pe=1-Math.exp(-c*5),Qe=Math.max(c,.008),Yn=1-Math.exp(-c*9);Dc+=(Qa-Dc)*Yn,Fc+=(ja-Fc)*Yn;let mn=Math.max(Math.abs(Dc),Math.abs(Fc)),ui=Math.hypot(Dc,Fc)||1,Wt=ux*Math.pow(x((mn-cg)/(hx-cg),0,1),fx)*Bo*(Gd?1:0),Ii=(-($n/Qe)*1.35*U-Dc/ui*Wt-Ac*1+(l?.3:.03))*Dn,er=(-(Ne/Qe)*1.35*U-Fc/ui*Wt-x(Ki*22,-.5,.5)*Dn*(1-v(.45,.62,We)))*Dn;rs.x+=(er-rs.x)*Pe,rs.y+=(Ii-rs.y)*Pe;{let qn=Math.hypot(rs.x,rs.y);qn>3.4&&rs.multiplyScalar(3.4/qn)}let $i=Math.hypot(rs.x,rs.y);$i>1e-5&&(Xm.set(rs.x/$i,rs.y/$i,0),Zm.setFromAxisAngle(Xm,$i*c),Al.premultiply(Zm).normalize(),Wm+=$i*c),ko=$i}Ze.getWorldDirection(Xs),qm.copy(Ze.position).sub(Wi).normalize(),ep.set(0,-w,0),jm.copy(tg).invert().premultiply(ro),tg.copy(ro);let Kt=Ir;for(let $n=0;$n<sr;$n++){let Ne=Ft[$n],U=x((We-(Ne.g-Ne.reise))/Ne.reise,0,1);U>0&&!Ne.los&&(Ne.flugMit=!!(Ne.zeigen&&Ne.schild));let Pe=U>0&&Ne.flugMit,Qe=Pe?U*(.55+.45*U):U*U*(.3+.7*U);if(Ne.eFlug=Qe,U>0&&U<1){(Ne.eAlt===null||Ne.eAlt===void 0)&&(Ne.eAlt=Qe,Ne.ev=0,Ne.bew=0);let qn=(Qe-Ne.eAlt)/Math.max(c,.001),Ai=Math.sign(Ne.ev)*v(.05,.25,Math.abs(Ne.ev));Ne.eAlt=Qe,Ne.ev+=(qn-Ne.ev)*(1-Math.exp(-c*6)),Ne.bew+=(Ai-Ne.bew)*(1-Math.exp(-c*(Ai*Ne.bew>=0&&Math.abs(Ai)>Math.abs(Ne.bew)?7:4.5)))}else Ne.eAlt=null,Ne.ev=0,Ne.bew=0;let Yn=v(Ne.geb,Ne.geb+.26,it);Ne.eb=Yn;let mn=.8+.2*Math.sin(Zt*(.45+Ne.k%.9)+Ne.k)+.55*Math.pow(Math.max(0,Math.sin(Zt*(.11+Ne.k*7.7%.09)+Ne.k*3.1)),60),ui=Yn*(1-v(.88,1,U)),Wt=.024*(1-Qe);if(no.copy(Ne.heim),!Ne.text||Ne.versteckt){qi.copy(Wi).addScaledVector(Ne.weit,1+.6*(1-Yn)*(1-Yn)),no.lerp(qi,zo);let qn=Ne.weit.dot(qm),Ai=qn/Math.max(.01,Ne.weit.length());Ne.dvz=(Ne.dvz||0)+((Ai-(Ne.vz||0))/Math.max(c,.001)-(Ne.dvz||0))*(1-Math.exp(-c*4)),Ne.vz=Ai,Ne.nah=qn}if(U>0){if(Ne.los||(Ne.los=g().copy(no),Ne.tVor=U,Ne.tBew=Zt,U<.7&&(Ne.flugMit||Ne.hell>1.2)&&(Ne.schweif=Hu())),U>Ne.tVor+1e-6&&(Ne.tBew=Zt),Pe){let qn=v(0,.4,U)*x((U-Ne.tVor)/Math.max(c,.001)/.25,0,1);qn>.001&&(eg.identity().slerp(jm,qn),Ne.los.sub(ep).applyQuaternion(eg).add(ep))}Ne.tVor=U,no.copy(Ne.los)}else Ne.los=null,Ne.flugMit=!1;if((U<=0||U>=1)&&Ne.schweif>=0){let qn=Ne.schweif*(Fi+1)*2;for(let Ai=0;Ai<(Fi+1)*2;Ai++)Kt.aa[qn+Ai]=0;Fd(Ne)}Ne.t=U;let Ii=Math.exp(-Math.max(0,Zt-Ne.klick)*1.6),er=x(U-un/Ne.reise,0,1);Ne.ort.set(no.x+Math.sin(Zt*.33+Ne.k)*Wt,no.y+Math.sin(Zt*.29+Ne.k*1.7)*Wt,no.z).lerp(Wi,Qe);{let qn=Pe?er*(.55+.45*er):er*er*(.3+.7*er);gr.copy(no).lerp(Wi,qn)}if(Ne.schweif>=0&&Ne.los){let qn=Math.abs(Ne.bew||0),Ai=(Ne.bew||0)<0,fn=(Pe?.24:.17)*v(0,.7,qn),Se=ui*v(0,.09,U)*(1-v(.8,.97,U))*(Pe?.62:.2*Math.min(1.5,Ne.hell))*v(0,.45,qn),Le=(Pe?7.5:4.2)*(l?.8:1);Ra.copy(Wi).sub(Ne.los).normalize();for(let De=0;De<=Fi;De++){let An=(Ne.schweif*(Fi+1)+De)*2,hi=De*fn/Fi,_r=Ai?Math.min(1,Qe+hi):Math.max(0,Qe-hi);qi.copy(Ne.los).lerp(Wi,_r),Kt.pos.set([qi.x,qi.y,qi.z,qi.x,qi.y,qi.z],An*3),Kt.tan.set([Ra.x,Ra.y,Ra.z,Ra.x,Ra.y,Ra.z],An*3),Kt.aa[An]=Kt.aa[An+1]=(Ai?Qe+hi<1:Qe>hi)?Se:0,Kt.bb[An]=Kt.bb[An+1]=Le*(1-.82*De/Fi)}ut=!0}ui>.05?(qi.copy(Ne.ort).project(Ze),Ne.sx=(qi.x*.5+.5)*innerWidth,Ne.sy=(-qi.y*.5+.5)*innerHeight):Ne.sx=-999,Ne.hov=Ne.lbl,Io.set([Ne.ort.x,Ne.ort.y,Ne.ort.z,gr.x,gr.y,gr.z],$n*6);let $i=Ne.schweif>=0&&U>0?v(0,.12,U)*v(0,.5,Math.abs(Ne.bew||0)):0;gs[$n*2]=ui*Ne.hell*(mn+1.3*Qe)*(1+1.4*Ne.hov+2.2*Ii+(Pe?.9:.5)*$i),gs[$n*2+1]=ui*Ne.hell*(U>0&&U<1?1:0)*hn*(Ne.schweif>=0?.35:1),H[$n*2]=Ne.gr*(1+.6*Ne.hov+.9*Ii+(Pe?.35:.15)*$i),re[$n*2]=re[$n*2+1]=Math.min(1,Ne.hov*1.6+(Pe?1:0)),Ne.sicht=Ne.versteckt?Ne.hov*ui:v(Ne.auf,Ne.auf+.07,We)*(1-v(.55,.92,U)),Ce+=v(0,.028,We-Ne.g);{let qn=(We-Ne.g)/.06;qn>0&&qn<1&&(pt+=Math.sin(qn*Math.PI)*(1-qn))}We>=Ne.g&&Ln++,U>=.94&&Nt++}pt=Math.min(pt,1.1),Cl+=(pt-Cl)*(1-Math.exp(-c*5)),pt=Cl;{let $n=l?2:6,Ne=1-Math.exp(-c*7),U=We>Jm,Pe=innerWidth,Qe=ko<.5,Yn=Qe?1.5:.7;sx(),We<Jm-.02&&Ft.forEach(fn=>{fn.fin=!1}),or.forEach(fn=>{let Se=Ft[fn];Se.t>=.985?Se.zeigen&&(Se.zeigen=!1,Se.sperre=Zt+2):Se.t>0&&Se.t<.9&&Ki<0&&Se.flugMit&&!Se.zeigen&&Se.schild&&Se.schild.id===Se?(Se.zeigen=!0,Se.seit=Zt,Se.dimm=1):Se.zeigen&&Se.t===0&&!(U&&Se.fin?Se.sx>0&&Se.sx<Pe&&Se.sy>60&&Se.sy<ys-24&&Se.vz>-.3:Zt-Se.seit<Yn?ax(Se):rp(Se,!1))&&(Se.zeigen=!1,Se.fin=!1,Se.sperre=Zt+1.2)}),We<Rl-.02&&(Rl=-9);let mn=-1,ui=9;for(let fn=0;fn<sr;fn++){let Se=Ft[fn],Le=Se.g-Se.reise;Se.t===0&&Le>We&&Le<ui&&(ui=Le,mn=fn)}let Wt=(fn,Se)=>lg(Ft[Se])-lg(Ft[fn])||Ft[fn].seit-Ft[Se].seit,Ii=fn=>!or.some(Se=>Ft[Se].fin&&Ft[Se].finPlatz===fn&&(Ft[Se].zeigen||Ft[Se].t>0&&Ft[Se].t<1));if(U){let fn=or.filter(Se=>{let Le=Ft[Se];return Le.zeigen&&Le.t===0&&!Le.fin}).sort(Wt);for(let Se=fn.length-1;Se>=0;Se--){let Le=Ft[fn[Se]],De=0;for(;De<$n&&!(Ii(De)&&ap(De)>=We+.003);)De++;let An=De<$n?ap(De):We+.003,hi=Math.min(Qm,ug-An);if(hi<.03){Le.zeigen=!1;continue}Le.g=An+hi,Le.reise=hi,Le.fin=!0,Le.finPlatz=De<$n?De:-1}}else if(mn>=0&&!Ft[mn].zeigen&&ui-We<.03&&Ki>0&&ui-Rl>.055){let fn=or.filter(Le=>Ft[Le].t>0&&Ft[Le].t<.985&&Ft[Le].flugMit&&Ft[Le].schild).map(Le=>Ft[Le].schild.seite),Se=or.filter(Le=>{let De=Ft[Le];return De.zeigen&&De.t===0&&De.lbl>.5&&Zt-De.seit>.9&&(l?!fn.length:fn.indexOf(De.schild.seite)<0)}).sort(Wt)[0];if(Se!==void 0){let Le=Ft[mn],De=Ft[Se];[Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise],De.reise=.17,De.g=ui+.17,Rl=ui}}let er=or.filter(fn=>{let Se=Ft[fn];return Se.zeigen&&Se.t===0||Se.lbl>.02&&(!l||Se.t===0)}).length,$i=Qe?it<.95?.4:.22:.14,qn=!U;if(U)for(let fn=0;fn<$n;fn++)Ii(fn)&&ap(fn)>=We+.03&&(qn=!0);let Ai=U&&!qn&&er<2;if(Ai&&(qn=!0),er<$n&&qn&&it>.2&&Zt-tp>$i){let fn=or.filter(Se=>{let Le=Ft[Se];return!Le.zeigen&&Le.t===0&&Le.eb>.55&&!(Le.sperre>Zt)&&(U&&!Ai||Le.g-Le.reise-We>(Ai?.015:.035))&&(Qe?rp(Le,!0):lx(Le)&&(Le.dauer=ox(Le))>=(er<2?.5:.75))}).sort((Se,Le)=>Qe?Ft[Le].nah-Ft[Se].nah:Ft[Le].dauer-Ft[Se].dauer||Ft[Le].nah-Ft[Se].nah);for(let Se=0;Se<fn.length&&er<$n&&Zt-tp>$i;Se++){let Le=Ft[fn[Se]];if(cx(Le)&&ix(Le)&&(Le.zeigen=!0,Le.seit=Zt,Le.schieb=0,Le.dimm=1,Le.fin=Ai,Le.finPlatz=-1,Le.vzMin=Qe?.1:-.02,er++,tp=Zt,ko>.2&&Zt-hg>.28&&(hg=Zt,Mn.ereignis("tipp",fn[Se])),!U)){let De=null;for(let An=0;An<sr;An++){let hi=Ft[An];!hi.zeigen&&hi.t===0&&(!De||hi.g-hi.reise>De.g-De.reise)&&(De=hi)}De&&De.g-De.reise>Le.g-Le.reise&&([Le.g,De.g]=[De.g,Le.g],[Le.reise,De.reise]=[De.reise,Le.reise])}}}Ft.forEach(fn=>{fn.vorn=0}),or.forEach(fn=>{let Se=Ft[fn];Se.dimmZ=1,Se.schiebZ=0});{let fn=or.filter(Se=>Ft[Se].lbl>.03&&Ft[Se].schild&&Ft[Se].schild.da);fn.forEach(Se=>{let Le=Ft[Se],De=Le.schild,An=De.breit*(De.k||1)/2+14,hi=11*(De.k||1)+14;Math.abs(Xr-De.x)<An&&Math.abs(Aa-De.y)<hi&&(Le.dimmZ=0,Le.t>0&&(Le.wegF=!0))});for(let Se=0;Se<fn.length;Se++)for(let Le=Se+1;Le<fn.length;Le++){let De=Ft[fn[Se]],An=Ft[fn[Le]],hi=De.schild,_r=An.schild,_n=hi.y-(De.schieb||0),Lt=_r.y-(An.schieb||0),tn=De.t>0&&Zt-(De.tBew||-9)<.4,Ve=An.t>0&&Zt-(An.tBew||-9)<.4,Ye=tn||Ve;if(Math.abs(hi.x-_r.x)>(hi.breit*(hi.k||1)+_r.breit*(_r.k||1))/2+(Ye?34:12)||Math.abs(_n-Lt)>=(Ye?62:44))continue;if(Ye){(tn&&Ve?De.t>An.t?De:An:tn?An:De).dimmZ=0;continue}let Be=(44-Math.abs(_n-Lt))/2,rt=_n<=Lt?De:An,Rt=rt===De?An:De;if(rt.schiebZ-=Be,Rt.schiebZ+=Be,Math.abs(hi.y-_r.y)<(Qe?21:34)&&Math.abs(hi.x-_r.x)<(hi.breit*(hi.k||1)+_r.breit*(_r.k||1))/2+(Qe?-4:10)){let st=De.seit>An.seit?De:An;st.dimmZ=0,Qe||(st.dimm=Math.min(st.dimm===void 0?1:st.dimm,.5))}}or.forEach(Se=>{let Le=Ft[Se];Le.t>0&&Le.wegF?Le.dimmZ=0:Le.t===0&&(Le.wegF=!1)})}Ic=0,or.forEach(fn=>{let Se=Ft[fn];Se.dimm=(Se.dimm===void 0?1:Se.dimm)+(Se.dimmZ-(Se.dimm===void 0?1:Se.dimm))*(1-Math.exp(-c*(Se.dimmZ<Se.dimm?15:9))),Se.schieb=(Se.schieb||0)+(Se.schiebZ-(Se.schieb||0))*(1-Math.exp(-c*5));let Le=Se.zeigen?(Se.t>0?1:Se.fin?v(-.35,-.05,Se.vz):v(Se.vzMin===void 0?.1:Se.vzMin,(Se.vzMin===void 0?.1:Se.vzMin)+.2,Se.vz))*v(.3,.7,zo):0;if(Se.lbl+=(Le-Se.lbl)*Ne,Se.t>0){let De=Se.sx>-900?Math.hypot(Se.sx-Xr,Se.sy-Aa):0;(Se.d0===null||Se.d0===void 0)&&(Se.d0=Math.max(De,40));let An=Math.min(v(.08,.26,De/Se.d0),v(22,58,De))*(1-v(.9,.975,Se.t));An*=1-v(.15,.5,gr.copy(Se.ort).distanceTo(Ze.position)-Wi.distanceTo(Ze.position)),Se.lbl=Math.min(Se.lbl,An),Se.zug=1-An}else Se.d0=null,Se.zug=0;Se.vorn=Se.lbl,Se.zeigen&&Se.t>0&&(Se.mit=!0),Se.mit&&Se.t<.985&&(Ic=Math.max(Ic,v(.8,.985,Se.t))),Se.mit&&Se.t>=.95?(Se.mit=!1,Ki>0&&!Se.wTon&&(Se.wTon=!0,$d=Zt,Mn.ereignis("wunsch",fn))):Se.t===0&&(Se.mit=!1,Se.wTon=!1)})}ms.attributes.position.needsUpdate=!0,ms.attributes.aA.needsUpdate=!0,ms.attributes.aG.needsUpdate=!0,ms.attributes.aS.needsUpdate=!0,we.striche.material.uniforms.uStrich.value=hn,(ut||Kt.m.visible)&&["position","aTan","aA","aB"].forEach($n=>{Kt.g.attributes[$n].needsUpdate=!0}),Kt.m.visible=ut,Nt>ih&&ih>=0&&Ki>0&&Zt-Ym>.075&&(Ym=Zt,Mn.ereignis("idee",Nt/sr)),ih=Nt}else ih=We<=-.02?0:sr,zo=0,$v=-1,Rl=-9,Ic=0,ko=0,rs.set(0,0,0),Cl*=Math.exp(-c*1.6),M<ke&&(Cl=0),pt=Cl,Ir.m.visible&&(Ir.m.visible=!1,Ir.aa.fill(0),Ft.forEach(Fd)),or.forEach(un=>{let hn=Ft[un];hn.zeigen=!1,hn.lbl=0,hn.mit=!1,hn.zug=0});we.punkte.visible=we.striche.visible=et;{let un=et&&zo>.5&&!l;un!==ng&&(ng=un,i.classList.toggle("lw-o-wolke",un))}Ho!==null&&Ho<G.ring[0]&&M>=G.ring[0]&&M<G.eng[0]&&Ki>0&&(Qd=Zt,Mn.ereignis("ring")),Ho!==null&&Ho<G.eng[0]+.003&&M>=G.eng[0]+.003&&Ki>0&&Mn.ereignis("enger"),Ho!==null&&Ho<G.zuend&&M>=G.zuend&&Ki>0&&(oa=Zt,He.uWelle0.value.set(Lc.x,Lc.y,Lc.z,Zt),Mn.ereignis("zuenden2"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Funke gez\xFCndet")),Ho=M;let _t=Zt-oa,Ot=oa>0&&_t>=0&&_t<4,Tt=Ot?(1-Math.exp(-_t*30))*Math.exp(-_t*3):0,Me=Zt-Qd,pn=Qd>0&&Me>=0&&Me<3&&M<G.zuend?(1-Math.exp(-Me*20))*Math.exp(-Me*2.4):0,Ct=zn.material.uniforms;zn.visible=Oo>.002&&Zs<1&&M<G.zuend+.004,zn.visible&&(zn.position.copy(Wi),Ct.uR.value=rh,Ct.uB.value=(l?.019:.0165)*(1-.4*vr)+.005,Ct.uA.value=v(0,.22,Oo)*(.8+2*vr*vr+.55*pn)*(1-Zs),Ct.uEng.value=vr,Ct.uInnen.value=.1*Oo+1.25*Math.pow(vr,1.5));let Nn=Mi.material.uniforms;if(Mi.visible=Ot||vr>.02&&Zs<1,Mi.visible){let un=Ot?Lc:Wi,hn=2*Math.max(.5,gr.copy(un).sub(Ze.position).dot(Xs))*f/innerHeight;Mi.position.copy(un),Nn.uPx.value=l?620:900,Mi.scale.setScalar(Nn.uPx.value*hn),Nn.uA.value=Ot?_t:-1,Nn.uEng.value=vr*vr*(1-Zs)}if(Ci.visible=Ot&&_t<1,Ci.visible){let un=Ci.material.uniforms;Ci.position.copy(Lc),un.uR.value=.1+(l?2.4:3.2)*(1-Math.exp(-_t*4.5)),un.uB.value=.012+.03*_t,un.uA.value=Math.exp(-_t*5.5)*.55*(1-Math.exp(-_t*40))}let Ke=en.material.uniforms,wn=M>G.zuend,Sn=0,_i=-1,En=0,Tn=0;if(a&&(jd+=((io===null?0:(w-io)/Math.max(c,.004))-jd)*(1-Math.exp(-c*9))),Pi.forEach(function(un,hn){let Dn=ft(hn),Kt=wn?x((w-(Dn-ge))/ge,0,1):0;un.z.set(Kt*Kt*(3-2*Kt)*.55+Kt*.45,v(Dn+.05,Dn+1.05,w),v(Dn-ge+.3,Dn-.2,w)*(1-v(Dn+.9,Dn+2.7,w)),wn?v(Dn-ge,Dn-ge+.32,w):0);let $n=a?Dn-(un.vor||0):Dn,Ne=wn?v($n,$n+.32,w):0;if(Sn+=Ne,a){if(w<$n-.3||!wn)un.tonDa=!1,un.blitzZeit=-99,un.tAn=-99;else if(!un.tonDa)if(io!==null&&io<$n&&Ki>0){let ui=Math.min(jd,(w-io)/Math.max(c,.004)*1.5),Wt=w>=$n?0:ui>1e-4?($n-w)/ui:9;if(Wt<.11){let Ii=Mn.muendung?Mn.muendung(hn,Wt):null;(Ii!==null||Wt===0)&&(un.tonDa=!0,un.blitzZeit=Zt+(Ii||0),un.tAn=-99)}}else w>=$n&&(un.tonDa=!0)}else io!==null&&io<Dn&&w>=Dn&&Ki>0&&wn?(un.blitzZeit=Zt,un.tAn=-99,Mn.ereignis("muendung",hn)):w<Dn-.05&&(un.blitzZeit=-99,un.tAn=-99);let U=Zt-un.blitzZeit,Pe=un.blitzZeit>0&&U>=0&&U<4,Qe=Pe?Math.exp(-U*2.1)*(1-Math.exp(-U*16)):0,Yn=a&&un.pT?-un.pT.y:Dn-ze,mn=Pe?Yn+U*2.6:99;if(un.blitz=wn?.45*Math.exp(-Math.pow((w-$n)/.38,2))+.9*Qe:0,Pe&&mn>=w-.05&&un.tAn<0&&(un.tAn=Zt),Ke.uKom.value[hn].set(Yn,Ne,mn,Pe?Math.exp(-U*.9)*(1-Math.exp(-U*25))*(1-v(w-.1,w+.3,mn))*1.1:0),un.tAn>0){let ui=Zt-un.tAn;ui<2.5&&(Tn=Math.max(Tn,(1-Math.exp(-ui*14))*Math.exp(-ui*2.4)))}un.blitz>En&&(En=un.blitz,_i=hn)}),io=w,rr.visible=wn&&w>ft(0)-ge-.05&&w<ft(fe-1)+2.8,qa.visible=En>.01,qa.visible){let un=Pi[_i],hn=a&&un.pT?un.pT:un.p[3],Dn=qa.material.uniforms,Kt=2*Math.max(.5,gr.copy(hn).sub(Ze.position).dot(Xs))*f/innerHeight;Dn.uStark.value=Math.min(.9,.75*En),Dn.uUnruhe.value=.15,Dn.uGlimm.value=0,Dn.uSplit.value.set(9,0),Dn.uBunt.value=0,Dn.uWeich.value=1,Jt(qa,hn,1.4+1.4*En,(15+26*En)*(l?.7:1),Kt)}let Si=2*Math.max(.5,Math.hypot(Ze.position.x,Ze.position.z))*f/innerHeight;en.visible=M>=G.zuend-.001&&w>B+.005&&w<30,en.visible&&(Ke.uKern.value=(l?1.3:1.55)*Si,Ke.uEnde.value=w,Ke.uAn.value=1,Ke.uZuend.value=Ot?Math.exp(-_t*5)*.6:0,Ke.uBreit.value=Math.min(1.8,((Ke.uKern.value*(1+fe*Ke.uSchritt.value)*2.7+2*Si)*2+4*Si)*2.8*3.4));let Xi=Ce/sr,Yr=v(B,k,w),Kr=1-v(.5,.9,Xi),Ei=Math.abs(Ki);Yd-=c,(Yd<=0||Ei>.02&&Km<=.02&&Zt-nh>.7)&&Kr>0&&ne>.9&&(nh=Zt,Zd=Zt*7.31%1,Yd=3+Zt*3.7%1*1.4),Km=Ei;let ss=Zt-nh;ce.uSplit.value.set(Kr>0?ss:9,Zd);let xr=Zt-$d,on=Math.max(Ic,xr>=0&&xr<3.5?Math.exp(-xr*2.3):0)*1.45;ce.uGlimm.value=(Math.exp(-ss*5)*.55+Math.min(.6,Ei*7))*(.35+.65*Kr)+pt*.7+He.uPuls.value*.5+qe*1.4+on*1.05+pn*.9+vr*vr*(1-Zs)*.8+Tt*1.2+Tn*.9,ce.uGlimm.value+=.7*v(.92,1,Xi)*(1-Zs),ce.uUnruhe.value=(1-.62*Xi)*(1-.5*Yr)+vr*(1-Zs)*.5,ce.uFlach.value=Ae,ce.uStark.value=ne*(1-v(-.2,4,w)*.85);let as=v(G.zuend-.0015,G.zuend+.0025,M),Ms=1-.5*Math.pow(vr,1.4),lr=v(.92,1,Xi)*(1-as),Ys=(ve<.05?de:2.4+4.6*Xi+.6*Yr+pt*.9)*(1+.9*qe+.36*on+.3*pn+.25*Tn),ji=(13+37*Xi+14*Yr)*(1+pt*.12+1.5*qe+.42*on+.3*pn+.18*Tn)*(l?.65:1)*Ms*(1+.3*lr),ca=(2.2+.22*Sn)*(1+.35*Tn)*(l?.85:1),nn=(13+1.6*Sn)*(1+.45*Tn+.35*Tt)*(l?.75:1);Jt(Qt,Wi,Ys+(ca-Ys)*as,ji+(nn-ji)*as,Y),Qt.visible=ce.uStark.value>.002,ce.uWarm.value=v(0,.3,Xi)*(1-as)*(1-.6*vr),He.uFunkeL.value.set(Wi.x,Wi.y,Wi.z,ce.uStark.value*(.6+.9*Xi+.5*pn+.5*vr*(1-Zs)+1.6*Tt+.6*Tn)),He.uRingL.value.set(Wi.x,Wi.y,Wi.z,rh),He.uRingHell.value=zn.visible?v(0,.5,Oo)*(.35+2*vr)*(1-Zs):0,He.uStrahlL.value.set(B,w,en.visible?(.42+.085*Sn)*(1+1.5*Tt):0,Ke.uKern.value*(1+Ke.uSchritt.value*Sn)*2.7+2*Si),fg=Sn}Ut.forEach(function(c){let M=c.b/2+.04,w=c.h/2+.04,f=[],L=[];[[0,w,M,w,0,.25],[M,w,M,-w,.25,.7],[M,-w,0,-w,.7,1]].forEach(ce=>{[1,-1].forEach(ne=>{f.push(ce[0]*ne,ce[1],0,ce[2]*ne,ce[3],0),L.push(ce[4],ce[5])})});let Y=new ai;Y.setAttribute("position",new si(f,3)),Y.setAttribute("aL",new si(L,1));let K=new Fs(Y,Xa.material.clone());K.renderOrder=16,K.frustumCulled=!1,c.gruppe.add(K),c.rahmen=K.material.uniforms});let dg=xe.farben.map(function(c,M){let w=Cc("<b>"+c[0]+"</b><i>"+c[1]+"</i>","lw-farbe");w.fest=!0,w.platz=w.el.querySelector("i"),w.platzA=-1,w.sicht=0;let f={};return X(Ge(M)).getRGB(f,Hi),w.el.style.setProperty("--lw-f","rgb("+[f.r,f.g,f.b].map(L=>Math.round((L*.42+.58)*255)).join(",")+")"),w.wo=function(){return w.sicht},w}),Pl=[],op=[],pg=new Float32Array(he),lp=new Float32Array(he),cp=g(),lh=g(),qi=g(),Ra=g();for(let c=0;c<he;c++)Pl.push(g()),op.push({x:0,y:0,w:0});let Bc=new ai,mg=new Float32Array(he*6),up=new Float32Array(he*2);Bc.setAttribute("position",new jt(mg,3).setUsage(Bs)),Bc.setAttribute("aA",new jt(up,1).setUsage(Bs));let ch=new Fs(Bc,new Pn(Object.assign({vertexShader:"attribute float aA; varying float vA; void main() { vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(vec3(.84, .9, 1.0) * vA, 1.0); }"},It)));ch.frustumCulled=!1,ch.renderOrder=5,ot.add(ch);let hp=-1,gg=0,uh=1.4,hh=null;function vg(){let c=Math.tan(Ml*Math.PI/360),M=Ze.aspect<.8;!hh&&$a&&(hh=$a.closest(".lw-text"));let w=hh?hh.offsetTop:0;return(w>20?1-2*Math.max(M?120:96,w-(M?26:58))/innerHeight:M?.7:.53)*6.2*c}function px(c,M){let w=Math.tan(Ze.fov*Math.PI/360),[f,L]=Ut,Y=cn,K=M>4.7&&M<L.oben_s-3||!!Y&&M>L.unten_s+4.6&&M<Y.oben_s-2.4,ce=nt&&!l?v(St+.62,St+.9,M)*(1-v(St+1.9,St+2.3,M)):0;if(K){Ze.getWorldDirection(Xs),cp.setFromMatrixColumn(Ze.matrixWorld,0),lh.setFromMatrixColumn(Ze.matrixWorld,1);let ve=0;for(let it=0;it<he;it++){let et=op[it];Os(it,M,Un,Pl[it],Ra),et.w=2*Math.max(.5,gr.copy(Pl[it]).sub(Ze.position).dot(Xs))*w/innerHeight,gr.copy(Pl[it]).project(Ze),et.x=(gr.x*.5+.5)*innerWidth,et.y=(-gr.y*.5+.5)*innerHeight,ve=Math.max(ve,et.y),Os(it,M+.85,Un,qi,Ra),qi.project(Ze),pg[it]=(qi.x*.5+.5)*innerWidth}let qe=ve+(l?46:70);for(let it=0;it<he;it++)lp[it]=x(pg[it],70,innerWidth-70);let We=1-v(St+2.6,St+4.2,M);for(let it=0;it<he;it++){let et=dg[it],Ce=op[it],pt=le(it),Ln=l?4.9+.5*it:5+.29*it,Nt,ut;if(l)Nt=v(pt-.83,pt-.63,M)*(it<he-1?1-v(pt-.05,pt+.13,M):1-v(pt+.35,pt+.7,M)),ut=v(pt-.83,pt-.63,M);else{Nt=v(pt-.95,pt-.45,M)*We,ut=v(pt-.4,pt-.15,M)*(it<he-1?1-v(pt+vn-.65,pt+vn-.42,M):nt?1-v(St+.3,St+.5,M):1)*(1-v(St+1.6,St+2.6,M)),ut=Math.max(ut,ce);let Me=x(Math.round((M-Gt)/vn),0,he-1),pn=v(Gt-1.2,Gt-.7,M)*(1-v(St+(nt?.3:.4),St+(nt?.7:1.2),M));it!==Me&&(Nt*=1-.55*pn)}let _t=it===f.leit?f:L,Ot=it===f.leit?v(pr+.05,pr+1.05,M)*(1-v(f.oben_s-3.9,f.oben_s-2.7,M)):it===L.leit?v(f.unten_s+5.2,f.unten_s+6.2,M)*(1-v(L.oben_s-3.9,L.oben_s-2.7,M)):0;if(Y&&it===Y.leit){let Me=v(L.unten_s+5.2,L.unten_s+6.2,M)*(1-v(Y.oben_s-3.9,Y.oben_s-2.7,M));Me>Ot&&(Ot=Me,_t=Y)}Nt=Math.max(Nt,Ot),ut=Math.max(ut,v(.5,1,Ot));{let Me=Ot>.02?_t.leitText:nt&&(l||M>St+.56)?nt[it]:xe.farben[it][1];et.platz.textContent!==Me&&(et.el.classList.toggle("lw-leit",Ot>.02),et.el.classList.toggle("lw-konz",!!nt&&Me===nt[it]),et.platz.textContent=Me,et.breit=Math.max(et.el.offsetWidth,et.platz.offsetWidth)+8||0)}et.sicht=Nt,et.ort.copy(Pl[it]).addScaledVector(cp,(lp[it]-Ce.x)*Ce.w).addScaledVector(lh,(Ce.y-qe)*Ce.w),Math.abs(ut-et.platzA)>.004&&(et.platzA=ut,et.platz.style.opacity=ut.toFixed(3));let Tt=(qe-15-Ce.y-10)/Math.max(1,qe-Ce.y);gr.copy(Pl[it]).addScaledVector(lh,-10*Ce.w),qi.copy(gr).addScaledVector(cp,(lp[it]-Ce.x)*Ce.w*Tt).addScaledVector(lh,-(qe-15-Ce.y-10)*Ce.w),mg.set([gr.x,gr.y,gr.z,qi.x,qi.y,qi.z],it*6),up[it*2]=Nt*.22,up[it*2+1]=Nt*.8}Bc.attributes.position.needsUpdate=!0,Bc.attributes.aA.needsUpdate=!0}else for(let ve=0;ve<he;ve++)dg[ve].sicht=0;ch.visible=!1;let ne=x(Math.floor((M-Gt)/vn)+1,0,he);ne>hp&&hp>=0&&Ki>0&&Zt-gg>.09&&(gg=Zt,Mn.ereignis("bahn",ne-1)),hp=ne;let Ae=v(Oe-1.5,Oe+1.2,M),de=an.material.uniforms;if(an.visible=Ae>.001,an.visible){Ze.getWorldDirection(Xs);let ve=2*Math.max(.5,gr.copy(In).sub(Ze.position).dot(Xs))*w/innerHeight;uh+=(vg()-uh)*(1-Math.exp(-c*5)),de.uStark.value=Ae,de.uGlimm.value=He.uPuls.value*.7,de.uUnruhe.value=.8-.1*Sl,de.uBunt.value=.6+.1*Sl,Jt(an,In,3.2+Sl*1.5+He.uPuls.value*1.2,(24+Sl*13)*(l?.7:1),ve)}}let xg=ht?Ws(ht.licht):null,Zr={t:0},Il=ht?ht.baue({szene:ot,kamera:Ze,renderer:ee,U:He,KUNDE:wr,LEICHT:l,ADD:It,weich:v,klemme:x,tafel:Ws,v3:g,spektrum:X,zuf:A,BAHN_X:wt,S_ST:ni,ZONE:cn,L3:Qn,wurzel:e,html:i,Klang:Mn,schild:Cc,leuchten:ns,korn:Wu,param:n,bandOrt:(c,M,w,f)=>Os(c,M,Un,w,f)}):null;window.addEventListener("resize",Xd),Xd(),ju();let zc=s==="z"||s==="z1"||s==="z3"?1:s==="zz"||s==="z2"||s==="z4"||a?2:0,kc=null,fh=-1,fp=zc?(function(){let c=document.createElement("canvas"),M=c.getContext("2d");if(!M)return null;let w=getComputedStyle(t).zIndex;c.setAttribute("aria-hidden","true"),c.className="lw-funken",c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;"+(w==="auto"?"":"z-index:"+w),t.insertAdjacentElement("afterend",c);let f=["#ff5a4d","#ff9a3d","#ffd84a","#7dea6a","#5ad2ff","#6f8cff","#b57bff","#ffffff","#fff3d6"],L=f.map(function(ut){let _t=document.createElement("canvas"),Ot=96,Tt=Ot/2,Me=_t.getContext("2d");_t.width=_t.height=Ot;let pn=function(Ct,Nn,Ke,wn,Sn){let _i=Me.createRadialGradient(0,0,0,0,0,Ke);_i.addColorStop(0,wn),_i.addColorStop(.3,Sn),_i.addColorStop(1,"rgba(0,0,0,0)"),Me.save(),Me.translate(Tt,Tt),Me.scale(Ct,Nn),Me.fillStyle=_i,Me.beginPath(),Me.arc(0,0,Ke,0,6.2832),Me.fill(),Me.restore()};return Me.globalCompositeOperation="lighter",pn(1,1,Tt*.5,"#ffffff",ut),pn(1,.085,Tt,"#ffffff",ut),pn(.085,1,Tt,"#ffffff",ut),_t}),Y=[],K=1,ce=0,ne=0,Ae=!0,de=0,ve=Math.random(),qe=0,We=0,it=0,et=function(){K=Math.min(l?1.25:1.5,window.devicePixelRatio||1),ce=innerWidth,ne=innerHeight,c.width=Math.round(ce*K),c.height=Math.round(ne*K),Ae=!0};et(),window.addEventListener("resize",et);let Ce=(ut,_t)=>ut+(_t-ut)*Math.random(),pt=(zc===2?120:64)*(l?.6:1),Ln=zc===2?1.3:1;function Nt(ut,_t){let Ot=ut[2]-ut[0],Tt=ut[3]-ut[1],Me=_t%1*2*(Ot+Tt);return Me<Ot?[Me-Ot/2,-Tt/2]:Me<Ot+Tt?[Ot/2,Me-Ot-Tt/2]:Me<2*Ot+Tt?[Ot/2-(Me-Ot-Tt),Tt/2]:[-Ot/2,Tt/2-(Me-2*Ot-Tt)]}return{stoss(ut){let _t=ut[2]-ut[0],Ot=ut[3]-ut[1],Tt=Math.hypot(_t,Ot)/2;We=(ut[0]+ut[2])/2,it=(ut[1]+ut[3])/2;for(let Me=0;Me<pt;Me++){let pn=Math.random()*6.2832,Ct=Ce(.42,1.12)*Tt*(Math.random()<.2?1.2:1),Nn=Ce(1.7,2.6);Y.push({x:Math.cos(pn)*_t*.04,y:Math.sin(pn)*Ot*.04,vx:Math.cos(pn)*Ct*Nn,vy:Math.sin(pn)*Ct*Nn*.8-Ce(0,30),zug:Nn,fall:Ce(18,46)*Ln,r:Ce(8,17)*(Math.random()<.14?1.6:1)*Ln*(l?.8:1),alt:-Ce(0,.12),leben:Ce(1.3,2.5),f:Me%f.length,ph:Math.random()*6.28,fl:Ce(7,15),a:Ce(.65,1)})}},bild(ut,_t,Ot){if(_t&&(We=(_t[0]+_t[2])/2,it=(_t[1]+_t[3])/2),_t&&Ot){if(de-=ut,de<=0){de=(zc===2?.1:.2)*Ce(.5,1.5);let Tt;if(Math.random()<.45){let Me=Math.random()*6.2832,pn=l?12.5:14.4,Ct=Math.min(_t[2]-_t[0],pn*22)/2+Ce(6,22),Nn=pn*1.25+Ce(6,16);Tt=[Math.cos(Me)*Ct,(_t[3]-_t[1])/2-Math.min(Math.max(.7*16,.024*innerHeight),1.4*16)-pn*1.25+Math.sin(Me)*Nn]}else Tt=Nt(_t,Math.random());Y.push({x:Tt[0],y:Tt[1],vx:Tt[0]*.012,vy:Tt[1]*.012-4,zug:1,fall:0,r:Ce(8,15)*Ln*(l?.8:1),alt:0,leben:Ce(1,1.7),f:Math.floor(Math.random()*f.length),ph:Math.random()*6.28,fl:Ce(5,9),a:Ce(.6,.95)})}if(zc===2&&(ve=(ve+ut/4.4)%1,qe-=ut,qe<=0)){qe=.014;let Tt=Nt(_t,ve);Y.push({x:Tt[0],y:Tt[1],vx:0,vy:0,zug:1,fall:0,r:Ce(9,15),alt:0,leben:Ce(.4,.7),f:Math.random()<.5?7:Math.floor(ve*7),ph:0,fl:0,a:.85})}}if(!Y.length){Ae||(M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,c.width,c.height),Ae=!0);return}Ae=!1,M.setTransform(K,0,0,K,0,0),M.clearRect(0,0,ce,ne),M.globalCompositeOperation="lighter",Y.length>320&&Y.splice(0,Y.length-320);for(let Tt=Y.length-1;Tt>=0;Tt--){let Me=Y[Tt];if(Me.alt+=ut,Me.alt>=Me.leben){Y.splice(Tt,1);continue}if(Me.alt<0)continue;let pn=Math.exp(-ut*Me.zug);Me.vx*=pn,Me.vy=Me.vy*pn+Me.fall*ut,Me.x+=Me.vx*ut,Me.y+=Me.vy*ut;let Ct=Me.alt/Me.leben,Nn=Me.a*Math.min(1,Me.alt*14)*(Ct>.55?1-(Ct-.55)/.45:1)*(Me.fl?.62+.38*Math.sin(Me.ph+Me.alt*Me.fl):1),Ke=Me.r*(1-.35*Ct);Nn<=.01||(M.globalAlpha=Nn,M.drawImage(L[Me.f],We+Me.x-Ke,it+Me.y-Ke,Ke*2,Ke*2))}M.globalAlpha=1}}})():null,dp=new ll,Oc=D,pp=!0,mp=!document.hidden,Zt=0,Hc=null,dh=-99,gp=null,ph=0,_g=n.has("b")?parseFloat(n.get("b")):null;document.addEventListener("visibilitychange",function(){mp=!document.hidden,mp&&(dp.getDelta(),mh(1500),xn.letzt=0,requestAnimationFrame(yp))}),window.addEventListener("resize",function(){mh(1500)});let vp=g(),la=g(),Vc=g(),xp=g(),ro=new Ni,mx=new Ni,gx=new Ni,vx=new jr,_p=g(),xx=new Ni;function _x(c,M){let w=1-v(-1.5,1.5,c),f=M&&Kn<G.zuend?1-v(ke+.0015,G.zuend-.005,Kn):0,L=M?1-f:1;Fe.a.material.uniforms.uDa.value=L,Fe.b.visible=f>.002,Fe.b.material.uniforms.uDa.value=f,Je.a.visible=w*L>.001,Je.a.material.uniforms.uHell.value=w*L,Je.b.visible=w*f>.002,Je.b.material.uniforms.uHell.value=w*f,f>.002&&(_p.set(0,-c,0),[Fe.b,Je.b].forEach(function(Y){Y.quaternion.copy(Al),Y.position.copy(_p).applyQuaternion(Al).negate().add(_p)})),Te.quaternion.copy(M?Al:xx)}function yp(){if(!mp)return;requestAnimationFrame(yp);let c=Math.min(dp.getDelta(),.05);if(_s)return;Zt+=c,Kn<0?(Dr=Ja,Tc=Dr):Dr+=(Ja-Dr)*(1-Math.exp(-c*6.5)),Math.abs(Ja-Dr)<2e-5&&(Dr=Ja),Kn=ct(Dr),$u=Bt(Dr),Ki+=((Dr-Tc)/Math.max(c,.001)-Ki)*(1-Math.exp(-c*8)),Tc=Dr;let M=xg?xg($u):0,w=Bd(Kn)+M,f=bc(Kn)+M;I(f,pp?9:c),ph+=((f-(gp===null?f:gp))/Math.max(c,.001)-ph)*(1-Math.exp(-c*10)),gp=f,He.uZug.value=x(ph*.11,-1.3,1.3),He.uFront.value=f,He.uZeit.value=Zt,Wu.uniforms.uZeit.value=Zt%10,He.uPuls.value*=Math.exp(-c*2.2),He.uFluss.value+=c*(.85+1.25*Math.max(0,ph)),He.uNebel.value=1-v(-3,2,f),Te.visible=He.uNebel.value>.001,ra+=(Qa-ra)*(1-Math.exp(-c*3.5)),Ea+=(ja-Ea)*(1-Math.exp(-c*3.5)),Bo+=((eo?1:0)-Bo)*(1-Math.exp(-c*5)),He.uMausAn.value=Bo,eo&&He.uMaus.value.set(Qa,-ja),to*=Math.exp(-c*1.4),Ac+=(to-Ac)*(1-Math.exp(-c*5));let L=x(ra+Ac,-1.4,1.4);Vv(Dr,L),Hv(),Hc===null?f>=0&&i.classList.add("lw-gebrochen"):Hc<0&&f>=0?(dh=Zt,i.classList.add("lw-gebrochen"),He.uWelle0.value.set(Gs.x,Gs.y,Gs.z,Zt),Mn.ereignis("bruch"),window.lzEreignis&&window.lzEreignis("tat","Lichtwerk: Licht gebrochen")):f<-.3&&Hc>=-.3&&i.classList.remove("lw-gebrochen"),Hc=f,_g!==null&&(dh=Zt-_g,He.uWelle0.value.set(Gs.x,Gs.y,Gs.z,dh));let Y=Zt-dh,K=Y<6?Math.exp(-Y*1.7):0,ce=Y<2?Math.exp(-Y*11):0,ne=Y<3?Math.exp(-Y*2.4)*(1-Math.exp(-Y*22)):0,Ae=v(-2,-1.3,f),de=v(-1.5,-1,f)*(1-v(14,22,f)),ve=.44*(1-v(-1.6,-.9,f)),qe=Math.exp(-Math.pow((f+.86)/.1,2));Xa.material.uniforms.uZeichne.value=Ae,Xa.material.uniforms.uAn.value=1-v(12,20,f)*.9+qe*1.5,Xa.visible=Ae>0&&f<24,mr.uniforms.uLicht.value=de,yc.uniforms.uLicht.value=de,mr.uniforms.uBruch.value=K,mr.uniforms.uGlut.value=v(mt-2.5,mt+.1,f)*(1-v(10,20,f)*.7)+K*1.2,mr.uniforms.uFarbig.value=v(-.1,.3,f),Ar.visible=Lo.visible=de>.002,Ps.material.uniforms.uInnen.value=x((f-mt)/-mt,0,1)*1.15,Ps.visible=f>mt&&f<26;let We=v(-2,-1.3,f)*(1-v(.6,3.5,f)),it=D+(Math.sin(Zt*.5)*.012+ra*.13)*We;Math.abs(it-Oc)>1e-5&&(Oc+=(it-Oc)*(1-Math.exp(-c*7)),Vu(Oc)),Wn.rotation.z=Oc-D+ve,Wn.rotation.x=Ea*.1*We,Wn.rotation.y=Math.sin(Zt*.3)*.03+ra*.06*We,vs.material.uniforms.uBruch.value=K,vs.material.uniforms.uGrell.value=ce,vs.material.uniforms.uRest.value=v(-.05,.4,f)*(1-v(3,7,f)),vs.visible=f>-.1&&f<8,xs.material.uniforms.uR.value=Y*.16,xs.material.uniforms.uA.value=Y<5?Math.exp(-Y*1.1)*1.4:0,xs.visible=Y<5,He.bandHell.value=1+K*.9;let et=-1,Ce=-1,pt=0,Ln=0;if(Ut.forEach((Ke,wn)=>{let Sn=x((f-Ke.oben_s)/(Ke.unten_s+.4-Ke.oben_s),0,1),_i=v(Ke.s+1,Ke.s+2.6,w),En=v(Ke.oben_s-2.2,Ke.oben_s-.3,f);Ke.auf=Sn,Ke.fern=_i,Ke.flaeche.uAuf.value=Sn,Ke.schein.uAn.value=v(.1,1,Sn),Ke.rahmen.uZeichne.value=En,Ke.rahmen.uAn.value=1-.8*v(.05,.9,Sn),Ke.gruppe.visible=En>0&&w<Ke.s+9,Sn>.985&&_i<.03&&(et=wn),Sn>.3&&_i<.6&&(Ce=wn),Sn>.805&&!Ke.fertig?(Ke.fertig=!0,Hc!==null&&Ki>1e-5&&(Ke.moment=Zt,He.uWelle0.value.set(wt,-Ke.s,0,Zt),He.uWelle1.value.set(wt,-Ke.s,0,Zt),Mn.ereignis("werk",wn),fh=wn)):Sn<.5&&(Ke.fertig=!1);let Tn=Zt-Ke.moment,Si=Tn<3?Math.exp(-Tn*3.2)*(1-Math.exp(-Tn*30)):0;Ke.flaeche.uBlitz.value=Si,Ke.schein.uAn.value*=1+2.6*Si,Ke.ring.visible=Tn<4.5,Ke.ring.visible&&(Ke.ring.material.uniforms.uR.value=Tn*.2+.12,Ke.ring.material.uniforms.uA.value=Math.exp(-Tn*1.2)*1.1),pt=Math.max(pt,Si),Ln=Math.max(Ln,Tn<3?Math.exp(-Tn*2.6)*(1-Math.exp(-Tn*22)):0);let Xi=et===wn?1:0;Ke.gruppe.rotation.y+=(ra*.09*Xi-Ke.gruppe.rotation.y)*(1-Math.exp(-c*4)),Ke.gruppe.rotation.x+=(Ea*.06*Xi-Ke.gruppe.rotation.x)*(1-Math.exp(-c*4))}),f>bn[0]-9&&!xi.length&&(xi=Yi.map(Ke=>Uo(Ke,0))),et===0&&xi.length){na+=c;let Ke=Ut[0].flaeche;na>4.2?(Ke.uBild.value=xi[ta],ta=(ta+1)%xi.length,Ke.uBild2.value=xi[ta],Ke.uMisch.value=0,na=0):Ke.uBild2.value!==yl&&(Ke.uMisch.value=v(3,4.2,na))}if(f>bn[1]-12&&Fv(),qr){let Ke=Ut[1].auf>.5&&Ut[1].fern<.6;if(Ke&&qr.paused){let Sn=qr.play();Sn&&Sn.catch&&Sn.catch(function(){})}else!Ke&&!qr.paused&&qr.pause();let wn=Ut[1].flaeche;wn.uMisch.value+=((Mc&&Ke?1:0)-wn.uMisch.value)*(1-Math.exp(-c*3))}let Nt=oa>0&&Zt-oa>=0&&Zt-oa<2?Math.exp(-(Zt-oa)*9)*.6:0;ns.strength=.5+.22*v(.3,1,Kn)+ce*.9+K*.2+pt*.45+Nt*.5,Wu.uniforms.uSaum.value=7e-4*v(-.5,.5,f)+K*.012+Math.min(.004,Math.abs(Ki)*.02)*v(-.6,.4,f);let ut=ym(w),_t=Zt-oa,Ot=oa>0&&_t>=0&&_t<3?Math.exp(-_t*2.6)*(1-Math.exp(-_t*22)):0,Tt=pm(w)+ne*1.3+Ln*.55+Ot*.45,Me=mm(w)+L*.3*ut+Math.sin(Zt*.17)*.015*ut,pn=gm(w)-Ea*.5*ut+Math.sin(Zt*.23)*.03*ut;if(la.set(_m(w)+Math.sin(Me)*Tt,-w+pn,Math.cos(Me)*Tt),El.set(xm(w)+L*.42*ut,-w-vm(w)-v(Oe-6,Oe-1,w)*uh-Ea*.2*ut,0),ne>.001&&(la.x+=Math.sin(Y*41)*.05*ne,la.y+=Math.cos(Y*53)*.05*ne),Ot>.001&&(la.x+=Math.sin(_t*37)*.025*Ot,la.y+=Math.cos(_t*47)*.03*Ot),l){let Ke=Ut[0],wn=v(pr-.2,pr+1.3,f)*(1-v(Ke.oben_s-7,Ke.oben_s-3.2,f))*1.05;la.x-=wn,El.x-=wn}{let Ke=v(.15,.85,pe(Kn)),wn=Kn>=ke,Sn=Ke*Bo*(1-v(G.eng[0],G.zuend-.002,Kn));ro.identity(),xp.set(0,1,0),Ke>.001&&Kn<G.zuend&&(Vc.set(0,-f,0),wn||ro.slerp(mx.copy(Al).invert(),Ke),ro.multiply(gx.setFromEuler(vx.set(Ea*.05*Sn,ra*.07*Sn,0))),la.sub(Vc).applyQuaternion(ro).add(Vc),El.sub(Vc).applyQuaternion(ro).add(Vc),xp.applyQuaternion(ro)),_x(f,wn)}Ze.position.copy(la),Ze.up.copy(xp),Ze.lookAt(El),Te.position.copy(la),He.uFokus.value=la.distanceTo(El);let Ct=v(G.zuend-.004,G.zuend+.004,Kn)*(1-v(_e-.01,_e+.02,Kn));Ze.rotateZ(x(Ki*1.4,-.07,.07)*(1-.7*v(1,6,w))*(1-Ct)-L*.055*ut*(1-.6*Ct));let Nn=Ml+x(Math.abs(Ki)*70,0,7)+ne*6+Ln*3.5+Ot*2.5;Math.abs(Ze.fov-Nn)>.01&&(Ze.fov+=(Nn-Ze.fov)*(1-Math.exp(-c*6)),Ze.updateProjectionMatrix()),Il&&(Zr.t=$u,Zr.dt=c,Zr.zeit=Zt,Zr.front=f,Zr.tau=w,Zr.neig=L,Zr.zx=ra,Zr.zy=Ea,Zr.tempo=Ki,Zr.pp=Dr,Zr.p=Kn,Zr.hoch=Ze.aspect<.8,Zr.seit=Ze.aspect,Zr.ton=Mn,Il.bild(Zr)),Ze.updateMatrixWorld(),dx(c,Kn,f),px(c,f);for(let Ke=0;Ke<wl.length;Ke++){let wn=wl[Ke];wn.wo&&wn.zeige(wn.wo())}if(kc=null,Hd.forEach((Ke,wn)=>{let Sn=Ut[wn],_i=Ce===wn;if(_i){Sn.gruppe.updateMatrixWorld();let En=1e9,Tn=1e9,Si=-1e9,Xi=-1e9;for(let Yr=0;Yr<4;Yr++){vp.set((Yr%2?.5:-.5)*Sn.b,(Yr<2?.5:-.5)*Sn.h,0).applyMatrix4(Sn.gruppe.matrixWorld).project(Ze);let Kr=(vp.x*.5+.5)*innerWidth,Ei=(-vp.y*.5+.5)*innerHeight;En=Math.min(En,Kr),Tn=Math.min(Tn,Ei),Si=Math.max(Si,Kr),Xi=Math.max(Xi,Ei)}Ke.style.left=En+"px",Ke.style.top=Tn+"px",Ke.style.width=Si-En+"px",Ke.style.height=Xi-Tn+"px",kc=[En,Tn,Si,Xi]}Ke.hidden===_i&&(Ke.hidden=!_i,!_i&&Ta&&Ta.classList.remove("lw-tauchen"))}),fp&&(fh>=0&&(kc&&Ce===fh&&fp.stoss(kc),fh=-1),fp.bild(c,kc,Ce>=0&&Ut[Ce].fertig&&!_s)),Ec){let Ke=performance.now(),wn=Ke-Cm,Sn=!kd&&Kn<.02,_i=Ke<Od&&wn>250,En=zo>.5&&Kn<ke,Tn=(Sn||_i||wn>(En?900:1800)&&Kn<qu-.04)&&!_s&&Kn<qu-.005;if(Ec.classList.toggle("lw-an",Tn),Ec.classList.toggle("lw-gross",Sn||_i||En&&wn>2600),zd){let Si=Sn?"Nach unten scrollen":Ce>=0?l?"Antippen oder weiter nach unten":"In die Seite klicken oder weiter nach unten scrollen":"Weiter nach unten scrollen";zd.textContent!==Si&&(zd.textContent=Si)}}Kn<qu-.01&&(sa*=Math.exp(-c*.8)),Mn.stille(sa),Mn.takt(c,Kn,Ki,f>=0,v(.86,qu+.02,Kn)),Ar.visible&&(Is.forEach(Ke=>{Ke.userData.s=Ke.visible,Ke.visible=!1}),ee.setRenderTarget(Tr),ee.clear(),ee.render(ot,Ze),ee.setRenderTarget(null),Is.forEach(Ke=>{Ke.visible=Ke.userData.s})),No.render(c),pp&&(pp=!1,i.classList.add("lw-bereit"),mh(l?5e3:3500),setTimeout(function(){xi.length||(xi=Yi.map((wn,Sn)=>Uo(wn,Sn*450)))},3200)),yx()}let xn={stufe:0,gut:0,schlecht:0,t:0,n:0,letzt:0,ruhBis:performance.now()+3500,bps:0,hochZeit:-1e9,gesperrt:{},wechsel:0,pruef:0,fest:!1};function mh(c){xn.ruhBis=Math.max(xn.ruhBis,performance.now()+c),xn.t=0,xn.n=0}function Mp(c){let M=xn.stufe,w=tt[M],f=tt[c],L=performance.now();if(c>M&&L-xn.hochZeit<2e4&&(xn.gesperrt[M]=!0),c<M&&(xn.hochZeit=L),xn.stufe=c,xn.gut=0,xn.schlecht=0,xn.wechsel++,i.setAttribute("data-lw-stufe",c),He.uMenge.value=f.menge,f.pr!==w.pr||f.schein!==w.schein){Mt=f.schein,ee.setPixelRatio(f.pr);let Y=Kn;Xd(),Kn=Y,Tc=Y}mh(1500)}function yx(){let c=performance.now(),M=xn.letzt?(c-xn.letzt)/1e3:0;if(xn.letzt=c,!M||c<xn.ruhBis){xn.t=0,xn.n=0;return}if(M>.2){xn.t=0,xn.n=0;return}if(xn.t+=M,xn.n++,xn.t<2)return;let w=xn.n/xn.t;xn.bps=w,xn.t=0,xn.n=0,xn.pruef&&(w<xn.pruef*1.1&&(xn.fest=!0),xn.pruef=0),w<(l?42:30)?(xn.gut=0,++xn.schlecht>=(l?2:3)&&xn.stufe<tt.length-1&&!xn.fest&&(Mp(xn.stufe+1),xn.pruef=w)):w>50?(xn.schlecht=0,++xn.gut>=(l?8:5)&&xn.stufe>0&&!xn.gesperrt[xn.stufe-1]&&(xn.fest=!1,Mp(xn.stufe-1))):(xn.schlecht=0,xn.gut=0)}n.has("p")&&(Ls=x(parseFloat(n.get("p"))||0,0,Bn),Ja=Ls,wc=ct(Ls));let bp=/[#&]zu=([a-z0-9-]+)/.exec(location.hash||""),Mx={ideen:"funke",licht:"linie",richtung:"farben",andere:"werk2",loesungen:"linie"};if(bp&&Ls===null){let c=Lr.find(M=>M.ort===bp[1])||Lr.find(M=>M.ort===Mx[bp[1]]);c&&c.von>0&&(Zu((c.von+c.bis)/2,!0),ju(),kd=!0,i.classList.add("lw-gewaehlt"))}window.LW={stand:function(){return{konzept:r,p:Kn,pp:Dr,t3:$u,ppMax:Bn,pS:At,ort:bm(Math.max(0,Dr)),tau:Bd(Math.max(0,Kn)),front:He.uFront.value,leicht:l,abstand:Nd,ton:Mn.zustand(),pegel:Mn.pegel(),voraus:Mn.voraus?Mn.voraus():null,tonAn:Mn.laeuft(),leiser:Mn.leiser(),neigung:ra+Ac,sEin:mt,funke:[Wi.x,Wi.y,Wi.z],punktOk:Jv}},wolke:function(){return Ft.filter(c=>c.versteckt&&c.sx>-900).map(c=>[Math.round(c.sx),Math.round(c.sy),c.text.replace(/<[^>]+>/g,"")])},wunsch:function(){return or.map(c=>[+Ft[c].vz.toFixed(2),+(Ft[c].g-Ft[c].reise).toFixed(3),+Ft[c].t.toFixed(2),Math.round(Ft[c].sx),Math.round(Ft[c].sy),Ft[c].zeigen?1:0,+Ft[c].lbl.toFixed(2),+(Ft[c].nah||0).toFixed(2),(Ft[c].spruch||"").replace(/<[^>]+>/g,""),+(Ft[c].bew||0).toFixed(2),Ft[c].schweif])},wolkeStand:function(){return{g:(bc(Math.max(0,Kn))-Ht)/(bt-Ht),geburt:pe(Math.max(0,Kn)),wunschLetzt:Rl,wunschAb:$d,zeit:Zt,roh:zm(Math.max(0,Kn)),dehnF:qs.f}},roh:function(c){return zm(c)},kand:function(){let c={frei:0,zeigen:0,fliegt:0,sperre:0,baldLos:0,platz:0,ok:0,tempo:+ko.toFixed(2)};return or.forEach(M=>{let w=Ft[M];if(w.zeigen){c.zeigen++;return}if(w.t>0){c.fliegt++;return}if(w.sperre>Zt){c.sperre++;return}if(!(w.g-w.reise-Jd>.035)){c.baldLos++;return}if(!rp(w,!0)){c.platz++;return}c.ok++}),c},sprueche:function(){let c=[];return or.forEach(M=>{let w=Ft[M],f=w.schild;if(!f||!f.da)return;let L=+f.el.style.opacity;if(!(L>.05))return;let Y=f.el.getBoundingClientRect();c.push({text:(w.spruch||"").replace(/<[^>]+>/g,""),a:+L.toFixed(2),x0:Math.round(Y.left),y0:Math.round(Y.top),x1:Math.round(Y.right),y1:Math.round(Y.bottom),t:+w.t.toFixed(2),vz:+w.vz.toFixed(2)})}),{liste:c,satzOben:Math.round(ys),funke:[Math.round(Xr),Math.round(Aa)],tempo:+ko.toFixed(3),g:+Jd.toFixed(3),winkel:+Wm.toFixed(3),punkte:Ft.filter(M=>M.sx>-900).length}},zuendung:function(){return{ringDa:+Oo.toFixed(3),kEng:+vr.toFixed(3),koll:+Zs.toFixed(3),rRing:+rh.toFixed(3),ring:zn.visible,front:+He.uFront.value.toFixed(3),sZuend:B,zuendZeit:oa,strahl:en.visible,eingemuendet:+fg.toFixed(2),funke:[Qt.visible,+Qt.material.uniforms.uStark.value.toFixed(3),+Qt.scale.x.toFixed(4)],zufluesse:Pi.map(c=>[+ft(c.j).toFixed(2),+c.z.x.toFixed(2),+c.blitz.toFixed(2)]),uKom:en.material.uniforms.uKom.value.map(c=>c.toArray().map(M=>+M.toFixed(2))),hand:Kn>=ke,umweltGedreht:Fe.b.visible?+Fe.b.material.uniforms.uDa.value.toFixed(2):0}},qualitaet:function(){let c=tt[xn.stufe];return{stufe:xn.stufe,von:tt.length,pr:c.pr,schein:c.schein,menge:c.menge,bps:Math.round(xn.bps),wechsel:xn.wechsel,gesperrt:Object.keys(xn.gesperrt).join(",")}},stufe:function(c){return Mp(x(c|0,0,tt.length-1)),tt[xn.stufe]},szene:ot,oeffne:Pm,zu:Ku,klang:Mn,schild:Cc,schilder:wl,kamera:Ze,zeiger:function(c,M){Qa=c,ja=M,eo=!0,Gd=!0,Im+=.05},setze:function(c,M){if(c===null){Ls=null,ju();return}Ls=x(+c||0,0,Bn),Ja=Ls,wc=ct(Ls),M&&(Dr=Ls,Kn=wc,Tc=Ls)}},(function(){let M=[],w=[],f=null;try{ot.traverse(function(L){L.visible||(M.push(L),L.visible=!0),L.frustumCulled&&(w.push(L),L.frustumCulled=!1)}),f=new nr(32,32,{type:Hr}),ee.setRenderTarget(f),ee.render(ot,Ze)}catch(L){window.console&&console.warn("Lichtwerk: Vorw\xE4rmen ausgelassen",L)}finally{try{ee.setRenderTarget(null),f&&f.dispose()}catch{}M.forEach(function(L){L.visible=!1}),w.forEach(function(L){L.frustumCulled=!0})}})(),requestAnimationFrame(yp)})();
